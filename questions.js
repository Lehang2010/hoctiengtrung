/* Bộ câu hỏi mặc định + bộ sinh câu hỏi. Dùng chung cho game và trang quản trị.
   Khi cô bấm Publish trong trang quản trị, game sẽ lấy bộ câu hỏi từ Supabase thay cho bộ mặc định này.
   W: từ vựng {h: chữ Hán, p: pinyin, v: nghĩa} -> tự sinh câu Chọn nghĩa, Nghe, Pinyin, Chọn chữ Hán, Đúng/Sai, Nối cặp
   F: điền từ {s0: phần trước, a: đáp án, s1: phần sau, o: 3 đáp án nhiễu, p: pinyin, v: nghĩa}
   O: xếp câu {w: các từ theo đúng thứ tự, alt: các cách xếp khác cũng đúng, p: pinyin, v: nghĩa} */
(function(){
const DEFAULT=[
{"zh":"你好","py":"nǐ hǎo","vi":"Chào hỏi","bg":1,
 "W":[
  {"h":"你好","p":"nǐ hǎo","v":"Xin chào"},
  {"h":"谢谢","p":"xièxie","v":"Cảm ơn"},
  {"h":"再见","p":"zàijiàn","v":"Tạm biệt"},
  {"h":"对不起","p":"duìbuqǐ","v":"Xin lỗi"},
  {"h":"没关系","p":"méi guānxi","v":"Không sao đâu"},
  {"h":"不客气","p":"bú kèqi","v":"Không có gì"},
  {"h":"我","p":"wǒ","v":"Tôi"},
  {"h":"你","p":"nǐ","v":"Bạn"},
  {"h":"他","p":"tā","v":"Anh ấy"},
  {"h":"我们","p":"wǒmen","v":"Chúng tôi"},
  {"h":"名字","p":"míngzi","v":"Tên"},
  {"h":"老师","p":"lǎoshī","v":"Giáo viên"},
  {"h":"学生","p":"xuésheng","v":"Học sinh"},
  {"h":"同学","p":"tóngxué","v":"Bạn cùng lớp"},
  {"h":"朋友","p":"péngyou","v":"Bạn bè"},
  {"h":"中国","p":"Zhōngguó","v":"Trung Quốc"},
  {"h":"人","p":"rén","v":"Người"},
  {"h":"叫","p":"jiào","v":"Gọi, tên là"},
  {"h":"认识","p":"rènshi","v":"Quen biết"},
  {"h":"高兴","p":"gāoxìng","v":"Vui vẻ"}],
 "F":[
  {"s0":"你叫什么","a":"名字","s1":"？","o":["老师","朋友","中国"],"p":"Nǐ jiào shénme míngzi?","v":"Bạn tên là gì?"},
  {"s0":"我","a":"是","s1":"学生。","o":["去","喝","看"],"p":"Wǒ shì xuésheng.","v":"Tôi là học sinh."},
  {"s0":"认识你很","a":"高兴","s1":"！","o":["名字","学生","中国"],"p":"Rènshi nǐ hěn gāoxìng!","v":"Rất vui được quen bạn!"},
  {"s0":"你是哪","a":"国","s1":"人？","o":["本","口","岁"],"p":"Nǐ shì nǎ guó rén?","v":"Bạn là người nước nào?"},
  {"s0":"她是我的","a":"朋友","s1":"。","o":["再见","谢谢","对不起"],"p":"Tā shì wǒ de péngyou.","v":"Cô ấy là bạn của tôi."},
  {"s0":"我是","a":"中国","s1":"人。","o":["名字","谢谢","高兴"],"p":"Wǒ shì Zhōngguó rén.","v":"Tôi là người Trung Quốc."},
  {"s0":"老师，你","a":"好","s1":"！","o":["是","叫","不"],"p":"Lǎoshī, nǐ hǎo!","v":"Em chào thầy cô!"},
  {"s0":"他","a":"叫","s1":"王明。","o":["好","吗","呢"],"p":"Tā jiào Wáng Míng.","v":"Anh ấy tên là Vương Minh."}],
 "O":[
  {"w":["我","是","学生"],"alt":[],"p":"Wǒ shì xuésheng.","v":"Tôi là học sinh."},
  {"w":["你","叫","什么","名字"],"alt":[],"p":"Nǐ jiào shénme míngzi?","v":"Bạn tên là gì?"},
  {"w":["认识","你","很","高兴"],"alt":[],"p":"Rènshi nǐ hěn gāoxìng.","v":"Rất vui được quen bạn."},
  {"w":["她","是","我的","老师"],"alt":[],"p":"Tā shì wǒ de lǎoshī.","v":"Cô ấy là cô giáo của tôi."},
  {"w":["我们","是","同学"],"alt":[],"p":"Wǒmen shì tóngxué.","v":"Chúng tôi là bạn cùng lớp."},
  {"w":["你","是","中国人","吗"],"alt":[],"p":"Nǐ shì Zhōngguó rén ma?","v":"Bạn là người Trung Quốc à?"},
  {"w":["他","不","是","老师"],"alt":[],"p":"Tā bú shì lǎoshī.","v":"Anh ấy không phải giáo viên."}]},
{"zh":"数字","py":"shùzì","vi":"Số đếm","bg":3,
 "W":[
  {"h":"一","p":"yī","v":"Số 1"},
  {"h":"二","p":"èr","v":"Số 2"},
  {"h":"三","p":"sān","v":"Số 3"},
  {"h":"四","p":"sì","v":"Số 4"},
  {"h":"五","p":"wǔ","v":"Số 5"},
  {"h":"六","p":"liù","v":"Số 6"},
  {"h":"七","p":"qī","v":"Số 7"},
  {"h":"八","p":"bā","v":"Số 8"},
  {"h":"九","p":"jiǔ","v":"Số 9"},
  {"h":"十","p":"shí","v":"Số 10"},
  {"h":"零","p":"líng","v":"Số 0"},
  {"h":"几","p":"jǐ","v":"Mấy"},
  {"h":"多少","p":"duōshao","v":"Bao nhiêu"},
  {"h":"岁","p":"suì","v":"Tuổi"},
  {"h":"块","p":"kuài","v":"Đồng (tiền)"},
  {"h":"钱","p":"qián","v":"Tiền"},
  {"h":"本","p":"běn","v":"Quyển"},
  {"h":"多","p":"duō","v":"Nhiều"},
  {"h":"少","p":"shǎo","v":"Ít"}],
 "F":[
  {"s0":"一、二、三、","a":"四","s1":"、五","o":["六","七","十"],"p":"yī, èr, sān, sì, wǔ","v":"1, 2, 3, 4, 5"},
  {"s0":"七、八、九、","a":"十","s1":"","o":["一","二","四"],"p":"qī, bā, jiǔ, shí","v":"7, 8, 9, 10"},
  {"s0":"你今年几","a":"岁","s1":"？","o":["本","块","个"],"p":"Nǐ jīnnián jǐ suì?","v":"Năm nay bạn mấy tuổi?"},
  {"s0":"这个多少","a":"钱","s1":"？","o":["岁","人","书"],"p":"Zhège duōshao qián?","v":"Cái này bao nhiêu tiền?"},
  {"s0":"我有三","a":"本","s1":"书。","o":["岁","口","点"],"p":"Wǒ yǒu sān běn shū.","v":"Tôi có ba quyển sách."},
  {"s0":"这本书二十","a":"块","s1":"钱。","o":["本","岁","个"],"p":"Zhè běn shū èrshí kuài qián.","v":"Quyển sách này 20 đồng."},
  {"s0":"你家有","a":"几","s1":"口人？","o":["是","很","不"],"p":"Nǐ jiā yǒu jǐ kǒu rén?","v":"Nhà bạn có mấy người?"},
  {"s0":"我有一","a":"个","s1":"朋友。","o":["本","块","岁"],"p":"Wǒ yǒu yí gè péngyou.","v":"Tôi có một người bạn."}],
 "O":[
  {"w":["我","有","三","本","书"],"alt":[],"p":"Wǒ yǒu sān běn shū.","v":"Tôi có ba quyển sách."},
  {"w":["我","今年","八","岁"],"alt":["今年我八岁"],"p":"Wǒ jīnnián bā suì.","v":"Năm nay tôi 8 tuổi."},
  {"w":["这个","多少","钱"],"alt":[],"p":"Zhège duōshao qián?","v":"Cái này bao nhiêu tiền?"},
  {"w":["你","家","有","几","口","人"],"alt":[],"p":"Nǐ jiā yǒu jǐ kǒu rén?","v":"Nhà bạn có mấy người?"},
  {"w":["我","有","两","个","朋友"],"alt":[],"p":"Wǒ yǒu liǎng gè péngyou.","v":"Tôi có hai người bạn."},
  {"w":["苹果","五","块","钱"],"alt":[],"p":"Píngguǒ wǔ kuài qián.","v":"Táo giá 5 đồng."}]},
{"zh":"家人","py":"jiārén","vi":"Gia đình","bg":2,
 "W":[
  {"h":"爸爸","p":"bàba","v":"Bố"},
  {"h":"妈妈","p":"māma","v":"Mẹ"},
  {"h":"哥哥","p":"gēge","v":"Anh trai"},
  {"h":"姐姐","p":"jiějie","v":"Chị gái"},
  {"h":"弟弟","p":"dìdi","v":"Em trai"},
  {"h":"妹妹","p":"mèimei","v":"Em gái"},
  {"h":"儿子","p":"érzi","v":"Con trai"},
  {"h":"女儿","p":"nǚ'ér","v":"Con gái"},
  {"h":"家","p":"jiā","v":"Nhà, gia đình"},
  {"h":"爱","p":"ài","v":"Yêu"},
  {"h":"狗","p":"gǒu","v":"Con chó"},
  {"h":"猫","p":"māo","v":"Con mèo"},
  {"h":"先生","p":"xiānsheng","v":"Ông, chồng"},
  {"h":"住","p":"zhù","v":"Sống, ở"},
  {"h":"有","p":"yǒu","v":"Có"},
  {"h":"没有","p":"méiyǒu","v":"Không có"},
  {"h":"和","p":"hé","v":"Và"},
  {"h":"大","p":"dà","v":"To, lớn"},
  {"h":"小","p":"xiǎo","v":"Nhỏ"},
  {"h":"医生","p":"yīshēng","v":"Bác sĩ"},
  {"h":"工作","p":"gōngzuò","v":"Làm việc"}],
 "F":[
  {"s0":"这","a":"是","s1":"我妈妈。","o":["有","吃","去"],"p":"Zhè shì wǒ māma.","v":"Đây là mẹ tôi."},
  {"s0":"我","a":"有","s1":"一个哥哥。","o":["在","叫","吃"],"p":"Wǒ yǒu yí gè gēge.","v":"Tôi có một anh trai."},
  {"s0":"我爸爸是","a":"医生","s1":"。","o":["狗","住","和"],"p":"Wǒ bàba shì yīshēng.","v":"Bố tôi là bác sĩ."},
  {"s0":"你家","a":"在","s1":"哪儿？","o":["是","有","爱"],"p":"Nǐ jiā zài nǎr?","v":"Nhà bạn ở đâu?"},
  {"s0":"我","a":"爱","s1":"猫，也爱狗。","o":["叫","住","是"],"p":"Wǒ ài māo, yě ài gǒu.","v":"Tôi yêu mèo, cũng yêu chó."},
  {"s0":"爸爸","a":"和","s1":"妈妈都工作。","o":["的","吗","很"],"p":"Bàba hé māma dōu gōngzuò.","v":"Bố và mẹ đều đi làm."},
  {"s0":"我没有","a":"妹妹","s1":"。","o":["家","大","住"],"p":"Wǒ méiyǒu mèimei.","v":"Tôi không có em gái."},
  {"s0":"她的女儿很","a":"小","s1":"。","o":["狗","住","在"],"p":"Tā de nǚ'ér hěn xiǎo.","v":"Con gái cô ấy còn nhỏ."}],
 "O":[
  {"w":["我","爱","我的","家"],"alt":[],"p":"Wǒ ài wǒ de jiā.","v":"Tôi yêu gia đình tôi."},
  {"w":["我","有","一个","姐姐"],"alt":[],"p":"Wǒ yǒu yí gè jiějie.","v":"Tôi có một chị gái."},
  {"w":["我","爸爸","是","医生"],"alt":[],"p":"Wǒ bàba shì yīshēng.","v":"Bố tôi là bác sĩ."},
  {"w":["你","家","在","哪儿"],"alt":[],"p":"Nǐ jiā zài nǎr?","v":"Nhà bạn ở đâu?"},
  {"w":["我","没有","弟弟"],"alt":[],"p":"Wǒ méiyǒu dìdi.","v":"Tôi không có em trai."},
  {"w":["我","和","妈妈","住","在","北京"],"alt":["妈妈和我住在北京"],"p":"Wǒ hé māma zhù zài Běijīng.","v":"Tôi và mẹ sống ở Bắc Kinh."}]},
{"zh":"吃喝","py":"chī hē","vi":"Ăn uống","bg":1,
 "W":[
  {"h":"吃","p":"chī","v":"Ăn"},
  {"h":"喝","p":"hē","v":"Uống"},
  {"h":"米饭","p":"mǐfàn","v":"Cơm"},
  {"h":"面条","p":"miàntiáo","v":"Mì sợi"},
  {"h":"菜","p":"cài","v":"Món ăn"},
  {"h":"水","p":"shuǐ","v":"Nước"},
  {"h":"茶","p":"chá","v":"Trà"},
  {"h":"水果","p":"shuǐguǒ","v":"Hoa quả"},
  {"h":"苹果","p":"píngguǒ","v":"Quả táo"},
  {"h":"杯子","p":"bēizi","v":"Cái cốc"},
  {"h":"饭店","p":"fàndiàn","v":"Nhà hàng"},
  {"h":"喜欢","p":"xǐhuan","v":"Thích"},
  {"h":"想","p":"xiǎng","v":"Muốn"},
  {"h":"买","p":"mǎi","v":"Mua"},
  {"h":"商店","p":"shāngdiàn","v":"Cửa hàng"},
  {"h":"好吃","p":"hǎochī","v":"Ngon"},
  {"h":"做","p":"zuò","v":"Làm, nấu"},
  {"h":"请","p":"qǐng","v":"Mời"},
  {"h":"热","p":"rè","v":"Nóng"},
  {"h":"冷","p":"lěng","v":"Lạnh"}],
 "F":[
  {"s0":"我想","a":"喝","s1":"一杯水。","o":["吃","看","坐"],"p":"Wǒ xiǎng hē yì bēi shuǐ.","v":"Tôi muốn uống một cốc nước."},
  {"s0":"我喜欢","a":"吃","s1":"米饭。","o":["喝","读","写"],"p":"Wǒ xǐhuan chī mǐfàn.","v":"Tôi thích ăn cơm."},
  {"s0":"这个菜很","a":"好吃","s1":"！","o":["杯子","商店","水果"],"p":"Zhège cài hěn hǎochī!","v":"Món này ngon quá!"},
  {"s0":"我去商店","a":"买","s1":"水果。","o":["喝","住","叫"],"p":"Wǒ qù shāngdiàn mǎi shuǐguǒ.","v":"Tôi đi cửa hàng mua hoa quả."},
  {"s0":"你想喝","a":"茶","s1":"吗？","o":["米饭","苹果","菜"],"p":"Nǐ xiǎng hē chá ma?","v":"Bạn muốn uống trà không?"},
  {"s0":"我们去","a":"饭店","s1":"吃饭吧。","o":["杯子","医生","米饭"],"p":"Wǒmen qù fàndiàn chīfàn ba.","v":"Chúng ta đi nhà hàng ăn nhé."},
  {"s0":"","a":"请","s1":"喝茶！","o":["是","在","有"],"p":"Qǐng hē chá!","v":"Mời uống trà!"},
  {"s0":"妈妈在","a":"做","s1":"饭。","o":["喝","读","坐"],"p":"Māma zài zuò fàn.","v":"Mẹ đang nấu cơm."}],
 "O":[
  {"w":["我","喜欢","吃","苹果"],"alt":[],"p":"Wǒ xǐhuan chī píngguǒ.","v":"Tôi thích ăn táo."},
  {"w":["我","想","喝","一杯","茶"],"alt":[],"p":"Wǒ xiǎng hē yì bēi chá.","v":"Tôi muốn uống một cốc trà."},
  {"w":["你","想","吃","什么"],"alt":[],"p":"Nǐ xiǎng chī shénme?","v":"Bạn muốn ăn gì?"},
  {"w":["这个","菜","很","好吃"],"alt":[],"p":"Zhège cài hěn hǎochī.","v":"Món này rất ngon."},
  {"w":["我们","去","饭店","吃饭"],"alt":[],"p":"Wǒmen qù fàndiàn chīfàn.","v":"Chúng tôi đi nhà hàng ăn cơm."},
  {"w":["妈妈","在","商店","买","水果"],"alt":[],"p":"Māma zài shāngdiàn mǎi shuǐguǒ.","v":"Mẹ mua hoa quả ở cửa hàng."}]},
{"zh":"时间","py":"shíjiān","vi":"Thời gian","bg":3,
 "W":[
  {"h":"今天","p":"jīntiān","v":"Hôm nay"},
  {"h":"明天","p":"míngtiān","v":"Ngày mai"},
  {"h":"昨天","p":"zuótiān","v":"Hôm qua"},
  {"h":"现在","p":"xiànzài","v":"Bây giờ"},
  {"h":"点","p":"diǎn","v":"Giờ"},
  {"h":"分钟","p":"fēnzhōng","v":"Phút"},
  {"h":"上午","p":"shàngwǔ","v":"Buổi sáng"},
  {"h":"中午","p":"zhōngwǔ","v":"Buổi trưa"},
  {"h":"下午","p":"xiàwǔ","v":"Buổi chiều"},
  {"h":"星期天","p":"xīngqītiān","v":"Chủ nhật"},
  {"h":"年","p":"nián","v":"Năm"},
  {"h":"月","p":"yuè","v":"Tháng"},
  {"h":"号","p":"hào","v":"Ngày (trong tháng)"},
  {"h":"时候","p":"shíhou","v":"Lúc, khi"},
  {"h":"睡觉","p":"shuìjiào","v":"Ngủ"},
  {"h":"学习","p":"xuéxí","v":"Học"},
  {"h":"回","p":"huí","v":"Về"},
  {"h":"看","p":"kàn","v":"Nhìn, xem"},
  {"h":"读","p":"dú","v":"Đọc"},
  {"h":"写","p":"xiě","v":"Viết"},
  {"h":"听","p":"tīng","v":"Nghe"},
  {"h":"说","p":"shuō","v":"Nói"}],
 "F":[
  {"s0":"现在几","a":"点","s1":"？","o":["岁","本","口"],"p":"Xiànzài jǐ diǎn?","v":"Bây giờ là mấy giờ?"},
  {"s0":"今天星期","a":"几","s1":"？","o":["岁","本","口"],"p":"Jīntiān xīngqī jǐ?","v":"Hôm nay thứ mấy?"},
  {"s0":"我","a":"明天","s1":"去学校。","o":["杯子","医生","米饭"],"p":"Wǒ míngtiān qù xuéxiào.","v":"Ngày mai tôi đến trường."},
  {"s0":"你什么","a":"时候","s1":"回家？","o":["名字","学生","杯子"],"p":"Nǐ shénme shíhou huí jiā?","v":"Khi nào bạn về nhà?"},
  {"s0":"我每天晚上十点","a":"睡觉","s1":"。","o":["杯子","米饭","中国"],"p":"Wǒ měitiān wǎnshang shí diǎn shuìjiào.","v":"Tối nào tôi cũng ngủ lúc 10 giờ."},
  {"s0":"今天是十二月九","a":"号","s1":"。","o":["岁","点","本"],"p":"Jīntiān shì shí'èr yuè jiǔ hào.","v":"Hôm nay là ngày 9 tháng 12."},
  {"s0":"我在","a":"学习","s1":"汉语。","o":["睡觉","回","昨天"],"p":"Wǒ zài xuéxí Hànyǔ.","v":"Tôi đang học tiếng Trung."},
  {"s0":"请等我五","a":"分钟","s1":"。","o":["号","年","月"],"p":"Qǐng děng wǒ wǔ fēnzhōng.","v":"Đợi tôi 5 phút nhé."}],
 "O":[
  {"w":["我","明天","去","学校"],"alt":["明天我去学校"],"p":"Wǒ míngtiān qù xuéxiào.","v":"Ngày mai tôi đến trường."},
  {"w":["现在","几","点"],"alt":[],"p":"Xiànzài jǐ diǎn?","v":"Bây giờ là mấy giờ?"},
  {"w":["我","下午","三点","回家"],"alt":["下午三点我回家"],"p":"Wǒ xiàwǔ sān diǎn huí jiā.","v":"Ba giờ chiều tôi về nhà."},
  {"w":["今天","星期","几"],"alt":[],"p":"Jīntiān xīngqī jǐ?","v":"Hôm nay thứ mấy?"},
  {"w":["我","每天","学习","汉语"],"alt":["每天我学习汉语"],"p":"Wǒ měitiān xuéxí Hànyǔ.","v":"Ngày nào tôi cũng học tiếng Trung."},
  {"w":["我","昨天","看了","电影"],"alt":["昨天我看了电影"],"p":"Wǒ zuótiān kàn le diànyǐng.","v":"Hôm qua tôi đã xem phim."}]}
];

const rnd=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const TONES={a:'āáǎà',e:'ēéěè',i:'īíǐì',o:'ōóǒò',u:'ūúǔù','ü':'ǖǘǚǜ'};
const TONED={};for(const b in TONES)[...TONES[b]].forEach((c,k)=>TONED[c]=[b,k]);
const HAS_TONE=/[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/;
function toneVariants(py,n=3){const pos=[...py].map((c,i)=>TONED[c]?i:-1).filter(i=>i>=0),out=new Set();
 for(let t=0;t<60&&out.size<n;t++){const ch=[...py];pos.forEach(i=>{const[b,k]=TONED[ch[i]];let nk=Math.random()*4|0;if(pos.length===1)nk=(k+1+(Math.random()*3|0))%4;ch[i]=TONES[b][nk]});const s=ch.join('');if(s!==py)out.add(s)}
 return[...out]}
const T=s=>String(s==null?'':s).trim();

/* chuyển bộ câu hỏi (dạng lưu trữ) sang dạng game dùng */
function compile(bank){return bank.map(b=>({zh:T(b.zh),py:T(b.py),vi:T(b.vi),bg:+b.bg||1,
 W:(b.W||[]).map(w=>({h:T(w.h),p:T(w.p),v:T(w.v)})).filter(w=>w.h&&w.p&&w.v),
 F:(b.F||[]).map(f=>({t:'fill',s:[T(f.s0),T(f.s1)],a:T(f.a),o:(f.o||[]).map(T).filter(Boolean),p:T(f.p),v:T(f.v)})).filter(f=>f.a&&f.o.length>=3),
 O:(b.O||[]).map(o=>{const w=(o.w||[]).map(T).filter(Boolean);return{t:'order',w,ans:[w.join(''),...(o.alt||[]).map(x=>T(x).replace(/\s+/g,'')).filter(Boolean)],p:T(o.p),v:T(o.v)}}).filter(o=>o.w.length>=2)}))}

/* kiểm tra trước khi publish: trả về danh sách lỗi (rỗng = hợp lệ) */
function validate(bank){const err=[];if(!Array.isArray(bank)||!bank.length)return['Chưa có màn nào'];
 compile(bank).forEach((l,i)=>{const n=`Màn ${i+1}${l.vi?' ('+l.vi+')':''}`;
  if(!l.vi)err.push(`${n}: chưa có tên màn`);
  const W=l.W,mv=new Set(W.map(w=>w.v)).size;
  if(W.length<8)err.push(`${n}: cần ít nhất 8 từ vựng (đang có ${W.length})`);
  else if(mv<6)err.push(`${n}: cần ít nhất 6 nghĩa khác nhau trong từ vựng`);
  if(!W.some(w=>HAS_TONE.test(w.p)))err.push(`${n}: cần ít nhất 1 từ có pinyin mang dấu thanh`);
  const seen={};W.forEach(w=>{if(seen[w.h])err.push(`${n}: từ ${w.h} bị trùng`);seen[w.h]=1});
  if(!l.F.length)err.push(`${n}: cần ít nhất 1 câu điền từ (có đủ 3 đáp án nhiễu)`);
  l.F.forEach(f=>{if(f.o.includes(f.a))err.push(`${n}: câu điền "${f.s[0]}…${f.s[1]}" có đáp án nhiễu trùng đáp án đúng`)});
  if(!l.O.length)err.push(`${n}: cần ít nhất 1 câu xếp câu`)});
 return err}

function others(W,x,n){return shuf(W.filter(y=>y!==x&&y.v!==x.v&&y.p.toLowerCase()!==x.p.toLowerCase()&&y.h!==x.h)).slice(0,n)}
function makeQ(l,t,used){const W=l.W,fresh=shuf(W.filter(w=>!used.has(w.h))),x=fresh[0]||rnd(W);used.add(x.h);
 if(t==='mean')return{t,h:x.h,p:x.p,a:x.v,o:others(W,x,3).map(y=>y.v)};
 if(t==='listen')return{t,h:x.h,p:x.p,v:x.v,o:others(W,x,3).map(y=>y.h)};
 if(t==='rev')return{t,h:x.h,p:x.p,v:x.v,o:others(W,x,3).map(y=>y.h)};
 if(t==='tone'){const y=fresh.find(w=>HAS_TONE.test(w.p))||W.find(w=>HAS_TONE.test(w.p))||x;used.add(y.h);return{t,h:y.h,a:y.p,o:toneVariants(y.p),v:y.v}}
 if(t==='tf'){const ok=Math.random()<.5,c=ok?x.v:others(W,x,1)[0].v;return{t,h:x.h,p:x.p,c,ok,v:x.v}}
 if(t==='match'){const ps=[x,...others(W,x,12).filter((y,i,a)=>a.findIndex(z=>z.v===y.v)===i)].slice(0,4);ps.forEach(y=>used.add(y.h));return{t,pairs:ps.map(y=>[y.h,y.p,y.v])}}}
/* một lượt chơi: 8 câu, câu dễ (chọn nghĩa) mở đầu, xếp câu để cuối */
function buildQ(l){const used=new Set();
 const mid=shuf(['listen','rev','tone','tf','match',rnd(l.F)]).map(t=>typeof t==='string'?makeQ(l,t,used):t);
 return[makeQ(l,'mean',used),...mid,rnd(l.O)]}

window.HTQB={DEFAULT,compile,validate,buildQ};
})();
