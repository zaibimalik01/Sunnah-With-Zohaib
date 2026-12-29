/* Noor Assistant — Sunnah With Zohaib ka offline assistant.
   Koi API key, koi backend, koi paisa nahi. Jawab app ke apne live data
   (DATA folders, QURAN_FULL, prayer calculation) se banta hai, is liye
   nayi cheez add ho to assistant ko khud pata chal jata hai — alag
   hard-coded list nahi hai. App se bahir ka sawal ho to saaf mana karta
   hai, khud se kuch nahi banata, mufti hone ka dawa nahi karta.
   Zaban: selected zaban mein jawab. Urdu/English/Korean/Arabic mukammal;
   baqi 119 zabanon mein assistant ke jumlay app ke UI pack ke alfaaz se
   bante hain, Quran tarjuma maujood ho to wohi, warna English fallback
   saaf label ke saath. */
(function(){
'use strict';
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function sel(){try{return selLang;}catch(e){return localStorage.getItem('swz-sel-lang')||'ur';}}
function base(){var s=sel();return ['ur','en','ko','ar'].indexOf(s)>=0?s:'en';}
function ui(){try{return (window.SWZ_UI||{})[sel()]||{};}catch(e){return{};}}
function norm(s){return String(s||'').toLowerCase()
  .replace(/[ً-ٰٟـۖ-ۭ]/g,'')
  .replace(/[إأآٱٰ]/g,'ا').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ھ/g,'ہ')
  .replace(/[۰-۹]/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d);})
  .replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d);});}

