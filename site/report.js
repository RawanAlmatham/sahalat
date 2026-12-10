/* سهالات: زر «بلّغ عن مشكلة» — يرسل البلاغ مع سياق الصفحة والسؤال إلى /api/report على خادم سهالات */
(function(){
'use strict';
var API='/api/report';
var last=null; // السؤال المُبلَّغ عنه: {q, opts, ans, chosen}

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
'#rp .hint{font-size:12.5px;color:var(--text-3);margin:4px 0 12px}',
'#rp .row{display:flex;gap:8px;justify-content:flex-start;flex-wrap:wrap;margin-top:6px}',
'#rp .msg{margin:8px 0 0;font-size:14px;min-height:1em}',
'#rp .msg.no{color:#b3473f}',
'#rp .hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}',
'#rp .rp-done{text-align:center}#rp .rp-done h2{color:var(--text)}#rp .rp-done .mark.big{margin-bottom:6px}',
'#rp textarea:focus,#rp input[type=text]:focus{outline:2px solid var(--accent);outline-offset:1px;border-color:transparent}'
].join('\n');
document.head.appendChild(css);

/* ---------- رابط «في هذا السؤال خطأ؟» تحت كل سؤال (تدريب واختبار الفصل) ---------- */
function grab(qa){
  var q=qa.querySelector('.q'); if(!q) return null;
  var bs=[].slice.call(qa.querySelectorAll('.opts button')), ok=qa.querySelector('.opts button.ok'), no=qa.querySelector('.opts button.no');
  var answered=bs.some(function(x){return x.disabled;});
  return {q:q.innerHTML, opts:bs.map(function(x){return x.innerHTML;}), ans:answered&&ok?bs.indexOf(ok):null, chosen:no?bs.indexOf(no):(answered&&ok?bs.indexOf(ok):null)};
}
function decorate(){
  [].forEach.call(document.querySelectorAll('#main .qa'),function(qa){
    if(!qa.querySelector('.q')||qa.querySelector('.rp-q')) return;
    var w=document.createElement('div'); w.className='rp-q'; w.innerHTML='<button type="button">⚑ في هذا السؤال خطأ؟</button>';
    w.firstChild.onclick=function(){ last=grab(qa); open('question'); }; qa.appendChild(w);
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
  var c={url:location.href.split('#')[0], hash:location.hash||'#home', page:el('main h2')||document.title, where:el('main .eyebrow'),
    theme:document.documentElement.dataset.theme||'', ua:navigator.userAgent, w:innerWidth, h:innerHeight, t:new Date().toISOString()};
  if(withQ&&last){ c.question=txt(last.q); c.options=(last.opts||[]).map(txt); if(last.ans!=null) c.correct=c.options[last.ans]; if(last.chosen!=null) c.chosen=c.options[last.chosen]; }
  return c;
}
function esc(s){ return String(s).replace(/[&<>"]/g,function(m){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m];}); }

/* ---------- النافذة ---------- */
var KINDS=[['answer','إجابة خاطئة'],['text','خطأ في الشرح أو الإملاء'],['bug','شيء في الموقع لا يعمل'],['idea','اقتراح'],['other','أخرى']];
var scrim=null;
function open(mode){
  var withQ=(mode==='question')&&last;
  var c=context(withQ);
  if(!scrim){ scrim=document.createElement('div'); scrim.id='rp'; scrim.className='scrim'; scrim.hidden=true; document.body.appendChild(scrim); }
  scrim.setAttribute('dir','rtl'); scrim.setAttribute('lang','ar');
  scrim.innerHTML='<form class="sheet" role="dialog" aria-modal="true" aria-labelledby="rp-t" novalidate>'+
   '<h2 id="rp-t">بلّغ عن مشكلة</h2><p style="margin:0;color:var(--text-2)">شكرًا لك، ملاحظتك تساعدنا نحسّن سهالات للجميع.</p>'+
   '<div class="ctx"><b>الصفحة:</b> '+esc([c.where,c.page].filter(Boolean).join(' · ')||'الرئيسية')+
     (c.question?'<br><b>السؤال:</b> '+esc(c.question)+(c.correct?'<br><b>الإجابة المعتمدة:</b> '+esc(c.correct):''):'')+'</div>'+
   '<fieldset><legend>نوع المشكلة</legend>'+KINDS.map(function(k,i){ return '<label><input type="radio" name="kind" value="'+k[0]+'"'+((withQ?i===0:i===2)?' checked':'')+'> '+k[1]+'</label>'; }).join('')+'</fieldset>'+
   '<label class="f" for="rp-d">وش المشكلة؟</label><textarea id="rp-d" name="desc" maxlength="2000" placeholder="اكتب باختصار ما لاحظته، مثلًا: الإجابة الصحيحة هي كذا لأن…"></textarea>'+
   '<label class="f" for="rp-c" style="margin-top:10px">وسيلة تواصل <span style="font-weight:400;color:var(--text-3)">(اختياري)</span></label><input type="text" id="rp-c" name="contact" maxlength="200" autocomplete="email" placeholder="بريد أو رقم، إذا ودّك نرد عليك">'+
   '<p class="hint">يُرسل مع البلاغ تلقائيًا: اسم الدرس والسؤال الظاهر ونوع الجهاز، ولا نجمع أي بيانات شخصية أخرى.</p>'+
   '<div class="hp" aria-hidden="true"><input type="text" name="website" tabindex="-1" autocomplete="off"></div>'+
   '<div class="row"><button type="submit" class="primary">إرسال البلاغ</button><button type="button" id="rp-x">إلغاء</button></div><p class="msg" role="status"></p></form>';
  var f=scrim.querySelector('form'), msg=f.querySelector('.msg');
  scrim.hidden=false; requestAnimationFrame(function(){ scrim.classList.add('on'); });
  var close=function(){ scrim.classList.remove('on'); setTimeout(function(){ scrim.hidden=true; },250); document.removeEventListener('keydown',onKey); };
  var onKey=function(e){ if(e.key==='Escape') close(); };
  document.addEventListener('keydown',onKey);
  scrim.onclick=function(e){ if(e.target===scrim) close(); };
  f.querySelector('#rp-x').onclick=close;
  setTimeout(function(){ f.querySelector('#rp-d').focus(); },60);
  f.onsubmit=function(e){ e.preventDefault();
    var d=f.desc.value.trim(), kind=(f.querySelector('input[name=kind]:checked')||{}).value||'other';
    if(d.length<3&&!(withQ&&kind==='answer')){ msg.className='msg no'; msg.textContent='اكتب وصفًا قصيرًا للمشكلة لو سمحت.'; f.desc.focus(); return; }
    var btn=f.querySelector('button[type=submit]'); btn.disabled=true; msg.className='msg'; msg.textContent='جارٍ الإرسال…';
    var body=JSON.stringify({kind:kind, desc:d, contact:f.contact.value.trim(), website:f.website.value, ctx:c});
    fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:body}).then(function(r){
      if(!r.ok) throw new Error(r.status);
      f.innerHTML='<div class="rp-done"><span class="mark big">✓</span><h2>وصلنا بلاغك، شكرًا لك</h2><p>سنراجعه ونصلحه بإذن الله في أقرب وقت.</p><div class="row" style="justify-content:center"><button type="button" class="primary" id="rp-ok">تم</button></div></div>';
      f.querySelector('#rp-ok').onclick=close; f.querySelector('#rp-ok').focus();
    }).catch(function(err){ btn.disabled=false; msg.className='msg no';
      msg.textContent=(String(err.message)==='429')?'وصلنا منك بلاغات كثيرة قبل قليل، جرّب بعد دقائق.':'تعذّر الإرسال الآن، تأكد من الاتصال وحاول مرة ثانية.'; });
  };
}
window.SahalatReport={open:open};
})();
