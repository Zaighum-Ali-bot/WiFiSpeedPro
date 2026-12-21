/* International language hint, region selector and direct tool links.
   Order matters, and it is deliberately gentle:
   1. an explicit ?lang= choice, 2. the browser language (already applied
   in tools.js), 3. only then a timezone / locale-region HINT shown as a
   one-tap banner. There is no IP lookup and no forced redirect, so every
   language version stays crawlable and a traveller keeps their language.
   Nothing is stored on the device.

   Deep links: #ping-test, #signal-latency-checker, ?tool=latency-camera
   and friends open that exact tool, not the homepage, and set the title,
   description, breadcrumb and FAQ data for it. Honest limit: a hash or
   query on one static page is not a separately indexable page. At launch
   each slug below must be prerendered as a real URL (see publish notes). */
"use strict";
(function(){
var SUPPORTED=["en","ur","ur-Latn","hi","ar","es","fr","de","pt","ru","tr","id","bn","pa","ps",
               "zh-CN","ja","ko","it","nl","pl","vi","th","fa","he"];
var RTL=["ur","ar","fa","ps","he"];

/* headings for the new sections, in the languages they serve */
var COPY={
ar:{navLocal:"بلدك ولغتك",hubSignal:"فحص إشارة الواي فاي وزمن الاستجابة بالكاميرا",
 hubDoctor:"طبيب أعطال الواي فاي — أين المشكلة؟",hubSlow:"حل بطء الواي فاي في البيت",
 localHead:"الواي فاي بطيء؟ مساعدة بلغتك وبلدك",
 localSub:"أدلة قصيرة وصادقة باللغة التي تبحث بها فعلًا: اختبر قرب الراوتر، ثم في غرفتك، واعرف إن كانت المشكلة في الشركة أو التغطية أو الجهاز.",
 regionLab:"اختر بلدك أو لغتك",regionChoose:"اختر البلد / اللغة…"},
ur:{navLocal:"آپ کا ملک اور زبان",hubSignal:"کیمرے سے وائی فائی سگنل اور لیٹنسی چیکر",
 hubDoctor:"وائی فائی فالٹ ڈاکٹر — قصور کس کا ہے؟",hubSlow:"گھر میں سلو وائی فائی کا حل",
 localHead:"وائی فائی سلو ہے؟ آپ کی زبان اور ملک کے مطابق مدد",
 localSub:"اسی زبان میں مختصر اور ایماندارانہ گائیڈز جس میں آپ اصل میں تلاش کرتے ہیں: راؤٹر کے قریب ٹیسٹ کریں، پھر اپنے کمرے میں، اور جانیں کہ مسئلہ کمپنی کا ہے، کوریج کا یا ڈیوائس کا۔",
 regionLab:"اپنا ملک یا زبان چنیں",regionChoose:"ملک / زبان چنیں…"},
hi:{navLocal:"आपका देश और भाषा",hubSignal:"कैमरे से WiFi सिग्नल और लेटेंसी चेकर",
 hubDoctor:"WiFi फॉल्ट डॉक्टर — गलती किसकी है?",hubSlow:"घर में स्लो WiFi का इलाज",
 localHead:"WiFi स्लो है? आपकी भाषा और देश के हिसाब से मदद",
 localSub:"उसी भाषा में छोटी, ईमानदार गाइड जिसमें आप सच में खोजते हैं: राउटर के पास टेस्ट करें, फिर अपने कमरे में, और जानें कि दिक्कत कंपनी की है, कवरेज की या डिवाइस की।",
 regionLab:"अपना देश या भाषा चुनें",regionChoose:"देश / भाषा चुनें…"},
es:{navLocal:"Tu país e idioma",hubSignal:"Comprobador de señal y latencia WiFi con cámara",
 hubDoctor:"Doctor de fallos WiFi: ¿de quién es la culpa?",hubSlow:"Cómo arreglar el WiFi lento en casa",
 localHead:"¿WiFi lento? Ayuda en tu idioma y tu país",
 localSub:"Guías cortas y honestas en el idioma en que de verdad buscas: prueba junto al router, luego en tu habitación, y descubre si falla la compañía, la cobertura o el aparato.",
 regionLab:"Elige tu país o idioma",regionChoose:"Elige país / idioma…"},
id:{navLocal:"Negara & bahasa Anda",hubSignal:"Pemeriksa sinyal dan latensi WiFi dengan kamera",
 hubDoctor:"Dokter gangguan WiFi — salah siapa?",hubSlow:"Cara mengatasi WiFi lemot di rumah",
 localHead:"WiFi lemot? Bantuan dalam bahasa dan negara Anda",
 localSub:"Panduan singkat dan jujur dalam bahasa yang benar-benar Anda pakai untuk mencari: tes di dekat router, lalu di kamar Anda, dan ketahui apakah masalahnya provider, jangkauan, atau perangkat.",
 regionLab:"Pilih negara atau bahasa Anda",regionChoose:"Pilih negara / bahasa…"},
tr:{navLocal:"Ülkeniz ve diliniz",hubSignal:"Kamerayla WiFi sinyal ve gecikme kontrolü",
 hubDoctor:"WiFi arıza doktoru — suç kimde?",hubSlow:"Evde yavaş WiFi nasıl düzeltilir",
 localHead:"WiFi yavaş mı? Kendi dilinizde ve ülkenize göre yardım",
 localSub:"Gerçekten arama yaptığınız dilde kısa ve dürüst rehberler: yönlendiricinin yanında, sonra odanızda test edin; sorun sağlayıcıda mı, kapsamada mı, cihazda mı öğrenin.",
 regionLab:"Ülkenizi veya dilinizi seçin",regionChoose:"Ülke / dil seçin…"},
fa:{navLocal:"کشور و زبان شما",hubSignal:"بررسی سیگنال و تأخیر وای‌فای با دوربین",
 hubDoctor:"پزشک خرابی وای‌فای — تقصیر کیست؟",hubSlow:"رفع کندی وای‌فای در خانه",
 localHead:"وای‌فای کند است؟ کمک به زبان و کشور شما",
 localSub:"راهنمای کوتاه و صادقانه به همان زبانی که واقعاً جست‌وجو می‌کنید: کنار روتر تست بگیرید، بعد در اتاق خودتان، و بفهمید مشکل از شرکت است، پوشش یا دستگاه.",
 regionLab:"کشور یا زبان خود را انتخاب کنید",regionChoose:"انتخاب کشور / زبان…"},
bn:{navLocal:"আপনার দেশ ও ভাষা",hubSignal:"ক্যামেরা দিয়ে ওয়াইফাই সিগন্যাল ও লেটেন্সি চেকার",
 hubDoctor:"ওয়াইফাই ফল্ট ডাক্তার — দোষ কার?",hubSlow:"বাসায় স্লো ওয়াইফাই ঠিক করার উপায়",
 localHead:"ওয়াইফাই স্লো? আপনার ভাষা ও দেশ অনুযায়ী সাহায্য",
 localSub:"যে ভাষায় সত্যিই খোঁজেন, সেই ভাষায় ছোট ও সৎ গাইড: রাউটারের কাছে টেস্ট করুন, তারপর নিজের ঘরে, আর জানুন সমস্যা কোম্পানির, কভারেজের নাকি ডিভাইসের।",
 regionLab:"আপনার দেশ বা ভাষা বেছে নিন",regionChoose:"দেশ / ভাষা বেছে নিন…"},
ps:{navLocal:"ستاسو هېواد او ژبه",hubSignal:"په کمره د وای فای سیګنال او ځنډ کتونکی",
 hubDoctor:"د وای فای د خرابۍ ډاکټر — پړه د چا ده؟",hubSlow:"په کور کې د ورو وای فای حل",
 localHead:"وای فای ورو دی؟ ستاسو په ژبه او هېواد کې مرسته",
 localSub:"په هماغه ژبه لنډ او رښتیني لارښودونه چې تاسو یې لټوئ: راوټر ته نږدې ټیسټ وکړئ، بیا په خپله کوټه کې، او وپوهېږئ چې ستونزه د شرکت ده، د پوښښ که د وسیلې.",
 regionLab:"خپل هېواد یا ژبه وټاکئ",regionChoose:"هېواد / ژبه وټاکئ…"}
};
Object.keys(COPY).forEach(function(c){ Object.assign(T[c]||(T[c]={}),COPY[c]); });

function params(){ try{ return new URLSearchParams(location.search); }catch(e){ return new URLSearchParams(""); } }
var explicit=params().get("lang");
if(explicit && SUPPORTED.indexOf(explicit)>=0 && explicit!==lang) applyLang(explicit);
else applyLang(lang); /* pick up the new headings above */

/* ---------- timezone / locale-region hint, banner only ---------- */
var TZ={"Asia/Riyadh":"ar","Asia/Dubai":"ar","Asia/Qatar":"ar","Asia/Kuwait":"ar",
"Asia/Bahrain":"ar","Asia/Muscat":"ar","Asia/Baghdad":"ar","Asia/Amman":"ar",
"Asia/Beirut":"ar","Asia/Damascus":"ar","Asia/Aden":"ar","Africa/Cairo":"ar",
"Africa/Casablanca":"ar","Africa/Algiers":"ar","Africa/Tunis":"ar","Africa/Tripoli":"ar",
"Asia/Karachi":"ur","Asia/Kabul":"ps","Asia/Dhaka":"bn","Asia/Jakarta":"id",
"Asia/Makassar":"id","Asia/Jayapura":"id","Asia/Pontianak":"id","Europe/Istanbul":"tr",
"Asia/Istanbul":"tr","Asia/Tehran":"fa","Asia/Kolkata":"hi","Asia/Calcutta":"hi",
"Europe/Madrid":"es","America/Mexico_City":"es","America/Bogota":"es","America/Lima":"es",
"America/Santiago":"es","America/Argentina/Buenos_Aires":"es","America/Buenos_Aires":"es",
"America/Caracas":"es","America/Guatemala":"es","Europe/Paris":"fr","Europe/Berlin":"de",
"America/Sao_Paulo":"pt","Europe/Lisbon":"pt","Europe/Moscow":"ru","Asia/Shanghai":"zh-CN",
"Asia/Tokyo":"ja","Asia/Seoul":"ko","Europe/Rome":"it","Europe/Amsterdam":"nl",
"Europe/Warsaw":"pl","Asia/Ho_Chi_Minh":"vi","Asia/Bangkok":"th","Asia/Jerusalem":"he"};
var REGION={SA:"ar",AE:"ar",QA:"ar",KW:"ar",BH:"ar",OM:"ar",IQ:"ar",JO:"ar",LB:"ar",
SY:"ar",EG:"ar",MA:"ar",DZ:"ar",TN:"ar",LY:"ar",YE:"ar",PK:"ur",AF:"ps",BD:"bn",
ID:"id",TR:"tr",IR:"fa",IN:"hi",ES:"es",MX:"es",CO:"es",PE:"es",CL:"es",AR:"es",
VE:"es",GT:"es",FR:"fr",DE:"de",BR:"pt",PT:"pt",RU:"ru",CN:"zh-CN",JP:"ja",KR:"ko",
IT:"it",NL:"nl",PL:"pl",VN:"vi",TH:"th",IL:"he"};
var BANNER={
ar:["هل تفضّل العربية؟ إعدادات جهازك تشير إلى منطقة ناطقة بالعربية. يمكنك التبديل بنقرة واحدة — ولن نحوّلك تلقائيًا أبدًا.","استخدام العربية","لا، شكرًا"],
ur:["کیا آپ اردو پسند کریں گے؟ آپ کے ڈیوائس کی سیٹنگ اردو بولنے والے علاقے کی طرف اشارہ کرتی ہے۔ ایک ٹیپ میں بدلیں — ہم آپ کو کبھی خودکار طور پر نہیں بھیجیں گے۔","اردو استعمال کریں","نہیں، شکریہ"],
ps:["پښتو غوره کوئ؟ ستاسو د وسیلې تنظیمات پښتو سیمې ته اشاره کوي. په یوه ټک یې بدل کړئ — موږ به مو هېڅکله په خپله ونه لېږو.","پښتو وکاروئ","نه، مننه"],
bn:["বাংলা পছন্দ করবেন? আপনার ডিভাইসের সেটিং বাংলা-ভাষী অঞ্চলের দিকে ইঙ্গিত করে। এক ট্যাপে বদলান — আমরা কখনো নিজে থেকে পাঠাব না।","বাংলা ব্যবহার করুন","না, ধন্যবাদ"],
id:["Lebih suka Bahasa Indonesia? Pengaturan perangkat Anda mengarah ke wilayah berbahasa Indonesia. Ganti dengan satu ketukan — kami tidak akan pernah mengalihkan Anda otomatis.","Pakai Bahasa Indonesia","Tidak, terima kasih"],
tr:["Türkçe mi tercih edersiniz? Cihaz ayarlarınız Türkçe konuşulan bir bölgeyi gösteriyor. Tek dokunuşla değiştirin — sizi asla otomatik yönlendirmeyiz.","Türkçe kullan","Hayır, teşekkürler"],
fa:["فارسی را ترجیح می‌دهید؟ تنظیمات دستگاه شما به منطقه‌ای فارسی‌زبان اشاره دارد. با یک ضربه عوض کنید — هرگز خودکار شما را منتقل نمی‌کنیم.","استفاده از فارسی","نه، ممنون"],
hi:["हिन्दी पसंद करेंगे? आपके डिवाइस की सेटिंग हिन्दी-भाषी क्षेत्र की ओर इशारा करती है। एक टैप में बदलें — हम आपको कभी अपने आप नहीं भेजेंगे।","हिन्दी इस्तेमाल करें","नहीं, धन्यवाद"],
es:["¿Prefieres español? Los ajustes de tu aparato apuntan a una región hispanohablante. Cambia con un toque: nunca te redirigiremos solos.","Usar español","No, gracias"],
fr:["Vous préférez le français ? Les réglages de votre appareil indiquent une région francophone. Changez en un geste — aucune redirection automatique.","Utiliser le français","Non, merci"],
de:["Lieber Deutsch? Deine Geräteeinstellungen deuten auf eine deutschsprachige Region. Ein Tipp genügt — wir leiten dich nie automatisch weiter.","Deutsch verwenden","Nein, danke"],
pt:["Prefere português? As definições do aparelho apontam para uma região de língua portuguesa. Mude com um toque — nunca o redirecionamos sozinhos.","Usar português","Não, obrigado"],
ru:["Предпочитаете русский? Настройки устройства указывают на русскоязычный регион. Переключите одним касанием — мы никогда не перенаправляем сами.","Использовать русский","Нет, спасибо"],
"zh-CN":["更喜欢简体中文吗？您的设备设置指向中文地区。点一下即可切换——我们绝不会自动跳转。","使用简体中文","不用了，谢谢"],
ja:["日本語がよろしいですか？端末の設定が日本語圏を示しています。ワンタップで切り替えられます。自動で移動させることはありません。","日本語を使う","いいえ、結構です"],
ko:["한국어를 선호하시나요? 기기 설정이 한국어 지역을 가리킵니다. 한 번의 탭으로 바꿀 수 있고, 자동으로 이동시키지 않습니다.","한국어 사용","아니요, 괜찮습니다"],
it:["Preferisci l'italiano? Le impostazioni del dispositivo indicano una regione italiana. Cambia con un tocco: non ti reindirizziamo mai da soli.","Usa l'italiano","No, grazie"],
nl:["Liever Nederlands? Je apparaatinstellingen wijzen op een Nederlandstalige regio. Wissel met één tik — wij sturen je nooit vanzelf door.","Nederlands gebruiken","Nee, bedankt"],
pl:["Wolisz polski? Ustawienia urządzenia wskazują polskojęzyczny region. Zmień jednym dotknięciem — nigdy nie przekierowujemy sami.","Użyj polskiego","Nie, dziękuję"],
vi:["Bạn thích tiếng Việt? Cài đặt thiết bị cho thấy khu vực nói tiếng Việt. Đổi bằng một chạm — chúng tôi không bao giờ tự chuyển hướng.","Dùng tiếng Việt","Không, cảm ơn"],
th:["ชอบภาษาไทยไหม? การตั้งค่าอุปกรณ์ของคุณชี้ไปที่ภูมิภาคที่ใช้ภาษาไทย เปลี่ยนได้ในแตะเดียว เราจะไม่พาคุณไปเองเด็ดขาด","ใช้ภาษาไทย","ไม่ ขอบคุณ"],
he:["מעדיף עברית? הגדרות המכשיר מצביעות על אזור דובר עברית. אפשר להחליף בנגיעה אחת — לעולם לא נעביר אותך אוטומטית.","שימוש בעברית","לא, תודה"]};
function hintLang(){
  try{
    var tz=Intl.DateTimeFormat().resolvedOptions().timeZone;
    if(tz && TZ[tz]) return TZ[tz];
  }catch(e){}
  var prefs=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||""];
  for(var i=0;i<prefs.length;i++){
    var m=String(prefs[i]||"").match(/[-_]([A-Za-z]{2})(?:[-_]|$)/);
    if(m && REGION[m[1].toUpperCase()]) return REGION[m[1].toUpperCase()];
  }
  return null;
}
var banner=$("langBanner"), hint=hintLang();
if(banner && hint && hint!==lang && BANNER[hint] && !explicit){
  banner.lang=hint; banner.dir=RTL.indexOf(hint)>=0?"rtl":"ltr";
  $("langBannerText").textContent=BANNER[hint][0];
  $("langBannerYes").textContent=BANNER[hint][1];
  $("langBannerNo").textContent=BANNER[hint][2];
  banner.hidden=false;
  $("langBannerYes").addEventListener("click",function(){
    applyLang(hint); banner.hidden=true; refreshRoute();
  });
  $("langBannerNo").addEventListener("click",function(){ banner.hidden=true; });
}

/* ---------- region selector ---------- */
var regionSel=$("regionSel");
if(regionSel) regionSel.addEventListener("change",function(){
  if(!this.value) return;
  var p=this.value.split("|");
  if(SUPPORTED.indexOf(p[0])>=0) applyLang(p[0]);
  if(banner) banner.hidden=true;
  refreshRoute();
  var el=$(p[1]);
  if(el){ if(window.__wspReveal) window.__wspReveal(el); setTimeout(function(){ el.scrollIntoView({behavior:"instant",block:"start"}); },60); }
});

/* ---------- direct tool links ---------- */
/* slug = the real URL at launch: wifispeedpro.com/<lang>/<slug>/ */
var ROUTES={
"wifi-speed-test":{id:"test",noCrumb:1,name:"WiFi speed test",
 title:"WiFi Speed Test — Check Download, Upload and Ping Free | WiFiSpeedPro",
 desc:"Free WiFi speed test: real download, upload, ping and jitter in one tap, with a plain verdict and fixes. No sign-up.",
 n:{ar:"اختبار سرعة الواي فاي",ur:"وائی فائی سپیڈ ٹیسٹ",hi:"WiFi स्पीड टेस्ट",es:"Test de velocidad WiFi",id:"Tes kecepatan WiFi",tr:"WiFi hız testi"},
 faq:["Why is my WiFi speed different every time?","WiFi is shared radio: distance, walls, neighbours' routers, other people streaming and busy evening hours all change the result. Test beside the router and in your usual room; the gap shows how much is WiFi and how much is your package."]},
"signal-latency-checker":{id:"sigPanel",open:"sigOpen",name:"Camera placement guide",
 title:"WiFi Camera Placement Guide — Measured Speed by Room | WiFiSpeedPro",
 desc:"Walk room to room with a live colour ring of real ping and measured speed, save each spot, and see your best spot and dead zones. Camera stays on your phone.",
 n:{ar:"فحص إشارة الواي فاي وزمن الاستجابة بالكاميرا",ur:"کیمرے سے وائی فائی سگنل اور لیٹنسی چیکر",hi:"कैमरे से WiFi सिग्नल और लेटेंसी चेकर",es:"Comprobador de señal y latencia WiFi con cámara",id:"Pemeriksa sinyal dan latensi WiFi dengan kamera",tr:"Kamerayla WiFi sinyal ve gecikme kontrolü"},
 faq:["Can a browser read my WiFi signal strength in dBm?","No. Browsers do not expose signal strength reliably, so this finder uses live ping and the speed measured at each spot. The camera only starts when you tap Allow camera, and nothing is uploaded."]},
"ping-test":{id:"ping-test",name:"Ping test",
 title:"Ping Test — Check Latency, Jitter and Packet Loss | WiFiSpeedPro",
 desc:"Free ping test from your own connection: fastest, average and slowest ping, jitter and a packet-loss estimate. Uses almost no data.",
 n:{ar:"اختبار البينق وزمن الاستجابة",ur:"پنگ ٹیسٹ",hi:"पिंग टेस्ट",es:"Test de ping y latencia",id:"Tes ping dan latensi",tr:"Ping ve gecikme testi"},
 faq:["What is a good ping?","Under about 30 ms feels instant, 30-60 ms is fine for calls and most games, and above 100 ms games and calls start to feel delayed. Steady matters as much as low: high jitter breaks calls even on a fast line."]},
"wifi-fault-doctor":{id:"docPanel",open:"docOpen",name:"WiFi Fault Doctor",
 title:"WiFi Fault Doctor — Is It Your ISP, Router or Coverage? | WiFiSpeedPro",
 desc:"Three short tests in the right places name the real culprit: internet company, WiFi coverage, router, device, VPN or peak hours, with exact fixes and proof.",
 n:{ar:"طبيب أعطال الواي فاي — أين المشكلة؟",ur:"وائی فائی فالٹ ڈاکٹر — قصور کس کا ہے؟",hi:"WiFi फॉल्ट डॉक्टर — गलती किसकी है?",es:"Doctor de fallos WiFi: ¿de quién es la culpa?",id:"Dokter gangguan WiFi — salah siapa?",tr:"WiFi arıza doktoru — suç kimde?"},
 faq:["How do I prove my internet company is at fault?","Test beside the router on 5 GHz, in your usual room, and with a cable if you can. If the cable and the router-side test are both far below your package at different times, the line is the problem, and the Fault Doctor writes the complaint with those measured numbers."]},
"smart-wifi-assistant":{id:"asstPanel",open:"asstOpen",name:"Smart WiFi Assistant",
 title:"Smart WiFi Assistant — Fix Slow WiFi Step by Step | WiFiSpeedPro",
 desc:"A step-by-step assistant on your device: it reads your measured result, gives one fix at a time, then retests to prove the gain.",
 n:{ar:"مساعد الواي فاي الذكي",ur:"سمارٹ وائی فائی اسسٹنٹ",hi:"स्मार्ट WiFi असिस्टेंट",es:"Asistente inteligente de WiFi",id:"Asisten WiFi pintar",tr:"Akıllı WiFi asistanı"},
 faq:["Can a website change my router settings by itself?","No, and any site claiming that should not be trusted with your password. The assistant walks you through each setting yourself, then proves the fix with a retest."]},
"ip-checker":{id:"ip-checker",name:"IP address checker",
 title:"What Is My IP Address — IP Checker | WiFiSpeedPro",
 desc:"See the public IP address websites see, plus connection and protocol details your browser shares. Nothing is stored.",
 n:{ar:"ما هو عنوان IP الخاص بي",ur:"میرا IP ایڈریس چیکر",hi:"मेरा IP एड्रेस चेकर",es:"Cuál es mi dirección IP",id:"Cek alamat IP saya",tr:"IP adresim nedir"},
 faq:["Does my IP address show my exact home?","No. A public IP usually points to your provider and a rough city area, not your house. It can still identify your connection to websites, which is why people use a VPN."]},
"proxy-checker":{id:"proxy",name:"What websites can see about you",
 title:"What Websites Can See About You — IP and Privacy Check | WiFiSpeedPro",
 desc:"Honest connection privacy checks: your IP, WebRTC addresses and connection details, and how a real proxy or VPN works.",
 n:{ar:"فحص البروكسي والخصوصية",ur:"پراکسی اور پرائیویسی چیکر",hi:"प्रॉक्सी और प्राइवेसी चेकर",es:"Comprobador de proxy y privacidad",id:"Pemeriksa proksi dan privasi",tr:"Proxy ve gizlilik kontrolü"},
 faq:["Does this page hide my IP address?","No. A page in your browser cannot route your traffic through another computer; a working web proxy needs a server. This checker shows what websites can see so you can judge a real proxy or VPN."]},
"wifi-qr-generator":{id:"wifi-qr",name:"WiFi QR code generator",
 title:"WiFi QR Code Generator — Guests Join Without the Password | WiFiSpeedPro",
 desc:"Make a WiFi QR code on your own device. The network name and password are never sent anywhere.",
 n:{ar:"مولّد رمز QR للواي فاي",ur:"وائی فائی QR کوڈ جنریٹر",hi:"WiFi QR कोड जनरेटर",es:"Generador de código QR para WiFi",id:"Pembuat kode QR WiFi",tr:"WiFi QR kod oluşturucu"},
 faq:["Is a WiFi QR code safe to share?","The code contains the network name and password, so anyone who can scan or photograph it can join. Treat it exactly like the password and use a guest network when you can."]},
"slow-wifi-fix":{id:"slow-wifi-fix",name:"Slow WiFi fix",
 title:"Slow WiFi Fix — Why Your WiFi Is Slow and What Actually Helps | WiFiSpeedPro",
 desc:"Why WiFi is slow at home, how to tell coverage from a line fault in two tests, and the fixes in the order that works.",
 n:{ar:"حل بطء الواي فاي في البيت",ur:"گھر میں سلو وائی فائی کا حل",hi:"घर में स्लो WiFi का इलाज",es:"Cómo arreglar el WiFi lento en casa",id:"Cara mengatasi WiFi lemot di rumah",tr:"Evde yavaş WiFi nasıl düzeltilir"},
 faq:["Will a bigger internet package fix slow WiFi in one room?","Usually not. If the speed beside the router is good and one room is slow, walls and distance are the problem. Moving the router, a cable, or mesh placed halfway helps; more megabits at the router do not cross concrete."]},
"gaming-ping-test":{id:"gaming-ping",name:"Gaming ping test",
 title:"Gaming Ping Test — Latency by Server Region | WiFiSpeedPro",
 desc:"Check the ping that decides games: latency, jitter and packet loss, and which server region is closest to you.",
 n:{ar:"اختبار بينق الألعاب",ur:"گیمنگ پنگ ٹیسٹ",hi:"गेमिंग पिंग टेस्ट",es:"Test de ping para juegos",id:"Tes ping gaming",tr:"Oyun ping testi"},
 faq:["How much speed do online games need?","Very little speed and very low delay. A cable, a closer server region and queue management in the router beat a bigger package for games."]},
"jitter-test":{id:"jitter-test",name:"Jitter test",
 title:"Jitter Test — Why Calls Break on a Fast Line | WiFiSpeedPro",
 desc:"Measure how much your ping wobbles moment to moment. High jitter clips voices and stutters games.",
 n:{ar:"اختبار الاهتزاز في الاتصال",ur:"جِٹر ٹیسٹ",hi:"जिटर टेस्ट",es:"Test de jitter",id:"Tes jitter",tr:"Jitter testi"},
 faq:["What jitter is too high?","A few milliseconds is healthy. Tens of milliseconds makes calls clip and games stutter, especially when someone else is downloading."]},
"packet-loss-test":{id:"packet-loss",name:"Packet loss test",
 title:"Packet Loss Test — Is Your Connection Dropping Data? | WiFiSpeedPro",
 desc:"Count replies that never come back. Repeated loss is a real fault, not a small package.",
 n:{ar:"اختبار فقدان الحزم",ur:"پیکٹ لاس ٹیسٹ",hi:"पैकेट लॉस टेस्ट",es:"Test de pérdida de paquetes",id:"Tes packet loss",tr:"Paket kaybı testi"},
 faq:["Can a browser measure true packet loss?","Not with raw ping packets. This test counts small requests that never return, which is an honest estimate: repeated missing replies still prove a fault."]},
"latency-monitor":{id:"latency-monitor",name:"Live latency monitor",
 title:"Live Latency Monitor — Watch Ping Spikes and Drops | WiFiSpeedPro",
 desc:"Watch your latency live and catch the spikes and drops that a single speed test misses.",
 n:{ar:"مراقبة زمن الاستجابة مباشرة",ur:"لائیو لیٹنسی مانیٹر",hi:"लाइव लेटेंसी मॉनिटर",es:"Monitor de latencia en vivo",id:"Monitor latensi langsung",tr:"Canlı gecikme izleyici"},
 faq:["Why does my internet feel bad when the speed test looks good?","Short spikes and drops between tests break calls and games. A live monitor shows them while they happen."]},
"mobile-data-speed-test":{id:"mobile-data",name:"Mobile data speed test",
 title:"Mobile Data Speed Test — 4G and 5G Speed Check | WiFiSpeedPro",
 desc:"A shorter speed test for mobile packages, with an honest verdict from the speed and ping you really got.",
 n:{ar:"اختبار سرعة بيانات الجوال",ur:"موبائل ڈیٹا سپیڈ ٹیسٹ",hi:"मोबाइल डेटा स्पीड टेस्ट",es:"Test de velocidad de datos móviles",id:"Tes kecepatan data seluler",tr:"Mobil veri hız testi"},
 faq:["Can this test prove my phone is on 4G or 5G?","No. Browsers do not reliably expose the radio generation. The test measures real speed and ping; your phone's status bar is the honest source for 4G or 5G."]},
"website-down-checker":{id:"website-down",name:"Can I open this website?",
 title:"Can I Open This Website? — Reachability From Your Connection | WiFiSpeedPro",
 desc:"Try to reach a site from your own connection and time the answer, with an honest explanation of what that proves.",
 n:{ar:"هل الموقع متوقف؟",ur:"ویب سائٹ ڈاؤن چیکر",hi:"वेबसाइट डाउन चेकर",es:"¿Está caída esta web?",id:"Cek website down",tr:"Site çöktü mü kontrolü"},
 faq:["Can a browser tell if a site is down for everyone?","No. It can only try from your connection. Checking from many countries needs servers in those countries."]},
"download-time-calculator":{id:"download-calculator",name:"Download time calculator",
 title:"Download Time Calculator — How Long Will This File Take? | WiFiSpeedPro",
 desc:"File, game or video size in, honest download time out, using your measured speed when you have one.",
 n:{ar:"حاسبة وقت التنزيل",ur:"ڈاؤن لوڈ وقت کیلکولیٹر",hi:"डाउनलोड समय कैलकुलेटर",es:"Calculadora de tiempo de descarga",id:"Kalkulator waktu unduh",tr:"İndirme süresi hesaplayıcı"},
 faq:["Why does a 100 Mbps line download at about 12 MB/s?","Packages are megabits, files are megabytes, and one byte is eight bits. 100 Mbps is 12.5 MB/s at most."]},
"subnet-calculator":{id:"subnet-calculator",name:"Subnet calculator",
 title:"Subnet Calculator — Network, Broadcast and Host Range | WiFiSpeedPro",
 desc:"IPv4 address and prefix in; network and broadcast addresses, mask, usable range and host count out.",
 n:{ar:"حاسبة الشبكة الفرعية",ur:"سب نیٹ کیلکولیٹر",hi:"सबनेट कैलकुलेटर",es:"Calculadora de subredes",id:"Kalkulator subnet",tr:"Alt ağ hesaplayıcı"},
 faq:["What does /24 mean?","The first 24 bits name the network and the rest name devices, giving 256 addresses, 254 normally usable."]},
"password-generator":{id:"password-generator",name:"Password generator",
 title:"Strong Password Generator — Made on Your Device | WiFiSpeedPro",
 desc:"A long random password from your device's secure generator. Shown only here, never sent or stored.",
 n:{ar:"مولّد كلمات مرور قوية",ur:"مضبوط پاس ورڈ جنریٹر",hi:"मज़बूत पासवर्ड जनरेटर",es:"Generador de contraseñas seguras",id:"Pembuat kata sandi kuat",tr:"Güçlü şifre oluşturucu"},
 faq:["How long should a WiFi password be?","At least 14 characters, unique to that network, with WPA2 or WPA3. Length beats cleverness."]},
"wifi-share":{id:"wifi-share",name:"WiFi Share — file sharing on the same WiFi",
 title:"WiFi Share — Send Files, Photos, Videos and Apps on the Same WiFi, No Internet | WiFiSpeedPro",
 desc:"Send files, photos, videos, APK app files and text directly between devices on the same WiFi at full local speed. Encrypted, no upload, no account, no internet data used.",
 n:{ar:"مشاركة الواي فاي — إرسال الملفات على نفس الشبكة",ur:"وائی فائی شیئر — اسی وائی فائی پر فائلز بھیجیں",hi:"WiFi शेयर — उसी WiFi पर फ़ाइलें भेजें",es:"WiFi Share: envía archivos en el mismo WiFi",id:"WiFi Share — kirim file di WiFi yang sama",tr:"WiFi Share — aynı WiFi'da dosya gönderin"},
 faq:["Does WiFi Share use my internet data or upload my files?","No. The two devices open a direct encrypted channel inside your own router, so files travel phone to router to phone at local WiFi speed. Nothing is uploaded or stored on a server. Today the devices meet through a pairing code or QR you carry across, because a static page has no signaling server yet; guest or café WiFi with client isolation can block device-to-device transfer entirely."]},
"wifi-login":{id:"wifi-login",name:"WiFi admin login — 192.168.1.1 and 39 router brands",
 title:"WiFi Login 192.168.1.1 — Router Admin Login for 39 Brands | WiFiSpeedPro",
 desc:"WiFi admin login and router login directory: 192.168.1.1, 192.168.0.1, 192.168.100.1 and the exact login address for TP-Link, D-Link, Netgear, Huawei, PTCL, Nayatel, StormFiber and more, with a plain settings guide. The button opens your own router; never enter your router password on a website.",
 n:{ar:"تسجيل دخول الراوتر 192.168.1.1",ur:"وائی فائی ایڈمن لاگ ان — 192.168.1.1 اور 39 راؤٹر برانڈ",hi:"WiFi एडमिन लॉगिन — 192.168.1.1",es:"Inicio de sesión del router 192.168.1.1",id:"Login admin WiFi 192.168.1.1",tr:"WiFi yönetici girişi 192.168.1.1"},
 faq:["How do I log in to my WiFi router admin page?","Connect to that router's own WiFi, then open its local address — most often 192.168.1.1 or 192.168.0.1, or the address on the sticker under the router. The username and password are on that sticker unless someone changed them. No website can log in for you: your router is inside your home network, so the login happens on the router's own page."]},
"pakistan-internet-plan-checker":{id:"isp-pakistan",name:"Pakistan internet plan checker",
 title:"Pakistan Internet Plan Checker — Are You Getting Your Package? | WiFiSpeedPro",
 desc:"Enter your package and connection type and see how much of it really arrived, measured on your own line.",
 n:{ar:"فحص باقة الإنترنت في باكستان",ur:"پاکستان انٹرنیٹ پلان چیکر",hi:"पाकिस्तान इंटरनेट प्लान चेकर",es:"Comprobador de planes de internet de Pakistán",id:"Pemeriksa paket internet Pakistan",tr:"Pakistan internet paketi kontrolü"},
 faq:["Why are no prices or coverage shown?","They change by city and street, so printing them here would be guessing. Your measured result against your own package is the honest check."]}
};
var ALIAS={"latency-camera":"signal-latency-checker","camera-signal-finder":"signal-latency-checker",
"signal-finder":"signal-latency-checker","wifi-doctor":"wifi-fault-doctor","doctor":"wifi-fault-doctor",
"assistant":"smart-wifi-assistant","proxy":"proxy-checker","wifi-qr":"wifi-qr-generator",
"gaming-ping":"gaming-ping-test","packet-loss":"packet-loss-test","mobile-data":"mobile-data-speed-test",
"website-down":"website-down-checker","download-calculator":"download-time-calculator",
"isp-pakistan":"pakistan-internet-plan-checker","file-share":"wifi-share","wifi-file-transfer":"wifi-share","share":"wifi-share","apk-sharing":"wifi-share","test":"wifi-speed-test","speed-test":"wifi-speed-test","router-login":"wifi-login","admin-login":"wifi-login","wifi-admin-login":"wifi-login","router-admin":"wifi-login","192.168.1.1":"wifi-login","192.168.0.1":"wifi-login","192.168.100.1":"wifi-login","192-168-1-1":"wifi-login","192-168-0-1":"wifi-login"};
var CRUMB={en:["Home","All tools"],ar:["الرئيسية","كل الأدوات"],ur:["ہوم","تمام ٹولز"],
hi:["होम","सभी टूल"],es:["Inicio","Todas las herramientas"],id:["Beranda","Semua alat"],
tr:["Ana sayfa","Tüm araçlar"],fa:["خانه","همه ابزارها"],bn:["হোম","সব টুল"],ps:["کور","ټول وسایل"]};

var defaultTitle=document.title;
var metaDesc=document.querySelector('meta[name="description"]');
var defaultDesc=metaDesc?metaDesc.getAttribute("content"):"";
var current=null, crumb=null;
function routeName(r){ return (r.n&&r.n[lang])||r.name; }
function setMeta(title,desc){
  document.title=title;
  if(metaDesc) metaDesc.setAttribute("content",desc);
  [["og:title",title],["og:description",desc]].forEach(function(p){
    var m=document.querySelector('meta[property="'+p[0]+'"]'); if(m) m.setAttribute("content",p[1]);
  });
  [["twitter:title",title],["twitter:description",desc]].forEach(function(p){
    var m=document.querySelector('meta[name="'+p[0]+'"]'); if(m) m.setAttribute("content",p[1]);
  });
}
function faqSchema(r){
  var old=$("toolFaqSchema"); if(old) old.remove();
  if(!r||!r.faq) return;
  var s=document.createElement("script");
  s.type="application/ld+json"; s.id="toolFaqSchema";
  s.textContent=JSON.stringify({"@context":"https://schema.org","@type":"FAQPage",
    "mainEntity":[{"@type":"Question","name":r.faq[0],
      "acceptedAnswer":{"@type":"Answer","text":r.faq[1]}}]});
  document.head.appendChild(s);
}
function refreshRoute(){
  if(!current) return;
  var r=ROUTES[current];
  setMeta(lang==="en"||!r.n||!r.n[lang] ? r.title : r.n[lang]+" | WiFiSpeedPro", r.desc);
  if(crumb && crumb.parentNode) drawCrumb(r);
}
function drawCrumb(r){
  var c=CRUMB[lang]||CRUMB.en;
  crumb.innerHTML='<a href="#test">'+esc(c[0])+'</a><span aria-hidden="true">›</span>'
    +'<a href="#all-tools">'+esc(c[1])+'</a><span aria-hidden="true">›</span>'
    +'<span class="here" aria-current="page">'+esc(routeName(r))+'</span>';
}
function clearRoute(){
  current=null;
  if(crumb&&crumb.parentNode) crumb.remove();
  document.querySelectorAll(".deeptarget").forEach(function(e){ e.classList.remove("deeptarget"); });
  setMeta(defaultTitle,defaultDesc); faqSchema(null);
}
function openRoute(slug,instant){
  slug=ALIAS[slug]||slug;
  var r=ROUTES[slug]; if(!r) return false;
  var el=$(r.id); if(!el) return false;
  current=slug;
  if(window.__wspReveal) window.__wspReveal(el); /* open its accordion first */
  if(r.open && el.hidden){ var b=$(r.open); if(b) b.click(); }
  document.querySelectorAll(".deeptarget").forEach(function(e){ e.classList.remove("deeptarget"); });
  if(!r.noCrumb){
    el.classList.add("deeptarget");
    if(!crumb){ crumb=document.createElement("nav"); crumb.className="breadcrumb";
      crumb.setAttribute("aria-label","Breadcrumb"); }
    el.parentNode.insertBefore(crumb,el); drawCrumb(r);
  } else if(crumb&&crumb.parentNode) crumb.remove();
  refreshRoute(); faqSchema(r);
  setTimeout(function(){
    var acc=el.closest?el.closest("details.acc"):null;
    var dest=(acc && acc.getAttribute("data-acc")===r.id)?acc:el;
    dest.scrollIntoView({behavior:"instant",block:"start"});
  },instant?90:40);
  return true;
}
function hashSlug(){ return decodeURIComponent((location.hash||"").replace(/^#/,"")); }
document.addEventListener("click",function(e){
  var a=e.target.closest?e.target.closest('a[href^="#"]'):null;
  if(!a) return;
  var slug=a.getAttribute("href").slice(1);
  if(!ROUTES[ALIAS[slug]||slug]) return;
  e.preventDefault();
  if(location.hash!=="#"+slug) location.hash=slug; else openRoute(slug,false);
});
window.addEventListener("hashchange",function(){
  var s=hashSlug();
  if(!openRoute(s,false) && s!=="") clearRoute();
});
var langSel=$("langSel");
if(langSel) langSel.addEventListener("change",function(){ setTimeout(refreshRoute,0); });

var start=hashSlug();
if(!(start && ROUTES[ALIAS[start]||start])) start=params().get("tool")||"";
if(start) openRoute(start,true);
})();
