// Direct text editing for the decks in revised-20261223. Same protocol as direct-text-v1.js.
// Keys start with "p" so that edits saved against the older slide layout ("s…") are never put on the wrong text.
(()=>{
 const fixed='script,style,svg,canvas,kbd,input,textarea,select,.key,.bignum,.qd,.qsc,.qnext,.reveal,.tally,.score,.lk>i,.op>i,.endrow';
 let enabled=false,edits={},originals=new Map(),nodes=new Map(),active=null;
 const send=type=>parent.postMessage({type,edits:{...edits}},location.origin);
 const textOf=e=>e.innerText.replace(/\r\n?/g,'\n');
 function replace(next){
  edits={...next};for(const [key,node] of nodes){const text=Object.hasOwn(edits,key)?edits[key]:originals.get(key);if(node.textContent!==text)node.textContent=text}
  dispatchEvent(new Event('resize'));
 }
 function apply(next,editable){
  enabled=editable===true;
  // Text inside a <button> cannot be edited in every browser, so the editor shows plain blocks instead.
  if(enabled)document.querySelectorAll('button.card,button.lk,button.op').forEach(b=>{const d=document.createElement('div');for(const a of b.attributes)if(a.name!=='type')d.setAttribute(a.name,a.value);d.append(...b.childNodes);b.replaceWith(d)});
  document.querySelectorAll('[data-lesson-text-wrap]').forEach(n=>n.replaceWith(document.createTextNode(n.textContent)));
  document.querySelectorAll('[data-lesson-text]').forEach(n=>{n.removeAttribute('data-lesson-text');n.removeAttribute('contenteditable');n.removeAttribute('tabindex')});
  nodes=new Map();const pending=[];
  [...document.querySelectorAll('.slide')].forEach((slide,si)=>{
   const semantic=new Map();if(si===0){const h=slide.querySelector('h1'),p=slide.querySelector('.tagline');if(h)semantic.set(h,'cover-title');if(p)semantic.set(p,'cover-description')}
   const pathOf=node=>{let el=node,path=[];while(el!==slide){path.unshift([...el.parentElement.children].indexOf(el));el=el.parentElement}return path.length?path.join('.'):0};
   [...slide.querySelectorAll('h1,h2,h3,h4,p,li')].forEach(node=>{if(![...semantic.keys()].some(e=>e.contains(node))&&!node.closest(fixed))semantic.set(node,`p${si}:${pathOf(node)}:t0`)});
   for(const [node,key] of semantic)pending.push({node,key});
   const walker=document.createTreeWalker(slide,NodeFilter.SHOW_TEXT);
   while(walker.nextNode()){
    const node=walker.currentNode,par=node.parentElement;
    if(!node.textContent.trim()||par.closest(fixed)||[...semantic.keys()].some(e=>e.contains(par)))continue;
    let el=par,path=[];while(el!==slide){path.unshift([...el.parentElement.children].indexOf(el));el=el.parentElement}
    pending.push({node,key:`p${si}:${path.length?path.join('.'):0}:t${[...par.childNodes].indexOf(node)}`,wrap:true});
   }
  });
  for(const entry of pending){let {node,key,wrap}=entry;if(wrap){const span=document.createElement('span');span.textContent=node.textContent;span.dataset.lessonTextWrap='';node.replaceWith(span);node=span}node.dataset.lessonText=key;nodes.set(key,node);if(!originals.has(key))originals.set(key,node.textContent)}
  replace(next||{});document.documentElement.classList.toggle('lesson-direct-edit',enabled);
 }
 window.lessonText={apply};
 const style=document.createElement('style');style.textContent='.lesson-direct-edit [data-lesson-text]{pointer-events:auto;cursor:text;white-space:pre-wrap;-webkit-user-select:text;user-select:text}.lesson-direct-edit .why[hidden]{display:block!important}.lesson-direct-edit [data-lesson-text]:hover{outline:1px dashed #55dcff;outline-offset:3px}.lesson-direct-edit [contenteditable]{outline:2px solid #55dcff!important;outline-offset:3px;background:#17385b80;caret-color:#fff}.lesson-direct-edit [data-lesson-text]:empty{display:inline-block;min-width:1em;min-height:1em}';document.head.append(style);
 function commit(node){const key=node.dataset.lessonText,value=textOf(node);if(value.length>7000){node.textContent=edits[key]??originals.get(key);return}if(value===originals.get(key))delete edits[key];else edits[key]=value;send('lesson-text-change')}
 addEventListener('click',e=>{
  if(!enabled)return;const node=e.target.closest('[data-lesson-text]');if(!node)return;
  e.preventDefault();e.stopImmediatePropagation();
  if(active===node)return;
  active?.blur();active=node;node.dataset.beforeEdit=node.textContent;node.contentEditable='plaintext-only';node.setAttribute('role','textbox');node.setAttribute('aria-label','Слайдын текст засах');node.focus();
 },true);
 addEventListener('pointerdown',e=>{if(enabled&&e.target.closest('[data-lesson-text]'))e.stopImmediatePropagation()},true);
 addEventListener('input',e=>{if(enabled&&e.target===active)commit(active)},true);
 addEventListener('focusout',e=>{if(e.target===active){commit(active);active.removeAttribute('contenteditable');active.removeAttribute('role');active.removeAttribute('aria-label');active=null;dispatchEvent(new Event('resize'))}},true);
 addEventListener('keydown',e=>{
  if(!enabled||!e.target.closest('[contenteditable]'))return;
  e.stopImmediatePropagation();
  if(e.key==='Escape'){e.preventDefault();active.textContent=active.dataset.beforeEdit;active.blur()}
 },true);
 addEventListener('paste',e=>{if(!enabled||!e.target.closest('[contenteditable]'))return;e.preventDefault();document.execCommand('insertText',false,e.clipboardData.getData('text/plain'))},true);
 addEventListener('drop',e=>{if(enabled&&e.target.closest('[contenteditable]'))e.preventDefault()},true);
 addEventListener('message',e=>{
  if(e.source!==parent||e.origin!==location.origin||!enabled)return;
  if(e.data?.type==='lesson-edit-flush'){active?.blur();send('lesson-edit-flushed')}
  if(e.data?.type==='lesson-edit-replace'){active?.blur();replace(e.data.edits||{})}
 });
})();
