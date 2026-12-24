import test from 'node:test'
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {retireLegacyLessons} from './retire-legacy-lessons.js'

test('archive only reviewed lessons once, preserving keeper, scores, later content and restores',async()=>{
  const sql=new DatabaseSync(':memory:')
  sql.exec('CREATE TABLE system_meta(key TEXT PRIMARY KEY,value TEXT);CREATE TABLE lessons(id INTEGER PRIMARY KEY,title TEXT,archived INTEGER DEFAULT 0,archived_at TEXT);CREATE TABLE progress(user_id INTEGER,lesson_id INTEGER,completed INTEGER);CREATE TABLE exam_attempts(id INTEGER,lesson_id INTEGER,score INTEGER)')
  for(const id of [1,2,3,4,5,6,7,8,9,10,11,12,15,17,18,19])sql.prepare('INSERT INTO lessons(id,title) VALUES(?,?)').run(id,'Хуучин хичээл '+id)
  sql.exec('INSERT INTO progress VALUES(1,1,1);INSERT INTO exam_attempts VALUES(1,1,85)')
  const db={prepare(statement){let args=[];return{bind(...values){args=values;return this},first:async()=>sql.prepare(statement).get(...args),run:()=>sql.prepare(statement).run(...args)}},batch:async statements=>{sql.exec('BEGIN');try{const result=statements.map(s=>s.run());sql.exec('COMMIT');return result}catch(e){sql.exec('ROLLBACK');throw e}}}
  await retireLegacyLessons(db)
  assert.equal(sql.prepare('SELECT count(*) n FROM lessons WHERE archived=1').get().n,0,'must keep all lessons when keeper is missing')
  sql.prepare('INSERT INTO lessons(id,title) VALUES(20,?)').run('Кибер аюулгүй байдал гэж юу вэ?')
  await retireLegacyLessons(db)
  assert.equal(sql.prepare('SELECT count(*) n FROM lessons WHERE archived=1').get().n,16)
  assert.equal(sql.prepare('SELECT id FROM lessons WHERE archived=0').get().id,20)
  assert.equal(sql.prepare('SELECT completed FROM progress').get().completed,1)
  assert.equal(sql.prepare('SELECT score FROM exam_attempts').get().score,85)
  sql.exec("UPDATE lessons SET archived=0,archived_at=NULL WHERE id=1;INSERT INTO lessons(id,title) VALUES(21,'Шинэ хичээл')")
  await retireLegacyLessons(db)
  assert.equal(sql.prepare('SELECT count(*) n FROM lessons WHERE archived=0').get().n,3)
  sql.close()
})
