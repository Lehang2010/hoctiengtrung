{
/* Gấu trúc ăn chữ 贪吃熊猫. Chạy trong shadow DOM để không lẫn kiểu dáng với game chính.
   ANCHU.open(cfg): cfg.host chỗ đặt, cfg.state dữ liệu lưu, cfg.save, cfg.muted, cfg.mute, cfg.say, cfg.exit, cfg.log, cfg.ans */
let CF=null,RT=null,S={};const FL=.8,$=s=>RT.querySelector(s),$$=s=>[...RT.querySelectorAll(s)],rnd=a=>a[Math.random()*a.length|0],shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a},esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
/* ---------- lưu trên máy ---------- */
const DEF={hsk:1,own:['no'],hat:'no',face:'',neck:'',seat:'',rv:{},best:{}},save=()=>CF.save();
/* ---------- âm thanh ---------- */
let AC=null,VB=null;const ac=()=>{if(!AC)try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}if(AC&&AC.state!=='running')AC.resume();return AC};
/* giọng đọc: mỗi cấp HSK một file, ANVO[cấp][chữ] = [vị trí, độ dài]. Chưa có thì nhờ giọng của game chính */
const VF={},VC={};let vs=null,vn=0;const vload=h=>VF[h]||(VF[h]=fetch(CF.dir+`voice-h${h}.mp3?v=${CF.v||1}`).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).catch(()=>{delete VF[h];return null}));
async function say(t){if(CF.muted())return;const h=S.hsk,m=(ANVO[h]||{})[t],me=++vn;if(!m||!ac())return CF.say(t);const b0=await vload(h);if(me!==vn)return;if(!b0)return CF.say(t);const k=h+t;try{const b=VC[k]||(VC[k]=await AC.decodeAudioData(b0.slice(m[0],m[0]+m[1])));if(me!==vn)return;if(vs)try{vs.stop()}catch(e){}vs=AC.createBufferSource();vs.buffer=b;const g=AC.createGain();g.gain.value=1.5;vs.connect(g).connect(AC.destination);vs.start()}catch(e){}}
function tone(f,d=.2,v=.1,ty='triangle',at=0,to){if(CF.muted()||!ac())return;const t=AC.currentTime+at,o=AC.createOscillator(),g=AC.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d+.03)}
/* mỗi miếng đúng là một nốt của dân ca Trung Quốc 茉莉花 */
const JAS=[4,4,7,9,12,12,9,7,7,9,7,7,4,2,4,7,4,2,0,0,2,0,4,2,0,2,4,7,9,12,7];let jn=0;
const FX={ok:()=>{const n=523.25*Math.pow(2,JAS[jn++%JAS.length]/12);tone(n,.5,.09,'sine');tone(n*2,.3,.035,'triangle')},no:()=>{tone(200,.22,.13,'sawtooth',0,110)},pw:()=>[0,4,7,12].forEach((x,i)=>tone(523*Math.pow(2,x/12),.18,.08,'square',i*.06)),coin:()=>{tone(988,.08,.07,'square');tone(1319,.22,.07,'square',.07)},tap:()=>tone(620,.07,.07,'sine',0,820),win:()=>[0,4,7,12,16].forEach((x,i)=>tone(392*Math.pow(2,x/12),.35,.09,'triangle',i*.11))};
/* ---------- hình ---------- */
const L='#7a4a26',O=`stroke="${L}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`,sv=(w,h,g)=>`<svg viewBox="0 0 ${w} ${h}" aria-hidden="true">${g}</svg>`;
const COIN=sv(32,32,`<circle cx="16" cy="16" r="13.500" fill="#ffc83d" stroke="${L}" stroke-width="3"/><circle cx="16" cy="16" r="8.500" fill="#ffe58f"/><rect x="12" y="12" width="8" height="8" rx="1.500" fill="#b8751a"/>`);
/* mốc điểm và sao cuối ván: mặt gấu trúc trên nền tròn vàng (chưa đạt thì xám) */
const PIC=sv(48,48,`<circle cx="24" cy="24" r="22" fill="#ffd257" stroke="#d98a1f" stroke-width="3"/><g fill="#33272a"><circle cx="11.500" cy="13.500" r="6.500"/><circle cx="36.500" cy="13.500" r="6.500"/></g><path d="M24 9.500C35 9.500 40.500 17 40.500 26S34.500 40 24 40 7.500 35 7.500 26 13 9.500 24 9.500Z" fill="#fff" stroke="#33272a" stroke-width="2.600"/><ellipse cx="16.300" cy="24.500" rx="4.600" ry="5.600" transform="rotate(24 16.300 24.500)" fill="#33272a"/><ellipse cx="31.700" cy="24.500" rx="4.600" ry="5.600" transform="rotate(-24 31.700 24.500)" fill="#33272a"/><circle cx="17.200" cy="23.300" r="1.700" fill="#fff"/><circle cx="30.800" cy="23.300" r="1.700" fill="#fff"/><ellipse cx="24" cy="29" rx="2.300" ry="1.600" fill="#33272a"/><path d="M20.500 32Q22.500 34.500 24 32 25.500 34.500 27.500 32" fill="none" stroke="#33272a" stroke-width="1.900" stroke-linecap="round"/><ellipse cx="12.300" cy="31.500" rx="2.400" ry="1.600" fill="#ff9fb0"/><ellipse cx="35.700" cy="31.500" rx="2.400" ry="1.600" fill="#ff9fb0"/>`);
const SPK=sv(24,24,`<path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16.500 8.500a5 5 0 0 1 0 7M19 6a8.500 8.500 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/>`),MUT=sv(24,24,`<path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M17 9l5 6M22 9l-5 6" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"/>`),PAU=sv(24,24,`<path d="M8 6V18M16 6V18" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>`);
const ic=g=>sv(24,24,g),PLAY=ic('<path d="M7 4.500Q7 3 8.500 3.800L19.500 10.700Q21 12 19.500 13.300L8.500 20.200Q7 21 7 19.500Z" fill="currentColor"/>'),CHK=ic('<path d="M5 12.500L10 17.500 19.500 7" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'),HOME=ic('<path d="M3 11.500L12 4 21 11.500M6 10V19.500H18V10" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'),REP=ic('<path d="M19.500 12A7.500 7.500 0 1 1 16.500 6M17 2V7H12" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'),STORE=sv(32,32,'<path d="M5 14V28H27V14" fill="#fff3dc" stroke="#7a4a26" stroke-width="2.500" stroke-linejoin="round"/><path d="M18 28V19H24V28" fill="#8fd3f5" stroke="#7a4a26" stroke-width="2.500" stroke-linejoin="round"/><rect x="8" y="18" width="7" height="6" rx="1.500" fill="#8fd3f5" stroke="#7a4a26" stroke-width="2"/><path d="M5 4H27L30 12A3.600 3.600 0 0 1 23 13 3.600 3.600 0 0 1 16 13 3.600 3.600 0 0 1 9 13 3.600 3.600 0 0 1 2 12Z" fill="#ff8f6b" stroke="#7a4a26" stroke-width="2.500" stroke-linejoin="round"/><path d="M12 5L10 13M20 5L22 13" stroke="#fff" stroke-width="3.500"/>');
/* phép: [chữ Hán, tên, tác dụng, số giây (0 = tức thì), hình] */
const w4=`stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"`;
const SPL={
mag:['磁铁','Nam châm','Hút bánh đúng',7,`<path d="M9 9V25A15 15 0 0 0 39 25V9H29V25A5 5 0 0 1 19 25V9Z" fill="#f2604f" ${O}/><path d="M9 9H19V17H9ZM29 9H39V17H29Z" fill="#eef3f5" ${O}/>`],
slow:['慢动作','Chậm lại','Bánh rơi chậm',7,`<circle cx="24" cy="27" r="17" fill="#fff" ${O}/><path d="M24 17V27L31 31M18 5H30M24 5V10" fill="none" ${O}/>`],
shd:['护盾','Khiên','Đỡ một lần ăn sai',-1,`<path d="M24 5L41 11V24Q40 37 24 44 8 37 7 24V11Z" fill="#62b6e8" ${O}/><path d="M16 24L22 30 33 18" ${w4}/>`],
x2:['双倍','Nhân đôi','Điểm gấp đôi',8,`<path d="M24 3L30 10 39 9 39 18 46 24 39 30 39 39 30 38 24 45 18 38 9 39 9 30 2 24 9 18 9 9 18 10Z" fill="#ffcf4a" ${O}/><path d="M14 19L22 30M22 19L14 30M27 21Q28 17 32 18 36 20 33 24L27 30H35" fill="none" ${O}/>`],
eye:['火眼金睛','Mắt thần','Soi bánh đúng',7,`<path d="M3 24Q13 9 24 9T45 24Q35 39 24 39T3 24Z" fill="#fff" ${O}/><circle cx="24" cy="24" r="10" fill="#ff9f43" ${O}/><circle cx="24" cy="24" r="4" fill="#7a4a26"/><circle cx="28" cy="20" r="2.500" fill="#fff"/>`],
wind:['大风','Gió lớn','Thổi bay bánh sai',0,`<path d="M4 17H28Q36 17 35 10 32 4 26 8M4 25H38Q46 26 44 34 39 40 34 34M4 33H22Q29 34 27 41 23 45 18 41" fill="none" stroke="#4fa5da" stroke-width="5" stroke-linecap="round"/>`],
time:['加时','Thêm giờ','Cộng thêm 8 giây',0,`<circle cx="22" cy="26" r="17" fill="#a9e07f" ${O}/><path d="M22 17V35M13 26H31" ${w4} stroke-width="5"/><path d="M16 5H28M22 5V9" ${O}/>`],
big:['变大','Khổng lồ','Gấu to, dễ đớp',7,`<circle cx="24" cy="24" r="20" fill="#d3c0ff" ${O}/><path d="M24 35V14M15 22L24 13 33 22" ${w4} stroke-width="6"/>`],
rain:['美食雨','Mưa bánh','Toàn bánh đúng',5,`<path d="M10 24Q2 23 4 15 7 9 14 11 18 3 27 6 34 6 35 13 44 13 43 21 41 25 36 24Z" fill="#fff" ${O}/><circle cx="13" cy="33" r="5" fill="#ffb3c4" ${O}/><circle cx="25" cy="39" r="5" fill="#ffe07a" ${O}/><circle cx="37" cy="32" r="5" fill="#a9e07f" ${O}/>`],
pin:['拼音','Hiện pinyin','Thêm pinyin',8,`<rect x="5" y="9" width="38" height="30" rx="7" fill="#fff" ${O}/><path d="M12 31Q11 22 18 22 24 23 23 31M23 21V32M14 15L20 13" fill="none" ${O}/><path d="M30 31V22M30 24Q33 20 36 24V31" fill="none" ${O}/>`],
two:['分身','Phân thân','Gấu nhỏ đi cùng, ăn phụ',9,`<g transform="translate(-3 6) scale(.72)"><circle cx="11" cy="11" r="7" fill="#33272a"/><circle cx="37" cy="11" r="7" fill="#33272a"/><circle cx="24" cy="25" r="17" fill="#fff" stroke="#33272a" stroke-width="3.500"/><ellipse cx="17" cy="24" rx="4.500" ry="6" fill="#33272a"/><ellipse cx="31" cy="24" rx="4.500" ry="6" fill="#33272a"/></g><g transform="translate(23 21) scale(.5)"><circle cx="11" cy="11" r="7" fill="#33272a"/><circle cx="37" cy="11" r="7" fill="#33272a"/><circle cx="24" cy="25" r="17" fill="#fff" stroke="#33272a" stroke-width="4"/><ellipse cx="17" cy="24" rx="4.500" ry="6" fill="#33272a"/><ellipse cx="31" cy="24" rx="4.500" ry="6" fill="#33272a"/></g>`],
hot:['辣椒','Ớt cay','Bẫy! Gấu chạy chậm',4,`<path d="M31 11Q43 18 36 32 27 44 7 42 20 37 21 24 21 12 31 11Z" fill="#f2503f" ${O}/><path d="M30 12Q29 6 36 4M24 14Q30 7 37 14" fill="none" stroke="#5fa835" stroke-width="5" stroke-linecap="round"/><path d="M31 19Q34 25 29 32" ${w4}/>`]};
const PWI=k=>sv(48,48,SPL[k][4]);
/* bánh nướng viền hoa, giữa nhạt để chữ dễ đọc; màu ngẫu nhiên, không gợi ý đúng sai */
const CK=[['#ffc27d','#e58a3a'],['#ffb3c4','#e5728e'],['#a9e07f','#6cb443'],['#ffe07a','#e0a92a'],['#a0dbfa','#4fa5da'],['#d3c0ff','#9a7be0']];
const cake=c=>{let d='';for(let i=0;i<12;i++){const a=i*Math.PI/6,b=a+Math.PI/12,e=a+Math.PI/6,p=(t,x,y)=>`${(50+Math.cos(t)*x).toFixed(1)} ${(43+Math.sin(t)*y).toFixed(1)}`;d+=(i?'':`M${p(a,42,34)}`)+`Q${p(b,55,46)} ${p(e,42,34)}`}return sv(100,87,`<path d="${d}Z" fill="${c[1]}" transform="translate(0 5)" stroke="${c[1]}" stroke-width="4"/><path d="${d}Z" fill="${c[0]}" stroke="${c[1]}" stroke-width="3.500" stroke-linejoin="round"/><ellipse cx="50" cy="43" rx="38" ry="28.500" fill="#fffdf6"/><path d="M19 27Q25 17 38 14" stroke="#fff" stroke-width="4.500" stroke-linecap="round" fill="none" opacity=".85"/>`)};
/* thêm các loại kẹo: kẹo gói, kẹo mút, bánh vòng, macaron, kẹo dẻo. Kiểu và màu ngẫu nhiên, không gợi ý đúng sai */
const plate=(rx=37,ry=27)=>`<ellipse cx="50" cy="43" rx="${rx}" ry="${ry}" fill="#fffdf6"/>`,shine='<path d="M20 27Q26 17 39 14" stroke="#fff" stroke-width="4.500" stroke-linecap="round" fill="none" opacity=".85"/>',RIM=c=>`stroke="${c[1]}" stroke-width="3.500" stroke-linejoin="round" stroke-linecap="round"`;
const wing=(c,m)=>`<g ${m?'transform="translate(100 0) scale(-1 1)"':''}><path d="M14 43L-9 22Q-4 31-10 36-3 42-11 50-4 55-9 65Z" fill="${c[0]}" ${RIM(c)}/><path d="M9 43L-4 34M9 44L-3 53" ${RIM(c)} stroke-width="2.400" fill="none"/></g>`;
const SWEET=[cake,cake,
c=>sv(100,87,`${wing(c)}${wing(c,1)}<ellipse cx="50" cy="46" rx="43" ry="35" fill="${c[1]}"/><ellipse cx="50" cy="43" rx="42" ry="34" fill="${c[0]}" ${RIM(c)}/><path d="M24 17Q14 42 24 69M76 17Q86 42 76 69" stroke="#fff" stroke-width="5" fill="none" opacity=".75"/>${plate(37,29)}${shine}`),
c=>{let g='';for(let i=0;i<8;i++){const a=i*Math.PI/4,x=t=>(50+Math.cos(t)*44).toFixed(1),y=t=>(42+Math.sin(t)*38).toFixed(1);if(i%2)g+=`<path d="M50 42L${x(a)} ${y(a)}A44 38 0 0 1 ${x(a+Math.PI/4)} ${y(a+Math.PI/4)}Z" fill="#fff" opacity=".8"/>`}return sv(100,87,`<path d="M50 74V112" stroke="#fff" stroke-width="8" stroke-linecap="round"/><path d="M50 74V112" stroke="#d9b98f" stroke-width="8" stroke-dasharray="4 7" opacity=".7"/><ellipse cx="50" cy="45" rx="44" ry="38" fill="${c[1]}"/><ellipse cx="50" cy="42" rx="44" ry="38" fill="${c[0]}"/>${g}<ellipse cx="50" cy="42" rx="44" ry="38" fill="none" ${RIM(c)}/>${plate(37,30)}<path d="M50 84L36 77V92ZM50 84L64 77V92Z" fill="${c[1]}"/><circle cx="50" cy="84.500" r="4" fill="${c[0]}" stroke="${c[1]}" stroke-width="2"/>`)},
c=>{const S=['#ff6fb5','#ffe14d','#5fd4ee','#8fdc6c','#fff'],P=[[12,38,30],[17,58,-40],[31,72,15],[52,76,80],[70,71,-20],[84,58,50],[88,38,10],[79,20,-50],[62,11,20],[40,11,70],[21,23,-15]];return sv(100,87,`<ellipse cx="50" cy="46" rx="46" ry="38" fill="#e0a25a" stroke="#b9772f" stroke-width="3"/><path d="M50 6C74 6 94 20 94 41 94 50 89 53 85 60 80 57 77 72 69 71 61 70 60 79 50 78 41 77 38 70 30 72 22 73 20 60 13 60 8 55 6 50 6 41 6 20 26 6 50 6Z" fill="${c[0]}" ${RIM(c)}/>${P.map((p,i)=>`<path d="M-3.500 0H3.500" transform="translate(${p[0]} ${p[1]}) rotate(${p[2]})" stroke="${S[i%5]}" stroke-width="3.600" stroke-linecap="round"/>`).join('')}${plate(38,29)}`)},
c=>sv(100,87,`<path d="M7 60H93Q93 82 50 82T7 60Z" fill="${c[0]}" ${RIM(c)}/><path d="M7 27Q8 3 50 3T93 27Z" fill="${c[0]}" ${RIM(c)}/><path d="M5 27Q11 33 17 28 24 34 30 28 37 34 43 28 50 34 57 28 63 34 70 28 76 34 83 28 90 33 95 27M5 60Q11 54 17 59 24 53 30 59 37 53 43 59 50 53 57 59 63 53 70 59 76 53 83 59 90 54 95 60" fill="none" ${RIM(c)} stroke-width="5"/><rect x="5" y="24" width="90" height="39" rx="15" fill="#fffdf6"/><path d="M24 14Q34 9 46 8" stroke="#fff" stroke-width="4.500" stroke-linecap="round" fill="none" opacity=".85"/>`),
c=>sv(100,87,`<rect x="6" y="10" width="88" height="74" rx="25" fill="${c[1]}"/><rect x="6" y="5" width="88" height="74" rx="25" fill="${c[0]}" ${RIM(c)}/>${plate(39,30)}<path d="M17 28Q17 15 31 14" stroke="#fff" stroke-width="5.500" stroke-linecap="round" fill="none" opacity=".9"/><path d="M12 62h.1M22 71h.1M79 71h.1M88 61h.1M85 19h.1M75 12h.1" stroke="#fff" stroke-width="4.500" stroke-linecap="round" opacity=".9"/>`)];
/* đồ đang mặc: S.hat, S.face, S.neck, S.seat */
const SLOT={head:'hat',face:'face',neck:'neck',seat:'seat'},wear=k=>{const v=SHOP[k][S[SLOT[k]]];return v?v[4]:''};
/* ---------- gấu trúc ----------
   Dựng từ hình số 11 của game: tách thân và đầu, vẽ lại mắt, miệng để cử động được.
   Miệng, mắt, đầu tính theo từng khung hình: o = độ há miệng (0 tới 1). */
