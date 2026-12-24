import {revisedPresentationCourses} from '../server/revised-presentation-courses.js'
const version='revised_3d_presentations_20261201_v1'
export async function installRevisedPresentations(db){
  if(await db.prepare('SELECT value FROM system_meta WHERE key=?').bind(version).first())return
  const ids=revisedPresentationCourses.map(c=>c.id)
  const rows=(await db.prepare(`SELECT id,title FROM lessons WHERE id IN (${ids.map(()=>'?').join(',')})`).bind(...ids).all()).results||[]
  if(rows.length!==ids.length)return
  for(const course of revisedPresentationCourses){
    if(!rows.some(row=>Number(row.id)===course.id&&row.title===course.title))throw new Error('Хичээлийн нэр, дугаарыг тулгах шалгалт амжилтгүй: '+course.id)
  }
  const changes=revisedPresentationCourses.map(c=>db.prepare("UPDATE lessons SET description=?,duration=?,level=?,category=?,video_url='',content_json=?,cases_json=?,quiz_json=?,objectives_json=?,summary_json=?,archived=0,archived_at=NULL WHERE id=?").bind(c.description,c.duration,c.level,c.category,JSON.stringify(c.content),JSON.stringify(c.cases),JSON.stringify(c.quiz),JSON.stringify(c.objectives),JSON.stringify(c.summary),c.id))
  changes.push(db.prepare("INSERT INTO system_meta(key,value) VALUES(?,CURRENT_TIMESTAMP) ON CONFLICT(key) DO NOTHING").bind(version))
  await db.batch(changes)
}
