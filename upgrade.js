/* Sunnah With Zohaib — professional upgrade v96 (additive only).
   Audit 2026-12-29: existing search only searched folder items (no Quran
   verses, filters, highlight, history); no personal library notes/backup;
   no quiz; settings had no theme system/arabic size/storage; no offline
   indicator. This file adds those without touching existing order/settings.
   No religious text is invented: quiz facts carry references, search reads
   only content already in the app (QuranEnc/HadeethEnc sourced). */
(function(){
'use strict';
var VERSION='v104';
var T={
ur:{deep:'🔎 گہری تلاش',deepD:'قرآن کی آیت، حدیث، دعا، سیرت — سب میں تلاش کریں',lib:'📚 میری لائبریری',libD:'پسندیدہ، نوٹس اور بیک اپ',quiz:'❓ اسلامی کوئز',quizD:'حوالے کے ساتھ سوال جواب',adv:'⚙️ مزید ترتیبات',advD:'تھیم، عربی حرف کا سائز، ذخیرہ',all:'سب',quran:'قرآن',hadith:'حدیث',duas:'دعائیں',seerat:'سیرت/تاریخ',topics:'موضوع',searchPh:'سورت، آیت، حدیث یا دعا لکھیں…',clear:'صاف کریں',history:'پچھلی تلاش',noRes:'کوئی نتیجہ نہیں ملا۔ دوسرا لفظ آزمائیں۔',results:'نتائج',back:'← واپس',notes:'میرا نوٹ',saveNote:'نوٹ محفوظ کریں',saved:'محفوظ ہو گیا ✓',export:'بیک اپ ڈاؤن لوڈ کریں',import:'بیک اپ واپس لائیں',clearData:'میرا ڈیٹا صاف کریں',clearSure:'پسندیدہ، نوٹس اور تاریخ صاف کر دیں؟',favEmpty:'ابھی کوئی پسندیدہ نہیں۔ کسی دعا/حدیث پر ❤️ دبائیں۔',recent:'حال ہی میں دیکھا',lastRead:'آخری پڑھی ہوئی جگہ',score:'اسکور',next:'اگلا سوال',restart:'دوبارہ شروع کریں',correct:'درست! ✓',wrong:'غلط۔ درست جواب: ',ref:'حوالہ',theme:'تھیم',light:'روشن',dark:'تاریک',system:'سسٹم',arSize:'عربی حرف کا سائز',trSize:'ترجمے کا سائز',storage:'آف لائن ذخیرہ',version:'ورژن',offline:'📴 انٹرنیٹ بند ہے — ایپ آف لائن چل رہی ہے',online:'✓ انٹرنیٹ واپس آ گیا',libSearch:'لائبریری میں تلاش…',quizDone:'کوئز مکمل!',of:'میں سے',question:'سوال'},
en:{deep:'🔎 Deep Search',deepD:'Search Quran verses, hadith, duas and seerah',lib:'📚 My Library',libD:'Favorites, notes and backup',quiz:'❓ Islamic Quiz',quizD:'Questions with references',adv:'⚙️ More Settings',advD:'Theme, Arabic size, storage',all:'All',quran:'Quran',hadith:'Hadith',duas:'Duas',seerat:'Seerah/History',topics:'Topics',searchPh:'Type a surah, verse, hadith or dua…',clear:'Clear',history:'Recent searches',noRes:'No results. Try another word.',results:'results',back:'← Back',notes:'My note',saveNote:'Save note',saved:'Saved ✓',export:'Download backup',import:'Restore backup',clearData:'Clear my data',clearSure:'Clear favorites, notes and history?',favEmpty:'No favorites yet. Tap ❤️ on any dua or hadith.',recent:'Recently viewed',lastRead:'Last read',score:'Score',next:'Next question',restart:'Restart',correct:'Correct! ✓',wrong:'Wrong. Correct answer: ',ref:'Reference',theme:'Theme',light:'Light',dark:'Dark',system:'System',arSize:'Arabic font size',trSize:'Translation font size',storage:'Offline storage',version:'Version',offline:'📴 You are offline — the app keeps working',online:'✓ Back online',libSearch:'Search your library…',quizDone:'Quiz complete!',of:'of',question:'Question'},
ko:{deep:'🔎 깊은 검색',deepD:'꾸란 구절, 하디스, 두아, 시라 검색',lib:'📚 내 라이브러리',libD:'즐겨찾기, 메모, 백업',quiz:'❓ 이슬람 퀴즈',quizD:'출처가 있는 질문',adv:'⚙️ 추가 설정',advD:'테마, 아랍어 크기, 저장공간',all:'전체',quran:'꾸란',hadith:'하디스',duas:'두아',seerat:'시라/역사',topics:'주제',searchPh:'구절, 하디스 또는 두아 입력…',clear:'지우기',history:'최근 검색',noRes:'결과가 없습니다.',results:'개 결과',back:'← 뒤로',notes:'내 메모',saveNote:'메모 저장',saved:'저장됨 ✓',export:'백업 다운로드',import:'백업 복원',clearData:'내 데이터 지우기',clearSure:'즐겨찾기, 메모, 기록을 지울까요?',favEmpty:'즐겨찾기가 없습니다.',recent:'최근 본 항목',lastRead:'마지막 읽은 곳',score:'점수',next:'다음 질문',restart:'다시 시작',correct:'정답! ✓',wrong:'오답. 정답: ',ref:'출처',theme:'테마',light:'라이트',dark:'다크',system:'시스템',arSize:'아랍어 글자 크기',trSize:'번역 글자 크기',storage:'오프라인 저장공간',version:'버전',offline:'📴 오프라인입니다 — 앱은 계속 작동합니다',online:'✓ 온라인으로 돌아왔습니다',libSearch:'라이브러리 검색…',quizDone:'퀴즈 완료!',of:'/',question:'질문'}};
function L(){try{return T[lang]||T.en;}catch(e){return T.en;}}
function esc2(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function mainEl(){return document.getElementById('main');}
function head(title,desc){return '<button class="back" id="upgBack">'+esc2(L().back)+'</button><div class="sec-head"><h2>'+esc2(title)+'</h2><p>'+esc2(desc)+'</p></div>';}
function bindBack(){var b=document.getElementById('upgBack');if(b)b.onclick=function(){try{view='home';home();}catch(e){location.hash='';}};window.scrollTo(0,0);}

/* ---------- preferences: theme system + font scales ---------- */
function applyUpgradePrefs(){
  var theme=localStorage.getItem('swz-theme')||'';
  if(theme==='system'){var dark=window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches;document.body.classList.toggle('dark',dark);}
  else if(theme==='dark')document.body.classList.add('dark');
  else if(theme==='light')document.body.classList.remove('dark');
  document.documentElement.style.setProperty('--swz-ar-scale',localStorage.getItem('swz-ar-scale')||'1');
  document.documentElement.style.setProperty('--swz-tr-scale',localStorage.getItem('swz-tr-scale')||'1');
}
if(window.matchMedia)matchMedia('(prefers-color-scheme: dark)').addEventListener&&matchMedia('(prefers-color-scheme: dark)').addEventListener('change',applyUpgradePrefs);

/* ---------- offline indicator ---------- */
function offlineBanner(){
  var el=document.getElementById('swzOffline');
  if(!el){el=document.createElement('div');el.id='swzOffline';el.setAttribute('role','status');document.body.appendChild(el);}
  function show(msg,keep){el.textContent=msg;el.classList.add('show');if(!keep)setTimeout(function(){el.classList.remove('show');},3500);}
  window.addEventListener('offline',function(){show(L().offline,true);});
  window.addEventListener('online',function(){show(L().online,false);});
  if(!navigator.onLine)show(L().offline,true);
}

/* ---------- deep search ---------- */
var HADITH_KEYS=['bukhari','muslim','abudawud','tirmidhi','nasai','ibnmajah','ahmad','hadith','riyad'];
var SEERAT_KEYS=['seerat','anbiya','ghazwaat','islamic-history','sahaba','history'];
function catOf(k){if(HADITH_KEYS.some(function(x){return k.indexOf(x)>=0;}))return 'hadith';if(SEERAT_KEYS.some(function(x){return k.indexOf(x)>=0;}))return 'seerat';if(/dua|azkaar|munajat|subah|sham|namaz|zikr|darood/.test(k))return 'duas';return 'topics';}
function highlight(text,q){var t=esc2(text);if(!q)return t;var i=t.toLowerCase().indexOf(q.toLowerCase());if(i<0)return t;return t.slice(0,i)+'<mark>'+t.slice(i,i+q.length)+'</mark>'+t.slice(i+q.length);}
function snippet(text,q){text=String(text||'');var i=text.toLowerCase().indexOf(q.toLowerCase());if(i<0)return text.slice(0,140);return (i>40?'…':'')+text.slice(Math.max(0,i-40),i+110)+'…';}
function normSearch(s){return String(s||'').toLowerCase()
  .replace(/[\u064B-\u065F\u0670\u0640\u06D6-\u06ED]/g,'')
  .replace(/[إأآٱٰ]/g,'ا').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/ى/g,'ي').replace(/ة/g,'ه')
  .replace(/[۰-۹]/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d);})
  .replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d);});}