var T={
ur:{name:'🌙 Noor Assistant',desc:'ایپ کے اندر کی ہر چیز پوچھیں — قرآن، حدیث، دعا، نماز، زکوٰۃ۔ آف لائن، مفت، حوالے کے ساتھ۔',
 salaam:'وعلیکم السلام ورحمۃ اللہ! میں Noor Assistant ہوں، Sunnah With Zohaib کا آف لائن مددگار۔ ایپ میں جو کچھ ہے وہ سب مجھے معلوم ہے، حوالے کے ساتھ بتاؤں گا۔',
 hello:'السلام علیکم! میں Noor Assistant ہوں۔ قرآن کی آیت، حدیث، دعا، نماز کے اوقات، قبلہ، زکوٰۃ — ایپ کی کوئی بھی چیز پوچھیں، میں ایپ کے اپنے خزانے سے حوالے کے ساتھ جواب دوں گا۔',
 ph:'اپنا سوال لکھیں یا بول کر پوچھیں…',
 send:'بھیجیں',voice:'🎤 بول کر پوچھیں',listening:'سن رہا ہوں… بولیں',voiceNo:'اس فون/براؤزر میں آواز کی پہچان دستیاب نہیں ہے۔ لکھ کر سوال بھیج دیں، میں جواب دوں گا۔',
 voiceErr:'آواز سمجھ نہیں آئی۔ دوبارہ بولیں یا لکھ کر بھیج دیں۔',
 notInApp:'یہ چیز اس ایپ میں نہیں ہے، اس لیے میں اس کا جواب نہیں دوں گا — خود سے کچھ بنانا میرے اصول کے خلاف ہے۔ ایپ کے اندر قرآن، حدیث، دعائیں، سیرت، نماز، قبلہ، زکوٰۃ اور کوئز موجود ہے، ان میں سے کچھ پوچھیں۔',
 mufti:'میں مفتی نہیں ہوں اور فتویٰ نہیں دے سکتا۔ میں صرف ایپ میں موجود قرآن، حدیث اور دعائیں حوالے کے ساتھ دکھا سکتا ہوں۔ دینی مسئلے کے لیے کسی مستند عالم سے پوچھیں۔',
 found:'ایپ میں یہ ملا ہے، حوالے کے ساتھ۔ دبائیں تو وہی جگہ کھل جائے گی:',
 open:'کھولیں',ref:'حوالہ',fallback:'(انگریزی متبادل — اس زبان میں ترجمہ ایپ میں موجود نہیں)',
 clear:'بات چیت صاف کریں',examples:'مثال کے سوال:',
 ex:['سورۃ الکہف دکھاؤ','13:28 والی آیت','نیت والی حدیث','سونے کی دعا','نماز کا وقت کیا ہے','قبلہ کس طرف ہے','500000 روپے پر زکوٰۃ کتنی ہوگی','آج کی ہجری تاریخ'],
 nextPrayer:'اگلی نماز',inTime:'میں باقی',place:'جگہ',qiblaIs:'قبلہ اس سمت میں ہے',fromNorth:'شمال سے',dist:'مکہ سے فاصلہ',km:'کلومیٹر',
 zakat:'زکوٰۃ کے لیے ایپ میں کیلکولیٹر موجود ہے: کرنسی چنیں، سونا، چاندی اور نقدی لکھیں، حساب خود ہو جائے گا۔ نیچے دبا کر کھولیں۔',
 tasbeeh:'تسبیح کاؤنٹر ایپ میں موجود ہے، ہدف کے ساتھ۔ نیچے دبا کر کھولیں۔',
 quiz:'اسلامی کوئز ایپ میں ہے، ابتدائی، درمیانے اور اعلیٰ درجوں میں، ہر جواب حوالے کے ساتھ۔',
 today:'آج',folders:'فولڈر',items:'چیزیں',help:'میں یہ سب بتا سکتا ہوں:',loading:'قرآن کا ڈیٹا لوڈ ہو رہا ہے، ایک لمحہ رک کر دوبارہ پوچھیں۔'},
en:{name:'🌙 Noor Assistant',desc:'Ask about anything inside the app — Quran, hadith, duas, prayer, zakat. Offline, free, with references.',
 salaam:'Wa alaikum assalam wa rahmatullah! I am Noor Assistant, the offline helper of Sunnah With Zohaib. I know everything inside this app and answer with references.',
 hello:'Assalamu alaikum! I am Noor Assistant. Ask me for a Quran verse, a hadith, a dua, prayer times, qibla or zakat — I answer only from this app, with references.',
 ph:'Type your question or tap the mic…',
 send:'Send',voice:'🎤 Ask by voice',listening:'Listening… speak now',voiceNo:'Voice recognition is not available on this phone/browser. Please type your question and I will answer.',
 voiceErr:'I could not hear that clearly. Please speak again or type it.',
 notInApp:'That is not inside this app, so I will not answer it — I never make things up. Inside the app you will find Quran, hadith, duas, seerah, prayer times, qibla, zakat and a quiz; ask me about any of those.',
 mufti:'I am not a mufti and cannot give fatwas. I can only show you the Quran, hadith and duas that are inside this app, with references. For a religious ruling, please ask a qualified scholar.',
 found:'Here is what I found inside the app, with references. Tap to open that exact place:',
 open:'Open',ref:'Reference',fallback:'(English fallback — translation in this language is not in the app)',
 clear:'Clear conversation',examples:'Example questions:',
 ex:['Show Surah Al-Kahf','Verse 13:28','Hadith about intentions','Dua for sleeping','What is the prayer time','Which way is the qibla','Zakat on 500000 rupees','Today\'s Hijri date'],
 nextPrayer:'Next prayer',inTime:'remaining',place:'Place',qiblaIs:'The qibla is in this direction',fromNorth:'from North',dist:'Distance to Makkah',km:'km',
 zakat:'The app has a zakat calculator: choose your currency, enter gold, silver and cash, and it works out the amount. Tap below to open it.',
 tasbeeh:'The app has a tasbeeh counter with a target. Tap below to open it.',
 quiz:'The app has an Islamic Quiz in Beginner, Intermediate and Advanced levels, every answer with a reference.',
 today:'Today',folders:'folders',items:'items',help:'I can tell you about all of this:',loading:'The Quran data is still loading; please ask again in a moment.'},
ko:{name:'🌙 Noor Assistant',desc:'앱 안의 모든 것을 물어보세요 — 꾸란, 하디스, 두아, 예배, 자카트. 오프라인, 무료, 출처 포함.',
 salaam:'와 알라이쿰 앗살람 와 라흐마툴라! 저는 Sunnah With Zohaib의 오프라인 도우미 Noor Assistant입니다. 앱 안의 모든 것을 알고 출처와 함께 답합니다.',
 hello:'앗살라무 알라이쿰! 저는 Noor Assistant입니다. 꾸란 구절, 하디스, 두아, 예배 시간, 키블라, 자카트를 물어보세요. 이 앱 안에서만 출처와 함께 답합니다.',
 ph:'질문을 입력하거나 마이크를 누르세요…',
 send:'보내기',voice:'🎤 음성으로 질문',listening:'듣고 있습니다… 말씀하세요',voiceNo:'이 휴대폰/브라우저에서는 음성 인식이 없습니다. 글로 질문해 주세요.',
 voiceErr:'잘 듣지 못했습니다. 다시 말씀하시거나 글로 써 주세요.',
 notInApp:'그것은 이 앱 안에 없어서 답하지 않겠습니다. 저는 지어내지 않습니다. 앱 안에는 꾸란, 하디스, 두아, 시라, 예배 시간, 키블라, 자카트, 퀴즈가 있습니다.',
 mufti:'저는 무프티가 아니며 파트와를 줄 수 없습니다. 앱 안의 꾸란, 하디스, 두아만 출처와 함께 보여드립니다. 종교적 판단은 자격 있는 학자에게 물어보세요.',
 found:'앱 안에서 찾은 것입니다, 출처 포함. 누르면 그곳이 열립니다:',
 open:'열기',ref:'출처',fallback:'(English fallback — 이 언어 번역은 앱에 없습니다)',
 clear:'대화 지우기',examples:'예시 질문:',
 ex:['Surah Al-Kahf 보여줘','13:28 구절','의도에 대한 하디스','잠자는 두아','예배 시간이 언제인가요','키블라는 어느 쪽인가요','자카트 계산 방법','오늘 히즈리 날짜'],
 nextPrayer:'다음 예배',inTime:'남음',place:'장소',qiblaIs:'키블라는 이 방향입니다',fromNorth:'북쪽 기준',dist:'메카까지 거리',km:'km',
 zakat:'앱에 자카트 계산기가 있습니다. 통화를 고르고 금, 은, 현금을 입력하면 계산됩니다. 아래를 눌러 여세요.',
 tasbeeh:'앱에 목표가 있는 타스비 카운터가 있습니다. 아래를 눌러 여세요.',
 quiz:'앱에 초급, 중급, 고급 이슬람 퀴즈가 있고 모든 답에 출처가 있습니다.',
 today:'오늘',folders:'폴더',items:'개',help:'이 모든 것을 알려드릴 수 있습니다:',loading:'꾸란 데이터를 불러오는 중입니다. 잠시 후 다시 물어보세요.'},
ar:{name:'🌙 Noor Assistant',desc:'اسأل عن كل ما داخل التطبيق — القرآن والحديث والأدعية والصلاة والزكاة. دون إنترنت، مجانًا، مع المراجع.',
 salaam:'وعليكم السلام ورحمة الله! أنا Noor Assistant، مساعد Sunnah With Zohaib دون إنترنت. أعرف كل ما داخل هذا التطبيق وأجيب مع المراجع.',
 hello:'السلام عليكم! أنا Noor Assistant. اسألني عن آية أو حديث أو دعاء أو أوقات الصلاة أو القبلة أو الزكاة، وأجيب من هذا التطبيق فقط مع المراجع.',
 ph:'اكتب سؤالك أو اضغط الميكروفون…',
 send:'إرسال',voice:'🎤 اسأل بصوتك',listening:'أستمع… تكلّم الآن',voiceNo:'التعرف على الصوت غير متاح في هذا الهاتف/المتصفح. اكتب سؤالك وسأجيب.',
 voiceErr:'لم أسمع بوضوح. تكلّم مرة أخرى أو اكتب السؤال.',
 notInApp:'هذا غير موجود داخل التطبيق، فلن أجيب عنه — لا أختلق شيئًا أبدًا. داخل التطبيق تجد القرآن والحديث والأدعية والسيرة وأوقات الصلاة والقبلة والزكاة والاختبار.',
 mufti:'لست مفتيًا ولا أستطيع إصدار الفتاوى. أعرض فقط ما داخل التطبيق من قرآن وحديث وأدعية مع المراجع. للحكم الشرعي اسأل عالمًا مؤهلًا.',
 found:'هذا ما وجدته داخل التطبيق مع المراجع. اضغط ليفتح الموضع نفسه:',
 open:'افتح',ref:'المرجع',fallback:'(English fallback — الترجمة بهذه اللغة غير موجودة في التطبيق)',
 clear:'مسح المحادثة',examples:'أسئلة مثال:',
 ex:['أرني سورة الكهف','الآية 13:28','حديث النية','دعاء النوم','ما وقت الصلاة','أين اتجاه القبلة','كيف أحسب الزكاة','تاريخ اليوم الهجري'],
 nextPrayer:'الصلاة القادمة',inTime:'متبقٍ',place:'المكان',qiblaIs:'القبلة في هذا الاتجاه',fromNorth:'من الشمال',dist:'المسافة إلى مكة',km:'كيلومتر',
 zakat:'في التطبيق حاسبة زكاة: اختر العملة وأدخل الذهب والفضة والنقد فيُحسب المبلغ. اضغط بالأسفل لفتحها.',
 tasbeeh:'في التطبيق عدّاد تسبيح مع هدف. اضغط بالأسفل لفتحه.',
 quiz:'في التطبيق اختبار إسلامي بمستويات مبتدئ ومتوسط ومتقدم، وكل جواب مع مرجعه.',
 today:'اليوم',folders:'مجلدات',items:'عناصر',help:'أستطيع أن أخبرك عن كل هذا:',loading:'بيانات القرآن تُحمَّل الآن، اسأل بعد لحظة.'}};
