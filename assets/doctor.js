"use strict";
/* WiFi Fault Doctor, Smart Assistant, Camera Signal Finder and smart tools.
   Everything is rule-based and local: measured results plus the user's own
   answers. No cloud AI, no uploads, no invented signal readings, and
   nothing is stored beyond this visit. */
Object.assign(T.ur,{
 docHead:"وائی فائی فالٹ ڈاکٹر — اصل قصور کس کا ہے؟",
 docLede:"صرف رفتار کا نمبر نہیں بتا سکتا کہ قصور انٹرنیٹ کمپنی کا ہے، کوریج کا، راؤٹر کا، فون کا، VPN کا یا شام کے رش کا۔ صحیح جگہوں پر تین چھوٹے ٹیسٹ بتا سکتے ہیں۔ سادہ فیصلہ، ٹھیک کرنے کے قدم، اور کمپنی کو بھیجنے کے قابل ثبوت ملے گا۔",
 docOpenBtn:"قصوروار ڈھونڈیں", asstOpenBtn:"سمارٹ اسسٹنٹ — میرے ساتھ ٹھیک کریں",
 sigOpenBtn:"کمرہ بہ کمرہ رفتار", smartOpenBtn:"مزید سمارٹ ٹولز",
 docHow:"ہر نقطہ اوپر والا اصل سپیڈ ٹیسٹ چلاتا ہے اور ناپا ہوا نتیجہ اس وزٹ کے لیے یہاں رکھتا ہے۔ ایک ہی فون رکھیں، بڑے ڈاؤن لوڈ بند کریں۔ سگنل کی طاقت نہیں گھڑی جاتی — براؤزر اسے قابل اعتماد طریقے سے نہیں پڑھ سکتا، اس لیے فیصلہ صرف ناپی رفتار، پنگ اور آپ کے جوابات پر ہے۔",
 docPlanPh:"پیکج Mbps (اختیاری)", docIspPh:"انٹرنیٹ کمپنی، مثلاً PTCL (اختیاری)",
 docP1Head:"راؤٹر کے پاس", docP2Head:"آپ کا عام کمرہ", docP3Head:"ایک کنٹرول ٹیسٹ (اختیاری)",
 docP1P:"راؤٹر والے کمرے میں، تقریباً ایک میٹر دور کھڑے ہوں، 5 GHz ہو تو اس پر۔ یہ وائی فائی پر آپ کی لائن اور راؤٹر کی بہترین کارکردگی ہے۔",
 docP2P:"جہاں مسئلہ اصل میں ہوتا ہے وہیں جائیں — بستر، میز یا صوفہ — اور عین وہیں ٹیسٹ کریں۔ نقطہ 1 سے یہاں تک کا فرق دیواروں اور فاصلے کی قیمت ہے۔",
 docP3P:"وہ ٹیسٹ جو بحث ختم کرتا ہے۔ کیبل وائی فائی کو بالکل ہٹا دیتی ہے، VPN بند کرنا VPN کو، دوسری ڈیوائس آپ کے فون کو۔ جو کر سکیں چنیں۔",
 docRunHere:"یہاں ٹیسٹ چلائیں", docRunHere2:"یہاں ٹیسٹ چلائیں", docRunHere3:"یہاں ٹیسٹ چلائیں",
 docCable:"کمپیوٹر کیبل پر، یہاں ٹیسٹ", docVpnOff:"وہی جگہ، VPN / پراکسی بند", docDevice:"دوسرا فون یا لیپ ٹاپ (رفتار لکھیں)",
 docManualPh:"دوسری ڈیوائس Mbps", docAdd:"شامل کریں", docAdd2:"شامل کریں",
 docDiagnoseBtn:"قصوروار کی تشخیص کریں", docProofHead:"ثبوت جو آپ بھیج سکتے ہیں",
 docProofP:"ہر ناپے نقطے، تاریخ اور وقت کے ساتھ رپورٹ تصویر — اور صرف اس صفحے پر ناپے نمبروں سے تیار شکایتی خط۔ کچھ کہیں نہیں بھیجا جاتا، آپ خود ڈاؤن لوڈ یا کاپی کرتے ہیں۔",
 docImageBtn:"رپورٹ تصویر ڈاؤن لوڈ کریں", docLetterBtn:"ISP شکایتی خط لکھیں",
 docCopy:"خط کاپی کریں", docDlTxt:"خط ڈاؤن لوڈ کریں",
 diaryHead:"پیک آور ڈائری — کیا شام ہی مسئلہ ہے؟", slotMorning:"صبح", slotEvening:"شام (رش)", slotNight:"رات",
 diaryP:"صبح، شام اور رات راؤٹر کے پاس ٹیسٹ کریں۔ صبح ٹھیک اور شام گر جائے تو یہ کمپنی کا رش ہے، راؤٹر نہیں۔ اندراج صرف اس وزٹ میں رہتے ہیں، اس لیے ٹیب بند کرنے سے پہلے فائل نکال لیں۔",
 diaryRunBtn:"ٹیسٹ چلا کر محفوظ کریں", diaryManualPh:"پہلے کی Mbps", diaryExportBtn:"ڈائری CSV نکالیں",
 roomsHead:"کمرہ بہ کمرہ — بہترین کمرہ، بدترین کمرہ، راؤٹر کہاں جائے",
 roomsP:"فلور پلان نہیں چاہیے۔ جس کمرے میں کھڑے ہیں اس کا نام لکھیں، ٹیسٹ کریں، دہرائیں۔ فہرست کمروں کی درجہ بندی کرتی ہے اور ناپے فرق سے راؤٹر کی جگہ تجویز کرتی ہے۔",
 roomPh:"کمرے کا نام، مثلاً بیڈ روم", roomRunBtn:"اس کمرے کا ٹیسٹ",
 asstHead:"سمارٹ اسسٹنٹ", asstRestartBtn:"دوبارہ شروع کریں",
 asstHonest:"ایماندارانہ لیبل: یہ آپ کی ڈیوائس پر مکمل چلنے والا اصول پر مبنی اسسٹنٹ ہے، آپ کے ناپے نتائج اور جوابات سے — کلاؤڈ AI نہیں، اور آپ کا کوئی جواب براؤزر سے باہر نہیں جاتا جب تک آپ خود شیئر نہ کریں۔ اصل AI بعد میں صرف آپ کی اجازت سے جڑ سکتا ہے۔ یہ راؤٹر خود نہیں بدل سکتا: ہر سیٹنگ سمجھاتا ہے، پھر دوبارہ ٹیسٹ سے ثبوت دیتا ہے۔",
 sigHead:"کمرہ بہ کمرہ رفتار کا موازنہ — ہر کمرہ ناپیں",
 sigHonest:"آپ کا کیمرہ اسی ڈیوائس پر رہتا ہے: کچھ اپ لوڈ، ریکارڈ یا بھیجا نہیں جاتا، اور آپ کسی وقت بند کر سکتے ہیں۔ ایماندارانہ حد: براؤزر وائی فائی سگنل (dBm) نہیں پڑھ سکتا، اس لیے رنگ لائیو پنگ اور ہر جگہ ناپی رفتار استعمال کرتا ہے — تیر صرف آپ کی ناپی جگہوں کی طرف اشارہ کرتے ہیں۔ کیمرے کے بغیر بھی سب چلتا ہے۔",
 sigCamBtn:"کیمرے کی اجازت دیں", sigCamOffBtn:"کیمرہ بند", sigQuickBtn:"اس جگہ کا فوری ٹیسٹ",
 sigCompassBtn:"کمپاس کی اجازت", sigRoomPh:"جگہ کا نام، مثلاً بیڈ روم دروازہ",
 floorG:"گراؤنڈ فلور", floor1:"پہلی منزل", floor2:"دوسری منزل", floorR:"چھت / باہر",
 wallSame:"راؤٹر والا کمرہ", wallB1:"1 اینٹ کی دیوار", wallB2:"2+ اینٹ کی دیواریں",
 wallC:"درمیان کنکریٹ چھت", wallD:"صرف لکڑی کے دروازے", sigStepsPh:"راؤٹر سے قدم",
 sigSaveBtn:"جگہ محفوظ کریں", sigPhotoBtn:"تصویری رپورٹ (مقامی)",
 smartHead:"مزید سمارٹ ٹولز", smartSub:"آپ کے ناپے نتیجے پر بنے چھوٹے ایماندارانہ ٹولز۔ سب مقامی، سائن اپ نہیں، گھڑا ڈیٹا نہیں۔",
 readyHead:"ایک ٹیپ: WhatsApp، YouTube، Zoom اور گیم — تیار یا نہیں؟", readyBtn:"میرا آخری نتیجہ دیکھیں",
 baHead:"ٹھیک کرنے سے پہلے / بعد کا ثبوت", baP:"ٹھیک کرنے سے پہلے کا ٹیسٹ رکھیں، بعد میں دوبارہ ٹیسٹ کریں، اور سلائیڈر دونوں اصل نمبروں کے درمیان گھمائیں۔",
 baBeforeBtn:"آخری ٹیسٹ BEFORE رکھیں", baAfterBtn:"اب AFTER ٹیسٹ کریں",
 famHead:"خاندان کے بوجھ کا سمیولیٹر", famP:"آپ کی ناپی رفتار اصل میں کتنے لوگوں کو ایک ساتھ سنبھال سکتی ہے؟ عام سٹریم شرحیں، اندازہ لکھا ہوا۔",
 famHdL:"HD ویڈیو", fam4kL:"4K ویڈیو", famCallsL:"کالز", famGamesL:"گیمز", famBtn:"حساب لگائیں",
 shedHead:"لوڈ شیڈنگ اور پیک آور ڈائری",
 shedP:"لکھیں بجلی یا انٹرنیٹ کب گیا اور کب واپس آیا۔ اسی وزٹ میں رہتا ہے، بند کرنے سے پہلے نکال لیں۔ بند ٹیب سے الرٹ نہیں بھیجا جا سکتا، اور وعدہ بھی نہیں۔",
 shedPower:"بجلی گئی", shedNet:"انٹرنیٹ بند", shedSlow:"بہت سست", shedBack:"معمول پر واپس",
 shedAddBtn:"اب درج کریں", shedExportBtn:"ڈائری نکالیں",
 healthHead:"راؤٹر کی عمر اور صحت کا سکور", rAgePh:"عمر (سال)", rUnknown:"معلوم نہیں",
 rOften:"اکثر ری سٹارٹ چاہیے", rSometimes:"کبھی کبھی", rNever:"تقریباً کبھی نہیں", healthBtn:"میرے راؤٹر کا سکور",
 cableHead:"کیبل بمقابلہ وائی فائی نقصان کیلکولیٹر", cablePh:"کیبل Mbps", wifiPh:"وائی فائی Mbps", cableBtn:"نقصان نکالیں",
 saverHead:"ڈیٹا سیور ٹیسٹ (کم ڈیٹا)", saverP:"صرف مختصر 3 سیکنڈ ڈاؤن لوڈ اور پنگ، چھوٹے موبائل پیکج کے لیے۔ مکمل ٹیسٹ سے کم درست، اور یہ لکھا ہے۔",
 saverBtn:"کم ڈیٹا ٹیسٹ چلائیں",
 shareHead:"سٹوری تصویر، دوست چیلنج، آواز اور ایمبیڈ",
 storyBtn:"9:16 سٹوری تصویر ڈاؤن لوڈ کریں", voiceBtn:"نتیجہ اردو میں سنیں", codeBtn:"میرا چیلنج کوڈ کاپی کریں",
 friendPh:"دوست کا نتیجہ کوڈ چسپاں کریں", friendBtn:"موازنہ کریں",
 embedCopyBtn:"ایمبیڈ کوڈ کاپی کریں", pwaHead:"آف لائن ایپ، ایمانداری سے",
 pwaP:"انسٹال بٹن سے یہ صفحہ ایپ کی طرح کھلتا ہے۔ ایماندارانہ حد: سپیڈ ٹیسٹ آف لائن نہیں چل سکتا — ناپنے کو نیٹ ورک چاہیے — کیلکولیٹر براؤزر کیش سے کھل سکتے ہیں، مگر ہر پیمائش کو کنکشن چاہیے۔",
 contactHead:"رابطہ", contactHead2:"رابطہ", termsHead:"استعمال کی شرائط", termsHead2:"شرائط",
 disclaimerHead:"دستبرداری", disclaimerHead2:"دستبرداری",
 contact1:"اس سائٹ پر اکاؤنٹ نہیں اور ادائیگی نہیں، اس لیے اکاؤنٹ سپورٹ بھی نہیں۔ کسی کو وائی فائی یا راؤٹر پاس ورڈ اور کوڈ نہ بھیجیں۔",
 contact2:"لائن کی خرابی صرف آپ کی انٹرنیٹ کمپنی ٹھیک کر سکتی ہے۔ اوپر فالٹ ڈاکٹر ناپا ثبوت اور شکایتی خط تیار کرتا ہے جو آپ خود بھیج سکتے ہیں۔",
 terms1:"ٹیسٹ اور ٹولز ذاتی اور کاروباری استعمال کے لیے مفت ہیں۔ سپیڈ ٹیسٹ اصل ڈیٹا منتقل کرتا ہے، اس لیے محدود موبائل پیکج میں وہ ڈیٹا شمار ہوتا ہے۔ صرف وہی کنکشن ٹیسٹ کریں جن کی اجازت ہو۔",
 terms2:"نتائج آپ کی ڈیوائس اور قریب ترین ٹیسٹ سرور کے درمیان ایک لمحے کی پیمائش ہیں۔ آزادانہ کاپی، ڈاؤن لوڈ اور شیئر کیے جا سکتے ہیں۔",
 disclaimer1:"براؤزر ٹیسٹ ایپ ٹیسٹ سے چند فیصد مختلف ہو سکتا ہے، اور رفتار منٹ بہ منٹ بدلتی ہے۔ فالٹ ڈاکٹر اور سمارٹ اسسٹنٹ ناپے نتائج اور جوابات سے رہنمائی ہیں، تصدیق شدہ معائنہ نہیں۔ بہتری کے اندازے ایماندارانہ حدیں ہیں، وعدے نہیں۔",
 disclaimer2:"راؤٹر سیٹنگ کے قدم عام ہیں — مینو کے نام برانڈ سے بدلتے ہیں۔ پرانی قدریں پہلے لکھ لیں، اور فیکٹری ری سیٹ سے پہلے کمپنی سے پوچھیں۔",
});