function saveSearchHist(q){var h=[];try{h=JSON.parse(localStorage.getItem('swz-search-hist')||'[]');}catch(e){}
  h=[q].concat(h.filter(function(x){return x!==q;})).slice(0,8);
  try{localStorage.setItem('swz-search-hist',JSON.stringify(h));}catch(e){}}
/* Asal gehra search: Quran surah/ayat + tamam folders. Homepage box aur
   Gehri Talash dono yehi istemal karte hain, jhoota dawa nahi. */
function searchAll(q,cat){
  var ql=normSearch(q.trim()),hits=[];
  if(ql.length<2)return hits;
  try{
    if(cat==='all'||cat==='quran'){
      var ref=q.trim().match(/^(\d{1,3})\s*[:\/]\s*(\d{1,3})$/);
      if(ref&&typeof SURAH_NAMES!=='undefined'){
        var rs=+ref[1]-1,ra=+ref[2]-1;
        if(SURAH_NAMES[rs]&&ra>=0&&ra<SURAH_NAMES[rs][3])
          hits.push({cat:'quran',title:'Quran '+(rs+1)+':'+(ra+1)+' — '+SURAH_NAMES[rs][1],sub:SURAH_NAMES[rs][0],go:function(){quranSurahView(rs,ra,'tafsir');}});
      }
      if(typeof SURAH_NAMES!=='undefined')SURAH_NAMES.forEach(function(sn,i){
        if(normSearch(sn[0]+' '+sn[1]+' '+sn[2]+' surah '+(i+1)+' سورة '+(i+1)).indexOf(ql)>=0)
          hits.push({cat:'quran',title:(i+1)+'. '+sn[1]+' — '+sn[0],sub:sn[3]+(lang==='ur'?' آیات':lang==='ko'?' 구절':' ayat'),go:function(){quranSurahView(i,0,'tafsir');}});
      });
      if(typeof QURAN_FULL!=='undefined'&&ql.length>=3){
        outer:for(var s2=0;s2<114;s2++){var sura=QURAN_FULL[s2];if(!sura)continue;
          for(var a=0;a<sura.length;a++){var x=sura[a];
            var hay=normSearch(x[0]+' '+x[1]+' '+x[2]+' '+(x[3]||''));
            if(hay.indexOf(ql)>=0){(function(s2,a,x){hits.push({cat:'quran',title:'Quran '+(s2+1)+':'+(a+1)+' — '+SURAH_NAMES[s2][1],sub:snippet(x[2]||x[1],q),go:function(){quranSurahView(s2,a,'tafsir');}});})(s2,a,x);
              if(hits.length>=60)break outer;}}}
      }
    }
    if(cat!=='quran'&&typeof DATA!=='undefined'){
      Object.keys(DATA).forEach(function(k){
        if(cat!=='all'&&catOf(k)!==cat)return;
        if(normSearch(fTitle(k)).indexOf(ql)>=0&&hits.length<80)
          hits.push({cat:catOf(k),title:(DATA[k].icon||'')+' '+fTitle(k),sub:DATA[k].items.length+' items',go:(function(k){return function(){render(k);};})(k)});
        DATA[k].items.forEach(function(it,i){
          var tr={};try{tr=trOf(k+':'+i)||{};}catch(e){}
          var hay=normSearch(it.n+' '+(it.a||'')+' '+(it.u||'')+' '+(it.i||'')+' '+(tr.ne||'')+' '+(tr.ue||'')+' '+(tr.nk||'')+' '+(tr.uk||''));
          if(hay.indexOf(ql)>=0&&hits.length<80)
            hits.push({cat:catOf(k),title:it.n||tr.ne||k,sub:fTitle(k)+' · '+snippet(it.u||tr.ue||it.a||'',q),go:(function(k){return function(){render(k);};})(k)});
        });
      });
    }
  }catch(e){}
  return hits;
}
function renderHits(box,hits,q){
  var l=L();
  box.innerHTML='<p><b>'+hits.length+' '+esc2(l.results)+'</b></p>'+(hits.length?hits.slice(0,60).map(function(h,i){
    return '<button class="upg-result" data-i="'+i+'">'+highlight(h.title,q)+'<small>'+esc2(l[h.cat]||h.cat)+' · '+highlight(h.sub,q)+'</small></button>';}).join('')
    :'<p class="empty-note">'+esc2(l.noRes)+'</p>');
  box.querySelectorAll('.upg-result').forEach(function(b){b.onclick=function(){saveSearchHist(q);hits[+b.dataset.i].go();};});
}
function deepSearchView(){
  var l=L(),m=mainEl();try{view='deepsearch';current=null;}catch(e){}
  var hist=[];try{hist=JSON.parse(localStorage.getItem('swz-search-hist')||'[]');}catch(e){}
  m.innerHTML=head(l.deep,l.deepD)+
  '<div class="upg-box"><input class="upg-input" id="upgQ" type="search" placeholder="'+esc2(l.searchPh)+'" aria-label="'+esc2(l.deep)+'">'+
  '<div class="upg-chips" id="upgCats">'+['all','quran','hadith','duas','seerat','topics'].map(function(c,i){return '<button class="upg-chip'+(i===0?' active':'')+'" data-c="'+c+'">'+esc2(l[c])+'</button>';}).join('')+'</div>'+
  (hist.length?'<p><b>'+esc2(l.history)+':</b></p><div class="upg-chips">'+hist.map(function(h){return '<button class="upg-chip" data-h="'+esc2(h)+'">'+esc2(h)+'</button>';}).join('')+'</div>':'')+
  '<button class="upg-btn gold" id="upgClear">'+esc2(l.clear)+'</button><div id="upgRes" aria-live="polite"></div></div>'+
  '<p class="partner">Content from IslamHouse.com, QuranEnc.com and HadeethEnc.com</p>';
  bindBack();
  var cat='all',timer=null;
  var inp=document.getElementById('upgQ'),box=document.getElementById('upgRes');
  function run(){var q=inp.value.trim();if(q.length<2){box.innerHTML='';return;}renderHits(box,searchAll(q,cat),q);}
  inp.addEventListener('input',function(){clearTimeout(timer);timer=setTimeout(run,250);});
  m.querySelectorAll('#upgCats .upg-chip').forEach(function(b){b.onclick=function(){
    m.querySelectorAll('#upgCats .upg-chip').forEach(function(x){x.classList.remove('active');});
    b.classList.add('active');cat=b.dataset.c;run();};});
  m.querySelectorAll('[data-h]').forEach(function(b){b.onclick=function(){inp.value=b.dataset.h;run();};});
  document.getElementById('upgClear').onclick=function(){inp.value='';box.innerHTML='';inp.focus();};
  inp.focus();
}
/* Homepage search box: sirf menu/folder nahi, poori app search hoti hai */
function injectHomeSearch(){
  var inp=document.getElementById('searchInput');
  if(!inp||inp.dataset.deepSearch)return;
  var box=document.getElementById('searchResults');if(!box)return;
  inp.dataset.deepSearch='1';
  var l=L();inp.placeholder=l.searchPh;inp.setAttribute('aria-label',l.deep);
  var tools=document.createElement('div');tools.className='home-search-tools';tools.style.display='none';
  tools.innerHTML='<div class="upg-chips" id="homeCats">'+['all','quran','hadith','duas','seerat','topics'].map(function(c,i){return '<button type="button" class="upg-chip'+(i===0?' active':'')+'" data-c="'+c+'">'+esc2(l[c])+'</button>';}).join('')+
    '<button type="button" class="upg-chip" id="homeClear">'+esc2(l.clear)+'</button></div><div class="upg-chips" id="homeHist"></div>';
  box.parentNode.insertBefore(tools,box);
  var cat='all',timer=null;
  function showHist(){
    var hist=[];try{hist=JSON.parse(localStorage.getItem('swz-search-hist')||'[]');}catch(e){}
    var hb=tools.querySelector('#homeHist');
    hb.innerHTML=hist.length?'<small><b>'+esc2(l.history)+':</b></small>'+hist.map(function(h){return '<button type="button" class="upg-chip" data-h="'+esc2(h)+'">'+esc2(h)+'</button>';}).join(''):'';
    hb.querySelectorAll('[data-h]').forEach(function(b){b.onclick=function(){inp.value=b.dataset.h;run();};});
  }
  function run(){
    var q=inp.value.trim();
    if(q.length<2){box.innerHTML='';tools.style.display='none';return;}
    tools.style.display='';renderHits(box,searchAll(q,cat),q);
  }
  inp.oninput=function(){clearTimeout(timer);timer=setTimeout(run,250);};
  inp.addEventListener('focus',function(){if(inp.value.trim().length>=2){tools.style.display='';showHist();}});
  tools.querySelectorAll('#homeCats [data-c]').forEach(function(b){b.onclick=function(){
    tools.querySelectorAll('#homeCats [data-c]').forEach(function(x){x.classList.remove('active');});
    b.classList.add('active');cat=b.dataset.c;run();};});
  tools.querySelector('#homeClear').onclick=function(){inp.value='';box.innerHTML='';tools.style.display='none';inp.focus();};
}

