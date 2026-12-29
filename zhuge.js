/* Trang phục Gia Cát Lượng (诸葛亮): mũ 纶巾 xanh ngọc có gân, viền vàng, đá quý; áo choàng trắng viền xanh hoa văn vàng;
   cầm quạt lông vũ (羽扇) có huy hiệu âm dương, hoặc cuốn sách đóng chỉ. Dùng chung OUTFIT_ANCHOR (outfit.js) và WK_STAFF (wukong.js). */
let ZG_UID=0;
const ZG_PARTS={
 /* mũ: y=0 là đỉnh đầu, như mũ Tử Cấm Thành */
 hat:id=>{const R=7,x0=-170,x1=170,top=-200,base=-34,bx=132;let ribs='',sc='';
  for(let i=0;i<R;i++){const a=i/R,b=(i+1)/R,tx=t=>x0+(x1-x0)*t,bxx=t=>-bx+2*bx*t;
   const m=(a+b)/2,cy=top+Math.abs(m-.5)*60;
   ribs+=`<path d="M${bxx(a)} ${base} L${tx(a)} ${top+Math.abs(a-.5)*60+22} Q${tx(m)} ${cy-34} ${tx(b)} ${top+Math.abs(b-.5)*60+22} L${bxx(b)} ${base}Z" fill="${i%2?'#2aa39a':'#36bfb3'}" stroke="#2b1d18" stroke-width="5" stroke-linejoin="round"/>`;
   sc+=`<path d="M${tx(a)+10} ${top+Math.abs(a-.5)*60+30} Q${tx(m)} ${cy-18} ${tx(b)-10} ${top+Math.abs(b-.5)*60+30}" fill="none" stroke="#e8c55a" stroke-width="5" stroke-linecap="round"/>`}
  return `<g class="zg-hat">${ribs}${sc}
  <path d="M-138 ${base-14} Q0 ${base-36} 138 ${base-14} L144 ${base+30} Q0 ${base+10} -144 ${base+30}Z" fill="#f0c34a" stroke="#2b1d18" stroke-width="7" stroke-linejoin="round"/>
  <path d="M-120 ${base+4} Q0 ${base-14} 120 ${base+4}" fill="none" stroke="#a87a16" stroke-width="4"/>
  <path d="M0 ${base-86} C38 ${base-74} 46 ${base-30} 30 ${base+4} L0 ${base+26} L-30 ${base+4} C-46 ${base-30} -38 ${base-74} 0 ${base-86}Z" fill="#f0c34a" stroke="#2b1d18" stroke-width="6" stroke-linejoin="round"/>
  <path d="M0 ${base-66} C22 ${base-56} 26 ${base-28} 16 ${base-6} L0 ${base+8} L-16 ${base-6} C-26 ${base-28} -22 ${base-56} 0 ${base-66}Z" fill="none" stroke="#a87a16" stroke-width="4"/>
  <ellipse cx="0" cy="${base-30}" rx="13" ry="17" fill="#2f7fd6" stroke="#2b1d18" stroke-width="4"/><ellipse cx="-4" cy="${base-36}" rx="4" ry="6" fill="#fff" opacity=".8"/>
 </g>`},
 /* quạt lông vũ: cán dọc trục -y, gốc cán ở (0,0) */
 fan:(L,id)=>{const hl=L*.34,r=L*.42,cy=-hl-r*.78;let f='';const n=11;
  for(let i=0;i<n;i++){const a=(-78+156*i/(n-1))*Math.PI/180,ex=Math.sin(a)*r,ey=cy-Math.cos(a)*r*.95,
   wx=Math.cos(a)*r*.3,wy=Math.sin(a)*r*.3,bx=0,by=-hl-6;
   f+=`<path d="M${bx} ${by} Q${(bx+ex)/2-wx} ${(by+ey)/2-wy} ${ex} ${ey} Q${(bx+ex)/2+wx} ${(by+ey)/2+wy} ${bx} ${by}Z" fill="url(#${id}f)" stroke="#2b1d18" stroke-width="5" stroke-linejoin="round"/>
   <path d="M${bx} ${by} L${ex*.92} ${cy+(ey-cy)*.92}" stroke="#b9a8d6" stroke-width="3" stroke-linecap="round"/>`}
  return `<g class="zg-fan"><defs><radialGradient id="${id}f" cx=".5" cy="1" r="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#f1ecfb"/><stop offset="1" stop-color="#cdbfe8"/></radialGradient></defs>
  ${f}
  <rect x="-11" y="${-hl}" width="22" height="${hl}" rx="9" fill="#6b3a2a" stroke="#2b1d18" stroke-width="6"/>
  <path d="M-11 ${-hl*.55} h22 M-11 ${-hl*.35} h22" stroke="#e8c55a" stroke-width="5"/>
  <circle cx="0" cy="4" r="9" fill="#e8c55a" stroke="#2b1d18" stroke-width="4"/>
  <path d="M0 13 q-10 22 4 40" fill="none" stroke="#c62828" stroke-width="6" stroke-linecap="round"/>
  <path d="M0 ${-hl-48} C32 ${-hl-48} 40 ${-hl-14} 26 ${-hl+4} L0 ${-hl+14} L-26 ${-hl+4} C-40 ${-hl-14} -32 ${-hl-48} 0 ${-hl-48}Z" fill="#3a3550" stroke="#2b1d18" stroke-width="6" stroke-linejoin="round"/>
  <g transform="translate(0 ${-hl-18})"><circle r="15" fill="#fff" stroke="#2b1d18" stroke-width="3"/><path d="M0 -15 A15 15 0 0 1 0 15 A7.5 7.5 0 0 1 0 0 A7.5 7.5 0 0 0 0 -15Z" fill="#2b1d18"/><circle cy="-7.5" r="2.6" fill="#2b1d18"/><circle cy="7.5" r="2.6" fill="#fff"/></g>
 </g>`},
 /* sách đóng chỉ (线装书), đứng nghiêng */
 book:L=>{const w=L*.36,h=L*.5;return `<g class="zg-book" transform="translate(${-w/2} ${-h})">
  <rect x="10" y="10" width="${w}" height="${h}" rx="8" fill="#f4ead2" stroke="#2b1d18" stroke-width="6"/>
  <rect x="0" y="0" width="${w}" height="${h}" rx="8" fill="#2d5f9e" stroke="#2b1d18" stroke-width="7"/>
  ${[.12,.37,.63,.88].map(t=>`<path d="M0 ${h*t} h${w*.16}" stroke="#f4ead2" stroke-width="5" stroke-linecap="round"/><circle cx="${w*.16}" cy="${h*t}" r="4" fill="#f4ead2"/>`).join('')}
  <path d="M${w*.16} 0 V${h}" stroke="#f4ead2" stroke-width="4"/>
  <rect x="${w*.5}" y="${h*.1}" width="${w*.3}" height="${h*.6}" rx="4" fill="#f4ead2" stroke="#2b1d18" stroke-width="4"/>
  <text x="${w*.65}" y="${h*.26}" font-size="${w*.2}" text-anchor="middle" font-family="serif" font-weight="700" fill="#2b1d18">兵</text><text x="${w*.65}" y="${h*.5}" font-size="${w*.2}" text-anchor="middle" font-family="serif" font-weight="700" fill="#2b1d18">法</text>
 </g>`},
 /* áo choàng trắng viền xanh: theo toạ độ ảnh, sau lưng gấu */
 robe:(x,y,s,W,H)=>{const top=y-12*s,sh=150*s,bot=H-18,bw=Math.min(W*.6,300*s+(bot-top)*.42);
  const p=`M${x-sh} ${top} C${x-sh-40*s} ${top+40*s} ${x-bw*.92} ${bot-160*s} ${x-bw} ${bot} Q${x-bw*.5} ${bot-22*s} ${x} ${bot-6} Q${x+bw*.5} ${bot-22*s} ${x+bw} ${bot} C${x+bw*.92} ${bot-160*s} ${x+sh+40*s} ${top+40*s} ${x+sh} ${top} Q${x} ${top-30*s} ${x-sh} ${top}Z`;
  return `<g class="zg-robe">
  <path d="${p}" fill="#2f63a8" stroke="#2b1d18" stroke-width="8" stroke-linejoin="round" transform="translate(0 ${10*s})"/>
  <path d="${p}" fill="#f7f6f2" stroke="#2b1d18" stroke-width="8" stroke-linejoin="round"/>
  <path d="M${x-bw+16*s} ${bot-14*s} Q${x-bw*.5} ${bot-36*s} ${x} ${bot-20*s} Q${x+bw*.5} ${bot-36*s} ${x+bw-16*s} ${bot-14*s}" fill="none" stroke="#2f63a8" stroke-width="${18*s}" stroke-linecap="round"/>
  <path d="M${x-bw+16*s} ${bot-14*s} Q${x-bw*.5} ${bot-36*s} ${x} ${bot-20*s} Q${x+bw*.5} ${bot-36*s} ${x+bw-16*s} ${bot-14*s}" fill="none" stroke="#e8c55a" stroke-width="${4*s}" stroke-dasharray="${10*s} ${10*s}" stroke-linecap="round"/>
  <g fill="none" stroke="#d9d6cc" stroke-width="${5*s}" stroke-linecap="round">
   <path d="M${x-bw*.55} ${top+90*s} Q${x-bw*.62} ${bot-120*s} ${x-bw*.7} ${bot-50*s}"/><path d="M${x+bw*.55} ${top+90*s} Q${x+bw*.62} ${bot-120*s} ${x+bw*.7} ${bot-50*s}"/></g>
  <path d="M${x-sh-6*s} ${top+4*s} Q${x} ${top-60*s} ${x+sh+6*s} ${top+4*s} Q${x} ${top-14*s} ${x-sh-6*s} ${top+4*s}Z" fill="#2f63a8" stroke="#2b1d18" stroke-width="7" stroke-linejoin="round"/>
  <path d="M${x-sh+10*s} ${top-2*s} Q${x} ${top-44*s} ${x+sh-10*s} ${top-2*s}" fill="none" stroke="#e8c55a" stroke-width="${6*s}" stroke-linecap="round"/>
 </g>`}
};
/* đồ cầm theo tư thế: [x, y, góc, cỡ] trong toạ độ ảnh gấu.
   Tư thế có bàn tay rảnh (2 giơ tay, 3 chỉ tay, 7 nắm tay, 12 tay phải, 13 vẫy tay): (x,y) là bàn tay, đồ vẽ sau bàn tay nên cán nằm gọn trong tay.
   Tư thế khoanh tay / ôm bụng / ôm trúc: đồ cắm sau lưng, ló lên cạnh vai. */
