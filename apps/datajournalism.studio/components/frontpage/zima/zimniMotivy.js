/* Zimní motivy hlavičky titulní stránky (Hýl, Strom ze světel, Za soumraku, Liška, Lanovka, Tramvaj, Sova).
   Každá funkce vrací obsah SVG pro viewBox 0 0 370 230 jako řetězec.
   Převzato z náhledu „Zimní hlavička – náhledy/DataTimes-smycka.html“ (prosinec 2026).
   Barvy: výhradně z palety DataTimes (ThemeProvider), např. #161730 = brandRoyalBlue.9, #ffcf02 = brandYellow.6, #f01745 = brand.5. */
/* eslint-disable */
const ink='#161730',ice='#e9ebfa',white='#fffdf0',blue='#899aeb',red='#f01745',gold='#ffcf02',dark='#101432' /* brandNavy.9: o stupeň tmavší než pozadí hlavičky, aby hýlova hlava nesplynula */
let seed=72;const rnd=()=> (seed=seed*16807%2147483647)/2147483647
function dot(x,y,r,c,a=1,s=''){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" opacity="'+a+'" '+s+'/>'}
const path=(d,c,s='')=>'<path d="'+d+'" fill="'+c+'" '+s+'/>'
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
function star(x,y,r,c){return '<g transform="translate('+x+' '+y+') scale('+r/10+')">'+path('M0 -12 Q1 -1 10 0 Q1 1 0 12 Q-1 1 -10 0 Q-1 -1 0 -12',c,'class="star"')+'</g>'}
function snow(n){return '<g class="snow">'+many(n,()=>dot(rnd()*358,rnd()*285,.55+rnd()*1.75,ice,.25+rnd()*.7))+'</g>'}
/* hýl: větvička i s ptáčkem se jemně houpe ve větru (skupina sway, kotví u levého okraje) */
function bird(){return snow(67)+'<g class="sway">'+
path('M-8 192 Q118 188 264 138 L325 112 L269 142 Q121 198 -8 204 M211 158 L282 166 L238 164 L260 186 L231 164 Z M-6 120 L68 188 L59 187 L32 151 L-6 139 L-6 136 L26 146Z',blue)+
path('M0 193 Q35 181 67 186 Q93 175 132 174 Q80 190 0 196 M197 159 Q233 142 267 138Z',white)+
many(9,i=>{let [x,y]=[[250,183],[268,188],[261,174],[281,170],[291,158],[286,138],[306,128],[46,147],[31,134]][i];return dot(x,y,7.8,i%3?red:'#ff7e6e')+dot(x-2,y-3,1.6,white)})+
path('M136 142L143 168L135 173H154L147 167L144 142M171 143L179 161L173 165L190 161L183 159L179 139',ice)+
path('M119 110L35 167L111 147L55 171L152 142Z','#6267a3')+
path('M84 146Q120 44 185 53Q243 63 213 126Q190 171 122 149Z',white)+
path('M117 115Q131 51 185 53Q239 66 213 126Q199 151 169 154Q139 151 117 115', '#ff5c4a')+
path('M82 141Q123 46 174 60Q185 130 82 141',blue)+
path('M76 145Q107 103 154 94Q147 126 76 145',dark)+
path('M104 116Q126 95 158 93L155 100Q123 106 104 116',white)+
many(4,i=>dot(128+i*9,88-i*3,2.4,ice))+
'<g class="head">'+
/* jemná ledová záře kolem tmavé hlavy (brandRoyalBlue.0), aby nesplývala s nočním pozadím: širší slabý lem + užší výraznější kontura */
path('M145 65Q175 23 212 50Q224 61 224 80L204 90Q201 65 145 65','none','stroke="'+ice+'" stroke-width="6" stroke-linejoin="round" opacity=".12"')+
path('M145 65Q175 23 212 50Q224 61 224 80L204 90Q201 65 145 65','none','stroke="'+ice+'" stroke-width="2" stroke-linejoin="round" opacity=".35"')+
path('M145 65Q175 23 212 50Q224 61 224 80L204 90Q201 65 145 65',dark)+path('M220 64L244 74L219 81Z',gold)+dot(204,61,4,white,1,'class="blink"')+dot(205,61,2,dark)+'</g>'+
many(14,i=>dot(168+i%5*7,115+Math.floor(i/5)*7-i%5*2,1.5,'#ffa99c'))+'</g>'+star(86,45,9,gold)+star(281,86,6,white)}
/* barevný světelný řetěz jako na opravdovém stromečku, devět barev z palety:
   teplá tmavší žlutá brandYellow.7, oranžová brandOrange.4, červená brand.5, světle zelená brandForestGreen.3,
   tmavě zelená brandForestGreen.5, tyrkysová brandTeal.3, tmavě tyrkysová brandTeal.5,
   zlatá brandYellow.8 (místo světle fialkové modré), tmavší modrá brandRoyalBlue.5.
   Rozložení: po devíti žárovičkách vždy každá barva jednou v náhodném pořadí (pevné semínko, ať je strom
   pokaždé stejný), takže jsou barvy promíchané, ale zastoupené stejnou měrou; dvě stejné nikdy vedle sebe. */
const BULBS=["#efb704","#ff934d","#f01745","#8dd265","#639e0a","#5fcce6","#1a9fbd","#bd9103","#5e66d5"]
function bulbColors(n){let sd=2026;const r=()=>(sd=sd*16807%2147483647)/2147483647,out=[];
while(out.length<n){const bag=BULBS.slice();for(let i=bag.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[bag[i],bag[j]]=[bag[j],bag[i]]}
if(bag[0]===out[out.length-1])bag.push(bag.shift());out.push(...bag)}return out.slice(0,n)}
function tree(){let points=[],cols=bulbColors(254);for(let i=0;i<254;i++){let t=i/253,a=t*31,z=Math.sin(a),x=175-(11+91*t)*Math.cos(a),y=45+144*t+z*t*17;points.push([z,dot(x,y,(2.3+1.6*t)*(1+z*.36),cols[i],.71+.29*z,'class="bead" style="--d:'+((1-t)*2.5)+'s;--x:'+(90*Math.sin(a))+'px"')])}
return snow(49)+points.sort((a,b)=>a[0]-b[0]).map(p=>p[1]).join('')+star(175,27,15,gold)+star(69,105,6,white)+star(269,65,8,ice)}
function city(){let s=dot(139,100,77,'#ffcf02')+snow(47)+star(263,35,7,white)
/* Za soumraku je vesnice: kostelík je dominanta, kolem pár nízkých venkovských chalup se zasněženou střechou a stromy.
   Okna mají třídu light, takže se postupně rozsvěcují (WinterHero). Barvy z palety (brandNavy, brandRoyalBlue). */
s+=pine(104,140,70,violet)+pine(232,152,60,'#2f325c')+pine(-2,150,62,'#2f325c')
for(const [x,w,top,rh,c] of [[12,42,176,17,'#7889be'],[62,32,186,13,'#6267a3'],[228,40,188,15,'#7889be'],[264,26,196,11,'#6267a3']]){
s+=path('M'+(x+w*0.68)+' '+(top-rh+5)+'h5v10h-5Z',ink)+path('M'+x+' 230V'+top+'H'+(x+w)+'V230Z',c)+path('M'+(x-4)+' '+(top+1)+'L'+(x+w/2)+' '+(top-rh)+'L'+(x+w+4)+' '+(top+1)+'Z',ink)+path('M'+(x-4)+' '+(top+1)+'L'+(x+w/2)+' '+(top-rh)+'L'+(x+w+4)+' '+(top+1)+'H'+(x+w-2)+'L'+(x+w/2)+' '+(top-rh+5)+'L'+(x+2)+' '+(top+1)+'Z',white)
for(const fx of w>34?[.25,.5,.75]:[.3,.7])s+=dot(x+w*fx,top+10,3,rnd()<.5?gold:ink,1,'class="light" style="--d:'+rnd()*3+'s"')}
/* český kostelík: loď se sedlovou střechou a věží s cibulovou bání, lucernou a křížkem; hodiny na věži zůstaly */
/* kostel stojí na zemi: loď i věž sahají až pod sněhový kopec, takže překryjí domek za sebou a nevisí ve vzduchu */
return s+path('M160 230V150L188 128L216 150V230Z',ink)+path('M157 151L188 126L219 151H213L188 131L163 151Z',white)+path('M180 175V162Q186 154 192 162V175Z M198 175V162Q204 154 210 162V175Z',gold)+
path('M132 230V104H165V230Z',ink)+
/* vršek věže podle sv. Mikuláše: každé patro sedí na širší římse a prohnutá střecha se plynule zužuje do dalšího patra */
path('M127 105H170V100H127Z'+                                  /* hlavní římsa */
'M129 100C129 87 136 78 142 77H155C161 78 168 87 168 100Z'+    /* báň (kupole) */
'M141 77H156V74H141Z'+                                         /* římsa pod lucernou */
'M143 74V62H154V74Z'+                                          /* lucerna */
'M140.5 62H156.5V59H140.5Z'+                                   /* římsa nad lucernou */
'M142 59C146 57 147.2 53 147.5 48H149.5C149.8 53 151 57 155 59Z'+ /* prohnutá stříška */
'M147.8 46V33H149.2V46Z M145.4 37H151.6V38.6H145.4Z',ink)+     /* hrot a křížek */
dot(148.5,47,2.3,ink)+                                         /* makovice */
'<rect x="145.3" y="64.5" width="2.2" height="6.5" rx="1.1" fill="'+gold+'"/><rect x="149.5" y="64.5" width="2.2" height="6.5" rx="1.1" fill="'+gold+'"/>'+ /* rozsvícená okénka lucerny */dot(148,119,10,white)+
/* hodiny: hodinová ručička stojí, minutová se uprostřed motivu chvilku rozběhne jako vteřinová (třída clockMin, pohyb ve WinterHero) */
path('M147.6 118.2L153.8 121.3L153 122.9L146.8 119.8Z',ink)+
'<g class="clockMin">'+path('M147.2 110.6H148.8V119.6H147.2Z',ink)+'</g>'+dot(148,119,1.4,ink)+path('M0 208Q85 183 187 207T370 214V230H0Z','#899aeb')+path('M0 225Q115 241 242 206T370 230H0Z',ice)+path('M280 230Q348 202 354 111L370 75V230Z',ink)}
const coral='#ff5c4a',violet='#4c4f8e'
function group(cls,content){return '<g class="'+cls+'">'+content+'</g>'}
function pine(x,y,h,c){return '<g transform="translate('+x+' '+y+') scale('+h/100+')">'+path('M0 0L-19 42H-11L-28 70H-18L-36 100H36L18 70H28L11 42H19Z',c)+path('M0 0L-20 43L-3 35L0 39L10 34L19 42Z',ice)+'</g>'}
function fox(){return snow(56)+star(270,43,9,gold)+pine(38,59,107,violet)+pine(87,89,82,blue)+pine(286,100,63,violet)+
path('M0 155Q51 133 145 164T341 172Q242 229 0 218Z',ice)+
group('breath',path('M76 171C60 69 190 44 227 144L214 181Z',coral)+
path('M151 115L153 54L192 86L225 87L267 51L252 121L213 167Z','#ff934d')+
path('M159 69L178 89L161 98ZM252 70L244 100L227 94Z','#a03250')+
path('M144 110Q190 98 211 148Q226 107 260 111Q246 150 211 166Q167 157 144 110',white)+
path('M175 110Q186 117 195 108Q186 124 175 110M222 108Q232 116 242 110Q232 124 222 108',ink)+dot(211,147,5,ink)+
many(9,i=>dot(105+i%3*9,108+8*Math.floor(i/3)-i%3*4,2.1,'#ffc89f')))+
/* ocas spící lišky se lehce pohupuje (skupina tail, otáčí se kolem kořene ocasu vlevo) */
group('tail',path('M75 112Q68 174 172 154Q242 141 279 176Q268 212 144 207Q13 204 75 112','#f01745')+
path('M207 152L227 164L209 170L232 178L213 187L224 199Q261 197 279 176Q255 153 207 152',white))+
many(7,i=>dot(58+i*15,202+5*Math.sin(i),2.3,blue))}
function cable(){return dot(124,88,58,'#ff934d')+snow(53)+
path('M0 143L65 79L112 129L172 69L324 219H0Z',violet)+
path('M0 154L65 79L102 119L68 106L52 126L54 109ZM97 144L172 69L223 119L186 105L192 121L166 96Z',ice)+
path('M0 206L77 121L120 170L155 132L329 230H0Z',blue)+
path('M0 202Q113 149 350 230H0Z',ice)+many(10,i=>pine(i*23-4,188+rnd()*23,63-i*3,i%2?ink:violet))+
path('M0 121L350 9V11L0 123Z',white)+
group('cab',path('M144 75L145 87L165 103V111H171V100L150 84V73Z',white)+path('M134 76L161 67L163 72L136 81Z',red)+
'<rect x="134" y="106" width="68" height="55" rx="14" fill="'+red+'"/>'+
path('M139 135V122Q139 113 148 113H165V135ZM171 113H189Q197 113 197 122V135H171Z',ink)+
path('M143 132L156 116H161L148 132ZM175 132L188 116H193L180 132Z',blue)+
dot(168,147,5,gold)+path('M136 110Q137 101 153 102H191Q198 102 201 110Z',white))+
/* hvězda je pod lanem a kreslí se až nakonec, takže ji lano nepřetíná a kabinka jede za ní */
star(229,80,7,white)}
/* tramvaj: most, ulice i trolej teď vedou až k okraji obrázku a vpravo se měkce ztrácejí ve tmě, místo aby byly useknuté */
/* činžáky za tramvají: [x, šířka, výška střechy, sedlová?]; barvy z palety brandNavy.7 / .8, okna zlatá nebo brandNavy.9 */
function houses(){return [[0,26,84],[26,30,96],[56,34,90,1],[154,30,94],[184,26,80],[210,32,98,1],[242,28,86],[270,34,92],[304,26,102,1],[330,40,88]].map(([x,w,top,g],k)=>{
let h=path('M'+x+' 150V'+top+(g?'L'+(x+w/2)+' '+(top-10)+'L'+(x+w)+' '+top:'H'+(x+w))+'V150Z',k%2?'#2f325c':violet);
if(!g)h+=path('M'+(x-1)+' '+top+'H'+(x+w+1)+'V'+(top+2)+'H'+(x-1)+'Z',k%2?violet:'#2f325c');
for(let r=0,y=top+6;y<146;r++,y+=10)for(let c=0,wx=x+5;wx<x+w-4;c++,wx+=7)h+='<rect x="'+wx+'" y="'+y+'" width="3" height="4" fill="'+((k*7+r*5+c*3)%10<2?gold:'#101432')+'"/>';
return h}).join('')}
function tram(){return '<g>'+snow(58)+dot(92,70,43,gold)+star(291,40,8,ice)+
/* město za tramvají: činžáky, většinou s rovnou střechou, pár se sedlovou; okna jako Za soumraku, ale klidná – svítí jen některá */
houses()+
/* barokní kostel (inspirace malostranskými kostely): loď, zvonice s cibulovou bání a lucernou, velká kupole s lucernou a křížkem */
path('M90 144V92H154V144Z'+
/* zvonice: patra na sebe navazují přes římsy (báň, lucerna, stříška, makovice, křížek), stejně jako věž Za soumraku */
'M92 92V64H108V92Z M89 64H111V61H89Z'+
'M89.5 61C89.5 53 93.4 47.8 96.4 47.2H103.6C106.6 47.8 110.5 53 110.5 61Z M95.9 47.2H104.1V45.4H95.9Z M97 45.4V38.2H103V45.4Z M95.6 38.2H104.4V36.4H95.6Z'+
'M96.2 36.4C98.4 35.2 99.1 32.8 99.4 30.4H100.6C100.9 32.8 101.6 35.2 103.8 36.4Z M99.6 29V22H100.4V29Z M98.2 24.4H101.8V25.4H98.2Z'+
/* kupole: nahoře plochá, lucerna stojí na římse, ne na špičce */
'M119 92V80H145V92Z M117 80H147V78H117Z'+
'M118 78C118 64 124 57.5 128 57H136C140 57.5 146 64 146 78Z M126.5 57H137.5V55.5H126.5Z M128.5 55.5V47H135.5V55.5Z M127.5 47H136.5V45.5H127.5Z'+
'M128.5 45.5C130.8 44.3 131.5 41.5 131.7 39H132.3C132.5 41.5 133.2 44.3 135.5 45.5Z M131.6 37.5V30H132.4V37.5Z M130 32.5H134V33.6H130Z'+
'M110 92Q114 84 119 84V92Z M145 84Q150 84 154 92H145Z',violet)+
dot(100,29.8,1.4,violet)+dot(132,38.4,1.5,violet)+                     /* makovice */
path('M98.3 39.4h1.2v4h-1.2Z M100.5 39.4h1.2v4h-1.2Z M130 48.6h1.4v5h-1.4Z M132.6 48.6h1.4v5h-1.4Z',gold)+  /* rozsvícená okénka luceren */
path('M0 192H370V204H0Z',ice)+path('M0 203H370V230H364C358 194 283 194 277 230H254C250 194 171 194 165 230H139C133 194 54 194 50 230H0Z',blue)+
path('M0 70H370V72H0Z',blue)+
group('rail',path('M146 119L120 94L153.5 64.5V72.5L128 94L154 118ZM150 117L179 94L153.5 72.5V64.5L187 94L157 119Z',ice)+
dot(105,186,10,dark)+dot(217,186,10,dark)+
'<rect x="72" y="115" width="178" height="70" rx="15" fill="'+red+'"/>'+
path('M72 161V131Q72 115 87 115H234Q250 115 250 131V161Z',white)+
many(7,i=>'<rect x="'+(78+i*24)+'" y="125" width="21" height="29" rx="4" fill="'+ink+'"/>'+dot(89+i*24,146,5,i%2?gold:blue))+
path('M72 165H250V168H72Z',gold)+dot(239,175,5,white)+dot(84,175,3,gold))+
pine(15,100,104,ink)+pine(44,150,62,violet)+'</g>'}
function owl(){return snow(55)+star(68,58,8,white)+star(290,130,6,gold)+
/* větev překreslená podle předlohy Kateřiny, zrcadlově: vlevo uříznutý konec, vpravo větvičky s listím a žaludem */
path('M98.5 189.3C120 187 140 185.5 148 186.3C160 187 165 188 172 187.8C183 187.5 190 188.5 193 188.5C203 187.5 212 186 222 183L224 186C214 191 208 194 206 196C211 199 215 202 220 206L218 208C213 204 208 201 203.5 199C198 199 195 198.3 193 198.3C185 198 178 197.8 172 197.8C155 198 140 200 130 201.3C120 203 105 207 97.8 209.5C93 205 93 195 98.5 189.3Z',blue)+
path('M98.5 189.3C93 195 93 205 97.8 209.5C100 204 100 195 98.5 189.3Z',violet)+
path('M100 189.5C130 186 150 185.8 172 187.2C190 188 205 187 220 183.5L221 185C205 189.5 190 190.5 172 190C150 189 130 189.5 100 192Z',white)+
path('M99 175Q92 90 132 72H214Q263 107 245 184L217 163Q171 214 126 164Z',violet)+
path('M123 123Q171 81 221 123Q217 192 172 192Q128 192 123 123',ice)+
many(15,i=>dot(141+15*(i%5)+Math.floor(i/5)*3,144+Math.floor(i/5)*13+4*(i%2),3.7,blue))+
group('turn',path('M105 29L145 47Q171 35 201 47L240 29Q235 51 236 77Q244 134 172 136Q99 134 109 77Z',blue)+
[143,202].map(x=>dot(x,88,33,white)+dot(x,88,24,gold)+group('pupil',dot(x+4,87,14,ink)+dot(x+9,82,4,white))).join('')+
path('M164 109L173 126L182 109Z',red))+
many(6,i=>dot(142+i*7+(i>2?25:0),193,4,gold))+
/* zbytky neopadaného listí na větvi: tři stejné lístky, jen obrysy, vše z palety –
   hnědá brandOrange.7, béžová brandOrange.2, žlutá brandYellow.7; rozmístění podle předlohy, zrcadlově */
'<g fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">'+
'<path transform="translate(223 184) rotate(-138) scale(1.4)" stroke="#ffc89f" d="M0 0Q11 12 0 28Q-11 12 0 0ZM0 0V28"/>'+
'<path transform="translate(219 207) rotate(-64) scale(1.1)" stroke="#cc5f00" d="M0 0Q11 12 0 28Q-11 12 0 0ZM0 0V28"/>'+
'<path transform="translate(131 199.5) rotate(30) scale(.9)" stroke="#efb704" d="M0 0Q11 12 0 28Q-11 12 0 0ZM0 0V28"/>'+'</g>'}

const pics = [bird(), tree(), city(), fox(), cable(), tram(), owl()]
/* pořadí ve smyčce: Strom ze světel, Liška, Lanovka, Hýl, Tramvaj, Sova, Za soumraku (index do pics) */
export const ORDER = [1, 3, 4, 0, 5, 6, 2]
export const NAMES = ['Hýl', 'Strom ze světel', 'Za soumraku', 'Liška', 'Lanovka', 'Tramvaj', 'Sova']
export function sceneSvg(i) { return pics[i] }