/* ---------- personal library: favorites + notes + backup ---------- */
function notes(){try{return JSON.parse(localStorage.getItem('swz-notes')||'{}');}catch(e){return{};}}
function libraryView(){
  var l=L(),m=mainEl();try{view='library';current=null;}catch(e){}
  var ids=[];try{ids=[...favSet()].filter(function(id){return itemOf(id);});}catch(e){}
  var nt=notes(),last=null,recent=[];
  try{last=JSON.parse(localStorage.getItem('swz-quran-last')||'null');}catch(e){}
  try{recent=JSON.parse(localStorage.getItem('swz-recent')||'[]');}catch(e){}
  m.innerHTML=head(l.lib,l.libD)+
  '<div class="upg-box"><input class="upg-input" id="libQ" type="search" placeholder="'+esc2(l.libSearch)+'" aria-label="'+esc2(l.libSearch)+'">'+
  (last?'<p><b>'+esc2(l.lastRead)+':</b> Quran '+(last.s+1)+':'+(last.a+1)+' <button class="upg-btn" id="libResume">▶</button></p>':'')+
  (recent.length?'<p><b>'+esc2(l.recent)+':</b> '+recent.map(function(k){try{return esc2(fTitle(k));}catch(e){return esc2(k);}}).join(' · ')+'</p>':'')+
  '<div id="libList">'+(ids.length?ids.map(function(id){
      var k=id.split(':')[0],it=itemOf(id);
      return '<div class="upg-libitem" data-text="'+esc2(((it.n||'')+' '+(it.u||'')+' '+(nt[id]||'')).toLowerCase())+'"><p class="search-folder">'+esc2(DATA[k].icon)+' '+esc2(fTitle(k))+'</p>'+cardHTML(k,it,+id.split(':')[1])+
      '<textarea class="upg-note" data-note="'+esc2(id)+'" placeholder="'+esc2(l.notes)+'" rows="2">'+esc2(nt[id]||'')+'</textarea>'+
      '<button class="upg-btn" data-savenote="'+esc2(id)+'">'+esc2(l.saveNote)+'</button> <span data-msg="'+esc2(id)+'"></span></div>';
    }).join(''):'<p class="empty-note">'+esc2(l.favEmpty)+'</p>')+'</div>'+
  '<hr><button class="upg-btn" id="libExport">'+esc2(l.export)+'</button>'+
  '<label class="upg-btn gold" style="display:inline-block">'+esc2(l.import)+'<input type="file" id="libImport" accept="application/json" hidden></label>'+
  '<button class="upg-btn danger" id="libClear">'+esc2(l.clearData)+'</button></div>';
  bindBack();try{bindCards(m);}catch(e){}
  var rb=document.getElementById('libResume');if(rb)rb.onclick=function(){quranSurahView(last.s,last.a,'tafsir');};
  m.querySelectorAll('[data-savenote]').forEach(function(b){b.onclick=function(){
    var id=b.dataset.savenote,ta=m.querySelector('[data-note="'+id+'"]'),n=notes();
    if(ta.value.trim())n[id]=ta.value.trim();else delete n[id];
    localStorage.setItem('swz-notes',JSON.stringify(n));
    m.querySelector('[data-msg="'+id+'"]').textContent=l.saved;};});
  document.getElementById('libQ').addEventListener('input',function(e){
    var q=e.target.value.trim().toLowerCase();
    m.querySelectorAll('.upg-libitem').forEach(function(el){el.style.display=!q||el.dataset.text.indexOf(q)>=0?'':'none';});});
  document.getElementById('libExport').onclick=function(){
    var data={app:'Sunnah With Zohaib',version:VERSION,exported:new Date().toISOString(),
      favorites:JSON.parse(localStorage.getItem('swz-fav')||'[]'),notes:notes(),
      searchHistory:JSON.parse(localStorage.getItem('swz-search-hist')||'[]'),
      recent:JSON.parse(localStorage.getItem('swz-recent')||'[]'),
      quranLast:JSON.parse(localStorage.getItem('swz-quran-last')||'null'),
      language:localStorage.getItem('swz-sel-lang')||'ur'};
    var a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
    a.download='sunnah-with-zohaib-backup.json';a.click();
    setTimeout(function(){URL.revokeObjectURL(a.href);},4000);};
  document.getElementById('libImport').addEventListener('change',function(e){
    var f=e.target.files[0];if(!f)return;
    f.text().then(function(txt){var d=JSON.parse(txt);
      if(d.app!=='Sunnah With Zohaib')throw new Error('bad');
      if(Array.isArray(d.favorites))localStorage.setItem('swz-fav',JSON.stringify(d.favorites));
      if(d.notes)localStorage.setItem('swz-notes',JSON.stringify(d.notes));
      if(Array.isArray(d.searchHistory))localStorage.setItem('swz-search-hist',JSON.stringify(d.searchHistory));
      if(Array.isArray(d.recent))localStorage.setItem('swz-recent',JSON.stringify(d.recent));
      if(d.quranLast)localStorage.setItem('swz-quran-last',JSON.stringify(d.quranLast));
      libraryView();}).catch(function(){alert(l.noRes);});});
  document.getElementById('libClear').onclick=function(){
    if(!confirm(l.clearSure))return;
    ['swz-fav','swz-notes','swz-search-hist','swz-recent','swz-quran-last','swz-last-folder'].forEach(function(k){localStorage.removeItem(k);});
    libraryView();};
}