const D='#281e1d';let PT=null;const mkPT=()=>PT=(()=>{const d=document.createElement('div');d.innerHTML=PANDA[11];const e=[...d.querySelectorAll('path,ellipse,circle')],st=d.querySelector('style').outerHTML,g=a=>a.map(i=>e[i].outerHTML).join('');return{st,body:g([0,1,2,3,4,5,6,7,8,9,10,11,12,29]),line:e[30].outerHTML,ears:g([13,14]),face:e[15].outerHTML,shade:e[16].outerHTML,pat:g([17,21]),nose:e[28].outerHTML}})();let pid=0;
const EX=[122,318],EY=246;
function panda(){const id='pc'+(++pid);return `<svg class="pd" viewBox="0 0 458 600" aria-hidden="true">${PT.st}<defs><clipPath id="${id}"><rect x="-20" y="404" width="520" height="220"/></clipPath><clipPath id="${id}m"><path d="M-104-34Q-92-76 0-78T104-34Q108 74 0 78T-104-34Z"/></clipPath></defs>
${S.hsk>3&&!S.seat?'<ellipse cx="229" cy="592" rx="224" ry="22" fill="#2a1410" opacity=".28"/>':''}<g class="bd"><g stroke="${D}" stroke-width="14" stroke-linejoin="round">${PT.body.slice(0,PT.body.indexOf('>')+1)}</path></g>${PT.body}<g clip-path="url(#${id})">${PT.line}</g>${wear('neck')}</g>
<g class="hd"><g stroke="${D}" stroke-width="17" stroke-linejoin="round">${PT.ears}${PT.face}</g>${PT.ears}${PT.face}${PT.shade}${PT.pat}
<g class="e0">${EX.map(x=>`<circle cx="${x}" cy="${EY}" r="31" fill="#fff"/><g class="pu"><circle cx="${x}" cy="${EY}" r="23" fill="${D}"/><circle cx="${x+8}" cy="${EY-9}" r="8" fill="#fff"/><circle cx="${x-8}" cy="${EY+8}" r="4" fill="#fff"/></g>`).join('')}</g>
<g class="e1" display="none" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round"><path d="M${EX[0]-27} ${EY+9}Q${EX[0]} ${EY-29} ${EX[0]+27} ${EY+9}"/><path d="M${EX[1]-27} ${EY+9}Q${EX[1]} ${EY-29} ${EX[1]+27} ${EY+9}"/></g><g class="e2" display="none" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"><path d="M${EX[0]-22} ${EY-20}L${EX[0]+20} ${EY} ${EX[0]-22} ${EY+20}"/><path d="M${EX[1]+22} ${EY-20}L${EX[1]-20} ${EY} ${EX[1]+22} ${EY+20}"/></g>
<ellipse cx="72" cy="322" rx="27" ry="16" fill="#ff9fb0" opacity=".8"/><ellipse cx="372" cy="322" rx="27" ry="16" fill="#ff9fb0" opacity=".8"/><g class="ns">${PT.nose}</g>
${wear('face')}<path class="m0" d="M172 298Q174 326 194 322 208 319 209 302 211 319 226 322 246 326 248 298" fill="none" stroke="${D}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path class="m2" display="none" d="M168 326Q184 300 200 318 214 334 230 314 242 302 254 322" fill="none" stroke="${D}" stroke-width="10" stroke-linecap="round"/>
<g class="m1" display="none"><path d="M-104-34Q-92-76 0-78T104-34Q108 74 0 78T-104-34Z" fill="#b23440" stroke="${D}" stroke-width="11" stroke-linejoin="round"/><g clip-path="url(#${id}m)"><path d="M-104-34Q-92-76 0-78T104-34Q60-52 0-52T-104-34Z" fill="#7d1f2c"/><ellipse cy="74" rx="66" ry="42" fill="#ff8d8a"/><g class="bt"></g></g></g>
<g transform="translate(-66 -22) scale(3)">${wear('head')}</g></g></svg>`}
/* một bộ điều khiển cho mỗi hình trên màn */
function rig(svg){const q=c=>svg.querySelector('.'+c),E={hd:q('hd'),bd:q('bd'),e0:q('e0'),e1:q('e1'),e2:q('e2'),pu:[...svg.querySelectorAll('.pu')],ns:q('ns'),m0:q('m0'),m1:q('m1'),m2:q('m2'),bt:q('bt')},on=(e,v)=>{if(e._v!==v){e._v=v;e.setAttribute('display',v?'inline':'none')}};
 const r={o:0,to:0,hold:0,joy:0,sad:0,side:1,rot:0,vr:0,sq:0,vs:0,look:0,t:Math.random()*9,
 bite(col){r.hold=.15;r.to=1;r.o=Math.max(r.o,.8);r.vs+=3.2;r.side=-r.side;r.sad=0;/* vụn bánh trong miệng */E.bt.innerHTML=[...Array(9)].map(()=>`<circle cx="${Math.random()*150-75}" cy="${Math.random()*100-55}" r="${7+Math.random()*9}" fill="${rnd(['#fffaf0','#fffaf0','#ffe3a8',col||'#ffc83d'])}"/>`).join('')},
 step(dt){r.t+=dt;if(r.hold>0){r.hold-=dt;if(r.hold<=0){r.to=0;r.joy=.42;r.vr+=r.side*95;r.vs-=2.5}}else if(r.joy>0)r.joy-=dt;if(r.sad>0)r.sad-=dt;
  /* há nhanh, ngậm nhanh; đầu nảy như lò xo */r.o+=(r.to-r.o)*Math.min(1,dt*(r.to>r.o?30:24));const tr=r.side*(6+4*r.o)+Math.sin(r.t*2.2)*1.6,h=Math.min(dt,.033);r.vr+=((tr-r.rot)*260-r.vr*15)*h;r.rot+=r.vr*h;r.vs+=((r.o*.13-r.sq)*420-r.vs*17)*h;r.sq+=r.vs*h;
  const o=r.o,big=o>.12,shake=r.sad>0?Math.sin(r.t*60)*8*Math.min(1,r.sad*2):0,br=Math.sin(r.t*3.1)*.008;
  E.hd.setAttribute('transform',`translate(${229+shake} ${392-o*20}) rotate(${r.rot.toFixed(2)}) scale(${(1-r.sq*.35).toFixed(3)} ${(1+r.sq+br).toFixed(3)}) translate(-229 -392)`);E.bd.setAttribute('transform',`translate(229 594) scale(${(1+r.sq*.25).toFixed(3)} ${(1-r.sq*.3+br).toFixed(3)}) translate(-229 -594)`);
  const sd=r.sad>0,bl=(r.t%3.4)<.12;on(E.e2,sd);on(E.e1,!sd&&(o>.4||r.joy>0||bl));on(E.e0,!sd&&!(o>.4||r.joy>0||bl));E.pu.forEach(p=>p.setAttribute('transform',`translate(${(r.look*7).toFixed(1)} ${r.up?-7:0})`));
  E.ns.setAttribute('transform',`translate(0 ${-34*o})`);on(E.m1,big);on(E.m0,!big&&!sd);on(E.m2,!big&&sd);if(big)E.m1.setAttribute('transform',`translate(208 ${(322-6*o).toFixed(1)}) scale(${(.2+1.02*o).toFixed(3)} ${(.12+.94*o).toFixed(3)})`);on(E.bt,r.hold>0||o>.2&&r.joy>0)}};return r}
