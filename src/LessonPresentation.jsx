import React,{useEffect,useMemo,useRef,useState} from 'react'
import {BookOpen,Check,ChevronLeft,ChevronRight,Maximize,Shield, X} from 'lucide-react'
import TheoryContent,{RichText} from './TheoryContent.jsx'
import {introPresentationUrl,lessonSlides} from './lessonPresentation.js'
import './lesson-presentation.css'

const labels={cover:'ОНОЛ',theory:'ОНОЛ',practice:'ОНОЛ · БОДИТ ЖИШЭЭ',summary:'ОНОЛ · ДАВТЛАГА'}

export default function LessonPresentation({lesson,original=false,presentation=null,embedded=false,onClose,onExit,onReadComplete,onFinish}) {
  const htmlPresentation=presentation||(original?{url:introPresentationUrl,slideCount:15,channel:'cyber-intro',id:20}:null)
  const usesHtml=!!htmlPresentation
  const slides=useMemo(()=>lessonSlides(lesson),[lesson])
  const [index,setIndex]=useState(0),[revealed,setRevealed]=useState(false),[checked,setChecked]=useState([])
  const root=useRef(null),close=useRef(null),frame=useRef(null)
  const syncContent=()=>frame.current?.contentWindow?.postMessage({type:'lesson-content-update',lesson},location.origin)
  useEffect(()=>{if(usesHtml)syncContent()},[lesson,usesHtml])
  const visited=useRef(new Set([0]))
  const [allRead,setAllRead]=useState(false)
  const slide=slides[index]
  const move=delta=>setIndex(current=>Math.max(0,Math.min(slides.length-1,current+delta)))
  useEffect(()=>{
    setRevealed(false)
    if(usesHtml)return
    visited.current.add(index)
    const complete=visited.current.size===slides.length
    setAllRead(complete)
    if(complete&&index===slides.length-1)onReadComplete?.()
  },[index,usesHtml,slides.length,onReadComplete])
  useEffect(()=>{
    if(!usesHtml)return
    const progress=e=>{
      if(e.source!==frame.current?.contentWindow||e.origin!==location.origin)return
      const data=e.data
      if(htmlPresentation.channel==='lesson-html'&&data?.lessonId!==htmlPresentation.id)return
      if(data?.type===`${htmlPresentation.channel}-close`){(data.reason==='catalog'?(onExit||onClose):onClose)?.();return}
      if(![`${htmlPresentation.channel}-progress`,`${htmlPresentation.channel}-finish`].includes(data?.type)||data.total!==htmlPresentation.slideCount||!Number.isInteger(data.slide)||data.slide<1||data.slide>htmlPresentation.slideCount||!Number.isInteger(data.visited)||data.visited<1||data.visited>htmlPresentation.slideCount)return
      if(data.complete&&data.slide===htmlPresentation.slideCount&&data.visited===htmlPresentation.slideCount){onReadComplete?.();if(data.type===`${htmlPresentation.channel}-finish`)(onFinish||onClose)?.()}
    }
    window.addEventListener('message',progress)
    return()=>window.removeEventListener('message',progress)
  },[usesHtml,htmlPresentation?.channel,htmlPresentation?.id,htmlPresentation?.slideCount,onReadComplete,onFinish,onClose,onExit])
  useEffect(()=>{
    const previous=document.activeElement
    close.current?.focus()
    return()=>previous?.isConnected&&previous.focus?.()
  },[])
  useEffect(()=>{
    if(usesHtml)return
    const keys=e=>{
      if(e.altKey||e.ctrlKey||e.metaKey||e.target.closest('input,textarea,select'))return
      if(e.key===' '&&e.target.closest('button,a,summary'))return
      if(['ArrowRight','ArrowDown','PageDown',' '].includes(e.key)){e.preventDefault();move(1)}
      if(['ArrowLeft','ArrowUp','PageUp'].includes(e.key)){e.preventDefault();move(-1)}
      if(e.key==='Home'){e.preventDefault();setIndex(0)}
      if(e.key==='End'){e.preventDefault();setIndex(slides.length-1)}
    }
    window.addEventListener('keydown',keys)
    return()=>window.removeEventListener('keydown',keys)
  },[usesHtml,slides.length])
  const trapFocus=e=>{
    if(embedded||e.key!=='Tab')return
    const nodes=[...root.current.querySelectorAll('button:not(:disabled),iframe,[tabindex="0"]')]
    const first=nodes[0],last=nodes[nodes.length-1]
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  }
  const fullscreen=async()=>{
    try{if(document.fullscreenElement)await document.exitFullscreen();else await root.current?.requestFullscreen?.()}catch{}
  }
  return <div className={`lp-shell${embedded?' lp-embedded':''}`} ref={root} role={embedded?'region':'dialog'} aria-modal={embedded?undefined:true} aria-label={lesson.title} onKeyDown={trapFocus}>
    {!embedded&&<div className="lp-header"><div className="lp-brand"><Shield size={23}/><b>ХУРДАН</b><span>КИБЕР СУРГАЛТ</span></div><div className="lp-tools"><span className="lp-level">{lesson.level||'Сургалт'}</span><button onClick={fullscreen} aria-label="Бүтэн дэлгэцээр үзэх"><Maximize size={20}/></button><button ref={close} onClick={onClose} aria-label="Хичээл рүү буцах"><X size={22}/></button></div></div>}
    {usesHtml?<div className="lp-original"><iframe ref={frame} src={`${htmlPresentation.url}?view=content-sync-v1`} onLoad={syncContent} title={`${lesson.title} — ${htmlPresentation.slideCount} интерактив слайд`} sandbox="allow-scripts allow-same-origin" allow="fullscreen"/></div>:<>
      <main className={`lp-stage lp-${slide.kind}`} tabIndex={0} key={index}>
        <section className="lp-copy"><div className="lp-kicker">{labels[slide.kind]}{slide.part&&` · ${slide.part}`}</div><h2>{slide.title}</h2>
          {slide.kind==='cover'&&<><RichText text={slide.text}/><div className="lp-meta">{lesson.duration&&<span>{lesson.duration}</span>}{lesson.category&&<span>{lesson.category}</span>}</div><button className="lp-action" onClick={()=>{move(1);root.current.querySelector('main')?.focus()}}>Хичээлээ эхлэх</button></>}
          {slide.kind==='theory'&&<div className="lp-reading">{slide.points.map((point,i)=><div className="lp-point" key={i}><span className="lp-point-mark"/><RichText text={point}/></div>)}</div>}
          {slide.kind==='practice'&&<><RichText text={slide.text}/>{slide.task&&<div className="lp-task"><BookOpen size={22}/><RichText text={slide.task}/></div>}<button className="lp-action" onClick={()=>setRevealed(!revealed)} aria-expanded={revealed}>{revealed?'Тайлбарыг хураах':'Бодож үзээд тайлбарыг нээх'}</button></>}
          {slide.kind==='summary'&&<><RichText text={slide.text}/><div className="lp-checklist">{slide.points.map((point,i)=><button key={i} aria-pressed={checked.includes(i)} onClick={()=>setChecked(current=>current.includes(i)?current.filter(n=>n!==i):[...current,i])}><span>{checked.includes(i)&&<Check size={18}/>}</span><RichText text={point}/></button>)}</div><button className="lp-action" disabled={!allRead} onClick={onFinish||onClose}>Шалгалт руу орох</button>{!allRead&&<p className="lp-read-hint">Бүх слайдыг үзсэний дараа шалгалт нээгдэнэ. Үзсэн: {visited.current.size} / {slides.length}</p>}</>}
        </section>
        <div className="lp-visual">
          {slide.kind==='cover'?<><div className="lp-orbit"><Shield size={106} strokeWidth={1}/><span className="lp-orbit-tag">МЭДЛЭГ · ДАДАЛ · ХАМГААЛАЛТ</span></div>{slide.points.length>0&&<div className="lp-objectives"><h3>Энэ хичээлийн дараа та</h3>{slide.points.map((point,i)=><RichText key={i} text={point}/>)}</div>}</>
          :slide.kind==='theory'&&(slide.diagram||slide.process?.length)?<TheoryContent story={{...slide,text:' '}}/>
          :slide.kind==='practice'?<div className={`lp-answer ${revealed?'is-revealed':''}`}><Shield size={48}/><h3>{revealed?'Зөв үйлдэл ба тайлбар':'Та юу хийх вэ?'}</h3>{revealed?<RichText text={slide.explanation||slide.solution||'Энэ нөхцөлд хичээлээс сурсан хамгаалах алхмаа хэрэглээрэй.'}/>:<p>Хүсэлтийг шалгаж, эрсдэлийг таньж, хийх алхмаа өөрийн үгээр тайлбарлаарай.</p>}</div>
          :slide.kind==='summary'?<div className="lp-orbit"><Check size={100} strokeWidth={1}/><strong>{checked.length} / {slide.points.length}</strong><span>Давтсан гол санаа</span></div>
          :<div className="lp-topic-art"><img src={lesson.image_url||'/images/topic-11.svg'} alt=""/><span>МЭДЭЭЛЛЭЭ ХАМГААЛЪЯ</span></div>}
        </div>
      </main>
      <div className="lp-footer"><span className="lp-key-hint">← → Слайд солих</span><nav className="lp-progress" aria-label="Слайдууд">{slides.map((s,i)=><button key={i} aria-label={`${i+1}. ${s.title}`} aria-current={i===index?'step':undefined} className={i<=index?'is-filled':''} onClick={()=>setIndex(i)}/>)}</nav><span className="lp-count" aria-live="polite">{String(index+1).padStart(2,'0')} <span>/ {slides.length}</span></span><button className="lp-round" aria-label="Өмнөх слайд" disabled={index===0} onClick={()=>move(-1)}><ChevronLeft/></button><button className="lp-round" aria-label="Дараагийн слайд" disabled={index===slides.length-1} onClick={()=>move(1)}><ChevronRight/></button></div>
    </>}
  </div>
}
