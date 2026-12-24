/* Хичээлийн удирдлага: слайд солих, дадлага, шалгах хуудас, асуулт */
(function(){
"use strict";
const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)],D=window.DECK,scene=window.__scene;
const slides=$$('.slide'),N=slides.length,dots=$('#dots'),cur$=$('#cur'),prog=$('#prog'),veil=$('#veil'),flash=$('#flash');let cur=-1;
slides.forEach((s,i)=>{const b=document.createElement('button');b.type='button';b.title=(i+1)+'';b.setAttribute('aria-label',(i+1)+'-р слайд');b.onclick=()=>go(i);dots.append(b)});
function go(i){i=Math.max(0,Math.min(N-1,i));if(i===cur)return;const dir=i>cur?1:-1,s=slides[i];
 slides.forEach((e,k)=>{e.classList.toggle('active',k===i);e.classList.toggle('past',k<i);e.inert=k!==i});
 [...dots.children].forEach((d,k)=>d.classList.toggle('on',k===i));cur$.textContent=String(i+1).padStart(2,'0');prog.style.width=(i+1)/N*100+'%';
 veil.className='v'+(s.dataset.veil||'l');
 if(cur>=0){flash.classList.remove('go');void flash.offsetWidth;flash.style.setProperty('--fx',{r:'30%',f:'50%'}[s.dataset.veil]||'70%');flash.classList.add('go')}
 cur=i;$('.inner',s).scrollTop=0;try{history.replaceState(null,'','#'+(i+1))}catch{}
 scene.setSlide(i,dir);const c=D.cfg[i];
 if(c.b&&s.classList.contains('rev'))setTimeout(()=>cur===i&&scene.morph(c.b),350);
}
function next(){const s=slides[cur],c=D.cfg[cur];
 if(c.b&&!s.classList.contains('rev'))return reveal(s);
 if(s.dataset.type==='quiz'){const q=quiz();if(q.at<q.n-1&&q.res[q.at]!==undefined)return show(q.at+1)}
 go(cur+1)}
const prev=()=>go(cur-1);
/* Дадлага: тайлбарыг нээхэд аюулын дүрс зөв үйлдлийн дүрс болж хувирна */
function reveal(s){const on=s.classList.toggle('rev'),c=D.cfg[slides.indexOf(s)];$('.reveal span',s).textContent=on?'Тайлбарыг нуух':'Тайлбарыг харах';$('.reveal',s).setAttribute('aria-expanded',on);if(on){scene.morph(c.b);setTimeout(()=>$('.sol',s).scrollIntoView({block:'nearest',behavior:'smooth'}),60)}else scene.morph(c.s,{tint:c.tint,jit:c.jit})}
$$('.reveal').forEach(b=>b.onclick=()=>reveal(b.closest('.slide')));
/* Гол санаа */
$$('button.ck').forEach(b=>b.onclick=()=>{const on=b.classList.toggle('on');b.setAttribute('aria-pressed',on);const a=$$('.ck',b.parentNode),n=a.filter(x=>x.classList.contains('on')).length;$('.ckn').textContent=n;if(on)scene.react(true);if(n===a.length&&on)scene.morph('check')});
/* Карт дарахад дүрс нь карттай тохирч хувирна */
$$('[data-shape]').forEach(e=>e.onclick=()=>{$$('[data-shape]',e.parentNode).forEach(x=>x.classList.toggle('act',x===e));scene.morph(e.dataset.shape)});
/* Асуулт */
const Q={at:0,res:[],n:$$('.qq').length},quiz=()=>Q;
function show(i){Q.at=i;$$('.qq').forEach((q,k)=>q.hidden=k!==i);$$('.qd').forEach((b,k)=>{b.classList.toggle('cur',k===i)});if(Q.res[i]===undefined)scene.morph('q')}
$$('.qd').forEach((b,i)=>b.onclick=()=>show(i));
$$('.qq').forEach((q,i)=>$$('.op',q).forEach(o=>o.onclick=()=>{if(Q.res[i]!==undefined)return;const ok=o.dataset.ok==='1';Q.res[i]=ok;o.classList.add(ok?'ok':'no');$$('.op',q).forEach(x=>{if(x.dataset.ok==='1')x.classList.add('ok');else if(x!==o)x.classList.add('dim')});
 $('.why',q).hidden=false;$$('.qd')[i].classList.add(ok?'ok':'no');const sc=Q.res.filter(Boolean).length,done=Q.res.filter(x=>x!==undefined).length;$('.qsc b').textContent=sc;
 scene.morph(ok?'check':'stop');scene.react(ok);
 const l=$('.qnext',q);l.hidden=false;l.textContent=done===Q.n?'Дүнгээ харах':'Дараагийн асуулт';l.scrollIntoView({block:'nearest',behavior:'smooth'});
 $('.qv').textContent=sc+' / '+Q.n;$('.qs').textContent=done<Q.n?'Бүх асуултад хариулаагүй байна':sc===Q.n?'Бүгд зөв. Гайхалтай!':'Улаан асуултуудын тайлбарыг дахин уншаарай'}));