/* ---------- quiz: verified facts with references only ---------- */
var QUIZ=[
{cat:'Quran',ur:{q:'Quran ki pehli surat kaun si hai?',o:['Surah Al-Fatiha','Surah Al-Baqarah','Surah Ya-Sin','Surah Al-Ikhlas'],e:'Quran ki pehli surat Al-Fatiha hai, 7 ayat.'},en:{q:'What is the first surah of the Quran?',o:['Surah Al-Fatiha','Surah Al-Baqarah','Surah Ya-Sin','Surah Al-Ikhlas'],e:'The first surah is Al-Fatiha, with 7 verses.'},a:0,ref:'Quran 1:1-7'},
{cat:'Quran',ur:{q:'Quran ki sab se lambi surat kaun si hai?',o:['Surah Aal-e-Imran','Surah Al-Baqarah','Surah An-Nisa','Surah Al-Kahf'],e:'Al-Baqarah sab se lambi hai, 286 ayat.'},en:{q:'What is the longest surah of the Quran?',o:['Surah Aal-e-Imran','Surah Al-Baqarah','Surah An-Nisa','Surah Al-Kahf'],e:'Al-Baqarah is the longest, with 286 verses.'},a:1,ref:'Quran 2:1-286'},
{cat:'Quran',ur:{q:'Pehli wahi ka pehla lafz kya tha?',o:['Alhamdu','Iqra','Qul','Tabarak'],e:'Pehli wahi "Iqra" se shuru hui.'},en:{q:'What was the first word of the first revelation?',o:['Alhamdu','Iqra','Qul','Tabarak'],e:'The first revelation began with "Iqra" (Read).'},a:1,ref:'Quran 96:1'},
{cat:'Quran',ur:{q:'Ramadan ke rozon ka hukm kis ayat mein hai?',o:['2:183','2:255','36:1','112:1'],e:'"Tum par rozay farz kiye gaye" — 2:183.'},en:{q:'Which verse commands fasting in Ramadan?',o:['2:183','2:255','36:1','112:1'],e:'"Fasting is prescribed for you" — 2:183.'},a:0,ref:'Quran 2:183'},
{cat:'Hadith',ur:{q:'Islam ke kitne arkaan (buniyadein) hain?',o:['3','4','5','7'],e:'Islam paanch cheezon par qaim hai.'},en:{q:'How many pillars is Islam built upon?',o:['3','4','5','7'],e:'Islam is built upon five things.'},a:2,ref:'Sahih al-Bukhari 8 · Sahih Muslim 16'},
{cat:'Hadith',ur:{q:'"Aamaal ka daromadar niyyaton par hai" — ye hadees kis kitab ki pehli hadees hai?',o:['Sahih Muslim','Sahih al-Bukhari','Sunan Abi Dawud','Jami at-Tirmidhi'],e:'Ye Sahih al-Bukhari ki pehli hadees hai.'},en:{q:'"Actions are but by intentions" is the first hadith of which book?',o:['Sahih Muslim','Sahih al-Bukhari','Sunan Abi Dawud','Jami at-Tirmidhi'],e:'It is the first hadith of Sahih al-Bukhari.'},a:1,ref:'Sahih al-Bukhari 1'},
{cat:'Seerah',ur:{q:'Nabi ﷺ ne Makkah se hijrat karke kis sheher tashreef laye?',o:['Taif','Madinah','Khaibar','Tabuk'],e:'Hijrat Madinah ki taraf hui, wahi se Hijri saal shuru hua.'},en:{q:'To which city did the Prophet ﷺ migrate from Makkah?',o:['Taif','Madinah','Khaybar','Tabuk'],e:'The migration was to Madinah, starting the Hijri calendar.'},a:1,ref:'Sahih al-Bukhari 3906 (Hijrah)'},
{cat:'Seerah',ur:{q:'Ghazwa-e-Badr kis Hijri saal mein hua?',o:['1 Hijri','2 Hijri','3 Hijri','5 Hijri'],e:'Badr Ramadan 2 Hijri mein hua.'},en:{q:'In which Hijri year was the Battle of Badr?',o:['1 AH','2 AH','3 AH','5 AH'],e:'Badr took place in Ramadan, 2 AH.'},a:1,ref:'Quran 3:123 · Seerah (Ibn Hisham)'},
{cat:'Quran',ur:{q:'Ayat al-Kursi kis surat mein hai?',o:['Surah Al-Baqarah','Surah Al-Mulk','Surah Al-Kahf','Surah Ar-Rahman'],e:'Ayat al-Kursi 2:255 hai.'},en:{q:'In which surah is Ayat al-Kursi?',o:['Surah Al-Baqarah','Surah Al-Mulk','Surah Al-Kahf','Surah Ar-Rahman'],e:'Ayat al-Kursi is verse 2:255.'},a:0,ref:'Quran 2:255'},
{cat:'Hadith',ur:{q:'Qibla Makkah ki taraf badalne ka hukm kis surat mein aaya?',o:['Surah Al-Baqarah','Surah Al-Anfal','Surah At-Tawbah','Surah Al-Hajj'],e:'"Apna rukh Masjid al-Haram ki taraf pher lo" — 2:144.'},en:{q:'Which surah contains the command to face Makkah in prayer?',o:['Surah Al-Baqarah','Surah Al-Anfal','Surah At-Tawbah','Surah Al-Hajj'],e:'"Turn your face toward al-Masjid al-Haram" — 2:144.'},a:0,ref:'Quran 2:144'}];
QUIZ.forEach(function(q,i){q.lvl=i<4?'beginner':(i<7?'intermediate':'advanced');});
QUIZ.push(
{cat:'Quran',lvl:'beginner',ur:{q:'Surah Al-Ikhlas mein kitni ayat hain?',o:['3','4','5','6'],e:'Al-Ikhlas 4 ayat ki surat hai.'},en:{q:'How many verses are in Surah Al-Ikhlas?',o:['3','4','5','6'],e:'Al-Ikhlas has 4 verses.'},a:1,ref:'Quran 112:1-4'},
{cat:'Hadith',lvl:'beginner',ur:{q:'"Tum mein se koi momin nahi jab tak apne bhai ke liye wohi pasand na kare jo apne liye pasand karta hai" — ye hadees kis kitab mein hai?',o:['Sahih al-Bukhari','Muwatta','Musnad Ahmad','Sunan an-Nasa\'i'],e:'Ye Sahih al-Bukhari 13 hai.'},en:{q:'"None of you truly believes until he loves for his brother what he loves for himself" is in which book?',o:['Sahih al-Bukhari','Muwatta','Musnad Ahmad','Sunan an-Nasa\'i'],e:'It is Sahih al-Bukhari 13.'},a:0,ref:'Sahih al-Bukhari 13'},
{cat:'Seerah',lvl:'intermediate',ur:{q:'Sulh-e-Hudaibiyah kis Hijri saal mein hui?',o:['5 Hijri','6 Hijri','7 Hijri','8 Hijri'],e:'Sulh-e-Hudaibiyah 6 Hijri mein hui.'},en:{q:'In which Hijri year was the Treaty of Hudaybiyyah?',o:['5 AH','6 AH','7 AH','8 AH'],e:'The Treaty of Hudaybiyyah was in 6 AH.'},a:1,ref:'Quran 48:1 · Seerah (Ibn Hisham)'},
{cat:'Quran',lvl:'intermediate',ur:{q:'"Allah ke zikr se dilon ko sukoon milta hai" kis surat ki ayat hai?',o:['Ar-Ra\'d','Ya-Sin','Al-Mulk','Al-Kahf'],e:'Ye Surah Ar-Ra\'d 13:28 hai.'},en:{q:'"In the remembrance of Allah hearts find rest" is in which surah?',o:['Ar-Ra\'d','Ya-Sin','Al-Mulk','Al-Kahf'],e:'It is Surah Ar-Ra\'d 13:28.'},a:0,ref:"Quran 13:28"},
{cat:'Hadith',lvl:'advanced',ur:{q:'Sahih Muslim ki pehli hadees ka mauzu kya hai?',o:['Niyyat','Iman, Islam aur Ihsan (Hadees-e-Jibreel)','Namaz ke auqat','Zakat'],e:'Sahih Muslim ki pehli hadees Hadees-e-Jibreel hai.'},en:{q:'What is the subject of the first hadith of Sahih Muslim?',o:['Intention','Iman, Islam and Ihsan (Hadith of Jibreel)','Prayer times','Zakat'],e:'The first hadith of Sahih Muslim is the Hadith of Jibreel.'},a:1,ref:'Sahih Muslim 8'},
{cat:'Quran',lvl:'advanced',ur:{q:'Quran mein sab se zyada zikr kis nabi ka aaya hai?',o:['Ibrahim (AS)','Musa (AS)','Isa (AS)','Nuh (AS)'],e:'Quran mein Musa (AS) ka zikr sab se zyada aaya hai.'},en:{q:'Which prophet is mentioned most in the Quran?',o:['Ibrahim (AS)','Musa (AS)','Isa (AS)','Nuh (AS)'],e:'Musa (AS) is mentioned most in the Quran.'},a:1,ref:'Quran (Musa AS mentioned 136 times)'});
var LVL={ur:{beginner:'🌱 ابتدائی (آسان)',intermediate:'📗 درمیانہ',advanced:'🎓 اعلیٰ (مشکل)',choose:'اپنا درجہ چنیں'},en:{beginner:'🌱 Beginner',intermediate:'📗 Intermediate',advanced:'🎓 Advanced',choose:'Choose your level'},ko:{beginner:'🌱 초급',intermediate:'📗 중급',advanced:'🎓 고급',choose:'단계를 선택하세요'}};
function quizView(){
  var l=L(),m=mainEl();try{view='quiz';current=null;}catch(e){}
  var lv=LVL[lang]||LVL.en;
  m.innerHTML=head(l.quiz,l.quizD)+'<div class="upg-box"><h3>'+esc2(lv.choose)+'</h3>'+['beginner','intermediate','advanced'].map(function(k){var n=QUIZ.filter(function(q){return q.lvl===k;}).length;return '<button class="upg-opt" data-lvl="'+k+'">'+esc2(lv[k])+' · '+n+'</button>';}).join('')+'</div>';
  bindBack();
  m.querySelectorAll('[data-lvl]').forEach(function(b){b.onclick=function(){startQuiz(b.dataset.lvl);};});
  return;
  function startQuiz(level){
  var order=QUIZ.map(function(q,i){return i;}).filter(function(i){return QUIZ[i].lvl===level;}).sort(function(){return Math.random()-0.5;});
  var pos=0,score=0,answered=false;
  function show(){
    if(pos>=order.length){
      var best=+localStorage.getItem('swz-quiz-best')||0;
      if(score>best)localStorage.setItem('swz-quiz-best',score);
      m.innerHTML=head(l.quiz,l.quizD)+'<div class="upg-box"><h3>🎉 '+esc2(l.quizDone)+'</h3><p><b>'+esc2(l.score)+': '+score+' '+esc2(l.of)+' '+order.length+'</b></p><button class="upg-btn" id="quizAgain">'+esc2(l.restart)+'</button></div>';
      bindBack();document.getElementById('quizAgain').onclick=quizView;return;
    }
    var item=QUIZ[order[pos]],txt=item[lang]||item.en;answered=false;
    m.innerHTML=head(l.quiz,l.quizD)+'<div class="upg-box"><p><b>'+esc2(l.question)+' '+(pos+1)+' '+esc2(l.of)+' '+order.length+'</b> · '+esc2(item.cat)+' · '+esc2(l.score)+': '+score+'</p><h3>'+esc2(txt.q)+'</h3>'+
    txt.o.map(function(o,i){return '<button class="upg-opt" data-i="'+i+'">'+esc2(o)+'</button>';}).join('')+
    '<div id="quizFb" aria-live="polite"></div></div>';
    bindBack();
    m.querySelectorAll('.upg-opt').forEach(function(b){b.onclick=function(){
      if(answered)return;answered=true;var i=+b.dataset.i,right=i===item.a;
      if(right)score++;
      m.querySelectorAll('.upg-opt').forEach(function(x,j){x.classList.toggle('right',j===item.a);x.classList.toggle('wrong',j===i&&!right);});
      document.getElementById('quizFb').innerHTML='<p><b>'+esc2(right?l.correct:l.wrong+txt.o[item.a])+'</b></p><p>'+esc2(txt.e)+'</p><p><small>'+esc2(l.ref)+': '+esc2(item.ref)+'</small></p><button class="upg-btn" id="quizNext">'+esc2(l.next)+'</button>';
      document.getElementById('quizNext').onclick=function(){pos++;show();};};});
  }
  show();
  }
}

