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
const B=[];
// 1 cover — shield + orbits + network
B[0]=()=>{const g=new T.Group();const sh=makeShield();sh.scale.setScalar(1.3);g.add(sh);
 const h1=glow(C.bl,11,.32);h1.position.z=-3;g.add(h1);const h2=glow(C.cy,5.5,.16);h2.position.z=-1;g.add(h2);
 const rs=[];[[2.55,1.25,.25,C.cy],[3.15,-1.0,.5,C.mint],[3.8,.45,-.7,C.bl]].forEach(([r,rx,rz,c],i)=>{const o=new T.Group();o.rotation.set(rx,0,rz);o.add(ring(r,.01,c,.5));const sp=new T.Group();for(let k=0;k<2;k++){const s=new T.Group();s.rotation.z=k*PI;const d=new T.Mesh(new T.SphereGeometry(.07,12,8),M.emit(C.wh,2.5));d.position.x=r;s.add(d);const gg=glow(c,.7,.9);gg.position.x=r;s.add(gg);sp.add(s);}o.add(sp);g.add(o);rs.push(sp);});
 const net=netSphere(5,170,C.bl,.55);g.add(net);
 const hexes=[];for(let i=0;i<14;i++){const t=token(['lock','key','shield','finger','wifi','mail','eye'][i%7],i%3?C.cy:C.mint,.26);const a=i/14*PI*2;t.position.set(Math.cos(a)*4.4,Math.sin(a)*2.8,Math.sin(a*3)*.8-1);t.userData.set(t.userData.col,.5);g.add(t);hexes.push(t);}
 return {g,upd(t){sh.rotation.y=Math.sin(t*.55)*.4;sh.position.y=Math.sin(t*.9)*.08;sh.userData.embM.emissiveIntensity=2+Math.sin(t*2.2)*.6;rs.forEach((s,i)=>s.rotation.z=t*(.35+i*.12)*(i%2?-1:1));net.rotation.y=t*.05;net.rotation.x=Math.sin(t*.1)*.1;hexes.forEach((h,i)=>{h.rotation.y=Math.sin(t*.7+i)*.5;h.position.y+=Math.sin(t*1.1+i)*.002;});}};};

// 2 globe
B[1]=()=>{const g=new T.Group(),R0=2.35,gl=new T.Group();g.add(gl);gl.rotation.x=.32;
 gl.add(new T.Mesh(new T.SphereGeometry(R0,64,48),new T.MeshPhysicalMaterial({color:0x0a1f42,metalness:.5,roughness:.42,clearcoat:.4,clearcoatRoughness:.4,envMapIntensity:.45})));
 const sp=[];const rr=R0*1.004;for(let la=-60;la<=60;la+=30){const y=rr*Math.sin(la*D),r=rr*Math.cos(la*D);for(let i=0;i<120;i++){const a=i/120*PI*2,b=(i+1)/120*PI*2;sp.push(r*Math.cos(a),y,r*Math.sin(a),r*Math.cos(b),y,r*Math.sin(b));}}
 for(let lo=0;lo<180;lo+=30){for(let i=0;i<120;i++){const a=i/120*PI*2,b=(i+1)/120*PI*2;const P=q=>[rr*Math.cos(q)*Math.cos(lo*D),rr*Math.sin(q),rr*Math.cos(q)*Math.sin(lo*D)];sp.push(...P(a),...P(b));}}
 const lg=new T.BufferGeometry();lg.setAttribute('position',new T.Float32BufferAttribute(sp,3));gl.add(new T.LineSegments(lg,M.line(C.bl,.32)));
 gl.add(pts(fib(1600,R0*1.012),C.cy,.045,.5));
 const h=glow(C.bl,9,.38);h.position.z=-2;g.add(h);const h2=glow(C.cy,6,.2);g.add(h2);
 const atm=new T.Mesh(new T.SphereGeometry(R0*1.08,48,32),new T.MeshBasicMaterial({color:C.cy,transparent:true,opacity:.07,side:T.BackSide,blending:T.AdditiveBlending,depthWrite:false}));g.add(atm);
 const ND=[['bank',30,20],['mail',12,80],['social',-14,140],['work',46,-50],['school',-34,-10],['gov',4,-110]];
 const nodes={},anchors={},col={};
 ND.forEach(([k,la,lo])=>{const p=ll(la,lo,R0*1.02);const m=new T.Mesh(new T.SphereGeometry(.085,16,12),M.emit(C.cy,1.6));m.position.copy(p);gl.add(m);const gg=glow(C.cy,.9,.9);gg.position.copy(p);gl.add(gg);const a=new T.Object3D();a.position.copy(ll(la,lo,R0*1.2));a.userData.face=true;gl.add(a);anchors[k]=a;nodes[k]={p,m,gg};});
 const pairs=[['bank','mail'],['mail','social'],['social','gov'],['gov','work'],['work','bank'],['bank','school'],['school','social'],['mail','work'],['bank','gov']];
 const arcs=pairs.map(([a,b],i)=>{const A=nodes[a].p,Bp=nodes[b].p;const mid=A.clone().add(Bp).multiplyScalar(.5);mid.setLength(R0*1.55);const cur=new T.QuadraticBezierCurve3(A,mid,Bp);const ln=lineOf(cur.getPoints(64),C.cy,.45);gl.add(ln);const pu=glow(C.wh,.45,1);gl.add(pu);return {a,b,cur,ln,pu,off:i*.13};});
 let foc=null;
 return {g,anchors,upd(t){gl.rotation.y=t*.13;arcs.forEach(r=>{r.pu.position.copy(r.cur.getPoint((t*.32+r.off)%1));const on=!foc||r.a===foc||r.b===foc;setOp(r.ln.material,on?(foc?.95:.45):.1);r.ln.material.color.set(foc&&on?C.mint:C.cy);setOp(r.pu.material,on?1:.15);});},
  focus(k){foc=k||null;}};};

