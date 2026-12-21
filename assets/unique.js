"use strict";
/* The 10 unique tools. All local to this visit: measured results from
   the real test, the Fault Doctor and diaries, plus numbers the user
   types and labels as typed. Nothing is stored after the tab closes,
   nothing is uploaded, and no tool claims a browser can see signal
   strength, a bank server, or what a camera photo means. */
Object.assign(T.ur,{
 navUnique:"10 وائی فائی ٹولز",
 uHead:"10 وائی فائی ٹولز",
 uSub:"سست انٹرنیٹ کے خلاف عدالتی کیس، ایک خراب کمرے کا ریسکیو پلان، امتحان اور دکان کاؤنٹر چیک، مہمان QR کارڈ، راؤٹر لائٹس کی وضاحت، اور ماہانہ سپیڈ پاسپورٹ۔ سب آپ کے اصل ناپے نتائج یا آپ کے لکھے نمبروں سے، صرف اسی وزٹ کے لیے اسی ڈیوائس پر، ٹیب بند کرنے سے پہلے نکال لیں۔ کچھ گھڑا نہیں جاتا۔",
 courtHead:"1 · وائی فائی کورٹ — ثبوت، فیصلہ، سزا",
 courtP:"آپ کے فالٹ ڈاکٹر ٹیسٹ عدالتی ثبوت بنتے ہیں۔ عدالت قصوروار صرف تب نامزد کرتی ہے جب ثبوت مضبوط ہو، اعتماد بھی بتاتی ہے، اور سزا دیتی ہے: اصل حل، یا وہ شکایت جس کا کمپنی کے پاس جواب نہ ہو۔",
 courtBtn:"میرا کیس سنیں", courtDoctorBtn:"پہلے ثبوت جمع کریں",
 courtCopyBtn:"فیصلہ کاپی کریں", courtDlBtn:"کیس فائل ڈاؤن لوڈ کریں",
 rescueHead:"2 · ون روم ریسکیو — خراب کمرے کی بہترین جگہ",
 rescueP:"اسی مسئلے والے کمرے میں تین چار جگہیں ٹیسٹ کریں — میز، بستر، دروازے کے پاس، اونچی شیلف۔ ہر جگہ اصل میں ناپی جاتی ہے، آپ کے کام کے حساب سے درجہ ملتا ہے، اور جیتنے والی جگہ کے ساتھ ریسکیو پلان ملتا ہے۔",
 rescueRunBtn:"اس جگہ کا فوری ٹیسٹ", rescueLastBtn:"آخری مکمل ٹیسٹ لیں", rescueCopyBtn:"ریسکیو پلان کاپی کریں",
 leagueHead:"3 · فیملی سپیڈ چیلنج — گھر کا لیڈر بورڈ",
 leagueP:"ہر کوئی اپنے کمرے یا فون سے ٹیسٹ کرے۔ اس ڈیوائس کے نتائج، دوسرے فون کا چیلنج کوڈ، یا لکھا نمبر شامل کریں — بورڈ ہر نتیجے کا ذریعہ لکھتا ہے، کیونکہ لکھے نمبر مزہ ہیں، ثبوت نہیں۔",
 leagueRunBtn:"اب ٹیسٹ کر کے شامل ہوں", leagueLastBtn:"آخری ٹیسٹ شامل کریں", leagueCodeBtn:"کوڈ شامل کریں",
 leagueTypedBtn:"لکھا شامل کریں", leagueCopyBtn:"لیڈر بورڈ کاپی کریں", leagueCsvBtn:"CSV نکالیں",
 upsHead:"4 · لوڈ شیڈنگ / UPS موڈ — بجلی جانے پر وائی فائی زندہ",
 upsP:"چھوٹا UPS یا پاور بینک راؤٹر کو اصل میں کتنی دیر چلائے گا؟ لیبل کے واٹ اور بیٹری سائز لکھیں — اندازہ کنورژن نقصان شامل کرتا ہے اور یہ لکھا ہے۔ کٹوتی درج کر کے اپنا پیٹرن بنائیں۔",
 upsWattsL:"واٹ (راؤٹر + ONT، عام 12–20)", upsWhL:"بیٹری Wh", upsHoursL:"کٹوتی گھنٹے / دن",
 upsBtn:"بیک اپ نکالیں", upsStartBtn:"بجلی اب گئی", upsBackBtn:"بجلی واپس", upsExportBtn:"کٹوتی لاگ نکالیں",
 cardHead:"5 · مہمان وائی فائی QR کارڈ — چھپنے کے قابل کارڈ",
 cardP:"کاؤنٹر، میز یا مہمان کمرے کے لیے صاف کارڈ: اسکین کریں اور شامل ہوں، پاس ورڈ لکھنے کی ضرورت نہیں۔ یہ اسی ڈیوائس پر بنتا ہے اور پاس ورڈ کہیں نہیں بھیجا جاتا۔ کوڈ میں پاس ورڈ ہوتا ہے، اس لیے ہو سکے تو مہمان نیٹ ورک استعمال کریں۔",
 cardBtn:"میرا کارڈ بنائیں", cardPngBtn:"چھپنے کے قابل PNG ڈاؤن لوڈ کریں",
 examHead:"6 · امتحان / کلاس موڈ — کنکشن ٹکے گا؟",
 examP:"امتحان کا سوال رفتار نہیں — استحکام ہے۔ یہ 20 ناپے سگنل بھیج کر پنگ، لڑکھڑاہٹ اور غائب جواب جانچتا ہے، پھر جمع کرانی فائل کے مقابلے اپ لوڈ دیکھتا ہے۔",
 examMinsL:"منٹ", examFileL:"MB اپ لوڈ", examBtn:"اب استحکام چیک کریں",
 shopHead:"7 · دکان کاؤنٹر موڈ — ادائیگیاں چلیں گی؟",
 shopP:"ایزی پیسہ، جاز کیش، کارڈ مشین اور QR ادائیگی کو رفتار کم چاہیے مگر ڈراپ اور تاخیر پسند نہیں۔ یہ آپ کی لائن کو ٹل کے احساس سے جانچتا ہے۔ ایماندارانہ حد: یہ آپ کی لائن ٹیسٹ کرتا ہے، بینک کا اپنا سرور نہیں۔",
 shopDevicesL:"وائی فائی پر ڈیوائسز", shopBtn:"میرا کاؤنٹر چیک کریں",
 rainHead:"8 · بارش / پیک ڈائری — ثابت کریں کب سست ہوتا ہے",
 rainP:"ہر ٹیسٹ کو اصل حالت سے ٹیگ کریں — بارش، شام کا رش، صبح، لوڈ شیڈنگ — اور ڈائری اوسط کا موازنہ کرتی ہے۔ ”ہر شام مر جاتا ہے“ وہ نمبر بن جاتے ہیں جن کا کمپنی کو جواب دینا پڑے۔",
 rainRunBtn:"اب فوری ٹیسٹ", rainLastBtn:"آخری مکمل ٹیسٹ ٹیگ کریں", rainTypedBtn:"لکھا شامل کریں", rainCsvBtn:"CSV نکالیں",
 lightsHead:"9 · راؤٹر لائٹس گائیڈ — جھپکنے کا مطلب",
 lightsP:"راؤٹر دیکھ کر ہر لائٹ کی حالت چنیں؛ گائیڈ خرابی اور اگلا قدم بتاتی ہے۔ کیمرہ اختیاری ہے اور صرف اسی ڈیوائس پر میگنیفائر — کچھ اپ لوڈ نہیں ہوتا، اور راؤٹر پہچاننے والی AI کا دعویٰ نہیں۔",
 lightsCamBtn:"کیمرہ میگنیفائر کے طور پر", lightsCamOffBtn:"کیمرہ بند", lightsPhotoBtn:"تصویر محفوظ کریں (مقامی)",
 lightPowerL:"پاور لائٹ", lightInternetL:"انٹرنیٹ / WAN / LOS لائٹ", lightWifiL:"وائی فائی لائٹ",
 lightLanL:"LAN / کیبل لائٹ", lightsBtn:"میری لائٹس سمجھائیں",
 passHead:"10 · سپیڈ پاسپورٹ — ماہانہ رپورٹ اور رعایت کا خط",
 passP:"اس وزٹ کے ٹیسٹ، ڈائری اور پرانے لکھے نتائج ایک ماہانہ رپورٹ بنتے ہیں: اوسط، بدترین، ادا کیے پیکج کا فیصد، اور نمبروں کے ساتھ شائستہ رعایت کا خط۔ نکال لیں — ٹیب بند ہونے کے بعد یہ صفحہ کچھ محفوظ نہیں رکھتا۔",
 passAddBtn:"پرانا ٹیسٹ شامل کریں", passBtn:"میرا پاسپورٹ بنائیں",
 passCopyBtn:"خط کاپی کریں", passDlBtn:"رپورٹ ڈاؤن لوڈ کریں", passCsvBtn:"CSV نکالیں"
});

