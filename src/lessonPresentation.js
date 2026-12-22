import {revisedPresentationCatalog} from '../shared/revised-presentation-catalog.js'
export const introPresentationUrl='/presentations/cyber-intro-v3.html'

export function hasIntroPresentation(lesson) {
  return lesson?.content?.some(story=>story.presentation==='cyber-intro')||lesson?.title==='Кибер аюулгүй байдал гэж юу вэ?'
}

export function getLessonPresentation(lesson){
  // Editors normalize the text fields and discard unknown content properties.
  // Keep an imported deck attached to its persistent lesson ID across those saves.
  const revised=revisedPresentationCatalog.find(c=>c.id===Number(lesson?.id))
  if(revised)return revised
  if(Number(lesson?.id)===20||hasIntroPresentation(lesson))return {url:introPresentationUrl,slideCount:15,channel:'cyber-intro',id:20}
  return null
}

// Keep the saved lesson as the source of truth, including administrator edits.
export function lessonSlides(lesson) {
  const content=Array.isArray(lesson?.content)?lesson.content:[]
  const cases=Array.isArray(lesson?.cases)&&lesson.cases.length?lesson.cases:content.filter(s=>s.example).map(s=>({...s,text:s.example,explanation:s.text}))
  const slides=[{kind:'cover',title:lesson.title,text:lesson.description,points:lesson.objectives||[]}]
  for(const story of content) {
    const paragraphs=String(story.text||'').split(/\n+/).map(s=>s.trim()).filter(Boolean)
    const chunks=[]
    let chunk=[],length=0
    for(const text of paragraphs) {
      if(chunk.length&&(chunk.length>=3||length+text.length>650)){chunks.push(chunk);chunk=[];length=0}
      chunk.push(text);length+=text.length
    }
    if(chunk.length||!chunks.length)chunks.push(chunk)
    chunks.forEach((points,index)=>slides.push({...story,kind:'theory',points,part:chunks.length>1?`${index+1} / ${chunks.length}`:null,diagram:index===0?story.diagram:null,process:index===chunks.length-1?story.process:null}))
  }
  cases.forEach(story=>slides.push({...story,kind:'practice'}))
  slides.push({kind:'summary',title:'Өдөр тутмын дадал',points:lesson.summary?.length?lesson.summary:content.map(s=>s.title),text:'Гол санаагаа давтаад шалгалтын хэсэгт шилжээрэй.'})
  return slides
}