$$('.qnext').forEach(b=>b.onclick=()=>{const k=[...Array(Q.n).keys()].find(j=>Q.res[j]===undefined);k===undefined?go(cur+1):show(k)});
$('.again').onclick=()=>{Q.res=[];$$('.qd,.op').forEach(e=>e.classList.remove('ok','no','dim'));$$('.why,.qnext').forEach(e=>e.hidden=true);$('.qsc b').textContent=0;$('.qv').textContent='0 / '+Q.n;$('.qs').textContent='Асуултад хариулаагүй байна';show(0);go(0)};
/* Товч, товшилт, шудрах, дугуй */
function fs(){const d=document,e=d.documentElement;try{(d.fullscreenElement||d.webkitFullscreenElement?(d.exitFullscreen||d.webkitExitFullscreen).call(d):(e.requestFullscreen||e.webkitRequestFullscreen).call(e))?.catch?.(()=>{})}catch{}}
$('#next').onclick=next;$('#prev').onclick=prev;$('#fs').onclick=fs;
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const t=e.target.closest('button'),k=e.key;if(t&&(k===' '||k==='Enter'))return;
 if(['ArrowRight','PageDown',' ','Enter'].includes(k)){e.preventDefault();next()}else if(['ArrowLeft','PageUp','Backspace'].includes(k)){e.preventDefault();prev()}
 else if(k==='Home')go(0);else if(k==='End')go(N-1);else if('fFаА'.includes(k))fs();
 else if(slides[cur].dataset.type==='quiz'){const j=({a:0,b:1,c:2,d:3,'1':0,'2':1,'3':2,'4':3})[k.toLowerCase()];if(j!==undefined)$$('.qq')[Q.at].querySelectorAll('.op')[j]?.click()}});
$('#deck').addEventListener('click',e=>{if(e.target.closest('button,a,[data-shape],.win')||getSelection()+''||innerWidth<innerHeight)return;e.clientX<innerWidth*.25?prev():next()});
let tx=0,ty=0;addEventListener('touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:true});
addEventListener('touchend',e=>{const x=e.changedTouches[0].clientX-tx,y=e.changedTouches[0].clientY-ty;if(Math.abs(x)>50&&Math.abs(x)>Math.abs(y)*1.5)x<0?next():prev()},{passive:true});
let lock=0;addEventListener('wheel',e=>{const t=Date.now(),i=$('.inner',slides[cur]);if(i.scrollHeight>i.clientHeight+4||t-lock<900||Math.abs(e.deltaY)<30)return;lock=t;e.deltaY>0?next():prev()},{passive:true});
window.__go=go;
const start=()=>go((parseInt(location.hash.slice(1),10)||1)-1);
Promise.race([document.fonts?document.fonts.load('900 100px MontserratEmb'):0,new Promise(r=>setTimeout(r,800))]).then(start,start);
})();
