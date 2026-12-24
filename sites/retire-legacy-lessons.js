// One-time content change requested for the existing published curriculum.
// Archive only the reviewed lesson IDs; later lessons and manual restores stay untouched.
const migrationKey='curriculum_intro_only_2026_12_01'
const legacyIds=[1,2,3,4,5,6,7,8,9,10,11,12,15,17,18,19]
const keeperTitle='Кибер аюулгүй байдал гэж юу вэ?'
export async function retireLegacyLessons(db){
  if(await db.prepare('SELECT value FROM system_meta WHERE key=?').bind(migrationKey).first())return
  const keeper=await db.prepare('SELECT id FROM lessons WHERE id=20 AND title=?').bind(keeperTitle).first()
  if(!keeper)return
  await db.batch([
    db.prepare(`UPDATE lessons SET archived=1,archived_at=CURRENT_TIMESTAMP WHERE id IN (${legacyIds.map(()=>'?').join(',')}) AND COALESCE(archived,0)=0`).bind(...legacyIds),
    db.prepare("INSERT INTO system_meta(key,value) VALUES(?,CURRENT_TIMESTAMP) ON CONFLICT(key) DO NOTHING").bind(migrationKey)
  ])
}