/* ---------- advanced settings ---------- */
function advSettingsView(){
  var l=L(),m=mainEl();try{view='advsettings';current=null;}catch(e){}
  var theme=localStorage.getItem('swz-theme')||'system';
  m.innerHTML=head(l.adv,l.advD)+'<div class="upg-box">'+
  '<div class="upg-set"><span>'+esc2(l.theme)+'</span><span>'+['light','dark','system'].map(function(x){
    return '<button class="upg-chip'+(theme===x?' active':'')+'" data-theme="'+x+'">'+esc2(l[x])+'</button>';}).join(' ')+'</span></div>'+
  '<div class="upg-set"><span>'+esc2(l.arSize)+'</span><input type="range" id="arScale" min="0.8" max="1.6" step="0.1" value="'+(localStorage.getItem('swz-ar-scale')||'1')+'" aria-label="'+esc2(l.arSize)+'"></div>'+
  '<div class="upg-set"><span>'+esc2(l.trSize)+'</span><input type="range" id="trScale" min="0.8" max="1.5" step="0.1" value="'+(localStorage.getItem('swz-tr-scale')||'1')+'" aria-label="'+esc2(l.trSize)+'"></div>'+
  '<div class="upg-set"><span>'+esc2({ur:'Namaz ke hisaab ka tareeqa',en:'Prayer calculation method',ko:'예배 계산 방법'}[lang]||'Prayer calculation method')+'</span><select id="upgMethod" aria-label="Prayer calculation method">'+((window.SWZ&&SWZ.METHODS)?Object.keys(SWZ.METHODS).map(function(x){return '<option'+(x===(localStorage.getItem('swz-method')||'Karachi')?' selected':'')+'>'+esc2(x)+'</option>';}).join(''):'')+'</select></div>'+
  '<div class="upg-set"><span>'+esc2(l.storage)+'</span><b id="upgStorage">…</b></div>'+
  '<div class="upg-set"><span>'+esc2(l.version)+'</span><b>Sunnah With Zohaib '+VERSION+' · Malik Zada</b></div>'+
  '<p><button class="upg-btn" id="advLib">'+esc2(l.lib)+'</button></p></div>';
  bindBack();
  m.querySelectorAll('[data-theme]').forEach(function(b){b.onclick=function(){
    localStorage.setItem('swz-theme',b.dataset.theme);
    if(b.dataset.theme==='dark')localStorage.setItem('swz-dark','1');
    if(b.dataset.theme==='light')localStorage.setItem('swz-dark','0');
    applyUpgradePrefs();advSettingsView();};});
  document.getElementById('arScale').addEventListener('input',function(e){localStorage.setItem('swz-ar-scale',e.target.value);applyUpgradePrefs();});
  document.getElementById('trScale').addEventListener('input',function(e){localStorage.setItem('swz-tr-scale',e.target.value);applyUpgradePrefs();});
  var mm=document.getElementById('upgMethod');if(mm)mm.onchange=function(){localStorage.setItem('swz-method',mm.value);};
  document.getElementById('advLib').onclick=libraryView;
  var st=document.getElementById('upgStorage');
  if(navigator.storage&&navigator.storage.estimate)navigator.storage.estimate().then(function(e){
    st.textContent=Math.round((e.usage||0)/1048576*10)/10+' MB / '+Math.round((e.quota||0)/1048576)+' MB';}).catch(function(){st.textContent='—';});
  else st.textContent='—';
}