// 3 CIA triad
B[2]=()=>{const g=new T.Group();const P={c:new T.Vector3(0,1.75,0),i:new T.Vector3(-1.9,-1.2,0),a:new T.Vector3(1.9,-1.2,0)};const cols={c:C.cy,i:C.vi,a:C.mint};
 const orbs={},anchors={},pick=[];
 Object.keys(P).forEach(k=>{const o=new T.Group();o.position.copy(P[k]);g.add(o);const core=new T.Mesh(new T.SphereGeometry(.5,48,32),new T.MeshPhysicalMaterial({color:0x0e2244,metalness:.9,roughness:.18,clearcoat:1,emissive:cols[k],emissiveIntensity:.25,envMapIntensity:1.5}));o.add(core);
  const sh=new T.Mesh(new T.IcosahedronGeometry(.78,1),M.line(cols[k],.0));const shl=new T.LineSegments(new T.WireframeGeometry(new T.IcosahedronGeometry(.78,1)),M.line(cols[k],.5));o.add(shl);
  const ic=new T.Mesh(new T.PlaneGeometry(.55,.55),M.add(cols[k],1,iconTex({c:'eyeoff',i:'check',a:'power'}[k],2)));ic.position.z=.52;o.add(ic);
  const gg=glow(cols[k],2.6,.5);o.add(gg);const a=new T.Object3D();a.position.set(0,k==='c'?1.15:-1.15,0);o.add(a);anchors[k]=a;core.userData.pick=k;pick.push(core);orbs[k]={o,core,shl,gg,ic,s:1};});
 const ks=['c','i','a'];const flows=[];
 for(let n=0;n<3;n++){const A=P[ks[n]],Bp=P[ks[(n+1)%3]];const cur=new T.LineCurve3(A,Bp);const tube=new T.Mesh(new T.TubeGeometry(cur,1,.025,8,false),M.add(C.bl,.55));g.add(tube);for(let q=0;q<3;q++){const pu=glow(C.wh,.4,1);g.add(pu);flows.push({cur,pu,off:q/3+n*.1});}}
 const sh=makeShield();sh.scale.setScalar(.55);sh.position.y=.05;g.add(sh);
 const base=ring(2.9,.012,C.bl,.35);base.rotation.x=PI/2;base.position.y=-2.3;g.add(base);const base2=ring(2.2,.008,C.cy,.25);base2.rotation.x=PI/2;base2.position.y=-2.3;g.add(base2);
 const h=glow(C.bl,9,.3);h.position.z=-2;g.add(h);
 let act='c';
 return {g,anchors,pick,upd(t,dt){ks.forEach(k=>{const O=orbs[k],on=k===act;O.s=lerp(O.s,on?1.3:.9,clamp(dt*6));O.o.scale.setScalar(O.s);O.shl.rotation.y=t*(on?.9:.3);O.shl.rotation.x=t*.2;setOp(O.gg.material,on?.85:.25);O.core.material.emissiveIntensity=on?.55:.12;setOp(O.ic.material,on?1:.45);O.o.position.y=P[k].y+Math.sin(t*1.2+k.charCodeAt(0))*.06;});
  flows.forEach(f=>f.pu.position.copy(f.cur.getPoint((t*.35+f.off)%1)));sh.rotation.y=Math.sin(t*.8)*.5;base.rotation.z=t*.1;},
  focus(k){if(k)act=k;}};};

// 4 radar
B[3]=()=>{const g=new T.Group();const d=new T.Group();d.rotation.x=-1.0;g.add(d);
 const disc=new T.Mesh(new T.CircleGeometry(2.8,96),new T.MeshPhysicalMaterial({color:0x081a36,metalness:.7,roughness:.35,clearcoat:1,envMapIntensity:1}));d.add(disc);
 const bez=new T.Mesh(new T.TorusGeometry(2.85,.08,16,120),M.chrome(0x9fbbe0));d.add(bez);
 [0.7,1.4,2.1,2.75].forEach((r,i)=>{const m=new T.Mesh(new T.RingGeometry(r-.012,r+.012,128),M.add(C.cy,i==3?.5:.28));m.position.z=.01;d.add(m);});
 for(let i=0;i<12;i++){const a=i/12*PI*2;const l=lineOf([new T.Vector3(Math.cos(a)*.3,Math.sin(a)*.3,.012),new T.Vector3(Math.cos(a)*2.75,Math.sin(a)*2.75,.012)],C.bl,.18);d.add(l);}
 const sw=new T.Group();d.add(sw);for(let k=0;k<10;k++){const m=new T.Mesh(new T.CircleGeometry(2.75,32,-k*.07,.07),M.add(C.cy,.32*(1-k/10)));m.position.z=.02;sw.add(m);}
 const bl=[],anchors={};const BP=[[.6,1.9],[1.55,1.2],[2.5,2.2],[3.4,1.5],[4.3,2.3],[5.4,1.0]];
 BP.forEach(([a,r],i)=>{const p=new T.Vector3(Math.cos(a)*r,Math.sin(a)*r,0);const stem=new T.Mesh(new T.CylinderGeometry(.015,.015,.9,6),M.add(C.amb,.5));stem.rotation.x=PI/2;stem.position.set(p.x,p.y,.45);d.add(stem);const s=new T.Mesh(new T.SphereGeometry(.11,16,12),M.emit(C.amb,1.1));s.position.set(p.x,p.y,.9);d.add(s);const gg=glow(C.amb,.9,.6);gg.position.copy(s.position);d.add(gg);const ripple=new T.Mesh(new T.RingGeometry(.1,.14,40),M.add(C.amb,.6));ripple.position.set(p.x,p.y,.02);d.add(ripple);const an=new T.Object3D();an.position.set(p.x,p.y,1.35);d.add(an);anchors['b'+i]=an;bl.push({a,s,gg,ripple,hot:0,sc:1});});
 const tw=new T.Mesh(new T.ConeGeometry(.22,.7,24),M.chrome());tw.rotation.x=PI/2;tw.position.z=.35;d.add(tw);const tg=glow(C.cy,1.6,.7);tg.position.z=.7;d.add(tg);
 const h=glow(C.bl,9,.28);h.position.z=-2;g.add(h);
 let foc=-1;
 return {g,anchors,upd(t,dt){const ang=(t*1.1)%(PI*2);sw.rotation.z=ang;bl.forEach((b,i)=>{let da=(ang-b.a)%(PI*2);if(da<0)da+=PI*2;if(da<.12)b.hot=1;b.hot=Math.max(0,b.hot-dt*.9);const f=i===foc;b.sc=lerp(b.sc,f?1.9:1,clamp(dt*6));b.s.scale.setScalar(b.sc*(1+b.hot*.5));b.s.material.emissive.set(f?C.red:C.amb);setOp(b.gg.material,.35+b.hot*.6+(f?.5:0));b.gg.material.color.set(f?C.red:C.amb);const rp=(t*.8+i*.17)%1;b.ripple.scale.setScalar(1+rp*5);setOp(b.ripple.material,(1-rp)*.55);});},
  focus(k){foc=(k===null||k===undefined)?-1:+k;}};};

// 5 padlock + strength ring
B[4]=()=>{const g=new T.Group();const lk=makeLock();lk.scale.setScalar(1.45);lk.position.y=-.1;g.add(lk);
 const segs=[];const N=20;for(let i=0;i<N;i++){const a=PI*1.25-i/(N-1)*PI*1.5;const m=new T.Mesh(new T.BoxGeometry(.34,.13,.13),M.emit(C.cy,1.5));m.position.set(Math.cos(a)*2.75,Math.sin(a)*2.75-.1,0);m.rotation.z=a;g.add(m);segs.push(m);}
 const dial1=new T.Group();for(let i=0;i<60;i++){const a=i/60*PI*2;const l=lineOf([new T.Vector3(Math.cos(a)*3.15,Math.sin(a)*3.15,-.3),new T.Vector3(Math.cos(a)*(i%5?3.25:3.38),Math.sin(a)*(i%5?3.25:3.38),-.3)],C.bl,.5);dial1.add(l);}dial1.position.y=-.1;g.add(dial1);
 const r2=ring(3.55,.01,C.cy,.25);r2.position.set(0,-.1,-.5);g.add(r2);
 const chars=[];const [cc,cx]=cnv(64,64);cx.fillStyle='#fff';cx.font='700 44px MonoE,monospace';cx.textAlign='center';cx.textBaseline='middle';cx.fillText('*',32,38);const ct=new T.CanvasTexture(cc);
 for(let i=0;i<26;i++){const s=new T.Sprite(new T.SpriteMaterial({map:ct,color:C.cy,transparent:true,opacity:.6,blending:T.AdditiveBlending,depthWrite:false}));s.scale.set(.3,.3,1);g.add(s);chars.push({s,a:Math.random()*PI*2,r:3.9+Math.random()*1.0,y:(Math.random()-.5)*3,sp:.1+Math.random()*.2});}
 const h=glow(C.bl,9,.3);h.position.z=-2;g.add(h);
 let lvl=.25,lt=.25,colT=C.red;
 return {g,upd(t,dt){lk.userData.tick(dt);lvl=lerp(lvl,lt,clamp(dt*4));const n=Math.round(lvl*N);segs.forEach((m,i)=>{const on=i<n;m.material.emissive.set(on?colT:0x15305a);m.material.emissiveIntensity=on?1.2:.5;});lk.rotation.y=Math.sin(t*.6)*.35;dial1.rotation.z=t*.12;r2.rotation.z=-t*.2;
  lk.userData.khM.emissive.set(colT);lk.userData.kg.material.color.set(colT);chars.forEach(c=>{c.a+=dt*c.sp;c.s.position.set(Math.cos(c.a)*c.r,c.y+Math.sin(t+c.a)*.2,Math.sin(c.a)*c.r*.5-1);c.s.material.color.set(colT);});},
  state(v){lt=v.l;colT=v.c;lk.userData.openT=v.open?1:0;}};};