function L(){
  var b=base();if(b!=='en'||sel()==='en')return T[b];
  /* Baqi 119 zabanen: jumlay UI pack ke alfaaz se, English fallback saaf */
  var u=ui(),t=Object.assign({},T.en);
  var q=u.quran||'Quran',h=u.hadith||'Hadith',d=u.duas||'Duas',p=u.prayerTimes||u.prayer||'Prayer',s=u.search||'Search';
  t.desc=q+' · '+h+' · '+d+' · '+p+' · '+(u.qibla||'Qibla')+' · Zakat';
  t.hello='Assalamu alaikum! Noor Assistant — '+s+': '+q+', '+h+', '+d+', '+p+'. '+T.en.fallback;
  t.salaam=t.hello;
  t.ph=s+'… '+q+', '+h+', '+d;
  t.send=s;t.examples=s+':';
  t.ex=['Surah Al-Kahf','13:28','Hadith',d,p,u.qibla||'Qibla','Zakat',u.calendar||'Hijri'];
  t.found=s+' — '+q+' · '+h+' · '+d+':';
  t.open=u.readMore||'Open';t.ref=u.translation||'Reference';
  t.clear=u.reset||'Clear';t.today=u.today||'Today';t.folders=u.folders||'folders';
  t.nextPrayer=u.nextPrayer||'Next prayer';t.place=u.home||'Place';
  t.help=q+' · '+h+' · '+d+' · '+p+' · '+(u.tasbeeh||'Tasbeeh')+' · '+(u.qibla||'Qibla')+' · Zakat · Quiz';
  return t;
}
function isFallbackLang(){return ['ur','en','ko','ar'].indexOf(sel())<0;}

/* ---------- live data helpers (nayi cheez khud shamil) ---------- */
function folders(){try{return Object.keys(DATA).filter(function(k){return DATA[k]&&DATA[k].items;});}catch(e){return[];}}
function totalItems(){return folders().reduce(function(n,k){return n+DATA[k].items.length;},0);}
function itemTitle(k,it){try{var tr=trOf(k+':'+DATA[k].items.indexOf(it))||{};
  if(sel()==='ur')return it.n;if(sel()==='ko')return tr.nk||tr.ne||it.n;return tr.ne||it.n;}catch(e){return it.n;}}
function itemText(k,it){try{var tr=trOf(k+':'+DATA[k].items.indexOf(it))||{};
  if(sel()==='ur')return it.u||'';if(sel()==='ko')return tr.uk||tr.ue||it.u||'';return tr.ue||it.u||'';}catch(e){return it.u||'';}}
function verseTr(s,a){
  var it=QURAN_FULL[s][a];
  if(sel()==='ur')return {t:it[1],fb:false};
  if(sel()==='ko')return {t:it[3]||it[2],fb:!it[3]};
  if(sel()==='ar')return {t:'',fb:false};
  if(sel()==='en')return {t:it[2],fb:false};
  try{var pack=QPACK[sel()+':'+s];if(pack&&pack[a])return {t:pack[a],fb:false};}catch(e){}
  return {t:it[2],fb:true};
}
function verseCard(s,a){
  var it=QURAN_FULL[s][a],tr=verseTr(s,a),l=L();
  return {title:'Quran '+(s+1)+':'+(a+1)+' — '+SURAH_NAMES[s][1],ar:it[0],
    tr:tr.t+(tr.fb?' '+l.fallback:''),ref:'Quran '+(s+1)+':'+(a+1)+' · Content from QuranEnc.com',
    go:{type:'verse',s:s,a:a}};
}
var STOP='kya hai hain ka ki ke ko mein me se aur ya the a an of in on is are what show me tell please dikhao batao bataein mujhe chahiye wala wali kaun konsi kis kab kahan kaise kese how when where which give find search ayat verse surah hadees hadith dua دعا آیت سورت حدیث کیا ہے ہیں کا کی کے کو میں سے اور دکھاؤ بتاؤ مجھے چاہیے کون کونسی کس کب کہاں کیسے';
var SYN={sonay:'سونے نیند sleep',sona:'سونے نیند',neend:'نیند سونے sleep',sleep:'سونے نیند',sleeping:'سونے نیند',
 khana:'کھانا eating food',khanay:'کھانا',eating:'کھانا',safar:'سفر travel',travel:'سفر',subah:'صبح morning',morning:'صبح',
 sham:'شام evening',evening:'شام',hifazat:'حفاظت protection',protection:'حفاظت',rizq:'رزق provision',bemari:'بیماری شفا illness',
 shifa:'شفا بیماری',ghar:'گھر home',masjid:'مسجد mosque',wuzu:'وضو wudu',wudu:'وضو',barish:'بارش rain',rain:'بارش',
 safar2:'سفر',bukhari:'بخاری',muslim:'مسلم',tirmidhi:'ترمذی',abudawud:'ابوداود',nasai:'نسائی',ibnmajah:'ابن ماجہ'};
function tokens(q){var base=norm(q).split(/[^a-z0-9\u0600-\u06FF\uAC00-\uD7A3]+/).filter(function(w){return w.length>=2&&STOP.indexOf(w)<0;});
  var out=base.slice();base.forEach(function(w){if(SYN[w])out=out.concat(SYN[w].split(' '));});return out;}
function score(hay,toks){var h=norm(hay),n=0;toks.forEach(function(w){if(h.indexOf(w)>=0)n+=w.length;});return n;}