/* ---------- entry points: drawer section + homepage tiles ---------- */
var VIEWS={deep:deepSearchView,lib:libraryView,quiz:quizView,adv:advSettingsView};
function injectDrawer(){
  var box=document.getElementById('drawerItems');if(!box||box.querySelector('.drawer-upg'))return;
  var l=L(),sec=document.createElement('div');sec.className='drawer-upg';
  sec.innerHTML='<h4>✦ Sunnah With Zohaib</h4>'+Object.keys(VIEWS).map(function(k){
    return '<button data-upg="'+k+'">'+esc2(l[k])+'</button>';}).join('');
  box.appendChild(sec);
  sec.querySelectorAll('[data-upg]').forEach(function(b){b.onclick=function(){
    try{closeDrawer();}catch(e){}VIEWS[b.dataset.upg]();};});
}
function injectHome(){
  var bar=document.querySelector('#main .searchbar');if(!bar||document.querySelector('.upg-row'))return;
  var l=L(),row=document.createElement('div');row.className='upg-row';
  row.innerHTML=Object.keys(VIEWS).map(function(k){
    var parts=l[k].split(' ');return '<button class="upg-tile" data-upg="'+k+'"><span>'+esc2(parts[0])+'</span>'+esc2(parts.slice(1).join(' '))+'</button>';}).join('');
  bar.parentNode.insertBefore(row,bar.nextSibling);
  row.querySelectorAll('[data-upg]').forEach(function(b){b.onclick=function(){VIEWS[b.dataset.upg]();};});
}

