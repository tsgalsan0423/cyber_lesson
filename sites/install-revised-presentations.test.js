import test from 'node:test'
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import fs from 'node:fs'
import vm from 'node:vm'
import {installRevisedPresentations} from './install-revised-presentations.js'
import {revisedPresentationCourses} from '../server/revised-presentation-courses.js'
import {revisedPresentationCatalog} from '../shared/revised-presentation-catalog.js'
import {getLessonPresentation} from '../src/lessonPresentation.js'
import worker from '../dist/server/index.js'

test('replace matching archived lessons in place, leaving intro, scores and later edits intact',async()=>{
 const sql=new DatabaseSync(':memory:')
 sql.exec(`CREATE TABLE system_meta(key TEXT PRIMARY KEY,value TEXT);CREATE TABLE lessons(id INTEGER PRIMARY KEY,title TEXT,description TEXT,duration TEXT,level TEXT,category TEXT,video_url TEXT,content_json TEXT,cases_json TEXT,quiz_json TEXT,objectives_json TEXT,summary_json TEXT,archived INTEGER DEFAULT 1,archived_at TEXT);CREATE TABLE progress(user_id INTEGER,lesson_id INTEGER,completed INTEGER);CREATE TABLE exam_attempts(id INTEGER,lesson_id INTEGER,score INTEGER);INSERT INTO lessons(id,title,content_json,archived) VALUES(20,'Кибер аюулгүй байдал гэж юу вэ?','intro-preserved',0);INSERT INTO progress VALUES(1,11,1);INSERT INTO exam_attempts VALUES(1,11,85);`)
 const db={prepare(statement){let args=[];return{bind(...values){args=values;return this},first:async()=>sql.prepare(statement).get(...args),all:async()=>({results:sql.prepare(statement).all(...args)}),run:()=>sql.prepare(statement).run(...args)}},batch:async statements=>{sql.exec('BEGIN');try{const r=statements.map(s=>s.run());sql.exec('COMMIT');return r}catch(e){sql.exec('ROLLBACK');throw e}}}
 await installRevisedPresentations(db)
 assert.equal(sql.prepare('SELECT count(*) n FROM system_meta').get().n,0,'no partial replacement if a matching lesson is missing')
 for(const c of revisedPresentationCourses)sql.prepare('INSERT INTO lessons(id,title) VALUES(?,?)').run(c.id,c.title)
 sql.exec("UPDATE lessons SET title='Wrong lesson' WHERE id=11")
 await assert.rejects(installRevisedPresentations(db),/тулгах/)
 sql.prepare('UPDATE lessons SET title=? WHERE id=11').run(revisedPresentationCourses.find(c=>c.id===11).title)
 await installRevisedPresentations(db)
 assert.equal(sql.prepare('SELECT count(*) n FROM lessons WHERE archived=0').get().n,17)
 for(const c of revisedPresentationCourses){const row=sql.prepare('SELECT * FROM lessons WHERE id=?').get(c.id);assert.deepEqual(JSON.parse(row.quiz_json),c.quiz);assert.equal(getLessonPresentation({...row,content:JSON.parse(row.content_json)}).id,c.id)}
 assert.equal(sql.prepare('SELECT content_json FROM lessons WHERE id=20').get().content_json,'intro-preserved')
 assert.equal(sql.prepare('SELECT completed FROM progress').get().completed,1)
 assert.equal(sql.prepare('SELECT score FROM exam_attempts').get().score,85)
 sql.exec("UPDATE lessons SET description='Later admin edit' WHERE id=11")
 await installRevisedPresentations(db)
 assert.equal(sql.prepare('SELECT description FROM lessons WHERE id=11').get().description,'Later admin edit')
 sql.close()
})
test('all 16 supplied decks and shared resources are served with frame support and valid scripts',async()=>{
 assert.equal(revisedPresentationCatalog.length,16)
 assert.equal(new Set(revisedPresentationCatalog.map(c=>c.id)).size,16)
 const scriptPaths=new Set()
 for(const deck of revisedPresentationCatalog){
  const res=await worker.fetch(new Request('https://example.test'+deck.url),{},{});assert.equal(res.status,200)
  assert.equal(res.headers.get('x-frame-options'),'SAMEORIGIN')
  assert.match(res.headers.get('content-security-policy'),/style-src 'self'/)
  const html=await res.text()
  assert.equal((html.match(/<section class="slide/g)||[]).length,deck.slideCount)
  assert.match(html,/id="lesson-exam"/)
  assert.doesNotMatch(html,/<script>(?!<)/)
  assert.doesNotMatch(html,/href="(?:index\.html|[0-9][0-9]-)/)
  for(const match of html.matchAll(/(?:src|href)="(\/presentations\/[^"]+)"/g)){
   const asset=await worker.fetch(new Request('https://example.test'+match[1]),{},{});assert.equal(asset.status,200)
   if(match[1].endsWith('.js'))scriptPaths.add(match[1])
  }
  const course=revisedPresentationCourses.find(c=>c.id===deck.id)
  assert.equal(course.quiz.length,4)
  assert.ok(course.quiz.every(q=>q.options[q.answer]&&q.explain))
 }
 for(const path of scriptPaths)new vm.Script(fs.readFileSync(new URL('../public'+path,import.meta.url),'utf8'))
})
