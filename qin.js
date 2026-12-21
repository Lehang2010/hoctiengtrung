/* Trang phục Tần Thủy Hoàng: mũ miện (冕冠) có rèm hạt châu, áo choàng đen viền vàng lót đỏ, kiếm Tần đeo chéo sau lưng.
   Dùng chung bảng neo OUTFIT_ANCHOR (mũ, cổ) của outfit.js và độ nghiêng WK_STAFF của wukong.js. */
let QIN_UID=0;
const QIN_PARTS={
 /* mũ miện: hệ toạ độ như mũ Tử Cấm Thành (y=0 là đỉnh đầu) */
 crown:()=>{let s='';const xs=[];for(let i=0;i<11;i++)xs.push(-150+i*30);
  const str=(x,len)=>{let g=`<path d="M${x} 0 V${len}" stroke="#8a6a1c" stroke-width="3"/>`;for(let y=12,k=0;y<=len;y+=17,k++)g+=`<circle cx="${x}" cy="${y}" r="${k%3==2?7:6}" fill="${k%3==2?'#5fc28f':'#ffd75e'}" stroke="#2b1d18" stroke-width="3"/>`;return g};
  for(const x of xs)s+=str(x,Math.abs(x)>100?120:Math.abs(x)>50?106:92);
  return `<g class="qin-crown">
  <path d="M-196 -150 L-176 -118 L186 -118 L196 -150 Z" fill="#c62828" stroke="#2b1d18" stroke-width="7" stroke-linejoin="round"/>
  <path d="M-212 -132 L-184 -96 L196 -96 L212 -132 L196 -150 L-196 -150 Z" fill="#1d1a1f" stroke="#2b1d18" stroke-width="7" stroke-linejoin="round"/>
  <path d="M-184 -96 L196 -96" stroke="#f3c13a" stroke-width="7" stroke-linecap="round"/>
  <path d="M-198 -140 L200 -140" stroke="#f3c13a" stroke-width="4" stroke-linecap="round" opacity=".9"/>
  <g transform="translate(0 0)">
   <path d="M-86 14 L-74 -98 L74 -98 L86 14 Q0 30 -86 14Z" fill="#1d1a1f" stroke="#2b1d18" stroke-width="7" stroke-linejoin="round"/>
   <path d="M-80 -30 L80 -30" stroke="#8a6a1c" stroke-width="3" opacity=".7"/>
   <path d="M-86 14 Q0 30 86 14 L84 -6 Q0 10 -84 -6Z" fill="#f3c13a" stroke="#2b1d18" stroke-width="6" stroke-linejoin="round"/>
   <circle cx="0" cy="6" r="10" fill="#5fc28f" stroke="#2b1d18" stroke-width="4"/>
  </g>
  <path d="M-136 -52 L136 -52" stroke="#2b1d18" stroke-width="16" stroke-linecap="round"/>
  <path d="M-136 -52 L136 -52" stroke="#f3c13a" stroke-width="9" stroke-linecap="round"/>
  <g fill="none" stroke-linecap="round">
   <path d="M-196 -104 C-204 -60 -196 -20 -202 24" stroke="#2b1d18" stroke-width="12"/><path d="M-196 -104 C-204 -60 -196 -20 -202 24" stroke="#f3c13a" stroke-width="6"/>
   <path d="M196 -104 C204 -60 196 -20 202 24" stroke="#2b1d18" stroke-width="12"/><path d="M196 -104 C204 -60 196 -20 202 24" stroke="#f3c13a" stroke-width="6"/></g>
  <circle cx="-202" cy="32" r="14" fill="#f3c13a" stroke="#2b1d18" stroke-width="5"/><circle cx="202" cy="32" r="14" fill="#f3c13a" stroke="#2b1d18" stroke-width="5"/>
  <g transform="translate(0 -98)">${s}</g>
  <path d="M-150 -110 L150 -110" stroke="#fff" stroke-width="3" opacity=".25"/>
 </g>`},
 /* kiếm Tần trong vỏ, nằm ngang: chuôi ở đầu trái */
 sword:L=>{const h=L*.22,x0=-L/2;return `<g class="qin-sword">
  <rect x="${x0+h+14}" y="-15" width="${L-h-14}" height="30" rx="12" fill="#2a1d1a" stroke="#2b1d18" stroke-width="7"/>
  <path d="M${x0+h+26} -5 H${L/2-40}" stroke="#7a3328" stroke-width="5" stroke-linecap="round"/>
  <rect x="${x0+h+60}" y="-17" width="22" height="34" rx="5" fill="#f3c13a" stroke="#2b1d18" stroke-width="5"/>
  <rect x="${x0+h+L*.42}" y="-17" width="22" height="34" rx="5" fill="#f3c13a" stroke="#2b1d18" stroke-width="5"/>
  <path d="M${L/2-50} -17 H${L/2-14} Q${L/2+4} 0 ${L/2-14} 17 H${L/2-50}Z" fill="#f3c13a" stroke="#2b1d18" stroke-width="6" stroke-linejoin="round"/>
  <rect x="${x0+22}" y="-11" width="${h-12}" height="22" rx="8" fill="#b3261e" stroke="#2b1d18" stroke-width="6"/>
  <path d="M${x0+34} -11 l12 22 M${x0+58} -11 l12 22 M${x0+82} -11 l12 22 M${x0+106} -11 l12 22" stroke="#6e1712" stroke-width="5" stroke-linecap="round"/>
  <path d="M${x0+h+2} -38 Q${x0+h+16} -40 ${x0+h+18} -20 V20 Q${x0+h+16} 40 ${x0+h+2} 38 Q${x0+h-8} 0 ${x0+h+2} -38Z" fill="#f3c13a" stroke="#2b1d18" stroke-width="6" stroke-linejoin="round"/>
  <circle cx="${x0+16}" cy="0" r="19" fill="#f3c13a" stroke="#2b1d18" stroke-width="6"/><circle cx="${x0+16}" cy="0" r="7" fill="#5fc28f" stroke="#2b1d18" stroke-width="3"/>
 </g>`},
 /* áo choàng: vẽ trực tiếp theo toạ độ ảnh (sau lưng gấu) */
 cape:(x,y,s,W,H,id)=>{const top=y-12*s,sh=150*s,bot=H-18,bw=Math.min(W*.6,300*s+ (bot-top)*.42);
  const p=`M${x-sh} ${top} C${x-sh-40*s} ${top+40*s} ${x-bw*.92} ${bot-160*s} ${x-bw} ${bot} Q${x-bw*.5} ${bot-22*s} ${x} ${bot-6} Q${x+bw*.5} ${bot-22*s} ${x+bw} ${bot} C${x+bw*.92} ${bot-160*s} ${x+sh+40*s} ${top+40*s} ${x+sh} ${top} Q${x} ${top-30*s} ${x-sh} ${top}Z`;
  return `<g class="qin-cape"><defs><linearGradient id="${id}c" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#151215"/><stop offset=".5" stop-color="#2e2730"/><stop offset="1" stop-color="#151215"/></linearGradient></defs>
  <path d="${p}" fill="#b3261e" stroke="#2b1d18" stroke-width="8" stroke-linejoin="round" transform="translate(0 ${10*s})"/>
  <path d="${p}" fill="url(#${id}c)" stroke="#2b1d18" stroke-width="8" stroke-linejoin="round"/>
  <path d="M${x-bw+14*s} ${bot-12*s} Q${x-bw*.5} ${bot-34*s} ${x} ${bot-18*s} Q${x+bw*.5} ${bot-34*s} ${x+bw-14*s} ${bot-12*s}" fill="none" stroke="#f3c13a" stroke-width="${9*s}" stroke-linecap="round"/>
  <g fill="none" stroke="#f3c13a" stroke-width="${5*s}" stroke-linecap="round" opacity=".85">
   <path d="M${x-bw*.62} ${bot-70*s} c${-10*s} ${-30*s} ${30*s} ${-44*s} ${42*s} ${-20*s} c${9*s} ${18*s} ${-12*s} ${28*s} ${-22*s} ${16*s}"/>
   <path d="M${x+bw*.62} ${bot-70*s} c${10*s} ${-30*s} ${-30*s} ${-44*s} ${-42*s} ${-20*s} c${-9*s} ${18*s} ${12*s} ${28*s} ${22*s} ${16*s}"/></g>
  <path d="M${x-sh-6*s} ${top+4*s} Q${x} ${top-60*s} ${x+sh+6*s} ${top+4*s} Q${x} ${top-14*s} ${x-sh-6*s} ${top+4*s}Z" fill="#c62828" stroke="#2b1d18" stroke-width="7" stroke-linejoin="round"/>
  <path d="M${x-sh+10*s} ${top-2*s} Q${x} ${top-44*s} ${x+sh-10*s} ${top-2*s}" fill="none" stroke="#f3c13a" stroke-width="${7*s}" stroke-linecap="round"/>
 </g>`}
};
/* tư thế giận (7) vẽ nhỏ: thu gọn kiếm */
const QIN_SWORD={7:[8,.62,.78]};
function dressQin(svg,n,keepBox){const a=OUTFIT_ANCHOR[n];if(!a)return svg;
 const vb=svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);if(!vb)return svg;const W=+vb[1],H=+vb[2],id='qin'+(++QIN_UID);
 const [hx,hy,hs,hr]=a.hat,[cx,cy,cs]=a.collar;
 const sw=QIN_SWORD[n]||[(typeof WK_STAFF!=='undefined'&&[].concat(WK_STAFF[n]??-34)[0])||-34,.55,1.2];const [sr,sy,sl]=[sw[0],sw[1],sw[2]];
 const flip=sr<0?' scale(-1 1)':'';
 const behind=`<g class="qin-back">${QIN_PARTS.cape(cx,cy,cs,W,H,id)}<g transform="translate(${W/2} ${H*sy}) rotate(${sr})${flip} scale(1.25)">${QIN_PARTS.sword(H*sl/1.25)}</g></g>`;
 const front=`<g class="qin"><g transform="translate(${hx} ${hy}) rotate(${hr}) scale(${hs})">${QIN_PARTS.crown()}</g></g>`;
 let out=svg.replace(/(<svg[^>]*>)/,'$1'+behind).replace(/<\/svg>\s*$/,front+'</svg>');
 if(!keepBox)out=out.replace(/viewBox="0 0 ([\d.]+) ([\d.]+)"/,(m,w,h)=>`viewBox="${-w*.22} -150 ${w*1.44} ${+h+180}"`);
 return out}
