/* Trang phục Tôn Ngộ Không: vòng kim cô (ôm theo đầu thật), gậy như ý vác chéo sau lưng, cân đẩu vân dưới chân.
   Dùng chung bảng neo đầu OUTFIT_ANCHOR và hình đầu OUTFIT_SHAPES của outfit.js. */
let WK_UID=0;
const WK_PARTS={
 band:`<path d="M-250 62 Q0 128 250 62" fill="none" stroke="#2b1d18" stroke-width="26" stroke-linecap="round"/>
  <path d="M-250 62 Q0 128 250 62" fill="none" stroke="#f3c13a" stroke-width="16" stroke-linecap="round"/>
  <path d="M-250 57 Q0 122 250 57" fill="none" stroke="#fff2b0" stroke-width="4" stroke-linecap="round"/>
  <g transform="translate(0 96)" stroke-linecap="round" fill="none">
   <path id="wkS" d="M0 0 C-2 -46 56 -66 78 -34 C96 -8 72 18 50 8 C34 0 40 -22 56 -18" stroke="#2b1d18" stroke-width="27"/>
   <path d="M0 0 C2 -46 -56 -66 -78 -34 C-96 -8 -72 18 -50 8 C-34 0 -40 -22 -56 -18" stroke="#2b1d18" stroke-width="27"/>
   <path d="M0 0 C-2 -46 56 -66 78 -34 C96 -8 72 18 50 8 C34 0 40 -22 56 -18" stroke="#f3c13a" stroke-width="17"/>
   <path d="M0 0 C2 -46 -56 -66 -78 -34 C-96 -8 -72 18 -50 8 C-34 0 -40 -22 -56 -18" stroke="#f3c13a" stroke-width="17"/>
   <path d="M8 -30 C20 -48 50 -54 66 -40 M-8 -30 C-20 -48 -50 -54 -66 -40" stroke="#fff2b0" stroke-width="4"/>
  </g>`,
 staff:L=>`<g class="wk-staff"><rect x="${-L/2}" y="-15" width="${L}" height="30" rx="15" fill="#c62828" stroke="#2b1d18" stroke-width="7"/>
  <rect x="${-L/2}" y="-17" width="${L*.17}" height="34" rx="16" fill="#f3c13a" stroke="#2b1d18" stroke-width="7"/>
  <rect x="${L/2-L*.17}" y="-17" width="${L*.17}" height="34" rx="16" fill="#f3c13a" stroke="#2b1d18" stroke-width="7"/>
  <path d="M${-L/2+L*.17+10} -6 H${L/2-L*.17-10}" stroke="#ef6a5b" stroke-width="5" stroke-linecap="round"/>
  <path d="M${-L/2+L*.05} -17 V17 M${L/2-L*.05} -17 V17" stroke="#b7791f" stroke-width="5"/></g>`,
 cloud:(W,id)=>{const s=W/520;return `<g class="wk-cloud" transform="scale(${s})">
  <defs><linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#fff3cf"/><stop offset="1" stop-color="#ffc861"/></linearGradient></defs>
  <path d="M-250 10 C-330 -10 -420 -40 -470 -110 C-490 -140 -470 -170 -440 -160 C-420 -150 -430 -125 -448 -128 C-400 -70 -320 -50 -240 -46Z" fill="url(#${id}g)" stroke="#2b1d18" stroke-width="7" stroke-linejoin="round"/>
  <path d="M-262 40 C-320 40 -330 -40 -262 -46 C-262 -100 -170 -112 -148 -66 C-124 -124 -34 -128 -14 -76 C10 -132 110 -126 118 -70 C152 -116 250 -96 242 -40 C318 -44 330 44 262 50 C236 96 150 92 120 66 C84 108 -14 108 -48 70 C-92 108 -190 100 -210 62 C-236 70 -258 58 -262 40Z" fill="url(#${id}g)" stroke="#2b1d18" stroke-width="8" stroke-linejoin="round"/>
  <g fill="none" stroke="#f08a3c" stroke-width="9" stroke-linecap="round">
   <path d="M-214 30 c-6 -30 34 -42 46 -18 c10 22 -16 32 -26 18 c-6 -10 4 -18 12 -12"/>
   <path d="M-40 20 c-6 -32 36 -44 48 -18 c10 22 -16 34 -27 18 c-6 -10 4 -18 12 -12"/>
   <path d="M150 28 c-6 -30 34 -42 46 -18 c10 22 -16 32 -26 18 c-6 -10 4 -18 12 -12"/>
   <path d="M-430 -140 c14 -8 26 4 18 14"/></g>
  <path d="M-200 -34 q60 -20 120 -6 M30 -44 q60 -16 110 4" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".9"/>
  <path d="M-150 84 q120 22 250 -4" fill="none" stroke="#e8a33a" stroke-width="6" stroke-linecap="round" opacity=".7"/>
 </g>`}
};
/* độ nghiêng gậy theo tư thế (đổi chiều để không trùng tay đang giơ) */
const WK_STAFF={2:-34,3:34,4:-34,5:30,6:-34,7:[6,.56,.9],8:34,9:34,10:34,11:-34,12:-34,13:34};
/* tư thế giận vẽ nhỏ giữa khung rộng: mây thu theo thân */
const WK_CLOUD={7:.6};
function dressWukong(svg,n,keepBox){const a=OUTFIT_ANCHOR[n];if(!a)return svg;
 const vb=svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);if(!vb)return svg;const W=+vb[1],H=+vb[2],id='wkc'+(++WK_UID);
 const [hx,hy,hs,hr]=a.hat,hd=OUTFIT_SHAPES.head[n];
 const st=[].concat(WK_STAFF[n]??-34),[sr,sy,sl]=[st[0],st[1]||.52,st[2]||1.32];
 const behind=`<g class="wukong-back"><g transform="translate(${W/2} ${H*sy}) rotate(${sr})">${WK_PARTS.staff(H*sl)}</g><g transform="translate(${W/2} ${H-22})">${WK_PARTS.cloud(W*1.05*(WK_CLOUD[n]||1),id)}</g></g>`;
 const front=`<g class="wukong">${hd?`<clipPath id="${id}"><path d="${hd}"/></clipPath>`:''}<g ${hd?`clip-path="url(#${id})"`:''}><g transform="translate(${hx} ${hy}) rotate(${hr}) scale(${hs})">${WK_PARTS.band}</g></g></g>`;
 let out=svg.replace(/(<svg[^>]*>)/,'$1'+behind).replace(/<\/svg>\s*$/,front+'</svg>');
 if(!keepBox)out=out.replace(/viewBox="0 0 ([\d.]+) ([\d.]+)"/,(m,w,h)=>`viewBox="${-w*.3} -60 ${w*1.42} ${+h+150}"`);
 return out}
