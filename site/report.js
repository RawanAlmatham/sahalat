/* سهالات: زر «بلّغ عن مشكلة» — يرسل البلاغ مع سياق الصفحة والسؤال إلى /api/report على خادم سهالات */
(function(){
'use strict';
var API='/api/report';
var last=null; // السؤال المُبلَّغ عنه: {q, opts, ans, chosen, why}

function txt(h){ var d=document.createElement('div'); d.innerHTML=String(h==null?'':h);
  [].forEach.call(d.querySelectorAll('.fr'),function(f){ if(f.children.length===2) f.textContent='('+f.children[0].textContent+'/'+f.children[1].textContent+')'; });
  return (d.textContent||'').replace(/[‎‏]/g,'').replace(/\s+/g,' ').trim(); }
function el(s){ var n=document.querySelector(s); return n?txt(n.innerHTML):''; }

/* ---------- أنماط ---------- */
var css=document.createElement('style');
css.textContent=[
'#rp-open{min-width:36px;padding:0 10px;font-size:15px}',
'.rp-q{display:flex;justify-content:flex-start;margin-top:10px}',
'.rp-q button{min-height:30px;padding:0 12px;font-size:13px;font-weight:500;background:transparent;color:var(--text-3);box-shadow:inset 0 0 0 1px var(--faint)}',
'.rp-q button:hover{color:var(--accent);background:var(--accent-tint)}',
'#rp .sheet{text-align:start}',
'#rp .sheet h2{font-size:clamp(21px,4.4vw,26px);margin:0 0 6px}',
'#rp .ctx{font-size:13.5px;line-height:1.7;color:var(--text-2);background:var(--fill);border-radius:12px;padding:10px 12px;margin:10px 0 14px;max-height:120px;overflow:auto}',
'#rp .ctx b{color:var(--text)}',
'#rp fieldset{border:0;margin:0 0 12px;padding:0;display:flex;flex-wrap:wrap;gap:8px}',
'#rp legend{font-weight:600;margin-bottom:8px;font-size:15px}',
'#rp fieldset label{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:999px;background:var(--fill);font-size:14px;cursor:pointer}',
'#rp fieldset label:has(input:checked){background:var(--accent);color:var(--on-accent)}',
'#rp fieldset input{accent-color:var(--accent);margin:0}',
'#rp .f{display:block;font-weight:600;font-size:15px;margin:4px 0 6px}',
'#rp textarea,#rp input[type=text]{width:100%;box-sizing:border-box;font:inherit;font-size:15px;color:var(--text);background:var(--surface);border:1px solid var(--faint);border-radius:12px;padding:10px 12px}',
'#rp textarea{min-height:96px;resize:vertical}',
'#rp .chk{background:var(--fill);border-radius:12px;padding:12px 14px;margin:12px 0;line-height:1.8}',
'#rp .chk .q{font-size:17px;margin:0 0 8px}#rp .chk p{margin:0}#rp .chk .good{color:var(--ok);font-weight:600}#rp .chk .bad{color:var(--bad);font-weight:600}',
'#rp .chk .v{display:inline-block}',
'#rp .chk h3{font-size:15px;margin:0 0 4px}#rp .chk ol{margin:0;padding-inline-start:22px;line-height:1.9}',
'#rp .hint{font-size:12.5px;color:var(--text-3);margin:4px 0 12px}',
'#rp .row{display:flex;gap:8px;justify-content:flex-start;flex-wrap:wrap;margin-top:6px}',
'#rp .msg{margin:8px 0 0;font-size:14px;min-height:1em}',
'#rp .msg.no{color:#b3473f}',
'#rp .hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}',
'.rp-home{text-align:center;max-width:620px;margin:0 auto}.rp-home h3{display:block;font-size:clamp(24px,4vw,34px);letter-spacing:-0.02em;margin:6px 0 10px}.rp-home p{color:var(--text-2);margin:0 0 16px}',
'#rp .stars{gap:4px}#rp .stars legend{width:100%}#rp .stars label{background:transparent;padding:0 2px;font-size:30px;line-height:1;color:var(--faint)}#rp .stars label.on,#rp .stars label:hover{color:#e0a526;background:transparent}#rp .stars label:has(input:checked){background:transparent;color:#e0a526}#rp .stars input{position:absolute;opacity:0;width:1px;height:1px}',
'#rp .sheet a{color:var(--accent-link)}',
'#rp .rp-done{text-align:center}#rp .rp-done h2{color:var(--text)}#rp .rp-done .mark.big{margin-bottom:6px}',
'#rp textarea:focus,#rp input[type=text]:focus{outline:2px solid var(--accent);outline-offset:1px;border-color:transparent}'
].join('\n');
document.head.appendChild(css);

/* ---------- رابط «في هذا السؤال خطأ؟» تحت كل سؤال (تدريب واختبار الفصل) ---------- */
function grab(qa){
  var q=qa.querySelector('.q'); if(!q) return null;
  var bs=[].slice.call(qa.querySelectorAll('.opts button')), ok=qa.querySelector('.opts button.ok'), no=qa.querySelector('.opts button.no');
  var answered=bs.some(function(x){return x.disabled;});
  return {q:q.innerHTML, opts:bs.map(function(x){return x.innerHTML;}), ans:answered&&ok?bs.indexOf(ok):null, chosen:no?bs.indexOf(no):(answered&&ok?bs.indexOf(ok):null), why:(qa.querySelector('.fb ol')||{}).innerHTML||''};
}
function decorate(){
  var story=document.getElementById('story');
  if(story&&!document.getElementById('rp-home')){ var sec=document.createElement('section'); sec.className='panel'; sec.id='rp-home';
    sec.innerHTML='<div class="sec rp-home"><span class="eyebrow">رأيك يهمنا</span><h3>شاركنا ملاحظتك</h3><p>وش عجبك؟ وش ودّك نضيف أو نحسّن؟ نقرأ كل ملاحظة بعناية.</p><div class="row" style="justify-content:center"><button type="button" class="primary">اكتب ملاحظتك</button></div></div>';
    sec.querySelector('button').onclick=function(){ openFeedback(); }; story.parentNode.insertBefore(sec,story.nextSibling); }
  [].forEach.call(document.querySelectorAll('#main .qa'),function(qa){
    if(!qa.querySelector('.q')||qa.querySelector('.rp-q')) return;
    var w=document.createElement('div'); w.className='rp-q'; w.innerHTML='<button type="button">⚑ في هذا السؤال خطأ؟</button>';
    w.firstChild.onclick=function(){ last=grab(qa); openCheck(); }; qa.appendChild(w);
  });
}
var mainEl=document.getElementById('main');
if(mainEl&&window.MutationObserver) new MutationObserver(decorate).observe(mainEl,{childList:true,subtree:true});
decorate();

/* ---------- زر في الشريط العلوي ---------- */
function addBarButton(){
  var tools=document.querySelector('.bar .tools'); if(!tools||document.getElementById('rp-open')) return;
  var b=document.createElement('button'); b.type='button'; b.id='rp-open'; b.textContent='⚑';
  b.title='بلّغ عن مشكلة'; b.setAttribute('aria-label','بلّغ عن مشكلة');
  b.onclick=function(){ open('page'); };
  tools.insertBefore(b,tools.firstChild);
}
addBarButton();

/* ---------- سياق الصفحة ---------- */
function context(withQ){
  var c={url:location.href.split('#')[0], hash:'#'+((typeof routeId==='function'?routeId():(location.hash||'').slice(1))||'home'), page:el('main h2')||document.title, where:el('main .eyebrow'),
    theme:document.documentElement.dataset.theme||'', ua:navigator.userAgent, w:innerWidth, h:innerHeight, t:new Date().toISOString()};
  if(withQ&&last){ c.question=txt(last.q); c.options=(last.opts||[]).map(txt); if(last.ans!=null) c.correct=c.options[last.ans]; if(last.chosen!=null) c.chosen=c.options[last.chosen]; }
  return c;
}
function esc(s){ return String(s).replace(/[&<>"]/g,function(m){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m];}); }

/* ---------- النافذة ---------- */
var KINDS=[['answer','إجابة خاطئة'],['text','خطأ في الشرح أو الإملاء'],['bug','شيء في الموقع لا يعمل'],['other','أخرى']];
var scrim=null;

/* ---------- «شاركنا ملاحظتك»: نموذج ملاحظات عامة ---------- */
var ROLES=[['student','طالب أو طالبة'],['parent','ولي أمر'],['teacher','معلم أو معلمة'],['other','غير ذلك']];
function openFeedback(){
  var c=context(false);
  if(!scrim){ scrim=document.createElement('div'); scrim.id='rp'; scrim.className='scrim'; scrim.hidden=true; document.body.appendChild(scrim); }
  scrim.setAttribute('dir','rtl'); scrim.setAttribute('lang','ar');
  scrim.innerHTML='<form class="sheet" role="dialog" aria-modal="true" aria-labelledby="rp-t" novalidate>'+
   '<h2 id="rp-t">شاركنا ملاحظتك</h2><p style="margin:0 0 14px;color:var(--text-2)">رأيك يهمنا: وش عجبك في سهالات؟ وش تتمنى نضيف أو نحسّن؟</p>'+
   '<fieldset class="stars" aria-label="تقييمك لسهالات"><legend>تقييمك لسهالات <span style="font-weight:400;color:var(--text-3)">(اختياري)</span></legend>'+
     [1,2,3,4,5].map(function(n){ return '<label title="'+n+' من 5"><input type="radio" name="rating" value="'+n+'"><span>★</span></label>'; }).join('')+'</fieldset>'+
   '<fieldset><legend>مين أنت؟ <span style="font-weight:400;color:var(--text-3)">(اختياري)</span></legend>'+ROLES.map(function(r){ return '<label><input type="radio" name="role" value="'+r[0]+'"> '+r[1]+'</label>'; }).join('')+'</fieldset>'+
   '<label class="f" for="rp-d">ملاحظتك</label><textarea id="rp-d" name="desc" maxlength="2000" placeholder="اكتب ملاحظتك أو اقتراحك أو حتى كلمة تشجيع…"></textarea>'+
   '<label class="f" for="rp-c" style="margin-top:10px">وسيلة تواصل <span style="font-weight:400;color:var(--text-3)">(اختياري)</span></label><input type="text" id="rp-c" name="contact" maxlength="200" autocomplete="email" placeholder="بريد أو رقم، إذا ودّك نرد عليك">'+
   '<div class="hp" aria-hidden="true"><input type="text" name="website" tabindex="-1" autocomplete="off"></div>'+
   '<div class="row" style="margin-top:14px"><button type="submit" class="primary">إرسال الملاحظة</button><button type="button" id="rp-x">إلغاء</button></div><p class="msg" role="status"></p></form>';
  var f=scrim.querySelector('form'), msg=f.querySelector('.msg');
  var st=[].slice.call(f.querySelectorAll('.stars input'));
  var paint=function(){ var v=+((f.querySelector('.stars input:checked')||{}).value||0); st.forEach(function(x){ x.parentNode.classList.toggle('on',+x.value<=v); }); };
  st.forEach(function(x){ x.onchange=paint; });
  show(f,function(close){
    f.onsubmit=function(e){ e.preventDefault();
      var d=f.desc.value.trim(), r=(f.querySelector('input[name=rating]:checked')||{}).value||'';
      if(d.length<2&&!r){ msg.className='msg no'; msg.textContent='اكتب ملاحظتك أو اختر تقييمًا لو سمحت.'; f.desc.focus(); return; }
      send(f,msg,{kind:'feedback', desc:d, rating:+r||0, role:(f.querySelector('input[name=role]:checked')||{}).value||'', contact:f.contact.value.trim(), website:f.website.value, ctx:c},
        '<h2>وصلتنا ملاحظتك، شكرًا لك</h2><p>نقرأ كل ملاحظة، وهي اللي تخلي سهالات أحسن للجميع.</p>',close);
    };
  });
}
var offKey=null; // مستمع Escape للنافذة الحالية، يُزال عند إغلاقها أو الانتقال إلى نافذة أخرى
function show(f,wire){
  if(offKey) offKey();
  scrim.hidden=false; requestAnimationFrame(function(){ scrim.classList.add('on'); });
  var onKey=function(e){ if(e.key==='Escape') close(); };
  var close=function(){ scrim.classList.remove('on'); setTimeout(function(){ scrim.hidden=true; },250); if(offKey) offKey(); };
  document.addEventListener('keydown',onKey);
  offKey=function(){ document.removeEventListener('keydown',onKey); offKey=null; };
  scrim.onclick=function(e){ if(e.target===scrim) close(); };
  f.querySelector('#rp-x').onclick=close;
  setTimeout(function(){ var t=f.querySelector('#rp-d')||f.querySelector('#rp-x'); if(t) t.focus({preventScroll:!f.querySelector('#rp-d')}); },60);
  wire(close);
}
function send(f,msg,data,okHTML,close){
  var btn=f.querySelector('button[type=submit]'); btn.disabled=true; msg.className='msg'; msg.textContent='جارٍ الإرسال…';
  fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}).then(function(r){
    if(!r.ok) throw new Error(r.status);
    f.innerHTML='<div class="rp-done"><span class="mark big">✓</span>'+okHTML+'<div class="row" style="justify-content:center"><button type="button" class="primary" id="rp-ok">تم</button></div></div>';
    f.querySelector('#rp-ok').onclick=close; f.querySelector('#rp-ok').focus();
  }).catch(function(err){ btn.disabled=false; msg.className='msg no';
    msg.textContent=(String(err.message)==='429')?'وصلنا منك رسائل كثيرة قبل قليل، جرّب بعد دقائق.':'تعذّر الإرسال الآن، تأكد من الاتصال وحاول مرة ثانية.'; });
}

/* ---------- قبل البلاغ عن سؤال: نعرض شرح الحل أولًا، فكثير من البلاغات كانت على إجابات صحيحة ---------- */
function openCheck(){
  if(!last) return open('page');
  var answered=last.ans!=null, right=answered&&last.chosen===last.ans;
  if(!scrim){ scrim=document.createElement('div'); scrim.id='rp'; scrim.className='scrim'; scrim.hidden=true; document.body.appendChild(scrim); }
  scrim.setAttribute('dir','rtl'); scrim.setAttribute('lang','ar');
  scrim.innerHTML='<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="rp-t">'+(answered?
    '<h2 id="rp-t">نراجع الحل أولًا</h2><p style="margin:0;color:var(--text-2)">'+(right?'إجابتك صحيحة. هذا ملخص السؤال:':'قبل إرسال البلاغ، هذا شرح الحل خطوة بخطوة:')+'</p>'+
    '<div class="chk"><div class="q">'+last.q+'</div>'+
      (right||last.chosen==null?'':'<p><span class="bad">إجابتك:</span> <span class="v">'+last.opts[last.chosen]+'</span></p>')+
      '<p><span class="good">الإجابة الصحيحة:</span> <span class="v">'+last.opts[last.ans]+'</span></p></div>'+
    (last.why?'<div class="chk"><h3>شرح الحل</h3><ol>'+last.why+'</ol></div>':'')+
    '<div class="row"><button type="button" class="primary" id="rp-x">فهمت الحل</button><button type="button" id="rp-go">ما زلت أرى خطأ</button></div>'
   :'<h2 id="rp-t">شرح الحل يظهر بعد الإجابة</h2><p style="margin:0;color:var(--text-2)">اختيار أي إجابة يُظهر الحل مشروحًا خطوة بخطوة. وإذا بقي في السؤال خطأ بعدها، يسعدنا استقبال البلاغ.</p>'+
    '<div class="row"><button type="button" class="primary" id="rp-x">العودة إلى السؤال</button><button type="button" id="rp-go">الخطأ في نص السؤال</button></div>')+'</div>';
  var f=scrim.querySelector('.sheet');
  show(f,function(){ f.querySelector('#rp-go').onclick=function(){ open('question'); }; });
}

function open(mode){
  if(mode==='feedback') return openFeedback();
  var withQ=(mode==='question')&&last;
  var c=context(withQ);
  if(!scrim){ scrim=document.createElement('div'); scrim.id='rp'; scrim.className='scrim'; scrim.hidden=true; document.body.appendChild(scrim); }
  scrim.setAttribute('dir','rtl'); scrim.setAttribute('lang','ar');
  scrim.innerHTML='<form class="sheet" role="dialog" aria-modal="true" aria-labelledby="rp-t" novalidate>'+
   '<h2 id="rp-t">بلّغ عن مشكلة</h2><p style="margin:0;color:var(--text-2)">شكرًا لك، ملاحظتك تساعدنا نحسّن سهالات للجميع. عندك رأي أو اقتراح عام؟ <a href="#" id="rp-fb">شاركنا ملاحظتك</a></p>'+
   '<div class="ctx"><b>الصفحة:</b> '+esc([c.where,c.page].filter(Boolean).join(' · ')||'الرئيسية')+
     (c.question?'<br><b>السؤال:</b> '+esc(c.question)+(c.correct?'<br><b>الإجابة المعتمدة:</b> '+esc(c.correct):''):'')+'</div>'+
   '<fieldset><legend>نوع المشكلة</legend>'+KINDS.map(function(k,i){ return '<label><input type="radio" name="kind" value="'+k[0]+'"'+(i===(withQ?(last.ans!=null?0:1):2)?' checked':'')+'> '+k[1]+'</label>'; }).join('')+'</fieldset>'+
   '<label class="f" for="rp-d">وش المشكلة؟</label><textarea id="rp-d" name="desc" maxlength="2000" placeholder="اكتب باختصار ما لاحظته، مثلًا: الإجابة الصحيحة هي كذا لأن…"></textarea>'+
   '<label class="f" for="rp-c" style="margin-top:10px">وسيلة تواصل <span style="font-weight:400;color:var(--text-3)">(اختياري)</span></label><input type="text" id="rp-c" name="contact" maxlength="200" autocomplete="email" placeholder="بريد أو رقم، إذا ودّك نرد عليك">'+
   '<p class="hint">يُرسل مع البلاغ تلقائيًا: اسم الدرس والسؤال الظاهر ونوع الجهاز، ولا نجمع أي بيانات شخصية أخرى.</p>'+
   '<div class="hp" aria-hidden="true"><input type="text" name="website" tabindex="-1" autocomplete="off"></div>'+
   '<div class="row"><button type="submit" class="primary">إرسال البلاغ</button><button type="button" id="rp-x">إلغاء</button></div><p class="msg" role="status"></p></form>';
  var f=scrim.querySelector('form'), msg=f.querySelector('.msg');
  f.querySelector('#rp-fb').onclick=function(e){ e.preventDefault(); openFeedback(); };
  show(f,function(close){
    f.onsubmit=function(e){ e.preventDefault();
      var d=f.desc.value.trim(), kind=(f.querySelector('input[name=kind]:checked')||{}).value||'other';
      if(d.length<3){ msg.className='msg no'; msg.textContent=withQ?'اكتب باختصار وين الخطأ، حتى نقدر نصلحه.':'اكتب وصفًا قصيرًا للمشكلة لو سمحت.'; f.desc.focus(); return; }
      send(f,msg,{kind:kind, desc:d, contact:f.contact.value.trim(), website:f.website.value, ctx:c},
        '<h2>وصلنا بلاغك، شكرًا لك</h2><p>سنراجعه ونصلحه بإذن الله في أقرب وقت.</p>',close);
    };
  });
}
window.addEventListener('hashchange',function(){ if(scrim&&!scrim.hidden){ scrim.classList.remove('on'); scrim.hidden=true; } });
window.SahalatReport={open:open};
})();
