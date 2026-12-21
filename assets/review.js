/* Connection checks. Everything here runs in the browser
   from the visitor's own measured result. Network calls happen only
   on a tap: the Cloudflare test endpoint (TTFB, status, handoff pings)
   and Cloudflare DNS-over-HTTPS for the domain the visitor types.
   No cookies, no tracking, nothing stored. */
"use strict";
(function(){
function el(id){ return document.getElementById(id); }
function esc2(s){ return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];}); }
function needTest(out){ out.textContent="Run the speed test first — this works from your real measured result, not a guess."; }

/* ---- history graph ---- */
window.__reviewAfterHistory=function(){
  var c=el("histGraph"), note=el("histGraphNote");
  if(!c) return;
  var rows=(typeof historyRows!=="undefined"?historyRows:[]).slice().reverse();
  if(rows.length<2){ c.hidden=true; if(note) note.textContent=rows.length?"One more test and a graph of your tests this visit appears here.":""; return; }
  c.hidden=false;
  var dpr=window.devicePixelRatio||1, w=c.clientWidth||600, h=150;
  c.width=Math.round(w*dpr); c.height=Math.round(h*dpr);
  var x=c.getContext("2d"); x.setTransform(dpr,0,0,dpr,0,0); x.clearRect(0,0,w,h);
  var max=Math.max.apply(null,rows.map(function(r){return r.down;}))*1.15||1;
  var cs=getComputedStyle(document.documentElement);
  x.strokeStyle=cs.getPropertyValue("--graph-grid"); x.lineWidth=1;
  [0.25,0.5,0.75].forEach(function(f){ x.beginPath(); x.moveTo(34,h*f); x.lineTo(w-8,h*f); x.stroke(); });
  x.fillStyle=cs.getPropertyValue("--faint"); x.font="11px Manrope,sans-serif";
  x.fillText(Math.round(max)+"",2,14); x.fillText("Mbps",2,h-4);
  function px(i){ return 38+(w-52)*(rows.length===1?0.5:i/(rows.length-1)); }
  function py(v){ return h-14-(h-30)*(v/max); }
  x.strokeStyle=cs.getPropertyValue("--teal"); x.lineWidth=2.5; x.beginPath();
  rows.forEach(function(r,i){ i?x.lineTo(px(i),py(r.down)):x.moveTo(px(i),py(r.down)); });
  x.stroke();
  rows.forEach(function(r,i){
    x.fillStyle=cs.getPropertyValue("--teal");
    x.beginPath(); x.arc(px(i),py(r.down),4,0,7); x.fill();
    x.fillStyle=cs.getPropertyValue("--muted");
    x.fillText(fmt(r.down),px(i)-12,py(r.down)-9);
  });
  if(note) note.textContent=rows.length+" tests this visit, oldest to newest. History lives only in this tab.";
};

/* ---- burst vs sustained ---- */
function burstVerdict(r){
  var per=r&&r.downStats&&r.downStats.perSec;
  if(!per||per.length<4) return null;
  var early=per.slice(1,3), late=per.slice(3);
  if(!late.length) late=per.slice(-1);
  var avg=function(a){ return a.reduce(function(s,v){return s+v;},0)/a.length; };
  var e=avg(early), l=avg(late);
  return {early:e,late:l,drop:e?Math.round((e-l)/e*100):0,per:per};
}
el("burstBtn").addEventListener("click",function(){
  var out=el("burstOut");
  if(!lastResult) return needTest(out);
  var b=burstVerdict(lastResult);
  if(!b){ out.textContent="This test was too short for a burst fingerprint. Run the full test, not data saver."; return; }
  var msg=b.drop>25
    ? "Warning: speed fell "+b.drop+"% after the first seconds ("+fmt(b.early)+" Mbps early, "+fmt(b.late)+" Mbps sustained). That is the shape of burst-then-throttle, but a busy house or WiFi can draw the same shape — repeat beside the router at a quiet time, and take both results to the Fault Doctor before accusing your provider."
    : "No throttling shape in this test: "+fmt(b.early)+" Mbps early, "+fmt(b.late)+" Mbps sustained ("+(b.drop>0?b.drop+"% lower":Math.abs(b.drop)+"% higher")+" later). A drop over 25% after about 2.5 seconds would be flagged.";
  out.textContent=msg+" Per second: "+b.per.map(function(v){return fmt(v);}).join(" · ")+" Mbps.";
});

