(function(){
'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const svg=n=>`<svg class="i" viewBox="0 0 24 24"><path d="${ICONS[n]||''}"/></svg>`;
$$('i[data-ic]').forEach(e=>{e.outerHTML=svg(e.dataset.ic);});
const stage=$('#stage'),slides=$$('.slide'),N=slides.length;
let cur=0;const st=slides.map(()=>0);
const visited=new Set();
function reportProgress(){
 visited.add(cur);const complete=visited.size===N&&cur===N-1;
 $('#exam15').disabled=!complete;
 $('#exam15hint').textContent=complete?'Онолоо дуусгалаа. Шалгалтаа эхлүүлээрэй.':`Үзсэн слайд: ${visited.size} / ${N}. Бүх слайдыг үзээрэй.`;
 if(parent!==window)parent.postMessage({type:'cyber-intro-progress',slide:cur+1,total:N,visited:visited.size,complete},location.origin);
}
$('#exam15').addEventListener('click',e=>{e.stopPropagation();if(visited.size===N&&cur===N-1&&parent!==window)parent.postMessage({type:'cyber-intro-finish',slide:N,total:N,visited:N,complete:true},location.origin);});
/* segments */
const segs=$('#segs');slides.forEach((s,i)=>{const d=document.createElement('div');d.className='seg'+(s.dataset.mid?' mid':'');d.innerHTML='<i></i>';d.title=String(i+1);d.addEventListener('click',e=>{e.stopPropagation();go(i);});segs.appendChild(d);});
const segEls=$$('.seg');
function fit(){const s=Math.min(innerWidth/1920,innerHeight/1080);stage.style.transform=`translate(${(innerWidth-1920*s)/2}px,${(innerHeight-1080*s)/2}px) scale(${s})`;window.__scale=s;if(window.G)G.resize(Math.min(2,Math.max(1,s*(devicePixelRatio||1))));}
addEventListener('resize',fit);
function chrome(){const S=slides[cur];$('#cur').textContent=String(cur+1).padStart(2,'0');const l=$('#lvl');l.textContent=S.dataset.lvl||'';l.classList.toggle('mid',!!S.dataset.mid);
 stage.classList.toggle('wide',!!S.dataset.wide);
 segEls.forEach((e,i)=>{const ms=+slides[i].dataset.steps||0;const f=i<cur?1:i>cur?0:(ms?(st[i]+1)/ms:1);e.firstChild.style.width=(f*100)+'%';});}
function applyStep(i){const S=slides[i],s=st[i];$$('[data-step]',S).forEach(e=>{const k=+e.dataset.step;e.classList.toggle('act',k===s);e.classList.toggle('done',k<s);});if(window.G)G.step(i,s);HOOK[i]&&HOOK[i].step&&HOOK[i].step(s);chrome();}
function go(i,fromEnd){if(i<0||i>=N)return;const prev=cur;slides[cur].classList.remove('on');cur=i;const ms=+slides[i].dataset.steps||0;if(ms&&fromEnd)st[i]=ms-1;slides[i].classList.add('on');
 if(window.G)G.setSlide(i);if(ms)applyStep(i);HOOK[prev]&&prev!==i&&HOOK[prev].leave&&HOOK[prev].leave();HOOK[i]&&HOOK[i].enter&&HOOK[i].enter();chrome();try{history.replaceState(null,'','#'+(i+1));}catch(e){}reportProgress();}
function next(){const ms=+slides[cur].dataset.steps||0;if(ms&&st[cur]<ms-1){st[cur]++;applyStep(cur);return;}go(cur+1);}
function prev(){const ms=+slides[cur].dataset.steps||0;if(ms&&st[cur]>0){st[cur]--;applyStep(cur);return;}go(cur-1,true);}
addEventListener('keydown',e=>{if(e.key==='Escape'&&parent!==window){parent.postMessage({type:'cyber-intro-close'},location.origin);return;}if(e.altKey||e.ctrlKey||e.metaKey)return;const k=e.key;if(e.target.closest('#exam15')&&['Enter',' '].includes(k))return;
 if(['ArrowRight','PageDown',' ','Enter','ArrowDown'].includes(k)){e.preventDefault();next();}
 else if(['ArrowLeft','PageUp','Backspace','ArrowUp'].includes(k)){e.preventDefault();prev();}
 else if(k==='Home')go(0);else if(k==='End')go(N-1);
 else if(k==='f'||k==='F'){if(!document.fullscreenElement)document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen();else document.exitFullscreen();}});
function stageXY(e){const r=stage.getBoundingClientRect(),s=r.width/1920;return [(e.clientX-r.left)/s,(e.clientY-r.top)/s];}
stage.addEventListener('pointermove',e=>{const [x,y]=stageXY(e);if(window.G){G.mouse((x/1920-.6)*2,(y/1080-.5)*2);const k=G.pick(cur,x,y);stage.style.cursor=k?'pointer':'';}});
stage.addEventListener('click',e=>{if(e.target.closest('[data-i],button,.seg,.bar,.mail,.prac,.tester,.rules,.tgl,.net,.ix,.st,.so,.ck,.ai,.tile,.fn,.pc'))return;if(window.G){const [x,y]=stageXY(e);const k=G.pick(cur,x,y);if(k){HOOK[cur]&&HOOK[cur].pick&&HOOK[cur].pick(k);return;}}next();});
$('#next').addEventListener('click',e=>{e.stopPropagation();next();});$('#prev').addEventListener('click',e=>{e.stopPropagation();prev();});
$('#fs').addEventListener('click',e=>{e.stopPropagation();if(!document.fullscreenElement)document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen();else document.exitFullscreen();});
/* step elements clickable */
slides.forEach((S,i)=>$$('[data-step]',S).forEach(e=>e.addEventListener('click',ev=>{ev.stopPropagation();st[i]=+e.dataset.step;applyStep(i);})));
/* ---------- per-slide interactions ---------- */
const HOOK={};
// 2 globe focus
$$('.slide')[1].querySelectorAll('.c3 .card').forEach(c=>{c.addEventListener('mouseenter',()=>{G&&G.focus(1,c.dataset.k);hiA(1,c.dataset.k);});c.addEventListener('mouseleave',()=>{G&&G.focus(1,null);hiA(1,null);});});
function hiA(i,k){$$('.anc',slides[i]).forEach(a=>a.classList.toggle('hi',a.dataset.a===k));}
// 3 CIA
function cia(k){$$('.ai',slides[2]).forEach(a=>a.classList.toggle('act',a.dataset.k===k));G&&G.focus(2,k);hiA(2,k);}
$$('.ai',slides[2]).forEach(a=>a.addEventListener('click',e=>{e.stopPropagation();cia(a.dataset.k);}));
HOOK[2]={pick:k=>cia(k),enter(){hiA(2,$('.ai.act',slides[2]).dataset.k);}};
// 4 tiles
$$('.tile',slides[3]).forEach(t=>{t.addEventListener('mouseenter',()=>G&&G.focus(3,t.dataset.k));t.addEventListener('mouseleave',()=>G&&G.focus(3,null));t.addEventListener('click',e=>{e.stopPropagation();t.classList.toggle('flip');G&&G.focus(3,t.dataset.k);});});
// 5 password tester
const PW=[{p:'bataa1990',l:.2,c:0xff4d6d,col:'var(--red)',v:'СУЛ',t:'Нэр + төрсөн он — таахад амархан.',m:2,open:1},
 {p:'P@ssw0rd!',l:.35,c:0xffb547,col:'var(--amb)',v:'СУЛ',t:'Үсгийг тоо, тэмдгээр солих заль халдагчдад мэдэгдэж байгаа. Түгээмэл үг.',m:3,open:1},
 {p:'temee-shukher-sarmis',l:1,c:0x34f5c5,col:'var(--mint)',v:'ХҮЧТЭЙ',t:'Гурван санамсаргүй үг: урт, санахад амар. (Жишээ — яг үүнийг бүү ашигла.)',m:10,open:0}];
function pw(i){const o=PW[i];$$('.tab',slides[4]).forEach((t,j)=>t.classList.toggle('act',j===i));$('#pwv').textContent=o.p;$('#pwl').textContent=o.p.length+' тэмдэгт';$$('#pwm i').forEach((e,j)=>e.style.background=j<o.m?o.col:'');$('#pwd').innerHTML=`<b style="color:${o.col}">${o.v}</b><span>${o.t}</span>`;G&&G.state(4,{l:o.l,c:o.c,open:o.open});}
$$('.tab',slides[4]).forEach(t=>t.addEventListener('click',e=>{e.stopPropagation();pw(+t.dataset.pw);}));
HOOK[4]={enter(){pw(+($('.tab.act',slides[4]).dataset.pw));}};
// 6 phishing practice
function phCount(){const n=$$('.spot.f',slides[5]).length;$$('#phlg span').forEach(x=>x.classList.toggle('on',!!slides[5].querySelector('.spot.f[data-s="'+x.dataset.s+'"]')));$('#phs').innerHTML=n+'<small>/5</small>';G&&G.state(5,{n});$('#phall').textContent=n>=5?'Дахин эхлэх':'Бүгдийг харуулах';}
$$('.spot',slides[5]).forEach(s=>s.addEventListener('click',e=>{e.stopPropagation();$$('.spot',slides[5]).forEach(x=>x.classList.remove('last'));s.classList.add('f','last');phCount();}));
$('#phall').addEventListener('click',e=>{e.stopPropagation();const all=$$('.spot.f',slides[5]).length>=5;$$('.spot',slides[5]).forEach(s=>{s.classList.toggle('f',!all);s.classList.remove('last');});phCount();});
// 7 toggles
const tgs=$$('.tgl',slides[6]);let tgT=[];
function tgSync(){G&&G.state(6,tgs.map(t=>t.classList.contains('onx')));}
tgs.forEach(t=>t.addEventListener('click',e=>{e.stopPropagation();t.classList.toggle('onx');tgSync();}));
HOOK[6]={enter(){tgT.forEach(clearTimeout);if(!tgs.some(t=>t.classList.contains('onx'))){tgT=tgs.map((t,i)=>setTimeout(()=>{t.classList.add('onx');tgSync();},1300+i*900));}tgSync();},leave(){tgT.forEach(clearTimeout);}};
// 8 wifi
const WV={guest:['ДУНД','var(--amb)','Нууц үгтэй, ажилтнаас баталсан ч бусад хүмүүс мөн холбогдсон байгаа. Энгийн хайлтад болно, банкны апп-д мобайл дата илүү найдвартай.'],
 free:['БҮҮ','var(--red)','Ижил төстэй нэртэй нээлттэй цэг — хуурамч «ихэр» байж болно. Хэн удирдаж байгааг мэдэх боломжгүй.'],
 hot:['ЗӨВ','var(--mint)','Өөрийн мобайл дата өөрийн хамгаалалттай. Банк, чухал нэвтрэлтэд хамгийн тохиромжтой.']};
$$('.net',slides[7]).forEach(n=>n.addEventListener('click',e=>{e.stopPropagation();$$('.net',slides[7]).forEach(x=>{x.classList.remove('act','ok','bad','mid');});n.classList.add('act',n.dataset.c);const w=WV[n.dataset.k];$('#wv').innerHTML=`<b style="color:${w[1]}">${w[0]}</b>${w[2]}`;G&&G.state(7,n.dataset.k);}));
// 9 CSF
$$('.fn',slides[8]).forEach(f=>{f.addEventListener('mouseenter',()=>G&&G.focus(8,f.dataset.a));f.addEventListener('mouseleave',()=>G&&G.focus(8,null));f.addEventListener('click',e=>{e.stopPropagation();const on=!f.classList.contains('hi');$$('.fn',slides[8]).forEach(x=>x.classList.remove('hi'));if(on)f.classList.add('hi');G&&G.focus(8,on?f.dataset.a:null);});});
// 10 MFA flow text
const MF=['<b style="color:#fff">1.</b> Нууц үгээ оруулав. Гэхдээ нууц үг алдагдаж болно…','<b style="color:#fff">2.</b> Хоёр дахь хүчин зүйл: утсан дээрх апп эсвэл хамгаалалтын түлхүүр.','<b style="color:var(--mint)">3.</b> Нэг хүчин зүйл алдагдсан ч халдагч нөгөөг нь өгч чадахгүй бол нэвтэрч чадахгүй.'];
HOOK[9]={step(s){$('#mfaflow').innerHTML=MF[s];}};
// 11 none extra; 12 social
$$('.pc',slides[11]).forEach(p=>{p.addEventListener('mouseenter',()=>G&&G.focus(11,p.dataset.k));p.addEventListener('mouseleave',()=>G&&G.focus(11,null));p.addEventListener('click',e=>{e.stopPropagation();const on=!p.classList.contains('hi');$$('.pc',slides[11]).forEach(x=>x.classList.remove('hi'));if(on)p.classList.add('hi');G&&G.focus(11,on?p.dataset.k:null);});});
// 13 sorter
$$('.so',slides[12]).forEach(s=>s.addEventListener('click',e=>{e.stopPropagation();s.classList.add('rev');G&&G.state(12,s.dataset.v);}));
// 15 checklist
function ckSync(){const v=$$('.ck',slides[14]).map(c=>c.classList.contains('on'));$('#ckn').textContent=v.filter(Boolean).length;G&&G.state(14,v);}
$$('.ck',slides[14]).forEach(c=>c.addEventListener('click',e=>{e.stopPropagation();c.classList.toggle('on');ckSync();}));
window.goTo=(i,s)=>{go(i);if(s!=null){st[i]=s;applyStep(i);}};
window.__deck={go,next,prev,st,HOOK,pw,cia,ckSync,phCount,tgSync};
/* ---------- start ---------- */
function start(){fit();if(window.G)G.init(Math.min(2,Math.max(1,(window.__scale||1)*(devicePixelRatio||1))));const h=parseInt(location.hash.slice(1));go(h>=1&&h<=N?h-1:0);pw(0);}
const ready=document.fonts&&document.fonts.load?Promise.all(['700 40px OnestE','500 20px InterE','600 20px MonoE','700 20px InterE'].map(f=>document.fonts.load(f,'Өө Үү'))).catch(()=>{}):Promise.resolve();
Promise.race([ready,new Promise(r=>setTimeout(r,1500))]).then(start);
})();
