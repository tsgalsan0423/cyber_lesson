import React,{useEffect,useRef,useState} from 'react'
import {BookOpen,FileQuestion,Save,Undo2,Redo2,X} from 'lucide-react'
import {getLessonPresentation} from './lessonPresentation.js'
import './slide-text-editor.css'
const parse=(value,fallback=[])=>{if(Array.isArray(value))return value;try{return JSON.parse(value||'')}catch{return fallback}}
const copy=value=>JSON.parse(JSON.stringify(value))
export default function SlideTextEditor({lesson,request,onClose,onSaved}){
 const content=parse(lesson.content_json||lesson.content),initialEdits=content[0]?.presentationEdits||{},initialQuiz=parse(lesson.quiz_json||lesson.quiz)
 const [tab,setTab]=useState('theory'),[quiz,setQuiz]=useState(initialQuiz),[saving,setSaving]=useState(false),[error,setError]=useState(''),[dirty,setDirty]=useState(false),[history,setHistory]=useState({items:[copy(initialEdits)],index:0})
 const frame=useRef(null),editsRef=useRef(copy(initialEdits)),quizRef=useRef(copy(initialQuiz)),flushRef=useRef(null)
 const baseline=useRef(JSON.stringify({edits:initialEdits,quiz:initialQuiz})),saved=useRef(false)
 const presentation=getLessonPresentation(lesson)
 const updateDirty=()=>setDirty(JSON.stringify({edits:editsRef.current,quiz:quizRef.current})!==baseline.current)
 const sync=()=>frame.current?.contentWindow?.postMessage({type:'lesson-content-update',editable:true,lesson:{...lesson,content,cases:parse(lesson.cases_json||lesson.cases),quiz:initialQuiz}},location.origin)
 useEffect(()=>{
  const receive=e=>{
   if(e.origin!==location.origin||e.source!==frame.current?.contentWindow)return
   if(!['lesson-text-change','lesson-edit-flushed'].includes(e.data?.type)||!e.data.edits||typeof e.data.edits!=='object')return
   const next=e.data.edits
   if(JSON.stringify(next)!==JSON.stringify(editsRef.current)){
    editsRef.current=copy(next);setHistory(h=>{const items=[...h.items.slice(0,h.index+1),copy(next)].slice(-100);return {items,index:items.length-1}});updateDirty()
   }
   if(e.data.type==='lesson-edit-flushed')flushRef.current?.()
  }
  window.addEventListener('message',receive)
  const unload=e=>{if(!saved.current&&JSON.stringify({edits:editsRef.current,quiz:quizRef.current})!==baseline.current){e.preventDefault();e.returnValue=''}}
  window.addEventListener('beforeunload',unload)
  return()=>{window.removeEventListener('message',receive);window.removeEventListener('beforeunload',unload)}
 },[])
 const updateQuiz=(index,patch)=>{quizRef.current=quizRef.current.map((q,i)=>i===index?{...q,...patch}:q);setQuiz(copy(quizRef.current));updateDirty()}
 const undo=delta=>{const index=history.index+delta;if(index<0||index>=history.items.length)return;editsRef.current=copy(history.items[index]);setHistory({...history,index});frame.current?.contentWindow?.postMessage({type:'lesson-edit-replace',edits:editsRef.current},location.origin);updateDirty()}
 const close=()=>{if(dirty&&!window.confirm('Хадгалаагүй өөрчлөлт байна. Хадгалахгүйгээр хаах уу?'))return;onClose()}
 const save=async()=>{
  setSaving(true);setError('')
  try{
   await new Promise((resolve,reject)=>{const timer=setTimeout(()=>{flushRef.current=null;reject(new Error('Слайд бэлэн болоогүй байна. Дахин оролдоно уу.'))},4000);flushRef.current=()=>{clearTimeout(timer);flushRef.current=null;resolve()};frame.current.contentWindow.postMessage({type:'lesson-edit-flush'},location.origin)})
   await request(`/admin/lessons/${lesson.id}/presentation`,{method:'PATCH',body:JSON.stringify({edits:editsRef.current,quiz:quizRef.current})})
   saved.current=true;baseline.current=JSON.stringify({edits:editsRef.current,quiz:quizRef.current});setDirty(false);onSaved()
  }catch(e){setError(e.message)}finally{setSaving(false)}
 }
 const textProps=onChange=>({contentEditable:'plaintext-only',suppressContentEditableWarning:true,role:'textbox',onBlur:e=>onChange(e.currentTarget.innerText),onPaste:e=>{e.preventDefault();document.execCommand('insertText',false,e.clipboardData.getData('text/plain'))}})
 return <div className="slide-editor" role="dialog" aria-modal="true" aria-label="Слайд дээр шууд засах">
  <header className="slide-editor-toolbar">
   <div className="slide-editor-status"><b>Хичээл засварлах</b><small>{dirty?'Хадгалаагүй өөрчлөлттэй':'Текст дээр дарж шууд засна уу'}</small></div>
   <div className="slide-editor-tabs" role="tablist"><button role="tab" aria-selected={tab==='theory'} onClick={()=>setTab('theory')}><BookOpen size={16}/>Онол</button><button role="tab" aria-selected={tab==='quiz'} onClick={()=>setTab('quiz')}><FileQuestion size={16}/>Шалгалт</button></div>
   {tab==='theory'&&<div className="slide-editor-history"><button aria-label="Өөрчлөлт буцаах" title="Өөрчлөлт буцаах" disabled={history.index===0||saving} onClick={()=>undo(-1)}><Undo2 size={18}/></button><button aria-label="Өөрчлөлт сэргээх" title="Өөрчлөлт сэргээх" disabled={history.index===history.items.length-1||saving} onClick={()=>undo(1)}><Redo2 size={18}/></button></div>}
   <button className="slide-editor-save" disabled={saving} onClick={save}><Save size={17}/>{saving?'Хадгалж байна…':'Хадгалах'}</button><button aria-label="Засварлах цонх хаах" onClick={close} disabled={saving}><X size={21}/></button>
  </header>
  {error&&<div className="slide-editor-error" role="alert">{error}</div>}
  <main className="slide-editor-main">
   <iframe hidden={tab!=='theory'} ref={frame} src={`${presentation.url}?view=direct-editor-v1`} onLoad={sync} title={`${lesson.title} — текст дээр дарж засах`} sandbox="allow-scripts allow-same-origin" allow="fullscreen"/>
   {tab==='quiz'&&<div className="slide-editor-quiz"><h1>Шалгалт</h1><p>Асуулт, сонголт, тайлбар дээр дарж засна. Дугуй сонголтоор зөв хариултыг заана.</p>{quiz.map((q,i)=><section key={i}><small>АСУУЛТ {i+1}</small><h2 aria-label={`Асуулт ${i+1}`} {...textProps(question=>updateQuiz(i,{question}))}>{q.question}</h2><div className="slide-editor-options">{q.options.map((option,j)=><div key={j} className={q.answer===j?'correct':''}><input type="radio" name={`answer-${i}`} checked={q.answer===j} aria-label={`${i+1}-р асуултын ${j+1}-р зөв хариулт`} onChange={()=>updateQuiz(i,{answer:j})}/><span aria-label={`${i+1}-р асуултын ${j+1}-р сонголт`} {...textProps(value=>updateQuiz(i,{options:q.options.map((o,k)=>k===j?value:o)}))}>{option}</span></div>)}</div><b>Зөв хариултын тайлбар</b><p className="slide-editor-explanation" aria-label={`${i+1}-р тайлбар`} {...textProps(explain=>updateQuiz(i,{explain}))}>{q.explain}</p></section>)}</div>}
  </main>
 </div>
}