function searchCards(q){
  var toks=tokens(q),cards=[];
  if(!toks.length)return cards;
  /* Quran ayat */
  try{
    if(typeof QURAN_FULL!=='undefined'){
      var best=[];
      for(var s=0;s<114;s++){var sura=QURAN_FULL[s];if(!sura)continue;
        for(var a=0;a<sura.length;a++){var x=sura[a];
          var sc=score(x[0]+' '+x[1]+' '+x[2]+' '+(x[3]||''),toks);
          if(sc>=6)best.push({sc:sc,s:s,a:a});}}
      best.sort(function(p,r){return r.sc-p.sc;});
      best.slice(0,2).forEach(function(b){cards.push(verseCard(b.s,b.a));});
    }
  }catch(e){}
  /* tamam folders: hadees, dua, azkaar, seerat, tareekh, sab */
  var hits=[];
  folders().forEach(function(k){
    DATA[k].items.forEach(function(it,i){
      var tr={};try{tr=trOf(k+':'+i)||{};}catch(e){}
      var sc=score(it.n+' '+(it.a||'')+' '+(it.u||'')+' '+(it.i||'')+' '+(tr.ne||'')+' '+(tr.ue||'')+' '+(tr.nk||'')+' '+(tr.uk||''),toks);
      if(score(it.n+' '+(tr.ne||''),toks)>0)sc+=10;
      if(sc>=4)hits.push({sc:sc,k:k,it:it});
    });
  });
  hits.sort(function(p,r){return r.sc-p.sc;});
  var seen={};
  hits.forEach(function(h){
    if(cards.length>=4||seen[h.k+':'+h.it.n])return;seen[h.k+':'+h.it.n]=1;
    var txt=itemText(h.k,h.it);
    cards.push({title:itemTitle(h.k,h.it),ar:h.it.a||'',tr:txt.slice(0,420),
      ref:fTitle(h.k)+(h.it.i?' · '+String(h.it.i).slice(0,160):''),go:{type:'folder',k:h.k}});
  });
  return cards;
}