function docDownload(name, blob){
  var a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download=name;
  document.body.appendChild(a); a.click();
  setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); },800);
}
function when(d){ return d ? new Date(d).toLocaleString() : "—"; }
function snap(r){ return r ? {down:r.down,up:r.up,ping:r.ping,jitter:r.jitter,loaded:r.loaded,
  loadedUp:r.loadedUp,loss:r.loss,time:new Date(r.time)} : null; }
async function captureTest(backTo){
  if(running) return null;
  var before=lastResult;
  document.getElementById("test").scrollIntoView({behavior:"instant"});
  repeatsLeft=0;
  await runTest();
  if(backTo){ var bt=document.getElementById(backTo); if(window.__wspReveal) window.__wspReveal(bt); bt.scrollIntoView({behavior:"instant"}); }
  return (lastResult && lastResult!==before) ? snap(lastResult) : null;
}
function resLine(r){
  if(!r) return "";
  return fmt(r.down)+" Mbps ↓"+(r.up!=null?" · "+fmt(r.up)+" Mbps ↑":"")
    +(r.ping!=null?" · "+Math.round(r.ping)+" ms":"")+" · "+when(r.time);
}
function togglePanel(id, btn){
  var el=$(id), open=el.hidden;
  ["docPanel","asstPanel","sigPanel","smartPanel"].forEach(function(x){ if(x!==id) $(x).hidden=true; });
  ["docOpen","asstOpen","sigOpen","smartOpen"].forEach(function(x){ $(x).setAttribute("aria-expanded","false"); });
  el.hidden=!open; btn.setAttribute("aria-expanded", open?"true":"false");
  if(id!=="sigPanel" || !open) stopPingLoop();
  if(open && id==="sigPanel") startPingLoop();
  if(open && id==="asstPanel" && !asstStarted) startAssistant();
  return open;
}
$("docOpen").addEventListener("click",function(){ togglePanel("docPanel",this); });
$("asstOpen").addEventListener("click",function(){ togglePanel("asstPanel",this); });
$("sigOpen").addEventListener("click",function(){ togglePanel("sigPanel",this); });
$("smartOpen").addEventListener("click",function(){ togglePanel("smartPanel",this); });

/* ================= Fault Doctor ================= */
var pts={1:null,2:null,3:null}, p3Type="cable", diary=[], rooms=[], lastDiagnosis=null;
var CULPRIT_ORDER=["coverage","isp","router","device","vpn","peak","bloat","healthy"];
var CULPRITS={
en:{
 coverage:{t:"WiFi coverage is the culprit — not your package",
  w:"Your line is much faster beside the router than where you sit. Walls, distance and floor concrete are eating the speed before it reaches you.",
  f:["Move the router higher and toward the centre of the home, out of cabinets and away from the floor corner.","In your room try 2.4 GHz if 5 GHz is weak there — slower at best, but it crosses walls better. Test both.","If one room still fails, add a mesh node or extender halfway between router and that room — never inside the dead room itself.","Retest point 2 here to prove the gain."],
  e:"Realistic gain: up to the speed measured beside your router, usually 50–90% of it in a far room."},
 isp:{t:"Your internet company / package is the culprit",
  w:"Even beside the router (or on a cable) the line delivers far less than the package you pay for. WiFi settings cannot create speed the line never delivers.",
  f:["Restart the router once, wait 5 minutes, and retest beside it.","Test at two more times of day and keep the diary below.","Send the report image and complaint letter from this page to your provider and ask them to check the line, not just restart it.","If cable tests stay low for days, ask for a technician visit or a package change — do not buy a new router first."],
  e:"Realistic gain: only your provider can restore the missing speed; the evidence below is what makes them act."},
 router:{t:"Your router's WiFi is the culprit",
  w:"A cable is fast, but WiFi beside the same router is far slower. The line is fine; the router's radio, band or age is the ceiling.",
  f:["Test on 5 GHz with 80 MHz width if the router offers it, and update its firmware.","Turn off old compatibility modes and set security to WPA2/WPA3 — very old modes slow every device.","If the router is WiFi 4 or many years old, a WiFi 6 router with gigabit ports is the real fix.","Keep the provider box as modem only if they allow it."],
  e:"Realistic gain: toward the cable speed in the same room, often 70–95% of it on good 5 GHz."},
 device:{t:"This device is the culprit",
  w:"Another device on the same WiFi is much faster, so the network can deliver — this phone or laptop cannot keep up, or something on it is busy.",
  f:["Close background downloads, cloud backup and updates, then retest.","Forget the WiFi network and join again; check you are on 5 GHz, not a far 2.4 GHz name.","Update the device software; remove thick metal cases for one test.","Old WiFi 4 devices have a hard ceiling — no router setting removes it."],
  e:"Realistic gain: up to what the other device measured, if the cause is software; little if the radio itself is old."},
 vpn:{t:"The VPN / proxy is the culprit",
  w:"The same place is much faster with the VPN or proxy off. The detour through a far server is costing speed and adding delay.",
  f:["Choose a VPN server in or near your country, and WireGuard protocol if offered.","Use the VPN only for what needs it; keep games and calls off it.","Retest with it on and off here whenever you change server."],
  e:"Realistic gain: back to the VPN-off speed when it is off; a near server usually keeps most of it."},
 peak:{t:"Peak-hour congestion is the culprit",
  w:"The same router spot is fine in the morning and collapses in the evening. That pattern is shared capacity at your provider, not your home.",
  f:["Keep the diary for 2–3 days beside the router.","Send the exported diary and complaint letter to your provider.","Move big downloads and backups to morning or night meanwhile.","If evenings never improve, compare another provider in your street before paying for a bigger package."],
  e:"Realistic gain: evenings should return toward your morning speed once capacity is fixed — only the provider can do that."},
 bloat:{t:"Bufferbloat is the culprit — speed is fine, queues are not",
  w:"Ping jumps hugely while the line is busy, so calls and games break whenever someone downloads, even on a fast package.",
  f:["In router settings turn on QoS or SQM if present, and set limits to about 90% of your measured speed.","Pause big downloads and cloud backup during calls and games.","Use a cable for the TV, PC or console that never moves.","Retest: loaded ping should fall close to idle ping."],
  e:"Realistic gain: little raw speed change, but loaded ping often falls from hundreds of ms to under 60 ms."},
 healthy:{t:"No single culprit found — this connection looks healthy",
  w:"Your room keeps most of the router speed, and nothing measured points at the line, router or queues. If a problem still happens, it is probably at a specific time or in a specific room.",
  f:["Use the peak-hour diary at the exact time it feels bad.","Test the worst room in Room by room below.","Run the latency monitor during a call to catch drops a speed test can miss."],
  e:"Realistic gain: small. Measure at the bad moment before spending money."}},
ur:{
 coverage:{t:"قصور وائی فائی کوریج کا ہے — پیکج کا نہیں",
  w:"راؤٹر کے پاس لائن آپ کی جگہ سے کہیں تیز ہے۔ دیواریں، فاصلہ اور کنکریٹ رفتار آپ تک پہنچنے سے پہلے کھا رہے ہیں۔",
  f:["راؤٹر اونچا اور گھر کے مرکز کی طرف رکھیں، الماری اور فرش کے کونے سے باہر۔","کمرے میں 5 GHz کمزور ہو تو 2.4 GHz آزمائیں — دونوں ٹیسٹ کریں۔","ایک کمرہ پھر بھی ناکام ہو تو میش یا ایکسٹینڈر راؤٹر اور کمرے کے درمیان لگائیں، مردہ کمرے کے اندر نہیں۔","نقطہ 2 دوبارہ ٹیسٹ کر کے فائدہ ثابت کریں۔"],
  e:"حقیقی فائدہ: راؤٹر کے پاس ناپی رفتار تک، دور کمرے میں عام طور پر اس کا 50–90٪۔"},
 isp:{t:"قصور انٹرنیٹ کمپنی / پیکج کا ہے",
  w:"راؤٹر کے پاس بھی لائن پیکج سے کہیں کم دیتی ہے۔ وائی فائی سیٹنگ وہ رفتار نہیں بنا سکتی جو لائن دیتی ہی نہیں۔",
  f:["راؤٹر ایک بار ری سٹارٹ کریں، 5 منٹ انتظار، پھر پاس ٹیسٹ کریں۔","دن کے دو اور وقتوں میں ٹیسٹ کر کے ڈائری رکھیں۔","اس صفحے کی رپورٹ تصویر اور شکایتی خط کمپنی کو بھیجیں اور لائن چیک کا کہیں۔","کیبل ٹیسٹ دنوں کم رہے تو ٹیکنیشن یا پیکج تبدیلی مانگیں — پہلے نیا راؤٹر نہ خریدیں۔"],
  e:"حقیقی فائدہ: گم رفتار صرف کمپنی واپس لا سکتی ہے؛ نیچے کا ثبوت ہی ان سے کام کرواتا ہے۔"},
 router:{t:"قصور راؤٹر کی وائی فائی کا ہے",
  w:"کیبل تیز ہے مگر اسی راؤٹر کے پاس وائی فائی کہیں سست۔ لائن ٹھیک ہے؛ راؤٹر کا ریڈیو، بینڈ یا عمر حد ہے۔",
  f:["5 GHz پر 80 MHz چوڑائی آزمائیں اور فرم ویئر اپڈیٹ کریں۔","پرانے موڈ بند کریں، سیکیورٹی WPA2/WPA3 رکھیں۔","راؤٹر WiFi 4 یا بہت پرانا ہو تو گیگا بِٹ پورٹ والا WiFi 6 اصل حل ہے۔"],
  e:"حقیقی فائدہ: اسی کمرے میں کیبل رفتار کی طرف، اچھی 5 GHz پر اکثر 70–95٪۔"},
 device:{t:"قصور اس ڈیوائس کا ہے",
  w:"اسی وائی فائی پر دوسری ڈیوائس کہیں تیز ہے، یعنی نیٹ ورک دے سکتا ہے — یہ فون یا لیپ ٹاپ ساتھ نہیں دے رہا۔",
  f:["پس منظر ڈاؤن لوڈ، بیک اپ اور اپڈیٹ بند کر کے دوبارہ ٹیسٹ کریں۔","وائی فائی بھلا کر دوبارہ جڑیں؛ دیکھیں 5 GHz پر ہوں۔","سافٹ ویئر اپڈیٹ کریں۔ پرانی WiFi 4 ڈیوائس کی سخت حد کوئی سیٹنگ نہیں ہٹاتی۔"],
  e:"حقیقی فائدہ: وجہ سافٹ ویئر ہو تو دوسری ڈیوائس جتنا؛ ریڈیو پرانا ہو تو کم۔"},
 vpn:{t:"قصور VPN / پراکسی کا ہے",
  w:"وہی جگہ VPN بند کرنے پر کہیں تیز ہے۔ دور سرور کا چکر رفتار کھا اور تاخیر بڑھا رہا ہے۔",
  f:["اپنے ملک کے قریب سرور اور WireGuard چنیں۔","VPN صرف ضرورت کے لیے رکھیں؛ گیم اور کال اس سے باہر۔","سرور بدلیں تو آن اور بند دونوں ٹیسٹ کریں۔"],
  e:"حقیقی فائدہ: بند ہونے پر VPN کے بغیر والی رفتار؛ قریبی سرور زیادہ تر برقرار رکھتا ہے۔"},
 peak:{t:"قصور پیک آور رش کا ہے",
  w:"وہی جگہ صبح ٹھیک اور شام گر جاتی ہے۔ یہ کمپنی کی مشترکہ گنجائش ہے، آپ کا گھر نہیں۔",
  f:["2–3 دن راؤٹر کے پاس ڈائری رکھیں۔","ڈائری اور شکایتی خط کمپنی کو بھیجیں۔","بڑے ڈاؤن لوڈ صبح یا رات کریں۔"],
  e:"حقیقی فائدہ: گنجائش ٹھیک ہونے پر شام صبح کی رفتار کی طرف — یہ صرف کمپنی کر سکتی ہے۔"},
 bloat:{t:"قصور بفر بلوٹ کا ہے — رفتار ٹھیک، قطاریں نہیں",
  w:"لائن مصروف ہو تو پنگ بہت بڑھ جاتی ہے، اس لیے کسی کے ڈاؤن لوڈ پر کال اور گیم ٹوٹتے ہیں۔",
  f:["راؤٹر میں QoS یا SQM ہو تو آن کریں، حد ناپی رفتار کی تقریباً 90٪ رکھیں۔","کال اور گیم کے دوران بڑے ڈاؤن لوڈ روکیں۔","TV، PC یا کنسول کو کیبل لگائیں۔","دوبارہ ٹیسٹ: لوڈ پنگ خالی پنگ کے قریب آئے۔"],
  e:"حقیقی فائدہ: خام رفتار میں کم، مگر لوڈ پنگ اکثر سینکڑوں ms سے 60 ms سے نیچے۔"},
 healthy:{t:"کوئی ایک قصوروار نہیں ملا — کنکشن صحت مند لگتا ہے",
  w:"آپ کا کمرہ راؤٹر کی زیادہ تر رفتار رکھتا ہے۔ مسئلہ پھر بھی ہو تو غالباً خاص وقت یا خاص کمرے میں ہے۔",
  f:["عین خراب وقت پر پیک آور ڈائری استعمال کریں۔","بدترین کمرہ نیچے ٹیسٹ کریں۔","کال کے دوران تاخیر مانیٹر چلائیں۔"],
  e:"حقیقی فائدہ: چھوٹا۔ پیسہ خرچ کرنے سے پہلے خراب لمحے میں ناپیں۔"}}
};
/* Verdict headline in every site language; full detail follows in English
   and Urdu, like the rest of the tools. */