/* nền: đúng ảnh nền từng cấp HSK ở mục Ôn theo giáo trình. Gấu trúc ngồi lá sen ở cảnh nước, cưỡi mây ở HSK2, ngồi đất ở HSK4, 5 */
const BGF=h=>h===2?CF.assets+'bg8':h===5?CF.assets+'bg5':CF.dir+'s'+h;
/* ảnh nền: tải và giải mã xong mới thay, trong lúc chờ giữ nền cũ */
const bgf=h=>BGF(h)+(innerWidth/innerHeight<=.8?'-m':'')+'.webp',IMG={},img=u=>IMG[u]||(IMG[u]=new Promise(ok=>{const i=new Image();i.onload=()=>(i.decode?i.decode():Promise.resolve()).then(()=>ok(i),()=>ok(i));i.onerror=()=>{delete IMG[u];ok()};i.src=u}));
function drawBg(){CF.tint&&CF.tint(S.hsk);const f=bgf(S.hsk),b=$('#bg');if(b._f===f)return;b._f=f;const set=()=>{if(b._f===f)b.style.backgroundImage=`url(${f})`};IMG[f]&&IMG[f].ok?set():img(f).then(()=>{if(IMG[f])IMG[f].ok=1;set()})}
const seat=()=>{const g=S.seat&&SHOP.seat[S.seat]?SHOP.seat[S.seat][4]:S.hsk===2?SHOP.base.cloud:S.hsk===1?SHOP.base.leaf:S.hsk===3?SHOP.base.raft:'';return g?`<svg class="seat" viewBox="0 0 458 120" aria-hidden="true">${g}</svg>`:''};

