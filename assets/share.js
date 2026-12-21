"use strict";
/* WiFi Share — the plan, applied.
   Two devices on the same WiFi meet through a pairing code or QR (this
   static page has no signaling server yet, and browsers may not scan a
   local network), then open a WebRTC RTCDataChannel: direct, DTLS
   encrypted, phone -> router -> phone. No STUN, no TURN, no upload, no
   storage, no account; the code expires in 10 minutes and works once.
   Files, photos, videos, app files and text queue in order and move in
   64 KB pieces with bufferedAmount backpressure, live MB/s and ETA,
   pause and cancel, and the receiver accepts or rejects every file
   before a byte moves. At publish a tiny signaling service replaces
   only the manual introduction (see the publish notes); the transfer
   below does not change. */
Object.assign(T.ur,{
 navShare:"وائی فائی شیئر",
 hubShare:"وائی فائی شیئر — اسی وائی فائی پر فائلز، تصاویر اور ایپس بھیجیں",
 wsHead:"وائی فائی شیئر — پوری وائی فائی رفتار سے فائلز بھیجیں",
 wsSub:"تصاویر، ویڈیوز، دستاویزات، ایپ فائلز اور متن اسی وائی فائی پر موجود دوسرے فون یا کمپیوٹر کو سیدھا بھیجیں۔ ٹرانسفر آپ کے اپنے نیٹ ورک کے اندر ڈیوائس سے ڈیوائس تک جاتا ہے، انکرپٹڈ، بغیر اپ لوڈ، بغیر اکاؤنٹ، اور کسی سرور پر کچھ محفوظ نہیں — اس لیے یہ آپ کی مقامی وائی فائی رفتار سے چلتا ہے، انٹرنیٹ پیکیج کی رفتار سے نہیں، اور انٹرنیٹ ڈیٹا بھی خرچ نہیں ہوتا۔",
 wsNotConnected:"منسلک نہیں", wsDisconnectBtn:"منقطع کریں",
 wsStep1:"دونوں ڈیوائسز کو جوڑیں",
 wsStep1P:"یہ صفحہ دونوں ڈیوائسز پر اسی وائی فائی پر کھولیں۔ ایک ڈیوائس پیئرنگ کوڈ بناتی ہے؛ دوسری اسے پیسٹ یا اسکین کر کے چھوٹا جوابی کوڈ واپس دیتی ہے۔ ایماندارانہ حد: اس صفحے کا ابھی کوئی سرور نہیں، اس لیے ڈیوائسز خود ایک دوسرے کو نہیں ڈھونڈ سکتیں — کوڈ ہی ان کی ملاقات ہے، اور یہ 10 منٹ میں ختم ہو جاتا ہے۔",
 wsCreateBtn:"پیئرنگ کوڈ بنائیں", wsHaveBtn:"میرے پاس کوڈ ہے",
 wsOfferP:"یہ کوڈ دوسری ڈیوائس کو دیں — کاپی کریں، یا اس کے کیمرے سے QR اسکین کروائیں۔ پھر اس کا دیا جوابی کوڈ یہاں پیسٹ کریں۔",
 wsCopyCode:"کوڈ کاپی کریں", wsConnectBtn:"جوڑیں",
 wsAnswerPh:"دوسری ڈیوائس کا جوابی کوڈ یہاں پیسٹ کریں",
 wsJoinP:"دوسری ڈیوائس کا پیئرنگ کوڈ پیسٹ کریں، یا کیمرے سے اس کا QR اسکین کریں۔",
 wsOfferPh:"پیئرنگ کوڈ یہاں پیسٹ کریں",
 wsMakeAnswerBtn:"میرا جوابی کوڈ بنائیں", wsScanBtn:"کیمرے سے QR اسکین کریں", wsScanOffBtn:"کیمرہ بند",
 wsAnswerP:"یہ جوابی کوڈ پہلی ڈیوائس کو واپس دیں۔ جس لمحے وہ اسے پیسٹ کرے گی، آپ منسلک ہیں۔",
 wsCopyReply:"جوابی کوڈ کاپی کریں",
 wsStep2:"فائلز، تصاویر، ویڈیوز یا ایپس بھیجیں",
 wsStep2P:"جتنی چاہیں چنیں — وہ قطار میں لگ کر ایک ایک بھیجی جاتی ہیں، لائیو رفتار اور باقی وقت کے ساتھ۔ دوسرا شخص ہر فائل قبول یا مسترد کرتا ہے؛ کچھ بھی بن مانگے نہیں پہنچتا۔ آپ کسی بھی لمحے روک یا منسوخ کر سکتے ہیں۔",
 wsDropP:"فائلز یہاں چھوڑیں، یا چنیں:",
 wsPickFilesBtn:"کوئی بھی فائلز", wsPickMediaBtn:"تصاویر اور ویڈیوز", wsPickAppBtn:"ایپ فائل (APK)",
 wsSendAllBtn:"اب بھیجیں", wsTextHead:"متن، کلپ بورڈ اور ایپ لنکس",
 wsTextPh:"متن لکھیں یا پیسٹ کریں — نمبر، پتہ، یا وہ پاس ورڈ جو آپ سامنے دے رہے ہیں…",
 wsSendTextBtn:"متن بھیجیں", wsPasteBtn:"کلپ بورڈ سے پیسٹ کریں",
 wsAppLinkPh:"آفیشل ایپ لنک، مثلاً پلے اسٹور یا ایپ اسٹور",
 wsSendLinkBtn:"لنک بھیجیں", wsLinkQrBtn:"لنک QR",
 wsStep3:"یہاں موصول ہوا",
 wsRecvEmptyP:"ابھی کچھ نہیں۔ جب دوسری ڈیوائس کچھ بھیجے گی، آپ کو صاف نظر آئے گا کہ وہ کیا ہے، اور ایک بائٹ ہلنے سے پہلے آپ قبول یا مسترد چنیں گے۔",
 wsPlanHead:"پورا پلان — وائی فائی شیئر کیسے کام کرتا ہے، اور اس کی ایماندارانہ حدود",
 wsAppHead:"ایپس شیئر کرنا — کیا چلتا ہے، کیا نہیں، اور حفاظت"
});