/* ---------- guftagu + hisaab (v105, Sir 2026-12-29) ---------- */
function ctxGet(){try{return JSON.parse(localStorage.getItem('swz-noor-ctx')||'{}');}catch(e){return{};}}
function ctxSet(c){try{localStorage.setItem('swz-noor-ctx',JSON.stringify(c));}catch(e){}}
function fmt(n){return Math.round(n).toLocaleString('en-IN');}
function parseAmounts(q){
  var nq=norm(q).replace(/,/g,''),out=[];
  var re=/(\d+(?:\.\d+)?)\s*(کروڑ|لاکھ|ہزار|crore|lakh|lac|thousand|million|k)?/g,m;
  while((m=re.exec(nq))){
    var v=parseFloat(m[1]),u=m[2]||'';
    if(u==='کروڑ'||u==='crore')v*=1e7;
    else if(u==='لاکھ'||u==='lakh'||u==='lac')v*=1e5;
    else if(u==='ہزار'||u==='thousand'||u==='k')v*=1e3;
    else if(u==='million')v*=1e6;
    if(v>0)out.push(v);
  }
  return out;
}
function zakatAnswer(q){
  var l=L(),nq=norm(q),b=base();
  var amounts=parseAmounts(q);
  var goldG=0,silverG=0;
  var gm=nq.match(/(\d+(?:\.\d+)?)\s*(tola|تولہ|تولے|gram|grams|گرام)?\s*(sona|gold|سونے|سونا)/)||nq.match(/(sona|gold|سونے|سونا)\s*(\d+(?:\.\d+)?)\s*(tola|تولہ|تولے|gram|grams|گرام)?/);
  var sm=nq.match(/(\d+(?:\.\d+)?)\s*(tola|تولہ|تولے|gram|grams|گرام)?\s*(chandi|silver|چاندی)/)||nq.match(/(chandi|silver|چاندی)\s*(\d+(?:\.\d+)?)\s*(tola|تولہ|تولے|gram|grams|گرام)?/);
  function grams(m){if(!m)return 0;var num=parseFloat(m[1])||parseFloat(m[2])||0;var unit=(m[2]||m[3]||'');
    if(/tola|تول/.test(unit)||(!unit&&num<=100))return num*11.664;return num;}
  goldG=grams(gm);silverG=grams(sm);
  var ctx=ctxGet();
  var follow=/aur|اور|mila|ملا|plus|add|بھی/.test(nq)&&ctx.topic==='zakat'&&amounts.length;
  var cash=0;
  if(!goldG&&!silverG)cash=amounts.reduce(function(a,v){return a+v;},0);
  else cash=amounts.filter(function(v){return v>1000;}).reduce(function(a,v){return a+v;},0);
  if(follow&&ctx.cash)cash+=ctx.cash;
  if(!cash&&!goldG&&!silverG){
    if(ctx.topic==='zakat'&&ctx.cash)cash=ctx.cash;
    else return null;
  }
  ctxSet({topic:'zakat',cash:cash,goldG:goldG,silverG:silverG});
  var lines=[];
  if(b==='ur'){
    lines.push('حساب کر کے بتاتا ہوں، سر۔ زکوٰۃ کی شرح ڈھائی فیصد (2.5٪) ہے۔');
    if(cash)lines.push('نقدی/مال: '+fmt(cash)+' روپے\nزکوٰۃ: '+fmt(cash)+' × 2.5٪ = '+fmt(cash*0.025)+' روپے');
    if(goldG)lines.push('سونا: '+goldG.toFixed(2)+' گرام ('+(goldG/11.664).toFixed(2)+' تولہ)۔ سونے کا نصاب 87.48 گرام (ساڑھے سات تولہ) ہے۔ '+(goldG>=87.48?'نصاب پورا ہے، زکوٰۃ: '+(goldG*0.025).toFixed(2)+' گرام سونا یا اس کی قیمت۔':'نصاب سے کم ہے، صرف اس سونے پر زکوٰۃ فرض نہیں، البتہ دوسرے مال کے ساتھ مل کر نصاب پورا ہو تو حساب لگے گا۔'));
    if(silverG)lines.push('چاندی: '+silverG.toFixed(2)+' گرام ('+(silverG/11.664).toFixed(2)+' تولہ)۔ چاندی کا نصاب 612.36 گرام (ساڑھے باون تولہ) ہے۔ '+(silverG>=612.36?'نصاب پورا ہے، زکوٰۃ: '+(silverG*0.025).toFixed(2)+' گرام چاندی یا اس کی قیمت۔':'نصاب سے کم ہے، صرف اس چاندی پر زکوٰۃ فرض نہیں۔'));
    lines.push('نصاب کی یاد دہانی: سونا 87.48 گرام، چاندی 612.36 گرام۔ نقدی کا نصاب چاندی کی قیمت سے بنتا ہے، اس لیے ایپ کے زکوٰۃ کیلکولیٹر میں آج کی قیمت لکھ کر حتمی حساب بھی دیکھ لیں۔ قرض ہو تو پہلے گھٹا کر حساب ہوتا ہے۔');
  }else if(b==='ko'){
    lines.push('계산해 드립니다. 자카트 비율은 2.5%입니다.');
    if(cash)lines.push('금액: '+fmt(cash)+'\n자카트: '+fmt(cash)+' × 2.5% = '+fmt(cash*0.025));
    if(goldG)lines.push('금: '+goldG.toFixed(2)+'g. 니사브는 87.48g입니다. '+(goldG>=87.48?'니사브를 넘었습니다. 자카트: '+(goldG*0.025).toFixed(2)+'g.':'니사브보다 적습니다.'));
    if(silverG)lines.push('은: '+silverG.toFixed(2)+'g. 니사브는 612.36g입니다. '+(silverG>=612.36?'니사브를 넘었습니다. 자카트: '+(silverG*0.025).toFixed(2)+'g.':'니사브보다 적습니다.'));
    lines.push('현금 니사브는 은 가격으로 정해지니 앱 계산기에서 오늘 가격으로 확인하세요.');
  }else if(b==='ar'){
    lines.push('أحسب لك. نسبة الزكاة 2.5٪.');
    if(cash)lines.push('المال: '+fmt(cash)+'\nالزكاة: '+fmt(cash)+' × 2.5٪ = '+fmt(cash*0.025));
    if(goldG)lines.push('الذهب: '+goldG.toFixed(2)+' غرام، والنصاب 87.48 غرام. '+(goldG>=87.48?'بلغ النصاب، الزكاة '+(goldG*0.025).toFixed(2)+' غرام.':'أقل من النصاب.'));
    if(silverG)lines.push('الفضة: '+silverG.toFixed(2)+' غرام، والنصاب 612.36 غرام. '+(silverG>=612.36?'بلغ النصاب، الزكاة '+(silverG*0.025).toFixed(2)+' غرام.':'أقل من النصاب.'));
    lines.push('نصاب النقد يُحسب بسعر الفضة، فتحقق في حاسبة التطبيق بسعر اليوم.');
  }else{
    lines.push('Here is the calculation. Zakat is 2.5%.');
    if(cash)lines.push('Wealth: '+fmt(cash)+'\nZakat: '+fmt(cash)+' × 2.5% = '+fmt(cash*0.025));
    if(goldG)lines.push('Gold: '+goldG.toFixed(2)+' g ('+(goldG/11.664).toFixed(2)+' tola). Gold nisab is 87.48 g (7.5 tola). '+(goldG>=87.48?'Nisab reached, zakat: '+(goldG*0.025).toFixed(2)+' g of gold or its value.':'Below nisab on its own.'));
    if(silverG)lines.push('Silver: '+silverG.toFixed(2)+' g ('+(silverG/11.664).toFixed(2)+' tola). Silver nisab is 612.36 g (52.5 tola). '+(silverG>=612.36?'Nisab reached, zakat: '+(silverG*0.025).toFixed(2)+' g of silver or its value.':'Below nisab on its own.'));
    lines.push('Cash nisab depends on the silver price, so confirm the final amount in the app zakat calculator with today\'s price. Debts are deducted first.');
  }
  return {text:lines.join('\n'),cards:[{title:'🧮 Zakat',tr:'',ref:'Sunnah With Zohaib',go:{type:'tool',v:'zakat'}}]};
}
function chatAnswer(q){
  var l=L(),nq=norm(q),b=base();
  var totalAyat=0;try{totalAyat=SURAH_NAMES.reduce(function(n,x){return n+x[3];},0);}catch(e){}
  if(/kaise ho|kese ho|how are you|کیسے ہو|حال کیسا|잘 지내|كيف حالك/.test(nq))
    return {text:b==='ur'?'الحمد للہ، میں ٹھیک ہوں سر۔ آپ سنائیں، آج ایپ میں کیا دیکھنا چاہیں گے؟ قرآن، حدیث، دعا یا نماز کا وقت؟':b==='ko'?'알함두릴라, 잘 지냅니다. 오늘 앱에서 무엇을 보시겠어요?':b==='ar'?'الحمد لله، أنا بخير. ماذا تريد أن ترى في التطبيق اليوم؟':'Alhamdulillah, I am well. What would you like to see in the app today — Quran, hadith, a dua, or prayer times?',cards:[]};
  if(/shukriya|thank|جزاک|شکریہ|감사|شكرا/.test(nq))
    return {text:b==='ur'?'جزاک اللہ خیراً سر۔ جب چاہیں پوچھ لیجیے گا، میں یہیں ہوں۔':b==='ko'?'자자칼라후 카이란. 언제든 물어보세요.':b==='ar'?'جزاك الله خيرًا. اسألني متى شئت.':'JazakAllahu khayran. Ask me any time, I am here.',cards:[]};
  if(/allah hafiz|خدا حافظ|اللہ حافظ|goodbye|bye|안녕히|مع السلامة/.test(nq))
    return {text:b==='ur'?'اللہ حافظ سر۔ اللہ آپ کی حفاظت فرمائے۔':b==='ko'?'알라 하피즈.':b==='ar'?'في أمان الله.':'Allah Hafiz. May Allah protect you.',cards:[]};
  if(/app mein kya|app me kya|is app|ایپ میں کیا|اس ایپ|what is in.*app|what.*app.*have|앱에 뭐|ماذا في التطبيق|features|خصوصیات/.test(nq))
    return {text:(b==='ur'?'اس ایپ Sunnah With Zohaib میں یہ سب ہے سر:\n• پورا قرآن مجید، 114 سورتیں'+(totalAyat?', '+fmt(totalAyat)+' آیات':'')+'، ترجمہ اور تفسیر\n• حدیث کی کتابیں، دعائیں اور اذکار\n• سیرت، تاریخ اور اسلام کیا ہے\n• نماز کے اوقات، قبلہ، ہجری کیلنڈر\n• زکوٰۃ کیلکولیٹر، تسبیح، اسلامی کوئز\n• میری لائبریری اور گہری تلاش\nکل '+folders().length+' فولڈر اور '+fmt(totalItems())+' چیزیں ہیں۔ جس چیز کا نام لیں، میں وہیں لے جاؤں گا۔':
      b==='ko'?'이 앱에는 꾸란 114수라, 하디스, 두아, 시라, 예배 시간, 키블라, 자카트 계산기, 타스비, 퀴즈가 있습니다. 폴더 '+folders().length+'개, 항목 '+fmt(totalItems())+'개입니다.':
      b==='ar'?'في هذا التطبيق القرآن كاملًا 114 سورة، والحديث والأدعية والسيرة وأوقات الصلاة والقبلة وحاسبة الزكاة والتسبيح والاختبار. '+folders().length+' مجلدًا و'+fmt(totalItems())+' عنصرًا.':
      'Inside Sunnah With Zohaib you will find:\n• The complete Quran, 114 surahs'+(totalAyat?', '+fmt(totalAyat)+' ayat':'')+', translation and tafsir\n• Hadith books, duas and adhkar\n• Seerah, history and What is Islam\n• Prayer times, qibla, Hijri calendar\n• Zakat calculator, tasbeeh, Islamic Quiz\n• My Library and deep search\nIn total '+folders().length+' folders and '+fmt(totalItems())+' items. Name anything and I will take you there.'),cards:[]};
  if(/kis ne banayi|kis ne banaya|who made|who created|کس نے بنائی|누가 만들|من صنع|developer|malik zada|ملک زادہ/.test(nq))
    return {text:b==='ur'?'یہ ایپ Sunnah With Zohaib سر ملک زادہ نے بنائی ہے۔ نیچے بھی لکھا ہے: Made with ❤️ by Malik Zada۔':b==='ko'?'이 앱은 Malik Zada가 만들었습니다.':b==='ar'?'صنع هذا التطبيق Malik Zada.':'This app, Sunnah With Zohaib, was made by Malik Zada.',cards:[]};
  if(/offline|internet|انٹرنیٹ|آف لائن|오프라인|دون إنترنت/.test(nq))
    return {text:b==='ur'?'جی سر، یہ ایپ اور میں دونوں آف لائن چلتے ہیں۔ ایک بار کھل جائے تو قرآن، حدیث، دعائیں اور حساب سب بغیر انٹرنیٹ کے ملتے ہیں۔':b==='ko'?'네, 앱과 저는 오프라인으로 작동합니다.':b==='ar'?'نعم، التطبيق وأنا نعمل دون إنترنت.':'Yes, the app and I both work offline once it has opened once.',cards:[]};
  if(/kitni surah|kitni surat|how many surah|کتنی سور|몇 수라|كم سورة/.test(nq))
    return {text:b==='ur'?'قرآن مجید میں 114 سورتیں ہیں'+(totalAyat?' اور کل '+fmt(totalAyat)+' آیات ہیں':'')+'۔ ایپ میں ساری موجود ہیں، سورت کے حساب سے، پارے کے حساب سے اور ترجمہ و تفسیر کے ساتھ۔':'The Quran has 114 surahs'+(totalAyat?' and '+fmt(totalAyat)+' ayat in total':'')+', all inside the app.',cards:[]};
  if(/kahan hai|kahan milega|where is|کہاں ہے|어디|أين/.test(nq)){
    var cards=searchCards(q);
    if(cards.length)return {text:b==='ur'?'یہ یہاں ہے سر، دبائیں تو وہی جگہ کھل جائے گی:':'Here it is, tap to open that exact place:',cards:cards};
  }
  return null;
}

