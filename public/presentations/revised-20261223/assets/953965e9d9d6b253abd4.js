/* Сэдвийн дүрсүүд. 100x100 талбарт зурсан: s = зураас, f = дүүргэлттэй хэсэг. Нэг дүрсийг картын тэмдэг, 3D цэгэн дүрс хоёуланд ашиглана. */
const c=(x,y,r)=>`M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0`,b=(x,y,w,h,r=0)=>r?`M${x+r} ${y}h${w-2*r}a${r} ${r} 0 0 1 ${r} ${r}v${h-2*r}a${r} ${r} 0 0 1 ${-r} ${r}h${2*r-w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2*r-h}a${r} ${r} 0 0 1 ${r} ${-r}`:`M${x} ${y}h${w}v${h}h${-w}z`;
window.SHAPES={
 triad:{s:'M50 22L20 74M50 22L80 74M20 74H80',f:c(50,20,13)+c(18,76,13)+c(82,76,13)},
 target:{s:c(50,50,42)+c(50,50,28)+'M50 50L88 12M78 12v12h12',f:c(50,50,12)},
 thermo:{s:'M40 60V18a10 10 0 0 1 20 0V60a19 19 0 1 1-20 0M68 22h14M68 34h9M68 46h14M50 30V70',f:c(50,75,11)},
 briefcase:{s:'M36 30V20a6 6 0 0 1 6-6h16a6 6 0 0 1 6 6V30M10 54H90'+b(10,30,80,54,8),f:b(43,48,14,13,2)},
 calendar:{s:b(12,18,76,70,8)+'M12 38H88M32 8V26M68 8V26',f:b(24,48,12,11)+b(44,48,12,11)+b(64,48,12,11)+b(24,67,12,11)+b(44,67,12,11)},
 people:{s:'M8 84c0-16 9-24 20-24M92 84c0-16-9-24-20-24M26 88c0-20 10-30 24-30s24 10 24 30z'+c(24,44,10)+c(76,44,10),f:c(50,36,15)},
 lock:{s:'M30 46V32a20 20 0 0 1 40 0V46M37 46V32a13 13 0 0 1 26 0V46'+b(18,46,64,46,8),f:c(50,64,7)+'M47 68h6l3 14h-12z'},
 chat:{s:'M18 14H82a10 10 0 0 1 10 10V60a10 10 0 0 1-10 10H46L26 88V70H18a10 10 0 0 1-10-10V24a10 10 0 0 1 10-10z',f:c(32,42,5)+c(50,42,5)+c(68,42,5)},
 phone:{s:b(28,6,44,88,9)+b(33,18,34,58)+'M44 12h12',f:c(50,85,4)+b(38,28,24,5)+b(38,40,24,5)+b(38,52,14,5)},
 shield:{s:'M50 6L86 19V48C86 70 70 86 50 95C30 86 14 70 14 48V19zM50 16L77 26V48C77 65 65 77 50 84C35 77 23 65 23 48V26z',f:'M33 50l7-7 9 9 18-19 7 7-25 26z'},
 key:{s:c(28,50,20)+c(28,50,9)+'M48 45H92V55H48',f:'M70 55h7v14h-7zM83 55h7v10h-7z'},
 door:{s:b(22,8,56,86)+b(30,16,40,78)+'M8 94H92'+b(37,24,26,24)+b(37,56,26,26),f:c(63,52,4)},
 pass:{s:b(4,34,92,32,8)+'M84 42V58',f:c(18,50,5)+c(33,50,5)+c(48,50,5)+c(63,50,5)},
 safe:{s:b(10,12,80,70,6)+b(18,20,64,54,4)+c(48,47,16)+'M48 25V37M48 57V69M26 47H38M58 47H70M20 82v8h12v-8M68 82v8h12v-8',f:c(48,47,6)+b(76,34,4,9)+b(76,52,4,9)},
 laptop:{s:b(18,16,64,46,5)+b(24,22,52,34)+'M18 66H82L94 82H6zM42 74H58',f:b(34,32,32,4)+b(34,41,20,4)},
 cart:{s:'M6 16H20L32 62H78L90 28H24M32 62l-4 12H80M42 28l4 34M58 28v34M74 28l-6 34M28 44H84',f:c(38,84,6)+c(72,84,6)},
 eye:{s:'M4 50C20 24 36 16 50 16S80 24 96 50C80 76 64 84 50 84S20 76 4 50z'+c(50,50,21),f:c(50,50,10)},
 bell:{s:'M20 74C28 66 28 56 28 44a22 22 0 0 1 44 0C72 56 72 66 80 74zM50 22V12M14 30c2-9 7-15 13-19M86 30c-2-9-7-15-13-19',f:'M40 80h20a10 10 0 0 1-20 0'},
 stop:{s:'M34 8H66L92 34V66L66 92H34L8 66V34zM37 16H63L84 37V63L63 84H37L16 63V37z',f:'M34 41l7-7 9 9 9-9 7 7-9 9 9 9-7 7-9-9-9 9-7-7 9-9z'},
 headset:{s:'M14 58V48a36 36 0 0 1 72 0V58M20 56V48a30 30 0 0 1 60 0V56M86 74c0 12-10 18-26 18',f:b(10,54,16,26,5)+b(74,54,16,26,5)+b(48,88,14,8,3)},
 envelope:{s:b(6,20,88,60,6)+'M6 24L50 56L94 24M6 78L38 48M94 78L62 48',f:c(50,56,6)},
 phish:{s:b(6,40,64,44,5)+'M6 44L38 66L70 44M6 82L30 60M70 82L46 60M78 4V52a16 16 0 0 1-32 0V46M84 4V52a22 22 0 0 1-44 0M46 46l-9 8M46 46l8 9'+c(81,6,5),f:c(38,66,5)},
 qr:{s:b(8,8,32,32)+b(60,8,32,32)+b(8,60,32,32),f:b(17,17,14,14)+b(69,17,14,14)+b(17,69,14,14)+b(48,8,7,14)+b(48,30,7,10)+b(48,48,14,8)+b(8,48,12,7)+b(28,48,12,7)+b(70,48,8,14)+b(85,48,7,8)+b(60,66,9,9)+b(74,72,18,8)+b(48,72,7,20)+b(62,84,10,8)+b(82,85,10,7)},
 cross:{s:c(50,50,43)+c(50,50,20)+'M36 9V36M64 9V36M36 64V91M64 64V91M9 36H36M9 64H36M64 36H91M64 64H91',f:''},
 link:{s:'M44 34L58 20a18 18 0 0 1 25 25L68 60a18 18 0 0 1-25 0M50 41L64 27a8 8 0 0 1 11 11L61 53a8 8 0 0 1-11 0M56 66L42 80a18 18 0 0 1-25-25L32 40a18 18 0 0 1 25 0M50 59L36 73a8 8 0 0 1-11-11L39 47a8 8 0 0 1 11 0',f:''},
 browser:{s:b(6,14,88,72,7)+'M6 32H94'+b(34,19,54,8,4),f:c(14,23,2.6)+c(21,23,2.6)+c(28,23,2.6)+b(16,42,30,34)+b(54,42,30,6)+b(54,55,30,6)+b(54,68,20,6)},
 bank:{s:'M50 8L94 34H6zM8 88H92M14 80H86M12 42H88',f:b(18,42,9,38)+b(37,42,9,38)+b(55,42,9,38)+b(74,42,9,38)+c(50,24,5)},
 bug:{s:'M30 52a20 26 0 0 1 40 0v12a20 26 0 0 1-40 0zM50 28V90M36 26a14 14 0 0 1 28 0M40 14L32 4M60 14L68 4M30 46L12 34M70 46L88 34M30 60H8M70 60H92M32 74L16 90M68 74L84 90',f:c(41,52,4)+c(59,52,4)+c(41,70,4)+c(59,70,4)},
 usb:{s:b(30,38,40,56,7)+b(36,10,28,28)+'M50 48V82M50 74L40 66V60M50 70L60 62V56',f:b(42,18,5,9)+b(53,18,5,9)+c(50,84,5)},
 file:{s:'M20 6H60L82 28V94H20zM60 6V28H82',f:b(31,42,40,5)+b(31,54,40,5)+b(31,66,40,5)+b(31,78,24,5)},
 warn:{s:'M50 8L94 88H6zM50 22L82 81H18z',f:'M46 38h8l-2 24h-4z'+c(50,70,4)},
 plug:{s:'M4 50H22M22 32V68H32a18 18 0 0 0 0-36zM96 50H82M82 30V70H68V30zM56 38l6-6M58 50h-3M56 62l6 6',f:b(48,40,9,5)+b(48,55,9,5)},
 folderlock:{s:'M6 82V18H36L44 28H94V82zM6 38H94M40 56V50a10 10 0 0 1 20 0V56',f:b(35,56,30,20,3)},
 folder:{s:'M6 84V18H36L44 28H88V40M6 84L20 42H98L84 84z',f:b(34,54,40,4)+b(31,64,40,4)},
 cloud:{s:'M26 78a20 20 0 0 1-2-40a26 26 0 0 1 50-6a22 22 0 0 1 2 46z',f:'M50 40l14 15h-9v16h-10v-16h-9z'},
 refresh:{s:c(50,50,14),f:'M50 12a38 38 0 0 1 34 21l8-4-4 24-20-12 8-4a29 29 0 0 0-26-16zM50 88a38 38 0 0 1-34-21l-8 4 4-24 20 12-8 4a29 29 0 0 0 26 16z'},
 wifi:{s:'M6 38C32 12 68 12 94 38M14 46C36 24 64 24 86 46M24 56C40 40 60 40 76 56M32 64C43 53 57 53 68 64',f:c(50,80,8)},
 pin:{s:'M50 94C30 68 18 54 18 38a32 32 0 0 1 64 0C82 54 70 68 50 94z'+c(50,38,15)+'M22 92H78',f:c(50,38,7)},
 cup:{s:'M14 34H72V66a20 20 0 0 1-20 20H34a20 20 0 0 1-20-20zM72 42h8a11 11 0 0 1 0 24h-9M8 92H80M30 26c-6-8 6-10 0-20M44 26c-6-8 6-10 0-20M58 26c-6-8 6-10 0-20',f:''},
 plane:{s:'M50 4c6 0 8 10 8 18v14l36 24v9L58 58v20l12 9v6l-20-5-20 5v-6l12-9V58L6 69v-9L42 36V22c0-8 2-18 8-18z',f:c(50,18,3)+b(47,32,6,30)},
 clock:{s:c(50,50,43)+c(50,50,36)+'M50 14v7M50 79v7M14 50h7M79 50h7',f:'M47 26h6v22l16 12-4 5-18-13z'},
 flood:{s:b(62,16,30,68,4)+'M62 38H92M62 61H92M4 14L50 36M4 32L50 43M4 50H50M4 68L50 57M4 86L50 64',f:'M50 32l9 7-11 4zM50 39l10 6-11 4zM50 45l10 5-10 5zM49 51l11 4-10 6zM48 57l11 4-9 7z'+c(84,27,3)+c(84,50,3)+c(84,72,3)},
 note:{s:b(16,14,68,80,6)+'M70 60L94 30',f:b(36,7,28,14,4)+b(38,36,34,5)+b(38,52,34,5)+b(38,68,24,5)+c(27,38,4)+c(27,54,4)+c(27,70,4)},
 hourglass:{s:'M20 8H80M20 92H80M26 8C26 36 44 40 44 50S26 64 26 92M74 8C74 36 56 40 56 50S74 64 74 92',f:'M34 26H66C62 38 54 42 50 46C46 42 38 38 34 26zM50 62C56 72 68 78 70 90H30C32 78 44 72 50 62z'},
 syringe:{s:'M8 92L30 70M30 70L26 58L62 22L78 38L42 74zM70 30L84 16M76 6L94 24M54 14L86 46M44 40l8 8M36 48l8 8M54 30l8 8',f:'M30 58L48 40L60 52L42 70z'},
 person:{s:c(50,28,20)+'M12 94c0-24 14-38 38-38s38 14 38 38z',f:c(50,28,8)+b(42,70,16,14,3)},
 idcard:{s:b(6,20,88,60,7)+c(30,44,10)+'M14 70c0-10 6-14 16-14s16 4 16 14'+b(40,12,20,8,3),f:b(56,36,28,5)+b(56,48,28,5)+b(56,60,18,5)},
 mask:{s:'M4 34C20 28 38 28 50 36C62 28 80 28 96 34C98 60 84 72 70 70C60 70 54 60 50 60S40 70 30 70C16 72 2 60 4 34z',f:'M18 46C26 38 38 42 40 52C32 58 22 56 18 46zM82 46C74 38 62 42 60 52C68 58 78 56 82 46z'},
 download:{s:'M8 62V88H92V62M18 62V78H82V62',f:'M42 8h16v32h18l-26 28-26-28h18z'},
 send:{s:'M4 48L96 6L70 92L46 62zM96 6L46 62M46 62V90L58 76M4 48L46 62',f:'M46 62L96 6L38 56z'},
 camera:{s:b(6,26,88,58,8)+'M32 26L38 14H62L68 26'+c(50,55,21)+c(50,55,14),f:c(50,55,7)+c(80,38,4)},
 robot:{s:b(16,28,68,50,10)+'M50 28V14M16 46H6V64H16M84 46H94V64H84M36 78V90H64V78',f:c(50,10,5)+c(35,48,7)+c(65,48,7)+b(36,63,28,5)},
 grid:{s:b(6,12,88,76,4)+'M6 31H94M6 50H94M6 69H94M35 12V88M64 12V88',f:b(6,12,88,19)+b(40,55,19,9)},
 flashlight:{s:'M6 40H46L62 28V72L46 60H6zM62 28H72V72H62M78 40L96 30M80 50H98M78 60L96 70',f:b(22,45,14,9,3)},
 toggle:{s:b(8,10,84,34,17)+b(8,56,84,34,17),f:c(74,27,11)+c(26,73,11)},
 finger:{s:'M20 60C14 20 36 8 50 8S86 20 82 58M28 74C22 34 34 18 50 18S74 32 73 62C72 74 70 80 68 86M38 84C34 58 32 30 50 30S64 48 62 70C61 82 58 88 56 94M48 92C52 74 52 60 50 44',f:''},
 car:{s:'M6 68V50L18 46L28 26H72L82 46L94 50V68zM34 32H48V46H28zM53 32H67L73 46H53z'+c(26,70,10)+c(74,70,10)+b(42,16,16,10,2),f:c(26,70,4)+c(74,70,4)},
 chip:{s:b(22,22,56,56,5)+[34,50,66].map(v=>`M${v} 22V8M${v} 78V92M22 ${v}H8M78 ${v}H92`).join('')+b(32,32,36,36,3),f:b(41,41,18,18,2)},
 pickaxe:{s:'M14 92L62 40M22 96L68 48M62 40l6 8M22 96l-8-4',f:'M34 14C58 10 90 40 86 66C78 50 72 44 66 38S50 22 34 14z'+c(24,30,6)+c(80,84,7)+c(56,86,4)},
 fan:{s:c(50,50,44)+c(50,50,37),f:c(50,50,7)+'M50 42C40 32 44 16 56 16C66 18 62 34 54 43zM58 50C68 40 84 44 84 56C82 66 66 62 57 54zM50 58C60 68 56 84 44 84C34 82 38 66 46 57zM42 50C32 60 16 56 16 44C18 34 34 38 43 46z'},
 trash:{s:'M20 28L28 94H72L80 28M38 42L41 82M50 42V82M62 42L59 82M38 18V10H62V18',f:b(14,18,72,9,3)},
 battery:{s:b(6,28,78,44,7)+'M84 42H94V58H84',f:b(14,36,13,28,2)+b(32,36,13,28,2)+b(50,36,13,28,2)},
 power:{s:'M32 22a36 36 0 1 0 36 0M36 31a27 27 0 1 0 28 0M36 31l-4-9M64 31l4-9',f:b(45,6,10,42,5)},
 floppy:{s:'M10 10H76L90 24V90H10zM28 10V36H68V10',f:b(54,15,8,15)+b(24,52,52,38,2)},
 check:{s:c(50,50,44),f:'M22 52l11-11 13 13 25-27 11 11-36 38z'},
 monitor:{s:b(6,10,88,60,6)+b(13,17,74,46)+'M40 70L36 88H64L60 70M26 90H74M42 38V33a8 8 0 0 1 16 0v5',f:b(38,38,24,16,2)},
 printer:{s:'M26 34V8H74V34M26 58H74V94H26z'+b(6,34,88,40,6),f:b(34,68,32,4)+b(34,78,32,4)+c(82,45,4)},
 board:{s:b(6,12,88,58,4)+'M24 92L34 70M76 92L66 70M50 70V88M18 56L34 40L48 50L70 26',f:c(34,40,4)+c(48,50,4)+c(70,26,4)+b(62,56,20,4)},
 sun:{s:c(50,50,18)+'M50 6V22M50 78V94M6 50H22M78 50H94M19 19L30 30M70 70L81 81M81 19L70 30M30 70L19 81',f:''},
 pen:{s:'M12 88L18 66L68 16L84 32L34 82zM60 24L76 40M18 66L34 82',f:'M12 88L16 76L24 84z'},
 virus:{s:c(50,50,26)+[0,45,90,135,180,225,270,315].map(a=>{const x=Math.cos(a*Math.PI/180),y=Math.sin(a*Math.PI/180);return `M${50+26*x} ${50+26*y}L${50+37*x} ${50+37*y}`+c(50+42*x,50+42*y,5)}).join(''),f:c(42,44,5)+c(60,50,6)+c(47,62,4)},
 db:{s:'M14 20c0-16 72-16 72 0V80c0 16-72 16-72 0zM14 20c0 16 72 16 72 0M14 40c0 16 72 16 72 0M14 60c0 16 72 16 72 0',f:''},
 server:{s:b(12,8,76,24,4)+b(12,38,76,24,4)+b(12,68,76,24,4),f:c(26,20,4)+c(26,50,4)+c(26,80,4)+b(46,17,30,6)+b(46,47,30,6)+b(46,77,30,6)},
 coin:{s:c(50,50,43)+c(50,50,34)+'M32 32H68M50 32V74M38 54L62 46M38 65L62 57',f:''},
 globe:{s:c(50,50,43)+'M7 50H93M50 7C24 30 24 70 50 93C76 70 76 30 50 7M15 27H85M15 73H85',f:''},
 gears:{s:c(50,50,30)+c(50,50,12),f:[0,45,90,135,180,225,270,315].map(a=>{const p=(r,d)=>{const t=(a+d)*Math.PI/180;return (50+r*Math.cos(t)).toFixed(1)+' '+(50+r*Math.sin(t)).toFixed(1)};return `M${p(30,-12)}L${p(44,-8)}L${p(44,8)}L${p(30,12)}z`}).join('')}
};
/* Гурван хэмжээст дүрсүүд (P цэгтэй) */
window.SOLIDS=(mk,rnd,gauss,dir)=>{
 const R=Math.random,TAU=Math.PI*2,j=v=>gauss()*v,box=(w,h,d)=>{const f=R()*3|0,e=R()<.6,s=()=>R()<.5?-1:1,p=[rnd(-1,1),rnd(-1,1),rnd(-1,1)];p[f]=s();if(e)p[(f+1)%3]=s();return [p[0]*w,p[1]*h,p[2]*d]};
 const cyl=(r,y0,y1,z)=>{const a=R()*TAU;return z<.5?[Math.cos(a)*r,R()<.5?y0:y1,Math.sin(a)*r]:[Math.cos(a)*r,rnd(y0,y1),Math.sin(a)*r]};
 return{
  virus:()=>{const sp=[];for(let k=0;k<26;k++){const p=Math.acos(1-2*(k+.5)/26),t=Math.PI*(1+Math.sqrt(5))*k;sp.push([Math.cos(t)*Math.sin(p),Math.cos(p),Math.sin(t)*Math.sin(p)])}
   return mk(i=>{const m=i%10;if(m<5){const d=dir();return d.map(v=>v*1.85)}if(m<6){const d=dir(),r=1.1*Math.cbrt(R());return d.map(v=>v*r)}const s=sp[i*7%26];if(m<8){const r=rnd(1.85,2.75);return s.map(v=>v*r+j(.03))}const d=dir();return s.map((v,k)=>v*2.85+d[k]*.24)})},
  db:()=>mk(i=>{const k=i%3,y=(k-1)*1.6;if(i%11===0){const a=R()*TAU,r=2*Math.sqrt(R());return [Math.cos(a)*r,y+.6,Math.sin(a)*r]}const p=cyl(2,y-.6,y+.6,R());return p}),
  server:()=>mk(i=>{const k=i%4,y=(k-1.5)*1.3;if(i%9===0)return [rnd(-1.4,.2),y+(R()<.5?.12:-.12),1.32];if(i%9===1){const a=R()*TAU;return [1.2+Math.cos(a)*.14,y+Math.sin(a)*.14,1.32]}const p=box(1.8,.52,1.3);return [p[0],p[1]+y,p[2]]}),
  coin:()=>mk(i=>{const a=R()*TAU,m=i%10,f=R()<.5?-.28:.28;if(m<4)return [Math.cos(a)*2.5,Math.sin(a)*2.5,rnd(-.28,.28)];if(m<6)return [Math.cos(a)*2,Math.sin(a)*2,f];const t=R();if(m<8)return [rnd(-.09,.09),-1.2+2.4*t,f];if(m<9)return [rnd(-.95,.95),1.15+j(.07),f];return [rnd(-.75,.75),(R()<.5?.35:-.15)+j(.05)+0,f]}),
  globe:()=>mk(i=>{const m=i%10,r=2.5;if(m<4){const k=(i%7)-3,la=k*.4,a=R()*TAU;return [Math.cos(a)*Math.cos(la)*r,Math.sin(la)*r,Math.sin(a)*Math.cos(la)*r]}if(m<9){const lo=(i%12)/12*TAU,la=rnd(-1.57,1.57);return [Math.cos(lo)*Math.cos(la)*r,Math.sin(la)*r,Math.sin(lo)*Math.cos(la)*r]}const a=R()*TAU;return [Math.cos(a)*3.3,Math.sin(a)*1.1,Math.sin(a)*3.1]}),
  tunnel:()=>mk(i=>{const t=R(),k=i%5;if(k===0)return [-3.4+6.8*t,Math.sin(t*9)*.18+j(.05),Math.cos(t*9)*.18];if(k<3){const q=Math.round(t*9)/9,a=R()*TAU;return [-3.4+6.8*q,Math.cos(a)*1.35,Math.sin(a)*1.35]}const a=t*TAU*4+(k===3?0:Math.PI);return [-3.4+6.8*t,Math.cos(a)*1.35,Math.sin(a)*1.35]})
 }};
