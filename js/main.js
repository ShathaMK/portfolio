/* ========== PART 1: Main page logic: nav highlight, "How I work" star rail + word light-up, language (English/Arabic) toggle, contact form, project detail pages ========== */
(function(){
document.documentElement.classList.add('js');
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var sy=0;
/* nav active */
var links=[].slice.call(document.querySelectorAll('.nav a'));
var secs=[['about','about'],['projects','projects'],['process','projects'],['contact','contact']];
function setNav(){var mid=innerHeight*.45,cur='about';secs.forEach(function(p){var e=document.getElementById(p[0]);if(e&&e.getBoundingClientRect().top<mid)cur=p[1];});links.forEach(function(a){var on=a.getAttribute('href')==='#'+cur;a.classList.toggle('on',on);if(on){var nv=document.getElementById('nv');nv.style.left=a.offsetLeft+'px';nv.style.width=a.offsetWidth+'px';}});}
/* process rail + words */
var words=[];[].forEach.call(document.querySelectorAll('.hwq'),function(p){var w=p.textContent.trim().split(/\s+/);p.innerHTML=w.map(function(x){return '<span class="hww">'+x+'</span>'}).join(' ');words.push(p.querySelectorAll('.hww'));});
var hwt=document.getElementById('hwt'),hwl=document.getElementById('hwl'),steps=[].slice.call(document.querySelectorAll('.hws'));
function proc(){var vh=innerHeight,r=hwt.getBoundingClientRect();var p=Math.max(0,Math.min(1,(vh*.6-r.top)/r.height));hwl.style.transform='scaleY('+p+')';
 steps.forEach(function(s,i){var sr=s.getBoundingClientRect();s.querySelector('.hwn').classList.toggle('on',sr.top<vh*.62);
  var q=words[i],pr=Math.max(0,Math.min(1,(vh*.82-sr.top-60)/(sr.height*.9)));var lit=Math.round(pr*q.length*1.05);for(var k=0;k<q.length;k++)q[k].classList.toggle('lit',k<lit);});}
function onScroll(){sy=scrollY;setNav();proc();}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();
/* language state + messages */
var LANG='en';
var MSG={en:{send:'Send message &nbsp;→',sending:'Sending…',sent:'Sent ✓',ok:'Thank you! Your message was sent. I will get back to you soon.',err:'Something went wrong. Please try again or email me directly.',off:'This form is not connected to an inbox yet.'},
 ar:{send:'إرسال الرسالة &nbsp;←',sending:'جارٍ الإرسال…',sent:'تم الإرسال ✓',ok:'شكرًا لك! تم إرسال رسالتك وسأعود إليك قريبًا.',err:'حدث خطأ ما. حاول مرة أخرى أو راسلني مباشرة عبر البريد.',off:'النموذج غير مرتبط ببريد بعد.'}};
function M(k){return MSG[LANG][k]}
/* form */
/* ===== CONTACT FORM SETTINGS =====
   1) Sign up at formspree.io (or web3forms.com), create a form that emails Shathamukhaild@outlook.com
   2) Paste its endpoint URL below. Formspree: https://formspree.io/f/xxxxxxxx   Web3Forms: https://api.web3forms.com/submit
   3) Web3Forms only: also paste your access key. */
var FORM={endpoint:"https://api.web3forms.com/submit",accessKey:'fd73cc4b-298c-443e-8dfb-581928909619'}; 
(function(){var f=document.getElementById('form'),note=document.getElementById('note'),btn=f.querySelector('.send');
f.addEventListener('submit',function(e){e.preventDefault();
 if(f.botcheck&&f.botcheck.value)return;
 if(!FORM.endpoint){note.style.color='';note.textContent=M('off');return;}
 var d={name:f.name.value.trim(),email:f.email.value.trim(),message:f.message.value.trim(),botcheck:''};
 if(FORM.accessKey){d.access_key=FORM.accessKey;d.subject='New message from your portfolio';d.from_name='Portfolio';}
 btn.disabled=true;btn.innerHTML=M('sending');note.style.color='';note.textContent='';
 fetch(FORM.endpoint,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(d)})
 .then(function(r){return r.json().catch(function(){return{}}).then(function(j){if(!r.ok||j.success===false||j.error)throw new Error('fail')})})
 .then(function(){f.reset();btn.innerHTML=M('sent');note.textContent=M('ok');setTimeout(function(){btn.innerHTML=M('send');btn.disabled=false},4000)})
 .catch(function(){btn.innerHTML=M('send');btn.disabled=false;note.style.color='#ffb4b4';note.textContent=M('err')});
});})();
/* project details */
var P=[
 {t:'Morse Mission',y:'2025 - 2026',yb:'2025-2026',c:'Apple',s:['Mobile Development','UI Design'],img:'images/Header.png',nx:'Barq',baked:true,shots:['images/morse-screen1.png','images/morse-screen2.png','images/morse-screen3.png'],g:true},
 {t:'Barq',v:true,y:'2025',yb:'2025',c:'BARQ',s:['Case Study','UX'],img:'images/barq.png', nx:'Be Aware',shots:['images/transfer.png','images/tracking2.png','images/Tracking1.png'],g:false},
 {t:'Be Aware',v:true,y:'2023 - 2026',yb:'2023-2026',c:'King Faisal Univercity',s:['ML','App dev'],img:'images/be-aware.png',nx:'Morse Mission',shots:['images/mood.png','images/detected.png','images/exercises.png'],g:true}
];
var XMAP={'App Dev':'تطوير التطبيقات','App dev':'تطوير التطبيقات','UI':'تصميم الواجهات','UX':'تجربة المستخدم','Case Study':'دراسة حالة','ML':'تعلّم الآلة','Mobile Development':'تطوير تطبيقات الجوال','UI Design':'تصميم الواجهات','King Faisal Univercity':'جامعة الملك فيصل','[Design]':'[التصميم]','[Build]':'[البناء]'};
function X(s){return LANG==='ar'&&XMAP[s]?XMAP[s]:s}
var pd=document.getElementById('pd'),cur=0,last=null,pdOpen=false;
function $(i){return document.getElementById(i)}
function fill(i){cur=(i+P.length)%P.length;var p=P[cur];$('pdhi').src=p.img;$('pdhi').alt=p.t;$('pdt').textContent=p.t;$('pdy').textContent=p.yb;$('pdy').style.display=p.baked?'none':'';$('pdyb').textContent=p.y;$('pdc').textContent=X(p.c);
 $('pds').innerHTML=p.s.map(function(x){return '<em>'+X(x)+'</em>'}).join('');$('pdn').textContent=('0'+(cur+1)).slice(-2)+' / 0'+P.length;$('pdnt').textContent=p.nx;
 var sc=document.querySelector('.pdb[data-i="'+cur+'"] .pdsc');[].forEach.call(document.querySelectorAll('.pdb'),function(b){b.hidden=(+b.dataset.i!==cur)});sc.innerHTML=p.shots.length?p.shots.map(function(s){return '<img src="'+s+'" alt="">'}).join(''):[1,2,3].map(function(n){return '<div class="ph">['+(LANG==='ar'?'شاشة':'SCREEN')+' '+n+']</div>'}).join('');
 sc.className='pdsc'+(p.v?' v':'');pd.scrollTop=0;}
function open(i,x,y){last=document.activeElement;fill(i);x=Math.max(0,Math.min(innerWidth,x));y=Math.max(0,Math.min(innerHeight,y));pd.style.setProperty('--cx',x+'px');pd.style.setProperty('--cy',y+'px');pd.setAttribute('aria-hidden','false');document.documentElement.style.overflow='hidden';
  if(!pdOpen){try{history.pushState({pd:1},'','#project')}catch(e){}pdOpen=true}
  requestAnimationFrame(function(){pd.classList.add('open');$('pdx').focus({preventScroll:true});});}
function close(fromPop){pd.classList.remove('open');pd.setAttribute('aria-hidden','true');document.documentElement.style.overflow='';if(last&&last.focus)last.focus({preventScroll:true});if(pdOpen){pdOpen=false;if(fromPop!==true){try{history.back()}catch(e){}}}}
window.addEventListener('popstate',function(){if(pd.classList.contains('open'))close(true)});
function go(d){pd.classList.remove('open');setTimeout(function(){fill(cur+d);pd.classList.add('open');},450);}
[].forEach.call(document.querySelectorAll('.pc'),function(c){c.addEventListener('click',function(e){var b=c.getBoundingClientRect();open(+c.dataset.i,e.clientX||b.left+b.width/2,e.clientY||b.top+b.height/2);});});
$('pdx').onclick=close;$('pdp').onclick=function(){go(1)};$('pdnx').onclick=function(){go(1)};
pd.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href="#"]');if(a)e.preventDefault();});
/* ===== English / Arabic ===== */
var NAME_AR='شذى المخيلد';
var nmEN=null;
(function(){var st=document.createElement('style');st.textContent='html[lang=ar][dir=rtl] .nm{font-family:\'MyArabic\',\'thmanyah\',\'Thmanyah Sans\',\'IBM Plex Sans Arabic\',\'Inter\',sans-serif;direction:rtl;text-align:right;letter-spacing:0;line-height:1.35;font-weight:700}';document.head.appendChild(st)})();
var T=[
 /* ---- القائمة ---- */
 ['.nav a[href="#about"]','text','عني'],['.nav a[href="#projects"]','text','أعمالي'],['.nav a[href="#contact"]','text','تواصل'],
 /* ---- الواجهة الرئيسية ---- */
 ['.hi','text','أهلًا، أنا'],['.role','text','مهندسة برمجيات'],['.tag','text','أصمّم وأبني تجارب رقمية'],
 ['.btn.p','text','تصفّح أعمالي'],['.btn.s','text','تواصل معي'],
 ['.wp small','text','طريقة العمل'],['.rg div','tail',['البناء','الاختبار','الإطلاق']],
 ['.wn small','text','المشاريع'],['.wn span','text','تم إطلاقها'],['.ws small','text','الحالة'],['.ws h4','tail','متاحة للعمل'],['.ws em','text','متاحة لمشاريع جديدة'],
 /* ---- المشاريع ---- */
 ['.work .cap','text','أعمال مختارة'],['.work .h2','html','مشاريع <span class="grad">أعتز بها</span>'],
 ['.pc p','text',['تطبيق يعلّمك شفرة مورس بطريقة تفاعلية.','دراسة حالة لتجربة المستخدم في محفظة إلكترونية، تركّز على التحويلات المحلية والدولية.','نظام يكتشف القلق، ويحدد لحظيًا إن كان الشخص قلقًا أم لا.']],
 ['.pc .r b','text',['الجهة','الخدمات','الجهة','الخدمات','الجهة','الخدمات']],
 ['.pc .r > span:not(.chips)','text',['Apple','BARQ','جامعة الملك فيصل']],
 ['.pc .chips em','text',['تطوير التطبيقات','تصميم الواجهات','دراسة حالة','تجربة المستخدم','تعلّم الآلة','تطوير التطبيقات']],
 /* ---- طريقة العمل ---- */
 ['.proc .cap','text','طريقة عملي'],['.proc .h2','html','كيف <span class="grad">أعمل</span>'],
 ['.hwk','text',['الخطوة 01','الخطوة 02','الخطوة 03']],
 ['.hws h3','text',['النموذج الأولي','البناء','الإطلاق والتطوير']],
 ['.hwq','words',[
  'أبدأ برسم الشاشات الأساسية وبناء نموذج أولي سريع. وتجربته مبكرًا تكشف لي ما يناسب المستخدم وما يحتاج إلى تعديل، قبل أن أبدأ العمل الفعلي.',
  'أبني خطوة بخطوة، وأراجع وأختبر أولًا بأول. وكل شاشة أتأكد أنها سهلة ومريحة، وتظهر بشكل جميل على أي جهاز.',
  'أنشر التطبيق تدريجيًا وأتابع كيف يعمل، حتى تظهر المشاكل في وقت مبكر. وآراء المستخدمين هي التي توجّه التحديث التالي، فيستمر التطبيق في التطور بعد الإطلاق.ُ']],
 /* ---- التواصل ---- */
 ['.ct .cap','text','تواصل'],['.say','html','تواصل <span class="grad">معي.</span>'],
 ['.chh b','text',NAME_AR],['.chh small','tail','متصل'],['.bub','text','أهلًا! عندك فكرة؟'],
 ['.chat label','text',['الاسم','البريد الإلكتروني','رسالتك']],['#n','ph','اسمك'],['#m','ph','تفاصيل المشروع...'],['.send','html','إرسال الرسالة &nbsp;←'],
 ['.foot p','tail','صُمِّم وطُوِّر بسعادة بواسطة شذى'],
 /* ---- صفحة المشروع ---- */
 ['#pdx','text','→ جميع المشاريع'],['#pdp','text','التالي ←'],['.pdm small','text',['السنة','الجهة','الخدمات']],
 ['.pdnx small','text','المشروع التالي'],
 ['.pdov','text',[
  'تطبيق يعلّم المبتدئين شيفرة مورس من خلال لعبة صغيرة بطابع التجسس.',
  'دراسة حالة لتجربة المستخدم في محفظة إلكترونية، تركّز على التحويلات المحلية والدولية.',
  'نظام للكشف عن القلق، يعتمد على حساس الاستجابة الجلدية (GSR) مع تعلّم الآلة (ML) وإنترنت الأشياء (IoT).']],
 ['.pdr h4','text',['التحدي','طريقتي','النتيجة','التحدي','طريقتي','النتيجة','التحدي','طريقتي','النتيجة']],
 ['.pdr p','text',[
  /* مورس */
  'تعريف المبتدئين بشفرة مورس.',
  'صمّمت الشخصيات ورسمتها بنفسي باستخدام Procreate، وجرّبت أكثر من طريقة لتعليم شيفرة مورس، ثم طوّرت التطبيق واختبرته على iPhone وiPad.',
  'فزت بجائزة WWDC25 Swift Student Challenge، وتم إبراز التطبيق في النشرة الإخبارية لأكاديمية Apple Developer Academy.',
  /* برق */
  'تتبّع المعاملات المحلية والدولية.',
  'قرأت أكثر من 1000 مراجعة في متجر التطبيقات وصنّفتها حسب المواضيع. وكانت أكبر مشكلة هي تتبّع المعاملات: المستخدم لا يرى معاملاته المحلية والدولية بوضوح. فجعلتها أولويتي، وأعدت تصميمها لتكون أوضح، ثم أجريت اختبار A/B للتأكد أن التصميم الجديد أفضل فعلًا.',
  'أظهر اختبار A/B أن التصميم الجديد أفضل، إذ أصبح المستخدمون يجدون معاملاتهم ويفهمونها بسهولة أكبر.',
  /* Be Aware */
  'اكتشاف القلق في الوقت الفعلي.',
  'بنيت نموذج تعلّم آلة يصنّف إن كان الشخص قلقًا أم لا. وتولّيت العمل كاملًا بنفسي: تنظيف البيانات، وتطبيعها، ومعالجتها، ثم بناء النموذج وتدريبه.',
  'كان أفضل نموذج هو XGBoost بدقة 97.55%. ونشرتُ ورقة علمية في مؤتمر IEEE الدولي للحوسبة وتعلّم الآلة 2026، وحصلتُ على المركز الرابع في يونيثون (Unithon) جامعة الملك فيصل.']], ['.pdl','text',['عرض في App Store ↗','عرض على Behance ↗','عرض في IEEE ↗']]
];
function tnode(el){for(var n=el.firstChild;n;n=n.nextSibling){if(n.nodeType===3&&n.nodeValue.trim())return n}return null}
function norm(s){return s.replace(/\s+/g,' ').trim()}
T.forEach(function(r){r.els=[].slice.call(document.querySelectorAll(r[0]));r.en=r.els.map(function(el){
 var k=r[1];return k==='text'?el.textContent:k==='html'?el.innerHTML:k==='ph'?el.getAttribute('placeholder'):k==='words'?norm(el.textContent):(tnode(el)||{nodeValue:''}).nodeValue});});
