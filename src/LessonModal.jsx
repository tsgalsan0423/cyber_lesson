import React,{useEffect,useRef,useState} from 'react'
import {ArrowRight,Clock3,Maximize,Minimize,Shield,ShieldCheck,X} from 'lucide-react'
import {RichText} from './TheoryContent.jsx'
import LessonPresentation from './LessonPresentation.jsx'
import {getLessonPresentation} from './lessonPresentation.js'
import {randomQuiz,originalAnswers} from './quizOrder.js'

export default function LessonModal({ lesson, onClose, onComplete, onIntegrityFailure }) {
  const [expanded,setExpanded]=useState(false)
  const playerRef=useRef(null)
  useEffect(()=>{
    const changed=()=>setExpanded(!!document.fullscreenElement&&!!playerRef.current?.contains(document.fullscreenElement))
    document.addEventListener('fullscreenchange',changed)
    return()=>document.removeEventListener('fullscreenchange',changed)
  },[])
  const toggleExpanded=async()=>{
    if(expanded){setExpanded(false);if(document.fullscreenElement)try{await document.exitFullscreen()}catch{}}
    else{setExpanded(true);try{await playerRef.current?.requestFullscreen?.()}catch{}}
  }
  const [theoryReady,setTheoryReady]=useState(false)
  const [questions,setQuestions]=useState(()=>randomQuiz(lesson?.quiz||[]))
  const [page,setPage]=useState(0), [answers,setAnswers]=useState([]), [checked,setChecked]=useState(false)
  const [result,setResult]=useState(null), [saving,setSaving]=useState(false), [error,setError]=useState('')
  const [screenShield,setScreenShield]=useState(false),[guardError,setGuardError]=useState('')
  const [examStartMode,setExamStartMode]=useState(null),[examConsent,setExamConsent]=useState(false)
  const [resultSeconds,setResultSeconds]=useState(null)
  const examGuardRef=useRef(false),retryGuardRef=useRef(null),onCloseRef=useRef(onClose)
  useEffect(()=>{onCloseRef.current=onClose},[onClose])
  useEffect(()=>{setTheoryReady(false);setPage(0);setAnswers([]);setChecked(false);setResult(null);setResultSeconds(null);setError('');setScreenShield(false);setGuardError('');setExamStartMode(null);setExamConsent(false);examGuardRef.current=false;setQuestions(randomQuiz(lesson?.quiz||[]))},[lesson?.id])
  useEffect(()=>{
    if (!lesson) return
    const previous=document.body.style.overflow
    document.body.style.overflow='hidden'
    const escape=e=>{if(e.key==='Escape'){if(examStartMode)setExamStartMode(null);else if(expanded){setExpanded(false);if(document.fullscreenElement)document.exitFullscreen?.().catch(()=>{})}else onClose()}}
    window.addEventListener('keydown',escape)
    return()=>{document.body.style.overflow=previous;window.removeEventListener('keydown',escape)}
  },[lesson?.id,onClose,examStartMode,expanded])
  const quizStart=1
  const phase=page===0?'Онол':'Шалгалт'
  const index=page-quizStart,isQuiz=index>=0,quiz=questions[index]
  const phaseTabs=[['Онол',0],['Шалгалт',quizStart]]
  useEffect(()=>{
    if(!isQuiz||result||!questions.length)return
    document.body.classList.add('exam-secure-mode')
    const block=e=>e.preventDefault()
    const blockShortcut=e=>{
      if((e.ctrlKey||e.metaKey)&&['a','c','p','s','u','v','x'].includes(e.key.toLowerCase()))e.preventDefault()
      if(e.key==='PrintScreen')e.preventDefault()
    }
    const invalidate=async()=>{
      if(examGuardRef.current)return
      examGuardRef.current=true
      setScreenShield(true);setSaving(true);setGuardError('')
      try{
        await onComplete(lesson,[],{integrityFailure:true})
        onIntegrityFailure?.('Шалгалтын үеэр browser эсвэл цонх сольсон тул энэ оролдлогын оноо 0 боллоо. Та шалгалтыг дахин өгч болно.')
        onClose()
      }catch(e){examGuardRef.current=false;setGuardError(e.message);setSaving(false)}
    }
    retryGuardRef.current=invalidate
    const visibility=()=>{if(document.visibilityState==='hidden')invalidate()}
    const blur=()=>invalidate()
    document.addEventListener('visibilitychange',visibility)
    window.addEventListener('blur',blur)
    document.addEventListener('copy',block,true)
    document.addEventListener('cut',block,true)
    document.addEventListener('paste',block,true)
    document.addEventListener('contextmenu',block,true)
    document.addEventListener('dragstart',block,true)
    document.addEventListener('selectstart',block,true)
    window.addEventListener('keydown',blockShortcut,true)
    return()=>{
      document.body.classList.remove('exam-secure-mode')
      document.removeEventListener('visibilitychange',visibility)
      window.removeEventListener('blur',blur)
      document.removeEventListener('copy',block,true)
      document.removeEventListener('cut',block,true)
      document.removeEventListener('paste',block,true)
      document.removeEventListener('contextmenu',block,true)
      document.removeEventListener('dragstart',block,true)
      document.removeEventListener('selectstart',block,true)
      window.removeEventListener('keydown',blockShortcut,true)
      retryGuardRef.current=null
    }
  },[isQuiz,result,questions.length,lesson,onComplete,onClose,onIntegrityFailure])
  useEffect(()=>{
    if(!result){setResultSeconds(null);return}
    const started=Date.now()
    setResultSeconds(30)
    const countdown=window.setInterval(()=>setResultSeconds(Math.max(0,30-Math.floor((Date.now()-started)/1000))),1000)
    const closeTimer=window.setTimeout(()=>onCloseRef.current?.(),30000)
    return()=>{window.clearInterval(countdown);window.clearTimeout(closeTimer)}
  },[result])
  if (!lesson) return null
  const requestExamStart=(mode='start')=>{setExamConsent(false);setExamStartMode(mode)}
  const confirmExamStart=()=>{
    if(examStartMode==='retry'){
      setResult(null);setAnswers([]);setChecked(false);setQuestions(randomQuiz(lesson.quiz))
    }
    examGuardRef.current=false
    setPage(quizStart);setExamStartMode(null)
  }
  const finish=async()=>{
    setSaving(true);setError('')
    try{
      const score=Math.round(questions.filter((q,i)=>q.answer===answers[i]).length/questions.length*100)
      const saved=await onComplete(lesson,originalAnswers(questions,answers))
      setResult(saved||{score,completed:score>=50})
    }catch(e){setError(e.message)}finally{setSaving(false)}
  }
  const next=()=>{setPage(p=>p+1);setChecked(false)}
  return <div className="modal-bg lesson-modal-bg course-player-bg"><div ref={playerRef} className={`interactive-modal expanded-lesson course-player${expanded?' course-expanded':''}`} role="dialog" aria-modal="true" aria-label={lesson.title} style={{'--lesson-accent':lesson.accent}}>
    {screenShield&&<div className="exam-screen-shield" role="alert" aria-label="Шалгалт зогслоо">{guardError&&<><ShieldCheck/><h2>Оноог хадгалж чадсангүй</h2><p>{guardError}</p><button className="primary" onClick={()=>retryGuardRef.current?.()}>Дахин хадгалах</button></>}</div>}
    {examStartMode&&<div className="exam-warning-backdrop"><section className="exam-start-warning" role="alertdialog" aria-modal="true" aria-labelledby="exam-warning-title"><span className="exam-warning-icon"><Shield/></span><div className="eyebrow">ШАЛГАЛТЫН ЖУРАМ</div><h2 id="exam-warning-title">Шалгалт эхлэхээс өмнө дараах зүйлсийг анхаарна уу</h2><ul><li>Шалгалтын үед шалгалтын цонхоос гарах, өөр хэсэгт дарах, browser солих гэх мэт үйлдэл хийх үед шалгалтаас гаргаж, тухайн шалгалтын оноог <b>0</b> болгоно.</li><li>Copy, cut, paste, текст сонгох гэх мэт үйлдлүүд хийх боломжгүй.</li><li>Шалгалтаас гарсан тохиолдолд дахин өгөх боломжтой.</li><li>Шалгалт дууссанаас хойш 30 секундын дараа шалгалтын хариуг харуулсан цонх автоматаар хаагдана.</li></ul><label className="exam-consent"><input type="checkbox" checked={examConsent} onChange={e=>setExamConsent(e.target.checked)}/><span>Дээрх нөхцөлийг уншиж, зөвшөөрч байна.</span></label><div className="exam-warning-actions"><button className="back" onClick={()=>setExamStartMode(null)}>Буцах</button><button className="primary" disabled={!examConsent} onClick={confirmExamStart}>Зөвшөөрч эхлэх <ArrowRight/></button></div></section></div>}
    <div className="course-toolbar"><h2 title={lesson.title}>{lesson.title}</h2><div className="lesson-phases two-phases" aria-label="Хичээлийн бүтэц">{phaseTabs.map(([label,target])=><button key={label} className={phase===label?'active':''} disabled={saving||result!==null||isQuiz||(target===quizStart&&!theoryReady)} title={target===quizStart&&!theoryReady?'Онолын бүх слайдыг үзсэний дараа нээгдэнэ':undefined} onClick={()=>{if(target===quizStart)requestExamStart();else{setPage(target);setChecked(false)}}}>{label}</button>)}</div><button className="course-icon-button" aria-label="Бүтэн дэлгэцээр үзэх" onClick={toggleExpanded}><Maximize size={18}/></button><button className="course-icon-button" aria-label="Хаах" onClick={onClose}><X size={20}/></button></div>
    {expanded&&<div className="course-floating-controls"><button className="course-icon-button" aria-label="Жижигрүүлэх" onClick={toggleExpanded}><Minimize size={18}/></button><button className="course-icon-button" aria-label="Хаах" onClick={onClose}><X size={20}/></button></div>}
    <div className="lesson-scroll">
    {result?<div className="quiz-page"><div className="result-auto-close"><Clock3/> Хариуны цонх {resultSeconds??30} секундын дараа автоматаар хаагдана.</div><div className="story-visual">{result.completed?'🏆':'📚'}</div><h3>{result.score}% — {result.completed?'Тэнцсэн':'Тэнцсэнгүй'}</h3><p>{result.completed?'Энэ сэдвийн 100 XP таны ахицад тооцогдоно. Давтан үзэхэд XP нэмэгдэхгүй.':'Дүүргэх босго 50%. Тайлангаа уншаад сорилоо дахин өгөөрэй.'}</p>{questions.map((q,i)=>{const review=result.review?.[q.originalIndex];const correct=Number.isInteger(q.answer)&&q.answer>=0?q.answer:q.optionOrder.indexOf(review?.answer);return <div key={i} className="answer-review"><b>{answers[i]===correct?'✓':'✗'} {q.question}</b><p>Таны хариулт: {q.options[answers[i]]}</p><p>Зөв: {q.options[correct]}</p><RichText text={q.explain||review?.explain}/></div>})}</div>
    :page===0?<LessonPresentation key={lesson.id} lesson={lesson} presentation={getLessonPresentation(lesson)} embedded onClose={expanded?toggleExpanded:onClose} onExit={onClose} onReadComplete={()=>setTheoryReady(true)} onFinish={async()=>{setTheoryReady(true);if(document.fullscreenElement?.tagName==='IFRAME')try{await document.exitFullscreen()}catch{}requestExamStart()}}/>
    :quiz?<div className="quiz-page"><div className="quiz-badge">АСУУЛТ {index+1} / {questions.length} · БОСГО 50%</div><h3>{quiz.question}</h3><div className="quiz-options">{quiz.options.map((option,i)=><button key={i} disabled={checked} onClick={()=>setAnswers(a=>{const copy=[...a];copy[index]=i;return copy})} className={`${answers[index]===i?'selected':''} ${checked&&i===quiz.answer?'correct':''} ${checked&&answers[index]===i&&i!==quiz.answer?'wrong':''}`}><span>{String.fromCharCode(65+i)}</span>{option}</button>)}</div>{checked&&<div className="quiz-result success"><b>{answers[index]===quiz.answer?'Зөв хариуллаа!':'Зөв хариултын тайлбар'}</b><RichText text={quiz.explain}/></div>}</div>
    :<div className="quiz-page"><h3>Агуулга бэлтгэгдэж байна</h3><p>Энэ хичээлийн сорил хараахан нэмэгдээгүй байна.</p></div>}
    {error&&<div role="alert" className="error">{error}</div>}
    </div>
    {(isQuiz||result)&&<div className="lesson-nav">
    {result?<><button className="back" onClick={()=>{setPage(0);setResult(null);setAnswers([]);setChecked(false);setQuestions(randomQuiz(lesson.quiz))}}>Дахин унших</button><button className="primary" onClick={result.completed?onClose:()=>requestExamStart('retry')}>{result.completed?'Дуусгах':'Сорил дахин өгөх'}</button></>
    :quiz?<><span>{index+1} / {questions.length}</span><button className="primary" disabled={answers[index]===undefined||saving} onClick={Number.isInteger(quiz.answer)&&quiz.answer>=0?(!checked?()=>setChecked(true):index===questions.length-1?finish:next):(index===questions.length-1?finish:next)}>{saving?'Хадгалж байна…':Number.isInteger(quiz.answer)&&quiz.answer>=0?!checked?'Хариулт шалгах':index===questions.length-1?'Үр дүн харах':'Дараагийн асуулт':index===questions.length-1?'Үр дүн харах':'Дараагийн асуулт'}</button></>
    :<button className="primary" onClick={onClose}>Хаах</button>}
    </div>}
  </div></div>
}