(function(){
var WS={
 en:{waiting:"Waiting for the other device…",connected:"Connected — direct and encrypted",
  making:"Making your pairing code…",expired:"This code has expired. Create a fresh one.",
  expiresIn:function(m,s){ return "Code expires in "+m+":"+String(s).padStart(2,"0"); },
  badCode:"That code could not be read. Copy the whole code, with nothing missing, and try again.",
  wrongCode:"That is not the kind of code needed here. Check which device created the pairing code.",
  noRtc:"This browser does not allow direct device connections (WebRTC), so WiFi Share cannot run here. Try Chrome, Edge, Firefox or Safari.",
  failed:"The devices could not reach each other. Check both are on the same WiFi (not one on mobile data or a guest network), turn off VPNs, and try again near the router. Guest and café WiFi often blocks devices from talking at all — a phone hotspot works.",
  closed:"Disconnected.", copied:"Copied.", copyFail:"Copy was blocked — press and hold the code to copy it by hand.",
  qrBig:"The code is too long for a reliable QR on this device — copy the code instead.",
  qrHint:"Or let the other device scan this QR:",
  needConn:"Connect the two devices first — step 1 above. Your files stay queued here.",
  queued:"Queued", asking:"Waiting for the other person to accept…", sending:"Sending",
  receiving:"Receiving", paused:"Paused", done:"Sent ✓", saved:"Received ✓",
  rejected:"Rejected by the other device", cancelled:"Cancelled", incoming:"Wants to send you this:",
  accept:"Accept", reject:"Reject", pause:"Pause", resume:"Resume", cancel:"Cancel",
  remove:"Remove", download:"Save file", copyText:"Copy text", openLink:"Open link",
  textFrom:"Text from the other device", linkFrom:"App / web link from the other device",
  textSent:"Text sent ✓", linkSent:"Link sent ✓", badLink:"That does not look like a web link. Paste the full https:// address.",
  noText:"Type or paste some text first.",
  pasteFail:"The browser would not read the clipboard. Tap the box and paste by hand.",
  scanNo:"QR scanning is not available in this browser. Copy and paste the code instead.",
  scanCam:"Camera was not allowed. Copy and paste the code instead.",
  scanOk:"QR read ✓ Now make your reply code.",
  app:"Android app", splitApp:"Split app package", aab:"Developer file (.aab)",
  appGuide:"Android: save the file, open it, and allow “install unknown apps” for your browser or Files app when Android asks. iPhone cannot install an APK — ask for the App Store link instead. Only install apps from a source you trust; this page cannot scan the file, so keep Play Protect on.",
  splitGuide:"This is a split package, not a single app: Android will not install it directly — it needs a split-installer app. A plain .apk or the official store link is safer and simpler.",
  aabGuide:"An .aab is a developer upload format. It installs on no phone — ask for the .apk or the store link.",
  bigWarn:"Very large file: it is assembled in this tab's memory, so keep the tab open and make sure the device has room.",
  left:"left", of:"of"},
 ur:{waiting:"دوسری ڈیوائس کا انتظار…",connected:"منسلک — سیدھا اور انکرپٹڈ",
  making:"آپ کا پیئرنگ کوڈ بن رہا ہے…",expired:"یہ کوڈ ختم ہو گیا۔ نیا بنائیں۔",
  expiresIn:function(m,s){ return "کوڈ "+m+":"+String(s).padStart(2,"0")+" میں ختم ہوگا"; },
  badCode:"یہ کوڈ پڑھا نہیں جا سکا۔ پورا کوڈ کاپی کر کے دوبارہ کوشش کریں۔",
  wrongCode:"یہ اس قسم کا کوڈ نہیں جو یہاں چاہیے۔ دیکھیں پیئرنگ کوڈ کس ڈیوائس نے بنایا تھا۔",
  noRtc:"یہ براؤزر سیدھا ڈیوائس کنکشن (WebRTC) نہیں دیتا، اس لیے وائی فائی شیئر یہاں نہیں چل سکتا۔ Chrome، Edge، Firefox یا Safari آزمائیں۔",
  failed:"ڈیوائسز ایک دوسرے تک نہیں پہنچ سکیں۔ دیکھیں دونوں اسی وائی فائی پر ہوں (ایک موبائل ڈیٹا یا گیسٹ نیٹ ورک پر نہ ہو)، VPN بند کریں، اور راؤٹر کے قریب دوبارہ کوشش کریں۔ گیسٹ اور کیفے وائی فائی اکثر ڈیوائسز کو بات ہی نہیں کرنے دیتا — فون ہاٹ اسپاٹ چلتا ہے۔",
  closed:"منقطع ہو گیا۔", copied:"کاپی ہو گیا۔", copyFail:"کاپی روک دی گئی — کوڈ کو دبا کر ہاتھ سے کاپی کریں۔",
  qrBig:"کوڈ قابلِ اعتماد QR کے لیے لمبا ہے — کوڈ کاپی کر لیں۔",
  qrHint:"یا دوسری ڈیوائس سے یہ QR اسکین کروائیں:",
  needConn:"پہلے دونوں ڈیوائسز جوڑیں — اوپر قدم 1۔ آپ کی فائلز یہاں قطار میں رہیں گی۔",
  queued:"قطار میں", asking:"دوسرے شخص کی منظوری کا انتظار…", sending:"بھیجا جا رہا ہے",
  receiving:"موصول ہو رہا ہے", paused:"رکا ہوا", done:"بھیج دیا ✓", saved:"موصول ہو گیا ✓",
  rejected:"دوسری ڈیوائس نے مسترد کیا", cancelled:"منسوخ", incoming:"آپ کو یہ بھیجنا چاہتا ہے:",
  accept:"قبول کریں", reject:"مسترد کریں", pause:"روکیں", resume:"جاری کریں", cancel:"منسوخ",
  remove:"ہٹائیں", download:"فائل محفوظ کریں", copyText:"متن کاپی کریں", openLink:"لنک کھولیں",
  textFrom:"دوسری ڈیوائس سے متن", linkFrom:"دوسری ڈیوائس سے ایپ / ویب لنک",
  textSent:"متن بھیج دیا ✓", linkSent:"لنک بھیج دیا ✓", badLink:"یہ ویب لنک نہیں لگتا۔ پورا https:// پتہ پیسٹ کریں۔",
  noText:"پہلے کچھ متن لکھیں یا پیسٹ کریں۔",
  pasteFail:"براؤزر نے کلپ بورڈ نہیں پڑھنے دیا۔ باکس پر ٹیپ کر کے ہاتھ سے پیسٹ کریں۔",
  scanNo:"اس براؤزر میں QR اسکین نہیں۔ کوڈ کاپی پیسٹ کر لیں۔",
  scanCam:"کیمرے کی اجازت نہیں ملی۔ کوڈ کاپی پیسٹ کر لیں۔",
  scanOk:"QR پڑھ لیا ✓ اب اپنا جوابی کوڈ بنائیں۔",
  app:"اینڈرائیڈ ایپ", splitApp:"اسپلٹ ایپ پیکیج", aab:"ڈویلپر فائل (.aab)",
  appGuide:"اینڈرائیڈ: فائل محفوظ کریں، کھولیں، اور جب اینڈرائیڈ پوچھے تو براؤزر یا فائلز ایپ کو ”نامعلوم ایپس انسٹال“ کی اجازت دیں۔ آئی فون APK انسٹال نہیں کر سکتا — ایپ اسٹور لنک مانگیں۔ صرف بھروسے کے ذریعے کی ایپس انسٹال کریں؛ یہ صفحہ فائل اسکین نہیں کر سکتا، اس لیے پلے پروٹیکٹ آن رکھیں۔",
  splitGuide:"یہ اسپلٹ پیکیج ہے، ایک ایپ نہیں: اینڈرائیڈ اسے سیدھا انسٹال نہیں کرے گا — اسے اسپلٹ انسٹالر ایپ چاہیے۔ سادہ .apk یا آفیشل اسٹور لنک محفوظ اور آسان ہے۔",
  aabGuide:".aab ڈویلپر اپ لوڈ فارمیٹ ہے۔ یہ کسی فون پر انسٹال نہیں ہوتا — .apk یا اسٹور لنک مانگیں۔",
  bigWarn:"بہت بڑی فائل: یہ اس ٹیب کی میموری میں بنتی ہے، اس لیے ٹیب کھلا رکھیں اور ڈیوائس میں جگہ یقینی بنائیں۔",
  left:"باقی", of:"از"}
};
function w(k){ return (WS[lang]&&WS[lang][k])||WS.en[k]; }
function sleep(ms){ return new Promise(function(r){ setTimeout(r,ms); }); }
function fmtSize(n){
  if(n<1024) return n+" B";
  if(n<1048576) return (n/1024).toFixed(1)+" KB";
  if(n<1073741824) return (n/1048576).toFixed(n<10485760?2:1)+" MB";
  return (n/1073741824).toFixed(2)+" GB";
}
function fmtEta(sec){
  if(!isFinite(sec)||sec<0) return "—";
  if(sec<60) return Math.ceil(sec)+"s";
  if(sec<3600) return Math.floor(sec/60)+"m "+String(Math.ceil(sec%60)).padStart(2,"0")+"s";
  return Math.floor(sec/3600)+"h "+Math.round((sec%3600)/60)+"m";
}
/* rolling speed over the last two seconds, so a pause does not lie */
function meter(){
  var pts=[];
  return function(bytes){
    var now=performance.now();
    pts.push([now,bytes]);
    while(pts.length>2 && now-pts[0][0]>2000) pts.shift();
    var a=pts[0], dt=(now-a[0])/1000;
    return dt>0.15 ? (bytes-a[1])/dt : 0;
  };
}

/* ---------- pairing codes ---------- */
function b64u(bytes){
  var s=""; for(var i=0;i<bytes.length;i+=8192)
    s+=String.fromCharCode.apply(null,bytes.subarray(i,i+8192));
  return btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
}
function unb64u(str){
  str=str.replace(/-/g,"+").replace(/_/g,"/");
  while(str.length%4) str+="=";
  var bin=atob(str), out=new Uint8Array(bin.length);
  for(var i=0;i<bin.length;i++) out[i]=bin.charCodeAt(i);
  return out;
}
async function pipeBytes(bytes,stream){
  var wtr=stream.writable.getWriter(); wtr.write(bytes); wtr.close();
  return new Uint8Array(await new Response(stream.readable).arrayBuffer());
}
/* capped variant for peer/zip-supplied data: a small compressed blob
   must never expand without bound (decompression bomb guard) */
async function pipeBytesCapped(bytes,stream,cap){
  var wtr=stream.writable.getWriter();
  wtr.write(bytes); wtr.close();
  var reader=stream.readable.getReader(), parts=[], total=0;
  for(;;){
    var step=await reader.read();
    if(step.done) break;
    total+=step.value.byteLength;
    if(total>cap){ try{ await reader.cancel(); }catch(e){} throw new Error("too-big"); }
    parts.push(step.value);
  }
  var out=new Uint8Array(total), at=0;
  parts.forEach(function(part){ out.set(part,at); at+=part.byteLength; });
  return out;
}
async function encodeCode(obj){
  var raw=new TextEncoder().encode(JSON.stringify(obj));
  try{
    if(window.CompressionStream){
      var z=await pipeBytes(raw,new CompressionStream("deflate-raw"));
      if(z.length<raw.length) return "WSPSHARE1.z."+b64u(z);
    }
  }catch(e){}
  return "WSPSHARE1.p."+b64u(raw);
}
async function decodeCode(str){
  str=String(str||"").trim().replace(/\s+/g,"");
  if(str.length>200000) throw new Error("bad");
  var m=str.match(/WSPSHARE1\.([zp])\.([A-Za-z0-9_-]+)/);
  if(!m||m[2].length>180000) throw new Error("bad");
  var bytes=unb64u(m[2]);
  if(bytes.length>131072) throw new Error("bad");
  if(m[1]==="z") bytes=await pipeBytesCapped(bytes,new DecompressionStream("deflate-raw"),262144);
  if(bytes.length>262144) throw new Error("bad");
  var obj=JSON.parse(new TextDecoder().decode(bytes));
  if(!obj||typeof obj!=="object"||Array.isArray(obj)) throw new Error("bad");
  if(obj.v!==1||(obj.k!=="offer"&&obj.k!=="answer")) throw new Error("bad");
  if(!isFinite(Number(obj.exp))) throw new Error("bad");
  if(typeof obj.sdp!=="string"||!obj.sdp||obj.sdp.length>131072) throw new Error("bad");
  return {v:1,k:obj.k,exp:Number(obj.exp),sdp:obj.sdp};
}

/* ---------- state ---------- */
var pc=null, dc=null, isOpen=false, expiryTimer=0, seq=0;
var queue=[], sending=false, activeIn=null, replyWaiter=null, textParts={};
var CODE_MS=10*60*1000, CHUNK=64*1024;

function setStatus(kind,text){
  var el=$("wsStatus");
  el.className="wsstatus"+(kind?" "+kind:"");
  $("wsStatusText").textContent=text;
  $("wsDisconnect").hidden=!pc;
}
function connMsg(s){ $("wsConnMsg").textContent=s||""; }
function sendMsg(s){ $("wsSendMsg").textContent=s||""; }
function ctl(obj){ if(dc&&dc.readyState==="open") dc.send(JSON.stringify(obj)); }

function teardown(msg){
  clearInterval(expiryTimer); expiryTimer=0;
  try{ if(dc) dc.close(); }catch(e){}
  try{ if(pc) pc.close(); }catch(e){}
  pc=null; dc=null; isOpen=false; activeIn=null;
  if(replyWaiter){ replyWaiter({t:"closed"}); replyWaiter=null; }
  setStatus("",t("wsNotConnected"));
  if(msg) connMsg(msg);
}
function newPeer(){
  teardown("");
  /* no STUN or TURN on purpose: both devices are on the same router,
     host candidates are enough, and nothing about the pairing leaves
     the local network */
  pc=new RTCPeerConnection({iceServers:[]});
  pc.onconnectionstatechange=function(){
    if(pc&&(pc.connectionState==="failed")) teardown(w("failed"));
    else if(pc&&pc.connectionState==="disconnected"&&isOpen) teardown(w("closed"));
  };
  return pc;
}
function waitIce(p){
  return new Promise(function(resolve){
    if(p.iceGatheringState==="complete") return resolve();
    var done=false;
    function fin(){ if(!done){ done=true; resolve(); } }
    p.addEventListener("icegatheringstatechange",function(){
      if(p.iceGatheringState==="complete") fin();
    });
    setTimeout(fin,5000); /* host candidates arrive fast; never hang */
  });
}
function setupChannel(ch){
  dc=ch; dc.binaryType="arraybuffer";
  dc.bufferedAmountLowThreshold=256*1024;
  dc.onopen=function(){
    isOpen=true; clearInterval(expiryTimer);
    setStatus("on",w("connected")); connMsg("");
    $("wsOfferBox").hidden=true; $("wsJoinBox").hidden=true;
    refreshSendBtn();
  };
  dc.onclose=function(){ if(pc) teardown(w("closed")); };
  dc.onmessage=function(e){
    if(typeof e.data==="string"){
      if(e.data.length>200000) return; /* control messages are small */
      var m; try{ m=JSON.parse(e.data); }catch(err){ return; }
      if(m&&typeof m==="object"&&!Array.isArray(m)) onControl(m);
    }
    else onChunk(e.data);
  };
}
function startExpiry(exp,el){
  clearInterval(expiryTimer);
  function tick(){
    var left=exp-Date.now();
    if(left<=0){ teardown(w("expired")); $("wsOfferBox").hidden=true; return; }
    if(el) el.textContent=w("expiresIn")(Math.floor(left/60000),Math.floor((left%60000)/1000));
  }
  tick(); expiryTimer=setInterval(tick,1000);
}
async function showQr(box,text,hint){
  box.innerHTML="";
  try{
    if(typeof loadQrLib==="function") await loadQrLib();
    if(!window.qrcode) throw new Error("qr");
    qrcode.stringToBytes=qrcode.stringToBytesFuncs["UTF-8"];
    var qr=null;
    for(var type=4;type<=40&&!qr;type++){
      try{ var c=qrcode(type,"L"); c.addData(text,"Byte"); c.make(); qr=c; }catch(e){ qr=null; }
    }
    if(!qr) throw new Error("big");
    box.innerHTML=(hint?'<p class="docres">'+esc(hint)+"</p>":"")
      +'<div class="qrbox" role="img" aria-label="QR code">'
      +qr.createSvgTag({cellSize:6,margin:14,scalable:true})+"</div>";
  }catch(e){
    box.innerHTML='<p class="docres">'+esc(w("qrBig"))+"</p>";
  }
}
async function copyText(text,msgEl){
  try{ await navigator.clipboard.writeText(text); if(msgEl) msgEl.textContent=w("copied"); }
  catch(e){ if(msgEl) msgEl.textContent=w("copyFail"); }
}

/* ---------- connect: create / join / answer ---------- */
$("wsCreate").addEventListener("click",async function(){
  if(!window.RTCPeerConnection){ connMsg(w("noRtc")); return; }
  $("wsJoinBox").hidden=true; connMsg(w("making"));
  try{
    var p=newPeer();
    setupChannel(p.createDataChannel("wifi-share",{ordered:true}));
    await p.setLocalDescription(await p.createOffer());
    await waitIce(p);
    var exp=Date.now()+CODE_MS;
    var code=await encodeCode({v:1,k:"offer",exp:exp,sdp:p.localDescription.sdp});
    $("wsOfferCode").value=code; $("wsAnswerIn").value="";
    $("wsOfferBox").hidden=false;
    setStatus("wait",w("waiting")); connMsg("");
    startExpiry(exp,$("wsExpiry"));
    showQr($("wsOfferQr"),code,w("qrHint"));
  }catch(e){ teardown(w("failed")); }
});
$("wsHave").addEventListener("click",function(){
  $("wsOfferBox").hidden=true; $("wsJoinBox").hidden=false; connMsg("");
});
$("wsMakeAnswer").addEventListener("click",async function(){
  if(!window.RTCPeerConnection){ connMsg(w("noRtc")); return; }
  var obj;
  try{ obj=await decodeCode($("wsOfferIn").value); }catch(e){ connMsg(w("badCode")); return; }
  if(obj.k!=="offer"){ connMsg(w("wrongCode")); return; }
  if(Date.now()>obj.exp){ connMsg(w("expired")); return; }
  connMsg(w("making"));
  try{
    var p=newPeer();
    p.ondatachannel=function(e){ setupChannel(e.channel); };
    await p.setRemoteDescription({type:"offer",sdp:obj.sdp});
    await p.setLocalDescription(await p.createAnswer());
    await waitIce(p);
    var code=await encodeCode({v:1,k:"answer",exp:obj.exp,sdp:p.localDescription.sdp});
    $("wsAnswerCode").value=code; $("wsAnswerBox").hidden=false;
    setStatus("wait",w("waiting")); connMsg("");
    showQr($("wsAnswerQr"),code,w("qrHint"));
  }catch(e){ teardown(w("failed")); }
});
$("wsConnectAnswer").addEventListener("click",async function(){
  if(!pc){ connMsg(w("expired")); return; }
  var obj;
  try{ obj=await decodeCode($("wsAnswerIn").value); }catch(e){ connMsg(w("badCode")); return; }
  if(obj.k!=="answer"){ connMsg(w("wrongCode")); return; }
  if(Date.now()>obj.exp){ teardown(w("expired")); return; }
  try{
    await pc.setRemoteDescription({type:"answer",sdp:obj.sdp});
    connMsg(w("waiting"));
    setTimeout(function(){ if(pc&&!isOpen) teardown(w("failed")); },20000);
  }catch(e){ connMsg(w("badCode")); }
});
$("wsCopyOffer").addEventListener("click",function(){ copyText($("wsOfferCode").value,$("wsConnMsg")); });
$("wsCopyAnswer").addEventListener("click",function(){ copyText($("wsAnswerCode").value,$("wsConnMsg")); });
$("wsDisconnect").addEventListener("click",function(){
  teardown(w("closed")); $("wsOfferBox").hidden=true; $("wsJoinBox").hidden=true;
});

/* QR scan where the browser offers BarcodeDetector; camera stays local */
var scanStream=null, scanTimer=0;
function scanOff(){
  clearInterval(scanTimer); scanTimer=0;
  if(scanStream){ scanStream.getTracks().forEach(function(tr){ tr.stop(); }); scanStream=null; }
  $("wsScanVideo").hidden=true; $("wsScanOff").hidden=true;
}
$("wsScan").addEventListener("click",async function(){
  if(!window.BarcodeDetector||!navigator.mediaDevices){ connMsg(w("scanNo")); return; }
  try{
    scanStream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"},audio:false});
  }catch(e){ connMsg(w("scanCam")); return; }
  var v=$("wsScanVideo"); v.srcObject=scanStream; v.hidden=false; $("wsScanOff").hidden=false;
  var det=new BarcodeDetector({formats:["qr_code"]});
  scanTimer=setInterval(async function(){
    try{
      var codes=await det.detect(v);
      if(codes.length&&/WSPSHARE1\./.test(codes[0].rawValue)){
        $("wsOfferIn").value=codes[0].rawValue.trim(); scanOff(); connMsg(w("scanOk"));
      }
    }catch(e){}
  },350);
});
$("wsScanOff").addEventListener("click",scanOff);

/* ---------- file kinds, previews, app icons ---------- */
function kindOf(name,type){
  var n=String(name).toLowerCase();
  if(/\.apk$/.test(n)) return "apk";
  if(/\.(apks|xapk|apkm)$/.test(n)) return "split";
  if(/\.aab$/.test(n)) return "aab";
  if(/^image\//.test(type||"")||/\.(png|jpe?g|gif|webp|avif|bmp)$/.test(n)) return "image";
  if(/^video\//.test(type||"")||/\.(mp4|mkv|mov|webm|avi)$/.test(n)) return "video";
  return "file";
}
function extOf(name){
  var m=String(name).match(/\.([A-Za-z0-9]{1,5})$/);
  return m?m[1].toUpperCase():"FILE";
}
async function thumbOf(blob,max,quality){
  try{
    var bmp=await createImageBitmap(blob);
    var sc=Math.min(1,max/Math.max(bmp.width,bmp.height));
    var c=document.createElement("canvas");
    c.width=Math.max(1,Math.round(bmp.width*sc)); c.height=Math.max(1,Math.round(bmp.height*sc));
    c.getContext("2d").drawImage(bmp,0,0,c.width,c.height);
    var url=c.toDataURL("image/jpeg",quality||0.72);
    return url.length<44000?url:null; /* one control message, even on Safari */
  }catch(e){ return null; }
}
/* Read the launcher icon straight out of an APK (it is a zip): find the
   central directory, pick the best ic_launcher / icon png, inflate it.
   Any surprise along the way simply means no icon — never an error. */
async function apkIcon(file){
  try{
    var tailLen=Math.min(file.size,66000);
    var tail=new DataView(await file.slice(file.size-tailLen).arrayBuffer());
    var eocd=-1;
    for(var i=tail.byteLength-22;i>=0;i--)
      if(tail.getUint32(i,true)===0x06054b50){ eocd=i; break; }
    if(eocd<0) return null;
    var count=tail.getUint16(eocd+10,true),
        cdSize=tail.getUint32(eocd+12,true),
        cdOff=tail.getUint32(eocd+16,true);
    if(!count||count>10000||cdSize>8388608||cdOff+cdSize>file.size) return null;
    var cdBuf=await file.slice(cdOff,cdOff+cdSize).arrayBuffer();
    var cd=new DataView(cdBuf), bytes=new Uint8Array(cdBuf), best=null, pos=0;
    var rank={"xxxhdpi":5,"xxhdpi":4,"xhdpi":3,"hdpi":2,"mdpi":1};
    for(var n=0;n<count&&pos+46<=cd.byteLength;n++){
      if(cd.getUint32(pos,true)!==0x02014b50) break;
      var method=cd.getUint16(pos+10,true), comp=cd.getUint32(pos+20,true),
          uncomp=cd.getUint32(pos+24,true), nl=cd.getUint16(pos+28,true),
          xl=cd.getUint16(pos+30,true), cl=cd.getUint16(pos+32,true),
          off=cd.getUint32(pos+42,true);
      if(pos+46+nl>cd.byteLength) break;
      var name=new TextDecoder().decode(bytes.subarray(pos+46,pos+46+nl));
      pos+=46+nl+xl+cl;
      if(!/\.png$/i.test(name)||uncomp>524288||uncomp<400||comp>524288||off+30>file.size) continue;
      if(!/(ic_launcher|app_?icon|launcher|icon|logo)/i.test(name)) continue;
      if(/(notification|badge|round.*foreground|foreground|background|monochrome)/i.test(name)) continue;
      var r=0; Object.keys(rank).forEach(function(k){ if(name.indexOf(k)>=0) r=rank[k]; });
      if(/ic_launcher/i.test(name)) r+=10;
      if(!best||r>best.r||(r===best.r&&uncomp>best.uncomp))
        best={r:r,method:method,comp:comp,uncomp:uncomp,off:off};
    }
    if(!best) return null;
    var lh=new DataView(await file.slice(best.off,best.off+30).arrayBuffer());
    if(lh.getUint32(0,true)!==0x04034b50) return null;
    var start=best.off+30+lh.getUint16(26,true)+lh.getUint16(28,true);
    if(start>file.size||start+best.comp>file.size) return null;
    var data=new Uint8Array(await file.slice(start,start+best.comp).arrayBuffer());
    if(best.method===8) data=await pipeBytesCapped(data,new DecompressionStream("deflate-raw"),524288);
    if(data.length>524288) return null;
    else if(best.method!==0) return null;
    return await thumbOf(new Blob([data],{type:"image/png"}),112,0.85);
  }catch(e){ return null; }
}

/* ---------- queue UI ---------- */
function itemEl(kind,name,size,thumb){
  var el=document.createElement("div");
  el.className="wsitem"+((kind==="apk"||kind==="split"||kind==="aab")?" app":"");
  /* a thumbnail can come from the other device, so it is accepted only
     as a strict base64 image data URL and set as a property, never
     interpolated into HTML */
  var safeThumb=(typeof thumb==="string"
    &&/^data:image\/(jpeg|png|webp|gif);base64,[A-Za-z0-9+\/=]+$/.test(thumb)
    &&thumb.length<60000)?thumb:null;
  var tag=kind==="apk"?" · "+w("app"):kind==="split"?" · "+w("splitApp"):kind==="aab"?" · "+w("aab"):"";
  el.innerHTML=(safeThumb?"":'<span class="wic" aria-hidden="true">'+esc(extOf(name))+"</span>")
    +'<div class="wbody"><div class="wname">'+esc(name)+'</div>'
    +'<div class="wmeta"><span class="num">'+fmtSize(size)+"</span>"+esc(tag)
    +(size>800*1048576?" · "+esc(w("bigWarn")):"")+'</div>'
    +'<div class="bar" hidden><i style="width:0%"></i></div>'
    +'<div class="wmeta wstat" role="status"></div></div><div class="wbtns"></div>';
  if(safeThumb){
    var im=document.createElement("img");
    im.className="thumb"; im.alt=""; im.src=safeThumb;
    el.insertBefore(im,el.firstChild);
  }
  return el;
}
function btn(label,cls,fn){
  var b=document.createElement("button");
  b.type="button"; b.className=cls||"ghost"; b.textContent=label;
  b.addEventListener("click",fn); return b;
}
function setProgress(el,frac,text){
  var bar=el.querySelector(".bar");
  bar.hidden=false;
  bar.firstChild.style.width=Math.round(Math.min(1,frac)*100)+"%";
  el.querySelector(".wstat").textContent=text;
}
function refreshSendBtn(){
  $("wsSendAll").hidden=!queue.some(function(q){ return q.state==="queued"; });
}
async function addFiles(files){
  for(var i=0;i<files.length;i++){
    var f=files[i], kind=kindOf(f.name,f.type);
    var thumb=kind==="image"?await thumbOf(f,160):(kind==="apk"?await apkIcon(f):null);
    var q={id:"f"+(++seq)+"-"+Date.now(),file:f,kind:kind,thumb:thumb,
           state:"queued",paused:false,cancelled:false};
    q.el=itemEl(kind,f.name,f.size,thumb);
    q.el.querySelector(".wstat").textContent=w("queued");
    (function(q){
      q.el.querySelector(".wbtns").appendChild(btn(w("remove"),"ghost",function(){
        if(q.state==="sending"||q.state==="asking"){ q.cancelled=true; ctl({t:"cancel",id:q.id}); }
        queue=queue.filter(function(x){ return x!==q; });
        q.el.remove(); refreshSendBtn();
      }));
    })(q);
    queue.push(q); $("wsQueue").appendChild(q.el);
  }
  refreshSendBtn();
  if(files.length&&!isOpen) sendMsg(w("needConn"));
}
var fileInput=$("wsFileInput");
function pick(accept){ fileInput.value=""; fileInput.setAttribute("accept",accept||""); fileInput.click(); }
$("wsPickFiles").addEventListener("click",function(){ pick(""); });
$("wsPickMedia").addEventListener("click",function(){ pick("image/*,video/*"); });
$("wsPickApp").addEventListener("click",function(){ pick(".apk,.apks,.xapk,.apkm,.aab"); });
fileInput.addEventListener("change",function(){ addFiles(Array.from(fileInput.files||[])); });
var drop=$("wsDrop");
["dragenter","dragover"].forEach(function(ev){
  drop.addEventListener(ev,function(e){ e.preventDefault(); drop.classList.add("over"); });
});
["dragleave","drop"].forEach(function(ev){
  drop.addEventListener(ev,function(e){ e.preventDefault(); drop.classList.remove("over"); });
});
drop.addEventListener("drop",function(e){
  if(e.dataTransfer) addFiles(Array.from(e.dataTransfer.files||[]));
});

/* ---------- sending ---------- */
function waitReply(){ return new Promise(function(r){ replyWaiter=r; }); }
async function sendOne(q){
  var f=q.file;
  q.state="asking"; q.paused=false; q.cancelled=false;
  q.el.querySelector(".wstat").textContent=w("asking");
  var btns=q.el.querySelector(".wbtns"); btns.innerHTML="";
  var pauseBtn=btn(w("pause"),"ghost",function(){
    q.paused=!q.paused;
    pauseBtn.textContent=q.paused?w("resume"):w("pause");
    if(q.paused) q.el.querySelector(".wstat").textContent=w("paused");
  });
  btns.appendChild(pauseBtn);
  btns.appendChild(btn(w("cancel"),"ghost",function(){
    q.cancelled=true; ctl({t:"cancel",id:q.id});
    if(replyWaiter){ replyWaiter({t:"cancel",id:q.id}); replyWaiter=null; }
  }));
  ctl({t:"meta",id:q.id,name:f.name,size:f.size,type:f.type||"",kind:q.kind,thumb:q.thumb||null});
  var reply=await waitReply();
  if(reply.t!=="accept"){
    q.state=reply.t==="reject"?"rejected":"cancelled";
    q.el.querySelector(".wstat").textContent=reply.t==="reject"?w("rejected"):w("cancelled");
    btns.innerHTML=""; return;
  }
  q.state="sending";
  var max=(pc&&pc.sctp&&pc.sctp.maxMessageSize)?pc.sctp.maxMessageSize:CHUNK;
  var chunk=Math.min(CHUNK,max), off=0, speed=meter(), lastPaint=0;
  while(off<f.size){
    if(q.cancelled||!isOpen) break;
    while(q.paused&&!q.cancelled&&isOpen) await sleep(200);
    /* backpressure: never let more than about 1 MB wait in the pipe */
    while(dc&&dc.bufferedAmount>1048576&&!q.cancelled){
      await new Promise(function(r){
        var t=setTimeout(r,250);
        dc.addEventListener("bufferedamountlow",function h(){
          dc.removeEventListener("bufferedamountlow",h); clearTimeout(t); r();
        });
      });
    }
    if(q.cancelled||!isOpen||!dc) break;
    var buf=await f.slice(off,Math.min(f.size,off+chunk)).arrayBuffer();
    try{ dc.send(buf); }catch(e){ await sleep(120); continue; }
    off+=buf.byteLength;
    var now=performance.now();
    if(now-lastPaint>150||off>=f.size){
      lastPaint=now;
      var bps=speed(off);
      setProgress(q.el,f.size?off/f.size:1,
        w("sending")+" · "+fmtSize(off)+" "+w("of")+" "+fmtSize(f.size)
        +(bps>0?" · "+(bps/1048576).toFixed(1)+" MB/s · "+fmtEta((f.size-off)/bps)+" "+w("left"):""));
    }
  }
  btns.innerHTML="";
  if(q.cancelled||!isOpen){
    q.state="cancelled"; q.el.querySelector(".wstat").textContent=w("cancelled"); return;
  }
  ctl({t:"done",id:q.id});
  await Promise.race([waitReply(),sleep(15000)]);
  q.state="done";
  setProgress(q.el,1,w("done")+" · "+fmtSize(f.size));
}
$("wsSendAll").addEventListener("click",async function(){
  if(!isOpen){ sendMsg(w("needConn")); return; }
  if(sending) return;
  sending=true; sendMsg("");
  try{
    var next;
    while(isOpen&&(next=queue.filter(function(q){ return q.state==="queued"; })[0]))
      await sendOne(next);
  }finally{ sending=false; refreshSendBtn(); }
});

/* text, clipboard, app links */
$("wsSendText").addEventListener("click",function(){
  if(!isOpen){ sendMsg(w("needConn")); return; }
  var text=$("wsText").value;
  if(!text.trim()){ sendMsg(w("noText")); return; }
  if(text.length>200000){ sendMsg("That text is too long to send safely (200,000 characters max). Send it as a file instead."); return; }
  var id="t"+(++seq), parts=[];
  for(var i=0;i<text.length;i+=10000) parts.push(text.slice(i,i+10000));
  parts.forEach(function(p,i){ ctl({t:"text",id:id,i:i,n:parts.length,text:p}); });
  sendMsg(w("textSent"));
});
$("wsPaste").addEventListener("click",async function(){
  try{ $("wsText").value=await navigator.clipboard.readText(); }
  catch(e){ sendMsg(w("pasteFail")); }
});
function cleanLink(s){
  s=String(s||"").trim();
  if(!s||s.length>2048||/[\s\x00-\x1f\x7f]/.test(s)) return null;
  try{ var u=new URL(s);
    if(u.username||u.password) return null;
    return (u.protocol==="https:"||u.protocol==="http:")?u.href:null;
  }catch(e){ return null; }
}
var MAX_PEER_FILE=1536*1048576; /* received files are held in memory */
function safePeerName(name){
  name=String(name||"file").split(/[\\/]/).pop()
    .replace(/[\x00-\x1f\x7f<>:"|?*]/g,"_")
    .replace(/^[.\s]+/,"").trim().slice(0,180);
  if(!name||/^(con|prn|aux|nul|com[1-9]|lpt[1-9])(\.|$)/i.test(name)) name="shared-file"+(name?("-"+name):"");
  return name;
}
function safePeerType(type){
  type=String(type||"").toLowerCase().split(";")[0].trim();
  if(/^(image\/(png|jpeg|gif|webp|bmp|avif)|video\/|audio\/|text\/plain|application\/(pdf|zip|octet-stream|vnd\.android\.package-archive))/.test(type))
    return type;
  return "application/octet-stream"; /* html/svg/script-like types download inert */
}
$("wsSendLink").addEventListener("click",function(){
  var url=cleanLink($("wsAppLink").value);
  if(!url){ sendMsg(w("badLink")); return; }
  if(!isOpen){ sendMsg(w("needConn")); return; }
  ctl({t:"link",url:url}); sendMsg(w("linkSent"));
});
$("wsLinkQrBtn").addEventListener("click",function(){
  var url=cleanLink($("wsAppLink").value);
  if(!url){ sendMsg(w("badLink")); return; }
  showQr($("wsLinkQr"),url,"");
});

/* ---------- receiving ---------- */
function recvCard(el){
  $("wsRecvEmpty").hidden=true; $("wsReceived").prepend(el); return el;
}
function guideFor(kind){
  return kind==="apk"?w("appGuide"):kind==="split"?w("splitGuide"):kind==="aab"?w("aabGuide"):null;
}
function onMeta(m){
  /* everything here is peer-supplied: coerce and cap it before use */
  m={id:String(m.id||"").slice(0,80),name:safePeerName(m.name),
     size:(isFinite(Number(m.size))&&Number(m.size)>=0)?Math.floor(Number(m.size)):0,
     type:safePeerType(m.type),
     kind:["apk","split","aab","image","video","file"].indexOf(m.kind)>=0?m.kind:"file",
     thumb:typeof m.thumb==="string"&&m.thumb.length<60000?m.thumb:null};
  if(activeIn){ ctl({t:"reject",id:m.id}); return; } /* one incoming file at a time */
  if(m.size>MAX_PEER_FILE){
    ctl({t:"reject",id:m.id});
    var big=recvCard(itemEl(m.kind,m.name,m.size,null));
    big.querySelector(".wstat").textContent="Refused: larger than the 1.5 GB safe receiving limit for this browser tab.";
    return;
  }
  var el=recvCard(itemEl(m.kind,m.name,m.size,m.thumb));
  el.querySelector(".wstat").textContent=w("incoming");
  var guide=guideFor(m.kind);
  if(guide){
    var p=document.createElement("p"); p.className="wguide"; p.textContent=guide;
    el.appendChild(p);
  }
  var btns=el.querySelector(".wbtns");
  var entry={meta:m,el:el,chunks:[],got:0,speed:meter(),lastPaint:0,accepted:false};
  activeIn=entry;
  btns.appendChild(btn(w("accept"),"primary",function(){
    entry.accepted=true; btns.innerHTML="";
    var pauseBtn=btn(w("pause"),"ghost",function(){
      entry.paused=!entry.paused;
      pauseBtn.textContent=entry.paused?w("resume"):w("pause");
      ctl({t:entry.paused?"pause":"resume",id:m.id});
      if(entry.paused) el.querySelector(".wstat").textContent=w("paused");
    });
    btns.appendChild(pauseBtn);
    btns.appendChild(btn(w("cancel"),"ghost",function(){
      ctl({t:"cancel",id:m.id});
      if(activeIn===entry) activeIn=null;
      el.querySelector(".wstat").textContent=w("cancelled"); btns.innerHTML="";
    }));
    el.querySelector(".wstat").textContent=w("receiving")+"…";
    ctl({t:"accept",id:m.id});
  }));
  btns.appendChild(btn(w("reject"),"ghost",function(){
    ctl({t:"reject",id:m.id});
    if(activeIn===entry) activeIn=null;
    el.querySelector(".wstat").textContent=w("rejected"); btns.innerHTML="";
  }));
}
function onChunk(buf){
  var a=activeIn; if(!a||!a.accepted) return;
  if(!buf||typeof buf.byteLength!=="number") return;
  if(a.got+buf.byteLength>a.meta.size||a.got+buf.byteLength>MAX_PEER_FILE){
    ctl({t:"cancel",id:a.meta.id});
    a.el.querySelector(".wstat").textContent="Stopped: the sender sent more data than it declared, so nothing was saved.";
    a.el.querySelector(".wbtns").innerHTML="";
    a.chunks=[]; activeIn=null; return;
  }
  a.chunks.push(buf); a.got+=buf.byteLength;
  var now=performance.now();
  if(now-a.lastPaint>150||a.got>=a.meta.size){
    a.lastPaint=now;
    var bps=a.speed(a.got);
    setProgress(a.el,a.meta.size?a.got/a.meta.size:1,
      w("receiving")+" · "+fmtSize(a.got)+" "+w("of")+" "+fmtSize(a.meta.size)
      +(bps>0?" · "+(bps/1048576).toFixed(1)+" MB/s · "+fmtEta((a.meta.size-a.got)/bps)+" "+w("left"):""));
  }
}
async function onDone(m){
  var a=activeIn; if(!a||a.meta.id!==m.id) return;
  activeIn=null;
  if(a.got!==a.meta.size){
    a.chunks=[];
    a.el.querySelector(".wstat").textContent="Incomplete: received "+fmtSize(a.got)+" of "+fmtSize(a.meta.size)+", so nothing was saved. Ask the sender to try again.";
    a.el.querySelector(".wbtns").innerHTML="";
    return;
  }
  var blob=new Blob(a.chunks,{type:a.meta.type||"application/octet-stream"});
  a.chunks=[];
  setProgress(a.el,1,w("saved")+" · "+fmtSize(blob.size));
  var btns=a.el.querySelector(".wbtns"); btns.innerHTML="";
  btns.appendChild(btn(w("download"),"primary",function(){
    if(typeof saveBlob==="function") saveBlob(blob,a.meta.name);
  }));
  if(a.meta.kind==="image"){
    var img=a.el.querySelector("img.thumb");
    var url=URL.createObjectURL(blob);
    if(img) img.src=url;
    else{
      var i2=document.createElement("img"); i2.className="thumb"; i2.alt=""; i2.src=url;
      a.el.insertBefore(i2,a.el.firstChild);
    }
  }
  ctl({t:"saved",id:m.id});
}
function onText(m){
  var id=String(m.id||"").slice(0,80);
  var n=Math.floor(Number(m.n)), i=Math.floor(Number(m.i));
  if(!id||!isFinite(n)||n<1||n>50||!isFinite(i)||i<0||i>=n) return;
  if(typeof m.text!=="string"||m.text.length>12000) return;
  if(Object.keys(textParts).length>10&&!textParts[id]) return;
  var box=textParts[id]||(textParts[id]={n:n,parts:[],total:0,have:0});
  if(box.n!==n||box.parts[i]!=null) return;
  box.total+=m.text.length;
  if(box.total>200000){ delete textParts[id]; return; }
  box.parts[i]=m.text; box.have++;
  m={id:id};
  if(box.have<box.n) return;
  var text=box.parts.join(""); delete textParts[m.id];
  var el=document.createElement("div"); el.className="wsitem";
  el.innerHTML='<div class="wbody"><div class="wname">'+esc(w("textFrom"))+'</div>'
    +'<div class="wmeta" style="white-space:pre-wrap;color:var(--ink)"></div></div><div class="wbtns"></div>';
  el.querySelector(".wmeta").textContent=text;
  var stat=document.createElement("span"); stat.className="docres";
  el.querySelector(".wbtns").appendChild(btn(w("copyText"),"ghost",function(){ copyText(text,stat); }));
  el.querySelector(".wbtns").appendChild(stat);
  recvCard(el);
}
function onLink(m){
  var url=cleanLink(m.url); if(!url) return;
  var el=document.createElement("div"); el.className="wsitem app";
  el.innerHTML='<div class="wbody"><div class="wname">'+esc(w("linkFrom"))+'</div>'
    +'<div class="wmeta" dir="ltr" style="text-align:start"></div></div><div class="wbtns"></div>';
  el.querySelector(".wmeta").textContent=url;
  try{
    var lu=new URL(url);
    if(lu.protocol!=="https:"||/^(localhost|127\.|10\.|192\.168\.|169\.254\.)/i.test(lu.hostname)){
      var warn=document.createElement("p"); warn.className="wguide";
      warn.textContent="Careful: this link is not HTTPS or points inside a local network. Only open it if you trust the sender.";
      el.appendChild(warn);
    }
  }catch(e){}
  var a=document.createElement("a");
  a.href=url; a.target="_blank"; a.rel="noopener noreferrer";
  a.className="ghost"; a.textContent=w("openLink");
  a.style.textDecoration="none";
  el.querySelector(".wbtns").appendChild(a);
  recvCard(el);
}
function onControl(m){
  if(m.t==="meta") onMeta(m);
  else if(m.t==="done") onDone(m);
  else if(m.t==="text") onText(m);
  else if(m.t==="link") onLink(m);
  else if(m.t==="accept"||m.t==="reject"||m.t==="saved"){
    if(replyWaiter){ var r=replyWaiter; replyWaiter=null; r(m); }
  }
  else if(m.t==="pause"||m.t==="resume"){
    queue.forEach(function(q){ if(q.id===m.id) q.paused=(m.t==="pause"); });
  }
  else if(m.t==="cancel"){
    queue.forEach(function(q){
      if(q.id===m.id&&(q.state==="sending"||q.state==="asking")) q.cancelled=true;
    });
    if(activeIn&&activeIn.meta.id===m.id){
      activeIn.el.querySelector(".wstat").textContent=w("cancelled");
      activeIn.el.querySelector(".wbtns").innerHTML=""; activeIn=null;
    }
    if(replyWaiter){ var r2=replyWaiter; replyWaiter=null; r2(m); }
  }
}
})();

/* Urdu labels above join the page language */
applyLang(lang);