// 6 envelope + hook
B[5]=()=>{const g=new T.Group();const env=new T.Group();g.add(env);
 const bodyM=M.metal(0x15315e,.3);const bg=ext(rrect(2.8,1.8,.12),.16,.03);env.add(new T.Mesh(bg,bodyM));env.add(edges(bg,C.cy,.3));
 const vM=M.line(C.cy,.8);env.add(lineOf([new T.Vector3(-1.38,-.88,.12),new T.Vector3(0,.15,.12),new T.Vector3(1.38,-.88,.12)],C.cy,.55));
 const letter=new T.Group();const lt=new T.Mesh(new T.BoxGeometry(2.4,1.6,.02),new T.MeshStandardMaterial({color:0xdfe9f7,roughness:.6,metalness:0}));letter.add(lt);
 for(let i=0;i<4;i++){const b=new T.Mesh(new T.PlaneGeometry(i==3?.9:1.8,.08),new T.MeshBasicMaterial({color:i==0?0xff4d6d:0x7f93b0}));b.position.set(i==3?-.45:0,.45-i*.24,.012);letter.add(b);}
 const lnk=new T.Mesh(new T.PlaneGeometry(.9,.22),new T.MeshBasicMaterial({color:0x2a6dff}));lnk.position.set(.55,-.55,.012);letter.add(lnk);
 letter.position.set(0,.2,-.03);env.add(letter);
 const fl=new T.Shape();fl.moveTo(-1.4,0);fl.lineTo(1.4,0);fl.lineTo(0,-1.05);fl.closePath();const flap=new T.Mesh(ext(fl,.04,.015,2),M.metal(0x1a3a6c,.3));const fp=new T.Group();fp.position.set(0,.9,.1);fp.add(flap);env.add(fp);
 const hook=new T.Group();const cur=new T.CatmullRomCurve3([new T.Vector3(0,1.5,0),new T.Vector3(0,.2,0),new T.Vector3(.02,-.25,0),new T.Vector3(.3,-.5,0),new T.Vector3(.58,-.3,0),new T.Vector3(.6,.05,0)]);hook.add(new T.Mesh(new T.TubeGeometry(cur,64,.055,12,false),M.chrome(0xd8e6f8)));
 const barb=new T.Mesh(new T.ConeGeometry(.09,.25,12),M.chrome(0xd8e6f8));barb.position.set(.6,.12,0);hook.add(barb);
 const lineM=new T.Mesh(new T.CylinderGeometry(.012,.012,6,6),M.add(C.wh,.5));lineM.position.y=4.5;hook.add(lineM);hook.position.set(.55,.75,.35);g.add(hook);
 const warn=new T.Group();const wr=new T.Mesh(new T.TorusGeometry(.42,.05,12,48),M.emit(C.red,1.5));warn.add(wr);const wi=new T.Mesh(new T.PlaneGeometry(.6,.6),M.add(C.red,1,iconTex('alert',2.2)));wi.position.z=.02;warn.add(wi);const wg=glow(C.red,2.2,.6);warn.add(wg);warn.position.set(-1.45,1.05,.4);g.add(warn);
 const okT=token('shieldok',C.mint,.5);okT.position.set(-1.45,1.05,.45);okT.scale.setScalar(.01);g.add(okT);
 const rings=[];for(let i=0;i<5;i++){const r=new T.Mesh(new T.TorusGeometry(2.0+i*.28,.012,8,120),M.add(C.red,.0));r.rotation.x=1.2;r.position.y=-.4;g.add(r);rings.push(r);}
 const h=glow(C.bl,8,.3);h.position.z=-2;g.add(h);
 let found=0,done=0,dn=0;
 return {g,upd(t,dt){dn=lerp(dn,done,clamp(dt*3));env.rotation.y=Math.sin(t*.5)*.3-.2;env.rotation.x=Math.sin(t*.4)*.08;env.position.y=Math.sin(t*.9)*.08;fp.rotation.x=-2.5;letter.position.y=.2+.5+Math.sin(t*.9)*.05;
  hook.position.y=.75+Math.sin(t*1.3)*.12+dn*3.5;hook.rotation.z=Math.sin(t*1.1)*.12;warn.scale.setScalar(Math.max(.01,1-dn)*(1+Math.sin(t*4)*.06));okT.scale.setScalar(Math.max(.01,dn));okT.rotation.y=t;okT.userData.set(C.mint,1);
  rings.forEach((r,i)=>{const on=i<found;setOp(r.material,on?.55:0);r.material.color.set(done?C.mint:C.red);r.rotation.z=t*.2*(i%2?1:-1);});},
  state(v){found=v.n;done=v.n>=5?1:0;}};};