/* ---- app emulation estimates ---- */
el("appEmuBtn").addEventListener("click",function(){
  var out=el("appEmuOut"), r=lastResult;
  if(!r) return needTest(out);
  var jitter=r.jitter||0, loss=r.loss||0;
  var loaded=r.loaded!=null?r.loaded:r.ping;
  /* transparent estimate: frames are at risk when jitter approaches a
     16.7ms frame, loss adds directly, and high loaded latency adds
     input delay rather than dropped frames */
  var dropped=Math.min(60,Math.round(loss*2+Math.max(0,jitter-8)*0.7+Math.max(0,loaded-120)*0.05));
  var freeze=(r.ping>150||jitter>35||loss>3||r.down<2)?"high":(r.ping>90||jitter>18||loss>1||r.down<5)?"medium":"low";
  out.innerHTML="<b>Cloud gaming:</b> estimated dropped or late frames about <b>"+dropped+"%</b> at 60 fps, input delay roughly "+Math.round(loaded/2+16)+" ms. "
    +(dropped<=3?"That should feel smooth.":dropped<=10?"Playable, with visible hitches in fast scenes.":"Expect stutter — cable, 5 GHz nearby and QoS help most.")
    +"<br><b>Zoom / Teams:</b> freeze risk <b>"+freeze+"</b> from ping "+Math.round(r.ping)+" ms, jitter "+Math.round(jitter)+" ms, loss estimate "+(r.loss==null?"not measured":loss.toFixed(1)+"%")+". "
    +"Estimates from one measured test, not the real apps.";
});

/* ---- edge TTFB ---- */
el("ttfbBtn").addEventListener("click",async function(){
  var out=el("ttfbOut"); out.textContent="Measuring…";
  var times=[];
  try{
    for(var i=0;i<5;i++){
      var t0=performance.now();
      var r=await fetch(BASE+"__down?bytes=0&r=ttfb"+Date.now()+i,{cache:"no-store"});
      await r.arrayBuffer();
      if(!r.ok) throw new Error("network");
      times.push(performance.now()-t0);
    }
    times.sort(function(a,b){return a-b;});
    var med=Math.round(times[2]);
    out.textContent="Nearest edge answered in "+med+" ms (median of 5 tiny requests, fastest "+Math.round(times[0])+" ms) via "+serverName+". "
      +(med<60?"Websites and AI chats should start answering quickly.":med<150?"A small pause before pages and replies start.":"That first pause is noticeable — distance, WiFi or a VPN are the usual reasons.")
      +" This measures the edge and your line, not any AI model.";
  }catch(e){ out.textContent="The edge could not be reached from this connection. Check WiFi, VPN and data saver, then try again."; }
});

/* ---- handoff monitor ---- */
var handoffOn=false, handoffTimer=null;
el("handoffBtn").addEventListener("click",function(){
  var out=el("handoffOut"), btn=this;
  if(handoffOn){
    handoffOn=false; clearInterval(handoffTimer); btn.textContent="Start handoff monitor";
    out.textContent+=" Monitor stopped."; return;
  }
  handoffOn=true; btn.textContent="Stop handoff monitor";
  var lastOk=Date.now(), gaps=[], worst=0, count=0;
  out.textContent="Monitoring — now turn WiFi off, or walk out of range, and watch the gap.";
  handoffTimer=setInterval(async function(){
    if(!handoffOn) return;
    try{
      var ms=await pingOnce();
      var gap=Date.now()-lastOk; lastOk=Date.now(); count++;
      if(gap>2500&&count>1){ gaps.push(Math.round(gap/100)/10); worst=Math.max(worst,gap); }
      out.textContent="Online · ping "+Math.round(ms)+" ms · checks "+count
        +(gaps.length?" · handoff gaps: "+gaps.join("s, ")+"s (worst "+(Math.round(worst/100)/10)+"s)":" · no gap over 2.5s yet")
        +". The browser cannot reliably name the new network, so the gap is the measured part.";
    }catch(e){
      out.textContent="No answer — switching or offline for "+Math.round((Date.now()-lastOk)/100)/10+"s…";
    }
  },1000);
});

