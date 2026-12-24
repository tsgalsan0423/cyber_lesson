(function(){
'use strict';
const T=window.THREE, W=1920, H=1080, D=Math.PI/180, PI=Math.PI;
const cv=document.getElementById('gl');
let R;
try{ R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'}); }
catch(e){ document.documentElement.classList.add('nogl'); window.G=null; return; }
R.setClearColor(0x000000,0);
R.outputEncoding=T.sRGBEncoding;
R.toneMapping=T.ACESFilmicToneMapping; R.toneMappingExposure=1.08;
const scene=new T.Scene();
scene.fog=new T.Fog(0x040a18,16,46);
const cam=new T.PerspectiveCamera(32,W/H,0.1,140); cam.position.set(0,0,13);

/* ---------- environment ---------- */
(function(){
 const pm=new T.PMREMGenerator(R), es=new T.Scene();
 es.add(new T.Mesh(new T.SphereGeometry(20,32,16),new T.MeshBasicMaterial({color:0x061024,side:T.BackSide})));
 const P=(c,x,y,z,w,h)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:c,side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);es.add(m);};
 P(0x9fefff,-8,7,7,9,3); P(0x2f6bff,10,2,-3,6,9); P(0xffffff,0,11,1,12,2); P(0x1a8cff,-7,-6,-8,10,4); P(0x55ffd8,10,-4,8,3,6); P(0x3355aa,0,-10,0,14,3);
 scene.environment=pm.fromScene(es,0.035).texture;
})();
scene.add(new T.AmbientLight(0x4466aa,0.55));
const key=new T.DirectionalLight(0xdfefff,1.25); key.position.set(-5,7,9); scene.add(key);
const rimL=new T.PointLight(0x38d8ff,1.6,40,1); rimL.position.set(5,4,-3); scene.add(rimL);
const rimL2=new T.PointLight(0x4a6bff,1.4,40,1); rimL2.position.set(-6,-3,-2); scene.add(rimL2);

const C={cy:0x3fe0ff,bl:0x3d7dff,mint:0x34f5c5,amb:0xffb547,red:0xff4d6d,wh:0xe8f4ff,vi:0x8f86ff};
/* ---------- textures ---------- */
function cnv(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return [c,c.getContext('2d')];}
const GLOW=(()=>{const [c,g]=cnv(128,128);const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.18,'rgba(255,255,255,.55)');r.addColorStop(.45,'rgba(255,255,255,.14)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,128,128);return new T.CanvasTexture(c);})();
const DOT=(()=>{const [c,g]=cnv(32,32);const r=g.createRadialGradient(16,16,0,16,16,16);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.4,'rgba(255,255,255,.8)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,32,32);return new T.CanvasTexture(c);})();
const ICT={};
function iconTex(name,lw){const k=name+(lw||'');if(ICT[k])return ICT[k];const [c,g]=cnv(256,256);g.translate(128,128);g.scale(8,8);g.translate(-12,-12);g.strokeStyle='#fff';g.lineWidth=lw||1.7;g.lineCap='round';g.lineJoin='round';g.shadowColor='rgba(255,255,255,.9)';g.shadowBlur=2;g.stroke(new Path2D(window.ICONS[name]));const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;ICT[k]=t;return t;}
/* ---------- materials ---------- */
const M={
 metal:(c=0x13284a,r=.26)=>new T.MeshPhysicalMaterial({color:c,metalness:.85,roughness:r,clearcoat:1,clearcoatRoughness:.15,envMapIntensity:1.35}),
 chrome:(c=0xb8d2f2)=>new T.MeshPhysicalMaterial({color:c,metalness:1,roughness:.16,envMapIntensity:1.6}),
 glass:(c=0x2a8cff,o=.25)=>new T.MeshPhysicalMaterial({color:c,metalness:.1,roughness:.05,transparent:true,opacity:o,envMapIntensity:2,clearcoat:1,side:T.DoubleSide,depthWrite:false}),
 emit:(c=C.cy,i=1.3)=>new T.MeshStandardMaterial({color:0x000000,emissive:c,emissiveIntensity:i,roughness:.4,metalness:0}),
 line:(c=C.cy,o=.6)=>new T.LineBasicMaterial({color:c,transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false}),
 add:(c=C.cy,o=1,map=null)=>new T.MeshBasicMaterial({color:c,map,transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,toneMapped:false}),
};
function glow(c,s,o=.8){const m=new T.SpriteMaterial({map:GLOW,color:c,transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false});const sp=new T.Sprite(m);sp.scale.set(s,s,1);return sp;}
function setOp(m,v){m.userData.op=v;}
function edges(geo,c=C.cy,o=.5,th=28){return new T.LineSegments(new T.EdgesGeometry(geo,th),M.line(c,o));}
function rrect(w,h,r){const s=new T.Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s;}
function ext(shape,depth,bev=.04,seg=3){const g=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:bev>0,bevelThickness:bev,bevelSize:bev,bevelSegments:seg,curveSegments:28});g.translate(0,0,-depth/2);return g;}
function ring(r,tube,c,o){return new T.Mesh(new T.TorusGeometry(r,tube,8,180),M.add(c,o));}
function fib(n,r){const a=[],ga=PI*(3-Math.sqrt(5));for(let i=0;i<n;i++){const y=1-(i/(n-1))*2,rr=Math.sqrt(1-y*y),th=ga*i;a.push(new T.Vector3(Math.cos(th)*rr*r,y*r,Math.sin(th)*rr*r));}return a;}
function pts(arr,c,size,op){return new T.Points(new T.BufferGeometry().setFromPoints(arr),new T.PointsMaterial({color:c,size,map:DOT,transparent:true,opacity:op,blending:T.AdditiveBlending,depthWrite:false,sizeAttenuation:true,toneMapped:false}));}
function ll(la,lo,r){la*=D;lo*=D;return new T.Vector3(r*Math.cos(la)*Math.cos(lo),r*Math.sin(la),r*Math.cos(la)*Math.sin(lo));}
function lineOf(points,c,o){return new T.Line(new T.BufferGeometry().setFromPoints(points),M.line(c,o));}
const asg=(o,p)=>{for(const k in p){o[k].copy(p[k]);}return o;};
const lerp=(a,b,t)=>a+(b-a)*t, clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const tmpC=new T.Color();
function mixHex(a,b,t){return tmpC.set(a).lerp(new T.Color(b),t).getHex();}
function netSphere(r,n,c,o){const g=new T.Group();const p=fib(n,r).map(v=>v.add(new T.Vector3((Math.random()-.5)*.25,(Math.random()-.5)*.25,(Math.random()-.5)*.25)));const seg=[];p.forEach((a,i)=>{const d=p.map((b,j)=>[a.distanceTo(b),j]).sort((x,y)=>x[0]-y[0]);for(let k=1;k<=2;k++){const b=p[d[k][1]];seg.push(a.x,a.y,a.z,b.x,b.y,b.z);}});const lg=new T.BufferGeometry();lg.setAttribute('position',new T.Float32BufferAttribute(seg,3));g.add(new T.LineSegments(lg,M.line(c,o*.5)));g.add(pts(p,c,.09,o));return g;}

/* ---------- reusable models ---------- */
function shieldShape(s){const p=new T.Shape();p.moveTo(0,1.2*s);p.quadraticCurveTo(.5*s,1.02*s,1*s,.95*s);p.lineTo(1*s,.15*s);p.bezierCurveTo(1*s,-.55*s,.52*s,-1.02*s,0,-1.32*s);p.bezierCurveTo(-.52*s,-1.02*s,-1*s,-.55*s,-1*s,.15*s);p.lineTo(-1*s,.95*s);p.quadraticCurveTo(-.5*s,1.02*s,0,1.2*s);return p;}
function makeShield(){
 const g=new T.Group();
 const outer=shieldShape(1); outer.holes.push(new T.Path(shieldShape(.84).getPoints(80).reverse()));
 const rim=new T.Mesh(ext(outer,.34,.07,5),M.chrome(0xa9c6ee)); g.add(rim);
 const innerM=M.metal(0x0b2147,.22); const inner=new T.Mesh(ext(shieldShape(.86),.18,.03,3),innerM); inner.position.z=-.03; g.add(inner);
 const loop=new T.LineLoop(new T.BufferGeometry().setFromPoints(shieldShape(.76).getPoints(120).map(p=>new T.Vector3(p.x,p.y,.11))),M.line(C.cy,.85)); g.add(loop);
 const loop2=new T.LineLoop(new T.BufferGeometry().setFromPoints(shieldShape(.68).getPoints(120).map(p=>new T.Vector3(p.x,p.y,.11))),M.line(C.bl,.35)); g.add(loop2);
 const c1=new T.Shape();c1.absarc(0,.2,.25,0,PI*2,false);
 const tr=new T.Shape();tr.moveTo(-.1,.08);tr.lineTo(.1,.08);tr.lineTo(.17,-.46);tr.lineTo(-.17,-.46);tr.closePath();
 const embM=M.emit(C.cy,2.4); const emb=new T.Mesh(new T.ExtrudeGeometry([c1,tr],{depth:.07,bevelEnabled:true,bevelThickness:.015,bevelSize:.015,bevelSegments:2,curveSegments:32}),embM); emb.position.z=.1; g.add(emb);
 const eg=glow(C.cy,2.2,.55); eg.position.z=.3; g.add(eg);
 const rimE=edges(rim.geometry,C.cy,.22,35); g.add(rimE);
 g.userData={embM,eg,loop};
 return g;
}
function makeLock(){
 const g=new T.Group();
 const bodyGeo=ext(rrect(1.7,1.35,.24),.6,.07,4);
 const bodyM=M.metal(0x10284d,.24); const body=new T.Mesh(bodyGeo,bodyM); body.position.y=-.35; g.add(body);
 const be=edges(bodyGeo,C.cy,.3,30); be.position.y=-.35; g.add(be);
 const piv=new T.Group(); piv.position.set(-.55,0,0); g.add(piv);
 const sh=new T.Group(); sh.position.x=.55; piv.add(sh);
 const cm=M.chrome(0xc4d8f2);
 const arc=new T.Mesh(new T.TorusGeometry(.55,.12,20,48,PI),cm); arc.position.y=.78; sh.add(arc);
 [-.55,.55].forEach(x=>{const l=new T.Mesh(new T.CylinderGeometry(.12,.12,.55,20),cm);l.position.set(x,.5,0);sh.add(l);});
 const c1=new T.Shape();c1.absarc(0,.06,.16,0,PI*2,false);const tr=new T.Shape();tr.moveTo(-.06,0);tr.lineTo(.06,0);tr.lineTo(.11,-.36);tr.lineTo(-.11,-.36);tr.closePath();
 const khM=M.emit(C.cy,2.4); const kh=new T.Mesh(new T.ExtrudeGeometry([c1,tr],{depth:.04,bevelEnabled:false,curveSegments:24}),khM); kh.position.set(0,-.3,.38); g.add(kh);
 const kg=glow(C.cy,1.4,.5); kg.position.set(0,-.35,.5); g.add(kg);
 g.userData={piv,khM,kg,open:0,openT:0,bodyM};
 g.userData.tick=(dt)=>{const u=g.userData;u.open=lerp(u.open,u.openT,clamp(dt*5));piv.position.y=u.open*.38;piv.rotation.y=-u.open*.9;};
 return g;
}
function token(icon,col=C.cy,r=.5){
 const g=new T.Group();
 const hg=new T.CylinderGeometry(r,r,.18,6,1); hg.rotateX(PI/2);
 const hexM=M.metal(0x10264a,.28); const hex=new T.Mesh(hg,hexM); g.add(hex);
 const rl=new T.LineSegments(new T.EdgesGeometry(hg,20),M.line(col,.85)); g.add(rl);
 const fm=M.add(col,1,iconTex(icon)); const face=new T.Mesh(new T.PlaneGeometry(r*1.25,r*1.25),fm); face.position.z=.1; g.add(face);
 const gl=glow(col,r*3.4,.35); gl.position.z=-.15; g.add(gl);
 g.userData={fm,rl,gl,col};
 g.userData.set=(c,lit)=>{fm.color.set(c);rl.material.color.set(c);gl.material.color.set(c);setOp(gl.material,lit*.5+.05);setOp(fm,.35+lit*.65);setOp(rl.material,.3+lit*.6);};
 return g;
}
function makePhone(screenDraw){
 const g=new T.Group();
 const bg=ext(rrect(1.0,2.0,.16),.09,.03); g.add(new T.Mesh(bg,M.metal(0x182c50,.3)));
 const e=edges(bg,C.cy,.25,30); g.add(e);
 const [c,x]=cnv(256,512); screenDraw(x,256,512); const t=new T.CanvasTexture(c); t.encoding=T.sRGBEncoding;
 const sm=new T.MeshBasicMaterial({map:t,toneMapped:false,transparent:true}); const s=new T.Mesh(new T.PlaneGeometry(.9,1.86),sm); s.position.z=.08; g.add(s);
 g.userData={sm,tex:t,canvas:c,ctx:x};
 return g;
}
function bgGrad(x,w,h){const gr=x.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#0b2448');gr.addColorStop(1,'#050f22');x.fillStyle=gr;x.fillRect(0,0,w,h);}
function drawIcon(x,name,cx,cy,s,col,lw){x.save();x.translate(cx,cy);x.scale(s/24,s/24);x.translate(-12,-12);x.strokeStyle=col;x.lineWidth=lw||1.8;x.lineCap='round';x.lineJoin='round';x.stroke(new Path2D(window.ICONS[name]));x.restore();}

/* ---------- background ---------- */
const bg=new T.Group(); scene.add(bg);
(function(){const a=[];for(let i=0;i<1400;i++){a.push(new T.Vector3((Math.random()-.5)*90,(Math.random()-.5)*50,-12-Math.random()*40));}bg.add(pts(a,0x6aa8ff,.16,.55));
 const grid=new T.GridHelper(80,64,0x1e4f9a,0x10305e);grid.position.set(0,-5.2,-6);grid.material.transparent=true;grid.material.opacity=.28;grid.material.depthWrite=false;bg.add(grid);})();

/* ---------- slide builders ---------- */
/* ================= lesson-deck builders ================= */
const NT={};
function numTex(s){if(NT[s])return NT[s];const [c,g]=cnv(256,256);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';
 g.font=(s.length>2?'800 84px':'800 116px')+" OnestE, InterE, sans-serif";g.shadowColor='rgba(255,255,255,.85)';g.shadowBlur=12;g.fillText(s,128,138);
 const t=new T.CanvasTexture(c);NT[s]=t;return t;}
function tokenN(s,col,r){const t=token('shield',col,r);t.userData.fm.map=numTex(s);return t;}
const pad2=i=>String(i).padStart(2,'0');
const keyN=k=>(k===null||k===undefined||k==='')?-1:+String(k).replace(/\D/g,'');
/* lesson hero scenes (written for the lessons' own kit) rendered inside this engine */
const CMg=T.ColorManagement;
function withCM(fn){const p=CMg.legacyMode;CMg.legacyMode=false;try{return fn();}finally{CMg.legacyMode=p;}}
function matsOf(root){const out=[];root.traverse(n=>{const ms=n.material?(Array.isArray(n.material)?n.material:[n.material]):[];ms.forEach(m=>{if(out.indexOf(m)<0)out.push(m);});});return out;}
/* fit every lesson scene into the same frame: measure its bounds over a few animation frames */
const HERO_BOX={w:5.9,h:5.3,max:1.25};
function heroBounds(kit,upd,root){const box=new T.Box3(),tmp=new T.Box3();
 [0,1.1,2.3,3.4,4.6,5.9].forEach(tt=>{withCM(()=>{kit.tick(tt);upd(tt);});root.updateMatrixWorld(true);
  kit.root.traverse(o=>{if(!o.visible||o.isSprite||o.isLine||!o.geometry)return;let p=o;while(p){if(!p.visible)return;if(p.scale.x<.05)return;p=p.parent;}
   if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();tmp.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld);box.union(tmp);});});
 return box;}
function hero(key){
 const g=new T.Group(),inner=new T.Group();g.add(inner);inner.rotation.x=.17;
 const proxy={add(o){if(o.isLight||o.isPoints)return;inner.add(o);}};
 let kit=null,upd=()=>{};
 withCM(()=>{kit=window.__FX_KIT(T,proxy);const S=window.__FX_SCENES||{};upd=(S[key]||S.cia)(kit)||(()=>{});});
 const mats=matsOf(inner);
 mats.forEach(m=>{m.userData.op=m.opacity;if(m.isMeshStandardMaterial)m.envMapIntensity=.6;});
 const bx=heroBounds(kit,upd,g);
 if(!bx.isEmpty()){const w=bx.max.x-bx.min.x,h=bx.max.y-bx.min.y,s=Math.min(HERO_BOX.w/w,HERO_BOX.h/h,HERO_BOX.max);
  inner.scale.setScalar(s);inner.position.set(-(bx.min.x+bx.max.x)/2*s,-(bx.min.y+bx.max.y)/2*s,0);}
 mats.forEach(m=>{m.opacity=m.userData.op;});
 return {g,tick(t){mats.forEach(m=>{m.opacity=m.userData.op;});withCM(()=>{kit.tick(t);upd(t);});mats.forEach(m=>{m.userData.op=m.opacity;});}};
}
const BUILD={};
// cover: the lesson's own 3D scene, big
BUILD.cover=sp=>{const g=new T.Group();const H=hero(sp.scene);g.add(H.g);
 const h1=glow(C.bl,12,.3);h1.position.z=-4;g.add(h1);const h2=glow(C.cy,6,.1);h2.position.set(0,.3,-2);g.add(h2);
 return {g,upd(t){H.tick(t);}};};
// practice case: lesson scene + alert token that turns into a shield when the answer is revealed
BUILD.case=sp=>{const g=new T.Group();const H=hero(sp.scene);H.g.scale.setScalar(.86);H.g.position.set(.35,-.25,0);g.add(H.g);
 const h1=glow(C.bl,10,.28);h1.position.z=-4;g.add(h1);
 const P=new T.Vector3(-2.2,2.1,1.1);
 const al=token('alert',C.amb,.5);al.position.copy(P);g.add(al);
 const ok=token('shieldok',C.mint,.5);ok.position.copy(P);ok.scale.setScalar(.01);g.add(ok);
 const wr=new T.Mesh(new T.TorusGeometry(.78,.018,8,72),M.add(C.amb,.55));wr.position.copy(P);g.add(wr);
 const rg=[];for(let i=0;i<3;i++){const r=new T.Mesh(new T.RingGeometry(.62,.66,72),M.add(C.mint,0));r.position.copy(P);g.add(r);rg.push(r);}
 const ag=glow(C.amb,2.6,.4);ag.position.copy(P);ag.position.z-=.2;g.add(ag);
 let rev=0,rv=0,bt=9;
 return {g,upd(t,dt){H.tick(t);rv=lerp(rv,rev,clamp(dt*4));bt+=dt;const y=P.y+Math.sin(t*1.2)*.08;
   al.position.y=ok.position.y=wr.position.y=y;ag.position.y=y;rg.forEach(r=>r.position.y=y);
   al.scale.setScalar(Math.max(.01,1-rv)*(1+Math.sin(t*4)*.05));al.rotation.y=Math.sin(t*1.3)*.5;al.userData.set(C.amb,1);
   ok.scale.setScalar(Math.max(.01,rv));ok.rotation.y=Math.sin(t*.9)*.4;ok.userData.set(C.mint,1);
   const c=mixHex(C.amb,C.mint,rv);wr.material.color.setHex(c);ag.material.color.setHex(c);wr.scale.setScalar(1+Math.sin(t*3)*.05);wr.rotation.x=Math.sin(t*.7)*.4;wr.rotation.y=t*.6;setOp(wr.material,.55);setOp(ag.material,.3+rv*.15);
   rg.forEach((r,i)=>{const p=clamp((bt-i*.2)/1.3);r.scale.setScalar(1+p*3.4);setOp(r.material,p>0&&p<1?(1-p)*.7:0);});},
  state(v){const n=v?1:0;if(n&&!rev)bt=0;rev=n;}};};
// goals: target + numbered tokens
BUILD.goals=sp=>{const g=new T.Group(),n=sp.n||3,pick=[];
 const tg=new T.Group();tg.rotation.set(.18,-.42,0);g.add(tg);
 const discG=new T.CylinderGeometry(1.95,1.95,.18,96);discG.rotateX(PI/2);const disc=new T.Mesh(discG,M.metal(0x0b1d3a,.3));tg.add(disc);tg.add(edges(discG,C.cy,.28,30));
 [1.8,1.38,.96,.55].forEach((r,i)=>{const m=new T.Mesh(new T.RingGeometry(r-.075,r,96),M.add(i%2?C.cy:C.bl,i%2?.8:.5));m.position.z=.1;tg.add(m);});
 const bull=new T.Mesh(new T.CircleGeometry(.3,48),M.emit(C.mint,1.8));bull.position.z=.1;tg.add(bull);const bg=glow(C.mint,1.9,.6);bg.position.z=.3;tg.add(bg);
 const hit=new T.Mesh(new T.RingGeometry(.34,.4,64),M.add(C.mint,0));hit.position.z=.12;tg.add(hit);
 const arr=new T.Group();tg.add(arr);const shaft=new T.Mesh(new T.CylinderGeometry(.035,.035,1.7,12),M.chrome());shaft.rotation.x=PI/2;shaft.position.z=.85;arr.add(shaft);
 const tip=new T.Mesh(new T.ConeGeometry(.09,.3,18),M.chrome(0xe8f0ff));tip.rotation.x=-PI/2;tip.position.z=-.05;arr.add(tip);
 for(let k=0;k<3;k++){const f=new T.Mesh(new T.PlaneGeometry(.42,.2),M.add(C.cy,.75));f.position.z=1.6;const fp=new T.Group();fp.rotation.z=k*PI*2/3;f.rotation.y=PI/2;f.position.y=.12;fp.add(f);arr.add(fp);}
 const tks=[];for(let i=0;i<n;i++){const t=tokenN(pad2(i+1),C.cy,.46);const a=PI/2+.5-i/n*PI*2;t.position.set(Math.cos(a)*2.95,Math.sin(a)*2.3,.6);g.add(t);t.children[0].userData.pick='g'+i;pick.push(t.children[0]);
  const ln=lineOf([new T.Vector3(0,0,0),t.position.clone().multiplyScalar(.78)],C.cy,.18);g.add(ln);tks.push({t,ln,s:1,l:.6,a});}
 const net=netSphere(4.2,120,C.bl,.25);g.add(net);const h=glow(C.bl,9,.3);h.position.z=-2;g.add(h);
 let foc=-1;
 return {g,pick,upd(t,dt){const P=4.6,u=(t%P)/P;let z,sc=1;
   if(u<.22){const e=u/.22;z=lerp(7.5,.12,1-Math.pow(1-e,3));}else if(u<.78){z=.12;}else if(u<.9){z=.12;sc=1-(u-.78)/.12;}else{z=7.5;sc=0;}
   arr.position.set(Math.sin(t*.5)*.02,0,z);arr.scale.setScalar(Math.max(.001,sc));arr.rotation.z=t*2;
   const hp=u>=.22&&u<.5?(u-.22)/.28:0;hit.scale.setScalar(1+hp*4);setOp(hit.material,hp>0?(1-hp)*.8:0);
   tg.rotation.y=-.42+Math.sin(t*.4)*.12;net.rotation.y=t*.04;
   tks.forEach((o,i)=>{const f=foc===i;o.s=lerp(o.s,f?1.3:1,clamp(dt*6));o.t.scale.setScalar(o.s);o.t.rotation.y=Math.sin(t*.8+i)*.35;o.t.position.y=Math.sin(o.a)*2.3+Math.sin(t*1.2+i)*.06;
    o.l=lerp(o.l,foc<0?.65:f?1:.28,clamp(dt*6));o.t.userData.set(f?C.mint:C.cy,o.l);setOp(o.ln.material,f?.7:.16);o.ln.material.color.setHex(f?C.mint:C.cy);});},
  focus(k){foc=keyN(k);}};};
// theory: emblem + numbered satellites (one per bullet)
BUILD.orbit=sp=>{const g=new T.Group(),n=sp.n||0,pick=[];
 const em=token(sp.icon||'shield',C.cy,.95);em.userData.set(C.cy,1);g.add(em);
 const r1=ring(1.42,.012,C.cy,.55);g.add(r1);const r2=ring(1.72,.008,C.bl,.4);g.add(r2);
 const dash=new T.Group();for(let i=0;i<54;i++){const a=i/54*PI*2;const m=new T.Mesh(new T.BoxGeometry(.11,.024,.024),M.add(C.cy,.4));m.position.set(Math.cos(a)*2.08,Math.sin(a)*2.08,0);m.rotation.z=a+PI/2;dash.add(m);}g.add(dash);
 const net=netSphere(4.1,150,C.bl,.3);g.add(net);
 const h=glow(C.bl,9,.3);h.position.z=-2;g.add(h);const h2=glow(C.cy,4.2,.18);h2.position.z=-.5;g.add(h2);
 const sats=[];const RX=2.9,RY=2.15;
 for(let i=0;i<n;i++){const tk=tokenN(pad2(i+1),C.cy,.45);g.add(tk);tk.children[0].userData.pick='p'+i;pick.push(tk.children[0]);
  const bg=new T.BufferGeometry();bg.setAttribute('position',new T.Float32BufferAttribute([0,0,0,0,0,0],3));const beam=new T.Line(bg,M.line(C.cy,.15));beam.frustumCulled=false;g.add(beam);
  const pu=glow(C.wh,.55,0);g.add(pu);sats.push({tk,beam,pu,s:1,l:.6});}
 const deco=[];if(n<2){['lock','key','eye','wifi','mail','finger'].forEach((ic,i)=>{const tk=token(ic,i%2?C.cy:C.mint,.3);tk.userData.set(tk.userData.col,.5);g.add(tk);deco.push(tk);});}
 let foc=-1;
 return {g,pick,upd(t,dt){em.rotation.y=Math.sin(t*.6)*.45;em.position.y=Math.sin(t*.9)*.06;r1.rotation.x=Math.sin(t*.4)*.5;r1.rotation.y=t*.5;r2.rotation.x=t*.3;r2.rotation.y=Math.cos(t*.3)*.6;dash.rotation.z=-t*.12;net.rotation.y=t*.04;
  sats.forEach((o,i)=>{const a=PI*.78-i/Math.max(n,1)*PI*2+t*.05;const x=Math.cos(a)*RX,y=Math.sin(a)*RY+Math.sin(t*1.2+i)*.05,z=Math.sin(a)*.5;o.tk.position.set(x,y,z);
   const f=foc===i;o.s=lerp(o.s,f?1.32:1,clamp(dt*6));o.tk.scale.setScalar(o.s);o.tk.rotation.y=Math.sin(t*.8+i)*.35;
   o.l=lerp(o.l,foc<0?.65:f?1:.25,clamp(dt*6));o.tk.userData.set(f?C.mint:C.cy,o.l);
   const p=o.beam.geometry.attributes.position;p.setXYZ(1,x,y,z);p.needsUpdate=true;setOp(o.beam.material,f?.75:.14);o.beam.material.color.setHex(f?C.mint:C.cy);
   const u=(t*.7)%1;o.pu.position.set(x*u,y*u,z*u);setOp(o.pu.material,f?.9*Math.sin(u*PI):0);});
  deco.forEach((d,i)=>{const a=i/deco.length*PI*2+t*.08;d.position.set(Math.cos(a)*2.95,Math.sin(a)*2.15,Math.sin(a)*.6-.4);d.rotation.y=Math.sin(t+i)*.4;});},
  focus(k){foc=keyN(k);}};};
// theory with diagram: flow of nodes, labels anchored in HTML
BUILD.flow=sp=>{const g=new T.Group(),n=sp.n||3,anchors={},pick=[];const cols=[C.cy,C.vi,C.mint,C.amb,C.bl];
 const P=[];for(let i=0;i<n;i++){const u=n>1?i/(n-1):.5;P.push(new T.Vector3(-1.75+Math.sin(u*PI)*1.05,2.05-u*4.1,0));}
 const nodes=P.map((p,i)=>{const o=new T.Group();o.position.copy(p);g.add(o);const col=cols[i%5];const tk=tokenN(pad2(i+1),col,.55);o.add(tk);
  const rr=ring(.82,.01,col,.5);o.add(rr);const gg=glow(col,2,.25);gg.position.z=-.2;o.add(gg);tk.children[0].userData.pick='d'+i;pick.push(tk.children[0]);
  const a=new T.Object3D();a.position.set(.95,0,0);o.add(a);anchors['d'+i]=a;return {o,tk,rr,gg,col,s:1,l:.7};});
 const links=[];for(let i=0;i<n-1;i++){const A=P[i],Bp=P[i+1];const mid=A.clone().lerp(Bp,.5).add(new T.Vector3(-1.05,0,.5));const cur=new T.QuadraticBezierCurve3(A,mid,Bp);
  g.add(new T.Mesh(new T.TubeGeometry(cur,48,.02,8,false),M.add(C.bl,.55)));const pus=[];for(let q=0;q<3;q++){const pu=glow(C.wh,.42,.9);g.add(pu);pus.push({pu,off:q/3});}links.push({cur,pus});}
 const spine=new T.Group();g.add(spine);for(let i=0;i<26;i++){const m=new T.Mesh(new T.BoxGeometry(.02,.09,.02),M.add(C.cy,.3));m.position.set(-3.15,2.4-i*.19,0);spine.add(m);}
 const net=netSphere(3.7,110,C.bl,.22);net.position.x=.5;g.add(net);const h=glow(C.bl,9,.28);h.position.z=-2;g.add(h);
 let foc=-1;
 return {g,anchors,pick,upd(t,dt){nodes.forEach((N,i)=>{const f=foc===i;N.s=lerp(N.s,f?1.22:1,clamp(dt*6));N.o.scale.setScalar(N.s);N.tk.rotation.y=Math.sin(t*.7+i)*.4;
   N.l=lerp(N.l,foc<0?.8:f?1:.3,clamp(dt*6));N.tk.userData.set(N.col,N.l);N.rr.rotation.x=t*.6+i;N.rr.rotation.y=t*.4;setOp(N.rr.material,f?.9:.4);setOp(N.gg.material,f?.55:.2);});
   links.forEach(L=>L.pus.forEach(p=>{const u=(t*.3+p.off)%1;p.pu.position.copy(L.cur.getPoint(u));setOp(p.pu.material,Math.sin(u*PI)*.9);}));
   spine.children.forEach((m,i)=>setOp(m.material,.12+.35*Math.max(0,Math.sin(t*2-i*.35))));net.rotation.y=t*.05;},
  focus(k){foc=keyN(k);}};};
// theory with ordered steps: rising path, current step glows
BUILD.steps=sp=>{const g=new T.Group(),n=sp.n||4,pick=[];
 const P=[];for(let i=0;i<n;i++){const u=n>1?i/(n-1):.5;P.push(new T.Vector3(-2.35+u*4.5,-1.75+u*3.4,Math.sin(u*PI)*.7));}
 const curv=new T.CatmullRomCurve3(P.length>1?P:[P[0],P[0].clone().add(new T.Vector3(.01,0,0))]);
 g.add(new T.Mesh(new T.TubeGeometry(curv,140,.025,8,false),M.add(C.bl,.45)));
 const nodes=P.map((p,i)=>{const o=new T.Group();o.position.copy(p);g.add(o);
  const pg=new T.CylinderGeometry(.62,.7,.14,48);const pad=new T.Mesh(pg,M.metal(0x10284d,.3));pad.position.y=-.62;o.add(pad);const pe=edges(pg,C.cy,.35,30);pe.position.y=-.62;o.add(pe);
  const halo=new T.Mesh(new T.RingGeometry(.74,.82,64),M.add(C.cy,0));halo.rotation.x=-PI/2;halo.position.y=-.53;o.add(halo);
  const tk=tokenN(pad2(i+1),C.cy,.42);o.add(tk);tk.children[0].userData.pick='s'+i;pick.push(tk.children[0]);return {o,tk,halo,s:1,y:p.y};});
 const runner=glow(C.wh,.95,1);g.add(runner);const rc=new T.Mesh(new T.SphereGeometry(.07,16,12),M.emit(C.wh,2.5));g.add(rc);
 const fin=token('shieldok',C.mint,.5);fin.position.copy(P[n-1]).add(new T.Vector3(0,1.3,0));fin.scale.setScalar(.01);g.add(fin);
 const net=netSphere(4,120,C.bl,.22);g.add(net);const h=glow(C.bl,9,.3);h.position.z=-2;g.add(h);
 let step=0,pr=0;
 return {g,pick,upd(t,dt){pr=lerp(pr,n>1?step/(n-1):0,clamp(dt*3));const pp=curv.getPoint(clamp(pr));runner.position.copy(pp);rc.position.copy(pp);
   nodes.forEach((N,i)=>{const on=i===step,dn=i<step;N.s=lerp(N.s,on?1.25:1,clamp(dt*6));N.tk.scale.setScalar(N.s);N.o.position.y=N.y+(on?.16:0)+Math.sin(t*1.3+i)*.04;
    N.tk.userData.set(on?C.cy:dn?C.mint:0x5a6f92,on?1:dn?.75:.35);N.tk.rotation.y=Math.sin(t*.8+i)*.35;setOp(N.halo.material,on?.65+Math.sin(t*4)*.2:dn?.3:0);N.halo.material.color.setHex(dn?C.mint:C.cy);});
   const last=step>=n-1?1:0;fin.scale.setScalar(lerp(fin.scale.x,last?1:.01,clamp(dt*4)));fin.rotation.y=t*.8;fin.userData.set(C.mint,1);net.rotation.y=t*.04;},
  step(s){step=s;}};};
// summary: shield + check tokens
BUILD.summary=sp=>{const g=new T.Group(),n=sp.n||4,pick=[];const sh=makeShield();g.add(sh);
 const tks=[];for(let i=0;i<n;i++){const t=tokenN(pad2(i+1),C.cy,.42);g.add(t);t.children[0].userData.pick='c'+i;pick.push(t.children[0]);tks.push(t);}
 const orb=ring(2.75,.01,C.cy,.35);g.add(orb);const orb2=ring(3.1,.006,C.bl,.25);g.add(orb2);
 const burst=new T.Mesh(new T.RingGeometry(1,1.06,120),M.add(C.mint,0));g.add(burst);
 const pp=pts(fib(400,3.6),C.mint,.06,0);g.add(pp);
 const h=glow(C.bl,9,.32);h.position.z=-2;g.add(h);const hm=glow(C.mint,7,0);hm.position.z=-1;g.add(hm);
 let on=new Array(n).fill(0),bt=10,shown=on.slice();
 return {g,pick,upd(t,dt){sh.rotation.y=Math.sin(t*.6)*.45;const k=on.reduce((a,b)=>a+b,0),all=k===n;
  tks.forEach((tk,i)=>{const a=PI/2-i/n*PI*2+t*.12;tk.position.set(Math.cos(a)*2.75,Math.sin(a)*2.75,Math.sin(a*2+t)*.2);tk.userData.set(on[i]?C.mint:0x6a7fa6,on[i]?1:.4);tk.rotation.y=Math.sin(t+i)*.4;
   if(shown[i]!==on[i]){tk.userData.fm.map=on[i]?iconTex('check',2.2):numTex(pad2(i+1));shown[i]=on[i];}});
  sh.userData.embM.emissive.setHex(all?C.mint:C.cy);sh.userData.eg.material.color.setHex(all?C.mint:C.cy);setOp(hm.material,k/n*.3);
  bt+=dt;const p=clamp(bt/1.6);burst.scale.setScalar(1+p*4.5);setOp(burst.material,p<1?(1-p)*.8:0);setOp(pp.material,all?.5+Math.sin(t*2)*.2:0);pp.rotation.y=t*.15;orb.rotation.z=t*.1;},
  state(v){const prevAll=on.every(x=>x);on=v.map(x=>x?1:0);if(!prevAll&&on.every(x=>x))bt=0;}};};
// quiz: segmented score ring around a "?" core
BUILD.quiz=sp=>{const g=new T.Group(),n=sp.n||4;
 const core=tokenN('?',C.cy,.95);core.userData.set(C.cy,1);g.add(core);
 const cg=glow(C.cy,3.6,.3);cg.position.z=-.4;g.add(cg);
 const segs=[];const gap=.2,arc=PI*2/n-gap;
 for(let i=0;i<n;i++){const m=new T.Mesh(new T.TorusGeometry(1.9,.085,14,72,arc),M.emit(0x15305a,.6));const th=PI/2-(i+.5)*PI*2/n;m.rotation.z=th-arc/2;g.add(m);
  const lab=tokenN(String(i+1),C.cy,.26);lab.position.set(Math.cos(th)*2.55,Math.sin(th)*2.55,.1);g.add(lab);segs.push({m,lab,th,s:1});}
 const o1=ring(2.95,.007,C.bl,.35);g.add(o1);const o2=ring(1.45,.01,C.cy,.4);g.add(o2);
 const dash=new T.Group();for(let i=0;i<72;i++){const a=i/72*PI*2;const d=new T.Mesh(new T.BoxGeometry(.06,.02,.02),M.add(C.cy,.35));d.position.set(Math.cos(a)*3.25,Math.sin(a)*3.25,0);d.rotation.z=a+PI/2;dash.add(d);}g.add(dash);
 const burst=new T.Mesh(new T.RingGeometry(1,1.05,120),M.add(C.mint,0));g.add(burst);
 const pp=pts(fib(380,3.7),C.mint,.06,0);g.add(pp);
 const net=netSphere(4.4,140,C.bl,.22);g.add(net);const h=glow(C.bl,9,.3);h.position.z=-2;g.add(h);
 let S={cur:0,res:new Array(n).fill(null)},bt=10,face='?';
 return {g,upd(t,dt){const done=S.res.every(r=>r!==null),k=S.res.filter(r=>r===true).length,perfect=done&&k===n;
  segs.forEach((o,i)=>{const r=S.res[i],cur=i===S.cur&&!done;const col=r===true?C.mint:r===false?C.red:cur?C.cy:0x15305a;o.m.material.emissive.setHex(col);
   o.m.material.emissiveIntensity=r!==null?.95:cur?.9+Math.sin(t*4)*.3:.6;o.s=lerp(o.s,cur?1.06:1,clamp(dt*6));o.m.scale.setScalar(o.s);
   o.lab.userData.set(r===true?C.mint:r===false?C.red:C.cy,cur||r!==null?1:.4);o.lab.rotation.y=Math.sin(t+i)*.3;});
  const want=done?k+'/'+n:'?';if(want!==face){core.userData.fm.map=numTex(want);face=want;}
  const cc=done?(perfect?C.mint:k>=n/2?C.cy:C.amb):C.cy;core.userData.set(cc,1);cg.material.color.setHex(cc);
  core.rotation.y=Math.sin(t*.7)*.5;core.position.y=Math.sin(t*.9)*.06;o1.rotation.x=Math.sin(t*.3)*.3;o1.rotation.y=t*.2;o2.rotation.x=t*.4;dash.rotation.z=t*.06;net.rotation.y=t*.04;
  bt+=dt;const p=clamp(bt/1.6);burst.scale.setScalar(1+p*4.5);setOp(burst.material,p<1?(1-p)*.8:0);setOp(pp.material,perfect?.5+Math.sin(t*2)*.2:0);pp.rotation.y=t*.15;},
  state(v){const wasDone=S.res.every(r=>r!==null);S={cur:v.cur,res:v.res.slice()};if(!wasDone&&S.res.every(r=>r!==null))bt=0;}};};

BUILD.end=()=>{const g=new T.Group();const sh=makeShield();sh.scale.setScalar(1.3);g.add(sh);
 const h1=glow(C.bl,11,.32);h1.position.z=-3;g.add(h1);const h2=glow(C.cy,5.5,.16);h2.position.z=-1;g.add(h2);
 const rs=[];[[2.55,1.25,.25,C.cy],[3.15,-1.0,.5,C.mint],[3.8,.45,-.7,C.bl]].forEach(([r,rx,rz,c],i)=>{const o=new T.Group();o.rotation.set(rx,0,rz);o.add(ring(r,.01,c,.5));const sp=new T.Group();for(let k=0;k<2;k++){const s=new T.Group();s.rotation.z=k*PI;const d=new T.Mesh(new T.SphereGeometry(.07,12,8),M.emit(C.wh,2.5));d.position.x=r;s.add(d);const gg=glow(c,.7,.9);gg.position.x=r;s.add(gg);sp.add(s);}o.add(sp);g.add(o);rs.push(sp);});
 const net=netSphere(5,170,C.bl,.55);g.add(net);
 const hexes=[];for(let i=0;i<14;i++){const t=token(['lock','key','shield','finger','wifi','mail','eye'][i%7],i%3?C.cy:C.mint,.26);const a=i/14*PI*2;t.position.set(Math.cos(a)*4.4,Math.sin(a)*2.8,Math.sin(a*3)*.8-1);t.userData.set(t.userData.col,.5);g.add(t);hexes.push(t);}
 return {g,upd(t){sh.rotation.y=Math.sin(t*.55)*.4;sh.position.y=Math.sin(t*.9)*.08;sh.userData.embM.emissiveIntensity=2+Math.sin(t*2.2)*.6;rs.forEach((s,i)=>s.rotation.z=t*(.35+i*.12)*(i%2?-1:1));net.rotation.y=t*.05;net.rotation.x=Math.sin(t*.1)*.1;hexes.forEach((h,i)=>{h.rotation.y=Math.sin(t*.7+i)*.5;h.position.y+=Math.sin(t*1.1+i)*.002;});}};};
const B=window.DECK3D.map(sp=>()=>(BUILD[sp.t]||BUILD.end)(sp));
const CFG=window.DECK3D.map(sp=>sp.cfg);
const S=[];let built=false;
function build(){B.forEach((f,i)=>{const o=f();const hold=new T.Group(),piv=new T.Group();hold.add(piv);piv.add(o.g);scene.add(hold);hold.visible=false;
  const mats=[];hold.traverse(n=>{const ms=n.material?(Array.isArray(n.material)?n.material:[n.material]):[];ms.forEach(m=>{if(!mats.find(x=>x.m===m))mats.push({m,base:m.opacity,tr:m.transparent});});});
  S[i]=Object.assign({hold,piv,mats,f:0,anchors:{},pick:[]},o);});built=true;}
let cur=0,cx=CFG[0][0],cy=CFG[0][1],mx=0,my=0,smx=0,smy=0;
const clock=new T.Clock();let T0=0;
function applyFade(s){const f=s.f;s.hold.visible=f>.003;s.mats.forEach(o=>{const base=(o.m.userData.op!==undefined)?o.m.userData.op:o.base;o.m.opacity=base*f;if(!o.tr){const want=f<.999;if(o.m.transparent!==want){o.m.transparent=want;o.m.needsUpdate=true;}}});}
const v3=new T.Vector3(),camDir=new T.Vector3();
let anchorEls=[];
function updAnchors(i){const s=S[i];if(!s||!s.anchors)return;const el=document.querySelectorAll('.slide')[i];if(!el)return;
 el.querySelectorAll('[data-a]').forEach(a=>{const o=s.anchors[a.dataset.a];if(!o)return;o.getWorldPosition(v3);let vis=1;
  if(o.userData.face){const c=new T.Vector3();o.parent.getWorldPosition(c);const n=v3.clone().sub(c).normalize();camDir.copy(cam.position).sub(v3).normalize();vis=clamp((n.dot(camDir)+.05)*4);}
  if(o.userData.depth){const c=new T.Vector3();s.hold.getWorldPosition(c);vis=clamp((v3.z-c.z+1.2)/1.6);}
  const p=v3.clone().project(cam);const x=(p.x+1)/2*W,y=(1-p.y)/2*H;a.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;a.style.opacity=(vis*Math.min(1,s.f*1.5)).toFixed(2);a.style.pointerEvents=vis>.5?'auto':'none';});}
let fpsN=0,fpsT=0;window.__fps=0;
function frame(){requestAnimationFrame(frame);if(!built)return;const dt=Math.min(clock.getDelta(),.1);T0+=dt;
 fpsN++;fpsT+=dt;if(fpsT>1){window.__fps=Math.round(fpsN/fpsT);fpsN=0;fpsT=0;}
 const c=CFG[cur];cx=lerp(cx,c[0],clamp(dt*3.2));cy=lerp(cy,c[1],clamp(dt*3.2));cam.setViewOffset(W,H,W/2-cx,H/2-cy,W,H);
 smx=lerp(smx,mx,clamp(dt*3));smy=lerp(smy,my,clamp(dt*3));
 S.forEach((s,i)=>{const tg=i===cur?1:0;s.f=tg?lerp(s.f,1,clamp(dt*3.2)):Math.max(0,s.f-dt*2.6);if(Math.abs(s.f-tg)<.002)s.f=tg;if(s.f<=.003&&!tg){if(s.hold.visible){s.hold.visible=false;}return;}
  const sc=CFG[i][2]*(.82+.18*s.f);s.hold.scale.setScalar(sc);s.hold.rotation.y=(1-s.f)*(i<cur?-.6:.6);s.hold.position.z=(1-s.f)*-2;
  s.piv.rotation.y=smx*.28;s.piv.rotation.x=smy*.16;s.upd&&s.upd(T0,dt);applyFade(s);});
 bg.rotation.y=Math.sin(T0*.03)*.05;bg.children[0].rotation.z=T0*.004;
 R.render(scene,cam);updAnchors(cur);}
function resize(px){R.setPixelRatio(px);R.setSize(W,H,false);cv.style.width=W+'px';cv.style.height=H+'px';}
const ray=new T.Raycaster();
window.G={
 init(px){resize(px);build();S[0].f=0;frame();},
 resize,
 setSlide(i){cur=i;},
 focus(i,k){S[i]&&S[i].focus&&S[i].focus(k);},
 step(i,s){S[i]&&S[i].step&&S[i].step(s);},
 state(i,v){S[i]&&S[i].state&&S[i].state(v);},
 mouse(x,y){mx=x;my=y;},
 pick(i,sx,sy){const s=S[i];if(!s||!s.pick||!s.pick.length)return null;ray.setFromCamera(new T.Vector2(sx/W*2-1,-(sy/H*2-1)),cam);const h=ray.intersectObjects(s.pick,false);return h.length?h[0].object.userData.pick:null;},
 _S:S,
 snap(){S.forEach((s,i)=>{s.f=i===cur?1:0;});cx=CFG[cur][0];cy=CFG[cur][1];}
};
})();