// 7 devices
B[6]=()=>{const g=new T.Group();const lap=new T.Group();g.add(lap);lap.position.set(-.5,-1.0,0);lap.rotation.set(.28,-.45,0);
 const baseG=ext(rrect(3.2,2.1,.14),.09,.03);const base=new T.Mesh(baseG,M.metal(0x1a3158,.3));base.rotation.x=-PI/2;lap.add(base);
 const kb=new T.Mesh(new T.PlaneGeometry(2.7,1.0),new T.MeshStandardMaterial({color:0x08142a,roughness:.6,metalness:.3}));kb.rotation.x=-PI/2;kb.position.set(0,.08,-.15);lap.add(kb);
 const ks=[];for(let i=0;i<=12;i++)ks.push(new T.Vector3(-1.35+i*.225,.085,-.65),new T.Vector3(-1.35+i*.225,.085,.35));for(let j=0;j<=4;j++)ks.push(new T.Vector3(-1.35,.085,-.65+j*.25),new T.Vector3(1.35,.085,-.65+j*.25));lap.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(ks),M.line(C.cy,.15)));
 const hin=new T.Group();hin.position.set(0,.06,-1.03);hin.rotation.x=-.2;lap.add(hin);
 const lidG=ext(rrect(3.2,2.0,.14),.07,.025);const lid=new T.Mesh(lidG,M.metal(0x1a3158,.3));lid.position.y=1.0;hin.add(lid);hin.add(asg(edges(lidG,C.cy,.25),{position:new T.Vector3(0,1.0,0)}));
 const [sc,sx]=cnv(1024,620);const scrT=new T.CanvasTexture(sc);scrT.encoding=T.sRGBEncoding;const scr=new T.Mesh(new T.PlaneGeometry(2.96,1.8),new T.MeshBasicMaterial({map:scrT,toneMapped:false}));scr.position.set(0,1.0,.065);hin.add(scr);
 function drawScr(up){bgGrad(sx,1024,620);sx.fillStyle='rgba(82,227,255,.08)';sx.fillRect(0,0,1024,56);sx.fillStyle='#7f93b0';sx.font='600 24px InterE';sx.fillText('Тохиргоо  ›  Шинэчлэлт',36,37);drawIcon(sx,up?'shieldok':'refresh',512,210,130,up?'#3ef0c3':'#52e3ff',1.6);sx.textAlign='center';sx.fillStyle='#ecf4ff';sx.font='700 46px OnestE';sx.fillText(up?'Төхөөрөмж шинэчлэгдсэн':'Шинэчлэлт хүлээгдэж байна',512,370);sx.fillStyle='#9fb2cc';sx.font='500 28px InterE';sx.fillText(up?'Автомат шинэчлэлт асаалттай':'Хамгаалалтын засвар бэлэн',512,420);sx.fillStyle='rgba(120,170,255,.18)';sx.fillRect(212,480,600,16);sx.fillStyle=up?'#3ef0c3':'#52e3ff';sx.fillRect(212,480,up?600:180,16);sx.textAlign='left';scrT.needsUpdate=true;}
 drawScr(false);
 const ph=makePhone(()=>{});ph.position.set(2.15,-.35,.9);ph.rotation.set(.1,-.55,.05);g.add(ph);
 function drawPh(lock){const x=ph.userData.ctx;bgGrad(x,256,512);x.textAlign='center';x.fillStyle='#ecf4ff';x.font='700 60px OnestE';x.fillText('09:41',128,120);x.fillStyle='#9fb2cc';x.font='500 20px InterE';x.fillText(lock?'Түгжээтэй':'Түгжээгүй',128,160);drawIcon(x,'lock',128,300,90,lock?'#3ef0c3':'#ff5d78',1.8);if(!lock){x.strokeStyle='#ff5d78';x.lineWidth=5;x.beginPath();x.moveTo(78,350);x.lineTo(178,250);x.stroke();}x.fillStyle=lock?'#3ef0c3':'#7f93b0';x.font='600 18px InterE';x.fillText(lock?'PIN · хээ · царай':'Хэн ч нээж болно',128,420);ph.userData.tex.needsUpdate=true;}
 drawPh(false);
 const tks=[token('refresh',C.cy,.48),token('cloud',C.cy,.48),token('lock',C.cy,.48)];const tp=[[-1.9,2.15,0],[0,2.55,0],[1.9,2.15,0]];tks.forEach((k,i)=>{k.position.set(...tp[i]);g.add(k);});
 const links=tks.map((k,i)=>{const end=i==2?new T.Vector3(2.15,.6,.9):new T.Vector3(-.5,1.1,-.6);const cur=new T.QuadraticBezierCurve3(k.position.clone(),k.position.clone().lerp(end,.5).add(new T.Vector3(0,.4,.6)),end);const ln=lineOf(cur.getPoints(40),C.cy,.3);g.add(ln);const ps=[0,1,2].map(()=>{const s=glow(C.mint,.35,1);g.add(s);return s;});return {cur,ln,ps};});
 const upR=new T.Mesh(new T.TorusGeometry(1.25,.03,8,80,PI*1.4),M.add(C.mint,.8));upR.position.set(0,1.0,.15);hin.add(upR);
 const h=glow(C.bl,9,.3);h.position.z=-2;g.add(h);
 const st=[0,0,0],sv=[0,0,0];let drawn=[-1,-1];
 return {g,upd(t,dt){for(let i=0;i<3;i++){sv[i]=lerp(sv[i],st[i],clamp(dt*5));tks[i].userData.set(st[i]?C.mint:0x5a6f92,sv[i]);tks[i].position.y=tp[i][1]+Math.sin(t*1.3+i)*.07;tks[i].rotation.y=Math.sin(t*.8+i)*.4;const L=links[i];setOp(L.ln.material,.12+sv[i]*.4);L.ln.material.color.set(st[i]?C.mint:C.bl);L.ps.forEach((p,j)=>{p.position.copy(L.cur.getPoint(((t*.45+j/3)%1)));setOp(p.material,sv[i]);});}
  upR.rotation.z=-t*2.2;setOp(upR.material,sv[0]*.85);g.rotation.y=Math.sin(t*.35)*.12;
  if(drawn[0]!==st[0]){drawScr(!!st[0]);drawn[0]=st[0];}if(drawn[1]!==st[2]){drawPh(!!st[2]);drawn[1]=st[2];}},
  state(v){for(let i=0;i<3;i++)st[i]=v[i]?1:0;}};};

// 8 wifi
B[7]=()=>{const g=new T.Group();
 function router(ghost,col){const r=new T.Group();const bG=ext(rrect(2.1,.46,.18),1.2,.05);const bm=ghost?new T.MeshBasicMaterial({color:col,wireframe:true,transparent:true,opacity:.3,blending:T.AdditiveBlending,depthWrite:false}):M.metal(0x15305a,.28);r.add(new T.Mesh(bG,bm));r.add(edges(bG,col,ghost?.6:.35));
  for(let i=0;i<4;i++){const l=new T.Mesh(new T.SphereGeometry(.045,10,8),M.emit(i==0?C.mint:col,2.5));l.position.set(-.6+i*.25,0,.66);r.add(l);}
  [-.75,.75].forEach((x,i)=>{const a=new T.Mesh(new T.CylinderGeometry(.045,.055,.9,12),ghost?bm:M.metal(0x2a4a80,.3));a.position.set(x,.62,-.4);a.rotation.z=(i?-1:1)*.18;r.add(a);});
  const arcs=[];for(let i=0;i<3;i++){const m=new T.Mesh(new T.TorusGeometry(.55+i*.45,.05,10,64,PI/2),M.add(col,.8));m.rotation.z=PI/4;m.position.y=.45;r.add(m);arcs.push(m);}
  const d=new T.Mesh(new T.SphereGeometry(.09,12,8),M.emit(col,2.5));d.position.y=.45;r.add(d);r.userData.arcs=arcs;return r;}
 const rt=router(false,C.cy);rt.position.set(-.3,-.9,0);g.add(rt);
 const tw=router(true,C.red);tw.position.set(-2.9,-1.6,-1.4);tw.scale.setScalar(.78);g.add(tw);
 const ph=makePhone((x,w,h)=>{bgGrad(x,w,h);x.textAlign='center';x.fillStyle='#ecf4ff';x.font='700 30px OnestE';x.fillText('Банкны апп',128,90);drawIcon(x,'bank',128,230,100,'#52e3ff',1.6);x.fillStyle='#9fb2cc';x.font='500 20px InterE';x.fillText('Нэвтрэх…',128,350);});
 ph.position.set(2.9,-.2,.6);ph.rotation.set(.05,-.6,0);ph.scale.setScalar(1.15);g.add(ph);
 const curA=new T.CatmullRomCurve3([new T.Vector3(-.3,.1,0),new T.Vector3(1.2,.9,.4),new T.Vector3(2.6,.3,.6)]);
 const curB=new T.CatmullRomCurve3([new T.Vector3(-2.9,-.6,-1.4),new T.Vector3(0,.9,0),new T.Vector3(2.6,.3,.6)]);
 const lnA=lineOf(curA.getPoints(60),C.cy,.3);g.add(lnA);const lnB=lineOf(curB.getPoints(60),C.red,.0);g.add(lnB);
 const tube=new T.Mesh(new T.TubeGeometry(curA,60,.2,16,false),M.glass(C.mint,.0));g.add(tube);const tubeW=new T.Mesh(new T.TubeGeometry(curA,30,.21,10,false),new T.MeshBasicMaterial({color:C.mint,wireframe:true,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false}));g.add(tubeW);
 const pk=[];for(let i=0;i<7;i++){const m=new T.Mesh(new T.BoxGeometry(.14,.14,.14),M.emit(C.cy,1.1));g.add(m);pk.push(m);}
 const waves=[];for(let i=0;i<3;i++){const w=new T.Mesh(new T.RingGeometry(.9,.94,80),M.add(C.cy,.4));w.position.set(-.3,-.45,0);w.rotation.x=-PI/2;g.add(w);waves.push(w);}
 const anchors={twin:asg(new T.Object3D(),{position:new T.Vector3(-2.9,.1,-1.4)}),router:asg(new T.Object3D(),{position:new T.Vector3(-.3,-1.65,.3)})};g.add(anchors.twin,anchors.router);
 const h=glow(C.bl,9,.3);h.position.z=-2;g.add(h);
 let mode=null;
 return {g,anchors,upd(t,dt){const bad=mode==='free',hot=mode==='hot',ok=mode==='guest';
  rt.userData.arcs.forEach((a,i)=>{const p=(Math.sin(t*3-i*.9)+1)/2;setOp(a.material,bad?.12:.25+p*.7);a.material.color.set(hot?C.mint:C.cy);});
  tw.userData.arcs.forEach((a,i)=>{const p=(Math.sin(t*3-i*.9)+1)/2;setOp(a.material,(bad?.5:.12)+p*(bad?.5:.2));});
  setOp(lnA.material,bad?.06:.35);lnA.material.color.set(hot?C.mint:C.cy);setOp(lnB.material,bad?.7:0);setOp(tube.material,hot?.22:0);setOp(tubeW.material,hot?.18:0);
  const cur=bad?curB:curA;pk.forEach((m,i)=>{m.position.copy(cur.getPoint((t*.28+i/7)%1));m.rotation.set(t*2+i,t*1.5,0);m.material.emissive.set(bad?C.red:hot?C.mint:C.cy);});
  waves.forEach((w,i)=>{const p=(t*.5+i/3)%1;w.scale.setScalar(.6+p*3.2);setOp(w.material,(1-p)*.35);w.material.color.set(hot?C.mint:C.cy);});
  tw.position.y=-1.6+Math.sin(t*1.2)*.08;tw.rotation.y=Math.sin(t*.7)*.3;rt.rotation.y=Math.sin(t*.5)*.2-.15;g.rotation.y=Math.sin(t*.3)*.08;},
  state(v){mode=v;}};};