/* ---------- từ vựng ---------- */
/* các dạng đề: k mã, t tên, d mô tả, z chữ Hán, a loại câu ghi lên máy chủ */
const NAMES=[{k:'tron',t:'Trộn',z:'综合',d:'Đủ mọi kiểu đề',i:sv(48,48,`<path d="M5 14H13Q20 14 24 24T35 34H42M5 34H13Q20 34 24 24T35 14H42M37 8L43 14 37 20M37 28L43 34 37 40" fill="none" ${O} stroke-width="5"/>`)},
{k:'nhom',t:'Nhóm từ',z:'分类',a:'mean',d:'Ăn từ cùng nhóm',i:sv(48,48,`<rect x="5" y="5" width="17" height="17" rx="5" fill="#e8503f" ${O}/><rect x="26" y="5" width="17" height="17" rx="5" fill="#fff" ${O}/><rect x="5" y="26" width="17" height="17" rx="5" fill="#fff" ${O}/><rect x="26" y="26" width="17" height="17" rx="5" fill="#e8503f" ${O}/>`)},
{k:'nghe',t:'Nghe',z:'听力',a:'listen',d:'Ăn chữ vừa nghe',i:sv(48,48,`<path d="M7 29V24A17 17 0 0 1 41 24V29" fill="none" ${O}/><rect x="4" y="26" width="11" height="16" rx="5" fill="#e8503f" ${O}/><rect x="33" y="26" width="11" height="16" rx="5" fill="#e8503f" ${O}/>`)},
{k:'nghia',t:'Nghĩa',z:'词义',a:'rev',d:'Nghĩa ra chữ Hán',i:sv(48,48,`<path d="M24 12Q14 5 4 9V39Q14 35 24 42 34 35 44 39V9Q34 5 24 12Z" fill="#fff" ${O}/><path d="M24 12V42M11 18H17M11 26H17M31 18H37M31 26H37" ${O}/>`)},
{k:'pinyin',t:'Pinyin',z:'拼音',a:'py',d:'Pinyin ra chữ Hán',i:sv(48,48,SPL.pin[4])},
{k:'thanh',t:'Thanh điệu',z:'声调',a:'tone',d:'Ăn chữ đúng thanh',i:sv(48,48,`<rect x="4" y="6" width="40" height="36" rx="9" fill="#fff" ${O}/><path d="M11 15H21M28 20L36 13M11 26L16 32 21 26M28 27L36 34" fill="none" stroke="#f2604f" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`)},
{k:'trai',t:'Trái nghĩa',z:'反义词',a:'mean',d:'Ăn từ ngược lại',i:sv(48,48,`<path d="M4 17H36M29 8L38 17 29 26" fill="none" stroke="#4fa5da" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M44 32H12M19 23L10 32 19 41" fill="none" stroke="#f2604f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`)},
{k:'luong',t:'Lượng từ',z:'量词',a:'fill',d:'一 ? 书',i:sv(48,48,`<rect x="6" y="28" width="36" height="12" rx="3" fill="#8fd3f5" ${O}/><rect x="9" y="17" width="32" height="11" rx="3" fill="#ffcf4a" ${O}/><rect x="6" y="7" width="33" height="10" rx="3" fill="#ff9fb8" ${O}/>`)},
{k:'dien',t:'Điền từ',z:'填空',a:'fill',d:'Ăn từ còn thiếu',i:sv(48,48,`<rect x="4" y="9" width="40" height="30" rx="7" fill="#fff" ${O}/><path d="M11 19H19M29 19H37M11 30H37" ${O} fill="none"/><rect x="20" y="13" width="9" height="11" rx="2" fill="#ffcf4a" ${O}/>`)},
{k:'ghep',t:'Ghép câu',z:'造句',a:'order',d:'Ăn đúng thứ tự',i:sv(48,48,`<path d="M4 15H20V11Q20 6 25 6T30 11V15H44V42H4Z" fill="#a9e07f" ${O}/><path d="M12 24V34M24 24V34M36 24V34" ${w4}/>`)},
{k:'on',t:'Từ hay nhầm',z:'错词',a:'mean',d:'',i:sv(48,48,`<path d="M41 24A17 17 0 1 1 35 11" fill="none" ${O} stroke-width="5"/><path d="M36 2V13H25" fill="none" ${O} stroke-width="5"/>`)}];
const all=h=>MEO[h].flatMap(g=>g.w),WL={},wl=h=>WL[h]||(WL[h]=[...all(h),...ANVQ[h].W.map(w=>({h:w[0],p:w[1],v:w[2]}))]),find=x=>{for(const h of[S.hsk,1,2,3,4,5]){const w=wl(h).find(w=>w.h===x);if(w)return w}};
const near=(a,b)=>a.h!==b.h&&(a.v===b.v||a.v.includes(b.v)||b.v.includes(a.v)||a.p===b.p);
const rvL=()=>Object.keys(S.rv).filter(h=>S.rv[h].k==S.hsk&&find(h));
const miss=w=>{if(!find(w.h))return;const o=S.rv[w.h]||(S.rv[w.h]={n:0,r:0,k:S.hsk});o.n++;o.r=0;save()},learn=w=>{const o=S.rv[w.h];if(!o)return;if(++o.r>=2)delete S.rv[w.h];save()};
/* Mỗi đề là một đối tượng:
   m dạng · multi nhiều đáp án (ăn đủ need miếng thì đổi đề) · good(w) đúng hay sai · mk(ok,on) lấy một bánh · html đề bài
   sayIt đọc khi ra đề · ans đáp án để ôn lại · step() khi ăn đúng, trả về true nếu xong đề */
const Z=(t,c='')=>`<span class="zh ${c}">${t}</span>`,sz3=n=>n>19?'s':n>11?'m':'';
const pick=(L,on,bad)=>rnd(L.filter(x=>!on.has(x.h)&&!(bad&&bad(x))))||rnd(L);
const single=(m,w,P,html,o={})=>Object.assign({m,ans:w,html,good:x=>x.h===w.h,mk:(ok,on)=>{if(ok)return w;const Q=P.filter(x=>x.h!==w.h&&!on.has(x.h)&&!near(x,w)),sm=Q.filter(x=>x.g&&x.g===w.g||[...x.h].some(c=>w.h.includes(c)));return sm.length&&Math.random()<.45?rnd(sm):rnd(Q)}},o);
const fresh=(L,k)=>{let c=L.filter(x=>!G.seen.has(k(x)));if(!c.length){L.forEach(x=>G.seen.delete(k(x)));c=L}const x=rnd(c);G.seen.add(k(x));return x};
const MK={
nhom(){const g=fresh(MEO[S.hsk],g=>'g'+g.z),P=all(S.hsk);return{m:'nhom',multi:1,need:G.m==='nhom'?9:4,ban:`${Z(g.z)}<small>Ăn từ chỉ ${esc(g.v)}</small>`,sayIt:g.z,html:`<small>Ăn các từ chỉ</small><b>${Z(g.z)} ${esc(g.v)}</b>`,good:w=>w.g===g.z,mk:(ok,on)=>pick(P.filter(x=>(x.g===g.z)===ok),on)}},
thanh(){const t=fresh([1,2,3,4],t=>'t'+t),P=ANVQ[S.hsk].T.map(x=>({h:x[0],p:x[1],t:x[2],v:'thanh '+x[2]})),N=['','ā','á','ǎ','à'][t];return{m:'thanh',multi:1,need:G.m==='thanh'?6:3,ban:`Thanh ${t} · ${N}<small>Chỉ ăn chữ có thanh ${t}</small>`,html:`<small>Ăn các chữ có</small><b>Thanh ${t} <span style="color:#ff8a2b">${N}</span></b>`,good:w=>w.t===t,mk:(ok,on)=>pick(P.filter(x=>(x.t===t)===ok),on)}},
nghe(){const P=wl(S.hsk),w=fresh(P,x=>x.h);return single('nghe',w,P,'<small>Ăn chữ bạn nghe được</small><b>Loa tự đọc lại</b>',{sayIt:w.h,spk:1})},
nghia(){const P=wl(S.hsk),w=fresh(P,x=>x.h);return single('nghia',w,P,`<small>Ăn chữ có nghĩa là</small><b class="${sz3(w.v.length)}">${esc(w.v)}</b>`)},
pinyin(){const P=wl(S.hsk),w=fresh(P,x=>x.h);return single('pinyin',w,P,`<small>Ăn chữ đọc là</small><b>${esc(w.p)}</b>`)},
on(){const w=fresh(G.pool,x=>x.h),P=[...G.pool,...wl(S.hsk)],r=Math.random();return r<.34?single('on',w,P,'<small>Ăn chữ bạn nghe được</small><b>Loa tự đọc lại</b>',{sayIt:w.h,spk:1}):r<.78?single('on',w,P,`<small>Ăn chữ có nghĩa là</small><b class="${sz3(w.v.length)}">${esc(w.v)}</b>`):single('on',w,P,`<small>Ăn chữ đọc là</small><b>${esc(w.p)}</b>`)},
trai(){const L=ANVQ[S.hsk].A.flatMap(p=>[[p[0],p[1]],[p[1],p[0]]]).map(p=>p.map(x=>({h:x[0],p:x[1],v:x[2]}))),[a,b]=fresh(L,x=>'a'+x[0].h),P=L.map(x=>x[0]).filter(x=>x.h!==a.h);return single('trai',b,P,`<small>Ăn từ trái nghĩa với</small><b>${Z(a.h)} ${esc(a.v)}</b>`,{sayIt:a.h})},
luong(){const M=ANVQ[S.hsk].M,n=fresh(M,x=>'m'+x[0]),a=n[2][0],P=[...new Set(M.map(x=>x[2][0]))].filter(x=>!n[2].includes(x)).map(h=>({h}));return{m:'luong',ans:{h:'一'+a+n[0],v:n[1],p:''},say:'一'+a+n[0],html:`<small>${esc(n[1])}</small><b>${Z('一')}${Z('?','bl')}${Z(n[0])}</b>`,good:w=>w.h===a,mk:(ok,on)=>ok?{h:a}:pick(P,on)}},
dien(){const f=fresh(ANVQ[S.hsk].F,x=>'f'+x[0]+x[1]),P=f[4].map(h=>({h})),n=[...f[0]+f[1]+f[2]].length;return{m:'dien',ans:{h:f[0]+f[1]+f[2],v:f[3],p:''},html:`<small>${esc(f[3])}</small><b class="${sz3(n+4)}">${Z(f[0])}${Z('?','bl')}${Z(f[2])}</b>`,good:w=>w.h===f[1],mk:(ok,on)=>ok?{h:f[1]}:pick(P,on)}},
ghep(){const o=fresh(ANVQ[S.hsk].O,x=>'o'+x[0].join('')),T=o[0];let k=0;const X=shuf(ANVQ[S.hsk].O.filter(x=>x!==o)).slice(0,3).flatMap(x=>x[0]).filter(x=>!T.includes(x)).slice(0,3).map(h=>({h})),q={m:'ghep',ans:{h:T.join('')+'。',v:o[1],p:''},good:w=>w.h===T[k],mk:(ok,on)=>ok?{h:T[k]}:pick([...T.slice(k+1).map(h=>({h})),...X],on),step(){k++;q.html=H();return k>=T.length}};const H=()=>`<small>${esc(o[1])}</small><b class="${sz3([...T.join('')].length+T.length+4)}">${T.map((t,i)=>i<k?Z(t,'bl ok'):Z(i===k?'?':'&nbsp;','bl')).join('')}</b>`;q.html=H();return q}};