function wrap(p,s){p.innerHTML=s.trim().split(/\s+/).map(function(x){return '<span class="hww">'+x+'</span>'}).join(' ')}
function applyLang(l){LANG=l;var ar=l==='ar',de=document.documentElement;de.lang=l;de.dir=ar?'rtl':'ltr';var hn=document.querySelector('.nm');if(hn){if(nmEN===null)nmEN=hn.getAttribute('aria-label')||hn.textContent;var nt=ar?NAME_AR:nmEN;if(window.setHeroName)window.setHeroName(nt,ar);else hn.textContent=nt;}
 T.forEach(function(r){r.els.forEach(function(el,i){var v=ar?(Array.isArray(r[2])?r[2][i]:r[2]):r.en[i];if(v==null)return;var k=r[1];
  if(k==='text')el.textContent=v;else if(k==='html')el.innerHTML=v;else if(k==='ph')el.setAttribute('placeholder',v);
  else if(k==='words')wrap(el,v);else{var n=tnode(el);if(n)n.nodeValue=(ar?'':'')+v}});});
 [].forEach.call(document.querySelectorAll('.hwq'),function(p,i){words[i]=p.querySelectorAll('.hww')});
 var b=document.getElementById('lgt');b.textContent=ar?'EN':'عربي';b.setAttribute('aria-label',ar?'Switch language to English':'Switch language to Arabic');b.lang=ar?'en':'ar';
 document.querySelector('.nav').setAttribute('aria-label',ar?'الأقسام':'Sections');
 try{localStorage.setItem('lang',l)}catch(e){}
 setNav();proc();if(window.ScrollTrigger)try{ScrollTrigger.refresh()}catch(e){}}
