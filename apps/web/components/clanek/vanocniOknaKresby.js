/* Ilustrace adventních okének k článku kontext-2026-12-24-jak-se-slavi-vanoce (komponenta VanocniOkna.tsx).
   Plochý styl zimní hlavičky (zimniMotivy.js): jednoduché tvary bez obrysů, noční modř, čtyřcípé hvězdičky, sníh.
   Převzato z náhledu „Vánoční okénka – náhledy/okenka-navrh-v4-cela-sada.html“, schváleno 26. 12. 2026.
   Každá scéna vrací SVG jako řetězec (viewBox 0 0 240 320 pro zeď s oknem, 0 0 90 240 pro jedno křídlo okenice).
   Barvy: výhradně z palety DataTimes (ThemeProvider.tsx), ověřeno skriptem. */
/* eslint-disable */
/* ---------- paleta (vše z ThemeProvider.tsx) ---------- */
const ink='#161730',      // brandRoyalBlue.9 – noční nebe
      wall='#272a59',     // brandRoyalBlue.8 – zeď domu
      brick='#383d82',    // brandRoyalBlue.7
      royal='#4a51ab',    // brandRoyalBlue.6
      ice='#e9ebfa',      // brandRoyalBlue.0 – sníh
      blue='#899aeb',     // brandRoyalBlue.3 – kopec
      lav='#c9d0f5',      // brandRoyalBlue.1
      white='#fffdf0',    // brandYellow.0
      cream='#fff0b3',    // brandYellow.2
      gold='#ffcf02',     // brandYellow.6
      gold7='#efb704',    // brandYellow.7
      gold8='#bd9103',    // brandYellow.8
      red='#f01745',      // brand.5
      red7='#c5143c',     // brand.7
      wine='#a81134',     // brand.8
      wine9='#8b0e2b',    // brand.9
      violet='#4c4f8e',   // brandNavy.7
      navy6='#6267a3',    // brandNavy.6
      navy5='#7889be',    // brandNavy.5
      navy8='#2f325c',    // brandNavy.8
      coral='#ff5c4a',    // brandCoralRed.4
      cheek='#ffa99c',    // brandCoralRed.2
      orange='#ff934d',   // brandOrange.4
      skin='#ffe0c7',     // brandOrange.1
      skin2='#c19a78',    // brandChocolate.3
      skin3='#6e4a2c',    // brandChocolate.6
      choc2='#d4b89e',    // brandChocolate.2
      choc4='#a87d58',    // brandChocolate.4
      choc5='#8b6240',    // brandChocolate.5
      choc8='#3b2414',    // brandChocolate.8
      emerald='#0e926a',  // brandEmeraldMint.6
      emerald5='#12b886'; // brandEmeraldMint.5

/* ---------- stavebnice (stejné jako zimniMotivy.js) ---------- */
let seed=24;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const f1=v=>(+v).toFixed(1);
const dot=(x,y,r,c,a=1,s='')=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${c}" opacity="${a}" ${s}/>`;
const path=(d,c,s='')=>`<path d="${d}" fill="${c}" ${s}/>`;
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const star=(x,y,r,c,d=0)=>`<g transform="translate(${x} ${y}) scale(${r/10})">${path('M0 -12 Q1 -1 10 0 Q1 1 0 12 Q-1 1 -10 0 Q-1 -1 0 -12',c,`class="star" style="animation-delay:-${d}s"`)}</g>`;
const star5=(x,y,r,c)=>`<polygon points="${Array.from({length:10},(_,i)=>{const a=Math.PI/5*i-Math.PI/2,rr=i%2?r*.43:r;return f1(x+rr*Math.cos(a))+','+f1(y+rr*Math.sin(a))}).join(' ')}" fill="${c}"/>`;
const snow=(n,ymax=230)=>many(n,()=>dot(30+rnd()*180,40+rnd()*ymax,.5+rnd()*1.5,ice,(.25+rnd()*.65).toFixed(2)));
const pine=(x,y,h,c,cap=true)=>`<g transform="translate(${x} ${y}) scale(${h/100})">${path('M0 0L-19 42H-11L-28 70H-18L-36 100H36L18 70H28L11 42H19Z',c)}${cap?path('M0 0L-20 43L-3 35L0 39L10 34L19 42Z',ice):''}</g>`;
const eyes=(x,y,dx,r=2.2)=>dot(x-dx,y,r,ink)+dot(x+dx,y,r,ink);
const smile=(x,y,w=5)=>path(`M${x-w} ${y} Q${x} ${y+4} ${x+w} ${y} Q${x} ${y+2} ${x-w} ${y}Z`,ink);
const place=(content,x,s)=>`<g transform="translate(${x} 264) scale(${s}) translate(-120 -264)">${content}</g>`;
const ground=(back=blue,front=ice)=>path('M30 252Q90 236 150 246T210 240V280H30Z',back)+path('M30 266Q110 252 210 262V280H30Z',front);

/* ---------- postavy (kreslené kolem středu x = 120, nohy na y ≈ 264) ---------- */