/* ---------- màn chính ---------- */
let mr=null,ml=0;function mloop(){cancelAnimationFrame(ml);let l=performance.now();const f=n=>{if(G||!mr)return;ml=requestAnimationFrame(f);mr.step(Math.min(.05,(n-l)/1000));l=n};ml=requestAnimationFrame(f)}
const show=id=>$$('.scr').forEach(s=>s.classList.toggle('on',s.id===id)),snd=()=>$$('.snd').forEach(b=>b.innerHTML=CF.muted()?MUT:SPK);
function menu(){if(G)quit();G=null;cancelAnimationFrame(raf);ov('');drawBg();show('menu');snd();$('#menu .coin').innerHTML=COIN+S.coin;$('#mcat').innerHTML=seat()+panda();mr=rig($('#mcat .pd'));mloop();vload(S.hsk);
 $('#hs').innerHTML=[1,2,3,4,5].map(h=>`<button data-h="${h}" class="${h===S.hsk?'on':''}" aria-pressed="${h===S.hsk}"><img src="${CF.dir}t${h}.webp" alt="">HSK${h}</button>`).join('');const b=S.best['tron'+S.hsk];$('#md').innerHTML=`<div class="rw2"><button class="b w" id="bt">${NAMES[1].i}Chọn dạng đề</button><button class="b w" id="bs">${PWI('eye')}Phép thuật</button></div><button class="b" data-m="0">${PLAY}Chơi</button><p>${b?`Kỷ lục HSK${S.hsk}: ${b} điểm`:'Kéo gấu trúc sang hai bên, chỉ ăn từ đúng đề'}</p>`;
 $$('#hs button').forEach(b=>b.onclick=()=>{FX.tap();S.hsk=+b.dataset.h;save();menu()});$('#md [data-m]').onclick=()=>{ac();FX.tap();start(0)};$('#bt').onclick=()=>{FX.tap();types()};$('#bs').onclick=()=>{FX.tap();spells()}}
function types(){const n=rvL().length;ov(`<div class="shd"><h2>Chọn dạng đề</h2><span class="hk">HSK${S.hsk}</span></div><div class="tg">${NAMES.map((m,i)=>`<button data-m="${i}">${m.i}<b>${m.t}</b><span>${m.k==='on'?(n?n+' từ chờ ôn':'Gom từ ăn nhầm'):m.d}${S.best[m.k+S.hsk]?` <em>${S.best[m.k+S.hsk]}đ</em>`:''}</span></button>`).join('')}</div><button class="b w" id="cx">Đóng</button>`);$('.bx').classList.add('wide');$$('.tg button').forEach(b=>b.onclick=()=>{ac();FX.tap();ov('');start(+b.dataset.m)});$('#cx').onclick=()=>{FX.tap();ov('')}}
function spells(){ov(`<h2>Phép thuật ${Z('魔法')}</h2><div class="tg">${Object.entries(SPL).map(([k,v])=>`<div>${PWI(k)}<b>${Z(v[0])} ${v[1]}</b><span>${v[2]}${v[3]>0?` · ${v[3]}s`:''}</span></div>`).join('')}</div><button class="b" id="cx">${CHK}Đã hiểu</button>`);$('.bx').classList.add('wide');$('#cx').onclick=()=>{FX.tap();ov('')}}
function ov(h){const o=$('#ov');o.firstChild.className='bx';o.classList.toggle('on',!!h);if(h)o.firstChild.innerHTML=h}

/* ---------- ván chơi ---------- */
let G=null,raf=0;const DUR=60,TH=[60,140,240],POOL=['nhom','nghe','nghia','pinyin','thanh','trai','luong','dien','ghep'];
function start(m){const M=NAMES[m];jn=0;let pool=[],fake=0;if(M.k==='on'){pool=rvL().map(find);if(pool.length<6){fake=1;pool=[...pool,...shuf(all(S.hsk).filter(w=>!pool.includes(w))).slice(0,8-pool.length)]}}
 G={m:M.k,mi:m,t:DUR,sc:0,cb:0,mx:0,ok:0,no:0,coin:0,it:[],x:innerWidth/2,tx:innerWidth/2,sp:.2,ln:-1,pool,pw:{},pn:6,bad:new Map(),seen:new Set(),ty:[],tn:0,ph:'go',wait:1.6,gr:0,since:0,run:0,dry:0,bk:1,t0:Date.now(),last:performance.now()};
 drawBg();show('play');sz();$('#fd').className='';$('#fd').innerHTML=`<div id="cat">${seat()}${panda()}</div>`;$('.pb').innerHTML='<i></i>'+TH.map(t=>PIC.replace('<svg',`<svg style="left:${t/TH[2]*100}%"`)).join('');G.r=rig($('#cat .pd'));vload(S.hsk);next(1);hud();
 ban(G.Q.multi?G.Q.ban:M.k==='tron'?'Sẵn sàng<small>Đề đổi liên tục, đọc kỹ nha</small>':M.k==='on'?`Từ hay nhầm<small>${fake?'Chưa đủ từ nhầm, mình thêm vài từ cùng cấp':'Ăn đúng 2 lần là thuộc'}</small>`:`${Z(M.z)}<small>${M.d}</small>`,1500);
 cancelAnimationFrame(raf);raf=requestAnimationFrame(loop)}
function ban(h,ms){$$('.ba').forEach(x=>x.remove());const e=document.createElement('div');e.className='ba';e.innerHTML=h;$('#play').appendChild(e);setTimeout(()=>e.remove(),ms)}
/* đề tiếp theo. Chế độ trộn: mỗi dạng ra 2 câu rồi đổi dạng */
function next(first){let k=G.m;if(k==='tron'){if(!G.ty.length)G.ty=shuf(POOL);k=G.ty[0];if(++G.tn>=2||k==='nhom'||k==='thanh'||k==='ghep'){G.ty.shift();G.tn=0}}
 const old=G.Q;G.Q=MK[k]();G.cnt=0;G.rp=0;G.since=1;G.run=G.dry=0;G.gr=first?0:.7;const Q=G.Q;if(Q.sayIt)setTimeout(()=>{if(G&&G.Q===Q)ask()},first?900:old&&!old.multi?750:450);prompt();
 /* đổi sang đề nhiều đáp án: dọn bánh cũ để không bị phạt oan */
 if(!first&&(Q.multi||old&&old.multi)){clearIt();if(Q.multi){G.wait=1.1;ban(Q.ban,1200)}}}
/* đọc đề; câu nghe thì cứ 3,2 giây tự đọc lại một lần để không phải bấm loa */
const RPT=3.2,ask=()=>{const Q=G.Q;if(!Q.sayIt)return;say(Q.sayIt);G.rp=RPT;const b=$('#rp');if(b)b.animate([{transform:'scale(1)'},{transform:'scale(1.18)'},{transform:'scale(1)'},{transform:'scale(1.12)'},{transform:'scale(1)'}],700)};
const clearIt=()=>{G.it.forEach(i=>{if(!i.w)return;i.dead=1;i.e.classList.add('out');const e=i.e;setTimeout(()=>e.remove(),300)});G.it=G.it.filter(i=>!i.dead)};
function prompt(){const p=$('.pr'),Q=G.Q;p.innerHTML=(Q.spk?`<button class="sp2" id="rp" aria-label="Nghe lại">${SPK}</button>`:'')+`<div>${Q.html}</div><div class="tm" style="--p:${G.t/DUR*100}%"><span>${Math.ceil(G.t)}</span></div>`;p.classList.remove('pop');void p.offsetWidth;p.classList.add('pop');const r=$('#rp');if(r)r.onclick=ask}
const good=w=>G.Q.good(w),mult=()=>(G.cb>=10?3:G.cb>=5?2:1)*(G.pw.x2>0?2:1);
function hud(){$('.sc').textContent=G.sc;const T=TH;$('.pb i').style.width=Math.min(100,G.sc/T[2]*100)+'%';$$('.pb svg').forEach((s,i)=>{const on=G.sc>=T[i];if(on&&!s.classList.contains('on')&&G.sc)FX.pw();s.classList.toggle('on',on)});$('.cb').textContent=mult()>1?`×${mult()}`:'';$('.bf').innerHTML=Object.keys(G.pw).filter(k=>G.pw[k]>0).map(k=>`<div>${PWI(k)}${k==='shd'?SPL[k][1]:Math.ceil(G.pw[k])+'s'}</div>`).join('')}
function add(o){const W=innerWidth,fw=Math.min(W,620),n=Math.max(3,Math.min(6,Math.floor(fw/96))),L0=(W-fw)/2;let l;do l=Math.random()*n|0;while(l===G.ln);G.ln=l;const e=document.createElement('div');e.className='it';
 const ck=rnd(CK);o.col=ck[0];if(o.w){e.innerHTML=rnd(SWEET)(ck)+`<span class="n${Math.min(5,[...o.w.h].length)}">${o.w.h}${o.w.p?`<small>${esc(o.w.p)}</small>`:''}</span>`;if(G.Q.m==='nhom'&&S.hsk<3)e.classList.add('p')}else{e.innerHTML=o.pw?PWI(o.pw):COIN;e.className='it sp'+(o.pw==='hot'?' hot':'');if(o.c)e.style.setProperty('--x','1')}
 const it=Object.assign(o,{e,x:L0+fw*(l+.5)/n,y:o.y||$('.ph').offsetHeight+4});$('#fd').appendChild(e);G.it.push(it);return it}
