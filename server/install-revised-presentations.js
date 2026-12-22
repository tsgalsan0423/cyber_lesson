import {revisedPresentationCourses} from './revised-presentation-courses.js'
import {cyberIntroCourse} from './cyber-intro-course.js'

const version='revised-presentations-20261201-v1'
const children=['progress','exam_attempts','lesson_views']

// Slide decks are attached to fixed lesson ids (shared/revised-presentation-catalog.js),
// but a new database numbers these lessons differently. Move a lesson with its history.
async function moveLesson(tx,from,to){
  const {id,...row}=await tx.get('SELECT * FROM lessons WHERE id=?',[from])
  const columns=Object.keys(row)
  await tx.run(`INSERT INTO lessons (id,${columns.join(',')}) VALUES (?,${columns.map(()=>'?').join(',')})`,[to,...Object.values(row)])
  for(const table of children)await tx.run(`UPDATE ${table} SET lesson_id=? WHERE lesson_id=?`,[to,from])
  await tx.run('DELETE FROM lessons WHERE id=?',[from])
}

export async function installRevisedPresentations(db){
  if(await db.get('SELECT version FROM curriculum_migrations WHERE version=?',[version]))return
  const targets=[...revisedPresentationCourses,{id:20,title:cyberIntroCourse.title}]
  await db.transaction(async tx=>{
    const rows=await tx.all('SELECT id,title FROM lessons ORDER BY id')
    const found=targets.map(target=>({target:target.id,row:rows.find(row=>row.id===target.id&&row.title===target.title)||rows.find(row=>row.title===target.title)}))
    const missing=targets.filter((_,index)=>!found[index].row)
    if(missing.length)throw new Error(`Слайдтай хичээл олдсонгүй: ${missing.map(item=>item.title).join(', ')}`)
    const moves=found.filter(item=>item.row.id!==item.target)
    let spare=Math.max(20,...rows.map(row=>row.id))
    const moving=new Set(moves.map(item=>item.row.id))
    // An unrelated lesson on a reserved id gets a new id at the end.
    for(const {target} of moves)if(!moving.has(target)&&rows.some(row=>row.id===target))await moveLesson(tx,target,++spare)
    for(const item of moves){item.temporary=++spare;await moveLesson(tx,item.row.id,item.temporary)}
    for(const item of moves)await moveLesson(tx,item.temporary,item.target)
    for(const c of revisedPresentationCourses)await tx.run("UPDATE lessons SET description=?,duration=?,level=?,category=?,video_url='',content_json=?,cases_json=?,quiz_json=?,objectives_json=?,summary_json=?,archived=0,archived_at=NULL WHERE id=?",
      [c.description,c.duration,c.level,c.category,JSON.stringify(c.content),JSON.stringify(c.cases),JSON.stringify(c.quiz),JSON.stringify(c.objectives),JSON.stringify(c.summary),c.id])
    await tx.run('INSERT INTO curriculum_migrations (version) VALUES (?)',[version])
  })
  if(db.dialect==='postgres')await db.exec("SELECT setval(pg_get_serial_sequence('lessons','id'), (SELECT MAX(id) FROM lessons), true)")
}