/* Ježíšek / Christkind: zlaté kudrlinky, svatozář, křídla; v ruce zvoneček, dárek, svíčka nebo hvězdička */
function andel(prop){
  const props={
    bell:`<g class="swing">${path('M150.5 200H153.5V205H150.5Z',gold8)}${path('M145 206Q145 214 141 222H163Q159 214 159 206Q152 201 145 206Z',gold)}${dot(152,223.5,2.6,gold8)}</g>`,
    gift:path('M140 198H164V220H140Z',red)+path('M150 198H154V220H150Z M140 207H164V211H140Z',gold)+path('M152 198Q142 188 146 194Q148 198 152 198Q162 188 158 194Q156 198 152 198Z',gold),
    candle:path('M148 180H156V204H148Z',white)+path('M152 166Q145 176 152 180Q159 176 152 166Z',gold)+path('M152 172Q149 177 152 179Q155 177 152 172Z',white),
    star:path('M151 176H153V200H151Z',gold8)+star5(152,170,9,gold),
    none:''
  };
  return path('M110 168Q72 138 74 190Q90 198 114 186Z',ice)+path('M130 168Q168 138 166 190Q150 198 126 186Z',ice)+
  many(6,i=>dot(i<3?84+i*8:140+(i-3)*8,176+(i%3)*5,2,lav))+
  path('M120 150Q104 152 98 190L88 258Q120 266 152 258L142 190Q136 152 120 150Z',white)+
  many(7,i=>dot(96+i*8,254+Math.abs(i-3)*.6,2.1,gold))+
  path('M110 154Q120 162 130 154Q120 158 110 154Z',gold7)+
  path('M104 170Q88 180 90 198L100 197Q102 186 110 180Z',white)+dot(95,199,5,skin)+
  path('M136 170Q154 176 156 194L146 198Q140 186 130 182Z',white)+
  (props[prop]||'')+dot(152,198,5,skin)+
  dot(120,134,18,skin)+dot(110,140,3.6,cheek)+dot(130,140,3.6,cheek)+eyes(120,132,7)+smile(120,143)+
  many(7,i=>{const [x,y]=[[103,130],[102,120],[109,111],[120,108],[131,111],[138,120],[137,130]][i];return dot(x,y,7,i%2?gold7:gold)})+
  dot(112,119,6,gold)+dot(121,117,6.5,gold7)+dot(130,119,6,gold)+
  path('M100 98a20 5 0 1 0 40 0a20 5 0 1 0 -40 0Z M105 98a15 3 0 1 0 30 0a15 3 0 1 0 -30 0Z',cream,'fill-rule="evenodd"');
}

/* vousatý děda v kožichu (Weihnachtsmann, Père Noël, Joulupukki, Father Christmas…) */
function deda({coat=red, hood=false, holly=false, sack=true}={}){
  const vak=sack?path('M64 262Q50 228 70 210Q84 202 96 214L102 262Z',choc4)+path('M70 212Q80 206 92 212L90 218Q80 214 72 218Z',skin3):'';
  const cepice=hood
    ? path('M97 146Q94 104 120 100Q146 104 143 146Q136 120 120 117Q104 120 97 146Z',coat)+
      (holly?path('M104 108Q98 100 108 98Q110 104 104 108Z M136 108Q142 100 132 98Q130 104 136 108Z M114 103Q112 94 120 92Q122 100 114 103Z',emerald5)+dot(124,101,2.6,red)+dot(119,105,2.6,red)+dot(128,105,2.6,red):'')
    : path('M102 124Q104 92 126 84Q146 80 154 100Q144 96 136 102Q138 112 138 124Z',coat)+'<rect x="99" y="117" width="42" height="11" rx="4" fill="'+white+'"/>'+dot(154,101,6.5,white);
  return vak+
  `<ellipse cx="106" cy="264" rx="10" ry="5" fill="${ink}"/><ellipse cx="134" cy="264" rx="10" ry="5" fill="${ink}"/>`+
  path('M101 156Q120 148 139 156L152 262H88Z',coat)+
  path('M88 252H152V262H88Z M117 156H123V252H117Z',white)+
  path('M92 212H148V220H92Z',ink)+path('M114 210H126V222H114Z',gold)+path('M117 213H123V219H117Z',coat)+
  path('M101 160Q86 170 86 196L96 198Q96 180 106 172Z',coat)+dot(90,200,5.5,ink)+
  path('M139 160Q154 170 154 196L144 198Q144 180 134 172Z',coat)+dot(150,200,5.5,ink)+
  dot(120,131,15,skin)+
  path('M102 134Q100 178 120 192Q140 178 138 134Q130 142 120 142Q110 142 102 134Z',white)+
  eyes(120,128,6)+dot(109,135,3,cheek)+dot(131,135,3,cheek)+
  path('M120 140Q111 135 104 143Q113 147 120 142Q127 147 136 143Q129 135 120 140Z',white)+dot(120,137,4,cheek)+
  cepice;
}