/* ---------- v99: homepage ayat copy/share, unsubscribe, lang panel keys ---------- */
function injectAyatButtons(){
  document.querySelectorAll('.dash-ayat').forEach(function(box){
    if(box.querySelector('.ayat-actions'))return;
    var ar=(box.querySelector('.dash-ayat-ar')||{}).textContent||'';
    var tr=(box.querySelector('.dash-ayat-tr')||{}).textContent||'';
    var wrap=document.createElement('div');wrap.className='ayat-actions';
    var labels={ur:['📋 نقل کریں','↗ شیئر کریں','نقل ہو گیا ✓'],en:['📋 Copy','↗ Share','Copied ✓'],ko:['📋 복사','↗ 공유','복사됨 ✓']};
    var lb=labels[lang]||labels.en;
    wrap.innerHTML='<button type="button" class="ayat-btn" data-ayat="copy">'+esc2(lb[0])+'</button><button type="button" class="ayat-btn" data-ayat="share">'+esc2(lb[1])+'</button><small class="ayat-src">Content from QuranEnc.com</small>';
    box.appendChild(wrap);
    var text=ar.trim()+'\n'+tr.trim()+'\n— Sunnah With Zohaib\nhttps://zaibimalik01.github.io/Sunnah-With-Zohaib/';
    wrap.querySelector('[data-ayat="copy"]').onclick=function(ev){
      var btn=ev.currentTarget;
      function done(){btn.textContent=lb[2];setTimeout(function(){btn.textContent=lb[0];},2000);}
      if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text).then(done).catch(done);
      else{var ta=document.createElement('textarea');ta.value=text;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');}catch(e){}ta.remove();done();}
    };
    wrap.querySelector('[data-ayat="share"]').onclick=function(){
      if(navigator.share)navigator.share({title:'Sunnah With Zohaib',text:text}).catch(function(){});
      else if(navigator.clipboard)navigator.clipboard.writeText(text).catch(function(){});
    };
  });
}