/* Илтгэлийн 3D үзэгдлийн хөдөлгүүр: цэгүүд нэг дүрсээс нөгөө рүү хувирна. Сэдвийн дүрсүүд shapes.js-ээс ирнэ. */
(function(){
"use strict";
const CALM=matchMedia('(prefers-reduced-motion:reduce)').matches,slides=[...document.querySelectorAll('.slide')];
/* ---------- 3D scene ---------- */
const host=document.getElementById('bg');
let mx=0,my=0,hot=0;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1;hot=e.pointerType==='mouse'?1:0},{passive:true});document.documentElement.addEventListener('pointerleave',()=>hot=0);
function hasGL(){try{const c=document.createElement('canvas');return !!(window.WebGLRenderingContext&&(c.getContext('webgl2')||c.getContext('webgl')))}catch(e){return false}}
// Дүрс бүрийн өөрийн хөдөлгөөн
const MOVE=window.MOVE={virus:{rot:.45,mo:'beat'},db:{rot:.5},server:{rot:.35},coin:{rot:.9},globe:{rot:.4},tunnel:{rot:0,yaw:.5,ax:.5},fan:{mo:'spin',yaw:.3,rot:0},refresh:{mo:'spin',yaw:.25,rot:0},gears:{gear:1,yaw:.4,rot:0},phish:{mo:'swing',yaw:.35,rot:0},hook:{mo:'swing'},bell:{mo:'ring',yaw:.35,rot:0},wifi:{mo:'beat',yaw:.4,rot:0},warn:{mo:'beat',yaw:.4,rot:0},lock:{yaw:.5,rot:0,mo:'float'},q:{yaw:.5,rot:0,mo:'float',thr:.5}};
try{
  if(typeof THREE==='undefined'||!hasGL())throw new Error('no3d');
  window.__scene=build3D();
}catch(err){ console.warn('3D unavailable, 2D fallback',err); window.__scene=build2D(); }