function spell(){const Q=G.Q,no=new Set(Object.keys(G.pw).filter(k=>G.pw[k]>0));if(Q.m==='ghep')no.add('rain');if(['pinyin','thanh','luong','dien','ghep'].includes(Q.m))no.add('pin');if(G.pw.rain>0)no.add('hot');if(G.t>50)no.add('time');if(G.it.filter(i=>i.w&&!good(i.w)).length<2)no.add('wind');const k=Object.keys(SPL).filter(k=>!no.has(k)&&k!==G.lastP);return G.lastP=!no.has('hot')&&Math.random()<.14?'hot':rnd(k.filter(k=>k!=='hot'))}
function spawn(){const rain=G.pw.rain>0;if(!rain&&G.pn<=0&&G.t>5){G.pn=7+Math.random()*3;return add({pw:spell()})}if(!rain&&Math.random()<.07)return add({c:1});
 const Q=G.Q,on=new Set(G.it.filter(i=>i.w&&!i.dead).map(i=>i.w.h));let ok;
 if(rain)ok=true;else if(Q.multi){ok=G.run>=3?false:G.dry>=2?true:Math.random()<.5;if(ok){G.run++;G.dry=0}else{G.dry++;G.run=0}}
 else{ok=!G.it.some(i=>i.w&&!i.dead&&Q.good(i.w))&&(G.since>=1||Math.random()<.5);G.since=ok?0:G.since+1}
 add({w:Q.mk(ok,on)})}
function flo(h,x,y,bad){const e=document.createElement('div');e.className='fl'+(bad?' bad':'');e.innerHTML=h;e.style.left=Math.max(bad?110:60,Math.min(innerWidth-(bad?110:60),x))+'px';e.style.top=y+'px';$('#fd').appendChild(e);setTimeout(()=>e.remove(),bad?1900:950)}
function crumbs(x,y,c){for(let i=0;i<9;i++){const e=document.createElement('i');e.className='cr';e.style.cssText=`left:${x}px;top:${y}px;background:${c||rnd(CK)[0]};--x:${Math.random()*130-65}px;--y:${-20-Math.random()*70}px`;$('#fd').appendChild(e);setTimeout(()=>e.remove(),560)}}
const YUM=[['好吃！','#ffe14d'],['真香！','#7fe3f5'],['太棒了！','#ff9ed2']];let yn=0;
/* chữ khen lớn dần trên đầu gấu trúc như trong video */
function yum(p){const y=YUM[yn++%YUM.length],e=document.createElement('div');$$('.yu').forEach(x=>x.remove());e.className='yu';e.style.color=y[1];e.style.left=Math.max(76,Math.min(innerWidth-76,G.x))+'px';e.style.top=headY()-14+'px';e.innerHTML=`<span class="zh">${y[0]}</span> +${p}`;$('#fd').appendChild(e);setTimeout(()=>e.remove(),900)}
/* vụn bánh nhiều màu bắn ra rồi rơi */
const PC=[];function burst(x,y,col,n=16){for(let i=0;i<n;i++){const e=document.createElement('i');e.className='cr';const z=5+Math.random()*7;e.style.cssText=`width:${z}px;height:${z*(Math.random()<.5?.5:1)}px;background:${rnd(['#fff','#fff','#ffe14d','#5fd4ee','#ff6fb5',col])}`;$('#fd').appendChild(e);PC.push({e,x:x+Math.random()*30-15,y:y+Math.random()*16-8,vx:Math.random()*260-130,vy:-60-Math.random()*190,r:Math.random()*360,t:.75+Math.random()*.35})}}
function crumbs(dt){for(let i=PC.length-1;i>=0;i--){const p=PC[i];p.t-=dt;if(p.t<=0||!p.e.isConnected){p.e.remove();PC.splice(i,1);continue}p.vy+=430*dt;p.vx*=1-1.6*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.e.style.transform=`translate(${p.x}px,${p.y}px) rotate(${p.r+=200*dt}deg)`;p.e.style.opacity=Math.min(1,p.t*4)}}
/* bánh chạm đỉnh đầu: bị đớp vào miệng trong 0,09 giây, che trước mặt đúng như video */
function grab(i){i.g=.1;i.gx=i.x;i.gy=i.y;i.e.style.zIndex=6;const r=G.r;r.to=1;r.hold=.09+.16;r.side=i.x>G.x+4?1:i.x<G.x-4?-1:-r.side}
function right(i,x,y,my,small){const Q=G.Q;G.cb++;G.mx=Math.max(G.mx,G.cb);const p=10*mult();G.sc+=p;G.ok++;FX.ok();burst(x-PW*.06,my-PW*.08,i.col);small?flo('+'+p,x,y):yum(p);CF.ans&&CF.ans(true,Q,i.w);learn(i.w);
 if(Q.multi){say(i.w.h);if(++G.cnt>=Q.need&&!(G.pw.rain>0)&&G.t>6)next();return}
 if(Q.step){const done=Q.step();if(done){G.sc+=10;flo('Đủ câu +10',innerWidth/2,innerHeight*.36);say(Q.ans.h);next()}else{say(i.w.h);prompt();G.since=1;G.gr=.5}return}
 say(Q.say||i.w.h);if(G.pw.rain>0)G.held=1;else next()}
function eat(i){i.dead=1;i.e.remove();const x=G.x,y=headY()-10,r=G.r,my=mouth(),bx=x-PW*.06,by=my-PW*.08;if(i.c){G.coin++;FX.coin();r.bite('#ffc83d');burst(bx,by,'#ffc83d',7);flo('+1 xu',x,y);return}
 if(i.pw){cast(i.pw,x,y,bx,by);hud();return}
 if(good(i.w)){r.bite(i.col);right(i,x,y,my)}
 else if(G.gr>0){r.bite(i.col);burst(bx,by,i.col,8);flo('Đề vừa đổi, không tính',x,y)}
 else if(G.pw.shd>0){G.pw.shd=0;FX.tap();r.bite(i.col);flo('Khiên đỡ rồi',x,y)}
 else{const Q=G.Q,w=i.w;G.cb=0;G.no++;G.sc=Math.max(0,G.sc-5);FX.no();r.hold=0;r.to=0;r.joy=0;r.sad=.85;r.vs-=3;CF.ans&&CF.ans(false,Q,w);if(w.v&&w.p&&!w.t){G.bad.set(w.h,w);miss(w)}if(Q.ans){G.bad.set(Q.ans.h,Q.ans);miss(Q.ans)}
  flo(w.v?`−5<br>${Z(w.h)} là ${esc(w.v)}`:`−5<br>Chưa đúng chỗ này`,x,y-12,1);
  /* nhổ bánh ra */const e=i.e;$('#fd').appendChild(e);const d=x<innerWidth/2?1:-1;e.animate([{transform:`translate(${x}px,${my}px) scale(.45)`},{transform:`translate(${x+d*75}px,${my-95}px) scale(.8) rotate(${d*140}deg)`,offset:.45},{transform:`translate(${x+d*135}px,${my+40}px) scale(.8) rotate(${d*300}deg)`,opacity:0}],{duration:650,easing:'ease-out'}).onfinish=()=>e.remove();navigator.vibrate&&navigator.vibrate(60)}
 hud()}
/* ---------- phép ---------- */
function cast(k,x,y,bx,by){const v=SPL[k],r=G.r;flo(`${Z(v[0])} ${v[1]}`,x,y,k==='hot');if(k==='hot'){G.pw.hot=v[3];FX.no();r.bite('#f2503f');r.joy=0;$('#cat').classList.add('hot');burst(bx,by,'#ff7a3c',14);return}
 FX.pw();r.bite();burst(bx,by,'#62b6e8',12);if(v[3])G.pw[k]=v[3]<0?1:v[3];
 if(k==='time'){G.t=Math.min(DUR,G.t+8);const t=$('.tm');t&&t.animate([{transform:'scale(1)'},{transform:'scale(1.35)'},{transform:'scale(1)'}],450)}
 if(k==='wind'){const d=x<innerWidth/2?1:-1;for(const i of G.it)if(i.w&&i.g==null&&!good(i.w)){i.dead=1;const e=i.e;e.animate([{transform:`translate(${i.x}px,${i.y}px)`},{transform:`translate(${i.x+d*(innerWidth+120)}px,${i.y-70}px) rotate(${d*520}deg)`}],{duration:620,easing:'ease-in'}).onfinish=()=>e.remove()}}
 if(k==='pin')$('#fd').classList.add('pin');
 if(k==='rain')G.sp=.1;
 if(k==='two'&&!G.c2){const e=document.createElement('div');e.id='cl';e.innerHTML=panda();$('#fd').appendChild(e);G.c2={e,x:G.x,o:0,sd:G.x>innerWidth/2?-1:1,r:rig(e.querySelector('.pd'))}}}
