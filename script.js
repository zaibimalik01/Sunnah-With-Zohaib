const main=document.getElementById('main');
document.getElementById('yr').textContent=new Date().getFullYear();
const keys=Object.keys(DATA);
let selLang=localStorage.getItem('swz-sel-lang')||localStorage.getItem('swz-lang')||'ur';
let lang=['ur','en','ko'].includes(selLang)?selLang:'en';
const langInfo=()=>((window.SWZ_LANGS||[]).find(x=>x[0]===selLang)||['en','English','English','ltr',null]);
const uiPack=()=>((window.SWZ_UI||{})[selLang]||{});
const isBaseLang=()=>['ur','en','ko'].includes(selLang);
let current=null,cat='all',returnFolder=null,returnScrollY=null;
/* Malik ka naam har language mein: Urdu ملک زادہ, English Malik Zada, Korean 말릭 자다 */
const OWNER_NAME={ur:'ملک زادہ',en:'Malik Zada',ko:'말릭 자다'};
const ownerName=()=>OWNER_NAME[lang]||OWNER_NAME.en;
const UI={
ur:{dir:'rtl',folders:'📁 اذکار کے فولڈر',hint:'کسی فولڈر پر کلک کریں، اس کی دعائیں کھل جائیں گی',duas:'دعائیں',back:'← واپس فولڈر',times:'مرتبہ',tarjuma:'ترجمہ:',fazeelat:'فضیلت / اہمیت:',reset:'دوبارہ',readMore:'مزید پڑھیں ▼',readLess:'کم دکھائیں ▲',tag:'“خبردار! اللہ کے ذکر سے ہی دلوں کو سکون ملتا ہے۔” (الرعد: 28)',by:'از',dailyAyah:'📖 آج کی آیت',dailyHadith:'📜 آج کی حدیث',loading:'لوڈ ہو رہا ہے…',offline:'انٹرنیٹ نہیں ہے — آف لائن دعائیں نیچے موجود ہیں۔',fallback:'نوٹ: اس دعا کا ترجمہ فی الحال اردو میں ہے۔',cats:{all:'سب',azkaar:'اذکار و دعائیں',books:'کتبِ حدیث',history:'تاریخ و سیرت'}},
en:{dir:'ltr',folders:'📁 Dua Folders',hint:'Tap a folder to open its duas',duas:'duas',back:'← Back to Folders',times:'times',tarjuma:'Translation:',fazeelat:'Virtue / Importance:',reset:'Reset',readMore:'Read More ▼',readLess:'Show Less ▲',tag:'“Verily, in the remembrance of Allah do hearts find rest.” (Ar-Ra‘d: 28)',by:'by',dailyAyah:'📖 Ayah of the Day',dailyHadith:'📜 Hadith of the Day',loading:'Loading…',offline:'No internet — the offline duas below still work.',fallback:'Note: this dua’s translation is currently in Urdu.',cats:{all:'All',azkaar:'Azkaar & Duas',books:'Hadith Books',history:'History & Seerah'}},
ko:{dir:'ltr',folders:'📁 두아 폴더',hint:'폴더를 눌러 두아를 열어 보세요',duas:'개의 두아',back:'← 폴더로 돌아가기',times:'회',tarjuma:'번역:',fazeelat:'덕목 / 중요성:',reset:'초기화',readMore:'더 읽기 ▼',readLess:'접기 ▲',tag:'“실로 알라를 기억함으로써 마음이 평안을 얻느니라.” (아르라드: 28)',by:'제작',dailyAyah:'📖 오늘의 아야',dailyHadith:'📜 오늘의 하디스',loading:'불러오는 중…',offline:'인터넷이 없습니다 — 아래 오프라인 두아는 그대로 사용할 수 있습니다.',fallback:'참고: 이 두아의 번역은 현재 우르두어로 제공됩니다.',cats:{all:'전체',azkaar:'아즈카르와 두아',books:'하디스 책',history:'역사와 시라'}}
};
const F={
subah:{en:['Morning Azkaar','Authentic remembrances after Fajr'],ko:['아침 아즈카르','파즈르 후의 예언자적 기념']},
sham:{en:['Evening Azkaar','Authentic remembrances after Asr/Maghrib'],ko:['저녁 아즈카르','아스르/마그립 후의 예언자적 기념']},
munajat:{en:['Munajaat — Quranic Duas','Duas of the Prophets and believers in the Quran'],ko:['무나자트 — 꾸란의 두아','꾸란 속 예언자들과 신자들의 두아']},
rozmarra:{en:['Daily Life Duas','Duas for eating, sleeping, travel, home and every task'],ko:['일상생활 두아','식사, 수면, 여행, 집과 모든 일을 위한 두아']},
darood:{en:['Durood & Salaam','Virtue and words of sending blessings on the Prophet ﷺ'],ko:['두루드와 살람','예언자 ﷺ께 축복을 보내는 덕목과 문구']},
tasbeeh:{en:['Tasbeeh & Dhikr','Easy daily remembrances with great reward, with counter'],ko:['타스비와 지크르','큰 보상이 있는 쉬운 일상 기념, 카운터 포함']},
namaz:{en:['Prayer Duas','Wudu, prayer and after-prayer remembrances'],ko:['예배 두아','우두, 예배와 예배 후의 기념']},
quran:{en:['Surahs of the Quran','Complete virtuous surahs — tap Read More, works offline'],ko:['꾸란의 수라','덕목 있는 수라 전문 — 더 읽기, 오프라인 가능']},
hifazat:{en:['Protection Duas','Protection from every evil, envy and calamity'],ko:['보호 두아','모든 악과 질투와 재난으로부터의 보호']},
rizq:{en:['Rizq & Barakah','Duas for halal provision, blessing and relief'],ko:['리스크와 바라카','할랄 생계와 축복과 어려움을 위한 두아']},
ramadan:{en:['Ramadan & Hajj','Duas for fasting, Laylatul Qadr, Hajj and Umrah'],ko:['라마단과 핫즈','단식, 라일라툴 까드르, 핫즈와 움라 두아']},
mishkat:{en:['Hadiths from Mishkat al-Masabih','Selected authentic duas from Kitab ad-Da‘awaat'],ko:['미슈카트 알마사비흐의 두아','키탑 앗다아와트에서 선별한 두아']},
bukhari:{en:['Hadiths from Sahih al-Bukhari','Selected famous authentic duas with references'],ko:['사히 알부카리의 두아','출처와 함께 선별한 유명한 두아']},
muslim:{en:['Hadiths from Sahih Muslim','Selected famous authentic duas with references'],ko:['사히 무슬림의 두아','출처와 함께 선별한 유명한 두아']},
abudawud:{en:['Hadiths from Sunan Abi Dawud','Selected famous authentic duas with references'],ko:['수난 아비 다우드의 두아','출처와 함께 선별한 유명한 두아']},
tirmizi:{en:['Duas from Jami‘ at-Tirmidhi','Selected famous authentic duas with references'],ko:['자미 앗티르미디의 두아','출처와 함께 선별한 유명한 두아']},
nasai:{en:['Duas from Sunan an-Nasa’i','Selected famous authentic duas with references'],ko:['수난 안나사이의 두아','출처와 함께 선별한 유명한 두아']},
ibnmajah:{en:['Hadiths from Sunan Ibn Majah','Selected authentic duas with Urdu translation and references'],ko:['수난 이븐 마자의 두아','우르두 번역과 출처 포함']},
muwatta:{en:['Hadiths from Muwatta Imam Malik','Selected authentic duas with Urdu translation and references'],ko:['무왓타 이맘 말릭의 두아','우르두 번역과 출처 포함']},
musnadahmad:{en:['Hadiths from Musnad Ahmad','Selected authentic duas with Urdu translation and references'],ko:['무스나드 아흐마드의 두아','우르두 번역과 출처 포함']},
ibnhibban:{en:['Hadiths from Sahih Ibn Hibban','Selected authentic duas with Urdu translation and references'],ko:['사히 이븐 힙반의 두아','우르두 번역과 출처 포함']},
mustadrak:{en:['Hadiths from Mustadrak al-Hakim','Duas declared authentic by Imam al-Hakim, with references'],ko:['무스타드라크 알하킴의 두아','이맘 알하킴이 사히로 판정한 두아']},
mishkat2:{en:['More Hadiths from Mishkat','More selected authentic duas with references'],ko:['미슈카트의 추가 두아','출처와 함께 선별한 추가 두아']},
hisnehaseen:{en:['Duas from Hisn-e-Haseen','Selected authentic duas by Imam Ibn al-Jazari'],ko:['히스네 하신의 두아','이맘 이븐 알자자리의 선별 두아']},
kitabuddua:{en:['Duas from Kitab ad-Dua (Tabarani)','Selected authentic duas by Imam at-Tabarani'],ko:['키탑 앗두아 (타바라니)의 두아','이맘 앗타바라니의 선별 두아']},
amalyaum:{en:['Duas from Amal al-Yaum wal-Laylah','Selected authentic duas of Nasa’i and Ibn as-Sunni'],ko:['아말 알야움 왈라일라의 두아','나사이와 이븐 앗순니의 선별 두아']},
adhkar:{en:['Duas from Al-Adhkar (Nawawi)','Selected authentic duas by Imam an-Nawawi'],ko:['알아즈카르 (나와위)의 두아','이맘 안나와위의 선별 두아']},
anbiya:{en:['The Noble Prophets ﷺ','Lives, call and lessons of the famous Prophets in detail'],ko:['존귀한 예언자들 ﷺ','유명한 예언자들의 삶과 가르침']},
ghazwaat:{en:['Battles of the Prophet ﷺ','Details, causes and lessons of the famous expeditions'],ko:['예언자 ﷺ의 전투','유명한 원정들의 상세와 교훈']},
'islamic-history':{en:['Islamic History','Key events and personalities from the Rashidun to the Ottomans'],ko:['이슬람 역사','라시둔 시대부터 오스만 시대까지']},
seerat:{en:['Seerah of the Prophet ﷺ','From his blessed birth to his passing'],ko:['예언자 ﷺ의 시라','축복받은 탄생부터 서거까지']},
quranfull:{en:['The Complete Quran','114 surahs, 6,236 verses — with vowels and translation, works offline'],ko:['꾸란 전문','114개 수라, 6,236구절 — 모음 기호와 번역 포함, 오프라인 가능']}
};
const CAT={azkaar:['subah','sham','munajat','rozmarra','darood','tasbeeh','namaz','quran','hifazat','rizq','ramadan'],books:['mishkat','bukhari','muslim','abudawud','tirmizi','nasai','ibnmajah','muwatta','musnadahmad','ibnhibban','mustadrak','mishkat2','hisnehaseen','kitabuddua','amalyaum','adhkar'],history:['anbiya','ghazwaat','islamic-history','seerat']};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let _tCache=null,_tKey='';
const t=()=>{if(isBaseLang())return UI[lang];if(_tKey===selLang&&_tCache)return _tCache;const u=uiPack();_tCache=Object.assign({},UI.en,{dir:langInfo()[3],folders:'📁 '+(u.folders||'Dua Folders'),hint:u.hint||UI.en.hint,duas:u.duas||'duas',back:'← '+(u.back||'Back'),times:u.times||'times',tarjuma:(u.translation||'Translation')+':',fazeelat:(u.virtue||'Virtue')+':',reset:u.reset||'Reset',readMore:(u.readMore||'Read More')+' ▼',readLess:(u.readLess||'Show Less')+' ▲',dailyAyah:'📖 '+(u.dailyAyah||'Ayah of the Day'),dailyHadith:'📜 '+(u.dailyHadith||'Hadith of the Day'),loading:(u.loading||'Loading')+'…',cats:{all:u.all||'All',azkaar:u.azkaarDuas||'Azkaar & Duas',books:u.hadithBooks||'Hadith Books',history:u.historySeerah||'History & Seerah'}});_tKey=selLang;return _tCache;};

// Inline Read More (Facebook/WhatsApp style): preview stays, the rest
// continues right after it in the same paragraph. Short text gets no button.
function collapsible(text,limit,firstLine){
  text=String(text??'');
  if(text.length<=limit)return esc(text);
  let cut=-1;
  if(firstLine){
    const nl=text.indexOf('\n');
    if(nl>0&&nl<=limit)cut=nl;
  }
  if(cut<0){
    if(text.length<=limit)return esc(text);
    cut=text.lastIndexOf(' ',limit);
    const nl=text.lastIndexOf('\n',limit);
    if(nl>cut&&nl>limit*0.4)cut=nl;
    if(cut<limit*0.4)cut=limit;
  }
  const preview=text.slice(0,cut).replace(/\s+$/,'');
  let rest=text.slice(cut);
  if(!rest.startsWith('\n'))rest=' '+rest.replace(/^\s+/,'');
  if(!rest.trim())return esc(text);
  return `<span class="rm-preview">${esc(preview)}</span><span class="rm-ellipsis">… </span><span class="rm-rest" hidden>${esc(rest)}</span> <button class="read-more" type="button" aria-expanded="false">${t().readMore}</button>`;
}
document.addEventListener('click',e=>{
  const btn=e.target.closest('.read-more');if(!btn)return;
  const wrap=btn.parentElement,rest=wrap.querySelector('.rm-rest'),dots=wrap.querySelector('.rm-ellipsis');
  if(!rest)return;
  const open=rest.hidden;
  rest.hidden=!open;
  if(dots)dots.hidden=open;
  btn.textContent=open?t().readLess:t().readMore;
  btn.setAttribute('aria-expanded',open);
  btn.classList.toggle('open',open);
});
/* Mailing list har language mein apni language (Malik 2026-12-26): [title,desc,name,email,subscribe,note,success,errName,errEmail,errFail,errNet,subscribing] */
const MAIL_T=Object.assign({"ur": ["ہماری میلنگ لسٹ میں شامل ہوں", "روزانہ کی آیت، حدیث اور نئی ویڈیو کی خبر ای میل پر پائیں۔ آپ کا نام اور ای میل کسی دوسرے سبسکرائبر کو کبھی نہیں دکھایا جائے گا۔", "آپ کا نام", "ای میل ایڈریس", "سبسکرائب کریں", "Sunnah With Zohaib کی طرف سے روزانہ ای میل آئے گی۔ آپ کسی بھی وقت ان سبسکرائب کر سکتے ہیں۔", "جزاکم اللہ خیراً! آپ سبسکرائب ہو گئے ہیں۔ روزانہ کی آیت اور حدیث آپ کی ای میل پر ملے گی، ان شاء اللہ۔", "براہ کرم اپنا نام لکھیں۔", "براہ کرم درست ای میل لکھیں۔", "ابھی سبسکرائب نہیں ہو سکا۔ تھوڑی دیر بعد دوبارہ کوشش کریں۔", "انٹرنیٹ کنکشن دیکھ کر دوبارہ کوشش کریں۔", "سبسکرائب ہو رہا ہے…"], "en": ["Join our mailing list", "Get the daily verse, hadith and news of new videos by email. Your name and email will never be shown to other subscribers.", "Your name", "Email address", "Subscribe", "Daily email from Sunnah With Zohaib. You can unsubscribe at any time.", "Jazakumullah khairan! You are subscribed. The daily verse and hadith will reach your email, In shaa Allah.", "Please write your name.", "Please write a correct email.", "Could not subscribe right now. Please try again later.", "Check your internet connection and try again.", "Subscribing…"], "ko": ["메일링 리스트에 가입하세요", "매일 아야와 하디스, 새 영상 소식을 이메일로 받아 보세요. 이름과 이메일은 다른 구독자에게 절대 공개되지 않습니다.", "이름", "이메일 주소", "구독하기", "Sunnah With Zohaib에서 매일 이메일을 보내 드립니다. 언제든지 구독을 취소할 수 있습니다.", "자자쿰물라후 카이란! 구독이 완료되었습니다. 매일 아야와 하디스가 이메일로 도착합니다, 인샤알라.", "이름을 입력해 주세요.", "올바른 이메일을 입력해 주세요.", "지금은 구독할 수 없습니다. 잠시 후 다시 시도해 주세요.", "인터넷 연결을 확인하고 다시 시도해 주세요.", "구독 중…"]},{"aa":["Ni posta liistah gac","Ayroh aayah, hadiis kee cusub videooyin xaagu postaah gey. Ku migaq kee ku posta kaxxa gacaanah ma mulcinta.","Ku migaq","Posta addres","Gac","Ayro posta Sunnah With Zohaib-k. Waktih tanih gac waasak geyta.","Jazakumullah khairan! Atu gacteh. Ayroh aayah kee hadiis ku postah geyta, In shaa Allah.","Ku migaq kutub.","Sahih posta kutub.","Tahak gac ma duddumta. Lakal elle cab.","Ku internet geytam yooxox kee elle cab.","Gacaanama…"],"ak":["Ka ho wo yɛn mailing list no mu","Nya da biara asɛm, hadith ne video foforo ho amanneɛbɔ wɔ email so. Wɔrenkyerɛ wo din ne wo email nkyerɛ afoforo a wɔagye atom da.","Wo din","Email address","Gye tom","Da biara email fi Sunnah With Zohaib. Wubetumi agyae bere biara.","Jazakumullah khairan! Woagye atom. Da biara asɛm ne hadith bɛba wo email so, In shaa Allah.","Yɛ srɛ wo, kyerɛw wo din.","Yɛ srɛ wo, kyerɛw email a ɛyɛ nokware.","Yɛantumi annye atom seesei. Yɛ srɛ wo, sɔ hwɛ bio akyiri yi.","Hwɛ wo intanɛt nkitahodi na sɔ hwɛ bio.","Yɛregye atom…"],"am":["ወደ የኢሜል ዝርዝራችን ይቀላቀሉ","የዕለቱን አንቀጽ፣ ሐዲስ እና የአዳዲስ ቪዲዮዎች ዜና በኢሜል ያግኙ። ስምዎ እና ኢሜልዎ ለሌሎች ተመዝጋቢዎች በፍጹም አይታዩም።","ስምዎ","የኢሜል አድራሻ","ይመዝገቡ","ከSunnah With Zohaib ዕለታዊ ኢሜል። በማንኛውም ጊዜ ምዝገባዎን መሰረዝ ይችላሉ።","ጃዛኩሙላሁ ኸይራን! ተመዝግበዋል። የዕለቱ አንቀጽ እና ሐዲስ ወደ ኢሜልዎ ይደርሳል፣ ኢንሻ አላህ።","እባክዎ ስምዎን ይጻፉ።","እባክዎ ትክክለኛ ኢሜል ይጻፉ።","አሁን መመዝገብ አልተቻለም። እባክዎ በኋላ እንደገና ይሞክሩ።","የኢንተርኔት ግንኙነትዎን ያረጋግጡ እና እንደገና ይሞክሩ።","በመመዝገብ ላይ…"],"ar":["انضم إلى قائمتنا البريدية","احصل على الآية اليومية والحديث وأخبار الفيديوهات الجديدة عبر البريد الإلكتروني. لن يظهر اسمك وبريدك الإلكتروني أبدًا للمشتركين الآخرين.","اسمك","البريد الإلكتروني","اشترك","بريد يومي من Sunnah With Zohaib. يمكنك إلغاء الاشتراك في أي وقت.","جزاكم الله خيرًا! لقد اشتركت. ستصلك الآية اليومية والحديث إلى بريدك الإلكتروني، إن شاء الله.","يرجى كتابة اسمك.","يرجى كتابة بريد إلكتروني صحيح.","تعذر الاشتراك الآن. يرجى المحاولة مرة أخرى لاحقًا.","تحقق من اتصالك بالإنترنت وحاول مرة أخرى.","جارٍ الاشتراك…"],"as":["আমাৰ মেইলিং তালিকাত যোগদান কৰক","দৈনিক আয়াত, হাদীছ আৰু নতুন ভিডিঅ’ৰ খবৰ ইমেইলযোগে পাওক। আপোনাৰ নাম আৰু ইমেইল আন গ্ৰাহকসকলক কেতিয়াও দেখুওৱা নহ’ব।","আপোনাৰ নাম","ইমেইল ঠিকনা","সদস্য হওক","Sunnah With Zohaib-ৰ পৰা দৈনিক ইমেইল। আপুনি যিকোনো সময়তে সদস্যতা বাতিল কৰিব পাৰে।","জাযাকুমুল্লাহ খাইৰান! আপুনি সদস্য হৈছে। দৈনিক আয়াত আৰু হাদীছ আপোনাৰ ইমেইলত পাব, ইনশ্বা আল্লাহ।","অনুগ্ৰহ কৰি আপোনাৰ নাম লিখক।","অনুগ্ৰহ কৰি শুদ্ধ ইমেইল লিখক।","এতিয়া সদস্য হ’ব পৰা নগ’ল। অনুগ্ৰহ কৰি পিছত আকৌ চেষ্টা কৰক।","আপোনাৰ ইণ্টাৰনেট সংযোগ পৰীক্ষা কৰি আকৌ চেষ্টা কৰক।","সদস্য হৈ আছে…"],"az":["Poçt siyahımıza qoşulun","Gündəlik ayəni, hədisi və yeni videolar haqqında xəbərləri e-poçtla alın. Adınız və e-poçtunuz digər abunəçilərə heç vaxt göstərilməyəcək.","Adınız","E-poçt ünvanı","Abunə olun","Sunnah With Zohaib-dən gündəlik e-poçt. İstənilən vaxt abunəlikdən çıxa bilərsiniz.","Cəzakumullah xayran! Abunə oldunuz. Gündəlik ayə və hədis e-poçtunuza çatacaq, İnşallah.","Zəhmət olmasa adınızı yazın.","Zəhmət olmasa düzgün e-poçt yazın.","İndi abunə olmaq mümkün olmadı. Zəhmət olmasa sonra yenidən cəhd edin.","İnternet bağlantınızı yoxlayın və yenidən cəhd edin.","Abunə olunur…"],"bn":["আমাদের মেইলিং তালিকায় যোগ দিন","দৈনিক আয়াত, হাদিস এবং নতুন ভিডিওর খবর ইমেইলে পান। আপনার নাম ও ইমেইল অন্য গ্রাহকদের কখনো দেখানো হবে না।","আপনার নাম","ইমেইল ঠিকানা","সাবস্ক্রাইব করুন","Sunnah With Zohaib থেকে দৈনিক ইমেইল। আপনি যেকোনো সময় সাবস্ক্রিপশন বাতিল করতে পারবেন।","জাযাকুমুল্লাহু খাইরান! আপনি সাবস্ক্রাইব করেছেন। দৈনিক আয়াত ও হাদিস আপনার ইমেইলে পৌঁছাবে, ইনশাআল্লাহ।","অনুগ্রহ করে আপনার নাম লিখুন।","অনুগ্রহ করে সঠিক ইমেইল লিখুন।","এখন সাবস্ক্রাইব করা যায়নি। অনুগ্রহ করে পরে আবার চেষ্টা করুন।","আপনার ইন্টারনেট সংযোগ পরীক্ষা করে আবার চেষ্টা করুন।","সাবস্ক্রাইব করা হচ্ছে…"],"bs":["Pridružite se našoj mailing listi","Primajte dnevni ajet, hadis i vijesti o novim videozapisima e-poštom. Vaše ime i e-pošta nikada neće biti prikazani drugim pretplatnicima.","Vaše ime","Adresa e-pošte","Pretplatite se","Dnevna e-pošta od Sunnah With Zohaib. Možete se odjaviti u bilo kojem trenutku.","Džezakumullah hajran! Pretplaćeni ste. Dnevni ajet i hadis stići će na vašu e-poštu, inšallah.","Molimo upišite svoje ime.","Molimo upišite ispravnu e-poštu.","Trenutno se nije moguće pretplatiti. Molimo pokušajte kasnije ponovo.","Provjerite internetsku vezu i pokušajte ponovo.","Pretplaćivanje…"],"ceb":["Apil sa among mailing list","Kuhaa ang adlaw-adlaw nga bersikulo, hadith ug balita sa bag-ong mga video pinaagi sa email. Ang imong ngalan ug email dili gayod ipakita sa ubang mga subscriber.","Imong ngalan","Email address","Mag-subscribe","Adlaw-adlaw nga email gikan sa Sunnah With Zohaib. Mahimo kang mo-unsubscribe bisan unsang orasa.","Jazakumullah khairan! Naka-subscribe ka na. Ang adlaw-adlaw nga bersikulo ug hadith moabot sa imong email, In shaa Allah.","Palihug isulat ang imong ngalan.","Palihug isulat ang husto nga email.","Dili maka-subscribe karon. Palihug sulayi pag-usab unya.","Susiha ang imong koneksyon sa internet ug sulayi pag-usab.","Nag-subscribe…"],"de":["Tragen Sie sich in unsere Mailingliste ein","Erhalten Sie den täglichen Vers, Hadith und Neuigkeiten zu neuen Videos per E-Mail. Ihr Name und Ihre E-Mail werden anderen Abonnenten niemals gezeigt.","Ihr Name","E-Mail-Adresse","Abonnieren","Tägliche E-Mail von Sunnah With Zohaib. Sie können sich jederzeit abmelden.","Jazakumullah khairan! Sie sind abonniert. Der tägliche Vers und Hadith erreichen Ihre E-Mail, In shaa Allah.","Bitte geben Sie Ihren Namen ein.","Bitte geben Sie eine korrekte E-Mail ein.","Abonnement derzeit nicht möglich. Bitte versuchen Sie es später erneut.","Prüfen Sie Ihre Internetverbindung und versuchen Sie es erneut.","Wird abonniert…"],"es":["Únete a nuestra lista de correo","Recibe por correo el versículo diario, el hadiz y las novedades de nuevos videos. Tu nombre y correo nunca se mostrarán a otros suscriptores.","Tu nombre","Dirección de correo electrónico","Suscribirse","Correo diario de Sunnah With Zohaib. Puedes cancelar tu suscripción en cualquier momento.","¡Jazakumullah khairan! Ya estás suscrito. El versículo y el hadiz diarios llegarán a tu correo, In shaa Allah.","Por favor escribe tu nombre.","Por favor escribe un correo correcto.","No se pudo suscribir ahora. Inténtalo de nuevo más tarde.","Comprueba tu conexión a internet e inténtalo de nuevo.","Suscribiendo…"],"fa":["به فهرست پستی ما بپیوندید","آیه روزانه، حدیث و خبر ویدیوهای جدید را با ایمیل دریافت کنید. نام و ایمیل شما هرگز به مشترکین دیگر نشان داده نخواهد شد.","نام شما","نشانی ایمیل","مشترک شوید","ایمیل روزانه از Sunnah With Zohaib. هر زمان می‌توانید اشتراک را لغو کنید.","جزاکم‌الله خیراً! شما مشترک شدید. آیه و حدیث روزانه به ایمیل شما خواهد رسید، ان‌شاءالله.","لطفاً نام خود را بنویسید.","لطفاً ایمیل درستی بنویسید.","اکنون نمی‌توان مشترک شد. لطفاً بعداً دوباره تلاش کنید.","اتصال اینترنت خود را بررسی کنید و دوباره تلاش کنید.","در حال اشتراک…"],"ff":["Naatnu e doggol men email","Heɓ aaya ñalnde, hadiis e kabaruuji wideooji kesi e email. Innde maa e email maa meeɗaa hollirteede yimɓe woɗɓe.","Innde maa","Adres email","Naatnu","Email ñalnde kala ummoraade Sunnah With Zohaib. A waawi dartinde naatgol ngol sahaa kala.","Jazakumullah khairan! A naatii. Aaya ñalnde e hadiis njottoto email maa, In shaa Allah.","Tiiɗno winnd innde maa.","Tiiɗno winnd email goonga.","Naatgol waawaaka jooni. Tiiɗno eto kadi caggal.","Ƴeew jokkondiral maa internet e eto kadi.","Naatgol…"],"fr":["Rejoignez notre liste de diffusion","Recevez par e-mail le verset quotidien, le hadith et les nouveautés des vidéos. Votre nom et votre e-mail ne seront jamais montrés aux autres abonnés.","Votre nom","Adresse e-mail","S'abonner","E-mail quotidien de Sunnah With Zohaib. Vous pouvez vous désabonner à tout moment.","Jazakumullah khairan ! Vous êtes abonné. Le verset et le hadith quotidiens arriveront dans votre e-mail, In shaa Allah.","Veuillez écrire votre nom.","Veuillez écrire un e-mail correct.","Impossible de s'abonner pour le moment. Veuillez réessayer plus tard.","Vérifiez votre connexion internet et réessayez.","Abonnement en cours…"],"gu":["અમારી મેઇલિંગ સૂચિમાં જોડાઓ","દૈનિક આયત, હદીસ અને નવા વિડિયોના સમાચાર ઇમેઇલ દ્વારા મેળવો. તમારું નામ અને ઇમેઇલ અન્ય સબ્સ્ક્રાઇબર્સને ક્યારેય બતાવવામાં આવશે નહીં.","તમારું નામ","ઇમેઇલ સરનામું","સબ્સ્ક્રાઇબ કરો","Sunnah With Zohaib તરફથી દૈનિક ઇમેઇલ. તમે કોઈપણ સમયે અનસબ્સ્ક્રાઇબ કરી શકો છો.","જઝાકુમુલ્લાહ ખૈરન! તમે સબ્સ્ક્રાઇબ થઈ ગયા છો. દૈનિક આયત અને હદીસ તમારા ઇમેઇલ પર પહોંચશે, ઇન્શાઅલ્લાહ.","કૃપા કરીને તમારું નામ લખો.","કૃપા કરીને સાચો ઇમેઇલ લખો.","અત્યારે સબ્સ્ક્રાઇબ કરી શકાયું નથી. કૃપા કરીને પછીથી ફરી પ્રયાસ કરો.","તમારું ઇન્ટરનેટ કનેક્શન તપાસો અને ફરી પ્રયાસ કરો.","સબ્સ્ક્રાઇબ થઈ રહ્યું છે…"],"ha":["Shiga jerin imel ɗinmu","Karɓi ayar yau da kullum, hadisi da labarin sabbin bidiyo ta imel. Ba za a taɓa nuna sunanka da imel ɗinka ga sauran masu biyan kuɗi ba.","Sunanka","Adireshin imel","Yi rajista","Imel na yau da kullum daga Sunnah With Zohaib. Za ka iya fita a kowane lokaci.","Jazakumullah khairan! Ka yi rajista. Ayar yau da kullum da hadisi za su isa imel ɗinka, In shaa Allah.","Don Allah rubuta sunanka.","Don Allah rubuta imel daidai.","Ba a iya yin rajista yanzu ba. Don Allah sake gwadawa daga baya.","Duba haɗin intanet ɗinka ka sake gwadawa.","Ana yin rajista…"],"hi":["हमारी मेलिंग सूची से जुड़ें","रोज़ाना की आयत, हदीस और नए वीडियो की खबर ईमेल से पाएं। आपका नाम और ईमेल अन्य सब्सक्राइबर्स को कभी नहीं दिखाया जाएगा।","आपका नाम","ईमेल पता","सब्सक्राइब करें","Sunnah With Zohaib से रोज़ाना ईमेल। आप किसी भी समय अनसब्सक्राइब कर सकते हैं।","जज़ाकुमुल्लाह ख़ैरन! आप सब्सक्राइब हो गए हैं। रोज़ाना की आयत और हदीस आपके ईमेल पर पहुंचेगी, इन्शा अल्लाह।","कृपया अपना नाम लिखें।","कृपया सही ईमेल लिखें।","अभी सब्सक्राइब नहीं हो सका। कृपया बाद में फिर कोशिश करें।","अपना इंटरनेट कनेक्शन जांचें और फिर कोशिश करें।","सब्सक्राइब हो रहा है…"],"hr":["Pridružite se našoj mailing listi","Primajte dnevni ajet, hadis i novosti o novim videozapisima e-poštom. Vaše ime i e-pošta nikada neće biti prikazani drugim pretplatnicima.","Vaše ime","Adresa e-pošte","Pretplatite se","Dnevna e-pošta od Sunnah With Zohaib. Možete se odjaviti u bilo kojem trenutku.","Džezakumullah hajran! Pretplaćeni ste. Dnevni ajet i hadis stići će na vašu e-poštu, inšallah.","Molimo upišite svoje ime.","Molimo upišite ispravnu e-poštu.","Trenutno se nije moguće pretplatiti. Molimo pokušajte kasnije ponovno.","Provjerite internetsku vezu i pokušajte ponovno.","Pretplaćivanje…"],"id":["Bergabunglah dengan milis kami","Dapatkan ayat harian, hadis, dan kabar video baru melalui email. Nama dan email Anda tidak akan pernah ditampilkan kepada pelanggan lain.","Nama Anda","Alamat email","Berlangganan","Email harian dari Sunnah With Zohaib. Anda dapat berhenti berlangganan kapan saja.","Jazakumullah khairan! Anda sudah berlangganan. Ayat dan hadis harian akan sampai ke email Anda, In shaa Allah.","Silakan tulis nama Anda.","Silakan tulis email yang benar.","Tidak dapat berlangganan saat ini. Silakan coba lagi nanti.","Periksa koneksi internet Anda dan coba lagi.","Berlangganan…"],"ja":["メーリングリストに参加","毎日の節、ハディース、新しい動画のお知らせをメールで受け取りましょう。あなたの名前とメールアドレスが他の登録者に表示されることは決してありません。","お名前","メールアドレス","登録する","Sunnah With Zohaibからの毎日のメール。いつでも登録解除できます。","ジャザクムッラーフ・ハイラン！登録が完了しました。毎日の節とハディースがあなたのメールに届きます。インシャーアッラー。","お名前を入力してください。","正しいメールアドレスを入力してください。","現在登録できません。後でもう一度お試しください。","インターネット接続を確認して、もう一度お試しください。","登録中…"],"ka":["შემოგვიერთდით საფოსტო სიაში","მიიღეთ ყოველდღიური აიათი, ჰადისი და ახალი ვიდეოების ამბები ელფოსტით. თქვენი სახელი და ელფოსტა არასოდეს გამოჩნდება სხვა გამომწერებისთვის.","თქვენი სახელი","ელფოსტის მისამართი","გამოწერა","ყოველდღიური ელფოსტა Sunnah With Zohaib-დან. გამოწერის გაუქმება შეგიძლიათ ნებისმიერ დროს.","ჯაზაკუმულლაჰ ხაირან! თქვენ გამოიწერეთ. ყოველდღიური აიათი და ჰადისი თქვენს ელფოსტაზე მოვა, ინ შა ალლაჰ.","გთხოვთ დაწეროთ თქვენი სახელი.","გთხოვთ დაწეროთ სწორი ელფოსტა.","ამჟამად გამოწერა ვერ მოხერხდა. გთხოვთ სცადოთ მოგვიანებით.","შეამოწმეთ ინტერნეტკავშირი და სცადეთ ხელახლა.","გამოწერა მიმდინარეობს…"],"km":["ចូលរួមបញ្ជីសំបុត្ររបស់យើង","ទទួលបានខគម្ពីរប្រចាំថ្ងៃ ហាឌីស និងដំណឹងវីដេអូថ្មីតាមអ៊ីមែល។ ឈ្មោះ និងអ៊ីមែលរបស់អ្នកនឹងមិនត្រូវបានបង្ហាញដល់អ្នកជាវផ្សេងទៀតឡើយ។","ឈ្មោះរបស់អ្នក","អាសយដ្ឋានអ៊ីមែល","ជាវ","អ៊ីមែលប្រចាំថ្ងៃពី Sunnah With Zohaib។ អ្នកអាចឈប់ជាវបានគ្រប់ពេល។","Jazakumullah khairan! អ្នកបានជាវហើយ។ ខគម្ពីរ និងហាឌីសប្រចាំថ្ងៃនឹងទៅដល់អ៊ីមែលរបស់អ្នក In shaa Allah។","សូមសរសេរឈ្មោះរបស់អ្នក។","សូមសរសេរអ៊ីមែលត្រឹមត្រូវ។","មិនអាចជាវបានឥឡូវនេះទេ។ សូមព្យាយាមម្តងទៀតនៅពេលក្រោយ។","ពិនិត្យការតភ្ជាប់អ៊ីនធឺណិតរបស់អ្នក ហើយព្យាយាមម្តងទៀត។","កំពុងជាវ…"],"kn":["ನಮ್ಮ ಮೇಲಿಂಗ್ ಪಟ್ಟಿಗೆ ಸೇರಿ","ದೈನಂದಿನ ಆಯತ್, ಹದೀಸ್ ಮತ್ತು ಹೊಸ ವೀಡಿಯೊಗಳ ಸುದ್ದಿಯನ್ನು ಇಮೇಲ್ ಮೂಲಕ ಪಡೆಯಿರಿ. ನಿಮ್ಮ ಹೆಸರು ಮತ್ತು ಇಮೇಲ್ ಇತರ ಚಂದಾದಾರರಿಗೆ ಎಂದಿಗೂ ತೋರಿಸಲಾಗುವುದಿಲ್ಲ.","ನಿಮ್ಮ ಹೆಸರು","ಇಮೇಲ್ ವಿಳಾಸ","ಚಂದಾದಾರರಾಗಿ","Sunnah With Zohaib ನಿಂದ ದೈನಂದಿನ ಇಮೇಲ್. ನೀವು ಯಾವುದೇ ಸಮಯದಲ್ಲಿ ಚಂದಾದಾರಿಕೆ ರದ್ದುಗೊಳಿಸಬಹುದು.","ಜಝಾಕುಮುಲ್ಲಾಹ್ ಖೈರನ್! ನೀವು ಚಂದಾದಾರರಾಗಿದ್ದೀರಿ. ದೈನಂದಿನ ಆಯತ್ ಮತ್ತು ಹದೀಸ್ ನಿಮ್ಮ ಇಮೇಲ್‌ಗೆ ತಲುಪುತ್ತದೆ, ಇನ್ಶಾ ಅಲ್ಲಾಹ್.","ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರನ್ನು ಬರೆಯಿರಿ.","ದಯವಿಟ್ಟು ಸರಿಯಾದ ಇಮೇಲ್ ಬರೆಯಿರಿ.","ಈಗ ಚಂದಾದಾರರಾಗಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.","ನಿಮ್ಮ ಇಂಟರ್ನೆಟ್ ಸಂಪರ್ಕವನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.","ಚಂದಾದಾರರಾಗುತ್ತಿದೆ…"],"ku":["Tev li lîsteya me ya e-nameyê bibin","Ayeta rojane, hedîs û nûçeyên vîdyoyên nû bi e-nameyê bistînin. Nav û e-nameya we qet ji aboneyên din re nayê nîşandan.","Navê we","Navnîşana e-nameyê","Abone bibin","E-nameya rojane ji Sunnah With Zohaib. Hûn dikarin her dem abonementê betal bikin.","Cezakumullah xeyran! Hûn abone bûn. Ayet û hedîsa rojane dê bigihîje e-nameya we, înşallah.","Ji kerema xwe navê xwe binivîsin.","Ji kerema xwe e-nameyek rast binivîsin.","Niha abonebûn ne mumkin bû. Ji kerema xwe paşê dîsa biceribînin.","Girêdana xwe ya înternetê kontrol bikin û dîsa biceribînin.","Abone dibe…"],"ky":["Почта тизмебизге кошулуңуз","Күнүмдүк аятты, хадисти жана жаңы видеолор тууралуу кабарларды электрондук почта аркылуу алыңыз. Атыңыз жана почтаңыз башка жазылуучуларга эч качан көрсөтүлбөйт.","Атыңыз","Электрондук почта дареги","Жазылуу","Sunnah With Zohaibден күнүмдүк кат. Каалаган убакта жазылуудан чыга аласыз.","Жазакумуллах хайран! Сиз жазылдыңыз. Күнүмдүк аят жана хадис почтаңызга жетет, инша Аллах.","Сураныч, атыңызды жазыңыз.","Сураныч, туура электрондук почта жазыңыз.","Азыр жазылуу мүмкүн болбоду. Сураныч, кийинчерээк кайра аракет кылыңыз.","Интернет байланышыңызды текшерип, кайра аракет кылыңыз.","Жазылып жатат…"],"ln":["Kota na liste na biso ya email","Zwa mokanda ya mokolo, hadith mpe sango ya ba video ya sika na email. Nkombo na yo mpe email na yo ekomonanaka te epai ya bato mosusu.","Nkombo na yo","Adresi email","Koma nkombo","Email ya mokolo na mokolo uta Sunnah With Zohaib. Okoki kotika tango nyonso.","Jazakumullah khairan! Okoti. Mokanda mpe hadith ya mokolo ekokoma na email na yo, In shaa Allah.","Svp koma nkombo na yo.","Svp koma email ya malamu.","Ekoki te kokota sikoyo. Svp meka lisusu na sima.","Tala connexion internet na yo mpe meka lisusu.","Ezali kokota…"],"lt":["Prisijunkite prie mūsų naujienlaiškio","Gaukite kasdienę eilutę, hadisą ir naujienas apie naujus vaizdo įrašus el. paštu. Jūsų vardas ir el. paštas niekada nebus rodomi kitiems prenumeratoriams.","Jūsų vardas","El. pašto adresas","Prenumeruoti","Kasdienis laiškas iš Sunnah With Zohaib. Bet kada galite atsisakyti prenumeratos.","Jazakumullah khairan! Jūs prenumeruojate. Kasdienė eilutė ir hadisas pasieks jūsų el. paštą, In shaa Allah.","Prašome įrašyti savo vardą.","Prašome įrašyti teisingą el. paštą.","Šiuo metu prenumeruoti nepavyko. Bandykite vėliau.","Patikrinkite interneto ryšį ir bandykite dar kartą.","Prenumeruojama…"],"mdh":["Sumali ka sa mailing list nami","Kuwaha su ayah sa uman gay, hadith endu balita nu bagu a mga video sa email. Su ngala nengka endu email nengka dili kabatun sa salakaw a mga subscriber.","Ngala nengka","Email address","Mag-subscribe","Uman gay a email ebpun sa Sunnah With Zohaib. Makapag-unsubscribe ka apiya kanu a oras.","Jazakumullah khairan! Naka-subscribe ka den. Su ayah endu hadith sa uman gay makasampay sa email nengka, In shaa Allah.","Palihug isulat su ngala nengka.","Palihug isulat su usto a email.","Dili maka-subscribe saguna. Palihug subali bon sa kaped a oras.","Ilay ka su internet connection nengka endu subali bon.","Pedsusubscribe…"],"mk":["Придружете се на нашата мејлинг листа","Добивајте го дневниот ајет, хадис и вести за нови видеа по е-пошта. Вашето име и е-пошта никогаш нема да им се прикажат на другите претплатници.","Вашето име","Адреса на е-пошта","Претплатете се","Дневна е-пошта од Sunnah With Zohaib. Можете да се одјавите во секое време.","Џезакумуллах хајран! Претплатени сте. Дневниот ајет и хадис ќе стигнат на вашата е-пошта, иншалах.","Ве молиме напишете го вашето име.","Ве молиме напишете точна е-пошта.","Во моментов не може да се претплатите. Ве молиме обидете се подоцна повторно.","Проверете ја интернет-врската и обидете се повторно.","Се претплатува…"],"ml":["ഞങ്ങളുടെ മെയിലിംഗ് ലിസ്റ്റിൽ ചേരുക","ദൈനംദിന ആയത്തും ഹദീസും പുതിയ വീഡിയോകളുടെ വാർത്തകളും ഇമെയിൽ വഴി നേടുക. നിങ്ങളുടെ പേരും ഇമെയിലും മറ്റ് സബ്‌സ്‌ക്രൈബർമാർക്ക് ഒരിക്കലും കാണിക്കില്ല.","നിങ്ങളുടെ പേര്","ഇമെയിൽ വിലാസം","സബ്‌സ്‌ക്രൈബ് ചെയ്യുക","Sunnah With Zohaib-യിൽ നിന്നുള്ള ദൈനംദിന ഇമെയിൽ. എപ്പോൾ വേണമെങ്കിലും അൺസബ്‌സ്‌ക്രൈബ് ചെയ്യാം.","ജസാകുമുല്ലാഹു ഖൈറൻ! നിങ്ങൾ സബ്‌സ്‌ക്രൈബ് ചെയ്തു. ദൈനംദിന ആയത്തും ഹദീസും നിങ്ങളുടെ ഇമെയിലിൽ എത്തും, ഇൻഷാ അല്ലാഹ്.","ദയവായി നിങ്ങളുടെ പേര് എഴുതുക.","ദയവായി ശരിയായ ഇമെയിൽ എഴുതുക.","ഇപ്പോൾ സബ്‌സ്‌ക്രൈബ് ചെയ്യാൻ കഴിഞ്ഞില്ല. ദയവായി പിന്നീട് വീണ്ടും ശ്രമിക്കുക.","നിങ്ങളുടെ ഇന്റർനെറ്റ് കണക്ഷൻ പരിശോധിച്ച് വീണ്ടും ശ്രമിക്കുക.","സബ്‌സ്‌ക്രൈബ് ചെയ്യുന്നു…"],"it":["Iscriviti alla nostra mailing list","Ricevi il versetto quotidiano, l'hadith e le notizie sui nuovi video via email. Il tuo nome e la tua email non saranno mai mostrati agli altri iscritti.","Il tuo nome","Indirizzo email","Iscriviti","Email quotidiana da Sunnah With Zohaib. Puoi annullare l'iscrizione in qualsiasi momento.","Jazakumullah khairan! Sei iscritto. Il versetto quotidiano e l'hadith arriveranno nella tua email, In shaa Allah.","Per favore scrivi il tuo nome.","Per favore scrivi un'email corretta.","Impossibile iscriversi ora. Riprova più tardi.","Controlla la tua connessione internet e riprova.","Iscrizione in corso…"],"mos":["Pʋg-y tɔnd kibay pʋgẽ","Dɩk-y barka wakat fãa aaya ne hadith, la kibay sɩngr videwã. Y yʋʋr ne y email ka na n wilg neba a taab ye.","Y yʋʋr","Email adres","Pʋg-y","Barka email Sunnah With Zohaib nengẽ. Y tõe n yiis y meng wakat fãa.","Jazakumullah khairan! Y pʋgɩ. Barka aaya ne hadith na n taa y email, In shaa Allah.","Sɩbg-y y yʋʋr.","Sɩbg-y email sẽn tog.","D ka tõe n pʋg-y masã ye. Maak-y a paas.","Ges-y y internet la maak-y a paas.","Pʋgda…"],"ms":["Sertai senarai mel kami","Terima ayat harian, hadis dan berita video baharu melalui e-mel. Nama dan e-mel anda tidak akan ditunjukkan kepada pelanggan lain.","Nama anda","Alamat e-mel","Langgan","E-mel harian daripada Sunnah With Zohaib. Anda boleh berhenti melanggan pada bila-bila masa.","Jazakumullah khairan! Anda telah melanggan. Ayat harian dan hadis akan sampai ke e-mel anda, In shaa Allah.","Sila tulis nama anda.","Sila tulis e-mel yang betul.","Tidak dapat melanggan sekarang. Sila cuba lagi kemudian.","Semak sambungan internet anda dan cuba lagi.","Sedang melanggan…"],"nl":["Word lid van onze mailinglijst","Ontvang het dagelijkse vers, de hadith en nieuws over nieuwe video's per e-mail. Uw naam en e-mailadres worden nooit aan andere abonnees getoond.","Uw naam","E-mailadres","Abonneren","Dagelijkse e-mail van Sunnah With Zohaib. U kunt zich op elk moment afmelden.","Jazakumullah khairan! U bent geabonneerd. Het dagelijkse vers en de hadith bereiken uw e-mail, In shaa Allah.","Schrijf alstublieft uw naam.","Schrijf alstublieft een correct e-mailadres.","Abonneren is nu niet mogelijk. Probeer het later opnieuw.","Controleer uw internetverbinding en probeer het opnieuw.","Bezig met abonneren…"],"nqo":["ߊߟߎ߬ ߟߊ߬ ߛߌ߲߬ߘߌ߫ ߟߎ߬ ߛߌ߬ߕߐ߬ ߟߊ߬ ߞߊ߲߬ ߘߐ߫","ߟߐ߲߬ ߛߏ߬ ߞߍ߬ ߟߐ߲߬ ߓߍ߬ ߟߊ߬ ߡߊ߬ߛߊ߬ߟߊ߫ ߟߎ߬ ߟߊ߬ ߞߏ߬ ߛߏ߬ ߘߋ߲߬ ߡߊ߬ ߞߎ߲߬߬ߓߊ߬ ߞߊ߲߬ ߘߐ߫. ߌ ߕߐ߮ ߣߌ߫ ߌ ߟߊ߬ ߞߎ߲߬߬ߓߊ߬ ߕߍ߬ ߖߌ߬ߟߊ߬ ߓߐ߬ߟߐ߬ ߦߋ߫.","ߌ ߕߐ߮","ߞߎ߲߬߬ߓߊ߬ ߟߊ߬ ߛߌ߬ߕߐ߬","ߛߌ߬ߕߐ߬ ߟߊ߬ ߞߊ߲߬ ߘߐ߫","ߟߐ߲߬ ߛߏ߬ ߞߎ߲߬߬ߓߊ߬ Sunnah With Zohaib ߟߊ߬. ߌ ߛߍ߬ ߛߌ߬ߕߐ߬ ߟߊ߬ ߓߐ߬ߟߐ߬ ߕߎ߬ߡߊ߬ ߕߎ߬ߡߊ߬.","Jazakumullah khairan! ߌ ߛߌ߬ߕߐ߬ ߟߊ߬ ߞߊ߲߬ ߘߐ߬ߣߍ߲߬. ߟߐ߲߬ ߛߏ߬ ߞߍ߬ ߟߐ߲߬ ߓߍ߬ ߟߊ߬ ߡߊ߬ߛߊ߬ߟߊ߫ ߓߍ߬ ߛߍ߬ ߌ ߟߊ߬ ߞߎ߲߬߬ߓߊ߬ ߡߊ߬, In shaa Allah.","ߌ ߕߐ߮ ߛߓߍ߬ ߞߋ߬.","ߞߎ߲߬߬ߓߊ߬ ߕߌ߬ߟߌ߲߬߬ߣߍ߲߬ ߛߓߍ߬ ߞߋ߬.","ߛߌ߬ߕߐ߬ ߕߍ߬ ߛߐ߲߬ ߛߌ߬ߛߊ߲߬ ߘߐ߫. ߊ߬ ߟߊ߬ߖߋ߬ ߞߏ߫.","ߌ ߟߊ߬ ߌ߲߬ߕߍ߬ߙ߲ߍ߬ߕߌ ߟߊߖߋ߫ ߞߊ߬ ߊ߬ ߟߊ߬ߖߋ߬ ߞߏ߫.","ߛߌ߬ߕߐ߬ ߟߊ߬ ߞߊ߲߬ ߘߐ߬ߟߊ߫…"],"om":["Tarree ergaa keenyaatti makamaa","Aayata guyyaa, hadiisa fi oduu viidiyoo haaraa imeeliidhaan argadhaa. Maqaan keessanii fi imeeliin keessan gonkumaa namoota birootti hin mul'ifamu.","Maqaa keessan","Teessoo imeelii","Galmaa'aa","Imeelii guyyaa Sunnah With Zohaib irraa. Yeroo barbaaddanitti galmee keessan haqachuu dandeessu.","Jazakumullah khairan! Galmooftaniittu. Aayanni guyyaa fi hadiisni imeelii keessan ni ga'a, In shaa Allah.","Maaloo maqaa keessan barreessaa.","Maaloo imeelii sirrii barreessaa.","Amma galmaa'uun hin danda'amne. Maaloo booda irra deebi'aa yaalaa.","Walqunnamtii interneetii keessan mirkaneessaa irra deebi'aa yaalaa.","Galmaa'aa jira…"],"pa":["ਸਾਡੀ ਮੇਲਿੰਗ ਲਿਸਟ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਵੋ","ਰੋਜ਼ਾਨਾ ਆਇਤ, ਹਦੀਸ ਅਤੇ ਨਵੀਆਂ ਵੀਡੀਓਜ਼ ਦੀਆਂ ਖ਼ਬਰਾਂ ਈਮੇਲ ਰਾਹੀਂ ਪ੍ਰਾਪਤ ਕਰੋ। ਤੁਹਾਡਾ ਨਾਮ ਅਤੇ ਈਮੇਲ ਕਦੇ ਵੀ ਹੋਰ ਗਾਹਕਾਂ ਨੂੰ ਨਹੀਂ ਦਿਖਾਇਆ ਜਾਵੇਗਾ।","ਤੁਹਾਡਾ ਨਾਮ","ਈਮੇਲ ਪਤਾ","ਸਬਸਕ੍ਰਾਈਬ ਕਰੋ","Sunnah With Zohaib ਵੱਲੋਂ ਰੋਜ਼ਾਨਾ ਈਮੇਲ। ਤੁਸੀਂ ਕਿਸੇ ਵੀ ਸਮੇਂ ਅਨਸਬਸਕ੍ਰਾਈਬ ਕਰ ਸਕਦੇ ਹੋ।","Jazakumullah khairan! ਤੁਸੀਂ ਸਬਸਕ੍ਰਾਈਬ ਕਰ ਲਿਆ ਹੈ। ਰੋਜ਼ਾਨਾ ਆਇਤ ਅਤੇ ਹਦੀਸ ਤੁਹਾਡੀ ਈਮੇਲ 'ਤੇ ਪਹੁੰਚੇਗੀ, In shaa Allah।","ਕਿਰਪਾ ਕਰਕੇ ਆਪਣਾ ਨਾਮ ਲਿਖੋ।","ਕਿਰਪਾ ਕਰਕੇ ਸਹੀ ਈਮੇਲ ਲਿਖੋ।","ਹੁਣ ਸਬਸਕ੍ਰਾਈਬ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਿਆ। ਕਿਰਪਾ ਕਰਕੇ ਬਾਅਦ ਵਿੱਚ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।","ਆਪਣਾ ਇੰਟਰਨੈੱਟ ਕਨੈਕਸ਼ਨ ਚੈੱਕ ਕਰੋ ਅਤੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।","ਸਬਸਕ੍ਰਾਈਬ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ…"],"pl":["Dołącz do naszej listy mailingowej","Otrzymuj codzienny werset, hadis i wiadomości o nowych filmach e-mailem. Twoje imię i e-mail nigdy nie zostaną pokazane innym subskrybentom.","Twoje imię","Adres e-mail","Subskrybuj","Codzienny e-mail od Sunnah With Zohaib. Możesz zrezygnować w dowolnym momencie.","Jazakumullah khairan! Subskrybujesz. Codzienny werset i hadis dotrą na Twój e-mail, In shaa Allah.","Proszę wpisać swoje imię.","Proszę wpisać poprawny e-mail.","Nie można teraz zasubskrybować. Spróbuj ponownie później.","Sprawdź połączenie internetowe i spróbuj ponownie.","Subskrybowanie…"],"ps":["زموږ د بریښنالیک لیست سره یوځای شئ","هره ورځ آیت، حدیث او د نویو ویډیوګانو خبرونه د بریښنالیک له لارې ترلاسه کړئ. ستاسو نوم او بریښنالیک به هیڅکله نورو ګډونوالو ته ونه ښودل شي.","ستاسو نوم","د بریښنالیک پته","ګډون وکړئ","له Sunnah With Zohaib څخه ورځنی بریښنالیک. تاسو هر وخت ګډون لغوه کولی شئ.","Jazakumullah khairan! تاسو ګډون وکړ. ورځنی آیت او حدیث به ستاسو بریښنالیک ته ورسیږي، In shaa Allah.","مهرباني وکړئ خپل نوم ولیکئ.","مهرباني وکړئ سم بریښنالیک ولیکئ.","اوس ګډون نشو کیدی. مهرباني وکړئ وروسته بیا هڅه وکړئ.","خپل د انټرنیټ اړیکه وګورئ او بیا هڅه وکړئ.","ګډون کیږي…"],"pt":["Junte-se à nossa lista de e-mails","Receba o versículo diário, o hadith e notícias de novos vídeos por e-mail. Seu nome e e-mail nunca serão mostrados a outros assinantes.","Seu nome","Endereço de e-mail","Assinar","E-mail diário de Sunnah With Zohaib. Você pode cancelar a assinatura a qualquer momento.","Jazakumullah khairan! Você está assinado. O versículo diário e o hadith chegarão ao seu e-mail, In shaa Allah.","Por favor, escreva seu nome.","Por favor, escreva um e-mail correto.","Não foi possível assinar agora. Tente novamente mais tarde.","Verifique sua conexão com a internet e tente novamente.","Assinando…"],"rn":["Injira mu rutonde rwacu rwa imeyili","Raronka umurongo wa buri musi, hadith n'amakuru y'amavidewo mashasha kuri imeyili. Izina ryawe na imeyili yawe ntibizigera vyerekwa abandi biyandikishije.","Izina ryawe","Aderesi ya imeyili","Iyandikishe","Imeyili ya buri musi ivuye kuri Sunnah With Zohaib. Urashobora guhagarika igihe cose.","Jazakumullah khairan! Wiyandikishije. Umurongo wa buri musi na hadith bizoshika kuri imeyili yawe, In shaa Allah.","Andika izina ryawe.","Andika imeyili ikwiye.","Ntibishoboye kwiyandikisha ubu. Gerageza hanyuma.","Raba ihuriro ryawe rya interineti ugerageze kandi.","Biriko biriyandikisha…"],"ro":["Alăturați-vă listei noastre de e-mail","Primiți versetul zilnic, hadith-ul și știri despre videoclipuri noi prin e-mail. Numele și e-mailul dumneavoastră nu vor fi niciodată arătate altor abonați.","Numele dumneavoastră","Adresă de e-mail","Abonați-vă","E-mail zilnic de la Sunnah With Zohaib. Vă puteți dezabona oricând.","Jazakumullah khairan! Sunteți abonat. Versetul zilnic și hadith-ul vor ajunge la e-mailul dumneavoastră, In shaa Allah.","Vă rugăm să vă scrieți numele.","Vă rugăm să scrieți un e-mail corect.","Nu s-a putut realiza abonarea acum. Vă rugăm să încercați mai târziu.","Verificați conexiunea la internet și încercați din nou.","Se abonează…"],"ru":["Присоединяйтесь к нашей рассылке","Получайте ежедневный аят, хадис и новости о новых видео по электронной почте. Ваше имя и адрес электронной почты никогда не будут показаны другим подписчикам.","Ваше имя","Адрес электронной почты","Подписаться","Ежедневное письмо от Sunnah With Zohaib. Вы можете отписаться в любое время.","Jazakumullah khairan! Вы подписаны. Ежедневный аят и хадис придут на вашу электронную почту, In shaa Allah.","Пожалуйста, напишите ваше имя.","Пожалуйста, напишите правильный адрес электронной почты.","Сейчас не удалось подписаться. Пожалуйста, попробуйте позже.","Проверьте подключение к интернету и попробуйте снова.","Подписка…"],"rw":["Injira mu rutonde rwacu rwa imeyili","Akira umurongo wa buri munsi, hadith n'amakuru y'amavidewo mashya kuri imeyili. Izina ryawe na imeyili yawe ntibizigera byerekwa abandi biyandikishije.","Izina ryawe","Aderesi ya imeyili","Iyandikishe","Imeyili ya buri munsi ivuye kuri Sunnah With Zohaib. Ushobora guhagarika igihe icyo ari cyo cyose.","Jazakumullah khairan! Wiyandikishije. Umurongo wa buri munsi na hadith bizagera kuri imeyili yawe, In shaa Allah.","Andika izina ryawe.","Andika imeyili ikwiye.","Ntibyashobotse kwiyandikisha ubu. Gerageza nyuma.","Reba ihuriro ryawe rya interineti ugerageze nanone.","Birimo kwiyandikisha…"],"si":["අපගේ තැපැල් ලැයිස්තුවට සම්බන්ධ වන්න","දෛනික පදය, හදීසය සහ නව වීඩියෝ පිළිබඳ පුවත් විද්‍යුත් තැපෑලෙන් ලබා ගන්න. ඔබේ නම සහ විද්‍යුත් තැපෑල කිසි විටෙක වෙනත් දායකයින්ට නොපෙන්වනු ඇත.","ඔබේ නම","විද්‍යුත් තැපැල් ලිපිනය","දායක වන්න","Sunnah With Zohaib වෙතින් දෛනික විද්‍යුත් තැපෑල. ඔබට ඕනෑම වේලාවක දායකත්වය අවලංගු කළ හැක.","Jazakumullah khairan! ඔබ දායක වී ඇත. දෛනික පදය සහ හදීසය ඔබේ විද්‍යුත් තැපෑලට ලැබෙනු ඇත, In shaa Allah.","කරුණාකර ඔබේ නම ලියන්න.","කරුණාකර නිවැරදි විද්‍යුත් තැපෑලක් ලියන්න.","දැන් දායක විය නොහැක. කරුණාකර පසුව නැවත උත්සාහ කරන්න.","ඔබේ අන්තර්ජාල සම්බන්ධතාවය පරීක්ෂා කර නැවත උත්සාහ කරන්න.","දායක වෙමින්…"],"so":["Ku biir liiska email-keena","Hel aayadda maalinlaha ah, xadiiska iyo wararka muuqaallada cusub email ahaan. Magacaaga iyo email-kaaga weligood lama tusi doono macaamiisha kale.","Magacaaga","Cinwaanka email-ka","Isdiiwaangeli","Email maalinle ah oo ka yimid Sunnah With Zohaib. Waxaad ka bixi kartaa wakhti kasta.","Jazakumullah khairan! Waad isdiiwaangelisay. Aayadda maalinlaha ah iyo xadiisku waxay gaari doonaan email-kaaga, In shaa Allah.","Fadlan qor magacaaga.","Fadlan qor email sax ah.","Hadda lama isdiiwaangelin karo. Fadlan mar kale isku day hadhow.","Hubi isku xirka internetkaaga oo mar kale isku day.","Waa la isdiiwaangelinayaa…"],"sq":["Bashkohuni me listën tonë të email-it","Merrni vargun e përditshëm, hadithin dhe lajmet e videove të reja me email. Emri dhe email-i juaj nuk do t'u tregohen kurrë abonentëve të tjerë.","Emri juaj","Adresa e email-it","Abonohu","Email i përditshëm nga Sunnah With Zohaib. Mund të çregjistroheni në çdo kohë.","Jazakumullah khairan! Jeni abonuar. Vargu i përditshëm dhe hadithi do të arrijnë në email-in tuaj, In shaa Allah.","Ju lutemi shkruani emrin tuaj.","Ju lutemi shkruani një email të saktë.","Nuk u arrit abonimi tani. Ju lutemi provoni përsëri më vonë.","Kontrolloni lidhjen tuaj të internetit dhe provoni përsëri.","Duke u abonuar…"],"sr":["Придружите се нашој мејлинг листи","Примајте дневни ајет, хадис и вести о новим видеима путем е-поште. Ваше име и е-пошта никада неће бити приказани другим претплатницима.","Ваше име","Адреса е-поште","Претплатите се","Дневна е-пошта од Sunnah With Zohaib. Можете се одјавити у било ком тренутку.","Jazakumullah khairan! Претплаћени сте. Дневни ајет и хадис ће стићи на вашу е-пошту, In shaa Allah.","Молимо напишите своје име.","Молимо напишите исправну е-пошту.","Није могуће претплатити се сада. Молимо покушајте касније.","Проверите своју интернет везу и покушајте поново.","Претплаћивање…"],"sv":["Gå med i vår e-postlista","Få den dagliga versen, hadithen och nyheter om nya videor via e-post. Ditt namn och din e-post kommer aldrig att visas för andra prenumeranter.","Ditt namn","E-postadress","Prenumerera","Dagligt e-postmeddelande från Sunnah With Zohaib. Du kan avprenumerera när som helst.","Jazakumullah khairan! Du prenumererar. Den dagliga versen och hadithen kommer att nå din e-post, In shaa Allah.","Skriv ditt namn.","Skriv en korrekt e-postadress.","Det gick inte att prenumerera just nu. Försök igen senare.","Kontrollera din internetanslutning och försök igen.","Prenumererar…"],"sw":["Jiunge na orodha yetu ya barua pepe","Pata aya ya kila siku, hadithi na habari za video mpya kwa barua pepe. Jina lako na barua pepe yako havitaonyeshwa kamwe kwa waliojisajili wengine.","Jina lako","Anwani ya barua pepe","Jisajili","Barua pepe ya kila siku kutoka Sunnah With Zohaib. Unaweza kujiondoa wakati wowote.","Jazakumullah khairan! Umejisajili. Aya ya kila siku na hadithi zitafika kwenye barua pepe yako, In shaa Allah.","Tafadhali andika jina lako.","Tafadhali andika barua pepe sahihi.","Imeshindwa kujisajili sasa. Tafadhali jaribu tena baadaye.","Angalia muunganisho wako wa intaneti na ujaribu tena.","Inajisajili…"],"ta":["எங்கள் அஞ்சல் பட்டியலில் சேரவும்","தினசரி வசனம், ஹதீஸ் மற்றும் புதிய வீடியோக்களின் செய்திகளை மின்னஞ்சல் மூலம் பெறவும். உங்கள் பெயரும் மின்னஞ்சலும் மற்ற சந்தாதாரர்களுக்கு ஒருபோதும் காட்டப்படாது.","உங்கள் பெயர்","மின்னஞ்சல் முகவரி","சந்தா செலுத்தவும்","Sunnah With Zohaib இடமிருந்து தினசரி மின்னஞ்சல். எந்த நேரத்திலும் சந்தாவை நிறுத்தலாம்.","Jazakumullah khairan! நீங்கள் சந்தா செலுத்திவிட்டீர்கள். தினசரி வசனமும் ஹதீஸும் உங்கள் மின்னஞ்சலை அடையும், In shaa Allah.","தயவுசெய்து உங்கள் பெயரை எழுதவும்.","தயவுசெய்து சரியான மின்னஞ்சலை எழுதவும்.","இப்போது சந்தா செலுத்த முடியவில்லை. தயவுசெய்து பின்னர் மீண்டும் முயற்சிக்கவும்.","உங்கள் இணைய இணைப்பைச் சரிபார்த்து மீண்டும் முயற்சிக்கவும்.","சந்தா செலுத்துகிறது…"],"te":["మా మెయిలింగ్ జాబితాలో చేరండి","రోజువారీ వచనం, హదీస్ మరియు కొత్త వీడియోల వార్తలను ఇమెయిల్ ద్వారా పొందండి. మీ పేరు మరియు ఇమెయిల్ ఇతర చందాదారులకు ఎప్పటికీ చూపించబడవు.","మీ పేరు","ఇమెయిల్ చిరునామా","సభ్యత్వం పొందండి","Sunnah With Zohaib నుండి రోజువారీ ఇమెయిల్. మీరు ఎప్పుడైనా సభ్యత్వాన్ని రద్దు చేసుకోవచ్చు.","Jazakumullah khairan! మీరు సభ్యత్వం పొందారు. రోజువారీ వచనం మరియు హదీస్ మీ ఇమెయిల్‌కు చేరుతాయి, In shaa Allah.","దయచేసి మీ పేరు వ్రాయండి.","దయచేసి సరైన ఇమెయిల్ వ్రాయండి.","ఇప్పుడు సభ్యత్వం పొందలేకపోయాము. దయచేసి తరువాత మళ్లీ ప్రయత్నించండి.","మీ ఇంటర్నెట్ కనెక్షన్‌ను తనిఖీ చేసి మళ్లీ ప్రయత్నించండి.","సభ్యత్వం పొందుతోంది…"],"tg":["Ба рӯйхати почтаи мо ҳамроҳ шавед","Ояти ҳаррӯза, ҳадис ва хабарҳои видеои навро тавассути почтаи электронӣ гиред. Ном ва почтаи электронии шумо ҳеҷ гоҳ ба дигар обуначиён нишон дода намешавад.","Номи шумо","Суроғаи почтаи электронӣ","Обуна шавед","Почтаи ҳаррӯза аз Sunnah With Zohaib. Шумо метавонед ҳар вақт обунаро бекор кунед.","Jazakumullah khairan! Шумо обуна шудед. Ояти ҳаррӯза ва ҳадис ба почтаи электронии шумо мерасад, In shaa Allah.","Лутфан номи худро нависед.","Лутфан почтаи электронии дуруст нависед.","Ҳоло обуна шудан имконнопазир аст. Лутфан баъдтар боз кӯшиш кунед.","Пайвасти интернетии худро санҷед ва боз кӯшиш кунед.","Обуна шуда истодааст…"],"th":["เข้าร่วมรายชื่ออีเมลของเรา","รับโองการประจำวัน หะดีษ และข่าววิดีโอใหม่ทางอีเมล ชื่อและอีเมลของคุณจะไม่ถูกแสดงให้ผู้สมัครคนอื่นเห็น","ชื่อของคุณ","ที่อยู่อีเมล","สมัครสมาชิก","อีเมลประจำวันจาก Sunnah With Zohaib คุณสามารถยกเลิกการสมัครได้ทุกเมื่อ","Jazakumullah khairan! คุณสมัครสมาชิกแล้ว โองการประจำวันและหะดีษจะส่งถึงอีเมลของคุณ In shaa Allah","กรุณาเขียนชื่อของคุณ","กรุณาเขียนอีเมลที่ถูกต้อง","ไม่สามารถสมัครได้ในขณะนี้ กรุณาลองอีกครั้งภายหลัง","ตรวจสอบการเชื่อมต่ออินเทอร์เน็ตของคุณและลองอีกครั้ง","กำลังสมัคร…"],"tl":["Sumali sa aming mailing list","Tanggapin ang pang-araw-araw na talata, hadith at balita ng mga bagong video sa pamamagitan ng email. Ang iyong pangalan at email ay hindi kailanman ipapakita sa ibang mga subscriber.","Iyong pangalan","Email address","Mag-subscribe","Pang-araw-araw na email mula sa Sunnah With Zohaib. Maaari kang mag-unsubscribe anumang oras.","Jazakumullah khairan! Naka-subscribe ka na. Ang pang-araw-araw na talata at hadith ay darating sa iyong email, In shaa Allah.","Pak isulat ang iyong pangalan.","Pak isulat ang tamang email.","Hindi makapag-subscribe ngayon. Pakisubukan muli mamaya.","Suriin ang iyong koneksyon sa internet at subukang muli.","Nag-su-subscribe…"],"tr":["Posta listemize katılın","Günlük ayeti, hadisi ve yeni videoların haberlerini e-posta ile alın. Adınız ve e-postanız diğer abonelere asla gösterilmeyecektir.","Adınız","E-posta adresi","Abone ol","Sunnah With Zohaib'den günlük e-posta. İstediğiniz zaman abonelikten çıkabilirsiniz.","Jazakumullah khairan! Abone oldunuz. Günlük ayet ve hadis e-postanıza ulaşacaktır, In shaa Allah.","Lütfen adınızı yazın.","Lütfen doğru bir e-posta yazın.","Şu anda abone olunamadı. Lütfen daha sonra tekrar deneyin.","İnternet bağlantınızı kontrol edin ve tekrar deneyin.","Abone olunuyor…"],"ug":["ئېلخەت تىزىملىكىمىزگە قوشۇلۇڭ","كۈندىلىك ئايەت، ھەدىس ۋە يېڭى سىنلارنىڭ خەۋىرىنى ئېلخەت ئارقىلىق قوبۇل قىلىڭ. ئىسمىڭىز ۋە ئېلخېتىڭىز باشقا مۇشتەرىلەرگە ھەرگىز كۆرسىتىلمەيدۇ.","ئىسمىڭىز","ئېلخەت ئادرېسى","مۇشتەرى بولۇڭ","Sunnah With Zohaib دىن كۈندىلىك ئېلخەت. خالىغان ۋاقىتتا مۇشتەرىلىكنى بىكار قىلالايسىز.","Jazakumullah khairan! سىز مۇشتەرى بولدىڭىز. كۈندىلىك ئايەت ۋە ھەدىس ئېلخېتىڭىزگە يېتىپ كېلىدۇ، In shaa Allah.","ئىسمىڭىزنى يېزىڭ.","توغرا ئېلخەت يېزىڭ.","ھازىر مۇشتەرى بولغىلى بولمىدى. كېيىن قايتا سىناڭ.","ئىنتېرنېت ئۇلىنىشىڭىزنى تەكشۈرۈپ قايتا سىناڭ.","مۇشتەرى بولۇۋاتىدۇ…"],"uz":["Pochta ro'yxatimizga qo'shiling","Kundalik oyat, hadis va yangi videolar yangiliklarini elektron pochta orqali oling. Ismingiz va elektron pochtangiz boshqa obunachilarga hech qachon ko'rsatilmaydi.","Ismingiz","Elektron pochta manzili","Obuna bo'lish","Sunnah With Zohaib dan kundalik elektron pochta. Istalgan vaqtda obunani bekor qilishingiz mumkin.","Jazakumullah khairan! Siz obuna bo'ldingiz. Kundalik oyat va hadis elektron pochtangizga yetadi, In shaa Allah.","Iltimos, ismingizni yozing.","Iltimos, to'g'ri elektron pochta yozing.","Hozir obuna bo'lib bo'lmadi. Iltimos, keyinroq qayta urinib ko'ring.","Internet aloqangizni tekshiring va qayta urinib ko'ring.","Obuna bo'linmoqda…"],"vi":["Tham gia danh sách email của chúng tôi","Nhận câu kinh hằng ngày, hadith và tin tức video mới qua email. Tên và email của bạn sẽ không bao giờ được hiển thị cho những người đăng ký khác.","Tên của bạn","Địa chỉ email","Đăng ký","Email hằng ngày từ Sunnah With Zohaib. Bạn có thể hủy đăng ký bất cứ lúc nào.","Jazakumullah khairan! Bạn đã đăng ký. Câu kinh hằng ngày và hadith sẽ đến email của bạn, In shaa Allah.","Vui lòng viết tên của bạn.","Vui lòng viết email đúng.","Không thể đăng ký ngay bây giờ. Vui lòng thử lại sau.","Kiểm tra kết nối internet của bạn và thử lại.","Đang đăng ký…"],"yo":["Darapọ̀ mọ́ àtòjọ ìmeeli wa","Gba ẹsẹ ojoojumọ, hadith àti ìròyìn fídíò tuntun nípa ìmeeli. Orúkọ rẹ àti ìmeeli rẹ kò ní hàn sí àwọn olùforúkọsílẹ̀ mìíràn láéláé.","Orúkọ rẹ","Àdírẹ́sì ìmeeli","Forúkọsílẹ̀","Ìmeeli ojoojumọ láti Sunnah With Zohaib. O lè yọ orúkọ rẹ kúrò nígbàkígbà.","Jazakumullah khairan! O ti forúkọsílẹ̀. Ẹsẹ ojoojumọ àti hadith yóò dé ìmeeli rẹ, In shaa Allah.","Jọ̀wọ́ kọ orúkọ rẹ.","Jọ̀wọ́ kọ ìmeeli tó tọ́.","Kò ṣeé forúkọsílẹ̀ ní báyìí. Jọ̀wọ́ gbìyànjú lẹ́ẹ̀kan sí i lẹ́yìn.","Ṣàyẹ̀wò ìsopọ̀ intanẹ́ẹ̀tì rẹ kí o sì gbìyànjú lẹ́ẹ̀kan sí i.","Ń forúkọsílẹ̀…"],"zh":["加入我们的邮件列表","通过电子邮件接收每日经文、圣训和新视频消息。您的姓名和电子邮件永远不会显示给其他订阅者。","您的姓名","电子邮件地址","订阅","来自 Sunnah With Zohaib 的每日电子邮件。您可以随时取消订阅。","Jazakumullah khairan！您已订阅。每日经文和圣训将发送到您的电子邮件，In shaa Allah。","请写下您的姓名。","请写下正确的电子邮件。","现在无法订阅。请稍后再试。","检查您的互联网连接并重试。","正在订阅…"],"be":["Далучайцеся да нашага спісу рассылкі","Атрымлівайце штодзённы аят, хадзіс і навіны пра новыя відэа па электроннай пошце. Ваша імя і адрас электроннай пошты ніколі не будуць паказаны іншым падпісчыкам.","Ваша імя","Адрас электроннай пошты","Падпісацца","Штодзённы ліст ад Sunnah With Zohaib. Вы можаце адпісацца ў любы час.","Джазакумуллаху хайран! Вы падпісаліся. Штодзённы аят і хадзіс будуць даходзіць на вашу электронную пошту, ін ша Аллах.","Калі ласка, напішыце сваё імя.","Калі ласка, напішыце правільны адрас электроннай пошты.","Зараз не ўдалося падпісацца. Калі ласка, паспрабуйце пазней.","Праверце падключэнне да інтэрнэту і паспрабуйце яшчэ раз.","Падпіска…"],"bg":["Присъединете се към нашия списък с получатели","Получавайте ежедневния стих, хадис и новини за нови видеоклипове по имейл. Вашето име и имейл никога няма да бъдат показани на други абонати.","Вашето име","Имейл адрес","Абониране","Ежедневен имейл от Sunnah With Zohaib. Можете да се отпишете по всяко време.","Джазакумуллаху хайран! Вие сте абонирани. Ежедневният стих и хадис ще достигат до вашия имейл, ин ша Аллах.","Моля, напишете името си.","Моля, напишете правилен имейл.","Не можахме да ви абонираме сега. Моля, опитайте отново по-късно.","Проверете интернет връзката си и опитайте отново.","Абониране…"],"cs":["Připojte se k našemu seznamu příjemců","Získejte denní verš, hadís a zprávy o nových videích e-mailem. Vaše jméno a e-mail nikdy nebudou zobrazeny ostatním odběratelům.","Vaše jméno","E-mailová adresa","Odebírat","Denní e-mail od Sunnah With Zohaib. Odběr můžete kdykoli zrušit.","Džazákumulláhu chajran! Jste přihlášeni k odběru. Denní verš a hadís vám budou chodit e-mailem, inšáalláh.","Napište prosím své jméno.","Napište prosím správný e-mail.","Nyní se nepodařilo přihlásit k odběru. Zkuste to prosím později.","Zkontrolujte připojení k internetu a zkuste to znovu.","Přihlašování k odběru…"],"cy":["Ymunwch â'n rhestr bostio","Mynnwch yr adnod ddyddiol, yr hadith a newyddion am fideos newydd drwy e-bost. Ni ddangosir eich enw a'ch e-bost byth i danysgrifwyr eraill.","Eich enw","Cyfeiriad e-bost","Tanysgrifio","E-bost dyddiol gan Sunnah With Zohaib. Gallwch ddad-danysgrifio ar unrhyw adeg.","Jazakumullah khairan! Rydych wedi tanysgrifio. Bydd yr adnod ddyddiol a'r hadith yn cyrraedd eich e-bost, in shaa Allah.","Ysgrifennwch eich enw, os gwelwch yn dda.","Ysgrifennwch e-bost cywir, os gwelwch yn dda.","Ni ellid tanysgrifio ar hyn o bryd. Rhowch gynnig arall arni'n ddiweddarach, os gwelwch yn dda.","Gwiriwch eich cysylltiad rhyngrwyd a rhowch gynnig arall arni.","Yn tanysgrifio…"],"da":["Tilmeld dig vores mailingliste","Få det daglige vers, hadith og nyheder om nye videoer via e-mail. Dit navn og din e-mail vil aldrig blive vist til andre abonnenter.","Dit navn","E-mailadresse","Abonner","Daglig e-mail fra Sunnah With Zohaib. Du kan afmelde dig når som helst.","Jazakumullah khairan! Du er tilmeldt. Det daglige vers og hadith vil nå din e-mail, in shaa Allah.","Skriv venligst dit navn.","Skriv venligst en korrekt e-mail.","Kunne ikke tilmelde dig lige nu. Prøv venligst igen senere.","Tjek din internetforbindelse, og prøv igen.","Tilmelder…"],"el":["Εγγραφείτε στη λίστα αλληλογραφίας μας","Λαμβάνετε το καθημερινό εδάφιο, το χαντίθ και νέα για νέα βίντεο μέσω email. Το όνομα και το email σας δεν θα εμφανίζονται ποτέ σε άλλους συνδρομητές.","Το όνομά σας","Διεύθυνση email","Εγγραφή","Καθημερινό email από το Sunnah With Zohaib. Μπορείτε να διαγραφείτε οποιαδήποτε στιγμή.","Τζαζακουμουλλάχου χάιραν! Έχετε εγγραφεί. Το καθημερινό εδάφιο και το χαντίθ θα φτάνουν στο email σας, ίν σα Αλλάχ.","Παρακαλώ γράψτε το όνομά σας.","Παρακαλώ γράψτε ένα σωστό email.","Δεν ήταν δυνατή η εγγραφή τώρα. Παρακαλώ δοκιμάστε ξανά αργότερα.","Ελέγξτε τη σύνδεσή σας στο διαδίκτυο και δοκιμάστε ξανά.","Γίνεται εγγραφή…"],"et":["Liitu meie meililistiga","Saad igapäevase salmi, hadithi ja uudised uute videote kohta e-postiga. Sinu nime ja e-posti ei näidata kunagi teistele tellijatele.","Sinu nimi","E-posti aadress","Telli","Igapäevane e-kiri Sunnah With Zohaiblt. Saad tellimuse igal ajal tühistada.","Jazakumullah khairan! Oled tellinud. Igapäevane salm ja hadith jõuavad sinu e-posti, in shaa Allah.","Palun kirjuta oma nimi.","Palun kirjuta õige e-posti aadress.","Praegu ei õnnestunud tellida. Palun proovi hiljem uuesti.","Kontrolli oma internetiühendust ja proovi uuesti.","Tellimine…"],"fi":["Liity postituslistallemme","Saat päivittäisen jakeen, hadithin ja uutiset uusista videoista sähköpostilla. Nimeäsi ja sähköpostiasi ei koskaan näytetä muille tilaajille.","Nimesi","Sähköpostiosoite","Tilaa","Päivittäinen sähköposti Sunnah With Zohaibltä. Voit peruuttaa tilauksen milloin tahansa.","Jazakumullah khairan! Olet tilannut. Päivittäinen jae ja hadith saapuvat sähköpostiisi, in shaa Allah.","Kirjoita nimesi.","Kirjoita oikea sähköpostiosoite.","Tilaaminen ei onnistunut juuri nyt. Yritä myöhemmin uudelleen.","Tarkista internetyhteytesi ja yritä uudelleen.","Tilataan…"],"fil":["Sumali sa aming mailing list","Tanggapin ang araw-araw na talata, hadith at balita tungkol sa mga bagong video sa pamamagitan ng email. Ang iyong pangalan at email ay hindi kailanman ipapakita sa ibang mga subscriber.","Ang iyong pangalan","Email address","Mag-subscribe","Araw-araw na email mula sa Sunnah With Zohaib. Maaari kang mag-unsubscribe anumang oras.","Jazakumullah khairan! Naka-subscribe ka na. Ang araw-araw na talata at hadith ay makararating sa iyong email, in shaa Allah.","Mangyaring isulat ang iyong pangalan.","Mangyaring isulat ang tamang email.","Hindi makapag-subscribe ngayon. Mangyaring subukang muli mamaya.","Suriin ang iyong koneksyon sa internet at subukang muli.","Nag-su-subscribe…"],"ga":["Bí páirteach inár liosta poist","Faigh an véarsa laethúil, an hadith agus nuacht faoi fhíseáin nua trí ríomhphost. Ní thaispeánfar d'ainm agus do ríomhphost do shíntiúsóirí eile riamh.","D'ainm","Seoladh ríomhphoist","Liostáil","Ríomhphost laethúil ó Sunnah With Zohaib. Is féidir leat díliostáil ag am ar bith.","Jazakumullah khairan! Tá tú liostáilte. Sroichfidh an véarsa laethúil agus an hadith do ríomhphost, in shaa Allah.","Scríobh d'ainm, le do thoil.","Scríobh ríomhphost ceart, le do thoil.","Níorbh fhéidir liostáil faoi láthair. Bain triail eile as níos déanaí, le do thoil.","Seiceáil do nasc idirlín agus bain triail eile as.","Ag liostáil…"],"he":["הצטרפו לרשימת התפוצה שלנו","קבלו את הפסוק היומי, החדית' וחדשות על סרטונים חדשים בדוא\"ל. שמכם וכתובת הדוא\"ל שלכם לעולם לא יוצגו למנויים אחרים.","השם שלכם","כתובת דוא\"ל","הרשמה","דוא\"ל יומי מ-Sunnah With Zohaib. תוכלו לבטל את ההרשמה בכל עת.","ג'זאכומוללה ח'יירן! נרשמתם. הפסוק היומי והחדית' יגיעו לדוא\"ל שלכם, אינשאללה.","אנא כתבו את שמכם.","אנא כתבו כתובת דוא\"ל נכונה.","לא ניתן להירשם כעת. אנא נסו שוב מאוחר יותר.","בדקו את חיבור האינטרנט שלכם ונסו שוב.","נרשם…"],"hu":["Csatlakozzon levelezőlistánkhoz","Kapja meg e-mailben a napi verset, hadíszt és az új videók híreit. Neve és e-mail-címe soha nem jelenik meg más feliratkozók számára.","Az Ön neve","E-mail-cím","Feliratkozás","Napi e-mail a Sunnah With Zohaib-től. Bármikor leiratkozhat.","Dzsazákumulláhu khairan! Feliratkozott. A napi vers és hadísz e-mailben érkezik majd, in sá Allah.","Kérjük, írja be a nevét.","Kérjük, írjon be helyes e-mail-címet.","Most nem sikerült feliratkozni. Kérjük, próbálja újra később.","Ellenőrizze internetkapcsolatát, és próbálja újra.","Feliratkozás…"],"hy":["Միացեք մեր փոստային ցուցակին","Ստացեք ամենօրյա այաթը, հադիսը և նոր տեսանյութերի մասին նորությունները էլ. փոստով։ Ձեր անունը և էլ. փոստը երբեք չեն ցուցադրվի այլ բաժանորդներին։","Ձեր անունը","Էլ. փոստի հասցե","Բաժանորդագրվել","Ամենօրյա էլ. նամակ Sunnah With Zohaib-ից։ Կարող եք ցանկացած ժամանակ հրաժարվել բաժանորդագրությունից։","Ջազակումուլլահու խայրան։ Դուք բաժանորդագրված եք։ Ամենօրյա այաթը և հադիսը կհասնեն ձեր էլ. փոստին, ին շաա Ալլահ։","Խնդրում ենք գրել ձեր անունը։","Խնդրում ենք գրել ճիշտ էլ. փոստ։","Հիմա հնարավոր չեղավ բաժանորդագրվել։ Խնդրում ենք փորձել ավելի ուշ։","Ստուգեք ձեր ինտերնետ կապը և փորձեք կրկին։","Բաժանորդագրվում է…"],"is":["Gakktu í póstlistann okkar","Fáðu daglega versið, hadith og fréttir um ný myndbönd í tölvupósti. Nafn þitt og tölvupóstur verða aldrei sýnd öðrum áskrifendum.","Nafnið þitt","Netfang","Gerast áskrifandi","Daglegur tölvupóstur frá Sunnah With Zohaib. Þú getur sagt upp hvenær sem er.","Jazakumullah khairan! Þú ert áskrifandi. Daglega versið og hadith munu berast í tölvupóstinn þinn, in shaa Allah.","Vinsamlegast skrifaðu nafnið þitt.","Vinsamlegast skrifaðu rétt netfang.","Ekki var hægt að gerast áskrifandi núna. Vinsamlegast reyndu aftur síðar.","Athugaðu nettenginguna þína og reyndu aftur.","Gerist áskrifandi…"],"kk":["Біздің пошта тізімімізге қосылыңыз","Күнделікті аятты, хадисті және жаңа бейнелер туралы жаңалықтарды электрондық пошта арқылы алыңыз. Атыңыз бен электрондық поштаңыз басқа жазылушыларға ешқашан көрсетілмейді.","Атыңыз","Электрондық пошта мекенжайы","Жазылу","Sunnah With Zohaib-ден күнделікті хат. Кез келген уақытта жазылудан бас тарта аласыз.","Жазакумуллаху хайран! Сіз жазылдыңыз. Күнделікті аят пен хадис электрондық поштаңызға жетеді, ин шаа Аллаһ.","Атыңызды жазыңыз.","Дұрыс электрондық пошта жазыңыз.","Қазір жазылу мүмкін болмады. Кейінірек қайталап көріңіз.","Интернет байланысын тексеріп, қайталап көріңіз.","Жазылуда…"],"lo":["ເຂົ້າຮ່ວມລາຍຊື່ສົ່ງອີເມວຂອງພວກເຮົາ","ຮັບອາຍັດ, ຮາດິດ ແລະ ຂ່າວກ່ຽວກັບວິດີໂອໃໝ່ທຸກມື້ທາງອີເມວ. ຊື່ ແລະ ອີເມວຂອງທ່ານຈະບໍ່ຖືກສະແດງໃຫ້ຜູ້ສະໝັກຄົນອື່ນເຫັນເລີຍ.","ຊື່ຂອງທ່ານ","ທີ່ຢູ່ອີເມວ","ສະໝັກ","ອີເມວທຸກມື້ຈາກ Sunnah With Zohaib. ທ່ານສາມາດຍົກເລີກການສະໝັກໄດ້ທຸກເວລາ.","ຈາຊາກຸມຸລລາຮ໌ ຄອຍຣອນ! ທ່ານສະໝັກແລ້ວ. ອາຍັດ ແລະ ຮາດິດປະຈຳວັນຈະສົ່ງເຖິງອີເມວຂອງທ່ານ, ອິນຊາອັລລາຮ໌.","ກະລຸນາຂຽນຊື່ຂອງທ່ານ.","ກະລຸນາຂຽນອີເມວທີ່ຖືກຕ້ອງ.","ບໍ່ສາມາດສະໝັກໄດ້ໃນຕອນນີ້. ກະລຸນາລອງອີກຄັ້ງພາຍຫຼັງ.","ກວດສອບການເຊື່ອມຕໍ່ອິນເຕີເນັດຂອງທ່ານ ແລະ ລອງອີກຄັ້ງ.","ກຳລັງສະໝັກ…"],"lv":["Pievienojieties mūsu e-pasta sarakstam","Saņemiet ikdienas pantu, hadisu un ziņas par jauniem videoklipiem e-pastā. Jūsu vārds un e-pasts nekad netiks rādīti citiem abonentiem.","Jūsu vārds","E-pasta adrese","Abonēt","Ikdienas e-pasts no Sunnah With Zohaib. Jūs varat atteikties jebkurā laikā.","Džazakumullah hairan! Jūs esat abonējis. Ikdienas pants un hadiss sasniegs jūsu e-pastu, in shaa Allah.","Lūdzu, ierakstiet savu vārdu.","Lūdzu, ierakstiet pareizu e-pastu.","Pašlaik nevarēja abonēt. Lūdzu, mēģiniet vēlāk.","Pārbaudiet interneta savienojumu un mēģiniet vēlreiz.","Abonēšana…"],"mn":["Манай имэйл жагсаалтад нэгдээрэй","Өдөр бүрийн аят, хадис болон шинэ бичлэгийн мэдээг имэйлээр аваарай. Таны нэр, имэйлийг бусад захиалагчдад хэзээ ч харуулахгүй.","Таны нэр","Имэйл хаяг","Захиалах","Sunnah With Zohaib-гаас өдөр бүр имэйл. Та хүссэн үедээ захиалгаа цуцалж болно.","Жазакумуллаху хайран! Та захиалсан байна. Өдөр бүрийн аят, хадис таны имэйлд хүрэх болно, ин шаа Аллах.","Нэрээ бичнэ үү.","Зөв имэйл бичнэ үү.","Одоогоор захиалж чадсангүй. Дараа дахин оролдоно уу.","Интернет холболтоо шалгаад дахин оролдоно уу.","Захиалж байна…"],"mr":["आमच्या मेलिंग यादीत सामील व्हा","दररोजची आयत, हदीस आणि नवीन व्हिडिओंच्या बातम्या ईमेलने मिळवा. तुमचे नाव आणि ईमेल इतर सदस्यांना कधीही दाखवले जाणार नाहीत.","तुमचे नाव","ईमेल पत्ता","सदस्यता घ्या","Sunnah With Zohaib कडून दररोजचा ईमेल. तुम्ही कधीही सदस्यता रद्द करू शकता.","जझाकुमुल्लाह खैरन! तुम्ही सदस्यता घेतली आहे. दररोजची आयत आणि हदीस तुमच्या ईमेलवर पोहोचतील, इन्शाअल्लाह.","कृपया तुमचे नाव लिहा.","कृपया बरोबर ईमेल लिहा.","आत्ता सदस्यता घेता आली नाही. कृपया नंतर पुन्हा प्रयत्न करा.","तुमचे इंटरनेट कनेक्शन तपासा आणि पुन्हा प्रयत्न करा.","सदस्यता घेत आहे…"],"mt":["Ingħaqad mal-lista tal-posta tagħna","Ikseb il-vers ta' kuljum, il-ħadith u aħbarijiet dwar vidjows ġodda bl-email. Ismek u l-email tiegħek qatt ma jintwerew lil abbonati oħra.","Ismek","Indirizz tal-email","Abbona","Email ta' kuljum minn Sunnah With Zohaib. Tista' tħassar l-abbonament fi kwalunkwe ħin.","Jazakumullah khairan! Int abbonat. Il-vers u l-ħadith ta' kuljum se jaslu fl-email tiegħek, in shaa Allah.","Jekk jogħġbok ikteb ismek.","Jekk jogħġbok ikteb email korrett.","Ma setax jiġi abbonat bħalissa. Jekk jogħġbok erġa' pprova aktar tard.","Iċċekkja l-konnessjoni tal-internet tiegħek u erġa' pprova.","Qed jiġi abbonat…"],"my":["ကျွန်ုပ်တို့၏ စာပို့စာရင်းတွင် ပါဝင်ပါ","နေ့စဉ် အာယသ်၊ ဟဒီးစ်နှင့် ဗီဒီယိုအသစ်များအကြောင်း သတင်းများကို အီးမေးလ်ဖြင့် ရယူပါ။ သင့်အမည်နှင့် အီးမေးလ်ကို အခြားစာရင်းသွင်းသူများအား မည်သည့်အခါမျှ ပြသမည်မဟုတ်ပါ။","သင့်အမည်","အီးမေးလ်လိပ်စာ","စာရင်းသွင်းပါ","Sunnah With Zohaib မှ နေ့စဉ်အီးမေးလ်။ သင်သည် အချိန်မရွေး စာရင်းဖျက်နိုင်ပါသည်။","ဂျာဇာကူမူလ္လာဟ် ခိုင်ရန်! သင် စာရင်းသွင်းပြီးပါပြီ။ နေ့စဉ် အာယသ်နှင့် ဟဒီးစ်သည် သင့်အီးမေးလ်သို့ ရောက်ရှိလာပါမည်၊ အင်ရှာအလ္လာဟ်။","ကျေးဇူးပြု၍ သင့်အမည်ကို ရေးပါ။","ကျေးဇူးပြု၍ မှန်ကန်သော အီးမေးလ်ကို ရေးပါ။","ယခုအချိန်တွင် စာရင်းသွင်း၍ မရပါ။ ကျေးဇူးပြု၍ နောက်မှ ထပ်ကြိုးစားပါ။","သင့်အင်တာနက်ချိတ်ဆက်မှုကို စစ်ဆေးပြီး ထပ်ကြိုးစားပါ။","စာရင်းသွင်းနေသည်…"],"ne":["हाम्रो मेलिङ सूचीमा सामेल हुनुहोस्","दैनिक आयत, हदीस र नयाँ भिडियोहरूको समाचार इमेलबाट प्राप्त गर्नुहोस्। तपाईंको नाम र इमेल अन्य सदस्यहरूलाई कहिल्यै देखाइने छैन।","तपाईंको नाम","इमेल ठेगाना","सदस्यता लिनुहोस्","Sunnah With Zohaib बाट दैनिक इमेल। तपाईं जुनसुकै बेला सदस्यता रद्द गर्न सक्नुहुन्छ।","जजाकुमुल्लाह खैरान! तपाईंले सदस्यता लिनुभयो। दैनिक आयत र हदीस तपाईंको इमेलमा पुग्नेछन्, इन्शाअल्लाह।","कृपया आफ्नो नाम लेख्नुहोस्।","कृपया सही इमेल लेख्नुहोस्।","अहिले सदस्यता लिन सकिएन। कृपया पछि फेरि प्रयास गर्नुहोस्।","आफ्नो इन्टरनेट जडान जाँच गर्नुहोस् र फेरि प्रयास गर्नुहोस्।","सदस्यता लिँदै…"],"no":["Bli med på e-postlisten vår","Få det daglige verset, hadith og nyheter om nye videoer på e-post. Navnet og e-postadressen din vil aldri bli vist til andre abonnenter.","Navnet ditt","E-postadresse","Abonner","Daglig e-post fra Sunnah With Zohaib. Du kan avslutte abonnementet når som helst.","Jazakumullah khairan! Du er abonnert. Det daglige verset og hadith vil nå e-posten din, in shaa Allah.","Skriv navnet ditt.","Skriv en riktig e-postadresse.","Kunne ikke abonnere akkurat nå. Prøv igjen senere.","Sjekk internettforbindelsen din og prøv igjen.","Abonnerer…"],"or":["ଆମ ମେଲିଂ ତାଲିକାରେ ଯୋଗ ଦିଅନ୍ତୁ","ଦୈନିକ ଆୟତ, ହଦୀସ ଏବଂ ନୂଆ ଭିଡିଓ ବିଷୟରେ ଖବର ଇମେଲ୍ ଦ୍ୱାରା ପାଆନ୍ତୁ। ଆପଣଙ୍କ ନାମ ଏବଂ ଇମେଲ୍ ଅନ୍ୟ ଗ୍ରାହକମାନଙ୍କୁ କେବେ ଦେଖାଯିବ ନାହିଁ।","ଆପଣଙ୍କ ନାମ","ଇମେଲ୍ ଠିକଣା","ସଦସ୍ୟତା ନିଅନ୍ତୁ","Sunnah With Zohaib ଠାରୁ ଦୈନିକ ଇମେଲ୍। ଆପଣ ଯେକୌଣସି ସମୟରେ ସଦସ୍ୟତା ବାତିଲ କରିପାରିବେ।","ଜଜାକୁମୁଲ୍ଲାହ ଖାଇରାନ! ଆପଣ ସଦସ୍ୟତା ନେଇଛନ୍ତି। ଦୈନିକ ଆୟତ ଏବଂ ହଦୀସ ଆପଣଙ୍କ ଇମେଲକୁ ପହଞ୍ଚିବ, ଇନଶାଅଲ୍ଲାହ।","ଦୟାକରି ଆପଣଙ୍କ ନାମ ଲେଖନ୍ତୁ।","ଦୟାକରି ସଠିକ୍ ଇମେଲ୍ ଲେଖନ୍ତୁ।","ବର୍ତ୍ତମାନ ସଦସ୍ୟତା ନେଇହେଲା ନାହିଁ। ଦୟାକରି ପରେ ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।","ଆପଣଙ୍କ ଇଣ୍ଟରନେଟ୍ ସଂଯୋଗ ଯାଞ୍ଚ କରନ୍ତୁ ଏବଂ ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।","ସଦସ୍ୟତା ନେଉଛି…"],"sd":["اسان جي ميلنگ لسٽ ۾ شامل ٿيو","روزانو آيت، حديث ۽ نون وڊيوز جون خبرون اي ميل ذريعي حاصل ڪريو. توهان جو نالو ۽ اي ميل ٻين ميمبرن کي ڪڏهن به نه ڏيکاريا ويندا.","توهان جو نالو","اي ميل پتو","ميمبر ٿيو","Sunnah With Zohaib کان روزانو اي ميل. توهان ڪنهن به وقت ميمبرشپ ختم ڪري سگهو ٿا.","جزاڪم الله خيران! توهان ميمبر ٿي ويا آهيو. روزانو آيت ۽ حديث توهان جي اي ميل تي پهچندا، ان شاء الله.","مهرباني ڪري پنهنجو نالو لکو.","مهرباني ڪري صحيح اي ميل لکو.","هن وقت ميمبر ٿي نه سگهيو. مهرباني ڪري پوءِ ٻيهر ڪوشش ڪريو.","پنهنجو انٽرنيٽ ڪنيڪشن چيڪ ڪريو ۽ ٻيهر ڪوشش ڪريو.","ميمبر ٿي رهيو آهي…"],"sk":["Pripojte sa k nášmu zoznamu príjemcov","Získajte denný verš, hadís a správy o nových videách e-mailom. Vaše meno a e-mail sa nikdy nezobrazia ostatným odberateľom.","Vaše meno","E-mailová adresa","Odoberať","Denný e-mail od Sunnah With Zohaib. Odber môžete kedykoľvek zrušiť.","Džazákumulláhu chajran! Ste prihlásení na odber. Denný verš a hadís vám budú chodiť e-mailom, inšáalláh.","Napíšte prosím svoje meno.","Napíšte prosím správny e-mail.","Teraz sa nepodarilo prihlásiť na odber. Skúste to prosím neskôr.","Skontrolujte pripojenie na internet a skúste to znova.","Prihlasovanie na odber…"],"sl":["Pridružite se našemu seznamu prejemnikov","Prejmite dnevni verz, hadis in novice o novih videoposnetkih po e-pošti. Vaše ime in e-pošta ne bosta nikoli prikazana drugim naročnikom.","Vaše ime","E-poštni naslov","Naročite se","Dnevno e-poštno sporočilo od Sunnah With Zohaib. Odjavite se lahko kadar koli.","Džazakumullah hajran! Naročeni ste. Dnevni verz in hadis bosta prispela na vašo e-pošto, in ša Allah.","Prosimo, vpišite svoje ime.","Prosimo, vpišite pravilen e-poštni naslov.","Trenutno se ni bilo mogoče naročiti. Prosimo, poskusite znova pozneje.","Preverite internetno povezavo in poskusite znova.","Naročanje…"],"tt":["Безнең почта исемлегенә кушылыгыз","Көн саен аять, хәдис һәм яңа видеолар турында яңалыкларны электрон почта аша алыгыз. Исемегез һәм электрон почтагыз башка язылучыларга беркайчан да күрсәтелмәячәк.","Исемегез","Электрон почта адресы","Язылу","Sunnah With Zohaib-дән көн саен хат. Сез теләсә кайсы вакытта язылудан баш тарта аласыз.","Җәзәкумуллаһу хәйран! Сез язылдыгыз. Көн саен аять һәм хәдис электрон почтагызга җитәр, ин шаа Аллаһ.","Зинһар, исемегезне языгыз.","Зинһар, дөрес электрон почта языгыз.","Хәзер язылып булмады. Зинһар, соңрак тагын тырышып карагыз.","Интернет тоташуын тикшерегез һәм тагын тырышып карагыз.","Языла…"],"uk":["Приєднуйтеся до нашої розсилки","Отримуйте щоденний аят, хадис і новини про нові відео електронною поштою. Ваше ім'я та адреса електронної пошти ніколи не будуть показані іншим підписникам.","Ваше ім'я","Адреса електронної пошти","Підписатися","Щоденний лист від Sunnah With Zohaib. Ви можете відписатися будь-коли.","Джазакумуллаху хайран! Ви підписалися. Щоденний аят і хадис надходитимуть на вашу електронну пошту, ін ша Аллах.","Будь ласка, напишіть своє ім'я.","Будь ласка, напишіть правильну адресу електронної пошти.","Зараз не вдалося підписатися. Будь ласка, спробуйте пізніше.","Перевірте підключення до інтернету та спробуйте ще раз.","Підписка…"],"yi":["שליסט זיך אָן אין אונדזער פּאָסט-ליסטע","באַקומט דעם טעגלעכן פּסוק, חדית און נייַעס וועגן נייַע ווידעאָס דורך אימעיל. אײַער נאָמען און אימעיל וועלן קיינמאָל נישט געוויזן ווערן צו אַנדערע אַבאָנענטן.","אײַער נאָמען","אימעיל אַדרעס","אַבאָנירן","טעגלעכער אימעיל פֿון Sunnah With Zohaib. איר קענט זיך אָפּזאָגן אין יעדער צײַט.","דזשאַזאַקומוללאַה כאַיראַן! איר זענט אַבאָנירט. דער טעגלעכער פּסוק און חדית וועלן אָנקומען צו אײַער אימעיל, אינשאַללאַה.","ביטע שרײַבט אײַער נאָמען.","ביטע שרײַבט אַ ריכטיקן אימעיל.","מען האָט איצט נישט געקענט אַבאָנירן. ביטע פּרוּווט ווידער שפּעטער.","קאָנטראָלירט אײַער אינטערנעט-פֿאַרבינדונג און פּרוּווט ווידער.","אַבאָנירט זיך…"],"bal":["مئے ایمیل لسٹءَ شامل ببیت","روچءِ آیت، حدیث ءُ نوکیں ویڈیوانی حال ایمیلءَ گریت۔ شمئے نام ءُ ایمیل دگہ شامل بوتگیں مردمانی دیمءَ ھچبر پیش دارگ نہ بیت۔","شمئے نام","ایمیلءِ نشانی","شامل ببیت","Sunnah With Zohaib ءَ چہ روچءِ ایمیل۔ شما ھر وھدءَ شامل بوھگءَ یل دات کنیت۔","Jazakumullah khairan! شما شامل بوتیت۔ روچءِ آیت ءُ حدیث شمئے ایمیلءَ سر بیت، In shaa Allah۔","مھربانی کنیت وتی نامءَ بنویسّیت۔","مھربانی کنیت راستے ایمیل بنویسّیت۔","انّوں شامل بوھگ نہ بیت۔ مھربانی کنیت دیمترا پدا کوشش بکنیت۔","وتی انٹرنیٹءِ جوڑءَ چاریت ءُ پدا کوشش بکنیت۔","شامل بوھگءَ انت…"],"bm":["Don an ka email lisɛ la","Sɔrɔ verset don o don, hadith ani wideo kuraw kibaruya email fɛ. I tɔgɔ ani i email tɛna jira abonné wɛrɛw la abada.","I tɔgɔ","Email adrɛsi","Abonné","Email don o don ka bɔ Sunnah With Zohaib la. I bɛ se ka abonnement dabila waati o waati.","Jazakumullah khairan! I abonnéna. Verset ani hadith don o don bɛna se i email ma, In shaa Allah.","I tɔgɔ sɛbɛn, i barika.","Email ɲuman sɛbɛn, i barika.","A ma se ka abonné sisan. I lajɛ kokura kɔfɛ, i barika.","I ka interneti lajɛ ani i lajɛ kokura.","A bɛ abonné la…"],"bo":["ང་ཚོའི་གློག་འཕྲིན་ཐོ་གཞུང་ལ་ཞུགས་རོགས།","ཉིན་རེའི་ཚིགས་བཅད་དང་། ཧ་དིས། བརྙན་འཕྲིན་གསར་པའི་གནས་ཚུལ་བཅས་གློག་འཕྲིན་ཐོག་ཐོབ་རོགས། ཁྱེད་ཀྱི་མིང་དང་གློག་འཕྲིན་ཐོ་འགོད་མཁན་གཞན་ལ་ནམ་ཡང་མི་སྟོན།","ཁྱེད་ཀྱི་མིང་།","གློག་འཕྲིན་ཁ་བྱང་།","ཐོ་འགོད་བྱེད།","Sunnah With Zohaib ནས་ཉིན་རེའི་གློག་འཕྲིན། ཁྱེད་ཀྱིས་དུས་ཚོད་གང་རུང་ལ་ཐོ་འགོད་འདོར་ཆོག","Jazakumullah khairan! ཁྱེད་ཐོ་འགོད་བྱས་ཟིན། ཉིན་རེའི་ཚིགས་བཅད་དང་ཧ་དིས་ཁྱེད་ཀྱི་གློག་འཕྲིན་ལ་འབྱོར་རྒྱུ་རེད། In shaa Allah།","ཁྱེད་ཀྱི་མིང་བྲིས་རོགས།","གློག་འཕྲིན་ཡང་དག་ཅིག་བྲིས་རོགས།","ད་ལྟ་ཐོ་འགོད་བྱེད་མ་ཐུབ། རྗེས་སུ་ཡང་བསྐྱར་ཚོད་ལྟ་བྱེད་རོགས།","ཁྱེད་ཀྱི་དྲ་བའི་མཐུད་སྦྲེལ་ལྟ་ཞིབ་བྱས་ནས་ཡང་བསྐྱར་ཚོད་ལྟ་བྱེད་རོགས།","ཐོ་འགོད་བྱེད་བཞིན་པ་…"],"brx":["जोंनि इमेल फारिलाइयाव हाबफै","सानफ्रोमबो आयात, हादिस आरो गोदान भिडियोफोरनि खौरां इमेलजों मोन। नोंथांनि मुं आरो इमेल गुबुन हाबफैनायफोरनो माब्लाबाबो दिन्थिनाय जाया।","नोंथांनि मुं","इमेल थं","हाबफै","Sunnah With Zohaib निफ्राय सानफ्रोमबो इमेल। नोंथाङा जेब्ला जाया हाबफैनाय नागारनो हागोन।","Jazakumullah khairan! नोंथाङा हाबफैबाय। सानफ्रोमबो आयात आरो हादिस नोंथांनि इमेलाव सौहैगोन, In shaa Allah।","अननानै नोंथांनि मुं लिर।","अननानै गेबें इमेल लिर।","दा हाबफैनो हाया। अननानै उनाव आरोबाव नाजानाय हो।","नोंथांनि इन्टारनेट सोमोन्दो नाय आरो आरोबाव नाजा।","हाबफैगासिनो…"],"ckb":["بەشداربە لە لیستی ئیمەیڵەکەمان","ئایەت و حەدیس و هەواڵی ڤیدیۆ نوێیەکانی ڕۆژانە بە ئیمەیڵ وەربگرە. ناو و ئیمەیڵەکەت هەرگیز بە بەشداربووانی تر نیشان نادرێت.","ناوەکەت","ناونیشانی ئیمەیڵ","بەشداربە","ئیمەیڵی ڕۆژانە لە Sunnah With Zohaib. دەتوانیت لە هەر کاتێکدا بەشدارییەکە هەڵبوەشێنیتەوە.","Jazakumullah khairan! تۆ بەشداربوویت. ئایەت و حەدیسی ڕۆژانە دەگاتە ئیمەیڵەکەت، In shaa Allah.","تکایە ناوەکەت بنووسە.","تکایە ئیمەیڵێکی دروست بنووسە.","ئێستا نەتوانرا بەشداربیت. تکایە دواتر دووبارە هەوڵ بدەرەوە.","پەیوەندی ئینتەرنێتەکەت بپشکنە و دووبارە هەوڵ بدەرەوە.","بەشدار دەبێت…"],"doi":["साड़ी ईमेल सूची च शामिल होओ","रोज़ दी आयत, हदीस ते नवीं वीडियो दी खबर ईमेल राएं लैओ। तुंदा नां ते ईमेल दूए शामिल होए लोकें गी कदें नेईं दस्सेआ जाग।","तुंदा नां","ईमेल पता","शामिल होओ","Sunnah With Zohaib थमां रोज़ ईमेल। तुस कुसै बी बेल्लै शामिल होना छोड़ी सकदे ओ।","Jazakumullah khairan! तुस शामिल होई गे ओ। रोज़ दी आयत ते हदीस तुंदी ईमेल पर पुज्जग, In shaa Allah।","किरपा करियै अपना नां लिखो।","किरपा करियै सही ईमेल लिखो।","हुन शामिल नेईं होई सकदा। किरपा करियै बाद च फिरी कोशिश करो।","अपना इंटरनेट कनेक्शन जांचो ते फिरी कोशिश करो।","शामिल होआ करदा ऐ…"],"dz":["ང་བཅས་ཀྱི་གློག་འཕྲིན་ཐོ་ཡིག་ནང་འཛུལ་ཞུགས་གནང་།","ཉིན་རེའི་ཚིག་དང་། ཧ་དིས། བརྙན་འཕྲིན་གསརཔའི་གནས་ཚུལ་ཚུ་གློག་འཕྲིན་ཐོག་ལེན་གནང་། ཁྱོད་ཀྱི་མིང་དང་གློག་འཕྲིན་ཐོ་བཀོད་མི་གཞན་ལུ་ནམ་ཡང་མི་སྟོན།","ཁྱོད་ཀྱི་མིང་།","གློག་འཕྲིན་ཁ་བྱང་།","ཐོ་བཀོད་འབད།","Sunnah With Zohaib ལས་ཉིན་རེའི་གློག་འཕྲིན། ཁྱོད་ཀྱིས་དུས་ཚོད་ག་དེ་རུང་ཐོ་བཀོད་བཏོན་ཆོག","Jazakumullah khairan! ཁྱོད་ཐོ་བཀོད་འབད་ཡི། ཉིན་རེའི་ཚིག་དང་ཧ་དིས་ཁྱོད་ཀྱི་གློག་འཕྲིན་ནང་ལྷོད་འོང་། In shaa Allah།","ཁྱོད་ཀྱི་མིང་བྲིས་གནང་།","གློག་འཕྲིན་ཡང་དག་ཅིག་བྲིས་གནང་།","ད་ལྟོ་ཐོ་བཀོད་འབད་མ་ཚུགས། རྗེས་སུ་ཡང་བསྐྱར་འབད་གནང་།","ཁྱོད་ཀྱི་དྲ་བའི་མཐུད་སྦྲེལ་བལྟ་སྟེ་ཡང་བསྐྱར་འབད་གནང་།","ཐོ་བཀོད་འབད་བཞིན་པ་…"],"ewe":["Ge ɖe míaƒe email ŋkɔwo me","Xɔ ŋkeke sia ŋkeke ƒe kpukpui, hadith kple video yeyewo ƒe nyadzɔdzɔwo to email dzi. Womaɖe wò ŋkɔ kple wò email afia ame bubu siwo ŋlɔ ŋkɔ la o.","Wò ŋkɔ","Email adrɛs","Ŋlɔ ŋkɔ","Email si tso Sunnah With Zohaib gbɔ ŋkeke sia ŋkeke. Àte ŋu aɖe asi le ŋkɔŋɔŋlɔ ŋu ɣesiaɣi.","Jazakumullah khairan! Èŋlɔ ŋkɔ. Ŋkeke sia ŋkeke ƒe kpukpui kple hadith la ava wò email dzi, In shaa Allah.","Taflatse ŋlɔ wò ŋkɔ.","Taflatse ŋlɔ email si nyo.","Míate ŋu aŋlɔ ŋkɔ fifia o. Taflatse gadze agbagba emegbe.","Kpɔ wò internet kadodo la ɖa eye nagadze agbagba.","Ŋkɔŋɔŋlɔ le edzi yim…"],"hne":["हमर ईमेल सूची म सामिल होवव","रोज के आयत, हदीस अउ नवा वीडियो के खबर ईमेल ले पावव। तोर नाम अउ ईमेल दूसर सामिल होवइया मन ला कभू नइ दिखाय जाही।","तोर नाम","ईमेल पता","सामिल होवव","Sunnah With Zohaib ले रोज ईमेल। तैं कभू घलो सामिल होय ला छोड़ सकत हस।","Jazakumullah khairan! तैं सामिल हो गे हस। रोज के आयत अउ हदीस तोर ईमेल म पहुंचही, In shaa Allah।","किरपा करके अपन नाम लिखव।","किरपा करके सही ईमेल लिखव।","अभी सामिल नइ हो सकय। किरपा करके बाद म फेर कोसिस करव।","अपन इंटरनेट कनेक्शन जांचव अउ फेर कोसिस करव।","सामिल होवत हे…"],"ig":["Sonye na ndepụta email anyị","Nweta amaokwu kwa ụbọchị, hadith na akụkọ vidiyo ọhụrụ site na email. A gaghị egosi aha gị na email gị nye ndị debanyere aha ndị ọzọ.","Aha gị","Adreesị email","Debanye aha","Email kwa ụbọchị sitere na Sunnah With Zohaib. Ị nwere ike ịkwụsị ndebanye aha mgbe ọ bụla.","Jazakumullah khairan! Ị debanyela aha. Amaokwu na hadith kwa ụbọchị ga-eru email gị, In shaa Allah.","Biko dee aha gị.","Biko dee email ziri ezi.","Enweghị ike ịdebanye aha ugbu a. Biko nwaa ọzọ ma emechaa.","Lelee njikọ ịntanetị gị wee nwaa ọzọ.","Na-edebanye aha…"],"jv":["Gabung dhaptar email kita","Entuk ayat saben dina, hadith lan kabar video anyar liwat email. Jeneng lan email sampeyan ora bakal dituduhake marang pelanggan liyane.","Jeneng sampeyan","Alamat email","Langganan","Email saben dina saka Sunnah With Zohaib. Sampeyan bisa mandheg langganan kapan wae.","Jazakumullah khairan! Sampeyan wis langganan. Ayat lan hadith saben dina bakal tekan email sampeyan, In shaa Allah.","Mangga tulis jeneng sampeyan.","Mangga tulis email sing bener.","Ora bisa langganan saiki. Mangga coba maneh mengko.","Priksa sambungan internet sampeyan lan coba maneh.","Lagi langganan…"],"kmr":["Tevlî lîsteya me ya e-nameyê bibe","Ayet, hedîs û nûçeyên vîdeoyên nû yên rojane bi e-nameyê bistîne. Nav û e-nameya te tu carî ji aboneyên din re nayê nîşandan.","Navê te","Navnîşana e-nameyê","Abone bibe","E-nameya rojane ji Sunnah With Zohaib. Tu dikarî her dem abonetiyê betal bikî.","Jazakumullah khairan! Tu abone bûyî. Ayet û hedîsa rojane dê bigihîje e-nameya te, In shaa Allah.","Ji kerema xwe navê xwe binivîse.","Ji kerema xwe e-nameyeke rast binivîse.","Niha nekarî abone bibe. Ji kerema xwe paşê dîsa biceribîne.","Têkiliya xwe ya înternetê kontrol bike û dîsa biceribîne.","Abone dibe…"],"kok":["आमच्या ईमेल वळेरींत सामील जावात","दर दिसाची आयत, हदीस आनी नव्या व्हिडियोची खबर ईमेलान मेळयात। तुमचें नांव आनी ईमेल हेर सामील जाल्ल्यांक केन्नाच दाखोवचे नात।","तुमचें नांव","ईमेल पत्तो","सामील जावात","Sunnah With Zohaib कडल्यान दर दिसा ईमेल। तुमी केन्नाय सामील जावप सोडूं शकतात।","Jazakumullah khairan! तुमी सामील जाले। दर दिसाची आयत आनी हदीस तुमच्या ईमेलार पावतली, In shaa Allah।","उपकार करून तुमचें नांव बरयात।","उपकार करून बरोबर ईमेल बरयात।","आतां सामील जावंक मेळना। उपकार करून उपरांत परत यत्न करात।","तुमचें इंटरनेट कनेक्शन तपासात आनी परत यत्न करात।","सामील जाता…"],"ks":["سٲنۍ ای میل فہرستس منٛز شٲمِل گژھیو","پرٛٮ۪تھ دۄہ آیت، حدیث تہٕ نٔوؠن ویڈیون ہٕنٛز خبر ای میل سٟتۍ حٲصِل کریو۔ تُہنٛد ناو تہٕ ای میل کینٛہہ تہٕ دۄیمن شٲمِل گژھن والین نِش ہاوٕنہٕ یِیہِ نہٕ۔","تُہنٛد ناو","ای میل پتہ","شٲمِل گژھیو","Sunnah With Zohaib پٮ۪ٹھٕ پرٛٮ۪تھ دۄہ ای میل۔ تُہؠ ہیٚکِو کُنہِ تہٕ وقتہٕ شٲمِل گژھُن ترٛٲوِتھ۔","Jazakumullah khairan! تُہؠ شٲمِل گٔیِو۔ پرٛٮ۪تھ دۄہ آیت تہٕ حدیث تُہنٛدِس ای میلس پٮ۪ٹھ واتِ، In shaa Allah۔","مہربٲنی کٔرِتھ پنُن ناو لٮ۪کھیو۔","مہربٲنی کٔرِتھ صٔحیٖح ای میل لٮ۪کھیو۔","وُنہِ شٲمِل گژھُن ہیٚکِو نہٕ۔ مہربٲنی کٔرِتھ پتہٕ دوبارٕ کوٗشِش کریو۔","پنُن اِنٹرنیٹ کنکشن جانچِو تہٕ دوبارٕ کوٗشِش کریو۔","شٲمِل گژھان چھُ…"],"mai":["हमर ईमेल सूची मे शामिल होऊ","रोजक आयत, हदीस आ नव वीडियो सभक खबरि ईमेल सँ पाऊ। अहाँक नाम आ ईमेल दोसर शामिल भेल लोक सभ केँ कखनो नहि देखाओल जायत।","अहाँक नाम","ईमेल पता","शामिल होऊ","Sunnah With Zohaib सँ रोज ईमेल। अहाँ कखनो शामिल होयब छोड़ि सकैत छी।","Jazakumullah khairan! अहाँ शामिल भऽ गेलहुँ। रोजक आयत आ हदीस अहाँक ईमेल पर पहुँचत, In shaa Allah।","कृपा कऽ अपन नाम लिखू।","कृपा कऽ सही ईमेल लिखू।","एखन शामिल नहि भऽ सकैत अछि। कृपा कऽ बाद मे फेर प्रयास करू।","अपन इंटरनेट कनेक्शन जाँचू आ फेर प्रयास करू।","शामिल भऽ रहल अछि…"],"mg":["Midira amin'ny lisitry ny mailaka","Mahazoa andininy isan'andro, hadith ary vaovao momba ny horonan-tsary vaovao amin'ny alalan'ny mailaka. Ny anaranao sy ny mailakao dia tsy haseho amin'ny mpisoratra anarana hafa mihitsy.","Ny anaranao","Adiresy mailaka","Misoratra anarana","Mailaka isan'andro avy amin'ny Sunnah With Zohaib. Afaka miala amin'ny famandrihana ianao amin'ny fotoana rehetra.","Jazakumullah khairan! Voasoratra anarana ianao. Ho tonga any amin'ny mailakao ny andininy sy hadith isan'andro, In shaa Allah.","Azafady soraty ny anaranao.","Azafady soraty mailaka marina.","Tsy afaka misoratra anarana izao. Azafady andramo indray any aoriana.","Jereo ny fifandraisanao amin'ny aterineto ary andramo indray.","Misoratra anarana…"],"mni":["ꯑꯩꯈꯣꯏꯒꯤ ꯏꯃꯦꯜ ꯂꯤꯁꯠꯇꯥ ꯌꯥꯎꯁꯤꯟꯕꯤꯌꯨ","ꯅꯨꯃꯤꯠ ꯈꯨꯗꯤꯡꯒꯤ ꯑꯥꯌꯠ, ꯍꯗꯤꯁ ꯑꯃꯁꯨꯡ ꯑꯅꯧꯕ ꯚꯤꯗꯤꯑꯣꯒꯤ ꯄꯥꯎ ꯏꯃꯦꯜꯗꯒꯤ ꯐꯪꯕꯤꯌꯨ꯫ ꯅꯍꯥꯛꯀꯤ ꯃꯤꯡ ꯑꯃꯁꯨꯡ ꯏꯃꯦꯜ ꯑꯇꯣꯞꯄ ꯌꯥꯎꯁꯤꯟꯃꯤꯟꯅꯥ ꯃꯇꯝ ꯄꯨꯝꯅꯃꯛ ꯎꯠꯂꯣꯏ꯫","ꯅꯍꯥꯛꯀꯤ ꯃꯤꯡ","ꯏꯃꯦꯜ ꯂꯩꯐꯝ","ꯌꯥꯎꯁꯤꯟꯕꯤꯌꯨ","Sunnah With Zohaib ꯗꯒꯤ ꯅꯨꯃꯤꯠ ꯈꯨꯗꯤꯡꯒꯤ ꯏꯃꯦꯜ꯫ ꯅꯍꯥꯛꯅ ꯃꯇꯝ ꯑꯃꯍꯦꯛꯇꯥ ꯌꯥꯎꯁꯤꯟꯕ ꯂꯦꯞꯄ ꯌꯥꯏ꯫","Jazakumullah khairan! ꯅꯍꯥꯛ ꯌꯥꯎꯁꯤꯟꯂꯦ꯫ ꯅꯨꯃꯤꯠ ꯈꯨꯗꯤꯡꯒꯤ ꯑꯥꯌꯠ ꯑꯃꯁꯨꯡ ꯍꯗꯤꯁ ꯅꯍꯥꯛꯀꯤ ꯏꯃꯦꯜꯗꯥ ꯌꯧꯔꯛꯀꯅꯤ, In shaa Allah꯫","ꯆꯥꯟꯕꯤꯗꯨꯅ ꯅꯍꯥꯛꯀꯤ ꯃꯤꯡ ꯏꯕꯤꯌꯨ꯫","ꯆꯥꯟꯕꯤꯗꯨꯅ ꯑꯆꯨꯝꯕ ꯏꯃꯦꯜ ꯏꯕꯤꯌꯨ꯫","ꯍꯧꯖꯤꯛ ꯌꯥꯎꯁꯤꯟꯕ ꯉꯝꯗꯦ꯫ ꯆꯥꯟꯕꯤꯗꯨꯅ ꯃꯇꯨꯡꯗꯥ ꯑꯃꯨꯛ ꯍꯣꯠꯅꯕꯤꯌꯨ꯫","ꯅꯍꯥꯛꯀꯤ ꯏꯟꯇꯔꯅꯦꯠ ꯃꯔꯤ ꯌꯦꯡꯁꯤꯟꯕꯤꯌꯨ ꯑꯃꯁꯨꯡ ꯑꯃꯨꯛ ꯍꯣꯠꯅꯕꯤꯌꯨ꯫","ꯌꯥꯎꯁꯤꯟꯂꯤ…"],"pnb":["ساڈی ای میل لسٹ وچ شامل ہووو","روزانہ آیت، حدیث تے نویاں ویڈیوز دیاں خبراں ای میل راہیں حاصل کرو۔ تہاڈا ناں تے ای میل کدی وی دوجے شامل ہون والیاں نوں نئیں وکھایا جائے گا۔","تہاڈا ناں","ای میل پتہ","شامل ہووو","Sunnah With Zohaib ولوں روزانہ ای میل۔ تسیں کسے وی ویلے شامل ہونا چھڈ سکدے او۔","Jazakumullah khairan! تسیں شامل ہو گئے او۔ روزانہ آیت تے حدیث تہاڈی ای میل تے پہنچے گی، In shaa Allah۔","مہربانی کر کے اپنا ناں لکھو۔","مہربانی کر کے درست ای میل لکھو۔","ہن شامل نئیں ہویا جا سکدا۔ مہربانی کر کے بعد وچ فیر کوشش کرو۔","اپنا انٹرنیٹ کنکشن چیک کرو تے فیر کوشش کرو۔","شامل ہو رہیا اے…"],"prs":["به فهرست ایمیل ما بپیوندید","آیه و حدیث روزانه و خبر ویدیوهای جدید را با ایمیل دریافت کنید. نام و ایمیل شما هرگز به مشترکین دیگر نشان داده نمی‌شود.","نام شما","نشانی ایمیل","اشتراک","ایمیل روزانه از Sunnah With Zohaib. هر وقت بخواهید می‌توانید اشتراک را لغو کنید.","Jazakumullah khairan! شما مشترک شدید. آیه و حدیث روزانه به ایمیل شما می‌رسد، In shaa Allah.","لطفاً نام خود را بنویسید.","لطفاً ایمیل درست بنویسید.","اکنون نمی‌توان مشترک شد. لطفاً بعداً دوباره کوشش کنید.","اتصال انترنت خود را بررسی کنید و دوباره کوشش کنید.","در حال اشتراک…"],"sat":["ᱟᱞᱮᱭᱟᱜ ᱤᱢᱮᱞ ᱛᱟᱞᱤᱠᱟᱨᱮ ᱥᱮᱞᱮᱫ ᱢᱮ","ᱥᱤᱧ ᱥᱤᱧ ᱟᱭᱚᱛ, ᱦᱚᱫᱤᱥ ᱟᱨ ᱱᱟᱶᱟ ᱵᱷᱤᱰᱤᱭᱚ ᱨᱮᱭᱟᱜ ᱠᱷᱚᱵᱚᱨ ᱤᱢᱮᱞ ᱛᱮ ᱧᱟᱢ ᱢᱮ᱾ ᱟᱢᱟᱜ ᱧᱩᱛᱩᱢ ᱟᱨ ᱤᱢᱮᱞ ᱮᱴᱟᱜ ᱥᱮᱞᱮᱫ ᱠᱚ ᱛᱷᱮᱱ ᱛᱤᱥ ᱦᱚᱸ ᱵᱟᱝ ᱩᱫᱩᱜᱼᱟ᱾","ᱟᱢᱟᱜ ᱧᱩᱛᱩᱢ","ᱤᱢᱮᱞ ᱴᱷᱤᱠᱟᱱᱟ","ᱥᱮᱞᱮᱫ ᱢᱮ","Sunnah With Zohaib ᱠᱷᱚᱱ ᱥᱤᱧ ᱥᱤᱧ ᱤᱢᱮᱞ᱾ ᱟᱢ ᱡᱟᱦᱟᱸ ᱛᱤᱥ ᱦᱚᱸ ᱥᱮᱞᱮᱫ ᱵᱟᱜᱤ ᱫᱟᱲᱮᱭᱟᱜᱼᱟ᱾","Jazakumullah khairan! ᱟᱢ ᱥᱮᱞᱮᱫ ᱮᱱᱟᱢ᱾ ᱥᱤᱧ ᱥᱤᱧ ᱟᱭᱚᱛ ᱟᱨ ᱦᱚᱫᱤᱥ ᱟᱢᱟᱜ ᱤᱢᱮᱞᱨᱮ ᱥᱮᱴᱮᱨᱚᱜᱼᱟ, In shaa Allah᱾","ᱫᱟᱭᱟ ᱠᱟᱛᱮ ᱟᱢᱟᱜ ᱧᱩᱛᱩᱢ ᱚᱞ ᱢᱮ᱾","ᱫᱟᱭᱟ ᱠᱟᱛᱮ ᱴᱷᱤᱠ ᱤᱢᱮᱞ ᱚᱞ ᱢᱮ᱾","ᱱᱤᱛᱚᱜ ᱥᱮᱞᱮᱫ ᱵᱟᱝ ᱦᱩᱭᱩᱜᱼᱟ᱾ ᱫᱟᱭᱟ ᱠᱟᱛᱮ ᱛᱟᱭᱚᱢᱛᱮ ᱟᱨᱦᱚᱸ ᱠᱩᱨᱩᱢᱩᱴᱩ ᱢᱮ᱾","ᱟᱢᱟᱜ ᱤᱱᱴᱚᱨᱱᱮᱴ ᱡᱚᱲᱟᱣ ᱧᱮᱞ ᱠᱟᱛᱮ ᱟᱨᱦᱚᱸ ᱠᱩᱨᱩᱢᱩᱴᱩ ᱢᱮ᱾","ᱥᱮᱞᱮᱫᱚᱜ ᱠᱟᱱᱟ…"],"skr":["ساڈی ای میل لسٹ وچ شامل تھیوو","روزانہ آیت، حدیث تے نویاں ویڈیوز دیاں خبراں ای میل راہیں گھنو۔ تہاڈا ناں تے ای میل کݙاہیں ٻئے شامل تھیوݨ والیاں کوں نی ݙکھایا ویسی۔","تہاڈا ناں","ای میل پتہ","شامل تھیوو","Sunnah With Zohaib ولوں روزانہ ای میل۔ تساں کہیں وی ویلے شامل تھیوݨ چھوڑ سڳدے او۔","Jazakumullah khairan! تساں شامل تھی ڳئے او۔ روزانہ آیت تے حدیث تہاڈی ای میل تے پڄسی، In shaa Allah۔","مہربانی کر تے اپݨا ناں لکھو۔","مہربانی کر تے درست ای میل لکھو۔","ہݨ شامل نی تھی سڳدا۔ مہربانی کر تے بعد وچ ولا کوشش کرو۔","اپݨا انٹرنیٹ کنکشن چیک کرو تے ولا کوشش کرو۔","شامل تھیندا پئے…"],"sn":["Batanidza rondedzero yedu yeemail","Tora vhesi yezuva nezuva, hadith nenhau dzemavhidhiyo matsva neemail. Zita rako neemail hazvizoratidzwi kune vamwe vanonyoresa.","Zita rako","Kero yeemail","Nyoresa","Email yezuva nezuva kubva kuSunnah With Zohaib. Unogona kumisa kunyoresa chero nguva.","Jazakumullah khairan! Wanyoresa. Vhesi nehadith yezuva nezuva zvichasvika kuemail yako, In shaa Allah.","Ndapota nyora zita rako.","Ndapota nyora email chaiyo.","Hazvigone kunyoresa izvozvi. Ndapota edza zvakare gare gare.","Tarisa kubatana kwako kweinternet woedza zvakare.","Kunyoresa…"],"st":["Kenela lenane la rona la imeile","Fumana temana ya letsatsi le letsatsi, hadith le ditaba tsa divideo tse ntjha ka imeile. Lebitso la hao le imeile ha di ka ke tsa bontshwa ho ba ingodisitseng ba bang.","Lebitso la hao","Aterese ya imeile","Ingodise","Imeile ya letsatsi le letsatsi e tswang ho Sunnah With Zohaib. O ka emisa ho ingodisa neng kapa neng.","Jazakumullah khairan! O ingodisitse. Temana le hadith ya letsatsi le letsatsi di tla fihla imeileng ya hao, In shaa Allah.","Ka kopo ngola lebitso la hao.","Ka kopo ngola imeile e nepahetseng.","Ha ho kgonehe ho ingodisa hona jwale. Ka kopo leka hape hamorao.","Hlahloba kgokelo ya hao ya inthanete mme o leke hape.","E a ingodisa…"],"su":["Gabung ka daptar email urang","Meunangkeun ayat sapopoé, hadits jeung béja vidéo anyar ku email. Ngaran jeung email anjeun moal pernah ditembongkeun ka palanggan séjén.","Ngaran anjeun","Alamat email","Langganan","Email sapopoé ti Sunnah With Zohaib. Anjeun tiasa eureun langganan iraha waé.","Jazakumullah khairan! Anjeun parantos langganan. Ayat jeung hadits sapopoé bakal dugi ka email anjeun, In shaa Allah.","Mangga tulis ngaran anjeun.","Mangga tulis email anu leres.","Teu tiasa langganan ayeuna. Mangga cobi deui engké.","Pariksa sambungan internét anjeun teras cobi deui.","Nuju ngalanggan…"],"tn":["Tsena mo lenaaneng la rona la imeile","Amogela temana ya letsatsi le letsatsi, hadith le dikgang tsa dibidio tse disha ka imeile. Leina la gago le imeile ga di kitla di bontshiwa go ba ba ikwadisitseng ba bangwe.","Leina la gago","Aterese ya imeile","Ikwadise","Imeile ya letsatsi le letsatsi go tswa kwa Sunnah With Zohaib. O ka emisa go ikwadisa nako nngwe le nngwe.","Jazakumullah khairan! O ikwadisitse. Temana le hadith ya letsatsi le letsatsi di tla fitlha mo imeileng ya gago, In shaa Allah.","Tsweetswee kwala leina la gago.","Tsweetswee kwala imeile e e nepagetseng.","Ga go kgonege go ikwadisa jaanong. Tsweetswee leka gape moragonyana.","Tlhatlhoba kgolagano ya gago ya inthanete mme o leke gape.","Go a ikwadisiwa…"],"tw":["Ka wo ho gu yɛn email dinnkrataa mu","Nya da biara asɛm, hadith ne video foforo ho amanneɛbɔ wɔ email so. Wɔrenkyerɛ wo din ne wo email nkyerɛ afoforo a wɔakyerɛw wɔn din da.","Wo din","Email address","Kyerɛw wo din","Email a ɛfiri Sunnah With Zohaib da biara. Wubetumi agyae bere biara.","Jazakumullah khairan! Woakyerɛw wo din. Da biara asɛm ne hadith no bɛduru wo email so, In shaa Allah.","Mesrɛ wo, kyerɛw wo din.","Mesrɛ wo, kyerɛw email a ɛyɛ nokware.","Antumi ankyerɛw din seesei. Mesrɛ wo, sɔ hwɛ bio akyiri.","Hwɛ wo intanɛt nkitahodi na sɔ hwɛ bio.","Ɛrekyerɛw din…"],"wo":["Bokk ci sunu liste email","Am aaya bu bés bu nekk, hadith ak xibaar yu wideo yu bees ci email. Sa tur ak sa email duñu leen won ñeneen ñi abonnés.","Sa tur","Adres email","Abonné","Email bu bés bu nekk bu Sunnah With Zohaib. Man nga dakk abonnement bi saa su nekk.","Jazakumullah khairan! Abonné nga. Aaya bi ak hadith bu bés bu nekk dina ñëw ci sa email, In shaa Allah.","Bindal sa tur, baal ma.","Bindal email bu baax, baal ma.","Mënunu abonne léegi. Jéemaat léegi ci kanam, baal ma.","Seetal sa connexion internet te jéemaat.","Mungi abonne…"],"xh":["Joyina uluhlu lwethu lwe-imeyile","Fumana ivesi yemihla ngemihla, i-hadith kunye neendaba zevidiyo ezintsha nge-imeyile. Igama lakho ne-imeyile aziyi kuboniswa kwabanye ababhalisileyo.","Igama lakho","Idilesi ye-imeyile","Bhalisa","I-imeyile yemihla ngemihla evela ku-Sunnah With Zohaib. Ungarhoxisa ubhaliso nangaliphi na ixesha.","Jazakumullah khairan! Ubhalisile. Ivesi ne-hadith yemihla ngemihla ziya kufika kwi-imeyile yakho, In shaa Allah.","Nceda bhala igama lakho.","Nceda bhala i-imeyile echanekileyo.","Ayikwazanga ukubhalisa ngoku. Nceda zama kwakhona kamva.","Jonga uqhagamshelo lwakho lwe-intanethi uze uzame kwakhona.","Iyabhalisa…"],"zu":["Joyina uhlu lwethu lwe-imeyili","Thola ivesi lansuku zonke, i-hadith nezindaba zamavidiyo amasha nge-imeyili. Igama lakho ne-imeyili ngeke kukhonjiswe kwabanye ababhalisile.","Igama lakho","Ikheli le-imeyili","Bhalisa","I-imeyili yansuku zonke evela ku-Sunnah With Zohaib. Ungayeka ukubhalisa nganoma yisiphi isikhathi.","Jazakumullah khairan! Ubhalisile. Ivesi ne-hadith yansuku zonke kuzofika ku-imeyili yakho, In shaa Allah.","Sicela ubhale igama lakho.","Sicela ubhale i-imeyili efanele.","Ayikwazanga ukubhalisa njengamanje. Sicela uzame futhi kamuva.","Hlola uxhumo lwakho lwe-inthanethi bese uzama futhi.","Iyabhalisa…"]});
const mailArr=()=>MAIL_T[selLang]||MAIL_T.en;
function applyMailingLang(){
  const a=mailArr(),sec=document.getElementById('mailingSection');if(!sec)return;
  sec.setAttribute('dir',langInfo()[3]);sec.setAttribute('lang',selLang);
  const set=(id,v)=>{const e=document.getElementById(id);if(e)e.textContent=v;};
  set('mailingTitle',a[0]);set('mailingDesc',a[1]);set('mailNameLabel',a[2]);set('mailEmailLabel',a[3]);
  set('mailSubmit',a[4]);set('mailNote',a[5]);
  const n=document.getElementById('mailName');if(n)n.placeholder=a[2];
  const m=document.getElementById('mailMsg');if(m){m.textContent='';m.className='mail-msg';}
}
/* Malik 2026-12-28 clarified: sirf Quran walay folder/section mein kharabi hai.
   Sirf Quran folder titles/descriptions selected language mein; baqi folders same. */
const F_AR={
quran:['سور من القرآن','سور ذات فضل كاملة — اضغط اقرأ المزيد، تعمل دون إنترنت'],
quranfull:['القرآن الكريم كاملًا','١١٤ سورة، ٦٢٣٦ آية — بالتشكيل والترجمة، يعمل دون إنترنت']};
const GROUP_AR={quranG:['القرآن','سور ذات فضل كاملة مع التلاوة والتعريف']};
const COUNT_AR={quranfull:'سورة',quran:'سورة'};
/* Malik 2026-12-28: Quran folder line har language mein usi language mein, Urdu nahi (123 languages) */
const QFULL_I18N={"en":["The Complete Quran","114 surahs, 6,236 verses — with vowels and translation, works offline"],"ko":["꾸란 전문","114개 수라, 6,236구절 — 모음 기호와 번역 포함, 오프라인 가능"],"ar":["القرآن الكريم كاملًا","١١٤ سورة، ٦٢٣٦ آية — بالتشكيل والترجمة، يعمل دون إنترنت"],"aa":["Qur'aan inkih","114 suurah, 6,236 aayah — dhawaaq calaamad kee tarjuma leh, internet malee taamitaa"],"ak":["Quran no nyinaa","114 surah, 6,236 ayat — ɛwɔ nnyegyee ho nsɛnkyerɛnne ne nkyerɛase, ɛyɛ adwuma a intanɛt nni hɔ"],"am":["ሙሉ ቁርአን","114 ሱራዎች፣ 6,236 አያዎች — በድምፅ ምልክቶች እና ትርጉም፣ ያለ ኢንተርኔት ይሠራል"],"as":["সম্পূৰ্ণ কোৰআন","114টা ছুৰা, 6,236টা আয়াত — স্বৰচিহ্ন আৰু অনুবাদসহ, অফলাইন কাম কৰে"],"az":["Quranın tamamı","114 surə, 6,236 ayə — hərəkələr və tərcümə ilə, oflayn işləyir"],"bn":["সম্পূর্ণ কুরআন","114টি সূরা, 6,236টি আয়াত — স্বরচিহ্ন ও অনুবাদসহ, অফলাইনে কাজ করে"],"bs":["Cjelokupni Kur'an","114 sura, 6,236 ajeta — s vokalizacijom i prijevodom, radi van mreže"],"ceb":["Ang Kompletong Quran","114 ka surah, 6,236 ka bersikulo — uban sa mga timaan sa paglitok ug hubad, molihok offline"],"de":["Der vollständige Koran","114 Suren, 6,236 Verse — mit Vokalzeichen und Übersetzung, funktioniert offline"],"es":["El Corán completo","114 suras, 6,236 versículos — con vocalización y traducción, funciona sin conexión"],"fa":["قرآن کامل","114 سوره، 6,236 آیه — با اعراب و ترجمه، بدون اینترنت کار می‌کند"],"ff":["Quraana timmuɗo","114 suurah, 6,236 aaya — e maande daande e firtugol, ina gollira hay so internet alaa"],"fr":["Le Coran complet","114 sourates, 6,236 versets — avec vocalisation et traduction, fonctionne hors ligne"],"gu":["સંપૂર્ણ કુરાન","114 સૂરા, 6,236 આયતો — સ્વરચિહ્નો અને અનુવાદ સાથે, ઑફલાઇન કામ કરે છે"],"ha":["Alƙur'ani Cikakke","Surori 114, ayoyi 6,236 — da alamomin wasali da fassara, yana aiki ba tare da intanet ba"],"hi":["संपूर्ण क़ुरआन","114 सूरह, 6,236 आयतें — स्वर-चिह्नों और अनुवाद के साथ, ऑफ़लाइन काम करता है"],"hr":["Cjeloviti Kur'an","114 sura, 6,236 ajeta — s vokalizacijom i prijevodom, radi izvan mreže"],"id":["Al-Qur'an Lengkap","114 surah, 6,236 ayat — dengan harakat dan terjemahan, berfungsi offline"],"ja":["完全なクルアーン","114のスーラ、6,236のアーヤ — 母音記号と翻訳付き、オフラインで動作します"],"ka":["სრული ყურანი","114 სურა, 6,236 აია — ხმოვანთა ნიშნებითა და თარგმანით, მუშაობს ოფლაინ"],"km":["គម្ពីរកូរ៉ានពេញលេញ","ស៊ូរ៉ា 114, ខគម្ពីរ 6,236 — ជាមួយសញ្ញាស្រៈ និងការបកប្រែ, ដំណើរការក្រៅបណ្តាញ"],"kn":["ಸಂಪೂರ್ಣ ಖುರಾನ್","114 ಸೂರಾಗಳು, 6,236 ಆಯತ್ತುಗಳು — ಸ್ವರ ಚಿಹ್ನೆಗಳು ಮತ್ತು ಅನುವಾದದೊಂದಿಗೆ, ಆಫ್‌ಲೈನ್ ಕೆಲಸ ಮಾಡುತ್ತದೆ"],"ku":["Qurana Temam","114 sûre, 6,236 ayet — bi nîşanên dengdaran û wergerê, bê înternet dixebite"],"ky":["Толук Куран","114 сүрө, 6,236 аят — үндүү белгилери жана котормосу менен, офлайн иштейт"],"ln":["Quran mobimba","114 surah, 6,236 ayat — na bilembo ya mongongo mpe ndimbola, esalaka ata internet ezali te"],"lt":["Visas Koranas","114 surų, 6,236 eilutės — su balsių ženklais ir vertimu, veikia neprisijungus"],"mdh":["Su Qur'an a Langon","114 a surah, 6,236 a ayat — aden tanda na kapangadi endu ma'na nin, gagalebek apiya dala internet"],"mk":["Целосниот Куран","114 сури, 6,236 ајети — со вокализација и превод, работи офлајн"],"ml":["സമ്പൂർണ്ണ ഖുർആൻ","114 സൂറത്തുകൾ, 6,236 ആയത്തുകൾ — സ്വരചിഹ്നങ്ങളും വിവർത്തനവും സഹിതം, ഓഫ്‌ലൈനിൽ പ്രവർത്തിക്കുന്നു"],"mos":["Kur'aanã fãa","114 surah, 6,236 ayat — ne koɛɛgã bãngr la lebgo, a tʋmda baa internet ka be"],"nl":["De complete Koran","114 soera's, 6,236 verzen — met klinkertekens en vertaling, werkt offline"],"nqo":["ߞߎߙߊߣߊ ߓߍߍ","ߛߎߙߊ 114߸ ߊߦߊ 6,236 — ߞߊߣߡߊߛߌߙߌߥ ߣߌ ߦߍߟߍߡߊ ߓߍ ߊ ߟߊ߸ ߊ ߓߍ ߓߊߊߙߊ ߞߍ ߌ߲߬ߕߍߙߣߍߕߌ ߕߍ"],"om":["Qur'aana Guutuu","Suuraa 114, aayaa 6,236 — mallattoo sagalee fi hiika wajjin, interneetii malee hojjeta"],"pa":["ਸੰਪੂਰਨ ਕੁਰਾਨ","114 ਸੂਰਤਾਂ, 6,236 ਆਇਤਾਂ — ਸਵਰ-ਚਿੰਨ੍ਹਾਂ ਅਤੇ ਅਨੁਵਾਦ ਸਮੇਤ, ਔਫਲਾਈਨ ਕੰਮ ਕਰਦਾ ਹੈ"],"ps":["بشپړ قرآن","114 سورتونه، 6,236 آیتونه — له اعرابو او ژباړې سره، له انټرنېټ پرته کار کوي"],"pt":["O Alcorão completo","114 suras, 6,236 versículos — com vocalização e tradução, funciona offline"],"rn":["Qur'an yose","114 surah, 6,236 ayat — hamwe n'ibimenyetso vy'amajwi n'ihindurwa, ikora n'iyo ata internet ihari"],"ro":["Coranul complet","114 sure, 6,236 versete — cu vocalizare și traducere, funcționează offline"],"rw":["Qur'an yose","114 surah, 6,236 ayat — hamwe n'ibimenyetso by'amajwi n'ubusobanuro, ikora nta internet"],"si":["සම්පූර්ණ කුර්ආනය","සූරා 114ක්, ආයත් 6,236ක් — ස්වර සලකුණු සහ පරිවර්තනය සමඟ, නොබැඳිව ක්‍රියා කරයි"],"so":["Qur'aanka oo Dhan","114 suurad, 6,236 aayadood — calaamadaha dhawaaqa iyo tarjumid wata, internet la'aan ayuu shaqeeyaa"],"sq":["Kurani i plotë","114 sure, 6,236 ajete — me vokalizim dhe përkthim, funksionon pa internet"],"bg":["Пълният Коран","114 сури, 6 236 стиха — с гласни и превод, работи офлайн"],"cs":["Kompletní Korán","114 súr, 6 236 veršů — se samohláskami a překladem, funguje offline"],"cy":["Y Coran Cyflawn","114 sura, 6,236 adnod — gyda llafariaid a chyfieithiad, yn gweithio all-lein"],"da":["Den komplette Koran","114 suraer, 6.236 vers — med vokaler og oversættelse, virker offline"],"el":["Το Πλήρες Κοράνι","114 σούρες, 6.236 εδάφια — με φωνήεντα και μετάφραση, λειτουργεί εκτός σύνδεσης"],"et":["Täielik Koraan","114 suurat, 6 236 värssi — vokaalide ja tõlkega, töötab võrguühenduseta"],"fi":["Koko Koraani","114 suuraa, 6 236 jaetta — vokaaleineen ja käännöksineen, toimii offline"],"ga":["An Corán Iomlán","114 sura, 6,236 véarsa — le gutaí agus aistriúchán, oibríonn sé as líne"],"he":["הקוראן המלא","114 סורות, 6,236 פסוקים — עם ניקוד ותרגום, עובד במצב לא מקוון"],"hu":["A teljes Korán","114 szúra, 6 236 vers — magánhangzókkal és fordítással, offline is működik"],"is":["Kóraninn í heild sinni","114 súrur, 6.236 vers — með sérhljóðum og þýðingu, virkar án nettengingar"],"it":["Il Corano completo","114 sure, 6.236 versetti — con vocali e traduzione, funziona offline"],"lv":["Pilnīgais Korāns","114 sūras, 6 236 panti — ar patskaņiem un tulkojumu, darbojas bezsaistē"],"mr":["संपूर्ण कुराण","114 सूरा, 6,236 आयाती — स्वरचिन्हे आणि अनुवादासह, ऑफलाइन चालते"],"ms":["Al-Quran Lengkap","114 surah, 6,236 ayat — dengan baris dan terjemahan, berfungsi luar talian"],"mt":["Il-Quran Komplet","114 sura, 6,236 vers — bil-vokali u t-traduzzjoni, jaħdem offline"],"my":["ကုရ်အာန်အပြည့်အစုံ","စူရဟ် 114 ပုဒ်၊ အာယသ် 6,236 ပုဒ် — သရသင်္ကေတများနှင့် ဘာသာပြန်ပါဝင်၊ အင်တာနက်မလိုဘဲ အသုံးပြုနိုင်သည်"],"ne":["पूर्ण कुरान","114 सुरा, 6,236 आयत — स्वरचिन्ह र अनुवादसहित, अफलाइन चल्छ"],"no":["Den komplette Koranen","114 suraer, 6 236 vers — med vokaler og oversettelse, fungerer offline"],"or":["ସମ୍ପୂର୍ଣ୍ଣ କୋରାନ","114 ସୁରା, 6,236 ଆୟାତ — ସ୍ୱରଚିହ୍ନ ଏବଂ ଅନୁବାଦ ସହିତ, ଅଫଲାଇନରେ କାମ କରେ"],"pl":["Kompletny Koran","114 sur, 6 236 wersetów — z samogłoskami i tłumaczeniem, działa offline"],"ru":["Полный Коран","114 сур, 6 236 аятов — с огласовками и переводом, работает офлайн"],"sd":["مڪمل قرآن","114 سورتون، 6,236 آيتون — اعراب ۽ ترجمي سان، آف لائن ڪم ڪري ٿو"],"sk":["Kompletný Korán","114 súr, 6 236 veršov — so samohláskami a prekladom, funguje offline"],"sl":["Popolni Koran","114 sur, 6.236 verzov — s samoglasniki in prevodom, deluje brez povezave"],"sr":["Комплетан Куран","114 сура, 6.236 ајета — са вокалима и преводом, ради офлајн"],"sv":["Den kompletta Koranen","114 suror, 6 236 verser — med vokaler och översättning, fungerar offline"],"sw":["Quran Kamili","Sura 114, aya 6,236 — yenye irabu na tafsiri, inafanya kazi bila mtandao"],"ta":["முழுமையான குர்ஆன்","114 சூராக்கள், 6,236 வசனங்கள் — உயிரெழுத்துகள் மற்றும் மொழிபெயர்ப்புடன், ஆஃப்லைனில் வேலை செய்கிறது"],"te":["పూర్తి ఖురాన్","114 సూరాలు, 6,236 వచనాలు — అచ్చులు మరియు అనువాదంతో, ఆఫ్‌లైన్‌లో పనిచేస్తుంది"],"tg":["Қуръони комил","114 сура, 6 236 оят — бо ҳаракатҳо ва тарҷума, офлайн кор мекунад"],"th":["อัลกุรอานฉบับสมบูรณ์","114 ซูเราะห์ 6,236 โองการ — พร้อมสระและการแปล ใช้งานออฟไลน์ได้"],"tl":["Ang Kumpletong Quran","114 na surah, 6,236 na talata — may mga patinig at salin, gumagana offline"],"tr":["Kur'an'ın Tamamı","114 sure, 6.236 ayet — harekeler ve çeviri ile, çevrimdışı çalışır"],"ug":["تولۇق قۇرئان","114 سۈرە، 6,236 ئايەت — ھەرىكەت ۋە تەرجىمە بىلەن، تورسىز ئىشلەيدۇ"],"uk":["Повний Коран","114 сур, 6 236 аятів — з огласовками та перекладом, працює офлайн"],"uz":["To'liq Qur'on","114 sura, 6 236 oyat — harakatlar va tarjima bilan, oflayn ishlaydi"],"vi":["Kinh Qur'an trọn bộ","114 chương, 6.236 câu — có dấu nguyên âm và bản dịch, hoạt động ngoại tuyến"],"yi":["דער פולער קוראַן","114 סורעס, 6,236 פּסוקים — מיט וואָקאַלן און איבערזעצונג, אַרבעט אָפֿליין"],"yo":["Al-Qur'an Pipé","Sura 114, ẹsẹ 6,236 — pẹ̀lú àwọn fáwẹ́lì àti ìtumọ̀, ó ń ṣiṣẹ́ láìsí ìkànnì"],"zh":["完整的古兰经","114章，6,236节经文——带元音符号和译文，可离线使用"],"bal":["پورو قران","۱۱۴ سورہ، ۶۲۳۶ آیت — زیر زبر ءُ ترجمہ ءَ گون، آف لائن کار کنت"],"be":["Поўны Каран","114 сур, 6 236 аятаў — з галоснымі знакамі і перакладам, працуе афлайн"],"bm":["Kurani Dafalen","Surah 114, aaya 6 236 — ni siginidenw ni bayɛlɛma ye, a bɛ baara kɛ offline"],"bo":["ཁུར་ཨན་ཆ་ཚང་།","སུ་རཱ་ ༡༡༤། ཨཱ་ཡཏ་ ༦༢༣༦ — དབྱངས་དང་འགྱུར་ཡོད། ཁ་མཐུད་མེད་པར་ལས་ཀ་བྱེད།"],"brx":["आबुं कुरान","114 सुरह, 6,236 आयत — स्वर सिन आरो राव सोलायनायजों, अफलाइन खामानि मावो"],"ckb":["قورئانی تەواو","١١٤ سوورەت، ٦٢٣٦ ئایەت — لەگەڵ سەر و ژێر و وەرگێڕان، بەبێ ئینتەرنێت کاردەکات"],"doi":["पूरा कुरान","114 सूरह, 6,236 आयतां — स्वर चिन्हें ते अनुवाद कन्नै, ऑफलाइन चलदा ऐ"],"dz":["ཀུ་རཱན་ཆ་ཚང་།","སུ་རཱ་ ༡༡༤ ཨཱ་ཡཏ་ ༦༢༣༦ — དབྱངས་དང་བསྒྱུར་བ་ཡོད། ཁ་མཐུད་མེད་པར་ལས་ཀ་འབདཝ་ཨིན།"],"ewe":["Qur'an Si De Blibo","Surah 114, kpukpui 6,236 — kple vowels kple gɔmeɖeɖe, ewɔa dɔ offline"],"fil":["Ang Kumpletong Quran","114 surah, 6,236 talata — may mga patinig at salin, gumagana offline"],"hne":["पूरा कुरान","114 सूरह, 6,236 आयत — स्वर चिन्ह अऊ अनुवाद संग, ऑफलाइन चलथे"],"hy":["Լիակատար Ղուրանը","114 սուրա, 6,236 այա՝ ձայնավորումներով և թարգմանությամբ, աշխատում է անցանց"],"ig":["Qur'an Zuru Ezu","Surah 114, amaokwu 6,236 — nwere akara ụdaume na ntụgharị asụsụ, na-arụ ọrụ na-anọghị n'ịntanetị"],"jv":["Qur'an Kang Sampurna","114 surah, 6.236 ayat — nganggo tandha swara lan terjemahan, bisa offline"],"kk":["Толық Құран","114 сүре, 6 236 аят — дауысты дыбыс белгілерімен және аудармасымен, офлайн жұмыс істейді"],"kmr":["Qur'ana Temam","114 sûre, 6.236 ayet — bi dengdaran û wergerê, bê înternetê dixebite"],"kok":["संपूर्ण कुराण","114 सूरह, 6,236 आयत — स्वर चिन्हां आनी अणकारासयत, ऑफलाइन चलता"],"ks":["مکمل قُرآن","۱۱۴ سورٕ، ۶٬۲۳۶ آیتہٕ — اعراب تہٕ ترجمہٕ سۭتۍ، آف لائن چلٕتھ چھُ"],"lo":["ຄຳພີກຸຣອານ ທີ່ສົມບູນ","114 ຊູເຣາະ, 6,236 ອາຍະ — ມີສະຫຼະ ແລະຄຳແປ, ໃຊ້ໄດ້ແບບອອບລາຍ"],"mai":["पूरा कुरान","114 सूरह, 6,236 आयत — स्वर चिह्न आ अनुवादक संग, ऑफलाइन चलैत अछि"],"mg":["Ny Korany Feno","Surah 114, andininy 6.236 — misy zanatsoratra sy fandikana, miasa tsy misy aterineto"],"mn":["Ариун Коран бүрэн эхээрээ","114 сүрэ, 6,236 аят — эгшиг тэмдэгт болон орчуулгатай, офлайн ажиллана"],"mni":["ꯃꯄꯨꯡ ꯐꯥꯕꯥ ꯀꯨꯔꯥꯟ","ꯁꯨꯔꯥꯍ ꯑꯌꯥꯠ ꯖ꯭ꯅꯤꯡꯊꯣꯏꯒꯤ ꯍꯟꯗꯣꯛꯄꯥ ꯃꯠꯝꯗꯥ ꯂꯩ"],"pnb":["مکمل قرآن","۱۱۴ سورتاں، ۶٬۲۳۶ آیات — اعراب تے ترجمے نال، آف لائن چلدا اے"],"prs":["قرآن کامل","۱۱۴ سوره، ۶٬۲۳۶ آیه — با اعراب و ترجمه، بدون انترنت کار می‌کند"],"sat":["ᱯᱩᱨᱟᱹ ᱠᱩᱨᱟᱱ","᱑᱑᱔ ᱥᱩᱨᱟᱷ, ᱖,᱒᱓᱖ ᱟᱭᱟᱛ — ᱥᱣᱟᱨ ᱪᱤᱱᱦᱟᱹ ᱟᱨ ᱛᱚᱨᱡᱚᱢᱟ ᱥᱟᱶ, ᱚᱯᱷᱞᱟᱭᱤᱱ ᱪᱟᱞᱟᱜᱼᱟ"],"skr":["مکمل قرآن","۱۱۴ سورتاں، ۶٬۲۳۶ آیتاں — اعراب تے ترجمے دے نال، آف لائن چلدے"],"sn":["Qur'an Yakazara","Ma-surah 114, ndima 6,236 — dzine mavhawero uye dudziro, dzinoshanda pasina internet"],"st":["Qur'an e Felletseng","Di-surah tse 114, ditemana tse 6,236 — di na le matshwao a didumedi le phetolelo, e sebetsa offline"],"su":["Qur'an Anu Sampurna","114 surah, 6.236 ayat — nganggo tanda sora sareng tarjamahan, tiasa offline"],"tn":["Qur'an e e Feletseng","Di-surah di le 114, ditemana di le 6,236 — di na le ditshupo tsa ditumanosi le phuthololo, e bereka offline"],"tt":["Тулы Коръән","114 сүрә, 6 236 аять — сузык аваз билгеләре һәм тәрҗемә белән, офлайн эшли"],"tw":["Qur'an a Ɛyɛ Pɛpɛɛpɛ","Surah 114, nkyekyɛmu 6,236 — ɛwɔ vowels ne nkyerɛase, ɛyɛ adwuma offline"],"wo":["Alxuraan bu mat sëkk","114 suurah, 6 236 laaya — ak araf yu xóot ak tekki, di liggéey te amul internet"],"xh":["I-Qur'an Epheleleyo","Ii-surah ezili-114, iivesi ezingama-6,236 — zineempawu zezikhamiso nenguqulelo, zisebenza ngaphandle kwe-intanethi"],"zu":["I-Qur'an Ephelele","Ama-surah angu-114, amavesi angu-6,236 — anezimpawu zokuphimisa nokuhumusha, asebenza ngaphandle kwe-inthanethi"]};
function fTitle(k){if(k==='quranfull'&&selLang!=='ur'&&QFULL_I18N[selLang])return QFULL_I18N[selLang][0];if(selLang==='ur')return TITLE_UR[k]||(DATA[k]?DATA[k].title:k);if(selLang==='ar'&&F_AR[k])return F_AR[k][0];const u=uiPack();if(!isBaseLang()&&u['f_'+k])return u['f_'+k];const f=F[k]||(typeof EXTRA_F!=='undefined'?EXTRA_F[k]:null);if(f)return (f[lang]||f.en)[0];return DATA[k]?DATA[k].title:k}
function fDesc(k){if(k==='quranfull'&&selLang!=='ur'&&QFULL_I18N[selLang])return QFULL_I18N[selLang][1];if(selLang==='ur')return DATA[k]?DATA[k].desc:'';if(selLang==='ar'&&F_AR[k])return F_AR[k][1];const f=F[k]||(typeof EXTRA_F!=='undefined'?EXTRA_F[k]:null);if(f)return (f[lang]||f.en)[1];return ''}
/* Malik 2026-12-27: har folder ka count label usi ki type ka ho —
   Quran par Suraten, hadeeth par Hadeeth, Islam kya hai par Mazameen,
   99 Naam par Naam, Sawal par Sawal, Seerat/Tareekh par Waqiat, duaon par Duayein */
const COUNT_LABEL={
 islamkya:['مضامین','topics','주제'],quranfull:['سورتیں','surahs','수라'],quran:['سورتیں','surahs','수라'],
 names99:['نام','names','이름'],sawal:['سوال','questions','질문'],kids:['مضامین','topics','주제'],
 seerat:['واقعات','events','사건'],anbiya:['انبیاء','prophets','예언자'],ghazwaat:['غزوات','battles','전투'],
 'islamic-history':['واقعات','events','사건'],manzil:['حصے','sections','부분'],namaznabvi:['قدم','steps','단계'],
 subah:['اذکار','azkaar','아즈카르'],sham:['اذکار','azkaar','아즈카르'],tasbeeh:['اذکار','azkaar','아즈카르'],
 soneazkar:['اذکار','azkaar','아즈카르'],darood:['درود','durood','두루드'],
 bukhari:['حدیثیں','hadiths','하디스'],muslim:['حدیثیں','hadiths','하디스'],abudawud:['حدیثیں','hadiths','하디스'],
 tirmizi:['حدیثیں','hadiths','하디스'],nasai:['حدیثیں','hadiths','하디스'],ibnmajah:['حدیثیں','hadiths','하디스'],
 muwatta:['حدیثیں','hadiths','하디스'],musnadahmad:['حدیثیں','hadiths','하디스'],ibnhibban:['حدیثیں','hadiths','하디스'],
 mustadrak:['حدیثیں','hadiths','하디스'],mishkat:['حدیثیں','hadiths','하디스'],mishkat2:['حدیثیں','hadiths','하디스'],
 seerattimeline:['واقعات','events','사건'],sahaba:['صحابہ','Companions','교우'],masailroz:['مسائل','issues','문제'],
 hajjumrah:['قدم','steps','단계'],bachonkahaniyan:['کہانیاں','stories','이야기'],
 nasab:['حصے','parts','부분'],sahabaSilsila:['صحابہ','Companions','교우'],tabieen:['تابعین','Tabi\'een','타비인'],imam:['امام و شاگرد','imams & students','이맘과 제자'],muhaddiseen:['محدثین','muhadditheen','하디스 학자']};
function countLabel(k){if(selLang==='ar'&&COUNT_AR[k])return COUNT_AR[k];const L=COUNT_LABEL[k];if(!L)return t().duas;return lang==='ur'?L[0]:lang==='ko'?L[2]:L[1];}
const TITLE_UR={bukhari:'صحیح بخاری کی حدیثیں',muslim:'صحیح مسلم کی حدیثیں',abudawud:'سنن ابوداؤد کی حدیثیں',tirmizi:'جامع ترمذی کی حدیثیں',nasai:'سنن نسائی کی حدیثیں',ibnmajah:'سنن ابن ماجہ کی حدیثیں',muwatta:'موطا امام مالک کی حدیثیں',musnadahmad:'مسند احمد کی حدیثیں',ibnhibban:'صحیح ابن حبان کی حدیثیں',mustadrak:'مستدرک حاکم کی حدیثیں',mishkat:'مشکوٰۃ المصابیح کی حدیثیں',mishkat2:'مشکوٰۃ المصابیح کی مزید حدیثیں'};
function applyLang(){
  document.documentElement.lang=selLang;
  document.documentElement.dir=langInfo()[3];
  document.body.classList.toggle('ltr',langInfo()[3]!=='rtl');
  document.querySelectorAll('.lang-select-label').forEach(el=>el.textContent=(uiPack().selectLanguage||'Select Language')+': '+langInfo()[1]);
  document.querySelectorAll('.lang-btn').forEach(b=>b.classList.toggle('active',b.dataset.lang===lang));
  const tag=document.getElementById('tagu');if(tag)tag.textContent=t().tag;
  const by=document.getElementById('byline');if(by)by.innerHTML=esc(t().by)+' <b>'+esc(ownerName())+'</b>';
  const db=document.getElementById('drawerBy');if(db)db.textContent=esc(t().by)+' '+ownerName();
  applyMailingLang();
  const cp=document.getElementById('copyLine');
  /* Footer lines hamesha English, har language mein (Malik ka hukm, change na karo) */
  if(cp){cp.setAttribute('dir','ltr');cp.innerHTML='© '+new Date().getFullYear()+' Sunnah With Zohaib. All rights reserved.<br>Made with ❤️ by <b>Malik Zada</b>';}
}
document.querySelectorAll('.lang-btn').forEach(b=>b.onclick=()=>setLanguage(b.dataset.lang));
const AYAT=[[2,255],[13,28],[94,6],[65,3],[40,60],[14,7],[2,152]];
const QKEY={ur:['urdu_junagarhi','Muhammad Junagarhi, v1.1.3'],en:['english_rwwad','Rowwad Translation Center, v1.0.22'],ko:['korean_rwwad','Rowwad Translation Center v1.0.11; Surah 14–35: Hamed Choi (korean_hamid)']};
const qkey=()=>{const q=langInfo()[4];return q?[q[0],q[2]+', v'+q[1]]:QKEY[lang];};
const QPACK={};
async function loadQuranSura(s){
  const q=langInfo()[4];if(!q||isBaseLang())return null;
  if(QPACK[selLang+':'+s])return QPACK[selLang+':'+s];
  const url=`https://quranenc.com/api/v1/translation/sura/${q[0]}/${s+1}`;
  try{
    let res=null;
    if(window.caches){const c=await caches.open('swz-langpack-'+selLang);res=await c.match(url);
      if(!res){const r=await fetch(url);if(r.ok){await c.put(url,r.clone());res=r;}}}
    else res=await fetch(url);
    if(!res||!res.ok)return null;
    const j=await res.json();const arr=(j.result||[]).map(x=>x.translation+(x.footnotes?'\n'+x.footnotes:''));
    QPACK[selLang+':'+s]=arr;return arr;
  }catch(e){return null;}
}
async function downloadQuranPack(){
  const q=langInfo()[4];if(!q||isBaseLang()||!window.caches)return;
  if(localStorage.getItem('swz-pack-'+selLang)==='1')return;
  showLangToast((uiPack().packDownloading||'Downloading language pack for offline use')+'…');
  let ok=0;
  for(let s=0;s<114;s+=6){
    await Promise.all([0,1,2,3,4,5].map(async o=>{const n=s+o;if(n<114&&await loadQuranSura(n))ok++;}));
  }
  if(ok>=100){localStorage.setItem('swz-pack-'+selLang,'1');showLangToast('✓ '+(uiPack().packReady||'Language pack ready offline'));}
}
function showLangToast(msg){let el=document.getElementById('langToast');if(!el){el=document.createElement('div');el.id='langToast';el.className='lang-toast';document.body.appendChild(el);}el.textContent=msg;el.hidden=false;clearTimeout(el._t);el._t=setTimeout(()=>el.hidden=true,5000);}
function setLanguage(code){
  selLang=code;lang=['ur','en','ko'].includes(code)?code:'en';_tCache=null;_lCache=null;_l2Cache=null;
  localStorage.setItem('swz-sel-lang',code);localStorage.setItem('swz-lang',lang);
  closeLangSheet();applyLang();buildDrawer();buildBottomNav();refreshView();
  const u=uiPack();if(!isBaseLang()&&u.packNote)showLangToast(u.packNote);
  downloadQuranPack();
}
function openLangSheet(){
  let sh=document.getElementById('langSheet');if(!sh)return;if(sh.parentNode!==document.body)document.body.appendChild(sh);sh.hidden=false;
  const list=document.getElementById('langList'),inp=document.getElementById('langSearch');
  const render=q=>{
    const items=(window.SWZ_LANGS||[]).filter(x=>!q||x[1].toLowerCase().includes(q)||x[2].toLowerCase().includes(q)||x[0].includes(q));
    list.innerHTML=items.map(x=>`<button class="lang-item ${x[0]===selLang?'active':''}" data-code="${x[0]}"><b>${esc(x[1])}</b><small>${esc(x[2])}${x[4]?' · 📖 Quran':''}</small></button>`).join('');
    list.querySelectorAll('.lang-item').forEach(b=>b.onclick=()=>setLanguage(b.dataset.code));
  };
  inp.value='';inp.placeholder=(uiPack().searchLanguage||'Search language')+'…';render('');inp.oninput=()=>render(inp.value.trim().toLowerCase());
  list.scrollTop=0;requestAnimationFrame(()=>{list.scrollTop=0;});setTimeout(()=>{list.scrollTop=0;},60); /* pehli Urdu/English hamesha saaf dikhein, keyboard khud na khule */
}
function closeLangSheet(){const sh=document.getElementById('langSheet');if(sh)sh.hidden=true;}
document.addEventListener('click',e=>{
  if(e.target.closest('.lang-select-btn')){openLangSheet();}
  if(e.target.id==='langSheet'||e.target.closest('#langClose'))closeLangSheet();
});
async function daily(){
  const box=document.getElementById('daily');if(!box)return;
  const day=islamicDayIndex(),[s,a]=AYAT[day%AYAT.length];
  box.innerHTML=`<div class="daily-card ${dailyBgClass(0)}"></div><div class="daily-card ${dailyBgClass(3)}"></div>`;
  const showAyah=res=>{box.children[0].innerHTML=`<h3>${t().dailyAyah} <small>(${s}:${a})</small></h3><p class="arabic">${collapsible(res.arabic_text,260)}</p><p class="daily-tr">${collapsible(res.translation,340)}</p><p class="src">Source: QuranEnc.com — ${qkey()[1]}</p>`;};
  /* Offline pehle: pura Quran app mein hai, internet message kabhi nahi */
  let localShown=false;
  try{
    if(typeof QURAN_FULL!=='undefined'&&QURAN_FULL[s-1]&&QURAN_FULL[s-1][a-1]){
      const it=QURAN_FULL[s-1][a-1],pack=QPACK[selLang+':'+(s-1)],tr=pack&&pack[a-1]?pack[a-1]:(lang==='ur'?it[1]:lang==='en'?it[2]:it[3]);
      showAyah({arabic_text:it[0],translation:tr});localShown=true;
    }
  }catch(e){}
  if(!localShown){
    try{const saved=JSON.parse(localStorage.getItem('swz-ayah-'+lang)||'null');if(saved&&saved.res){showAyah(saved.res);localShown=true;}}catch(e){}
  }
  if(!localShown)box.children[0].innerHTML=`<h3>${t().dailyAyah}</h3><p class="daily-load">${t().loading}</p>`;
  try{
    const r=await fetch(`https://quranenc.com/api/v1/translation/aya/${qkey()[0]}/${s}/${a}`);
    const j=await r.json(),res=j.result;if(!res||!res.translation||!res.translation.trim())throw new Error('empty translation');
    try{localStorage.setItem('swz-ayah-'+lang,JSON.stringify({s,a,res}));}catch(e){}
    showAyah(res);
  }catch(e){/* offline cached/local ayat pehle se dikh rahi hai */}
  /* Malik 2026-12-28: roz ki hadeeth ki tashreeh bhi select ki hui
     language mein aaye. Pehle attribution mein Urdu tashreeh (it.i)
     har language mein chipki hui thi aur purani cached copy bhi wahi
     dikhati thi. Ab tarjuma+tashreeh locText/locImp se aate hain:
     Urdu sirf Urdu select honay par, Korean na ho to English. */
  const showHadith=j=>{box.children[1].innerHTML=`<h3>${t().dailyHadith}</h3><p class="arabic">${collapsible(j.hadeeth_ar,260)}</p><p class="daily-tr" ${lang!=='ur'?'dir="ltr" style="text-align:left"':''}>${collapsible(j.hadeeth,340)}</p>${j.imp?`<div class="imp" ${lang!=='ur'?'dir="ltr" style="text-align:left"':''}><b>${t().fazeelat}</b> ${collapsible(j.imp,240)}</div>`:''}<p class="src">Source: HadeethEnc.com</p>`;};
  let hadithShown=false;
  try{localStorage.removeItem('swz-hadith-ur');localStorage.removeItem('swz-hadith-en');}catch(e){}
  try{
    const items=(DATA.bukhari&&DATA.bukhari.items)||[];
    if(items.length){
      const idx=day%items.length,it=items[idx],id='bukhari:'+idx;
      showHadith({hadeeth_ar:it.a,hadeeth:locText(id,it),imp:locImp(id,it)});hadithShown=true;
    }
  }catch(e){}
  if(!hadithShown)box.children[1].innerHTML=`<h3>${t().dailyHadith}</h3><p class="daily-load">${t().loading}</p>`;
  /* Hadees rozana Islami tareekh ke saath local data se change hoti hai, offline */
}
/* ---- Folder se wapis: usi folder ke samne rukna (2026-12-25 fix) ----
   Purana fix sirf ek dafa scrollIntoView karta tha. Roz ki ayat/hadees
   aur fonts baad mein load ho kar oopar ki jagah barha dete thay, folder
   neeche chala jata tha aur screen top par reh jati thi. Ab folder ko
   baar baar center karte hain jab tak layout set na ho jaye; user khud
   scroll kare to foran ruk jate hain. Mobile back button ke liye
   history bhi hai: folder khulne par pushState, back par popstate. */
let restoreTimers=[],restoreKey=null;
function cancelRestore(){
  restoreTimers.forEach(clearTimeout);restoreTimers=[];restoreKey=null;
  window.removeEventListener('touchmove',cancelRestore);
  window.removeEventListener('wheel',cancelRestore);
}
function centerFolder(k){
  const el=main.querySelector(`.folder[data-k="${k}"]`);
  if(!el)return false;
  const r=el.getBoundingClientRect();
  const top=Math.max(0,r.top+window.scrollY-(window.innerHeight-r.height)/2);
  try{window.scrollTo({top,behavior:'instant'});}catch(e){window.scrollTo(0,top);}
  return true;
}
function scheduleRestore(k,savedY){
  cancelRestore();restoreKey=k;
  const el=main.querySelector(`.folder[data-k="${k}"]`);
  if(el){el.classList.add('folder-return');setTimeout(()=>el.classList.remove('folder-return'),2600);}
  const again=()=>{if(restoreKey===k&&!current)centerFolder(k);};
  if(savedY!=null){try{window.scrollTo({top:savedY,behavior:'instant'});}catch(e){window.scrollTo(0,savedY);}}
  again();
  requestAnimationFrame(()=>requestAnimationFrame(again));
  [120,350,700,1200,2000,3200].forEach(ms=>restoreTimers.push(setTimeout(again,ms)));
  restoreTimers.push(setTimeout(cancelRestore,3600));
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(again).catch(()=>{});
  window.addEventListener('touchmove',cancelRestore,{passive:true});
  window.addEventListener('wheel',cancelRestore,{passive:true});
}
function home(restoreFolder){
  current=null;
  if(!restoreFolder)cancelRestore();
  /* Folder se wapis aane par usi folder ke samne aao, top par nahi.
     Agar folder maujooda category filter mein nazar na aaye to 'all' kar do. */
  if(restoreFolder && cat!=='all' && !GROUPS.some(g=>g.id===cat && g.folders.includes(restoreFolder))) cat='all';
  const groups = cat==='all' ? GROUPS : GROUPS.filter(g=>g.id===cat);
  dashHeader(true);
  main.innerHTML = dashboardHTML() + `
  <section id="daily" class="daily"></section>
  <section id="reminder"></section>
  ${homeFeaturesHTML()}
  <div class="searchbar"><span>🔎</span><input id="searchInput" type="search" placeholder="${L().search}" aria-label="${L().search}"></div>
  <div id="searchResults"></div>
  <div class="sec-head"><h2>${t().folders}</h2><p>${t().hint}</p></div>
  <div class="cats"><button class="cat ${cat==='all'?'active':''}" data-c="all">${t().cats.all}</button>${GROUPS.map(g=>`<button class="cat ${g.id===cat?'active':''}" data-c="${g.id}">${g.icon} ${groupLabel(g)[0]}</button>`).join('')}</div>
  ` + groups.map(g=>`
  <section class="group-sec">
    <div class="group-head"><h3>${g.icon} ${groupLabel(g)[0]}</h3><p>${groupLabel(g)[1]}</p></div>
    <div class="folders">${g.folders.filter(k=>DATA[k]).map((k,i)=>{const s=DATA[k];return `
      <button class="folder" data-k="${k}" style="--ftint:${folderLook(k)[1]};--faccent:${folderLook(k)[2]};animation-delay:${i*50}ms">
        <span class="ficon">${folderLook(k)[0]}</span>
        <b>${esc(fTitle(k))}</b>
        <small>${s.items.length} ${countLabel(k)}</small>
        <span class="fdesc">${esc(fDesc(k))}</span>
      </button>`}).join('')}</div>
  </section>`).join('');
  main.querySelectorAll('.folder').forEach(f=>f.onclick=()=>{returnFolder=f.dataset.k;returnScrollY=window.scrollY;render(f.dataset.k);});
  main.querySelectorAll('.cat').forEach(b=>b.onclick=()=>{cat=b.dataset.c;home();});
  bindGoButtons(main);
  bindDashboard(main);
  bindHomeFeatures(main);
  bindSearch();
  dailyReminder();
  const dailyDone=daily();
  if(restoreFolder){
    const savedY=returnScrollY;
    returnFolder=null;returnScrollY=null;
    scheduleRestore(restoreFolder,savedY);
    /* Ayat/hadees load hone ke baad layout badalta hai, phir center karo */
    if(dailyDone&&dailyDone.then)dailyDone.then(()=>{if(restoreKey===restoreFolder)centerFolder(restoreFolder);}).catch(()=>{});
  }else{
    window.scrollTo({top:0,behavior:'smooth'});
  }
}
function render(k,opts){dashHeader(false);
  cancelRestore();
  view='home';
  current=k;
  if(returnFolder!==k){returnFolder=k;returnScrollY=null;}
  localStorage.setItem('swz-last-folder',k);
  try{const _rc=JSON.parse(localStorage.getItem('swz-recent')||'[]').filter(x=>x!==k);_rc.unshift(k);localStorage.setItem('swz-recent',JSON.stringify(_rc.slice(0,6)));}catch(e){}
  /* Mobile/browser back button: folder history mein rakho taake back
     dabane se app band/top par na jaye, usi folder ke samne wapis aaye */
  if(!(opts&&opts.fromHistory)){
    try{
      if(!history.state||history.state.folder!==k)
        history.pushState({swz:'folder',folder:k},'','#'+k);
    }catch(e){}
  }
  if(k==='quranfull'){quranListView();return;}
  const s=DATA[k];
  main.innerHTML=`<button class="back" id="back">${t().back}</button>
  <div class="sec-head"><h2>${s.icon} ${esc(fTitle(k))}</h2><p>${esc(fDesc(k))}</p></div>`+`<div class="${['seerat','anbiya','ghazwaat','islamic-history','nasab','sahabaSilsila','tabieen','imam','muhaddiseen'].includes(k)?'timeline':''}">`+s.items.map((it,i)=>cardHTML(k,it,i)).join('')+`</div>`;
  document.getElementById('back').onclick=()=>{
    if(history.state&&history.state.folder===k)history.back();
    else home(k);
  };
  bindCards(main);
  try{window.scrollTo({top:0,behavior:'instant'});}catch(e){window.scrollTo(0,0);}
}
window.addEventListener('popstate',e=>{
  /* v85 menu: menu khula ho to back dabane se sirf menu band, app/folder wahin rahe */
  if(window.__swzDrawerOpen||window.__swzDrawerClosing){window.__swzDrawerClosing=false;hideDrawer();return;}
  const st=e.state;
  if(st&&st.folder&&DATA[st.folder]){render(st.folder,{fromHistory:true});}
  else if(current){const k=current;view='home';home(k);}
  else{view='home';home();}
});
/* ================= Features (2026-12-24): menu, search, favorites,
   tasbeeh, prayer times, qibla, dark mode, font size, share, audio.
   All work offline after install; settings in localStorage. ============ */
const LX={
ur:{menuHome:'🏠 ہوم',menuQuran:'📖 قرآن',menuHadith:'📜 کتبِ حدیث',menuDuas:'🤲 اذکار و دعائیں',menuHistory:'🕌 تاریخ و سیرت',menuFav:'❤️ پسندیدہ',menuTasbeeh:'📿 تسبیح',menuPrayer:'🕋 نماز کے اوقات',menuQibla:'🧭 قبلہ کی سمت',menuSettings:'⚙️ ترتیبات',search:'دعا یا حدیث تلاش کریں…',noResults:'کوئی نتیجہ نہیں ملا',results:'نتائج',favEmpty:'ابھی کوئی پسندیدہ نہیں۔ کسی دعا پر ❤️ دبائیں، وہ یہاں آ جائے گی۔',share:'شیئر',stop:'روکیں',fav:'پسندیدہ',tasbeehTitle:'📿 تسبیح کاؤنٹر',target:'ہدف',free:'آزاد',total:'کل',prayerTitle:'🕋 نماز کے اوقات',qiblaTitle:'🧭 قبلہ کی سمت',settingsTitle:'⚙️ ترتیبات',detect:'📍 میری جگہ معلوم کریں',chooseCity:'یا شہر چنیں',locating:'جگہ معلوم ہو رہی ہے…',locDenied:'جگہ کی اجازت نہیں ملی — نیچے سے شہر چن لیں۔',yourPlace:'آپ کی جگہ',nextPrayer:'اگلی نماز',inTime:'میں',qiblaFrom:'قبلہ اس سمت میں ہے',degrees:'درجے',fromNorth:'شمال سے',distance:'مکہ مکرمہ سے فاصلہ',km:'کلومیٹر',compassHint:'موبائل گھمائیں، تیر قبلے کی طرف رہے گا۔ اگر کمپاس نہ چلے تو درجے دیکھ کر سمت معلوم کریں۔',enableCompass:'کمپاس چلائیں',darkMode:'🌙 ڈارک موڈ',fontSize:'🔠 حرف کا سائز',language:'🌐 زبان',method:'حساب کا طریقہ',asrMethod:'عصر کا وقت',hanafi:'حنفی',shafi:'شافعی / مالکی / حنبلی',offlineNote:'یہ سب انسٹال کے بعد انٹرنیٹ کے بغیر بھی چلتا ہے۔',prayers:{fajr:'فجر',sunrise:'طلوعِ آفتاب',dhuhr:'ظہر',asr:'عصر',maghrib:'مغرب',isha:'عشاء'},dirs:['شمال','شمال مشرق','مشرق','جنوب مشرق','جنوب','جنوب مغرب','مغرب','شمال مغرب'],copied:'کاپی ہو گیا ✓'},
en:{menuHome:'🏠 Home',menuQuran:'📖 Quran',menuHadith:'📜 Hadith Books',menuDuas:'🤲 Azkaar & Duas',menuHistory:'🕌 History & Seerah',menuFav:'❤️ Favorites',menuTasbeeh:'📿 Tasbeeh',menuPrayer:'🕋 Prayer Times',menuQibla:'🧭 Qibla Direction',menuSettings:'⚙️ Settings',search:'Search a dua or hadith…',noResults:'No results found',results:'results',favEmpty:'No favorites yet. Tap ❤️ on any dua and it will appear here.',share:'Share',stop:'Stop',fav:'Favorite',tasbeehTitle:'📿 Tasbeeh Counter',target:'Target',free:'Free',total:'Total',prayerTitle:'🕋 Prayer Times',qiblaTitle:'🧭 Qibla Direction',settingsTitle:'⚙️ Settings',detect:'📍 Detect my location',chooseCity:'or choose a city',locating:'Finding your location…',locDenied:'Location permission denied — choose a city below.',yourPlace:'Your place',nextPrayer:'Next prayer',inTime:'in',qiblaFrom:'The Qibla is in this direction',degrees:'degrees',fromNorth:'from North',distance:'Distance to Makkah',km:'km',compassHint:'Turn your phone; the arrow keeps pointing to the Qibla. If the compass does not move, use the degrees.',enableCompass:'Enable compass',darkMode:'🌙 Dark mode',fontSize:'🔠 Font size',language:'🌐 Language',method:'Calculation method',asrMethod:'Asr time',hanafi:'Hanafi',shafi:'Shafi / Maliki / Hanbali',offlineNote:'All of this works offline after install, without internet.',prayers:{fajr:'Fajr',sunrise:'Sunrise',dhuhr:'Dhuhr',asr:'Asr',maghrib:'Maghrib',isha:'Isha'},dirs:['North','North-East','East','South-East','South','South-West','West','North-West'],copied:'Copied ✓'},
ko:{menuHome:'🏠 홈',menuQuran:'📖 꾸란',menuHadith:'📜 하디스 책',menuDuas:'🤲 아즈카르와 두아',menuHistory:'🕌 역사와 시라',menuFav:'❤️ 즐겨찾기',menuTasbeeh:'📿 타스비',menuPrayer:'🕋 예배 시간',menuQibla:'🧭 키블라 방향',menuSettings:'⚙️ 설정',search:'두아나 하디스 검색…',noResults:'결과가 없습니다',results:'개 결과',favEmpty:'즐겨찾기가 없습니다. 두아의 ❤️를 누르면 여기에 나타납니다.',share:'공유',stop:'중지',fav:'즐겨찾기',tasbeehTitle:'📿 타스비 카운터',target:'목표',free:'자유',total:'합계',prayerTitle:'🕋 예배 시간',qiblaTitle:'🧭 키블라 방향',settingsTitle:'⚙️ 설정',detect:'📍 내 위치 찾기',chooseCity:'또는 도시 선택',locating:'위치를 찾는 중…',locDenied:'위치 권한이 없습니다 — 아래에서 도시를 선택하세요.',yourPlace:'내 위치',nextPrayer:'다음 예배',inTime:'후',qiblaFrom:'키블라는 이 방향입니다',degrees:'도',fromNorth:'북쪽 기준',distance:'메카까지 거리',km:'km',compassHint:'휴대폰을 돌리면 화살표가 키블라를 가리킵니다. 나침반이 움직이지 않으면 도수를 보세요.',enableCompass:'나침반 켜기',darkMode:'🌙 다크 모드',fontSize:'🔠 글자 크기',language:'🌐 언어',method:'계산 방법',asrMethod:'아스르 시간',hanafi:'하나피',shafi:'샤피 / 말리키 / 한발리',offlineNote:'설치 후 인터넷 없이도 모두 작동합니다.',prayers:{fajr:'파즈르',sunrise:'일출',dhuhr:'주흐르',asr:'아스르',maghrib:'마그립',isha:'이샤'},dirs:['북','북동','동','남동','남','남서','서','북서'],copied:'복사됨 ✓'}
};
let _lCache=null;
const L=()=>{if(isBaseLang())return LX[lang];if(_lCache)return _lCache;const u=uiPack();_lCache=Object.assign({},LX.en,{menuHome:'🏠 '+(u.home||'Home'),menuQuran:'📖 '+(u.quran||'Quran'),menuHadith:'📜 '+(u.hadithBooks||'Hadith Books'),menuDuas:'🤲 '+(u.azkaarDuas||'Azkaar & Duas'),menuHistory:'🕌 '+(u.historySeerah||'History & Seerah'),menuFav:'❤️ '+(u.favorites||'Favorites'),menuTasbeeh:'📿 '+(u.tasbeeh||'Tasbeeh'),menuPrayer:'🕋 '+(u.prayerTimes||'Prayer Times'),menuQibla:'🧭 '+(u.qibla||'Qibla'),menuSettings:'⚙️ '+(u.settings||'Settings'),search:(u.search||'Search')+'…',noResults:u.noResults||LX.en.noResults,share:u.share||'Share',fav:u.favorites||'Favorite',tasbeehTitle:'📿 '+(u.tasbeeh||'Tasbeeh'),prayerTitle:'🕋 '+(u.prayerTimes||'Prayer Times'),qiblaTitle:'🧭 '+(u.qibla||'Qibla'),settingsTitle:'⚙️ '+(u.settings||'Settings'),nextPrayer:u.nextPrayer||'Next prayer',darkMode:'🌙 '+(u.darkMode||'Dark mode'),fontSize:'🔠 '+(u.fontSize||'Font size'),language:'🌐 '+(u.language||'Language'),offlineNote:u.offlineNote||LX.en.offlineNote});return _lCache;};
let view='home';
function refreshView(){
  if(view==='home'){current?render(current):home();}
  else if(view==='fav')favView();
  else if(view==='tasbeeh')tasbeehView();
  else if(view==='prayer')prayerView();
  else if(view==='qibla')qiblaView();
  else if(view==='settings')settingsView();
  else if(view==='calendar')calendarView();
  else if(view==='ramadan')ramadanView();
  else if(view==='quranplan')quranPlanView();
}
/* ---- settings: dark mode + font size ---- */
function applyPrefs(){
  document.body.classList.toggle('dark',localStorage.getItem('swz-dark')==='1');
  const fs=parseFloat(localStorage.getItem('swz-font')||'1');
  document.documentElement.style.setProperty('--fs',fs);
}
/* ---- favorites ---- */
const favSet=()=>new Set(JSON.parse(localStorage.getItem('swz-fav')||'[]'));
function toggleFav(id){const s=favSet();s.has(id)?s.delete(id):s.add(id);localStorage.setItem('swz-fav',JSON.stringify([...s]));return s.has(id);}
/* ---- card with actions ---- */
function cardHTML(k,it,i){
  const id=k+':'+i,on=favSet().has(id);
  return `<article class="card" data-id="${id}" style="animation-delay:${Math.min(i,12)*50}ms">
    <h3><span>${i+1}. ${esc(locTitle(id,it))}</span><span class="badge">${it.c} ${t().times}</span></h3>
    <p class="arabic">${it.full?collapsible(it.full,260,true):collapsible(it.a,260)}</p>
    <p class="urdu" ${lang!=='ur'?'dir="ltr" style="text-align:left"':''}><b>${t().tarjuma}</b> ${collapsible(locText(id,it),340)}</p>
    <div class="imp" ${lang!=='ur'?'dir="ltr" style="text-align:left"':''}><b>${t().fazeelat}</b> ${collapsible(locImp(id,it),240)}</div>
    ${GRADE[k]?`<p class="grade-line">✔ <b>${L2().grade}</b> ${(GRADE[k][lang]||GRADE[k].en)}</p>`:''}
    ${GRADE[k]?`<div class="sharah" ${lang!=='ur'?'dir="ltr" style="text-align:left"':''}>${collapsible((SHARAH[lang]||SHARAH.en),200)}<br><b>${L2().amal}</b> ${(AMAL[i%AMAL.length][lang]||AMAL[i%AMAL.length].en)}</div>`:''}
    ${k==='quran'&&typeof SURAH_INTRO!=='undefined'&&SURAH_INTRO[i]?`<div class="sharah" ${lang!=='ur'?'dir="ltr" style="text-align:left"':''}><b>${L2().surahIntro}</b> ${collapsible((SURAH_INTRO[i][lang]||SURAH_INTRO[i].en),260)}</div>`:''}
    <div class="actions">
      <button class="act fav-btn ${on?'on':''}" aria-label="${L().fav}">${on?'❤️':'🤍'}</button>
      <button class="act saveimg-btn">${L2().saveImg}</button>
      <button class="act shareimg-btn">${L2().shareImg}</button>
    </div>
    <div class="counter">
      <button class="count-btn" data-c="${it.c}">0</button>
      <div class="bar"><i></i></div>
      <button class="reset">${t().reset}</button>
    </div>
  </article>`;
}
function itemOf(id){const [k,i]=id.split(':');return DATA[k]&&DATA[k].items[+i];}
function trOf(id){return (typeof TR!=='undefined'&&TR[id])||{};}
/* Malik 2026-12-28: jo language select ho, title/tarjuma/tashreeh sab
   usi mein aaye. Urdu sirf Urdu select honay par; select language mein
   na mile to English, Urdu kabhi na ghuse. Korean tashreeh sirf source
   line ho (tashreeh na ho) to English tashreeh aaye. */
function srcOnlyImp(v){return !!v&&v.length<200&&/^(출처|Source)\s*[:：]/.test(v.trim());}
function locTitle(id,it){const tr=trOf(id);if(!isBaseLang()&&tr.x&&tr.x[selLang])return tr.x[selLang][0];return lang==='ur'?it.n:lang==='ko'?(tr.nk||tr.ne||''):lang==='en'?(tr.ne||''):'';}
function locText(id,it){const tr=trOf(id);if(!isBaseLang()&&tr.x&&tr.x[selLang])return tr.x[selLang][1];return lang==='ur'?it.u:lang==='ko'?(tr.uk||tr.ue||''):lang==='en'?(tr.ue||''):'';}
function locImp(id,it){const tr=trOf(id);if(lang==='ur')return it.i||'';if(lang==='ko')return (tr.ik&&!srcOnlyImp(tr.ik))?tr.ik:(tr.ie||'');return tr.ie||'';}
function bindCards(root){
  root.querySelectorAll('.card').forEach(card=>{
    const btn=card.querySelector('.count-btn'),bar=card.querySelector('.bar i'),target=+btn.dataset.c;let n=0;
    btn.onclick=()=>{if(n<target){n++;btn.textContent=n;bar.style.width=(n/target*100)+'%';if(navigator.vibrate)navigator.vibrate(15);if(n===target){btn.classList.add('done');btn.textContent='✓';if(navigator.vibrate)navigator.vibrate([60,40,60]);try{const d=new Set(JSON.parse(localStorage.getItem('swz-done')||'[]'));d.add(card.dataset.id);localStorage.setItem('swz-done',JSON.stringify([...d]));}catch(e){}const nx=card.nextElementSibling;if(nx&&nx.classList.contains('card'))setTimeout(()=>nx.scrollIntoView({behavior:'smooth',block:'start'}),600);}}};
    card.querySelector('.reset').onclick=()=>{n=0;btn.textContent=0;btn.classList.remove('done');bar.style.width=0};
    const fav=card.querySelector('.fav-btn');
    fav.onclick=()=>{const on=toggleFav(card.dataset.id);fav.textContent=on?'❤️':'🤍';fav.classList.toggle('on',on);if(view==='fav'&&!on)favView();};
    const svb=card.querySelector('.saveimg-btn');if(svb)svb.onclick=()=>saveImage(card.dataset.id,svb);
    const sib=card.querySelector('.shareimg-btn');if(sib)sib.onclick=()=>shareImage(card.dataset.id);
  });
}
const APP_URL='https://zaibimalik01.github.io/Sunnah-With-Zohaib/';
function shareTextOf(id,it){return locTitle(id,it)+'\n\n'+(it.full||it.a||'')+'\n\n'+(locText(id,it)||'')+(locImp(id,it)?'\n\n'+locImp(id,it):'')+'\n\n— Sunnah With Zohaib\n'+APP_URL;}
/* Share sheet: native share (all installed apps incl. Instagram/TikTok) + platform buttons */
function openShareSheet(title,text,file,imgUrl,files){
  closeShareSheet();
  const note=lang==='ur'?'Instagram اور TikTok کے لیے پہلا بڑا بٹن دبائیں، موبائل کی شیئر لسٹ میں تمام ایپس آئیں گی۔ تصویر وہاں سے بھیجیں۔':lang==='ko'?'Instagram과 TikTok은 첫 번째 큰 버튼을 누르세요. 휴대폰 공유 목록에 모든 앱이 나타납니다.':'For Instagram & TikTok tap the first big button — your phone share list shows all installed apps. Send the picture there.';
  const head=lang==='ur'?'کہاں شیئر کریں؟':lang==='ko'?'어디에 공유할까요?':'Share to';
  const allApps=lang==='ur'?'📲 تمام ایپس (Instagram, TikTok سمیت)':lang==='ko'?'📲 모든 앱 (Instagram, TikTok 포함)':'📲 All Apps (incl. Instagram & TikTok)';
  const cp=lang==='ur'?'🔗 لنک کاپی کریں':lang==='ko'?'🔗 링크 복사':'🔗 Copy Link';
  const close=lang==='ur'?'بند کریں':lang==='ko'?'닫기':'Close';
  const enc=encodeURIComponent(text),encUrl=encodeURIComponent(APP_URL),encTitle=encodeURIComponent(title);
  document.getElementById('shareOverlay')?.remove();const ov=document.createElement('div');ov.className='share-overlay';ov.id='shareOverlay';
  ov.innerHTML=`<div class="share-sheet" role="dialog" aria-label="${head}">
    <h3>↗ ${head}</h3>
    ${imgUrl?`<img class="share-preview" src="${imgUrl}" alt="Sunnah With Zohaib">`:''}
    <p class="share-note">${note}</p>
    <div class="share-grid">
      <button class="native" id="shNative">${allApps}</button>
      <a target="_blank" rel="noopener" href="https://wa.me/?text=${enc}">🟢 WhatsApp</a>
      <a target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=${encUrl}&quote=${enc}">🔵 Facebook</a>
      <a href="fb-messenger://share/?link=${encUrl}">💬 Messenger</a>
      <button id="shInsta">📸 Instagram</button>
      <button id="shTiktok">🎵 TikTok</button>
      <a target="_blank" rel="noopener" href="https://t.me/share/url?url=${encUrl}&text=${enc}">✈️ Telegram</a>
      <a target="_blank" rel="noopener" href="https://twitter.com/intent/tweet?text=${enc}">𝕏 X (Twitter)</a>
      <a target="_blank" rel="noopener" href="https://www.linkedin.com/sharing/share-offsite/?url=${encUrl}">💼 LinkedIn</a>
      <a target="_blank" rel="noopener" href="mailto:?subject=${encTitle}&body=${enc}">✉️ Email</a>
      <button id="shCopy">${cp}</button>
    </div>
    <button class="share-close" id="shClose">${close} ✕</button>
  </div>`;
  document.body.appendChild(ov);
  ov.onclick=e=>{if(e.target===ov)closeShareSheet();};
  ov.querySelector('#shClose').onclick=closeShareSheet;
  const nativeShare=async()=>{
    try{
      const shareFiles=(files&&files.length)?files:(file?[file]:[]);if(shareFiles.length&&navigator.canShare&&navigator.canShare({files:shareFiles})){await navigator.share({files:shareFiles,title,text});return;}
      if(navigator.share){await navigator.share({title,text,url:APP_URL});return;}
    }catch(e){if(e.name==='AbortError')return;}
    window.open('https://wa.me/?text='+enc,'_blank');
  };
  ov.querySelector('#shNative').onclick=nativeShare;
  ov.querySelector('#shInsta').onclick=nativeShare;
  ov.querySelector('#shTiktok').onclick=nativeShare;
  ov.querySelector('#shCopy').onclick=async e=>{
    try{await navigator.clipboard.writeText(text);}catch(err){}
    e.target.textContent=L().copied;
  };
}
function closeShareSheet(){const o=document.getElementById('shareOverlay');if(o)o.remove();}
function downloadFile(file){
  const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name;a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),4000);
}
/* ---- search ---- */
function bindSearch(){
  const inp=document.getElementById('searchInput'),box=document.getElementById('searchResults');
  if(!inp)return;
  inp.oninput=()=>{
    const q=inp.value.trim().toLowerCase();
    if(q.length<2){box.innerHTML='';return;}
    const hits=[];
    for(const k of Object.keys(DATA)){
      DATA[k].items.forEach((it,i)=>{
        const tr=trOf(k+':'+i);const hay=(it.n+' '+(it.a||'')+' '+(it.u||'')+' '+(it.i||'')+' '+(tr.ne||'')+' '+(tr.ue||'')+' '+(tr.nk||'')+' '+(tr.uk||'')+' '+fTitle(k)).toLowerCase();
        if(hay.includes(q))hits.push([k,it,i]);
      });
      if(hits.length>=40)break;
    }
    box.innerHTML=`<div class="sec-head"><h2>🔎 ${hits.length} ${L().results}</h2></div>`+
      (hits.length?hits.slice(0,40).map(([k,it,i])=>`<p class="search-folder">${DATA[k].icon} ${esc(fTitle(k))}</p>`+cardHTML(k,it,i)).join('')
        :`<p class="empty-note">${L().noResults}</p>`);
    bindCards(box);
  };
}
/* ---- favorites view ---- */
function favView(){dashHeader(false);
  view='fav';current=null;
  const ids=[...favSet()].filter(id=>itemOf(id));
  main.innerHTML=`<button class="back" id="back">${t().back}</button>
  <div class="sec-head"><h2>${L().menuFav}</h2><p>${ids.length} ${t().duas}</p></div>`+
  (ids.length?ids.map(id=>{const k=id.split(':')[0];return `<p class="search-folder">${DATA[k].icon} ${esc(fTitle(k))}</p>`+cardHTML(k,itemOf(id),+id.split(':')[1]);}).join('')
    :`<p class="empty-note">${L().favEmpty}</p>`);
  document.getElementById('back').onclick=()=>{view='home';home();};
  bindCards(main);window.scrollTo({top:0,behavior:'smooth'});
}
/* ---- tasbeeh ---- */
const DHIKR=[['سُبْحَانَ اللّٰه','SubhanAllah'],['اَلْحَمْدُ لِلّٰه','Alhamdulillah'],['اَللّٰهُ أَكْبَر','Allahu Akbar'],['لَا إِلٰهَ إِلَّا اللّٰه','La ilaha illallah'],['أَسْتَغْفِرُ اللّٰه','Astaghfirullah'],['اَللّٰهُمَّ صَلِّ عَلَى مُحَمَّدٍ','Allahumma salli ala Muhammad']];
function tasbeehView(){dashHeader(false);
  view='tasbeeh';current=null;
  let idx=+localStorage.getItem('swz-tasbeeh-idx')||0;
  let target=+localStorage.getItem('swz-tasbeeh-target')||33;
  let count=+localStorage.getItem('swz-tasbeeh-count')||0;
  let total=+localStorage.getItem('swz-tasbeeh-total')||0;
  main.innerHTML=`<button class="back" id="back">${t().back}</button>
  <div class="sec-head"><h2>${L().tasbeehTitle}</h2><p>${L().offlineNote}</p></div>
  <div class="cats">${DHIKR.map((d,i)=>`<button class="cat ${i===idx?'active':''}" data-i="${i}">${d[1]}</button>`).join('')}</div>
  <div class="tasbeeh-box">
    <p class="arabic tasbeeh-word">${DHIKR[idx][0]}</p>
    <button id="tasbeehBtn" class="tasbeeh-btn">${count}</button>
    <div class="bar tasbeeh-bar"><i style="width:${target?Math.min(100,count/target*100):0}%"></i></div>
    <p class="tasbeeh-meta">${L().target}: <b>${target||L().free}</b> · ${L().total}: <b id="tasbeehTotal">${total}</b></p>
    <div class="cats">${[33,99,100,0].map(v=>`<button class="cat ${v===target?'active':''}" data-t="${v}">${v||L().free}</button>`).join('')}</div>
    <button class="reset" id="tasbeehReset">${t().reset}</button>
  </div>`;
  document.getElementById('back').onclick=()=>{view='home';home();};
  main.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{localStorage.setItem('swz-tasbeeh-idx',b.dataset.i);localStorage.setItem('swz-tasbeeh-count',0);tasbeehView();});
  main.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{localStorage.setItem('swz-tasbeeh-target',b.dataset.t);tasbeehView();});
  const btn=document.getElementById('tasbeehBtn'),bar=main.querySelector('.tasbeeh-bar i');
  btn.onclick=()=>{
    count++;total++;
    localStorage.setItem('swz-tasbeeh-count',count);localStorage.setItem('swz-tasbeeh-total',total);
    btn.textContent=count;document.getElementById('tasbeehTotal').textContent=total;
    if(target)bar.style.width=Math.min(100,count/target*100)+'%';
    if(navigator.vibrate)navigator.vibrate(15);
    if(target&&count===target){btn.classList.add('done');btn.textContent='✓ '+count;if(navigator.vibrate)navigator.vibrate([80,50,80,50,160]);}
  };
  document.getElementById('tasbeehReset').onclick=()=>{localStorage.setItem('swz-tasbeeh-count',0);tasbeehView();};
  window.scrollTo({top:0,behavior:'smooth'});
}
/* ---- location, prayer times, qibla ---- */
const CITIES=[
['Karachi, Pakistan',24.8608,67.0011,'Asia/Karachi'],['Lahore, Pakistan',31.5497,74.3436,'Asia/Karachi'],
['Islamabad, Pakistan',33.7294,73.0931,'Asia/Karachi'],['Makkah, Saudi Arabia',21.3891,39.8579,'Asia/Riyadh'],
['Madinah, Saudi Arabia',24.5247,39.5692,'Asia/Riyadh'],['Dubai, UAE',25.2048,55.2708,'Asia/Dubai'],
['Seoul, South Korea',37.5665,126.9780,'Asia/Seoul'],['Busan, South Korea',35.1796,129.0756,'Asia/Seoul'],
['Kuala Lumpur, Malaysia',3.1390,101.6869,'Asia/Kuala_Lumpur'],['Jakarta, Indonesia',-6.2088,106.8456,'Asia/Jakarta'],
['Dhaka, Bangladesh',23.8103,90.4125,'Asia/Dhaka'],['Delhi, India',28.6139,77.2090,'Asia/Kolkata'],
['Istanbul, Türkiye',41.0082,28.9784,'Europe/Istanbul'],['London, UK',51.5074,-0.1278,'Europe/London'],
['Berlin, Germany',52.5200,13.4050,'Europe/Berlin'],['Paris, France',48.8566,2.3522,'Europe/Paris'],
['Moscow, Russia',55.7558,37.6173,'Europe/Moscow'],['New York, USA',40.7128,-74.0060,'America/New_York'],
['Chicago, USA',41.8781,-87.6298,'America/Chicago'],['Los Angeles, USA',34.0522,-118.2437,'America/Los_Angeles'],
['Toronto, Canada',43.6532,-79.3832,'America/Toronto'],['Sydney, Australia',-33.8688,151.2093,'Australia/Sydney'],
['Rawalpindi, Pakistan',33.5651,73.0169,'Asia/Karachi'],['Faisalabad, Pakistan',31.4504,73.1350,'Asia/Karachi'],
['Multan, Pakistan',30.1575,71.5249,'Asia/Karachi'],['Peshawar, Pakistan',34.0151,71.5249,'Asia/Karachi'],
['Quetta, Pakistan',30.1798,66.9750,'Asia/Karachi'],['Hyderabad, Pakistan',25.3960,68.3578,'Asia/Karachi'],
['Incheon, South Korea',37.4563,126.7052,'Asia/Seoul'],['Daegu, South Korea',35.8714,128.6014,'Asia/Seoul'],
['Daejeon, South Korea',36.3504,127.3845,'Asia/Seoul'],['Gwangju, South Korea',35.1595,126.8526,'Asia/Seoul'],
['Houston, USA',29.7604,-95.3698,'America/Chicago'],['Dallas, USA',32.7767,-96.7970,'America/Chicago'],
['San Francisco, USA',37.7749,-122.4194,'America/Los_Angeles'],['Seattle, USA',47.6062,-122.3321,'America/Los_Angeles'],
['Washington DC, USA',38.9072,-77.0369,'America/New_York'],['Miami, USA',25.7617,-80.1918,'America/New_York']];
function tzOffset(tz,date){
  try{
    const s=new Intl.DateTimeFormat('en-US',{timeZone:tz,timeZoneName:'longOffset'}).format(date);
    const m=s.match(/GMT([+-]\d{1,2})(?::(\d{2}))?/);
    if(m)return +m[1]+(m[2]?Math.sign(+m[1])*(+m[2]/60):0);
  }catch(e){}
  return -date.getTimezoneOffset()/60;
}
function getPlace(){
  try{const p=JSON.parse(localStorage.getItem('swz-place')||'null');if(p&&isFinite(p.lat))return p;}catch(e){}
  return {name:'Karachi, Pakistan',lat:24.8608,lng:67.0011,tz:'Asia/Karachi'};
}
function placeControlsHTML(){
  const p=getPlace();
  return `<div class="place-box">
    <p class="place-name">📍 ${L().yourPlace}: <b>${esc(p.name)}</b></p>
    <button class="cat" id="detectBtn">${L().detect}</button>
    <label class="place-label">${L().chooseCity}
      <select id="citySelect"><option value="">—</option>${CITIES.map((c,i)=>`<option value="${i}" ${c[0]===p.name?'selected':''}>${c[0]}</option>`).join('')}</select>
    </label>
    <p class="place-msg" id="placeMsg"></p>
    <p class="place-note">${L().offlineNote}</p>
  </div>`;
}
function bindPlaceControls(rerender){
  const sel=document.getElementById('citySelect'),msg=document.getElementById('placeMsg');
  if(sel)sel.onchange=()=>{
    if(sel.value==='')return;
    const c=CITIES[+sel.value];
    localStorage.setItem('swz-place',JSON.stringify({name:c[0],lat:c[1],lng:c[2],tz:c[3]}));
    rerender();
  };
  const btn=document.getElementById('detectBtn');
  if(btn)btn.onclick=()=>{
    if(!navigator.geolocation){msg.textContent=L().locDenied;return;}
    msg.textContent=L().locating;
    navigator.geolocation.getCurrentPosition(async pos=>{
      const tz=Intl.DateTimeFormat().resolvedOptions().timeZone||'UTC';
      const lat=pos.coords.latitude,lng=pos.coords.longitude;
      let name=lat.toFixed(3)+', '+lng.toFixed(3);
      /* Location on karne par sheher/gaon ka naam: reverse geocode (internet ho to),
         warna coordinates se prayer/qibla phir bhi sahi chalega, offline bhi. */
      try{
        const loc=lang==='ko'?'ko':lang==='ur'?'ur':'en';
        const r=await fetch('https://api.bigdatacloud.net/data/reverse-geocode-client?latitude='+lat+'&longitude='+lng+'&localityLanguage='+loc);
        const j=await r.json();
        const parts=[j.locality||j.city,j.city!==j.locality?j.city:'',j.principalSubdivision,j.countryName].filter(Boolean);
        if(parts.length)name=[...new Set(parts)].join(', ');
      }catch(e){}
      localStorage.setItem('swz-place',JSON.stringify({name,lat,lng,tz}));
      rerender();
    },()=>{msg.textContent=L().locDenied;},{timeout:12000,maximumAge:600000});
  };
}
function prayerView(){dashHeader(false);
  view='prayer';current=null;
  const p=getPlace(),now=new Date();
  const method=localStorage.getItem('swz-method')||'Karachi';
  const asr=+localStorage.getItem('swz-asr')||2;
  const times=SWZ.prayerTimes(now,p.lat,p.lng,tzOffset(p.tz,now),{method,asr});
  const order=['fajr','sunrise','dhuhr','asr','maghrib','isha'];
  const nowH=now.getHours()+now.getMinutes()/60+now.getSeconds()/3600;
  let next=order.find(k=>k!=='sunrise'&&times[k]>nowH);
  let nextDay=false;
  if(!next){next='fajr';nextDay=true;}
  const diffH=(nextDay?times[next]+24:times[next])-nowH;
  const dh=Math.floor(diffH),dm=Math.round((diffH-dh)*60);
  main.innerHTML=`<button class="back" id="back">${t().back}</button>
  <div class="sec-head"><h2>${L().prayerTitle}</h2><p>${now.toLocaleDateString(lang==='ur'?'ur-PK':lang==='ko'?'ko-KR':'en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</p></div>
  ${placeControlsHTML()}
  <p class="next-prayer">${L().nextPrayer}: <b>${L().prayers[next]}</b> ${SWZ.formatTime(times[next])} · ${L().inTime} ${dh}h ${dm}m</p>
  <div class="prayer-list">${order.map(k=>`
    <div class="prayer-row ${k===next?'next':''}"><span>${k==='sunrise'?'🌅':'🕌'} ${L().prayers[k]}</span><b>${SWZ.formatTime(times[k])}</b></div>`).join('')}
  </div>`;
  document.getElementById('back').onclick=()=>{view='home';home();};
  bindPlaceControls(prayerView);
  window.scrollTo({top:0,behavior:'smooth'});
}
let compassHandler=null;
function qiblaView(){dashHeader(false);
  view='qibla';current=null;
  const p=getPlace();
  const bearing=SWZ.qiblaBearing(p.lat,p.lng);
  const dist=Math.round(SWZ.distanceKm(p.lat,p.lng));
  const dir=L().dirs[Math.round(bearing/45)%8];
  main.innerHTML=`<button class="back" id="back">${t().back}</button>
  <div class="sec-head"><h2>${L().qiblaTitle}</h2><p>${L().qiblaFrom}</p></div>
  ${placeControlsHTML()}
  <div class="qibla-box">
    <div class="compass"><div class="compass-n">N</div><div id="qiblaArrow" class="qibla-arrow" style="transform:rotate(${bearing}deg)">➤</div><div class="compass-kaaba">🕋</div></div>
    <p class="qibla-deg"><b>${bearing.toFixed(1)}°</b> ${L().fromNorth} · ${dir}</p>
    <p class="qibla-dist">${L().distance}: <b>${dist.toLocaleString()} ${L().km}</b></p>
    <button class="cat" id="compassBtn">${L().enableCompass}</button>
    <p class="place-note">${L().compassHint}</p>
  </div>`;
  document.getElementById('back').onclick=()=>{view='home';home();};
  bindPlaceControls(qiblaView);
  const arrow=document.getElementById('qiblaArrow');
  const startCompass=()=>{
    if(compassHandler)window.removeEventListener('deviceorientationabsolute',compassHandler);
    compassHandler=e=>{
      let heading=null;
      if(typeof e.webkitCompassHeading==='number')heading=e.webkitCompassHeading;
      else if(e.absolute&&typeof e.alpha==='number')heading=360-e.alpha;
      if(heading!==null&&arrow.isConnected)arrow.style.transform=`rotate(${bearing-heading}deg)`;
    };
    window.addEventListener('deviceorientationabsolute',compassHandler);
    window.addEventListener('deviceorientation',compassHandler);
  };
  document.getElementById('compassBtn').onclick=async()=>{
    try{
      if(typeof DeviceOrientationEvent!=='undefined'&&DeviceOrientationEvent.requestPermission)
        await DeviceOrientationEvent.requestPermission();
    }catch(e){}
    startCompass();
  };
  startCompass();
  window.scrollTo({top:0,behavior:'smooth'});
}
/* ---- settings ---- */
function settingsView(){dashHeader(false);
  view='settings';current=null;
  const dark=localStorage.getItem('swz-dark')==='1';
  const fs=parseFloat(localStorage.getItem('swz-font')||'1');
  const method=localStorage.getItem('swz-method')||'Karachi';
  const asr=+localStorage.getItem('swz-asr')||2;
  main.innerHTML=`<button class="back" id="back">${t().back}</button>
  <div class="sec-head"><h2>${L().settingsTitle}</h2><p>${L().offlineNote}</p></div>
  <div class="settings-box">
    <div class="set-row"><span>${L().language}</span>
      <button class="lang-select-btn">🌐 <span class="lang-select-label">Select Language</span> ▾</button></div>
    <div class="set-row"><span>${L().darkMode}</span>
      <button class="cat ${dark?'active':''}" id="darkToggle">${dark?'ON':'OFF'}</button></div>
    <div class="set-row"><span>${L().fontSize}</span>
      <span><button class="cat" id="fontMinus">A−</button> <b>${Math.round(fs*100)}%</b> <button class="cat" id="fontPlus">A+</button></span></div>
    <div class="set-row"><span>${L().method}</span>
      <select id="methodSelect">${Object.keys(SWZ.METHODS).map(m=>`<option ${m===method?'selected':''}>${m}</option>`).join('')}</select></div>
    <div class="set-row"><span>${L().asrMethod}</span>
      <span><button class="cat ${asr===2?'active':''}" data-asr="2">${L().hanafi}</button>
      <button class="cat ${asr===1?'active':''}" data-asr="1">${L().shafi}</button></span></div>
    <div class="set-row"><span>${L2().hijriOffset}</span>
      <span><button class="cat" id="hijriMinus">−</button> <b>${+localStorage.getItem('swz-hijri-offset')||0}</b> <button class="cat" id="hijriPlus">+</button></span></div>
    <div class="set-row"><span>${L2().ramadanMode}</span>
      <button class="cat ${localStorage.getItem('swz-ramadan')==='1'?'active':''}" id="ramadanToggle">${localStorage.getItem('swz-ramadan')==='1'?'ON':'OFF'}</button></div>
  </div>
  ${placeControlsHTML()}`;
  document.getElementById('back').onclick=()=>{view='home';home();};
  main.querySelectorAll('.lang-btn').forEach(b=>{
    b.classList.toggle('active',b.dataset.lang===lang);
    b.onclick=()=>{lang=b.dataset.lang;localStorage.setItem('swz-lang',lang);applyLang();buildDrawer();settingsView();};
  });
  document.getElementById('darkToggle').onclick=()=>{
    localStorage.setItem('swz-dark',dark?'0':'1');applyPrefs();settingsView();
  };
  const setFont=v=>{localStorage.setItem('swz-font',Math.min(1.6,Math.max(0.8,Math.round(v*10)/10)));applyPrefs();settingsView();};
  document.getElementById('fontMinus').onclick=()=>setFont(fs-0.1);
  document.getElementById('fontPlus').onclick=()=>setFont(fs+0.1);
  document.getElementById('methodSelect').onchange=e=>localStorage.setItem('swz-method',e.target.value);
  main.querySelectorAll('[data-asr]').forEach(b=>b.onclick=()=>{localStorage.setItem('swz-asr',b.dataset.asr);settingsView();});
  const setHijri=v=>{localStorage.setItem('swz-hijri-offset',Math.max(-2,Math.min(2,v)));settingsView();};
  const hm=document.getElementById('hijriMinus'),hp=document.getElementById('hijriPlus');
  if(hm)hm.onclick=()=>setHijri((+localStorage.getItem('swz-hijri-offset')||0)-1);
  if(hp)hp.onclick=()=>setHijri((+localStorage.getItem('swz-hijri-offset')||0)+1);
  const rt=document.getElementById('ramadanToggle');
  if(rt)rt.onclick=()=>{localStorage.setItem('swz-ramadan',localStorage.getItem('swz-ramadan')==='1'?'0':'1');settingsView();};
  bindPlaceControls(settingsView);
  window.scrollTo({top:0,behavior:'smooth'});
}
/* ---- daily reminder (rotates by day, fully offline, no push) ---- */
const REMINDERS=[
{ur:'آج 100 مرتبہ سُبْحَانَ اللّٰهِ وَبِحَمْدِهِ پڑھیں، گناہ معاف ہوں گے چاہے سمندر کی جھاگ کے برابر ہوں۔',en:'Today recite SubhanAllahi wa bihamdihi 100 times — sins are forgiven even if like the foam of the sea.',ko:'오늘 수브한알라히 와 비함디히를 100번 읽으세요. 바다 거품만큼 많아도 죄가 용서됩니다.'},
{ur:'آج فجر کے بعد صبح کے اذکار ضرور پڑھیں، دن بھر حفاظت رہے گی۔',en:'Today read the Morning Azkaar after Fajr — protection all day.',ko:'오늘 파즈르 후 아침 아즈카르를 꼭 읽으세요. 하루 종일 보호받습니다.'},
{ur:'آج 33 مرتبہ سُبْحَانَ اللّٰه، 33 مرتبہ اَلْحَمْدُ لِلّٰه، 34 مرتبہ اَللّٰهُ أَكْبَر پڑھیں۔',en:'Today recite SubhanAllah 33, Alhamdulillah 33 and Allahu Akbar 34 times.',ko:'오늘 수브한알라 33번, 알함두릴라 33번, 알라후 아크바르 34번 읽으세요.'},
{ur:'آج سونے سے پہلے آیۃ الکرسی پڑھیں، رات بھر اللہ کی حفاظت میں رہیں گے۔',en:'Tonight read Ayat al-Kursi before sleeping — Allah will guard you all night.',ko:'오늘 밤 자기 전에 아야툴 쿠르시를 읽으세요. 밤새 알라께서 지켜 주십니다.'},
{ur:'آج نبی ﷺ پر 100 مرتبہ درود بھیجیں۔',en:'Today send blessings (Durood) upon the Prophet ﷺ 100 times.',ko:'오늘 예언자 ﷺ께 두루드를 100번 보내세요.'},
{ur:'آج سورۃ الملک پڑھیں، یہ قبر کے عذاب سے شفاعت کرتی ہے۔',en:'Today read Surah Al-Mulk — it intercedes against the punishment of the grave.',ko:'오늘 수라 알물크를 읽으세요. 무덤의 벌로부터 중재해 줍니다.'},
{ur:'آج 100 مرتبہ أَسْتَغْفِرُ اللّٰهَ پڑھ کر توبہ کریں۔',en:'Today seek forgiveness: recite Astaghfirullah 100 times.',ko:'오늘 아스타그피룰라를 100번 읽으며 용서를 구하세요.'},
{ur:'آج ہر نماز کے بعد تسبیحِ فاطمہ پڑھنے کی کوشش کریں۔',en:'Today try to read Tasbeeh-e-Fatima after every prayer.',ko:'오늘 매 예배 후 타스비 파티마를 읽어 보세요.'},
{ur:'آج سورۃ الکہف کی پہلی دس آیات پڑھیں، دجال کے فتنے سے حفاظت ہوگی۔',en:'Today read the first ten verses of Surah Al-Kahf — protection from the trial of Dajjal.',ko:'오늘 수라 알카흐프의 처음 열 구절을 읽으세요. 다잘의 시련으로부터 보호됩니다.'},
{ur:'آج شام کے اذکار مغرب سے پہلے پڑھ لیں۔',en:'Today read the Evening Azkaar before Maghrib.',ko:'오늘 마그립 전에 저녁 아즈카르를 읽으세요.'},
{ur:'آج 100 مرتبہ لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ پڑھیں۔',en:'Today recite La ilaha illallahu wahdahu la sharika lah 100 times.',ko:'오늘 라 일라하 일랄라후 와흐다후 라 샤리카 라후를 100번 읽으세요.'},
{ur:'آج والدین کے لیے خاص دعا کریں: رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا۔',en:'Today make a special dua for your parents: Rabbi irhamhuma kama rabbayani sagheera.',ko:'오늘 부모님을 위해 특별히 기도하세요: 랍비 이르함후마 카마 랍바야니 사기라.'},
{ur:'آج سورۃ یٰسٓ پڑھیں، یہ قرآن کا دل ہے۔',en:'Today read Surah Ya-Sin — the heart of the Quran.',ko:'오늘 수라 야신을 읽으세요. 꾸란의 심장입니다.'},
{ur:'آج کسی ایک شخص کی مدد کریں یا صدقہ دیں، چاہے مسکراہٹ ہی کیوں نہ ہو۔',en:'Today help someone or give charity — even a smile counts.',ko:'오늘 누군가를 돕거나 자선을 베푸세요. 미소도 자선입니다.'}];
const REMINDER_TITLE={ur:'⏰ آج کی یاددہانی',en:'⏰ Daily Reminder',ko:'⏰ 오늘의 알림'};
function dailyReminder(){
  const box=document.getElementById('reminder');if(!box)return;
  const day=Math.floor(Date.now()/864e5);
  const r=REMINDERS[day%REMINDERS.length];
  box.innerHTML=`<div class="reminder-card"><h3>${REMINDER_TITLE[lang]||('⏰ '+(uiPack().dailyReminder||'Daily Reminder'))}</h3><p>${esc(r[lang]||r.en)}</p>
  <button class="act" id="reminderTasbeeh">📿 ${L().menuTasbeeh.replace(/^📿 /,'')}</button></div>`;
  document.getElementById('reminderTasbeeh').onclick=tasbeehView;
}
/* ---- side menu drawer (v85: Malik ka hukm — menu analyze kar ke naya add) ----
   Header logo+naam+roz ki ayat/hadeeth, language box sab se upar (200x48),
   search filter, haal hi mein dekha + pasandeeda sab se upar, hisso ke
   sar-khate band mein, har item icon+halka rang+wazahat, active state,
   RTL mein daayein se / LTR mein baayein se, swipe/back/overlay se band.
   Tartib/settings/scroll/folder-back usool bilkul waisa hi. */
const MENU_T={
ur:{quick:'آپ کے لیے',quran:'قرآن',hadith:'حدیث',duas:'دعائیں',namaz:'نماز',learn:'سیکھنا',settings:'ترتیبات',search:'مینو میں تلاش کریں…',recent:'حال ہی میں دیکھا',noResult:'کوئی مینو آئٹم نہیں ملا',quranFull:'پورا قرآن مجید',quranSurah:'فضیلت والی سورتیں',
 d:{home:'تمام فولڈر اور آج کا دن',fav:'آپ کی محفوظ کی ہوئی دعائیں',recent:'جہاں چھوڑا تھا وہیں سے جاری رکھیں',quranfull:'114 سورتیں، 6236 آیات — زبر زیر پیش اور ترجمہ، آف لائن',quran:'فضیلت والی سورتیں مکمل متن کے ساتھ',hadith:'صحاح ستہ اور دیگر کتبِ حدیث، حوالے کے ساتھ',duas:'موقع کے حساب سے مسنون دعائیں اور اذکار',tasbeeh:'ذکر کا کاؤنٹر، ہدف کے ساتھ',prayer:'آپ کی جگہ کے نماز کے اوقات',qibla:'قبلے کی سمت اور مکہ سے فاصلہ',islamkya:'غیر مسلم اور نئے سیکھنے والوں کے لیے سادہ تعارف',history:'سیرت، انبیا، غزوات اور اسلامی تاریخ',kids:'بچوں کے لیے کہانیاں اور سبق',sawal:'روزمرہ کے اسلامی سوال و جواب',names:'اسمائے حسنیٰ معنی کے ساتھ',calendar:'ہجری تاریخ اور اہم اسلامی دن',settings:'ڈارک موڈ، حرف کا سائز اور دیگر ترتیبات'}},
en:{quick:'For You',quran:'Quran',hadith:'Hadith',duas:'Duas',namaz:'Prayer',learn:'Learn',settings:'Settings',search:'Search the menu…',recent:'Recently Viewed',noResult:'No menu item found',quranFull:'The Complete Quran',quranSurah:'Virtuous Surahs',
 d:{home:'All folders and today at a glance',fav:'Your saved duas and hadiths',recent:'Continue where you left off',quranfull:'114 surahs, 6,236 verses — vowels and translation, offline',quran:'Complete virtuous surahs in full text',hadith:'The six books and more, with references',duas:'Prophetic duas and azkaar for every occasion',tasbeeh:'Dhikr counter with a target',prayer:'Prayer times for your location',qibla:'Qibla direction and distance to Makkah',islamkya:'A simple introduction for non-Muslims and new learners',history:'Seerah, prophets, battles and Islamic history',kids:'Stories and lessons for children',sawal:'Everyday Islamic questions and answers',names:'The 99 Names of Allah with meanings',calendar:'Hijri date and important Islamic days',settings:'Dark mode, font size and more'}},
ko:{quick:'나를 위해',quran:'꾸란',hadith:'하디스',duas:'두아',namaz:'예배',learn:'배우기',settings:'설정',search:'메뉴에서 검색…',recent:'최근 본 항목',noResult:'메뉴 항목을 찾을 수 없습니다',quranFull:'꾸란 전문',quranSurah:'덕목 있는 수라',
 d:{home:'모든 폴더와 오늘 한눈에 보기',fav:'저장한 두아와 하디스',recent:'읽던 곳에서 이어서 보기',quranfull:'114개 수라, 6,236구절 — 모음 기호와 번역, 오프라인',quran:'덕목 있는 수라 전문',hadith:'6대 하디스 책과 그 외, 출처 포함',duas:'상황별 예언자적 두아와 아즈카르',tasbeeh:'목표가 있는 지크르 카운터',prayer:'내 위치의 예배 시간',qibla:'끼블라 방향과 메카까지의 거리',islamkya:'비무슬림과 처음 배우는 분들을 위한 쉬운 소개',history:'시라, 예언자들, 전투와 이슬람 역사',kids:'어린이를 위한 이야기와 교훈',sawal:'일상 이슬람 질문과 답변',names:'알라의 99가지 이름과 의미',calendar:'히즈라 날짜와 중요한 이슬람 기념일',settings:'다크 모드, 글자 크기와 기타 설정'}},
ar:{quick:'لك',quran:'القرآن',hadith:'الحديث',duas:'الأدعية',namaz:'الصلاة',learn:'التعلم',settings:'الإعدادات',search:'ابحث في القائمة…',recent:'شوهد مؤخرًا',noResult:'لا يوجد عنصر في القائمة',quranFull:'القرآن الكريم كاملًا',quranSurah:'السور ذات الفضل',
 d:{home:'كل المجلدات واليوم في لمحة',fav:'أدعيتك وأحاديثك المحفوظة',recent:'تابع من حيث توقفت',quranfull:'١١٤ سورة، ٦٢٣٦ آية — بالتشكيل والترجمة، دون إنترنت',quran:'السور ذات الفضل كاملة',hadith:'الكتب الستة وغيرها مع المراجع',duas:'أدعية وأذكار نبوية لكل مناسبة',tasbeeh:'عداد الذكر مع هدف',prayer:'أوقات الصلاة لموقعك',qibla:'اتجاه القبلة والمسافة إلى مكة',islamkya:'تعريف مبسط لغير المسلمين والمتعلمين الجدد',history:'السيرة والأنبياء والغزوات والتاريخ الإسلامي',kids:'قصص ودروس للأطفال',sawal:'أسئلة وأجوبة إسلامية يومية',names:'أسماء الله الحسنى مع معانيها',calendar:'التاريخ الهجري والأيام الإسلامية المهمة',settings:'الوضع الليلي وحجم الخط والمزيد'}}
};
/* Roz ki line: ayat/hadeeth source ke saath, offline, roz badle */
const MENU_DAILY=[
 {ar:'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ',ur:'خبردار! اللہ کے ذکر سے ہی دلوں کو سکون ملتا ہے۔',en:'Verily, in the remembrance of Allah do hearts find rest.',ko:'실로 알라를 기억함으로써 마음이 평안을 얻느니라.',src:{ur:'سورۃ الرعد 13:28',en:"Surah Ar-Ra'd 13:28",ko:'수라 아르라드 13:28',ar:'سورة الرعد ١٣:٢٨'}},
 {ar:'إِنَّ مَعَ الْعُسْرِ يُسْرًا',ur:'بے شک مشکل کے ساتھ آسانی ہے۔',en:'Indeed, with hardship comes ease.',ko:'실로 어려움과 함께 쉬움이 있느니라.',src:{ur:'سورۃ الشرح 94:6',en:'Surah Ash-Sharh 94:6',ko:'수라 아쉬샤르흐 94:6',ar:'سورة الشرح ٩٤:٦'}},
 {ar:'فَاذْكُرُونِي أَذْكُرْكُمْ',ur:'تم مجھے یاد کرو، میں تمہیں یاد کروں گا۔',en:'So remember Me; I will remember you.',ko:'그러므로 나를 기억하라, 내가 너희를 기억하리라.',src:{ur:'سورۃ البقرۃ 2:152',en:'Surah Al-Baqarah 2:152',ko:'수라 알바카라 2:152',ar:'سورة البقرة ٢:١٥٢'}},
 {ar:'ادْعُونِي أَسْتَجِبْ لَكُمْ',ur:'مجھ سے دعا کرو، میں تمہاری دعا قبول کروں گا۔',en:'Call upon Me; I will respond to you.',ko:'나에게 기도하라, 내가 응답하리라.',src:{ur:'سورۃ غافر 40:60',en:'Surah Ghafir 40:60',ko:'수라 가피르 40:60',ar:'سورة غافر ٤٠:٦٠'}},
 {ar:'إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ',ur:'اعمال کا دارومدار نیتوں پر ہے۔',en:'Actions are but by intentions.',ko:'행위는 오직 의도에 따른다.',src:{ur:'صحیح البخاری 1',en:'Sahih al-Bukhari 1',ko:'사히 알부카리 1',ar:'صحيح البخاري ١'}},
 {ar:'إِنَّ اللَّهَ لَا يَنْظُرُ إِلَى صُوَرِكُمْ وَأَمْوَالِكُمْ وَلَٰكِنْ يَنْظُرُ إِلَى قُلُوبِكُمْ وَأَعْمَالِكُمْ',ur:'اللہ تمہاری صورتوں اور مال کو نہیں دیکھتا، بلکہ تمہارے دلوں اور اعمال کو دیکھتا ہے۔',en:'Allah does not look at your forms or wealth, but at your hearts and deeds.',ko:'알라는 너희의 모습이나 재물을 보지 않고 마음과 행위를 보신다.',src:{ur:'صحیح مسلم 2564',en:'Sahih Muslim 2564',ko:'사히 무슬림 2564',ar:'صحيح مسلم ٢٥٦٤'}},
 {ar:'لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ',ur:'اگر تم شکر کرو گے تو میں تمہیں اور زیادہ دوں گا۔',en:'If you are grateful, I will surely increase you.',ko:'감사하면 내가 너희에게 더하리라.',src:{ur:'سورۃ ابراہیم 14:7',en:'Surah Ibrahim 14:7',ko:'수라 이브라힘 14:7',ar:'سورة إبراهيم ١٤:٧'}}
];
function menuT(){
  if(selLang==='ar')return MENU_T.ar;
  if(isBaseLang())return MENU_T[lang];
  const u=uiPack();
  return Object.assign({},MENU_T.en,{quran:u.quran||'Quran',hadith:u.hadithBooks||u.hadith||'Hadith',duas:u.azkaarDuas||u.duas||'Duas',namaz:u.prayer||'Prayer',settings:u.settings||'Settings',search:(u.search||'Search the menu')+'…',noResult:u.noResults||MENU_T.en.noResult});
}
const menuClean=s=>String(s||'').replace(/^[^\p{L}\p{N}]+/u,'').trim();
function menuActive(v){
  if(v==='home')return view==='home'&&!current&&cat==='all';
  if(v==='quran')return current==='quran';
  if(v==='quranfull')return current==='quranfull';
  if(v==='hadith')return view==='home'&&!current&&cat==='booksG';
  if(v==='duas')return view==='home'&&!current&&cat==='mauqa';
  if(v==='history')return view==='home'&&!current&&cat==='historyG';
  if(v==='islamkya'||v==='kids'||v==='sawal'||v==='hajjumrah'||v==='bachonkahaniyan')return current===v;
  if(v==='ramadan')return view==='ramadan';
  if(v==='quranplan')return view==='quranplan';
  if(v==='names')return current==='names99';
  return view===v;
}
function menuGo(v){
  if(v==='home'){view='home';cat='all';home();}
  else if(v==='quran'){view='home';render('quran');}
  else if(v==='quranfull'){view='home';render('quranfull');}
  else if(v==='hadith'){view='home';cat='booksG';home();}
  else if(v==='duas'){view='home';cat='mauqa';home();}
  else if(v==='history'){view='home';cat='historyG';home();}
  else if(v==='fav')favView();
  else if(v==='tasbeeh')tasbeehView();
  else if(v==='prayer')prayerView();
  else if(v==='qibla')qiblaView();
  else if(v==='settings')settingsView();
  else if(v==='calendar')calendarView();
  else if(v==='names'){view='home';render('names99');}
  else if(v==='kids'){view='home';render('kids');}
  else if(v==='islamkya'){view='home';render('islamkya');}
  else if(v==='sawal'){view='home';render('sawal');}
  else if(v==='ramadan')ramadanView();
  else if(v==='quranplan')quranPlanView();
  else if(v==='namaztracker')openToolSafe('tracker');
  else if(v==='zakat')openToolSafe('zakat');
  else if(DATA[v]||v==='quranfull'){view='home';render(v);}
  else showLangToast(ft().loadingWait);
}
function buildDrawer(){
  const box=document.getElementById('drawerItems');if(!box)return;
  const M=menuT(),rtl=langInfo()[3]==='rtl',arrow=rtl?'‹':'›';
  /* header: logo, naam, roz ki ayat/hadeeth line */
  const dEl=document.getElementById('drawerDaily');
  if(dEl){
    let di=0;try{di=Math.abs(islamicDayIndex())%MENU_DAILY.length;}catch(e){}
    const d=MENU_DAILY[di],lk=selLang==='ar'?'ar':isBaseLang()?lang:'en';
    dEl.innerHTML='<span class="drawer-daily-ar" dir="rtl" lang="ar">'+esc(d.ar)+'</span><span class="drawer-daily-tr">'+esc(d[lk])+'</span><small class="drawer-daily-src">'+esc(d.src[lk]||d.src.en)+'</small>';
  }
  const db=document.getElementById('drawerBy');if(db)db.textContent=esc(t().by)+' '+ownerName();
  const inp=document.getElementById('drawerSearch');
  if(inp)inp.placeholder=M.search;
  /* haal hi mein dekha: aakhri folder (current wala nahi) */
  let recent=null;
  try{const rc=JSON.parse(localStorage.getItem('swz-recent')||'[]');recent=rc.find(k=>k&&k!==current&&(DATA[k]||k==='quranfull'))||null;
      if(!recent){const lf=localStorage.getItem('swz-last-folder');if(lf&&lf!==current&&(DATA[lf]||lf==='quranfull'))recent=lf;}}catch(e){}
  const favCount=(()=>{try{return favSet().size;}catch(e){return 0;}})();
  const item=(v,ic,tint,label,desc,badge)=>{
    const act=menuActive(v);
    return '<button class="drawer-item'+(act?' active':'')+'" data-v="'+esc(v)+'" style="--tint:'+tint+'"'+(act?' aria-current="page"':'')+'>'
      +'<span class="dicon">'+ic+'</span><span class="dtext"><span class="dlabel">'+esc(label)+(badge?' <span class="dbadge">'+esc(badge)+'</span>':'')+'</span>'
      +'<small class="ddesc">'+esc(desc||M.d[v]||MENU_T.en.d[v]||'')+'</small></span>'
      +'<span class="darrow">'+arrow+'</span></button>';
  };
  const sec=(title,items)=>'<div class="drawer-sec-wrap"><p class="drawer-sec">'+esc(title)+'</p>'+items.join('')+'</div>';
  const quick=[item('home','🏠','#e9f5ec',menuClean(L().menuHome))];
  if(recent)quick.push(item(recent,(DATA[recent]&&DATA[recent].icon)||'🕘','#fdf3d3',M.recent,(recent==='quranfull'?M.quranFull:menuClean(fTitle(recent)))));
  quick.push(item('fav','❤️','#fdecec',menuClean(L().menuFav),null,favCount?String(favCount):''));
  box.innerHTML=
    sec(M.quick,quick)+
    sec(M.quran,[item('quranfull','📖','#e9f5ec',isBaseLang()||selLang==='ar'?M.quranFull:menuClean(fTitle('quranfull'))),
                 item('quran','🌿','#eef7e6',isBaseLang()||selLang==='ar'?M.quranSurah:menuClean(L().menuQuran)),
                 item('quranplan','🗓️','#e9f5ec',menuClean(ft().planTitle),ft().planNote)])+
    sec(M.hadith,[item('hadith','📜','#fdf3d3',menuClean(L().menuHadith))])+
    sec(M.duas,[item('duas','🤲','#e9f5ec',menuClean(L().menuDuas)),
                item('tasbeeh','📿','#f3eafd',menuClean(L().menuTasbeeh))])+
    sec(M.namaz,[item('prayer','🕌','#e6f0fd',menuClean(L().menuPrayer)),
                 item('qibla','🧭','#e6f7f5',menuClean(L().menuQibla)),
                 item('ramadan','🌙','#eef2ff',ft().ramadan,ft().ramadanDesc),
                 item('namaztracker','✅','#e9f5ec',ft().namazTracker,ft().namazDesc),
                 item('zakat','🧮','#fff6da',ft().zakat,ft().zakatDesc)])+
    sec(M.learn,[item('islamkya','☪️','#e9f5ec',menuClean(L2().islamkya)),
                 item('history','🌙','#fdf3d3',menuClean(L().menuHistory)),
                 item('names','🌟','#fff6da',menuClean(L2().names)),
                 item('kids','🧒','#fdecec',menuClean(L2().kids)),
                 item('bachonkahaniyan','🎈','#fff7ed',ft().kidsStories,ft().kidsDesc),
                 item('hajjumrah','🕋','#f5f0e6',ft().hajj,ft().hajjDesc),
                 item('sawal','❓','#e6f0fd',menuClean(L2().sawal)),
                 item('calendar','📅','#eef7e6',menuClean(L2().calendar))])+
    sec(M.settings,[item('settings','⚙️','#eef1f4',menuClean(L().menuSettings))])+
    '<p class="drawer-noresult" hidden>'+esc(M.noResult)+'</p>'+
    '<div class="drawer-foot"><b>Sunnah With Zohaib</b><span>'+esc(ownerName())+' · '+hijriHTML(new Date())+'</span>'
    +'<span class="drawer-socials">'
    +'<a class="drawer-soc" href="https://whatsapp.com/channel/0029Vb9l0Yx002TA2sNWCg3t" target="_blank" rel="noopener" aria-label="WhatsApp Channel — Sunnah With Zohaib" title="WhatsApp Channel" style="background:#25d366"><svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z" fill="none" stroke="#fff" stroke-width="2"/><path d="M9 8.5c.5 2.5 4 6 6.5 6.5l1-1.5-2.5-1-1 .8c-.8-.5-1.7-1.4-2.2-2.2l.8-1-1-2.5z" fill="#fff"/></svg></a>'
    +'<a class="drawer-soc" href="https://www.youtube.com/@SunnahWithZohaib" target="_blank" rel="noopener" aria-label="YouTube — @SunnahWithZohaib" title="YouTube — @SunnahWithZohaib" style="background:#ff0000"><svg viewBox="0 0 24 24"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.5 12 4.5 12 4.5s-7 0-8.9.6A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.6 8.9.6 8.9.6s7 0 8.9-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 23.5 12 31 31 0 0 0 23 7.2zM9.8 15.5v-7l6 3.5z" fill="#fff"/></svg></a>'
    +'</span>'
    +'<small class="drawer-src" dir="ltr">Content from <a href="https://islamhouse.com" target="_blank" rel="noopener">IslamHouse.com</a>, <a href="https://quranenc.com" target="_blank" rel="noopener">QuranEnc.com</a> and <a href="https://hadeethenc.com" target="_blank" rel="noopener">HadeethEnc.com</a></small></div>';
  box.querySelectorAll('.drawer-item').forEach(b=>b.onclick=()=>{
    if(window.__swzSwipeAt&&Date.now()-window.__swzSwipeAt<400)return; /* swipe se band, click na lage */
    const v=b.dataset.v;
    closeDrawer(true); /* item chuna: history saaf kar ke seedha wahan jao */
    menuGo(v);
  });
  if(inp&&!inp._bound){
    inp._bound=true;
    inp.addEventListener('input',()=>{
      const q=inp.value.trim().toLowerCase();let any=false;
      box.querySelectorAll('.drawer-sec-wrap').forEach(w=>{
        let vis=false;
        w.querySelectorAll('.drawer-item').forEach(b=>{
          const hit=!q||b.textContent.toLowerCase().includes(q);
          b.style.display=hit?'':'none';if(hit)vis=true;
        });
        const h=w.querySelector('.drawer-sec');
        if(h&&q&&h.textContent.toLowerCase().includes(q)){w.querySelectorAll('.drawer-item').forEach(b=>b.style.display='');vis=true;}
        w.style.display=vis?'':'none';if(vis)any=true;
      });
      const nr=box.querySelector('.drawer-noresult');if(nr)nr.hidden=any;
    });
  }
  if(inp&&inp.value)inp.dispatchEvent(new Event('input'));
}
function hideDrawer(){
  const d=document.getElementById('drawer');if(d)d.classList.remove('open');
  const o=document.getElementById('drawerOverlay');if(o)o.hidden=true;
  document.body.classList.remove('drawer-open');
  window.__swzDrawerOpen=false;
}
function openDrawer(){
  const d=document.getElementById('drawer');if(!d||d.classList.contains('open'))return;
  buildDrawer(); /* active state + recent hamesha taza */
  d.classList.add('open');
  document.getElementById('drawerOverlay').hidden=false;
  document.body.classList.add('drawer-open');
  window.__swzDrawerOpen=true;
  /* back dabane se menu band ho, app se bahar na jaye */
  try{if(!history.state||history.state.swz!=='drawer')history.pushState({swz:'drawer'},'',location.href);}catch(e){}
  const inp=document.getElementById('drawerSearch');if(inp)inp.value='';
  d.scrollTop=0;
}
function closeDrawer(silent){
  const d=document.getElementById('drawer');
  if(!d||!d.classList.contains('open')){hideDrawer();return;}
  hideDrawer();
  try{
    if(history.state&&history.state.swz==='drawer'){
      if(silent)history.replaceState({swz:'base'},'',location.pathname+location.search);
      else{window.__swzDrawerClosing=true;history.back();}
    }
  }catch(e){window.__swzDrawerClosing=false;}
}
/* Duplicate footer/mailing kabhi na ho: sirf pehla rakho */
document.querySelectorAll('footer').forEach((f,i)=>{if(i>0)f.remove();});
document.querySelectorAll('#mailingSection').forEach((f,i)=>{if(i>0)f.remove();});
window.addEventListener('load',()=>window.scrollTo(0,window.scrollY));
document.getElementById('menuBtn').onclick=openDrawer;
document.getElementById('drawerClose').onclick=()=>closeDrawer();
document.getElementById('drawerOverlay').onclick=()=>closeDrawer();
/* v85 menu: swipe se band (RTL mein daayein, LTR mein baayein), Escape se band */
(function(){
  const d=document.getElementById('drawer');if(!d)return;
  let sx=0,sy=0,tracking=false;
  d.addEventListener('touchstart',e=>{const t=e.touches[0];sx=t.clientX;sy=t.clientY;tracking=true;},{passive:true});
  d.addEventListener('touchend',e=>{
    if(!tracking)return;tracking=false;
    const t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;
    const rtl=document.documentElement.dir==='rtl';
    if(Math.abs(dx)>64&&Math.abs(dx)>Math.abs(dy)*1.6&&(rtl?dx>0:dx<0)){window.__swzSwipeAt=Date.now();closeDrawer();}
  },{passive:true});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&d.classList.contains('open'))closeDrawer();});
})();

/* ===== 2026-12-25: groups, Aaj ka Din, Hijri, grade, sharah, calendar,
   Ramadan mode, kids/99Names/IslamKya (extra-data.js), share image,
   last-read, bottom nav. Malik approved all analysis recommendations.
   Hijri: islamic-civil calendar so 25 Dec 2026 = 15 Rajab 1448,
   as Malik confirmed. Offset adjustable in Settings. ===== */
if(typeof EXTRA_F!=='undefined')Object.assign(F,EXTRA_F);
const GROUPS=[
 {id:'islamG',icon:'☪️',folders:['islamkya'],
  ur:['اسلام کیا ہے؟','غیر مسلم اور نئے سیکھنے والوں کے لیے اسلام کا سادہ تعارف'],
  en:['What is Islam?','A simple introduction to Islam for non-Muslims and new learners'],
  ko:['이슬람이란 무엇인가요?','비무슬림과 처음 배우는 분들을 위한 쉬운 이슬람 소개']},
 {id:'roz',icon:'🌅',folders:['subah','sham','namaz','tasbeeh','darood','names99','sawal','masailroz'],
  ur:['روز کا ساتھی','صبح شام کے اذکار، نماز، تسبیح اور روزمرہ رہنمائی'],
  en:['Daily Companion','Morning/evening azkaar, prayer, tasbeeh and daily guidance'],
  ko:['일상의 동반자','아침·저녁 아즈카르, 예배, 타스비와 일상 안내']},
 {id:'quranG',icon:'📖',folders:['quranfull','quran'],
  ur:['قرآن','فضیلت والی سورتیں مکمل، تلاوت اور تعارف کے ساتھ'],
  en:['Quran','Complete virtuous surahs with recitation and introductions'],
  ko:['꾸란','덕목 있는 수라 전문, 낭송과 소개 포함']},
 {id:'booksG',icon:'📜',folders:['bukhari','muslim','abudawud','tirmizi','nasai','ibnmajah','muwatta','musnadahmad','ibnhibban','mustadrak','mishkat','mishkat2','hisnehaseen','kitabuddua','amalyaum','adhkar'],
  ur:['حدیث کی کتابیں','مستند دعائیں حوالے اور درجے کے ساتھ'],
  en:['Hadith Books','Authentic duas with references and grades'],
  ko:['하디스 책','출처와 등급이 있는 정통 두아']},
 {id:'mauqa',icon:'🤲',folders:['munajat','rozmarra','hifazat','rizq','ramadan','kids','duasmauqa','hajjumrah','bachonkahaniyan'],
  ur:['دعائیں موقع کے حساب سے','سفر، کھانا، گھر، بیماری، رزق اور بچوں کے لیے'],
  en:['Duas by Occasion','Travel, food, home, illness, rizq and for children'],
  ko:['상황별 두아','여행, 식사, 집, 질병, 생계와 어린이를 위해']},
 {id:'historyG',icon:'🕌',folders:['seerat','anbiya','ghazwaat','islamic-history','seerattimeline','sahaba','nasab','sahabaSilsila','tabieen','imam','muhaddiseen'],
  ur:['سیرت اور تاریخ','نبی ﷺ، انبیا، غزوات اور اسلامی تاریخ'],
  en:['Seerah & History','The Prophet ﷺ, prophets, battles and Islamic history'],
  ko:['시라와 역사','예언자 ﷺ, 예언자들, 전투와 이슬람 역사']}
];
function groupLabel(g){
  if(selLang==='ar'&&GROUP_AR[g.id])return GROUP_AR[g.id];
  if(isBaseLang())return g[lang];
  const u=uiPack(),map={islamG:u.whatIslam,roz:u.dailyCompanion,quranG:u.quran,booksG:u.hadithBooks,mauqa:u.duasOccasion,historyG:u.seerahHistory};
  return [map[g.id]||g.en[0],g.en[1]];
}
const GRADE={
 bukhari:{ur:'صحیح — صحیح البخاری',en:'Sahih — Sahih al-Bukhari',ko:'사히 — 사히 알부카리'},
 muslim:{ur:'صحیح — صحیح مسلم',en:'Sahih — Sahih Muslim',ko:'사히 — 사히 무슬림'},
 ibnhibban:{ur:'صحیح — صحیح ابن حبان',en:'Sahih — Sahih Ibn Hibban',ko:'사히 — 사히 이븐 힙반'},
 mustadrak:{ur:'صحیح (حاکم کے نزدیک) — مستدرک الحاکم',en:'Sahih (per al-Hakim) — Mustadrak al-Hakim',ko:'사히 (알하킴 판정) — 무스타드라크'},
 abudawud:{ur:'منتخب مستند — سنن ابی داؤد، حوالہ فضیلت میں',en:'Selected authentic — Sunan Abi Dawud, reference below',ko:'선별 정통 — 수난 아비 다우드, 출처 아래'},
 tirmizi:{ur:'منتخب مستند — جامع الترمذی، حوالہ فضیلت میں',en:'Selected authentic — Jami at-Tirmidhi, reference below',ko:'선별 정통 — 자미 앗티르미디, 출처 아래'},
 nasai:{ur:'منتخب مستند — سنن النسائی، حوالہ فضیلت میں',en:'Selected authentic — Sunan an-Nasai, reference below',ko:'선별 정통 — 수난 안나사이, 출처 아래'},
 ibnmajah:{ur:'منتخب مستند — سنن ابن ماجہ، حوالہ فضیلت میں',en:'Selected authentic — Sunan Ibn Majah, reference below',ko:'선별 정통 — 수난 이븐 마자, 출처 아래'},
 muwatta:{ur:'منتخب مستند — موطا امام مالک',en:'Selected authentic — Muwatta Imam Malik',ko:'선별 정통 — 무왓타 이맘 말릭'},
 musnadahmad:{ur:'منتخب مستند — مسند احمد',en:'Selected authentic — Musnad Ahmad',ko:'선별 정통 — 무스나드 아흐마드'},
 mishkat:{ur:'منتخب مستند — مشکاۃ المصابیح',en:'Selected authentic — Mishkat al-Masabih',ko:'선별 정통 — 미슈카트 알마사비흐'},
 mishkat2:{ur:'منتخب مستند — مشکاۃ المصابیح',en:'Selected authentic — Mishkat al-Masabih',ko:'선별 정통 — 미슈카트 알마사비흐'},
 hisnehaseen:{ur:'منتخب مستند — حصنِ حصین (ابن الجزری)',en:'Selected authentic — Hisn-e-Haseen (Ibn al-Jazari)',ko:'선별 정통 — 히스네 하신'},
 kitabuddua:{ur:'منتخب مستند — کتاب الدعاء (طبرانی)',en:'Selected authentic — Kitab ad-Dua (Tabarani)',ko:'선별 정통 — 키탑 앗두아'},
 amalyaum:{ur:'منتخب مستند — عمل الیوم واللیلہ',en:'Selected authentic — Amal al-Yaum wal-Laylah',ko:'선별 정통 — 아말 알야움 왈라일라'},
 adhkar:{ur:'منتخب مستند — الاذکار (نووی)',en:'Selected authentic — Al-Adhkar (Nawawi)',ko:'선별 정통 — 알아즈카르'}
};
const AMAL=[
 {ur:'آج اس دعا کو سمجھ کر ایک مرتبہ ضرور پڑھیں اور اس پر عمل کی نیت کریں۔',en:'Today read this dua once with understanding and intend to act on it.',ko:'오늘 이 두아를 이해하며 한 번 읽고 실천을 다짐하세요.'},
 {ur:'آج یہ دعا کسی اپنے کو بھی سکھائیں، سکھانے کا ثواب بھی ملے گا۔',en:'Today teach this dua to someone — you will share in its reward.',ko:'오늘 이 두아를 누군가에게 가르쳐 주세요. 보상도 함께 받습니다.'},
 {ur:'آج نماز کے بعد یہ دعا خاص طور پر مانگیں۔',en:'Today ask with this dua especially after prayer.',ko:'오늘 예배 후 이 두아로 특별히 기도하세요.'},
 {ur:'آج اس دعا کے الفاظ یاد کرنے کی کوشش کریں۔',en:'Today try to memorize the words of this dua.',ko:'오늘 이 두아의 문구를 외워 보세요.'}];
const SHARAH={ur:'شرح: یہ دعا نبی ﷺ کی سکھائی ہوئی ہے، اس کے الفاظ میں اللہ کی بڑائی، اس پر بھروسا اور آخرت کی فکر جمع ہے۔ ترجمہ غور سے پڑھیں تو دل حاضر ہو جاتا ہے۔',
 en:'Explanation: This dua was taught by the Prophet ﷺ. Its words gather Allah’s greatness, trust in Him and concern for the Hereafter. Reading the translation with attention brings the heart present.',
 ko:'설명: 이 두아는 예언자 ﷺ께서 가르쳐 주신 것입니다. 그 문구에는 알라의 위대함, 그분에 대한 신뢰, 내세에 대한 염려가 담겨 있습니다.'};
const LX2={
 ur:{salaam:'السلام علیکم ورحمۃ اللہ',today:'آج کا دن',next:'اگلی نماز',left:'باقی',readMorning:'🌅 صبح کے اذکار پڑھیں',readEvening:'🌇 شام کے اذکار پڑھیں',readNight:'🌙 سونے سے پہلے کی دعائیں',continueReading:'▶ جہاں چھوڑا تھا وہاں سے پڑھیں',grade:'درجہ:',amal:'آج کا عمل:',saveImg:'⬇ تصویر محفوظ کریں',savedImg:'✓ تصویر محفوظ ہو گئی',shareImg:'↗ تصویر شیئر کریں',calendar:'📅 ہجری کیلنڈر',ramadanMode:'🌙 رمضان موڈ',sehri:'سحری (فجر)',iftar:'افطار (مغرب)',hijriOffset:'ہجری تاریخ کی درستگی (دن)',important:'اہم اسلامی تاریخیں',daysLeft:'دن باقی',surahIntro:'سورۃ کا تعارف:',progress:'پڑھنے کی پیش رفت',doneItems:'مکمل دعائیں',navHome:'ہوم',navQuran:'قرآن',navHadith:'حدیث',navDuas:'دعائیں',navPrayer:'نماز',navMenu:'مینو',names:'🌟 اللہ کے 99 نام',kids:'🧒 بچوں کے لیے',islamkya:'☪️ اسلام کیا ہے',sawal:'❓ روز کے سوال'},
 en:{salaam:'Assalamu alaikum wa rahmatullah',today:'Today',next:'Next prayer',left:'left',readMorning:'🌅 Read Morning Azkaar',readEvening:'🌇 Read Evening Azkaar',readNight:'🌙 Duas Before Sleeping',continueReading:'▶ Continue where you left off',grade:'Grade:',amal:'Today’s action:',saveImg:'⬇ Save Pic',savedImg:'✓ Pic Saved',shareImg:'↗ Share Pic',calendar:'📅 Hijri Calendar',ramadanMode:'🌙 Ramadan Mode',sehri:'Sehri (Fajr)',iftar:'Iftar (Maghrib)',hijriOffset:'Hijri date adjustment (days)',important:'Important Islamic Dates',daysLeft:'days left',surahIntro:'About this surah:',progress:'Reading progress',doneItems:'duas completed',navHome:'Home',navQuran:'Quran',navHadith:'Hadith',navDuas:'Duas',navPrayer:'Prayer',navMenu:'Menu',names:'🌟 99 Names of Allah',kids:'🧒 For Children',islamkya:'☪️ What is Islam',sawal:'❓ Daily Questions'},
 ko:{salaam:'앗살라무 알라이쿰 와 라흐마툴라',today:'오늘',next:'다음 예배',left:'남음',readMorning:'🌅 아침 아즈카르 읽기',readEvening:'🌇 저녁 아즈카르 읽기',readNight:'🌙 자기 전 두아',continueReading:'▶ 읽던 곳부터 계속',grade:'등급:',amal:'오늘의 실천:',saveImg:'⬇ 이미지 저장',savedImg:'✓ 저장됨',shareImg:'↗ 이미지 공유',calendar:'📅 히즈리 달력',ramadanMode:'🌙 라마단 모드',sehri:'세흐리 (파즈르)',iftar:'이프타르 (마그립)',hijriOffset:'히즈리 날짜 조정 (일)',important:'중요한 이슬람 날짜',daysLeft:'일 남음',surahIntro:'이 수라 소개:',progress:'읽기 진행',doneItems:'완료한 두아',navHome:'홈',navQuran:'꾸란',navHadith:'하디스',navDuas:'두아',navPrayer:'예배',navMenu:'메뉴',names:'🌟 알라의 99가지 이름',kids:'🧒 어린이를 위해',islamkya:'☪️ 이슬람이란',sawal:'❓ 일상 질문'}
};
let _l2Cache=null;
const L2=()=>{if(isBaseLang())return LX2[lang];if(_l2Cache)return _l2Cache;const u=uiPack();_l2Cache=Object.assign({},LX2.en,{today:u.today||'Today',next:u.nextPrayer||'Next prayer',readMorning:u.morning||LX2.en.readMorning,readEvening:u.evening||LX2.en.readEvening,readNight:u.night||LX2.en.readNight,continueReading:u.continueReading||LX2.en.continueReading,grade:(u.grade||'Grade')+':',amal:(u.amal||'Today action')+':',saveImg:'⬇ '+(u.savePic||'Save Pic'),shareImg:'↗ '+(u.sharePic||'Share Pic'),calendar:'📅 '+(u.calendar||'Hijri Calendar'),important:u.importantDates||LX2.en.important,navHome:u.home||'Home',navQuran:u.quran||'Quran',navHadith:u.hadith||'Hadith',navDuas:u.duas||'Duas',navPrayer:u.prayer||'Prayer',navMenu:u.menu||'Menu',names:'🌟 '+(u.names99||'99 Names of Allah'),kids:'🧒 '+(u.kids||'For Children'),islamkya:'☪️ '+(u.whatIslam||'What is Islam'),sawal:'❓ '+(u.dailyQuestions||'Daily Questions')});return _l2Cache;};
const HIJRI_MONTHS={
 ur:['محرم','صفر','ربیع الاول','ربیع الثانی','جمادی الاول','جمادی الثانی','رجب','شعبان','رمضان','شوال','ذوالقعدہ','ذوالحجہ'],
 en:['Muharram','Safar','Rabi al-Awwal','Rabi ath-Thani','Jumada al-Ula','Jumada ath-Thaniyah','Rajab','Sha‘ban','Ramadan','Shawwal','Dhul-Qa‘dah','Dhul-Hijjah'],
 ko:['무하람','사파르','라비 알 아왈','라비 앗 사니','주마다 알 울라','주마다 앗 사니야','라잡','샤반','라마단','샤왈','둘까다','둘힛자']};
function placeNowParts(now){
  const p=getPlace();
  try{
    const parts=new Intl.DateTimeFormat('en-GB',{timeZone:p.tz||undefined,year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',second:'numeric',hour12:false}).formatToParts(now);
    const g=t=>+parts.find(x=>x.type===t).value;
    return {place:p,year:g('year'),month:g('month'),day:g('day'),hour:(g('hour')%24)+g('minute')/60+g('second')/3600};
  }catch(e){return {place:p,year:now.getFullYear(),month:now.getMonth()+1,day:now.getDate(),hour:now.getHours()+now.getMinutes()/60+now.getSeconds()/3600};}
}
function maghribPassed(now){
  try{
    const pn=placeNowParts(now),p=pn.place,method=localStorage.getItem('swz-method')||'Karachi',asr=+localStorage.getItem('swz-asr')||2;
    const placeDate=new Date(pn.year,pn.month-1,pn.day,12);
    const times=SWZ.prayerTimes(placeDate,p.lat,p.lng,tzOffset(p.tz,now),{method,asr});
    return pn.hour>=times.maghrib;
  }catch(e){return now.getHours()>=18;}
}
function islamicDayIndex(){
  const now=new Date(),pn=placeNowParts(now);
  const base=Math.floor(Date.UTC(pn.year,pn.month-1,pn.day)/864e5);
  return base+(maghribPassed(now)?1:0);
}
function hijriParts(date){
  const off=+localStorage.getItem('swz-hijri-offset')||0;
  const now=new Date();
  /* Malik rule: Hijri date rozana usi jagah ke Maghrib par badle jahan
     user hai (Pakistan/America/Korea apna apna Maghrib). Aaj ki date
     place ke timezone se lo, device date se nahi; Maghrib guzar jaye
     to agla Islami din. UTC noon rakho taake timezone shift na ho. */
  let y,m,dd,extra=off;
  const isToday=Math.abs(date.getTime()-now.getTime())<36e5*12;
  if(isToday){
    const pn=placeNowParts(now);y=pn.year;m=pn.month;dd=pn.day;
    if(maghribPassed(now))extra+=1;
  }else{y=date.getFullYear();m=date.getMonth()+1;dd=date.getDate();}
  const d=new Date(Date.UTC(y,m-1,dd,12)+extra*864e5);
  try{
    const parts=new Intl.DateTimeFormat('en-u-ca-islamic-civil',{day:'numeric',month:'numeric',year:'numeric'}).formatToParts(d);
    const get=t=>+parts.find(p=>p.type===t).value;
    return {day:get('day'),month:get('month'),year:get('year')};
  }catch(e){return {day:15,month:7,year:1448};}
}
function hijriText(date){
  const h=hijriParts(date||new Date());
  if(lang==='ur')return h.day+' '+HIJRI_MONTHS.ur[h.month-1]+' '+h.year+' ہجری';
  if(lang==='ko')return '히즈라 '+h.year+'년 '+HIJRI_MONTHS.ko[h.month-1]+'월 '+h.day+'일';
  return h.day+' '+HIJRI_MONTHS.en[h.month-1]+' '+h.year+' AH';
}
/* Bidi-safe Hijri: har number <bdi> mein band, taake RTL mein 15 right side
   par saaf pehle aaye aur pura "15 رجب 1448 ہجری" seedha parha jaye, ulta nahi. */
function hijriHTML(date){
  const h=hijriParts(date||new Date());
  if(lang==='ur')return '<span dir="rtl"><bdi dir="ltr">'+h.day+'</bdi> '+HIJRI_MONTHS.ur[h.month-1]+' <bdi dir="ltr">'+h.year+'</bdi> ہجری</span>';
  if(lang==='ko')return '<span dir="ltr">히즈라 <bdi dir="ltr">'+h.year+'</bdi>년 '+HIJRI_MONTHS.ko[h.month-1]+'월 <bdi dir="ltr">'+h.day+'</bdi>일</span>';
  return '<span dir="ltr"><bdi dir="ltr">'+h.day+'</bdi> '+HIJRI_MONTHS.en[h.month-1]+' <bdi dir="ltr">'+h.year+'</bdi> AH</span>';
}
/* Gregorian line bhi bidi-safe: Urdu mein جمعہ، 25 دسمبر 2026 right se seedha */
function gregHTML(now){
  const loc=lang==='ur'?'ur-PK':lang==='ko'?'ko-KR':'en-GB';
  const parts=new Intl.DateTimeFormat(loc,{weekday:'long',day:'numeric',month:'long',year:'numeric'}).formatToParts(now);
  const get=t=>{const x=parts.find(p=>p.type===t);return x?x.value:'';};
  if(lang==='ur')return '<span dir="rtl">'+esc(get('weekday'))+'، <bdi dir="ltr">'+esc(get('day'))+'</bdi> '+esc(get('month'))+' <bdi dir="ltr">'+esc(get('year'))+'</bdi></span>';
  if(lang==='ko')return '<span dir="ltr"><bdi dir="ltr">'+esc(get('year'))+'</bdi>년 '+esc(get('month'))+' <bdi dir="ltr">'+esc(get('day'))+'</bdi>일 '+esc(get('weekday'))+'</span>';
  return '<span dir="ltr">'+esc(get('weekday'))+', <bdi dir="ltr">'+esc(get('day'))+'</bdi> '+esc(get('month'))+' <bdi dir="ltr">'+esc(get('year'))+'</bdi></span>';
}
function nextPrayerInfo(){
  const p=getPlace(),now=new Date();
  const method=localStorage.getItem('swz-method')||'Karachi';
  const asr=+localStorage.getItem('swz-asr')||2;
  const times=SWZ.prayerTimes(now,p.lat,p.lng,tzOffset(p.tz,now),{method,asr});
  const order=['fajr','dhuhr','asr','maghrib','isha'];
  const nowH=now.getHours()+now.getMinutes()/60+now.getSeconds()/3600;
  let next=order.find(k=>times[k]>nowH),nextDay=false;
  if(!next){next='fajr';nextDay=true;}
  const diffH=(nextDay?times[next]+24:times[next])-nowH;
  return {next,time:times[next],dh:Math.floor(diffH),dm:Math.floor((diffH%1)*60),times,place:p};
}
function isRamadan(){
  if(localStorage.getItem('swz-ramadan')==='1')return true;
  return hijriParts(new Date()).month===9;
}

/* ===== Sir 2026-12-29: homepage dashboard (screenshot jaisa, apne
   cream/sabz/sunehray rangon mein) — naam top par waisa hi, ayat
   namaz card ke neeche apne card mein, har language mein labels.
   Jo language select ho dashboard usi mein; tarjuma na ho to
   English fallback saaf. ===== */
const DASH_T={
 ur:{next:'اگلی نماز',in:'باقی',features:'خصوصیات',continue:'تلاوت جاری رکھیں',resume:'جاری رکھیں',beautiful:'خوبصورت دعا',surah:'سورۃ',ayah:'آیت',juz:'پارہ',
   prayers:{fajr:'فجر',dhuhr:'ظہر',asr:'عصر',maghrib:'مغرب',isha:'عشاء'},
   feat:{qibla:'قبلہ',duas:'دعائیں',tasbeeh:'تسبیح',hadith:'حدیث',ramadan:'رمضان',quran:'قرآن',zakat:'زکوٰۃ',calendar:'کیلنڈر'}},
 en:{next:'Next',in:'in',features:'Your Features',continue:'Continue Reading',resume:'Resume',beautiful:'A Beautiful Dua',surah:'Surah',ayah:'Ayah',juz:'Juz',
   prayers:{fajr:'Fajr',dhuhr:'Dhuhr',asr:'Asr',maghrib:'Maghrib',isha:'Isha'},
   feat:{qibla:'Qibla',duas:'Duas',tasbeeh:'Tasbeeh',hadith:'Hadith',ramadan:'Ramadan',quran:'Quran',zakat:'Zakat',calendar:'Calendar'}},
 ko:{next:'다음 예배',in:'후',features:'내 기능',continue:'이어서 읽기',resume:'계속하기',beautiful:'아름다운 두아',surah:'수라',ayah:'아야',juz:'주즈',
   prayers:{fajr:'파즈르',dhuhr:'주흐르',asr:'아스르',maghrib:'마그립',isha:'이샤'},
   feat:{qibla:'키블라',duas:'두아',tasbeeh:'타스비',hadith:'하디스',ramadan:'라마단',quran:'꾸란',zakat:'자카트',calendar:'달력'}},
 ar:{next:'الصلاة القادمة',in:'متبقٍ',features:'الميزات',continue:'متابعة القراءة',resume:'استئناف',beautiful:'دعاء جميل',surah:'سورة',ayah:'الآية',juz:'الجزء',
   prayers:{fajr:'الفجر',dhuhr:'الظهر',asr:'العصر',maghrib:'المغرب',isha:'العشاء'},
   feat:{qibla:'القبلة',duas:'الأدعية',tasbeeh:'التسبيح',hadith:'الحديث',ramadan:'رمضان',quran:'القرآن',zakat:'الزكاة',calendar:'التقويم'}}
};
function dashT(){
  if(DASH_T[selLang])return DASH_T[selLang];
  const u=uiPack();
  return {next:u.nextPrayer||'Next',in:'in',features:u.tools||'Your Features',
    continue:u.continueReading||'Continue Reading',resume:'Resume',
    beautiful:'A Beautiful Dua',surah:'Surah',ayah:u.ayat||'Ayah',juz:u.para||'Juz',
    prayers:DASH_T.en.prayers,
    feat:{qibla:u.qibla||'Qibla',duas:u.duas||'Duas',tasbeeh:u.tasbeeh||'Tasbeeh',
      hadith:u.hadith||'Hadith',ramadan:u.ramadanCalendar||'Ramadan',
      quran:u.quran||'Quran',zakat:'Zakat',calendar:u.calendar||'Calendar'}};
}
function dashHeader(on){try{document.body.classList.toggle('dash-home',!!on);}catch(e){}}
function dashHijriHTML(now){
  if(isBaseLang())return hijriHTML(now);
  try{
    const pn=placeNowParts(now);
    const off=+localStorage.getItem('swz-hijri-offset')||0;
    const extra=off+(maghribPassed(now)?1:0);
    const d=new Date(Date.UTC(pn.year,pn.month-1,pn.day,12)+extra*864e5);
    return '<span>'+esc(new Intl.DateTimeFormat(selLang+'-u-ca-islamic-civil',{day:'numeric',month:'long',year:'numeric'}).format(d))+'</span>';
  }catch(e){return hijriHTML(now);}
}
function dashGregHTML(now){
  if(isBaseLang())return gregHTML(now);
  try{return '<span>'+esc(new Intl.DateTimeFormat(selLang,{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(now))+'</span>';}
  catch(e){return gregHTML(now);}
}
const DASH_MOSQUE=`<img src="data:image/jpeg;base64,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" alt="" aria-hidden="true" loading="eager">`;
function dashboardHTML(){
  const now=new Date(),np=nextPrayerInfo(),d=dashT(),h=now.getHours();
  const azkaar=h<12?['subah',L2().readMorning]:h<19?['sham',L2().readEvening]:['rozmarra',L2().readNight];
  const done=JSON.parse(localStorage.getItem('swz-done')||'[]').length;
  let ram='';
  if(isRamadan()){
    ram=`<div class="ramadan-banner">🌙 <b>${L2().ramadanMode}</b> · ${L2().sehri}: <b><bdi dir="ltr">${SWZ.formatTime(np.times.fajr)}</bdi></b> · ${L2().iftar}: <b><bdi dir="ltr">${SWZ.formatTime(np.times.maghrib)}</bdi></b>
    <button class="act" data-go="ramadan">${esc(fTitle('ramadan'))}</button></div>`;
  }
  const order=['fajr','dhuhr','asr','maghrib','isha'];
  const remain=selLang==='ur'
    ? `<bdi dir="ltr">${np.dh}h ${np.dm}m</bdi> ${d.in}`
    : `${d.in} <bdi dir="ltr">${np.dh}h ${np.dm}m</bdi>`;
  /* Continue Reading: jahan Quran chhora tha */
  let last=null;try{last=JSON.parse(localStorage.getItem('swz-quran-last')||'null');}catch(e){}
  const ls=last&&isFinite(last.s)?Math.min(113,Math.max(0,last.s)):0;
  const la=last&&isFinite(last.a)?Math.max(0,last.a):0;
  let surahName=d.surah+' '+(ls+1),pct=0;
  if(typeof SURAH_NAMES!=='undefined'&&SURAH_NAMES[ls]){
    const sn=SURAH_NAMES[ls];
    surahName=(selLang==='ur'||selLang==='ar')?d.surah+' '+sn[0]:(selLang==='ko'?sn[2]:sn[1]);
    let before=0;for(let i=0;i<ls;i++)before+=SURAH_NAMES[i][3];
    pct=Math.min(100,Math.round((before+la+1)/6236*100));
  }
  let juz=1;
  if(typeof PARA_START!=='undefined')PARA_START.forEach((st,i)=>{if(ls+1>st[0]||(ls+1===st[0]&&la+1>=st[1]))juz=i+1;});
  const circ=2*Math.PI*30;
  /* Beautiful Dua: roz ki dua munajaat se, hawala folder mein */
  let duaTitle='',duaAr='',duaTr='',duaSrc='';
  try{
    const items=(DATA.munajat&&DATA.munajat.items)||[];
    if(items.length){
      const idx=islamicDayIndex()%items.length,it=items[idx];
      duaTitle=locTitle('munajat:'+idx,it)||'';
      duaAr=it.full||it.a||'';
      duaTr=locText('munajat:'+idx,it)||'';
      duaSrc=locImp('munajat:'+idx,it)||'';
    }
  }catch(e){}
  const feats=[
    ['qibla','🧭',d.feat.qibla],['duas','🤲',d.feat.duas],['tasbeeh','📿',d.feat.tasbeeh],
    ['hadith','📜',d.feat.hadith],['ramadan','🌙',d.feat.ramadan],['quran','📖',d.feat.quran],
    ['zakat','🧮',d.feat.zakat],['calendar','📅',d.feat.calendar]];
  return `<section class="dash">
  <div class="dash-prayer" data-dash="prayer" role="button" tabindex="0">
    <div class="dash-prayer-main">
      <p class="dash-salaam">${esc(L2().salaam)}</p>
      <p class="dash-hijri">📅 ${dashHijriHTML(now)}</p>
      <p class="dash-next-label">${esc(d.next)}</p>
      <p class="dash-next-name">${esc(d.prayers[np.next])}</p>
      <p class="dash-next-time"><bdi dir="ltr">${SWZ.formatTime(np.time)}</bdi></p>
      <p class="dash-remain">🕐 ${remain}</p>
      <p class="dash-place">${dashGregHTML(now)} · 📍 <bdi dir="ltr">${esc(np.place.name)}</bdi></p>
    </div>
    <div class="dash-mosque">${DASH_MOSQUE}</div>
    <div class="dash-times">${order.map(k=>`<div class="dash-time ${k===np.next?'next':''}"><span>${esc(d.prayers[k])}</span><b><bdi dir="ltr">${SWZ.formatTime(np.times[k])}</bdi></b></div>`).join('')}</div>
  </div>
  ${ram}
  <div class="dash-ayat">
    <p class="dash-ayat-ar" dir="rtl" lang="ar">اَلَا بِذِكْرِ اللّٰهِ تَطْمَئِنُّ الْقُلُوْبُ</p>
    <p class="dash-ayat-tr">${esc(t().tag)}</p>
  </div>
  <div class="dash-azkaar"><button class="aaj-main" data-go="${azkaar[0]}">${azkaar[1]}</button>
  ${done?`<p class="progress-line">📈 ${L2().progress}: <b><bdi dir="ltr">${done}</bdi></b> ${L2().doneItems}</p>`:''}</div>
  <div class="dash-feat-head"><h3>${esc(d.features)}</h3></div>
  <div class="dash-feats">${feats.map(f=>`<button class="dash-feat" data-dash="${f[0]}"><span class="dash-feat-icon">${f[1]}</span><span class="dash-feat-label">${esc(f[2])}</span></button>`).join('')}</div>
  <button class="dash-continue" data-dash="continue">
    <span class="dash-ring"><svg viewBox="0 0 72 72"><circle cx="36" cy="36" r="30" class="dash-ring-bg"/><circle cx="36" cy="36" r="30" class="dash-ring-fg" stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${(circ*(1-pct/100)).toFixed(1)}"/></svg><b><bdi dir="ltr">${pct}%</bdi></b></span>
    <span class="dash-continue-text"><small>${esc(d.continue)}</small><b>${esc(surahName)}</b><span>${esc(d.ayah)} <bdi dir="ltr">${la+1}</bdi> · ${esc(d.juz)} <bdi dir="ltr">${juz}</bdi></span><span class="dash-resume">📖 ${esc(d.resume)}</span></span>
    <span class="dash-quran-icon" aria-hidden="true">📖</span>
  </button>
  <article class="dash-dua" data-dash="beautiful" role="button" tabindex="0">
    <span class="dash-dua-icon" aria-hidden="true">🤲</span>
    <span class="dash-dua-text"><b>${esc(d.beautiful)}</b>${duaTitle?`<span class="dash-dua-title">${esc(duaTitle)}</span>`:''}${duaAr?`<span class="dash-dua-ar" dir="rtl" lang="ar">${esc(duaAr)}</span>`:''}${duaTr?`<span class="dash-dua-tr">${esc(duaTr)}</span>`:''}${duaSrc?`<span class="dash-dua-src">${esc(duaSrc)}</span>`:''}</span>
    <span class="dash-dua-heart" aria-hidden="true">♡</span>
  </article>
  </section>`;
}
function bindDashboard(root){
  root.querySelectorAll('[data-dash]').forEach(el=>{
    const go=()=>{
      const v=el.dataset.dash;
      if(v==='prayer')prayerView();
      else if(v==='qibla')qiblaView();
      else if(v==='duas'){view='home';render('munajat');}
      else if(v==='tasbeeh')tasbeehView();
      else if(v==='hadith'){view='home';cat='booksG';home();const sh=main.querySelector('.sec-head');if(sh)sh.scrollIntoView({behavior:'smooth'});}
      else if(v==='ramadan')ramadanView();
      else if(v==='quran'){view='home';render('quranfull');}
      else if(v==='zakat')openToolSafe('zakat');
      else if(v==='calendar')calendarView();
      else if(v==='continue'){
        let last=null;try{last=JSON.parse(localStorage.getItem('swz-quran-last')||'null');}catch(e){}
        if(typeof QURAN_FULL!=='undefined'&&typeof quranSurahView==='function'){
          view='home';current='quranfull';
          quranSurahView(last&&isFinite(last.s)?last.s:0,last&&isFinite(last.a)?last.a:0,'tafsir');
        }else{view='home';render('quranfull');}
      }
      else if(v==='beautiful'){view='home';render('munajat');}
    };
    el.onclick=go;
    el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go();}};
  });
}

function aajKaDinHTML(){
  const now=new Date(),np=nextPrayerInfo(),h=now.getHours();
  const azkaar=h<12?['subah',L2().readMorning]:h<19?['sham',L2().readEvening]:['rozmarra',L2().readNight];
  const last=localStorage.getItem('swz-last-folder');
  const done=JSON.parse(localStorage.getItem('swz-done')||'[]').length;
  const greg=gregHTML(now);
  let ram='';
  if(isRamadan()){
    ram=`<div class="ramadan-banner">🌙 <b>${L2().ramadanMode}</b> · ${L2().sehri}: <b><bdi dir="ltr">${SWZ.formatTime(np.times.fajr)}</bdi></b> · ${L2().iftar}: <b><bdi dir="ltr">${SWZ.formatTime(np.times.maghrib)}</bdi></b>
    <button class="act" data-go="ramadan">${esc(fTitle('ramadan'))}</button></div>`;
  }
  return `<section class="aaj-card">
    <p class="salaam">${L2().salaam}</p>
    <h2 class="hijri-big">${hijriHTML(now)}</h2>
    <p class="greg">${greg} · 📍 <bdi dir="ltr">${esc(np.place.name)}</bdi></p>
    <p class="next-line">🕌 ${L2().next}: <b>${L().prayers[np.next]}</b> <bdi dir="ltr">${SWZ.formatTime(np.time)}</bdi> · ${lang==='ur'?L2().left+' ':''}<bdi dir="ltr">${np.dh}h ${np.dm}m</bdi>${lang==='ur'?'':' '+L2().left}</p>
    ${ram}
    <div class="aaj-btns">
      <button class="aaj-main" data-go="${azkaar[0]}">${azkaar[1]}</button>
      ${last&&DATA[last]?`<button class="act" data-go="${last}">${L2().continueReading}</button>`:''}
    </div>
    ${done?`<p class="progress-line">📈 ${L2().progress}: <b><bdi dir="ltr">${done}</bdi></b> ${L2().doneItems}</p>`:''}
  </section>`;
}
function bindGoButtons(root){
  root.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{view='home';render(b.dataset.go);});
}
/* ---- Hijri calendar view ---- */
const IMPORTANT_DATES=[
 {m:1,d:1,ur:'نیا ہجری سال',en:'Islamic New Year',ko:'이슬람 새해'},
 {m:1,d:10,ur:'یومِ عاشورہ',en:'Day of Ashura',ko:'아슈라의 날'},
 {m:3,d:12,ur:'ربیع الاول (سیرت کا مہینہ)',en:'Rabi al-Awwal (Seerah month)',ko:'라비 알 아왈'},
 {m:7,d:27,ur:'معراج کی رات (مشہور قول)',en:'Night of Mi‘raj (well-known view)',ko:'미라즈의 밤'},
 {m:9,d:1,ur:'رمضان کا آغاز',en:'Start of Ramadan',ko:'라마단 시작'},
 {m:9,d:27,ur:'لیلۃ القدر کی تلاش (طاق راتیں)',en:'Laylatul Qadr (odd nights)',ko:'라일라툴 까드르'},
 {m:10,d:1,ur:'عید الفطر',en:'Eid al-Fitr',ko:'이드 알피트르'},
 {m:12,d:9,ur:'یومِ عرفہ',en:'Day of Arafah',ko:'아라파의 날'},
 {m:12,d:10,ur:'عید الاضحیٰ',en:'Eid al-Adha',ko:'이드 알아드하'}];
function daysUntilHijri(m,d){
  const today=new Date();today.setHours(12,0,0,0);
  for(let i=0;i<400;i++){
    const h=hijriParts(new Date(today.getTime()+i*864e5));
    if(h.month===m&&h.day===d)return i;
  }
  return -1;
}
function calendarView(){dashHeader(false);
  view='calendar';current=null;
  const now=new Date(),h=hijriParts(now);
  const rows=IMPORTANT_DATES.map(ev=>{
    const left=daysUntilHijri(ev.m,ev.d);
    const gdate=new Date(now.getTime()+left*864e5);
    const evDate=lang==='ur'
      ? '<span dir="rtl"><bdi dir="ltr">'+ev.d+'</bdi> '+HIJRI_MONTHS.ur[ev.m-1]+' — '+ev.ur+'</span>'
      : '<span dir="ltr"><bdi dir="ltr">'+ev.d+'</bdi> '+(HIJRI_MONTHS[lang]||HIJRI_MONTHS.en)[ev.m-1]+' — '+(ev[lang]||ev.en)+'</span>';
    return `<div class="prayer-row"><span>${evDate}</span>
      <b>${left===0?'🎉':'<bdi dir="ltr">'+left+'</bdi> '+L2().daysLeft} · <bdi dir="ltr">${gdate.toLocaleDateString(lang==='ko'?'ko-KR':'en-GB',{day:'numeric',month:'short'})}</bdi></b></div>`;
  }).join('');
  main.innerHTML=`<button class="back" id="back">${t().back}</button>
  <div class="sec-head"><h2>${L2().calendar}</h2><p>${hijriHTML(now)}</p></div>
  <div class="sec-head"><h2>${L2().important}</h2></div>
  <div class="prayer-list">${rows}</div>
  ${ramadanCalendarHTML()}
  <p class="place-note">${L().offlineNote}</p>`;
  document.getElementById('back').onclick=()=>{view='home';home();};
  bindPlaceControls(calendarView);
  window.scrollTo({top:0,behavior:'smooth'});
}
/* ---- share as image card (canvas, offline) ----
   HAR pic mein lazmi: Urdu = Jameel Noori Nastaleeq, Arabic = Traditional Arabic,
   aur neeche source line. Fonts pehle load kar ke phir canvas par likhte hain. */
async function ensureCardFonts(title,arabic,translation){
  /* Malik 2026-12-28: picture fonts app walay hi — Urdu Jameel Noori
     Nastaleeq, Arabic Traditional Arabic, English Fraunces/Manrope
     (app headings/body), Korean Noto Sans KR. Load ka intezaar lazmi,
     fallback font picture mein na aaye. */
  try{
    const loads=[
      document.fonts.load('54px "Jameel Noori Nastaleeq"',title||'اردو'),
      document.fonts.load('46px "Jameel Noori Nastaleeq"',translation||'اردو'),
      document.fonts.load('64px "Traditional Arabic"',arabic||'العربية'),
      document.fonts.load('700 54px "Fraunces"','SUNNAH WITH ZOHAIB'),
      document.fonts.load('600 42px "Fraunces"',title||'Sunnah'),
      document.fonts.load('34px "Manrope"',translation||'Sunnah With Zohaib'),
      document.fonts.load('700 34px "Manrope"','Content from IslamHouse.com'),
      document.fonts.load('34px "Noto Sans KR"',translation||'한국어'),
      document.fonts.load('700 42px "Noto Sans KR"',title||'한국어')
    ];
    await Promise.race([Promise.all(loads),new Promise(r=>setTimeout(r,6000))]);
    await Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,3000))]);
  }catch(e){}
}
/* Malik 2026-12-28: saved/shared pic mein POORA text, size thora chhota taake araam se sama jaye — Arabic mukammal,
   tarjuma poora, tafseel/fazeelat aur source bhi. Kuch kata nahi jata:
   pic ki lambai text ke hisaab se barhti hai, aur bohat lamba item
   (masalan mukammal Surah Baqarah) hisson (Part 1, 2...) mein jata hai
   taake har hissa parhne layak rahe aur baat adhoori na rahe. */
function cleanCardText(t){
  return String(t||'')
    .replace(/<br\s*\/?>/gi,'\n').replace(/<\/p>/gi,'\n').replace(/<[^>]+>/g,'')
    .replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>')
    .replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'")
    .replace(/[ \t]+/g,' ').replace(/\n{3,}/g,'\n\n').trim();
}
function wrapCardLines(x,text,maxW){
  const lines=[];
  for(const para of String(text).split('\n')){
    const words=para.trim().split(/\s+/).filter(Boolean);
    if(!words.length){lines.push('');continue;}
    let line='';
    for(let w of words){
      while(x.measureText(w).width>maxW&&w.length>1){
        let cut=w.length-1;
        while(cut>1&&x.measureText(w.slice(0,cut)).width>maxW)cut--;
        if(line){lines.push(line);line='';}
        lines.push(w.slice(0,cut));w=w.slice(cut);
      }
      if(line&&x.measureText(line+' '+w).width>maxW){lines.push(line);line=w;}
      else line=line?line+' '+w:w;
    }
    if(line)lines.push(line);
  }
  while(lines.length&&lines[lines.length-1]==='')lines.pop();
  return lines;
}
async function makeCardImage(id){
  const it=itemOf(id);if(!it)return null;
  const [k,idx]=id.split(':');
  /* Malik 2026-12-28: pic mein SIRF select ki hui language aaye, teeno
     languages aik saath kabhi na aayein. Arabic hamesha mukammal.
     Select language mein is item ka tarjuma na ho to poori pic English
     mein banti hai. Urdu sirf tab jab Urdu select ho; kisi field ki
     kami par doosri language ghusana mana hai — English fallback, warna
     woh field chhor do. */
  const tr=trOf(id);
  const xSel=(!isBaseLang()&&tr.x&&tr.x[selLang])?tr.x[selLang]:null;
  let picLang='en';
  if(selLang==='ur')picLang='ur';
  else if(selLang==='ko'&&tr.uk)picLang='ko';
  else if(xSel&&xSel[1])picLang=selLang;
  const ur=picLang==='ur';
  const rtl=ur||(picLang===selLang&&langInfo()[3]==='rtl');
  const pick=(urV,enV,koV,xV)=>{
    if(picLang==='ur')return urV||'';
    if(picLang==='ko')return koV||enV||'';
    if(picLang===selLang&&xV)return xV;
    return enV||'';
  };
  const title=cleanCardText(pick(it.n,tr.ne,tr.nk,xSel&&xSel[0]));
  const arabic=cleanCardText(it.full||it.a||'');           /* mukammal Arabic, kata nahi */
  const translation=cleanCardText(pick(it.u,tr.ue,tr.uk,xSel&&xSel[1])); /* poora tarjuma, aik hi language */
  const imp=cleanCardText(pick(it.i,tr.ie,(tr.ik&&!srcOnlyImp(tr.ik))?tr.ik:null,null));    /* tafseel/fazeelat + source, usi language ya English */
  const ui=picLang==='ur'?UI.ur:picLang==='ko'?UI.ko:picLang===selLang?t():UI.en;
  const ui2=picLang==='ur'?LX2.ur:picLang==='ko'?LX2.ko:picLang===selLang?L2():LX2.en;
  const base3=['ur','en','ko'].includes(picLang)?picLang:'en';
  await ensureCardFonts(title,arabic,translation);
  const nast='"Jameel Noori Nastaleeq","Noto Nastaliq Urdu",serif';
  const geo=picLang==='ko'?'"Noto Sans KR","Manrope",sans-serif':rtl?'"Traditional Arabic","Jameel Noori Nastaleeq",serif':'"Manrope","Noto Sans KR",sans-serif';const headFont=picLang==='ko'?'"Noto Sans KR",sans-serif':rtl?'"Traditional Arabic","Jameel Noori Nastaleeq",serif':'"Fraunces","Manrope",serif';
  const dir=rtl?'rtl':'ltr';
  const secs=[];
  if(title)secs.push({text:title,font:ur?'48px '+nast:'700 42px '+headFont,lh:ur?84:54,color:'#fdf8ec',dir,gap:34});
  if(arabic)secs.push({text:arabic,font:'52px "Traditional Arabic","Amiri",serif',lh:88,color:'#f6d365',dir:'rtl',gap:40,divider:true});
  if(translation)secs.push({label:cleanCardText(ui.tarjuma),text:translation,font:ur?'40px '+nast:'34px '+geo,lh:ur?70:48,color:'#fdf8ec',dir,gap:36,divider:true});
  if(imp)secs.push({label:cleanCardText(ui.fazeelat),text:imp,font:ur?'38px '+nast:'31px '+geo,lh:ur?68:45,color:'#e9f5ec',dir,gap:32,divider:true});
  if(typeof GRADE!=='undefined'&&GRADE[k]){
    secs.push({text:cleanCardText(ui2.grade+' '+(GRADE[k][base3]||GRADE[k].en)),font:ur?'36px '+nast:'bold 29px '+geo,lh:ur?64:42,color:'#f6d365',dir,gap:26,divider:true});
    secs.push({text:cleanCardText((SHARAH[base3]||SHARAH.en)+'\n'+ui2.amal+' '+(AMAL[(+idx)%AMAL.length][base3]||AMAL[(+idx)%AMAL.length].en)),font:ur?'36px '+nast:'29px '+geo,lh:ur?64:42,color:'#e9f5ec',dir,gap:30});
  }
  if(k==='quran'&&typeof SURAH_INTRO!=='undefined'&&SURAH_INTRO[idx])
    secs.push({label:cleanCardText(ui2.surahIntro),text:cleanCardText(SURAH_INTRO[idx][base3]||SURAH_INTRO[idx].en),font:ur?'38px '+nast:'31px '+geo,lh:ur?68:45,color:'#e9f5ec',dir,gap:30,divider:true});
  /* Pehle naapo, phir lambai tay karo — khaali jagah nahi, kata text nahi */
  const meas=document.createElement('canvas').getContext('2d');
  const W=1080,TEXTW=900,HEADER=190,FOOTER=196,TOP=54;
  for(const sec of secs){
    meas.font=sec.font;
    sec.lines=wrapCardLines(meas,sec.text,TEXTW);
    sec.labelH=sec.label?(ur?64:50):0;
    sec.h=sec.labelH+sec.lines.length*sec.lh+sec.gap;
  }
  /* Bohat lamba text hisson mein: har hissa parhne layak, baat poori */
  const MAXH=14500,pages=[];let page=[],pageH=HEADER+FOOTER+TOP;
  for(const sec of secs){
    let start=0;
    while(start<sec.lines.length||(start===0&&!sec.lines.length)){
      const room=MAXH-pageH-(start===0?sec.labelH:0)-sec.gap;
      const fit=Math.max(1,Math.floor(room/sec.lh));
      const take=Math.min(fit,sec.lines.length-start);
      const chunk={sec,lines:sec.lines.slice(start,start+take),label:start===0?sec.label:null};
      page.push(chunk);
      pageH+=(start===0?sec.labelH:0)+take*sec.lh+(start+take>=sec.lines.length?sec.gap:24);
      start+=take;
      if(start<sec.lines.length){pages.push({chunks:page,h:pageH});page=[];pageH=HEADER+FOOTER+TOP;}
      if(!sec.lines.length)break;
    }
  }
  if(page.length)pages.push({chunks:page,h:pageH});
  const files=[];let firstUrl=null;
  for(let p=0;p<pages.length;p++){
    const H=Math.max(980,Math.ceil(pages[p].h)+120); /* divider/label slack: text footer se na takraye */
    const c=document.createElement('canvas');c.width=W;c.height=H;
    const x=c.getContext('2d');
    const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0b3d2e');g.addColorStop(1,'#06231a');
    x.fillStyle=g;x.fillRect(0,0,W,H);
    x.strokeStyle='#c9a227';x.lineWidth=6;x.strokeRect(36,36,W-72,H-72);
    x.strokeStyle='rgba(201,162,39,.45)';x.lineWidth=2;x.strokeRect(54,54,W-108,H-108);
    x.textAlign='center';x.textBaseline='alphabetic';
    x.direction='ltr';x.fillStyle='#c9a227';x.font='700 54px "Fraunces",serif';
    x.fillText('☪ SUNNAH WITH ZOHAIB',540,145);
    if(pages.length>1){x.font='700 30px "Fraunces",serif';x.fillStyle='#f6d365';
      x.fillText('Part '+(p+1)+' / '+pages.length,540,190);}
    let y=TOP+HEADER-40;
    for(const chunk of pages[p].chunks){
      const sec=chunk.sec;
      if(sec.divider&&chunk.label!==undefined&&pages[p].chunks.indexOf(chunk)>0){
        x.strokeStyle='rgba(201,162,39,.5)';x.lineWidth=2;
        x.beginPath();x.moveTo(240,y-6);x.lineTo(840,y-6);x.stroke();y+=22;
      }
      if(chunk.label){
        x.direction=dir;x.fillStyle='#c9a227';
        x.font=ur?'40px '+nast:'bold 29px '+geo;
        y+=ur?52:38;x.fillText(chunk.label,540,y);y+=12;
      }
      x.direction=sec.dir;x.fillStyle=sec.color;x.font=sec.font;
      for(const line of chunk.lines){y+=sec.lh;x.fillText(line,540,y-Math.round(sec.lh*0.22));}
      y+=sec.gap;
    }
    /* Neeche band: link, naam aur source line — har pic par lazmi */
    const fy=H-54-140;
    x.direction='ltr';
    x.fillStyle='rgba(0,0,0,.28)';x.fillRect(54,fy,972,140);
    x.strokeStyle='rgba(201,162,39,.7)';x.lineWidth=2;x.strokeRect(54,fy,972,140);
    x.fillStyle='#c9a227';x.font='700 33px "Fraunces",serif';
    x.fillText('zaibimalik01.github.io/Sunnah-With-Zohaib',540,fy+46);
    x.font='30px "Manrope",sans-serif';x.fillStyle='#fdf8ec';
    x.fillText('by Malik Zada',540,fy+90);
    x.fillStyle='#f6d365';
    const partnerLine='Content from IslamHouse.com, QuranEnc.com and HadeethEnc.com';
    let pSize=27;x.font='700 '+pSize+'px "Manrope",sans-serif';
    while(x.measureText(partnerLine).width>940&&pSize>16){pSize--;x.font='700 '+pSize+'px "Manrope",sans-serif';}
    x.fillText(partnerLine,540,fy+130);
    const blob=await new Promise(res=>c.toBlob(res,'image/png'));
    if(!blob)continue;
    const name=pages.length>1?'Sunnah-With-Zohaib-Part-'+(p+1)+'-of-'+pages.length+'.png':'Sunnah-With-Zohaib.png';
    files.push(new File([blob],name,{type:'image/png'}));
    if(!firstUrl)firstUrl=URL.createObjectURL(blob);
  }
  if(!files.length)return null;
  return {file:files[0],files,url:firstUrl};
}
/* Save Pic button: sirf pic download/save hoti hai, share sheet nahi khulti */
async function saveImage(id,btn){
  const it=itemOf(id);if(!it)return;
  const made=await makeCardImage(id);if(!made)return;
  (made.files||[made.file]).forEach((f,i)=>setTimeout(()=>downloadFile(f),i*450));
  if(btn){const old=btn.textContent;btn.textContent=L2().savedImg;setTimeout(()=>{btn.textContent=old;},2200);}
}
/* Share Pic button: pic alag alag platforms par share hoti hai */
async function shareImage(id){
  const it=itemOf(id);if(!it)return;
  const made=await makeCardImage(id);if(!made)return;
  openShareSheet(locTitle(id,it),shareTextOf(id,it),made.file,made.url,made.files);
}
/* ---- qari recitation for surah folder ---- */
const SURAH_NUM=[1,2,2,2,3,18,36,55,56,67,93,94,97,99,103,109,112,113,114];
/* ---- bottom navigation ---- */
function buildBottomNav(){
  const nav=document.getElementById('bottomNav');if(!nav)return;
  const items=[['home','🏠',L2().navHome],['quran','📖',L2().navQuran],['hadith','📜',L2().navHadith],['duas','🤲',L2().navDuas],['prayer','🕌',L2().navPrayer],['menu','☰',L2().navMenu]];
  nav.innerHTML=items.map(([v,ic,label])=>`<button class="bnav-item" data-v="${v}"><span>${ic}</span><small>${label}</small></button>`).join('');
  nav.querySelectorAll('.bnav-item').forEach(b=>b.onclick=()=>{
    const v=b.dataset.v;
    if(v==='home'){view='home';cat='all';home();}
    else if(v==='quran'){view='home';render('quran');}
    else if(v==='hadith'){view='home';cat='booksG';home();}
    else if(v==='duas'){view='home';cat='mauqa';home();}
    else if(v==='prayer')prayerView();
    else if(v==='menu')openDrawer();
  });
}

/* ===== 2026-12-25 Malik additions: pura Quran surah/para, Ramadan calendar ===== */
const PARA_NAMES=['Alif Lam Meem','Sayaqool','Tilkar Rusul','Lan Tanalu','Wal Mohsanat','La Yuhibbullah','Wa Iza Samiu','Wa Lau Annana','Qalal Malao',"Wa'lamu",'Yatazeroon',"Wa Mamin Da'abat","Wa Ma Ubarri'u",'Rubama','Subhanallazi','Qal Alam','Iqtaraba','Qad Aflaha','Wa Qalallazina','Amman Khalaq','Utlu Ma Oohi','Wa Man Yaqnut','Wa Mali','Faman Azlam','Ilaihi Yurad','Ha Meem','Qala Fama Khatbukum','Qad Sami Allah','Tabarakallazi','Amma Yatasa\'aloon'];
const PARA_START=[[1,1],[2,142],[2,253],[3,93],[4,24],[4,148],[5,82],[6,111],[7,88],[8,41],[9,93],[11,6],[12,53],[15,1],[17,1],[18,75],[21,1],[23,1],[25,21],[27,56],[29,46],[33,31],[36,28],[39,32],[41,47],[46,1],[51,31],[58,1],[67,1],[78,1]];
const QTXT={
 ur:{surah:'سورۃ کے حساب سے',para:'پارے کے حساب سے',tafsir:'ترجمہ اور تفسیر',tafsirWord:'تفسیر',onlyTr:'صرف ترجمہ',onlyAr:'صرف عربی',ayat:'آیات',paraWord:'پارہ',search:'سورۃ تلاش کریں…',src:'ماخذ: QuranEnc.com — اردو ترجمہ محمد جوناگڑھی v1.1.3، حواشی سمیت۔ آسان ترجمہ (مفتی تقی عثمانی) کی اشاعت کی اجازت ملنے پر شامل کیا جائے گا۔',last:'آخری پڑھی ہوئی جگہ',ramadanCal:'🌙 رمضان کیلنڈر — سحری و افطار',sehriEnd:'سحری ختم (فجر)',iftar:'افطار (مغرب)',day:'رمضان',note:'اوقات آپ کی location کے حساب سے ہیں۔ سحری فجر سے پہلے ختم کریں، افطار مغرب پر ہے۔ چاند کی رویت سے تاریخ ایک دن آگے پیچھے ہو سکتی ہے، ترتیبات میں ہجری درستگی موجود ہے۔'},
 en:{surah:'By Surah',para:'By Para (Juz)',tafsir:'Translation & Tafsir',tafsirWord:'Tafsir',onlyTr:'Translation only',onlyAr:'Arabic only',ayat:'ayat',paraWord:'Para',search:'Search surah…',src:'Source: QuranEnc.com — English Rowwad v1.0.22, with footnotes. Aasan Tarjuma (Mufti Taqi Usmani) will be added when publication permission is received.',last:'Last read',ramadanCal:'🌙 Ramadan Calendar — Sehri & Iftar',sehriEnd:'Sehri ends (Fajr)',iftar:'Iftar (Maghrib)',day:'Ramadan',note:'Times are for your location. Finish sehri before Fajr; iftar is at Maghrib. Moon sighting may shift dates by a day; Hijri adjustment is in Settings.'},
 ko:{surah:'수라별',para:'파라(주즈)별',tafsir:'번역과 해설',tafsirWord:'해설',onlyTr:'번역만',onlyAr:'아랍어만',ayat:'아야',paraWord:'파라',search:'수라 검색…',src:'출처: QuranEnc.com — 한국어 Rowwad v1.0.11 (수라 14–35는 Hamed Choi 번역), 각주 포함.',last:'마지막 읽은 곳',ramadanCal:'🌙 라마단 달력 — 세흐리와 이프타르',sehriEnd:'세흐리 종료 (파즈르)',iftar:'이프타르 (마그립)',day:'라마단',note:'시간은 내 위치 기준입니다. 세흐리는 파즈르 전에 마치고, 이프타르는 마그립입니다.'}};
function qtxt(){if(isBaseLang())return QTXT[lang];const u=uiPack();return Object.assign({},QTXT.en,{surah:u.bySurah||'By Surah',para:u.byPara||'By Para (Juz)',tafsir:(u.translation||'Translation')+' & Tafsir',ayat:u.ayat||'ayat',paraWord:u.para||'Para',last:u.lastRead||'Last read',ramadanCal:'🌙 '+(u.ramadanCalendar||'Ramadan Calendar'),sehriEnd:u.sehri||'Sehri ends (Fajr)',iftar:u.iftar||'Iftar (Maghrib)',src:'Source: QuranEnc.com — '+qkey()[1]+', with footnotes.'});}
function quranListView(mode){dashHeader(false);
  if(!isBaseLang()&&langInfo()[4])downloadQuranPack();
  view='home';current='quranfull';mode=mode||'surah';
  const q=qtxt(),last=JSON.parse(localStorage.getItem('swz-quran-last')||'null');
  let list='';
  if(mode==='para'){
    list=PARA_NAMES.map((n,i)=>{const st=PARA_START[i];return `<button class="folder" data-para="${i}"><span class="ficon">📗</span><b>${q.paraWord} ${i+1} — ${esc(n)}</b><small>${esc(SURAH_NAMES[st[0]-1][lang==='ur'?0:lang==='en'?1:2])} ${st[1]} · ${q.onlyAr||'Arabic only'}</small></button>`}).join('');
  }else{
    list=SURAH_NAMES.map((sn,i)=>`<button class="folder" data-surah="${i}"><span class="ficon">${mode==='tafsir'?'📚':'📖'}</span><b>${i+1}. ${esc(lang==='ur'?'سورۃ '+sn[0]:sn[lang==='en'?1:2])}</b><small>${sn[3]} ${q.ayat} · ${mode==='tafsir'?q.tafsir:(q.onlyAr||'Arabic only')}</small></button>`).join('');
  }
  main.innerHTML=`<button class="back" id="back">${t().back}</button>
  <div class="sec-head"><h2>📖 ${esc(fTitle('quranfull'))}</h2><p>${esc(fDesc('quranfull'))}</p></div>
  ${last?`<button class="aaj-main" id="qLast">▶ ${q.last}: ${last.s+1}:${last.a+1}</button>`:''}
  <div class="cats"><button class="cat ${mode==='surah'?'active':''}" id="qModeSurah">${q.surah}</button><button class="cat ${mode==='para'?'active':''}" id="qModePara">${q.para}</button><button class="cat ${mode==='tafsir'?'active':''}" id="qModeTafsir">${q.tafsir}</button></div>
  <div class="folders">${list}</div>
  <p class="place-note">${q.src}</p>
  <p class="partner">Content from IslamHouse.com, QuranEnc.com and HadeethEnc.com</p>`;
  document.getElementById('back').onclick=()=>{if(history.state&&history.state.folder==='quranfull')history.back();else home('quranfull');};
  document.getElementById('qModeSurah').onclick=()=>quranListView('surah');
  document.getElementById('qModePara').onclick=()=>quranListView('para');
  document.getElementById('qModeTafsir').onclick=()=>quranListView('tafsir');
  const lb=document.getElementById('qLast');if(lb)lb.onclick=()=>quranSurahView(last.s,last.a,'tafsir');
  main.querySelectorAll('[data-surah]').forEach(b=>b.onclick=()=>quranSurahView(+b.dataset.surah,0,mode));
  main.querySelectorAll('[data-para]').forEach(b=>b.onclick=()=>quranParaView(+b.dataset.para));
  window.scrollTo(0,0);
}
/* Sir 2026-12-29: Quran ke teen folders —
   1) Surah ke hisaab se: sirf tarjuma (selected language, na ho to
      English label ke saath), tafsir nahi.
   2) Para ke hisaab se: sirf Arabic zabar/zer/pesh, na tarjuma na tafsir.
   3) Tarjuma aur Tafsir: ayat, phir tarjuma, phir tafsir (footnotes). */
const BISMILLAH='بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ';
function bismillahHTML(s){ /* Sir 2026-12-29: surah ka naam, phir Bismillah, phir surah.
   Surah At-Tawbah (9) se pehle Bismillah nahi hoti; Al-Fatiha ki pehli ayat
   khud Bismillah hai, is liye wahan dohra nahi likhte. */
  if(s===0||s===8)return '';
  return `<p class="arabic" style="text-align:center;font-size:1.9rem;margin:10px 0 18px">${BISMILLAH}</p>`;
}
function ayahHTML(s,a,mode){
  mode=mode||'tafsir';
  const x=QURAN_FULL[s][a];
  if(mode==='para'||mode==='surah'){
    /* Para aur alag suraton wala folder: sirf Arabic, tarjuma/tafsir nahi */
    return `<article class="card" id="ayah-${s}-${a}"><h3><span>${s+1}:${a+1}</span></h3>
  <p class="arabic">${esc(x[0])}</p></article>`;
  }
  /* Tarjuma aur Tafsir folder (Sir 2026-12-29): har ayat ke saath Arabic,
     Urdu tarjuma, English tarjuma, phir Urdu tafsir — yehi tartib (Sir 2026-12-29). */
  const urFull=x[1]||'',enFull=x[2]||'';
  const uc=urFull.indexOf('\n'),ec=enFull.indexOf('\n');
  const urTr=uc>=0?urFull.slice(0,uc):urFull;
  const urTaf=uc>=0?urFull.slice(uc+1).trim():'';
  const enTr=ec>=0?enFull.slice(0,ec):enFull;
  const nast="font-family:'Jameel Noori Nastaleeq','Noto Nastaliq Urdu',serif;direction:rtl;text-align:right";
  return `<article class="card" id="ayah-${s}-${a}"><h3><span>${s+1}:${a+1}</span></h3>
  <p class="arabic">${esc(x[0])}</p>
  <p class="urdu" dir="rtl" style="${nast}"><b>اردو ترجمہ:</b> ${esc(urTr)}</p>
  <p dir="ltr" style="font-family:'Manrope',system-ui,sans-serif;text-align:left;line-height:1.8;color:#2c4a3d"><b>English Translation:</b> ${esc(enTr)}</p>${urTaf?`
  <p class="urdu" dir="rtl" style="${nast}"><b>تفسیر:</b> ${esc(urTaf)}</p>`:''}</article>`;
}
function quranSurahView(s,focusA,mode){dashHeader(false);mode=mode||'tafsir';if(!isBaseLang()&&langInfo()[4]&&!QPACK[selLang+':'+s])loadQuranSura(s).then(arr=>{if(arr&&current==='quranfull')quranSurahView(s,focusA,mode);});
  current='quranfull';const q=qtxt(),name=SURAH_NAMES[s];
  localStorage.setItem('swz-quran-last',JSON.stringify({s,a:focusA||0}));
  main.innerHTML=`<button class="back" id="back">${t().back}</button>
  <div class="sec-head"><h2>${mode==='tafsir'?'📚':'📖'} ${s+1}. ${esc(lang==='ur'?'سورۃ '+name[0]:name[lang==='en'?1:2])}</h2><p>${name[3]} ${q.ayat} · ${mode==='tafsir'?q.tafsir:(q.onlyAr||'Arabic only')}</p></div>
  ${bismillahHTML(s)}
  ${QURAN_FULL[s].map((_,a)=>ayahHTML(s,a,mode)).join('')}
  <div class="cats">${s>0?`<button class="cat" id="qPrev">← ${s}. ${esc(SURAH_NAMES[s-1][lang==='ur'?0:lang==='en'?1:2])}</button>`:''}${s<113?`<button class="cat" id="qNext">${s+2}. ${esc(SURAH_NAMES[s+1][lang==='ur'?0:lang==='en'?1:2])} →</button>`:''}</div>
  <p class="place-note">${q.src}</p>
  <p class="partner">Content from IslamHouse.com, QuranEnc.com and HadeethEnc.com</p>`;
  document.getElementById('back').onclick=()=>quranListView(mode);
  const pv=document.getElementById('qPrev'),nx=document.getElementById('qNext');
  if(pv)pv.onclick=()=>quranSurahView(s-1,0,mode);if(nx)nx.onclick=()=>quranSurahView(s+1,0,mode);
  if(focusA){const el=document.getElementById('ayah-'+s+'-'+focusA);if(el)el.scrollIntoView();}
  else window.scrollTo(0,0);
}
function quranParaView(p){dashHeader(false);
  current='quranfull';const q=qtxt();
  const [ss,sa]=PARA_START[p];const end=p<29?PARA_START[p+1]:[115,1];
  let html='',count=0;
  for(let s=ss-1;s<=Math.min(end[0]-1,113);s++){
    const from=(s===ss-1)?sa-1:0;
    const to=(end[0]===115||s<end[0]-1)?QURAN_FULL[s].length:end[1]-1;
    if(to<=from)continue;
    html+=`<div class="sec-head"><h2>${s+1}. ${esc(lang==='ur'?'سورۃ '+SURAH_NAMES[s][0]:SURAH_NAMES[s][lang==='en'?1:2])}</h2></div>`;
    if(from===0)html+=bismillahHTML(s); /* surah yahin se shuru ho to naam ke baad Bismillah; darmiyan se shuru honay par nahi */
    for(let a=from;a<to;a++){html+=ayahHTML(s,a,'para');count++;}
  }
  localStorage.setItem('swz-quran-last',JSON.stringify({s:ss-1,a:sa-1}));
  main.innerHTML=`<button class="back" id="back">${t().back}</button>
  <div class="sec-head"><h2>📗 ${q.paraWord} ${p+1} — ${esc(PARA_NAMES[p])}</h2><p>${count} ${q.ayat} · ${q.onlyAr||'Arabic only'}</p></div>
  ${html}<p class="place-note">${q.src}</p>
  <p class="partner">Content from IslamHouse.com, QuranEnc.com and HadeethEnc.com</p>`;
  document.getElementById('back').onclick=()=>quranListView('para');
  window.scrollTo(0,0);
}
function ramadanCalendarHTML(){
  const q=qtxt(),p=getPlace();
  const method=localStorage.getItem('swz-method')||'Karachi',asr=+localStorage.getItem('swz-asr')||2;
  const today=new Date();today.setHours(12,0,0,0);
  let start=null;
  for(let i=-35;i<400;i++){const d=new Date(today.getTime()+i*864e5),h=hijriParts(d);
    if(h.month===9&&h.day===1){start=d;break;}}
  if(!start)return '';
  let rows='';
  for(let d=0;d<30;d++){
    const date=new Date(start.getTime()+d*864e5),h=hijriParts(date);
    if(h.month!==9)break;
    const times=SWZ.prayerTimes(date,p.lat,p.lng,tzOffset(p.tz,date),{method,asr});
    const isToday=date.toDateString()===today.toDateString();
    rows+=`<div class="prayer-row ${isToday?'next':''}"><span>${q.day} ${h.day} · <bdi dir="ltr">${date.toLocaleDateString(lang==='ko'?'ko-KR':'en-GB',{day:'numeric',month:'short',weekday:'short'})}</bdi></span><b>🌅 <bdi dir="ltr">${SWZ.formatTime(times.fajr)}</bdi> · 🌙 <bdi dir="ltr">${SWZ.formatTime(times.maghrib)}</bdi></b></div>`;
  }
  return `<div class="sec-head"><h2>${q.ramadanCal}</h2><p>📍 ${esc(p.name)} · ${q.sehriEnd} / ${q.iftar}</p></div>
  ${placeControlsHTML()}
  <div class="prayer-list">${rows}</div><p class="place-note">${q.note}</p>`;
}

/* ===== v86 (2026-12-28): khoobsurati + naye features =====
   Roz ka background, folder rang/icon, Ramadan mode (sehri/iftar
   countdown + roz ka juz + taraweeh tracker), Quran 30-din plan,
   homepage par Hajj/Umrah, bachon ki kahaniyan, WhatsApp/YouTube.
   Tartib/settings/scroll waisa hi — sirf add hai. Sab offline,
   localStorage. Naya text Urdu/English/Korean, baqi English fallback. */
const FT={
ur:{planTitle:'📖 قرآن ختم کرنے کا 30 دن کا منصوبہ',planToday:'آج کا حصہ: جز',planDone:'مکمل',planOf:'30 میں سے',planTick:'آج کا جز مکمل ✓',planOpen:'منصوبہ کھولیں',planRead:'آج کا جز پڑھیں',planStart:'منصوبہ آج سے شروع کریں',planRestart:'دوبارہ شروع کریں',planDay:'دن',planCongrats:'🎉 ماشاء اللہ! 30 جز مکمل — قرآن ختم ہو گیا۔ اللہ قبول فرمائے۔',planNote:'ہر دن ایک جز پڑھیں، 30 دن میں پورا قرآن ختم۔ جس جز کو پڑھ لیں اس پر نشان لگا دیں۔',planNotStarted:'منصوبہ شروع کریں، پھر روز ایک جز — 30 دن میں قرآن ختم ان شاء اللہ۔',
ramadan:'رمضان موڈ',ramadanDesc:'سحری/افطار الٹی گنتی، روز کا جز، تراویح ٹریکر',sehriEnds:'سحری ختم ہونے میں',iftarIn:'افطار میں باقی',sehri:'سحری (فجر)',iftar:'افطار (مغرب)',tomorrowSehri:'کل کی سحری',todayJuz:'آج کا جز',ramadanDay:'رمضان کا دن',taraweeh:'تراویح ٹریکر',taraweehQ:'آج تراویح پڑھی؟',rakah:'رکعت',witr:'وتر پڑھے',taraweehTotal:'پچھلے 30 دن میں تراویح والے دن',ramadanDuas:'رمضان کی دعائیں',ramadanNote:'اوقات آپ کی جگہ اور منتخب حساب کے طریقے سے ہیں (ترتیبات میں بدل سکتے ہیں)۔ مقامی مسجد/رویت سے بھی تصدیق کر لیں۔',
hajj:'حج و عمرہ گائیڈ',hajjDesc:'مناسک ترتیب سے، ہر جگہ کی دعا حوالے کے ساتھ',kidsStories:'بچوں کی نئی کہانیاں',kidsDesc:'آسان زبان میں کہانیاں اور سوال جواب',namazTracker:'نماز ٹریکر',namazDesc:'روز 5 نمازیں، ہفتے کی رپورٹ',zakat:'زکوٰۃ کیلکولیٹر',zakatDesc:'سونا، چاندی، نصاب، نقدی، کاروبار',
wa:'WhatsApp Channel',waDesc:'روز کی آیت، حدیث اور نئی ویڈیو کی خبر',yt:'YouTube — @SunnahWithZohaib',ytDesc:'حدیث، سیرت اور تاریخ کی ویڈیوز دیکھیں',loadingWait:'لوڈ ہو رہا ہے… ایک لمحہ رکیں، پھر دوبارہ دبائیں۔'},
en:{planTitle:'📖 30-Day Quran Completion Plan',planToday:'Today’s portion: Juz',planDone:'done',planOf:'of 30',planTick:'Mark today’s Juz done ✓',planOpen:'Open plan',planRead:'Read today’s Juz',planStart:'Start plan today',planRestart:'Start again',planDay:'Day',planCongrats:'🎉 Masha Allah! All 30 Juz complete — the Quran is finished. May Allah accept it.',planNote:'Read one Juz every day and finish the whole Quran in 30 days. Tick each Juz you have read.',planNotStarted:'Start the plan, then one Juz a day — the whole Quran in 30 days, in sha Allah.',
ramadan:'Ramadan Mode',ramadanDesc:'Sehri/Iftar countdown, daily Juz, Taraweeh tracker',sehriEnds:'Sehri ends in',iftarIn:'Iftar in',sehri:'Sehri (Fajr)',iftar:'Iftar (Maghrib)',tomorrowSehri:'Tomorrow’s Sehri',todayJuz:'Today’s Juz',ramadanDay:'Day of Ramadan',taraweeh:'Taraweeh Tracker',taraweehQ:'Did you pray Taraweeh today?',rakah:'rak‘ahs',witr:'Prayed Witr',taraweehTotal:'Taraweeh days in the last 30 days',ramadanDuas:'Ramadan Duas',ramadanNote:'Times use your location and chosen calculation method (changeable in Settings). Please also confirm with your local mosque / moon sighting.',
hajj:'Hajj & Umrah Guide',hajjDesc:'Rites step by step, dua at each place with source',kidsStories:'New Stories for Kids',kidsDesc:'Stories and Q&A in easy language',namazTracker:'Namaz Tracker',namazDesc:'5 daily prayers, weekly report',zakat:'Zakat Calculator',zakatDesc:'Gold, silver, nisab, cash, trade goods',
wa:'WhatsApp Channel',waDesc:'Daily ayat, hadith and new video news',yt:'YouTube — @SunnahWithZohaib',ytDesc:'Watch hadith, Seerah and history videos',loadingWait:'Loading… wait a moment, then tap again.'},
ko:{planTitle:'📖 30일 꾸란 완독 계획',planToday:'오늘의 분량: 주즈',planDone:'완료',planOf:'/ 30',planTick:'오늘 주즈 완료 표시 ✓',planOpen:'계획 열기',planRead:'오늘 주즈 읽기',planStart:'오늘 계획 시작',planRestart:'다시 시작',planDay:'일차',planCongrats:'🎉 마샤알라! 30주즈 모두 완료 — 꾸란을 완독했습니다. 알라께서 받아 주시기를 바랍니다.',planNote:'매일 한 주즈씩 읽으면 30일 만에 꾸란 전체를 마칩니다. 읽은 주즈에 표시하세요.',planNotStarted:'계획을 시작하고 하루에 한 주즈씩 — 인샤알라 30일 만에 꾸란 완독.',
ramadan:'라마단 모드',ramadanDesc:'세흐리/이프타르 카운트다운, 오늘의 주즈, 타라위 기록',sehriEnds:'세흐리 종료까지',iftarIn:'이프타르까지',sehri:'세흐리 (파즈르)',iftar:'이프타르 (마그립)',tomorrowSehri:'내일 세흐리',todayJuz:'오늘의 주즈',ramadanDay:'라마단 날짜',taraweeh:'타라위 기록',taraweehQ:'오늘 타라위를 기도했나요?',rakah:'라카',witr:'위트르 기도함',taraweehTotal:'최근 30일 중 타라위 기도한 날',ramadanDuas:'라마단 두아',ramadanNote:'시간은 내 위치와 선택한 계산 방식 기준입니다(설정에서 변경 가능). 현지 모스크/달 관측도 확인하세요.',
hajj:'하지·움라 가이드',hajjDesc:'의식을 순서대로, 각 장소의 기도와 출처',kidsStories:'어린이 새 이야기',kidsDesc:'쉬운 언어로 쓴 이야기와 문답',namazTracker:'예배 기록',namazDesc:'하루 5번 예배, 주간 보고서',zakat:'자카트 계산기',zakatDesc:'금, 은, 니사브, 현금, 상품',
wa:'WhatsApp 채널',waDesc:'매일의 아야, 하디스, 새 영상 소식',yt:'YouTube — @SunnahWithZohaib',ytDesc:'하디스, 시라, 역사 영상 보기',loadingWait:'불러오는 중… 잠시 후 다시 눌러 주세요.'},
ar:{ramadan:'وضع رمضان',hajj:'دليل الحج والعمرة',kidsStories:'قصص جديدة للأطفال',namazTracker:'متابعة الصلاة',zakat:'حاسبة الزكاة'}
};
const ft=()=>Object.assign({},FT.en,selLang==='ar'?FT.ar:(FT[lang]||FT.en));
/* Har folder ka apna halka rang + icon (tartib waisi hi) */
const FOLDER_LOOK={
islamkya:['☪️','#e9f5ec','#0b6b4a'],subah:['🌅','#fff3d6','#d97706'],sham:['🌇','#ffe8d6','#c2410c'],
namaz:['🧎','#e6f0fd','#2563eb'],tasbeeh:['📿','#f3eafd','#7c3aed'],darood:['🌹','#fdecec','#be123c'],
names99:['✨','#fff6da','#b8860b'],sawal:['❓','#e6f7f5','#0f766e'],masailroz:['⚖️','#eef2ff','#4338ca'],
quranfull:['📖','#e9f5ec','#0b6b4a'],quran:['🌿','#eef7e6','#4d7c0f'],
bukhari:['📗','#e9f5ec','#15803d'],muslim:['📘','#e6f0fd','#1d4ed8'],abudawud:['📙','#fff3d6','#b45309'],
tirmizi:['📕','#fdecec','#b91c1c'],nasai:['📓','#f3eafd','#6d28d9'],ibnmajah:['📔','#e6f7f5','#0f766e'],
muwatta:['📚','#fdf3d3','#a16207'],musnadahmad:['📒','#eef2ff','#3730a3'],ibnhibban:['💎','#e0f2fe','#0369a1'],
mustadrak:['🔎','#fef9c3','#854d0e'],mishkat:['🏮','#fff7dd','#b8860b'],mishkat2:['🪔','#fef3c7','#92400e'],
hisnehaseen:['🏰','#e0e7ff','#4338ca'],kitabuddua:['📜','#fdf3d3','#a16207'],amalyaum:['🌗','#e6f0fd','#334155'],
adhkar:['🕊️','#e9f5ec','#047857'],munajat:['🤲','#e9f5ec','#0b6b4a'],rozmarra:['☀️','#fff7dd','#d97706'],
hifazat:['🛡️','#e6f0fd','#1e40af'],rizq:['🌾','#fef9c3','#a16207'],ramadan:['🌙','#eef2ff','#4338ca'],
kids:['🧒','#fdecec','#be123c'],duasmauqa:['🌸','#fdf2f8','#be185d'],hajjumrah:['🕋','#f5f0e6','#57534e'],
bachonkahaniyan:['🎈','#fff7ed','#ea580c'],seerat:['🕌','#e9f5ec','#0b6b4a'],anbiya:['🔆','#fff6da','#b8860b'],
ghazwaat:['⚔️','#f1f5f9','#475569'],'islamic-history':['🏛️','#fdf3d3','#92400e'],
seerattimeline:['🗓️','#e6f7f5','#0f766e'],sahaba:['⭐','#fff6da','#b8860b'],
manzil:['🛡️','#e6f0fd','#1e40af'],namaznabvi:['🕌','#e9f5ec','#0b6b4a'],hisnulmuslim:['🏰','#e0e7ff','#4338ca'],
soneazkar:['🌙','#eef2ff','#4338ca'],namesMuhammad:['🌟','#fff6da','#b8860b'],
 nasab:['🌙','#e9f5ec','#0b6b4a'],sahabaSilsila:['⭐','#fff6da','#b8860b'],tabieen:['🌿','#eef7e6','#4d7c0f'],imam:['🕌','#e6f7f5','#0f766e'],muhaddiseen:['📚','#fdf3d3','#a16207']};
const folderLook=k=>FOLDER_LOOK[k]||['📁','#fffdf5','#b8860b'];
/* Roz ki ayat/hadeeth card ka background roz badle (date hisaab se,
   offline CSS gradient + Islami pattern, koi tasveer nahi) */
const dailyBgClass=off=>'daily-bg-'+(((islamicDayIndex()+(off||0))%7)+7)%7;
const dateKeyLocal=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
function planState(){try{return JSON.parse(localStorage.getItem('swz-quran-plan')||'null')||{start:null,done:{}};}catch(e){return{start:null,done:{}};}}
function planSave(s){try{localStorage.setItem('swz-quran-plan',JSON.stringify(s));}catch(e){}}
function planDoneCount(s){return Object.keys(s.done||{}).filter(k=>s.done[k]).length;}
function planTodayJuz(s){
  if(s.start){const a=new Date(s.start+'T12:00:00'),b=new Date();b.setHours(12,0,0,0);
    return Math.min(30,Math.max(1,Math.floor((b-a)/864e5)+1));}
  for(let i=1;i<=30;i++)if(!s.done[i])return i;
  return 30;
}
function openFolderSafe(k){
  if(k==='quranfull'||DATA[k]){view='home';render(k);return;}
  showLangToast(ft().loadingWait);
}
function openToolSafe(name){
  if(window.SWZOpenTool&&window.SWZOpenTool(name))return;
  showLangToast(ft().loadingWait);
}
function homeFeaturesHTML(){
  const f=ft(),s=planState(),juz=planTodayJuz(s),done=planDoneCount(s),todayDone=!!s.done[juz];
  const quick=[
    ['ramadan','🌙','#eef2ff',f.ramadan,f.ramadanDesc],
    ['hajjumrah','🕋','#f5f0e6',f.hajj,f.hajjDesc],
    ['bachonkahaniyan','🎈','#fff7ed',f.kidsStories,f.kidsDesc],
    ['namaztracker','✅','#e9f5ec',f.namazTracker,f.namazDesc],
    ['zakat','🧮','#fff6da',f.zakat,f.zakatDesc],
    ['quranplan','📖','#e9f5ec',f.planTitle.replace(/^📖 /,''),f.planNote]];
  return `<section class="home-feat">
  <div class="plan-card">
    <h3>${f.planTitle}</h3>
    <p>${s.start?f.planToday+' <b><bdi dir="ltr">'+juz+'</bdi></b> · '+f.planDay+' <bdi dir="ltr">'+juz+'</bdi> · <bdi dir="ltr">'+done+'</bdi> '+f.planOf+' '+f.planDone:f.planNotStarted}</p>
    <div class="plan-bar"><i style="width:${Math.round(done/30*100)}%"></i></div>
    <div class="plan-btns">
      <button class="act" data-feat="planread">${f.planRead}</button>
      <button class="act ${todayDone?'plan-done-btn':''}" data-feat="plantick">${todayDone?'✓ ':''}${f.planTick}</button>
      <button class="act" data-feat="quranplan">${f.planOpen}</button>
    </div>
  </div>
  <div class="quick-grid">${quick.map(q=>`<button class="quick-card" data-feat="${q[0]}" style="--ftint:${q[2]}"><span class="qicon">${q[1]}</span><b>${esc(q[3])}</b><small>${esc(q[4])}</small></button>`).join('')}</div>
  <div class="home-socials">
    <a class="home-soc wa" href="https://whatsapp.com/channel/0029Vb9l0Yx002TA2sNWCg3t" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z" fill="none" stroke="#fff" stroke-width="2"/><path d="M9 8.5c.5 2.5 4 6 6.5 6.5l1-1.5-2.5-1-1 .8c-.8-.5-1.7-1.4-2.2-2.2l.8-1-1-2.5z" fill="#fff"/></svg><span><b>${f.wa}</b><small>${f.waDesc}</small></span></a>
    <a class="home-soc yt" href="https://www.youtube.com/@SunnahWithZohaib" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.5 12 4.5 12 4.5s-7 0-8.9.6A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.6 8.9.6 8.9.6s7 0 8.9-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 23.5 12 31 31 0 0 0 23 7.2zM9.8 15.5v-7l6 3.5z" fill="#fff"/></svg><span><b>${f.yt}</b><small>${f.ytDesc}</small></span></a>
  </div></section>`;
}
function bindHomeFeatures(root){
  root.querySelectorAll('[data-feat]').forEach(b=>b.onclick=()=>{
    const v=b.dataset.feat;
    if(v==='ramadan')ramadanView();
    else if(v==='quranplan')quranPlanView();
    else if(v==='hajjumrah'||v==='bachonkahaniyan')openFolderSafe(v);
    else if(v==='namaztracker')openToolSafe('tracker');
    else if(v==='zakat')openToolSafe('zakat');
    else if(v==='plantick'){
      const s=planState();if(!s.start)s.start=dateKeyLocal(new Date());
      const j=planTodayJuz(s);s.done[j]=s.done[j]?0:1;planSave(s);home();
    }
    else if(v==='planread'){
      const j=planTodayJuz(planState());
      if(typeof QURAN_FULL!=='undefined'){view='home';current='quranfull';quranParaView(j-1);}
      else showLangToast(ft().loadingWait);
    }
  });
}
/* ---- Quran 30-din plan view ---- */
function quranPlanView(){dashHeader(false);
  view='quranplan';current=null;
  const f=ft(),s=planState(),juz=planTodayJuz(s),done=planDoneCount(s);
  main.innerHTML=`<button class="back" id="back">${t().back}</button>
  <div class="sec-head"><h2>${f.planTitle}</h2><p>${f.planNote}</p></div>
  <div class="plan-card plan-view">
    <p>${s.start?f.planToday+' <b><bdi dir="ltr">'+juz+'</bdi></b> · '+f.planDay+' <bdi dir="ltr">'+juz+'</bdi>':f.planNotStarted}</p>
    <div class="plan-bar"><i style="width:${Math.round(done/30*100)}%"></i></div>
    <p><b><bdi dir="ltr">${done}</bdi></b> ${f.planOf} ${f.planDone} (<bdi dir="ltr">${Math.round(done/30*100)}%</bdi>)</p>
    ${done>=30?`<p class="plan-congrats">${f.planCongrats}</p>`:''}
    <div class="plan-btns">
      <button class="act" id="planRead">${f.planRead}</button>
      ${s.start?`<button class="act" id="planRestart">${f.planRestart}</button>`:`<button class="act" id="planStart">${f.planStart}</button>`}
    </div>
    <div class="plan-grid">${Array.from({length:30},(_,i)=>i+1).map(j=>`<button class="plan-juz ${s.done[j]?'done':''} ${j===juz&&s.start?'today':''}" data-juz="${j}" aria-pressed="${s.done[j]?'true':'false'}"><bdi dir="ltr">${j}</bdi>${s.done[j]?'<span>✓</span>':''}</button>`).join('')}</div>
  </div>`;
  document.getElementById('back').onclick=()=>{view='home';home();};
  const st=document.getElementById('planStart');
  if(st)st.onclick=()=>{const x=planState();x.start=dateKeyLocal(new Date());planSave(x);quranPlanView();};
  const rs=document.getElementById('planRestart');
  if(rs)rs.onclick=()=>{planSave({start:dateKeyLocal(new Date()),done:{}});quranPlanView();};
  document.getElementById('planRead').onclick=()=>{
    if(typeof QURAN_FULL!=='undefined'){view='home';current='quranfull';quranParaView(juz-1);}
    else showLangToast(f.loadingWait);
  };
  main.querySelectorAll('[data-juz]').forEach(b=>b.onclick=()=>{
    const x=planState();if(!x.start)x.start=dateKeyLocal(new Date());
    const j=+b.dataset.juz;x.done[j]=x.done[j]?0:1;planSave(x);quranPlanView();
  });
  window.scrollTo({top:0,behavior:'smooth'});
}
/* ---- Ramadan mode: countdown + roz ka juz + taraweeh tracker ---- */
function ramadanView(){dashHeader(false);
  view='ramadan';current=null;
  const f=ft(),p=getPlace(),now=new Date(),pn=placeNowParts(now);
  const method=localStorage.getItem('swz-method')||'Karachi',asr=+localStorage.getItem('swz-asr')||2;
  const placeDate=new Date(pn.year,pn.month-1,pn.day,12);
  const times=SWZ.prayerTimes(placeDate,p.lat,p.lng,tzOffset(p.tz,now),{method,asr});
  const tmrDate=new Date(placeDate.getTime()+864e5);
  const tmr=SWZ.prayerTimes(tmrDate,p.lat,p.lng,tzOffset(p.tz,tmrDate),{method,asr});
  const h=hijriParts(now),inRamadan=h.month===9;
  const juz=inRamadan?Math.min(30,h.day):planTodayJuz(planState());
  let tar={};try{tar=JSON.parse(localStorage.getItem('swz-taraweeh')||'{}');}catch(e){}
  const todayKey=dateKeyLocal(new Date()),todayTar=tar[todayKey]||{rakah:0,witr:0};
  let tarDays=0,tarRakah=0;
  for(let i=0;i<30;i++){const k=dateKeyLocal(new Date(Date.now()-i*864e5));
    if(tar[k]&&tar[k].rakah>0){tarDays++;tarRakah+=+tar[k].rakah;}}
  main.innerHTML=`<button class="back" id="back">${t().back}</button>
  <div class="sec-head"><h2>🌙 ${f.ramadan}</h2><p>${hijriHTML(now)} · 📍 <bdi dir="ltr">${esc(p.name)}</bdi></p></div>
  <div class="ramadan-card">
    <p class="ramadan-count-label" id="ramCountLabel"></p>
    <p class="ramadan-count" id="ramCount" dir="ltr">--:--:--</p>
    <div class="ramadan-times">
      <div><small>${f.sehri}</small><b><bdi dir="ltr">${SWZ.formatTime(times.fajr)}</bdi></b></div>
      <div><small>${f.iftar}</small><b><bdi dir="ltr">${SWZ.formatTime(times.maghrib)}</bdi></b></div>
      <div><small>${f.tomorrowSehri}</small><b><bdi dir="ltr">${SWZ.formatTime(tmr.fajr)}</bdi></b></div>
    </div>
    <p>${inRamadan?f.ramadanDay+' <b><bdi dir="ltr">'+h.day+'</bdi></b> · ':''}${f.todayJuz}: <b><bdi dir="ltr">${juz}</bdi></b></p>
    <div class="plan-btns">
      <button class="act" id="ramJuz">${f.planRead}</button>
      <button class="act" id="ramDuas">${f.ramadanDuas}</button>
    </div>
    <p class="place-note">${f.ramadanNote}</p>
  </div>
  <div class="plan-card">
    <h3>🕌 ${f.taraweeh}</h3>
    <p>${f.taraweehQ}</p>
    <div class="plan-btns">
      ${[8,20].map(r=>`<button class="act ${todayTar.rakah===r?'plan-done-btn':''}" data-rakah="${r}"><bdi dir="ltr">${r}</bdi> ${f.rakah}${todayTar.rakah===r?' ✓':''}</button>`).join('')}
      <button class="act" data-rakah="0">✕</button>
      <label class="tar-witr"><input type="checkbox" id="tarWitr" ${todayTar.witr?'checked':''}> ${f.witr}</label>
    </div>
    <p>${f.taraweehTotal}: <b><bdi dir="ltr">${tarDays}</bdi></b> · <bdi dir="ltr">${tarRakah}</bdi> ${f.rakah}</p>
  </div>
  ${placeControlsHTML()}`;
  document.getElementById('back').onclick=()=>{view='home';home();};
  document.getElementById('ramJuz').onclick=()=>{
    if(typeof QURAN_FULL!=='undefined'){view='home';current='quranfull';quranParaView(juz-1);}
    else showLangToast(f.loadingWait);
  };
  document.getElementById('ramDuas').onclick=()=>openFolderSafe('ramadan');
  const saveTar=()=>{try{localStorage.setItem('swz-taraweeh',JSON.stringify(tar));}catch(e){}};
  main.querySelectorAll('[data-rakah]').forEach(b=>b.onclick=()=>{
    tar[todayKey]={rakah:+b.dataset.rakah,witr:document.getElementById('tarWitr').checked?1:0};
    saveTar();ramadanView();
  });
  document.getElementById('tarWitr').onchange=e=>{
    tar[todayKey]={rakah:(tar[todayKey]||{}).rakah||0,witr:e.target.checked?1:0};
    saveTar();
  };
  bindPlaceControls(ramadanView);
  /* Live countdown: sehri (Fajr) ya iftar (Maghrib), jo pehle aaye */
  if(window.__swzRamTimer)clearInterval(window.__swzRamTimer);
  const tick=()=>{
    const el=document.getElementById('ramCount'),lb=document.getElementById('ramCountLabel');
    if(!el||view!=='ramadan'){clearInterval(window.__swzRamTimer);return;}
    const n=new Date(),pp=placeNowParts(n);
    const d0=new Date(pp.year,pp.month-1,pp.day,12);
    const tt=SWZ.prayerTimes(d0,p.lat,p.lng,tzOffset(p.tz,n),{method,asr});
    const tm=SWZ.prayerTimes(new Date(d0.getTime()+864e5),p.lat,p.lng,tzOffset(p.tz,n),{method,asr});
    let target,label;
    if(pp.hour<tt.fajr){target=tt.fajr;label=f.sehriEnds;}
    else if(pp.hour<tt.maghrib){target=tt.maghrib;label=f.iftarIn;}
    else{target=tm.fajr+24;label=f.sehriEnds;}
    let sec=Math.max(0,Math.round((target-pp.hour)*3600));
    const hh=Math.floor(sec/3600),mm=Math.floor(sec%3600/60),ss=sec%60;
    lb.textContent='⏳ '+label;
    el.textContent=String(hh).padStart(2,'0')+':'+String(mm).padStart(2,'0')+':'+String(ss).padStart(2,'0');
  };
  tick();window.__swzRamTimer=setInterval(tick,1000);
  window.scrollTo({top:0,behavior:'smooth'});
}

applyPrefs();
buildDrawer();
buildBottomNav();
applyLang();
try{
  const startFolder=location.hash.slice(1);
  if(startFolder&&DATA[startFolder]){
    history.replaceState({swz:'folder',folder:startFolder},'','#'+startFolder);
    render(startFolder,{fromHistory:true});
  }else{
    history.replaceState({swz:'home'},'',location.pathname+location.search);
    home();
  }
}catch(e){home();}
if('serviceWorker' in navigator)navigator.serviceWorker.register('service-worker.js',{scope:'./',updateViaCache:'none'}).then(r=>r.update()).catch(()=>{});

/* ---- Install pop-up (Malik approved 2026-12-25, sirf is app mein) ---- */
(function(){
  let deferredPrompt=null, shown=false;
  const isStandalone=()=>window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone===true;
  const gone=()=>{try{return localStorage.getItem('swz-install-dismissed')==='1'||localStorage.getItem('swz-installed')==='1';}catch(e){return false;}};
  const remember=k=>{try{localStorage.setItem(k,'1');}catch(e){}};
  const TXT={
    ur:{t:'Sunnah With Zohaib انسٹال کریں',s:'قرآن، حدیث اور دعائیں موبائل پر، بغیر انٹرنیٹ بھی',b:'انسٹال کریں',hint:'Chrome کے مینو (⋮) سے ”Install app“ دبائیں',ios:'Share بٹن سے ”Add to Home Screen“ دبائیں'},
    en:{t:'Install Sunnah With Zohaib',s:'Quran, Hadith & Duas on your phone, works offline',b:'Install',hint:'Tap Chrome menu (⋮) and choose “Install app”',ios:'Tap Share, then “Add to Home Screen”'},
    ko:{t:'Sunnah With Zohaib 설치',s:'휴대폰에서 꾸란, 하디스, 두아를 오프라인으로',b:'설치',hint:'Chrome 메뉴(⋮)에서 “앱 설치”를 누르세요',ios:'공유 버튼에서 “홈 화면에 추가”를 누르세요'}
  };
  function hide(){const el=document.getElementById('installPop');if(el)el.remove();shown=false;}
  function show(){
    if(shown||isStandalone()||gone()||document.getElementById('installPop'))return;
    shown=true;
    const t=TXT[lang]||TXT.en;
    const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
    const el=document.createElement('div');
    el.id='installPop';el.className='install-pop';el.setAttribute('role','dialog');
    el.innerHTML=`<img src="icon-192.png" alt=""><div class="ip-text"><b>${t.t}</b><small>${t.s}</small><small class="ip-hint" hidden>${ios?t.ios:t.hint}</small></div><button class="ip-install" type="button">${t.b}</button><button class="ip-close" type="button" aria-label="Close">✕</button>`;
    document.body.appendChild(el);
    requestAnimationFrame(()=>el.classList.add('show'));
    el.querySelector('.ip-close').onclick=()=>{remember('swz-install-dismissed');hide();};
    el.querySelector('.ip-install').onclick=async()=>{
      if(deferredPrompt){
        deferredPrompt.prompt();
        try{const c=await deferredPrompt.userChoice;if(c&&c.outcome==='accepted')remember('swz-installed');else remember('swz-install-dismissed');}catch(e){}
        deferredPrompt=null;hide();
      }else{
        el.querySelector('.ip-hint').hidden=false;
      }
    };
  }
  window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;setTimeout(show,1200);});
  window.addEventListener('appinstalled',()=>{remember('swz-installed');hide();});
  /* Prompt na mile to bhi hidayat wala pop-up (Chrome menu / iOS) */
  setTimeout(()=>{if(!deferredPrompt)show();},4000);
  /* Language badle to labels bhi badal jayein */
  document.querySelectorAll('.lang-btn').forEach(b=>b.addEventListener('click',()=>{if(shown){hide();setTimeout(show,50);}}));
})();

/* Footer Important links (Malik 2026-12-26) */
document.querySelectorAll('[data-foot]').forEach(b=>b.onclick=()=>{
  const v=b.dataset.foot;
  if(v==='islamkya'){view='home';render('islamkya');}
  else if(v==='quran'){view='home';render('quranfull');}
  else if(v==='hadith'){view='home';cat='booksG';home();}
  else if(v==='duas'){view='home';cat='mauqa';home();}
  else if(v==='history'){view='home';cat='historyG';home();}
  else if(v==='kids'){view='home';render('kids');}
  else if(v==='sawal'){view='home';render('sawal');}
  else if(v==='prayer')prayerView();
  else if(v==='qibla')qiblaView();
  else if(v==='calendar')calendarView();
  else if(v==='settings')settingsView();
  window.scrollTo(0,0);
});

/* About Us page (Malik 2026-12-26) */
function aboutView(){dashHeader(false);
  view='home';current=null;
  const A={
   ur:{h:'ہمارے بارے میں',p:['Sunnah With Zohaib ایک مفت اسلامی ایپ ہے جو ملک زادہ نے بنائی ہے، تاکہ ہر مسلمان اور اسلام سیکھنے والا قرآن، صحیح حدیث اور مسنون دعائیں آسانی سے پڑھ سکے۔','اس ایپ میں پورا قرآن مجید زبر زیر پیش اور ترجمے کے ساتھ، حدیث کی کتابیں حوالے کے ساتھ، صبح شام کے اذکار، سیرت، انبیاء کی کہانیاں، بچوں کے لیے مواد اور اسلام کا سادہ تعارف شامل ہے۔ ایپ کئی زبانوں میں ہے اور آف لائن بھی چلتی ہے۔','ہمارا مقصد صرف اللہ کی رضا اور لوگوں تک صحیح دینی علم پہنچانا ہے۔ ہر حدیث اور دعا کے ساتھ اس کا حوالہ دیا گیا ہے تاکہ پڑھنے والا خود بھی تحقیق کر سکے۔','یہ ایپ IslamHouse.com، QuranEnc.com اور HadeethEnc.com کے مستند مواد سے فائدہ اٹھاتی ہے۔ اللہ اس کوشش کو قبول فرمائے اور پڑھنے والوں کے لیے نفع کا ذریعہ بنائے۔ آمین۔']},
   en:{h:'About Us',p:['Sunnah With Zohaib is a free Islamic app made by Malik Zada, so every Muslim and every seeker can easily read the Quran, authentic Hadith and Prophetic duas.','The app contains the complete Quran with diacritics and translation, Hadith books with references, morning and evening azkaar, Seerah, stories of the Prophets, content for children and a simple introduction to Islam. It works in many languages and offline.','Our only aim is the pleasure of Allah and spreading authentic knowledge. Every hadith and dua carries its reference so readers can verify it themselves.','Content from IslamHouse.com, QuranEnc.com and HadeethEnc.com is included in this app. May Allah accept this effort and make it beneficial for every reader. Ameen.']},
   ko:{h:'소개',p:['Sunnah With Zohaib는 말릭 자다가 만든 무료 이슬람 앱으로, 모든 무슬림과 배우고자 하는 사람이 꾸란, 정통 하디스, 예언자의 두아를 쉽게 읽을 수 있도록 했습니다.','앱에는 발음 기호와 번역이 있는 꾸란 전체, 출처가 있는 하디스 책, 아침저녁 아즈카르, 시라, 예언자들의 이야기, 어린이 콘텐츠와 이슬람 소개가 들어 있습니다. 여러 언어로 오프라인에서도 사용할 수 있습니다.','우리의 목적은 오직 알라의 기쁨과 정통 지식을 전하는 것입니다. 모든 하디스와 두아에는 출처가 있어 직접 확인할 수 있습니다.','이 앱은 IslamHouse.com, QuranEnc.com, HadeethEnc.com의 정통 콘텐츠를 활용합니다. 알라께서 이 노력을 받아 주시고 모든 독자에게 유익하게 하시기를 바랍니다. 아민.']}};
  const a=A[lang]||A.en;
  main.innerHTML=`<button class="back" id="back">${t().back}</button>
  <div class="sec-head"><h2>🕌 ${a.h}</h2><p>Sunnah With Zohaib</p></div>
  <article class="card">${a.p.map(x=>`<p class="${lang==='ur'?'urdu':'daily-tr'}" style="margin-bottom:14px">${esc(x)}</p>`).join('')}
  <p class="partner">Content from IslamHouse.com, QuranEnc.com and HadeethEnc.com</p>
  <p class="copy" dir="ltr">Made with ❤️ by <b>Malik Zada</b></p></article>`;
  document.getElementById('back').onclick=()=>home();
  window.scrollTo(0,0);
}
document.querySelectorAll('[data-foot="about"]').forEach(b=>b.onclick=aboutView);

/* Privacy + Copyright policy pages (Malik 2026-12-26) */
function policyView(kind){dashHeader(false);
  view='home';current=null;
  const P={
   privacy:{h:{ur:'پرائیویسی پالیسی',en:'Privacy Policy',ko:'개인정보 처리방침'},
    ur:['اس ایپ میں کوئی اکاؤنٹ بنانے کی ضرورت نہیں اور اگر آپ mailing list subscribe کریں تو صرف آپ کا نام اور email محفوظ ہوتا ہے، اور وہ کسی دوسرے subscriber کو show نہیں ہوتا۔','نماز کے اوقات اور قبلہ کے لیے location صرف آپ کی اجازت سے اور صرف آپ کے موبائل پر استعمال ہوتی ہے، تاکہ آپ کے شہر کے اوقات دکھائے جا سکیں۔','پسندیدہ دعائیں، زبان، فونٹ اور ترتیبات آپ کے موبائل میں ہی محفوظ ہوتی ہیں۔ زبان کا پیک آف لائن استعمال کے لیے موبائل میں cache ہوتا ہے۔','ہم آپ کا ڈیٹا فروخت نہیں کرتے۔ ایپ میں دیے گئے بیرونی لنکس (IslamHouse.com، QuranEnc.com، HadeethEnc.com اور سوشل میڈیا) ان ویب سائٹس کی اپنی پالیسی کے تحت چلتے ہیں۔','کوئی سوال ہو تو ای میل کریں: sunnahwithzaibi@gmail.com'],
    en:['This app needs no account, and if you join the mailing list, only your name and email are stored, and they are never shown to other subscribers.','Location is used only with your permission and only on your device, to show prayer times and Qibla for your city.','Favorites, language, font size and settings are stored only on your device. Language packs are cached on your device for offline use.','We do not sell your data. External links in the app (IslamHouse.com, QuranEnc.com, HadeethEnc.com and social media) follow those websites’ own policies.','Questions? Email: sunnahwithzaibi@gmail.com'],
    ko:['이 앱은 계정이 필요 없으며 이름, 전화번호 등 개인정보를 수집하지 않습니다.','위치는 허락한 경우에만 기기 안에서 예배 시간과 키블라를 보여 주는 데 사용됩니다.','즐겨찾기, 언어, 글자 크기와 설정은 기기에만 저장됩니다. 언어 팩은 오프라인 사용을 위해 기기에 캐시됩니다.','데이터를 판매하지 않습니다. 외부 링크는 해당 웹사이트의 정책을 따릅니다.','문의: sunnahwithzaibi@gmail.com']},
   copyright:{h:{ur:'کاپی رائٹ پالیسی',en:'Copyright Policy',ko:'저작권 정책'},
    ur:['Sunnah With Zohaib ایپ کا نام، ڈیزائن، ترتیب اور اس میں لکھا گیا مواد ملک زادہ کا ہے۔ براہ کرم ایپ یا اس کے مواد کو کاپی کر کے اپنے نام سے شائع نہ کریں۔','قرآن مجید، حدیث اور دعاؤں کا مستند مواد IslamHouse.com، QuranEnc.com اور HadeethEnc.com سے شامل ہے۔ جہاں بھی یہ مواد استعمال کریں، ماخذ کا نام واضح لکھنا لازمی ہے۔','ایک دعا یا حدیث کی تصویر source کے ساتھ شیئر کرنا جائز اور صدقہ جاریہ ہے، لیکن پوری ایپ، اس کا ڈیزائن یا بڑا حصہ بغیر اجازت نقل کرنا منع ہے۔','اگر کہیں غلطی نظر آئے یا اجازت چاہیے ہو تو ای میل کریں: sunnahwithzaibi@gmail.com'],
    en:['The name, design, arrangement and written content of the Sunnah With Zohaib app belong to Malik Zada. Please do not copy the app or its content and publish it under another name.','Authentic Quran, Hadith and dua content is from IslamHouse.com, QuranEnc.com and HadeethEnc.com. Wherever you use this content, clearly naming the source is required.','Sharing a single dua or hadith picture with its source is welcome and a continuing charity, but copying the whole app, its design or large parts of it without permission is not allowed.','Found an error, or need permission? Email: sunnahwithzaibi@gmail.com'],
    ko:['Sunnah With Zohaib 앱의 이름, 디자인, 구성과 작성 콘텐츠는 말릭 자다의 것입니다. 앱이나 콘텐츠를 복사해 다른 이름으로 게시하지 마세요.','꾸란, 하디스, 두아의 정통 콘텐츠는 IslamHouse.com, QuranEnc.com, HadeethEnc.com에서 가져왔습니다. 사용할 때는 출처를 분명히 밝혀야 합니다.','출처와 함께 두아나 하디스 그림 하나를 공유하는 것은 환영하지만, 허락 없이 앱 전체나 디자인을 복사하는 것은 허용되지 않습니다.','오류 발견 또는 허락 요청: sunnahwithzaibi@gmail.com']}};
  const p=P[kind],a=p[lang]||p.en;
  main.innerHTML=`<button class="back" id="back">${t().back}</button>
  <div class="sec-head"><h2>${kind==='privacy'?'🔒':'©'} ${p.h[lang]||p.h.en}</h2><p>Sunnah With Zohaib</p></div>
  <article class="card">${a.map(x=>`<p class="${lang==='ur'?'urdu':'daily-tr'}" style="margin-bottom:14px">${esc(x)}</p>`).join('')}
  <p class="partner">Content from IslamHouse.com, QuranEnc.com and HadeethEnc.com</p>
  <p class="copy" dir="ltr">© ${new Date().getFullYear()} Sunnah With Zohaib. All rights reserved.<br>Made with ❤️ by <b>Malik Zada</b></p></article>`;
  document.getElementById('back').onclick=()=>home();
  window.scrollTo(0,0);
}
document.querySelectorAll('[data-foot="privacy"]').forEach(b=>b.onclick=()=>policyView('privacy'));
document.querySelectorAll('[data-foot="copyright"]').forEach(b=>b.onclick=()=>policyView('copyright'));

/* Mailing list subscribe — insert-only, subscribers kabhi public show nahi hote */
(function(){
 const form=document.getElementById('mailingForm'); if(!form)return;
 const msg=document.getElementById('mailMsg'), btn=document.getElementById('mailSubmit');
 const URL='https://rxxhxnlnjpavssvoffmu.supabase.co/rest/v1/mailing_subscribers';
 const KEY='sb_publishable_MIbB73lMqvXBJCOy7sByJw_HrLgherd';
 form.addEventListener('submit',async e=>{
  e.preventDefault();
  const name=document.getElementById('mailName').value.trim();
  const email=document.getElementById('mailEmail').value.trim().toLowerCase();
  if(document.getElementById('mailWebsite').value)return;
  msg.className='mail-msg';
  if(name.length<2){msg.textContent=mailArr()[7];msg.classList.add('err');return;}
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){msg.textContent=mailArr()[8];msg.classList.add('err');return;}
  btn.disabled=true;btn.textContent=mailArr()[11];msg.textContent='';
  try{
   const r=await fetch(URL,{method:'POST',headers:{apikey:KEY,Authorization:'Bearer '+KEY,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify({name:name,email:email,language:(typeof selLang!=='undefined'?selLang:'en'),source:'sunnah-with-zohaib-app'})});
   if(r.ok||r.status===409){msg.textContent=mailArr()[6];msg.classList.add('ok');form.reset();}
   else{msg.textContent=mailArr()[9];msg.classList.add('err');}
  }catch(_){msg.textContent=mailArr()[10];msg.classList.add('err');}
  btn.disabled=false;btn.textContent=mailArr()[4];
 });
})();

/* Heavy data lazy-load: homepage pehle khule, pura Quran/hadees baad mein (kam RAM phone blank na ho) */
(function(){
  /* Counts pehle sahi hon: translations+expansion files SAB SE PEHLE,
     Quran ki 9MB files sab se aakhir mein (warna Subah 16 dikhta tha) */
  const files=['add-general.js','add-worship.js','add-content-dec28.js','add-ulama.js','islam-expand.js','add-hadith.js','dedupe.js','dedupe2.js','languages.js','quran-full-1.js','quran-full-2.js','quran-full-3.js','quran-full-4.js','quran-full-5.js','quran-full-6.js','quran-full-7.js'];
  let i=0;
  const refresh=()=>{try{applyLang();buildDrawer();if(view==='home'&&!current)home();}catch(e){}};
  const next=()=>{
    if(i>=files.length){refresh();return;}
    const f=files[i++];
    const sc=document.createElement('script');sc.src=f+'?v=118';
    sc.onload=()=>{if(i<=8)refresh();next();}; /* i=7 dedupe2.js: duplicate khatam hote hi homepage refresh, Quran load ka intezar nahi (Malik 2026-12-27) */
    sc.onerror=next;document.body.appendChild(sc);
  };
  next();
})();

/* Hijri date Maghrib par khud badle: app khula ho to Maghrib ke waqt
   homepage/drawer refresh, bina app band kiye nayi Islami date aa jaye */
(function(){
  function schedule(){
    try{
      const now=new Date(),pn=placeNowParts(now),p=pn.place;
      const method=localStorage.getItem('swz-method')||'Karachi',asr=+localStorage.getItem('swz-asr')||2;
      const times=SWZ.prayerTimes(new Date(pn.year,pn.month-1,pn.day,12),p.lat,p.lng,tzOffset(p.tz,now),{method,asr});
      let diffH=times.maghrib-pn.hour;
      if(diffH<=0)diffH+=24; /* aaj ka Maghrib guzar gaya, kal wala */
      const ms=Math.min(diffH*36e5+1500,6*36e5);
      setTimeout(()=>{try{buildDrawer();if(view==='home'&&!current)home();}catch(e){}schedule();},ms);
    }catch(e){setTimeout(schedule,36e5);}
  }
  schedule();
})();