function rnd(a,b){return a+Math.random()*(b-a)}
function gauss(){let u=0,v=0;while(!u)u=Math.random();while(!v)v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)}
function dir(){const x=gauss(),y=gauss(),z=gauss(),l=Math.hypot(x,y,z)||1;return [x/l,y/l,z/l]}

function makeGen(P){
  const mk=f=>{const a=new Float32Array(P*3);for(let i=0;i<P;i++){const p=f(i);a[i*3]=p[0];a[i*3+1]=p[1];a[i*3+2]=p[2]}return a};
  const G={};
  G.brain=()=>mk(i=>{
    if(i%33===0){const t=Math.random();return [gauss()*.18,-1.6-t*1.4,-.9+t*.2+gauss()*.12]}
    if(i%17===0){const d=dir();return [d[0]*.9,-1.35+d[1]*.45,-1.9+d[2]*.6]}
    const h=i%2?1:-1,d=dir(),f=1+.075*Math.sin(9*d[0]+3)*Math.sin(8*d[1])*Math.sin(7*d[2]+1),inn=Math.random()<.14?rnd(.45,.9):1,r=f*inn;
    let y=d[1]*1.25*r; if(y<0)y*=.72;
    return [h*(.1+Math.abs(d[0])*1.12*r)*1.7,(y+.25)*1.7,d[2]*1.55*r*1.7];
  });
  G.sphere=()=>mk(i=>{if(i%5===0){const d=dir(),r=Math.cbrt(Math.random())*1.6;return [d[0]*r,d[1]*r,d[2]*r]}const k=i+.5,phi=Math.acos(1-2*k/P),th=Math.PI*(1+Math.sqrt(5))*k,r=2.7;return [r*Math.cos(th)*Math.sin(phi),r*Math.cos(phi),r*Math.sin(th)*Math.sin(phi)]});
  G.helix=()=>mk(i=>{const t=Math.random(),s=i%3,a=t*Math.PI*9+(s===1?Math.PI:0);if(s===2){const r=rnd(-1,1);return [-7+t*14,Math.sin(t*Math.PI*9)*r*.8,Math.cos(t*Math.PI*9)*r*.8]}return [-7+t*14+gauss()*.03,Math.sin(a)*.8+gauss()*.04,Math.cos(a)*.8+gauss()*.04]});
  G.layers=()=>{const layers=[[-3.4,4],[-1.7,6],[0,6],[1.7,6],[3.4,3]],nodes=layers.map(l=>{const a=[];for(let k=0;k<l[1];k++)a.push([l[0],(k-(l[1]-1)/2)*1.0,0]);return a});
    return mk(i=>{if(i%5<2){const L=nodes[Math.floor(Math.random()*nodes.length)],n=L[Math.floor(Math.random()*L.length)];return [n[0]+gauss()*.09,n[1]+gauss()*.09,n[2]+gauss()*.09]}
    const a=Math.floor(Math.random()*4),p=nodes[a][Math.floor(Math.random()*nodes[a].length)],q=nodes[a+1][Math.floor(Math.random()*nodes[a+1].length)],t=Math.random();
    return [p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,p[2]+(q[2]-p[2])*t]})};
  G.clusters=(C)=>{C=C||[[-5.2,1.6],[0,1.6],[5.2,1.6]];const k=.6;return mk(i=>{const c=i%3,[cx,cy]=C[c];
    if(c===0){const ring=Math.floor(Math.random()*3)+1,a=Math.random()*Math.PI*2,r=(ring*.5+gauss()*.03)*k;return [cx+Math.cos(a)*r,cy+Math.sin(a)*r,gauss()*.04]}
    if(c===1){if(Math.random()<.3)return [cx+gauss()*.06,cy+gauss()*.06,gauss()*.06];const d=dir();return [cx+d[0]*1.45*k,cy+d[1]*1.45*k,d[2]*1.45*k]}
    const d=dir(),r=(Math.pow(Math.random(),3)*1.9+.2)*k,rr=Math.random()<.5?r:Math.min(r,.7*k);return [cx+d[0]*rr,cy+d[1]*rr,d[2]*rr]})};
  G.orbit=()=>mk(i=>{const m=i%10;if(m<3){const d=dir(),r=1.15+(Math.random()<.3?-rnd(0,.6):0);return [d[0]*r,d[1]*r,d[2]*r]}
    if(m<5){const a=Math.random()*Math.PI*2;return [Math.cos(a)*4.4+gauss()*.04,gauss()*.03,Math.sin(a)*4.4+gauss()*.04]}
    const c=Math.floor(Math.random()*8),a=c*Math.PI/4,d=dir(),r=.38*Math.cbrt(Math.random());return [Math.cos(a)*4.4+d[0]*r,d[1]*r,Math.sin(a)*4.4+d[2]*r]});
  G.torus=()=>mk(i=>{const u=Math.random()*Math.PI*2,v=Math.random()*Math.PI*2,R=2.9,r=.75+(i%6===0?gauss()*.25:0);return [(R+r*Math.cos(v))*Math.cos(u),r*Math.sin(v),(R+r*Math.cos(v))*Math.sin(u)]});
  G.play=()=>mk(i=>{const m=i%10;if(m<6){let u=Math.random(),v=Math.random();if(u+v>1){u=1-u;v=1-v}const A=[-1.1,1.6],B=[-1.1,-1.6],Cc=[1.8,0];
      const x=A[0]+u*(B[0]-A[0])+v*(Cc[0]-A[0]),y=A[1]+u*(B[1]-A[1])+v*(Cc[1]-A[1]);return [x,y,(Math.random()<.5?-1:1)*.35+gauss()*.04]}
    const a=Math.random()*Math.PI*2,R=m<9?2.9:3.5;return [Math.cos(a)*R+gauss()*.05,Math.sin(a)*R+gauss()*.05,gauss()*.1]});
  function txt(str,w,size){const c=document.createElement('canvas');c.width=640;c.height=320;const g=c.getContext('2d');g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';
    g.font=`900 ${size||210}px MontserratEmb, Montserrat, Arial, sans-serif`;g.fillText(str,320,170);const d=g.getImageData(0,0,640,320).data,px=[];
    for(let y=0;y<320;y+=2)for(let x=0;x<640;x+=2)if(d[(y*640+x)*4+3]>128)px.push([x,y]);
    if(!px.length)return G.sphere();
    return mk(i=>{const p=px[Math.floor(Math.random()*px.length)];return [(p[0]-320)/640*w+gauss()*.02,-(p[1]-170)/640*w+gauss()*.02,(Math.random()<.5?-1:1)*.3*Math.random()+ (i%7===0?gauss()*.4:0)]})}
  G.code=()=>txt('</>',8.2,200);
  G.text=()=>txt('Аа',7.6,230);
  G.gears=()=>mk(i=>{const big=i%5<3,cx=big?-.9:1.75,cy=big?.55:-1.45,R=big?2:1.2,T=big?12:8,a=Math.random()*Math.PI*2;
    const tooth=(Math.cos(a*T)>0.2)?1:0,u=Math.random();let r;
    if(u<.5){r=R+tooth*R*.2+gauss()*.02;if(Math.random()<.25&&tooth===0){}}
    else if(u<.62){const ta=Math.round(a*T/(Math.PI*2))*(Math.PI*2)/T+(Math.random()-.5)*(Math.PI*2/T)*.45*0, e=Math.acos(.2)/T;const aa=Math.round(a*T/(2*Math.PI))*(2*Math.PI)/T+(Math.random()<.5?-e:e);r=R+Math.random()*R*.2;return [cx+Math.cos(aa)*r,cy+Math.sin(aa)*r,gauss()*.05]}
    else if(u<.74)r=R*.62+gauss()*.02; else if(u<.84)r=R*.24+gauss()*.02; else {r=R*rnd(.24,.62);const aa=Math.floor(Math.random()*5)*Math.PI*2/5;return [cx+Math.cos(aa)*r,cy+Math.sin(aa)*r,gauss()*.05]}
    return [cx+Math.cos(a)*r,cy+Math.sin(a)*r,gauss()*.06]});
  G.frame=()=>{const F=mk(i=>{const m=i%10,W=2.8,H=2.1;if(m<4){const t=Math.random()*2*(W*2+H*2);let x,y;const p=t%(2*W+2*H);
      if(p<2*W){x=-W+p;y=H}else if(p<2*W+2*H){x=W;y=H-(p-2*W)}else{x=W;y=-H};if(p>=2*W+2*H-0)x=-W;
      const s=Math.random();if(s<.25){x=-W+Math.random()*2*W;y=-H}else if(s<.5){x=-W;y=-H+Math.random()*2*H}
      return [x+gauss()*.04,y+gauss()*.04,gauss()*.08]}
    if(m<9){let u=Math.random(),v=Math.random();if(u+v>1){u=1-u;v=1-v}const big=m<7,A=big?[-2.6,-2]:[0,-2],B=big?[1,-2]:[2.7,-2],Cc=big?[-.8,.9]:[1.4,.1];return [A[0]+u*(B[0]-A[0])+v*(Cc[0]-A[0]),A[1]+u*(B[1]-A[1])+v*(Cc[1]-A[1]),gauss()*.1]}
    const an=Math.random()*Math.PI*2,r=Math.random()<.7?.6+gauss()*.03:.6*Math.sqrt(Math.random());return [1.7+Math.cos(an)*r,1.15+Math.sin(an)*r,gauss()*.06]});for(let q=0;q<F.length;q++)F[q]*=.78;return F};
  G.eqring=()=>mk(i=>{if(i%8===0){const d=dir(),r=.7*Math.cbrt(Math.random());return [d[0]*r,d[1]*r,d[2]*r]}const b=i%36,a=b/36*Math.PI*2,R=2.7;return [Math.cos(a)*R+gauss()*.025,rnd(0,1)*1.6,Math.sin(a)*R+gauss()*.025]});
  G.magnifier=()=>mk(i=>{const m=i%10;const cx=-.6,cy=.6;if(m<5){const a=Math.random()*Math.PI*2,v=Math.random()*Math.PI*2,R=1.8,r=.22;return [cx+(R+r*Math.cos(v))*Math.cos(a),cy+(R+r*Math.cos(v))*Math.sin(a),r*Math.sin(v)]}
    if(m<8){const t=Math.random(),a=Math.random()*Math.PI*2,r=.28,L=2.4,ux=Math.SQRT1_2,uy=-Math.SQRT1_2,sx=cx+ux*2.05,sy=cy+uy*2.05;return [sx+ux*t*L+(-uy)*Math.cos(a)*r,sy+uy*t*L+ux*Math.cos(a)*r,Math.sin(a)*r]}
    const r=1.6*Math.sqrt(Math.random()),a=Math.random()*Math.PI*2;return [cx+Math.cos(a)*r,cy+Math.sin(a)*r,gauss()*.05]});
  G.dna=()=>mk(i=>{const t=Math.random(),y=-4.6+t*9.2,a=t*Math.PI*6;if(i%3===2){const k=Math.round(t*40)/40,yy=-4.6+k*9.2,aa=k*Math.PI*6,s=rnd(-1,1);return [Math.cos(aa)*1.25*s,yy,Math.sin(aa)*1.25*s]}const ph=i%3?Math.PI:0;return [Math.cos(a+ph)*1.25+gauss()*.05,y,Math.sin(a+ph)*1.25+gauss()*.05]});
  G.galaxy=()=>mk(i=>{if(i%30===0){const d=dir(),r=Math.abs(gauss())*.5;return [d[0]*r,d[1]*r*.6,d[2]*r]}const arm=i%3,r=.55+Math.pow(Math.random(),.75)*3.5,a=arm*Math.PI*2/3+r*1.1+gauss()*.25/(r*.3+.5);return [Math.cos(a)*r,gauss()*.1*(1.3-r/4),Math.sin(a)*r]});
  G.chaos=()=>{const cen=[];for(let k=0;k<12;k++)cen.push([rnd(-3.2,3.2),rnd(-2.6,2.6),rnd(-2,2)]);return mk(i=>{const c=cen[i%cen.length],s=Math.random()<.3?.9:.32;return [c[0]+gauss()*s,c[1]+gauss()*s,c[2]+gauss()*s]})};
  G.wave=()=>mk(i=>{const cols=60,rows=Math.ceil(P/cols),cx=i%cols,cz=Math.floor(i/cols);return [-4.5+cx/(cols-1)*9,0,-3.2+cz/(rows-1)*6.4]});
  return Object.assign(G,window.SOLIDS(mk,rnd,gauss,dir),{q:()=>txt('?',9,290),at:()=>txt('@',8.4,260)});
}

