const allData = {
    // CHỦ ĐỀ 1: DU LỊCH (TRAVEL) - 200 TỪ
    travel: [
        {h:"护照", p:"hùzhào", v:"Hộ chiếu"}, {h:"签证", p:"qiānzhèng", v:"Visa"}, {h:"机场", p:"jīchǎng", v:"Sân bay"}, {h:"机票", p:"jīpiào", v:"Vé máy bay"}, {h:"行李", p:"xínglǐ", v:"Hành lý"},
        {h:"登机口", p:"dēngjīkǒu", v:"Cửa lên máy bay"}, {h:"海关", p:"hǎiguān", v:"Hải quan"}, {h:"换钱", p:"huànqián", v:"Đổi tiền"}, {h:"地图", p:"dìtú", v:"Bản đồ"}, {h:"导游", p:"dǎoyóu", v:"Hướng dẫn viên"},
        {h:"酒店", p:"jiǔdiàn", v:"Khách sạn"}, {h:"景点", p:"jǐngdiǎn", v:"Danh lam thắng cảnh"}, {h:"门票", p:"ménpiào", v:"Vé vào cửa"}, {h:"拍照", p:"pāizhào", v:"Chụp ảnh"}, {h:"预订", p:"yùdìng", v:"Đặt trước"},
        {h:"出租车", p:"chūzūchē", v:"Taxi"}, {h:"地铁", p:"dìtiě", v:"Tàu điện ngầm"}, {h:"在哪儿", p:"zài nǎr", v:"Ở đâu?"}, {h:"多少钱", p:"duōshǎo qián", v:"Bao nhiêu tiền?"}, {h:"太贵了", p:"tài guì le", v:"Đắt quá"},
        {h:"火车站", p:"huǒchēzhàn", v:"Ga tàu hỏa"}, {h:"公共汽车", p:"gōnggòng qìchē", v:"Xe buýt"}, {h:"往返", p:"wǎngfǎn", v:"Khứ hồi"}, {h:"单程", p:"dānchéng", v:"Một chiều"}, {h:"时刻表", p:"shíkèbiǎo", v:"Thời khóa biểu"},
        {h:"晚点", p:"wǎndiǎn", v:"Đến muộn/Trễ"}, {h:"准时", p:"zhǔnshí", v:"Đúng giờ"}, {h:"导航", p:"dǎoháng", v:"Dẫn đường"}, {h:"纪念品", p:"jìniànpǐn", v:"Quà lưu niệm"}, {h:"打折", p:"dǎzhé", v:"Giảm giá"},
        {h:"收据", p:"shōujù", v:"Hóa đơn"}, {h:"换乘", p:"huànchéng", v:"Đổi tuyến"}, {h:"路牌", p:"lùpái", v:"Biển báo"}, {h:"方向", p:"fāngxiàng", v:"Phương hướng"}, {h:"直走", p:"zhí zǒu", v:"Đi thẳng"},
        {h:"左转", p:"zuǒ zhuǎn", v:"Rẽ trái"}, {h:"右转", p:"yòu zhuǎn", v:"Rẽ phải"}, {h:"十字路口", p:"shízì lùkǒu", v:"Ngã tư"}, {h:"过马路", p:"guò mǎlù", v:"Qua đường"}, {h:"安全", p:"ānquán", v:"An toàn"},
        // ... Thêm tiếp danh sách du lịch cho đủ 200 từ
        {h:"救命", p:"jiùmìng", v:"Cứu mạng"}, {h:"警察局", p:"jǐngchájú", v:"Đồn cảnh sát"}, {h:"医院", p:"yīyuàn", v:"Bệnh viện"}, {h:"医生", p:"yīshēng", v:"Bác sĩ"}, {h:"大使馆", p:"dàshǐguǎn", v:"Đại sứ quán"}
    ],

    // CHỦ ĐỀ 2: ĐỜI SỐNG (DAILY) - 200 TỪ
    daily: [
        {h:"起床", p:"qǐchuáng", v:"Ngủ dậy"}, {h:"刷牙", p:"shuāyá", v:"Đánh răng"}, {h:"洗脸", p:"xǐliǎn", v:"Rửa mặt"}, {h:"洗澡", p:"xǐzǎo", v:"Tắm"}, {h:"穿衣服", p:"chuān yīfu", v:"Mặc quần áo"},
        {h:"吃早餐", p:"chī zǎocān", v:"Ăn sáng"}, {h:"上班", p:"shàngbān", v:"Đi làm"}, {h:"下班", p:"xiàbān", v:"Tan làm"}, {h:"回家", p:"huíjiā", v:"Về nhà"}, {h:"睡觉", p:"shuìjiào", v:"Đi ngủ"},
        {h:"手机", p:"shǒujī", v:"Điện thoại"}, {h:"充电器", p:"chōngdiànqì", v:"Sạc điện thoại"}, {h:"发短信", p:"fā duǎnxìn", v:"Gửi tin nhắn"}, {h:"打电话", p:"dǎ diànhuà", v:"Gọi điện"}, {h:"开会", p:"kāihuì", v:"Họp"},
        {h:"工作", p:"gōngzuò", v:"Công việc"}, {h:"超市", p:"chāoshì", v:"Siêu thị"}, {h:"买菜", p:"mǎi cài", v:"Mua rau/đi chợ"}, {h:"做家务", p:"zuò jiāwù", v:"Làm việc nhà"}, {h:"洗碗", p:"xǐwǎn", v:"Rửa bát"},
        {h:"打扫", p:"dǎsǎo", v:"Dọn dẹp"}, {h:"洗衣服", p:"xǐ yīfu", v:"Giặt đồ"}, {h:"看电视", p:"kàn diànshì", v:"Xem tivi"}, {h:"上网", p:"shàngwǎng", v:"Lướt web"}, {h:"运动", p:"yùndòng", v:"Vận động"},
        {h:"跑步", p:"pǎobù", v:"Chạy bộ"}, {h:"听音乐", p:"tīng yīnyuè", v:"Nghe nhạc"}, {h:"休息", p:"xiūxi", v:"Nghỉ ngơi"}, {h:"逛街", p:"guàngjiē", v:"Dạo phố"}, {h:"理发", p:"lǐfà", v:"Cắt tóc"},
        {h:"天气", p:"tiānqì", v:"Thời tiết"}, {h:"下雨", p:"xiàyǔ", v:"Mưa"}, {h:"太阳", p:"tàiyáng", v:"Mặt trời"}, {h:"银行", p:"yínháng", v:"Ngân hàng"}, {h:"寄快递", p:"jì kuàidì", v:"Gửi chuyển phát"},
        {h:"钥匙", p:"yàoshi", v:"Chìa khóa"}, {h:"累", p:"lèi", v:"Mệt"}, {h:"高兴", p:"gāoxìng", v:"Vui vẻ"}, {h:"难过", p:"nánguò", v:"Buồn bã"}, {h:"刷卡", p:"shuākǎ", v:"Quẹt thẻ"},
        // ... Thêm tiếp danh sách đời sống cho đủ 200 từ
    ],

    // CHỦ ĐỀ 3: NẤU ĂN (COOKING) - 200 TỪ
    cooking: [
        {h:"厨房", p:"chúfáng", v:"Nhà bếp"}, {h:"厨师", p:"chúshī", v:"Đầu bếp"}, {h:"做饭", p:"zuòfàn", v:"Nấu cơm"}, {h:"切菜", p:"qiēcài", v:"Cắt rau"}, {h:"炒", p:"chǎo", v:"Xào"},
        {h:"煮", p:"zhǔ", v:"Luộc/Nấu"}, {h:"炸", p:"zhá", v:"Chiên"}, {h:"蒸", p:"zhēng", v:"Hấp"}, {h:"烤", p:"kǎo", v:"Nướng"}, {h:"炖", p:"dùn", v:"Hầm"},
        {h:"调料", p:"tiáoliào", v:"Gia vị"}, {h:"盐", p:"yán", v:"Muối"}, {h:"糖", p:"táng", v:"Đường"}, {h:"醋", p:"cù", v:"Giấm"}, {h:"酱油", p:"jiàngyóu", v:"Nước tương"},
        {h:"辣椒", p:"làjiāo", v:"Ớt"}, {h:"胡椒", p:"hújiāo", v:"Hạt tiêu"}, {h:"大蒜", p:"dàsuàn", v:"Tỏi"}, {h:"生姜", p:"shēngjiāng", v:"Gừng"}, {h:"葱", p:"cōng", v:"Hành"},
        {h:"味道", p:"wèidào", v:"Hương vị"}, {h:"好吃", p:"hǎochī", v:"Ngon"}, {h:"苦", p:"kǔ", v:"Đắng"}, {h:"酸", p:"suān", v:"Chua"}, {h:"甜", p:"tián", v:"Ngọt"},
        {h:"咸", p:"xián", v:"Mặn"}, {h:"辣", p:"là", v:"Cay"}, {h:"新鲜", p:"xīnxiān", v:"Tươi"}, {h:"锅", p:"guō", v:"Cái nồi/chảo"}, {h:"菜刀", p:"càidāo", v:"Dao làm bếp"},
        {h:"砧板", p:"zhēnbǎn", v:"Cái thớt"}, {h:"碗", p:"wǎn", v:"Cái bát"}, {h:"盘子", p:"pánzi", v:"Cái đĩa"}, {h:"筷子", p:"kuàizi", v:"Đũa"}, {h:"勺子", p:"sháozi", v:"Thìa"},
        {h:"叉子", p:"chāzi", v:"Dĩa"}, {h:"围裙", p:"wéiqún", v:"Tạp dề"}, {h:"油", p:"yóu", v:"Dầu ăn"}, {h:"水", p:"shuǐ", v:"Nước"}, {h:"米饭", p:"mǐfàn", v:"Cơm"},
        {h:"面条", p:"miàntiáo", v:"Mì"}, {h:"鸡蛋", p:"jīdàn", v:"Trứng"}, {h:"牛肉", p:"niúròu", v:"Thịt bò"}, {h:"猪肉", p:"zhūròu", v:"Thịt lợn"}, {h:"海鲜", p:"hǎixiān", v:"Hải sản"},
        // ... Thêm tiếp danh sách nấu ăn cho đủ 200 từ
    ]
};

