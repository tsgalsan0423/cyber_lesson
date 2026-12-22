(function(){
'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const svg=n=>`<svg class="i" viewBox="0 0 24 24"><path d="${ICONS[n]||''}"/></svg>`;
$$('i[data-ic]').forEach(e=>{e.outerHTML=svg(e.dataset.ic);});
const stage=$('#stage'),slides=$$('.slide'),N=slides.length;
let cur=0;const st=slides.map(()=>0);
const HOOK={};
/* segments */
const segs=$('#segs');slides.forEach((s,i)=>{const d=document.createElement('div');d.className='seg'+(s.dataset.mid?' mid':'');d.innerHTML='<i></i>';d.title=String(i+1);d.addEventListener('click',e=>{e.stopPropagation();go(i);});segs.appendChild(d);});
const segEls=$$('.seg');
$('#tot').textContent=String(N).padStart(2,'0');
function fit(){const s=Math.min(innerWidth/1920,innerHeight/1080);stage.style.transform=`translate(${(innerWidth-1920*s)/2}px,${(innerHeight-1080*s)/2}px) scale(${s})`;window.__scale=s;if(window.G)G.resize(Math.min(2,Math.max(1,s*(devicePixelRatio||1))));}
addEventListener('resize',fit);
function chrome(){const S=slides[cur];$('#cur').textContent=String(cur+1).padStart(2,'0');const l=$('#lvl');l.textContent=S.dataset.lvl||'';l.classList.toggle('mid',!!S.dataset.mid);
 stage.classList.toggle('wide',!!S.dataset.wide);
 segEls.forEach((e,i)=>{const ms=+slides[i].dataset.steps||0;const f=i<cur?1:i>cur?0:(ms?(st[i]+1)/ms:1);e.firstChild.style.width=(f*100)+'%';});}
function applyStep(i){const S=slides[i],s=st[i];$$('[data-step]',S).forEach(e=>{const k=+e.dataset.step;e.classList.toggle('act',k===s);e.classList.toggle('done',k<s);});if(window.G)G.step(i,s);HOOK[i]&&HOOK[i].step&&HOOK[i].step(s);chrome();}
function go(i,fromEnd){if(i<0||i>=N)return;const prev=cur;slides[cur].classList.remove('on');cur=i;const ms=+slides[i].dataset.steps||0;if(ms&&fromEnd)st[i]=ms-1;slides[i].classList.add('on');
 if(window.G)G.setSlide(i);if(ms)applyStep(i);HOOK[prev]&&prev!==i&&HOOK[prev].leave&&HOOK[prev].leave();HOOK[i]&&HOOK[i].enter&&HOOK[i].enter();chrome();try{history.replaceState(null,'','#'+(i+1));}catch(e){}}
function next(){const ms=+slides[cur].dataset.steps||0;if(ms&&st[cur]<ms-1){st[cur]++;applyStep(cur);return;}go(cur+1);}
function prev(){const ms=+slides[cur].dataset.steps||0;if(ms&&st[cur]>0){st[cur]--;applyStep(cur);return;}go(cur-1,true);}
function full(){if(!document.fullscreenElement)document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen();else document.exitFullscreen();}
addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey)return;const k=e.key;
 if(['ArrowRight','PageDown',' ','Enter','ArrowDown'].includes(k)){e.preventDefault();next();}
 else if(['ArrowLeft','PageUp','Backspace','ArrowUp'].includes(k)){e.preventDefault();prev();}
 else if(k==='Home')go(0);else if(k==='End')go(N-1);
 else if(k==='f'||k==='F'||k==='ф'||k==='Ф')full();
 else if(HOOK[cur]&&HOOK[cur].answer){const m={a:0,b:1,c:2,d:3,'1':0,'2':1,'3':2,'4':3,'а':0,'б':1,'в':2,'г':3}[k.toLowerCase()];if(m!==undefined){e.preventDefault();HOOK[cur].answer(m);}}});