var VERDICT_I18N={
hi:["दोष WiFi कवरेज का है","दोष इंटरनेट कंपनी / पैकेज का है","दोष राउटर के WiFi का है","दोष इस डिवाइस का है","दोष VPN / प्रॉक्सी का है","दोष पीक-ऑवर भीड़ का है","दोष बफ़रब्लोट का है","कोई एक दोषी नहीं मिला — कनेक्शन ठीक लगता है"],
ar:["المشكلة في تغطية WiFi","المشكلة عند شركة الإنترنت / الباقة","المشكلة في WiFi الراوتر","المشكلة في هذا الجهاز","المشكلة في VPN / البروكسي","المشكلة ازدحام ساعات الذروة","المشكلة Bufferbloat","لا يوجد سبب واحد — الاتصال يبدو سليمًا"],
es:["El culpable es la cobertura WiFi","El culpable es tu compañía / paquete","El culpable es el WiFi del router","El culpable es este dispositivo","El culpable es la VPN / proxy","El culpable es la congestión en hora pico","El culpable es el bufferbloat","Sin un culpable claro: la conexión parece sana"],
fr:["Le coupable est la couverture WiFi","Le coupable est votre opérateur / forfait","Le coupable est le WiFi du routeur","Le coupable est cet appareil","Le coupable est le VPN / proxy","Le coupable est la congestion aux heures de pointe","Le coupable est le bufferbloat","Aucun coupable unique : la connexion semble saine"],
de:["Die WLAN-Abdeckung ist schuld","Dein Anbieter / Tarif ist schuld","Das WLAN des Routers ist schuld","Dieses Gerät ist schuld","Das VPN / der Proxy ist schuld","Stau zur Stoßzeit ist schuld","Bufferbloat ist schuld","Kein einzelner Schuldiger — die Verbindung wirkt gesund"],
pt:["O culpado é a cobertura WiFi","O culpado é a operadora / pacote","O culpado é o WiFi do router","O culpado é este dispositivo","O culpado é a VPN / proxy","O culpado é o congestionamento nas horas de pico","O culpado é o bufferbloat","Sem um culpado claro: a ligação parece saudável"],
ru:["Виновато покрытие WiFi","Виноват провайдер / тариф","Виноват WiFi роутера","Виновато это устройство","Виноват VPN / прокси","Виновата перегрузка в час пик","Виноват bufferbloat","Одного виновника нет — соединение выглядит здоровым"],
tr:["Suçlu WiFi kapsama alanı","Suçlu internet şirketi / paket","Suçlu yönlendiricinin WiFi'ı","Suçlu bu cihaz","Suçlu VPN / proxy","Suçlu yoğun saat sıkışıklığı","Suçlu bufferbloat","Tek suçlu yok — bağlantı sağlıklı görünüyor"],
id:["Penyebabnya cakupan WiFi","Penyebabnya perusahaan internet / paket","Penyebabnya WiFi router","Penyebabnya perangkat ini","Penyebabnya VPN / proxy","Penyebabnya kepadatan jam sibuk","Penyebabnya bufferbloat","Tidak ada satu penyebab — koneksi tampak sehat"],
bn:["দোষ WiFi কভারেজের","দোষ ইন্টারনেট কোম্পানি / প্যাকেজের","দোষ রাউটারের WiFi-এর","দোষ এই ডিভাইসের","দোষ VPN / প্রক্সির","দোষ পিক-আওয়ার ভিড়ের","দোষ বাফারব্লোটের","একক দোষী নেই — সংযোগ সুস্থ মনে হচ্ছে"],
pa:["ਕਸੂਰ WiFi ਕਵਰੇਜ ਦਾ ਹੈ","ਕਸੂਰ ਇੰਟਰਨੈੱਟ ਕੰਪਨੀ / ਪੈਕੇਜ ਦਾ ਹੈ","ਕਸੂਰ ਰਾਊਟਰ ਦੇ WiFi ਦਾ ਹੈ","ਕਸੂਰ ਇਸ ਡਿਵਾਈਸ ਦਾ ਹੈ","ਕਸੂਰ VPN / ਪ੍ਰਾਕਸੀ ਦਾ ਹੈ","ਕਸੂਰ ਪੀਕ-ਆਵਰ ਭੀੜ ਦਾ ਹੈ","ਕਸੂਰ ਬਫ਼ਰਬਲੋਟ ਦਾ ਹੈ","ਕੋਈ ਇਕ ਕਸੂਰਵਾਰ ਨਹੀਂ — ਕਨੈਕਸ਼ਨ ਠੀਕ ਲੱਗਦਾ ਹੈ"],
ps:["ګناه د WiFi پوښښ ده","ګناه د انټرنېټ شرکت / پېکج ده","ګناه د روټر د WiFi ده","ګناه د دې وسیلې ده","ګناه د VPN / پراکسي ده","ګناه د ګڼې ګوڼې ساعت ده","ګناه د بفر بلوټ ده","یو ګناهګار نشته — اړیکه سمه ښکاري"],
"zh-CN":["问题在 WiFi 覆盖","问题在运营商 / 套餐","问题在路由器的 WiFi","问题在这台设备","问题在 VPN / 代理","问题在高峰时段拥堵","问题在 bufferbloat（缓冲膨胀）","没有单一元凶——连接看起来健康"],
ja:["原因はWiFiのカバー範囲です","原因はプロバイダ／プランです","原因はルーターのWiFiです","原因はこの端末です","原因はVPN／プロキシです","原因はピーク時の混雑です","原因はバッファブロートです","単一の原因なし——接続は健全に見えます"],
ko:["원인은 WiFi 커버리지입니다","원인은 인터넷 회사/요금제입니다","원인은 라우터 WiFi입니다","원인은 이 기기입니다","원인은 VPN/프록시입니다","원인은 피크 시간 혼잡입니다","원인은 버퍼블로트입니다","단일 원인 없음 — 연결이 건강해 보입니다"],
it:["Il colpevole è la copertura WiFi","Il colpevole è l'operatore / pacchetto","Il colpevole è il WiFi del router","Il colpevole è questo dispositivo","Il colpevole è la VPN / proxy","Il colpevole è la congestione nelle ore di punta","Il colpevole è il bufferbloat","Nessun colpevole unico: la connessione sembra sana"],
nl:["De wifi-dekking is de schuldige","Je provider / pakket is de schuldige","De wifi van de router is de schuldige","Dit apparaat is de schuldige","De VPN / proxy is de schuldige","Drukte in de spits is de schuldige","Bufferbloat is de schuldige","Geen enkele schuldige — de verbinding lijkt gezond"],
pl:["Winny jest zasięg WiFi","Winny jest operator / pakiet","Winne jest WiFi routera","Winne jest to urządzenie","Winny jest VPN / proxy","Winne jest przeciążenie w godzinach szczytu","Winny jest bufferbloat","Brak jednego winnego — połączenie wygląda zdrowo"],
vi:["Thủ phạm là vùng phủ WiFi","Thủ phạm là nhà mạng / gói cước","Thủ phạm là WiFi của router","Thủ phạm là thiết bị này","Thủ phạm là VPN / proxy","Thủ phạm là tắc nghẽn giờ cao điểm","Thủ phạm là bufferbloat","Không có một thủ phạm — kết nối có vẻ khỏe"],
th:["ตัวการคือการครอบคลุม WiFi","ตัวการคือบริษัทอินเทอร์เน็ต / แพ็กเกจ","ตัวการคือ WiFi ของเราเตอร์","ตัวการคืออุปกรณ์นี้","ตัวการคือ VPN / พร็อกซี","ตัวการคือความแออัดช่วงพีค","ตัวการคือ bufferbloat","ไม่มีตัวการเดียว — การเชื่อมต่อดูดี"],
fa:["مقصر پوشش WiFi است","مقصر شرکت اینترنت / بسته است","مقصر WiFi روتر است","مقصر این دستگاه است","مقصر VPN / پروکسی است","مقصر شلوغی ساعات اوج است","مقصر بافربلوت است","مقصر واحدی نیست — اتصال سالم به نظر می‌رسد"],
he:["האשם הוא כיסוי ה־WiFi","האשם הוא ספק האינטרנט / החבילה","האשם הוא ה־WiFi של הנתב","האשם הוא המכשיר הזה","האשם הוא ה־VPN / פרוקסי","האשם הוא עומס בשעות שיא","האשם הוא bufferbloat","אין אשם אחד — החיבור נראה בריא"]
};
function verdictHeadline(k){
  if(lang==="ur") return CULPRITS.ur[k].t;
  if(VERDICT_I18N[lang]) return VERDICT_I18N[lang][CULPRIT_ORDER.indexOf(k)];
  return CULPRITS.en[k].t;
}