// Хавтгай зургийг зузаантай 3D цэгэн дүрс болгоно
const inkBox=document.createElement('canvas').getContext('2d');
function iconPoint(name){const d=window.SHAPES[name]||window.SHAPES.shield,NS='http://www.w3.org/2000/svg',lines=[];let total=0;
  (d.s+d.f).split(/(?=M)/).forEach(q=>{if(!q)return;const p=document.createElementNS(NS,'path');p.setAttribute('d',q);const L=p.getTotalLength();if(!L)return;const n=Math.max(8,Math.ceil(L/1.5)),a=[];for(let k=0;k<=n;k++){const t=p.getPointAtLength(L*k/n);a.push([t.x,t.y])}lines.push([total,L,a]);total+=L});
  const fill=d.f?new Path2D(d.f):null,fr=fill?(()=>{let n=0;for(let x=1;x<100;x+=3)for(let y=1;y<100;y+=3)n+=inkBox.isPointInPath(fill,x,y);return Math.min(.34,.04+n/1089*1.7)})():0;
  return ()=>{let x,y,z;const D=7;
    if(Math.random()<fr){let n=0;do{x=Math.random()*100;y=Math.random()*100}while(++n<400&&!inkBox.isPointInPath(fill,x,y));z=Math.random()<.5?-D:D}
    else{const t=Math.random()*total;let l=lines[0];for(const q of lines){if(q[0]<=t)l=q;else break}const u=(t-l[0])/l[1]*(l[2].length-1),k=Math.min(l[2].length-2,u|0),f=u-k,a=l[2][k],b=l[2][k+1];x=a[0]+(b[0]-a[0])*f;y=a[1]+(b[1]-a[1])*f;const w=Math.random();z=w<.42?D:w<.8?-D:(Math.random()*2-1)*D}
    return [x-50+gauss()*.35,50-y+gauss()*.35,z+gauss()*.3]}}

