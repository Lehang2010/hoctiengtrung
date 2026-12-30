/* Hình minh hoạ các chế độ ở màn chính: gấu trúc tự vẽ, tông màu theo từng khối nút.
   modeArt(key) trả về SVG; màu nét lấy từ biến CSS --d (nét đậm) của nút. */
(()=>{
const K='var(--k)';/* màu nét viền + mảng tối của gấu trúc */
/* đầu gấu trúc, tâm (0,0), rộng ~72 */
const head=(eyes,mouth,hat='')=>`<g class="mh">
 <g class="mear"><circle cx="-25" cy="-21" r="11.5" fill="${K}" stroke="${K}" stroke-width="2.4"/><circle cx="-24" cy="-19" r="5" fill="#fff" opacity=".18"/></g>
 <g class="mear r"><circle cx="25" cy="-21" r="11.5" fill="${K}" stroke="${K}" stroke-width="2.4"/><circle cx="24" cy="-19" r="5" fill="#fff" opacity=".18"/></g>
 <path d="M0-31C24-31 37-17 37 2 37 21 21 30 0 30S-37 21-37 2C-37-17-24-31 0-31Z" fill="#fff" stroke="${K}" stroke-width="2.6"/>
 <path d="M35 8C32 22 17 28 0 28S-32 22-35 8C-29 18-16 23 0 23S29 18 35 8Z" fill="${K}" opacity=".13"/>
 <path d="M-5-30Q-3-37-1-31Q3-39 5-30" fill="#fff" stroke="${K}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
 <ellipse cx="-15" cy="0" rx="9.6" ry="11.6" transform="rotate(28 -15 0)" fill="${K}"/><ellipse cx="15" cy="0" rx="9.6" ry="11.6" transform="rotate(-28 15 0)" fill="${K}"/>
 ${eyes}
 <ellipse cx="-25" cy="13" rx="5.6" ry="3.6" fill="#ff8fa3" opacity=".85"/><ellipse cx="25" cy="13" rx="5.6" ry="3.6" fill="#ff8fa3" opacity=".85"/>
 <path d="M-4.2 8.2Q0 6 4.2 8.2 3.4 12 0 12.4-3.4 12-4.2 8.2Z" fill="#33211c"/>
 ${mouth}${hat}</g>`;
const eye=x=>`<g class="mey"><circle cx="${x}" cy="0" r="6" fill="#fff"/><circle cx="${x*.93}" cy=".4" r="4.5" fill="#2b1b17"/><circle cx="${x*.93+1.5}" cy="-1.6" r="1.7" fill="#fff"/><circle cx="${x*.93-1.6}" cy="2" r=".8" fill="#fff"/></g>`;
const arc=x=>`<path d="M${x-5.2} 2Q${x}-6 ${x+5.2} 2" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;
const E={open:eye(-14)+eye(14),happy:arc(-14.5)+arc(14.5),wink:eye(-14)+arc(14.5)};
const M={smile:`<path d="M-7 14.5Q-3.5 19 0 14.6 3.5 19 7 14.5" fill="none" stroke="#33211c" stroke-width="2.2" stroke-linecap="round"/>`,
 big:`<path d="M-7 14Q0 16.5 7 14 7 24 0 24.4-7 24-7 14Z" fill="#7a2420" stroke="#33211c" stroke-width="1.8" stroke-linejoin="round"/><path d="M-4.6 20.6Q0 17.6 4.6 20.6 3 24 0 24-3 24-4.6 20.6Z" fill="#ff7f7a"/>`};
const paw=(x,y,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r})"><ellipse rx="9.5" ry="8" fill="${K}" stroke="${K}" stroke-width="2"/><path d="M-3-6V-3M1-6.6V-3.4M5-5.6V-2.8" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".45"/></g>`;
const star=(x,y,s,c='#fff')=>`<path class="mst" style="transform-origin:${x}px ${y}px" d="M${x} ${y-s}Q${x+s*.18} ${y-s*.18} ${x+s} ${y} ${x+s*.18} ${y+s*.18} ${x} ${y+s} ${x-s*.18} ${y+s*.18} ${x-s} ${y} ${x-s*.18} ${y-s*.18} ${x} ${y-s}Z" fill="${c}"/>`;
const O='stroke="#4a2c1c" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"';
const body=(cx,cy)=>`<path d="M${cx-27} ${cy+34}Q${cx-30} ${cy} ${cx} ${cy}T${cx+27} ${cy+34}Z" fill="${K}" stroke="${K}" stroke-width="2.4"/><ellipse cx="${cx}" cy="${cy+24}" rx="17" ry="15" fill="#fff"/>`;
const at=(x,y,g,r=0,s=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${g}</g>`;
const svg=(w,h,g)=>`<svg class="mart" viewBox="0 0 ${w} ${h}" aria-hidden="true">${g}</svg>`;
const ART={
/* Ôn theo giáo trình: đội mũ cử nhân, đọc sách */
course:()=>svg(132,112,
 star(12,26,7,'#fff')+star(121,40,6,'#fff6b8')+star(18,60,4,'#fff6b8')+
 at(66,50,head(E.happy,M.big,
  `<g ${O}><path d="M-19-27Q0-34 19-27L18-17Q0-24-18-17Z" fill="#3f4f9e"/><path d="M0-49L35-34 0-21-35-34Z" fill="#5468c9"/><path d="M0-45.500L25-34.500 0-25" fill="none" stroke="#8b9bea" stroke-width="1.6"/><path class="mtas" d="M0-35Q22-33 27-29V-15" fill="none" stroke="#ffc93c" stroke-width="2.600"/><path d="M24-16H30L31.500-6H22.500Z" fill="#ffc93c"/></g>`))+
 `<g class="mbk"><g ${O}><path d="M66 80Q44 68 16 76V108Q44 101 66 110Q88 101 116 108V76Q88 68 66 80Z" fill="#e2503f"/><path d="M66 78Q46 67 21 73V102Q46 96 66 105Q86 96 111 102V73Q86 67 66 78Z" fill="#fffaf0"/><path d="M66 78V105" fill="none"/></g>
 <g stroke="#d9b98f" stroke-width="2" stroke-linecap="round" fill="none"><path d="M29 81Q43 78 57 84M29 88Q43 85 57 91M75 91Q89 85 95 87"/></g>
 <text x="89" y="86" text-anchor="middle" font-family="'Noto Sans SC','PingFang SC','Microsoft YaHei',sans-serif" font-weight="900" font-size="13" fill="#e2503f">学</text></g>`+paw(20,92,-20)+paw(112,92,20)),
/* Phiêu lưu: mũ thám hiểm, cắm cờ, la bàn */
play:()=>svg(120,96,
 star(14,20,6)+star(106,60,5,'#fff6b8')+
 `<g class="mfl" ${O}><path d="M101 88V14" stroke-width="4" stroke="#8a5a34"/><path class="mfw" d="M101 14Q109 9 116 14V32Q109 28 101 33Z" fill="#ef4e4e"/></g>`+
 body(56,72)+at(56,50,head(E.open,M.big,
  `<g ${O}><path d="M-22-22Q-22-46 0-46T22-22Z" fill="#e9c483"/><path d="M-22-27Q0-34 22-27V-20Q0-27-22-20Z" fill="#b5552f"/><path d="M-40-17Q-26-27 0-27T40-17Q26-15 0-19T-40-17Z" fill="#f6d79c"/><path d="M-13-38Q-8-42-2-42" fill="none" stroke="#fff3d3" stroke-width="2.400"/></g>`),-4)+paw(100,72,-70)+
 `<g class="mbk" ${O}><circle cx="25" cy="80" r="13" fill="#ffcf4a"/><circle cx="25" cy="80" r="8.800" fill="#fffaf0"/><path d="M25 73L28 80H22Z" fill="#ef4e4e" stroke-width="1.200"/><path d="M25 87L28 80H22Z" fill="#6aa9e0" stroke-width="1.200"/></g>`+paw(37,87,10)),
/* Gấu trúc ăn chữ: há miệng đớp bánh có chữ Hán */
anchu:()=>svg(120,96,
 star(12,16,6)+star(110,66,5,'#fff6b8')+body(60,78)+at(60,58,head(E.happy,`<path d="M-11 13Q0 16 11 13 12 28 0 28.500-12 28-11 13Z" fill="#7a2420" stroke="#33211c" stroke-width="1.800" stroke-linejoin="round"/><path d="M-7 24Q0 19 7 24 4 28 0 28-4 28-7 24Z" fill="#ff7f7a"/>`))+
 [[21,34,-12,'#ffb3c4','#e5728e','吃'],[99,30,12,'#ffe07a','#e0a92a','好']].map(([x,y,r,a,b,t])=>`<g class="mbk"><g transform="translate(${x} ${y}) rotate(${r})"><circle r="17" fill="${b}"/><g fill="${a}" stroke="${b}" stroke-width="1.600">${[0,1,2,3,4,5,6,7].map(i=>`<circle cx="${(Math.cos(i*Math.PI/4)*13).toFixed(1)}" cy="${(Math.sin(i*Math.PI/4)*13).toFixed(1)}" r="6"/>`).join('')}</g><circle r="13.500" fill="#fffdf6"/><text y="6.500" text-anchor="middle" font-family="'Noto Sans SC','PingFang SC','Microsoft YaHei',sans-serif" font-weight="900" font-size="18" fill="#4a2c1c">${t}</text></g></g>`).join('')+paw(33,84,-30)+paw(87,84,30)),
/* Học từ vựng: giơ thẻ chữ và quả táo */
vocab:()=>svg(120,96,
 star(60,9,5,'#fff6b8')+star(8,56,5)+body(60,72)+at(60,52,head(E.wink,M.big))+
 `<g class="mbk" ${O}><g transform="rotate(-12 20 50)"><rect x="5" y="24" width="30" height="38" rx="6" fill="#fffaf0"/><path d="M5 32V30Q5 24 11 24H29Q35 24 35 30V32Z" fill="#5fb4ee"/><text x="20" y="54" text-anchor="middle" font-family="'Noto Sans SC','PingFang SC','Microsoft YaHei',sans-serif" font-weight="900" font-size="19" fill="#4a2c1c" stroke="none">字</text></g></g>`+paw(24,70,-30)+
 `<g class="mfl" ${O}><path d="M101 38Q93 32 87 38T86 56Q92 66 101 61 110 66 116 56T115 38Q109 32 101 38Z" fill="#f0514b"/><path d="M101 38Q101 31 105 27" fill="none"/><path d="M104 31Q111 24 117 29 112 36 104 31Z" fill="#7bcb4f"/><path d="M90.500 45Q91 41.500 94 40.500" fill="none" stroke="#fff" stroke-width="2.600"/></g>`+paw(98,70,30)),
/* Sinh tồn: cầm trà sữa, trả tiền xu */
surv:()=>svg(120,96,
 star(104,14,6)+star(14,22,5,'#fff6b8')+body(60,72)+at(60,50,head(E.open,M.smile,
  `<g ${O}><path d="M-31-13Q-30-38 0-38T31-13Q0-23-31-13Z" fill="#ff8a4c"/><path d="M-31-13Q0-24 31-13L30-8Q0-18-30-8Z" fill="#fff"/><path d="M27-17Q42-16 46-7 34-5 24-10Z" fill="#ff8a4c"/></g>`),4)+
 `<g class="mfl" ${O}><path d="M21 42L26 24" stroke="#ef4e6a" stroke-width="4"/><path d="M7 46H33L30 80Q20 84 10 80Z" fill="#f3d2a6"/><path d="M8.200 58Q20 53 31.800 58L30 80Q20 84 10 80Z" fill="#c98d5b" stroke="none"/><path d="M5 41H35V47H5Z" fill="#fffaf0"/><g fill="#4a2c1c" stroke="none"><circle cx="14" cy="76" r="2.600"/><circle cx="20" cy="78" r="2.600"/><circle cx="26" cy="76" r="2.600"/><circle cx="17" cy="71" r="2.600"/><circle cx="23.500" cy="71" r="2.600"/></g><path d="M7 46H33L30 80Q20 84 10 80Z" fill="none"/></g>`+paw(33,72,20)+
 `<g class="mbk" ${O}><circle cx="101" cy="62" r="14" fill="#ffcf4a"/><circle cx="101" cy="62" r="9.800" fill="#ffe28a" stroke-width="1.500"/><path d="M96.500 56L101 61.500 105.500 56M101 61.500V69M97 63H105M97 66.300H105" fill="none" stroke-width="1.900"/></g>`+paw(90,76,-25)),
/* Luyện thi: buộc khăn quyết tâm, cầm bút chì và bài thi điểm cao */
exam:()=>svg(120,96,
 star(14,18,6)+star(108,18,5,'#fff6b8')+body(60,72)+at(60,50,head(E.open,M.smile,
  `<g ${O}><path d="M-35-14Q0-29 35-14L36-6Q0-21-36-6Z" fill="#ef4e4e"/><circle cx="0" cy="-19" r="4.500" fill="#fff" stroke-width="1.400"/><path d="M35-11L46-18 45-8 49-1 36-7Z" fill="#ef4e4e"/></g>`))+
 `<g class="mbk" ${O}><g transform="rotate(-10 21 66)"><rect x="5" y="46" width="32" height="40" rx="4" fill="#fffaf0"/><path d="M11 72H31M11 78H26" stroke="#c9b2e8" stroke-width="2.600"/><text x="21" y="66" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="15" fill="#e2503f" stroke="none">100</text></g></g>`+paw(36,82,15)+
 `<g class="mfl" ${O}><g transform="rotate(24 101 58)"><path d="M95 38H107V76H95Z" fill="#ffc93c"/><path d="M95 76H107L101 88Z" fill="#ffe7c2"/><path d="M99 84L101 88 103 84Z" fill="#4a2c1c" stroke-width="1"/><path d="M95 38V33Q95 30 98 30H104Q107 30 107 33V38Z" fill="#ff9fb4"/></g></g>`+paw(94,72,-20))};
window.modeArt=k=>ART[k]?ART[k]():'';
window.pawMark='<svg class="pmk" viewBox="0 0 40 36" aria-hidden="true"><path d="M20 15C27 15 32 22 32 28 32 33 28 35 24.500 34Q20 32.500 15.500 34C12 35 8 33 8 28 8 22 13 15 20 15Z"/><ellipse cx="5.500" cy="15" rx="4" ry="5.200" transform="rotate(-24 5.500 15)"/><ellipse cx="14.500" cy="6.800" rx="4.200" ry="5.800" transform="rotate(-8 14.500 6.800)"/><ellipse cx="25.500" cy="6.800" rx="4.200" ry="5.800" transform="rotate(8 25.500 6.800)"/><ellipse cx="34.500" cy="15" rx="4" ry="5.200" transform="rotate(24 34.500 15)"/></svg>';
window.leafMark='<svg class="lfm" viewBox="0 0 60 34" aria-hidden="true"><path d="M8 0Q18 12 12 30 2 16 8 0ZM28 0Q38 14 30 34 20 18 28 0ZM47 0Q58 10 53 27 42 15 47 0Z"/></svg>';
document.querySelectorAll('[data-art]').forEach(e=>e.innerHTML=window.modeArt(e.dataset.art));
document.querySelectorAll('[data-mark]').forEach(e=>e.innerHTML=window[e.dataset.mark+'Mark']);
})();