function prayerAnswer(){
  var l=L(),p=getPlace(),now=new Date();
  var method=localStorage.getItem('swz-method')||'Karachi';
  var asr=+localStorage.getItem('swz-asr')||2;
  var times=SWZ.prayerTimes(now,p.lat,p.lng,tzOffset(p.tz,now),{method:method,asr:asr});
  var names={ur:{fajr:'فجر',sunrise:'طلوعِ آفتاب',dhuhr:'ظہر',asr:'عصر',maghrib:'مغرب',isha:'عشاء'},
    en:{fajr:'Fajr',sunrise:'Sunrise',dhuhr:'Dhuhr',asr:'Asr',maghrib:'Maghrib',isha:'Isha'},
    ko:{fajr:'파즈르',sunrise:'일출',dhuhr:'주흐르',asr:'아스르',maghrib:'마그립',isha:'이샤'},
    ar:{fajr:'الفجر',sunrise:'الشروق',dhuhr:'الظهر',asr:'العصر',maghrib:'المغرب',isha:'العشاء'}}[base()];
  var order=['fajr','sunrise','dhuhr','asr','maghrib','isha'];
  var nowH=now.getHours()+now.getMinutes()/60;
  var next=order.filter(function(k){return k!=='sunrise'&&times[k]>nowH;})[0]||'fajr';
  var diff=(times[next]>nowH?times[next]:times[next]+24)-nowH;
  var txt=l.place+': '+p.name+'\n'+order.map(function(k){return names[k]+' — '+SWZ.formatTime(times[k]);}).join('\n')+
    '\n'+l.nextPrayer+': '+names[next]+' '+SWZ.formatTime(times[next])+' ('+Math.floor(diff)+'h '+Math.round((diff%1)*60)+'m '+l.inTime+')';
  return {text:txt,cards:[{title:'🕌 '+(ui().prayerTimes||'Prayer Times'),tr:'',ref:p.name+' · '+method,go:{type:'view',v:'prayer'}}]};
}
function qiblaAnswer(){
  var l=L(),p=getPlace(),b=SWZ.qiblaBearing(p.lat,p.lng);
  var dist='';try{dist=Math.round(SWZ.distanceKm?SWZ.distanceKm(p.lat,p.lng,21.4225,39.8262):0);}catch(e){}
  return {text:l.place+': '+p.name+'\n'+l.qiblaIs+': '+b.toFixed(1)+'° '+l.fromNorth+(dist?'\n'+l.dist+': '+dist.toLocaleString()+' '+l.km:''),
    cards:[{title:'🧭 '+(ui().qibla||'Qibla'),tr:'',ref:p.name,go:{type:'view',v:'qibla'}}]};
}
function answer(q){
  var l=L(),nq=norm(q),raw=q.trim();
  if(/^(salam|assalam|السلام|وعلیکم|وعليكم|안녕)/.test(nq))return {text:l.salaam,cards:[]};
  if(/mufti|fatwa|فتوی|مفتی|파트와/.test(nq))return {text:l.mufti,cards:[]};
  var chat=chatAnswer(raw);if(chat)return chat;
  if(/zakat|زکو|زكا|자카트/.test(nq)){var za=zakatAnswer(raw);if(za)return za;}
  var ctxF=ctxGet();
  if(ctxF.topic==='zakat'&&parseAmounts(raw).length&&/aur|اور|mila|ملا|plus|add|بھی|to phir|تو پھر/.test(nq)){var zf=zakatAnswer('zakat '+raw);if(zf)return zf;}
  if(/tum kaun|who are you|aap kaun|تم کون|آپ کون|누구|من أنت|help|madad|مدد|도움|kya kar sakte|what can you/.test(nq))
    return {text:l.hello+'\n'+l.help+' Quran (114), '+folders().length+' '+l.folders+', '+totalItems()+' '+l.items+'.',cards:[]};
  /* ayat reference 13:28 */
  var ref=raw.match(/(\d{1,3})\s*[:\/]\s*(\d{1,3})/);
  if(ref){
    if(typeof QURAN_FULL==='undefined')return {text:l.loading,cards:[]};
    var s=+ref[1]-1,a=+ref[2]-1;
    if(SURAH_NAMES[s]&&a>=0&&a<SURAH_NAMES[s][3]&&QURAN_FULL[s]&&QURAN_FULL[s][a])
      return {text:l.found,cards:[verseCard(s,a)]};
    return {text:l.notInApp,cards:[]};
  }
  if(/hijri|ہجری|هجري|히즈리|tareekh|date|تاریخ/.test(nq)){
    var ht='';try{ht=hijriText(new Date());}catch(e){}
    return {text:l.today+': '+ht+'\n'+new Date().toLocaleDateString(sel()==='ur'?'ur-PK':sel()==='ko'?'ko-KR':'en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'}),
      cards:[{title:'📅 '+(ui().calendar||'Hijri Calendar'),tr:'',ref:ht,go:{type:'view',v:'calendar'}}]};
  }
  /* surah naam/number */
  try{
    if(typeof SURAH_NAMES!=='undefined'){
      for(var i=0;i<114;i++){var sn=SURAH_NAMES[i];
        var names=[norm(sn[0]),norm(sn[1]),norm(sn[2]),norm(sn[1].replace(/^Al-/,'')),norm(sn[1].replace(/-/g,' '))];
        if(names.some(function(x){return x.length>=3&&nq.indexOf(x)>=0;})){
          if(typeof QURAN_FULL==='undefined'||!QURAN_FULL[i])return {text:l.loading,cards:[]};
          return {text:l.found,cards:[verseCard(i,0),
            {title:(i+1)+'. '+sn[1]+' — '+sn[3]+(sel()==='ur'?' آیات':sel()==='ko'?' 구절':' ayat'),tr:'',ref:'Quran '+(i+1)+' · Content from QuranEnc.com',go:{type:'verse',s:i,a:0}}]};
        }}
    }
  }catch(e){}
  if(/namaz|prayer|salah|صلاة|نماز|예배|fajr|maghrib|isha|asr|dhuhr|فجر|مغرب|عشاء/.test(nq)&&!/dua|دعا|azkaar|اذکار/.test(nq))return prayerAnswer();
  if(/qibla|قبلہ|قبلة|키블라/.test(nq))return qiblaAnswer();
  if(/zakat|زکو|زكا|자카트/.test(nq))return {text:l.zakat,cards:[{title:'🧮 Zakat',tr:'',ref:'Sunnah With Zohaib',go:{type:'tool',v:'zakat'}}]};
  if(/tasbeeh|تسبیح|تسبيح|타스비|counter/.test(nq))return {text:l.tasbeeh,cards:[{title:'📿 '+(ui().tasbeeh||'Tasbeeh'),tr:'',ref:'Sunnah With Zohaib',go:{type:'view',v:'tasbeeh'}}]};
  if(/quiz|کوئز|퀴즈|اختبار/.test(nq))return {text:l.quiz,cards:[{title:'❓ Islamic Quiz',tr:'',ref:'Sunnah With Zohaib',go:{type:'view',v:'quiz'}}]};
  /* hadees kitab + number, masalan Bukhari 1 */
  var hb=raw.match(/(bukhari|muslim|tirmidhi|abudawud|abu dawud|nasai|ibnmajah|ibn majah|بخاری|مسلم|ترمذی)\s*(\d{1,5})/i);
  if(hb){
    var book=norm(hb[1]).replace(/ /g,''),num=hb[2],found=[];
    var bookUr={bukhari:'بخاری',muslim:'مسلم',tirmidhi:'ترمذی',abudawud:'ابوداود',nasai:'نسائی',ibnmajah:'ابن ماجہ'}[book]||hb[1];
    folders().forEach(function(k){DATA[k].items.forEach(function(it){
      var hay=norm((it.i||'')+' '+(it.n||''));
      var inBook=k.indexOf(book)>=0||hay.indexOf(book)>=0||hay.indexOf(norm(bookUr))>=0;
      var hasNum=new RegExp('(^|[^0-9])'+num+'([^0-9]|$)').test(hay);
      var exact=new RegExp(book+'\\s*(hadith\\s*)?(no\\.?\\s*)?'+num+'([^0-9]|$)','i').test(it.i||'')||new RegExp('(حدیث نمبر|حديث رقم)\\s*'+num+'([^0-9]|$)').test(it.i||'');
      if(inBook&&exact)found.push({k:k,it:it,rank:k.indexOf(book)>=0?0:1});
    });});
    found.sort(function(p,r){return p.rank-r.rank;});
    if(found.length)return {text:l.found,cards:found.slice(0,3).map(function(f){
      return {title:itemTitle(f.k,f.it),ar:f.it.a||'',tr:itemText(f.k,f.it).slice(0,420),
        ref:fTitle(f.k)+' · '+String(f.it.i||'').slice(0,160),go:{type:'folder',k:f.k}};})};
    return {text:l.notInApp,cards:[]};
  }
  var cards=searchCards(raw);
  if(cards.length)return {text:l.found,cards:cards};
  return {text:l.notInApp,cards:[]};
}