function build3D(){
  const P=Math.min(innerWidth,innerHeight)<600?2200:3400,H=Math.min(320,P/8|0),SD=Math.floor(P/H),HUB=new Int32Array(H);for(let q=0;q<H;q++)HUB[q]=q*SD+((q*37)%SD);
  const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,Math.min(innerWidth,innerHeight)<600?1.6:2));renderer.setSize(innerWidth,innerHeight);renderer.setClearColor(0x000000,0);
  host.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.fog=new THREE.FogExp2(0x05030f,.03);
  const cam=new THREE.PerspectiveCamera(50,innerWidth/innerHeight,.1,200);cam.position.set(0,0,10);
  const outer=new THREE.Group(),inner=new THREE.Group();outer.add(inner);scene.add(outer);
  const G=makeGen(P),cache={},mk=f=>{const a=new Float32Array(P*3);for(let i=0;i<P;i++)a.set(f(i),i*3);return a},shape=n=>cache[n]||(cache[n]=G[n]?G[n]():(()=>{const p=iconPoint(n);return mk(()=>p().map(v=>v*.053))})());
  const base=new Float32Array(P*3),from=new Float32Array(P*3),disp=new Float32Array(P*3),delay=new Float32Array(P);
  for(let i=0;i<P;i++){const d=dir(),r=rnd(14,26);base[i*3]=d[0]*r;base[i*3+1]=d[1]*r;base[i*3+2]=d[2]*r;delay[i]=Math.random()*.6}
  from.set(base);let target=null,mStart=0;
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(disp,3).setUsage(THREE.DynamicDrawUsage));
  const col=new Float32Array(P*3),sz=new Float32Array(P),rd=new Float32Array(P);
  const C=[[.13,.89,1],[.55,.36,.96],[1,.24,.95],[.85,.95,1]];
  for(let i=0;i<P;i++){const r=Math.random();let c=r<.42?C[0]:r<.7?C[1]:r<.93?C[2]:C[3];col.set(c,i*3);sz[i]=rnd(.55,1.45);rd[i]=Math.random()}
  geo.setAttribute('aColor',new THREE.BufferAttribute(col,3));geo.setAttribute('aSize',new THREE.BufferAttribute(sz,1));geo.setAttribute('aRand',new THREE.BufferAttribute(rd,1));
  const VS=`attribute vec3 aColor;attribute float aSize;attribute float aRand;uniform float uTime,uPR,uSize,uTint;varying vec3 vC;varying float vA;
    void main(){vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;
      float tw=.65+.35*sin(uTime*(1.5+aRand*2.)+aRand*40.);
      float pulse=.8+.7*pow(max(0.,sin(position.x*.9+position.y*.4-uTime*2.2)),6.);
      gl_PointSize=uSize*aSize*uPR*(620./-mv.z)*(.8+.3*tw);
      vC=mix(aColor,vec3(1.,.22,.38),uTint*.75)*pulse;vA=tw;}`;
  const FS=`uniform float uOpacity;varying vec3 vC;varying float vA;
    void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float a=smoothstep(.5,.0,d);a=a*a+smoothstep(.15,.0,d)*.9;gl_FragColor=vec4(vC*a,a*vA*uOpacity);}`;
  const U={uTime:{value:0},uPR:{value:renderer.getPixelRatio()},uOpacity:{value:1},uTint:{value:0},uSize:{value:.088}};
  const mat=new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,vertexShader:VS,fragmentShader:FS});
  for(let q=0;q<H;q++)sz[HUB[q]]=2.3;const pts=new THREE.Points(geo,mat);inner.add(pts);
  // lines
  const MAXL=2400,lp=new Float32Array(MAXL*6),lc=new Float32Array(MAXL*6);
  const lgeo=new THREE.BufferGeometry();lgeo.setAttribute('position',new THREE.BufferAttribute(lp,3).setUsage(THREE.DynamicDrawUsage));lgeo.setAttribute('color',new THREE.BufferAttribute(lc,3).setUsage(THREE.DynamicDrawUsage));
  const lmat=new THREE.LineBasicMaterial({vertexColors:true,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.9});
  const web=new THREE.LineSegments(lgeo,lmat);inner.add(web);web.frustumCulled=pts.frustumCulled=false;
  // burst particles
  const B=700,bp=new Float32Array(B*3),bv=new Float32Array(B*3),bc=new Float32Array(B*3),bs=new Float32Array(B),br=new Float32Array(B);
  for(let i=0;i<B;i++){const c=C[i%3];bc.set(c,i*3);bs[i]=rnd(.6,2.2);br[i]=Math.random()}
  const bgeo=new THREE.BufferGeometry();bgeo.setAttribute('position',new THREE.BufferAttribute(bp,3).setUsage(THREE.DynamicDrawUsage));
  bgeo.setAttribute('aColor',new THREE.BufferAttribute(bc,3));bgeo.setAttribute('aSize',new THREE.BufferAttribute(bs,1));bgeo.setAttribute('aRand',new THREE.BufferAttribute(br,1));
  const BU={uTime:U.uTime,uPR:U.uPR,uOpacity:{value:0},uTint:{value:0},uSize:{value:.1}};
  const burst=new THREE.Points(bgeo,new THREE.ShaderMaterial({uniforms:BU,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,vertexShader:VS,fragmentShader:FS}));
  scene.add(burst);let bT=99;
  // shockwave ring
  const rc=document.createElement('canvas');rc.width=rc.height=256;const rg=rc.getContext('2d');const grd=rg.createRadialGradient(128,128,90,128,128,126);grd.addColorStop(0,'rgba(34,228,255,0)');grd.addColorStop(.6,'rgba(160,120,255,.9)');grd.addColorStop(.8,'rgba(255,61,242,.5)');grd.addColorStop(1,'rgba(255,61,242,0)');rg.fillStyle=grd;rg.fillRect(0,0,256,256);
  const shock=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(rc),transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));scene.add(shock);
  // stars (warp)
  const SN=2000,sp=new Float32Array(SN*3);for(let i=0;i<SN;i++){const d=dir(),r=rnd(30,80);sp.set([d[0]*r,d[1]*r,d[2]*r],i*3)}
  const sgeo=new THREE.BufferGeometry();sgeo.setAttribute('position',new THREE.BufferAttribute(sp,3));
  const stars=new THREE.Points(sgeo,new THREE.PointsMaterial({color:0xaab8ff,size:.18,transparent:true,opacity:.7,depthWrite:false,fog:false}));scene.add(stars);
  // glow sprite + rings
  const gc=document.createElement('canvas');gc.width=gc.height=256;const g=gc.getContext('2d'),gr=g.createRadialGradient(128,128,0,128,128,128);
  gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.2,'rgba(170,140,255,.6)');gr.addColorStop(.5,'rgba(120,60,255,.15)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,256,256);
  const glow=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(gc),color:0xb48cff,transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false}));glow.scale.set(9,9,1);outer.add(glow);
  const rings=new THREE.Group();outer.add(rings);
  [[4.2,0x22e4ff],[4.9,0xff3df2],[5.6,0x8b5cf6]].forEach((r,k)=>{const q=[];for(let a=0;a<=128;a++){const t=a/128*Math.PI*2;q.push(new THREE.Vector3(Math.cos(t)*r[0],0,Math.sin(t)*r[0]))}
    const l=new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(q),new THREE.LineBasicMaterial({color:r[1],transparent:true,opacity:.35,blending:THREE.AdditiveBlending}));l.rotation.x=1.2+k*.25;l.rotation.y=k*.6;rings.add(l)});
  const CFG=window.DECK.cfg;
  let cfg=CFG[0],curIdx=0,st={x:cfg.x,y:cfg.y,z:16,o:0,thr:cfg.thr,tint:0,jit:0,wave:0,rings:0,tilt:cfg.tilt,eq:0,gear:0,kick:0};
  function worldAt(sx,sy,Z){const h=Math.tan(25*Math.PI/180)*Z;return [(sx/innerWidth*2-1)*h*cam.aspect,-(sy/innerHeight*2-1)*h]}
  function offs(el){let x=0,y=0,e=el;while(e){x+=e.offsetLeft;y+=e.offsetTop;e=e.offsetParent}return [x+el.offsetWidth/2,y+el.offsetHeight/2]}
  function anchorShape(i){const els=[...slides[i].querySelectorAll('[data-anchor]')];
    const Cs=els.map(e=>{const [sx,sy]=offs(e);return [worldAt(sx,sy,CFG[i].z),iconPoint(e.dataset.anchor),Math.min(e.offsetHeight/innerHeight*2*Math.tan(25*Math.PI/180)*CFG[i].z,2.6)*.0092]});
    return mk(k=>{const [w,p,s]=Cs[k%Cs.length],q=p();return [w[0]+q[0]*s,w[1]+q[1]*s,q[2]*s]})}
  // Дүрсийг солих, хариунд хөдлөх
  function morph(n,o){const tg=shape(n);cfg=Object.assign({},cfg,{tint:0,jit:0},MOVE[n]||{rot:0,yaw:.45,mo:'float'},o||{});if(tg!==target){from.set(base);target=tg;mStart=clock}fireBurst(1)}
  function react(ok){hit=1;hitOk=ok;if(ok)fireBurst(1);else st.kick=.5}
  let hit=0,hitOk=true;const inv=new THREE.Matrix4(),ro=new THREE.Vector3(),rd3=new THREE.Vector3();
  function setSlide(i,dir){const c=CFG[i]||CFG[0];curIdx=i;hit=0;
    const tg=c.anchor?anchorShape(i):shape(c.s);
    if(tg!==target){from.set(base);target=tg;mStart=clock}
    cfg=c;if(clock>.5)fireBurst(dir||1)}
  function fireBurst(dir){bT=0;for(let i=0;i<B;i++){const d=dir2(),s=rnd(3,11);bv[i*3]=d[0]*s;bv[i*3+1]=d[1]*s;bv[i*3+2]=d[2]*s;bp[i*3]=bp[i*3+1]=bp[i*3+2]=0}
    burst.position.copy(outer.position);shock.position.copy(outer.position);st.kick=1}
  function dir2(){return dir()}
  let clock=0,last=performance.now(),frames=0;setInterval(()=>{window.__fps=frames;frames=0},1000);
  function resize(){cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);if(cfg.anchor){target=anchorShape(curIdx);from.set(base);mStart=clock-1.2}}
  addEventListener('resize',resize);
  const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,L=(a,b,k)=>a+(b-a)*k;
  function frame(now){
    if(window.__pause){last=now;requestAnimationFrame(frame);return}
    const dt=Math.min(.1,(now-last)/1000);last=now;clock+=dt;frames++;const k=1-Math.pow(.02,dt);
    if(!target){target=shape(cfg.s);mStart=clock}
    const asp=Math.min(1,cam.aspect/1.7778),narrow=cam.aspect<1;hit=Math.max(0,hit-dt*.8);const bad=hitOk?0:hit;
    st.x=L(st.x,narrow?0:(cfg.anchor?0:cfg.x*asp),k);st.y=L(st.y,narrow?(cfg.anchor?0:4.5):cfg.y,k);st.z=L(st.z,cfg.z*(narrow?1.75:1),k);st.o=L(st.o,narrow&&cfg.anchor?0:cfg.o,k);
    st.thr=L(st.thr,cfg.thr,k);st.tint=L(st.tint,Math.max(cfg.tint||0,bad*1.4),k);st.jit=L(st.jit,(cfg.jit||0)+bad*1.6,k);st.wave=L(st.wave,cfg.wave||0,k);st.rings=L(st.rings,cfg.rings||0,k);st.tilt=L(st.tilt,cfg.tilt,k);
    st.eq=L(st.eq,cfg.eq||0,k);st.gear=L(st.gear,cfg.gear||0,k);st.kick=L(st.kick,0,1-Math.pow(.15,dt));
    const md=CALM?.01:1.7;
    const ga=clock*.6;
    // курсорын туяаг дүрсийн дотоод орчинд шилжүүлж, ойрын цэгүүдийг түлхэнэ
    const push=hot&&!CALM;if(push){inner.updateWorldMatrix(true,false);inv.copy(inner.matrixWorld).invert();rd3.set(mx,-my,.5).unproject(cam);ro.copy(cam.position);rd3.sub(ro).normalize();ro.applyMatrix4(inv);rd3.transformDirection(inv)}
    for(let i=0;i<P;i++){let t=(clock-mStart-delay[i])/md;t=t<0?0:t>1?1:t;const e=ease(t),j=i*3;
      base[j]=from[j]+(target[j]-from[j])*e;base[j+1]=from[j+1]+(target[j+1]-from[j+1])*e;base[j+2]=from[j+2]+(target[j+2]-from[j+2])*e;
      let x=base[j],y=base[j+1],z=base[j+2];
      if(st.wave>.01)y+=st.wave*(Math.sin(x*1.1+clock*1.6)*.55+Math.cos(z*1.2+clock*1.1)*.35);
      if(st.jit>.01){const r=rd[i]*50;x+=st.jit*Math.sin(clock*2.3+r)*.12;y+=st.jit*Math.cos(clock*1.9+r)*.12;}
      if(st.eq>.01&&i%8){const b=i%36;y*=1+st.eq*(-.7+.95*Math.abs(Math.sin(clock*3.1+b*.9)+.3*Math.sin(clock*5.3+b*2.1)))}
      if(st.gear>.01){const big=i%5<3,cx=big?-.9:1.75,cy=big?.55:-1.45,an=(big?ga:-ga*2/1.2*1.0)*st.gear,c=Math.cos(an),s=Math.sin(an),dx=x-cx,dy=y-cy;x=cx+dx*c-dy*s;y=cy+dx*s+dy*c}
      if(push){const px=x-ro.x,py=y-ro.y,pz=z-ro.z,t=px*rd3.x+py*rd3.y+pz*rd3.z,ex=px-t*rd3.x,ey=py-t*rd3.y,ez=pz-t*rd3.z,d2=ex*ex+ey*ey+ez*ez;if(d2<.8){const f=(.8-d2)*.75/(Math.sqrt(d2)+.12);x+=ex*f;y+=ey*f;z+=ez*f}}
      const brt=1+Math.sin(clock*1.2+rd[i]*6)*.012;disp[j]=x*brt;disp[j+1]=y*brt;disp[j+2]=z*brt;}
    geo.attributes.position.needsUpdate=true;
    let n=0;const th2=st.thr*st.thr;
    for(let ai=0;ai<H&&n<MAXL;ai++){const a=HUB[ai],ax=disp[a*3],ay=disp[a*3+1],az=disp[a*3+2];
      for(let bi=ai+1;bi<H;bi++){const b=HUB[bi],dx=disp[b*3]-ax,dy=disp[b*3+1]-ay,dz=disp[b*3+2]-az,d2=dx*dx+dy*dy+dz*dz;
        if(d2<th2){const al=(1-d2/th2)*.6,o=n*6;lp[o]=ax;lp[o+1]=ay;lp[o+2]=az;lp[o+3]=disp[b*3];lp[o+4]=disp[b*3+1];lp[o+5]=disp[b*3+2];
          lc[o]=col[a*3]*al;lc[o+1]=col[a*3+1]*al;lc[o+2]=col[a*3+2]*al;lc[o+3]=col[b*3]*al;lc[o+4]=col[b*3+1]*al;lc[o+5]=col[b*3+2]*al;if(++n>=MAXL)break}}}
    lgeo.setDrawRange(0,n*2);lgeo.attributes.position.needsUpdate=true;lgeo.attributes.color.needsUpdate=true;
    // burst
    if(bT<2){bT+=dt;const f=Math.exp(-bT*2.2);for(let i=0;i<B*3;i++){bp[i]+=bv[i]*dt*f}bgeo.attributes.position.needsUpdate=true;BU.uOpacity.value=Math.max(0,1-bT/1.6);
      const s=1+bT*16;shock.scale.set(s,s,1);shock.material.opacity=Math.max(0,.8-bT*.7)}else{BU.uOpacity.value=0;shock.material.opacity=0}
    outer.position.set(st.x,st.y,0);outer.rotation.x=st.tilt+my*.08;
    if(cfg.rot){inner.rotation.y+=cfg.rot*dt}else{const tgt=Math.round(inner.rotation.y/(Math.PI*2))*Math.PI*2;inner.rotation.y=L(inner.rotation.y,tgt+(cfg.yaw?Math.sin(clock*.5)*cfg.yaw:0),k)}
    inner.rotation.x=cfg.ax?clock*cfg.ax:L(inner.rotation.x,0,k);
    const mo=CALM?'':cfg.mo;inner.rotation.z=L(inner.rotation.z,mo==='swing'?Math.sin(clock*1.6)*.16:mo==='ring'?Math.sin(clock*9)*.13*Math.max(0,Math.sin(clock*1.1)):0,.2);
    if(mo==='spin'){pts.rotation.z-=dt*2.2;web.rotation.z=pts.rotation.z}else{pts.rotation.z=L(pts.rotation.z%(Math.PI*2),0,k);web.rotation.z=pts.rotation.z}
    if(mo==='float')outer.position.y+=Math.sin(clock*1.3)*.13;
    inner.scale.setScalar((cfg.k||1)*(1+st.kick*.12+(mo==='beat'?Math.pow(Math.max(0,Math.sin(clock*2.6)),8)*.07:0)));
    rings.rotation.y+=dt*.25;rings.children.forEach((r,q)=>{r.material.opacity=.35*st.rings*st.o;r.rotation.z+=dt*(.1+q*.05)});
    glow.material.opacity=.45*st.o*(cfg.glowk||1)*(1+.15*Math.sin(clock*1.5))+st.kick*.4;
    cam.fov=50+st.kick*9;cam.updateProjectionMatrix();
    cam.position.x=L(cam.position.x,mx*.7,k*.5);cam.position.y=L(cam.position.y,-my*.45,k*.5);cam.position.z=st.z+st.kick*1.5;cam.lookAt(st.x*.25,0,0);
    U.uTime.value=clock;U.uOpacity.value=st.o;U.uTint.value=st.tint;lmat.opacity=.9*st.o;
    stars.rotation.y+=dt*(.01+st.kick*.25);stars.rotation.x+=dt*.004;stars.scale.setScalar(1-st.kick*.25);
    renderer.render(scene,cam);requestAnimationFrame(frame);
  }
  requestAnimationFrame(t=>{last=t;frame(t)});
  return {setSlide,morph,react,mode:'webgl'};
}