/* Footer selected zaban mein (Sir 2026-12-29): Urdu ho to Urdu script */
function localizeFooter(){
  var F={
  ur:{imp:'اہم روابط',islamkya:'اسلام کیا ہے؟',quran:'قرآن مجید',hadith:'حدیث کی کتابیں',duas:'روزانہ کی دعائیں',history:'سیرت اور اسلامی تاریخ',kids:'بچوں کے لیے',sawal:'اسلامی سوال و جواب',prayer:'نماز کے اوقات',qibla:'قبلے کی سمت',calendar:'ہجری کیلنڈر',settings:'ترتیبات',about:'ہمارے بارے میں',privacy:'پرائیویسی پالیسی',copyright:'کاپی رائٹ پالیسی',copy:'تمام حقوق محفوظ ہیں۔',made:'محبت سے بنایا ❤️ از',content:'مواد از'},
  en:{imp:'Important links',islamkya:'What is Islam?',quran:'The Holy Quran',hadith:'Hadith Books',duas:'Daily Duas',history:'Seerah & Islamic History',kids:'For Children',sawal:'Islam Q&A',prayer:'Prayer Times',qibla:'Qibla Direction',calendar:'Hijri Calendar',settings:'Settings',about:'About Us',privacy:'Privacy Policy',copyright:'Copyright Policy',copy:'All rights reserved.',made:'Made with ❤️ by',content:'Content from'},
  ko:{imp:'중요한 링크',islamkya:'이슬람이란?',quran:'성 꾸란',hadith:'하디스 책',duas:'일일 두아',history:'시라와 이슬람 역사',kids:'어린이를 위해',sawal:'이슬람 Q&A',prayer:'예배 시간',qibla:'키블라 방향',calendar:'히즈리 달력',settings:'설정',about:'소개',privacy:'개인정보 정책',copyright:'저작권 정책',copy:'모든 권리 보유.',made:'❤️ 제작',content:'콘텐츠 출처'},
  ar:{imp:'روابط مهمة',islamkya:'ما هو الإسلام؟',quran:'القرآن الكريم',hadith:'كتب الحديث',duas:'أدعية يومية',history:'السيرة والتاريخ الإسلامي',kids:'للأطفال',sawal:'أسئلة وأجوبة إسلامية',prayer:'أوقات الصلاة',qibla:'اتجاه القبلة',calendar:'التقويم الهجري',settings:'الإعدادات',about:'من نحن',privacy:'سياسة الخصوصية',copyright:'سياسة حقوق النشر',copy:'جميع الحقوق محفوظة.',made:'صُنع بـ ❤️ بواسطة',content:'المحتوى من'}};
  var f=F[lang]||F.en;
  document.querySelectorAll('.fcol h3').forEach(function(h){if(h.textContent!==f.imp)h.textContent=f.imp;});
  document.querySelectorAll('[data-foot]').forEach(function(b){var v=f[b.getAttribute('data-foot')];if(v&&b.textContent!==v)b.textContent=v;});
  var cl=document.getElementById('copyLine');
  if(cl){var yr=new Date().getFullYear();var want='© '+yr+' Sunnah With Zohaib. '+f.copy+'<br>'+f.made+' <b>Malik Zada</b>';if(cl.innerHTML!==want)cl.innerHTML=want;}
  var par=document.querySelector('footer .partner');
  if(par){var links=par.querySelectorAll('a');if(links.length===3){var and=lang==='ur'?' اور ':lang==='ar'?' و ':lang==='ko'?' 및 ':' and ';var want2=f.content+' <a href="https://islamhouse.com" target="_blank" rel="noopener">IslamHouse.com</a>، <a href="https://quranenc.com" target="_blank" rel="noopener">QuranEnc.com</a>'+and+'<a href="https://hadeethenc.com" target="_blank" rel="noopener">HadeethEnc.com</a>';if(par.innerHTML!==want2)par.innerHTML=want2;}}
}
function injectUnsubscribe(){
  var note=document.getElementById('mailNote');
  if(!note||document.getElementById('mailUnsub'))return;
  var labels={ur:'ان سبسکرائب کرنا ہو تو اس ای میل پر "Unsubscribe" لکھ کر بھیج دیں، آپ کا نام فہرست سے ہٹا دیا جائے گا۔ آپ کا نام اور ای میل کسی دوسرے سبسکرائبر کو کبھی نظر نہیں آتا۔',
  en:'To unsubscribe, email us with the word "Unsubscribe" and you will be removed from the list. Your name and email are never shown to other subscribers.',
  ko:'구독을 취소하려면 "Unsubscribe"라고 이메일로 보내주세요. 이름과 이메일은 다른 구독자에게 표시되지 않습니다.'};
  var p=document.createElement('p');p.id='mailUnsub';p.className='mail-unsub';
  p.innerHTML=esc2(labels[lang]||labels.en)+' <a href="mailto:sunnahwithzaibi@gmail.com?subject=Unsubscribe">sunnahwithzaibi@gmail.com</a>';
  note.parentNode.insertBefore(p,note.nextSibling);
}
document.addEventListener('keydown',function(e){
  if(e.key==='Escape'){var sh=document.getElementById('langSheet');if(sh&&!sh.hidden){sh.hidden=true;var b=document.querySelector('.lang-select-btn');if(b)b.focus();}}
});

function init(){
  applyUpgradePrefs();offlineBanner();injectDrawer();injectHome();injectHomeSearch();injectAyatButtons();injectUnsubscribe();localizeFooter();
  var mo=new MutationObserver(function(){injectDrawer();injectHome();injectHomeSearch();injectAyatButtons();injectUnsubscribe();localizeFooter();});
  mo.observe(document.body,{childList:true,subtree:true});
  /* skip link for keyboard/screen-reader users */
  if(!document.querySelector('.skip-link')){
    var a=document.createElement('a');a.className='skip-link';a.href='#main';a.textContent='Skip to content';
    document.body.insertBefore(a,document.body.firstChild);}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
window.SWZUpgrade={version:VERSION,deepSearch:deepSearchView,library:libraryView,quiz:quizView,settings:advSettingsView};
})();