/* ---- LAN vs ISP ---- */
el("lanIspBtn").addEventListener("click",function(){
  var out=el("lanIspOut");
  var lan=parseFloat(el("lanMbps").value);
  var isp=parseFloat(el("ispMbps").value);
  if(!isFinite(isp)&&lastResult) isp=lastResult.down;
  if(!isFinite(lan)||lan<=0||!isFinite(isp)||isp<=0){
    out.textContent="Enter your local WiFi Share speed and your internet test speed (the internet box can stay empty after a test here)."; return;
  }
  var ratio=isp/lan;
  out.textContent=ratio<0.5
    ? "Verdict: your home WiFi moves "+fmt(lan)+" Mbps locally but the internet test is "+fmt(isp)+" Mbps — the line, package or provider is the ceiling, not your WiFi. Take both numbers to the Fault Doctor complaint."
    : ratio>1.15
    ? "Odd result: internet ("+fmt(isp)+" Mbps) beat local ("+fmt(lan)+" Mbps). The local device, its WiFi band or the file test was probably the limit — repeat the local step near the router on 5 GHz."
    : "Verdict: local "+fmt(lan)+" Mbps and internet "+fmt(isp)+" Mbps are close, so WiFi coverage or the router may be limiting both. Test beside the router before buying a bigger package.";
});

/* ---- WebTransport detector ---- */
el("wtBtn").addEventListener("click",function(){
  var out=el("wtOut");
  var wt=typeof WebTransport!=="undefined";
  var http=(typeof traceInfo!=="undefined"&&traceInfo&&traceInfo.http)||"";
  out.textContent=(wt?"Your browser supports WebTransport. ":"Your browser does not expose WebTransport yet. ")
    +(http?"This page reached the test endpoint over "+http.toUpperCase()+". ":"")
    +"Today the test runs over HTTPS to Cloudflare. A true HTTP/2 vs HTTP/3 vs WebTransport comparison needs our own server speaking all three — not simulated here.";
});

