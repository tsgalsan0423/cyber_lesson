(()=>{
const slideNodes=[...document.querySelectorAll('.slide')],total=slideNodes.length,lessonId=Number(document.body.dataset.lessonId),visited=new Set();
const finish=document.getElementById('lesson-exam');
function report(type='lesson-html-progress'){
 const slide=Number(document.getElementById('cur').textContent)||1;visited.add(slide);
 const complete=visited.size===total&&slide===total;
 if(finish){finish.disabled=!complete;finish.title=complete?'Шалгалтаа эхлүүлэх':'Бүх слайдыг үзсэний дараа нээгдэнэ';}
 if(parent!==window)parent.postMessage({type,lessonId,slide,total,visited:visited.size,complete},location.origin);
}
new MutationObserver(()=>report()).observe(document.getElementById('cur'),{childList:true,characterData:true,subtree:true});
report();
finish?.addEventListener('click',e=>{e.stopPropagation();if(!finish.disabled)report('lesson-html-finish');});
document.querySelectorAll('[data-return-course]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();if(parent!==window)parent.postMessage({type:'lesson-html-close',lessonId,reason:'catalog'},location.origin);}));
addEventListener('keydown',e=>{if(e.target.closest('#lesson-exam')&&['Enter',' '].includes(e.key))e.stopImmediatePropagation();if(e.key==='Escape'&&parent!==window){e.stopImmediatePropagation();parent.postMessage({type:'lesson-html-close',lessonId},location.origin);}},true);
})();