function setPoint(n,r){
  pts[n]=r;
  $("docRes"+n).textContent=r?resLine(r):"";
  $("docStep"+n).classList.toggle("done",!!r);
}
[1,2,3].forEach(function(n){
  $("docRun"+n).addEventListener("click",async function(){
    if(n===3) p3Type=$("docP3Type").value;
    var r=await captureTest("wifi-doctor");
    if(r) setPoint(n,r);
    else $("docMsg").textContent=lang==="ur"?"ٹیسٹ مکمل نہیں ہوا — دوبارہ کوشش کریں۔":"The test did not finish — try again.";
  });
});
$("docP3Type").addEventListener("change",function(){
  p3Type=this.value;
  var manual=p3Type==="device";
  $("docP3Manual").hidden=!manual; $("docP3Add").hidden=!manual; $("docRun3").hidden=manual;
});
$("docP3Add").addEventListener("click",function(){
  var v=parseFloat($("docP3Manual").value);
  if(!(v>0)) return;
  p3Type="device";
  setPoint(3,{down:v,up:null,ping:null,jitter:null,loaded:null,loss:null,time:new Date(),manual:true});
});
function diaryBest(slot){
  var xs=diary.filter(function(d){return d.slot===slot;}).map(function(d){return d.down;});
  return xs.length?Math.max.apply(null,xs):null;
}
function diagnose(){
  var p1=pts[1],p2=pts[2],p3=pts[3],plan=parseFloat($("docPlan").value)||null;
  var f=[];
  function add(k,score,en,ur){ f.push({k:k,score:score,en:en,ur:ur}); }
  var cable=(p3&&p3Type==="cable")?p3.down:null;
  var line=cable||p1.down;
  if(p2.down < p1.down*0.6)
    add("coverage",100-p2.down/p1.down*100,
      "Your room keeps only "+Math.round(p2.down/p1.down*100)+"% of the router speed ("+fmt(p2.down)+" of "+fmt(p1.down)+" Mbps).",
      "آپ کا کمرہ راؤٹر رفتار کا صرف "+Math.round(p2.down/p1.down*100)+"٪ رکھتا ہے ("+fmt(p1.down)+" میں سے "+fmt(p2.down)+" Mbps)۔");
  if(plan && line < plan*0.7)
    add("isp",100-line/plan*100+10,
      "Best measured line speed is "+fmt(line)+" Mbps of a "+fmt(plan)+" Mbps package ("+Math.round(line/plan*100)+"%).",
      "بہترین ناپی لائن رفتار "+fmt(plan)+" Mbps پیکج میں سے "+fmt(line)+" Mbps ہے ("+Math.round(line/plan*100)+"٪)۔");
  if(cable && p1.down < cable*0.6)
    add("router",100-p1.down/cable*100+5,
      "Cable "+fmt(cable)+" Mbps, but WiFi beside the router only "+fmt(p1.down)+" Mbps.",
      "کیبل "+fmt(cable)+" Mbps، مگر راؤٹر کے پاس وائی فائی صرف "+fmt(p1.down)+" Mbps۔");
  if(p3&&p3Type==="device"&&p3.down>p1.down*1.5)
    add("device",60,"Another device measured "+fmt(p3.down)+" Mbps against this device's "+fmt(p1.down)+" Mbps beside the router.",
      "دوسری ڈیوائس نے "+fmt(p3.down)+" Mbps ناپا، اس ڈیوائس کے "+fmt(p1.down)+" Mbps کے مقابلے۔");
  if(p3&&p3Type==="vpnoff"&&p3.down>p2.down*1.35)
    add("vpn",65,"VPN/proxy off: "+fmt(p3.down)+" Mbps, against "+fmt(p2.down)+" Mbps with it in the path.",
      "VPN بند: "+fmt(p3.down)+" Mbps، راستے میں ہونے پر "+fmt(p2.down)+" Mbps کے مقابلے۔");
  var morn=diaryBest("morning"), eve=diaryBest("evening");
  if(morn&&eve&&eve<morn*0.6)
    add("peak",70,"Diary: morning "+fmt(morn)+" Mbps, evening "+fmt(eve)+" Mbps at the same spot.",
      "ڈائری: صبح "+fmt(morn)+" Mbps، شام "+fmt(eve)+" Mbps اسی جگہ۔");
  var extra=0;
  [p1,p2].forEach(function(r){ if(r.loaded!=null&&r.ping!=null) extra=Math.max(extra,r.loaded-r.ping,(r.loadedUp||0)-r.ping); });
  if(extra>200)
    add("bloat",55,"Ping rises by about "+Math.round(extra)+" ms under load.",
      "لوڈ پر پنگ تقریباً "+Math.round(extra)+" ms بڑھ جاتی ہے۔");
  f.sort(function(a,b){return b.score-a.score;});
  if(!f.length) f.push({k:"healthy",score:0,
    en:"Room "+fmt(p2.down)+" Mbps against "+fmt(p1.down)+" Mbps beside the router"+(plan?", package "+fmt(plan)+" Mbps":"")+".",
    ur:"کمرہ "+fmt(p2.down)+" Mbps، راؤٹر کے پاس "+fmt(p1.down)+" Mbps کے مقابلے۔"});
  return {findings:f,plan:plan,isp:$("docIsp").value.trim(),extra:extra,time:new Date()};
}
$("docDiagnose").addEventListener("click",function(){
  if(!pts[1]||!pts[2]){
    $("docMsg").textContent=lang==="ur"?"پہلے نقطہ 1 اور 2 ٹیسٹ کریں۔":"Test point 1 and point 2 first — the comparison is the diagnosis.";
    return;
  }
  $("docMsg").textContent="";
  var d=diagnose(); lastDiagnosis=d;
  var main=d.findings[0], L=lang==="ur"?"ur":"en", c=CULPRITS[L][main.k];
  var others=d.findings.slice(1).map(function(x){
    return "<li><b>"+esc(CULPRITS[L][x.k].t)+"</b> — "+esc(x[L])+"</li>"; }).join("");
  $("docVerdict").innerHTML='<div class="verdictbox"><h3>'+esc(verdictHeadline(main.k))+"</h3>"
    +"<p><b>"+esc(main[L])+"</b> "+esc(c.w)+"</p>"
    +(lang!=="ur"&&lang!=="en"?"<p>"+esc(CULPRITS.en[main.k].t)+"</p>":"")
    +'<p class="urdu" lang="ur">'+esc(CULPRITS.ur[main.k].t)+" — "+esc(main.ur)+"</p>"
    +"<ol>"+c.f.map(function(x){return "<li>"+esc(x)+"</li>";}).join("")+"</ol>"
    +"<p><b>"+esc(c.e)+"</b></p>"
    +(others?"<p>"+(L==="ur"?"ساتھ ملے دیگر اشارے:":"Other signals found at the same time:")+"</p><ul>"+others+"</ul>":"")
    +"<p>"+(L==="ur"?"یہ ناپے نتائج سے رہنمائی ہے، تصدیق شدہ معائنہ نہیں۔":"Guidance from measured results, not a certified inspection. Estimates are ranges, never promises.")+"</p></div>";
  $("docActions").hidden=false;
});
function evidenceLines(){
  var names={1:"Beside the router",2:"Usual room",3:p3Type==="cable"?"Cable control test":p3Type==="vpnoff"?"VPN/proxy off":"Other device (typed in)"};
  var out=[];
  [1,2,3].forEach(function(n){ if(pts[n]) out.push({name:names[n],r:pts[n]}); });
  return out;
}
$("docImage").addEventListener("click",function(){
  if(!lastDiagnosis) return;
  var c=document.createElement("canvas"); c.width=1080; c.height=1350;
  var x=c.getContext("2d");
  x.fillStyle="#060d1a"; x.fillRect(0,0,1080,1350);
  x.fillStyle="#31c9f0"; x.font="800 44px Manrope, sans-serif";
  x.fillText("WiFi Fault Doctor report",70,110);
  x.fillStyle="#afc3da"; x.font="30px Manrope, sans-serif";
  x.fillText(when(lastDiagnosis.time)+(lastDiagnosis.isp?"  ·  "+lastDiagnosis.isp:""),70,165);
  var y=260;
  function wrap(txt,font,colour,lh){
    x.font=font; x.fillStyle=colour;
    var words=String(txt).split(" "),line="";
    words.forEach(function(w){
      if(x.measureText(line+" "+w).width>940&&line){ x.fillText(line,70,y); y+=lh; line=w; }
      else line=line?line+" "+w:w;
    });
    if(line){ x.fillText(line,70,y); y+=lh; }
  }
  var main=lastDiagnosis.findings[0];
  wrap(CULPRITS.en[main.k].t,"800 46px Manrope, sans-serif","#f4f8ff",60); y+=14;
  wrap(main.en,"32px Manrope, sans-serif","#afc3da",46); y+=30;
  if(lastDiagnosis.plan){ wrap("Package: "+fmt(lastDiagnosis.plan)+" Mbps","700 34px Manrope, sans-serif","#ffb648",48); y+=10; }
  evidenceLines().forEach(function(e){
    wrap(e.name,"800 34px Manrope, sans-serif","#2ee6a8",46);
    wrap(resLine(e.r),"30px 'IBM Plex Mono', monospace","#f4f8ff",52); y+=16;
  });
  diary.forEach(function(d){ wrap("Diary · "+d.slot+" · "+fmt(d.down)+" Mbps · "+when(d.time),"28px Manrope, sans-serif","#afc3da",42); });
  x.fillStyle="#8199b5"; x.font="26px Manrope, sans-serif";
  x.fillText("Measured in the browser against Cloudflare · WiFiSpeedPro",70,1290);
  c.toBlob(function(b){ docDownload("wifi-fault-report.png",b); },"image/png");
});
function complaintLetter(code){
  var d=lastDiagnosis, plan=d.plan, isp=d.isp||(code==="ur"?"انٹرنیٹ کمپنی":"my internet provider");
  var ev=evidenceLines().map(function(e){ return "- "+e.name+": "+resLine(e.r); }).join("\n");
  var diaryTxt=diary.length?"\n"+diary.map(function(x){return "- "+x.slot+": "+fmt(x.down)+" Mbps · "+when(x.time);}).join("\n"):"";
  var actual=pts[3]&&p3Type==="cable"?pts[3].down:pts[1].down;
  if(code==="ur") return "محترم "+isp+" سپورٹ ٹیم،\n\nمیں اپنی انٹرنیٹ لائن کی رفتار کی شکایت درج کرانا چاہتا ہوں۔"
    +(plan?" میرا پیکج "+fmt(plan)+" Mbps ہے، مگر راؤٹر کے پاس بہترین ناپی رفتار "+fmt(actual)+" Mbps رہی ("+Math.round(actual/plan*100)+"٪)۔":"")
    +"\n\nناپا ہوا ثبوت (براؤزر ٹیسٹ، قریب ترین Cloudflare سرور):\n"+ev+diaryTxt
    +"\n\nتشخیص: "+CULPRITS.ur[d.findings[0].k].t+"۔ "+d.findings[0].ur
    +"\n\nبراہ کرم میری لائن چیک کریں، صرف ری سٹارٹ نہ کریں، اور شکایت نمبر دیں۔ اگر رفتار پیکج کے قریب نہ آئے تو ٹیکنیشن وزٹ یا پیکج ایڈجسٹمنٹ کی درخواست ہے۔\n\nنام: \nاکاؤنٹ / فون نمبر: \nشہر: \nتاریخ: "+when(new Date());
  if(code==="roman") return "Dear "+isp+" support team,\n\nMain apni internet line ki speed ki complaint darj karana chahta hoon."
    +(plan?" Mera package "+fmt(plan)+" Mbps hai, lekin router ke paas best measured speed "+fmt(actual)+" Mbps rahi ("+Math.round(actual/plan*100)+"%).":"")
    +"\n\nMeasured evidence (browser test, nearest Cloudflare server):\n"+ev+diaryTxt
    +"\n\nDiagnosis: "+CULPRITS.en[d.findings[0].k].t+". "+d.findings[0].en
    +"\n\nMeharbani kar ke meri line check karein, sirf restart na karein, aur complaint number dein. Agar speed package ke qareeb na aaye to technician visit ya package adjustment ki request hai.\n\nNaam: \nAccount / phone: \nShehar: \nTareekh: "+when(new Date());
  return "Dear "+isp+" support team,\n\nI am reporting the speed of my internet line."
    +(plan?" My package is "+fmt(plan)+" Mbps, but the best speed measured beside the router was "+fmt(actual)+" Mbps ("+Math.round(actual/plan*100)+"% of the package).":"")
    +"\n\nMeasured evidence (browser test against the nearest Cloudflare server):\n"+ev+diaryTxt
    +"\n\nDiagnosis: "+CULPRITS.en[d.findings[0].k].t+". "+d.findings[0].en
    +"\n\nPlease check my line rather than only restarting it, and give me a complaint number. If the speed cannot come close to the package, I request a technician visit or a package adjustment.\n\nName: \nAccount / phone: \nCity: \nDate: "+when(new Date());
}
$("docLetterBtn").addEventListener("click",function(){
  if(!lastDiagnosis) return;
  var code=$("docLetterLang").value, ta=$("docLetter");
  ta.value=complaintLetter(code);
  ta.style.direction=code==="ur"?"rtl":"ltr";
  ta.style.fontFamily=code==="ur"?'"Noto Nastaliq Urdu",serif':"";
  $("docLetterBox").hidden=false;
});
$("docLetterCopy").addEventListener("click",async function(){
  try{ await navigator.clipboard.writeText($("docLetter").value);
    $("docCopied").hidden=false; $("docCopied").textContent=lang==="ur"?"کاپی ہو گیا ✓":"Copied ✓";
  }catch(e){ $("docLetter").select(); }
});
$("docLetterDl").addEventListener("click",function(){
  docDownload("isp-complaint-letter.txt",new Blob([$("docLetter").value],{type:"text/plain;charset=utf-8"}));
});

