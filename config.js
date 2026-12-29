/* Bản Firebase: học viên đăng nhập bằng tài khoản cô Lê Hằng cấp (login:true) */
/* Điền thông tin dự án Supabase (Project URL + anon public key). Để trống thì game vẫn chạy, chỉ không lưu dữ liệu. */
window.HT_CFG={
  url:'https://dgtbjqindilnktatynek.supabase.co',
  key:'sb_publishable_E1ze77RHkycuyS89xiaX3g_fy9zTZR8',
  login:true
};

/* Máy nào còn giữ trang cũ (chưa có màn đăng nhập) thì tự tải bản mới. File này luôn được hỏi lại máy chủ nên trang cũ cũng đọc được. */
(function(){
  if(!document.getElementById('whof')||document.querySelector('.flg'))return;
  document.documentElement.style.visibility='hidden';
  var n=0;try{n=+sessionStorage.getItem('htNew')||0;sessionStorage.setItem('htNew',n+1)}catch(e){n=/[?&]moi=/.test(location.search)?1:0}
  function go(){if(n<1)location.reload();else location.replace(location.pathname+'?moi='+Date.now())}
  if(n>3){document.documentElement.style.visibility='';document.body.innerHTML='<p style="font:700 18px system-ui;text-align:center;padding:30vh 24px 0">Game có bản mới. Bạn đóng hẳn trang rồi mở lại giúp nhé!</p>';window.stop&&window.stop();return}
  if(window.fetch)fetch(location.href,{cache:'reload'}).then(go,go);else go();
})();
