import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {DatabaseSync} from 'node:sqlite'
import jwt from 'jsonwebtoken'
import worker from '../dist/server/index.js'
import {revisedPresentationCourses} from '../server/revised-presentation-courses.js'

test('only administrators can save slide text; saved text survives readback while scores remain intact',async()=>{
 const db=new DatabaseSync(':memory:')
 const schema=fs.readFileSync(new URL('./worker.js',import.meta.url),'utf8').match(/const schema=`([\s\S]*?)`/)[1]
 db.exec(schema)
 db.exec("INSERT INTO system_meta VALUES('schema_version','2026-11-07-performance-v1');INSERT INTO users(id,name,email,role,password_hash) VALUES(1,'Admin','a@example.test','admin','unused'),(2,'Learner','s@example.test','student','unused');INSERT INTO progress(user_id,lesson_id,completed) VALUES(2,11,1);INSERT INTO exam_attempts(user_id,lesson_id,score,passed) VALUES(2,11,88,1);")
 const course=revisedPresentationCourses.find(c=>c.id===11)
 db.prepare('INSERT INTO lessons(id,title,description,duration,level,category,accent,content_json,cases_json,quiz_json) VALUES(?,?,?,?,?,?,?,?,?,?)').run(11,course.title,course.description,course.duration,course.level,course.category,'#52e3ff',JSON.stringify(course.content),JSON.stringify(course.cases),JSON.stringify(course.quiz))
 const secret='fixture-secret-at-least-32-characters'
 const env={JWT_SECRET:secret,DB:{exec:async sql=>db.exec(sql),batch:async statements=>statements.map(s=>s.run()),prepare(sql){let args=[];return{bind(...values){args=values;return this},first:async()=>db.prepare(sql).get(...args)||null,all:async()=>({results:db.prepare(sql).all(...args)}),run:async()=>{const r=db.prepare(sql).run(...args);return{meta:{changes:r.changes,last_row_id:Number(r.lastInsertRowid)}}}}}}}
 const token=id=>jwt.sign({id,session_version:0},secret,{issuer:'securelab',audience:'securelab-web',expiresIn:'1h'})
 const edits={'cover-title':'CIA — хадгалсан засвар','s2:0.2.0.1:t0':'Шинэ догол мөр'}
 const call=id=>worker.fetch(new Request('https://example.test/api/admin/lessons/11/presentation',{method:'PATCH',headers:{'content-type':'application/json',...(id?{authorization:'Bearer '+token(id)}:{})},body:JSON.stringify({edits,quiz:course.quiz})}),env,{})
 try{
  assert.equal((await call()).status,401)
  assert.equal((await call(2)).status,403)
  const result=await call(1);assert.equal(result.status,200,await result.text())
  const row=db.prepare('SELECT * FROM lessons WHERE id=11').get()
  assert.deepEqual(JSON.parse(row.content_json)[0].presentationEdits,edits)
  assert.equal(row.title,edits['cover-title'])
  assert.deepEqual(JSON.parse(row.cases_json),course.cases)
  assert.deepEqual(JSON.parse(row.quiz_json),course.quiz)
  assert.equal(db.prepare('SELECT score FROM exam_attempts').get().score,88)
  assert.equal(db.prepare('SELECT completed FROM progress').get().completed,1)
 }finally{db.close()}
})