/* diary + rooms */
function renderDiary(){
  $("diaryList").innerHTML=diary.map(function(d){
    return "<li><span>"+esc(d.slot)+" · "+esc(when(d.time))+(d.manual?" · typed in":"")+'</span><b class="num">'+fmt(d.down)+" Mbps"+(d.ping!=null?" · "+Math.round(d.ping)+" ms":"")+"</b></li>";
  }).join("");
  var m=diaryBest("morning"),e=diaryBest("evening"),n=diaryBest("night"),msg="";
  if(m&&e) msg=e<m*0.6
    ? (lang==="ur"?"شام صبح کا صرف "+Math.round(e/m*100)+"٪ ہے — یہ پیک آور رش کا مضبوط اشارہ ہے۔":"Evening keeps only "+Math.round(e/m*100)+"% of the morning speed — a strong peak-hour congestion signal. Diagnose again to include it.")
    : (lang==="ur"?"شام اور صبح قریب ہیں — رش بڑی وجہ نہیں لگتی۔":"Evening and morning are close — congestion does not look like the main cause.");
  else if(diary.length) msg=lang==="ur"?"موازنے کے لیے صبح اور شام دونوں چاہئیں۔":"Add a morning and an evening test to compare."+(n?"":"");
  $("diaryVerdict").textContent=msg;
}
$("diaryRun").addEventListener("click",async function(){
  var r=await captureTest("wifi-doctor"); if(!r) return;
  diary.push({slot:$("diarySlot").value,down:r.down,up:r.up,ping:r.ping,time:r.time}); renderDiary();
});
$("diaryAdd").addEventListener("click",function(){
  var v=parseFloat($("diaryManual").value); if(!(v>0)) return;
  diary.push({slot:$("diarySlot").value,down:v,up:null,ping:null,time:new Date(),manual:true});
  $("diaryManual").value=""; renderDiary();
});
$("diaryExport").addEventListener("click",function(){
  var csv="slot,download_mbps,upload_mbps,ping_ms,when,source\n"+diary.map(function(d){
    return [d.slot,d.down.toFixed(2),d.up!=null?d.up.toFixed(2):"",d.ping!=null?Math.round(d.ping):"",
      '"'+new Date(d.time).toISOString()+'"',d.manual?"typed in":"measured"].join(",");
  }).join("\n");
  docDownload("peak-hour-diary.csv",new Blob([csv],{type:"text/csv;charset=utf-8"}));
});
(function(){ var h=new Date().getHours();
  $("diarySlot").value=h>=5&&h<12?"morning":h>=17&&h<23?"evening":"night"; })();
function renderRooms(){
  var sorted=rooms.slice().sort(function(a,b){return b.r.down-a.r.down;});
  $("roomList").innerHTML=sorted.map(function(x,i){
    return "<li><span>"+esc(x.name)+(i===0&&sorted.length>1?" · best":"")+(i===sorted.length-1&&sorted.length>1?" · worst":"")
      +'</span><b class="num">'+fmt(x.r.down)+" Mbps · "+Math.round(x.r.ping)+" ms</b></li>";
  }).join("");
  if(sorted.length<2){ $("roomAdvice").textContent=rooms.length?(lang==="ur"?"موازنے کے لیے ایک اور کمرہ ٹیسٹ کریں۔":"Test one more room to compare."):""; return; }
  var best=sorted[0],worst=sorted[sorted.length-1],ratio=worst.r.down/best.r.down;
  $("roomAdvice").textContent=ratio<0.5
    ? (lang==="ur"?worst.name+" صرف "+Math.round(ratio*100)+"٪ رفتار رکھتا ہے۔ راؤٹر "+best.name+" اور "+worst.name+" کے درمیان اونچا رکھیں، یا درمیان میش لگائیں۔"
      : worst.name+" keeps only "+Math.round(ratio*100)+"% of "+best.name+". Move the router higher and halfway toward "+worst.name+", or put a mesh node between them — then retest both rooms.")
    : (lang==="ur"?"کمرے قریب ہیں — راؤٹر کی جگہ بڑا مسئلہ نہیں۔":"Rooms are fairly even — router position is not your big problem.");
}
$("roomRun").addEventListener("click",async function(){
  var name=$("roomName").value.trim()||("Room "+(rooms.length+1));
  var r=await captureTest("wifi-doctor"); if(!r) return;
  rooms.push({name:name,r:r}); $("roomName").value=""; renderRooms();
});