/* biskup (Sinterklaas, Święty Mikołaj, Agios Vasilis): mitra, berla, dlouhé vousy */
function biskup({robe=red, beard=white, mitre=red, cross=gold, prop='none'}={}){
  const props={
    none:'',
    sack:path('M58 262Q46 230 64 214Q78 206 90 218L92 262Z',choc4)+path('M64 216Q74 210 86 216L84 222Q74 218 66 222Z',skin3),
    cake:`<ellipse cx="96" cy="206" rx="19" ry="7" fill="${choc4}"/>`+path('M77 200H115V206H77Z',choc4)+`<ellipse cx="96" cy="200" rx="19" ry="7" fill="${choc2}"/>`+dot(101,199,2.6,gold)+path('M86 197H92V199H86Z',white),
  };
  return path('M153 262V110H157V262Z',gold8)+
  path('M155 112C155 92 176 92 174 108C173 116 165 117 163 111L166 109C168 112 170 110 170 107C170 98 159 98 159 112Z',gold8)+
  path('M100 156Q120 148 140 156L154 262H86Z',robe)+
  path('M110 156L105 262H112L115 156Z M130 156L135 262H128L125 156Z',gold)+
  path('M100 160Q86 172 88 198L98 198Q98 182 106 172Z',robe)+dot(93,200,5,skin)+
  path('M140 160Q152 170 152 190L144 194Q142 180 134 172Z',robe)+dot(152,190,5,skin)+
  dot(120,128,15,skin)+
  path('M100 131Q98 182 120 196Q142 182 140 131Q130 140 120 140Q110 140 100 131Z',beard)+
  eyes(120,125,6)+dot(109,132,3,cheek)+dot(131,132,3,cheek)+
  path('M120 137Q111 132 104 140Q113 144 120 139Q127 144 136 140Q129 132 120 137Z',beard)+dot(120,134,3.6,cheek)+
  path('M102 116L104 88L120 72L136 88L138 116Z',mitre)+path('M101 110H139V118H101Z',gold)+path('M118 82H122V104H118Z M112 89H128V93H112Z',cross)+
  (props[prop]||'');
}

/* skřítek (Julenissen, jólasveinar): velká čepice, vousy, nos */
function skritek({body=navy5, hat=red, prop='porridge', isl=false}={}){
  const props={
    porridge:path('M82 230H126Q124 250 104 250Q84 250 82 230Z',coral)+path('M84 230Q104 215 124 230Z',white)+dot(104,223,3.6,gold)+path('M117 226L132 210L134 212L119 228Z',lav)+dot(81,232,5,skin)+dot(127,232,5,skin),
    candle:path('M120 204H128V232H120Z',white)+path('M124 190Q117 200 124 204Q131 200 124 190Z',gold)+path('M124 196Q121 200 124 203Q127 200 124 196Z',white)+dot(124,232,5,skin)+dot(116,236,5,skin),
  };
  /* islandská podoba podle předloh (Pilkington, Reykjavík Jólavættir): velký baňatý nos, košatý rozcuchaný vous, huňaté obočí */
  if(isl){
    const vous=path('M78 170Q72 200 82 224L88 216L92 232L98 220L104 236L110 220L116 232L120 216L126 224Q136 200 130 170Z',white);
    return `<ellipse cx="92" cy="264" rx="11" ry="5" fill="${navy8}"/><ellipse cx="116" cy="264" rx="11" ry="5" fill="${navy8}"/>`+
    path('M74 262Q72 204 104 194Q136 204 134 262Z',body)+vous+
    path('M88 160H120Q122 178 104 180Q86 178 88 160Z',skin)+
    path('M84 165Q84 122 108 104Q132 90 152 112Q138 106 127 114Q123 140 126 165Z',hat)+dot(152,114,7,white)+
    path('M88 166Q95 159 102 166Q95 164 88 166Z M106 166Q113 159 120 166Q113 164 106 166Z',white)+
    eyes(104,171,7.5,2.4)+
    path('M104 182Q92 175 80 186Q92 194 104 186Q116 194 128 186Q116 175 104 182Z',white)+
    dot(104,179,10,coral)+dot(100,175,2.6,cheek)+(props[prop]||'');
  }
  return `<ellipse cx="92" cy="264" rx="11" ry="5" fill="${navy8}"/><ellipse cx="116" cy="264" rx="11" ry="5" fill="${navy8}"/>`+
  path('M74 262Q72 204 104 194Q136 204 134 262Z',body)+
  path('M84 174Q82 214 104 226Q126 214 124 174Z',white)+
  path('M88 162H120Q120 180 104 182Q88 180 88 162Z',skin)+
  path('M84 165Q84 122 108 104Q132 90 152 112Q138 106 127 114Q123 140 126 165Z',hat)+dot(152,114,7,white)+
  eyes(104,170,7)+
  path('M104 181Q94 176 85 185Q96 191 104 184Q112 191 123 185Q114 176 104 181Z',white)+
  dot(104,177,6.2,cheek)+(props[prop]||'');
}