// 9 gyroscope + CSF ring
B[8]=()=>{const g=new T.Group();const core=new T.Mesh(new T.IcosahedronGeometry(.62,1),M.emit(C.vi,.7));g.add(core);const cw=new T.LineSegments(new T.WireframeGeometry(new T.IcosahedronGeometry(.72,1)),M.line(C.wh,.5));g.add(cw);
 const cg=glow(C.vi,3.2,.45);g.add(cg);
 const shells=[];[[1.15,C.cy],[1.6,C.vi],[2.05,C.bl],[2.5,C.cy]].forEach(([r,c],i)=>{const o=new T.Group();const tor=new T.Mesh(new T.TorusGeometry(r,.035+i*.005,12,160),i%2?M.chrome(0xb9c6ff):M.add(c,.85));o.add(tor);const sat=new T.Mesh(new T.SphereGeometry(.07,12,8),M.emit(C.wh,2.5));sat.position.x=r;o.add(sat);const sg=glow(c,.7,.9);sg.position.x=r;o.add(sg);o.rotation.set(Math.random()*PI,Math.random()*PI,0);g.add(o);shells.push({o,sp:.25+i*.12,ax:i});});
 const gl1=new T.Mesh(new T.IcosahedronGeometry(1.85,2),M.glass(C.bl,.08));g.add(gl1);const gl1w=new T.LineSegments(new T.WireframeGeometry(new T.IcosahedronGeometry(1.86,1)),M.line(C.bl,.12));g.add(gl1w);
 const anchors={},tks=[];const icons=['badge','search','shield','eye','bell','refresh'];
 for(let i=0;i<6;i++){const a=PI/2-i*PI/3;const tk=token(icons[i],C.vi,.36);tk.position.set(Math.cos(a)*3.25,Math.sin(a)*3.0,0);g.add(tk);tks.push(tk);const an=new T.Object3D();const cxx=Math.cos(a);an.position.set(Math.cos(a)*3.25+(Math.abs(cxx)<.2?1.3:Math.sign(cxx)*1.05),Math.sin(a)*3.0,0);g.add(an);anchors['f'+i]=an;const l=lineOf([new T.Vector3(Math.cos(a)*2.6,Math.sin(a)*2.4,0),new T.Vector3(Math.cos(a)*2.9,Math.sin(a)*2.7,0)],C.vi,.5);g.add(l);}
 const orb=ring(3.3,.008,C.vi,.35);orb.scale.y=.92;g.add(orb);
 const h=glow(C.vi,10,.25);h.position.z=-2;g.add(h);const h2=glow(C.bl,7,.25);h2.position.z=-1;g.add(h2);
 let foc=-1;
 return {g,anchors,upd(t,dt){core.rotation.set(t*.4,t*.6,0);cw.rotation.set(-t*.3,-t*.5,0);shells.forEach((s,i)=>{s.o.rotation.x+=dt*s.sp*(i%2?1:-1);s.o.rotation.y+=dt*s.sp*.7;});gl1.rotation.y=t*.1;gl1w.rotation.y=-t*.08;
  tks.forEach((k,i)=>{const on=i===foc;k.userData.set(on?C.cy:C.vi,on?1:.55);k.scale.setScalar(lerp(k.scale.x,on?1.35:1,clamp(dt*6)));k.rotation.y=Math.sin(t*.9+i)*.5;});setOp(cg.material,.55+Math.sin(t*2)*.15);},
  focus(k){foc=(k==null)?-1:+String(k).replace('f','');}};};

