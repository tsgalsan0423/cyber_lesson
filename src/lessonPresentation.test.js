import test from 'node:test'
import assert from 'node:assert/strict'
import {lessonSlides,hasIntroPresentation,getLessonPresentation} from './lessonPresentation.js'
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


test('editing a lesson never detaches its imported presentation',()=>{
  const ids=[11,2,1,12,4,3,15,18,19,5,8,17,9,10,7,6]
  for(const id of ids){
    const edited={id:String(id),title:'Засварласан гарчиг',content:[{title:'Шинэ онол',text:'Админы зассан агуулга',task:'',icon:'shield',process:[],diagram:'',tone:'#22d3a7'}]}
    const deck=getLessonPresentation(edited)
    assert.equal(deck.id,id)
    assert.equal(deck.channel,'lesson-html')
  }
  assert.match(getLessonPresentation({id:11,title:'CIA гурвал',content:[]}).url,/01-cia-gurval\.html$/)
  assert.equal(getLessonPresentation({id:20,title:'Зассан суурь хичээл',content:[]}).channel,'cyber-intro')
  assert.equal(getLessonPresentation({id:999,title:'Шинэ хичээл',content:[{presentation:'revised-3d-20261201'}]}),null)
})