/* Děda Mráz: modrý dlouhý kožich, kulatá čepice, hůl se sněhovou vločkou */
function moroz(){
  return path('M153 262V104H157V262Z',lav)+
  `<g transform="translate(155 96)">${path('M-1.5 -12H1.5V12H-1.5Z',ice,'transform="rotate(0)"')}${path('M-1.5 -12H1.5V12H-1.5Z',ice,'transform="rotate(60)"')}${path('M-1.5 -12H1.5V12H-1.5Z',ice,'transform="rotate(-60)"')}</g>`+
  path('M101 156Q120 148 139 156L154 264H86Z',royal)+
  path('M86 254H154V264H86Z M117 156H123V254H117Z',white)+
  many(6,i=>dot(i<3?100+i*5:131+(i-3)*5,200+(i%3)*18,1.8,lav))+
  path('M101 160Q86 172 88 198L98 198Q98 182 106 172Z',royal)+dot(93,200,5.5,white)+
  path('M139 160Q152 170 152 190L144 194Q142 180 134 172Z',royal)+dot(152,190,5.5,white)+
  dot(120,131,15,skin)+
  path('M100 134Q98 186 120 200Q142 186 140 134Q130 142 120 142Q110 142 100 134Z',white)+
  eyes(120,128,6)+dot(109,135,3,cheek)+dot(131,135,3,cheek)+
  path('M120 140Q111 135 104 143Q113 147 120 142Q127 147 136 143Q129 135 120 140Z',white)+dot(120,137,4,cheek)+
  path('M102 122Q102 98 120 98Q138 98 138 122Z',royal)+'<rect x="99" y="116" width="42" height="11" rx="4" fill="'+white+'"/>'+dot(112,108,1.8,white)+dot(126,105,1.8,white);
}

/* Sněhurka (Sněguročka): vnučka Děda Mráze, světle modrý kožíšek, čelenka kokošnik, dlouhý zlatý cop */
function snehurka(){
  return `<ellipse cx="110" cy="264" rx="8" ry="4" fill="${navy8}"/><ellipse cx="130" cy="264" rx="8" ry="4" fill="${navy8}"/>`+
  path('M106 160Q120 153 134 160L150 262H90Z',lav)+
  path('M90 254H150V262H90Z M117.5 160H122.5V254H117.5Z',white)+
  many(4,i=>dot(104+i*11,246,1.6,royal))+
  path('M106 163Q94 174 96 198L104 198Q104 184 110 176Z',lav)+dot(100,200,5,white)+
  path('M134 163Q146 174 144 198L136 198Q136 184 130 176Z',lav)+dot(140,200,5,white)+
  path('M108 158Q120 166 132 158Q120 162 108 158Z',white)+
  many(8,i=>dot(133+Math.sin(i*.9)*1.4,146+i*7.5,4.2,i%2?gold7:gold))+dot(134,206,2.8,royal)+
  dot(120,138,14,skin)+dot(110,143,3,cheek)+dot(130,143,3,cheek)+eyes(120,137,5.5,2)+smile(120,146,4)+
  path('M106 132Q120 122 134 132Q132 125 120 124Q108 125 106 132Z',gold)+
  path('M102 130Q100 100 120 94Q140 100 138 130Q130 124 120 124Q110 124 102 130Z',white)+
  path('M106 124Q106 104 120 100Q134 104 134 124Q128 120 120 120Q112 120 106 124Z',ice)+
  many(5,i=>dot(108+i*6,116-Math.sin(i/4*Math.PI)*8,1.7,royal))+star5(120,104,4,lav);
}

/* Tři králové */
function kral(x,robe,sk,beard){
  return path(`M${x-12} 206Q${x} 200 ${x+12} 206L${x+22} 268H${x-22}Z`,robe)+
  many(5,i=>dot(x-16+i*8,264,1.9,gold))+
  dot(x,190,13,sk)+eyes(x,188,4.6,1.9)+dot(x-7,194,2.6,cheek,.8)+dot(x+7,194,2.6,cheek,.8)+
  (beard?path(`M${x-12} 191Q${x-12} 214 ${x} 216Q${x+12} 214 ${x+12} 191Q${x} 203 ${x-12} 191Z`,beard):smile(x,197,4))+
  path(`M${x-11} 180V168L${x-5.5} 174L${x} 164L${x+5.5} 174L${x+11} 168V180Z`,gold)+dot(x,175,1.9,red);
}

/* ---------- drobné kulisy ---------- */
const gable=(x,w,h,c)=>{const t=250-h;return path(`M${x} 250V${t+12}H${x+w*.15}V${t+6}H${x+w*.3}V${t}H${x+w*.7}V${t+6}H${x+w*.85}V${t+12}H${x+w}V250Z`,c)+
  many(Math.floor((h-24)/18)*2,i=>{const col=i%2,row=Math.floor(i/2);return `<rect x="${f1(x+w*(col?.58:.2))}" y="${t+20+row*18}" width="${f1(w*.22)}" height="9" rx="1" fill="${rnd()<.55?gold:wall}"/>`})};
