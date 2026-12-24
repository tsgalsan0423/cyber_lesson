// Receives the saved lesson from the site and shows administrator edits on the slides in revised-20261223.
(()=>{
 const one=s=>document.querySelector(s),put=(e,value)=>{const text=String(value||'').trim();if(e&&text&&e.textContent!==text)e.textContent=text};
 let lastTab;
 addEventListener('message',event=>{
  if(event.source!==parent||event.origin!==location.origin||event.data?.type!=='lesson-content-update')return;
  const lesson=event.data.lesson;if(!lesson||typeof lesson!=='object')return;
  // Put text back before saved edits are applied again.
  const title=one('.slide h1'),lead=one('.slide .tagline');
  put(title,lesson.title);
  // The cover has its own opening line. Replace it only when an administrator has changed the description.
  if(lesson.description&&lesson.description!==lead?.dataset.description)put(lead,lesson.description);
  const tab=event.data.tab;
  if(tab&&tab!==lastTab){
   lastTab=tab;const type={meta:'cover',theory:'theory',case:'case',quiz:'quiz'}[tab];
   const target=[...document.querySelectorAll('.slide')].findIndex(s=>s.dataset.type===type);if(target>=0)window.__go?.(target);
  }
  window.lessonText?.apply(lesson.content?.[0]?.presentationEdits||{},event.data.editable===true);
 });
})();
