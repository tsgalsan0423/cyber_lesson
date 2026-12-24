import test from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import path from 'node:path'
import {createDatabase} from './db.js'
import {installRevisedPresentations} from './install-revised-presentations.js'
import {revisedPresentationCourses} from './revised-presentation-courses.js'
import {cyberIntroCourse} from './cyber-intro-course.js'

test('lessons move to their slide deck ids with history, and later edits survive',async()=>{
  const directory=mkdtempSync(path.join(tmpdir(),'securelab-slides-'))
  delete process.env.DATABASE_URL
  process.env.DATABASE_PATH=path.join(directory,'test.db')
  const db=createDatabase()
  try{
    await db.exec(`CREATE TABLE curriculum_migrations(version TEXT PRIMARY KEY);
      CREATE TABLE lessons(id INTEGER PRIMARY KEY,title TEXT,description TEXT,duration TEXT,level TEXT,category TEXT,video_url TEXT,content_json TEXT,cases_json TEXT,quiz_json TEXT,objectives_json TEXT,summary_json TEXT,archived INTEGER DEFAULT 0,archived_at TEXT);
      CREATE TABLE progress(user_id INTEGER,lesson_id INTEGER,completed INTEGER);
      CREATE TABLE exam_attempts(id INTEGER PRIMARY KEY,user_id INTEGER,lesson_id INTEGER,score INTEGER);
      CREATE TABLE lesson_views(user_id INTEGER,lesson_id INTEGER);`)
    // Sequential ids, as on a new database, with an administrator's own lesson on a reserved id.
    const ordered=[...revisedPresentationCourses].sort((a,b)=>a.id-b.id)
    for(const [index,course] of ordered.entries())await db.run('INSERT INTO lessons(id,title) VALUES(?,?)',[index+1,course.title])
    await db.run('INSERT INTO lessons(id,title) VALUES(17,?)',[cyberIntroCourse.title])
    await db.run("INSERT INTO lessons(id,title) VALUES(19,'Own lesson')")
    const all=await db.all('SELECT id,title FROM lessons')
    for(const row of all)await db.run('INSERT INTO exam_attempts(user_id,lesson_id,score) VALUES(1,?,?)',[row.id,row.id])
    const scoreByTitle=new Map(all.map(row=>[row.title,row.id]))
    await installRevisedPresentations(db)
    for(const course of [...revisedPresentationCourses,{id:20,title:cyberIntroCourse.title}])assert.equal((await db.get('SELECT title FROM lessons WHERE id=?',[course.id])).title,course.title)
    const moved=await db.all('SELECT l.title,a.score FROM exam_attempts a JOIN lessons l ON l.id=a.lesson_id')
    assert.equal(moved.length,all.length)
    for(const row of moved)assert.equal(row.score,scoreByTitle.get(row.title),row.title)
    await db.run("UPDATE lessons SET description='Later edit' WHERE id=11")
    await installRevisedPresentations(db)
    assert.equal((await db.get('SELECT description FROM lessons WHERE id=11')).description,'Later edit')
  }finally{await db.close();rmSync(directory,{recursive:true,force:true})}
})