const house=(x,y,w,h,c,roof=ice)=>path(`M${x} ${y}H${x+w}V${y+h}H${x}Z`,c)+path(`M${x-3} ${y+1}L${x+w/2} ${y-w*.45}L${x+w+3} ${y+1}Z`,roof)+`<rect x="${f1(x+w/2-3)}" y="${y+5}" width="6" height="7" rx="1" fill="${gold}"/>`;
const birch=(x,h)=>path(`M${x} 256V${256-h}H${x+6}V256Z`,ice)+many(5,i=>path(`M${x+(i%2?3:0)} ${256-h+12+i*18}h3v2h-3Z`,ink));
const candy=(x,y,c)=>path(`M${x-4} ${y-2.5}H${x+4}V${y+2.5}H${x-4}Z M${x-4} ${y}L${x-8} ${y-3}V${y+3}Z M${x+4} ${y}L${x+8} ${y-3}V${y+3}Z`,c);

/* domek jako v motivu „Za soumraku“ ze zimní hlavičky: rovné stěny, špičatá střecha se sněhovou čepičkou, okna jako tečky */
const dum=(x,y,w,peak,c)=>{const h=250-y;let s=`<g transform="translate(${x} ${y})">`+path(`M0 ${h}V0L${w/2} ${-peak}L${w} 0V${h}Z`,c)+path(`M-3 1L${w/2} ${-peak-4}L${w+3} 1H${w-3}L${w/2} ${-peak+3}L3 1Z`,ice);
  for(let k=6;k<w-2;k+=9)for(let l=9;l<h-4;l+=12)s+=dot(k,l,2.4,rnd()<.5?gold:ink);return s+'</g>'};