/* ---- DNS lookup (Cloudflare DNS-over-HTTPS, on tap only) ---- */
el("dnsLookupBtn").addEventListener("click",async function(){
  var out=el("dnsLookupOut");
  var name=el("dnsName").value.trim().replace(/^https?:\/\//,"").split("/")[0];
  var type=el("dnsType").value;
  if(!/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(name)){ out.textContent="Type a domain like example.com."; return; }
  out.textContent="Looking up…";
  try{
    var r=await fetch("https://cloudflare-dns.com/dns-query?name="+encodeURIComponent(name)+"&type="+encodeURIComponent(type),
      {headers:{accept:"application/dns-json"}});
    if(!r.ok) throw new Error("dns");
    var j=await r.json();
    var ans=j.Answer||[];
    out.innerHTML=ans.length
      ? "<b>"+esc2(name)+" · "+esc2(type)+"</b><br>"+ans.map(function(a){
          return esc2(a.data)+" <span style='color:var(--faint)'>(TTL "+esc2(a.TTL)+"s)</span>";
        }).join("<br>")
      : "No public "+esc2(type)+" records answered for "+esc2(name)+". That can be normal — many domains have no record of a given type.";
  }catch(e){ out.textContent="The DNS service could not be reached from this connection. Check WiFi or VPN and try again."; }
});

/* ---- PDF export, Unicode-safe ----
   The old export stripped every non-ASCII character, so Urdu, Arabic
   and Hindi became dashes. The report is now drawn with the page's own
   fonts (Nastaliq included when Urdu is selected) and placed in a real
   PDF as one page image. @media print in index.html does the same job
   for browser printing. */
function makePdf(lines){
  var c=document.createElement("canvas"); c.width=1240; c.height=1754;
  var x=c.getContext("2d"), rtl=document.documentElement.dir==="rtl";
  x.fillStyle="#ffffff"; x.fillRect(0,0,1240,1754);
  x.fillStyle="#0b1b2e"; x.direction=rtl?"rtl":"ltr"; x.textAlign=rtl?"right":"left";
  var px=rtl?1130:110, y=150;
  lines.forEach(function(line,i){
    x.font=i===0?"800 52px Manrope, 'Noto Nastaliq Urdu', sans-serif"
      :i===1?"600 30px Manrope, 'Noto Nastaliq Urdu', sans-serif"
      :"500 34px Manrope, 'Noto Nastaliq Urdu', sans-serif";
    /* wrap long lines by words, never by dropping characters */
    var words=String(line).split(" "), cur="";
    function flush(){ if(cur){ x.fillText(cur,px,y); y+=rtl?86:62; cur=""; } }
    words.forEach(function(w){
      var t=cur?cur+" "+w:w;
      if(x.measureText(t).width>1020&&cur) { flush(); cur=w; } else cur=t;
    });
    if(line) flush(); else y+=40;
  });
  x.font="700 28px Manrope, sans-serif"; x.fillStyle="#5b7186";
  x.direction="ltr"; x.textAlign="left"; x.fillText("WiFiSpeedPro \u00b7 wifispeedpro.com",110,1660);
  var bin=atob(c.toDataURL("image/jpeg",0.92).split(",")[1]);
  var img=new Uint8Array(bin.length);
  for(var i=0;i<bin.length;i++) img[i]=bin.charCodeAt(i);
  var content="q 595 0 0 842 0 0 cm /Im1 Do Q";
  var head=["%PDF-1.4\n"], offsets=[], len=head[0].length, parts=[head[0]];
  function obj(n,body){ offsets[n-1]=len; var t=n+" 0 obj\n"+body+"\nendobj\n"; parts.push(t); len+=t.length; }
  obj(1,"<< /Type /Catalog /Pages 2 0 R >>");
  obj(2,"<< /Type /Pages /Kids [3 0 R] /Count 1 >>");
  obj(3,"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /XObject << /Im1 5 0 R >> >> >>");
  obj(4,"<< /Length "+content.length+" >>\nstream\n"+content+"\nendstream");
  offsets[4]=len;
  var ih="5 0 obj\n<< /Type /XObject /Subtype /Image /Width 1240 /Height 1754 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length "+img.length+" >>\nstream\n";
  parts.push(ih); len+=ih.length; parts.push(img); len+=img.length;
  var it="\nendstream\nendobj\n"; parts.push(it); len+=it.length;
  var xref="xref\n0 6\n0000000000 65535 f \n";
  offsets.forEach(function(o){ xref+=String(o).padStart(10,"0")+" 00000 n \n"; });
  parts.push(xref+"trailer << /Size 6 /Root 1 0 R >>\nstartxref\n"+len+"\n%%EOF");
  return new Blob(parts,{type:"application/pdf"});
}
el("pdfBtn").addEventListener("click",function(){
  var r=lastResult; if(!r) return;
  var bl=bloatOf(r), b=burstVerdict(r);
  var lines=["WiFiSpeedPro - WiFi speed test",
    "The speed test that also tells you the problem",
    (el("oneLine")?el("oneLine").textContent:""),
    "",
    "Download: "+fmt(r.down)+" Mbps",
    "Upload: "+(r.up==null?"-":fmt(r.up)+" Mbps"),
    "Ping: "+Math.round(r.ping)+" ms   Jitter: "+Math.round(r.jitter||0)+" ms",
    "Latency under load: "+(r.loaded==null?"-":Math.round(r.loaded)+" ms"),
    "Packet loss estimate: "+(r.loss==null?"Not measured":r.loss.toFixed(1)+"%"),
    "Bufferbloat grade: "+(bl?bl.grade:"-"),
    "WiFi quality score: "+r.score+"/100",
    b?("Burst vs sustained: "+fmt(b.early)+" Mbps early, "+fmt(b.late)+" Mbps sustained ("+b.drop+"% drop)"):"",
    "Server: "+serverName,
    "Measured: "+r.time.toLocaleString(),
    "",
    "One test is one moment. Test beside the router and in your room,",
    "and at the bad time of day, before buying anything."];
  saveBlob(makePdf(lines.filter(function(l,i){return l!==""||i<3;})),"wifi-speed-test.pdf");
  wspEvent("pdf_downloaded");
});

/* ---- WhatsApp-ready result card (download; the visitor sends it) ---- */
el("waCardBtn").addEventListener("click",function(){
  var r=lastResult; if(!r) return;
  var c=document.createElement("canvas"); c.width=1080; c.height=1080;
  var x=c.getContext("2d");
  x.fillStyle="#060d1a"; x.fillRect(0,0,1080,1080);
  x.fillStyle="#0d1b31"; x.fillRect(56,56,968,968);
  x.strokeStyle="#1e3352"; x.lineWidth=3; x.strokeRect(56,56,968,968);
  x.fillStyle="#31c9f0"; x.font="800 44px Manrope, sans-serif";
  x.fillText("WiFiSpeedPro",96,160);
  x.fillStyle="#afc3da"; x.font="700 30px Manrope, sans-serif";
  x.fillText("The speed test that also tells you the problem",96,210);
  x.fillStyle="#2ee6a8"; x.font="600 210px 'IBM Plex Mono', monospace";
  x.fillText(fmt(r.down),90,470);
  x.fillStyle="#f4f8ff"; x.font="800 52px Manrope, sans-serif";
  x.fillText("Mbps download",96,548);
  var bl=bloatOf(r);
  [["Upload",r.up==null?"—":fmt(r.up)+" Mbps"],["Ping",Math.round(r.ping)+" ms"],
   ["Jitter",Math.round(r.jitter||0)+" ms"],["Bufferbloat",bl?bl.grade:"—"],
   ["WiFi score",r.score+"/100"],["Server",serverName]].forEach(function(row,i){
    var cy=660+i*62;
    x.fillStyle="#8199b5"; x.font="800 28px Manrope, sans-serif"; x.fillText(row[0].toUpperCase(),96,cy);
    x.fillStyle="#f4f8ff"; x.font="700 34px Manrope, sans-serif";
    x.fillText(String(row[1]).slice(0,34),420,cy);
  });
  x.fillStyle="#8199b5"; x.font="700 28px Manrope, sans-serif"; x.fillText("wifispeedpro.com",96,1000);
  c.toBlob(function(blob){ if(blob){ if(window.__sharePreview) window.__sharePreview(blob); saveBlob(blob,"wifi-speed-whatsapp-card.png"); } },"image/png");
  wspEvent("whatsapp_card_downloaded");
});

/* ---- status, privacy choices, feedback ---- */
el("statusBtn").addEventListener("click",async function(){
  var out=el("statusOut"); out.textContent="Checking…";
  var t0=performance.now();
  try{
    var r=await fetch(BASE+"cdn-cgi/trace?r="+Date.now(),{cache:"no-store"});
    if(!r.ok) throw new Error("network");
    await r.text();
    out.textContent="Test endpoint answered in "+Math.round(performance.now()-t0)+" ms from your connection ("+serverName+"). One check cannot show outage history.";
  }catch(e){ out.textContent="The test endpoint did not answer from this connection. That may be your WiFi, VPN, provider or the endpoint — this page cannot tell which alone."; }
});
el("clearVisitBtn").addEventListener("click",function(){
  lastResult=null; historyRows.length=0; window.WSP_EVENTS=[];
  if(typeof renderHistory==="function") renderHistory();
  var res=el("results"); if(res) res.hidden=true;
  var msgs=el("cbMsgs"); if(msgs) msgs.innerHTML="";
  el("privacyOut").textContent="Deleted: results, history, chat messages and in-memory events in this tab. Nothing was stored anywhere else by this page.";
});
el("consentBtn").addEventListener("click",function(){
  el("privacyOut").textContent="Essential only is already the choice: no cookies, no tracking, no analytics calls. If ads or analytics are added later, consent will be asked before anything loads.";
});
el("feedbackCopy").addEventListener("click",async function(){
  var txt=el("feedbackText").value.trim(), out=el("feedbackOut");
  if(!txt){ out.textContent="Write the feedback first."; return; }
  try{ await navigator.clipboard.writeText(txt); out.textContent="Feedback copied. Send it when the site's real contact email is published."; }
  catch(e){ el("feedbackText").select(); out.textContent="Copy was blocked — the text is selected, copy it by hand."; }
});
el("feedbackDl").addEventListener("click",function(){
  var txt=el("feedbackText").value.trim();
  if(!txt){ el("feedbackOut").textContent="Write the feedback first."; return; }
  saveBlob(new Blob([txt+"\n"],{type:"text/plain"}),"wifispeedpro-feedback.txt");
});
if(window.__reviewAfterHistory) window.__reviewAfterHistory();
})();