function uBox(title,html){
  return '<div class="verdictbox"><h3>'+esc(title)+"</h3>"+html+"</div>";
}
function uList(items){
  return "<ol>"+items.map(function(x){ return "<li>"+esc(x)+"</li>"; }).join("")+"</ol>";
}
async function uCopy(text,el){
  if(!text){ if(el) el.textContent="Nothing to copy yet — run the tool first."; return; }
  try{ await navigator.clipboard.writeText(text); if(el) el.textContent=lang==="ur"?"کاپی ہو گیا ✓":"Copied ✓"; }
  catch(e){ if(el) el.textContent=text; }
}
function uDownload(name,text,type){
  docDownload(name,new Blob([text],{type:type||"text/plain;charset=utf-8"}));
}
function uCsvCell(v){ v=String(v==null?"":v); if(/^[=+\-@\t\r]/.test(v)) v="'"+v; return '"'+v.replace(/"/g,'""')+'"'; }
function uAvg(xs){ return xs.length?xs.reduce(function(a,b){return a+b;},0)/xs.length:null; }
function uMedian(xs){
  if(!xs.length) return null;
  var s=xs.slice().sort(function(a,b){return a-b;}), m=Math.floor(s.length/2);
  return s.length%2?s[m]:(s[m-1]+s[m])/2;
}
function uMeasuring(el){ el.textContent=lang==="ur"?"ناپ رہا ہے…":"Measuring on your real connection…"; }

/* ================= 1 · WiFi Court ================= */
var courtText="";
$("courtDoctorBtn").addEventListener("click",function(){
  if($("docPanel").hidden) togglePanel("docPanel",$("docOpen"));
  if(window.__wspReveal) window.__wspReveal($("wifi-doctor"));
  $("wifi-doctor").scrollIntoView({behavior:"instant"});
});
$("courtBtn").addEventListener("click",function(){
  if($("courtPlan").value) $("docPlan").value=$("courtPlan").value;
  if($("courtIsp").value.trim()) $("docIsp").value=$("courtIsp").value.trim();
  var out=$("courtOut");
  if(!pts[1]||!pts[2]){
    $("courtActions").hidden=true; courtText="";
    out.innerHTML=uBox("Case adjourned — not enough evidence",
      "<p>A fair verdict needs at least two exhibits: a test beside the router and a test in your usual room. "
      +(historyRows.length?"You have "+historyRows.length+" speed test(s) this visit, but one spot alone cannot say who is guilty. ":"")
      +"Tap <b>Collect evidence first</b>, run points 1 and 2 (a cable point 3 makes the case much stronger), then come back. The court will not guess.</p>");
    return;
  }
  var d=diagnose(); lastDiagnosis=d;
  var main=d.findings[0], L=lang==="ur"?"ur":"en", c=CULPRITS[L][main.k];
  var conf=55+(pts[3]?15:0)+(d.plan?10:0)+(diary.length>=2?10:0)+(historyRows.length>=3?5:0);
  conf=Math.min(95,conf);
  var exhibits=evidenceLines().map(function(e,i){
    return {label:"Exhibit "+"ABC"[i]+" — "+e.name, line:resLine(e.r)};
  });
  diary.forEach(function(x){
    exhibits.push({label:"Diary — "+x.slot, line:fmt(x.down)+" Mbps · "+when(x.time)+(x.manual?" · typed in":" · measured")});
  });
  var guilty=main.k==="healthy"?"Nobody — the connection is acquitted":CULPRITS.en[main.k].t;
  out.innerHTML=uBox("Verdict: "+verdictHeadline(main.k),
    "<p><b>"+esc(main[L])+"</b></p>"
    +"<p>Confidence <b>"+conf+"%</b> — based on "+exhibits.length+" exhibit(s)"
    +(pts[3]?", including a control test":", with no cable/control test yet")
    +(d.plan?", against a "+fmt(d.plan)+" Mbps package":"")+". "
    +(conf<75?"Add a cable test and a morning/evening diary to make this court-proof.":"That is strong enough to send to a provider.")+"</p>"
    +"<p><b>The evidence</b></p><ul>"
    +exhibits.map(function(e){ return "<li><b>"+esc(e.label)+":</b> "+esc(e.line)+"</li>"; }).join("")+"</ul>"
    +(d.findings.length>1?"<p><b>Also in the dock:</b> "+esc(d.findings.slice(1).map(function(x){return CULPRITS[L][x.k].t;}).join("; "))+"</p>":"")
    +"<p><b>The sentence</b></p>"+uList(c.f)
    +"<p><b>"+esc(c.e)+"</b></p>"
    +"<p>Guidance from measured browser tests, not a legal or certified inspection. Typed exhibits are labelled typed.</p>");
  courtText="WiFi Court — case file\n"+when(new Date())+(d.isp?" · "+d.isp:"")
    +(d.plan?" · package "+fmt(d.plan)+" Mbps":"")
    +"\n\nVerdict: "+guilty+"\nConfidence: "+conf+"%\n"+main.en
    +"\n\nEvidence\n"+exhibits.map(function(e){ return "- "+e.label+": "+e.line; }).join("\n")
    +"\n\nSentence (fix steps)\n"+CULPRITS.en[main.k].f.map(function(x,i){ return (i+1)+". "+x; }).join("\n")
    +"\n\n"+CULPRITS.en[main.k].e
    +"\n\nMeasured in the browser against the nearest Cloudflare server · WiFiSpeedPro. Guidance, not a certified inspection.";
  $("courtActions").hidden=false;
});
$("courtCopy").addEventListener("click",function(){ uCopy(courtText,null); this.textContent=lang==="ur"?"کاپی ہو گیا ✓":"Copied ✓"; });
$("courtDl").addEventListener("click",function(){ if(courtText) uDownload("wifi-court-case.txt",courtText); });

/* ================= 2 · One-Room Rescue ================= */
var rescueSpots=[], rescueText="";
function uSpotScore(r,need){
  var cap={study:25,gaming:30,calls:20,tv:50}[need]||25;
  var w={study:[.45,.35,.20],gaming:[.25,.50,.25],calls:[.35,.40,.25],tv:[.75,.15,.10]}[need]||[.45,.35,.20];
  var speed=clamp(r.down/cap,0,1)*100;
  var ping=r.ping==null?50:clamp(100-(r.ping-20)/1.8,0,100);
  var jit=r.jitter==null?60:clamp(100-r.jitter*2.2,0,100);
  return Math.round(speed*w[0]+ping*w[1]+jit*w[2]);
}
function renderRescue(){
  var need=$("rescueNeed").value, room=$("rescueRoom").value.trim()||"this room";
  var sorted=rescueSpots.slice().sort(function(a,b){ return uSpotScore(b.r,need)-uSpotScore(a.r,need); });
  $("rescueList").innerHTML=sorted.map(function(s,i){
    return "<li><span>"+(i+1)+". "+esc(s.name)+(i===0&&sorted.length>1?" · best spot":"")
      +'</span><b class="num">'+fmt(s.r.down)+" Mbps · "+Math.round(s.r.ping||0)+" ms · score "+uSpotScore(s.r,need)+"/100</b></li>";
  }).join("");
  if(sorted.length<2){
    $("rescueOut").innerHTML=sorted.length?uBox("One spot measured","<p>Test at least one more spot in "+esc(room)+" — near the door is usually the honest comparison.</p>"):"";
    rescueText=""; return;
  }
  var best=sorted[0], worst=sorted[sorted.length-1];
  var ratio=best.r.down?worst.r.down/best.r.down:1;
  var steps=[
    "Put the desk, bed or TV as close to “"+best.name+"” as the room allows — it measured "+fmt(best.r.down)+" Mbps at "+Math.round(best.r.ping||0)+" ms.",
    "Raise the router or move it toward this room's door, out of cabinets and away from metal and the TV.",
    need==="gaming"||need==="study" ? "For "+(need==="gaming"?"games":"classes")+", a cable or a mesh node in this room beats any bigger package — delay is the enemy, not headline speed."
      : "Try the 5 GHz band at the best spot and 2.4 GHz at the worst; keep whichever measures faster there.",
    ratio<0.4 ? "The worst corner keeps only "+Math.round(ratio*100)+"% of the best spot — that is a coverage hole. A mesh node halfway to the router is the real fix; a cheap extender in the dead corner only repeats a weak signal."
      : "The room is fairly even, so small moves and a cleaner channel are worth trying before buying hardware.",
    "Retest the same two spots after one change only, so you know what actually helped."
  ];
  $("rescueOut").innerHTML=uBox("Best spot: "+best.name+" ("+uSpotScore(best.r,need)+"/100 for "+need+")",
    "<p>"+esc(worst.name)+" is the dead corner at "+fmt(worst.r.down)+" Mbps. Scores weigh "
    +(need==="tv"?"speed most, because streaming buffers":"ping and wobble heavily, because delay is what you feel")
    +". Quick tests are about 4 seconds, so treat close scores as a tie.</p>"+uList(steps));
  rescueText="One-Room Rescue — "+room+" ("+need+")\n"+when(new Date())+"\n\n"
    +sorted.map(function(s,i){ return (i+1)+". "+s.name+": "+fmt(s.r.down)+" Mbps · "+Math.round(s.r.ping||0)+" ms · score "+uSpotScore(s.r,need)+"/100"; }).join("\n")
    +"\n\nRescue plan\n"+steps.map(function(x,i){ return (i+1)+". "+x; }).join("\n");
}
function rescueAdd(r,source){
  if(!r){ $("rescueMsg").textContent="The test did not finish — try again at the same spot."; return; }
  var name=$("rescueSpot").value.trim()||("Spot "+(rescueSpots.length+1));
  rescueSpots.push({name:name,r:r,source:source});
  $("rescueSpot").value=""; $("rescueMsg").textContent=name+": "+resLine(r);
  renderRescue();
}
$("rescueRun").addEventListener("click",async function(){
  uMeasuring($("rescueMsg")); rescueAdd(await quickDownload(4),"quick test");
});
$("rescueLast").addEventListener("click",function(){
  if(!lastResult){ $("rescueMsg").textContent="Run the full speed test above first."; return; }
  rescueAdd(snap(lastResult),"full test");
});
$("rescueNeed").addEventListener("change",renderRescue);
$("rescueCopy").addEventListener("click",function(){ uCopy(rescueText,$("rescueMsg")); });

/* ================= 3 · Family Speed Challenge ================= */
var league=[];
function leagueSorted(){
  return league.slice().sort(function(a,b){
    return b.down-a.down || (a.ping==null?9999:a.ping)-(b.ping==null?9999:b.ping);
  });
}
function renderLeague(){
  var s=leagueSorted(), medals=["1st","2nd","3rd"];
  $("leagueList").innerHTML=s.map(function(x,i){
    return "<li><span>"+(medals[i]||(i+1)+".")+" "+esc(x.name)+" <small>("+esc(x.source)+")</small></span>"
      +'<b class="num">'+fmt(x.down)+" Mbps"+(x.ping!=null?" · "+Math.round(x.ping)+" ms":"")+"</b></li>";
  }).join("");
  if(s.length>=2){
    var pingWin=s.filter(function(x){return x.ping!=null;}).sort(function(a,b){return a.ping-b.ping;})[0];
    $("leagueMsg").textContent=s[0].name+" leads on speed"
      +(pingWin?"; "+pingWin.name+" has the best ping for games ("+Math.round(pingWin.ping)+" ms)":"")
      +". Same house, different rooms — the gap is usually walls, not the package.";
  }
}
function leagueName(){
  return $("leagueName").value.trim()||("Player "+(league.length+1));
}
function leagueAdd(down,ping,source,time){
  if(!(down>0)){ $("leagueMsg").textContent="That result could not be read."; return; }
  league.push({name:leagueName(),down:down,ping:ping,source:source,time:time||new Date()});
  $("leagueName").value=""; renderLeague();
}
$("leagueRun").addEventListener("click",async function(){
  var name=leagueName();
  var r=await captureTest("unique-tools");
  if(!r){ $("leagueMsg").textContent="The test did not finish."; return; }
  league.push({name:name,down:r.down,ping:r.ping,source:"measured here",time:r.time});
  $("leagueName").value=""; renderLeague();
});
$("leagueAddLast").addEventListener("click",function(){
  if(!lastResult){ $("leagueMsg").textContent="Run the speed test above first."; return; }
  leagueAdd(lastResult.down,lastResult.ping,"measured here",lastResult.time);
});
$("leagueAddCode").addEventListener("click",function(){
  try{
    var f=JSON.parse(atob($("leagueCode").value.trim().replace(/^WSP1\./,"")));
    leagueAdd(f.d,f.p,"challenge code",f.t?new Date(f.t):new Date());
    $("leagueCode").value="";
  }catch(e){ $("leagueMsg").textContent="That code could not be read. Paste the whole WSP1 code."; }
});
$("leagueAddTyped").addEventListener("click",function(){
  var v=parseFloat($("leagueMbps").value), p=parseFloat($("leaguePing").value);
  leagueAdd(v,isFinite(p)?p:null,"typed in");
  $("leagueMbps").value=""; $("leaguePing").value="";
});
$("leagueCopy").addEventListener("click",function(){
  var s=leagueSorted();
  uCopy(s.length?"Family Speed Challenge — "+when(new Date())+"\n"
    +s.map(function(x,i){ return (i+1)+". "+x.name+": "+fmt(x.down)+" Mbps"+(x.ping!=null?" · "+Math.round(x.ping)+" ms":"")+" ("+x.source+")"; }).join("\n")
    +"\nTyped and code results can be edited — fun, not proof. · WiFiSpeedPro":"",$("leagueMsg"));
});
$("leagueCsv").addEventListener("click",function(){
  if(!league.length){ $("leagueMsg").textContent="No players yet."; return; }
  uDownload("family-speed-challenge.csv","rank,name,download_mbps,ping_ms,source,when\n"
    +leagueSorted().map(function(x,i){
      return [i+1,uCsvCell(x.name),x.down.toFixed(2),x.ping!=null?Math.round(x.ping):"",uCsvCell(x.source),uCsvCell(new Date(x.time).toISOString())].join(",");
    }).join("\n"),"text/csv;charset=utf-8");
});

/* ================= 4 · Load-Shedding / UPS ================= */
var upsLog=[], upsOpen=null;
$("upsBtn").addEventListener("click",function(){
  var w=parseFloat($("upsWatts").value), wh=parseFloat($("upsWh").value), cut=parseFloat($("upsHours").value)||0;
  if(!(w>0&&wh>0)){ $("upsOut").innerHTML=uBox("Type the watts and battery size","<p>Watts are printed on the router and ONT adapters. A power bank marked in mAh is roughly Wh = mAh × 3.7 ÷ 1000.</p>"); return; }
  var hours=wh*0.85/w, needWh=cut?w*cut/0.85:0;
  var verdict=!cut?"":hours>=cut*1.25?"Comfortable — this battery should cover your cuts with headroom."
    :hours>=cut?"Just enough on paper. An old battery or a longer cut will drop the WiFi."
    :"Not enough. You need about "+Math.ceil(needWh/10)*10+" Wh for "+fmt(cut)+" hours at "+fmt(w)+" W.";
  $("upsOut").innerHTML=uBox("About "+fmt(hours)+" hours of WiFi",
    "<p>"+fmt(wh)+" Wh × 85% usable ÷ "+fmt(w)+" W = <b>"+fmt(hours)+" hours</b>. "+esc(verdict)+"</p>"
    +uList([
      "A 12V DC mini-UPS made for routers usually lasts longer than a big inverter, because it skips one conversion.",
      "Keep the ONT and router both on the backup — a live router with a dead ONT is WiFi with no internet.",
      "During a cut, drop video to 480p and pause backups: the router sips power either way, but your phone battery is the real limit.",
      "Check the voltage and plug before buying (most routers are 12V, some ONTs are 9V or 5V) — the label decides, not the shopkeeper.",
      "Estimate only: battery age, heat and adapter quality can move this by a third."
    ]));
});
function renderUps(){
  $("upsList").innerHTML=upsLog.map(function(x){
    return "<li><span>Cut "+esc(when(x.start))+"</span><b>"
      +(x.end?"back "+esc(when(x.end))+" · "+Math.round((x.end-x.start)/60000)+" min":"still out")+"</b></li>";
  }).join("");
}
$("upsStart").addEventListener("click",function(){
  if(upsOpen) return;
  upsOpen={start:new Date(),end:null}; upsLog.push(upsOpen); renderUps();
});
$("upsBack").addEventListener("click",function(){
  if(!upsOpen){ upsLog.push({start:new Date(),end:new Date()}); }
  else{ upsOpen.end=new Date(); upsOpen=null; }
  renderUps();
});
$("upsExport").addEventListener("click",function(){
  uDownload("load-shedding-log.csv","cut_start,power_back,minutes\n"+upsLog.map(function(x){
    return [uCsvCell(x.start.toISOString()),x.end?uCsvCell(x.end.toISOString()):"",x.end?Math.round((x.end-x.start)/60000):""].join(",");
  }).join("\n"),"text/csv;charset=utf-8");
});

/* ================= 5 · Guest WiFi QR Card ================= */
var guestCard=null;
$("cardBtn").addEventListener("click",async function(){
  var ssid=$("cardSsid").value.trim(), pass=$("cardPass").value, sec=$("cardSec").value;
  if(["WPA","WEP","nopass"].indexOf(sec)<0) sec="WPA";
  var ssidBytes=0; try{ ssidBytes=new TextEncoder().encode(ssid).length; }catch(e){ ssidBytes=ssid.length; }
  if(!ssid||ssidBytes>32){ $("cardOut").textContent="WiFi names are at most 32 bytes. Check the network name and try again."; return; }
  if(sec==="WPA"&&pass&&!((pass.length>=8&&pass.length<=63)||/^[0-9a-fA-F]{64}$/.test(pass))){
    $("cardOut").textContent="A WPA/WPA2/WPA3 password is 8–63 characters (or a 64-character hex key). This one would not join the network."; return; }
  if(!ssid||(sec!=="nopass"&&!pass)){ $("cardOut").textContent="Enter the WiFi name, and the password unless the network is open."; return; }
  $("cardOut").textContent="Making the card on this device…";
  try{
    await loadQrLib();
    qrcode.stringToBytes=qrcode.stringToBytesFuncs["UTF-8"];
    var payload="WIFI:T:"+sec+";S:"+wifiEscape(ssid)+";"+(sec==="nopass"?"":"P:"+wifiEscape(pass)+";")+";";
    var qr=null;
    for(var type=1;type<=40&&!qr;type++){
      try{ var cand=qrcode(type,"M"); cand.addData(payload,"Byte"); cand.make(); qr=cand; }
      catch(e){ qr=null; }
    }
    if(!qr) throw new Error("qr");
    var svg=qr.createSvgTag({cellSize:8,margin:16,scalable:true});
    guestCard={place:$("cardPlace").value.trim(),welcome:$("cardWelcome").value.trim(),
      ssid:ssid,pass:pass,sec:sec,show:$("cardShow").value==="show",svg:svg};
    $("cardPreview").innerHTML='<div class="guestcard">'
      +(guestCard.place?'<div class="gc-shop">'+esc(guestCard.place)+"</div>":"")
      +"<h4>WiFi</h4>"
      +'<p class="gc-welcome">'+esc(guestCard.welcome||"Scan with your phone camera to join")+"</p>"
      +'<div class="qrbox" role="img" aria-label="Guest WiFi QR code">'+svg+"</div>"
      +'<div class="gc-ssid">'+esc(ssid)+"</div>"
      +(guestCard.show&&sec!=="nopass"?'<div class="gc-pass">'+esc(pass)+"</div>":"")
      +'<p class="gc-note">Please do not share this code outside. · WiFiSpeedPro</p></div>';
    $("cardPng").hidden=false;
    $("cardPass").value="";
    $("cardOut").textContent="Card ready. Download the PNG and print it — A5 or half a page reads best. The password never left this device.";
  }catch(e){ $("cardOut").textContent="The QR maker could not load. Check your connection and try again."; }
});
$("cardPng").addEventListener("click",function(){
  if(!guestCard) return;
  var svg=guestCard.svg.replace("<svg ",'<svg width="820" height="820" ');
  var img=new Image(), url=URL.createObjectURL(new Blob([svg],{type:"image/svg+xml;charset=utf-8"}));
  img.onload=function(){
    var c=document.createElement("canvas"); c.width=1240; c.height=1748;
    var x=c.getContext("2d");
    x.fillStyle="#ffffff"; x.fillRect(0,0,1240,1748);
    x.strokeStyle="#c3d4e4"; x.lineWidth=4; x.strokeRect(36,36,1168,1676);
    x.textAlign="center"; var y=170;
    if(guestCard.place){
      x.fillStyle="#006d91"; x.font="800 44px Manrope, sans-serif";
      x.fillText(guestCard.place.toUpperCase(),620,y); y+=90;
    }
    x.fillStyle="#0a1d30"; x.font="800 120px Manrope, sans-serif"; x.fillText("WiFi",620,y+60); y+=170;
    x.fillStyle="#3d5a72"; x.font="42px Manrope, sans-serif";
    x.fillText(guestCard.welcome||"Scan with your phone camera to join",620,y); y+=60;
    x.drawImage(img,210,y,820,820); y+=900;
    x.fillStyle="#0a1d30"; x.font="800 58px Manrope, sans-serif"; x.fillText(guestCard.ssid,620,y); y+=75;
    if(guestCard.show&&guestCard.sec!=="nopass"){
      x.fillStyle="#3d5a72"; x.font="46px 'IBM Plex Mono', monospace"; x.fillText(guestCard.pass,620,y); y+=70;
    }
    x.fillStyle="#506b81"; x.font="32px Manrope, sans-serif";
    x.fillText("Please do not share this code outside. · WiFiSpeedPro",620,1650);
    URL.revokeObjectURL(url);
    c.toBlob(function(b){ docDownload("guest-wifi-card.png",b); },"image/png");
  };
  img.src=url;
});

/* ================= 6 · Exam / Class Mode ================= */
async function uProbes(count){
  if(running) return null;
  running=true; cancelled=false;
  try{ return await probePings(null,count); }
  catch(e){ return null; }
  finally{ running=false; }
}
$("examBtn").addEventListener("click",async function(){
  var out=$("examOut"); out.innerHTML=uBox("Checking stability…","<p>20 timed probes to the nearest test server.</p>");
  var p=await uProbes(20);
  if(!p){ out.innerHTML=uBox("The check could not finish","<p>The test server could not be reached. That itself is a warning before an exam — check WiFi, VPN and data saver, then try again.</p>"); return; }
  var type=$("examType").value, mins=parseInt($("examMins").value,10)||60, file=parseFloat($("examFile").value)||0;
  var score=100;
  score-=Math.min(45,p.loss*4);
  score-=clamp((p.avg-40)/4,0,25);
  score-=clamp((p.jitter-10)/2,0,20);
  score-=clamp((p.max-200)/25,0,15);
  score=Math.max(0,Math.round(score));
  var verdict=score>=80?"Safe to sit here":score>=60?"Probably fine, with a backup ready":score>=40?"Risky — fix the spot first":"Do not start here";
  var upLine="";
  if(file>0){
    upLine=lastResult&&lastResult.up
      ? "<p>Your "+fmt(file)+" MB file at the measured "+fmt(lastResult.up)+" Mbps upload takes about <b>"+humanTime(file*8/lastResult.up)+"</b> if nothing else is uploading. Submit early anyway.</p>"
      : "<p>Run the full speed test above to time your "+fmt(file)+" MB upload — upload is where exams are lost.</p>";
  }
  out.innerHTML=uBox(verdict+" — stability "+score+"/100",
    "<p>20 probes: ping <b>"+Math.round(p.ping)+" ms</b>, average "+Math.round(p.avg)+" ms, worst "+Math.round(p.max)
    +" ms, wobble "+Math.round(p.jitter)+" ms, missing replies "+Math.round(p.loss)+"%.</p>"+upLine
    +uList([
      "Sit in the spot you just tested, not a new one, and keep the router in sight if you can.",
      "Ask the house for "+mins+" quiet minutes: no 4K, no game downloads, no cloud backup.",
      type==="exam" ? "Keep mobile data charged and ready as the second connection, and photograph every answer page before submitting."
        : "Join five minutes early and keep the class link plus mobile data ready if WiFi drops.",
      "Plug the laptop in. Load-shedding plus a flat battery ends more exams than slow WiFi.",
      "One check is a snapshot — retest at the same time of day as the real "+type+"."
    ]));
});

/* ================= 7 · Shop Counter Mode ================= */
$("shopBtn").addEventListener("click",async function(){
  var out=$("shopOut"); out.innerHTML=uBox("Checking the counter…","<p>12 timed probes, the way a till feels the line.</p>");
  var p=await uProbes(12);
  if(!p){ out.innerHTML=uBox("Counter not ready","<p>The test server could not be reached from this connection. Check the router lights below and switch payments to mobile data until the line answers.</p>"); return; }
  var type=$("shopType").value, devices=parseInt($("shopDevices").value,10)||1, backup=$("shopBackup").value==="yes";
  var need={wallet:2,card:2,qr:2,pos:15}[type]||2;
  var down=lastResult?lastResult.down:null;
  var problems=[];
  if(p.loss>0) problems.push(Math.round(p.loss)+"% of probes never came back — that is a payment spinning at the till");
  if(p.avg>150) problems.push("average delay "+Math.round(p.avg)+" ms is high for card and wallet approvals");
  if(p.jitter>40) problems.push("delay wobbles by "+Math.round(p.jitter)+" ms, so approvals will feel random");
  if(down!=null&&down<need) problems.push("measured "+fmt(down)+" Mbps is under the ~"+need+" Mbps this setup wants");
  if(devices>12&&type!=="pos") problems.push(devices+" devices share the till WiFi — customers streaming can starve the counter");
  var ready=!problems.length;
  out.innerHTML=uBox(ready?"Counter ready for payments":"Counter at risk",
    "<p>12 probes: ping <b>"+Math.round(p.ping)+" ms</b>, average "+Math.round(p.avg)+" ms, worst "+Math.round(p.max)
    +" ms, missing "+Math.round(p.loss)+"%"+(down!=null?", last full test "+fmt(down)+" Mbps":", no full speed test yet")+".</p>"
    +(problems.length?"<p><b>What will hurt:</b></p>"+uList(problems):"<p>Payments need little speed and this line answers cleanly right now.</p>")
    +uList([
      "Put the till, card machine and cameras on their own WiFi name; customers get the guest network and a speed limit if the router offers one.",
      "Cable the POS if you can — one cable removes most counter drops forever.",
      backup ? "Keep the mobile-data backup SIM charged and test the switch once a month, before a queue teaches you."
             : "No mobile backup is the biggest shop risk here. A small data SIM costs less than one lost evening.",
      "This tested your line to the nearest Cloudflare server, not Easypaisa, JazzCash or your bank — their own outages still happen."
    ]));
});

/* ================= 8 · Rain / Peak Diary ================= */
var rainEntries=[];
var RAIN_LABELS={normal:"Normal",morning:"Morning",evening:"Evening peak",rain:"Rain",storm:"Storm / wind",shed:"Load-shedding (UPS)"};
function renderRain(){
  $("rainList").innerHTML=rainEntries.map(function(x){
    return "<li><span>"+esc(RAIN_LABELS[x.cond]||x.cond)+" · "+esc(when(x.time))+" <small>("+esc(x.source)+')</small></span><b class="num">'
      +fmt(x.down)+" Mbps"+(x.ping!=null?" · "+Math.round(x.ping)+" ms":"")+"</b></li>";
  }).join("");
  var by={};
  rainEntries.forEach(function(x){ (by[x.cond]=by[x.cond]||[]).push(x.down); });
  var lines=Object.keys(by).map(function(k){
    return RAIN_LABELS[k]+": average "+fmt(uAvg(by[k]))+" Mbps ("+by[k].length+" test"+(by[k].length>1?"s":"")+")";
  });
  var notes=[];
  function compare(a,b,label){
    if(by[a]&&by[b]){
      var x=uAvg(by[a]), y=uAvg(by[b]);
      notes.push(y<x*0.7 ? label+" keeps only "+Math.round(y/x*100)+"% of the "+RAIN_LABELS[a].toLowerCase()+" average ("+fmt(y)+" of "+fmt(x)+" Mbps) — a real pattern, worth sending to your provider."
        : label+" is close to "+RAIN_LABELS[a].toLowerCase()+" ("+fmt(y)+" of "+fmt(x)+" Mbps) — not the main culprit.");
    }
  }
  compare("morning","evening","Evening peak");
  compare("normal","rain","Rain");
  compare("normal","storm","Storm");
  compare("normal","shed","Load-shedding");
  $("rainOut").innerHTML=rainEntries.length?uBox("Diary averages",
    uList(lines)+(notes.length?notes.map(function(n){return "<p><b>"+esc(n)+"</b></p>";}).join("")
      :"<p>Add a normal or morning test plus the bad condition to compare fairly. Same spot every time.</p>")):"";
}
function rainAdd(down,ping,source,time){
  if(!(down>0)){ $("rainMsg").textContent="That test did not finish."; return; }
  rainEntries.push({cond:$("rainCond").value,down:down,ping:ping,source:source,time:time||new Date()});
  $("rainMsg").textContent=""; renderRain();
}
$("rainRun").addEventListener("click",async function(){
  uMeasuring($("rainMsg"));
  var r=await quickDownload(4);
  if(r) rainAdd(r.down,r.ping,"quick test",r.time); else $("rainMsg").textContent="The quick test did not finish.";
});
$("rainLast").addEventListener("click",function(){
  if(!lastResult){ $("rainMsg").textContent="Run the full speed test above first."; return; }
  rainAdd(lastResult.down,lastResult.ping,"full test",lastResult.time);
});
$("rainAddTyped").addEventListener("click",function(){
  rainAdd(parseFloat($("rainManual").value),null,"typed in"); $("rainManual").value="";
});
$("rainCsv").addEventListener("click",function(){
  if(!rainEntries.length){ $("rainMsg").textContent="No diary entries yet."; return; }
  uDownload("rain-peak-diary.csv","condition,download_mbps,ping_ms,source,when\n"
    +rainEntries.map(function(x){
      return [x.cond,x.down.toFixed(2),x.ping!=null?Math.round(x.ping):"",uCsvCell(x.source),uCsvCell(new Date(x.time).toISOString())].join(",");
    }).join("\n"),"text/csv;charset=utf-8");
});

/* ================= 9 · Router Lights Guide ================= */
var lightsStream=null;
$("lightsCam").addEventListener("click",async function(){
  try{
    lightsStream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"},audio:false});
    var v=$("lightsVideo"); v.srcObject=lightsStream; v.hidden=false;
    $("lightsCamOff").hidden=false; $("lightsPhoto").hidden=false;
  }catch(e){
    $("lightsOut").innerHTML=uBox("Camera not available","<p>No problem — the guide works by eye. Pick what each light is doing below.</p>");
  }
});
function lightsStop(){
  if(lightsStream) lightsStream.getTracks().forEach(function(t){ t.stop(); });
  lightsStream=null; $("lightsVideo").hidden=true;
  $("lightsCamOff").hidden=true; $("lightsPhoto").hidden=true;
}
$("lightsCamOff").addEventListener("click",lightsStop);
$("lightsPhoto").addEventListener("click",function(){
  var v=$("lightsVideo"); if(!v.videoWidth) return;
  var c=document.createElement("canvas"); c.width=v.videoWidth; c.height=v.videoHeight;
  c.getContext("2d").drawImage(v,0,0);
  c.toBlob(function(b){ docDownload("router-lights.jpg",b); },"image/jpeg",.92);
});
$("lightsBtn").addEventListener("click",function(){
  var p=$("lightPower").value, n=$("lightInternet").value, w=$("lightWifi").value, l=$("lightLan").value;
  var title, steps;
  if(p==="off"){
    title="No power reaches the router";
    steps=["Try another socket and check the adapter cable and the router's own power button.",
      "If a UPS is in the path, test once without it.",
      "A dead adapter is common and cheap — match the voltage and plug from the label exactly.",
      "Still dark with a known-good adapter means the router itself has failed."];
  }else if(p==="red"||p==="blink"){
    title="The router is stuck starting up";
    steps=["Wait three full minutes — some routers boot slowly after a cut.",
      "Unplug power for 30 seconds, plug in once, and do not keep restarting it.",
      "If it never settles, the adapter may be weak or the firmware hurt by a power cut. Try the correct adapter first.",
      "Factory reset is the last step and erases your settings — ask your provider for the login details before you press it."];
  }else if(n==="red"){
    title="Red internet / LOS — the line is down outside your WiFi";
    steps=["On fiber, a red LOS light usually means no light signal: check the thin fiber cable is fully clicked in and not bent sharply or trapped in a door.",
      "Restart the ONT and router once, in that order, waiting two minutes between.",
      "Still red is a provider fault — a cut, a street box, or their end. No setting in your house fixes it.",
      "Call the provider, say “red LOS”, and take a complaint number. Send the local photo if they ask."];
  }else if(n==="off"){
    title="Router is on, but no internet reaches it";
    steps=["Check the WAN/internet cable between ONT, wall socket and router — both ends clicked in, no damaged plug.",
      "Restart ONT first, wait two minutes, then the router.",
      "If the ONT itself has a red light, treat it as a line fault and call the provider.",
      "A cable that works in a laptop but not the router points at the router's WAN port."];
  }else if(n==="blink"){
    title="The line is trying to sync";
    steps=["Give it three minutes after any restart or power cut.",
      "Blinking forever on DSL often means a noisy line or wrong splitter; on fiber, a weak signal.",
      "Note the time it happens — every evening or in rain is evidence for the Rain / Peak Diary above.",
      "If it never goes steady, the provider must check the line."];
  }else if(w==="off"){
    title="Internet is fine — the WiFi radio is off";
    steps=["Look for a physical WiFi/WLAN button on the router; it gets pressed by cleaning more often than anyone admits.",
      "With a cable or the router app, check WiFi is enabled and not on a night schedule.",
      "Restart once. A WiFi light that never returns while cable internet works means a failed radio."];
  }else if(l==="off"){
    title="The cable side is not linking";
    steps=["Reseat both plugs until they click, then try another LAN port.",
      "Try a known-good cable — flat and damaged cables fail quietly.",
      "If one device never links on any port, suspect that device's port or driver, not the router."];
  }else if(p==="green"&&n==="green"&&(w==="green"||w==="unknown")){
    title="Lights look healthy — the fault is speed, not connection";
    steps=["The line is up. Slow now means coverage, channel, package, device or peak-hour rush.",
      "Run the Fault Doctor above: beside the router, then your room. That comparison names the culprit.",
      "Blinking WiFi/LAN lights during use are normal — that is traffic, not an error."];
  }else{
    title="Not enough to name it yet";
    steps=["Read the tiny labels under the lights — Power, LOS/Internet, WiFi — and pick each one again. The camera magnifier helps.",
      "Red anywhere is the important one. Off where a light should be is second.",
      "When in doubt, photograph the lights locally and send that photo to your provider with the time."];
  }
  $("lightsOut").innerHTML=uBox(title,
    "<p>Power: "+esc(p)+" · Internet/LOS: "+esc(n)+" · WiFi: "+esc(w)+" · LAN: "+esc(l)
    +". You read the lights; this guide only explains the pattern — light names and colours vary a little by brand.</p>"+uList(steps));
});

/* ================= 10 · Speed Passport ================= */
var passTyped=[], passReport="", passRows=[];
$("passAdd").addEventListener("click",function(){
  var v=parseFloat($("passMbps").value), p=parseFloat($("passPing").value);
  if(!(v>0)){ $("passMsg").textContent="Type the older test's Mbps."; return; }
  var d=$("passDate").value?new Date($("passDate").value+"T12:00:00"):new Date();
  passTyped.push({down:v,ping:isFinite(p)?p:null,up:null,time:d,source:"typed older test"});
  $("passMbps").value=""; $("passPing").value="";
  $("passMsg").textContent=passTyped.length+" older test(s) added. Now make the passport.";
});
function passportRows(){
  var rows=[], seen={};
  function add(down,up,ping,time,source){
    if(!(down>0)) return;
    var key=new Date(time).toISOString().slice(0,16)+"|"+down.toFixed(2);
    if(seen[key]) return; seen[key]=1;
    rows.push({down:down,up:up,ping:ping,time:new Date(time),source:source});
  }
  historyRows.forEach(function(r){ add(r.down,r.up,r.ping,r.time,"measured full test"); });
  diary.forEach(function(d){ add(d.down,d.up,d.ping,d.time,"peak diary"+(d.manual?" (typed)":"")); });
  rainEntries.forEach(function(x){ add(x.down,null,x.ping,x.time,(RAIN_LABELS[x.cond]||x.cond)+" diary ("+x.source+")"); });
  passTyped.forEach(function(x){ add(x.down,x.up,x.ping,x.time,x.source); });
  return rows.sort(function(a,b){ return a.time-b.time; });
}
$("passBtn").addEventListener("click",function(){
  passRows=passportRows();
  var out=$("passOut");
  if(!passRows.length){
    out.innerHTML=uBox("No tests in the passport yet","<p>Run the speed test above, add diary entries, or type an older result with its date. A month of honest entries beats one angry screenshot.</p>");
    $("passLetterBox").hidden=true; return;
  }
  var plan=parseFloat($("passPlan").value)||null, bill=parseFloat($("passBill").value)||null;
  var isp=$("passIsp").value.trim();
  var downs=passRows.map(function(r){return r.down;});
  var avg=uAvg(downs), med=uMedian(downs), best=Math.max.apply(null,downs), worst=Math.min.apply(null,downs);
  var below=plan?passRows.filter(function(r){return r.down<plan*0.7;}).length:0;
  var pct=plan?Math.round(avg/plan*100):null;
  var credit=(plan&&bill&&avg<plan)?Math.round(bill*(1-avg/plan)):0;
  var span=when(passRows[0].time)+" → "+when(passRows[passRows.length-1].time);
  out.innerHTML=uBox("Speed Passport — "+passRows.length+" test"+(passRows.length>1?"s":""),
    "<p>"+esc(span)+(isp?" · "+esc(isp):"")+"</p>"
    +"<ul>"
    +"<li>Average <b>"+fmt(avg)+" Mbps</b> · median "+fmt(med)+" · best "+fmt(best)+" · worst "+fmt(worst)+"</li>"
    +(plan?"<li>Package "+fmt(plan)+" Mbps — average is <b>"+pct+"%</b> of what you pay for; "+below+" of "+passRows.length+" tests were under 70%.</li>":"")
    +(bill&&avg?"<li>Bill Rs "+fmt(bill)+" — about Rs "+fmt(bill/avg)+" per real average Mbps"+(plan?" (Rs "+fmt(bill/plan)+" per promised Mbps)":"")+".</li>":"")
    +(credit?"<li>Shortfall value, by simple proportion: about <b>Rs "+credit+"</b> this month. A fair ask, not a legal entitlement — packages are sold as “up to”.</li>":"")
    +"</ul>"
    +"<p>"+(passRows.length<5?"Five or more tests at different times make this much harder to argue with.":"A solid set. Same-spot tests at different times are the strongest evidence.")
    +" Duplicate tags of the same test were counted once; typed entries stay labelled.</p>");
  var ev=passRows.map(function(r){
    return "- "+when(r.time)+": "+fmt(r.down)+" Mbps"+(r.up!=null?" / "+fmt(r.up)+" up":"")
      +(r.ping!=null?" / "+Math.round(r.ping)+" ms":"")+" ("+r.source+")";
  }).join("\n");
  var code=$("passLetterLang").value, letter;
  if(code==="ur"){
    letter="محترم "+(isp||"انٹرنیٹ کمپنی")+" سپورٹ ٹیم،\n\nمیں اپنی لائن کی ماہانہ کارکردگی پر نظرثانی اور رعایت کی درخواست کرتا ہوں۔"
      +(plan?" میرا پیکج "+fmt(plan)+" Mbps ہے، مگر "+passRows.length+" ٹیسٹوں کی اوسط "+fmt(avg)+" Mbps رہی ("+pct+"٪)، اور "+below+" ٹیسٹ 70٪ سے نیچے رہے۔":"")
      +(bill?" میرا ماہانہ بل Rs "+fmt(bill)+" ہے۔":"")
      +(credit?" سادہ تناسب سے کمی کی قدر تقریباً Rs "+credit+" بنتی ہے۔":"")
      +"\n\nناپا ہوا ریکارڈ:\n"+ev
      +"\n\nبراہ کرم لائن چیک کریں، شکایت نمبر دیں، اور اس مہینے کے بل میں مناسب رعایت یا پیکج ایڈجسٹمنٹ کریں۔ اگر رفتار پیکج کے قریب نہیں آ سکتی تو براہ کرم وجہ لکھ کر بتائیں۔\n\nنام: \nاکاؤنٹ / فون نمبر: \nشہر: \nتاریخ: "+when(new Date());
  }else{
    letter="Dear "+(isp||"internet provider")+" support team,\n\nI am asking for a review of my line's monthly performance and a bill adjustment."
      +(plan?" My package is "+fmt(plan)+" Mbps, but across "+passRows.length+" tests the average was "+fmt(avg)+" Mbps ("+pct+"% of the package), and "+below+" test(s) were under 70%.":"")
      +(bill?" My monthly bill is Rs "+fmt(bill)+".":"")
      +(credit?" By simple proportion the shortfall is worth about Rs "+credit+" this month.":"")
      +"\n\nMeasured record (browser tests against the nearest Cloudflare server; typed entries labelled):\n"+ev
      +"\n\nPlease check the line, give me a complaint number, and apply a fair discount or package adjustment for this month. If the line cannot come close to the package, please say why in writing.\n\nName: \nAccount / phone: \nCity: \nDate: "+when(new Date());
  }
  var ta=$("passLetter");
  ta.value=letter;
  ta.style.direction=code==="ur"?"rtl":"ltr";
  ta.style.fontFamily=code==="ur"?'\"Noto Nastaliq Urdu\",serif':"";
  $("passLetterBox").hidden=false;
  passReport="Speed Passport — monthly report\n"+span+(isp?" · "+isp:"")
    +"\nTests: "+passRows.length+" · average "+fmt(avg)+" Mbps · median "+fmt(med)+" · best "+fmt(best)+" · worst "+fmt(worst)
    +(plan?"\nPackage: "+fmt(plan)+" Mbps · average "+pct+"% · "+below+" under 70%":"")
    +(bill?"\nBill: Rs "+fmt(bill)+(credit?" · shortfall value about Rs "+credit:""):"")
    +"\n\nRecord\n"+ev+"\n\nDiscount letter\n"+letter
    +"\n\nLocal report from this visit · WiFiSpeedPro. Nothing was stored by the page.";
});
$("passCopy").addEventListener("click",function(){ uCopy($("passLetter").value,$("passMsg")); });
$("passDl").addEventListener("click",function(){ if(passReport) uDownload("speed-passport.txt",passReport); });
$("passCsv").addEventListener("click",function(){
  if(!passRows.length) passRows=passportRows();
  uDownload("speed-passport.csv","when,download_mbps,upload_mbps,ping_ms,source\n"
    +passRows.map(function(r){
      return [uCsvCell(new Date(r.time).toISOString()),r.down.toFixed(2),r.up!=null?r.up.toFixed(2):"",
        r.ping!=null?Math.round(r.ping):"",uCsvCell(r.source)].join(",");
    }).join("\n"),"text/csv;charset=utf-8");
});

/* Urdu labels above join the page language */
applyLang(lang);