// 10 MFA
B[9]=()=>{const g=new T.Group();const lk=makeLock();lk.scale.setScalar(1.2);lk.position.y=.45;g.add(lk);
 const icons=['pass','phone','finger'];const tks=icons.map(n=>{const t=token(n,C.cy,.5);g.add(t);return t;});
 const dock=[new T.Vector3(-2.15,-1.55,.4),new T.Vector3(0,-2.15,.7),new T.Vector3(2.15,-1.55,.4)];
 const beams=tks.map((t,i)=>{const ln=lineOf([dock[i],new T.Vector3(0,.1,.6)],C.cy,0);g.add(ln);const ps=[0,1].map(()=>{const s=glow(C.wh,.35,1);g.add(s);return s;});return {ln,ps};});
 const orbit=ring(2.7,.01,C.bl,.35);orbit.rotation.x=1.15;orbit.position.y=.3;g.add(orbit);
 const shR=new T.Mesh(new T.TorusGeometry(2.0,.05,12,120),M.add(C.mint,0));shR.position.y=.3;g.add(shR);const shR2=new T.Mesh(new T.TorusGeometry(2.25,.015,8,120),M.add(C.mint,0));shR2.position.y=.3;g.add(shR2);
 const h=glow(C.bl,9,.3);h.position.z=-2;g.add(h);
 let step=0;const pos=tks.map(()=>new T.Vector3());
 return {g,upd(t,dt){lk.userData.tick(dt);lk.rotation.y=Math.sin(t*.5)*.3;
  tks.forEach((k,i)=>{const docked=i<=step;const a=t*.5+i*PI*2/3;const orb=new T.Vector3(Math.cos(a)*2.7,.3+Math.sin(a)*2.7*Math.cos(1.15),Math.sin(a)*2.7*Math.sin(1.15)*-1);const tgt=docked?dock[i]:orb;k.position.lerp(tgt,clamp(dt*(docked?4:8)));k.userData.set(docked?(step>=2?C.mint:C.cy):0x6a7fa6,docked?1:.4);k.rotation.y=Math.sin(t+i)*.4;
   const B2=beams[i];setOp(B2.ln.material,docked?.6:0);B2.ln.material.color.set(step>=2?C.mint:C.cy);B2.ps.forEach((p,j)=>{p.position.lerpVectors(dock[i],new T.Vector3(0,.1,.6),(t*.8+j/2)%1);setOp(p.material,docked?1:0);});});
  const full=step>=2;setOp(shR.material,full?.75:0);setOp(shR2.material,full?.4:0);shR.rotation.z=t*.5;shR.scale.setScalar(1+Math.sin(t*2)*.02);lk.userData.khM.emissive.set(full?C.mint:C.cy);lk.userData.kg.material.color.set(full?C.mint:C.cy);orbit.rotation.z=t*.1;},
  step(s){step=s;lk.userData.openT=0;}};};

// 11 ransomware files
B[10]=()=>{const g=new T.Group();const grid=new T.Group();grid.rotation.set(-.3,-.38,0);grid.position.set(-.9,.1,0);g.add(grid);
 const [fc,fx]=cnv(128,160);fx.fillStyle='rgba(255,255,255,.9)';for(let i=0;i<6;i++){fx.fillRect(22,30+i*18,i%3==2?50:84,7);}fx.fillRect(22,10,40,10);const ft=new T.CanvasTexture(fc);
 const docG=ext(rrect(.72,.92,.06),.06,.02,2);const docs=[];const cols=4,rows=3;
 const [lc,lx]=cnv(128,128);drawIcon(lx,'lock',64,64,110,'#fff',2);const lt=new T.CanvasTexture(lc);
 for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const d=new T.Group();d.position.set((c-1.5)*1.0,(1-r)*1.18,0);grid.add(d);const mm=new T.MeshPhysicalMaterial({color:0x0c1c38,metalness:.55,roughness:.45,envMapIntensity:.55,clearcoat:.5});d.add(new T.Mesh(docG,mm));const fm=M.add(C.cy,1,ft);const face=new T.Mesh(new T.PlaneGeometry(.6,.75),fm);face.position.z=.065;d.add(face);const el=edges(docG,C.cy,.5);d.add(el);const ls=new T.Sprite(new T.SpriteMaterial({map:lt,color:C.red,transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending}));ls.position.z=.3;ls.scale.set(.45,.45,1);d.add(ls);const gg=glow(C.red,1.5,0);gg.position.z=.15;d.add(gg);docs.push({d,fm,el,ls,gg,mm,inf:0,tgt:0,delay:0,c,r});}
 const src=docs[5];docs.forEach(o=>{o.dist=Math.hypot(o.c-src.c,o.r-src.r);});
 const db=new T.Group();db.position.set(2.45,-.75,.4);g.add(db);for(let i=0;i<3;i++){const cy=new T.Mesh(new T.CylinderGeometry(.55,.55,.32,40),M.metal(0x123a40,.25));cy.position.y=i*.4;db.add(cy);const rr=new T.Mesh(new T.TorusGeometry(.555,.02,8,60),M.emit(C.mint,2));rr.rotation.x=PI/2;rr.position.y=i*.4+.16;db.add(rr);}
 const dbg=glow(C.mint,2.6,.45);dbg.position.y=.4;db.add(dbg);const anchors={backup:asg(new T.Object3D(),{position:new T.Vector3(2.45,-1.5,.4)})};g.add(anchors.backup);
 const gap=lineOf([new T.Vector3(1.35,-.4,.3),new T.Vector3(1.8,-.5,.35)],C.mint,.0);g.add(gap);
 const beams=[];for(let i=0;i<8;i++){const s=glow(C.mint,.5,0);g.add(s);beams.push(s);}
 const note=token('alert',C.red,.75);note.position.set(-.9,.2,1.6);note.scale.setScalar(.01);g.add(note);
 const h=glow(C.bl,9,.3);h.position.z=-2;g.add(h);const hr=glow(C.red,8,0);hr.position.z=-1.5;g.add(hr);
 let step=0,tStep=0,ns=0;
 return {g,anchors,upd(t,dt){tStep+=dt;let infected=0;
  docs.forEach(o=>{let tgt=0;if(step===0)tgt=o===src?1:0;else if(step===1)tgt=o.dist<=1.5?(tStep>o.dist*.35?1:0):0;else if(step<=3)tgt=tStep>o.dist*.18?1:0;else tgt=tStep>(3-o.dist)*.12?0:1;o.inf=lerp(o.inf,tgt,clamp(dt*4));infected+=o.inf;
   const col=mixHex(step>=4?C.mint:C.cy,C.red,o.inf);o.fm.color.setHex(step>=4&&o.inf<.05?C.cy:col);o.el.material.color.setHex(col);setOp(o.gg.material,o.inf*.45*(step===0?(.6+Math.sin(t*6)*.4):1));o.mm.emissive.setHex(C.red).multiplyScalar(o.inf*(step===0?.35+Math.sin(t*6)*.2:.4));
   setOp(o.ls.material,(step>=2&&step<=3)?o.inf:0);o.ls.scale.setScalar(.45+Math.sin(t*3+o.c)*.03);o.d.position.z=Math.sin(t*1.2+o.c*.7+o.r)*.08+o.inf*.12;o.d.rotation.z=(step>=1&&step<=3)?Math.sin(t*8+o.c)*.02*o.inf:0;});
  ns=lerp(ns,step===3?1:0,clamp(dt*5));note.scale.setScalar(Math.max(.01,ns));note.userData.set(C.red,1);note.rotation.y=Math.sin(t*2)*.3;setOp(hr.material,infected/12*.25);
  db.rotation.y=t*.4;setOp(dbg.material,.35+Math.sin(t*2)*.1);setOp(gap.material,step>=1&&step<=3?.8:0);
  beams.forEach((b,i)=>{const d=docs[(i*3)%12];const wp=new T.Vector3();d.d.getWorldPosition(wp);g.worldToLocal(wp);const p=(t*.7+i/8)%1;b.position.lerpVectors(new T.Vector3(2.45,-.35,.4),wp,p);setOp(b.material,step===4?1-p*.5:0);});},
  step(s){step=s;tStep=0;}};};

