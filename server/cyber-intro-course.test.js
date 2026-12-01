import test from 'node:test'
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {cyberIntroCourse,ensureCyberIntroCourse} from './cyber-intro-course.js'
import {hasIntroPresentation} from '../src/lessonPresentation.js'
import {sortLessons} from './lesson-order.js'

test('intro is a separate lesson with its own exam, installed once without replacing edits or progress',async()=>{
  const sqlite=new DatabaseSync(':memory:')
  sqlite.exec(`CREATE TABLE lessons(id INTEGER PRIMARY KEY,title TEXT,description TEXT,duration TEXT,level TEXT,category TEXT,video_url TEXT,accent TEXT,content_json TEXT,cases_json TEXT,quiz_json TEXT,image_url TEXT,objectives_json TEXT,summary_json TEXT);CREATE TABLE progress(user_id INTEGER,lesson_id INTEGER,completed INTEGER);`)
  sqlite.prepare('INSERT INTO lessons(id,title,content_json) VALUES(1,?,?)').run('Мэдээллийн аюулгүй байдал ба CIA гурвал','[]')
  sqlite.exec('INSERT INTO progress VALUES(1,1,1)')
  const db={run:async(sql,args)=>sqlite.prepare(sql).run(...args)}
  await ensureCyberIntroCourse(db)
  await ensureCyberIntroCourse(db)
  let rows=sqlite.prepare('SELECT * FROM lessons').all()
  assert.equal(rows.length,2)
  const intro=rows.find(row=>row.title===cyberIntroCourse.title)
  assert.equal(hasIntroPresentation({...intro,content:JSON.parse(intro.content_json)}),true)
  assert.equal(JSON.parse(intro.quiz_json).length,6)
  assert.ok(cyberIntroCourse.quiz.every(q=>Number.isInteger(q.answer)&&q.options[q.answer]&&q.explain))
  assert.equal(sortLessons(rows)[0].id,intro.id)
  sqlite.prepare('UPDATE lessons SET title=? WHERE id=?').run('Админы шинэчилсэн нэр',intro.id)
  await ensureCyberIntroCourse(db)
  assert.equal(sqlite.prepare('SELECT count(*) n FROM lessons').get().n,2)
  assert.equal(sqlite.prepare('SELECT completed FROM progress').get().completed,1)
  sqlite.close()
})
