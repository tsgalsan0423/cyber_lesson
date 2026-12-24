window.__FX_KIT=function(T,scene){
var C={cyan:0x65dcff,mint:0x61e6c1,blue:0x4c8dff,violet:0x9b8cff,amber:0xffc45c,coral:0xff6b7a,white:0xeaf6ff,body:0x16324f,dark:0x0b1b2f,steel:0x2a4a6e,paper:0xd4e2f0,ink:0x35587c};
var PI=Math.PI;
function smooth(a,b,x){var v=(x-a)/(b-a);v=v<0?0:v>1?1:v;return v*v*(3-2*v);}
function life(t,p,o){var u=(t/p+(o||0))%1;return u<0?u+1:u;}
function env(u,a,b){return smooth(0,a,u)*(1-smooth(b,1,u));}
function rng(seed){var s=seed>>>0;return function(){s=(s+0x6D2B79F5)>>>0;var q=s;q=Math.imul(q^(q>>>15),q|1);q^=q+Math.imul(q^(q>>>7),q|61);return((q^(q>>>14))>>>0)/4294967296;};}
function std(c,o){var m=new T.MeshStandardMaterial({color:c,metalness:.45,roughness:.38});if(o)for(var k in o)m[k]=o[k];if(o&&o.emissive!==undefined)m.emissive=new T.Color(o.emissive);return m;}
function emi(c,i){return new T.MeshStandardMaterial({color:c,emissive:new T.Color(c),emissiveIntensity:i==null?.8:i,metalness:.1,roughness:.45});}
function basic(c,op,add){var m=new T.MeshBasicMaterial({color:c});if(op!=null&&op<1){m.transparent=true;m.opacity=op;m.depthWrite=false;}if(add){m.transparent=true;m.blending=T.AdditiveBlending;m.depthWrite=false;}return m;}
function lmat(c,op){return new T.LineBasicMaterial({color:c,transparent:true,opacity:op==null?.6:op,depthWrite:false});}
function rr(w,h,r){var s=new T.Shape(),x=-w/2,y=-h/2;r=Math.max(.0005,Math.min(r,w/2-.0005,h/2-.0005));s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s;}
function extrude(shape,dp,bev){bev=bev==null?Math.min(.05,dp*.3):bev;var g=new T.ExtrudeGeometry(shape,{depth:Math.max(.002,dp-2*bev),bevelEnabled:bev>0,bevelThickness:bev,bevelSize:bev,bevelOffset:-bev,bevelSegments:3,curveSegments:10});g.center();return g;}
function slab(w,h,dp,r,m){return new T.Mesh(extrude(rr(w,h,r),dp),m);}
function loopLine(shape,z,c,op,n){var p=shape.getPoints(n||10).map(function(v){return new T.Vector3(v.x,v.y,0);});var l=new T.LineLoop(new T.BufferGeometry().setFromPoints(p),lmat(c,op));l.position.z=z;return l;}
function outline(w,h,r,z,c,op){return loopLine(rr(w,h,r),z,c,op);}
function line(pts,c,op){return new T.Line(new T.BufferGeometry().setFromPoints(pts),lmat(c,op));}
function V(x,y,z){return new T.Vector3(x,y,z||0);}
var gc=document.createElement('canvas');gc.width=gc.height=128;var g2=gc.getContext('2d'),gr=g2.createRadialGradient(64,64,0,64,64,64);
gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.22,'rgba(255,255,255,.5)');gr.addColorStop(.55,'rgba(255,255,255,.12)');gr.addColorStop(1,'rgba(255,255,255,0)');g2.fillStyle=gr;g2.fillRect(0,0,128,128);
var glowTex=new T.CanvasTexture(gc);glowTex.colorSpace=T.SRGBColorSpace;
function glow(c,s,op){var m=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:c,transparent:true,opacity:op==null?.6:op,blending:T.AdditiveBlending,depthWrite:false}));m.scale.set(s,s,1);return m;}
function bar(a,b,r,m){var dir=new T.Vector3().subVectors(b,a),len=dir.length();var me=new T.Mesh(new T.CapsuleGeometry(r,Math.max(.001,len),6,12),m);me.position.copy(a).addScaledVector(dir,.5);me.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir.normalize());return me;}
function tube(curve,r,c,op,add){return new T.Mesh(new T.TubeGeometry(curve,96,r,10,false),basic(c,op,add));}
function check(s,m,z){var g=new T.Group();g.add(bar(V(-.34*s,.02*s,z),V(-.1*s,-.24*s,z),.075*s,m));g.add(bar(V(-.1*s,-.24*s,z),V(.38*s,.28*s,z),.075*s,m));return g;}
function shieldShape(w,h){var s=new T.Shape();s.moveTo(0,h*.5);s.bezierCurveTo(w*.22,h*.4,w*.38,h*.4,w*.5,h*.38);s.lineTo(w*.5,h*.02);s.bezierCurveTo(w*.48,-h*.26,w*.24,-h*.4,0,-h*.5);s.bezierCurveTo(-w*.24,-h*.4,-w*.48,-h*.26,-w*.5,h*.02);s.lineTo(-w*.5,h*.38);s.bezierCurveTo(-w*.38,h*.4,-w*.22,h*.4,0,h*.5);return s;}
function shield(w,h,dp,color,edge){var g=new T.Group();var sh=shieldShape(w,h);var m=new T.Mesh(extrude(sh,dp,.06),std(color,{metalness:.55,roughness:.3}));g.add(m);g.add(loopLine(sh,dp/2+.004,edge==null?C.cyan:edge,.85,16));g.userData.mesh=m;return g;}
function lock(body,shk,edge){var g=new T.Group();var bm=std(body,{metalness:.6,roughness:.3});var b=slab(1.5,1.2,.55,.18,bm);g.add(b);
  var sm=std(shk==null?0xc4d4e4:shk,{metalness:.9,roughness:.22});var sh=new T.Group();var arc=new T.Mesh(new T.TorusGeometry(.46,.1,16,48,PI),sm);arc.position.y=.86;sh.add(arc);
  var lg=new T.CylinderGeometry(.1,.1,.5,20);var l1=new T.Mesh(lg,sm);l1.position.set(-.46,.62,0);var l2=new T.Mesh(lg,sm);l2.position.set(.46,.62,0);sh.add(l1,l2);g.add(sh);
  var hm=basic(0x050d18);var hole=new T.Mesh(new T.CircleGeometry(.13,28),hm);hole.position.set(0,.1,.277);var slot=new T.Mesh(new T.PlaneGeometry(.09,.3),hm);slot.position.set(0,-.1,.277);g.add(hole,slot);
  g.add(outline(1.5,1.2,.18,.279,edge==null?C.cyan:edge,.75));g.userData={shackle:sh,hole:hm,body:bm};return g;}
function doc(w,h,body,lc,edge,op){var g=new T.Group();var bm=std(body==null?C.paper:body,{metalness:.05,roughness:.65});if(op!=null){bm.transparent=true;bm.opacity=op;}g.add(slab(w,h,.06,.07,bm));
  var n=Math.max(2,Math.floor((h-.45)/.2)),lm=basic(lc==null?C.ink:lc,.9);for(var i=0;i<n;i++){var lw=(i%3===2?.55:.86)*(w-.36);var p=new T.Mesh(new T.PlaneGeometry(lw,.055),lm);p.position.set(-(w-.36)/2+lw/2,h/2-.3-i*.2,.032);g.add(p);}
  g.add(outline(w,h,.07,.033,edge==null?C.cyan:edge,.55));g.userData.mat=bm;return g;}
function packets(curve,n,c,r,speed,phase){var g=new T.Group(),list=[];var gm=basic(c);for(var i=0;i<n;i++){var p=new T.Group();p.add(new T.Mesh(new T.SphereGeometry(r,16,12),gm));p.add(glow(c,r*9,.7));g.add(p);list.push(p);}
  g.userData.update=function(t){for(var i=0;i<n;i++){var u=life(t*speed,1,i/n+(phase||0));list[i].position.copy(curve.getPointAt(u));var s=Math.max(.001,Math.sin(PI*u));list[i].scale.setScalar(s);}};return g;}