/* hết giờ phép */
function wear0(k){if(k==='hot')$('#cat').classList.remove('hot');if(k==='pin')$('#fd').classList.remove('pin');if(k==='rain'){if(G.held){G.held=0;clearIt();next()}else if(G.Q.multi&&G.cnt>=G.Q.need)next()}if(k==='two'&&G.c2){const e=G.c2.e;G.c2=null;e.animate([{opacity:1},{opacity:0}],300).onfinish=()=>e.remove()}}
/* phân thân: đứng sát bên gấu chính và di chuyển y hệt theo ngón tay, thành một cặp hứng rộng gấp đôi.
   Luôn đứng về phía giữa màn hình nên không bị ra ngoài mép. Chỉ ăn bánh đúng, xu và phép tốt; bánh sai rơi xuyên qua, không bị trừ */
function twin(dt,n,L){const c=G.c2;if(!c)return;const W=innerWidth,r=c.r;if(c.sd>0&&G.x>W*.62)c.sd=-1;else if(c.sd<0&&G.x<W*.38)c.sd=1;
 c.o+=(c.sd*PW*.86-c.o)*Math.min(1,dt*9);c.x=Math.max(34,Math.min(W-34,G.x+c.o));const y0=floorY()-PWb*.86;let nr=0;
 for(const i of G.it){if(i.dead||i.g!=null||i.pw==='hot'||i.w&&!good(i.w))continue;const dx=Math.abs(i.x-c.x);if(dx>PWb*.42||Math.abs(i.x-G.x)<PW*.4)continue;const d=y0-i.y;if(d>0&&d<95)nr=1;if(d<=0&&d>-46){i.dead=1;i.e.remove();r.bite(i.col||'#ffc83d');const y=y0-14,my=floorY()-PWb*.42;
   if(i.w)right(i,c.x,y,my,1);else if(i.c){G.coin++;FX.coin();burst(c.x,my,'#ffc83d',7);flo('+1 xu',c.x,y)}else cast(i.pw,c.x,y,c.x,my);if(!G)return;hud();if(!G.c2)return}}
 if(r.hold<=0)r.to=nr?.4:0;r.step(dt);c.e.style.transform=`translate(${c.x}px,${floorY()+3}px)`}
let PW=140,PWb=140;function sz(){PWb=Math.max(96,Math.min(170,innerHeight*.205));PW=PWb*(G?G.bk:1);const p=$('#play').style;p.setProperty('--pw',PW+'px');p.setProperty('--pb',PWb+'px')}
const floorY=()=>innerHeight*FL+Math.min(34,innerHeight*.05),headY=()=>floorY()-PW*1.31*.95,mouth=()=>floorY()-PW*1.31*.46;
function loop(n){if(!G)return;raf=requestAnimationFrame(loop);const dt=Math.min(.05,(n-G.last)/1000);G.last=n;if(G.pause)return;const bt=G.pw.big>0?1.42:1;if(Math.abs(bt-G.bk)>.004){G.bk+=(bt-G.bk)*Math.min(1,dt*9);sz()}if(G.gr>0)G.gr-=dt;
 const ox=G.x;G.x+=(G.tx-G.x)*Math.min(1,dt*(G.pw.hot>0?2.4:17));const c=$('#cat');if(!c)return;const hy=headY(),my=mouth(),R=G.r,sl=G.pw.slow>0?.5:1,pr=1-G.t/DUR,v=(hy-110)/(4.6-Math.min(4,S.hsk-1)*.08-pr*1.3)*sl;let nr=0,lk=null;
 for(const i of G.it){if(i.g!=null){/* đang bị đớp */i.g-=dt;const k=1-Math.max(0,i.g)/.1;i.x=i.gx+(G.x-PW*.07-i.gx)*k;i.y=i.gy+(my-PW*.1-i.gy)*k;i.e.style.transform=`translate(${i.x}px,${i.y}px) scale(${1-.45*k})`;if(i.g<=0)eat(i);if(!G)return;continue}
  const o=i.y;i.y+=(i.v||v)*dt;if(G.pw.mag>0&&(i.c||i.w&&good(i.w))&&i.y>innerHeight*.25)i.x+=(G.x-i.x)*Math.min(1,dt*5);const dx=Math.abs(i.x-G.x),L=hy+PW*.17;
  if(o<L&&i.y>=L&&dx<PW*.4)grab(i);else if(i.y<L){if(L-i.y<95&&dx<PW*.5)nr=Math.max(nr,1-(L-i.y)/95);if(!lk||i.y>lk.y)lk=i}
  else if(i.y>floorY()+4){i.dead=1;i.e.classList.add('out');const e=i.e;setTimeout(()=>e.remove(),300)}
  i.e.style.transform=`translate(${i.x}px,${i.y}px) rotate(${Math.sin(i.y/60+i.x)*5}deg)`}
 const gl=G.pw.eye>0;for(const i of G.it)if(i.w){const g=gl&&good(i.w);if(i.gl!==g){i.gl=g;i.e.classList.toggle('gl',g)}}twin(dt,n,hy+PW*.17);if(!G)return;if(G.pw.hot>0&&Math.random()<dt*22)burst(G.x-PW*.06,my-PW*.08,'#ff7a3c',2);
 G.it=G.it.filter(i=>!i.dead);if(R.hold<=0)R.to=nr>0&&R.sad<=0?.1+.3*nr:0;R.look=lk?Math.max(-1,Math.min(1,(lk.x-G.x)/120)):0;R.up=!!lk;R.step(dt);crumbs(dt);
 const vx=(G.x-ox)/Math.max(dt,.001);c.style.transform=`translate(${G.x}px,${floorY()+(S.hsk<4?Math.sin(n/520)*2.5:0)}px) skewX(${Math.max(-8,Math.min(8,-vx*.012))}deg)`;
 for(const k in G.pw)if(k!=='shd'&&G.pw[k]>0){const a=Math.ceil(G.pw[k]);G.pw[k]-=dt;if(G.pw[k]<=0){G.pw[k]=0;wear0(k)}if(Math.ceil(G.pw[k])!==a)hud()}
 if(G.wait>0){G.wait-=dt;return}
 if(G.ph==='go'){G.t-=dt;G.pn-=dt;if(G.Q.spk&&G.rp>0&&(G.rp-=dt)<=0)ask();const tm=$('.tm');if(tm){tm.style.setProperty('--p',G.t/DUR*100+'%');const s=Math.max(0,Math.ceil(G.t));if(tm._s!==s){tm._s=s;tm.firstChild.textContent=s;tm.classList.toggle('lo',s<=10)}}
  G.sp-=dt*sl;if(G.sp<=0){G.sp=G.pw.rain>0?.42:Math.max(1.05-pr*.27,70/Math.max(30,v/sl));spawn()}
  if(G.t<=0){G.ph='rain';for(const k in G.pw)if(G.pw[k]>0){G.pw[k]=0;G.held=0;if(k!=='rain')wear0(k)}hud();G.it.forEach(i=>{i.dead=1;i.e.remove()});G.it=[];G.rn=0;G.sp=1.2;ban('<span class="zh">时间到！</span><small>Mưa xu, ăn hết nha</small>',1300);say('时间到！');$('.pr').innerHTML='<div><small>Hết giờ</small><b>Ăn xu nào!</b></div>'}}
 else if(G.ph==='rain'){G.sp-=dt;if(G.sp<=0&&G.rn<16){G.sp=.24;const w=Math.min(innerWidth,560),i=add({c:1});i.x=innerWidth/2+Math.sin(G.rn*.55)*w*.32;i.v=v*1.35;G.rn++}if(G.rn>=16&&!G.it.length){G.ph='end';G.r.joy=9;setTimeout(end,500)}}}
/* điều khiển: kéo hoặc chạm bất kỳ đâu, phím mũi tên, chuột */
const mv=e=>{if(G&&!G.pause)G.tx=Math.max(56,Math.min(innerWidth-56,e.clientX))};let dn=0;const live=()=>CF&&CF.live();
addEventListener('pointermove',e=>{if(live()&&(dn||e.pointerType==='mouse'))mv(e)});addEventListener('pointerup',()=>dn=0);addEventListener('pointercancel',()=>dn=0);
addEventListener('keydown',e=>{if(!live()||!G||G.pause)return;const d={ArrowLeft:-1,ArrowRight:1,a:-1,d:1}[e.key];if(d){e.preventDefault();G.tx=Math.max(56,Math.min(innerWidth-56,G.tx+d*70))}});
const pause=()=>{if(!G||G.pause||G.ph==='end')return;G.pause=1;ov('<h2>Gấu trúc đang nghỉ</h2><div class="rw"><button class="b w" id="q1">'+HOME+'Thoát</button><button class="b" id="q2">'+PLAY+'Chơi tiếp</button></div>');$('#q1').onclick=()=>{FX.tap();menu()};$('#q2').onclick=()=>{FX.tap();ov('');G.pause=0;G.last=performance.now()}};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&G)pause()});
const rec=(g,st,n)=>CF.log&&CF.log({hsk:S.hsk,mode:NAMES[g.mi].t,st,score:g.sc,ok:g.ok,no:g.no,stars:n,streak:g.mx,sec:Math.round((Date.now()-g.t0)/1000)}),quit=()=>{if(G&&G.ph==='go'&&G.ok+G.no>0)rec(G,'quit',0)};

