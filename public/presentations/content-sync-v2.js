(()=>{
 const all=(s,r=document)=>[...r.querySelectorAll(s)],one=(s,r=document)=>r.querySelector(s);
 const plain=s=>String(s||'').replace(/\*\*/g,'').replace(/^\s*[-*•]\s+/gm,'').trim();
 const put=(e,value)=>{if(e&&plain(e.textContent).replace(/\s+/g,' ')!==plain(value).replace(/\s+/g,' '))e.textContent=plain(value)};
 const blocks=s=>String(s||'').split(/\n+/).map(plain).filter(Boolean);
 const labeled=(e,value)=>{if(!e)return;const label=e.querySelector('.lb')?.cloneNode(true);e.replaceChildren();if(label){e.append(label,document.createTextNode(' '))}e.append(document.createTextNode(plain(value)))};
 function repeat(container,selector,items,update){
  if(!container)return;const nodes=all(selector,container),template=nodes[0];if(!template)return;
  items.forEach((item,i)=>{const node=nodes[i]||template.cloneNode(true);if(!nodes[i])container.append(node);node.hidden=false;update(node,item,i)});
  nodes.slice(items.length).forEach(n=>n.hidden=true);
 }
 let lastTab;
 addEventListener('message',event=>{
  if(event.source!==parent||event.origin!==location.origin||event.data?.type!=='lesson-content-update')return;
  const lesson=event.data.lesson;if(!lesson||typeof lesson!=='object')return;
  const slides=all('.slide'),revised=slides.some(s=>s.dataset.type==='cover');
  const cover=slides.find(s=>s.dataset.type==='cover')||slides[0];
  put(one('h1',cover),lesson.title);put(one('.lead',cover),lesson.description);
  if(revised){
   const chips=all('.chip',cover);put(chips[0],lesson.level);put(chips[1],lesson.duration);
   const goal=slides.find(s=>s.dataset.type==='goals');repeat(goal&&one('.goals',goal),'.gl',lesson.objectives||[],(n,t)=>put(one('p',n),t));
   slides.filter(s=>s.dataset.type==='theory').forEach((s,i)=>{
    const item=lesson.content?.[i];if(!item)return;put(one('h2',s),item.title);
    const points=blocks(item.text),list=one('.pts',s);
    if(list)repeat(list,'.pt',points,(n,t,j)=>{put(one('p',n),t);put(one('.pn',n),String(j+1).padStart(2,'0'))});
    else put(one('.big1 p',s),item.text);
    if(Array.isArray(item.process))all('.ps',s).forEach((n,j)=>{const t=item.process[j];n.hidden=!t;if(t)put(n.lastElementChild,t)});
   });
   slides.filter(s=>s.dataset.type==='case').forEach((s,i)=>{
    const item=lesson.cases?.[i];if(!item)return;put(one('h2',s),item.title);const body=one('.case .bd',s);if(body){body.replaceChildren();String(item.text||'').split(/\n\s*\n/).forEach((t,j,parts)=>{const p=document.createElement('p');if(j===parts.length-1)p.className='q';p.textContent=plain(t);body.append(p)})}
    labeled(one('.tsk>div',s),item.task);labeled(one('.ans .note>div',s),item.explanation||item.solution);
   });
   const summary=slides.find(s=>s.dataset.type==='summary');repeat(summary&&one('.chk',summary),'.ck',lesson.summary||[],(n,t)=>put(one('b',n),t));
   // Student payloads omit answers; only the administrator's preview updates practice answers.
   if(lesson.quiz?.every(q=>Number.isInteger(q.answer)))slides.filter(s=>s.dataset.type==='quiz').forEach(s=>all('.qq',s).forEach((n,i)=>{
    const q=lesson.quiz[i];if(!q)return;const heading=one('h3',n),small=heading?.querySelector('small')?.cloneNode(true);if(heading){heading.replaceChildren();if(small)heading.append(small);heading.append(document.createTextNode(plain(q.question)))}
    all('.op',n).forEach((o,j)=>{o.hidden=q.options[j]===undefined;put(o.lastElementChild,q.options[j]);o.dataset.ok=j===q.answer?'1':'0'});labeled(one('.qx .note>div',n),q.explain);
   }));
  }
  const tab=event.data.tab;
  if(tab&&tab!==lastTab){
   lastTab=tab;const type={meta:'cover',theory:'theory',case:'case',quiz:'quiz'}[tab];const target=Math.max(0,slides.findIndex(s=>s.dataset.type===type));
   if(one('.slide.on')&&Number(one('#cur')?.textContent)!==target+1)window.__deck?.go(target);
  }
  window.lessonText?.apply(lesson.content?.[0]?.presentationEdits||{},event.data.editable===true);
  dispatchEvent(new Event('resize'));
 });
})();