function ripple(c,r){var m=new T.Mesh(new T.RingGeometry(r*.94,r,72),basic(c,.0,true));m.material.opacity=0;m.userData.set=function(u){m.scale.setScalar(.4+u*1.1);m.material.opacity=Math.max(0,(1-u)*smooth(0,.12,u))*.8;m.visible=u>0&&u<1;};return m;}
/* shared environment */
scene.add(new T.HemisphereLight(0xbfe6ff,0x0a1628,1.15));
var key=new T.DirectionalLight(0xffffff,2.1);key.position.set(4,6,8);scene.add(key);
var rim=new T.PointLight(C.cyan,40,30,2);rim.position.set(-5,3,-3);scene.add(rim);
var fill=new T.PointLight(C.mint,16,25,2);fill.position.set(5,-1,5);scene.add(fill);
var FLOOR=-1.75,floor=new T.Group();floor.position.y=FLOOR;
for(var i=1;i<=6;i++){var rad=i*1.05,pts=[];for(var j=0;j<=96;j++){var a=j/96*PI*2;pts.push(V(Math.cos(a)*rad,0,Math.sin(a)*rad));}floor.add(line(pts,C.cyan,.2*(1-i/7.5)));}
for(var j=0;j<24;j++){var a=j/24*PI*2;floor.add(line([V(Math.cos(a)*1.05,0,Math.sin(a)*1.05),V(Math.cos(a)*6.3,0,Math.sin(a)*6.3)],C.cyan,.06));}
scene.add(floor);
var R=rng(7),N=240,pos=new Float32Array(N*3);for(var i=0;i<N;i++){var ang=R()*PI*2,rad=3+R()*9;pos[i*3]=Math.cos(ang)*rad;pos[i*3+1]=-2.2+R()*5.6;pos[i*3+2]=Math.sin(ang)*rad-2;}
var pg=new T.BufferGeometry();pg.setAttribute('position',new T.BufferAttribute(pos,3));
var dust=new T.Points(pg,new T.PointsMaterial({color:C.cyan,size:.06,map:glowTex,transparent:true,opacity:.75,depthWrite:false,blending:T.AdditiveBlending,sizeAttenuation:true}));scene.add(dust);
var hero=new T.Group();scene.add(hero);
return {T:T,C:C,PI:PI,scene:scene,root:hero,floor:floor,smooth:smooth,life:life,env:env,rng:rng,std:std,emi:emi,basic:basic,lmat:lmat,rr:rr,extrude:extrude,slab:slab,loopLine:loopLine,outline:outline,line:line,V:V,glow:glow,bar:bar,tube:tube,check:check,shieldShape:shieldShape,shield:shield,lock:lock,doc:doc,packets:packets,ripple:ripple,
  tick:function(t){floor.rotation.y=t*.05;dust.rotation.y=t*.018;hero.position.y=Math.sin(t*.7)*.05;}};
};
window.__FX_SCENES=window.__FX_SCENES||{};
(function(S){
/* 01 CIA triad: three orbs on a rotating triangle, data flowing on its edges, core in the middle */
S.cia=function(k){var T=k.T,C=k.C,V=k.V,root=k.root;
  var g=new T.Group();g.position.y=.2;g.rotation.x=-.62;root.add(g);
  var spin=new T.Group();g.add(spin);
  var cols=[C.cyan,C.mint,C.amber],R=1.85,P=[],orbs=[],rings=[];
  for(var i=0;i<3;i++){var a=Math.PI/2+i*2*Math.PI/3;P.push(V(Math.cos(a)*R,Math.sin(a)*R,0));}
  for(i=0;i<3;i++){var o=new T.Group();o.position.copy(P[i]);
    var m=k.std(cols[i],{metalness:.25,roughness:.25,emissive:cols[i],emissiveIntensity:.45});var s=new T.Mesh(new T.SphereGeometry(.42,40,28),m);o.add(s);
    o.add(k.glow(cols[i],2.2,.55));
    var ring=new T.Mesh(new T.TorusGeometry(.66,.018,8,80),k.basic(cols[i],.75,true));o.add(ring);rings.push(ring);
    spin.add(o);orbs.push({g:o,m:m});}
  var curves=[];for(i=0;i<3;i++){var A=P[i],B=P[(i+1)%3],M=A.clone().add(B).multiplyScalar(.5);M.multiplyScalar(1.12);
    var c=new T.QuadraticBezierCurve3(A,M,B);curves.push(c);spin.add(k.tube(c,.022,C.cyan,.45,true));
    var pk=k.packets(c,2,cols[i],.06,.22,i*.17);spin.add(pk);curves.push(pk);}
  var core=new T.Group();g.add(core);
  var ico=new T.Mesh(new T.IcosahedronGeometry(.62,0),k.std(0x123150,{metalness:.7,roughness:.25,transparent:true,opacity:.9}));core.add(ico);
  ico.add(new T.LineSegments(new T.EdgesGeometry(ico.geometry),k.lmat(C.cyan,.9)));
  var shell=new T.LineSegments(new T.EdgesGeometry(new T.IcosahedronGeometry(.95,1)),k.lmat(C.cyan,.18));core.add(shell);
  core.add(k.glow(C.cyan,2.6,.35));
  return function(t){spin.rotation.z=t*.16;
    for(var i=0;i<3;i++){orbs[i].g.rotation.z=-t*.16;orbs[i].m.emissiveIntensity=.38+.22*Math.sin(t*1.5+i*2.1);rings[i].rotation.x=t*.9+i;rings[i].rotation.y=t*.6+i*.7;}
    for(i=1;i<curves.length;i+=2)curves[i].userData.update(t);
    ico.rotation.y=t*.5;ico.rotation.x=t*.3;shell.rotation.y=-t*.2;shell.rotation.z=t*.1;};
};
/* 02 Passwords: padlock, key, masked password field filling in */
S.password=function(k){var T=k.T,C=k.C,V=k.V,root=k.root;
  var L=k.lock(0x1c3c62,0xc9d8e8);L.position.set(-1.55,-.55,0);L.scale.setScalar(1.12);root.add(L);
  var lg=k.glow(C.cyan,4.2,.22);lg.position.set(-1.55,-.2,-.6);root.add(lg);
  var rp=k.ripple(C.mint,1.25);rp.position.set(-1.55,-.35,.4);root.add(rp);
  var keyC=new T.Group();keyC.position.set(1.75,-.85,.5);keyC.rotation.z=.32;root.add(keyC);
  var kg=new T.Group();keyC.add(kg);var km=k.std(C.amber,{metalness:.85,roughness:.25});
  var bow=new T.Mesh(new T.TorusGeometry(.33,.1,18,48),km);bow.position.x=-.95;kg.add(bow);
  var shaft=new T.Mesh(new T.CylinderGeometry(.075,.075,1.45,20),km);shaft.rotation.z=Math.PI/2;shaft.position.x=.07;kg.add(shaft);
  [.42,.62].forEach(function(x,i){var tth=new T.Mesh(new T.BoxGeometry(.11,i?.3:.22,.09),km);tth.position.set(x,-(i?.15:.11)-.04,0);kg.add(tth);});
  var tip=new T.Mesh(new T.ConeGeometry(.075,.14,20),km);tip.rotation.z=-Math.PI/2;tip.position.x=.86;kg.add(tip);
  var f=new T.Group();f.position.set(1.6,1.15,0);f.rotation.y=-.18;root.add(f);
  f.add(k.slab(2.9,.6,.14,.3,k.std(0x0e2742,{metalness:.4,roughness:.4})));f.add(k.outline(2.9,.6,.3,.074,C.cyan,.9));
  var dots=[],dm=k.basic(C.mint);for(var i=0;i<8;i++){var dd=new T.Mesh(new T.SphereGeometry(.075,16,12),dm);dd.position.set(-1.05+i*.27,0,.09);f.add(dd);dots.push(dd);}
  var caret=new T.Mesh(new T.PlaneGeometry(.035,.3),k.basic(C.cyan,1));caret.material.transparent=true;f.add(caret);caret.position.z=.08;
  var holeBase=new T.Color(0x050d18),holeHi=new T.Color(C.mint);
  return function(t){var u=k.life(t,6.5),shown=0;
    for(var i=0;i<8;i++){var s=k.smooth(.04+i*.07,.09+i*.07,u)*(1-k.smooth(.9,.97,u));dots[i].scale.setScalar(Math.max(.001,s));shown+=s;}
    caret.position.x=-1.05+Math.min(7.6,shown)*.27-.14;caret.material.opacity=.35+.65*(.5+.5*Math.cos(t*6));
    var q=(u-.66)/.3;rp.userData.set(q>0&&q<1?q:0);
    var pulse=q>0&&q<1?Math.sin(Math.PI*q):0;L.userData.hole.color.copy(holeBase).lerp(holeHi,pulse);lg.material.opacity=.2+.25*pulse;
    L.rotation.y=.28+Math.sin(t*.5)*.16;kg.rotation.x=t*.9;keyC.position.y=-.85+Math.sin(t*1.1)*.1;};
};
/* 03 Phishing: envelope, dangling hook, scanner revealing the hook, shield */
S.phishing=function(k){var T=k.T,C=k.C,V=k.V,root=k.root;
  var env=new T.Group();env.position.set(-.35,-.45,0);env.rotation.y=.2;root.add(env);
  env.add(k.slab(2.9,1.85,.16,.12,k.std(0xd6e3f1,{metalness:.08,roughness:.55})));
  env.add(k.line([V(-1.36,.84,.082),V(0,-.12,.082),V(1.36,.84,.082)],0x2c5c88,.95));
  env.add(k.line([V(-1.36,-.84,.082),V(-.42,.2,.082)],0x5b7fa3,.6));env.add(k.line([V(1.36,-.84,.082),V(.42,.2,.082)],0x5b7fa3,.6));
  env.add(k.outline(2.9,1.85,.12,.083,C.cyan,.5));
  var seal=new T.Mesh(new T.CylinderGeometry(.17,.17,.05,32),k.std(C.coral,{emissive:C.coral,emissiveIntensity:.35}));seal.rotation.x=Math.PI/2;seal.position.set(0,-.12,.1);env.add(seal);
  var piv=new T.Group();piv.position.set(1.05,3.35,.55);root.add(piv);
  piv.add(k.line([V(0,0,0),V(0,-2.35,0)],0xaec4da,.7));
  var hm=k.std(0xc7d5e4,{metalness:.9,roughness:.2,emissive:C.coral,emissiveIntensity:.0});
  var eye=new T.Mesh(new T.TorusGeometry(.08,.028,10,24),hm);eye.position.y=-2.43;piv.add(eye);
  var hc=new T.CatmullRomCurve3([V(0,-2.5,0),V(0,-2.95,0),V(-.04,-3.28,0),V(-.3,-3.44,0),V(-.55,-3.28,0),V(-.6,-3.02,0)]);
  piv.add(new T.Mesh(new T.TubeGeometry(hc,64,.048,12,false),hm));
  var barb=new T.Mesh(new T.ConeGeometry(.075,.2,16),hm);barb.position.set(-.6,-2.95,0);barb.rotation.z=-.35;piv.add(barb);
  var hg=k.glow(C.coral,1.4,0);hg.position.set(-.3,-3.2,0);piv.add(hg);
  var scan=new T.Group();scan.position.z=.5;root.add(scan);
  scan.add(new T.Mesh(new T.PlaneGeometry(.7,2.6),k.basic(C.cyan,.07,true)));
  scan.add(new T.Mesh(new T.PlaneGeometry(.03,2.6),k.basic(C.cyan,.85,true)));
  var sh=k.shield(1.5,1.8,.28,0x174a63,C.mint);sh.position.set(-3.35,.1,-.3);sh.rotation.y=.35;root.add(sh);
  sh.add(k.check(1.5,k.emi(C.mint,.7),.16));var sg=k.glow(C.mint,3,.2);sg.position.z=-.3;sh.add(sg);
  return function(t){piv.rotation.z=Math.sin(t*1.05)*.09;env.rotation.z=Math.sin(t*.8)*.025;
    var sx=-.35+Math.sin(t*.75)*1.75;scan.position.x=sx;scan.position.y=-.35;
    var hx=.75+Math.sin(piv.rotation.z)*3.4;var hit=Math.exp(-Math.pow(sx-hx,2)/.18);
    hm.emissiveIntensity=hit*1.4;hg.material.opacity=hit*.8;sg.material.opacity=.18+hit*.35;sh.rotation.y=.35+Math.sin(t*.6)*.12;};
};
/* 04 Malware: spiky virus contained in a quarantine cage with fragments trapped inside */
S.malware=function(k){var T=k.T,C=k.C,V=k.V,root=k.root;
  var g=new T.Group();g.position.y=.15;root.add(g);
  var vm=k.std(0xe2566a,{metalness:.3,roughness:.35,emissive:C.coral,emissiveIntensity:.25});
  var virus=new T.Group();g.add(virus);virus.add(new T.Mesh(new T.IcosahedronGeometry(.68,3),vm));
  var tm=k.std(0xffb0ba,{metalness:.2,roughness:.3,emissive:C.coral,emissiveIntensity:.5});
  var ip=new T.IcosahedronGeometry(1,1).attributes.position,seen={};
  for(var i=0;i<ip.count;i++){var v=V(ip.getX(i),ip.getY(i),ip.getZ(i)).normalize(),key=v.x.toFixed(2)+','+v.y.toFixed(2)+','+v.z.toFixed(2);if(seen[key])continue;seen[key]=1;
    virus.add(k.bar(v.clone().multiplyScalar(.62),v.clone().multiplyScalar(.98),.03,vm));var tp=new T.Mesh(new T.SphereGeometry(.075,12,10),tm);tp.position.copy(v.clone().multiplyScalar(1.04));virus.add(tp);}
  virus.add(k.glow(C.coral,3.2,.35));
  var cage=new T.LineSegments(new T.EdgesGeometry(new T.IcosahedronGeometry(1.75,1)),k.lmat(C.cyan,.5));g.add(cage);
  var cageF=new T.Mesh(new T.IcosahedronGeometry(1.74,1),k.basic(C.cyan,.04,true));g.add(cageF);
  var r1=new T.Mesh(new T.TorusGeometry(2.05,.022,8,120),k.basic(C.cyan,.7,true));g.add(r1);
  var r2=new T.Mesh(new T.TorusGeometry(2.2,.014,8,120),k.basic(C.mint,.5,true));g.add(r2);
  var frags=[],fm=k.std(C.coral,{emissive:C.coral,emissiveIntensity:.6,roughness:.4});var R=k.rng(4);
  for(i=0;i<7;i++){var f=new T.Mesh(new T.TetrahedronGeometry(.11,0),fm);g.add(f);frags.push({m:f,a:.4+R()*.5,b:.3+R()*.4,p:R()*6.28,q:R()*6.28,r:1.22+R()*.22});}
  return function(t){virus.rotation.y=t*.35;virus.rotation.x=Math.sin(t*.4)*.3;virus.scale.setScalar(1+Math.sin(t*2.2)*.035);
    cage.rotation.y=-t*.12;cage.rotation.x=t*.05;cageF.rotation.copy(cage.rotation);
    r1.rotation.x=Math.PI/2+Math.sin(t*.5)*.35;r1.rotation.y=t*.3;r2.rotation.x=Math.PI/2.6;r2.rotation.y=-t*.22;r2.rotation.z=t*.15;
    for(var i=0;i<frags.length;i++){var o=frags[i],th=t*o.a+o.p,ph=Math.sin(t*o.b+o.q)*.9;o.m.position.set(Math.cos(ph)*Math.cos(th)*o.r,Math.sin(ph)*o.r,Math.cos(ph)*Math.sin(th)*o.r);o.m.rotation.set(t*1.3+i,t*.9,0);}};
};
/* 05 Ransomware: chained, locked files; a safe backup copy with a restore loop */
S.ransomware=function(k){var T=k.T,C=k.C,V=k.V,root=k.root;
  var files=new T.Group();files.position.set(-.75,-.1,0);root.add(files);
  var D=[];[[-1.05,.2,-.45],[0,0,-.22],[1.05,-.2,0]].forEach(function(p,i){var dc=k.doc(1.5,1.95,0xc9d7e6,0x506d8c,C.coral,null);dc.position.set(p[0],.05-i*.02,p[2]);dc.rotation.z=p[1];files.add(dc);D.push(dc);});
  var chain=new T.Group();files.add(chain);var cm=k.std(0x9fb0c2,{metalness:.9,roughness:.25});
  var A=V(-2.1,-.35,.2),B=V(2.1,.55,.2),n=15,dir=B.clone().sub(A),ang=Math.atan2(dir.y,dir.x);
  for(var i=0;i<n;i++){var l=new T.Mesh(new T.TorusGeometry(.15,.04,10,24),cm);l.scale.x=1.45;l.position.copy(A).addScaledVector(dir,i/(n-1));l.rotation.z=ang;if(i%2)l.rotation.x=Math.PI/2;chain.add(l);}
  var L=k.lock(0xb3364a,0xc9d4df,0xffb3bd);L.position.set(0,-.55,.55);L.scale.setScalar(.82);files.add(L);
  var lg=k.glow(C.coral,3.4,.3);lg.position.set(0,-.35,.2);files.add(lg);
  var bk=new T.Group();bk.position.set(3.25,.05,-.2);root.add(bk);
  var bd=k.doc(1.15,1.5,0xd5ece5,0x2f7a68,C.mint,null);bk.add(bd);
  var loop=new T.Group();bk.add(loop);var am=k.basic(C.mint,.9,true);
  loop.add(new T.Mesh(new T.TorusGeometry(1.15,.035,10,96,Math.PI*1.55),am));
  var head=new T.Mesh(new T.ConeGeometry(.1,.24,16),am);var ea=Math.PI*1.55;head.position.set(Math.cos(ea)*1.15,Math.sin(ea)*1.15,0);head.rotation.z=ea;loop.add(head);
  var bg=k.glow(C.mint,3,.2);bg.position.z=-.4;bk.add(bg);
  return function(t){var p=.5+.5*Math.sin(t*1.8);lg.material.opacity=.2+.25*p;L.userData.body.emissive=L.userData.body.emissive||new T.Color();L.userData.body.emissive.setHex(C.coral);L.userData.body.emissiveIntensity=.08+.22*p;
    files.rotation.y=Math.sin(t*.45)*.12;chain.position.y=Math.sin(t*1.2)*.03;L.rotation.y=Math.sin(t*.7)*.18;
    for(var i=0;i<3;i++)D[i].position.y=.05-i*.02+Math.sin(t*.9+i*1.1)*.05;
    loop.rotation.z=-t*1.1;bk.rotation.y=-.25+Math.sin(t*.6)*.12;bk.position.y=.05+Math.sin(t*.8+1)*.07;};
};
/* 06 Public Wi-Fi / MITM: router rings, encrypted tunnel to a laptop, eavesdropper blocked */
S.wifi=function(k){var T=k.T,C=k.C,V=k.V,root=k.root;
  var rt=new T.Group();rt.position.set(-3.25,-1.05,0);rt.rotation.y=.35;root.add(rt);
  rt.add(k.slab(1.7,.42,1.05,.14,k.std(0x1b3a5e,{metalness:.5,roughness:.35})));rt.add(k.outline(1.7,.42,.14,.53,C.cyan,.7));
  var am=k.std(0x9fb3c7,{metalness:.8,roughness:.3});[-.55,.55].forEach(function(x,i){var a=k.bar(V(x,.2,-.3),V(x+(i?.12:-.12),1.15,-.3),.045,am);rt.add(a);});
  var leds=[];for(var i=0;i<4;i++){var le=new T.Mesh(new T.SphereGeometry(.045,10,8),k.basic(C.mint));le.position.set(-.45+i*.3,0,.54);rt.add(le);leds.push(le);}
  var arcs=[];for(i=0;i<3;i++){var ar=new T.Mesh(new T.TorusGeometry(1,.03,8,64,Math.PI/2),k.basic(C.cyan,.0,true));ar.rotation.z=Math.PI/4;ar.position.set(-3.25,-.6,0);root.add(ar);arcs.push(ar);}
  var lp=new T.Group();lp.position.set(3.2,-1.15,0);lp.rotation.y=-.45;root.add(lp);
  var bm=k.std(0x24456a,{metalness:.6,roughness:.3});lp.add(k.slab(2.1,1.35,.1,.1,bm).rotateX(-Math.PI/2));
  var hinge=new T.Group();hinge.position.set(0,.05,-.64);hinge.rotation.x=-.22;lp.add(hinge);
  var scr=k.slab(2.1,1.35,.07,.08,bm);scr.position.y=.68;hinge.add(scr);
  var face=new T.Mesh(new T.PlaneGeometry(1.9,1.15),k.basic(0x0c2a4a));face.position.set(0,.68,.04);hinge.add(face);
  for(i=0;i<4;i++){var bb=new T.Mesh(new T.PlaneGeometry(i===0?.9:1.3-i*.2,.07),k.basic(i===0?C.mint:C.cyan,.85));bb.position.set(-.85+(i===0?.45:(1.3-i*.2)/2),1.05-i*.2,.045);hinge.add(bb);}
  var curve=new T.QuadraticBezierCurve3(V(-2.85,-.25,0),V(0,2.25,0),V(2.85,-.05,-.3));
  root.add(k.tube(curve,.2,C.cyan,.1,true));root.add(k.tube(curve,.035,C.cyan,.55,true));
  var pk=k.packets(curve,4,C.mint,.07,.16,0);root.add(pk);
  var ev=new T.Group();ev.position.set(.25,-1.2,.7);root.add(ev);
  var oc=new T.Mesh(new T.OctahedronGeometry(.42,0),k.std(0x2a0f1a,{metalness:.5,roughness:.4,emissive:C.coral,emissiveIntensity:.25}));ev.add(oc);
  oc.add(new T.LineSegments(new T.EdgesGeometry(oc.geometry),k.lmat(C.coral,.9)));var ring=new T.Mesh(new T.TorusGeometry(.62,.02,8,64),k.basic(C.coral,.6,true));ev.add(ring);ev.add(k.glow(C.coral,2,.3));
  var top=curve.getPoint(.5).clone();top.y-=.28;var E0=V(.25,-.85,.7),probes=[],pm=k.basic(C.coral);
  for(i=0;i<6;i++){var pr=new T.Mesh(new T.SphereGeometry(.05,10,8),pm);root.add(pr);probes.push(pr);}
  var rp=k.ripple(C.cyan,.55);rp.position.copy(curve.getPoint(.5));rp.position.z+=.25;root.add(rp);
  return function(t){for(var i=0;i<3;i++){var u=k.life(t,3,i/3);arcs[i].scale.setScalar(.45+u*1.9);arcs[i].material.opacity=k.env(u,.15,.55)*.8;}
    for(i=0;i<4;i++)leds[i].scale.setScalar(.75+.25*Math.sin(t*4+i*1.3));
    pk.userData.update(t);
    for(i=0;i<6;i++){var v=k.life(t,2.4,i/6);probes[i].position.lerpVectors(E0,top,v*.9);probes[i].scale.setScalar(Math.max(.001,k.env(v,.12,.6)));}
    rp.userData.set(k.life(t,1.2));
    oc.rotation.y=t*.8;ring.rotation.x=Math.PI/2+Math.sin(t*.9)*.3;ring.rotation.y=t*.5;lp.position.y=-1.15+Math.sin(t*.8)*.03;};
};
/* 07 DDoS: flood of requests stopped by a filter, legitimate traffic reaches a healthy server */
S.ddos=function(k){var T=k.T,C=k.C,V=k.V,root=k.root;
  var sv=new T.Group();sv.position.set(2.85,-.35,0);sv.rotation.y=-.42;root.add(sv);
  var sm=k.std(0x1b3a5e,{metalness:.55,roughness:.3}),leds=[];
  for(var i=0;i<3;i++){var u=k.slab(1.9,.55,1.35,.1,sm);u.position.y=-.68+i*.65;sv.add(u);sv.add(k.outline(1.9,.55,.1,.68,C.cyan,.6).translateY(-.68+i*.65));
    for(var j=0;j<3;j++){var le=new T.Mesh(new T.SphereGeometry(.05,10,8),k.basic(C.mint));le.position.set(.45+j*.17,-.68+i*.65,.69);sv.add(le);leds.push(le);}
    var sl=new T.Mesh(new T.PlaneGeometry(.9,.06),k.basic(0x5b84ad,.8));sl.position.set(-.35,-.68+i*.65,.685);sv.add(sl);}
  var sg=k.glow(C.mint,3.2,.18);sg.position.set(0,0,-.5);sv.add(sg);
  var fl=new T.Group();fl.position.set(.75,-.1,0);fl.rotation.y=-1.0;root.add(fl);
  fl.add(new T.Mesh(new T.PlaneGeometry(2.4,3.0),k.basic(C.cyan,.08,true)));
  var wf=new T.Mesh(new T.PlaneGeometry(2.4,3.0,6,8),new T.MeshBasicMaterial({color:C.cyan,wireframe:true,transparent:true,opacity:.22,depthWrite:false}));fl.add(wf);
  fl.add(k.outline(2.4,3.0,.18,0,C.cyan,.9));
  var nrm=V(0,0,1).applyAxisAngle(V(0,1,0),-1.0);
  function hitX(y,z){return .75-(nrm.z*(z-0))/nrm.x;}
  var R=k.rng(11),bad=[],bm=k.basic(C.coral);
  for(i=0;i<34;i++){var p=new T.Group();p.add(new T.Mesh(new T.SphereGeometry(.055,10,8),bm));var gl=k.glow(C.coral,.5,.55);p.add(gl);var spark=k.glow(C.coral,.9,0);root.add(spark);root.add(p);
    var y=-1.35+R()*2.6,z=-.9+R()*1.6;bad.push({p:p,s:spark,y:y,z:z,x1:hitX(y,z),per:2.1+R()*1.3,o:R()});}
  var good=[],gm=k.basic(C.mint);for(i=0;i<4;i++){var q=new T.Group();q.add(new T.Mesh(new T.SphereGeometry(.07,12,10),gm));q.add(k.glow(C.mint,.8,.7));root.add(q);good.push({p:q,o:i/4,y:-.9+i*.45});}
  return function(t){for(var i=0;i<bad.length;i++){var b=bad[i],u=k.life(t,b.per,b.o);b.p.position.set(-6.8+(b.x1+6.8)*u,b.y,b.z);b.p.scale.setScalar(Math.max(.001,k.smooth(0,.12,u)*(1-k.smooth(.9,1,u))));
      var sp=k.smooth(.9,.97,u)*(1-k.smooth(.97,1,u));b.s.position.set(b.x1,b.y,b.z);b.s.material.opacity=sp*.9;b.s.visible=sp>.001;}
    for(i=0;i<good.length;i++){var g=good[i],v=k.life(t,4.2,g.o);g.p.position.set(-6.8+(2.3+6.8)*v,g.y,.1);g.p.scale.setScalar(Math.max(.001,k.smooth(0,.1,v)*(1-k.smooth(.86,.99,v))));}
    for(i=0;i<leds.length;i++)leds[i].scale.setScalar(.8+.2*Math.sin(t*3+i));
    wf.material.opacity=.18+.06*Math.sin(t*2);};
};
})(window.__FX_SCENES);
(function(S){
/* 08 SQL injection: query blocks travel to a database; malicious ones are stopped at a validation gate */
S.sqli=function(k){var T=k.T,C=k.C,V=k.V,root=k.root;
  var db=new T.Group();db.position.set(2.55,-.15,0);root.add(db);var dm=k.std(0x1d3b5e,{metalness:.6,roughness:.28});
  for(var i=0;i<3;i++){var cy=new T.Mesh(new T.CylinderGeometry(.95,.95,.5,64),dm);cy.position.y=-.75+i*.62;db.add(cy);
    var rim=new T.Mesh(new T.TorusGeometry(.95,.02,8,96),k.basic(C.cyan,.85,true));rim.rotation.x=Math.PI/2;rim.position.y=-.5+i*.62;db.add(rim);
    var le=new T.Mesh(new T.SphereGeometry(.05,10,8),k.basic(C.mint));le.position.set(.45,-.75+i*.62,.86);db.add(le);}
  var dg=k.glow(C.cyan,3.4,.22);dg.position.set(0,0,-.6);db.add(dg);
  var gate=new T.Group();gate.position.set(.45,-.25,.2);gate.rotation.y=-.95;root.add(gate);
  var gm=new T.MeshBasicMaterial({color:new T.Color(C.cyan),transparent:true,opacity:.9,blending:T.AdditiveBlending,depthWrite:false});
  gate.add(new T.Mesh(new T.TorusGeometry(1.0,.05,12,96),gm));
  var disc=new T.Mesh(new T.CircleGeometry(.97,64),k.basic(C.cyan,.07,true));gate.add(disc);
  var sh=k.shield(.5,.6,.08,0x15405a,C.cyan);sh.position.set(0,1.2,0);gate.add(sh);
  var rp=k.ripple(C.coral,.9);gate.add(rp);
  function block(badb){var g=new T.Group();var m=badb?k.std(0x7a2334,{metalness:.4,roughness:.35,emissive:C.coral,emissiveIntensity:.3}):k.std(0x24608f,{metalness:.4,roughness:.35});
    g.add(k.slab(.95,.46,.22,.08,m));var lc=badb?C.coral:C.cyan;
    for(var j=0;j<3;j++){var w=[.6,.42,.52][j];var p=new T.Mesh(new T.PlaneGeometry(w,.045),k.basic(lc,.95));p.position.set(-.33+w/2,.12-j*.12,.115);g.add(p);}
    g.add(k.outline(.95,.46,.08,.116,lc,.9));
    if(badb){var sp=new T.Mesh(new T.ConeGeometry(.08,.22,4),m);sp.position.set(.32,.32,0);g.add(sp);var sp2=sp.clone();sp2.position.x=.12;sp2.scale.setScalar(.7);g.add(sp2);}
    root.add(g);return g;}
  var B=[];for(i=0;i<4;i++)B.push({g:block(i%2===1),bad:i%2===1,o:i/4});
  var cBad=new T.Color(C.coral),cOk=new T.Color(C.mint),cBase=new T.Color(C.cyan);
  return function(t){var flashB=0,flashG=0,rip=0;
    for(var i=0;i<B.length;i++){var b=B[i],u=k.life(t,7.2,b.o),x,s;
      if(!b.bad){x=-5.4+(2.55+5.4)*u;s=k.smooth(0,.07,u)*(1-k.smooth(.82,.95,u));var gx=Math.abs(x-.45);flashG=Math.max(flashG,Math.max(0,1-gx/.7)*s);}
      else{var a=Math.min(1,u/.62);x=-5.4+(5.4-.35)*(1-Math.pow(1-a,2.2));s=k.smooth(0,.07,u)*(1-k.smooth(.66,.8,u));var q=(u-.62)/.3;if(q>0&&q<1){rip=q;flashB=Math.max(flashB,Math.sin(Math.PI*q));}}
      b.g.position.set(x,-.25+Math.sin(t*2+i)*.03,.2);b.g.scale.setScalar(Math.max(.001,s));b.g.rotation.y=-.25;b.g.rotation.z=b.bad?Math.sin(t*9)*.04*k.smooth(.5,.62,u):0;}
    gm.color.copy(cBase).lerp(cOk,flashG*.8).lerp(cBad,flashB);rp.userData.set(rip);disc.material.opacity=.06+.1*flashB;db.rotation.y=t*.2;};
};
/* 09 Insider misuse: ID badge scanned, access granted to two vaults and denied to a restricted one */
S.insider=function(k){var T=k.T,C=k.C,V=k.V,root=k.root;
  var bp=new T.Group();bp.position.set(-2.4,1.7,.2);root.add(bp);
  var lm=k.std(0x2a6f9a,{metalness:.3,roughness:.5});bp.add(k.bar(V(-.6,1.6,-.1),V(0,.05,0),.05,lm));bp.add(k.bar(V(.6,1.6,-.1),V(0,.05,0),.05,lm));
  var clip=new T.Mesh(new T.TorusGeometry(.12,.035,10,24),k.std(0xc4d4e4,{metalness:.9,roughness:.2}));bp.add(clip);
  var badge=new T.Group();badge.position.y=-1.2;bp.add(badge);
  badge.add(k.slab(1.4,1.9,.08,.14,k.std(0xdfe8f2,{metalness:.05,roughness:.6})));badge.add(k.outline(1.4,1.9,.14,.042,C.cyan,.6));
  var hdr=new T.Mesh(new T.PlaneGeometry(1.4-.1,.32),k.basic(0x1f5f8b));hdr.position.set(0,.74,.043);badge.add(hdr);
  var ph=new T.Mesh(new T.PlaneGeometry(.55,.62),k.basic(0x2b6d77));ph.position.set(-.3,.15,.043);badge.add(ph);
  var head=new T.Mesh(new T.CircleGeometry(.12,24),k.basic(0xbfe9e0));head.position.set(-.3,.25,.045);badge.add(head);
  var sho=new T.Mesh(new T.CircleGeometry(.22,24,0,Math.PI),k.basic(0xbfe9e0));sho.position.set(-.3,-.12,.045);badge.add(sho);
  [.3,.16,.02].forEach(function(y,i){var p=new T.Mesh(new T.PlaneGeometry(i?.36:.44,.05),k.basic(0x4a6a8c));p.position.set(.32-(i?.04:0),y,.045);badge.add(p);});
  var chip=new T.Mesh(new T.PlaneGeometry(.32,.24),k.basic(C.amber));chip.position.set(.32,-.45,.045);badge.add(chip);
  var beam=new T.Mesh(new T.PlaneGeometry(1.36,.05),k.basic(C.cyan,.9,true));beam.position.z=.1;badge.add(beam);
  var bgl=new T.Mesh(new T.PlaneGeometry(1.36,.36),k.basic(C.cyan,.08,true));bgl.position.z=.09;badge.add(bgl);
  var vaults=[],src=V(-1.6,-.2,.3);
  [[.55,0],[1.85,0],[3.15,1]].forEach(function(v,i){var g=new T.Group();g.position.set(v[0],-.75,-.1+i*.05);g.rotation.y=-.18;root.add(g);
    var m=k.std(0x1c3a5c,{metalness:.55,roughness:.3});g.add(k.slab(1.05,1.55,.8,.1,m));g.add(k.outline(.85,1.3,.08,.41,v[1]?C.coral:C.cyan,.7));
    var h=new T.Mesh(new T.CylinderGeometry(.04,.04,.35,12),k.std(0xc4d4e4,{metalness:.9,roughness:.2}));h.position.set(.3,0,.45);g.add(h);
    var st=new T.Mesh(new T.SphereGeometry(.07,14,10),k.basic(v[1]?C.coral:C.mint));st.position.set(0,.58,.42);g.add(st);var sgw=k.glow(v[1]?C.coral:C.mint,1.2,.3);sgw.position.copy(st.position);g.add(sgw);
    if(v[1]){var lk=k.lock(0x8a2a3a,0xc9d4df,0xffb3bd);lk.scale.setScalar(.3);lk.position.set(0,-.05,.48);g.add(lk);}
    var end=V(v[0]-.1,-.75+.58,.3);var mid=src.clone().add(end).multiplyScalar(.5);mid.y+=1.1;
    var cv=new T.QuadraticBezierCurve3(src,mid,end);root.add(k.tube(cv,.012,v[1]?C.coral:C.cyan,.25,true));
    var pk=new T.Group();pk.add(new T.Mesh(new T.SphereGeometry(.065,12,10),k.basic(v[1]?C.coral:C.mint)));pk.add(k.glow(v[1]?C.coral:C.mint,.9,.8));root.add(pk);
    var rp=k.ripple(v[1]?C.coral:C.mint,.42);rp.position.copy(v[1]?cv.getPointAt(.6):end);root.add(rp);
    vaults.push({g:g,cv:cv,pk:pk,deny:!!v[1],sgw:sgw,rp:rp});});
  return function(t){badge.rotation.y=Math.sin(t*.6)*.32;bp.rotation.z=Math.sin(t*.8)*.035;
    var by=Math.sin(t*1.3)*.72;beam.position.y=by;bgl.position.y=by;
    var u=k.life(t,6.3);
    for(var i=0;i<3;i++){var v=vaults[i],a=(u-i/3)*3;var lim=v.deny?.6:1;
      if(a>0&&a<1){var p=Math.min(a/.7,1)*lim;v.pk.position.copy(v.cv.getPointAt(p));var s=k.smooth(0,.08,a)*(v.deny?(1-k.smooth(.62,.72,a)):(1-k.smooth(.66,.76,a)));v.pk.scale.setScalar(Math.max(.001,s));v.pk.visible=s>.001;
        var q=(a-.68)/.32;v.rp.userData.set(q>0&&q<1?q:0);v.sgw.material.opacity=.3+.5*(q>0&&q<1?Math.sin(Math.PI*q):0);}
      else{v.pk.visible=false;v.rp.userData.set(0);v.sgw.material.opacity=.3;}}};
};
/* 10 Work vs personal sharing: briefcase and home each keep their own files; a divider stops crossover */
S.sharing=function(k){var T=k.T,C=k.C,V=k.V,root=k.root;
  var wk=new T.Group();wk.position.set(-2.55,-.55,0);wk.rotation.y=.3;root.add(wk);
  var bm=k.std(0x23507e,{metalness:.45,roughness:.35});wk.add(k.slab(1.9,1.3,.6,.16,bm));wk.add(k.outline(1.9,1.3,.16,.305,C.cyan,.7));
  var hd=new T.Mesh(new T.TorusGeometry(.3,.07,12,32,Math.PI),k.std(0xc4d4e4,{metalness:.85,roughness:.25}));hd.position.y=.65;wk.add(hd);
  var seam=new T.Mesh(new T.PlaneGeometry(1.7,.04),k.basic(C.cyan,.7));seam.position.set(0,.22,.306);wk.add(seam);
  var clasp=new T.Mesh(new T.BoxGeometry(.26,.16,.06),k.std(C.amber,{metalness:.8,roughness:.3}));clasp.position.set(0,.22,.31);wk.add(clasp);
  var hm=new T.Group();hm.position.set(2.55,-.75,0);hm.rotation.y=-.3;root.add(hm);
  var hb=k.std(0x2a6b67,{metalness:.35,roughness:.45});hm.add(k.slab(1.5,1.1,1.1,.06,hb));
  var tri=new T.Shape();tri.moveTo(-.98,0);tri.lineTo(.98,0);tri.lineTo(0,.8);tri.lineTo(-.98,0);
  var roof=new T.Mesh(k.extrude(tri,1.2,.04),k.std(0x1e4f62,{metalness:.4,roughness:.4}));roof.position.y=.55+.38;hm.add(roof);
  hm.add(k.loopLine(tri,.6,C.mint,.8).translateY(.55-.02));
  var dr=new T.Mesh(new T.PlaneGeometry(.34,.56),k.basic(0x123a48));dr.position.set(-.3,-.27,.555);hm.add(dr);
  var wn=new T.Mesh(new T.PlaneGeometry(.36,.3),k.basic(C.amber,.9));wn.position.set(.3,.08,.555);hm.add(wn);var wg=k.glow(C.amber,1,.35);wg.position.set(.3,.08,.6);hm.add(wg);
  function cards(col,cx,n){var a=[];for(var i=0;i<n;i++){var c=k.doc(.48,.62,col===C.cyan?0xcfe0f2:0xd5eee6,col===C.cyan?0x35587c:0x2f7a68,col,null);root.add(c);a.push({c:c,o:i/n,cx:cx});}return a;}
  var W=cards(C.cyan,-2.55,3),P=cards(C.mint,2.55,3);
  var wall=new T.Group();wall.position.set(0,-.2,0);wall.rotation.y=-.55;root.add(wall);
  var wp=new T.Mesh(new T.PlaneGeometry(1.8,3.4),k.basic(C.cyan,.06,true));wall.add(wp);wall.add(k.outline(1.8,3.4,.1,0,C.cyan,.55));
  var col=new T.Mesh(new T.CylinderGeometry(.018,.018,3.4,8),k.basic(C.cyan,.9,true));wall.add(col);
  var wglow=k.glow(C.cyan,1.6,0);wall.add(wglow);
  var rogue=k.doc(.48,.62,0xcfe0f2,0x35587c,C.amber,null);root.add(rogue);
  return function(t){function orbit(arr,dir){for(var i=0;i<arr.length;i++){var a=(t*.45*dir)+arr[i].o*Math.PI*2;var o=arr[i];o.c.position.set(o.cx+Math.cos(a)*1.55,.05+Math.sin(a*2)*.12,Math.sin(a)*.95);o.c.rotation.y=-Math.cos(a)*.25;}}
    orbit(W,1);orbit(P,-1);
    var u=k.life(t,3.6),b=Math.sin(Math.PI*u);var bb=Math.pow(b,1.6);
    rogue.position.set(-1.2+.95*bb,1.25+Math.sin(t)*.05,.4);rogue.rotation.z=-.15*bb;
    var hit=k.smooth(.82,1,b);wglow.material.opacity=hit*.9;wglow.position.set(0,1.25,0);wp.material.opacity=.05+.08*hit;
    wk.position.y=-.55+Math.sin(t*.8)*.04;hm.position.y=-.75+Math.sin(t*.8+1.5)*.04;};
};
/* 11 Phone + laptop protected: lock on screen, fingerprint on phone, scanning shield dome */
S.devices=function(k){var T=k.T,C=k.C,V=k.V,root=k.root;
  var lp=new T.Group();lp.position.set(-1.05,-1.3,0);lp.rotation.y=.25;root.add(lp);
  var bm=k.std(0x24456a,{metalness:.6,roughness:.3});lp.add(k.slab(2.8,1.8,.1,.1,bm).rotateX(-Math.PI/2));
  var kb=new T.Mesh(new T.PlaneGeometry(2.3,.9),k.basic(0x16304d));kb.rotation.x=-Math.PI/2;kb.position.set(0,.056,-.1);lp.add(kb);
  var hinge=new T.Group();hinge.position.set(0,.05,-.86);hinge.rotation.x=-.18;lp.add(hinge);
  var sc=k.slab(2.8,1.75,.07,.09,bm);sc.position.y=.88;hinge.add(sc);
  var face=new T.Mesh(new T.PlaneGeometry(2.58,1.53),k.basic(0x0b2744));face.position.set(0,.88,.04);hinge.add(face);
  var lk=k.lock(0x1d4c74,0xc9d8e8,C.cyan);lk.scale.setScalar(.42);lk.position.set(0,.78,.08);hinge.add(lk);var lgw=k.glow(C.cyan,1.8,.35);lgw.position.set(0,.85,.06);hinge.add(lgw);
  var ph=new T.Group();ph.position.set(2.1,-.45,.5);ph.rotation.y=-.38;root.add(ph);
  ph.add(k.slab(1.0,2.0,.11,.16,k.std(0x152c47,{metalness:.7,roughness:.25})));ph.add(k.outline(1.0,2.0,.16,.056,C.cyan,.6));
  var pf=new T.Mesh(new T.PlaneGeometry(.86,1.82),k.basic(0x0b2744));pf.position.z=.057;ph.add(pf);
  var fp=[];for(var i=0;i<4;i++){var r=.09+i*.07;var a=new T.Mesh(new T.TorusGeometry(r,.012,6,48,Math.PI*1.45),k.basic(C.mint,.8,true));a.rotation.z=-Math.PI*.22+i*.12;a.position.set(0,-.35,.06);ph.add(a);fp.push(a);}
  var dome=new T.Mesh(new T.SphereGeometry(3.3,28,12,0,Math.PI*2,0,Math.PI/2),new T.MeshBasicMaterial({color:C.cyan,wireframe:true,transparent:true,opacity:.07,depthWrite:false}));dome.position.set(.4,-1.68,0);root.add(dome);
  var sr=new T.Mesh(new T.TorusGeometry(3.3,.02,8,128),k.basic(C.cyan,.7,true));sr.rotation.x=Math.PI/2;root.add(sr);
  return function(t){dome.rotation.y=t*.08;var hh=(.5-.5*Math.cos(t*.7))*3.3*.92;var rr=Math.sqrt(Math.max(0,3.3*3.3-hh*hh));sr.position.set(.4,-1.68+hh,0);sr.scale.set(rr/3.3,rr/3.3,1);sr.material.opacity=.7*(1-k.smooth(.75,.92,hh/3.3));
    for(var i=0;i<4;i++)fp[i].material.opacity=.35+.55*Math.max(0,Math.sin(t*2.4-i*.7));
    ph.position.y=-.45+Math.sin(t*.9)*.07;ph.rotation.y=-.38+Math.sin(t*.5)*.1;lgw.material.opacity=.25+.15*Math.sin(t*1.6);};
};
})(window.__FX_SCENES);
(function(S){
/* 12 Cryptojacking: overheating CPU, hidden coins siphoned away, monitoring ring */
S.crypto=function(k){var T=k.T,C=k.C,V=k.V,root=k.root;
  var base=new T.Group();base.position.set(-1.0,-.55,0);root.add(base);
  var chip=new T.Group();chip.rotation.x=-1.02;base.add(chip);
  chip.add(k.slab(2.3,2.3,.2,.12,k.std(0x163a4e,{metalness:.5,roughness:.35})));chip.add(k.outline(2.3,2.3,.12,.101,C.cyan,.6));
  var pm=k.std(0xd9b46a,{metalness:.9,roughness:.25});
  for(var s=0;s<4;s++)for(var i=0;i<7;i++){var p=new T.Mesh(new T.BoxGeometry(.1,.3,.05),pm);var o=-.9+i*.3;var a=s*Math.PI/2;var x=o,y=-1.3;p.position.set(x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a),0);p.rotation.z=a;chip.add(p);}
  var dieM=k.std(0x3a1a1a,{metalness:.3,roughness:.4,emissive:C.coral,emissiveIntensity:.5});var die=k.slab(1.0,1.0,.14,.06,dieM);die.position.z=.16;chip.add(die);
  for(i=0;i<8;i++){var tr=new T.Mesh(new T.PlaneGeometry(.035,.45),k.basic(C.cyan,.45,true));var aa=i*Math.PI/4;tr.position.set(Math.cos(aa)*.78,Math.sin(aa)*.78,.105);tr.rotation.z=aa+Math.PI/2;chip.add(tr);}
  var hg=k.glow(C.amber,2.8,.4);hg.position.set(0,.35,.3);base.add(hg);
  var ringG=new T.Group();chip.add(ringG);for(i=0;i<36;i++){var dsh=new T.Mesh(new T.BoxGeometry(.16,.035,.02),k.basic(C.cyan,.75,true));var b=i/36*Math.PI*2;dsh.position.set(Math.cos(b)*1.85,Math.sin(b)*1.85,.05);dsh.rotation.z=b+Math.PI/2;ringG.add(dsh);}
  var heat=[],R=k.rng(5);for(i=0;i<18;i++){var h=k.glow(i%3?C.amber:C.coral,.45,0);base.add(h);heat.push({m:h,x:(R()-.5)*1.2,z:(R()-.5)*.8,o:R(),p:1.8+R()*1.2});}
  var drain=new T.Group();drain.position.set(3.2,1.15,-.6);root.add(drain);
  var oc=new T.Mesh(new T.OctahedronGeometry(.4,0),k.std(0x2a0f1a,{metalness:.5,roughness:.4,emissive:C.coral,emissiveIntensity:.25}));drain.add(oc);oc.add(new T.LineSegments(new T.EdgesGeometry(oc.geometry),k.lmat(C.coral,.9)));drain.add(k.glow(C.coral,1.8,.3));
  var cv=new T.CubicBezierCurve3(V(-1.0,.0,.3),V(.2,1.6,.4),V(1.9,.4,0),V(3.2,1.15,-.6));root.add(k.tube(cv,.014,C.coral,.3,true));
  var coins=[],cm=k.std(C.amber,{metalness:.85,roughness:.28,emissive:C.amber,emissiveIntensity:.15});
  for(i=0;i<5;i++){var c=new T.Mesh(new T.CylinderGeometry(.24,.24,.07,6),cm);c.rotation.x=Math.PI/2;root.add(c);coins.push({m:c,o:i/5});}
  var cool=new T.Color(0x3a1a1a),hot=new T.Color(C.coral);
  return function(t){var h=.5+.5*Math.sin(t*1.3);dieM.emissiveIntensity=.35+.55*h;hg.material.opacity=.25+.3*h;ringG.rotation.z=-t*.25;base.rotation.y=Math.sin(t*.4)*.12;
    for(var i=0;i<heat.length;i++){var e=heat[i],u=k.life(t,e.p,e.o);e.m.position.set(e.x+Math.sin(t*2+i)*.06,.2+u*2.3,e.z);e.m.material.opacity=k.env(u,.2,.55)*.75;var s=.35+u*.35;e.m.scale.set(s,s,1);}
    for(i=0;i<coins.length;i++){var c=coins[i],v=k.life(t,4.5,c.o);c.m.position.copy(cv.getPointAt(v));c.m.scale.setScalar(Math.max(.001,Math.sin(Math.PI*v)));c.m.rotation.z=t*2+i;}
    oc.rotation.y=t*.7;};
};
/* 13 Updates: shield with check, rising update arrows, spinning progress arcs */
S.updates=function(k){var T=k.T,C=k.C,V=k.V,root=k.root;
  var sh=k.shield(2.05,2.45,.32,0x1a4168,C.cyan);sh.position.set(0,.15,0);root.add(sh);
  sh.add(k.check(1.9,k.emi(C.mint,.75),.2));var sg=k.glow(C.cyan,4.6,.28);sg.position.z=-.5;sh.add(sg);
  var a1=new T.Mesh(new T.TorusGeometry(1.75,.045,12,120,Math.PI*1.25),k.basic(C.cyan,.9,true));a1.position.copy(sh.position);root.add(a1);
  var a2=new T.Group();a2.position.copy(sh.position);root.add(a2);for(var i=0;i<40;i++){var d=new T.Mesh(new T.BoxGeometry(.1,.03,.02),k.basic(C.mint,.6,true));var b=i/40*Math.PI*2;d.position.set(Math.cos(b)*2.02,Math.sin(b)*2.02,0);d.rotation.z=b+Math.PI/2;a2.add(d);}
  var ar=new T.Shape();ar.moveTo(0,.34);ar.lineTo(.3,.02);ar.lineTo(.11,.02);ar.lineTo(.11,-.34);ar.lineTo(-.11,-.34);ar.lineTo(-.11,.02);ar.lineTo(-.3,.02);ar.lineTo(0,.34);
  var ag=k.extrude(ar,.12,.025),arrows=[],am=k.std(C.mint,{metalness:.3,roughness:.35,emissive:C.mint,emissiveIntensity:.45,transparent:true});
  [[-3.0,0],[-3.9,.5],[3.0,.25],[3.9,.75],[-2.4,.62],[2.4,.12]].forEach(function(p,i){var m=new T.Mesh(ag,am.clone());m.position.set(p[0],0,-.3-(i%2)*.4);root.add(m);arrows.push({m:m,o:p[1]});});
  return function(t){a1.rotation.z=-t*1.1;a2.rotation.z=t*.25;sh.rotation.y=Math.sin(t*.55)*.22;
    for(var i=0;i<arrows.length;i++){var a=arrows[i],u=k.life(t,3.4,a.o);a.m.position.y=-1.55+u*3.4;var e=k.env(u,.18,.6);a.m.scale.setScalar(Math.max(.001,.6+.4*e));a.m.material.opacity=e;a.m.visible=e>.002;a.m.rotation.y=Math.sin(t+i)*.3;}};
};
/* 14 Backup 3-2-1: layered copies, cloud copy and external drive with data streams */
S.backup=function(k){var T=k.T,C=k.C,V=k.V,root=k.root;
  var st=new T.Group();st.position.set(-2.0,-.25,0);st.rotation.y=.35;root.add(st);
  var L=[];[0xd4e2f0,0xc6e8df,0xc9d6f5].forEach(function(c,i){var dd=k.doc(1.55,1.95,c,i?0x2f6f78:0x35587c,i===0?C.cyan:(i===1?C.mint:C.violet),null);st.add(dd);L.push(dd);});
  var cl=new T.Group();cl.position.set(2.25,1.05,-.3);root.add(cl);var cm=k.std(0xd6e8fb,{metalness:.05,roughness:.75,emissive:0x65dcff,emissiveIntensity:.08});
  [[0,0,0,.6],[-.62,-.15,0,.44],[.62,-.12,0,.46],[.28,.3,-.05,.46],[-.3,.25,-.05,.42],[0,-.2,.25,.42]].forEach(function(p){var s=new T.Mesh(new T.SphereGeometry(p[3],32,20),cm);s.position.set(p[0],p[1],p[2]);s.scale.y=.85;cl.add(s);});
  cl.add(k.glow(C.cyan,3.2,.25));
  var dv=new T.Group();dv.position.set(2.35,-1.05,.2);dv.rotation.y=-.35;root.add(dv);
  dv.add(k.slab(1.6,.42,1.05,.14,k.std(0x1c3a5c,{metalness:.6,roughness:.3})));dv.add(k.outline(1.6,.42,.14,.53,C.mint,.7));
  var led=new T.Mesh(new T.SphereGeometry(.05,12,10),k.basic(C.mint));led.position.set(.55,0,.54);dv.add(led);
  var c1=new T.CubicBezierCurve3(V(-1.3,.55,.3),V(-.4,1.9,.3),V(1.0,1.6,0),V(1.75,1.05,-.2));
  var c2=new T.CubicBezierCurve3(V(-1.3,-.6,.3),V(-.4,-1.4,.4),V(.8,-1.3,.4),V(1.6,-1.0,.3));
  root.add(k.tube(c1,.016,C.cyan,.35,true));root.add(k.tube(c2,.016,C.mint,.35,true));
  var p1=k.packets(c1,3,C.cyan,.06,.24,0),p2=k.packets(c2,3,C.mint,.06,.24,.15);root.add(p1);root.add(p2);
  var ring=new T.Mesh(new T.TorusGeometry(1.55,.02,8,96,Math.PI*1.6),k.basic(C.mint,.55,true));ring.position.set(-2.0,-.25,-.4);root.add(ring);
  return function(t){var sp=1+.22*Math.sin(t*.9);for(var i=0;i<3;i++){L[i].position.set(i*.3*sp,i*.22*sp,-i*.42*sp);}
    st.rotation.y=.35+Math.sin(t*.5)*.12;cl.position.y=1.05+Math.sin(t*.7)*.08;led.scale.setScalar(.75+.25*Math.sin(t*4));p1.userData.update(t);p2.userData.update(t);ring.rotation.z=-t*.5;};
};
/* 15 Clean desk: monitor with privacy filter and auto-lock, papers filed into a locked drawer */
S.desk=function(k){var T=k.T,C=k.C,V=k.V,root=k.root;
  var dk=new T.Group();dk.position.y=-1.15;root.add(dk);
  dk.add(k.slab(6.0,2.3,.14,.12,k.std(0x2a4566,{metalness:.3,roughness:.5})).rotateX(-Math.PI/2));
  dk.add(k.outline(6.0,2.3,.12,0,C.cyan,.35).rotateX(-Math.PI/2).translateZ(.072));
  var mo=new T.Group();mo.position.set(-.6,.07,-.35);dk.add(mo);var mm=k.std(0x1e3654,{metalness:.6,roughness:.3});
  var bs=new T.Mesh(new T.CylinderGeometry(.45,.5,.06,40),mm);mo.add(bs);var nk=new T.Mesh(new T.BoxGeometry(.14,.7,.1),mm);nk.position.y=.38;mo.add(nk);
  var sc=new T.Group();sc.position.y=1.42;mo.add(sc);sc.add(k.slab(2.7,1.6,.09,.08,mm));
  var face=new T.Mesh(new T.PlaneGeometry(2.52,1.42),k.basic(0x0a2140));face.position.z=.047;sc.add(face);
  var content=[],cl=[[.95,.42,C.mint],[1.7,.22,C.cyan],[1.45,.02,C.cyan],[1.6,-.18,C.cyan],[1.0,-.38,C.cyan]];
  cl.forEach(function(c){var p=new T.Mesh(new T.PlaneGeometry(c[0],.09),k.basic(c[2],.9));p.material.transparent=true;p.position.set(-1.05+c[0]/2,c[1],.05);sc.add(p);content.push(p);});
  var lk=k.lock(0x1d4c74,0xc9d8e8,C.cyan);lk.scale.setScalar(.38);lk.position.set(0,-.06,.07);sc.add(lk);
  var lkM=[];lk.traverse(function(o){if(o.material){o.material=o.material.clone();o.material.transparent=true;lkM.push(o.material);}});
  var lg=k.glow(C.cyan,1.8,0);lg.position.z=.08;sc.add(lg);
  var fl=new T.Mesh(new T.PlaneGeometry(2.62,1.52),k.basic(0x061224,.0));fl.material.transparent=true;fl.position.z=.075;sc.add(fl);
  var cab=new T.Group();cab.position.set(2.15,.5,-.2);dk.add(cab);cab.add(k.slab(1.3,.95,1.1,.08,mm));
  var dfr=new T.Mesh(new T.PlaneGeometry(1.1,.36),k.basic(0x16304d));dfr.position.set(0,.16,.56);cab.add(dfr);cab.add(k.outline(1.1,.36,.04,.561,C.cyan,.6).translateY(.16));
  var dfr2=dfr.clone();dfr2.position.y=-.24;cab.add(dfr2);cab.add(k.outline(1.1,.36,.04,.561,C.cyan,.6).translateY(-.24));
  var cl2=k.lock(0x1d4c74,0xc9d8e8,C.mint);cl2.scale.setScalar(.16);cl2.position.set(.38,.16,.6);cab.add(cl2);
  var slot=V(2.15,1.02,-.2),papers=[],pmat=k.std(0xe4edf6,{metalness:0,roughness:.7,side:T.DoubleSide});
  for(var i=0;i<3;i++){var pp=k.doc(.55,.72,0xe4edf6,0x6c87a3,C.cyan,null);dk.add(pp);papers.push({m:pp,o:i/3});}
  var start=V(-2.55,.1,.35),mid=V(-.1,1.0,.75);var pc=new T.QuadraticBezierCurve3(start,mid,V(2.15,1.0,-.15));
  return function(t){mo.rotation.y=Math.sin(t*.42)*.6;var view=1-k.smooth(.16,.42,Math.abs(mo.rotation.y));
    var u=k.life(t,8),lock=k.smooth(.46,.56,u)*(1-k.smooth(.9,.99,u));
    for(var i=0;i<content.length;i++)content[i].material.opacity=.9*(1-lock)*view;
    for(i=0;i<lkM.length;i++)lkM[i].opacity=lock;lk.visible=lock>.002;lg.material.opacity=lock*.5;fl.material.opacity=.0;
    for(i=0;i<papers.length;i++){var p=papers[i],v=k.life(t,4.8,p.o);p.m.position.copy(pc.getPointAt(v));var s=k.env(v,.12,.8);p.m.scale.setScalar(Math.max(.001,s));p.m.rotation.set(-1.1+v*.9,.3-v*.6,Math.sin(v*3)*.2);}};
};
/* 16 Incident reporting: warning -> report -> security team, signal travels and is acknowledged */
S.report=function(k){var T=k.T,C=k.C,V=k.V,root=k.root;
  var tri=new T.Shape(),r=.16,P=[[0,.78],[.86,-.62],[-.86,-.62]];
  for(var i=0;i<3;i++){var a=P[i],b=P[(i+1)%3];var ax=a[0]+(b[0]-a[0])*.12,ay=a[1]+(b[1]-a[1])*.12;var bx=b[0]+(a[0]-b[0])*.12,by=b[1]+(a[1]-b[1])*.12;if(i===0)tri.moveTo(ax,ay);else tri.lineTo(ax,ay);tri.lineTo(bx,by);var c=P[(i+1)%3],n=P[(i+2)%3];tri.quadraticCurveTo(c[0],c[1],c[0]+(n[0]-c[0])*.12,c[1]+(n[1]-c[1])*.12);}
  var wa=new T.Group();wa.position.set(-3.3,-.15,0);wa.rotation.y=.3;root.add(wa);
  var wm=k.std(C.amber,{metalness:.35,roughness:.35,emissive:C.amber,emissiveIntensity:.25});wa.add(new T.Mesh(k.extrude(tri,.26,.05),wm));
  var em=k.basic(0x1d1300);wa.add(k.bar(V(0,.32,.14),V(0,-.12,.14),.065,em));var dot=new T.Mesh(new T.SphereGeometry(.075,14,10),em);dot.position.set(0,-.34,.15);wa.add(dot);
  var wg=k.glow(C.amber,2.6,.3);wg.position.z=-.3;wa.add(wg);
  var rd=new T.Group();rd.position.set(0,.05,0);root.add(rd);var dd=k.doc(1.35,1.75,0xd4e2f0,0x35587c,C.cyan,null);rd.add(dd);
  var pen=k.bar(V(.35,-.75,.12),V(.95,.25,.12),.05,k.std(C.cyan,{metalness:.5,roughness:.3}));rd.add(pen);
  var rg=k.glow(C.cyan,2.6,.15);rg.position.z=-.3;rd.add(rg);
  var tm=k.shield(1.6,1.95,.28,0x17534a,C.mint);tm.position.set(3.3,.05,0);tm.rotation.y=-.3;root.add(tm);tm.add(k.check(1.4,k.emi(C.mint,.7),.17));
  var tg=k.glow(C.mint,3,.15);tg.position.z=-.3;tm.add(tg);var rp=k.ripple(C.mint,1.3);rp.position.set(3.3,.05,.3);root.add(rp);
  var c1=new T.QuadraticBezierCurve3(V(-2.6,.1,.2),V(-1.35,1.25,.4),V(-.75,.35,.2)),c2=new T.QuadraticBezierCurve3(V(.75,.35,.2),V(1.6,1.25,.4),V(2.55,.1,.2));
  root.add(k.tube(c1,.018,C.cyan,.35,true));root.add(k.tube(c2,.018,C.cyan,.35,true));
  function pkt(c){var g=new T.Group();g.add(new T.Mesh(new T.SphereGeometry(.08,14,10),k.basic(c)));g.add(k.glow(c,1.1,.8));root.add(g);return g;}
  var p1=pkt(C.amber),p2=pkt(C.cyan);
  return function(t){var u=k.life(t,5.2);
    var a=k.smooth(.04,.36,u),s1=k.smooth(.02,.07,u)*(1-k.smooth(.34,.4,u));p1.position.copy(c1.getPointAt(a));p1.scale.setScalar(Math.max(.001,s1));p1.visible=s1>.001;
    var b=k.smooth(.46,.78,u),s2=k.smooth(.44,.49,u)*(1-k.smooth(.76,.82,u));p2.position.copy(c2.getPointAt(b));p2.scale.setScalar(Math.max(.001,s2));p2.visible=s2>.001;
    var rb=k.smooth(.35,.41,u)*(1-k.smooth(.45,.6,u));rg.material.opacity=.15+.5*rb;rd.scale.setScalar(1+.04*rb);
    var q=(u-.8)/.2;rp.userData.set(q>0&&q<1?q:0);tg.material.opacity=.15+.5*(q>0&&q<1?Math.sin(Math.PI*q):0);
    var w=.5+.5*Math.sin(t*3.2);wm.emissiveIntensity=.2+.35*w;wg.material.opacity=.2+.25*w;wa.rotation.y=.3+Math.sin(t*.6)*.12;tm.rotation.y=-.3+Math.sin(t*.6+1)*.12;rd.rotation.y=Math.sin(t*.5)*.1;};
};
})(window.__FX_SCENES);