document.getElementById('lgt').addEventListener('click',function(){applyLang(LANG==='ar'?'en':'ar')});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){setNav()});
try{if(localStorage.getItem('lang')==='ar')applyLang('ar')}catch(e){}

document.addEventListener('keydown',function(e){if(!pd.classList.contains('open'))return;if(e.key==='Escape')close();var rtl=document.documentElement.dir==='rtl';if(e.key===(rtl?'ArrowLeft':'ArrowRight'))go(1);if(e.key===(rtl?'ArrowRight':'ArrowLeft'))go(-1);});
})();

/* ========== PART 2: GSAP: floating widgets entrance + scroll drift (needs js/gsap.min.js and js/ScrollTrigger.min.js) ========== */
(function(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||!window.gsap||!window.ScrollTrigger)return;
  gsap.registerPlugin(ScrollTrigger);ScrollTrigger.config({ignoreMobileResize:true});
  if(matchMedia('(max-width:900px), (hover:none), (pointer:coarse)').matches)return; /* mobile: no JS motion on widgets at all */
  var ws=document.querySelectorAll('.stage .w');
  gsap.from(ws,{yPercent:30,opacity:0,scale:.85,duration:1.1,stagger:.2,delay:.7,ease:'back.out(1.4)'});
  if(!matchMedia('(min-width:901px) and (hover:hover)').matches)return; /* phones/tablets: widgets stay put while scrolling */
  ws.forEach(function(el){
    gsap.to(el,{y:function(){return -parseFloat(el.dataset.s)*360},x:function(){return parseFloat(el.dataset.dx)*60},ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  });
})();

/* ========== PART 3: Name letter-by-letter reveal + scroll fade-ins for headings and cards ========== */
(function(){

  var c = document.getElementById('sf'); if(!c) return;
  var x = c.getContext('2d'), W, H, dpr, stars = [], shoot = null, next = 3000, t0 = performance.now();
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cols = ['242,253,255','161,205,244','188,180,255'];
  function four(cx,cy,r,a,col){
    x.beginPath();
    x.moveTo(cx,cy-r);x.quadraticCurveTo(cx,cy,cx+r,cy);x.quadraticCurveTo(cx,cy,cx,cy+r);x.quadraticCurveTo(cx,cy,cx-r,cy);x.quadraticCurveTo(cx,cy,cx,cy-r);
    x.fillStyle='rgba('+col+','+a+')';x.fill();
  }
  function size(){
    dpr = Math.min(window.devicePixelRatio||1,2); W = window.innerWidth; H = window.innerHeight;
    c.width = W*dpr; c.height = H*dpr; x.setTransform(dpr,0,0,dpr,0,0);
    var n = Math.min(260,Math.round(W*H/6500)); stars = [];
    for (var i=0;i<n;i++){
      var z = .15+Math.random()*.85;
      stars.push({x:Math.random()*W,y:Math.random()*H*2,z:z,r:.4+z*1.3,ph:Math.random()*6.28,sp:.6+Math.random()*1.6,col:cols[Math.random()<.7?0:(Math.random()<.5?1:2)],spark:Math.random()<.07});
    }
  }
  function draw(now){
    var tt = (now-t0)/1000, sy = window.pageYOffset||0;
    x.clearRect(0,0,W,H);
    for (var i=0;i<stars.length;i++){
      var s = stars[i], y = ((s.y - sy*s.z*.35) % (H*2) + H*2) % (H*2) - H*.1;
      if (y<-20||y>H+20) continue;
      var a = reduce ? .7 : .35+.65*(.5+.5*Math.sin(tt*s.sp+s.ph));
      if (s.spark){ four(s.x,y,3+s.z*6,a,s.col); }
      else { x.beginPath(); x.arc(s.x,y,s.r,0,6.283); x.fillStyle='rgba('+s.col+','+(a*(.4+s.z*.6))+')'; x.fill(); }
    }
    if (!reduce){
      if (!shoot && now-t0>next){ shoot={x:Math.random()*W*.8+W*.1,y:Math.random()*H*.35,vx:7+Math.random()*3,vy:3.2+Math.random()*1.5,l:0}; }
      if (shoot){
        shoot.x+=shoot.vx; shoot.y+=shoot.vy; shoot.l++;
        var g = x.createLinearGradient(shoot.x,shoot.y,shoot.x-shoot.vx*14,shoot.y-shoot.vy*14);
        g.addColorStop(0,'rgba(242,253,255,.95)'); g.addColorStop(1,'rgba(161,205,244,0)');
        x.strokeStyle=g; x.lineWidth=1.6; x.beginPath(); x.moveTo(shoot.x,shoot.y); x.lineTo(shoot.x-shoot.vx*14,shoot.y-shoot.vy*14); x.stroke();
        four(shoot.x,shoot.y,5,.95,'242,253,255');
        if (shoot.x>W+60||shoot.y>H+60||shoot.l>140){ shoot=null; next=(now-t0)+5000+Math.random()*6000; }
      }
      requestAnimationFrame(draw);
    }
  }
  size(); window.addEventListener('resize',size);
  if (reduce){ draw(performance.now()); window.addEventListener('scroll',function(){draw(performance.now())},{passive:true}); }
  else requestAnimationFrame(draw);
})();

/* ========== PART 4: Star background (canvas twinkle, parallax, shooting stars) ========== */
(function(){
  var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var nm=document.querySelector('.nm');
  function setName(text,ar){var n=document.querySelector('.nm');if(!n)return;text=text.trim();n.setAttribute('aria-label',text);n.textContent='';
  if(rm){n.textContent=text}
    else{var ix=0;text.split(/\s+/).forEach(function(word,wi){var w=document.createElement('span');w.className='nw';w.setAttribute('aria-hidden','true');
      (ar?[word]:word.split('')).forEach(function(c){var e=document.createElement('span');e.className='ch';e.style.setProperty('--i',ix++);e.textContent=c;w.appendChild(e)});
      if(wi)n.appendChild(document.createTextNode(' '));n.appendChild(w)});}
    var lw=Math.max.apply(null,text.split(/\s+/).map(function(x){return x.length}));
    n.classList.toggle('long',!ar&&(lw>7||text.length>12));}
  window.setHeroName=setName;
  if(nm)setName(nm.textContent,document.documentElement.lang==='ar');
  if(!rm&&'IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}})},{threshold:.15,rootMargin:'0px 0px -6% 0px'});
    var els=document.querySelectorAll('.work .cap,.work .h2,.proc .cap,.proc .h2,.ct .cap,.ct .say,.ct>div>a,.chat');
    [].forEach.call(els,function(e){e.classList.add('rv')});
    [].forEach.call(document.querySelectorAll('.pc'),function(e,i){e.style.setProperty('--d',(i*.14)+'s');e.classList.add('rv')});
    document.querySelectorAll('.rv').forEach(function(e){io.observe(e)});
  }
})();