/* ---------- scény ---------- */
const S={
  /* Nizozemsko: Sinterklaas u kanálu, děti mu nechávají v botě mrkev pro koně */
  /* venkovská krajina jako v zimních motivech: kostelík se štíhlou věží (nizozemské kostely mají jehlanovou špici), statek, stromek */
  nl(){seed=5;return snow(40)+dot(176,82,16,gold)+star(110,60,5,white,1)+star(204,108,3.5,ice,3)+
    path('M30 222Q80 200 130 212T210 204V262H30Z',navy8)+
    path('M40 250V196H54V250Z',violet)+path('M38 197L47 150L56 197Z',violet)+path('M47 150L44 165L47 163L50 165Z',ice)+
    path('M46.3 140H47.7V151H46.3Z M43.5 143.5H50.5V145H43.5Z',violet)+dot(47,207,3,cream)+`<rect x="45" y="220" width="4" height="8" rx="2" fill="${gold}"/>`+
    path('M54 250V214H88V250Z',violet)+path('M52 216L71 200L90 216L85 216L71 204L57 216Z',ice)+
    `<rect x="61" y="222" width="5" height="10" rx="2.5" fill="${gold}"/><rect x="76" y="222" width="5" height="10" rx="2.5" fill="${gold}"/>`+
    house(176,226,24,18,violet)+pine(204,206,44,navy6)+
    ground()+
    place(biskup({robe:red,mitre:red}),122,.92)+
    path('M168 270Q170 262 182 263L196 266Q200 270 196 276H172Q166 276 168 270Z',gold7)+`<ellipse cx="183" cy="265.5" rx="7" ry="2.4" fill="${choc8}"/>`+
    path('M180 266L190 248L193 249L184 267Z',orange)+path('M190 248Q186 240 192 238Q192 244 192 249Z M191 249Q198 242 200 246Q196 248 192 250Z',emerald5);},

  /* Česko: Ježíšek se zvonečkem u stromečku */
  cz(){seed=24;return snow(44)+dot(176,84,20,gold)+star(60,68,7,white,0)+star(146,56,4.5,ice,2)+
    pine(62,168,84,violet)+many(7,i=>{const [x,y]=[[56,200],[70,214],[52,228],[66,238],[78,244],[48,246],[62,186]][i];return dot(x,y,2.6,i%3?gold:red)})+star(62,166,4,gold,1)+
    ground()+place(andel('bell'),128,.64);},

  /* Slovensko: Ježiško s dárkem pod Tatrami */
  sk(){seed=31;return snow(40)+dot(70,78,16,gold)+star(180,60,6,white,1)+
    path('M30 206L66 150L92 186L136 124L178 184L196 166L210 180V262H30Z',violet)+
    path('M66 150L56 166L66 162L72 168L78 160Z M136 124L122 144L132 140L138 148L146 140L152 146Z M196 166L189 175L196 173L203 176Z',ice)+
    pine(44,196,58,navy8,false)+pine(196,198,54,navy8,false)+ground()+place(andel('gift'),120,.64);},

  /* Rakousko: Christkind se svíčkou, alpská kaplička (Tichá noc) */
  at(){seed=44;return snow(42)+dot(64,80,18,gold)+star(140,58,5,white,2)+
    path('M30 214L80 168L120 204L170 156L210 196V262H30Z',navy6)+path('M170 156L158 168L168 165L174 171L182 164Z M80 168L70 178L80 176L88 180Z',ice)+
    path('M160 216H194V246H160Z',white)+path('M156 218L177 200L198 218Z',violet)+path('M170 198H180V214H170Z',white)+path('M168 198Q168 186 175 184Q182 186 182 198Z',violet)+path('M174.4 176H175.6V184H174.4Z',violet)+
    `<rect x="173" y="226" width="8" height="12" rx="3" fill="${gold}"/>`+ground()+place(andel('candle'),114,.64);},

  /* Německo: Christkind na jihu a západě, Weihnachtsmann na severu a východě */
  de(){seed=52;return snow(44)+dot(120,74,16,gold)+star(56,60,6,white,1)+star(188,70,5,ice,3)+
    pine(46,170,70,violet)+pine(196,176,64,violet)+ground()+
    place(andel('star'),78,.64)+place(deda({coat:red,sack:false}),150,.92);},

  /* Polsko: Mikołaj s pytlem; Štědrý večer začíná první hvězdou */
  pl(){seed=63;return snow(40)+star5(66,74,13,gold)+star(178,58,5,white,2)+star(150,90,3.5,ice,4)+
    pine(196,168,80,violet)+pine(176,196,56,blue)+ground()+place(biskup({robe:red7,mitre:red7,prop:'sack'}),126,.92);},

  /* Maďarsko: Jézuska a stromeček se szaloncukrem (bonbony v papírku) */
  hu(){seed=71;return snow(44)+dot(176,80,18,gold)+star(140,56,5,white,2)+
    pine(62,160,92,emerald)+many(8,i=>{const [x,y]=[[60,190],[72,204],[52,212],[66,224],[80,236],[48,240],[62,248],[58,174]][i];return candy(x,y,[red,gold,ice][i%3])})+star5(62,158,6,gold)+
    ground()+place(andel('star'),132,.64);},

  /* Francie: Père Noël, za ním Eiffelovka před měsícem */
  fr(){seed=82;return snow(42)+dot(178,104,24,gold)+star(60,64,6,white,1)+
    path('M160 250L170 194L175 150L177 116L178 90L179 116L181 150L186 194L196 250H188Q178 222 168 250Z',violet)+path('M166 194H190V198H166Z M172 150H184V153H172Z M175 118H181V120H175Z',violet)+
    ground()+place(deda({coat:red}),112,.96);},

  /* Norsko: Julenissen s miskou kaše u stodoly */
  no(){seed=24;return snow(50)+dot(76,96,26,orange)+star(150,60,6,white,1)+star(196,104,4,gold,3)+
    pine(186,138,74,violet)+pine(204,176,52,blue)+
    path('M142 206H178V236H142Z',wine)+path('M137 208L160 190L183 208Z',ice)+path('M155 220H165V236H155Z',wine9)+dot(150,214,2.4,gold)+dot(170,214,2.4,gold)+
    path('M30 248Q100 232 160 240T210 236V280H30Z',blue)+path('M30 264Q120 250 210 260V280H30Z',ice)+place(skritek(),112,.66);},

  /* Island: všech 13 jólasveinar schází z hor (vzadu menší, vpředu větší), uprostřed vpředu Kertasníkir se svíčkou, který přichází poslední, 24. 12. */
  is(){seed=93;
    /* vlněné šaty selských synků; čepice promíchané napříč řadami (červená, vínová, hnědá, šedomodrá), vždy v kontrastu k šatům */
    /* šedomodré čepice: vzadu 2., uprostřed 4., vpředu 1.; hnědé: vzadu 4., uprostřed 2., vpředu 4. – žádné dvě stejné vedle sebe ani nad sebou */
    const B=[navy6,choc5,choc4,violet, choc5,navy5,skin3,choc4, choc5,navy6,violet,choc4,choc5];
    const H=[red,navy5,wine,choc4, wine,choc4,red7,navy5, navy5,red7,choc4,wine,red];
    /* jako třídní fotka: tři řady těsně za sebou, každá posunutá do mezer té přední, zadní koukají mezi předními (vzadu 4, uprostřed 4, vpředu 5) */
    const kluci=[[52,232,.3],[86,230,.3],[154,230,.3],[188,232,.3],
                 [68,252,.32],[103,250,.32],[137,250,.32],[172,252,.32],
                 [50,274,.34],[85,273,.34],[155,273,.34],[190,274,.34],[120,275,.35]];
    return snow(46)+dot(70,84,14,ice)+star(150,60,6,gold,1)+
    path('M30 200L58 176L80 190L120 150L150 178L176 160L210 186V262H30Z',navy6)+path('M120 150L110 160L120 158L126 162L132 158Z M176 160L168 168L176 166L184 168Z',ice)+
    ground()+kluci.map(([x,y,s],i)=>`<g transform="translate(${x} ${y}) scale(${s}) translate(-104 -264)">${skritek({body:B[i],hat:H[i],prop:i===12?'candle':'none',isl:true})}</g>`).join('');},

  /* Finsko: Joulupukki („vánoční kozel“) a slaměný kozlík */
  fi(){seed=104;return snow(46)+dot(70,82,16,gold)+star(160,58,6,white,1)+
    pine(46,164,84,violet)+pine(200,150,70,violet)+pine(186,186,50,blue)+ground()+
    place(deda({coat:red}),104,.9)+
    path('M156 240Q158 232 170 232H184Q190 232 190 240V242H156Z',gold7)+path('M158 242H161V256H158Z M164 242H167V256H164Z M180 242H183V256H180Z M186 242H189V256H186Z',gold7)+
    path('M184 234L190 220H198V226L192 228L190 236Z',gold7)+path('M191 221Q181 210 189 205Q186 212 195 219Z',gold7)+path('M156 236L150 230L153 229L158 234Z',gold7)+
    path('M186 229H192V232H186Z M166 232H169V242H166Z M177 232H180V242H177Z',red);},

  /* Bulharsko: Dyado Koleda, vesnička s rozsvícenými okny */
  bg(){seed=115;return snow(44)+dot(174,80,18,gold)+star(60,60,6,white,1)+
    path('M30 222Q80 196 130 214T210 206V262H30Z',navy6)+
    house(40,206,20,18,violet)+house(64,198,18,16,brick)+house(170,196,20,18,violet)+house(192,204,16,14,brick)+
    ground()+place(deda({coat:wine}),120,.96);},

  /* Spojené království: Father Christmas v zeleném s cesmínou, komín s punčochou */
  gb(){seed=126;return snow(40)+dot(66,80,16,gold)+star(140,56,5,white,2)+
    path('M30 214L120 186L210 214V262H30Z',brick)+path('M30 214L120 186L210 214L210 219L120 191L30 219Z',ice)+
    path('M150 160H170V198H150Z',wine)+path('M147 156H173V163H147Z',wine9)+path('M146 154Q160 146 174 154V157H146Z',ice)+
    path('M154 168H164V184Q164 190 158 190H151Q148 186 152 184L154 182Z',red)+path('M153 166H165V171H153Z',white)+
    ground()+place(deda({coat:emerald,hood:true,holly:true}),104,.94);},

  /* Itálie: Babbo Natale, na měsíci letí na koštěti Befana (6. 1.) */
  it(){seed=137;return snow(40)+dot(170,96,36,gold)+star(60,62,6,white,1)+
    /* Befana na koštěti jako silueta přes Měsíc (podle předlohy od Kateřiny) */
    `<g transform="translate(141 82) scale(.58)">`+
      path('M4 36.8L80 48.8L79.6 51.2L3.6 39.2Z',ink)+
      path('M76 45L94 39L92 43L99 42L95 46L101 48L95 50.5L100 54L94 54.5L97 59L76 53Z',ink)+
      path('M40 17Q52 16 56 28Q60 40 79 48L72 51L74 55L66 54L64 59L58 55L52 59L48 54L40 55Q33 50 33 42Q32 30 40 17Z',ink)+
      path('M38 24Q28 30 20 36L23 39.5Q32 35 41 30Z',ink)+dot(20.5,37.5,2.8,ink)+
      path('M46 55L43 63L37 64L39 61L51 58Z M56 56L59 63L65 62L62 59L61 55Z',ink)+
      dot(37,12,5.6,ink)+path('M33 9L24.5 15L32.5 14.5Z',ink)+path('M33 15L28.5 19.5L36.5 17Z',ink)+
      path('M41 9Q54 12 62 23Q56 19.5 52 21Q48 15 42 14Z',ink)+
      path('M23 9.5Q37 2 53 7L52 9.6Q37 5 24 11.6Z',ink)+path('M31 7Q35 -6 50 -13Q46 -5 45 6Z',ink)+path('M49 -13Q56 -12 56 -5Q53 -9.5 48.5 -10Z',ink)+
    '</g>'+
    ground()+place(deda({coat:red}),92,.88);},

  /* Portugalsko: Pai Natal u moře, domky s oranžovými střechami */
  pt(){seed=148;return many(40,()=>dot(30+rnd()*180,40+rnd()*150,.5+rnd()*1.2,ice,(.3+rnd()*.6).toFixed(2)))+dot(170,86,18,cream)+star(60,60,6,white,1)+
    path('M30 214H210V250H30Z',royal)+many(7,i=>path(`M${40+i*25} ${222+(i%2)*12}h12v2h-12Z`,blue))+
    house(36,204,18,16,white,orange)+house(58,200,16,18,white,orange)+house(186,206,18,14,white,orange)+
    path('M30 250Q110 238 210 250V280H30Z',choc4)+path('M30 266Q120 256 210 264V280H30Z',choc2)+place(deda({coat:red}),120,.96);},

  /* Rusko: Ded Moroz mezi břízami, novoroční jolka */
  ru(){seed=159;return snow(56)+dot(170,74,15,ice)+star(120,56,5,gold,2)+
    birch(40,104)+birch(56,80)+pine(196,176,76,emerald)+star5(196,174,5,gold)+many(5,i=>dot([191,201,187,198,205][i],[206,216,228,238,247][i],2.2,i%2?red:gold))+
    ground()+place(moroz(),98,.92)+place(snehurka(),162,.74);},

  /* Řecko: Agios Vasilis s novoročním koláčem vasilopita, vánoční loďka karavaki */
  gr(){seed=170;return many(40,()=>dot(30+rnd()*180,40+rnd()*150,.5+rnd()*1.2,ice,(.3+rnd()*.6).toFixed(2)))+dot(64,82,16,cream)+star(150,58,5,white,2)+
    path('M30 222H210V252H30Z',royal)+many(6,i=>path(`M${42+i*28} ${230+(i%2)*10}h12v2h-12Z`,blue))+
    path('M178 160H180V230H178Z',gold8)+path('M154 230H206L198 244H162Z',white)+path('M157 235H203L201 238H159Z',royal)+
    many(6,i=>dot(158+i*4,226-i*11+(i*i*.9),1.8,gold))+many(6,i=>dot(182+i*4,173+i*9.5,1.8,gold))+
    path('M30 252Q110 240 210 252V280H30Z',navy6)+path('M30 268Q120 258 210 266V280H30Z',navy5)+
    place(biskup({robe:navy6,beard:choc8,mitre:white,cross:gold,prop:'cake'}),112,.94);},

  /* Španělsko: Tři králové pod kometou */
  es(){seed=11;return many(40,()=>dot(30+rnd()*180,40+rnd()*150,.5+rnd()*1.2,ice,(.3+rnd()*.6).toFixed(2)))+
    '<g transform="translate(197.5 41.8) scale(-0.15 0.15)">'+path('M90 222L155 268L230 250L213 300L248 390L168 390L118 450L95 378L22 348L85 300Z M213 300C330 240 500 205 695 270L625 285L710 350C560 315 380 315 220 345Z',gold)+'</g>'+
    star(194,124,5,white,2)+star(56,82,4,ice,4)+
    path('M30 214Q80 190 130 206T210 196V280H30Z',violet)+path('M30 246Q120 232 210 244V280H30Z',navy6)+
    kral(70,emerald,skin,white)+kral(170,orange,skin3,choc8)+kral(120,red,skin2,skin3)+
    path('M80 224H92V234H80Z',gold)+path('M80 228H92V230H80Z',red)+
    path('M128 222Q126 214 132 212Q138 214 136 222Q136 232 132 232Q128 232 128 222Z',gold7)+
    path('M176 226H188L186 234H178Z',lav)+dot(182,224,3,gold);},
};