/* ---------- chat screen ---------- */
function hist(){try{return JSON.parse(localStorage.getItem('swz-noor-chat')||'[]');}catch(e){return[];}}
function saveHist(h){try{localStorage.setItem('swz-noor-chat',JSON.stringify(h.slice(-40)));}catch(e){}}
function goOpen(g){
  try{
    if(g.type==='verse')quranSurahView(g.s,g.a,'tafsir');
    else if(g.type==='folder')render(g.k);
    else if(g.type==='tool'){if(window.SWZOpenTool)SWZOpenTool(g.v);}
    else if(g.v==='prayer')prayerView();
    else if(g.v==='qibla')qiblaView();
    else if(g.v==='tasbeeh')tasbeehView();
    else if(g.v==='quiz'&&window.SWZUpgrade)SWZUpgrade.quiz();
    else if(g.v==='calendar'){if(typeof calendarView==='function')calendarView();else home();}
  }catch(e){}
}
function cardHTML(c,i){
  var l=L();
  return '<div class="noor-card"><b>'+esc(c.title)+'</b>'+
    (c.ar?'<p class="noor-ar" dir="rtl" lang="ar">'+esc(c.ar)+'</p>':'')+
    (c.tr?'<p class="noor-tr">'+esc(c.tr)+'</p>':'')+
    '<small>'+esc(l.ref)+': '+esc(c.ref)+'</small>'+
    '<button type="button" class="noor-open" data-go="'+i+'">'+esc(l.open)+' ›</button></div>';
}
function noorView(){
  var l=L(),m=document.getElementById('main');
  try{view='noor';current=null;dashHeader(false);}catch(e){}
  var rtl=(sel()==='ur'||sel()==='ar');
  m.innerHTML='<button class="back" id="noorBack">'+esc((ui().back||'Back'))+'</button>'+
  '<div class="sec-head"><h2>'+esc(l.name)+'</h2><p>'+esc(l.desc)+'</p></div>'+
  '<div class="noor-box" dir="'+(rtl?'rtl':'ltr')+'">'+
  '<div class="noor-chat" id="noorChat" aria-live="polite"></div>'+
  '<p class="noor-ex-label">'+esc(l.examples)+'</p><div class="noor-ex">'+
    l.ex.map(function(x){return '<button type="button" class="noor-chip">'+esc(x)+'</button>';}).join('')+'</div>'+
  '<div class="noor-composer"><input class="noor-input" id="noorQ" type="text" placeholder="'+esc(l.ph)+'" aria-label="Noor Assistant" autocomplete="off">'+
  '<button type="button" class="noor-mic" id="noorMic" aria-label="'+esc(l.voice)+'" aria-pressed="false" title="'+esc(l.voice)+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15a3.5 3.5 0 0 0 3.5-3.5v-5a3.5 3.5 0 1 0-7 0v5A3.5 3.5 0 0 0 12 15Z"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/></svg><span class="noor-rec-dot" aria-hidden="true"></span></button>'+
  '<button type="button" class="noor-send" id="noorSend" aria-label="'+esc(l.send)+'" title="'+esc(l.send)+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 3 10.2 13.8M21 3l-6.8 18-3.4-7.2L3.6 10.4 21 3Z"/></svg></button></div>'+
  '<p class="noor-msg" id="noorMsg"></p>'+
  '<button type="button" class="noor-clear" id="noorClear">'+esc(l.clear)+'</button>'+
  '<p class="partner">Content from IslamHouse.com, QuranEnc.com and HadeethEnc.com</p></div>';
  window.scrollTo(0,0);
  var chat=document.getElementById('noorChat'),inp=document.getElementById('noorQ'),msg=document.getElementById('noorMsg');
  var allCards=[];
  function bubble(role,text,cards){
    var row=document.createElement('div');row.className='noor-row '+role;
    var d=document.createElement('div');d.className='noor-bubble '+role;
    d.innerHTML='<p>'+esc(text)+'</p>';row.appendChild(d);
    if(cards&&cards.length){
      var cc=document.createElement('div');cc.className='noor-cards';
      cc.innerHTML=cards.map(function(c){allCards.push(c);return cardHTML(c,allCards.length-1);}).join('');
      row.appendChild(cc);
    }
    chat.appendChild(row);
    row.querySelectorAll('[data-go]').forEach(function(b){b.onclick=function(){goOpen(allCards[+b.dataset.go].go);};});
    row.scrollIntoView({block:'end'});
  }
  var h=hist();
  if(h.length)h.forEach(function(x){bubble(x.r,x.t,x.c||[]);});
  else bubble('a',l.hello,[]);
  function ask(q){
    q=(q||'').trim();if(!q)return;
    bubble('u',q,[]);inp.value='';msg.textContent='';
    var ans=answer(q);
    /* dusri zaban ka Quran tarjuma cache/fetch ho to jawab refresh */
    var needsPack=isFallbackLang()&&ans.cards.some(function(c){return c.go&&c.go.type==='verse';});
    bubble('a',ans.text,ans.cards);
    var hh=hist();hh.push({r:'u',t:q});hh.push({r:'a',t:ans.text,c:ans.cards});saveHist(hh);
    if(needsPack&&typeof loadQuranSura==='function'){
      var s=ans.cards.filter(function(c){return c.go.type==='verse';})[0].go.s;
      loadQuranSura(s).then(function(pack){if(pack)noorView();}).catch(function(){});
    }
  }
  document.getElementById('noorSend').onclick=function(){ask(inp.value);};
  inp.addEventListener('keydown',function(e){if(e.key==='Enter')ask(inp.value);});
  m.querySelectorAll('.noor-chip').forEach(function(b){b.onclick=function(){ask(b.textContent);};});
  document.getElementById('noorClear').onclick=function(){saveHist([]);noorView();};
  document.getElementById('noorBack').onclick=function(){try{view='home';home();}catch(e){}};
  var micBtn=document.getElementById('noorMic'),rec=null;
  function micState(on){micBtn.classList.toggle('recording',!!on);micBtn.setAttribute('aria-pressed',on?'true':'false');}
  micBtn.onclick=function(){
    if(rec){try{rec.stop();}catch(e){}return;}
    var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
    if(!SR){msg.textContent=l.voiceNo;return;}
    try{
      rec=new SR();
      rec.lang={ur:'ur-PK',en:'en-US',ko:'ko-KR',ar:'ar-SA'}[sel()]||sel();
      rec.interimResults=false;msg.textContent=l.listening;micState(true);
      rec.onresult=function(e){msg.textContent='';ask(e.results[0][0].transcript);};
      rec.onerror=function(){msg.textContent=l.voiceErr;};
      rec.onend=function(){rec=null;micState(false);if(msg.textContent===l.listening)msg.textContent='';};
      rec.start();
    }catch(e){rec=null;micState(false);msg.textContent=l.voiceNo;}
  };
  inp.focus();
}

/* ---------- entry points: homepage tile + drawer (tartib waisi ki waisi) ---------- */
function inject(){
  var l=L();
  if(!document.getElementById('noorFab')){
    var fab=document.createElement('button');fab.id='noorFab';fab.type='button';
    fab.setAttribute('aria-label','Noor Assistant');fab.title='Noor Assistant';
    fab.innerHTML='<span aria-hidden="true">🌙</span>';
    fab.onclick=noorView;document.body.appendChild(fab);
  }
  /* Sir 2026-12-29: homepage ki bari Noor tile hata di, sirf floating icon + menu */
  document.querySelectorAll('.noor-tile').forEach(function(b){b.remove();});
  var box=document.getElementById('drawerItems');
  if(box&&!box.querySelector('[data-noor]')){
    var sec=document.createElement('div');sec.className='drawer-upg';
    sec.innerHTML='<button data-noor="1">🌙 Noor Assistant</button>';
    box.appendChild(sec);
    sec.querySelector('[data-noor]').onclick=function(){try{closeDrawer();}catch(e){}noorView();};
  }
}
function init(){
  inject();
  new MutationObserver(function(){inject();}).observe(document.body,{childList:true,subtree:true});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
window.NoorAssistant={open:noorView,answer:answer};
})();