/* ================= Smart Assistant (rule-based, on-device) ================= */
var ASST={
en:{greet:"Hello. I will ask permission before every check, give one fix at a time, and prove it with a retest. I cannot change your router myself — I guide you, you tap the settings.",
 permTest:"Permission 1: may I run a speed test now, where you are sitting? It transfers real data, tens of MB on a fast line.",
 run:"Yes, run the test", useLast:"Use my last result", skip:"Skip",
 noResult:"No result yet, so I will work from your answers only — a test makes this much more exact.",
 got:"Measured: {x}.",
 permNet:"Permission 2: may I check what websites see — your IP address, browser connection and whether WebRTC exposes local addresses? It stays in this browser.",
 yes:"Yes, check", no:"No, skip",
 net:"IP: {ip}\nServer: {srv}\nBrowser connection: {conn}\nWebRTC local candidates: {rtc}",
 qProblem:"What is the main problem?",
 pRoom:"One room is slow", pSlow:"Slow everywhere", pLag:"Calls / games lag", pDrops:"It drops or freezes",
 qDevices:"How many devices use this WiFi at busy times?", dFew:"Under 8", dMany:"8 or more",
 qVpn:"Is a VPN or proxy on right now?", vYes:"Yes", vNo:"No",
 qAge:"How old is the router?", aOld:"5+ years / provider's old box", aNew:"Newer, WiFi 5 or 6",
 plan:"Here is my plan, one fix at a time. Do this one, then tell me:",
 done:"Done — next fix", skipFix:"Skip this fix",
 allDone:"Checklist finished. Now the honest part: retest in the same place and we compare real numbers.",
 retest:"Retest now", topics:"Router settings walkthrough",
 proof:"Before: {b}\nAfter: {a}\n{v}",
 better:"Real improvement measured. Keep this setup.",
 same:"No clear improvement measured — do not spend money yet. Run the Fault Doctor 3-point test above to name the culprit.",
 topicQ:"Which setting shall I walk you through? Menu names differ by brand; the router page is usually 192.168.0.1 or 192.168.1.1.",
 back:"Back to settings", finish:"Finish",
 end:"Done. Everything stayed in your browser. Test again at the bad time of day before buying anything."},
ur:{greet:"السلام علیکم۔ ہر چیک سے پہلے اجازت مانگوں گا، ایک وقت میں ایک حل دوں گا، اور دوبارہ ٹیسٹ سے ثابت کروں گا۔ راؤٹر خود نہیں بدل سکتا — میں رہنمائی کرتا ہوں، سیٹنگ آپ دباتے ہیں۔",
 permTest:"اجازت 1: کیا ابھی، جہاں آپ بیٹھے ہیں، سپیڈ ٹیسٹ چلاؤں؟ اصل ڈیٹا منتقل ہوتا ہے۔",
 run:"ہاں، ٹیسٹ چلائیں", useLast:"میرا آخری نتیجہ استعمال کریں", skip:"چھوڑ دیں",
 noResult:"ابھی نتیجہ نہیں، اس لیے صرف جوابات سے کام کروں گا — ٹیسٹ اسے کہیں درست کرتا ہے۔",
 got:"ناپا گیا: {x}۔",
 permNet:"اجازت 2: کیا دیکھوں ویب سائٹس کیا دیکھتی ہیں — IP، براؤزر کنکشن اور WebRTC؟ یہ اسی براؤزر میں رہتا ہے۔",
 yes:"ہاں، دیکھیں", no:"نہیں، چھوڑ دیں",
 net:"IP: {ip}\nسرور: {srv}\nبراؤزر کنکشن: {conn}\nWebRTC مقامی امیدوار: {rtc}",
 qProblem:"اصل مسئلہ کیا ہے؟",
 pRoom:"ایک کمرہ سست ہے", pSlow:"ہر جگہ سست", pLag:"کال / گیم لیگ", pDrops:"گرتا یا جمتا ہے",
 qDevices:"مصروف وقت میں کتنی ڈیوائسز یہ وائی فائی استعمال کرتی ہیں؟", dFew:"8 سے کم", dMany:"8 یا زیادہ",
 qVpn:"کیا ابھی VPN یا پراکسی آن ہے؟", vYes:"ہاں", vNo:"نہیں",
 qAge:"راؤٹر کتنا پرانا ہے؟", aOld:"5+ سال / کمپنی کا پرانا ڈبہ", aNew:"نیا، WiFi 5 یا 6",
 plan:"یہ میرا منصوبہ ہے، ایک وقت میں ایک حل۔ یہ کریں، پھر بتائیں:",
 done:"ہو گیا — اگلا حل", skipFix:"یہ حل چھوڑ دیں",
 allDone:"چیک لسٹ مکمل۔ اب ایماندارانہ حصہ: اسی جگہ دوبارہ ٹیسٹ اور اصل نمبروں کا موازنہ۔",
 retest:"اب دوبارہ ٹیسٹ", topics:"راؤٹر سیٹنگ واک تھرو",
 proof:"پہلے: {b}\nبعد: {a}\n{v}",
 better:"اصل بہتری ناپی گئی۔ یہی سیٹ اپ رکھیں۔",
 same:"واضح بہتری نہیں ناپی گئی — ابھی پیسہ نہ لگائیں۔ اوپر فالٹ ڈاکٹر کا 3 نقطہ ٹیسٹ چلائیں۔",
 topicQ:"کون سی سیٹنگ سمجھاؤں؟ مینو کے نام برانڈ سے بدلتے ہیں؛ راؤٹر صفحہ عام طور پر 192.168.0.1 یا 192.168.1.1 ہے۔",
 back:"سیٹنگ پر واپس", finish:"ختم کریں",
 end:"ہو گیا۔ سب آپ کے براؤزر میں رہا۔ کچھ خریدنے سے پہلے خراب وقت پر دوبارہ ٹیسٹ کریں۔"},
roman:{greet:"Assalam o alaikum. Har check se pehle ijazat mangoon ga, ek waqt mein ek fix doon ga, aur retest se sabit karoon ga. Router khud nahi badal sakta — main guide karta hoon, settings aap dabate hain.",
 permTest:"Ijazat 1: kya abhi, jahan aap baithe hain, speed test chalaoon? Asal data transfer hota hai.",
 run:"Haan, test chalao", useLast:"Mera last result use karo", skip:"Chhor do",
 noResult:"Abhi result nahi, is liye sirf jawabon se kaam karoon ga — test isay bohat exact karta hai.",
 got:"Measured: {x}.",
 permNet:"Ijazat 2: kya dekhoon websites kya dekhti hain — IP, browser connection aur WebRTC? Yeh isi browser mein rehta hai.",
 yes:"Haan, check karo", no:"Nahi, chhor do",
 net:"IP: {ip}\nServer: {srv}\nBrowser connection: {conn}\nWebRTC local candidates: {rtc}",
 qProblem:"Asal masla kya hai?",
 pRoom:"Ek kamra slow hai", pSlow:"Har jagah slow", pLag:"Calls / games lag", pDrops:"Girta ya jamta hai",
 qDevices:"Busy time mein kitni devices yeh WiFi use karti hain?", dFew:"8 se kam", dMany:"8 ya zyada",
 qVpn:"Kya abhi VPN ya proxy on hai?", vYes:"Haan", vNo:"Nahi",
 qAge:"Router kitna purana hai?", aOld:"5+ saal / company ka purana box", aNew:"Naya, WiFi 5 ya 6",
 plan:"Yeh mera plan hai, ek waqt mein ek fix. Yeh karein, phir batayein:",
 done:"Ho gaya — next fix", skipFix:"Yeh fix chhor do",
 allDone:"Checklist mukammal. Ab honest hissa: isi jagah retest aur asal numbers ka muqabla.",
 retest:"Ab retest karo", topics:"Router settings walkthrough",
 proof:"Pehle: {b}\nBaad: {a}\n{v}",
 better:"Asal behtari measured. Yehi setup rakhein.",
 same:"Wazeh behtari measured nahi — abhi paisa na lagayein. Upar Fault Doctor ka 3-point test chalayein.",
 topicQ:"Konsi setting samjhaoon? Menu naam brand se badalte hain; router page aam tor par 192.168.0.1 ya 192.168.1.1 hai.",
 back:"Settings par wapas", finish:"Khatam karo",
 end:"Ho gaya. Sab aap ke browser mein raha. Kuch khareedne se pehle kharab waqt par dobara test karein."}
};
var FIXES={
en:{move:["Move the router","Put it high, open and central — not on the floor, in a cabinet or behind the TV. Even one metre and one less wall matters."],
 band:["Band: 2.4 vs 5 GHz","Same or next room: 5 GHz. Far room through brick: test 2.4 GHz too. Keep whichever measures faster there, not whichever shows more bars."],
 extender:["Extender / mesh placement","Place it halfway between router and the dead room, where speed is still at least half. Inside the dead room it only repeats a weak signal."],
 restart:["Restart properly","Power off router and modem 30 seconds, power on, wait 5 full minutes, then test. If it needs this weekly, the router itself is failing."],
 channel:["WiFi channel","Router settings → WiFi → Channel. 2.4 GHz: only 1, 6 or 11, width 20 MHz. 5 GHz: Auto or a clear channel, width 80 MHz. Retest after each change."],
 wpa3:["WPA3 / security","WiFi → Security: WPA2/WPA3 mixed, a long password, WPS off, remote management off. Very old WEP/TKIP modes also cap speed."],
 qos:["QoS / SQM for lag","Advanced → QoS or SQM on. Set download and upload limits to about 90% of measured speed. Calls and games stop waiting behind downloads."],
 guest:["Guest network","WiFi → Guest network on, separate password. Guests and cheap smart devices stay away from your main devices."],
 overload:["Too many devices","Pause cloud backup, updates and 4K during calls. Old routers choke past about 15–25 busy devices; WiFi 6 handles crowds far better."],
 vpn:["VPN check","Turn the VPN/proxy off for one test. If speed jumps, use a near server and WireGuard, and keep games and calls off the VPN."],
 cable:["Cable the fixed things","TV, PC and console on Ethernet if you can. Lowest ping, and WiFi is left for phones."],
 firmware:["Firmware and heat","System → Firmware update. Keep the router ventilated, not stacked on a hot box. Note settings first; never factory reset without your provider's details."],
 old:["Old router truth","A WiFi 4 or 5+ year router can be the ceiling even on a good line. Prove it with a cable test before buying WiFi 6 with gigabit ports."]},
ur:{move:["راؤٹر کی جگہ بدلیں","اونچا، کھلا اور مرکزی رکھیں — فرش، الماری یا TV کے پیچھے نہیں۔"],
 band:["بینڈ: 2.4 بمقابلہ 5 GHz","قریب 5 GHz، اینٹ کے پار دور کمرے میں 2.4 GHz بھی ٹیسٹ کریں۔ جو وہاں تیز ناپے وہی رکھیں۔"],
 extender:["ایکسٹینڈر / میش کی جگہ","راؤٹر اور مردہ کمرے کے درمیان لگائیں، جہاں رفتار کم از کم آدھی ہو۔"],
 restart:["صحیح ری سٹارٹ","30 سیکنڈ بند، پھر آن، پورے 5 منٹ انتظار، پھر ٹیسٹ۔ ہر ہفتے چاہیے تو راؤٹر ناکام ہو رہا ہے۔"],
 channel:["وائی فائی چینل","سیٹنگز → WiFi → Channel۔ 2.4 GHz: صرف 1، 6 یا 11، چوڑائی 20 MHz۔ 5 GHz: 80 MHz۔ ہر تبدیلی کے بعد ٹیسٹ۔"],
 wpa3:["WPA3 / سیکیورٹی","WPA2/WPA3، لمبا پاس ورڈ، WPS بند، ریموٹ مینجمنٹ بند۔"],
 qos:["QoS / SQM","Advanced → QoS آن، حد ناپی رفتار کی تقریباً 90٪۔ کال اور گیم ڈاؤن لوڈ کے پیچھے نہیں رکیں گے۔"],
 guest:["مہمان نیٹ ورک","الگ پاس ورڈ کے ساتھ گیسٹ نیٹ ورک آن کریں۔"],
 overload:["بہت زیادہ ڈیوائسز","کال کے دوران بیک اپ، اپڈیٹ اور 4K روکیں۔ WiFi 6 بھیڑ کہیں بہتر سنبھالتا ہے۔"],
 vpn:["VPN چیک","ایک ٹیسٹ کے لیے VPN بند کریں۔ رفتار بڑھے تو قریبی سرور اور WireGuard استعمال کریں۔"],
 cable:["ثابت چیزوں کو کیبل","TV، PC اور کنسول ایتھرنیٹ پر۔ سب سے کم پنگ۔"],
 firmware:["فرم ویئر اور گرمی","فرم ویئر اپڈیٹ کریں، راؤٹر ہوادار رکھیں۔ کمپنی کی تفصیل کے بغیر فیکٹری ری سیٹ نہ کریں۔"],
 old:["پرانے راؤٹر کی سچائی","WiFi 4 یا 5+ سال راؤٹر اچھی لائن پر بھی حد ہو سکتا ہے۔ خریدنے سے پہلے کیبل ٹیسٹ سے ثابت کریں۔"]},
roman:{move:["Router ki jagah badlein","Ooncha, khula aur central rakhein — farsh, almari ya TV ke peechay nahi."],
 band:["Band: 2.4 vs 5 GHz","Qareeb 5 GHz, eent ke paar door kamre mein 2.4 GHz bhi test karein. Jo wahan tez nape wohi rakhein."],
 extender:["Extender / mesh ki jagah","Router aur dead kamre ke darmiyan lagayein, jahan speed kam az kam aadhi ho."],
 restart:["Sahi restart","30 second band, phir on, pooray 5 minute intezar, phir test."],
 channel:["WiFi channel","Settings → WiFi → Channel. 2.4 GHz: sirf 1, 6 ya 11, 20 MHz. 5 GHz: 80 MHz. Har tabdeeli ke baad test."],
 wpa3:["WPA3 / security","WPA2/WPA3, lamba password, WPS band, remote management band."],
 qos:["QoS / SQM","Advanced → QoS on, limit measured speed ki taqreeban 90%. Calls aur games downloads ke peechay nahi rukenge."],
 guest:["Guest network","Alag password ke saath guest network on karein."],
 overload:["Bohat zyada devices","Call ke dauran backup, updates aur 4K rokein. WiFi 6 bheer behtar sambhalta hai."],
 vpn:["VPN check","Ek test ke liye VPN band karein. Speed barhe to qareebi server aur WireGuard use karein."],
 cable:["Fixed cheezon ko cable","TV, PC aur console Ethernet par. Sab se kam ping."],
 firmware:["Firmware aur garmi","Firmware update karein, router hawa-dar rakhein. Company ki tafseel ke baghair factory reset na karein."],
 old:["Puranay router ki sachai","WiFi 4 ya 5+ saal router achi line par bhi had ho sakta hai. Khareedne se pehle cable test se sabit karein."]}
};
var asstStarted=false, asst={};
function aL(){ return $("asstLang").value; }
function aT(k){ return ASST[aL()][k]||ASST.en[k]; }
function say(txt,me){
  var d=document.createElement("div"); d.className="bubble"+(me?" me":""); d.textContent=txt;
  $("asstChat").appendChild(d); d.scrollIntoView({behavior:"smooth",block:"nearest"});
}
function choices(list){
  var box=$("asstChoices"); box.innerHTML="";
  list.forEach(function(c){
    var b=document.createElement("button"); b.type="button"; b.className="ghost"; b.textContent=c[0];
    b.addEventListener("click",function(){ box.innerHTML=""; say(c[0],true); c[1](); });
    box.appendChild(b);
  });
}
async function webrtcCheck(){
  if(!window.RTCPeerConnection) return "not available";
  return new Promise(function(resolve){
    var found=0, pc;
    try{ pc=new RTCPeerConnection({iceServers:[]}); }catch(e){ resolve("not available"); return; }
    pc.createDataChannel("x");
    pc.onicecandidate=function(e){ if(e.candidate) found++; };
    pc.createOffer().then(function(o){ return pc.setLocalDescription(o); }).catch(function(){});
    setTimeout(function(){ try{pc.close();}catch(e){} resolve(found?found+" seen (kept on this device)":"none exposed"); },1600);
  });
}
function startAssistant(){
  asstStarted=true; asst={fixes:[],idx:0,before:null};
  $("asstChat").innerHTML=""; $("asstChecklist").innerHTML="";
  $("asstChat").className="chat"+(aL()==="ur"?" ur":"");
  say(aT("greet")); say(aT("permTest"));
  choices([
    [aT("run"),async function(){ var r=await captureTest("wifi-doctor"); asst.before=r;
      say(r?aT("got").replace("{x}",resLine(r)):aT("noResult")); permNet(); }],
    [aT("useLast"),function(){ asst.before=snap(lastResult);
      say(asst.before?aT("got").replace("{x}",resLine(asst.before)):aT("noResult")); permNet(); }],
    [aT("skip"),function(){ say(aT("noResult")); permNet(); }]
  ]);
}
function permNet(){
  say(aT("permNet"));
  choices([
    [aT("yes"),async function(){
      if(!traceInfo){ try{ await fetchTrace(); }catch(e){} }
      var c=navigator.connection, rtc=await webrtcCheck();
      say(aT("net").replace("{ip}",(traceInfo&&traceInfo.ip)||"—").replace("{srv}",serverName)
        .replace("{conn}",c?((c.type||"")+" "+(c.effectiveType||"")).trim()||"not shared":"not shared")
        .replace("{rtc}",rtc));
      askProblem(); }],
    [aT("no"),askProblem]
  ]);
}
function askProblem(){
  say(aT("qProblem"));
  choices([["pRoom","room"],["pSlow","slow"],["pLag","lag"],["pDrops","drops"]].map(function(x){
    return [aT(x[0]),function(){ asst.problem=x[1];
      say(aT("qDevices"));
      choices([[aT("dFew"),function(){asst.many=false;askVpn();}],[aT("dMany"),function(){asst.many=true;askVpn();}]]);
    }];
  }));
}
function askVpn(){
  say(aT("qVpn"));
  choices([[aT("vYes"),function(){asst.vpn=true;askAge();}],[aT("vNo"),function(){asst.vpn=false;askAge();}]]);
}
function askAge(){
  say(aT("qAge"));
  choices([[aT("aOld"),function(){asst.old=true;makePlan();}],[aT("aNew"),function(){asst.old=false;makePlan();}]]);
}
function makePlan(){
  var f={room:["move","band","channel","extender"],slow:["restart","band","channel","firmware"],
         lag:["qos","cable","channel"],drops:["restart","channel","firmware","move"]}[asst.problem].slice();
  if(asst.vpn) f.unshift("vpn");
  if(asst.many) f.push("overload","guest");
  if(asst.old) f.push("old");
  asst.fixes=f.filter(function(x,i){return f.indexOf(x)===i;});
  asst.done={}; asst.idx=0;
  say(aT("plan")); renderChecklist(); nextFix();
}
function renderChecklist(){
  $("asstChecklist").innerHTML=asst.fixes.map(function(k){
    return '<div class="checkitem'+(asst.done[k]?" done":"")+'"><span class="box">'+(asst.done[k]?"✓":"")+"</span><span>"
      +esc(FIXES[aL()][k][0])+"</span></div>";
  }).join("");
}
function nextFix(){
  if(asst.idx>=asst.fixes.length){
    say(aT("allDone"));
    choices([
      [aT("retest"),async function(){
        var r=await captureTest("wifi-doctor");
        if(r&&asst.before){
          var better=r.down>asst.before.down*1.1||(r.ping<asst.before.ping-15);
          say(aT("proof").replace("{b}",resLine(asst.before)).replace("{a}",resLine(r))
            .replace("{v}",better?aT("better"):aT("same")));
        } else say(r?aT("got").replace("{x}",resLine(r)):aT("noResult"));
        endChoices(); }],
      [aT("topics"),showTopics]
    ]);
    return;
  }
  var k=asst.fixes[asst.idx], fx=FIXES[aL()][k];
  say((asst.idx+1)+"/"+asst.fixes.length+" · "+fx[0]+"\n"+fx[1]);
  choices([
    [aT("done"),function(){ asst.done[k]=true; asst.idx++; renderChecklist(); nextFix(); }],
    [aT("skipFix"),function(){ asst.idx++; nextFix(); }]
  ]);
}
function endChoices(){ choices([[aT("topics"),showTopics],[aT("finish"),function(){ say(aT("end")); }]]); }
function showTopics(){
  say(aT("topicQ"));
  var keys=["channel","band","wpa3","restart","qos","guest","extender","overload","firmware"];
  choices(keys.map(function(k){
    return [FIXES[aL()][k][0],function(){
      say(FIXES[aL()][k][0]+"\n"+FIXES[aL()][k][1]);
      choices([[aT("back"),showTopics],[aT("finish"),function(){ say(aT("end")); }]]);
    }];
  }));
}
$("asstRestart").addEventListener("click",startAssistant);
$("asstLang").addEventListener("change",startAssistant);