/* ---------- zeď, rám a okenice (schválený styl) ---------- */
function wallSvg(scene,i){
  seed=40+i*7;
  const cihly=many(9,()=>{const side=rnd()<.5,x=side?4+rnd()*14:222+rnd()*10,y=50+rnd()*220;return `<rect x="${f1(x)}" y="${f1(y)}" width="12" height="5" rx="1" fill="${brick}"/>`});
  // nahoře o 18 jednotek víc zdi: nad zasněženou římsou je místo pro název země (HTML vrstva v VanocniOkna.tsx)
  return `<svg viewBox="0 -18 240 338" aria-hidden="true">
    <rect y="-18" width="240" height="338" fill="${wall}"/>${cihly}
    <clipPath id="vo-c${i}"><rect x="30" y="40" width="180" height="240" rx="5"/></clipPath>
    <g clip-path="url(#vo-c${i})"><rect x="30" y="40" width="180" height="240" fill="${ink}"/>${scene()}</g>
    ${path('M27 32H213Q218 32 218 37V288H22V37Q22 32 27 32Z M35 40Q30 40 30 45V280H210V45Q210 40 205 40Z',violet,'fill-rule="evenodd"')}
    ${path('M16 35Q15 25 30 26Q60 21 90 26Q120 20 150 26Q185 21 214 26Q225 26 224 35Q205 38 160 36Q110 39 70 36Q40 38 16 35Z',ice)}
    ${path('M14 286H226V297H14Z',navy6)}${path('M12 289Q30 280 60 283Q120 278 180 283Q215 280 228 289Z',ice)}
  </svg>`;
}
function shutter(num,side){
  const c=wine,d=ink,acc=ink; // datum nadílky je na štítku nad oknem, okenice jsou bez čísel
  return `<svg viewBox="0 0 90 240" preserveAspectRatio="none" aria-hidden="true">
    <rect width="90" height="240" rx="3" fill="${c}"/>
    <rect x="8" y="8" width="74" height="108" rx="2" fill="${d}"/><rect x="12" y="12" width="66" height="100" rx="2" fill="${c}"/>
    <rect x="8" y="124" width="74" height="108" rx="2" fill="${d}"/><rect x="12" y="128" width="66" height="100" rx="2" fill="${c}"/>
    ${path('M45 37C41 30 33 32 34 39C35 44 41 47 45 51C49 47 55 44 56 39C57 32 49 30 45 37Z',ink)}
    ${star(45,178,8,acc,side==='l'?0:3)}${dot(31,178,2.2,acc)}${dot(59,178,2.2,acc)}
  </svg>`;
}

/* Všechny scény se vykreslí jednou při načtení modulu v pevném pořadí, aby generátor náhodných čísel
   (sníh, okna, cihly) dal na serveru i v prohlížeči stejný výsledek. */
export const KLICE = ['nl','cz','sk','at','de','pl','hu','fr','no','is','fi','bg','gb','it','pt','ru','gr','es'];
export const SCENY = Object.fromEntries(KLICE.map((k, i) => [k, wallSvg(S[k], i)]));
export function okenice(den, strana) { return shutter(den, strana); }
