/* Phân tích kết quả học của một học viên, dùng chung cho màn Tài khoản và trang quản lý.
   Đầu vào: kết quả của hàm student_report trên máy chủ. */
window.HOSO=(()=>{
const SK={
 nghe:{n:'Nghe',zh:'听力',t:['listen','lmean','lsent','lpic'],ok:'Nghe rất tốt',up:'Nghe thêm mỗi ngày 5 phút. Bấm 慢 nghe chậm một lần, rồi nghe lại ở tốc độ thường.'},
 am:{n:'Pinyin, thanh điệu',zh:'拼音',t:['tone','py'],ok:'Nắm chắc pinyin và thanh điệu',up:'Đọc to từng từ theo loa rồi mới chọn. Chú ý cặp thanh 2 và thanh 3.'},
 tu:{n:'Từ vựng',zh:'词汇',t:['mean','match','memo','flash','rev','see','body','map','pgrid','vq'],ok:'Vốn từ vững',up:'Mỗi ngày ôn 10 từ, và đặt một câu ngắn với từ khó nhất.'},
 ngu:{n:'Ngữ pháp, đặt câu',zh:'语法',t:['fill','order','half','pick'],ok:'Đặt câu và dùng ngữ pháp tốt',up:'Tìm động từ chính trước, rồi đặt thời gian và nơi chốn lên trước động từ.'},
 doc:{n:'Đọc hiểu',zh:'阅读',t:['sent','read','tf'],ok:'Đọc hiểu nhanh và chắc',up:'Đọc câu hỏi trước, sau đó tìm từ khoá trong câu hoặc đoạn văn.'},
 viet:{n:'Viết chữ, tự gõ',zh:'书写',t:['write','type'],ok:'Nhớ mặt chữ tốt',up:'Xem lại thứ tự nét, viết mỗi chữ 3 lần, rồi thử viết khi ẩn chữ mờ.'}};
const dk=d=>new Date(d.getTime()+7*36e5).toISOString().slice(0,10);/* ngày theo giờ Việt Nam */
function analyse(r){r=r||{};const T=r.types||{},L=(r.levels||[]).filter(x=>x.c!=='onlai');
 const skills=Object.entries(SK).map(([k,s])=>{let n=0,ok=0;s.t.forEach(t=>{const a=T[t];if(a){n+=a[0];ok+=a[1]}});return{k,...s,cnt:n,ok_:ok,pct:n?Math.round(ok/n*100):null}});
 const ans=r.ans||0,days=r.days||{},avg=ans?r.ok/ans*100:0,en=skills.filter(s=>s.cnt>=10);
 /* chuỗi ngày học liên tiếp, tính tới hôm nay hoặc hôm qua */
 let streak=0,longest=0;{const t=Date.now();let i=days[dk(new Date(t))]?0:1;while(days[dk(new Date(t-i*864e5))]){streak++;i++}
  const ks=Object.keys(days).sort();let c=0,p=0;ks.forEach(k=>{const x=Date.parse(k);c=x-p===864e5?c+1:1;p=x;longest=Math.max(longest,c)})}
 const strong=en.filter(s=>s.pct>=85).sort((a,b)=>b.pct-a.pct).slice(0,3);
 /* cần cải thiện: phần thấp hơn hẳn mức của chính bạn ấy; nếu đều cao thì không ép phải có */
 const improve=en.filter(s=>!strong.slice(0,2).includes(s)&&(s.pct<85||s.pct<avg-4)).sort((a,b)=>a.pct-b.pct).slice(0,2);
 const rare=skills.filter(s=>s.cnt<10).slice(0,2);
 const won=L.filter(x=>x.w>0),full=L.filter(x=>x.s>=3),good=[];
 if(full.length)good.push(`Đạt 3 sao ở ${full.length} bài`);
 if(won.length)good.push(`Đã hoàn thành ${won.length} bài`);
 if((r.best_streak||0)>=5)good.push(`Từng trả lời đúng ${r.best_streak} câu liên tiếp`);
 if(longest>=2)good.push(`Học đều ${longest} ngày liền`);
 if(ans>=100)good.push(`Đã luyện ${ans.toLocaleString('vi-VN')} câu`);
 return{skills,strong,improve,rare,good,streak,longest,won:won.length,full:full.length,ans,avg:Math.round(avg),L,days,enough:ans>=20}}
const dur=s=>s<3600?`${Math.max(s?1:0,Math.round(s/60))} phút`:`${Math.floor(s/3600)} giờ ${Math.round(s%3600/60)} phút`;
const last14=days=>[...Array(14)].map((_,i)=>{const d=new Date(Date.now()-(13-i)*864e5),k=dk(d);return{k,n:days[k]||0,l:+k.slice(8)}});
return{SK,analyse,dur,last14,dk}})();