// 12 social engineering
B[11]=()=>{const g=new T.Group();const pm=M.metal(0x1b335c,.3);const per=new T.Group();g.add(per);per.position.y=-.5;
 const head=new T.Mesh(new T.SphereGeometry(.48,40,30),pm);head.position.y=1.15;per.add(head);const body=new T.Mesh(new T.CapsuleGeometry(.6,.55,10,24),pm);body.position.y=-.2;body.scale.set(1.3,1,.75);per.add(asg(new T.LineSegments(new T.WireframeGeometry(new T.CapsuleGeometry(.62,.55,6,14)),M.line(C.cy,.1)),{position:new T.Vector3(0,-.2,0),scale:new T.Vector3(1.3,1,.75)}));const neck=new T.Mesh(new T.CylinderGeometry(.16,.2,.3,20),pm);neck.position.y=.68;per.add(neck);per.add(body);
 per.add(asg(new T.LineSegments(new T.WireframeGeometry(new T.SphereGeometry(.5,14,10)),M.line(C.cy,.12)),{position:new T.Vector3(0,1.15,0)}));
 const base=new T.Mesh(new T.CylinderGeometry(1.25,1.4,.12,64),M.metal(0x0d1f3d,.3));base.position.y=-1.35;per.add(base);const br=ring(1.3,.02,C.cy,.6);br.rotation.x=PI/2;br.position.y=-1.28;per.add(br);
 const icons=['clock','badge','alert','gift','user','headset'];const bs=[];
 icons.forEach((n,i)=>{const b=new T.Group();const bG=ext(rrect(1.05,.7,.2),.14,.03);const bm=M.metal(0x1d2c4a,.3);b.add(new T.Mesh(bG,bm));const el=edges(bG,C.amb,.6);b.add(el);const tail=new T.Mesh(new T.ConeGeometry(.1,.25,4),bm);tail.position.set(-.3,-.42,0);tail.rotation.z=.6;b.add(tail);const fm=M.add(C.amb,1,iconTex(n,2));const f=new T.Mesh(new T.PlaneGeometry(.46,.46),fm);f.position.z=.1;b.add(f);const gg=glow(C.amb,1.6,.25);gg.position.z=-.1;b.add(gg);g.add(b);bs.push({b,el,fm,gg,a:i/6*PI*2,s:1});});
 const orbit=ring(2.55,.008,C.amb,.25);orbit.rotation.x=1.3;orbit.position.y=.2;g.add(orbit);
 const strings=bs.map(o=>{const l=lineOf([new T.Vector3(),new T.Vector3()],C.amb,.25);g.add(l);return l;});
 const h=glow(C.bl,9,.3);h.position.z=-2;g.add(h);
 let foc=-1;
 return {g,upd(t,dt){per.rotation.y=Math.sin(t*.4)*.4;bs.forEach((o,i)=>{const a=o.a+t*.25;const p=new T.Vector3(Math.cos(a)*2.55,.2+Math.sin(a)*2.55*Math.cos(1.3)+Math.sin(t*1.3+i)*.1,Math.sin(a)*2.55*Math.sin(1.3)*-1+.2);o.b.position.copy(p);o.b.lookAt(cam.position.clone().setY(p.y));const on=i===foc;o.s=lerp(o.s,on?1.45:1,clamp(dt*6));o.b.scale.setScalar(o.s);const c=on?C.red:C.amb;o.el.material.color.set(c);o.fm.color.set(c);o.gg.material.color.set(c);setOp(o.gg.material,on?.8:.22);
  const ln=strings[i];const pa=ln.geometry.attributes.position;pa.setXYZ(0,0,.75,0);pa.setXYZ(1,p.x,p.y,p.z);pa.needsUpdate=true;setOp(ln.material,on?.8:.18);ln.material.color.set(c);});orbit.rotation.z=t*.05;},
  focus(k){foc=(k==null)?-1:+k;}};};

// 13 vault
B[12]=()=>{const g=new T.Group();const v=new T.Group();v.rotation.set(.12,-.5,0);g.add(v);
 const door=new T.Mesh(new T.CylinderGeometry(2.2,2.2,.5,96),M.metal(0x10284d,.28));door.rotation.x=PI/2;v.add(door);
 const rim=new T.Mesh(new T.TorusGeometry(2.22,.14,20,120),M.chrome(0xa9c3e8));v.add(rim);
 for(let i=0;i<16;i++){const a=i/16*PI*2;const b=new T.Mesh(new T.CylinderGeometry(.08,.08,.2,16),M.chrome());b.rotation.x=PI/2;b.position.set(Math.cos(a)*1.95,Math.sin(a)*1.95,.3);v.add(b);}
 const r1=new T.Group();r1.position.z=.27;v.add(r1);const r2=new T.Group();r2.position.z=.28;v.add(r2);const tickM=M.emit(C.cy,2);const tickM2=M.emit(C.cy,1.4);
 for(let i=0;i<48;i++){const a=i/48*PI*2;const m=new T.Mesh(new T.BoxGeometry(i%4?.05:.08,i%4?.18:.3,.03),tickM);m.position.set(Math.cos(a)*1.55,Math.sin(a)*1.55,0);m.rotation.z=a+PI/2;r1.add(m);}
 for(let i=0;i<24;i++){const a=i/24*PI*2;const m=new T.Mesh(new T.BoxGeometry(.16,.06,.03),tickM2);m.position.set(Math.cos(a)*1.15,Math.sin(a)*1.15,0);m.rotation.z=a;r2.add(m);}
 const hub=new T.Group();hub.position.z=.35;v.add(hub);hub.add(asg(new T.Mesh(new T.CylinderGeometry(.38,.38,.25,40),M.chrome()),{rotation:new T.Euler(PI/2,0,0)}));
 for(let i=0;i<3;i++){const s=new T.Mesh(new T.CylinderGeometry(.06,.06,1.7,16),M.chrome());s.rotation.z=i*PI/3*2;s.position.z=.12;hub.add(s);const k=new T.Mesh(new T.SphereGeometry(.11,16,12),M.chrome());const a=i*PI*2/3+PI/2;k.position.set(Math.cos(a)*.85,Math.sin(a)*.85,.12);hub.add(k);const k2=k.clone();k2.position.set(-Math.cos(a)*.85,-Math.sin(a)*.85,.12);hub.add(k2);}
 const coreM=M.emit(C.cy,2.2);const core=new T.Mesh(new T.IcosahedronGeometry(.18,1),coreM);core.position.z=.52;v.add(core);const cgl=glow(C.cy,1.6,.8);cgl.position.z=.6;v.add(cgl);
 const cubes=[];for(let i=0;i<10;i++){const c=new T.Mesh(new T.BoxGeometry(.28,.28,.28),M.glass(C.cy,.35));const ce=edges(c.geometry,C.cy,.6);c.add(ce);g.add(c);cubes.push({c,ce,a:i/10*PI*2,r:3.0+(i%3)*.25,y:(i%4-1.5)*.7});}
 const h=glow(C.bl,9,.3);h.position.z=-2;g.add(h);const halo=glow(C.cy,6,.15);halo.position.z=-.5;g.add(halo);
 let col=C.cy,ct=C.cy;
 return {g,upd(t,dt){tmpC.setHex(col).lerp(new T.Color(ct),clamp(dt*4));col=tmpC.getHex();tickM.emissive.setHex(col);tickM2.emissive.setHex(col);coreM.emissive.setHex(col);cgl.material.color.setHex(col);halo.material.color.setHex(col);
  r1.rotation.z=t*.25;r2.rotation.z=-t*.4;hub.rotation.z=Math.sin(t*.6)*.6;v.rotation.y=-.5+Math.sin(t*.4)*.18;core.rotation.set(t,t*1.3,0);
  cubes.forEach((o,i)=>{const a=o.a+t*.2;o.c.position.set(Math.cos(a)*o.r,o.y+Math.sin(t+i)*.15,Math.sin(a)*o.r*.6-.4);o.c.rotation.set(t*.5+i,t*.7,0);o.ce.material.color.setHex(col);});},
  state(v){ct=v==='ok'?C.mint:v==='mid'?C.amb:v==='no'?C.red:C.cy;}};};

