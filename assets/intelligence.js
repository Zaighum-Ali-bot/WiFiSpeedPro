/* Measurement integrity, advanced browser diagnostics and reports.
   Network calls happen only on a tap and only to endpoints named in
   the visible tool text. Results stay in this tab; exports omit IP. */
"use strict";
(function(){
function el(id){ return document.getElementById(id); }
function on(id,fn){ var x=el(id); if(x) x.addEventListener("click",fn); }
function need(out){ out.textContent="Run the speed test first — this uses your measured result, not a guess."; }
function sorted(a){ return (a||[]).filter(function(v){return isFinite(v);}).slice().sort(function(x,y){return x-y;}); }
function percentile(a,p){
  var x=sorted(a); if(!x.length) return null;
  if(x.length===1) return x[0];
  var i=(x.length-1)*p/100, lo=Math.floor(i), hi=Math.ceil(i);
  return lo===hi?x[lo]:x[lo]+(x[hi]-x[lo])*(i-lo);
}
function median(a){ return percentile(a,50); }
function round(v,d){ return v==null||!isFinite(v)?null:+v.toFixed(d==null?2:d); }
function ptxt(a,unit,d){
  a=sorted(a); if(!a.length) return "not measured";
  function f(v){ return d?fmt(v):Math.round(v); }
  return "p50 "+f(percentile(a,50))+" · p90 "+f(percentile(a,90))+" · p95 "+f(percentile(a,95))+" "+unit+" (n="+a.length+(a.length<100?"; p99 not shown":"")+")";
}
function line(k,v){ return '<div class="statline"><span>'+esc(k)+'</span><b>'+esc(v)+'</b></div>'; }
function timeoutFetch(url,opts,ms){
  opts=opts||{}; var ctl=new AbortController(); opts.signal=ctl.signal;
  var timer=setTimeout(function(){ctl.abort();},ms||8000);
  return fetch(url,opts).finally(function(){clearTimeout(timer);});
}

/* ---- private-address / SSRF guard, shared with the website checker ---- */
function isPrivateIPv4(a){
  return a[0]===0||a[0]===10||a[0]===127||a[0]>=224||
    (a[0]===100&&a[1]>=64&&a[1]<=127)||(a[0]===169&&a[1]===254)||
    (a[0]===172&&a[1]>=16&&a[1]<=31)||(a[0]===192&&a[1]===168)||
    (a[0]===192&&a[1]===0)||(a[0]===192&&a[1]===88&&a[2]===99)||
    (a[0]===198&&(a[1]===18||a[1]===19||a[1]===51))||
    (a[0]===203&&a[1]===0&&a[2]===113);
}
function parseIPv6(ip){
  if(ip.indexOf("%")>=0) return null; /* zone ids are local-interface names */
  var v4=null, m=ip.match(/(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if(m){
    v4=m.slice(1).map(Number);
    if(v4.some(function(v){return v>255;})) return null;
    ip=ip.slice(0,ip.length-m[0].length)+((v4[0]<<8)|v4[1]).toString(16)+":"+((v4[2]<<8)|v4[3]).toString(16);
  }
  var halves=ip.split("::");
  if(halves.length>2) return null;
  function part(x){ return x===""?[]:x.split(":"); }
  var left=part(halves[0]), right=halves.length===2?part(halves[1]):null, groups;
  if(right===null){ groups=left; if(groups.length!==8) return null; }
  else{
    if(left.length+right.length>7) return null;
    groups=left.concat(new Array(8-left.length-right.length).fill("0"),right);
  }
  var out=groups.map(function(g){ return /^[0-9a-f]{1,4}$/.test(g)?parseInt(g,16):NaN; });
  return out.some(isNaN)?null:out;
}
function isPrivateIP(ip){
  ip=String(ip||"").trim().toLowerCase().replace(/^\[|\]$/g,"");
  var m=ip.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if(m){
    var a=m.slice(1).map(Number);
    if(a.some(function(v){return v>255;})) return true;
    return isPrivateIPv4(a);
  }
  if(ip.indexOf(":")>=0){
    var g=parseIPv6(ip);
    if(!g) return true; /* unparseable address literal: refuse */
    var embedded=[g[6]>>8,g[6]&255,g[7]>>8,g[7]&255];
    if(g.slice(0,5).every(function(v){return v===0;})&&g[5]===0xffff)
      return isPrivateIPv4(embedded); /* IPv4-mapped, dotted or hex form */
    if(g.slice(0,6).every(function(v){return v===0;}))
      return true; /* :: unspecified, ::1 loopback, v4-compatible */
    if((g[0]&0xfe00)===0xfc00) return true;              /* fc00::/7 unique local */
    if((g[0]&0xffc0)===0xfe80) return true;              /* fe80::/10 link local */
    if((g[0]&0xff00)===0xff00) return true;              /* multicast */
    if(g[0]===0x0100&&g[1]===0&&g[2]===0&&g[3]===0) return true; /* discard 100::/64 */
    if(g[0]===0x0064&&g[1]===0xff9b) return true;        /* NAT64 translation */
    if(g[0]===0x2001&&g[1]===0x0000) return true;        /* Teredo */
    if(g[0]===0x2001&&g[1]===0x0002&&g[2]===0) return true; /* benchmarking */
    if(g[0]===0x2001&&(g[1]&0xfff0)===0x0010) return true;  /* ORCHID (deprecated) */
    if(g[0]===0x2001&&(g[1]&0xfff0)===0x0020) return true;  /* ORCHIDv2 */
    if(g[0]===0x2001&&g[1]===0x0db8) return true;        /* documentation */
    if(g[0]===0x2002) return true;                       /* 6to4 translation */
    if(g[0]===0x3fff&&g[1]===0) return true;             /* documentation 3fff::/20 head */
    if(g[0]===0x5f00) return true;                       /* SRv6 SIDs */
    return false;
  }
  return false;
}
async function validatePublicUrl(url){
  if(url.protocol!=="https:"&&url.protocol!=="http:") return "Only public http or https sites can be checked.";
  if(url.username||url.password) return "Addresses with a username or password are refused.";
  if(url.port&&url.port!=="80"&&url.port!=="443") return "Only standard web ports 80 and 443 are checked.";
  if(String(url.href).length>2048) return "That address is too long to check safely.";
  var h=url.hostname.toLowerCase().replace(/^\[|\]$/g,"").replace(/\.$/,"");
  if(!h||h.length>253||/[\s\x00-\x1f\x7f]/.test(h)) return "That host name is not valid.";
  if(h==="localhost"||/\.localhost$/.test(h)||(h.indexOf(".")<0&&h.indexOf(":")<0)
     ||/\.(local|internal|home|lan|corp|invalid|test|onion)$/.test(h))
    return "Local and internal names are refused.";
  if(h.indexOf(":")<0&&!/^[\d.]+$/.test(h)){
    var labels=h.split(".");
    if(labels.some(function(l){ return !l||l.length>63||!/^[a-z0-9-]+$/.test(l)||/^-|-$/.test(l); }))
      return "That host name is not valid.";
  }
  if(/^[\d.]+$/.test(h)||h.indexOf(":")>=0)
    return isPrivateIP(h)?"Private, loopback, link-local, metadata and reserved addresses are refused.":null;
  var answers=[];
  for(var i=0;i<2;i++){
    var type=i?"AAAA":"A";
    var r=await timeoutFetch("https://cloudflare-dns.com/dns-query?name="+encodeURIComponent(h)+"&type="+type,
      {headers:{accept:"application/dns-json"},cache:"no-store",credentials:"omit",referrerPolicy:"no-referrer"},6000);
    if(!r.ok) throw new Error("dns");
    var j=await r.json();
    (j.Answer||[]).slice(0,32).forEach(function(a){ if(a.type===1||a.type===28) answers.push(a.data); });
  }
  if(!answers.length) return "Public DNS returned no A or AAAA address, so the target could not be safety-checked.";
  if(answers.some(isPrivateIP)) return "Public DNS points this name at a private or reserved address, so it was refused.";
  return null;
}
window.WSPNetSafety={isPrivateIP:isPrivateIP,validatePublicUrl:validatePublicUrl};

/* ---- validity and confidence ---- */
function validityOf(r){
  var issues=[], score=100;
  function warn(points,text){ score-=points; issues.push(text); }
  var p=r.pingStats||{}, d=r.downStats||{}, u=r.upStats||null;
  if((p.sampleCount||0)<5) warn(12,"Fewer than 5 usable idle-latency probes.");
  if(p.failed) warn(Math.min(18,p.failed*6),p.failed+" idle probe(s) failed; this is a failed-request estimate, not ICMP packet loss.");
  if(p.busy) warn(12,"The test endpoint reported busy or server errors during latency probes.");
  if(p.excludedHandshake) issues.push("One likely connection-handshake probe was excluded from latency, and is recorded here.");
  if((d.sampleCount||0)<8) warn(12,"Short download: fewer than 8 steady 250 ms rate samples.");
  if(d.hiddenObserved||(u&&u.hiddenObserved)) warn(20,"The tab was hidden during measurement, so the browser may have throttled it.");
  if((d.maxSampleGapMs||0)>300||(u&&(u.maxSampleGapMs||0)>300)) warn(10,"A sampling gap over 300 ms suggests main-thread or device pressure.");
  [d,u].forEach(function(x,i){
    if(!x||!x.network) return;
    if(x.network.busy) warn(10,(i?"Upload":"Download")+" met busy/server responses and backed off.");
    if(x.network.errors) warn(Math.min(12,x.network.errors*4),(i?"Upload":"Download")+" had "+x.network.errors+" network error(s).");
    if(x.network.nonOk) warn(6,(i?"Upload":"Download")+" had non-OK responses.");
  });
  if(!u) warn(15,"Upload was not measured.");
  if((d.loadedSamples||[]).length<3) warn(6,"Fewer than 3 download-loaded latency samples.");
  if(u&&(u.loadedSamples||[]).length<3) warn(6,"Fewer than 3 upload-loaded latency samples.");
  if(r.meta&&r.meta.profile!=="standard") warn(6,"Light/data-saver profile: shorter test, wider uncertainty.");
  if(r.meta&&!r.meta.colo) warn(4,"Test city was not reported by the endpoint.");
  if(d.consistency!=null&&d.consistency<50) warn(8,"Download rate varied strongly during the test.");
  var rates=sorted(d.rateSamples), spread=null;
  if(rates.length>2&&median(rates)>0)
    spread=Math.max(3,Math.min(60,Math.round((percentile(rates,75)-percentile(rates,25))/2/median(rates)*100)));
  score=Math.max(20,Math.min(98,score));
  return {status:score>=85?"Valid":score>=65?"Valid with warnings":"Low confidence",
    confidence:score,issues:issues,observedSpreadPct:spread,
    note:"Confidence is a documented quality score from samples, failures, visibility, sampling gaps and endpoint errors. Observed spread is half the download interquartile range, not laboratory error."};
}
function scoresOf(r){
  var up=r.up||0, loss=r.loss||0, loaded=Math.max(r.loadedDown||r.ping,r.loadedUp||r.ping);
  function n(v){ return Math.round(clamp(v,0,100)); }
  function log(v,full){ return clamp(Math.log(1+Math.max(0,v))/Math.log(1+full),0,1)*100; }
  function low(v,good,bad){ return clamp(1-(v-good)/(bad-good),0,1)*100; }
  var lat=low(r.ping,10,200)*.6+low(r.jitter||0,2,50)*.25+low(loss,0,10)*.15;
  return {
    download:n(log(r.down,100)),upload:n(log(up,50)),latency:n(lat),
    gaming:n(low(r.ping,10,180)*.55+low(r.jitter||0,2,40)*.3+low(loss,0,10)*.15),
    videoCalls:n(log(Math.min(r.down,up*2),10)*.45+lat*.55),
    streaming:n(log(r.down,50)*.85+(r.downStats?r.downStats.consistency:0)*.15),
    browsing:n(log(r.down,30)*.45+low(r.ping,10,250)*.55),
    cloudGaming:n(log(r.down,50)*.35+low(loaded,20,250)*.4+low(r.jitter||0,2,40)*.15+low(loss,0,10)*.1),
    remoteDesktop:n(log(Math.min(r.down,up*2),20)*.35+low(loaded,20,300)*.45+lat*.2),
    reliability:n((r.stability||0)*.7+(r.validity?r.validity.confidence:0)*.3)
  };
}
function diagnosisOf(r){
  var bl=bloatOf(r), f=[];
  if(bl&&bl.extra>60) f.push({s:bl.extra>200?5:4,cause:"Bufferbloat / queueing under load",
    evidence:"Latency rose "+Math.round(bl.extra)+" ms above idle ping (grade "+bl.grade+").",
    alternatives:"A busy household, weak WiFi, VPN route or provider congestion can look similar.",
    next:"Repeat beside the router, then by cable if possible, with big downloads paused.",
    action:"Enable SQM/QoS if the router offers it; do not replace hardware from this one test alone."});
  if((r.jitter||0)>20||(r.loss||0)>2) f.push({s:4,cause:"Unstable WiFi, interference or a congested path",
    evidence:"Jitter "+Math.round(r.jitter)+" ms and failed-probe estimate "+(r.loss==null?"not measured":r.loss.toFixed(1)+"%")+".",
    alternatives:"Device load, VPN, provider congestion or endpoint trouble.",
    next:"Test in the router room on 5 GHz and compare with your usual room.",
    action:"Move closer, use cable for fixed devices, and check channel congestion before buying anything."});
  if(r.ping>100) f.push({s:3,cause:"Long route, VPN or distant test city",
    evidence:"Idle ping "+Math.round(r.ping)+" ms to "+((r.meta&&r.meta.server)||serverName)+".",
    alternatives:"Mobile data, satellite, provider routing or a busy line.",
    next:"Turn VPN off and repeat; record the test city both times.",
    action:"Use a nearby VPN server or ask the provider about routing only if repeated wired tests agree."});
  if(r.down<15) f.push({s:3,cause:"Package, coverage or line limit — not yet separated",
    evidence:"Download "+fmt(r.down)+" Mbps in one browser test.",
    alternatives:"WiFi distance, old device, busy house, data saver, VPN or provider fault.",
    next:"Run the Fault Doctor beside the router and in your room; cable is the strongest comparison.",
    action:"Do not blame the ISP or buy a bigger package until those points are compared."});
  if(r.up!=null&&r.up<3) f.push({s:3,cause:"Low upload path or asymmetric package",
    evidence:"Server-confirmed upload "+fmt(r.up)+" Mbps.",
    alternatives:"Package design, weak WiFi, VPN or another upload running.",
    next:"Pause cloud backup and repeat beside the router.",
    action:"Compare with the upload speed in your package, not only advertised download."});
  if(!f.length) f.push({s:1,cause:"No single fault stands out in this test",
    evidence:"Download "+fmt(r.down)+" Mbps, ping "+Math.round(r.ping)+" ms, jitter "+Math.round(r.jitter||0)+" ms.",
    alternatives:"A fault may appear only at busy hours, in another room or in one app.",
    next:"Test at the bad time and in the bad room.",
    action:"Keep the evidence pack if the problem returns."});
  f.sort(function(a,b){return b.s-a.s;});
  var c=r.validity?r.validity.confidence:70;
  f[0].confidence=f[0].s>=4?Math.min(85,c):Math.min(65,c);
  f[0].rules="WiFiSpeedPro diagnostic rules 2.0";
  return f;
}
function diagHtml(r){
  var d=diagnosisOf(r)[0];
  return "<p><b>Likely cause:</b> "+esc(d.cause)+" · <b>"+d.confidence+"% confidence</b></p>"
    +"<p><b>Evidence:</b> "+esc(d.evidence)+"</p><p><b>Other explanations:</b> "+esc(d.alternatives)+"</p>"
    +"<p><b>Next test:</b> "+esc(d.next)+"</p><p><b>Action:</b> "+esc(d.action)+"</p>"
    +"<p>"+esc(d.rules)+". One slow test never proves an ISP fault.</p>";
}
function historyNote(r){
  var prev=historyRows.filter(function(x){return x!==r;});
  if(!prev.length) return "No earlier test this visit, so no personal baseline or anomaly claim.";
  var base=median(prev.map(function(x){return x.down;})), bp=median(prev.map(function(x){return x.ping;}));
  var notes=[];
  if(r.down<base*.7) notes.push("download is over 30% below your session median");
  if(r.ping>bp*1.8) notes.push("ping is over 1.8× your session median");
  return prev.length+" earlier test(s); median "+fmt(base)+" Mbps and "+Math.round(bp)+" ms. "
    +(notes.length?"Anomaly note: "+notes.join("; ")+".":"No large session anomaly.");
}
function renderIntel(){
  var r=lastResult; if(!r) return;
  r.validity=validityOf(r); r.scores2=scoresOf(r); r.diagnosis=diagnosisOf(r);
  var sum=el("intelSummary");
  if(sum) sum.innerHTML="<b>"+esc(r.validity.status)+" · "+r.validity.confidence+"% confidence</b> · "
    +esc((r.pingStats?r.pingStats.sampleCount:0)+" latency probes, "+(r.downStats?r.downStats.sampleCount:0)+" download rate samples")
    +(r.validity.observedSpreadPct?" · observed download spread about ±"+r.validity.observedSpreadPct+"%":"")
    +(r.validity.issues.length?". "+esc(r.validity.issues[0]):". No validity warning was detected.");
  var d=r.downStats||{}, u=r.upStats||{}, p=r.pingStats||{}, m=r.meta||{}, sc=r.scores2;
  var box=el("intelDetails"); if(!box) return;
  box.innerHTML='<div class="intelgrid">'
    +'<div class="intelbox"><h3>Percentiles and sample counts</h3>'
    +line("Idle latency",ptxt(p.samples,"ms"))+line("Download 250 ms rates",ptxt(d.rateSamples,"Mbps",1))
    +line("Upload 250 ms rates",ptxt(u.rateSamples,"Mbps",1))+line("Loaded download latency",ptxt(d.loadedSamples,"ms"))
    +line("Loaded upload latency",ptxt(u.loadedSamples,"ms"))
    +'<p>p50 is the middle sample; p90/p95 show the slow tail for latency and fast tail for throughput.</p></div>'
    +'<div class="intelbox"><h3>Validity</h3><p><b>'+esc(r.validity.status)+" · "+r.validity.confidence+'%</b></p>'
    +(r.validity.issues.length?"<ul>"+r.validity.issues.map(function(x){return "<li>"+esc(x)+"</li>";}).join("")+"</ul>":"<p>No warning detected.</p>")
    +"<p>"+esc(r.validity.note)+"</p></div>"
    +'<div class="intelbox"><h3>Transparent scores</h3>'
    +Object.keys(sc).map(function(k){return line(k.replace(/([A-Z])/g," $1"),sc[k]+" / 100");}).join("")
    +'<p>Score 2.0 inputs: measured speed, idle/loaded latency, jitter, failed probes, consistency and validity. Raw values are shown with the result.</p></div>'
    +'<div class="intelbox"><h3>Explainable diagnosis</h3>'+diagHtml(r)+"<p><b>Your session:</b> "+esc(historyNote(r))+"</p></div>"
    +'<div class="intelbox"><h3>What the metrics mean</h3><ul>'
    +'<li><b>Download/upload:</b> plain — data coming in or going out. Technical — application payload bytes × 8 ÷ monotonic-clock seconds; line overhead is not added.</li>'
    +'<li><b>Ping:</b> plain — delay. Technical — fastest usable HTTPS empty-request round trip, not ICMP.</li>'
    +'<li><b>Jitter:</b> plain — delay wobble. Technical — mean absolute change between consecutive probes.</li>'
    +'<li><b>Loss estimate:</b> plain — probes that did not answer. Technical — failed HTTPS requests, which can also be timeouts or server errors.</li>'
    +'<li><b>Loaded latency:</b> plain — delay while busy. Technical — HTTPS probes during saturated transfer; bufferbloat uses the worse direction.</li></ul></div>'
    +'<div class="intelbox"><h3>Method and metadata</h3>'
    +line("Method",m.methodVersion||"earlier result")+line("Endpoint",m.server||serverName)
    +line("Protocol",[m.http,m.tls].filter(Boolean).join(" · ")||"not reported")
    +line("Mode / profile",(m.mode||r.mode)+" · "+(m.profile||"standard"))
    +line("Streams","download "+(d.streams||"—")+" · upload "+(u.streams||"—"))
    +line("Warm-up discarded",(d.warmMs||0)+" ms download · "+(u.warmMs||0)+" ms upload")
    +line("Data",fmt(r.bytes/1e6)+" MB application payload")
    +'<p>Cache is bypassed with no-store and random URLs. Extensions, CPU pressure and another device can still affect a browser test; validity warnings name what was observable.</p></div>'
    +"</div>";
}
window.__intelAfterHistory=renderIntel;

/* ---- exports and reports ---- */
function exportResult(r){
  if(!r.validity){ r.validity=validityOf(r); r.scores2=scoresOf(r); r.diagnosis=diagnosisOf(r); }
  return {time:r.time.toISOString(),downloadMbps:round(r.down),uploadMbps:round(r.up),
    pingMs:round(r.ping,1),jitterMs:round(r.jitter,1),failedProbePct:round(r.loss,1),
    loadedDownMs:round(r.loadedDown,1),loadedUpMs:round(r.loadedUp,1),score:r.score,
    scores:r.scores2,validity:r.validity,diagnosis:r.diagnosis,metadata:r.meta?{method:r.meta.methodVersion,score:r.meta.scoreVersion,endpoint:r.meta.endpoint,mode:r.meta.mode,profile:r.meta.profile,secureContext:r.meta.secureContext,ipIncluded:false}:null,
    pingSamplesMs:r.pingStats?r.pingStats.samples.map(function(v){return round(v,1);}):[],
    download250msMbps:r.downStats&&r.downStats.rateSamples?r.downStats.rateSamples.map(function(v){return round(v);}):[],
    upload250msMbps:r.upStats&&r.upStats.rateSamples?r.upStats.rateSamples.map(function(v){return round(v);}):[],
    loadedDownSamplesMs:r.downStats&&r.downStats.loadedSamples?r.downStats.loadedSamples.map(function(v){return round(v,1);}):[],
    loadedUpSamplesMs:r.upStats&&r.upStats.loadedSamples?r.upStats.loadedSamples.map(function(v){return round(v,1);}):[],
    network:{download:r.downStats?r.downStats.network:null,upload:r.upStats?r.upStats.network:null},
    ipIncluded:false};
}
function downloadText(name,text,type){ saveBlob(new Blob([text],{type:type||"text/plain"}),name); }
on("diagBtn",function(){ var o=el("diagOut"); if(!lastResult) return need(o); renderIntel(); o.innerHTML=diagHtml(lastResult); });
on("diagWrongBtn",function(){
  if(!lastResult) return need(el("diagOut"));
  downloadText("diagnosis-feedback.txt","Diagnosis was wrong or incomplete\n\nWhat actually happened:\n\nMeasured evidence (IP omitted):\n"+JSON.stringify(exportResult(lastResult),null,2)+"\n");
});
var before=null,beforeKind="";
on("changeBeforeBtn",function(){
  var o=el("changeOut"); if(!lastResult) return need(o);
  before=lastResult; beforeKind=el("changeKind").value;
  o.textContent="Before test marked for “"+beforeKind+"”: "+fmt(before.down)+" Mbps down, "+(before.up==null?"—":fmt(before.up))+" Mbps up, "+Math.round(before.ping)+" ms. Change one thing, run the test again, then compare.";
});
on("changeCompareBtn",function(){
  var o=el("changeOut");
  if(!before){ o.textContent="Mark a before test first."; return; }
  if(!lastResult||lastResult===before){ o.textContent="Run a new test after the change first."; return; }
  var r=lastResult;
  function delta(a,b){ return a?((b>=a?"+":"")+Math.round((b-a)/a*100)+"%"):"—"; }
  o.textContent=beforeKind+": download "+fmt(before.down)+" → "+fmt(r.down)+" Mbps ("+delta(before.down,r.down)+"), upload "
    +(before.up==null?"—":fmt(before.up))+" → "+(r.up==null?"—":fmt(r.up))+" Mbps, ping "+Math.round(before.ping)+" → "+Math.round(r.ping)+" ms, jitter "
    +Math.round(before.jitter||0)+" → "+Math.round(r.jitter||0)+" ms. Server before: "+((before.meta&&before.meta.server)||"unknown")
    +"; after: "+((r.meta&&r.meta.server)||"unknown")+". Different servers, routes or busy hours can explain part of a change.";
});
on("reliabilityBtn",function(){
  var o=el("reportOut");
  if(historyRows.length<3){ o.textContent="A reliability certificate needs at least 3 measured tests this visit. You have "+historyRows.length+"."; return; }
  var rows=historyRows.slice().reverse();
  rows.forEach(function(r){ if(!r.validity) r.validity=validityOf(r); });
  var text="WiFiSpeedPro session reliability certificate\nMethod: Measurement 2.0\nPeriod: "+rows[0].time.toISOString()+" to "+rows[rows.length-1].time.toISOString()
    +"\nTests: "+rows.length+"\nDownload median: "+fmt(median(rows.map(function(r){return r.down;})))+" Mbps"
    +"\nDownload p10/p90: "+fmt(percentile(rows.map(function(r){return r.down;}),10))+" / "+fmt(percentile(rows.map(function(r){return r.down;}),90))+" Mbps"
    +"\nPing median/p95: "+Math.round(median(rows.map(function(r){return r.ping;})))+" / "+Math.round(percentile(rows.map(function(r){return r.ping;}),95))+" ms"
    +"\nValidity: "+rows.map(function(r){return r.validity.status+" "+r.validity.confidence+"%";}).join(", ")
    +"\n\nThis certifies only these browser measurements in this short session. It is not an ISP SLA, lab certificate or long-term reliability claim. IP omitted.\n";
  downloadText("session-reliability-certificate.txt",text); o.textContent="Session reliability certificate downloaded.";
});
on("remoteBtn",function(){
  var o=el("reportOut"); if(!lastResult) return need(o); renderIntel();
  var r=lastResult,s=r.scores2;
  downloadText("remote-work-report.txt","Remote work readiness report\n"+r.time.toISOString()+"\nDownload "+fmt(r.down)+" Mbps · Upload "+(r.up==null?"not measured":fmt(r.up)+" Mbps")+" · Ping "+Math.round(r.ping)+" ms · Jitter "+Math.round(r.jitter||0)+" ms\nVideo calls "+s.videoCalls+"/100\nRemote desktop "+s.remoteDesktop+"/100\nBrowsing/cloud apps "+s.browsing+"/100\nReliability "+s.reliability+"/100\nValidity: "+r.validity.status+" "+r.validity.confidence+"%\nVPN: not inferred. Mark this test in the change tracker, turn the work VPN on, and test again.\nSynthetic profiles from measured values; not a vendor guarantee. IP omitted.\n");
  o.textContent="Remote-work report downloaded.";
});
on("evidenceBtn",function(){
  var o=el("evidenceOut"); if(!historyRows.length) return need(o);
  downloadText("network-incident-evidence.json",JSON.stringify({generatedAt:new Date().toISOString(),
    methodology:"HTTPS application payload to speed.cloudflare.com; idle probes, warm-up discarded, 250 ms steady rates, loaded latency; failed probes are not ICMP loss.",
    limitations:["Browser test","One endpoint network","No router telemetry","No traceroute","IP omitted"],
    tests:historyRows.slice().reverse().map(exportResult)},null,2),"application/json");
  o.textContent="Incident evidence pack downloaded.";
});
on("benchmarkBtn",function(){
  var o=el("evidenceOut"); if(!lastResult) return need(o);
  downloadText("open-benchmark.json",JSON.stringify({benchmark:"WiFiSpeedPro open browser benchmark 2.0",
    scenario:["Pause large transfers","Record room, band, VPN and device","Run standard multi test","Repeat beside router or by cable","Compare only same method version"],
    result:exportResult(lastResult)},null,2),"application/json");
  o.textContent="Open benchmark downloaded.";
});
on("selfTestBtn",function(){
  var tests=[
    ["p50",percentile([1,2,3,4],50)===2.5],["p95",percentile([0,100],95)===95],
    ["private IPv4",isPrivateIP("192.168.1.1")],["metadata",isPrivateIP("169.254.169.254")],
    ["public IPv4",!isPrivateIP("8.8.8.8")],["private IPv6",isPrivateIP("fd00::1")],
    ["loopback",isPrivateIP("127.0.0.1")],["mapped hex loopback",isPrivateIP("::ffff:7f00:1")],
    ["mapped dotted private",isPrivateIP("::ffff:192.168.1.1")],
    ["NAT64",isPrivateIP("64:ff9b::a9fe:a9fe")],["Teredo",isPrivateIP("2001::1")],
    ["6to4",isPrivateIP("2002:7f00:1::1")],["zone id",isPrivateIP("fe80::1%25eth0")],
    ["public IPv6",!isPrivateIP("2606:4700:4700::1111")]];
  var bad=tests.filter(function(t){return !t[1];});
  el("evidenceOut").textContent=bad.length?"Self-test failed: "+bad.map(function(t){return t[0];}).join(", ")
    :"Method self-tests passed: "+tests.length+"/"+tests.length+" (percentiles and private-address rules). This does not replace browser, load or lab calibration.";
});

/* ---- advanced diagnostics ---- */
async function doh(endpoint,name){
  var times=[],last=null,errors=0;
  for(var i=0;i<3;i++){
    var t0=performance.now();
    try{
      var r=await timeoutFetch(endpoint+"?name="+encodeURIComponent(name)+"&type=A",
        {headers:{accept:"application/dns-json"},cache:"no-store",credentials:"omit"},6000);
      if(!r.ok) throw new Error("http");
      last=await r.json(); times.push(performance.now()-t0);
    }catch(e){ errors++; }
  }
  return {times:times,last:last,errors:errors};
}
on("dnsBenchBtn",async function(){
  var o=el("dnsBenchOut"),name=el("dnsBenchName").value.trim().toLowerCase().replace(/^https?:\/\//,"").split("/")[0];
  if(!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(name)){ o.textContent="Type a public domain like example.com."; return; }
  o.textContent="Measuring Cloudflare and Google DNS-over-HTTPS…";
  var a=await doh("https://cloudflare-dns.com/dns-query",name);
  var b=await doh("https://dns.google/resolve",name);
  function show(label,x){
    if(!x.times.length) return label+": no answer ("+x.errors+" errors).";
    return label+": median "+Math.round(median(x.times))+" ms, samples "+x.times.map(function(v){return Math.round(v);}).join("/")+" ms, status "+x.last.Status+", answers "+((x.last.Answer||[]).length)+", DNSSEC authenticated "+(!!x.last.AD)+".";
  }
  o.textContent=show("Cloudflare",a)+" "+show("Google",b)+" Warm HTTPS and resolver cache are included; your system DNS was not measured.";
});
on("ipFamilyBtn",async function(){
  var o=el("ipFamilyOut"); o.textContent="Checking IPv4-only and IPv6-only endpoints…";
  async function one(label,url){
    var t0=performance.now();
    try{ var r=await timeoutFetch(url,{cache:"no-store",credentials:"omit"},7000); if(!r.ok) throw new Error("http");
      var j=await r.json(); return label+" works in "+Math.round(performance.now()-t0)+" ms ("+j.ip+").";
    }catch(e){ return label+" did not answer."; }
  }
  o.textContent=(await one("IPv4","https://api.ipify.org?format=json"))+" "
    +(await one("IPv6","https://api6.ipify.org?format=json"))
    +" A missing family can be ISP, router, VPN, firewall or route policy.";
});
on("tlsCdnBtn",async function(){
  var o=el("tlsCdnOut"); o.textContent="Checking protocol facts and public CDN files…";
  if(!traceInfo){ try{ await fetchTrace(); }catch(e){} }
  var m=traceInfo||{}, rows=[];
  var targets=[["Cloudflare trace",BASE+"cdn-cgi/trace?r="+Date.now()],
    ["Google DNS","https://dns.google/resolve?name=example.com&type=A"],
    ["jsDelivr","https://cdn.jsdelivr.net/npm/jquery@3.7.1/package.json"],
    ["unpkg","https://unpkg.com/jquery@3.7.1/package.json"]];
  for(var i=0;i<targets.length;i++){
    var t0=performance.now();
    try{ var r=await timeoutFetch(targets[i][1],{cache:"no-store",credentials:"omit",headers:{accept:"application/dns-json, application/json, text/plain"}},8000);
      await r.arrayBuffer(); rows.push(targets[i][0]+" "+(r.ok?Math.round(performance.now()-t0)+" ms":"HTTP "+r.status));
    }catch(e){ rows.push(targets[i][0]+" no answer"); }
  }
  var timing="";
  try{
    var e=performance.getEntriesByType("resource").filter(function(x){return x.name.indexOf("speed.cloudflare.com")>=0;}).pop();
    if(e) timing=" Browser-exposed test timing: protocol "+(e.nextHopProtocol||"not exposed")+", DNS "+Math.round(e.domainLookupEnd-e.domainLookupStart)+" ms, connect "+Math.round(e.connectEnd-e.connectStart)+" ms, TTFB "+Math.round(e.responseStart-e.requestStart)+" ms (zero can mean reused or hidden).";
  }catch(e2){}
  o.textContent="Cloudflare reports "+((m.http||"HTTP not reported").toUpperCase())+" · "+(m.tls||"TLS not reported")+" · city "+(m.colo||"unknown")+". "
    +rows.join(" · ")+"."+timing+" Files and caches differ, so this is not a CDN ranking. Certificate chain: not exposed to web pages.";
});
on("mtuBtn",async function(){
  var o=el("mtuOut"); o.textContent="Downloading the payload ladder…"; var rows=[];
  var sizes=[1000,10000,100000,1000000];
  for(var i=0;i<sizes.length;i++){
    var t0=performance.now();
    try{ var r=await timeoutFetch(BASE+"__down?bytes="+sizes[i]+"&r=ladder"+Date.now()+i,{cache:"no-store",credentials:"omit"},12000);
      var b=await r.arrayBuffer(); rows.push((sizes[i]/1000)+" KB: "+(r.ok?Math.round(performance.now()-t0)+" ms, "+b.byteLength+" bytes":"HTTP "+r.status));
    }catch(e){ rows.push((sizes[i]/1000)+" KB: failed"); }
  }
  o.textContent=rows.join(" · ")+". This is not MTU or PMTUD; only repeated large-payload failure is a clue for a native test.";
});
function stunCandidates(url){
  return new Promise(function(resolve){
    if(!window.RTCPeerConnection){ resolve([]); return; }
    var pc=new RTCPeerConnection({iceServers:[{urls:url}]}), out=[];
    pc.createDataChannel("check");
    pc.onicecandidate=function(e){
      if(!e.candidate) return;
      var c=e.candidate.candidate, m=c.match(/candidate:\S+ \d+ (udp|tcp) \d+ (\S+) (\d+) typ (\w+)/i);
      if(m) out.push({protocol:m[1],address:m[2],port:+m[3],type:m[4]});
    };
    pc.createOffer().then(function(x){return pc.setLocalDescription(x);}).catch(function(){});
    setTimeout(function(){ try{pc.close();}catch(e){} resolve(out); },3500);
  });
}
on("natBtn",async function(){
  var o=el("natOut"); o.textContent="Asking two public STUN servers for WebRTC candidates…";
  var a=await stunCandidates("stun:stun.l.google.com:19302");
  var b=await stunCandidates("stun:stun.cloudflare.com:3478");
  function srflx(x){ return x.filter(function(c){return c.type==="srflx";})[0]; }
  var x=srflx(a),y=srflx(b), types={};
  a.concat(b).forEach(function(c){types[c.type]=1;});
  o.textContent="Candidate types seen: "+(Object.keys(types).join(", ")||"none")+". "
    +(x&&y?("Mapped UDP address "+x.address+":"+x.port+" vs "+y.address+":"+y.port+"; "+(x.port===y.port?"same port is an endpoint-independent clue.":"different ports can be endpoint-dependent NAT, VPN or browser policy."))
      :"A public mapped candidate was not available from both servers.")
    +" This does not reliably classify NAT or prove CGNAT.";
});
on("captiveBtn",async function(){
  var o=el("natOut"); o.textContent="Validating known public responses…"; var ok=0,notes=[];
  try{ var r=await timeoutFetch(BASE+"cdn-cgi/trace?r="+Date.now(),{cache:"no-store",credentials:"omit"},7000);
    var t=await r.text(); if(r.ok&&/colo=/.test(t)&&/http=/.test(t)) ok++; else notes.push("Cloudflare response was not the expected trace");
  }catch(e){ notes.push("Cloudflare did not answer"); }
  try{ var r2=await timeoutFetch("https://dns.google/resolve?name=example.com&type=A",{cache:"no-store",credentials:"omit"},7000);
    var j=await r2.json(); if(r2.ok&&typeof j.Status==="number") ok++; else notes.push("Google response was not expected JSON");
  }catch(e2){ notes.push("Google did not answer"); }
  o.textContent=ok===2?"No captive-portal evidence: both known responses were valid. A portal can still allow these endpoints."
    :"Possible captive portal or filtered network: "+notes.join("; ")+". Firewall, DNS failure and VPN policy are false-positive causes.";
});
on("routeBtn",async function(){
  var o=el("routeOut"); if(!traceInfo){ try{await fetchTrace();}catch(e){} }
  var m=traceInfo||{};
  o.textContent="Known: endpoint "+serverName+", city code "+(m.colo||"unknown")+", country "+(m.loc||"unknown")
    +", "+((m.http||"HTTP unknown").toUpperCase())+", "+(m.tls||"TLS unknown")+", WARP "+(m.warp||"unknown")
    +". Unknown in a browser: hops, ASN path, BGP, RPKI, router locations and where delay entered the route.";
});
if(lastResult) renderIntel();
})();
