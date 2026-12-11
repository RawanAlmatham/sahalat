/* سهالات: إحصاءات زيارات بسيطة تحترم الخصوصية.
   لا كوكيز، لا تخزين في الجهاز، لا معرّفات، ولا أي طرف ثالث.
   يرسل إلى خادم سهالات فقط: اسم الصفحة المفتوحة، ومن أين جاء الزائر (أول صفحة فقط)، وعرض الشاشة،
   وكم ثانية بقيت الصفحة ظاهرة. الخادم يحفظ أرقامًا مجمّعة لكل يوم. */
(function(){
'use strict';
var API='/api/hit', first=true, cur=null, shown=0, acc=0;
if(navigator.webdriver || /^(localhost|127\.|file)/.test(location.hostname||'file')) return;
function send(o){
  try{ var b=JSON.stringify(o);
    if(navigator.sendBeacon && navigator.sendBeacon(API,new Blob([b],{type:'application/json'}))) return;
    fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:b,keepalive:true}).catch(function(){});
  }catch(e){}
}
function info(){
  var h=(typeof routeId==='function'?routeId():(location.hash||'').slice(1))||'home', base=location.pathname.indexOf('/mawhiba')===0?'mawhiba':'';
  var o={p:(base?base+':':'')+h, n:'', sj:'', g:''};
  try{
    if(base){ o.n='مقياس موهبة'+(h!=='home'?' · '+h:''); o.sj='مقياس موهبة'; return o; }
    var gl=function(id){ var G=gradeOf(id); return G?[subjName(G.sj), G.t.replace(/^الصف /,'')+' · ف'+G.term]:null; };
    var l=L.find(function(x){return x.id===h}), t=/^t-([a-z]{1,3}\d[bc]?)-(\d+)$/.exec(h), gm=/^g-([a-z]{1,3}\d[bc]?)$/.exec(h), sj=SUBJ.find(function(S){return S.p===h});
    var g=l?l.g:t?t[1]:gm?gm[1]:null, G=g&&gl(g);
    if(G){ o.sj=G[0]; o.g=G[0]+' · '+G[1]; }
    if(l) o.n=l.t+' — '+o.g;
    else if(t){ var c=CH.find(function(x){return x.g===t[1]&&x.n===+t[2]}); o.n='اختبار: '+(c?c.t:'فصل '+t[2])+' — '+o.g; }
    else if(gm) o.n='صفحة '+o.g;
    else if(sj){ o.n='صفحة مادة '+sj.n; o.sj=sj.n; }
    else if(h==='home') o.n='الرئيسية';
    else o.n=h;
  }catch(e){ o.n=o.n||h; }
  o.n=String(o.n).replace(/<[^>]*>/g,'').slice(0,120);
  return o;
}
function flush(){
  if(!cur) return;
  if(shown){ acc+=Date.now()-shown; shown=document.visibilityState==='visible'?Date.now():0; }
  var s=Math.round(acc/1000); acc=0;
  if(s>0) send({t:'t',p:cur,s:Math.min(s,3600)});
}
function view(){
  flush();
  var o=info(); cur=o.p; o.t='v';
  if(first){ o.first=1; o.w=Math.round(innerWidth||0); o.r=document.referrer||'';
    try{ if(o.r && new URL(o.r).host===location.host) o.r=''; }catch(e){}
    var q=/[?&](?:ref|utm_source)=([^&#]+)/.exec(typeof ENTRY_SEARCH!=='undefined'?ENTRY_SEARCH:location.search); if(q) o.r=decodeURIComponent(q[1]); first=false; }
  send(o);
  shown=document.visibilityState==='visible'?Date.now():0;
}
document.addEventListener('visibilitychange',function(){
  if(document.visibilityState==='hidden'){ flush(); shown=0; } else { shown=Date.now(); }
});
addEventListener('pagehide',flush);
// يتغيّر الرابط داخل الموقع بدون تحميل جديد (روابط /s/…)، فالموقع يرسل حدث sahalat:route عند كل صفحة.
if(typeof routeId==='function') addEventListener('sahalat:route',function(){ setTimeout(view,0); });
else addEventListener('hashchange',function(){ setTimeout(view,0); });
view();
})();
