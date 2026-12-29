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
  {"w":["我","昨天","看了","电影"],"alt":["昨天我看了电影"],"p":"Wǒ zuótiān kàn le diànyǐng.","v":"Hôm qua tôi đã xem phim."}]},
{"zh":"天气","py":"tiānqì","vi":"Thời tiết","bg":2,
 "W":[
  {"h":"天气","p":"tiānqì","v":"Thời tiết"},
  {"h":"下雨","p":"xià yǔ","v":"Mưa"},
  {"h":"冷","p":"lěng","v":"Lạnh"},
  {"h":"热","p":"rè","v":"Nóng"},
  {"h":"太阳","p":"tàiyáng","v":"Mặt trời"},
  {"h":"雪","p":"xuě","v":"Tuyết"},
  {"h":"风","p":"fēng","v":"Gió"},
  {"h":"怎么样","p":"zěnmeyàng","v":"Thế nào"},
  {"h":"衣服","p":"yīfu","v":"Quần áo"},
  {"h":"穿","p":"chuān","v":"Mặc"},
  {"h":"伞","p":"sǎn","v":"Cái ô"},
  {"h":"春天","p":"chūntiān","v":"Mùa xuân"},
  {"h":"夏天","p":"xiàtiān","v":"Mùa hè"},
  {"h":"秋天","p":"qiūtiān","v":"Mùa thu"},
  {"h":"冬天","p":"dōngtiān","v":"Mùa đông"},
  {"h":"会","p":"huì","v":"Sẽ (có thể xảy ra)"}],
 "F":[
  {"s0":"今天天气","a":"怎么样","s1":"？","o":["衣服","太阳","冬天"],"p":"Jīntiān tiānqì zěnmeyàng?","v":"Hôm nay thời tiết thế nào?"},
  {"s0":"今天很","a":"冷","s1":"。","o":["衣服","伞","风"],"p":"Jīntiān hěn lěng.","v":"Hôm nay rất lạnh."},
  {"s0":"明天会","a":"下雨","s1":"。","o":["衣服","太阳","冬天"],"p":"Míngtiān huì xià yǔ.","v":"Ngày mai trời sẽ mưa."},
  {"s0":"夏天很","a":"热","s1":"。","o":["伞","雪","衣服"],"p":"Xiàtiān hěn rè.","v":"Mùa hè rất nóng."},
  {"s0":"冬天会下","a":"雪","s1":"。","o":["热","衣服","天气"],"p":"Dōngtiān huì xià xuě.","v":"Mùa đông có tuyết rơi."},
  {"s0":"下雨了，带","a":"伞","s1":"吧。","o":["雪","风","热"],"p":"Xià yǔ le, dài sǎn ba.","v":"Trời mưa rồi, mang ô theo nhé."},
  {"s0":"天冷了，多","a":"穿","s1":"衣服。","o":["下","喝","吃"],"p":"Tiān lěng le, duō chuān yīfu.","v":"Trời lạnh rồi, mặc thêm áo vào."}],
 "O":[
  {"w":["今天","天气","怎么样"],"alt":[],"p":"Jīntiān tiānqì zěnmeyàng?","v":"Hôm nay thời tiết thế nào?"},
  {"w":["明天","会","下雨"],"alt":[],"p":"Míngtiān huì xià yǔ.","v":"Ngày mai trời sẽ mưa."},
  {"w":["今天","不","太","冷"],"alt":[],"p":"Jīntiān bú tài lěng.","v":"Hôm nay không lạnh lắm."},
  {"w":["我","喜欢","春天"],"alt":[],"p":"Wǒ xǐhuan chūntiān.","v":"Tôi thích mùa xuân."},
  {"w":["夏天","很","热"],"alt":[],"p":"Xiàtiān hěn rè.","v":"Mùa hè rất nóng."},
  {"w":["冬天","会","下","雪"],"alt":[],"p":"Dōngtiān huì xià xuě.","v":"Mùa đông có tuyết rơi."}]},
{"zh":"学校","py":"xuéxiào","vi":"Trường học","bg":1,
 "W":[
  {"h":"学校","p":"xuéxiào","v":"Trường học"},
  {"h":"学生","p":"xuésheng","v":"Học sinh"},
  {"h":"老师","p":"lǎoshī","v":"Giáo viên"},
  {"h":"同学","p":"tóngxué","v":"Bạn học"},
  {"h":"本子","p":"běnzi","v":"Quyển vở"},
  {"h":"笔","p":"bǐ","v":"Bút"},
  {"h":"桌子","p":"zhuōzi","v":"Cái bàn"},
  {"h":"椅子","p":"yǐzi","v":"Cái ghế"},
  {"h":"汉字","p":"Hànzì","v":"Chữ Hán"},
  {"h":"写","p":"xiě","v":"Viết"},
  {"h":"读","p":"dú","v":"Đọc"},
  {"h":"认识","p":"rènshi","v":"Quen, biết (chữ, người)"},
  {"h":"字","p":"zì","v":"Chữ"},
  {"h":"上课","p":"shàng kè","v":"Vào học"},
  {"h":"下课","p":"xià kè","v":"Tan học"},
  {"h":"考试","p":"kǎoshì","v":"Thi, bài thi"},
  {"h":"问题","p":"wèntí","v":"Câu hỏi, vấn đề"},
  {"h":"教室","p":"jiàoshì","v":"Phòng học"},
  {"h":"会","p":"huì","v":"Biết (làm gì)"}],
 "F":[
  {"s0":"我们的","a":"老师","s1":"很好。","o":["桌子","本子","下课"],"p":"Wǒmen de lǎoshī hěn hǎo.","v":"Cô giáo của chúng tôi rất tốt."},
  {"s0":"我会写这个","a":"字","s1":"。","o":["椅子","同学","考试"],"p":"Wǒ huì xiě zhège zì.","v":"Tôi biết viết chữ này."},
  {"s0":"八点","a":"上课","s1":"。","o":["桌子","汉字","本子"],"p":"Bā diǎn shàng kè.","v":"8 giờ vào học."},
  {"s0":"书在","a":"桌子","s1":"上。","o":["问题","上课","同学"],"p":"Shū zài zhuōzi shang.","v":"Sách ở trên bàn."},
  {"s0":"老师，我有一个","a":"问题","s1":"。","o":["教室","本子","椅子"],"p":"Lǎoshī, wǒ yǒu yí gè wèntí.","v":"Thưa cô, em có một câu hỏi."},
  {"s0":"你","a":"会","s1":"写汉字吗？","o":["是","在","有"],"p":"Nǐ huì xiě Hànzì ma?","v":"Bạn biết viết chữ Hán không?"},
  {"s0":"明天有","a":"考试","s1":"。","o":["椅子","桌子","下课"],"p":"Míngtiān yǒu kǎoshì.","v":"Ngày mai có bài thi."}],
 "O":[
  {"w":["我","是","学生"],"alt":[],"p":"Wǒ shì xuésheng.","v":"Tôi là học sinh."},
  {"w":["我们","在","教室","上课"],"alt":[],"p":"Wǒmen zài jiàoshì shàng kè.","v":"Chúng tôi học ở phòng học."},
  {"w":["你","会","写","汉字","吗"],"alt":[],"p":"Nǐ huì xiě Hànzì ma?","v":"Bạn biết viết chữ Hán không?"},
  {"w":["书","在","桌子","上"],"alt":[],"p":"Shū zài zhuōzi shang.","v":"Sách ở trên bàn."},
  {"w":["老师","在","教室","里"],"alt":[],"p":"Lǎoshī zài jiàoshì li.","v":"Cô giáo ở trong phòng học."},
  {"w":["我","认识","这","个","字"],"alt":[],"p":"Wǒ rènshi zhège zì.","v":"Tôi biết chữ này."}]},
{"zh":"买东西","py":"mǎi dōngxi","vi":"Mua sắm","bg":3,
 "W":[
  {"h":"买","p":"mǎi","v":"Mua"},
  {"h":"卖","p":"mài","v":"Bán"},
  {"h":"商店","p":"shāngdiàn","v":"Cửa hàng"},
  {"h":"钱","p":"qián","v":"Tiền"},
  {"h":"块","p":"kuài","v":"Đồng (tiền)"},
  {"h":"多少","p":"duōshao","v":"Bao nhiêu"},
  {"h":"贵","p":"guì","v":"Đắt"},
  {"h":"便宜","p":"piányi","v":"Rẻ"},
  {"h":"衣服","p":"yīfu","v":"Quần áo"},
  {"h":"东西","p":"dōngxi","v":"Đồ vật, đồ đạc"},
  {"h":"杯子","p":"bēizi","v":"Cái cốc"},
  {"h":"这个","p":"zhège","v":"Cái này"},
  {"h":"那个","p":"nàge","v":"Cái kia"},
  {"h":"一点儿","p":"yìdiǎnr","v":"Một chút"},
  {"h":"要","p":"yào","v":"Muốn, cần"},
  {"h":"喜欢","p":"xǐhuan","v":"Thích"},
  {"h":"大","p":"dà","v":"To, lớn"},
  {"h":"小","p":"xiǎo","v":"Nhỏ"},
  {"h":"新","p":"xīn","v":"Mới"},
  {"h":"红色","p":"hóngsè","v":"Màu đỏ"}],
 "F":[
  {"s0":"这个多少","a":"钱","s1":"？","o":["块","大","买"],"p":"Zhège duōshao qián?","v":"Cái này bao nhiêu tiền?"},
  {"s0":"这件衣服三十","a":"块","s1":"。","o":["本","岁","杯"],"p":"Zhè jiàn yīfu sānshí kuài.","v":"Bộ quần áo này 30 đồng."},
  {"s0":"太","a":"贵","s1":"了，便宜一点儿吧。","o":["买","卖","钱"],"p":"Tài guì le, piányi yìdiǎnr ba.","v":"Đắt quá, rẻ chút đi."},
  {"s0":"我想","a":"买","s1":"一个杯子。","o":["贵","钱","块"],"p":"Wǒ xiǎng mǎi yí gè bēizi.","v":"Tôi muốn mua một cái cốc."},
  {"s0":"我去","a":"商店","s1":"买东西。","o":["杯子","衣服","钱"],"p":"Wǒ qù shāngdiàn mǎi dōngxi.","v":"Tôi đi cửa hàng mua đồ."},
  {"s0":"我","a":"喜欢","s1":"红色的衣服。","o":["多少","块","贵"],"p":"Wǒ xǐhuan hóngsè de yīfu.","v":"Tôi thích quần áo màu đỏ."},
  {"s0":"这个太小了，我要","a":"大","s1":"的。","o":["贵","钱","买"],"p":"Zhège tài xiǎo le, wǒ yào dà de.","v":"Cái này nhỏ quá, tôi muốn cái to."}],
 "O":[
  {"w":["这个","多少","钱"],"alt":[],"p":"Zhège duōshao qián?","v":"Cái này bao nhiêu tiền?"},
  {"w":["我","想","买","衣服"],"alt":[],"p":"Wǒ xiǎng mǎi yīfu.","v":"Tôi muốn mua quần áo."},
  {"w":["太","贵","了"],"alt":[],"p":"Tài guì le!","v":"Đắt quá!"},
  {"w":["我","去","商店","买","东西"],"alt":[],"p":"Wǒ qù shāngdiàn mǎi dōngxi.","v":"Tôi đi cửa hàng mua đồ."},
  {"w":["我","要","那个","红色","的"],"alt":[],"p":"Wǒ yào nàge hóngsè de.","v":"Tôi muốn cái màu đỏ kia."},
  {"w":["这个","杯子","很","便宜"],"alt":[],"p":"Zhège bēizi hěn piányi.","v":"Cái cốc này rất rẻ."}]},
{"zh":"出行","py":"chūxíng","vi":"Đi lại","bg":2,
 "W":[
  {"h":"去","p":"qù","v":"Đi"},
  {"h":"来","p":"lái","v":"Đến"},
  {"h":"回","p":"huí","v":"Về"},
  {"h":"坐","p":"zuò","v":"Ngồi, đi (xe)"},
  {"h":"出租车","p":"chūzūchē","v":"Taxi"},
  {"h":"飞机","p":"fēijī","v":"Máy bay"},
  {"h":"火车站","p":"huǒchēzhàn","v":"Ga tàu hỏa"},
  {"h":"开车","p":"kāi chē","v":"Lái xe"},
  {"h":"医院","p":"yīyuàn","v":"Bệnh viện"},
  {"h":"饭店","p":"fàndiàn","v":"Nhà hàng, khách sạn"},
  {"h":"哪儿","p":"nǎr","v":"Ở đâu"},
  {"h":"这儿","p":"zhèr","v":"Ở đây"},
  {"h":"前面","p":"qiánmiàn","v":"Phía trước"},
  {"h":"后面","p":"hòumiàn","v":"Phía sau"},
  {"h":"北京","p":"Běijīng","v":"Bắc Kinh"},
  {"h":"走","p":"zǒu","v":"Đi bộ, đi"},
  {"h":"远","p":"yuǎn","v":"Xa"},
  {"h":"近","p":"jìn","v":"Gần"}],
 "F":[
  {"s0":"你去","a":"哪儿","s1":"？","o":["飞机","出租车","坐"],"p":"Nǐ qù nǎr?","v":"Bạn đi đâu?"},
  {"s0":"我坐","a":"飞机","s1":"去北京。","o":["医院","前面","饭店"],"p":"Wǒ zuò fēijī qù Běijīng.","v":"Tôi đi máy bay tới Bắc Kinh."},
  {"s0":"我们坐","a":"出租车","s1":"回家吧。","o":["医院","北京","前面"],"p":"Wǒmen zuò chūzūchē huí jiā ba.","v":"Chúng ta đi taxi về nhà nhé."},
  {"s0":"医院在饭店","a":"后面","s1":"。","o":["飞机","出租车","坐"],"p":"Yīyuàn zài fàndiàn hòumiàn.","v":"Bệnh viện ở phía sau nhà hàng."},
  {"s0":"火车站离这儿很","a":"远","s1":"吗？","o":["坐","飞机","去"],"p":"Huǒchēzhàn lí zhèr hěn yuǎn ma?","v":"Ga tàu cách đây có xa không?"},
  {"s0":"我","a":"回","s1":"家了。","o":["坐","开","远"],"p":"Wǒ huí jiā le.","v":"Tôi về nhà rồi."},
  {"s0":"他会","a":"开车","s1":"。","o":["飞机","医院","北京"],"p":"Tā huì kāi chē.","v":"Anh ấy biết lái xe."}],
 "O":[
  {"w":["你","去","哪儿"],"alt":[],"p":"Nǐ qù nǎr?","v":"Bạn đi đâu?"},
  {"w":["我","坐","飞机","去","北京"],"alt":[],"p":"Wǒ zuò fēijī qù Běijīng.","v":"Tôi đi máy bay tới Bắc Kinh."},
  {"w":["我们","坐","出租车","回家"],"alt":[],"p":"Wǒmen zuò chūzūchē huí jiā.","v":"Chúng tôi đi taxi về nhà."},
  {"w":["医院","在","前面"],"alt":[],"p":"Yīyuàn zài qiánmiàn.","v":"Bệnh viện ở phía trước."},
  {"w":["我","明天","来","北京"],"alt":["明天我来北京"],"p":"Wǒ míngtiān lái Běijīng.","v":"Ngày mai tôi đến Bắc Kinh."},
  {"w":["学校","很","近"],"alt":[],"p":"Xuéxiào hěn jìn.","v":"Trường học rất gần."}]},
{"zh":"爱好","py":"àihào","vi":"Sở thích","bg":1,
 "W":[
  {"h":"喜欢","p":"xǐhuan","v":"Thích"},
  {"h":"看","p":"kàn","v":"Xem, nhìn"},
  {"h":"电影","p":"diànyǐng","v":"Phim"},
  {"h":"电视","p":"diànshì","v":"Tivi"},
  {"h":"听","p":"tīng","v":"Nghe"},
  {"h":"音乐","p":"yīnyuè","v":"Âm nhạc"},
  {"h":"唱歌","p":"chàng gē","v":"Hát"},
  {"h":"跳舞","p":"tiào wǔ","v":"Nhảy múa"},
  {"h":"打球","p":"dǎ qiú","v":"Chơi bóng"},
  {"h":"游泳","p":"yóuyǒng","v":"Bơi"},
  {"h":"跑步","p":"pǎo bù","v":"Chạy bộ"},
  {"h":"读书","p":"dú shū","v":"Đọc sách"},
  {"h":"玩","p":"wán","v":"Chơi"},
  {"h":"电脑","p":"diànnǎo","v":"Máy tính"},
  {"h":"手机","p":"shǒujī","v":"Điện thoại di động"},
  {"h":"朋友","p":"péngyou","v":"Bạn bè"},
  {"h":"一起","p":"yìqǐ","v":"Cùng nhau"},
  {"h":"周末","p":"zhōumò","v":"Cuối tuần"},
  {"h":"想","p":"xiǎng","v":"Muốn"}],
 "F":[
  {"s0":"我喜欢看","a":"电影","s1":"。","o":["游泳","跑步","唱歌"],"p":"Wǒ xǐhuan kàn diànyǐng.","v":"Tôi thích xem phim."},
  {"s0":"周末我们一起去","a":"游泳","s1":"吧。","o":["电视","电脑","手机"],"p":"Zhōumò wǒmen yìqǐ qù yóuyǒng ba.","v":"Cuối tuần chúng ta cùng đi bơi nhé."},
  {"s0":"你喜欢听","a":"音乐","s1":"吗？","o":["电影","电脑","跑步"],"p":"Nǐ xǐhuan tīng yīnyuè ma?","v":"Bạn có thích nghe nhạc không?"},
  {"s0":"我和朋友","a":"一起","s1":"打球。","o":["电视","手机","音乐"],"p":"Wǒ hé péngyou yìqǐ dǎ qiú.","v":"Tôi chơi bóng cùng bạn."},
  {"s0":"他每天早上","a":"跑步","s1":"。","o":["电影","音乐","电视"],"p":"Tā měitiān zǎoshang pǎo bù.","v":"Sáng nào anh ấy cũng chạy bộ."},
  {"s0":"我不喜欢看","a":"电视","s1":"。","o":["游泳","跑步","唱歌"],"p":"Wǒ bù xǐhuan kàn diànshì.","v":"Tôi không thích xem tivi."},
  {"s0":"你","a":"想","s1":"去看电影吗？","o":["电视","音乐","电脑"],"p":"Nǐ xiǎng qù kàn diànyǐng ma?","v":"Bạn có muốn đi xem phim không?"}],
 "O":[
  {"w":["我","喜欢","看","电影"],"alt":[],"p":"Wǒ xǐhuan kàn diànyǐng.","v":"Tôi thích xem phim."},
  {"w":["你","喜欢","听","音乐","吗"],"alt":[],"p":"Nǐ xǐhuan tīng yīnyuè ma?","v":"Bạn có thích nghe nhạc không?"},
  {"w":["周末","我们","一起","去","游泳"],"alt":["我们周末一起去游泳"],"p":"Zhōumò wǒmen yìqǐ qù yóuyǒng.","v":"Cuối tuần chúng tôi cùng đi bơi."},
  {"w":["我","不","喜欢","看","电视"],"alt":[],"p":"Wǒ bù xǐhuan kàn diànshì.","v":"Tôi không thích xem tivi."},
  {"w":["他","每天","跑步"],"alt":["每天他跑步"],"p":"Tā měitiān pǎo bù.","v":"Ngày nào anh ấy cũng chạy bộ."},
  {"w":["我们","一起","唱歌","吧"],"alt":[],"p":"Wǒmen yìqǐ chàng gē ba.","v":"Chúng ta cùng hát nhé."}]}
];