function stageXY(e){const r=stage.getBoundingClientRect(),s=r.width/1920;return [(e.clientX-r.left)/s,(e.clientY-r.top)/s];}
stage.addEventListener('pointermove',e=>{const [x,y]=stageXY(e);if(window.G){G.mouse((x/1920-.6)*2,(y/1080-.5)*2);const k=G.pick(cur,x,y);stage.style.cursor=k?'pointer':'';}});
stage.addEventListener('click',e=>{if(e.target.closest('[data-i],button,a,.seg,.bar,.pt,.gl,.ps,.dl,.ck,.op,.case,.qq,.qd,.proc,.res'))return;if(window.G){const [x,y]=stageXY(e);const k=G.pick(cur,x,y);if(k){HOOK[cur]&&HOOK[cur].pick&&HOOK[cur].pick(k);return;}}next();});
$('#next').addEventListener('click',e=>{e.stopPropagation();next();});$('#prev').addEventListener('click',e=>{e.stopPropagation();prev();});
$('#fs').addEventListener('click',e=>{e.stopPropagation();full();});
slides.forEach((S,i)=>$$('[data-step]',S).forEach(e=>e.addEventListener('click',ev=>{ev.stopPropagation();st[i]=+e.dataset.step;applyStep(i);})));
/* ---------- per-slide interactions ---------- */
let quiz=null;
slides.forEach((S,i)=>{
 const ty=S.dataset.type;let sel=null;
 const items=$$('[data-k]',S),labels=$$('.dl',S);
 const show=k=>{items.forEach(e=>e.classList.toggle('act',e.dataset.k===k));labels.forEach(a=>a.classList.toggle('hi',a.dataset.a===k));if(window.G)G.focus(i,k);};
 const bind=(e,k)=>{e.addEventListener('mouseenter',()=>show(k));e.addEventListener('mouseleave',()=>show(sel));e.addEventListener('click',ev=>{ev.stopPropagation();sel=sel===k?null:k;show(sel);});};
 items.forEach(e=>bind(e,e.dataset.k));labels.forEach(e=>bind(e,e.dataset.a));
 const H=HOOK[i]={enter(){show(sel);},pick(k){if(k[0]==='s'){st[i]=+k.slice(1);applyStep(i);return;}sel=sel===k?null:k;show(sel);}};
 if(ty==='case'){const btn=$('.rbtn2',S),lab=$('.rbtn2 span',S);
  H.step=s=>{S.classList.toggle('rev',s>=1);lab.textContent=s>=1?'Тайлбарыг нуух':'Тайлбарыг харах';if(window.G)G.state(i,s>=1);};
  btn.addEventListener('click',e=>{e.stopPropagation();st[i]=st[i]?0:1;applyStep(i);});
  H.pick=()=>{st[i]=st[i]?0:1;applyStep(i);};}
 if(ty==='summary'){const cks=$$('.ck',S);const sync=()=>{const v=cks.map(c=>c.classList.contains('on'));$('.ckn',S).textContent=v.filter(Boolean).length;if(window.G)G.state(i,v);};
  cks.forEach(c=>c.addEventListener('click',e=>{e.stopPropagation();c.classList.toggle('on');sync();}));
  H.pick=k=>{const c=cks[+k.slice(1)];if(c){c.classList.toggle('on');sync();}};H.enter=sync;}
 if(ty==='quiz'){const qs=$$('.qq',S),dots=$$('.qd',S),res=qs.map(()=>null);
  const upd=()=>{const k=res.filter(r=>r===true).length,d=res.filter(r=>r!==null).length;$('.qsc b',S).textContent=k;S.classList.toggle('fin',d===qs.length);
   dots.forEach((e,j)=>{e.classList.toggle('ok',res[j]===true);e.classList.toggle('no',res[j]===false);});
   $('.qfin span',S).innerHTML=k===qs.length?`Бүх асуултад зөв хариуллаа — <b style="color:#fff">${k}/${qs.length}</b>. Гайхалтай!`:`Таны оноо: <b style="color:#fff">${k}/${qs.length}</b>. Улаанаар тэмдэглэсэн асуултын тайлбарыг дахин уншаарай.`;
   quiz={k,n:qs.length,d};if(window.G)G.state(i,{cur:st[i],res:res.slice()});};
  H.step=s=>{qs.forEach((q,j)=>q.classList.toggle('on',j===s));upd();};
  qs.forEach((q,j)=>$$('.op',q).forEach(o=>o.addEventListener('click',e=>{e.stopPropagation();if(res[j]!==null)return;const ok=o.dataset.ok==='1';res[j]=ok;o.classList.add(ok?'ok':'no');if(!ok){const c=$('.op[data-ok="1"]',q);c&&c.classList.add('ok');}q.classList.add('done');upd();})));
  H.answer=m=>{const o=$$('.op',qs[st[i]])[m];o&&o.click();};
  $('.qreset',S).addEventListener('click',e=>{e.stopPropagation();res.fill(null);qs.forEach(q=>{q.classList.remove('done');$$('.op',q).forEach(o=>o.classList.remove('ok','no'));});st[i]=0;applyStep(i);});
  H.enter=upd;}
 if(ty==='end'){H.enter=()=>{const v=$('.qv',S),s=$('.qs',S);if(quiz&&quiz.d){v.innerHTML=quiz.k+'<small>/ '+quiz.n+'</small>';s.textContent=quiz.d<quiz.n?'Зарим асуултад хариулаагүй байна':(quiz.k===quiz.n?'Бүгд зөв — баяр хүргэе!':'Алдсан асуултаа дахин үзээрэй');}else{v.innerHTML='—';s.textContent='Шалгалтын слайд дээр хариулаарай';}};
  const rs=$('.restart',S);rs&&rs.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();go(0);});}
});
window.__deck={go,next,prev,st,HOOK};
/* ---------- start ---------- */
/* shrink text on slides that would run into the bottom bar (measured with every reveal open) */
function autoDense(){slides.forEach(S=>{const c=S.querySelector('.col');if(!c)return;const qq=$$('.qq',S);S.classList.add('rev','fin');qq.forEach(q=>q.classList.add('done'));
 const b=c.offsetTop+c.offsetHeight;S.classList.remove('rev','fin');qq.forEach(q=>q.classList.remove('done'));if(b>935)S.classList.add('dense');});}
function start(){autoDense();fit();if(window.G)G.init(Math.min(2,Math.max(1,(window.__scale||1)*(devicePixelRatio||1))));const h=parseInt(location.hash.slice(1));go(h>=1&&h<=N?h-1:0);}
const ready=document.fonts&&document.fonts.load?Promise.all(['700 40px OnestE','800 40px OnestE','500 20px InterE','600 20px MonoE','700 20px InterE'].map(f=>document.fonts.load(f,'Өө Үү 0123'))).catch(()=>{}):Promise.resolve();
Promise.race([ready,new Promise(r=>setTimeout(r,1500))]).then(start);
})();