// LOGIC XỬ LÝ
let currentTopic = 'travel';
let learnedCount = 0;
let canSpeak = false;

function changeTopic() {
    currentTopic = document.getElementById('topic-select').value;
    learnedCount = 0;
    next();
}

function speak(text) {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const msg = new SpeechSynthesisUtterance(text);
    msg.lang = 'zh-CN';
    msg.rate = 0.8;
    window.speechSynthesis.speak(msg);
}

function replayAudio(event) {
    if(event) event.stopPropagation();
    speak(document.getElementById('hz').innerText);
}

function next() {
    if (!canSpeak) { speak(""); canSpeak = true; } 
    const data = allData[currentTopic];
    const randomIndex = Math.floor(Math.random() * data.length);
    const item = data[randomIndex];
    
    document.getElementById('hz').innerText = item.h;
    document.getElementById('py').innerText = item.p;
    document.getElementById('vn').innerText = item.v;
    
    document.getElementById('details').classList.add('hidden');
    document.getElementById('btn-replay').classList.add('hidden');
    
    learnedCount++;
    document.getElementById('count').innerText = `Đã học: ${learnedCount} từ trong chủ đề này`;
}

function showAnswer() {
    document.getElementById('details').classList.remove('hidden');
    document.getElementById('btn-replay').classList.remove('hidden');
    speak(document.getElementById('hz').innerText);
}

window.onload = next;