/* ---------- kết quả, hộp quà ---------- */
const GIFT=sv(64,64,`<rect x="9" y="28" width="46" height="31" rx="4" fill="#e8503f" ${O}/><rect x="5" y="18" width="54" height="13" rx="4" fill="#ff7a66" ${O}/><path d="M27 18H37V59H27Z" fill="#ffc83d" ${O}/><path d="M32 18Q12 18 16 8 24 2 32 18 40 2 48 8 52 18 32 18Z" fill="#ffc83d" ${O}/>`);
function end(){if(!G)return;const g=G,T=TH,n=T.filter(t=>g.sc>=t).length,k=g.m+S.hsk,nw=g.sc>(S.best[k]||0),got=g.coin*2+n*10;S.coin+=got;if(nw)S.best[k]=g.sc;rec(g,n?'win':'lose',n);save();FX.win();setTimeout(()=>say(n>1?'太厉害了！':'再来一个！'),500);const B=[...g.bad.values()];
 ov(`<h2><span class="zh">${n>1?'太厉害了！':n?'真棒！':'再来！'}</span> ${n>1?'Gấu no rồi':n?'Ăn ngon lắm':'Còn đói lắm'}</h2><div class="st">${T.map((_,i)=>PIC.replace('<svg',`<svg class="${i<n?'on':''}"`)).join('')}</div>
 <div class="rs"><div><b>${g.sc}</b>${nw?'Kỷ lục mới':'điểm'}</div><div><b>${g.ok}/${g.ok+g.no}</b>ăn đúng</div><div><b>${g.mx}</b>đúng liền</div></div>
 <button class="gift" id="gf">${GIFT}<span>+${got} xu<br>Chạm mở hộp quà</span></button>${B.length?`<h3>Cần xem lại</h3><div class="rv">${B.map(w=>`<button data-w="${w.h}" class="${[...w.h].length>5?'lg':''}"><span class="zh">${w.h}</span><span>${w.p?esc(w.p)+'<br>':''}${esc(w.v)}</span>${SPK}</button>`).join('')}</div>`:''}
 <div class="rw"><button class="b w" id="r1">${HOME}Về nhà</button><button class="b" id="r2">${REP}Chơi lại</button></div>`);G=null;
 $('#gf').onclick=e=>{const b=e.currentTarget;if(b.classList.contains('op'))return;b.classList.add('op');FX.pw();const no=SHOP.tabs.flatMap(([t])=>Object.entries(SHOP[t]).map(([k,v])=>[t,k,v])).filter(([,k])=>!S.own.includes(k)),h=no.length&&Math.random()<.35?rnd(no):null;if(h){S.own.push(h[1]);S[SLOT[h[0]]]=h[1];b.innerHTML=`<svg viewBox="${SHOP.view[h[0]]}" aria-hidden="true">${h[2][4]}</svg><span>Được tặng<br>${h[2][2]}!</span>`}else{const c=10+(Math.random()*5|0)*5;S.coin+=c;b.innerHTML=COIN+`<span>Được thêm<br>${c} xu!</span>`}save()};
 $$('.rv button').forEach(b=>b.onclick=()=>say(b.dataset.w));$('#r1').onclick=()=>{FX.tap();menu()};$('#r2').onclick=()=>{FX.tap();ov('');start(g.mi)}}
/* ---------- tiệm đồ ---------- */
let stab='head';
function shop(msg){const T=SHOP[stab],sl=SLOT[stab],y=$('.sh')?$('.sh').scrollTop:0,keep=$('#ov').classList.contains('on')&&$('.sh')&&$('.sh').dataset.t===stab;
 ov(`<div class="shd"><h2>Tiệm đồ</h2><span class="coin">${COIN}${S.coin}</span></div><div class="shp" style="background-image:url(${BGF(S.hsk)}-m.webp)">${seat()}${panda()}</div><div class="stb" role="tablist">${SHOP.tabs.map(t=>`<button role="tab" aria-selected="${t[0]===stab}" class="${t[0]===stab?'on':''}" data-t="${t[0]}"><span class="zh">${t[2]}</span>${t[1]}</button>`).join('')}</div>
 <div class="sh" data-t="${stab}">${Object.entries(T).map(([k,v])=>{const o=S.own.includes(k),on=S[sl]===k;return`<button data-k="${k}" class="${on?'on':''}"><svg viewBox="${v[5]||SHOP.view[stab]}" aria-hidden="true">${v[4]}</svg><span class="zh">${v[0]}</span><small>${v[1]}</small>${v[2]}<em class="${o?'ok':S.coin<v[3]?'lk':''}">${on?'Đang dùng':o?'Dùng':COIN+v[3]}</em></button>`}).join('')}</div><p id="sm">${msg||'Ăn đúng nhiều từ để có thêm xu'}</p><button class="b" id="sx">${CHK}Xong</button>`);
 $('.bx').classList.add('shop');if(keep)$('.sh').scrollTop=y;mr=rig($('.shp .pd'));
 $$('.stb button').forEach(b=>b.onclick=()=>{FX.tap();stab=b.dataset.t;shop()});
 $$('.sh button').forEach(b=>b.onclick=()=>{const k=b.dataset.k,v=T[k];if(!S.own.includes(k)){if(S.coin<v[3]){FX.no();$('#sm').textContent=`Còn thiếu ${v[3]-S.coin} xu để mua ${v[2]}`;return}S.coin-=v[3];S.own.push(k);S[sl]=k;FX.pw();save();shop(`Đã mua ${v[2]}`);mr.joy=1.2;return}FX.tap();S[sl]=S[sl]===k?'':k;save();shop()});$('#sx').onclick=()=>{FX.tap();menu()}}
addEventListener('resize',()=>{if(!live())return;drawBg();sz();if(G)G.tx=Math.min(G.tx,innerWidth-46)});
/* ---------- gắn vào trang ---------- */
const BACK=ic('<path d="M15 4.500L7.500 12 15 19.500" fill="none" stroke="currentColor" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round"/>');
const TPL=`<div id="app"><div id="bg"></div><section class="scr" id="menu"><div class="top"><button class="rb" id="bh" aria-label="Về màn chính">${BACK}</button><button class="coin" data-shop aria-label="Tiệm đồ"></button><span class="sp"></span><button class="b w" id="bshop" style="min-height:44px;font-size:16px;padding:3px 16px 5px;margin:0">${STORE}Tiệm đồ</button><button class="rb snd" aria-label="Bật/tắt âm thanh"></button></div><div class="ttl sign"><h1>Gấu trúc ăn chữ</h1><span class="zh">贪吃熊猫</span></div><div id="mcat"></div><div class="hs" id="hs" role="group" aria-label="Trình độ"></div><div class="md" id="md"></div></section>
<section class="scr" id="play"><div class="ph"><button class="rb" id="bx" aria-label="Dừng lại">${PAU}</button><div class="pb"><i></i></div><div class="sc">0</div><div class="pr"></div></div><div id="fd"></div><div class="bf"></div><div class="cb"></div></section>
<div class="ov" id="ov"><div class="bx" role="dialog" aria-modal="true"></div></div></div>`;
let up=null;const build=()=>up||(up=new Promise(ok=>{mkPT();RT=CF.host.attachShadow({mode:'open'});const l=document.createElement('link');l.rel='stylesheet';l.href=CF.dir+'style.css?v='+(CF.v||1);l.onload=l.onerror=()=>ok();RT.innerHTML=TPL;RT.prepend(l);
 $$('.snd').forEach(b=>b.onclick=()=>{CF.mute();snd();FX.tap()});$('#bshop').onclick=$('#menu [data-shop]').onclick=()=>{FX.tap();shop()};$('#bh').onclick=()=>{FX.tap();leave()};$('#bx').onclick=()=>{FX.tap();pause()};
 $('#mcat').onpointerdown=()=>{ac();mr.bite();say('好吃！')};$('#play').addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;dn=1;mv(e)})}));
const leave=()=>{if(G)quit();G=null;mr=null;cancelAnimationFrame(raf);cancelAnimationFrame(ml);if(vs)try{vs.stop()}catch(e){}CF.exit()};
const init=cf=>{CF=cf;S=cf.state;for(const k in DEF)if(S[k]===undefined)S[k]=typeof DEF[k]==='object'?JSON.parse(JSON.stringify(DEF[k])):DEF[k];S.hsk=Math.min(5,Math.max(1,S.hsk));};
window.ANCHU={
 /* chuẩn bị trước khi hiện màn: kiểu dáng, ảnh nền, ảnh chọn cấp, giọng đọc. step() gọi sau mỗi món tải xong */
 async load(cf,step){init(cf);await Promise.all([build(),img(bgf(S.hsk)).then(()=>{const f=bgf(S.hsk);if(IMG[f])IMG[f].ok=1}),...[1,2,3,4,5].map(h=>img(CF.dir+'t'+h+'.webp')),Promise.race([vload(S.hsk),new Promise(r=>setTimeout(r,4000))])].map(p=>p.then(step)));drawBg()},
 /* sau khi vào: tải ngầm nền các cấp còn lại để đổi cấp là có ngay */
 open(){menu();setTimeout(()=>[1,2,3,4,5].reduce((p,h)=>p.then(()=>img(bgf(h)).then(()=>{const f=bgf(h);if(IMG[f])IMG[f].ok=1})),Promise.resolve()),1200)},

 /* nút back của máy: đang chơi thì tạm dừng, đang mở bảng thì đóng, ở màn đầu thì thoát */
 back(){if(G&&!G.pause){pause();return}if($('#ov').classList.contains('on')){menu();return}leave()},
 get G(){return G},get S(){return S},start,next,menu,good,headY,types,spells,shop,cast:k=>{cast(k,G.x,headY(),G.x,mouth());hud()}};
}