const ZG_HAND={2:[392,292,42,1],3:[528,282,-6,1],7:[555,462,42,.62],12:[535,455,48,.9],13:[45,262,-12,1],
 4:[372,430,30,1],5:[372,440,30,1],6:[380,470,30,1],8:[390,440,30,1],9:[392,450,30,1],10:[392,450,30,1],11:[392,470,30,1]};
/* tư thế 3 vốn chỉ tay: vẽ đè bàn tay nắm lại (cùng màu, cùng nét viền) để giấu ngón trỏ */
const ZG_PAW={3:'<g transform="rotate(-28 530 279)"><ellipse cx="530" cy="279" rx="57" ry="49" fill="#382d2d"/><path d="M489.7 244.4 A57 49 0 1 1 544.8 326.3" fill="none" stroke="#281e1d" stroke-width="9" stroke-linecap="round"/></g>'};
/* bộ đã chọn: mỗi tư thế cầm quạt hoặc sách */
const ZG_ITEM={2:'book',3:'fan',4:'fan',5:'fan',6:'fan',7:'book',8:'book',9:'book',10:'fan',11:'book',12:'book',13:'fan'};
function dressZhuge(svg,n,keepBox,hold){const a=OUTFIT_ANCHOR[n];if(!a)return svg;hold=hold||ZG_ITEM[n]||'fan';
 const vb=svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);if(!vb)return svg;const W=+vb[1],H=+vb[2],id='zg'+(++ZG_UID);
 const [hx,hy,hs,hr]=a.hat,[cx,cy,cs]=a.collar,[gx,gy,ga,gk]=ZG_HAND[n]||[W*.85,H*.75,30,1];
 const L=(hold==='book'?280:330)*gk;
 /* quạt: gốc cán ở (0,0), dời xuống để chỗ cầm (40% cán) trùng (x,y); sách: bàn tay che phần dưới gáy sách */
 const held=[2,3,7,12,13].includes(+n),bo=held?0:L*.22;
 const item=hold==='book'?`<g transform="translate(${bo} ${held?L*.12:-L*.02})">${ZG_PARTS.book(L)}</g>`:`<g transform="translate(0 ${L*.34*.4})">${ZG_PARTS.fan(L,id)}</g>`;
 const behind=`<g class="zg-back">${ZG_PARTS.robe(cx,cy,cs,W,H)}<g class="zg-hold" transform="translate(${gx} ${gy}) rotate(${hold==='book'?ga*.4:ga})">${item}</g></g>`;
 const front=`<g class="zg">${ZG_PAW[n]||''}<g transform="translate(${hx} ${hy}) rotate(${hr}) scale(${hs})">${ZG_PARTS.hat(id)}</g></g>`;
 let out=svg.replace(/(<svg[^>]*>)/,'$1'+behind).replace(/<\/svg>\s*$/,front+'</svg>');
 if(!keepBox)out=out.replace(/viewBox="0 0 ([\d.]+) ([\d.]+)"/,(m,w,h)=>`viewBox="${-w*.36} -170 ${w*1.72} ${+h+200}"`);
 return out}
if(typeof window!=='undefined')window.dressZhuge=dressZhuge;
