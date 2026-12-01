import test from 'node:test'
import assert from 'node:assert/strict'
import {lessonSlides,hasIntroPresentation} from './lessonPresentation.js'
import {securityFoundationCourses} from '../server/security-foundations-course.js'
import {additionalCourses} from '../server/additional-courses.js'
import {cyberIntroCourse} from '../server/cyber-intro-course.js'
import {curriculum} from '../server/curriculum.js'

test('all existing lesson formats retain every theory paragraph and practice explanation',()=>{
  const lessons=[...securityFoundationCourses,...additionalCourses,...Object.values(curriculum).map(item=>({...item,content:item.steps}))]
  for(const lesson of lessons){
    const slides=lessonSlides(lesson)
    assert.equal(slides[0].kind,'cover')
    assert.equal(slides.at(-1).kind,'summary')
    const expected=(lesson.content||[]).flatMap(story=>String(story.text||'').split(/\n+/).map(p=>p.trim()).filter(Boolean))
    assert.deepEqual(slides.filter(s=>s.kind==='theory').flatMap(s=>s.points),expected)
    const cases=lesson.cases?.length?lesson.cases:(lesson.content||[]).filter(s=>s.example)
    assert.equal(slides.filter(s=>s.kind==='practice').length,cases.length)
    assert.ok(slides.filter(s=>s.kind==='practice').every(s=>s.explanation||s.solution))
    assert.ok(!slides.some(s=>s.kind==='quiz'))
  }
})
test('pagination preserves diagrams once, process once, and administrator edits',()=>{
  const story={title:'Шинэ агуулга',text:Array.from({length:7},(_,i)=>`Хэсэг ${i}`).join('\n\n'),diagram:'cia',process:['А','Б']}
  const lesson={title:'Шинэ хичээл',content:[story]}
  const slides=lessonSlides(lesson).filter(s=>s.kind==='theory')
  assert.equal(slides.length,3)
  assert.equal(slides.filter(s=>s.diagram).length,1)
  assert.equal(slides.filter(s=>s.process).length,1)
  assert.equal(hasIntroPresentation(lesson),false)
  assert.equal(hasIntroPresentation(cyberIntroCourse),true)
  assert.equal(hasIntroPresentation(securityFoundationCourses[0]),false)
  assert.equal(lessonSlides({...lesson,content:[{...story,text:'Шинэчилсэн текст'}]})[1].points[0],'Шинэчилсэн текст')
})