/* Giáo trình: mỗi bài là một màn, chỉ dùng từ và câu soạn từ giáo trình đó.
   Câu điền từ và xếp câu là câu tự soạn bằng từ vựng của bài (không chép lại bài khoá). */
/* dữ liệu từng giáo trình nằm ở courses/<id>.js, chỉ tải khi mở giáo trình đó */
const COURSES=[{"id": "hn1a", "hsk": 1, "name": "Giáo trình Hán ngữ 1 · Tập 1", "zh": "汉语教程 第一册（上）", "n": 15, "v": "2566a404"}, {"id": "hn1b", "hsk": 2, "name": "Giáo trình Hán ngữ Quyển 2", "zh": "汉语教程 第一册（下）", "n": 15, "v": "0696523d"}, {"id": "xhsk2", "hsk": 2, "name": "Giáo trình New HSK 2", "zh": "新HSK教程 2", "n": 15, "v": "96be0881"}, {"id": "boya1", "hsk": 2, "name": "Giáo trình Hán ngữ BOYA Sơ cấp 1", "zh": "博雅汉语 初级起步篇 1", "n": 30, "v": "2e8d6eae"}, {"id": "hsk3a", "hsk": 3, "name": "Giáo trình chuẩn HSK 3", "zh": "新HSK教程 3", "n": 18, "v": "84af5e1c"}, {"id": "boya2", "hsk": 3, "name": "Giáo trình Hán ngữ BOYA Sơ cấp 2", "zh": "博雅汉语 初级起步篇Ⅱ", "n": 25, "v": "76a89a5c"}, {"id": "hsk4a", "hsk": 4, "name": "Giáo trình chuẩn HSK 4 · Thượng", "zh": "新HSK教程 4（上）", "n": 10, "v": "cef3d1d4"}, {"id": "hsk4b", "hsk": 4, "name": "Giáo trình chuẩn HSK 4 · Hạ", "zh": "新HSK教程 4（下）", "n": 10, "v": "bcace214"}, {"id": "hsk5a", "hsk": 5, "name": "Giáo trình chuẩn HSK 5 · Thượng", "zh": "HSK标准教程 5（上）", "n": 18, "v": "e042e837"}, {"id": "hsk5b", "hsk": 5, "name": "Giáo trình chuẩn HSK 5 · Hạ", "zh": "HSK标准教程 5（下）", "n": 18, "v": "0dab1046"}];

