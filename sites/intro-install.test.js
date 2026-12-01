import test from 'node:test'
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import worker from '../dist/server/index.js'

test('existing published database receives separate intro lesson on startup',async()=>{
  const db=new DatabaseSync(':memory:')
  db.exec(`CREATE TABLE system_meta(key TEXT PRIMARY KEY,value TEXT);INSERT INTO system_meta VALUES('schema_version','2026-11-07-performance-v1');
    CREATE TABLE lessons(id INTEGER PRIMARY KEY,title TEXT,description TEXT,duration TEXT,level TEXT,category TEXT,video_url TEXT,accent TEXT,content_json TEXT,cases_json TEXT,quiz_json TEXT,image_url TEXT,objectives_json TEXT,summary_json TEXT);`)
  db.prepare('INSERT INTO lessons(id,title,content_json) VALUES(1,?,?)').run('Мэдээллийн аюулгүй байдал ба CIA гурвал','[]')
  const env={DB:{prepare(sql){let values=[];return {bind(...args){values=args;return this},first:async()=>db.prepare(sql).get(...values),all:async()=>({results:db.prepare(sql).all(...values)}),run:async()=>db.prepare(sql).run(...values)}}}}
  const response=await worker.fetch(new Request('https://example.test/api/health'),env,{})
  assert.equal(response.status,200,await response.text())
  assert.equal(db.prepare('SELECT count(*) n FROM lessons').get().n,2)
  const lesson=db.prepare('SELECT * FROM lessons WHERE id<>1').get()
  assert.equal(lesson.title,'Кибер аюулгүй байдал гэж юу вэ?')
  assert.equal(JSON.parse(lesson.content_json)[0].presentation,'cyber-intro')
  assert.equal(JSON.parse(lesson.quiz_json).length,6)
  db.close()
})