/* ================= Camera Signal Finder ================= */
var sigStream=null, sigCurrent=null, sigSpots=[], sigPingTimer=null, sigHeading=null, sigLivePing=null;
function sigColour(){
  var s=sigCurrent?sigCurrent.down:null, p=sigLivePing;
  if(s!=null) return s>=25?"#2ee6a8":s>=8?"#ffb648":"#ff6b6b";
  if(p!=null) return p<60?"#2ee6a8":p<150?"#ffb648":"#ff6b6b";
  return "#8199b5";
}
function renderSigRing(){
  $("sigRing").style.borderColor=sigColour();
  $("sigSpeed").textContent=sigCurrent?fmt(sigCurrent.down):"—";
  $("sigPing").textContent="ping "+(sigLivePing!=null?Math.round(sigLivePing)+" ms":"—");
  var best=sigSpots.slice().sort(function(a,b){return b.down-a.down;})[0];
  var arrow=$("sigArrow");
  if(best&&best.heading!=null&&sigHeading!=null){
    arrow.textContent="↑";
    arrow.style.transform="rotate("+Math.round(best.heading-sigHeading)+"deg)";
    $("sigNote").textContent=(lang==="ur"?"بہترین ناپی جگہ: ":"Best measured spot: ")+best.name+" · "+fmt(best.down)+" Mbps";
  }else{
    arrow.textContent=""; arrow.style.transform="";
    $("sigNote").textContent=best?((lang==="ur"?"بہترین ناپی جگہ: ":"Best measured spot: ")+best.name+" · "+fmt(best.down)+" Mbps")
      :(lang==="ur"?"فوری ٹیسٹ کریں، پھر جگہ محفوظ کریں":"Quick-test a spot, then save it");
  }
}
function startPingLoop(){
  stopPingLoop(); renderSigRing();
  sigPingTimer=setInterval(async function(){
    if(running||$("sigPanel").hidden) return;
    try{ sigLivePing=await pingOnce(); }catch(e){ sigLivePing=null; }
    renderSigRing();
  },2600);
}
function stopPingLoop(){ if(sigPingTimer) clearInterval(sigPingTimer); sigPingTimer=null; }
$("sigCamBtn").addEventListener("click",async function(){
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){
    $("sigMsg").textContent=lang==="ur"?"اس براؤزر میں کیمرہ نہیں — باقی سب چلتا ہے۔":"No camera in this browser — everything else still works."; return;
  }
  try{
    sigStream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"},audio:false});
    $("sigVideo").srcObject=sigStream;
    $("sigCamBtn").hidden=true; $("sigCamOff").hidden=false;
    $("sigMsg").textContent=lang==="ur"?"کیمرہ صرف اس ڈیوائس پر ہے۔ کچھ اپ لوڈ نہیں ہوتا۔":"Camera is local only. Nothing is uploaded or recorded.";
  }catch(e){
    $("sigMsg").textContent=lang==="ur"?"کیمرے کی اجازت نہیں ملی — کیمرے کے بغیر جاری رکھیں۔":"Camera permission was not given — carry on without it.";
  }
});
$("sigCamOff").addEventListener("click",function(){
  if(sigStream) sigStream.getTracks().forEach(function(t){t.stop();});
  sigStream=null; $("sigVideo").srcObject=null;
  $("sigCamBtn").hidden=false; $("sigCamOff").hidden=true;
  $("sigMsg").textContent=lang==="ur"?"کیمرہ بند۔":"Camera off.";
});
$("sigCompass").addEventListener("click",async function(){
  try{
    if(window.DeviceOrientationEvent&&DeviceOrientationEvent.requestPermission)
      await DeviceOrientationEvent.requestPermission();
    window.addEventListener("deviceorientation",function(e){
      sigHeading=e.webkitCompassHeading!=null?e.webkitCompassHeading:(e.alpha!=null?360-e.alpha:null);
      renderSigRing();
    });
    $("sigMsg").textContent=lang==="ur"?"کمپاس ملے تو تیر بہترین ناپی جگہ کی طرف ہوگا۔":"If the phone shares a compass, arrows will point to your best measured spot.";
  }catch(e){ $("sigMsg").textContent="Compass not available here — the spot list still works."; }
});
async function quickDownload(seconds){
  if(running) return null;
  running=true; cancelled=false; testStart=performance.now();
  try{
    var p=await probePings(null,5);
    var d=await measureDownload(seconds*1000);
    return {down:d.mbps,up:null,ping:p.ping,jitter:p.jitter,loaded:d.loaded,loss:p.loss,time:new Date(),bytes:d.bytes};
  }catch(e){ return null; }
  finally{ running=false; }
}
$("sigQuick").addEventListener("click",async function(){
  $("sigMsg").textContent=lang==="ur"?"ناپ رہا ہے…":"Measuring this spot…";
  var r=await quickDownload(4);
  if(r){ sigCurrent=r; sigLivePing=r.ping; $("sigMsg").textContent=resLine(r); }
  else $("sigMsg").textContent=lang==="ur"?"ٹیسٹ مکمل نہیں ہوا۔":"The quick test did not finish.";
  renderSigRing();
});
function renderSpots(){
  var sorted=sigSpots.slice().sort(function(a,b){return b.down-a.down;});
  var best=sorted[0];
  $("sigMap").innerHTML=sigSpots.map(function(s){
    var dead=best&&(s.down<8||s.down<best.down*0.3), isBest=best&&s===best&&sigSpots.length>1;
    return '<div class="spot'+(isBest?" best":dead?" dead":"")+'"><b>'+esc(s.name)+"</b>"
      +(isBest?" · ★ best":"")+(dead?" · dead zone":"")+"<br>"
      +'<span class="num">'+fmt(s.down)+" Mbps · "+Math.round(s.ping)+" ms</span><br>"
      +esc(s.floor)+(s.steps?" · ~"+(s.steps*0.75).toFixed(1)+" m ("+s.steps+" steps)":"")
      +(s.heading!=null?" · "+Math.round(s.heading)+"°":"")+"</div>";
  }).join("");
  if(sorted.length>=2){
    var worst=sorted[sorted.length-1];
    var wallNote={concrete:" Concrete between floors is the hardest barrier — a mesh node on that floor, wired if possible, beats a bigger package.",
      brick2:" Two or more brick walls explain most of this loss — move the router or add mesh halfway.",
      brick1:" One brick wall should not kill speed; check channel and band too.",
      same:" Same room and still weak points at the router or line, not coverage.",
      door:" Wooden doors cost little; distance and channel matter more here."}[worst.wall]||"";
    $("sigAdvice").textContent="Best: "+best.name+" ("+fmt(best.down)+" Mbps). Worst: "+worst.name+" ("
      +fmt(worst.down)+" Mbps, "+Math.round(worst.down/best.down*100)+"% of best)."
      +(worst.down<8?" Dead zone warning: under 8 Mbps, video calls will struggle there.":"")+wallNote;
  }
  renderSigRing();
}
$("sigSave").addEventListener("click",function(){
  var r=sigCurrent||snap(lastResult);
  if(!r){ $("sigMsg").textContent=lang==="ur"?"پہلے فوری ٹیسٹ کریں۔":"Quick-test this spot first."; return; }
  sigSpots.push({name:$("sigRoom").value.trim()||("Spot "+(sigSpots.length+1)),
    down:r.down,ping:r.ping,time:r.time,floor:$("sigFloor").value,wall:$("sigWall").value,
    steps:parseInt($("sigSteps").value,10)||null,heading:sigHeading});
  $("sigRoom").value=""; renderSpots();
});
$("sigPhoto").addEventListener("click",function(){
  var c=document.createElement("canvas"); c.width=1080; c.height=1350;
  var x=c.getContext("2d"); x.fillStyle="#060d1a"; x.fillRect(0,0,1080,1350);
  var v=$("sigVideo");
  if(sigStream&&v.videoWidth) x.drawImage(v,0,0,1080,810);
  x.fillStyle="rgba(4,10,18,.72)"; x.fillRect(0,810,1080,540);
  x.fillStyle="#31c9f0"; x.font="800 42px Manrope, sans-serif";
  x.fillText("Camera placement — measured spots",60,890);
  x.font="30px Manrope, sans-serif"; x.fillStyle="#f4f8ff";
  var y=950;
  (sigSpots.length?sigSpots:[{name:"No spots saved yet",down:sigCurrent?sigCurrent.down:0,ping:sigCurrent?sigCurrent.ping:0,floor:""}])
    .slice(0,8).forEach(function(s){
      x.fillText(s.name+" · "+fmt(s.down)+" Mbps · "+Math.round(s.ping||0)+" ms "+(s.floor||""),60,y); y+=46;
    });
  x.fillStyle="#8199b5"; x.font="24px Manrope, sans-serif";
  x.fillText("Local photo report · measured speed, not a signal reading · "+when(new Date()),60,1300);
  c.toBlob(function(b){ docDownload("signal-finder-report.png",b); },"image/png");
});