const rnd=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const TONES={a:'āáǎà',e:'ēéěè',i:'īíǐì',o:'ōóǒò',u:'ūúǔù','ü':'ǖǘǚǜ'};
const TONED={};for(const b in TONES)[...TONES[b]].forEach((c,k)=>TONED[c]=[b,k]);
const HAS_TONE=/[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/;
const sandhi=t=>t.toLowerCase().replace(/(^|\s)b[ūúǔù](?=[\sa-zà-ǜ])/g,'$1bu').replace(/(^|\s)y[īíǐì](?=\s|[bpmfdtnlgkhjqxzcsryw])/g,'$1yi');
function toneVariants(py,n=3){const pos=[...py].map((c,i)=>TONED[c]?i:-1).filter(i=>i>=0),out=new Set();
 for(let t=0;t<60&&out.size<n;t++){const ch=[...py];pos.forEach(i=>{const[b,k]=TONED[ch[i]];let nk=Math.random()*4|0;if(pos.length===1)nk=(k+1+(Math.random()*3|0))%4;ch[i]=TONES[b][nk]});const s=ch.join('');if(sandhi(s)!==sandhi(py)&&![...out].some(x=>sandhi(x)===sandhi(s)))out.add(s)}
 return[...out]}
const T=s=>String(s==null?'':s).trim();

/* chuyển bộ câu hỏi (dạng lưu trữ) sang dạng game dùng */
/* ---- nhiều đáp án đúng ----
   EQ: các từ thay được cho nhau trong câu ở trình độ này; F/G có thêm trường ok:[...] cho từng câu; O có alt:[...] và luật đảo tự động bên dưới */
const EQ=['常 常常 经常','刚 刚刚','一点 一点儿','一下 一下儿','一会 一会儿','爸爸 父亲','妈妈 母亲','哪儿 哪里','这儿 这里','那儿 那里','怎么样 怎样','特别 非常 十分','漂亮 美丽 好看','高兴 开心','也许 可能 大概','忽然 突然','立刻 马上','如果 要是','但是 可是 不过','因为 由于','每 每个','饭店 饭馆','电视 电视机','老师 教师','觉得 认为','丈夫 老公','妻子 老婆 太太','别 不要','看见 看到','听见 听到','一定 肯定','自行车 单车','电脑 计算机','医生 大夫','孩子 小孩儿','点儿 一点儿','一共 总共','有时 有时候','每天 天天','日 号','块 元','周 星期','晚上 夜里'].map(x=>x.split(' '));
const eqv=(a,b)=>a===b||EQ.some(g=>g.includes(a)&&g.includes(b));
/* xếp câu: những chỗ đảo được mà câu vẫn đúng ngữ pháp và đúng nghĩa */
const SUBJ=/^(我|你|您|他|她|它|我们|你们|他们|她们|咱们|大家|爸爸|妈妈|父亲|母亲|哥哥|姐姐|弟弟|妹妹|爷爷|奶奶|老师|同学们|王老师|小王|小李|小明|小雪|麦克|玛丽|安妮|大卫|李军|中村|张红|刘明|家月)$/;
const TIME=/^(今天|明天|昨天|后天|前天|现在|早上|上午|中午|下午|晚上|今晚|周末|今年|明年|去年|最近|刚才|平时|以前|以后|后来|每天|每年|天天|有时|有时候|将来|当时|从前|其实|当然|原来|本来|突然|忽然|难道|幸亏|终于|今天早上|今天晚上|明天早上|明天晚上|昨天晚上|昨天下午|明天下午|今天下午|每天早上|每天晚上|星期[一二三四五六天日]|周[一二三四五六日]|这个周末|上个周末|下个?星期|上个?星期|下个?月|上个?月|这几天|小时候|[一二三四五六七八九十]+月|[一二三四五六七八九十两]+点半?|放学后|下课后|毕业后|下班后|晚饭后|吃完饭)$/;
const CONJ=/^(因为|虽然|如果|要是|既然|不但|只要|只有|由于|尽管|即使|不仅|不管|无论)$/;
const TIMEX=/^(每(天|周|年|个月|个星期|到.*)|[上下这]个?(星期|月|周|周末|学期)|一会儿|什么时候|几点|[一二两三四五六七八九十几]+点(半|一刻|[一二三四五六七八九十]+分)?|.*月(.*[日号])?|星期.|周.|(今|明|昨|后|前)(天|年)(早上|上午|中午|下午|晚上)?|有(时|时候)|那天|这天|第.天)$/;
const isT=t=>TIME.test(t)||TIMEX.test(t);
/* đếm số mảnh liền nhau (từ vị trí i) ghép lại thành cụm thời gian */
function runT(w,i){let k=i,go=true;while(go&&k<w.length-1){go=false;for(let m=4;m>0;m--)if(k+m<w.length&&isT(w.slice(k,k+m).join(''))){k+=m;go=true;break}}return k-i}
function orderAlts(w){const out=new Set(),n=w.length,base=[w],J=a=>out.add(a.join(''));
 const k=runT(w,0);if(k&&SUBJ.test(w[k]||''))base.push([w[k],...w.slice(0,k),...w.slice(k+1)]);
 if(SUBJ.test(w[0])){const m=runT(w,1);if(m)base.push([...w.slice(1,1+m),w[0],...w.slice(1+m)])}
 /* 他在操场上跑步 ↔ 在操场上他跑步 */
 if(n>4&&w[1]==='在'&&!isT(w[0])){for(let j=3;j<=4&&j<n-1;j++)if(/^(上|里|中|下|边|旁边|门口|前|后|外|附近)$/.test(w[j])){base.push([...w.slice(1,j+1),w[0],...w.slice(j+1)]);break}}
 if(CONJ.test(w[0])&&SUBJ.test(w[1]||''))base.push([w[1],w[0],...w.slice(2)]);
 if(SUBJ.test(w[0])&&CONJ.test(w[1]||''))base.push([w[1],w[0],...w.slice(2)]);
 for(const b of base){J(b);for(let i=1;i<n-1;i++)if(/^(和|还是|或者)$/.test(b[i])){
   /* 喝茶还是喝咖啡 ↔ 喝咖啡还是喝茶 */
   if(i>=2&&i+2<n&&b[i-2]===b[i+1]&&(i+3>=n||/^(呢|吗|都|也|了)$/.test(b[i+3]))){const c=b.slice();[c[i-1],c[i+2]]=[c[i+2],c[i-1]];J(c);continue}
   if((i===1||!/^(的|个|本|件|条|杯|张|家|位|口|很|不|最|更|太)$/.test(b[i-2]))&&!/^(的|了|着|过)$/.test(b[i-1])&&(i+2>=n||(b[i]==='还是'?/^(呢|吗)$/:/^(都|是|去|来|在|也|一起|吗|呢|一样|住|很|吃|喝|学习|，)$/).test(b[i+2]))&&!isT(b[i+1])===!isT(b[i-1])&&!/^(喝|吃|去|来|坐|买|看|学|在|的|有|是)$/.test(b[i+1])){const c=b.slice();[c[i-1],c[i+1]]=[c[i+1],c[i-1]];J(c)}}}
 return[...out]}
const pinTone=t=>String(t||'').normalize('NFD').replace(/u\u0308/g,'v').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/ü/g,'v').replace(/[^a-z\u4e00-\u9fff0-9]/g,'');
/* câu tự gõ: nhận chữ Hán hoặc pinyin (có dấu hay không đều được), bỏ qua dấu câu và khoảng trắng */
const nTxt=t=>String(t||'').replace(/[\s，。！？、；：,.!?;:'"“”‘’…·~\-]/g,'').toLowerCase();
function typedOk(q,t){const x=nTxt(t);if(!x)return false;if(/[\u4e00-\u9fff]/.test(x))return q.ans.some(a=>nTxt(a)===x||eqv(nTxt(a),x));const y=pinTone(t).replace(/[0-5]/g,'').replace(/lu(?=e)/g,'lv');return(q.pys||[]).some(p=>{const z=pinTone(p);return z&&(z===y||z.replace(/v/g,'u')===y)})}
const LST=a=>(a||[]).map(T).filter(Boolean);
function compile(bank){return bank.map(b=>({zh:T(b.zh),py:T(b.py),vi:T(b.vi),bg:+b.bg||1,
 G:(b.G||[]).map(f=>({t:'fill',g:1,tag:'语法',ask:'Ngữ pháp: chọn từ đúng cho chỗ trống',s:[T(f.s0),T(f.s1)],a:T(f.a),o:LST(f.o),ok:LST(f.ok),p:T(f.p),v:T(f.v),n:T(f.n)})).filter(f=>f.a&&f.o.length>=2),
 V:(b.V||[]).map(f=>({t:'vq',c:T(f.q),a:T(f.a),o:LST(f.o),ok:LST(f.ok),n:T(f.n)})).filter(f=>f.c&&f.a&&f.o.length>=2),
 R:(b.R||[]).map(f=>({t:'read',c:T(f.c),cv:T(f.v),q:T(f.q),qv:T(f.qv),a:T(f.a),o:LST(f.o),ok:LST(f.ok)})).filter(f=>f.c&&f.q&&f.a&&f.o.length>=2),
 W:(b.W||[]).map(w=>({h:T(w.h),p:T(w.p),v:T(w.v)})).filter(w=>w.h&&w.p&&w.v),
 F:(b.F||[]).map(f=>({t:'fill',s:[T(f.s0),T(f.s1)],a:T(f.a),o:(f.o||[]).map(T).filter(Boolean),ok:LST(f.ok),p:T(f.p),v:T(f.v)})).filter(f=>f.a&&f.o.length>=3),
 O:(b.O||[]).map(o=>{const w=(o.w||[]).map(T).filter(Boolean);return{t:'order',w,ans:[...new Set([w.join(''),...orderAlts(w),...(o.alt||[]).map(x=>T(x).replace(/\s+/g,'')).filter(Boolean)])],p:T(o.p),v:T(o.v)}}).filter(o=>o.w.length>=2)}))}

/* dữ liệu lưu trữ: {free:[màn...], courses:[{id,name,zh,levels:[...]}]}; bản cũ chỉ là mảng màn phiêu lưu */
/* ---- tải giáo trình theo nhu cầu ---- */
const QBASE=(document.currentScript&&document.currentScript.src||'').replace(/questions\.js(\?.*)?$/,'');
const LOADING={};
function addCourse(c){const i=COURSES.findIndex(x=>x.id===c.id);if(i>=0){const m=COURSES[i];COURSES[i]=Object.assign(c,{n:c.levels.length,v:m.v})}else COURSES.push(c);const L=LOADING[c.id];if(L)L.res(c)}
function isLoaded(id){const c=COURSES.find(x=>x.id===id);return!!(c&&c.levels)}
function loadCourse(id){const c=COURSES.find(x=>x.id===id);if(!c)return Promise.reject(new Error('no course '+id));if(c.levels)return Promise.resolve(c);
 if(LOADING[id])return LOADING[id].p;let res,rej;const p=new Promise((a,b)=>{res=a;rej=b});LOADING[id]={p,res};
 const tryLoad=n=>{const s=document.createElement('script');s.src=QBASE+'courses/'+id+'.js?v='+(c.v||'')+(n?'&r='+n:'');s.async=true;
  s.onerror=()=>{s.remove();if(n<2)setTimeout(()=>tryLoad(n+1),800*(n+1));else{delete LOADING[id];rej(new Error('load '+id))}};document.head.appendChild(s)};
 tryLoad(0);return p}
function loadAll(){return Promise.all(COURSES.map(c=>loadCourse(c.id)))}
/* trang admin cần đủ dữ liệu ngay: đặt window.HTQB_SYNC=1 trước khi nạp questions.js */
if(window.HTQB_SYNC&&document.readyState==='loading')COURSES.forEach(c=>document.write('<script src="'+QBASE+'courses/'+c.id+'.js?v='+(c.v||'')+'"><\/script>'));
function normalize(d){if(Array.isArray(d))return{free:d,courses:JSON.parse(JSON.stringify(COURSES))};
 return{free:(d&&d.free)||[],courses:(d&&d.courses)||[]}}
/* kiểm tra trước khi publish: trả về danh sách lỗi (rỗng = hợp lệ) */
function validate(data){const d=normalize(data),err=[];
 if(!d.free.length)err.push('Phiêu lưu: chưa có màn nào');
 err.push(...checkLevels(d.free,'Phiêu lưu · Màn'));
 const ids={};d.courses.forEach((c,k)=>{const nm=c.name||`Giáo trình ${k+1}`;if(!T(c.name))err.push(`Giáo trình ${k+1}: chưa có tên`);
  if(!c.id||ids[c.id])err.push(`${nm}: mã giáo trình bị trùng hoặc trống`);ids[c.id]=1;
  if(!(c.levels||[]).length)err.push(`${nm}: chưa có bài nào`);err.push(...checkLevels(c.levels||[],nm+' · Bài'))});
 return err}
function checkLevels(levels,prefix){const err=[];
 compile(levels).forEach((l,i)=>{const n=`${prefix} ${i+1}`;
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

const gl=v=>String(v).toLowerCase().replace(/\([^)]*\)/g,'').split(/[,;\/]/).map(z=>z.trim()).filter(Boolean);
const same=(x,y)=>eqv(x.h,y.h)||gl(x.v).some(a=>gl(y.v).includes(a));
function others(W,x,n){return shuf(W.filter(y=>y!==x&&y.v!==x.v&&y.p.toLowerCase()!==x.p.toLowerCase()&&y.h!==x.h&&!same(x,y))).slice(0,n)}
/* bộ phận cơ thể cho câu kéo từ vào hình người (HSK1) */
const BODY=[['头','tóu','đầu'],['头发','tóufa','tóc'],['眼睛','yǎnjing','mắt'],['耳朵','ěrduo','tai'],['鼻子','bízi','mũi'],['嘴','zuǐ','miệng'],['手','shǒu','tay'],['肚子','dùzi','bụng'],['腿','tuǐ','chân (đùi, cẳng)'],['脚','jiǎo','bàn chân']];
function makeBody(){let ps=shuf(BODY).slice(0,5);if(ps.some(p=>p[0]==='头')&&ps.some(p=>p[0]==='头发'))ps=ps.filter(p=>p[0]!=='头').concat([shuf(BODY).find(p=>!ps.some(q=>q[0]===p[0])&&p[0]!=='头')]);return{t:'body',parts:ps.slice(0,5)}}
/* hình minh hoạ: Twemoji (CC-BY 4.0) + vài hình tự vẽ — key = tên file assets/pic/<key>.svg */
const PIC={
 animal:[['cat','猫','māo','con mèo'],['dog','狗','gǒu','con chó'],['bird','鸟','niǎo','con chim'],['fish','鱼','yú','con cá'],['horse','马','mǎ','con ngựa'],['cow','牛','niú','con bò'],['pig','猪','zhū','con lợn'],['sheep','羊','yáng','con dê, con cừu'],['rabbit','兔子','tùzi','con thỏ'],['panda','熊猫','xióngmāo','gấu trúc'],['tiger','老虎','lǎohǔ','con hổ'],['elephant','大象','dàxiàng','con voi'],['monkey','猴子','hóuzi','con khỉ'],['chicken','鸡','jī','con gà'],['duck','鸭子','yāzi','con vịt'],['bear','熊','xióng','con gấu'],['lion','狮子','shīzi','sư tử'],['snake','蛇','shé','con rắn'],['dragon','龙','lóng','con rồng'],['mouse','老鼠','lǎoshǔ','con chuột']],
 country:[['cn','中国','Zhōngguó','Trung Quốc'],['vn','越南','Yuènán','Việt Nam'],['us','美国','Měiguó','nước Mỹ'],['gb','英国','Yīngguó','nước Anh'],['fr','法国','Fǎguó','nước Pháp'],['de','德国','Déguó','nước Đức'],['jp','日本','Rìběn','Nhật Bản'],['kr','韩国','Hánguó','Hàn Quốc'],['ru','俄罗斯','Éluósī','nước Nga'],['it','意大利','Yìdàlì','nước Ý'],['th','泰国','Tàiguó','Thái Lan'],['ca','加拿大','Jiānádà','Canada'],['au','澳大利亚','Àodàlìyà','nước Úc'],['br','巴西','Bāxī','Brazil'],['in','印度','Yìndù','Ấn Độ'],['es','西班牙','Xībānyá','Tây Ban Nha'],['eg','埃及','Āijí','Ai Cập'],['mx','墨西哥','Mòxīgē','Mexico'],['ar','阿根廷','Āgēntíng','Argentina'],['cl','智利','Zhìlì','Chile'],['za','南非','Nánfēi','Nam Phi'],['ke','肯尼亚','Kěnníyà','Kenya'],['ma','摩洛哥','Móluògē','Maroc'],['nz','新西兰','Xīnxīlán','New Zealand']],
 continent:[['na','北美洲','Běiměizhōu','châu Bắc Mỹ'],['sa','南美洲','Nánměizhōu','châu Nam Mỹ'],['eu','欧洲','Ōuzhōu','châu Âu'],['af','非洲','Fēizhōu','châu Phi'],['as','亚洲','Yàzhōu','châu Á'],['oc','大洋洲','Dàyángzhōu','châu Đại Dương'],['an','南极洲','Nánjízhōu','châu Nam Cực']]};
PIC.word=[["e1f34e", "苹果", "píngguǒ", "quả táo", "food"], ["e1f34c", "香蕉", "xiāngjiāo", "chuối", "food"], ["e1f349", "西瓜", "xīguā", "dưa hấu", "food"], ["e1f34a", "橘子", "júzi", "quả quýt", "food"], ["e1f350", "梨", "lí", "quả lê", "food"], ["e1f347", "葡萄", "pútao", "nho", "food"], ["e1f34e", "水果", "shuǐguǒ", "hoa quả", "food"], ["e1f35a", "米饭", "mǐfàn", "cơm", "food"], ["e1f35c", "面条", "miàntiáo", "mì sợi", "food"], ["e1f35e", "面包", "miànbāo", "bánh mì", "food"], ["e1f95f", "饺子", "jiǎozi", "sủi cảo", "fest"], ["e1f95a", "鸡蛋", "jīdàn", "trứng gà", "kitchen"], ["e1f95b", "牛奶", "niúnǎi", "sữa bò", "food"], ["e2615", "咖啡", "kāfēi", "cà phê", "food"], ["e1f375", "茶", "chá", "trà", "food"], ["e1f382", "蛋糕", "dàngāo", "bánh ngọt, bánh kem", "fest"], ["e1f366", "冰激凌", "bīngjīlíng", "kem", "food"], ["e1f37a", "啤酒", "píjiǔ", "bia", "food"], ["e1f377", "葡萄酒", "pútaojiǔ", "rượu vang", "food"], ["e1f9c3", "果汁", "guǒzhī", "nước ép", "food"], ["e1f964", "饮料", "yǐnliào", "đồ uống", "food"], ["e1f356", "肉", "ròu", "thịt", "food"], ["e1f41f", "鱼", "yú", "cá", "animal"], ["e1f414", "鸡", "jī", "gà", "animal"], ["e1f354", "汉堡", "hànbǎo", "bánh hamburger", "food"], ["e1f36a", "饼干", "bǐnggān", "bánh quy", "food"], ["e1f36b", "巧克力", "qiǎokèlì", "sô-cô-la", "food"], ["e1f345", "西红柿", "xīhóngshì", "cà chua", "veg"], ["e1f336", "辣椒", "làjiāo", "ớt", "veg"], ["e1f9c2", "盐", "yán", "muối", "kitchen"], ["e1f962", "筷子", "kuàizi", "đũa", "kitchen"], ["e1f963", "碗", "wǎn", "bát", "kitchen"], ["e1f37d", "盘子", "pánzi", "đĩa", "kitchen"], ["e1f944", "勺子", "sháozi", "thìa", "kitchen"], ["e1f431", "猫", "māo", "con mèo", "animal"], ["e1f436", "狗", "gǒu", "con chó", "animal"], ["e1f426", "鸟", "niǎo", "con chim", "animal"], ["e1f434", "马", "mǎ", "ngựa", "animal"], ["e1f42e", "牛", "niú", "bò", "animal"], ["e1f437", "猪", "zhū", "lợn", "animal"], ["e1f411", "羊", "yáng", "cừu, dê", "animal"], ["e1f43c", "熊猫", "xióngmāo", "gấu trúc", "animal"], ["e1f42f", "老虎", "lǎohǔ", "con hổ", "animal"], ["e1f418", "大象", "dàxiàng", "con voi", "animal"], ["e1f412", "猴子", "hóuzi", "con khỉ", "animal"], ["e1f43b", "熊", "xióng", "con gấu", "animal"], ["e1f409", "龙", "lóng", "rồng", "animal"], ["e1f98b", "蝴蝶", "húdié", "bươm bướm", "animal"], ["e1f338", "花", "huā", "hoa", "plant"], ["e1f333", "树", "shù", "cây", "plant"], ["e1f343", "叶子", "yèzi", "lá", "plant"], ["e26f0", "山", "shān", "núi", "nature"], ["e1f30a", "海", "hǎi", "biển", "nature"], ["e1f3dd", "岛屿", "dǎoyǔ", "(hòn) đảo", "nature"], ["e1f3dc", "沙漠", "shāmò", "sa mạc", "nature"], ["e2600", "太阳", "tàiyáng", "mặt trời", "nature"], ["e1f319", "月亮", "yuèliang", "mặt trăng", "nature"], ["e2601", "云", "yún", "mây", "nature"], ["e1f327", "雨", "yǔ", "mưa", "nature"], ["e2744", "雪", "xuě", "tuyết", "nature"], ["e1f308", "彩虹", "cǎihóng", "cầu vồng", "nature"], ["e1f5fa", "地图", "dìtú", "bản đồ", "study"], ["e1f3e0", "房子", "fángzi", "nhà", "place"], ["e1f3eb", "学校", "xuéxiào", "trường học", "place"], ["e1f3e5", "医院", "yīyuàn", "bệnh viện", "place"], ["e1f3e6", "银行", "yínháng", "ngân hàng", "place"], ["e1f3ea", "商店", "shāngdiàn", "cửa hàng", "place"], ["e1f3e8", "宾馆", "bīnguǎn", "khách sạn", "place"], ["e1f3de", "公园", "gōngyuán", "công viên", "place"], ["e1f6eb", "机场", "jīchǎng", "sân bay", "place"], ["e1f3e2", "办公室", "bàngōngshì", "văn phòng", "place"], ["e1f3e2", "大厦", "dàshà", "cao ốc, tòa nhà lớn", "place"], ["e1f6d2", "超市", "chāoshì", "siêu thị", "place"], ["e2708", "飞机", "fēijī", "máy bay", "trans"], ["e1f686", "火车", "huǒchē", "tàu hỏa", "trans"], ["e1f687", "地铁", "dìtiě", "tàu điện ngầm", "trans"], ["e1f68c", "公共汽车", "gōnggòng qìchē", "xe buýt", "trans"], ["e1f695", "出租车", "chūzūchē", "taxi", "trans"], ["e1f697", "汽车", "qìchē", "ô tô", "trans"], ["e1f6b2", "自行车", "zìxíngchē", "xe đạp", "trans"], ["e1f6a2", "船", "chuán", "thuyền", "trans"], ["e1f6d7", "电梯", "diàntī", "thang máy", "trans"], ["e1fa91", "椅子", "yǐzi", "ghế", "thing"], ["e1f6cf", "床", "chuáng", "giường", "thing"], ["e1f6aa", "门", "mén", "cửa", "thing"], ["e1fa9f", "窗户", "chuānghu", "cửa sổ", "thing"], ["e1f4a1", "灯", "dēng", "đèn", "thing"], ["e1f4fa", "电视", "diànshì", "tivi", "thing"], ["e1f4bb", "电脑", "diànnǎo", "máy tính", "study"], ["e1f4f1", "手机", "shǒujī", "điện thoại di động", "thing"], ["e260e", "电话", "diànhuà", "điện thoại", "thing"], ["e1f4f7", "相机", "xiàngjī", "máy ảnh", "thing"], ["e231a", "手表", "shǒubiǎo", "đồng hồ đeo tay", "cloth"], ["e1f4d5", "书", "shū", "sách", "study"], ["e1f4d2", "本子", "běnzi", "quyển vở", "study"], ["e1f58a", "笔", "bǐ", "bút", "study"], ["e1f4f0", "报纸", "bàozhǐ", "báo giấy", "thing"], ["e1f4d6", "杂志", "zázhì", "tạp chí", "thing"], ["e2709", "信", "xìn", "thư", "thing"], ["e1f4b0", "钱", "qián", "tiền", "thing"], ["e1f392", "书包", "shūbāo", "cặp sách", "study"], ["e1f9f3", "箱子", "xiāngzi", "vali, thùng", "thing"], ["e2602", "雨伞", "yǔsǎn", "cái ô", "thing"], ["e2602", "伞", "sǎn", "ô, dù", "thing"], ["e1f9e2", "帽子", "màozi", "mũ", "cloth"], ["e1f455", "衣服", "yīfu", "quần áo", "cloth"], ["e1f456", "裤子", "kùzi", "quần", "cloth"], ["e1f457", "裙子", "qúnzi", "váy", "cloth"], ["e1f45f", "鞋", "xié", "giày", "cloth"], ["e1f381", "礼物", "lǐwù", "quà", "fest"], ["e1f511", "钥匙", "yàoshi", "chìa khóa", "thing"], ["e2702", "剪刀", "jiǎndāo", "cái kéo", "study"], ["e1f9fc", "肥皂", "féizào", "xà phòng", "clean"], ["e1f50b", "电池", "diànchí", "pin", "thing"], ["e1f48a", "药", "yào", "thuốc", "health"], ["e1f9d1-200d-2695-fe0f", "医生", "yīshēng", "bác sĩ", "people"], ["e1f9d1-200d-1f3eb", "老师", "lǎoshī", "thầy cô giáo", "people"], ["e1f9d1-200d-1f393", "学生", "xuésheng", "học sinh", "people"], ["e1f9d1-200d-1f373", "厨师", "chúshī", "đầu bếp", "people"], ["e1f9d1-200d-2708-fe0f", "司机", "sījī", "tài xế", "people"], ["e1f466", "儿子", "érzi", "con trai", "people"], ["e1f467", "女儿", "nǚ'ér", "con gái", "people"], ["e1f468", "爸爸", "bàba", "bố", "people"], ["e1f469", "妈妈", "māma", "mẹ", "people"], ["e1f474", "爷爷", "yéye", "ông nội", "people"], ["e1f475", "奶奶", "nǎinai", "bà nội", "people"], ["e26bd", "足球", "zúqiú", "bóng đá", "sport"], ["e1f3c0", "篮球", "lánqiú", "bóng rổ", "sport"], ["e1f3be", "网球", "wǎngqiú", "quần vợt", "sport"], ["e1f3ca", "游泳", "yóu yǒng", "bơi", "act"], ["e1f3c3", "跑步", "pǎo bù", "chạy bộ", "act"], ["e1f3a4", "唱歌", "chàng gē", "hát", "act"], ["e1f483", "跳舞", "tiào wǔ", "nhảy múa", "act"], ["e1f3b5", "音乐", "yīnyuè", "âm nhạc", "fun"], ["e1f3ac", "电影", "diànyǐng", "phim", "fun"], ["e1f5bc", "照片", "zhàopiàn", "ảnh", "fun"], ["e1f3b9", "钢琴", "gāngqín", "đàn piano", "fun"], ["e1f9e7", "春节", "Chūnjié", "Tết Nguyên đán", "fest"], ["e1f384", "圣诞节", "Shèngdàn Jié", "Giáng sinh", "fest"], ["e1f441", "眼睛", "yǎnjing", "mắt", "body"], ["e1f442", "耳朵", "ěrduo", "tai", "body"], ["e1f443", "鼻子", "bízi", "mũi", "body"], ["e1f444", "嘴", "zuǐ", "miệng", "body"], ["e270b", "手", "shǒu", "tay", "body"], ["e1f9b6", "脚", "jiǎo", "chân, bàn chân", "body"], ["e1f9b5", "腿", "tuǐ", "chân", "body"], ["e1f487", "头发", "tóufa", "tóc", "body"], ["e1f634", "睡觉", "shuì jiào", "ngủ", "act"], ["e1f604", "笑", "xiào", "cười", "x"], ["e1f622", "哭", "kū", "khóc", "emo"], ["e1f927", "感冒", "gǎnmào", "cảm cúm", "health"], ["e1f56f", "蜡烛", "làzhú", "nến", "fest"], ["e1f525", "火", "huǒ", "lửa", "nature"], ["e1f9ca", "冰", "bīng", "băng, đá lạnh", "nature"], ["e1fab5", "木头", "mùtou", "gỗ", "plant"], ["e1faa8", "石头", "shítou", "đá", "nature"], ["e1f373", "锅", "guō", "cái nồi", "kitchen"], ["e1f3c6", "冠军", "guànjūn", "quán quân, giải nhất", "sport"], ["comb", "梳子", "shūzi", "cái lược", "clean"], ["e1f689", "火车站", "huǒchēzhàn", "ga tàu hỏa", "place"], ["c_red", "红色", "hóngsè", "màu đỏ", "color"], ["c_yellow", "黄色", "huángsè", "màu vàng", "color"], ["c_blue", "蓝色", "lánsè", "màu xanh dương", "color"], ["c_green", "绿色", "lǜsè", "màu xanh lá", "color"], ["c_white", "白色", "báisè", "màu trắng", "color"], ["c_black", "黑色", "hēisè", "màu đen", "color"], ["c_pink", "粉色", "fěnsè", "màu hồng", "color"], ["c_purple", "紫色", "zǐsè", "màu tím", "color"], ["c_orange", "橙色", "chéngsè", "màu cam", "color"], ["c_brown", "棕色", "zōngsè", "màu nâu", "color"], ["c_gray", "灰色", "huīsè", "màu xám", "color"], ["s_circle", "圆形", "yuánxíng", "hình tròn", "shape"], ["s_square", "正方形", "zhèngfāngxíng", "hình vuông", "shape"], ["s_tri", "三角形", "sānjiǎoxíng", "hình tam giác", "shape"], ["s_rect", "长方形", "chángfāngxíng", "hình chữ nhật", "shape"], ["s_star", "五角星", "wǔjiǎoxīng", "hình ngôi sao", "shape"], ["s_heart", "心形", "xīnxíng", "hình trái tim", "shape"], ["s_diamond", "菱形", "língxíng", "hình thoi", "shape"], ["s_oval", "椭圆形", "tuǒyuánxíng", "hình bầu dục", "shape"], ["m_happy", "高兴", "gāoxìng", "vui vẻ", "emo"], ["m_sad", "难过", "nánguò", "buồn", "emo"], ["m_angry", "生气", "shēngqì", "tức giận", "emo"], ["m_scared", "害怕", "hàipà", "sợ hãi", "emo"], ["m_surprised", "吃惊", "chījīng", "ngạc nhiên", "emo"], ["m_shy", "害羞", "hàixiū", "xấu hổ, ngại", "emo"], ["m_nervous", "紧张", "jǐnzhāng", "hồi hộp, căng thẳng", "emo"], ["m_tired", "累", "lèi", "mệt", "emo"], ["m_bored", "无聊", "wúliáo", "buồn chán", "emo"], ["a_eat", "吃饭", "chī fàn", "ăn cơm", "act"], ["a_drink", "喝水", "hē shuǐ", "uống nước", "act"], ["a_read", "看书", "kàn shū", "đọc sách", "act"], ["a_write", "写字", "xiě zì", "viết chữ", "act"], ["a_call", "打电话", "dǎ diànhuà", "gọi điện thoại", "act"], ["a_brush", "刷牙", "shuā yá", "đánh răng", "act"], ["a_music", "听音乐", "tīng yīnyuè", "nghe nhạc", "act"], ["a_photo", "拍照", "pāi zhào", "chụp ảnh", "act"], ["a_paint", "画画", "huà huà", "vẽ tranh", "act"], ["a_cook", "做饭", "zuò fàn", "nấu cơm", "act"], ["e1f454", "衬衫", "chènshān", "áo sơ mi", "cloth"], ["e1f9e5", "外套", "wàitào", "áo khoác", "cloth"], ["e1f9e3", "围巾", "wéijīn", "khăn quàng cổ", "cloth"], ["e1f9e4", "手套", "shǒutào", "găng tay", "cloth"], ["e1f9e6", "袜子", "wàzi", "tất, vớ", "cloth"], ["e1f453", "眼镜", "yǎnjìng", "kính mắt", "cloth"], ["e1f576", "太阳镜", "tàiyángjìng", "kính râm", "cloth"], ["e1f460", "高跟鞋", "gāogēnxié", "giày cao gót", "cloth"], ["e1f45f", "运动鞋", "yùndòngxié", "giày thể thao", "cloth"], ["e1f462", "靴子", "xuēzi", "ủng, bốt", "cloth"], ["e1f461", "凉鞋", "liángxié", "dép xăng-đan", "cloth"], ["e1f48d", "戒指", "jièzhi", "nhẫn", "cloth"], ["e1f45c", "手提包", "shǒutíbāo", "túi xách", "cloth"], ["e1fa71", "泳衣", "yǒngyī", "đồ bơi", "cloth"], ["e1f955", "胡萝卜", "húluóbo", "cà rốt", "veg"], ["e1f954", "土豆", "tǔdòu", "khoai tây", "veg"], ["e1f952", "黄瓜", "huánggua", "dưa chuột", "veg"], ["e1f33d", "玉米", "yùmǐ", "ngô, bắp", "veg"], ["e1f346", "茄子", "qiézi", "cà tím", "veg"], ["e1f344", "蘑菇", "mógu", "nấm", "veg"], ["e1f96c", "白菜", "báicài", "cải thảo", "veg"], ["e1f9c4", "大蒜", "dàsuàn", "tỏi", "veg"], ["e1f9c5", "洋葱", "yángcōng", "hành tây", "veg"], ["e1f966", "西兰花", "xīlánhuā", "súp lơ xanh", "veg"], ["e1f96d", "芒果", "mángguǒ", "xoài", "food"], ["e1f52a", "刀", "dāo", "dao", "kitchen"], ["e1f374", "刀叉", "dāochā", "dao nĩa", "kitchen"], ["e1fad6", "茶壶", "cháhú", "ấm trà", "kitchen"], ["e1f96b", "罐头", "guàntou", "đồ hộp", "kitchen"], ["e1f37c", "奶瓶", "nǎipíng", "bình sữa", "kitchen"], ["e1f36f", "蜂蜜", "fēngmì", "mật ong", "kitchen"], ["e1f9c0", "奶酪", "nǎilào", "phô mai", "kitchen"], ["e1f9c8", "黄油", "huángyóu", "bơ", "kitchen"], ["e1f3d3", "乒乓球", "pīngpāngqiú", "bóng bàn", "sport"], ["e1f3f8", "羽毛球", "yǔmáoqiú", "cầu lông", "sport"], ["e1f3d0", "排球", "páiqiú", "bóng chuyền", "sport"], ["e26be", "棒球", "bàngqiú", "bóng chày", "sport"], ["e1f3c8", "橄榄球", "gǎnlǎnqiú", "bóng bầu dục", "sport"], ["e26f3", "高尔夫球", "gāo'ěrfūqiú", "đánh gôn", "sport"], ["e1f3b3", "保龄球", "bǎolíngqiú", "bowling", "sport"], ["e26f8", "滑冰", "huá bīng", "trượt băng", "sport"], ["e1f3bf", "滑雪", "huá xuě", "trượt tuyết", "sport"], ["e1f94a", "拳击", "quánjī", "quyền anh", "sport"], ["e1f3f9", "射箭", "shè jiàn", "bắn cung", "sport"], ["e1f3a3", "钓鱼", "diào yú", "câu cá", "sport"], ["e1f6f9", "滑板", "huábǎn", "ván trượt", "sport"], ["e1f3b8", "吉他", "jítā", "đàn ghi-ta", "fun"], ["e1f3bb", "小提琴", "xiǎotíqín", "đàn vi-ô-lông", "fun"], ["e1f941", "鼓", "gǔ", "trống", "fun"], ["e1f3ba", "小号", "xiǎohào", "kèn trumpet", "fun"], ["e1f3b7", "萨克斯", "sàkèsī", "kèn saxophone", "fun"], ["e1fa97", "手风琴", "shǒufēngqín", "đàn xếp", "fun"], ["e1f3a7", "耳机", "ěrjī", "tai nghe", "fun"], ["e1f4fb", "收音机", "shōuyīnjī", "đài radio", "fun"], ["e1f3ae", "游戏机", "yóuxìjī", "máy chơi game", "fun"], ["e1fa81", "风筝", "fēngzheng", "diều", "fun"], ["e1f9e9", "拼图", "pīntú", "xếp hình", "fun"], ["e1f3a1", "摩天轮", "mótiānlún", "vòng đu quay", "fun"], ["e270f", "铅笔", "qiānbǐ", "bút chì", "study"], ["e1f4cf", "尺子", "chǐzi", "thước kẻ", "study"], ["e1f58c", "毛笔", "máobǐ", "bút lông", "study"], ["e1f58d", "蜡笔", "làbǐ", "bút sáp màu", "study"], ["e1f4ce", "回形针", "huíxíngzhēn", "kẹp giấy", "study"], ["e1f4cc", "图钉", "túdīng", "đinh ghim", "study"], ["e1f4c5", "日历", "rìlì", "tờ lịch", "study"], ["e1f9ee", "算盘", "suànpán", "bàn tính", "study"], ["e1f52c", "显微镜", "xiǎnwēijìng", "kính hiển vi", "study"], ["e1f3ee", "灯笼", "dēnglong", "đèn lồng", "fest"], ["e1f9e8", "鞭炮", "biānpào", "pháo", "fest"], ["e1f96e", "月饼", "yuèbing", "bánh trung thu", "fest"], ["e1f388", "气球", "qìqiú", "bóng bay", "fest"], ["e1f386", "烟花", "yānhuā", "pháo hoa", "fest"], ["n_couplet", "春联", "chūnlián", "câu đối Tết", "fest"], ["n_zongzi", "粽子", "zòngzi", "bánh ú", "fest"], ["n_tangyuan", "汤圆", "tāngyuán", "bánh trôi", "fest"], ["n_santa", "圣诞老人", "Shèngdàn Lǎorén", "ông già Noel", "fest"], ["e1f383", "南瓜灯", "nánguādēng", "đèn bí ngô", "fest"], ["e1f433", "鲸鱼", "jīngyú", "cá voi", "sea"], ["e1f42c", "海豚", "hǎitún", "cá heo", "sea"], ["e1f988", "鲨鱼", "shāyú", "cá mập", "sea"], ["e1f419", "章鱼", "zhāngyú", "bạch tuộc", "sea"], ["e1f980", "螃蟹", "pángxiè", "cua", "sea"], ["e1f990", "虾", "xiā", "tôm", "sea"], ["e1f99e", "龙虾", "lóngxiā", "tôm hùm", "sea"], ["e1f422", "乌龟", "wūguī", "rùa", "sea"], ["e1f9ad", "海狮", "hǎishī", "sư tử biển", "sea"], ["e1fabc", "水母", "shuǐmǔ", "con sứa", "sea"], ["e1f41a", "贝壳", "bèiké", "vỏ sò, vỏ ốc", "sea"], ["w_penguin", "企鹅", "qǐ'é", "chim cánh cụt", "sea"], ["e1f41d", "蜜蜂", "mìfēng", "con ong", "bug"], ["e1f41c", "蚂蚁", "mǎyǐ", "con kiến", "bug"], ["e1f41e", "瓢虫", "piáochóng", "bọ rùa", "bug"], ["e1f40c", "蜗牛", "wōniú", "ốc sên", "bug"], ["e1f577", "蜘蛛", "zhīzhū", "con nhện", "bug"], ["e1f99f", "蚊子", "wénzi", "con muỗi", "bug"], ["e1f41b", "毛毛虫", "máomaochóng", "sâu bướm", "bug"], ["e1f997", "蟋蟀", "xīshuài", "con dế", "bug"], ["e1f438", "青蛙", "qīngwā", "con ếch", "bug"], ["e1f98e", "蜥蜴", "xīyì", "thằn lằn", "bug"], ["e1f982", "蝎子", "xiēzi", "bọ cạp", "bug"], ["e1f339", "玫瑰", "méigui", "hoa hồng", "plant"], ["e1f33b", "向日葵", "xiàngrìkuí", "hoa hướng dương", "plant"], ["e1f337", "郁金香", "yùjīnxiāng", "hoa tuy-líp", "plant"], ["e1fab7", "荷花", "héhuā", "hoa sen", "plant"], ["e1f338", "樱花", "yīnghuā", "hoa anh đào", "plant"], ["e1f335", "仙人掌", "xiānrénzhǎng", "xương rồng", "plant"], ["e1f332", "松树", "sōngshù", "cây thông", "plant"], ["e1f334", "椰子树", "yēzishù", "cây dừa", "plant"], ["e1f33f", "草", "cǎo", "cỏ", "plant"], ["e1f340", "四叶草", "sìyècǎo", "cỏ bốn lá", "plant"], ["e26a1", "闪电", "shǎndiàn", "tia chớp", "nature"], ["e1f30b", "火山", "huǒshān", "núi lửa", "nature"], ["e1f32a", "龙卷风", "lóngjuǎnfēng", "vòi rồng, lốc xoáy", "nature"], ["e1faa5", "牙刷", "yáshuā", "bàn chải đánh răng", "clean"], ["e1f6bd", "马桶", "mǎtǒng", "bồn cầu", "clean"], ["e1f6c1", "浴缸", "yùgāng", "bồn tắm", "clean"], ["e1f6bf", "淋浴", "línyù", "vòi hoa sen", "clean"], ["e1fa9e", "镜子", "jìngzi", "gương", "clean"], ["e1f9f9", "扫帚", "sàozhou", "chổi", "clean"], ["e1faa3", "水桶", "shuǐtǒng", "xô nước", "clean"], ["e1f5d1", "垃圾桶", "lājītǒng", "thùng rác", "clean"], ["e1f9fd", "海绵", "hǎimián", "miếng bọt biển", "clean"], ["e1f9fb", "卫生纸", "wèishēngzhǐ", "giấy vệ sinh", "clean"], ["e1f9f4", "洗手液", "xǐshǒuyè", "nước rửa tay", "clean"], ["e1f9fa", "篮子", "lánzi", "cái giỏ", "clean"], ["e1fa92", "剃须刀", "tìxūdāo", "dao cạo râu", "clean"], ["e1f489", "打针", "dǎ zhēn", "tiêm", "health"], ["e1f321", "体温计", "tǐwēnjì", "nhiệt kế", "health"], ["e1f691", "救护车", "jiùhùchē", "xe cứu thương", "health"], ["e1fa79", "创可贴", "chuāngkětiē", "băng cá nhân", "health"], ["e1fa7a", "听诊器", "tīngzhěnqì", "ống nghe", "health"], ["e1f9bd", "轮椅", "lúnyǐ", "xe lăn", "health"], ["e1f9b7", "牙齿", "yáchǐ", "răng", "health"], ["e1f9b4", "骨头", "gǔtou", "xương", "health"], ["e1fac0", "心脏", "xīnzàng", "trái tim", "health"], ["e2b50", "星星", "xīngxing", "ngôi sao", "space"], ["e1f30d", "地球", "dìqiú", "trái đất", "space"], ["e1f680", "火箭", "huǒjiàn", "tên lửa", "space"], ["e1f6f0", "卫星", "wèixīng", "vệ tinh", "space"], ["e1f52d", "望远镜", "wàngyuǎnjìng", "kính thiên văn", "space"], ["e1fa90", "土星", "tǔxīng", "sao Thổ", "space"], ["e2604", "流星", "liúxīng", "sao băng", "space"], ["e1f47d", "外星人", "wàixīngrén", "người ngoài hành tinh", "space"], ["e1f6f8", "飞碟", "fēidié", "đĩa bay", "space"], ["e1f3cd", "摩托车", "mótuōchē", "xe máy", "trans"], ["e1f69a", "卡车", "kǎchē", "xe tải", "trans"], ["e1f681", "直升机", "zhíshēngjī", "trực thăng", "trans"], ["e1f693", "警车", "jǐngchē", "xe cảnh sát", "trans"], ["e1f692", "消防车", "xiāofángchē", "xe cứu hoả", "trans"], ["e1f6a6", "红绿灯", "hónglǜdēng", "đèn giao thông", "trans"], ["e1f69c", "拖拉机", "tuōlājī", "máy kéo", "trans"], ["e26fd", "加油站", "jiāyóuzhàn", "trạm xăng", "place"], ["e26ea", "教堂", "jiàotáng", "nhà thờ", "place"], ["e1f3df", "体育场", "tǐyùchǎng", "sân vận động", "place"], ["e1f3f0", "城堡", "chéngbǎo", "lâu đài", "place"], ["e1f3ed", "工厂", "gōngchǎng", "nhà máy", "place"], ["e1f6cb", "沙发", "shāfā", "ghế sofa", "thing"]];
/* tra hình theo chữ Hán: chỉ từ có hình riêng mới ra câu hình trong giáo trình */
const PICK={};PIC.word.forEach(r=>{PICK[r[1]]=r[0]});PIC.animal.forEach(r=>{PICK[r[1]]=PICK[r[1]]||r[0]});
/* câu hỏi có hình: L = [[key,h,p,v],...] (mỗi hình khác nhau), pool = từ để làm đáp án nhiễu dạng chữ */
const GEN={水果:['苹果','香蕉','西瓜','橘子','梨','葡萄','芒果'],饮料:['牛奶','咖啡','茶','啤酒','葡萄酒','果汁'],衣服:['衬衫','外套','裙子','裤子','泳衣'],鞋:['高跟鞋','运动鞋','靴子','凉鞋'],笔:['铅笔','毛笔','蜡笔'],花:['玫瑰','向日葵','郁金香','荷花','樱花'],树:['松树','椰子树','木头'],叶子:['草','四叶草','花'],草:['四叶草'],汽车:['出租车','卡车','警车','消防车','救护车','公共汽车'],虾:['龙虾'],哭:['难过'],星星:['流星','土星'],刀:['刀叉'],书:['杂志','本子'],电话:['手机'],办公室:['大厦'],海:['岛屿'],音乐:['唱歌','听音乐','耳机'],春节:['春联'],礼物:['圣诞节'],山:['火山'],雨:['云','闪电'],眼镜:['太阳镜'],鱼:['鲸鱼','海豚','鲨鱼'],淋浴:['浴缸'],医院:['医生'],商店:['超市'],睡觉:['累'],电影:['照片'],飞机:['直升机'],做饭:['吃饭'],唱歌:['听音乐'],累:['无聊'],害怕:['吃惊','紧张'],肉:['骨头']};
const clash=(a,b)=>(GEN[a]||[]).includes(b)||(GEN[b]||[]).includes(a);
function picQ(t,L,pool){
 if(t==='map'){const ps=shuf(PIC.continent.filter(p=>p[0]!=='an')).slice(0,5);return{t,scene:'map',parts:ps.map(p=>[p[1],p[2],p[3],p[0]])}}
 const uniq=[],seen=new Set();shuf(L).forEach(x=>{if(!seen.has(x[0])&&!uniq.slice(0,4).some(y=>clash(x[1],y[1]))){seen.add(x[0]);uniq.push(x)}});
 if(t==='pgrid'){if(uniq.length<4)return null;return{t,parts:uniq.slice(0,4).map(p=>[p[1],p[2],p[3],p[0]])}}
 if(t==='lpic'){if(uniq.length<4)return null;const x=uniq[0];return{t,k:x[0],h:x[1],p:x[2],v:x[3],o:uniq.slice(1,4).map(y=>y[0])}}
 if(t==='see'){const x=uniq[0];if(!x)return null;
  let o=shuf(uniq.slice(1)).map(y=>[y[1],y[2]]);
  if(o.length<3&&pool)o=o.concat(shuf(pool.filter(w=>w.h!==x[1]&&!clash(w.h,x[1])&&PICK[w.h]!==x[0]&&!o.some(z=>z[0]===w.h))).map(w=>[w.h,w.p]));
  o=o.slice(0,3);if(o.length<3)return null;
  return{t,k:x[0],h:x[1],p:x[2],v:x[3],o:o.map(y=>y[0]),py:Object.fromEntries([[x[1],x[2]],...o])}}
 return null}
/* ---- thế giới: cờ, đặc sản/danh thắng, con vật ↔ nước, châu lục ---- */
const CONT_OF={cn:'as',vn:'as',jp:'as',kr:'as',th:'as',in:'as',gb:'eu',fr:'eu',de:'eu',it:'eu',es:'eu',us:'na',ca:'na',mx:'na',br:'sa',ar:'sa',cl:'sa',eg:'af',za:'af',ke:'af',ma:'af',au:'oc',nz:'oc'};
/* [hình, chữ, pinyin, nghĩa, mã nước] */
const SPEC=[['w_sushi','寿司','shòusī','sushi','jp'],['w_pizza','比萨饼','bǐsàbǐng','pizza','it'],['w_pretzel','椒盐卷饼','jiāoyán juǎnbǐng','bánh quy xoắn','de'],['w_curry','咖喱饭','gālífàn','cơm cà ri','in'],['w_doll','套娃','tàowá','búp bê lồng nhau','ru'],['w_maple','枫叶','fēngyè','lá phong','ca'],['w_paella','海鲜饭','hǎixiānfàn','cơm hải sản paella','es'],['w_taco','玉米卷饼','yùmǐ juǎnbǐng','bánh taco','mx'],['w_liberty','自由女神像','Zìyóu Nǚshén Xiàng','tượng Nữ thần Tự do','us'],['w_tuktuk','嘟嘟车','dūdūchē','xe tuk-tuk','th'],['w_kangaroo','袋鼠','dàishǔ','chuột túi','au'],['w_wall','长城','Chángchéng','Vạn Lý Trường Thành','cn'],['w_nonla','斗笠','dǒulì','nón lá','vn'],['w_kimchi','泡菜','pàocài','kim chi','kr'],['w_pyramid','金字塔','jīnzìtǎ','kim tự tháp','eg'],['w_eiffel','埃菲尔铁塔',"Āifēi'ěr Tiětǎ",'tháp Eiffel','fr'],['w_bigben','大本钟','Dàběn Zhōng','tháp đồng hồ Big Ben','gb']];
/* [hình, chữ, pinyin, nghĩa, châu lục, châu lục không đem làm đáp án nhiễu] */
const WANI=[['panda','熊猫','xióngmāo','gấu trúc','as',[]],['w_kangaroo','袋鼠','dàishǔ','chuột túi','oc',[]],['w_koala','考拉','kǎolā','gấu koala','oc',[]],['w_penguin','企鹅',"qǐ'é",'chim cánh cụt','an',['sa','af','oc']],['w_giraffe','长颈鹿','chángjǐnglù','hươu cao cổ','af',[]],['w_zebra','斑马','bānmǎ','ngựa vằn','af',[]],['w_llama','羊驼','yángtuó','lạc đà không bướu','sa',[]],['w_bison','美洲野牛','Měizhōu yěniú','bò rừng Mỹ','na',['eu','sa']]];
const byK=(L,k)=>L.find(x=>x[0]===k);
function pyMap(xs){return Object.fromEntries(xs.map(x=>[x[1],x[2]]))}
function askSee(k,cap,x,others,tag,ask){return{t:'see',k,cap,h:x[1],p:x[2],v:x[3],o:others.map(y=>y[1]),py:pyMap([x,...others]),tag,ask}}
/* mỗi hàm nhận hàm take(L): lấy ngẫu nhiên một phần tử chưa dùng trong màn */
const WQ={
 map:()=>picQ('map',[]),
 mapc:()=>{const near=[['cn','jp','vn','in'],['us','ca'],['br','ar'],['eg','za'],['au'],['fr','ru']];const ps=shuf(near).slice(0,5).map(g=>byK(PIC.country,rnd(g)));return{t:'map',scene:'map',flag:1,parts:ps.map(p=>[p[1],p[2],p[3],p[0]]),tag:'地图 · Tìm nước trên bản đồ',ask:'Kéo tên từng nước vào đúng chỗ trên bản đồ nha!'}},
 flagc:take=>{const f=take(PIC.country.filter(c=>CONT_OF[c[0]])),c=byK(PIC.continent,CONT_OF[f[0]]);return askSee(f[0],[f[1],f[2],f[3]],c,shuf(PIC.continent.filter(y=>y!==c&&y[0]!=='an')).slice(0,3),'国旗 · Cờ và châu lục','Nước này nằm ở châu lục nào?')},
 anic:take=>{const a=take(WANI),c=byK(PIC.continent,a[4]);return askSee(a[0],[a[1],a[2],a[3]],c,shuf(PIC.continent.filter(y=>y!==c&&!a[5].includes(y[0])&&y[0]!=='an')).slice(0,3),'动物 · Con vật và châu lục','Con vật này nổi tiếng ở châu lục nào?')},
 specc:take=>{const a=take(SPEC.filter(x=>CONT_OF[x[4]])),c=byK(PIC.continent,CONT_OF[a[4]]);return askSee(a[0],[a[1],a[2],a[3]],c,shuf(PIC.continent.filter(y=>y!==c&&y[0]!=='an')).slice(0,3),'特色 · Đặc sản và châu lục','Đặc sản, danh thắng này thuộc châu lục nào?')},
 spec:take=>{const a=take(SPEC),c=byK(PIC.country,a[4]);return askSee(a[0],[a[1],a[2],a[3]],c,shuf(PIC.country.filter(y=>y!==c)).slice(0,3),'特色 · Đặc sản các nước','Đây là nét đặc trưng của nước nào?')},
 cflag:(take,snd)=>{const f=take(PIC.country.filter(c=>CONT_OF[c[0]])),k=CONT_OF[f[0]],c=byK(PIC.continent,k);return{t:'lpic',show:!snd,k:f[0],h:c[1],p:c[2],v:c[3],cap:[f[1],f[2],f[3]],o:shuf(PIC.country.filter(y=>CONT_OF[y[0]]&&CONT_OF[y[0]]!==k)).slice(0,3).map(y=>y[0]),tag:snd?'听音选图 · Nghe chọn cờ':'选国旗 · Chọn cờ theo châu lục',ask:snd?'Nghe tên châu lục rồi chọn cờ của nước nằm ở đó nha!':'Lá cờ nào là của nước nằm ở châu lục này?'}},
 cspec:(take,snd)=>{const a=take(SPEC),c=byK(PIC.country,a[4]);return{t:'lpic',show:!snd,k:a[0],h:c[1],p:c[2],v:c[3],cap:[a[1],a[2],a[3]],o:shuf(SPEC.filter(y=>y!==a)).slice(0,3).map(y=>y[0]),tag:snd?'听音选图 · Nghe tên nước chọn hình':'选特色 · Chọn đặc sản',ask:snd?'Nghe tên nước rồi chọn nét đặc trưng của nước đó nha!':'Hình nào là nét đặc trưng của nước này?'}},
 gridc:()=>{const by={};shuf(PIC.country.filter(c=>CONT_OF[c[0]])).forEach(c=>{by[CONT_OF[c[0]]]=by[CONT_OF[c[0]]]||c});return{t:'pgrid',parts:shuf(Object.keys(by)).slice(0,4).map(k=>{const c=byK(PIC.continent,k);return[c[1],c[2],c[3]+' ('+by[k][1]+')',by[k][0]]}),tag:'国旗 · Xếp cờ theo châu lục',ask:'Kéo tên châu lục vào đúng lá cờ nha!'}},
 grids:()=>({t:'pgrid',parts:shuf(SPEC).slice(0,4).map(a=>{const c=byK(PIC.country,a[4]);return[c[1],c[2],c[3]+' ('+a[1]+')',a[0]]}),tag:'特色 · Nối đặc sản với nước',ask:'Kéo tên nước vào đúng nét đặc trưng nha!'})};
function worldQ(types){const used=new Set();const take=L=>{const fr=L.filter(x=>!used.has(x[0]));const x=rnd(fr.length?fr:L);used.add(x[0]);return x};
 return shuf(types.map(t=>t==='pgrid'||t==='see'||t==='lpic'?(q=>{if(q.k)used.add(q.k);return q})(picQ(t,PIC.country.filter(c=>!used.has(c[0])))):t.endsWith('!')?WQ[t.slice(0,-1)](take,true):WQ[t](take)))}
/* chế độ "Học từ vựng theo chủ đề\": mỗi chủ đề một màn, câu hỏi đều có hình */
const VT=(...cs)=>PIC.word.filter(r=>cs.includes(r[4])).map(r=>r.slice(0,4));
/* mượn thêm từ của chủ đề khác theo chữ Hán; bỏ từ quá chung (dễ trùng nghĩa với từ khác trong chủ đề) */
const VW=(...hs)=>PIC.word.filter(r=>hs.includes(r[1])).map(r=>r.slice(0,4));
const NO=(L,...hs)=>L.filter(r=>!hs.includes(r[1]));
const PT=['pgrid','see','lpic'];
const WORLD=['pgrid','see','see','lpic','lpic','spec','spec','cspec','cspec!','grids','mapc','map','flagc','flagc','anic','anic','specc','cflag','cflag!','gridc'];
const VOCAB=[
 {zh:'身体',py:'shēntǐ',vi:'Cơ thể người',ic:'e270b',types:['body','body','body','pgrid','see','lpic'],L:()=>VT('body')},
 {zh:'动物',py:'dòngwù',vi:'Con vật',ic:'panda',types:PT,L:()=>PIC.animal},
 {zh:'水果和食物',py:'shuǐguǒ hé shíwù',vi:'Hoa quả & đồ ăn',ic:'e1f34e',types:PT,L:()=>NO(VT('food'),'水果','饮料')},
 {zh:'家里的东西',py:'jiā lǐ de dōngxi',vi:'Đồ vật quanh ta',ic:'e1f4f1',types:PT,L:()=>NO(VT('thing'),'伞').concat(VW('电脑','手表'))},
 {zh:'交通',py:'jiāotōng',vi:'Phương tiện đi lại',ic:'e1f68c',types:PT,L:()=>VT('trans').concat(VW('救护车'))},
 {zh:'家人和职业',py:'jiārén hé zhíyè',vi:'Gia đình & nghề nghiệp',ic:'e1f469',types:PT,L:()=>VT('people')},
 {zh:'自然和天气',py:'zìrán hé tiānqì',vi:'Thiên nhiên & thời tiết',ic:'e1f308',types:PT,L:()=>VT('nature')},
 {zh:'运动',py:'yùndòng',vi:'Thể thao',ic:'e26bd',types:PT,L:()=>VT('sport').concat(VW('游泳','跑步'))},
 {zh:'国家和大洲',py:'guójiā hé dàzhōu',vi:'Các nước & châu lục',ic:'e1f5fa',world:WORLD},
 {zh:'颜色和形状',py:'yánsè hé xíngzhuàng',vi:'Màu sắc & hình khối',ic:'c_red',types:PT,mix:[()=>VT('color'),()=>VT('shape')]},
 {zh:'日常活动',py:'rìcháng huódòng',vi:'Hoạt động hằng ngày',ic:'a_read',types:PT,L:()=>VT('act')},
 {zh:'心情',py:'xīnqíng',vi:'Cảm xúc',ic:'m_happy',types:PT,L:()=>VT('emo')},
 {zh:'衣服',py:'yīfu',vi:'Quần áo & phụ kiện',ic:'e1f457',types:PT,L:()=>NO(VT('cloth'),'衣服','鞋').concat(VW('雨伞','书包'))},
 {zh:'蔬菜',py:'shūcài',vi:'Rau củ',ic:'e1f955',types:PT,L:()=>VT('veg')},
 {zh:'厨房',py:'chúfáng',vi:'Nhà bếp',ic:'e1f373',types:PT,L:()=>VT('kitchen')},
 {zh:'学习用品',py:'xuéxí yòngpǐn',vi:'Đồ dùng học tập',ic:'e270f',types:PT,L:()=>NO(VT('study'),'笔')},
 {zh:'音乐和娱乐',py:'yīnyuè hé yúlè',vi:'Âm nhạc & giải trí',ic:'e1f3b8',types:PT,L:()=>VT('fun')},
 {zh:'节日',py:'jiérì',vi:'Lễ hội',ic:'e1f3ee',types:PT,L:()=>VT('fest')},
 {zh:'海洋动物',py:'hǎiyáng dòngwù',vi:'Sinh vật biển',ic:'e1f419',types:PT,L:()=>VT('sea')},
 {zh:'昆虫和小动物',py:'kūnchóng hé xiǎo dòngwù',vi:'Côn trùng & con vật nhỏ',ic:'e1f41d',types:PT,L:()=>VT('bug').concat(VW('蝴蝶'))},
 {zh:'植物',py:'zhíwù',vi:'Cây & hoa',ic:'e1f33b',types:PT,L:()=>VT('plant')},
 {zh:'地方',py:'dìfang',vi:'Nơi chốn',ic:'e1f3eb',types:PT,L:()=>VT('place')},
 {zh:'卫生和清洁',py:'wèishēng hé qīngjié',vi:'Vệ sinh & dọn dẹp',ic:'e1f9f9',types:PT,L:()=>VT('clean')},
 {zh:'健康',py:'jiànkāng',vi:'Sức khoẻ',ic:'e1fa7a',types:PT,L:()=>VT('health').concat(VW('医生','医院'))},
 {zh:'宇宙',py:'yǔzhòu',vi:'Vũ trụ',ic:'e1f680',types:PT,L:()=>VT('space').concat(VW('太阳','月亮'))}];
function vocabQ(i,n){const usedV=new Set();const T=VOCAB[i];if(T.world)return worldQ(shuf(T.world).slice(0,n||12));const LS=T.mix?T.mix.map(f=>f()):[T.L()],qs=[];n=n||12;let g=0;
 while(qs.length<n&&g++<200){const t=T.types[qs.length%T.types.length],L=LS[Math.floor(qs.length/T.types.length)%LS.length];const q=t==='body'?makeBody():picQ(t,L);if(!q)continue;if(q.h&&usedV.has(q.h)&&g<150)continue;if(q.h)usedV.add(q.h);qs.push(q)}
 return shuf(qs)}
/* các chữ đã có dữ liệu nét trong assets/hz (chỉ ra câu viết với chữ có sẵn nét) */
const HZOK=new Set('一七万丈三上下不与丑专世业东丢两个中临为主举久么义乎乏乐乙九也习书买乱了争事二于亏五些交产享京亮亲人亿什今介从他代令以们件价份仿企伊休优伙会伞传伤伯伴伸似但位低住体何余佛作你依便俄俊俗保信俩修倒候借假做停偷傍催像儿元兄充先光克免入全八公六共关兴兵其具典养册再冒写军农冬冲决况冷冻净准几出击分切划则刚创初利别到制刺刻前剧力劝办功加务动助努劲劳势勤勿包化北匙匹区医十千升午半华单卖南博占卡卧卫危即厅历厉压原厨去县参又及友反发取受叙口古句另只叫召可台史右叶号司吃各合同名后吐吓吗吧听启吵吸吹呀呆告员呢周味呼命和咖咬咱咳品哈响哎哥哪哭唉唤售唱商啊啡啤啦喂善喊喜喝嗽器四回因团园困围固国图圣在地场均坏坐块坚型基堂堡堵境墙士声壶处备复夏夕外多夜够大天太夫失头奇奈奋套女奶她好如妈妹妻始姐姑姓委姥姨姻姿娘婆婚子字存孝季学孩宁它守安完官定宜宝实宠客宣室害家容宿寂寄寞对寻导射小少尘尚就尽尾局层居屈屋展属山岁工左巧差己已巴币市布师希帘带帮常幅幕干平年幸幼广床应店度座庭延建开异式弟张弱强当录形彩影彼往待很律得微德心必忆志忘忙快念忽态怎怕思急性怨总恨息恳悄悉悠您情惭惯想愁愉意感愧愿慌慢慧慰懂懒戏成我戒或战戚房所扇手才打托扶批找抓投折抢护报抱抽担拉拍拐招拥拦括拳拾拿持指挑挡挣挤挥挺换据授排接推措描提插摄摆摇摩摸撞播操支收改放故效敌救教散数整文料斜斤断新方施旁旅无日旧早时明易星映春昨是显晒晕晚景晴智暖暗曲更曾替最月有朋服望期未末本术机杀杂李村束条来杯松极构析果架查标树校样根格桃案桌档梦检棒棚椅楼概模橘次欢欣欧歌止正此步死母每比毕毛民气氛水汁求汇汉汗汤汽没河油治法泛注泪泳洒洗洞活派流浅浇浓海涂消淘深渐温港渴游湖滑满漂漏演澡激火灯灰灵灾炎炒炮点炼烂烈烛烤烦烧热然照熟熬燥爬爱父爷爸片牙牛物特状狗独猪猫猴王玩环现班球理瓶甜生用甩由甲电男画留疗疯疼病瘦白百的皮盆盒盘目直相盼盾省看真眠眼着睛睡瞎瞧矛知短石码研破础硬确碎碗碰示礼祝神票福离秋种秘租积称移程稳究空穿突窗立站竟竹笑笔第等筑答签简算箱篮米类粮精糊糕糟系紧累红级纪纷线练组细终绍经绒结绕给绝统继绩绪续绳综绿编缺网置美群羽翻老考者而耐聊职联聚肉肚肠肥肩育胃胆背胎胖胜胡能脏脑脖脸腻膀自至致舅舍舒舞般良艰色节花苗苦英苹茶荐药菜萄营落葡蓝蔬藏虎虑虚虹虽蛋蜡血行衣表袋被裁装裔裤裹西要见观规视览觉角解言计认让训记讲许论讽设证评识诉词译试诗诚话诞询该语说请读课谁调谈谓谢谦象豪贝财货质购贵贸费贺资赏赛赞赢走赶起超趋趟趣足跃跑距跟路跳踢踩蹲身车轮轻载较辆辈输辞辩边达迅过迎运近还这进远连迟述迷迹追送适逃逐递途逗通逛速造遇遍道避那邮部都酒醉采里重量金针钓钟钥钱铁铃银销锁锅错锻长门闪闭问间闹阅队阳阴阵阶阻阿附际陆限院除陪随难雄集雨雪零雷需霉青静非靠面鞭韩音页顶项顺须顿预领颐颗题颜风飘飞食饭饺饿馅馆馒首香马驶驾骂验骑骨高鬼魅鱼鲜鸟鸡鸭麻黄黑齿龙');
function makeType(l,used){const S=sentences(l).filter(x=>x.p&&x.h.replace(/[^\u4e00-\u9fff]/g,'').length<=9&&x.h.replace(/[^\u4e00-\u9fff]/g,'').length>=2),r=Math.random();
 const pw=h=>{const w=l.W.find(x=>x.h===h);return w?[w.p]:[]};
 if(r<.3&&S.length){const y=rnd(S);return{t:'type',k:'nghe',h:y.h,p:y.p,v:y.v,ans:[y.h],pys:[y.p]}}
 if(r<.65){const F=l.F.filter(f=>pw(f.a).length);if(F.length){const f=rnd(F);return{t:'type',k:'dien',s:f.s,h:f.a,v:f.v,p:f.p,full:f.s[0]+f.a+f.s[1],ans:[f.a,...f.ok],pys:pw(f.a).concat(...f.ok.map(pw))}}}
 const W=l.W.filter(w=>!used.has(w.h)&&/^[\u4e00-\u9fff]{1,4}$/.test(w.h)),x=rnd(W.length?W:l.W);used.add(x.h);const al=l.W.filter(w=>w===x||same(w,x));return{t:'type',k:'tu',h:x.h,p:x.p,v:x.v,ans:al.map(w=>w.h),pys:al.map(w=>w.p)}}
function makeQ(l,t,used){if(t==='type')return makeType(l,used);if(t==='body')return makeBody();if(t==='pgrid'||t==='see'||t==='lpic'){const L=l.W.filter(w=>PICK[w.h]).map(w=>[PICK[w.h],w.h,w.p,w.v]);const q=picQ(t,L,l.W)||(t!=='see'&&picQ('see',L,l.W));if(q)return q;return makeQ(l,'mean',used)}if(t==='pick'||t==='half'||t==='lsent'){const r=(t==='pick'?makePick:t==='half'?makeHalf:makeLsent)(l);return r||makeQ(l,'mean',used)}
 /* tia chớp: chọn nghĩa trong 8 giây, đúng được gấp đôi điểm */
 if(t==='flash'){const r=makeQ(l,'mean',used);r.t='flash';return r}
 const W=l.W,fresh=shuf(W.filter(w=>!used.has(w.h))),x=fresh[0]||rnd(W);used.add(x.h);
 if(t==='mean')return{t,h:x.h,p:x.p,a:x.v,o:others(W,x,3).map(y=>y.v)};
 if(t==='listen')return{t,h:x.h,p:x.p,v:x.v,o:others(W,x,3).map(y=>y.h)};
 if(t==='rev')return{t,h:x.h,p:x.p,v:x.v,o:others(W,x,3).map(y=>y.h)};
 if(t==='tone'){const y=fresh.find(w=>HAS_TONE.test(w.p))||W.find(w=>HAS_TONE.test(w.p))||x;used.add(y.h);return{t,h:y.h,a:y.p,o:toneVariants(y.p),v:y.v}}
 if(t==='tf'){const ok=Math.random()<.5,c=ok?x.v:others(W,x,1)[0].v;return{t,h:x.h,p:x.p,c,ok,v:x.v}}
 if(t==='match'||t==='memo'){const ps=[x,...others(W,x,12).filter((y,i,a)=>a.findIndex(z=>z.v===y.v||same(z,y))===i)].slice(0,t==='memo'?3:4);ps.forEach(y=>used.add(y.h));return{t,pairs:ps.map(y=>[y.h,y.p,y.v])}}
 /* nhìn pinyin chọn chữ Hán */
 if(t==='py')return{t,h:x.h,p:x.p,v:x.v,o:others(W,x,3).map(y=>y.h)};
 /* nghe rồi chọn nghĩa */
 if(t==='lmean')return{t,h:x.h,p:x.p,v:x.v,a:x.v,o:others(W,x,3).map(y=>y.v)};
 /* đọc hiểu câu: chọn nghĩa đúng của cả câu */
 /* viết chữ: ưu tiên từ 1 chữ, tối đa 2 chữ; giữ sẵn 3 chữ nhiễu để đổi sang dạng chọn chữ nếu thiếu dữ liệu nét */
 if(t==='write'){const ok=w=>/^[\u4e00-\u9fff]{1,2}$/.test(w.h)&&[...w.h].every(c=>HZOK.has(c)),c=shuf(W.filter(w=>ok(w)&&!used.has(w.h))),y=c.find(w=>w.h.length===1)||c[0]||W.find(ok);
  if(!y)return makeQ(l,'rev',used);used.add(y.h);return{t,h:y.h,p:y.p,v:y.v,o:others(W,y,3).map(z=>z.h)}}
 if(t==='sent'){const S=sentences(l);if(S.length<4)return makeQ(l,'mean',used);const y=rnd(S),o=shuf(S.filter(z=>z.v!==y.v)).map(z=>z.v).filter((v,i,a)=>a.indexOf(v)===i).slice(0,3);
  if(o.length<3)return makeQ(l,'mean',used);return{t,h:y.h,p:y.p,a:y.v,v:y.v,o}}}
/* ---- dạng câu hỏi thêm cho HSK cao (game vui hơn) ---- */
/* chọn câu đúng: 1 câu đúng + 3 câu thay sai từ (lấy từ câu điền từ) */
function makePick(l){const f=rnd(l.F);if(!f)return null;const S=x=>f.s[0]+x+f.s[1];return{t:'pick',h:S(f.a),a:S(f.a),o:f.o.filter(x=>!f.ok.includes(x)&&!eqv(x,f.a)).slice(0,3).map(S),p:f.p,v:f.v}}
/* ghép nửa câu: đầu câu + chọn nửa sau đúng trong 4 nửa sau của các câu xếp khác */
function makeHalf(l){const O=l.O.filter(o=>o.w.length>=4);if(O.length<4)return null;const split=o=>{const k=Math.ceil(o.w.length/2);return[o.w.slice(0,k).join(''),o.w.slice(k).join('')]};
 const x=rnd(O),[h1,h2]=split(x),o=shuf(O.filter(y=>y!==x).map(y=>split(y)[1]).filter(s=>s!==h2)).filter((v,i,a)=>a.indexOf(v)===i).slice(0,3);if(o.length<3)return null;
 return{t:'half',h:h1,a:h2,o,full:x.ans[0],p:x.p,v:x.v}}
/* nghe cả câu rồi chọn nghĩa */
function makeLsent(l){const S=sentences(l);if(S.length<4)return null;const y=rnd(S),o=shuf(S.filter(z=>z.v!==y.v)).map(z=>z.v).filter((v,i,a)=>a.indexOf(v)===i).slice(0,3);if(o.length<3)return null;return{t:'lsent',h:y.h,p:y.p,a:y.v,v:y.v,o}}
function sentences(l){return[...l.F.map(f=>({h:f.s[0]+f.a+f.s[1],p:f.p,v:f.v})),...l.O.map(o=>({h:o.ans[0],p:o.p,v:o.v}))].filter(x=>x.h&&x.v)}
/* một lượt chơi: 8 câu, câu dễ (chọn nghĩa) mở đầu, xếp câu để cuối */
/* mỗi màn 20 câu: mở đầu bằng câu chọn nghĩa, đủ 9 dạng từ vựng, 2 câu viết chữ, 4 câu điền từ, 3 câu xếp câu (câu xếp cuối cùng chốt màn).
   Bài ít câu điền/xếp thì bù bằng dạng từ vựng ngẫu nhiên; hai câu cùng dạng không đứng liền nhau. */
const NQ=20;
function buildQ(l,opt){opt=opt||{};const NQ=opt.n||20,k=NQ/20,rep=(a,m)=>Array.from({length:m},(_,i)=>a[i%a.length]);const used=new Set(),V=['listen','rev','tone','tf','match','py','lmean','sent','memo'].filter(t=>!(opt.nopy&&(t==='py'||t==='tone')));
 const rich=!!(l.G&&l.G.length&&l.V&&l.V.length&&l.R&&l.R.length),pickN=(a,m)=>shuf(a||[]).slice(0,Math.round(m*k));
 const F=pickN(l.F,rich?3:4),O=pickN(l.O,3),last=O.pop();
 /* bài đã có câu ngữ pháp, từ vựng, bài khoá: mỗi lượt 20 câu có 3 ngữ pháp, 2 từ vựng, 2 bài khoá (1 đọc, 1 nghe), 1–2 câu tự gõ */
 const NEW=[...(rich?[...pickN(l.G,2.5),...pickN(l.V,1.6),...pickN(l.R,2).map((q,i)=>i%2?{...q,ear:1}:q)]:[]),...(opt.type?rep(['type'],Math.max(1,Math.round(1.6*k))):[])];
 let mid=['mean',...V,...(opt.pic&&l.W.some(w=>PICK[w.h])?[l.W.filter(w=>PICK[w.h]).length>=4?rnd(['pgrid','see','lpic']):'see']:[]),...(opt.nowrite?[]:rep(['write'],Math.round(2*k))),...(opt.extra?rep(['pick','half','lsent','flash','flash'],Math.round(5*k)):[]),...NEW,...F,...O];
 while(mid.length<NQ-2)mid.push(rnd(V));
 /* quá nhiều dạng thì bớt bớt dạng từ vựng để vẫn giữ câu xếp câu chốt màn */
 while(mid.length>NQ-2){let k=mid.findIndex((t,i)=>i>0&&V.includes(t));if(k<0)k=mid.findIndex(t=>['flash','half','lsent','pick','pgrid','see','lpic'].includes(t));if(k<0)k=mid.findIndex(t=>t==='write');if(k<0)break;mid.splice(k,1)}
 mid=shuf(mid);for(let k=0;k<40;k++){let bad=-1;for(let i=1;i<mid.length;i++){const a=mid[i-1],b=mid[i];if((typeof a==='string'?a:a.t)===(typeof b==='string'?b:b.t)){bad=i;break}}if(bad<0)break;const j=Math.floor(Math.random()*mid.length);[mid[bad],mid[j]]=[mid[j],mid[bad]]}
 const qs=[makeQ(l,'mean',used),...mid.map(t=>typeof t==='string'?makeQ(l,t,used):t)];
 if(last)qs.push(last);else qs.push(makeQ(l,rnd(V),used));
 return qs.slice(0,NQ)}

/* hình chia theo gói pics/<gói>.js (tools/art/bake.py): từ thuộc chủ đề nào thì hình nằm ở gói đó */
const PKEY={};PIC.word.forEach(r=>{PKEY[r[0]]=PKEY[r[0]]||r[4]});PIC.animal.forEach(r=>{PKEY[r[0]]=PKEY[r[0]]||'animal'});
const packOf=k=>PKEY[k]||'world';
window.HTQB={typedOk,eqv,orderAlts,nTxt,packOf,PIC,picQ,VOCAB,vocabQ,addCourse,loadCourse,loadAll,isLoaded,DEFAULT,COURSES,normalize,compile,validate,checkLevels,buildQ};
})();