// 14 incident wheel + beacon
B[13]=()=>{const g=new T.Group();const wh=new T.Group();wh.rotation.x=.38;wh.position.y=-.4;g.add(wh);
 const rr=ring(2.9,.02,C.cy,.55);rr.rotation.x=PI/2;wh.add(rr);const rr2=ring(3.2,.008,C.bl,.3);rr2.rotation.x=PI/2;wh.add(rr2);
 const disc=new T.Mesh(new T.CylinderGeometry(2.7,2.8,.1,96),M.metal(0x0b1d3a,.3));disc.position.y=-.1;wh.add(disc);
 for(let i=0;i<36;i++){const a=i/36*PI*2;const l=lineOf([new T.Vector3(Math.cos(a)*2.3,-.04,Math.sin(a)*2.3),new T.Vector3(Math.cos(a)*2.65,-.04,Math.sin(a)*2.65)],C.cy,.25);wh.add(l);}
 const spin=new T.Group();wh.add(spin);
 const icons=['plug','bell','key','logout','refresh','users'];const nodes=[],anchors={};
 icons.forEach((n,i)=>{const a=i/6*PI*2;const tk=token(n,C.cy,.42);tk.position.set(Math.sin(a)*2.9,.55,Math.cos(a)*2.9);spin.add(tk);const st=lineOf([new T.Vector3(Math.sin(a)*2.9,0,Math.cos(a)*2.9),new T.Vector3(Math.sin(a)*2.9,.15,Math.cos(a)*2.9)],C.cy,.6);spin.add(st);const an=new T.Object3D();an.position.set(Math.sin(a)*2.9,1.45,Math.cos(a)*2.9);spin.add(an);anchors['n'+i]=an;an.userData.depth=true;nodes.push(tk);});
 const bc=new T.Group();wh.add(bc);bc.add(asg(new T.Mesh(new T.CylinderGeometry(.55,.7,.4,40),M.chrome(0x9fb8dc)),{position:new T.Vector3(0,.15,0)}));
 const domeM=M.glass(C.amb,.35);const dome=new T.Mesh(new T.SphereGeometry(.55,32,16,0,PI*2,0,PI/2),domeM);dome.position.y=.35;bc.add(dome);
 const bulbM=M.emit(C.amb,1.5);const bulb=new T.Mesh(new T.SphereGeometry(.22,24,16),bulbM);bulb.position.y=.55;bc.add(bulb);
 const coneM=M.add(C.amb,.5);const waves=[];for(let i=0;i<3;i++){const w=new T.Mesh(new T.RingGeometry(.8,.86,96),M.add(C.amb,.5));w.rotation.x=-PI/2;w.position.y=.02;bc.add(w);waves.push(w);}const cp=new T.Group();bc.add(cp);for(let i=0;i<2;i++){const s2=glow(C.amb,1.1,.8);s2.position.set(i?-.75:.75,.55,0);cp.add(s2);}
 const bg2=glow(C.amb,3,.6);bg2.position.y=.6;bc.add(bg2);
 const shield=makeShield();shield.scale.setScalar(.55);shield.position.y=1.6;bc.add(shield);
 const h=glow(C.bl,9,.3);h.position.z=-2;g.add(h);
 let step=0,ang=0;
 return {g,anchors,upd(t,dt){const tgt=-step/6*PI*2;let d=tgt-ang;ang+=d*clamp(dt*4);spin.rotation.y=ang;
  const prog=step/5;const c=mixHex(C.amb,C.mint,prog);bulbM.emissive.setHex(c);bg2.material.color.setHex(c);domeM.color.setHex(c);cp.rotation.y=t*2.5;cp.children.forEach(x=>x.material.color.setHex(c));waves.forEach((w,i)=>{const p=(t*.45+i/3)%1;w.scale.setScalar(1+p*3);setOp(w.material,(1-p)*.5);w.material.color.setHex(c);});
  shield.scale.setScalar(lerp(shield.scale.x,step>=4?.55:.01,clamp(dt*4)));shield.rotation.y=t*.8;shield.userData.embM.emissive.setHex(C.mint);
  nodes.forEach((k,i)=>{const on=i===step,dn=i<step;k.userData.set(on?C.cy:dn?C.mint:0x5a6f92,on?1:dn?.7:.35);k.scale.setScalar(lerp(k.scale.x,on?1.22:1,clamp(dt*6)));k.lookAt(k.getWorldPosition(new T.Vector3()).add(new T.Vector3(0,0,5)));k.rotation.set(0,-ang,0);});
  rr2.rotation.z=t*.1;},
  step(s){step=s;}};};

// 15 habits
B[14]=()=>{const g=new T.Group();const sh=makeShield();sh.scale.setScalar(1.05);g.add(sh);
 const icons=['key','phone','refresh','alert','db','eyeoff','shieldok'];const tks=icons.map((n,i)=>{const t=token(n,C.cy,.4);g.add(t);return t;});
 const orb=ring(2.75,.01,C.cy,.35);g.add(orb);const orb2=ring(3.1,.006,C.bl,.25);g.add(orb2);
 const burst=new T.Mesh(new T.RingGeometry(1,1.06,120),M.add(C.mint,0));g.add(burst);
 const pp=pts(fib(400,3.6),C.mint,.06,0);g.add(pp);
 const h=glow(C.bl,9,.32);h.position.z=-2;g.add(h);const hm=glow(C.mint,7,0);hm.position.z=-1;g.add(hm);
 let on=[0,0,0,0,0,0,0],bt=10;
 return {g,upd(t,dt){sh.rotation.y=Math.sin(t*.6)*.45;const n=on.reduce((a,b)=>a+b,0),all=n===7;
  tks.forEach((k,i)=>{const a=PI/2-i/7*PI*2+t*.12;k.position.set(Math.cos(a)*2.75,Math.sin(a)*2.75,Math.sin(a*2+t)*.2);k.userData.set(on[i]?C.mint:0x6a7fa6,on[i]?1:.35);k.rotation.y=Math.sin(t+i)*.4;});
  sh.userData.embM.emissive.setHex(all?C.mint:C.cy);sh.userData.eg.material.color.setHex(all?C.mint:C.cy);setOp(hm.material,n/7*.3);
  bt+=dt;const p=clamp(bt/1.6);burst.scale.setScalar(1+p*4.5);setOp(burst.material,p<1?(1-p)*.8:0);setOp(pp.material,all?.5+Math.sin(t*2)*.2:0);pp.rotation.y=t*.15;orb.rotation.z=t*.1;},
  state(v){const prevAll=on.every(x=>x);on=v.slice();if(!prevAll&&on.every(x=>x))bt=0;}};};

/* ---------- placement per slide (stage px, scale) ---------- */
const CFG=[[1390,520,1.2],[1450,560,1.0],[1440,560,.95],[1450,610,1.0],[1450,520,.92],[1490,500,1.0],[1400,560,.95],[1440,540,.9],[1360,540,.74],[1450,460,.9],[1400,560,.9],[1410,560,.92],[1440,560,.95],[1440,540,.9],[1450,520,.95]];
// slide 6 phishing: envelope sits top-right above the practice card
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