function build2D(){
  const c=document.createElement('canvas'),g=c.getContext('2d');host.appendChild(c);
  let W,Hh,cx=.7;const P=[],M=110;
  function rs(){W=c.width=innerWidth*(devicePixelRatio||1);Hh=c.height=innerHeight*(devicePixelRatio||1)}rs();addEventListener('resize',rs);
  for(let i=0;i<M;i++)P.push({a:Math.random()*6.28,r:Math.random(),s:rnd(.2,.6),z:Math.random(),c:['#22e4ff','#8b5cf6','#ff3df2'][i%3]});
  let target=.72;
  function f(t){t*=.001;cx+=(target-cx)*.04;g.clearRect(0,0,W,Hh);const R=Math.min(W,Hh)*.32,ox=W*cx,oy=Hh*.5;
    const pos=P.map(p=>{const a=p.a+t*p.s*.3;const rr=R*(.25+p.r*.8);return [ox+Math.cos(a)*rr*(1+.2*Math.sin(t+p.z*6)),oy+Math.sin(a)*rr*.75,p]});
    g.lineWidth=1;for(let i=0;i<M;i++)for(let j=i+1;j<M;j++){const dx=pos[i][0]-pos[j][0],dy=pos[i][1]-pos[j][1],d=Math.hypot(dx,dy);if(d<R*.35){g.strokeStyle=`rgba(140,120,255,${(1-d/(R*.35))*.35})`;g.beginPath();g.moveTo(pos[i][0],pos[i][1]);g.lineTo(pos[j][0],pos[j][1]);g.stroke()}}
    pos.forEach(p=>{g.fillStyle=p[2].c;g.shadowColor=p[2].c;g.shadowBlur=12;g.beginPath();g.arc(p[0],p[1],2.2*(devicePixelRatio||1),0,6.28);g.fill()});g.shadowBlur=0;
    requestAnimationFrame(f)}
  requestAnimationFrame(f);
  return {setSlide(i){const v=slides[i].dataset.veil;target=v==='r'?.28:v==='f'?.5:.72},morph(){},react(){},mode:'2d'};
}

})();