/* ================= More smart tools ================= */
function needResult(el){
  if(lastResult) return lastResult;
  $(el).textContent=lang==="ur"?"پہلے اوپر سپیڈ ٹیسٹ چلائیں۔":"Run the speed test above first — these tools use your real result.";
  return null;
}
$("readyBtn").addEventListener("click",function(){
  var r=needResult("readyList"); if(!r) return;
  var up=r.up||0;
  var rows=[
    ["WhatsApp video call", r.down>=1.5&&up>=1.5&&r.ping<150, "needs ~1.5 Mbps both ways, ping <150 ms"],
    ["YouTube HD (1080p)", r.down>=8, "needs ~8 Mbps"],
    ["YouTube 4K", r.down>=25, "needs ~25 Mbps"],
    ["Zoom / Teams HD meeting", r.down>=5&&up>=3&&r.ping<150, "needs ~5 down / 3 up, ping <150 ms"],
    ["Online gaming", r.ping<80&&(r.jitter||0)<30&&r.down>=5, "ping <80 ms matters more than speed"],
    ["Live streaming out (1080p)", up>=8, "needs ~8 Mbps upload"]
  ];
  $("readyList").innerHTML=rows.map(function(x){
    return "<li><span>"+esc(x[0])+" <small>("+esc(x[2])+")</small></span><b>"
      +(x[1]?(lang==="ur"?"تیار ✓":"Ready ✓"):(lang==="ur"?"مشکل":"Will struggle"))+"</b></li>";
  }).join("")+"<li><span>Measured</span><b class=\"num\">"+esc(resLine(snap(r)))+"</b></li>";
});
var ba={before:null,after:null};
function renderBA(){
  if(!ba.before){ $("baOut").textContent=""; return; }
  if(!ba.after){ $("baOut").textContent="Before: "+resLine(ba.before)+" — make one fix, then test AFTER."; return; }
  var f=parseInt($("baSlider").value,10)/100;
  var shown=ba.before.down+(ba.after.down-ba.before.down)*f;
  var pct=Math.round((ba.after.down/ba.before.down-1)*100);
  $("baOut").textContent="Before "+fmt(ba.before.down)+" Mbps ("+Math.round(ba.before.ping)+" ms) → After "
    +fmt(ba.after.down)+" Mbps ("+Math.round(ba.after.ping)+" ms) · slider: "+fmt(shown)+" Mbps · "
    +(pct>5?"+"+pct+"% real improvement":pct<-5?pct+"% — worse; undo that change":"about the same — that fix was not the culprit");
}
$("baBefore").addEventListener("click",function(){ if(needResult("baOut")){ ba.before=snap(lastResult); ba.after=null; renderBA(); } });
$("baAfter").addEventListener("click",async function(){
  if(!ba.before&&lastResult) ba.before=snap(lastResult);
  var r=await captureTest("wifi-doctor"); if(r){ ba.after=r; $("baSlider").value=100; renderBA(); }
});
$("baSlider").addEventListener("input",renderBA);
$("famBtn").addEventListener("click",function(){
  var r=needResult("famOut"); if(!r) return;
  function n(id){ return Math.max(0,parseInt($(id).value,10)||0); }
  var need=n("famHd")*6+n("fam4k")*25+n("famCalls")*3+n("famGames")*3;
  var upNeed=n("famCalls")*3+n("famGames")*1;
  $("famOut").textContent="That household moment needs about "+need+" Mbps down / "+upNeed
    +" Mbps up (typical stream rates, an estimate). You measured "+fmt(r.down)+" / "+fmt(r.up||0)+" Mbps — "
    +(r.down>=need*1.3?"comfortable, with headroom.":r.down>=need?"just enough; one big download will cause buffering."
      :"not enough at once. Drop 4K to HD first, pause backups, or the package is genuinely too small.");
});
var shed=[];
$("shedAdd").addEventListener("click",function(){
  shed.push({type:$("shedType").value,time:new Date(),down:lastResult?lastResult.down:null});
  $("shedList").innerHTML=shed.map(function(s){
    return "<li><span>"+esc(s.type)+"</span><b>"+esc(when(s.time))+(s.down!=null?" · last test "+fmt(s.down)+" Mbps":"")+"</b></li>";
  }).join("");
});
$("shedExport").addEventListener("click",function(){
  var csv="event,when,last_measured_mbps\n"+shed.map(function(s){
    return '"'+s.type+'","'+s.time.toISOString()+'",'+(s.down!=null?s.down.toFixed(2):""); }).join("\n")
    +"\n\npeak-hour tests\nslot,download_mbps,when\n"
    +diary.map(function(d){ return d.slot+","+d.down.toFixed(2)+',"'+new Date(d.time).toISOString()+'"'; }).join("\n");
  docDownload("load-shedding-diary.csv",new Blob([csv],{type:"text/csv;charset=utf-8"}));
});
$("healthBtn").addEventListener("click",function(){
  var age=parseFloat($("rAge").value), wifi=parseInt($("rWifi").value,10), score=100, why=[];
  if(isFinite(age)){ score-=Math.min(40,age*6); if(age>=5) why.push(age+" years old"); }
  if(wifi===4){ score-=30; why.push("WiFi 4 radio"); } else if(wifi===5) score-=10; else if(!wifi) score-=8;
  if($("rRestart").value==="often"){ score-=25; why.push("needs frequent restarts"); }
  else if($("rRestart").value==="sometimes") score-=10;
  if(lastResult&&lastResult.loaded!=null&&lastResult.loaded-lastResult.ping>200){ score-=12; why.push("heavy bufferbloat measured"); }
  score=Math.max(5,Math.round(score));
  $("healthOut").textContent="Router health "+score+"/100"+(why.length?" — "+why.join(", "):"")+". "
    +(score>=75?"Keep it; position and settings matter more than replacing it."
      :score>=50?"Workable, but prove the ceiling with a cable test before spending."
      :"Likely the ceiling. Cable-test first, then WiFi 6 with gigabit ports if the line is fast.")
    +" Score from your answers"+(lastResult?" and measured bufferbloat":"")+", not a lab test.";
});
$("cableBtn").addEventListener("click",function(){
  var c=parseFloat($("cableMbps").value), w=parseFloat($("wifiMbps").value);
  if(!(c>0&&w>=0)){ $("cableOut").textContent="Type both measured speeds."; return; }
  var loss=Math.max(0,100-w/c*100);
  $("cableOut").textContent="WiFi keeps "+Math.round(w/c*100)+"% of the cable speed — "+Math.round(loss)+"% lost ("
    +fmt(Math.max(0,c-w))+" Mbps). "+(loss<20?"Normal for good WiFi.":loss<45?"Noticeable: band, channel and position are worth fixing."
    :"Heavy loss: coverage or an old router, not the package. Run the Fault Doctor.");
});
$("saverBtn").addEventListener("click",async function(){
  $("saverOut").textContent=lang==="ur"?"ناپ رہا ہے…":"Measuring…";
  var r=await quickDownload(3);
  $("saverOut").textContent=r?("Low-data result: "+fmt(r.down)+" Mbps down · "+Math.round(r.ping)+" ms · about "
    +(r.bytes/1e6).toFixed(1)+" MB used. Short test, so treat it as ±15% — the full test is the exact one.")
    :"The low-data test did not finish.";
});
$("storyBtn").addEventListener("click",function(){
  var r=needResult("shareMsg"); if(!r) return;
  var c=document.createElement("canvas"); c.width=1080; c.height=1920;
  var x=c.getContext("2d"); x.fillStyle="#060d1a"; x.fillRect(0,0,1080,1920);
  x.textAlign="center";
  x.fillStyle="#31c9f0"; x.font="800 46px Manrope, sans-serif"; x.fillText("MY WIFI SPEED",540,360);
  x.strokeStyle="#2ee6a8"; x.lineWidth=18;
  x.beginPath(); x.arc(540,820,330,0,Math.PI*2); x.stroke();
  x.fillStyle="#f4f8ff"; x.font="600 190px 'IBM Plex Mono', monospace"; x.fillText(fmt(r.down),540,880);
  x.font="700 44px Manrope, sans-serif"; x.fillStyle="#afc3da"; x.fillText("Mbps download",540,970);
  x.font="700 52px Manrope, sans-serif"; x.fillStyle="#f4f8ff";
  x.fillText(fmt(r.up||0)+" Mbps up · "+Math.round(r.ping)+" ms ping",540,1330);
  x.font="36px Manrope, sans-serif"; x.fillStyle="#afc3da";
  x.fillText(when(r.time),540,1440);
  x.fillStyle="#2ee6a8"; x.font="800 44px Manrope, sans-serif"; x.fillText("WiFiSpeedPro",540,1720);
  c.toBlob(function(b){ docDownload("wifi-speed-story.png",b); },"image/png");
});
$("voiceBtn").addEventListener("click",function(){
  var r=needResult("shareMsg"); if(!r) return;
  if(!window.speechSynthesis){ $("shareMsg").textContent="This browser has no speech voice."; return; }
  var u=new SpeechSynthesisUtterance("آپ کی وائی فائی رفتار "+fmt(r.down)+" میگا بِٹس فی سیکنڈ ہے۔ پنگ "+Math.round(r.ping)+" ملی سیکنڈ۔");
  u.lang="ur-PK";
  var v=speechSynthesis.getVoices().filter(function(x){ return /^ur/i.test(x.lang); })[0];
  if(v) u.voice=v;
  speechSynthesis.cancel(); speechSynthesis.speak(u);
  $("shareMsg").textContent=v?"Speaking in Urdu…":"No Urdu voice is installed on this device, so the default voice may mispronounce it.";
});
$("codeBtn").addEventListener("click",async function(){
  var r=needResult("shareMsg"); if(!r) return;
  var code="WSP1."+btoa(JSON.stringify({d:+r.down.toFixed(2),u:r.up?+r.up.toFixed(2):null,
    p:Math.round(r.ping),t:new Date(r.time).toISOString()}));
  try{ await navigator.clipboard.writeText(code); $("shareMsg").textContent="Challenge code copied: "+code; }
  catch(e){ $("shareMsg").textContent=code; }
});
$("friendBtn").addEventListener("click",function(){
  var r=needResult("friendOut"); if(!r) return;
  try{
    var f=JSON.parse(atob($("friendCode").value.trim().replace(/^WSP1\./,"")));
    if(!(f.d>0)) throw new Error("bad");
    $("friendOut").textContent="You "+fmt(r.down)+" Mbps / "+Math.round(r.ping)+" ms · Friend "+fmt(f.d)+" Mbps / "+f.p
      +" ms ("+when(f.t)+"). "+(r.down>f.d*1.05?"You win on speed.":f.d>r.down*1.05?"Your friend wins on speed.":"Dead heat on speed.")
      +" Lower ping wins games: "+(r.ping<f.p?"you.":r.ping>f.p?"your friend.":"tied.")
      +" Codes are typed data, so a friend could edit one — fun, not proof.";
  }catch(e){ $("friendOut").textContent="That code could not be read. Paste the whole WSP1 code."; }
});
if($("embedCode")) $("embedCode").value='<iframe src="https://wifispeedpro.com/embed/speed-test/" title="WiFi speed test" width="100%" height="420" style="border:0;border-radius:16px" loading="lazy"></iframe>\n<p><a href="https://wifispeedpro.com/" rel="nofollow">WiFi speed test by WiFiSpeedPro</a></p>';
if($("embedCopy")) $("embedCopy").addEventListener("click",async function(){
  try{ await navigator.clipboard.writeText($("embedCode").value); $("shareMsg").textContent="Embed code copied ✓"; }
  catch(e){ $("embedCode").select(); }
});

/* nav + hub entries, then re-apply language so new copy translates */
(function(){
  var nav=document.querySelector(".sitenav");
  if(nav){ var a=document.createElement("a"); a.href="#wifi-doctor"; a.textContent="WiFi Fault Doctor";
    nav.insertBefore(a,nav.children[1]||null); }
  applyLang(lang);
})();
