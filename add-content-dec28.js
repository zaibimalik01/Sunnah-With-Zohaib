/* Sunnah With Zohaib — add-content-dec28.js
   NAYA content (2026-12-28): sirf naye folders, mojooda files ko nahi chhera gaya.
   Format add-worship.js jaisa hai:
     DATA[key] = {title (Urdu), icon, desc (Urdu), items:[{n,c,a,u,i}]}
     TR[key+':'+index] = {ne,ue,ie, nk,uk,ik}
     EXTRA_F[key] / F[key] = {en:[title,desc], ko:[title,desc]}
   Row format: [nameUrdu, arabic, detailUrdu, sourceRef,
                nameEn, detailEn, nameKo, detailKo]
   Har item ke saath source/reference hai; Korean aksar summary hai.
   Folders (kul 216 items):
     seerattimeline     44 items
     sahaba             34 items
     masailroz          34 items
     duasmauqa          44 items
     hajjumrah          28 items
     bachonkahaniyan    32 items
   LOAD ORDER (integration): data.js, translations.js, extra-data.js ke BAAD
   aur script.js ke baad (taake F/GROUPS maujood hon), masalan script.js ke
   lazy-load files[] mein 'add-worship.js' ke baad 'add-content-dec28.js'
   shamil karein, service-worker.js FILES mein bhi add karein (offline).
   GROUPS mein naye folder keys jodna integration ka hissa hai, masalan:
     historyG: 'seerattimeline','sahaba' ; mauqa: 'duasmauqa','hajjumrah' ;
     roz: 'masailroz' ; kids group/mauqa: 'bachonkahaniyan'
   Agar folder pehle se maujood ho to makeFolder use nahi badalta
   (duplicate se hifazat). Sharakat wali line kahin nahi likhi gayi;
   IslamHouse/QuranEnc/HadeethEnc ka content is file mein istemal nahi hua —
   sources Quran, hadees ki kitabein aur seerat/fiqh ki kitabein hain. */
(function(){
if(typeof DATA==='undefined'||typeof TR==='undefined')return;

var DEC28_F={
 "seerattimeline": {
  "en": [
   "Seerah Timeline — Birth to Passing",
   "Key dated events of the Prophet's ﷺ life with sources"
  ],
  "ko": [
   "시라 연표 — 탄생부터 별세까지",
   "출처와 함께 보는 예언자 ﷺ 생애의 주요 사건"
  ]
 },
 "sahaba": {
  "en": [
   "Lives of the Companions (RA)",
   "Rightly guided caliphs, ten promised Paradise, famous Companions and women Companions, with sources"
  ],
  "ko": [
   "교우들(RA)의 삶",
   "정통 칼리프, 천국을 약속받은 열 명, 유명한 교우들의 삶과 출처"
  ]
 },
 "masailroz": {
  "en": [
   "Everyday Life Issues",
   "Business, marriage and inheritance — Q&A with Quran, hadith and fiqh references"
  ],
  "ko": [
   "일상생활의 문제",
   "사업, 결혼, 상속 — 꾸란·하디스·피크 출처와 함께하는 문답"
  ]
 },
 "duasmauqa": {
  "en": [
   "More Duas by Occasion",
   "New duas for travel, illness, distress and provision, with Arabic text and sources"
  ],
  "ko": [
   "상황별 두아 — 추가",
   "여행, 질병, 고민, 생계를 위한 새 두아, 아랍어 본문과 출처 포함"
  ]
 },
 "hajjumrah": {
  "en": [
   "Hajj & Umrah Guide",
   "Rites step by step in order, with dua at each place in Arabic, translation and source"
  ],
  "ko": [
   "하지·움라 가이드",
   "의식을 순서대로 단계별로, 각 장소의 기도를 아랍어·번역·출처와 함께"
  ]
 },
 "bachonkahaniyan": {
  "en": [
   "For Kids — New Stories and Q&A",
   "Stories and questions in easy language, with sources"
  ],
  "ko": [
   "어린이를 위해 — 새 이야기와 문답",
   "쉬운 언어로 쓴 이야기와 질문, 출처 포함"
  ]
 }
};
if(typeof EXTRA_F!=='undefined')Object.assign(EXTRA_F,DEC28_F);
if(typeof F!=='undefined')Object.assign(F,DEC28_F);

function makeFolder(key,title,icon,desc,rows){
  if(DATA[key])return; /* pehle se ho to duplicate na banao */
  DATA[key]={title:title,icon:icon,desc:desc,items:[]};
  rows.forEach(function(r,idx){
    DATA[key].items.push({n:r[0],c:1,a:r[1],u:r[2],i:'حوالہ: '+r[3]});
    TR[key+':'+idx]={ne:r[4],ue:r[5],ie:'Source: '+r[3],
                     nk:r[6],uk:r[7],ik:'출처: '+r[3]};
  });
}


/* ===== seerattimeline: 44 items ===== */
makeFolder("seerattimeline","سیرتِ نبوی ﷺ — مکمل ٹائم لائن","🌙","ولادت سے وصال تک تاریخ کے ساتھ اہم واقعات، حوالے کے ساتھ",
[
[
"1۔ ولادتِ باسعادت — عام الفیل، تقریباً 570ء",
"وُلِدَ النَّبِيُّ ﷺ عَامَ الْفِيلِ",
"نبی کریم ﷺ عام الفیل میں مکہ مکرمہ میں پیدا ہوئے؛ مشہور قول کے مطابق 12 ربیع الاول، پیر کا دن۔ والد حضرت عبداللہ رضی اللہ عنہ ولادت سے پہلے وفات پا چکے تھے، والدہ حضرت آمنہ بنت وہب تھیں۔ اسی سال ابرہہ کا لشکر کعبہ پر حملے کے لیے آیا اور اللہ نے اسے ناکام کیا، جس کا ذکر سورۃ الفیل میں ہے۔",
"Ibn Hisham, As-Seerah an-Nabawiyyah; Ar-Raheeq al-Makhtum (Safiur Rahman Mubarakpuri), Makki period; Quran 105:1-5",
"1. Blessed Birth — Year of the Elephant, c. 570 CE",
"The Prophet ﷺ was born in Makkah in the Year of the Elephant, on a Monday; the well-known view dates it 12 Rabi al-Awwal. His father Abdullah had died before his birth; his mother was Aminah bint Wahb. That same year Abraha's army marched on the Kaaba and Allah defeated it, as told in Surah Al-Fil.",
"1. 축복받은 탄생 — 코끼리의 해, 약 570년",
"한국어 요약: 예언자 ﷺ께서는 코끼리의 해 메카에서 태어나셨습니다. 아버지는 탄생 전에 돌아가셨고 어머니는 아미나 빈트 와흐브였습니다. 같은 해 아브라하의 군대가 카바를 공격했으나 알라께서 물리치셨습니다(꾸란 105장)."
],
[
"2۔ رضاعت — حضرت حلیمہ سعدیہ کے پاس",
"حَلِيمَةُ السَّعْدِيَّةُ",
"عرب کے دستور کے مطابق آپ ﷺ کو بنو سعد کی حضرت حلیمہ سعدیہ رضی اللہ عنہا کے پاس دودھ پلانے اور پرورش کے لیے بھیجا گیا۔ آپ ﷺ تقریباً چار پانچ سال ان کے پاس رہے، اس دوران شقِ صدر کا واقعہ پیش آیا جسے صحیح مسلم میں بیان کیا گیا ہے۔",
"Sahih Muslim 162; Ibn Hisham, As-Seerah; Ar-Raheeq al-Makhtum",
"2. Fosterage with Halimah as-Sa'diyyah",
"Following Arab custom, the Prophet ﷺ was sent to Halimah as-Sa'diyyah of Banu Sa'd for nursing and upbringing. He stayed about four to five years; during this time the opening of the chest occurred, reported in Sahih Muslim.",
"2. 할리마 앗사디야에게서의 양육",
"한국어 요약: 아랍 풍습에 따라 예언자 ﷺ께서는 바누 사드의 할리마에게 맡겨져 약 4~5년 자라셨고, 그 기간 가슴이 열리는 사건이 있었습니다(사히 무슬림 162)."
],
[
"3۔ والدہ اور دادا کی وفات — تقریباً 576ء و 578ء",
"وَفَاةُ أُمِّهِ وَجَدِّهِ",
"تقریباً چھ سال کی عمر میں والدہ حضرت آمنہ کا ابواء کے مقام پر انتقال ہوا، پھر دادا حضرت عبدالمطلب نے کفالت کی۔ تقریباً آٹھ سال کی عمر میں دادا بھی وفات پا گئے تو چچا حضرت ابوطالب نے آپ ﷺ کی پرورش کی ذمہ داری اٹھائی۔",
"Ibn Hisham, As-Seerah; Ar-Raheeq al-Makhtum; Ibn Kathir, Al-Bidayah wan-Nihayah",
"3. Death of His Mother and Grandfather — c. 576 & 578 CE",
"At about six, his mother Aminah died at Abwa; his grandfather Abd al-Muttalib then cared for him. When the grandfather died at about age eight, his uncle Abu Talib took over his upbringing.",
"3. 어머니와 할아버지의 별세 — 약 576·578년",
"한국어 요약: 여섯 살 무렵 어머니가 아브와에서 돌아가셨고, 여덟 살 무렵 할아버지도 별세하여 삼촌 아부 탈리브가 양육을 맡았습니다."
],
[
"4۔ شام کا سفر اور بحیرا راہب — تقریباً 582ء",
"بَحِيرَا الرَّاهِبُ",
"تقریباً بارہ سال کی عمر میں آپ ﷺ چچا ابوطالب کے ساتھ تجارتی قافلے میں شام گئے۔ بصریٰ کے قریب عیسائی راہب بحیرا نے آپ ﷺ میں نبوت کی نشانیاں پہچانیں اور ابوطالب کو یہودیوں سے حفاظت کی تنبیہ کی۔",
"Jami at-Tirmidhi 3620 (hasan gharib per Tirmidhi); Ibn Hisham, As-Seerah",
"4. Journey to Syria and Bahira the Monk — c. 582 CE",
"At about twelve he travelled with Abu Talib in a trade caravan to Syria. Near Busra the Christian monk Bahira recognised signs of prophethood in him and warned Abu Talib to guard him.",
"4. 시리아 여행과 수도사 바히라 — 약 582년",
"한국어 요약: 열두 살 무렵 삼촌과 시리아로 여행했고, 부스라 근처에서 수도사 바히라가 예언자성의 징표를 알아보고 보호를 당부했습니다."
],
[
"5۔ حلف الفضول — تقریباً 590ء",
"حِلْفُ الْفُضُولِ",
"تقریباً بیس سال کی عمر میں آپ ﷺ مکہ کے اس معاہدے میں شریک ہوئے جس کا مقصد مظلوم کی مدد اور حق دلانا تھا، خواہ وہ کسی بھی قبیلے سے ہو۔ آپ ﷺ نے بعد میں فرمایا کہ اسلام میں بھی ایسی دعوت ملے تو قبول کروں گا۔",
"Musnad Ahmad; Ibn Hisham, As-Seerah; Ar-Raheeq al-Makhtum",
"5. Hilf al-Fudul Pact — c. 590 CE",
"At about twenty he joined this Makkan pact to help the oppressed and restore their rights, whatever their tribe. He later said that if called to such a pact in Islam, he would accept.",
"5. 힐프 알푸둘 협약 — 약 590년",
"한국어 요약: 스무 살 무렵 억압받는 사람을 돕는 메카의 협약에 참여하셨고, 훗날 이슬람에서도 이런 협약에 부름받으면 응하겠다고 하셨습니다."
],
[
"6۔ حضرت خدیجہ رضی اللہ عنہا سے نکاح — تقریباً 595ء",
"زَوَاجُهُ مِنْ خَدِيجَةَ رَضِيَ اللَّهُ عَنْهَا",
"پچیس سال کی عمر میں آپ ﷺ کا نکاح حضرت خدیجہ بنت خویلد رضی اللہ عنہا سے ہوا، جو مکہ کی معزز تاجر خاتون تھیں۔ آپ ﷺ نے ان کی تجارت سنبھالی تھی اور امانت داری سے متاثر ہو کر انہوں نے نکاح کی پیشکش کی۔ حضرت خدیجہ رضی اللہ عنہا کی وفات تک آپ ﷺ نے دوسرا نکاح نہیں کیا۔",
"Sahih al-Bukhari, Kitab Manaqib al-Ansar (marriage of Khadijah); Ibn Hisham, As-Seerah",
"6. Marriage to Khadijah (RA) — c. 595 CE",
"At twenty-five he married Khadijah bint Khuwaylid, a respected Makkan merchant whose trade he had managed; impressed by his trustworthiness, she proposed marriage. He took no other wife during her lifetime.",
"6. 카디자(RA)와의 결혼 — 약 595년",
"한국어 요약: 스물다섯 살에 메카의 존경받는 상인 카디자 빈트 쿠와일리드와 결혼하셨으며, 그분이 살아 계시는 동안 다른 결혼을 하지 않으셨습니다."
],
[
"7۔ حجرِ اسود کی تنصیب کا فیصلہ — تقریباً 605ء",
"الْحَجَرُ الْأَسْوَدُ",
"پینتیس سال کی عمر میں کعبہ کی تعمیرِ نو کے وقت حجرِ اسود رکھنے پر قبائل میں اختلاف ہوا۔ آپ ﷺ نے چادر بچھا کر پتھر اس پر رکھا، ہر قبیلے کے سردار نے چادر کا کونا پکڑا اور آپ ﷺ نے اپنے ہاتھ سے پتھر نصب کیا؛ یوں خون خرابہ ٹل گیا۔",
"Ibn Hisham, As-Seerah; Ar-Raheeq al-Makhtum",
"7. Settling the Black Stone Dispute — c. 605 CE",
"At thirty-five, during the rebuilding of the Kaaba, tribes disputed who would set the Black Stone. He placed it on a cloth, each chief held a corner, and he set it with his own hands, averting bloodshed.",
"7. 검은 돌 분쟁의 해결 — 약 605년",
"한국어 요약: 서른다섯 살, 카바 재건 때 검은 돌을 놓을 권리를 두고 다툼이 일자 천 위에 돌을 올려 각 부족장이 모서리를 잡게 하고 직접 설치하여 유혈을 막으셨습니다."
],
[
"8۔ غارِ حرا اور پہلی وحی — 610ء، رمضان",
"اِقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ",
"چالیس سال کی عمر میں غارِ حرا میں حضرت جبرائیل علیہ السلام پہلی وحی لے کر آئے: «اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ» (العلق 96:1-5)۔ آپ ﷺ گھر لوٹے تو حضرت خدیجہ رضی اللہ عنہا نے تسلی دی اور ورقہ بن نوفل کے پاس لے گئیں، جنہوں نے نبوت کی تصدیق کی۔",
"Sahih al-Bukhari 3; Sahih Muslim 160; Quran 96:1-5",
"8. Cave Hira and the First Revelation — 610 CE, Ramadan",
"At forty, Jibril brought the first revelation in Cave Hira: 'Read in the name of your Lord who created' (96:1-5). Khadijah comforted him and took him to Waraqah ibn Nawfal, who confirmed his prophethood.",
"8. 히라 동굴과 첫 계시 — 610년 라마단",
"한국어 요약: 마흔 살에 히라 동굴에서 지브릴이 첫 계시 '읽으라, 창조하신 주님의 이름으로'(96:1-5)를 가져왔고, 카디자와 와라카가 이를 확인했습니다."
],
[
"9۔ خفیہ دعوت اور سابقون الاولون — 610 تا 613ء",
"السَّابِقُونَ الْأَوَّلُونَ",
"ابتدائی تین سال دعوت خفیہ رہی۔ سب سے پہلے حضرت خدیجہ، حضرت ابوبکر، حضرت علی اور حضرت زید بن حارثہ رضی اللہ عنہم ایمان لائے۔ دارِ ارقم مسلمانوں کی تعلیم و اجتماع کا پہلا مرکز بنا۔",
"Ibn Hisham, As-Seerah; Ar-Raheeq al-Makhtum; Quran 9:100",
"9. Secret Call and the First Believers — 610-613 CE",
"For the first three years the call was private. Khadijah, Abu Bakr, Ali and Zayd ibn Harithah were among the first to believe. Dar al-Arqam became the first centre of teaching and gathering.",
"9. 비밀 선교와 최초의 신자들 — 610~613년",
"한국어 요약: 처음 3년간 선교는 비밀로 이루어졌고 카디자, 아부 바크르, 알리, 자이드가 먼저 믿었습니다. 다르 알아르캄이 첫 교육 중심지가 되었습니다."
],
[
"10۔ صفا سے کھلی دعوت — تقریباً 613ء",
"وَأَنْذِرْ عَشِيرَتَكَ الْأَقْرَبِينَ",
"«اپنے قریب ترین رشتہ داروں کو ڈرائیے» (الشعراء 26:214) کے حکم پر آپ ﷺ نے صفا پہاڑی سے قریش کو توحید کی دعوت دی۔ ابولہب نے مخالفت کی، جس پر سورۃ المسد نازل ہوئی۔",
"Sahih al-Bukhari 4770; Sahih Muslim 208; Quran 26:214, 111:1-5",
"10. Open Call from Mount Safa — c. 613 CE",
"On the command 'Warn your nearest kin' (26:214), he called Quraysh from Mount Safa to worship Allah alone. Abu Lahab opposed him, and Surah Al-Masad was revealed.",
"10. 사파 산에서의 공개 선교 — 약 613년",
"한국어 요약: '가장 가까운 친족에게 경고하라'(26:214)는 명령으로 사파 산에서 쿠라이시를 유일신 신앙으로 초대하셨고, 아부 라합이 반대하여 알마사드 장이 계시되었습니다."
],
[
"11۔ مکہ میں ظلم و آزمائش — 613 تا 619ء",
"الِابْتِلَاءُ فِي مَكَّةَ",
"قریش نے مسلمانوں پر ظلم بڑھا دیا: حضرت بلال رضی اللہ عنہ کو گرم ریت پر لٹایا گیا، حضرت سمیہ و یاسر رضی اللہ عنہما پہلے شہید ہوئے۔ آپ ﷺ نے صبر کی تلقین کی اور جنت کی بشارت دی۔",
"Sahih al-Bukhari, Kitab Manaqib al-Ansar; Ibn Hisham, As-Seerah; Ar-Raheeq al-Makhtum",
"11. Persecution in Makkah — 613-619 CE",
"Quraysh intensified persecution: Bilal was laid on hot sand, and Sumayyah and Yasir became the first martyrs. The Prophet ﷺ counselled patience and promised Paradise.",
"11. 메카에서의 박해 — 613~619년",
"한국어 요약: 쿠라이시의 박해가 심해져 빌랄은 뜨거운 모래 위에 눕혀졌고 수마이아와 야시르가 첫 순교자가 되었습니다. 예언자 ﷺ께서는 인내를 권하고 천국을 약속하셨습니다."
],
[
"12۔ ہجرتِ حبشہ — 615ء (5 نبوی)",
"الْهِجْرَةُ إِلَى الْحَبَشَةِ",
"آپ ﷺ کے حکم سے مسلمانوں کا ایک گروہ عادل بادشاہ نجاشی کے ملک حبشہ ہجرت کر گیا۔ حضرت جعفر بن ابی طالب رضی اللہ عنہ نے نجاشی کے دربار میں اسلام کا تعارف پیش کیا اور سورۃ مریم کی تلاوت کی؛ نجاشی نے مسلمانوں کو پناہ دی۔",
"Musnad Ahmad; Ibn Hisham, As-Seerah; Ar-Raheeq al-Makhtum",
"12. Migration to Abyssinia — 615 CE (5th year of prophethood)",
"At his instruction a group of Muslims migrated to Abyssinia under the just king Negus. Ja'far ibn Abi Talib presented Islam at court and recited Surah Maryam; the Negus granted them refuge.",
"12. 아비시니아 이주 — 615년",
"한국어 요약: 무슬림 무리가 공정한 왕 네구스의 아비시니아로 이주했고, 자파르가 궁정에서 이슬람을 소개하고 마리아 장을 낭송하여 피난을 허락받았습니다."
],
[
"13۔ حضرت حمزہ اور حضرت عمر رضی اللہ عنہما کا اسلام — 616ء",
"إِسْلَامُ حَمْزَةَ وَعُمَرَ",
"چھٹے سالِ نبوت میں پہلے حضرت حمزہ بن عبدالمطلب اور پھر حضرت عمر بن خطاب رضی اللہ عنہما اسلام لائے، جس سے مسلمانوں کو قوت ملی اور وہ کھل کر کعبہ کے پاس نماز پڑھنے لگے۔",
"Ibn Hisham, As-Seerah; Ar-Raheeq al-Makhtum; Sahih al-Bukhari, Kitab Fada'il Ashab an-Nabi",
"13. Islam of Hamzah and Umar — 616 CE",
"In the sixth year of prophethood Hamzah ibn Abd al-Muttalib, then Umar ibn al-Khattab, accepted Islam, strengthening the Muslims so they could pray openly near the Kaaba.",
"13. 함자와 우마르의 개종 — 616년",
"한국어 요약: 예언자성의 여섯째 해 함자와 우마르가 이슬람을 받아들여 무슬림이 강해졌고 카바 근처에서 공개적으로 예배할 수 있게 되었습니다."
],
[
"14۔ شعبِ ابی طالب کا مقاطعہ — 616 تا 619ء",
"حِصَارُ شِعْبِ أَبِي طَالِبٍ",
"قریش نے بنو ہاشم اور بنو مطلب کا سماجی و معاشی مقاطعہ کر دیا؛ آپ ﷺ اور ساتھی تقریباً تین سال شعبِ ابی طالب میں محصور رہے، یہاں تک کہ بھوک کی شدت سے درختوں کے پتے کھانے پڑے۔ بالآخر معاہدہ ختم ہوا۔",
"Ibn Hisham, As-Seerah; Ar-Raheeq al-Makhtum",
"14. Boycott in Shi'b Abi Talib — 616-619 CE",
"Quraysh imposed a social and economic boycott on Banu Hashim and Banu al-Muttalib; the Prophet ﷺ and his companions were confined in Shi'b Abi Talib for about three years, at times eating leaves from hunger, until the pact collapsed.",
"14. 시브 아비 탈리브 봉쇄 — 616~619년",
"한국어 요약: 쿠라이시가 바누 하심 등을 약 3년간 봉쇄하여 굶주림에 나뭇잎까지 먹어야 했고, 결국 협약이 무너졌습니다."
],
[
"15۔ عام الحزن — 619ء (10 نبوی)",
"عَامُ الْحُزْنِ",
"مقاطعے کے خاتمے کے بعد اسی سال چچا ابوطالب اور حضرت خدیجہ رضی اللہ عنہا دونوں وفات پا گئے، اس لیے یہ سال «غم کا سال» کہلایا۔ اس کے بعد قریش کی ایذائیں مزید بڑھ گئیں۔",
"Ibn Hisham, As-Seerah; Ar-Raheeq al-Makhtum",
"15. Year of Sorrow — 619 CE (10th year)",
"After the boycott ended, both Abu Talib and Khadijah died in the same year, so it was called the Year of Sorrow. Quraysh's harm then increased further.",
"15. 슬픔의 해 — 619년",
"한국어 요약: 봉쇄가 끝난 뒤 같은 해 아부 탈리브와 카디자가 모두 별세하여 '슬픔의 해'라 불렸고, 박해는 더 심해졌습니다."
],
[
"16۔ سفرِ طائف — 619ء",
"رِحْلَةُ الطَّائِفِ",
"آپ ﷺ دعوت کے لیے طائف گئے مگر سرداروں نے انکار کیا اور اوباشوں نے پتھر مار کر آپ ﷺ کو زخمی کر دیا۔ آپ ﷺ نے مشہور دعا میں اپنی کمزوری کی شکایت صرف اللہ سے کی اور طائف والوں کے لیے ہدایت کی دعا فرمائی۔",
"Ibn Hisham, As-Seerah; Ar-Raheeq al-Makhtum; Sahih al-Bukhari 3231 (angel of the mountains)",
"16. Journey to Taif — 619 CE",
"He went to Taif to invite its people, but its chiefs rejected him and a mob stoned him until he bled. In his famous supplication he complained of his weakness to Allah alone and prayed for Taif's guidance.",
"16. 타이프 여행 — 619년",
"한국어 요약: 타이프에서 거절당하고 돌에 맞아 피를 흘리셨으나, 유명한 기도로 자신의 약함을 알라께만 호소하고 타이프 사람들의 인도를 빌었습니다."
],
[
"17۔ اسراء و معراج — تقریباً 620-621ء",
"الْإِسْرَاءُ وَالْمِعْرَاجُ",
"اللہ تعالیٰ نے آپ ﷺ کو راتوں رات مسجدِ حرام سے مسجدِ اقصیٰ تک سیر کرائی (اسراء) اور پھر آسمانوں کی طرف اٹھایا (معراج)۔ اسی موقع پر پانچ وقت کی نمازیں فرض ہوئیں۔",
"Quran 17:1; Sahih al-Bukhari 3887; Sahih Muslim 162",
"17. Isra and Mi'raj — c. 620-621 CE",
"Allah took him by night from al-Masjid al-Haram to al-Masjid al-Aqsa (Isra) and raised him through the heavens (Mi'raj). The five daily prayers were prescribed on this occasion.",
"17. 이스라와 미으라즈 — 약 620~621년",
"한국어 요약: 알라께서 밤에 하람 모스크에서 아크사 모스크로, 이어 하늘로 올리셨으며 이때 하루 다섯 번의 예배가 의무가 되었습니다."
],
[
"18۔ عقبہ کی بیعتیں — 621ء و 622ء",
"بَيْعَةُ الْعَقَبَةِ",
"مدینہ (یثرب) سے آئے ہوئے لوگوں نے منیٰ کے قریب عقبہ پر پہلے 12 اور اگلے سال 75 افراد نے آپ ﷺ کے ہاتھ پر بیعت کی اور مدینہ آنے کی دعوت دی۔ اس سے ہجرت کی راہ ہموار ہوئی۔",
"Musnad Ahmad; Ibn Hisham, As-Seerah; Ar-Raheeq al-Makhtum",
"18. Pledges of Aqabah — 621 & 622 CE",
"Men from Madinah (Yathrib) pledged allegiance at Aqabah near Mina — twelve the first year and seventy-five the next — and invited him to Madinah, paving the way for the Hijrah.",
"18. 아카바 서약 — 621·622년",
"한국어 요약: 마디나 사람들이 아카바에서 첫해 12명, 다음 해 75명이 서약하고 마디나로 초대하여 히즈라의 길이 열렸습니다."
],
[
"19۔ ہجرتِ مدینہ — 622ء (1 ہجری)",
"الْهِجْرَةُ إِلَى الْمَدِينَةِ",
"قریش کے قتل کے منصوبے کے بعد اللہ کے حکم سے آپ ﷺ حضرت ابوبکر رضی اللہ عنہ کے ساتھ مکہ سے مدینہ ہجرت کر گئے؛ غارِ ثور میں تین راتیں قیام ہوا۔ 12 ربیع الاول 1 ہجری کو قبا پہنچے اور پھر مدینہ میں داخل ہوئے۔ اسی سے ہجری تقویم کا آغاز ہوتا ہے۔",
"Quran 9:40; Sahih al-Bukhari 3905; Ibn Hisham, As-Seerah",
"19. Hijrah to Madinah — 622 CE (1 AH)",
"After Quraysh plotted to kill him, he migrated with Abu Bakr from Makkah to Madinah by Allah's command, staying three nights in Cave Thawr. He reached Quba on 12 Rabi al-Awwal 1 AH, then entered Madinah. The Hijri calendar begins from this year.",
"19. 마디나로의 히즈라 — 622년(히즈라 1년)",
"한국어 요약: 쿠라이시의 암살 음모 후 아부 바크르와 함께 마디나로 이주하셨고 사우르 동굴에서 사흘 머무셨습니다. 히즈리 달력은 이 해부터 시작됩니다."
],
[
"20۔ مسجدِ نبوی، مواخات اور میثاقِ مدینہ — 1 ہجری",
"الْمَسْجِدُ النَّبَوِيُّ وَالْمُوَاخَاةُ",
"مدینہ میں آپ ﷺ نے مسجدِ نبوی کی بنیاد رکھی، مہاجرین و انصار کے درمیان بھائی چارہ (مواخات) قائم کیا اور مدینہ کے تمام گروہوں کے ساتھ تحریری معاہدہ (میثاقِ مدینہ) کیا جس میں مذہبی آزادی اور مشترکہ دفاع کی ضمانت تھی۔",
"Sahih al-Bukhari 3906; Ibn Hisham, As-Seerah (Charter of Madinah)",
"20. Prophet's Mosque, Brotherhood and Charter — 1 AH",
"In Madinah he founded the Prophet's Mosque, established brotherhood (mu'akhah) between Muhajirun and Ansar, and made a written charter with all groups of Madinah guaranteeing religious freedom and common defence.",
"20. 예언자 모스크, 형제애, 마디나 헌장 — 히즈라 1년",
"한국어 요약: 마디나에서 예언자 모스크를 세우고 무하지룬과 안사르 사이에 형제애를 맺었으며, 종교의 자유와 공동 방어를 보장하는 헌장을 체결했습니다."
],
[
"21۔ اذان کی ابتدا اور قبلہ کی تبدیلی — 1-2 ہجری",
"الْأَذَانُ وَتَحْوِيلُ الْقِبْلَةِ",
"حضرت عبداللہ بن زید رضی اللہ عنہ کے خواب کے بعد اذان مشروع ہوئی اور حضرت بلال رضی اللہ عنہ پہلے مؤذن بنے۔ 2 ہجری میں قبلہ بیت المقدس سے کعبہ کی طرف بدل دیا گیا۔",
"Sunan Abi Dawud 499; Jami at-Tirmidhi 189; Quran 2:144; Sahih al-Bukhari 399",
"21. Beginning of Adhan and Change of Qiblah — 1-2 AH",
"After Abdullah ibn Zayd's dream the adhan was instituted and Bilal became the first mu'adhdhin. In 2 AH the qiblah was changed from Jerusalem to the Kaaba.",
"21. 아잔의 시작과 키블라 변경 — 히즈라 1~2년",
"한국어 요약: 압둘라 이븐 자이드의 꿈 이후 아잔이 정해지고 빌랄이 첫 무아진이 되었으며, 히즈라 2년에 키블라가 예루살렘에서 카바로 바뀌었습니다."
],
[
"22۔ غزوۂ بدر — 17 رمضان 2 ہجری (624ء)",
"غَزْوَةُ بَدْرٍ الْكُبْرَى",
"رمضان 2 ہجری میں 313 مسلمانوں کا مقابلہ قریش کے تقریباً ایک ہزار کے لشکر سے بدر میں ہوا۔ اللہ نے مسلمانوں کو فتح دی؛ قریش کے ستر سردار مارے گئے اور ستر قیدی بنے۔ قرآن نے اسے «یوم الفرقان» کہا۔",
"Quran 3:123, 8:41; Sahih al-Bukhari, Kitab al-Maghazi; Ibn Hisham, As-Seerah",
"22. Battle of Badr — 17 Ramadan 2 AH (624 CE)",
"In Ramadan 2 AH, 313 Muslims faced about a thousand Quraysh at Badr. Allah granted victory; seventy Quraysh leaders were killed and seventy captured. The Quran calls it the Day of Criterion.",
"22. 바드르 전투 — 히즈라 2년 라마단 17일(624년)",
"한국어 요약: 무슬림 313명이 약 천 명의 쿠라이시와 맞서 승리했고, 꾸란은 이를 '분별의 날'이라 부릅니다."
],
[
"23۔ غزوۂ احد — شوال 3 ہجری (625ء)",
"غَزْوَةُ أُحُدٍ",
"احد کے میدان میں ابتدا میں مسلمان غالب رہے مگر تیر اندازوں کے مورچہ چھوڑنے سے صورتحال بدل گئی۔ حضرت حمزہ رضی اللہ عنہ سمیت ستر صحابہ شہید ہوئے اور آپ ﷺ زخمی ہوئے۔ قرآن نے اس سے صبر و اطاعت کا سبق دیا۔",
"Quran 3:152-155; Sahih al-Bukhari 4043; Ibn Hisham, As-Seerah",
"23. Battle of Uhud — Shawwal 3 AH (625 CE)",
"At Uhud the Muslims first prevailed, but when archers left their post the battle turned. Seventy Companions including Hamzah were martyred and the Prophet ﷺ was wounded. The Quran drew lessons of patience and obedience.",
"23. 우후드 전투 — 히즈라 3년(625년)",
"한국어 요약: 처음에는 우세했으나 궁수들이 자리를 떠나 전세가 바뀌었고 함자를 포함해 70명이 순교했으며 예언자 ﷺ께서도 부상당하셨습니다."
],
[
"24۔ غزوۂ خندق — شوال 5 ہجری (627ء)",
"غَزْوَةُ الْخَنْدَقِ",
"قریش اور اتحادی قبائل کا بڑا لشکر مدینہ پر چڑھ آیا۔ حضرت سلمان فارسی رضی اللہ عنہ کے مشورے سے مدینہ کے گرد خندق کھودی گئی۔ سخت سردی اور آندھی کے بعد اتحادی لشکر ناکام لوٹ گیا۔",
"Quran 33:9-25; Sahih al-Bukhari 4101; Ibn Hisham, As-Seerah",
"24. Battle of the Trench — Shawwal 5 AH (627 CE)",
"A large confederate army marched on Madinah. On Salman al-Farsi's advice a trench was dug around the city. After severe cold and wind, the confederates withdrew in failure.",
"24. 참호 전투 — 히즈라 5년(627년)",
"한국어 요약: 연합군이 마디나를 공격하자 살만 알파르시의 조언으로 참호를 팠고, 혹한과 강풍 끝에 연합군은 실패하고 물러났습니다."
],
[
"25۔ صلحِ حدیبیہ — ذوالقعدہ 6 ہجری (628ء)",
"صُلْحُ الْحُدَيْبِيَةِ",
"عمرے کے لیے نکلے مسلمانوں کو قریش نے حدیبیہ پر روک دیا؛ دس سالہ صلح ہوئی جس کی ظاہری شرائط سخت تھیں مگر قرآن نے اسے «فتحِ مبین» کہا۔ اس امن میں دعوت پھیل گئی اور بادشاہوں کو خطوط بھیجے گئے۔",
"Quran 48:1; Sahih al-Bukhari 2731; Ibn Hisham, As-Seerah",
"25. Treaty of Hudaybiyyah — Dhul-Qa'dah 6 AH (628 CE)",
"Quraysh stopped the Muslims at Hudaybiyyah on their way for Umrah; a ten-year treaty was made whose terms seemed hard, yet the Quran called it a clear victory. In this peace the call spread and letters were sent to kings.",
"25. 후다이비야 조약 — 히즈라 6년(628년)",
"한국어 요약: 움라 길에 막혀 10년 조약을 맺었는데 겉보기엔 가혹했으나 꾸란은 '명백한 승리'라 했고, 평화 속에 선교가 퍼졌습니다."
],
[
"26۔ بادشاہوں کو دعوتی خطوط — 6-7 ہجری",
"رَسَائِلُ النَّبِيِّ ﷺ إِلَى الْمُلُوكِ",
"صلحِ حدیبیہ کے بعد آپ ﷺ نے روم کے قیصر ہرقل، فارس کے کسریٰ، حبشہ کے نجاشی اور مصر کے مقوقس سمیت حکمرانوں کو اسلام کی دعوت کے خطوط بھیجے۔ نجاشی نے قبول کیا، ہرقل نے عزت سے جواب دیا، کسریٰ نے خط پھاڑ دیا۔",
"Sahih al-Bukhari 7; Sahih Muslim 1774; Ibn Hisham, As-Seerah",
"26. Letters to Kings — 6-7 AH",
"After Hudaybiyyah he sent letters inviting rulers to Islam, including Heraclius of Rome, Khosrow of Persia, the Negus of Abyssinia and al-Muqawqis of Egypt. The Negus accepted, Heraclius replied with respect, Khosrow tore the letter.",
"26. 왕들에게 보낸 편지 — 히즈라 6~7년",
"한국어 요약: 헤라클리우스, 호스로, 네구스 등 통치자들에게 이슬람 초대 편지를 보냈고 네구스는 받아들였으며 호스로는 편지를 찢었습니다."
],
[
"27۔ غزوۂ خیبر — محرم 7 ہجری (628ء)",
"غَزْوَةُ خَيْبَرَ",
"خیبر کے قلعوں سے مدینہ کے خلاف سازشوں کے بعد مسلمانوں نے خیبر فتح کیا۔ اس موقع پر حضرت علی رضی اللہ عنہ کو جھنڈا دیا گیا اور اللہ نے ان کے ہاتھوں فتح عطا فرمائی۔",
"Sahih al-Bukhari 4210; Sahih Muslim 2406; Ibn Hisham, As-Seerah",
"27. Battle of Khaybar — Muharram 7 AH (628 CE)",
"After plots against Madinah from Khaybar's fortresses, the Muslims conquered Khaybar. The banner was given to Ali, and Allah granted victory at his hands.",
"27. 카이바르 전투 — 히즈라 7년(628년)",
"한국어 요약: 카이바르 요새의 음모 후 무슬림이 카이바르를 정복했고, 깃발을 받은 알리의 손으로 승리가 주어졌습니다."
],
[
"28۔ عمرۃ القضاء — ذوالقعدہ 7 ہجری (629ء)",
"عُمْرَةُ الْقَضَاءِ",
"صلحِ حدیبیہ کی شرط کے مطابق اگلے سال آپ ﷺ صحابہ کے ساتھ مکہ آئے اور تین دن قیام کر کے عمرہ ادا کیا۔ قریش شہر خالی کر کے پہاڑوں پر چلے گئے تھے۔",
"Sahih al-Bukhari 4251; Ibn Hisham, As-Seerah",
"28. Umrah of Qada — Dhul-Qa'dah 7 AH (629 CE)",
"Under the Hudaybiyyah terms, the next year he came to Makkah with the Companions and performed Umrah, staying three days while Quraysh withdrew to the hills.",
"28. 카다 움라 — 히즈라 7년(629년)",
"한국어 요약: 조약 조건에 따라 다음 해 메카에 와서 사흘 머물며 움라를 행하셨고 쿠라이시는 언덕으로 물러나 있었습니다."
],
[
"29۔ غزوۂ مؤتہ — جمادی الاول 8 ہجری (629ء)",
"غَزْوَةُ مُؤْتَةَ",
"شام کی سرحد پر رومیوں سے مقابلے میں حضرت زید بن حارثہ، حضرت جعفر بن ابی طالب اور حضرت عبداللہ بن رواحہ رضی اللہ عنہم یکے بعد دیگرے شہید ہوئے، پھر حضرت خالد بن ولید رضی اللہ عنہ نے لشکر کو بحفاظت واپس لا کر «سیف اللہ» کا لقب پایا۔",
"Sahih al-Bukhari 4261; Ibn Hisham, As-Seerah",
"29. Battle of Mu'tah — Jumada al-Awwal 8 AH (629 CE)",
"Against the Romans on the Syrian frontier, Zayd ibn Harithah, Ja'far ibn Abi Talib and Abdullah ibn Rawahah were martyred in turn; then Khalid ibn al-Walid brought the army back safely and earned the title Sword of Allah.",
"29. 무타 전투 — 히즈라 8년(629년)",
"한국어 요약: 로마군과의 전투에서 자이드, 자파르, 압둘라가 차례로 순교했고 칼리드 이븐 알왈리드가 군대를 안전히 철수시켜 '알라의 검' 칭호를 받았습니다."
],
[
"30۔ فتحِ مکہ — رمضان 8 ہجری (630ء)",
"فَتْحُ مَكَّةَ",
"قریش نے صلح توڑی تو آپ ﷺ دس ہزار صحابہ کے ساتھ مکہ آئے اور بغیر بڑی جنگ کے شہر فتح ہوا۔ آپ ﷺ نے عام معافی کا اعلان کیا: «آج تم پر کوئی گرفت نہیں» اور کعبہ کو بتوں سے پاک کیا۔",
"Quran 110:1-3; Sahih al-Bukhari 4280; Ibn Hisham, As-Seerah",
"30. Conquest of Makkah — Ramadan 8 AH (630 CE)",
"When Quraysh broke the treaty, he came to Makkah with ten thousand Companions and the city was taken with little fighting. He declared a general amnesty — 'No blame upon you today' — and purified the Kaaba of idols.",
"30. 메카 정복 — 히즈라 8년 라마단(630년)",
"한국어 요약: 쿠라이시가 조약을 깨자 만 명과 함께 메카에 와 큰 전투 없이 정복하고 전면 사면을 선포하며 카바의 우상을 제거했습니다."
],
[
"31۔ غزوۂ حنین و طائف — شوال 8 ہجری (630ء)",
"غَزْوَةُ حُنَيْنٍ",
"فتحِ مکہ کے فوراً بعد ہوازن و ثقیف سے حنین میں مقابلہ ہوا؛ ابتدا میں مسلمانوں کو پسپائی ہوئی مگر آپ ﷺ ثابت قدم رہے اور اللہ نے فتح دی۔ اس کے بعد طائف کا محاصرہ ہوا۔",
"Quran 9:25-26; Sahih al-Bukhari 4317; Sahih Muslim 1776",
"31. Battles of Hunayn and Taif — Shawwal 8 AH (630 CE)",
"Soon after Makkah, Hawazin and Thaqif were fought at Hunayn; the Muslims first fell back but the Prophet ﷺ stood firm and Allah gave victory. Taif was then besieged.",
"31. 후나인·타이프 전투 — 히즈라 8년(630년)",
"한국어 요약: 메카 정복 직후 후나인에서 처음 밀렸으나 예언자 ﷺ께서 굳건히 서서 승리했고 이어 타이프를 포위했습니다."
],
[
"32۔ غزوۂ تبوک — رجب 9 ہجری (630ء)",
"غَزْوَةُ تَبُوكَ",
"رومی خطرے کی خبر پر سخت گرمی اور تنگی کے باوجود آپ ﷺ تیس ہزار کے لشکر کے ساتھ تبوک گئے۔ جنگ نہ ہوئی، سرحدی قبائل نے صلح کی۔ قرآن نے اسے «ساعتِ عسرت» کہا اور منافقین کا حال کھولا۔",
"Quran 9:38-49, 9:117; Sahih al-Bukhari 4418; Ibn Hisham, As-Seerah",
"32. Expedition of Tabuk — Rajab 9 AH (630 CE)",
"On news of a Roman threat, despite severe heat and hardship, he marched to Tabuk with thirty thousand. No battle occurred and border tribes made peace. The Quran called it the hour of hardship and exposed the hypocrites.",
"32. 타북 원정 — 히즈라 9년(630년)",
"한국어 요약: 로마의 위협 소식에 혹서와 어려움 속 3만 명과 타북으로 행군했으나 전투는 없었고 국경 부족들과 평화했습니다."
],
[
"33۔ عام الوفود — 9 ہجری",
"عَامُ الْوُفُودِ",
"فتحِ مکہ اور تبوک کے بعد عرب قبائل کے وفد جوق در جوق مدینہ آ کر اسلام قبول کرنے لگے، اس لیے 9 ہجری «وفود کا سال» کہلایا۔ آپ ﷺ نے ہر وفد کی تعلیم و تربیت کا انتظام کیا اور مبلغین بھیجے۔",
"Ibn Hisham, As-Seerah; Ar-Raheeq al-Makhtum; Quran 110:2",
"33. Year of Delegations — 9 AH",
"After Makkah and Tabuk, Arab tribes came in delegations to Madinah accepting Islam, so 9 AH was called the Year of Delegations. He arranged teaching for each delegation and sent out instructors.",
"33. 대표단의 해 — 히즈라 9년",
"한국어 요약: 메카 정복과 타북 이후 아랍 부족 대표단들이 잇달아 와 이슬람을 받아들여 히즈라 9년을 '대표단의 해'라 불렀습니다."
],
[
"34۔ حجۃ الوداع — ذوالحجہ 10 ہجری (632ء)",
"حَجَّةُ الْوَدَاعِ",
"آپ ﷺ نے اپنی زندگی کا واحد حج ادا کیا، تقریباً ایک لاکھ سے زائد صحابہ ساتھ تھے۔ عرفات کے خطبے میں جان و مال کی حرمت، سود کی ممانعت، عورتوں کے حقوق اور مساوات کا اعلان فرمایا اور فرمایا: «میں نے تم میں وہ چیز چھوڑی ہے کہ اسے تھامے رہو گے تو گمراہ نہ ہو گے: اللہ کی کتاب»۔",
"Sahih Muslim 1218 (Jabir's long hadith); Sahih al-Bukhari 1739",
"34. Farewell Hajj — Dhul-Hijjah 10 AH (632 CE)",
"He performed the only Hajj of his life with over a hundred thousand Companions. In the Arafat sermon he declared the sanctity of life and property, abolished usury, affirmed women's rights and equality, and left the Book of Allah as guidance.",
"34. 고별 하지 — 히즈라 10년(632년)",
"한국어 요약: 생애 유일한 하지를 10만 명이 넘는 교우들과 행하시고 아라파트 설교에서 생명·재산의 신성함, 이자 금지, 여성의 권리와 평등을 선언하셨습니다."
],
[
"35۔ آخری ایام اور وصال — ربیع الاول 11 ہجری (632ء)",
"وَفَاةُ النَّبِيِّ ﷺ",
"حجۃ الوداع کے بعد آپ ﷺ مدینہ لوٹے، صفر 11 ہجری کے آخر میں بیمار ہوئے اور حضرت عائشہ رضی اللہ عنہا کے حجرے میں قیام فرمایا۔ 12 ربیع الاول 11 ہجری (مشہور قول) پیر کے دن وصال ہوا؛ آخری الفاظ میں «الرفیق الاعلیٰ» فرمایا۔ آپ ﷺ کو اسی حجرے میں دفن کیا گیا جہاں وصال ہوا۔",
"Sahih al-Bukhari 4440, 4446; Sahih Muslim 2444; Ibn Hisham, As-Seerah",
"35. Final Days and Passing — Rabi al-Awwal 11 AH (632 CE)",
"After the Farewell Hajj he returned to Madinah, fell ill in late Safar 11 AH and stayed in Aishah's chamber. He passed away on Monday 12 Rabi al-Awwal 11 AH (well-known view), his last words including 'the Highest Companion'. He was buried in the chamber where he died.",
"35. 마지막 날들과 별세 — 히즈라 11년(632년)",
"한국어 요약: 고별 하지 후 마디나로 돌아와 병환 중 아이샤의 방에 머무셨고, 히즈라 11년 라비 알아왈 12일 월요일에 별세하여 그 방에 안장되셨습니다."
],
[
"36۔ ازواجِ مطہرات کا مختصر تعارف",
"أَزْوَاجُ النَّبِيِّ ﷺ",
"آپ ﷺ کی ازواج میں حضرت خدیجہ، حضرت سودہ، حضرت عائشہ، حضرت حفصہ، حضرت زینب بنت خزیمہ، حضرت ام سلمہ، حضرت زینب بنت جحش، حضرت جویریہ، حضرت ام حبیبہ، حضرت صفیہ اور حضرت میمونہ رضی اللہ عنہن شامل ہیں۔ اکثر نکاح بیواؤں کی کفالت اور قبائل سے تعلق و تعلیم کی حکمت سے ہوئے؛ امہات المؤمنین نے دین کی تعلیم میں بڑا کردار ادا کیا۔",
"Quran 33:6, 33:53; Sahih al-Bukhari, Kitab an-Nikah; Ibn Kathir, Al-Bidayah",
"36. The Mothers of the Believers — Brief Introduction",
"His wives included Khadijah, Sawdah, Aishah, Hafsah, Zaynab bint Khuzaymah, Umm Salamah, Zaynab bint Jahsh, Juwayriyah, Umm Habibah, Safiyyah and Maymunah. Most marriages cared for widows and served teaching and tribal ties; the Mothers of the Believers played a great role in teaching the religion.",
"36. 신자들의 어머니들 소개",
"한국어 요약: 카디자, 사우다, 아이샤, 합사 등 아내분들은 대부분 과부를 돌보고 가르침과 부족 관계를 위한 결혼이었으며 종교 교육에 큰 역할을 하셨습니다."
],
[
"37۔ اولادِ نبوی ﷺ",
"أَوْلَادُ النَّبِيِّ ﷺ",
"حضرت خدیجہ رضی اللہ عنہا سے آپ ﷺ کے بچے: قاسم، زینب، رقیہ، ام کلثوم، فاطمہ اور عبداللہ رضی اللہ عنہم؛ حضرت ماریہ قبطیہ رضی اللہ عنہا سے ابراہیم پیدا ہوئے۔ بیٹے بچپن میں وفات پا گئے، بیٹیوں میں حضرت فاطمہ رضی اللہ عنہا آپ ﷺ کے وصال کے چھ ماہ بعد وفات پا گئیں۔",
"Sahih al-Bukhari 6194; Sahih Muslim 2315; Ibn Hisham, As-Seerah",
"37. Children of the Prophet ﷺ",
"From Khadijah: al-Qasim, Zaynab, Ruqayyah, Umm Kulthum, Fatimah and Abdullah; from Mariyah al-Qibtiyyah: Ibrahim. The sons died in childhood; Fatimah died six months after the Prophet ﷺ.",
"37. 예언자 ﷺ의 자녀들",
"한국어 요약: 카디자에게서 카심, 자이나브, 루카이야, 움 쿨숨, 파티마, 압둘라가, 마리아에게서 이브라힘이 태어났습니다. 아들들은 어린 시절 별세했습니다."
],
[
"38۔ شمائل و اخلاقِ نبوی ﷺ",
"شَمَائِلُ النَّبِيِّ ﷺ وَأَخْلَاقُهُ",
"حضرت عائشہ رضی اللہ عنہا نے فرمایا: «آپ ﷺ کا اخلاق قرآن تھا»۔ آپ ﷺ سب سے زیادہ سخی، بہادر اور نرم خو تھے؛ کبھی کسی خادم کو نہ مارا، گھر کے کام میں ہاتھ بٹاتے اور بچوں سے محبت فرماتے۔ قرآن نے آپ ﷺ کو «خلقِ عظیم» اور «اسوۂ حسنہ» کہا۔",
"Sahih Muslim 746; Sahih al-Bukhari 6038; Quran 68:4, 33:21; At-Tirmidhi, Ash-Shama'il",
"38. Character and Manners of the Prophet ﷺ",
"Aishah said: 'His character was the Quran.' He was the most generous, brave and gentle of people; he never struck a servant, helped at home and loved children. The Quran calls him of tremendous character and an excellent example.",
"38. 예언자 ﷺ의 성품",
"한국어 요약: 아이샤는 '그분의 성품은 꾸란이었다'고 했습니다. 가장 관대하고 용감하며 온화하셨고, 꾸란은 그분을 위대한 성품과 훌륭한 본보기라 부릅니다."
],
[
"39۔ نماز، روزہ اور زکوٰۃ کی فرضیت — مدنی دور",
"فَرْضِيَّةُ الصَّلَاةِ وَالصَّوْمِ وَالزَّكَاةِ",
"پانچ نمازیں معراج میں فرض ہوئیں؛ مدینہ میں 2 ہجری رمضان کے روزے اور زکوٰۃ کے احکام آئے، اسی سال عید الفطر و عید الاضحیٰ کی نمازیں اور قربانی مشروع ہوئی۔ یوں مدنی دور میں عبادات کا مکمل نظام قائم ہوا۔",
"Quran 2:183, 9:103; Sahih al-Bukhari 162; Ibn Kathir, Al-Bidayah (events of 2 AH)",
"39. Prescription of Prayer, Fasting and Zakat — Madinan Period",
"The five prayers were prescribed at the Mi'raj; in Madinah in 2 AH came Ramadan fasting and zakat rulings, and that year the Eid prayers and sacrifice were instituted, completing the system of worship.",
"39. 예배·단식·자카트의 의무화",
"한국어 요약: 다섯 번의 예배는 미으라즈에서, 라마단 단식과 자카트는 히즈라 2년에 정해져 예배 제도가 완성되었습니다."
],
[
"40۔ حضرت فاطمہ و علی رضی اللہ عنہما کا نکاح — 2 ہجری",
"زَوَاجُ فَاطِمَةَ وَعَلِيٍّ رَضِيَ اللَّهُ عَنْهُمَا",
"2 ہجری میں آپ ﷺ نے اپنی صاحبزادی حضرت فاطمہ رضی اللہ عنہا کا نکاح حضرت علی بن ابی طالب رضی اللہ عنہ سے کیا۔ مہر کے لیے حضرت علی رضی اللہ عنہ نے اپنی زرہ فروخت کی۔ ان سے حضرت حسن و حسین رضی اللہ عنہما پیدا ہوئے جنہیں آپ ﷺ نے «جنت کے نوجوانوں کے سردار» فرمایا۔",
"Musnad Ahmad; Jami at-Tirmidhi 3768; Ibn Hisham, As-Seerah",
"40. Marriage of Fatimah and Ali — 2 AH",
"In 2 AH he married his daughter Fatimah to Ali ibn Abi Talib; Ali sold his armour for the mahr. Their sons Hasan and Husayn were called by the Prophet ﷺ the leaders of the youth of Paradise.",
"40. 파티마와 알리의 결혼 — 히즈라 2년",
"한국어 요약: 히즈라 2년에 딸 파티마를 알리와 결혼시켰고, 두 아들 하산과 후사인을 '천국 청년들의 지도자'라 하셨습니다."
],
[
"41۔ واقعۂ افک اور براءت — 5-6 ہجری",
"حَادِثَةُ الْإِفْكِ",
"غزوۂ بنو مصطلق سے واپسی پر منافقین نے حضرت عائشہ رضی اللہ عنہا پر بہتان لگایا۔ تقریباً ایک ماہ بعد سورۃ النور کی آیات نازل ہوئیں جن میں ان کی براءت کا اعلان ہوا اور بہتان تراشی کی سخت مذمت کی گئی۔",
"Quran 24:11-20; Sahih al-Bukhari 4141; Sahih Muslim 2770",
"41. The Ifk Incident and Vindication — 5-6 AH",
"Returning from Banu al-Mustaliq, hypocrites slandered Aishah. About a month later verses of Surah An-Nur declared her innocence and condemned slander severely.",
"41. 이프크 사건과 결백 선언 — 히즈라 5~6년",
"한국어 요약: 위선자들이 아이샤를 모함했으나 약 한 달 뒤 안누르 장의 구절이 그분의 결백을 선언하고 모함을 엄히 규탄했습니다."
],
[
"42۔ بنو قریظہ اور دیگر مدنی واقعات — 5 ہجری",
"بَنُو قُرَيْظَةَ",
"غزوۂ خندق کے دوران بنو قریظہ نے معاہدہ توڑ کر دشمن کا ساتھ دیا۔ محاصرے کے بعد انہوں نے حضرت سعد بن معاذ رضی اللہ عنہ کے فیصلے کو قبول کیا اور انہی کے فیصلے پر عمل ہوا۔ یہ واقعہ معاہدے کی پاسداری کی اہمیت ظاہر کرتا ہے۔",
"Quran 33:26-27; Sahih al-Bukhari 4122; Sahih Muslim 1768",
"42. Banu Qurayzah — 5 AH",
"During the Trench, Banu Qurayzah broke their pact and aided the enemy. After a siege they accepted the judgement of Sa'd ibn Mu'adh, and it was carried out. The event shows the gravity of keeping covenants.",
"42. 바누 쿠라이자 — 히즈라 5년",
"한국어 요약: 참호 전투 중 바누 쿠라이자가 협약을 깨고 적을 도왔으며, 포위 후 사드 이븐 무아즈의 판결을 받아들였습니다."
],
[
"43۔ نجران کے وفد اور مباہلہ — 9 ہجری",
"وَفْدُ نَجْرَانَ وَالْمُبَاهَلَةُ",
"نجران کے عیسائی وفد نے مدینہ آ کر حضرت عیسیٰ علیہ السلام کے بارے میں گفتگو کی۔ قرآن نے انہیں مباہلے کی دعوت دی (آل عمران 3:61) مگر وہ مباہلے سے رک گئے اور جزیے پر صلح کر کے واپس گئے۔ آپ ﷺ نے ان کے ساتھ حسنِ سلوک کیا۔",
"Quran 3:59-61; Sahih al-Bukhari 4380; Ibn Hisham, As-Seerah",
"43. Delegation of Najran and Mubahalah — 9 AH",
"A Christian delegation from Najran discussed Jesus in Madinah. The Quran invited them to mubahalah (3:61); they declined, made peace on jizyah and returned. The Prophet ﷺ treated them kindly.",
"43. 나즈란 대표단과 무바할라 — 히즈라 9년",
"한국어 요약: 나즈란 기독교 대표단이 예수에 대해 논의했고, 무바할라 초대를 거절하고 지즈야로 평화한 뒤 돌아갔습니다."
],
[
"44۔ سیرت سے سبق — رحمت للعالمین",
"وَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِّلْعَالَمِينَ",
"اللہ تعالیٰ نے فرمایا: «ہم نے آپ کو تمام جہانوں کے لیے رحمت بنا کر بھیجا» (الانبیاء 21:107)۔ سیرت کا خلاصہ یہ ہے: توحید، صبر، معافی، عدل اور انسانیت کی خدمت۔ آپ ﷺ کی زندگی ہر دور کے انسان کے لیے کامل نمونہ ہے۔",
"Quran 21:107, 33:21; Ar-Raheeq al-Makhtum, conclusion",
"44. Lesson of the Seerah — Mercy to the Worlds",
"Allah said: 'We sent you only as a mercy to the worlds' (21:107). The Seerah's essence is tawhid, patience, forgiveness, justice and service to humanity; his life is a complete example for every age.",
"44. 시라의 교훈 — 세상에 대한 자비",
"한국어 요약: '우리는 당신을 세상에 대한 자비로 보냈다'(21:107). 시라의 핵심은 유일신 신앙, 인내, 용서, 정의, 인류 봉사입니다."
]
]
);

/* ===== sahaba: 34 items ===== */
makeFolder("sahaba","صحابۂ کرام رضی اللہ عنہم کی زندگیاں","⭐","خلافائے راشدین، عشرہ مبشرہ اور مشہور صحابہ و صحابیات، حوالے کے ساتھ",
[
[
"حضرت ابوبکر صدیق رضی اللہ عنہ — پہلے خلیفہ",
"أَبُو بَكْرٍ الصِّدِّيقُ رَضِيَ اللَّهُ عَنْهُ",
"آزاد مردوں میں سب سے پہلے ایمان لانے والوں میں سے، ہجرت میں آپ ﷺ کے ساتھی اور غارِ ثور کے رفیق۔ آپ ﷺ نے فرمایا: «اگر میں کسی کو خلیل بناتا تو ابوبکر کو بناتا»۔ وصالِ نبوی کے بعد پہلے خلیفہ بنے، مرتدین کے فتنے کا مقابلہ کیا اور قرآن کو ایک مصحف میں جمع کرایا۔ وفات 13 ہجری۔",
"Sahih al-Bukhari 3656; Sahih Muslim 2383; Quran 9:40; Ibn Hajar, Al-Isabah",
"Abu Bakr as-Siddiq (RA) — First Caliph",
"Among the first free men to believe, the Prophet's ﷺ companion in the Hijrah and in Cave Thawr. The Prophet ﷺ said: 'If I were to take a close friend, it would be Abu Bakr.' He became first caliph, faced the apostasy wars and had the Quran compiled into one mushaf. Died 13 AH.",
"아부 바크르 앗시디크(RA) — 초대 칼리프",
"한국어 요약: 가장 먼저 믿은 자유민 중 한 분으로 히즈라와 사우르 동굴의 동반자였습니다. 초대 칼리프가 되어 배교 전쟁에 맞서고 꾸란을 한 권으로 모았습니다. 히즈라 13년 별세."
],
[
"حضرت عمر بن خطاب رضی اللہ عنہ — فاروقِ اعظم",
"عُمَرُ بْنُ الْخَطَّابِ رَضِيَ اللَّهُ عَنْهُ",
"دوسرے خلیفہ، عدل و انصاف کی مثال۔ آپ ﷺ نے فرمایا: «اگر میرے بعد کوئی نبی ہوتا تو عمر ہوتا» (ترمذی)۔ ان کے دور میں شام، مصر، عراق اور فارس فتح ہوئے، دیوان اور ہجری تقویم کا نظام قائم ہوا۔ 23 ہجری میں نمازِ فجر میں شہید ہوئے۔",
"Jami at-Tirmidhi 3686; Sahih al-Bukhari, Kitab Fada'il Ashab an-Nabi; Ibn Hajar, Al-Isabah",
"Umar ibn al-Khattab (RA) — Al-Faruq",
"Second caliph, exemplar of justice. The Prophet ﷺ said: 'If there were a prophet after me, it would be Umar.' Under him Syria, Egypt, Iraq and Persia were conquered; the diwan and Hijri calendar were instituted. Martyred at Fajr in 23 AH.",
"우마르 이븐 알카타브(RA) — 알파루크",
"한국어 요약: 제2대 칼리프로 정의의 본보기였습니다. 그 시대에 시리아, 이집트, 이라크, 페르시아가 정복되고 히즈리 달력이 제정되었습니다. 히즈라 23년 순교."
],
[
"حضرت عثمان بن عفان رضی اللہ عنہ — ذوالنورین",
"عُثْمَانُ بْنُ عَفَّانَ رَضِيَ اللَّهُ عَنْهُ",
"تیسرے خلیفہ، آپ ﷺ کی دو صاحبزادیوں حضرت رقیہ اور حضرت ام کلثوم رضی اللہ عنہما کے شوہر اس لیے «ذوالنورین» کہلائے۔ قرآن کو ایک قراءت پر جمع کر کے مصاحف مختلف شہروں میں بھیجے، مسجدِ نبوی کی توسیع کی۔ 35 ہجری میں شہید ہوئے۔",
"Sahih al-Bukhari 4987; Jami at-Tirmidhi 3701; Ibn Hajar, Al-Isabah",
"Uthman ibn Affan (RA) — Dhun-Nurayn",
"Third caliph, husband of the Prophet's ﷺ two daughters Ruqayyah and Umm Kulthum, hence 'Possessor of Two Lights'. He unified the Quran's recitation and sent mushafs to the cities, and expanded the Prophet's Mosque. Martyred 35 AH.",
"우스만 이븐 아판(RA) — 두 빛의 소유자",
"한국어 요약: 제3대 칼리프로 예언자 ﷺ의 두 딸과 결혼하여 '두 빛의 소유자'라 불렸습니다. 꾸란 낭송을 통일해 각 도시에 보냈고 히즈라 35년 순교했습니다."
],
[
"حضرت علی بن ابی طالب رضی اللہ عنہ — حیدرِ کرار",
"عَلِيُّ بْنُ أَبِي طَالِبٍ رَضِيَ اللَّهُ عَنْهُ",
"چوتھے خلیفہ، بچوں میں سب سے پہلے ایمان لانے والے، حضرت فاطمہ رضی اللہ عنہا کے شوہر اور حضرت حسن و حسین رضی اللہ عنہما کے والد۔ خیبر میں جھنڈا انہیں ملا۔ آپ ﷺ نے فرمایا: «تم میرے لیے ایسے ہو جیسے ہارون موسیٰ کے لیے، مگر میرے بعد کوئی نبی نہیں»۔ 40 ہجری میں شہید ہوئے۔",
"Sahih al-Bukhari 3706, 4210; Sahih Muslim 2404; Ibn Hajar, Al-Isabah",
"Ali ibn Abi Talib (RA)",
"Fourth caliph, first child to believe, husband of Fatimah and father of Hasan and Husayn. He received the banner at Khaybar. The Prophet ﷺ said: 'You are to me as Harun was to Musa, except there is no prophet after me.' Martyred 40 AH.",
"알리 이븐 아비 탈리브(RA)",
"한국어 요약: 제4대 칼리프로 가장 먼저 믿은 어린이였고 파티마의 남편, 하산과 후사인의 아버지입니다. 카이바르에서 깃발을 받았고 히즈라 40년 순교했습니다."
],
[
"حضرت طلحہ بن عبیداللہ رضی اللہ عنہ",
"طَلْحَةُ بْنُ عُبَيْدِ اللَّهِ رَضِيَ اللَّهُ عَنْهُ",
"عشرہ مبشرہ میں سے، احد کے دن آپ ﷺ کی حفاظت میں جسم پر بہت سے زخم کھائے۔ آپ ﷺ نے فرمایا: «جو زمین پر چلتے شہید کو دیکھنا چاہے وہ طلحہ کو دیکھے»۔ سخاوت میں مشہور تھے۔ جنگِ جمل 36 ہجری میں شہید ہوئے۔",
"Jami at-Tirmidhi 3739; Sahih al-Bukhari, Kitab Fada'il Ashab an-Nabi; Ibn Hajar, Al-Isabah",
"Talhah ibn Ubaydullah (RA)",
"One of the ten promised Paradise; at Uhud he shielded the Prophet ﷺ and took many wounds. The Prophet ﷺ said whoever wished to see a martyr walking on earth should look at Talhah. Famous for generosity; martyred at al-Jamal 36 AH.",
"탈하 이븐 우바이둘라(RA)",
"한국어 요약: 천국을 약속받은 열 명 중 한 분으로 우후드에서 예언자 ﷺ를 몸으로 막아 많은 상처를 입었습니다. 히즈라 36년 순교."
],
[
"حضرت زبیر بن عوام رضی اللہ عنہ",
"الزُّبَيْرُ بْنُ الْعَوَّامِ رَضِيَ اللَّهُ عَنْهُ",
"عشرہ مبشرہ میں سے، آپ ﷺ کے پھوپھی زاد بھائی اور «حواریِ رسول»۔ آپ ﷺ نے فرمایا: «ہر نبی کا ایک حواری ہوتا ہے، میرا حواری زبیر ہے»۔ بدر و احد سمیت تمام غزوات میں شریک رہے۔ 36 ہجری میں شہید ہوئے۔",
"Sahih al-Bukhari 3719; Sahih Muslim 2415; Ibn Hajar, Al-Isabah",
"Az-Zubayr ibn al-Awwam (RA)",
"One of the ten promised Paradise, the Prophet's ﷺ cousin and his 'disciple (hawari)'. The Prophet ﷺ said: 'Every prophet has a disciple; mine is az-Zubayr.' He fought in all major battles; martyred 36 AH.",
"아즈주바이르 이븐 알아왐(RA)",
"한국어 요약: 천국을 약속받은 열 명 중 한 분이자 예언자 ﷺ의 사촌이며 '제자(하와리)'라 불렸습니다. 히즈라 36년 순교."
],
[
"حضرت عبدالرحمٰن بن عوف رضی اللہ عنہ",
"عَبْدُ الرَّحْمٰنِ بْنُ عَوْفٍ رَضِيَ اللَّهُ عَنْهُ",
"عشرہ مبشرہ میں سے، ہجرت کے بعد تجارت سے مالدار ہوئے مگر سخاوت میں بے مثال رہے؛ تبوک میں بڑا مال پیش کیا اور غلاموں کو آزاد کرتے رہے۔ آپ ﷺ نے ان کے مال میں برکت کی دعا کی۔ وفات 32 ہجری۔",
"Sahih al-Bukhari 2049; Jami at-Tirmidhi 3747; Ibn Hajar, Al-Isabah",
"Abd al-Rahman ibn Awf (RA)",
"One of the ten promised Paradise; after the Hijrah he prospered in trade yet was unmatched in generosity, giving greatly at Tabuk and freeing slaves. The Prophet ﷺ prayed for blessing in his wealth. Died 32 AH.",
"압드 아르라흐만 이븐 아우프(RA)",
"한국어 요약: 천국을 약속받은 열 명 중 한 분으로 무역으로 부유해졌으나 아낌없이 베풀고 노예를 해방했습니다. 히즈라 32년 별세."
],
[
"حضرت سعد بن ابی وقاص رضی اللہ عنہ",
"سَعْدُ بْنُ أَبِي وَقَّاصٍ رَضِيَ اللَّهُ عَنْهُ",
"عشرہ مبشرہ میں سے، اللہ کی راہ میں سب سے پہلے تیر چلانے والے۔ قادسیہ میں فارسی لشکر کو شکست دی اور کوفہ شہر آباد کیا۔ آپ ﷺ نے ان کے لیے دعا کی: «اے اللہ! سعد کی دعا قبول فرما»۔ وفات 55 ہجری۔",
"Sahih al-Bukhari 3728; Jami at-Tirmidhi 3751; Ibn Hajar, Al-Isabah",
"Sa'd ibn Abi Waqqas (RA)",
"One of the ten promised Paradise, first to shoot an arrow for Allah's sake. He defeated the Persians at al-Qadisiyyah and founded Kufah. The Prophet ﷺ prayed: 'O Allah, answer Sa'd's supplication.' Died 55 AH.",
"사드 이븐 아비 와카스(RA)",
"한국어 요약: 천국을 약속받은 열 명 중 한 분으로 알라를 위해 처음 화살을 쏜 분입니다. 카디시야에서 페르시아를 이기고 쿠파를 세웠습니다. 히즈라 55년 별세."
],
[
"حضرت سعید بن زید رضی اللہ عنہ",
"سَعِيدُ بْنُ زَيْدٍ رَضِيَ اللَّهُ عَنْهُ",
"عشرہ مبشرہ میں سے، ابتدائی مسلمانوں میں سے اور حضرت عمر رضی اللہ عنہ کے بہنوئی؛ ان ہی کے گھر حضرت عمر رضی اللہ عنہ کو سورۃ طٰہٰ سنائی گئی۔ بدر کے سوا تمام غزوات میں شریک رہے (بدر میں آپ ﷺ نے خاص کام پر بھیجا تھا)۔ وفات 51 ہجری۔",
"Jami at-Tirmidhi 3748; Ibn Hisham, As-Seerah; Ibn Hajar, Al-Isabah",
"Sa'id ibn Zayd (RA)",
"One of the ten promised Paradise, an early Muslim and Umar's brother-in-law; Surah Ta-Ha was recited to Umar at his house. He joined all battles except Badr, where the Prophet ﷺ had sent him on a task. Died 51 AH.",
"사이이드 이븐 자이드(RA)",
"한국어 요약: 천국을 약속받은 열 명 중 한 분으로 초기 무슬림이며 우마르의 매제입니다. 그 집에서 우마르가 타하 장을 들었습니다. 히즈라 51년 별세."
],
[
"حضرت ابوعبیدہ بن جراح رضی اللہ عنہ — امینِ امت",
"أَبُو عُبَيْدَةَ بْنُ الْجَرَّاحِ رَضِيَ اللَّهُ عَنْهُ",
"عشرہ مبشرہ میں سے، آپ ﷺ نے فرمایا: «ہر امت کا ایک امین ہوتا ہے، اس امت کے امین ابوعبیدہ بن جراح ہیں»۔ شام کی فتوحات کے سپہ سالار رہے، سادگی اور زہد میں مشہور تھے۔ 18 ہجری میں طاعونِ عمواس میں وفات پائی۔",
"Sahih al-Bukhari 3744; Sahih Muslim 2419; Ibn Hajar, Al-Isabah",
"Abu Ubaydah ibn al-Jarrah (RA) — Trustee of the Ummah",
"One of the ten promised Paradise. The Prophet ﷺ said: 'Every ummah has a trustee; this ummah's trustee is Abu Ubaydah.' Commander in the conquest of Syria, famous for simplicity. Died in the plague of Amwas 18 AH.",
"아부 우바이다 이븐 알자라(RA) — 움마의 수탁자",
"한국어 요약: 천국을 약속받은 열 명 중 한 분으로 '이 움마의 수탁자'라 불렸습니다. 시리아 정복의 사령관이었으며 히즈라 18년 역병으로 별세했습니다."
],
[
"حضرت حمزہ بن عبدالمطلب رضی اللہ عنہ — سید الشہداء",
"حَمْزَةُ بْنُ عَبْدِ الْمُطَّلِبِ رَضِيَ اللَّهُ عَنْهُ",
"آپ ﷺ کے چچا اور رضاعی بھائی، «اسد اللہ» کہلائے۔ بدر میں بہادری دکھائی، احد میں 3 ہجری کو وحشی کے ہاتھوں شہید ہوئے۔ آپ ﷺ نے فرمایا: «حمزہ شہداء کے سردار ہیں»۔",
"Sahih al-Bukhari 4072; Al-Hakim, Al-Mustadrak; Ibn Hisham, As-Seerah",
"Hamzah ibn Abd al-Muttalib (RA) — Chief of Martyrs",
"The Prophet's ﷺ uncle and foster-brother, called the Lion of Allah. He fought bravely at Badr and was martyred at Uhud in 3 AH. The Prophet ﷺ called him chief of the martyrs.",
"함자 이븐 압드 알무탈리브(RA) — 순교자들의 우두머리",
"한국어 요약: 예언자 ﷺ의 삼촌이자 젖형제로 '알라의 사자'라 불렸고 우후드에서 순교했습니다."
],
[
"حضرت بلال بن رباح رضی اللہ عنہ — پہلے مؤذن",
"بِلَالُ بْنُ رَبَاحٍ رَضِيَ اللَّهُ عَنْهُ",
"حبشی غلام تھے، اسلام لانے پر امیہ بن خلف نے گرم ریت پر لٹا کر پتھر رکھا مگر آپ «احد، احد» کہتے رہے۔ حضرت ابوبکر رضی اللہ عنہ نے خرید کر آزاد کیا۔ اسلام کے پہلے مؤذن بنے؛ آپ ﷺ نے جنت میں ان کے قدموں کی آہٹ سنی۔ وفات 20 ہجری۔",
"Sahih al-Bukhari 1149; Sahih Muslim 2458; Ibn Hajar, Al-Isabah",
"Bilal ibn Rabah (RA) — First Mu'adhdhin",
"An Abyssinian slave tortured on hot sand for his Islam, repeating 'Ahad, Ahad' (One, One). Abu Bakr bought and freed him. He became Islam's first mu'adhdhin; the Prophet ﷺ heard his footsteps in Paradise. Died 20 AH.",
"빌랄 이븐 라바(RA) — 첫 무아진",
"한국어 요약: 이슬람 때문에 뜨거운 모래 위에서 고문받으며 '아하드, 아하드'를 외쳤고, 아부 바크르가 해방시켰습니다. 이슬람의 첫 무아진이 되었습니다."
],
[
"حضرت سلمان فارسی رضی اللہ عنہ",
"سَلْمَانُ الْفَارِسِيُّ رَضِيَ اللَّهُ عَنْهُ",
"فارس سے حق کی تلاش میں نکلے، کئی مذاہب اور راہبوں سے گزر کر مدینہ پہنچے اور اسلام قبول کیا۔ غزوۂ خندق میں خندق کھودنے کا مشورہ انہی کا تھا۔ آپ ﷺ نے فرمایا: «سلمان ہمارے اہلِ بیت میں سے ہیں»۔ وفات 36 ہجری۔",
"Musnad Ahmad; Al-Hakim, Al-Mustadrak; Ibn Hajar, Al-Isabah",
"Salman al-Farsi (RA)",
"He left Persia seeking truth, passed through religions and monks, reached Madinah and accepted Islam. The trench at al-Khandaq was his suggestion. The Prophet ﷺ said: 'Salman is one of us, the Ahl al-Bayt.' Died 36 AH.",
"살만 알파르시(RA)",
"한국어 요약: 진리를 찾아 페르시아를 떠나 마디나에 이르러 이슬람을 받아들였고, 참호를 파자는 제안이 그분의 것이었습니다."
],
[
"حضرت ابوہریرہ رضی اللہ عنہ",
"أَبُو هُرَيْرَةَ رَضِيَ اللَّهُ عَنْهُ",
"7 ہجری میں اسلام لائے، اصحابِ صفہ میں رہے اور آپ ﷺ کی صحبت میں رہ کر سب سے زیادہ احادیث روایت کیں (پانچ ہزار سے زائد)۔ آپ ﷺ نے ان کے حافظے کے لیے دعا فرمائی تھی۔ وفات 57 ہجری۔",
"Sahih al-Bukhari 119, 3648; Ibn Hajar, Al-Isabah",
"Abu Hurayrah (RA)",
"Accepted Islam in 7 AH, lived among Ahl as-Suffah and, keeping the Prophet's ﷺ company, narrated the most hadith (over five thousand). The Prophet ﷺ had prayed for his memory. Died 57 AH.",
"아부 후라이라(RA)",
"한국어 요약: 히즈라 7년에 개종해 수파의 사람들과 지내며 가장 많은 하디스(5천 개 이상)를 전했습니다. 히즈라 57년 별세."
],
[
"حضرت عبداللہ بن عباس رضی اللہ عنہما — ترجمان القرآن",
"عَبْدُ اللَّهِ بْنُ عَبَّاسٍ رَضِيَ اللَّهُ عَنْهُمَا",
"آپ ﷺ کے چچازاد بھائی؛ آپ ﷺ نے دعا کی: «اے اللہ! اسے دین کی سمجھ عطا فرما اور قرآن کی تفسیر سکھا»۔ تفسیرِ قرآن کے امام کہلائے۔ وفات 68 ہجری طائف میں۔",
"Sahih al-Bukhari 143; Sahih Muslim 2477; Ibn Hajar, Al-Isabah",
"Abdullah ibn Abbas (RA) — Interpreter of the Quran",
"The Prophet's ﷺ cousin; he prayed: 'O Allah, give him understanding of the religion and teach him interpretation of the Quran.' He became the leading exegete. Died 68 AH in Taif.",
"압둘라 이븐 압바스(RA) — 꾸란 해석자",
"한국어 요약: 예언자 ﷺ의 사촌으로 '종교의 이해와 꾸란 해석을 가르쳐 주소서'라는 기도를 받아 해석학의 대가가 되었습니다."
],
[
"حضرت عبداللہ بن عمر رضی اللہ عنہما",
"عَبْدُ اللَّهِ بْنُ عُمَرَ رَضِيَ اللَّهُ عَنْهُمَا",
"حضرت عمر رضی اللہ عنہ کے صاحبزادے، سنت کی پیروی میں بے مثال؛ آپ ﷺ نے فرمایا: «عبداللہ نیک آدمی ہے، کاش رات کو تہجد پڑھا کرے» تو اس کے بعد رات کی نماز نہ چھوڑی۔ وفات 73 ہجری۔",
"Sahih al-Bukhari 1122; Sahih Muslim 2479; Ibn Hajar, Al-Isabah",
"Abdullah ibn Umar (RA)",
"Umar's son, unmatched in following the Sunnah. The Prophet ﷺ said: 'Abdullah is a righteous man; would that he prayed at night' — after which he never left night prayer. Died 73 AH.",
"압둘라 이븐 우마르(RA)",
"한국어 요약: 우마르의 아들로 순나를 따르는 데 탁월했고, 예언자 ﷺ의 말씀 후 밤 예배를 거르지 않았습니다."
],
[
"حضرت انس بن مالک رضی اللہ عنہ",
"أَنَسُ بْنُ مَالِكٍ رَضِيَ اللَّهُ عَنْهُ",
"دس سال آپ ﷺ کی خدمت کی؛ فرمایا: آپ ﷺ نے کبھی «اف» تک نہ کہا اور نہ کسی کام پر ملامت کی۔ آپ ﷺ نے ان کے مال، اولاد اور عمر میں برکت کی دعا کی۔ سو سال سے زائد عمر پائی، وفات 93 ہجری۔",
"Sahih al-Bukhari 6038, 6334; Sahih Muslim 2481; Ibn Hajar, Al-Isabah",
"Anas ibn Malik (RA)",
"Served the Prophet ﷺ for ten years and said he never even said 'uff' nor blamed him for anything. The Prophet ﷺ prayed for blessing in his wealth, children and life. He lived over a hundred years; died 93 AH.",
"아나스 이븐 말릭(RA)",
"한국어 요약: 10년간 예언자 ﷺ를 섬기며 한 번도 꾸중을 듣지 않았다고 했고, 재산·자녀·수명의 축복 기도를 받았습니다."
],
[
"حضرت معاذ بن جبل رضی اللہ عنہ",
"مُعَاذُ بْنُ جَبَلٍ رَضِيَ اللَّهُ عَنْهُ",
"انصاری صحابی، حلال و حرام کے سب سے بڑے عالم؛ آپ ﷺ نے انہیں یمن کا گورنر و معلم بنا کر بھیجا اور رخصت کرتے وقت مشہور مکالمہ ہوا کہ فیصلہ قرآن، سنت، پھر اجتہاد سے کروں گا۔ وفات 18 ہجری طاعون میں۔",
"Jami at-Tirmidhi 3790; Sunan Abi Dawud 3592; Ibn Hajar, Al-Isabah",
"Mu'adh ibn Jabal (RA)",
"Ansari Companion, most knowledgeable of halal and haram; sent as governor and teacher to Yemen, with the famous exchange that he would judge by Quran, Sunnah, then ijtihad. Died in the plague 18 AH.",
"무아즈 이븐 자발(RA)",
"한국어 요약: 할랄과 하람에 가장 박식한 교우로 예멘의 총독 겸 교사로 파견되었고, 꾸란·순나·이지티하드로 판단하겠다는 대화가 유명합니다."
],
[
"حضرت ابی بن کعب رضی اللہ عنہ",
"أُبَيُّ بْنُ كَعْبٍ رَضِيَ اللَّهُ عَنْهُ",
"انصاری صحابی، قرآن کے سب سے بڑے قاری؛ آپ ﷺ نے فرمایا: «اللہ نے مجھے حکم دیا ہے کہ تمہیں سورۃ البینہ پڑھ کر سناؤں»۔ وحی کے کاتبوں میں سے تھے۔ وفات 30 ہجری کے قریب۔",
"Sahih al-Bukhari 3809; Sahih Muslim 799; Ibn Hajar, Al-Isabah",
"Ubayy ibn Ka'b (RA)",
"Ansari Companion, the foremost reciter of the Quran; the Prophet ﷺ said Allah commanded him to recite Surah Al-Bayyinah to Ubayy. He was a scribe of revelation. Died around 30 AH.",
"우바이 이븐 카브(RA)",
"한국어 요약: 꾸란 낭송의 으뜸으로, 알라께서 예언자 ﷺ께 그에게 알바이나 장을 읽어주라 명하셨다고 합니다. 계시의 서기였습니다."
],
[
"حضرت زید بن ثابت رضی اللہ عنہ",
"زَيْدُ بْنُ ثَابِتٍ رَضِيَ اللَّهُ عَنْهُ",
"وحی کے کاتب، عبرانی و سریانی زبانیں سیکھیں۔ حضرت ابوبکر رضی اللہ عنہ کے دور میں قرآن جمع کرنے والی جماعت کے سربراہ تھے اور حضرت عثمان رضی اللہ عنہ کے دور میں بھی مصحف کی تدوین کی۔ علمِ فرائض (وراثت) کے ماہر تھے۔ وفات 45 ہجری۔",
"Sahih al-Bukhari 4986; Jami at-Tirmidhi 3790; Ibn Hajar, Al-Isabah",
"Zayd ibn Thabit (RA)",
"Scribe of revelation who learned Hebrew and Syriac. He headed the committee compiling the Quran under Abu Bakr and again under Uthman. Expert in inheritance law. Died 45 AH.",
"자이드 이븐 사비트(RA)",
"한국어 요약: 계시의 서기로 히브리어와 시리아어를 배웠고, 아부 바크르와 우스만 시대 꾸란 편찬을 주도했습니다. 상속법에 정통했습니다."
],
[
"حضرت خالد بن ولید رضی اللہ عنہ — سیف اللہ",
"خَالِدُ بْنُ الْوَلِيدِ رَضِيَ اللَّهُ عَنْهُ",
"قریش کے مشہور سپہ سالار، 8 ہجری میں اسلام لائے۔ مؤتہ میں لشکر بچایا تو آپ ﷺ نے «سیف اللہ» (اللہ کی تلوار) کا لقب دیا۔ یمامہ اور شام کی فتوحات میں نمایاں رہے، کبھی شکست نہیں کھائی۔ وفات 21 ہجری۔",
"Sahih al-Bukhari 3757, 4262; Ibn Hajar, Al-Isabah",
"Khalid ibn al-Walid (RA) — Sword of Allah",
"Famous Qurayshi commander who accepted Islam in 8 AH. Saving the army at Mu'tah earned him the title Sword of Allah. He distinguished himself at Yamamah and in Syria and was never defeated. Died 21 AH.",
"칼리드 이븐 알왈리드(RA) — 알라의 검",
"한국어 요약: 히즈라 8년에 개종한 명장으로 무타에서 군대를 구해 '알라의 검' 칭호를 받았고 한 번도 패하지 않았습니다."
],
[
"حضرت عمار بن یاسر رضی اللہ عنہ",
"عَمَّارُ بْنُ يَاسِرٍ رَضِيَ اللَّهُ عَنْهُ",
"والدین حضرت یاسر و سمیہ رضی اللہ عنہما کے ساتھ ابتدائی مسلمان؛ مکہ میں سخت تکالیف سہیں۔ آپ ﷺ نے فرمایا: «عمار کو ایک باغی گروہ قتل کرے گا»۔ جنگِ صفین 37 ہجری میں شہید ہوئے۔",
"Sahih al-Bukhari 2812; Sahih Muslim 2915; Ibn Hajar, Al-Isabah",
"Ammar ibn Yasir (RA)",
"Early Muslim with his parents Yasir and Sumayyah, tortured severely in Makkah. The Prophet ﷺ said a rebellious group would kill Ammar. Martyred at Siffin 37 AH.",
"암마르 이븐 야시르(RA)",
"한국어 요약: 부모와 함께 초기 무슬림으로 메카에서 심한 고문을 받았고, 시핀 전투(히즈라 37년)에서 순교했습니다."
],
[
"حضرت ابوذر غفاری رضی اللہ عنہ",
"أَبُو ذَرٍّ الْغِفَارِيُّ رَضِيَ اللَّهُ عَنْهُ",
"ابتدائی مسلمانوں میں سے، زہد اور حق گوئی میں مشہور۔ آپ ﷺ نے فرمایا: «آسمان نے ابوذر سے زیادہ سچے انسان پر سایہ نہیں کیا»۔ ربذہ میں تنہائی کی زندگی گزاری، وفات 32 ہجری۔",
"Jami at-Tirmidhi 3801; Sahih Muslim 2473; Ibn Hajar, Al-Isabah",
"Abu Dharr al-Ghifari (RA)",
"Among the earliest Muslims, famous for asceticism and speaking truth. The Prophet ﷺ said the sky had not shaded anyone more truthful than Abu Dharr. He lived in seclusion at ar-Rabadhah; died 32 AH.",
"아부 자르 알기파리(RA)",
"한국어 요약: 초기 무슬림으로 금욕과 진실한 말로 유명했고, 예언자 ﷺ께서 그보다 진실한 사람을 하늘이 덮은 적 없다고 하셨습니다."
],
[
"حضرت عبداللہ بن مسعود رضی اللہ عنہ",
"عَبْدُ اللَّهِ بْنُ مَسْعُودٍ رَضِيَ اللَّهُ عَنْهُ",
"ابتدائی مسلمان، مکہ میں کھل کر قرآن پڑھنے والے پہلے شخص۔ آپ ﷺ نے فرمایا: «قرآن چار سے سیکھو: ابن مسعود، سالم، معاذ اور ابی بن کعب سے»۔ کوفہ میں تعلیم کا مرکز قائم کیا۔ وفات 32 ہجری۔",
"Sahih al-Bukhari 3808; Sahih Muslim 2464; Ibn Hajar, Al-Isabah",
"Abdullah ibn Mas'ud (RA)",
"Early Muslim, first to recite Quran openly in Makkah. The Prophet ﷺ said: 'Learn the Quran from four: Ibn Mas'ud, Salim, Mu'adh and Ubayy.' He founded Kufah's teaching circle. Died 32 AH.",
"압둘라 이븐 마스우드(RA)",
"한국어 요약: 메카에서 공개적으로 꾸란을 낭송한 첫 사람으로, 예언자 ﷺ께서 꾸란을 배울 네 명 중 한 분으로 꼽으셨습니다."
],
[
"حضرت مصعب بن عمیر رضی اللہ عنہ",
"مُصْعَبُ بْنُ عُمَيْرٍ رَضِيَ اللَّهُ عَنْهُ",
"مکہ کے خوش پوش نوجوان، اسلام کے بعد سب کچھ چھوڑ دیا۔ آپ ﷺ نے انہیں مدینہ کا پہلا مبلغ و معلم بنا کر بھیجا؛ ان کی دعوت سے مدینہ میں اسلام پھیلا۔ احد میں جھنڈا اٹھائے شہید ہوئے، کفن کے لیے پوری چادر بھی نہ ملی۔",
"Sahih al-Bukhari 4047; Ibn Hisham, As-Seerah",
"Mus'ab ibn Umayr (RA)",
"A well-dressed Makkan youth who gave up everything for Islam. Sent as Madinah's first teacher, his call spread Islam there. Martyred at Uhud carrying the banner, without even a full cloth for his shroud.",
"무사브 이븐 우마이르(RA)",
"한국어 요약: 부유한 메카 청년이었으나 모든 것을 버렸고 마디나의 첫 교사로 파견되어 이슬람을 퍼뜨렸으며 우후드에서 순교했습니다."
],
[
"حضرت جعفر بن ابی طالب رضی اللہ عنہ — ذوالجناحین",
"جَعْفَرُ بْنُ أَبِي طَالِبٍ رَضِيَ اللَّهُ عَنْهُ",
"حضرت علی رضی اللہ عنہ کے بڑے بھائی، ہجرتِ حبشہ کے امیر اور نجاشی کے دربار میں اسلام کے ترجمان۔ مؤتہ میں دونوں بازو کٹنے کے باوجود جھنڈا تھامے شہید ہوئے؛ آپ ﷺ نے فرمایا اللہ نے انہیں جنت میں دو پر عطا کیے، اس لیے «ذوالجناحین» کہلائے۔",
"Sahih al-Bukhari 3709; Musnad Ahmad; Ibn Hisham, As-Seerah",
"Ja'far ibn Abi Talib (RA) — Possessor of Two Wings",
"Ali's elder brother, leader of the Abyssinian migration and spokesman before the Negus. At Mu'tah he held the banner though both arms were cut and was martyred; Allah gave him two wings in Paradise.",
"자파르 이븐 아비 탈리브(RA) — 두 날개의 소유자",
"한국어 요약: 알리의 형으로 아비시니아 이주의 지도자였고, 무타에서 두 팔이 잘린 채 깃발을 들고 순교하여 천국에서 두 날개를 받았습니다."
],
[
"حضرت خدیجہ بنت خویلد رضی اللہ عنہا — ام المؤمنین",
"خَدِيجَةُ بِنْتُ خُوَيْلِدٍ رَضِيَ اللَّهُ عَنْهَا",
"سب سے پہلے ایمان لانے والی خاتون، آپ ﷺ کی پہلی زوجہ اور مشکل وقت کی سب سے بڑی مددگار۔ آپ ﷺ نے فرمایا: «اللہ نے مجھے اس سے بہتر بیوی نہیں دی»۔ حضرت جبرائیل علیہ السلام نے انہیں اللہ کا سلام پہنچایا۔ وفات 10 نبوی۔",
"Sahih al-Bukhari 3820, 3816; Sahih Muslim 2435",
"Khadijah bint Khuwaylid (RA) — Mother of the Believers",
"The first woman to believe, the Prophet's ﷺ first wife and greatest support in hardship. He said Allah had not given him a better wife. Jibril conveyed Allah's salam to her. Died in the 10th year of prophethood.",
"카디자 빈트 쿠와일리드(RA) — 신자들의 어머니",
"한국어 요약: 가장 먼저 믿은 여성으로 예언자 ﷺ의 첫 아내이자 가장 큰 후원자였으며, 지브릴이 알라의 평안을 전했습니다."
],
[
"حضرت عائشہ بنت ابی بکر رضی اللہ عنہا — ام المؤمنین",
"عَائِشَةُ بِنْتُ أَبِي بَكْرٍ رَضِيَ اللَّهُ عَنْهَا",
"حضرت ابوبکر رضی اللہ عنہ کی صاحبزادی، علم و فقہ میں صحابہ کی مرجع؛ دو ہزار سے زائد احادیث روایت کیں۔ آپ ﷺ کا وصال انہی کے حجرے میں ہوا۔ وفات 57 ہجری۔",
"Sahih al-Bukhari 3775; Sahih Muslim 2441; Ibn Hajar, Al-Isabah",
"Aishah bint Abi Bakr (RA) — Mother of the Believers",
"Abu Bakr's daughter, a reference for Companions in knowledge and fiqh; she narrated over two thousand hadith. The Prophet ﷺ passed away in her chamber. Died 57 AH.",
"아이샤 빈트 아비 바크르(RA) — 신자들의 어머니",
"한국어 요약: 아부 바크르의 딸로 지식과 피크에서 교우들의 권위였으며 2천 개 이상의 하디스를 전했습니다. 예언자 ﷺ께서 그 방에서 별세하셨습니다."
],
[
"حضرت فاطمہ بنت محمد رضی اللہ عنہا — سیدۃ نساء العالمین",
"فَاطِمَةُ بِنْتُ مُحَمَّدٍ رَضِيَ اللَّهُ عَنْهَا",
"آپ ﷺ کی سب سے چھوٹی صاحبزادی، حضرت علی رضی اللہ عنہ کی زوجہ اور حضرت حسن و حسین رضی اللہ عنہما کی والدہ۔ آپ ﷺ نے فرمایا: «فاطمہ میرے جگر کا ٹکڑا ہے» اور «جنت کی عورتوں کی سردار»۔ وصالِ نبوی کے چھ ماہ بعد 11 ہجری میں وفات پائی۔",
"Sahih al-Bukhari 3714, 3767; Sahih Muslim 2449",
"Fatimah bint Muhammad (RA)",
"The Prophet's ﷺ youngest daughter, wife of Ali and mother of Hasan and Husayn. He said: 'Fatimah is a part of me' and leader of the women of Paradise. She died six months after him, in 11 AH.",
"파티마 빈트 무함마드(RA)",
"한국어 요약: 예언자 ﷺ의 막내딸이자 알리의 아내, 하산과 후사인의 어머니로 '내 몸의 일부'라 불렸고 예언자 ﷺ 별세 6개월 후 돌아가셨습니다."
],
[
"حضرت حفصہ بنت عمر رضی اللہ عنہا — ام المؤمنین",
"حَفْصَةُ بِنْتُ عُمَرَ رَضِيَ اللَّهُ عَنْهَا",
"حضرت عمر رضی اللہ عنہ کی صاحبزادی، پہلے شوہر کی شہادت کے بعد آپ ﷺ سے نکاح ہوا۔ قرآن کا اصل نسخہ (صحف) ان کے پاس محفوظ رہا جس سے حضرت عثمان رضی اللہ عنہ نے مصاحف تیار کرائے۔ وفات 45 ہجری۔",
"Sahih al-Bukhari 4987; Ibn Hajar, Al-Isabah",
"Hafsah bint Umar (RA) — Mother of the Believers",
"Umar's daughter; after her first husband's martyrdom she married the Prophet ﷺ. The original Quran sheets were kept with her, from which Uthman prepared the mushafs. Died 45 AH.",
"합사 빈트 우마르(RA) — 신자들의 어머니",
"한국어 요약: 우마르의 딸로 첫 남편 순교 후 예언자 ﷺ와 결혼했고, 꾸란 원본 사본을 보관하여 우스만이 이를 바탕으로 무스하프를 만들었습니다."
],
[
"حضرت ام سلمہ رضی اللہ عنہا — ام المؤمنین",
"أُمُّ سَلَمَةَ رَضِيَ اللَّهُ عَنْهَا",
"ابتدائی مسلمان، حبشہ و مدینہ دونوں ہجرتیں کیں۔ صلحِ حدیبیہ کے موقع پر ان کا مشورہ آپ ﷺ نے قبول کیا جس سے صحابہ کی پریشانی دور ہوئی۔ علم و فقہ میں معروف تھیں، وفات 62 ہجری۔",
"Sahih al-Bukhari 2731; Ibn Hajar, Al-Isabah",
"Umm Salamah (RA) — Mother of the Believers",
"An early Muslim who migrated to both Abyssinia and Madinah. At Hudaybiyyah the Prophet ﷺ accepted her advice, resolving the Companions' distress. Known for knowledge and fiqh; died 62 AH.",
"움 살라마(RA) — 신자들의 어머니",
"한국어 요약: 아비시니아와 마디나로 모두 이주한 초기 무슬림으로, 후다이비야에서 그 조언을 예언자 ﷺ께서 받아들여 교우들의 근심이 풀렸습니다."
],
[
"حضرت اسماء بنت ابی بکر رضی اللہ عنہا — ذات النطاقین",
"أَسْمَاءُ بِنْتُ أَبِي بَكْرٍ رَضِيَ اللَّهُ عَنْهَا",
"حضرت ابوبکر رضی اللہ عنہ کی بڑی صاحبزادی؛ ہجرت کے وقت غارِ ثور تک کھانا پہنچایا اور کمر بند کے دو ٹکڑے کر کے توشہ باندھا، اس لیے «ذات النطاقین» کہلائیں۔ حضرت عبداللہ بن زبیر رضی اللہ عنہ کی والدہ، سو سال عمر پائی، وفات 73 ہجری۔",
"Sahih al-Bukhari 3905, 2979; Ibn Hajar, Al-Isabah",
"Asma bint Abi Bakr (RA) — Lady of the Two Belts",
"Abu Bakr's elder daughter; during the Hijrah she brought food to Cave Thawr, tearing her belt in two to tie provisions — hence 'Lady of the Two Belts'. Mother of Abdullah ibn az-Zubayr; lived a hundred years, died 73 AH.",
"아스마 빈트 아비 바크르(RA) — 두 띠의 여인",
"한국어 요약: 히즈라 때 사우르 동굴에 음식을 전하며 허리띠를 둘로 찢어 묶어 '두 띠의 여인'이라 불렸고 백 세까지 살았습니다."
],
[
"حضرت سمیہ بنت خیاط رضی اللہ عنہا — پہلی شہیدہ",
"سُمَيَّةُ بِنْتُ خَيَّاطٍ رَضِيَ اللَّهُ عَنْهَا",
"حضرت عمار رضی اللہ عنہ کی والدہ، اسلام کی پہلی شہیدہ۔ ابوجہل کے ظلم کے باوجود ایمان پر ثابت قدم رہیں۔ آپ ﷺ نے آلِ یاسر سے فرمایا: «صبر کرو، تمہارا ٹھکانا جنت ہے»۔",
"Ibn Hisham, As-Seerah; Al-Hakim, Al-Mustadrak; Ibn Hajar, Al-Isabah",
"Sumayyah bint Khayyat (RA) — First Female Martyr",
"Ammar's mother and Islam's first female martyr, steadfast under Abu Jahl's torture. The Prophet ﷺ told the family of Yasir: 'Be patient; your destination is Paradise.'",
"수마이아 빈트 카이야트(RA) — 첫 여성 순교자",
"한국어 요약: 암마르의 어머니이자 이슬람의 첫 여성 순교자로, 아부 자흘의 고문에도 믿음을 지켰습니다."
],
[
"حضرت ام ایمن رضی اللہ عنہا",
"أُمُّ أَيْمَنَ رَضِيَ اللَّهُ عَنْهَا",
"آپ ﷺ کی دایہ اور بچپن کی پرورش کرنے والی؛ آپ ﷺ انہیں «میری ماں کے بعد میری ماں» فرماتے تھے۔ ہجرتِ مدینہ پیدل کی اور احد و حنین میں زخمیوں کی خدمت کی۔ وفات حضرت عثمان رضی اللہ عنہ کے دور میں۔",
"Ibn Sa'd, At-Tabaqat; Ibn Hajar, Al-Isabah",
"Umm Ayman (RA)",
"The Prophet's ﷺ nurse who raised him in childhood; he called her 'my mother after my mother'. She migrated to Madinah on foot and tended the wounded at Uhud and Hunayn. Died during Uthman's caliphate.",
"움 아이만(RA)",
"한국어 요약: 예언자 ﷺ의 유모로 어린 시절을 돌보았고 '어머니 다음의 어머니'라 불렸으며, 걸어서 마디나로 이주했습니다."
]
]
);

/* ===== masailroz: 34 items ===== */
makeFolder("masailroz","روز کی زندگی کے مسائل","❓","کاروبار، نکاح اور وراثت — سوال جواب، قرآن و حدیث و فقہ کے حوالے کے ساتھ",
[
[
"تعارف: مسئلہ پوچھنے کا ادب اور حد",
"فَاسْأَلُوا أَهْلَ الذِّكْرِ إِن كُنتُمْ لَا تَعْلَمُونَ",
"سوال: کیا اس فولڈر کے جوابات پر عمل کر کے ذاتی مسئلے کا فیصلہ کر لیا جائے؟ جواب: یہ عام رہنمائی ہے، ذاتی صورت (طلاق، وراثت کی تقسیم، بڑا کاروباری معاہدہ) میں مستند مفتی/دارالافتاء سے تحریری فتویٰ لینا ضروری ہے کیونکہ جزئیات بدلنے سے حکم بدل جاتا ہے۔ قرآن کا حکم ہے: «اگر تم نہیں جانتے تو علم والوں سے پوچھو» (النحل 16:43)۔",
"Quran 16:43; Darul Ifta guidance principle (ask qualified mufti for personal cases)",
"Introduction: Limits of These Answers",
"Q: Can I decide a personal case from this folder alone? A: This is general guidance; for personal matters (divorce, inheritance division, major contracts) obtain a written fatwa from a qualified mufti/Darul Ifta, as details change rulings. The Quran says: 'Ask the people of knowledge if you do not know' (16:43).",
"소개: 이 답변들의 한계",
"한국어 요약: 이는 일반 안내입니다. 이혼, 상속 분배, 큰 계약 같은 개인 사안은 자격 있는 무프티/다룰 이프타의 서면 파트와를 받아야 합니다(꾸란 16:43)."
],
[
"کاروبار 1: سود (ربا) کیوں حرام اور اس کی صورتیں؟",
"وَأَحَلَّ اللَّهُ الْبَيْعَ وَحَرَّمَ الرِّبَا",
"سوال: بینک کا سود، قرض پر اضافہ، یا دیر سے ادائیگی پر جرمانہ جائز ہے؟ جواب: نہیں؛ ہر وہ اضافہ جو قرض کی شرط ہو ربا ہے۔ قرآن: «اللہ نے بیع حلال اور ربا حرام کیا» (البقرہ 2:275) اور سود کھانے والوں کے لیے سخت وعید ہے (2:278-279)۔ آپ ﷺ نے سود لینے، دینے، لکھنے اور گواہ بننے والوں پر لعنت فرمائی۔",
"Quran 2:275-279; Sahih Muslim 1598",
"Business 1: Why Is Riba (Interest) Forbidden?",
"Q: Is bank interest, increase on a loan, or late-payment penalty allowed? A: No; any increase stipulated on a loan is riba. 'Allah has permitted trade and forbidden riba' (2:275), with severe warning (2:278-279). The Prophet ﷺ cursed its taker, giver, scribe and witnesses.",
"사업 1: 리바(이자)는 왜 금지인가요?",
"한국어 요약: 대출에 조건으로 붙는 모든 증가는 리바입니다. '알라께서는 거래를 허용하고 리바를 금지하셨다'(2:275)."
],
[
"کاروبار 2: قرض لکھنا اور گواہ رکھنا",
"إِذَا تَدَايَنتُم بِدَيْنٍ فَاكْتُبُوهُ",
"سوال: ادھار کا معاملہ زبانی کافی ہے؟ جواب: قرآن کی ہدایت ہے کہ مدت مقررہ قرض لکھ لیا جائے اور گواہ رکھے جائیں تاکہ جھگڑا نہ ہو (البقرہ 2:282)۔ رقم، مدت، ادائیگی کی صورت اور گواہوں کے دستخط واضح لکھیں؛ یہ سنت و قرآنی ادب بھی ہے اور قانونی حفاظت بھی۔",
"Quran 2:282; Fatawa Alamgiri, Kitab al-Mudayanat",
"Business 2: Writing Debts and Witnesses",
"Q: Is a verbal loan enough? A: The Quran directs that a debt for a fixed term be written with witnesses to prevent disputes (2:282). Record amount, term, repayment terms and witness signatures clearly.",
"사업 2: 빚을 기록하고 증인 세우기",
"한국어 요약: 기한 있는 빚은 분쟁을 막기 위해 증인과 함께 기록하라고 꾸란이 지시합니다(2:282)."
],
[
"کاروبار 3: دھوکا اور عیب چھپا کر بیچنا",
"مَنْ غَشَّنَا فَلَيْسَ مِنَّا",
"سوال: سامان کا عیب چھپا کر یا جھوٹی تعریف کر کے بیچنا؟ جواب: حرام اور دھوکا ہے۔ آپ ﷺ نے فرمایا: «جس نے ہمیں دھوکا دیا وہ ہم میں سے نہیں»۔ عیب معلوم ہو تو بتانا واجب ہے؛ خریدار کو خیارِ عیب حاصل ہوتا ہے یعنی واپسی کا حق۔",
"Sahih Muslim 102; Sahih al-Bukhari 2079; Al-Hidayah, Kitab al-Buyu'",
"Business 3: Deception and Hiding Defects",
"Q: Selling while hiding a defect or with false praise? A: Forbidden deception. 'Whoever deceives us is not of us.' Known defects must be disclosed; the buyer has the option to return for defect (khiyar al-ayb).",
"사업 3: 속임수와 결함 숨기기",
"한국어 요약: 결함을 숨기거나 거짓 칭찬으로 파는 것은 금지된 속임수입니다. '우리를 속인 자는 우리에게 속하지 않는다.'"
],
[
"کاروبار 4: ناپ تول میں کمی",
"وَيْلٌ لِّلْمُطَفِّفِينَ",
"سوال: وزن یا پیمانے میں تھوڑی کمی کر لینا؟ جواب: کبیرہ گناہ ہے؛ سورۃ المطففین میں ناپ تول میں کمی کرنے والوں کے لیے ہلاکت کی وعید ہے (83:1-6) اور حکم ہے: «ناپ تول انصاف سے پورا کرو» (الانعام 6:152)۔",
"Quran 83:1-6, 6:152",
"Business 4: Short Measure and Weight",
"Q: Slightly reducing weight or measure? A: A major sin; Surah Al-Mutaffifin threatens destruction for those who give short measure (83:1-6), and commands full measure with justice (6:152).",
"사업 4: 저울과 도량 속이기",
"한국어 요약: 무게나 도량을 줄이는 것은 큰 죄이며, 알무타피핀 장(83:1-6)이 엄히 경고합니다."
],
[
"کاروبار 5: شراکت (مضاربت و مشارکت) کے اصول",
"فَهُمْ شُرَكَاءُ فِي الثُّلُثِ",
"سوال: ایک کا مال، دوسرے کی محنت — منافع و نقصان کیسے؟ جواب: مضاربت میں منافع طے شدہ فیصد سے تقسیم ہوتا ہے، مالی نقصان مالکِ مال پر اور محنت کرنے والے کی محنت ضائع ہوتی ہے (اگر کوتاہی نہ ہو)۔ مشارکت میں منافع معاہدے کے مطابق، نقصان سرمایے کے تناسب سے۔ شرائط پہلے تحریر میں طے کرنا ضروری ہے۔",
"Quran 4:12 (partnership principle); Al-Hidayah, Kitab al-Mudarabah wash-Sharikah; Fatawa Alamgiri",
"Business 5: Partnership (Mudarabah & Musharakah)",
"Q: One provides capital, another work — how are profit/loss shared? A: In mudarabah profit is by agreed percentage; financial loss falls on the capital owner, the worker loses effort (absent negligence). In musharakah loss follows capital ratio. Terms must be written beforehand.",
"사업 5: 동업(무다라바·무샤라카) 원칙",
"한국어 요약: 무다라바에서는 이익을 약정 비율로 나누고 금전 손실은 자본주가 집니다. 조건은 사전에 문서로 정해야 합니다."
],
[
"کاروبار 6: ملازم کی اجرت وقت پر دینا",
"أَعْطُوا الْأَجِيرَ أَجْرَهُ قَبْلَ أَنْ يَجِفَّ عَرَقُهُ",
"سوال: مزدور/ملازم کی تنخواہ روکنا یا دیر کرنا؟ جواب: ظلم ہے۔ آپ ﷺ نے فرمایا: «مزدور کو اس کی مزدوری اس کا پسینہ خشک ہونے سے پہلے دے دو» اور حدیثِ قدسی میں اجرت روکنے والے کے خلاف اللہ کے مدعی ہونے کی وعید ہے۔ اجرت، اوقات اور کام پہلے طے کریں۔",
"Sunan Ibn Majah 2443; Sahih al-Bukhari 2270 (hadith qudsi)",
"Business 6: Paying Workers on Time",
"Q: Withholding or delaying wages? A: It is injustice. 'Give the worker his wage before his sweat dries,' and a hadith qudsi warns that Allah will oppose one who withholds wages. Agree wage, hours and work in advance.",
"사업 6: 임금 제때 지급하기",
"한국어 요약: 임금을 미루는 것은 불의입니다. '노동자의 땀이 마르기 전에 임금을 주라.'"
],
[
"کاروبار 7: ذخیرہ اندوزی (احتکار)",
"لَا يَحْتَكِرُ إِلَّا خَاطِئٌ",
"سوال: مہنگائی کے انتظار میں ضروری اشیا روک لینا؟ جواب: احتکار گناہ ہے؛ آپ ﷺ نے فرمایا: «ذخیرہ اندوزی گنہگار ہی کرتا ہے»۔ خاص طور پر خوراک اور ضروریاتِ زندگی روک کر مصنوعی قلت پیدا کرنا حرام ہے؛ عام تجارتی اسٹاک اس سے الگ ہے، تفصیل مفتی سے معلوم کریں۔",
"Sahih Muslim 1605; Al-Hidayah, Kitab al-Karahiyyah",
"Business 7: Hoarding (Ihtikar)",
"Q: Holding essential goods awaiting price rises? A: Hoarding is sinful: 'None hoards except a sinner.' Creating artificial scarcity in food and necessities is forbidden; ordinary trade stock differs — ask a mufti for details.",
"사업 7: 매점매석(이흐티카르)",
"한국어 요약: 생필품을 쌓아 인위적 부족을 만드는 것은 금지됩니다. '죄인만이 매점매석한다.'"
],
[
"کاروبار 8: حرام چیزوں کی تجارت",
"إِنَّ اللَّهَ إِذَا حَرَّمَ شَيْئًا حَرَّمَ ثَمَنَهُ",
"سوال: شراب، خنزیر، نشہ آور اشیا یا حرام خدمات کی تجارت؟ جواب: حرام ہے؛ آپ ﷺ نے فرمایا: «اللہ جب کسی چیز کو حرام کرتا ہے تو اس کی قیمت بھی حرام کر دیتا ہے»۔ اسی طرح جوا، فحاشی اور دھوکے پر مبنی کاروبار سے کمائی حرام ہے۔",
"Sunan Abi Dawud 3488; Sahih al-Bukhari 2236",
"Business 8: Trading in Forbidden Items",
"Q: Trade in alcohol, pork, intoxicants or forbidden services? A: Forbidden: 'When Allah forbids a thing, He forbids its price.' Earnings from gambling, obscenity and deception-based business are likewise haram.",
"사업 8: 금지 물품 거래",
"한국어 요약: 술, 돼지고기, 취하게 하는 것의 거래는 금지됩니다. '알라께서 어떤 것을 금지하시면 그 값도 금지하신다.'"
],
[
"کاروبار 9: قرض دار تنگ دست کو مہلت دینا",
"وَإِن كَانَ ذُو عُسْرَةٍ فَنَظِرَةٌ إِلَىٰ مَيْسَرَةٍ",
"سوال: مقروض واقعی تنگ دست ہو تو؟ جواب: قرآن کا حکم ہے: «اگر تنگ دست ہو تو خوشحالی تک مہلت دو، اور معاف کر دینا تمہارے لیے بہتر ہے» (البقرہ 2:280)۔ آپ ﷺ نے تنگ دست کو مہلت دینے والے کے لیے عرش کے سائے کی بشارت دی۔ البتہ مالدار کا ٹال مٹول ظلم ہے۔",
"Quran 2:280; Sahih Muslim 3006; Sahih al-Bukhari 2400",
"Business 9: Giving Respite to a Debtor in Hardship",
"Q: If a debtor is truly in hardship? A: 'Grant respite until ease; to remit as charity is better for you' (2:280). The Prophet ﷺ promised the shade of the Throne for one who gives respite. A wealthy procrastinator, however, commits injustice.",
"사업 9: 어려운 채무자에게 유예 주기",
"한국어 요약: '어려우면 여유로워질 때까지 유예하라, 탕감하면 더 좋다'(2:280)."
],
[
"کاروبار 10: آن لائن کاروبار اور پیشگی ادائیگی (سلم)",
"مَنْ أَسْلَفَ فِي شَيْءٍ فَلْيُسْلِفْ فِي كَيْلٍ مَعْلُومٍ",
"سوال: آن لائن آرڈر، پیشگی رقم اور بعد میں ڈیلیوری؟ جواب: جائز ہے بشرطیکہ چیز، مقدار، معیار، قیمت اور مدت واضح ہو — یہ بیعِ سلم کی صورت ہے جس کی آپ ﷺ نے اجازت دی: معلوم ناپ، معلوم وزن اور معلوم مدت کے ساتھ۔ غیر واضح (غرر) اور دھوکے والی اسکیموں سے بچیں۔",
"Sahih al-Bukhari 2240; Sahih Muslim 1604",
"Business 10: Online Trade and Advance Payment (Salam)",
"Q: Online orders with advance payment and later delivery? A: Permissible if item, quantity, quality, price and term are clear — this is salam, which the Prophet ﷺ permitted with known measure, weight and term. Avoid ambiguous (gharar) and deceptive schemes.",
"사업 10: 온라인 거래와 선불(살람)",
"한국어 요약: 물품, 수량, 품질, 가격, 기한이 명확하면 선불 거래(살람)는 허용됩니다. 모호하고 속이는 방식은 피하세요."
],
[
"کاروبار 11: رشوت اور کمیشن کا فرق",
"لَعَنَ اللَّهُ الرَّاشِيَ وَالْمُرْتَشِيَ",
"سوال: کام نکلوانے کے لیے رشوت یا «چائے پانی»؟ جواب: رشوت حرام ہے؛ آپ ﷺ نے رشوت دینے اور لینے والے پر لعنت فرمائی۔ جائز کمیشن وہ ہے جو مالک کی رضامندی سے حلال خدمت کے بدلے ہو اور کسی کا حق نہ مارے؛ ناجائز کام کے لیے لیا گیا پیسہ رشوت ہی ہے۔",
"Jami at-Tirmidhi 1337; Sunan Abi Dawud 3580",
"Business 11: Bribery vs Lawful Commission",
"Q: Bribes to get work done? A: Bribery is haram; the Prophet ﷺ cursed giver and taker. Lawful commission is for a halal service with the owner's consent without usurping rights; money for wrongdoing is bribery.",
"사업 11: 뇌물과 합법 수수료의 차이",
"한국어 요약: 뇌물은 하람이며 주는 자와 받는 자 모두 저주받았습니다. 합법 수수료는 권리를 침해하지 않는 할랄 서비스의 대가입니다."
],
[
"نکاح 1: نکاح کے ارکان اور ولی کی اجازت",
"لَا نِكَاحَ إِلَّا بِوَلِيٍّ",
"سوال: نکاح کیسے منعقد ہوتا ہے؟ جواب: ایجاب و قبول گواہوں کے سامنے ایک مجلس میں ہونا ضروری ہے۔ ولی کے بارے میں فقہاء کا اختلاف ہے: جمہور کے نزدیک ولی کی اجازت شرط ہے («ولی کے بغیر نکاح نہیں»)، حنفیہ کے نزدیک بالغہ عاقلہ خود نکاح کر سکتی ہے مگر ولی کی رضامندی اور کفو کا لحاظ بہتر و محفوظ ہے۔ ذاتی صورت میں مفتی سے رجوع کریں۔",
"Jami at-Tirmidhi 1101; Sunan Abi Dawud 2085; Al-Hidayah, Kitab an-Nikah",
"Marriage 1: Pillars of Nikah and the Guardian",
"Q: How is nikah contracted? A: Offer and acceptance before witnesses in one sitting are required. Scholars differ on the guardian: the majority require the wali's permission ('No marriage except with a guardian'); Hanafis allow an adult sane woman to contract herself, though the wali's consent is safer. Consult a mufti personally.",
"결혼 1: 니카의 요건과 보호자",
"한국어 요약: 증인 앞에서 청약과 승낙이 필요합니다. 보호자 동의에 대해서는 학파 간 견해 차이가 있으니 개인 사안은 무프티에게 문의하세요."
],
[
"نکاح 2: مہر — عورت کا حق",
"وَآتُوا النِّسَاءَ صَدُقَاتِهِنَّ نِحْلَةً",
"سوال: مہر کس کا حق ہے اور کتنا ہو؟ جواب: مہر عورت کا خالص حق ہے: «عورتوں کو ان کے مہر خوشی سے دو» (النساء 4:4)۔ مقدار باہمی رضامندی سے طے ہو، نہ اتنا زیادہ کہ نکاح مشکل ہو، نہ نام کا۔ مہر معجل (فوری) اور مؤجل (بعد میں) دونوں صورتیں جائز ہیں مگر واضح لکھا جائے۔",
"Quran 4:4; Al-Hidayah, Kitab an-Nikah (Mahr)",
"Marriage 2: Mahr — the Woman's Right",
"Q: Whose right is mahr and how much? A: It is purely the woman's right: 'Give women their dowers graciously' (4:4). Amount is by mutual agreement — neither burdensome nor nominal. Prompt and deferred portions are allowed but must be written clearly.",
"결혼 2: 마흐르 — 여성의 권리",
"한국어 요약: 마흐르는 전적으로 여성의 권리입니다(4:4). 금액은 상호 합의로 정하고 명확히 기록해야 합니다."
],
[
"نکاح 3: بیوی کے حقوق — نان و نفقہ و حسنِ سلوک",
"وَعَاشِرُوهُنَّ بِالْمَعْرُوفِ",
"سوال: شوہر پر بیوی کے کیا حقوق ہیں؟ جواب: مہر، نان و نفقہ، رہائش، عدل اور حسنِ سلوک: «ان کے ساتھ بھلے طریقے سے رہو» (النساء 4:19)۔ آپ ﷺ نے فرمایا: «تم میں بہتر وہ ہے جو اپنے اہل کے لیے بہتر ہو»۔ مار پیٹ اور ظلم حرام ہے۔",
"Quran 4:19, 2:228; Jami at-Tirmidhi 3895",
"Marriage 3: Wife's Rights — Maintenance and Kindness",
"Q: What are a wife's rights on her husband? A: Mahr, maintenance, housing, fairness and kind treatment: 'Live with them honourably' (4:19). 'The best of you is best to his family.' Beating and oppression are haram.",
"결혼 3: 아내의 권리 — 부양과 친절",
"한국어 요약: 마흐르, 부양, 주거, 공정함, 친절한 대우가 아내의 권리입니다(4:19). 폭력과 억압은 하람입니다."
],
[
"نکاح 4: شوہر کے حقوق اور باہمی ذمہ داریاں",
"وَلَهُنَّ مِثْلُ الَّذِي عَلَيْهِنَّ بِالْمَعْرُوفِ",
"سوال: بیوی پر شوہر کے حقوق؟ جواب: قرآن کا اصول ہے: «عورتوں کے لیے بھی ویسے ہی حقوق ہیں جیسے ان پر ذمہ داریاں ہیں، معروف طریقے سے» (البقرہ 2:228)۔ باہمی وفاداری، گھر کی حفاظت، ایک دوسرے کے راز اور عزت کی حفاظت دونوں پر لازم ہے۔",
"Quran 2:228, 4:34; Sahih al-Bukhari 5195",
"Marriage 4: Husband's Rights and Mutual Duties",
"Q: A wife's duties to her husband? A: 'Women have rights similar to their obligations, in kindness' (2:228). Mutual fidelity, guarding the home, and protecting each other's secrets and honour bind both spouses.",
"결혼 4: 남편의 권리와 상호 의무",
"한국어 요약: '여성에게는 의무와 같은 권리가 있다'(2:228). 상호 충실과 비밀·명예 보호는 양쪽 모두의 의무입니다."
],
[
"نکاح 5: طلاق — آخری چارہ، طریقہ اور عدت",
"الطَّلَاقُ مَرَّتَانِ فَإِمْسَاكٌ بِمَعْرُوفٍ أَوْ تَسْرِيحٌ بِإِحْسَانٍ",
"سوال: نباہ نہ ہو تو طلاق کیسے دی جائے؟ جواب: پہلے صلح و ثالثی کی کوشش (النساء 4:35)، پھر طلاق سنت طریقے سے: طہر کی حالت میں ایک طلاق، پھر عدت گزارنا؛ عدت میں رجوع ممکن ہے۔ ایک ساتھ تین طلاق دینا گناہ ہے اور اس کے وقوع میں فقہاء کا اختلاف ہے — ایسی صورت میں فوراً مستند مفتی سے رجوع کریں، خود فیصلہ نہ کریں۔",
"Quran 2:229-230, 4:35, 65:1; Sahih Muslim 1471; Al-Hidayah, Kitab at-Talaq",
"Marriage 5: Divorce — Last Resort, Method and Iddah",
"Q: If reconciliation fails, how is divorce given? A: First arbitration (4:35), then the Sunnah method: one divorce in purity, then iddah during which return is possible. Giving three at once is sinful and its effect is disputed — consult a qualified mufti immediately, do not decide yourself.",
"결혼 5: 이혼 — 최후의 수단과 방법, 잇다",
"한국어 요약: 먼저 중재(4:35), 그다음 순나 방식의 이혼과 잇다가 필요합니다. 한 번에 세 번 주는 것은 죄이며 효력에 견해 차이가 있으니 무프티에게 즉시 문의하세요."
],
[
"نکاح 6: خلع — عورت کی طرف سے علیحدگی",
"فَإِنْ خِفْتُمْ أَلَّا يُقِيمَا حُدُودَ اللَّهِ فَلَا جُنَاحَ عَلَيْهِمَا فِيمَا افْتَدَتْ بِهِ",
"سوال: عورت نباہ نہ کر سکے تو؟ جواب: خلع کا راستہ ہے: ثابت بن قیس رضی اللہ عنہ کی بیوی کے واقعے میں آپ ﷺ نے باغ واپس لے کر علیحدگی کرائی۔ قرآن نے حدود اللہ قائم نہ رکھ سکنے کی صورت میں فدیے کی اجازت دی (البقرہ 2:229)۔ خلع عدالتی/مفتی کے ذریعے ہو تو محفوظ ہے۔",
"Quran 2:229; Sahih al-Bukhari 5273",
"Marriage 6: Khul' — Separation Sought by the Wife",
"Q: If the wife cannot continue? A: Khul' is the route: in the case of Thabit ibn Qays's wife, the Prophet ﷺ separated them upon return of the garden. The Quran permits ransom when Allah's limits cannot be kept (2:229). Do it through court/mufti for safety.",
"결혼 6: 쿨으 — 아내가 청하는 분리",
"한국어 요약: 아내가 계속할 수 없을 때 쿨으의 길이 있으며(2:229), 법원/무프티를 통하는 것이 안전합니다."
],
[
"نکاح 7: عدت کی مدت اور احکام",
"وَالْمُطَلَّقَاتُ يَتَرَبَّصْنَ بِأَنفُسِهِنَّ ثَلَاثَةَ قُرُوءٍ",
"سوال: طلاق یا وفات کے بعد عدت کتنی؟ جواب: طلاق یافتہ کی عدت تین حیض (البقرہ 2:228)، حاملہ کی عدت وضعِ حمل تک (الطلاق 65:4)، بیوہ کی عدت چار ماہ دس دن (2:234)۔ عدت میں نکاح نہیں ہو سکتا؛ رجعی طلاق میں عورت شوہر کے گھر رہے گی۔",
"Quran 2:228, 2:234, 65:4; Al-Hidayah, Bab al-Iddah",
"Marriage 7: Iddah Periods and Rulings",
"Q: How long is iddah after divorce or death? A: Divorced: three menstrual cycles (2:228); pregnant: until delivery (65:4); widow: four months and ten days (2:234). No marriage during iddah; in revocable divorce she remains in the husband's home.",
"결혼 7: 잇다 기간과 규정",
"한국어 요약: 이혼 시 세 번의 월경(2:228), 임신 시 출산까지(65:4), 과부는 4개월 10일(2:234)입니다. 잇다 중 결혼할 수 없습니다."
],
[
"نکاح 8: ایک سے زیادہ شادیاں اور عدل کی شرط",
"فَانكِحُوا مَا طَابَ لَكُم مِّنَ النِّسَاءِ مَثْنَىٰ وَثُلَاثَ وَرُبَاعَ",
"سوال: تعددِ ازواج کی شرط کیا ہے؟ جواب: قرآن نے چار تک اجازت عدل کی شرط کے ساتھ دی: «اگر عدل نہ کر سکو تو ایک ہی» (النساء 4:3)۔ نان و نفقہ، رہائش اور وقت میں برابری لازم ہے؛ ظلم کی صورت میں سخت وعید ہے۔ ملکی قانون کی پابندی بھی ضروری ہے۔",
"Quran 4:3, 4:129; Jami at-Tirmidhi 1141",
"Marriage 8: Polygyny and the Condition of Justice",
"Q: What conditions govern multiple marriages? A: The Quran permits up to four with justice: 'If you fear you cannot be just, then one' (4:3). Equality in maintenance, housing and time is required; injustice is severely warned against. Obey local law too.",
"결혼 8: 일부다처와 정의의 조건",
"한국어 요약: 꾸란은 정의를 조건으로 최대 넷까지 허용합니다. '공정할 수 없을까 두렵다면 한 명만'(4:3). 현지 법도 지켜야 합니다."
],
[
"نکاح 9: رضاعت (دودھ کے رشتے) سے حرمت",
"وَأُمَّهَاتُكُمُ اللَّاتِي أَرْضَعْنَكُمْ وَأَخَوَاتُكُم مِّنَ الرَّضَاعَةِ",
"سوال: رضاعی رشتے سے نکاح؟ جواب: رضاعی ماں اور رضاعی بہن سے نکاح حرام ہے (النساء 4:23)؛ آپ ﷺ نے فرمایا: «رضاعت سے وہی حرام ہوتا ہے جو نسب سے حرام ہوتا ہے»۔ رضاعت کی مقدار و مدت میں فقہاء کا اختلاف ہے، شبہ ہو تو نکاح سے پہلے مفتی سے تحقیق کریں۔",
"Quran 4:23; Sahih al-Bukhari 2646; Sahih Muslim 1447",
"Marriage 9: Prohibition by Breastfeeding (Rada'ah)",
"Q: Marriage to milk-relatives? A: Milk-mother and milk-sister are forbidden (4:23): 'Breastfeeding forbids what lineage forbids.' Scholars differ on amount/duration; if in doubt, verify with a mufti before marriage.",
"결혼 9: 수유로 인한 금지",
"한국어 요약: 젖어머니와 젖자매와의 결혼은 금지됩니다(4:23). 양과 기간에 견해 차이가 있으니 의심되면 결혼 전 무프티에게 확인하세요."
],
[
"نکاح 10: منگنی، نظر اور حدود",
"انْظُرْ إِلَيْهَا فَإِنَّهُ أَحْرَىٰ أَنْ يُؤْدَمَ بَيْنَكُمَا",
"سوال: منگنی کے بعد میل جول کی حد؟ جواب: منگنی نکاح نہیں، دونوں ایک دوسرے کے لیے نامحرم رہتے ہیں؛ تنہائی اور بے پردگی جائز نہیں۔ البتہ نکاح سے پہلے شرعی حدود میں دیکھنا سنت ہے: آپ ﷺ نے فرمایا: «اسے دیکھ لو، یہ محبت و موافقت کے لیے بہتر ہے»۔",
"Jami at-Tirmidhi 1087; Sunan an-Nasa'i 3235",
"Marriage 10: Engagement, Looking and Limits",
"Q: Limits after engagement? A: Engagement is not marriage; both remain non-mahram, so seclusion and unveiled mixing are not allowed. Looking before marriage within Shariah limits is Sunnah: 'Look at her, for that is more likely to create harmony.'",
"결혼 10: 약혼, 바라보기와 한계",
"한국어 요약: 약혼은 결혼이 아니므로 둘은 여전히 비마흐람입니다. 결혼 전 샤리아 한계 내에서의 바라보기는 순나입니다."
],
[
"نکاح 11: جہیز کا مطالبہ اور ولیمہ",
"أَوْلِمْ وَلَوْ بِشَاةٍ",
"سوال: لڑکی والوں سے جہیز کا مطالبہ؟ جواب: جہیز کا مطالبہ اور اس پر دباؤ ناجائز اور ظلم ہے؛ شریعت نے مالی ذمہ داری مرد پر رکھی ہے (مہر و نفقہ)۔ ولیمہ سنت ہے: آپ ﷺ نے فرمایا: «ولیمہ کرو خواہ ایک بکری ہی ہو» — سادگی سے، دکھاوے اور اسراف کے بغیر۔",
"Sahih al-Bukhari 5167; Sahih Muslim 1427; Quran 4:4",
"Marriage 11: Dowry Demands and Walimah",
"Q: Demanding dowry from the bride's family? A: Demanding and pressuring for dowry is unjust; Shariah places financial duty on the man (mahr and maintenance). Walimah is Sunnah: 'Give a walimah, even with one sheep' — simply, without show or waste.",
"결혼 11: 지참금 요구와 왈리마",
"한국어 요약: 신부 측에 지참금을 요구하는 것은 부당합니다. 왈리마는 순나이며 소박하게 해야 합니다."
],
[
"وراثت 1: ترکے کی تقسیم کی ترتیب",
"مِن بَعْدِ وَصِيَّةٍ يُوصَىٰ بِهَا أَوْ دَيْنٍ",
"سوال: وفات کے بعد مال کیسے تقسیم ہو؟ جواب: ترتیب یہ ہے: (1) تجہیز و تکفین، (2) قرض کی ادائیگی، (3) وصیت (زیادہ سے زیادہ ایک تہائی، غیر وارث کے لیے)، (4) پھر ورثاء میں شرعی حصے۔ قرآن بار بار «وصیت اور قرض کے بعد» فرماتا ہے (النساء 4:11)۔",
"Quran 4:11-12; Al-Hidayah, Kitab al-Fara'id",
"Inheritance 1: Order of Distributing the Estate",
"Q: How is property divided after death? A: Order: (1) funeral expenses, (2) debts, (3) bequest (max one-third, to non-heirs), (4) then fixed shares to heirs. The Quran repeatedly says 'after bequest and debt' (4:11).",
"상속 1: 유산 분배 순서",
"한국어 요약: 장례비, 빚 상환, 유언(최대 3분의 1), 그다음 상속인들의 몫 순서입니다(4:11)."
],
[
"وراثت 2: بیٹیوں اور بیٹوں کے حصے",
"لِلذَّكَرِ مِثْلُ حَظِّ الْأُنثَيَيْنِ",
"سوال: اولاد میں تقسیم کیسے ہو؟ جواب: بیٹے اور بیٹیاں ساتھ ہوں تو «مرد کو دو عورتوں کے برابر حصہ» (النساء 4:11) — اس کی حکمت مرد پر نفقے کی ذمہ داری ہے۔ اکیلی بیٹی کو نصف، دو یا زیادہ بیٹیوں کو دو تہائی ملتا ہے (جب بیٹا نہ ہو)۔",
"Quran 4:11",
"Inheritance 2: Shares of Sons and Daughters",
"Q: How do children share? A: With sons and daughters together, 'the male receives the share of two females' (4:11), linked to men's maintenance duty. A single daughter gets half; two or more daughters get two-thirds (when no son).",
"상속 2: 아들과 딸의 몫",
"한국어 요약: 아들과 딸이 함께면 남성이 여성 두 몫을 받습니다(4:11). 딸 혼자면 절반, 둘이상이면 3분의 2입니다."
],
[
"وراثت 3: ماں باپ کے حصے",
"وَلِأَبَوَيْهِ لِكُلِّ وَاحِدٍ مِّنْهُمَا السُّدُسُ",
"سوال: والدین کو کتنا ملتا ہے؟ جواب: میت کی اولاد ہو تو ماں اور باپ ہر ایک کو چھٹا حصہ (النساء 4:11)۔ اولاد نہ ہو اور والدین ہی وارث ہوں تو ماں کو تہائی، باقی باپ کو؛ بہن بھائی ہوں تو ماں کو چھٹا۔",
"Quran 4:11",
"Inheritance 3: Parents' Shares",
"Q: How much do parents receive? A: If the deceased has children, each parent gets one-sixth (4:11). Without children, mother gets one-third and father the rest; with siblings present, mother gets one-sixth.",
"상속 3: 부모의 몫",
"한국어 요약: 자녀가 있으면 부모 각각 6분의 1(4:11), 없으면 어머니 3분의 1, 나머지는 아버지 몫입니다."
],
[
"وراثت 4: شوہر اور بیوی کے حصے",
"وَلَكُمْ نِصْفُ مَا تَرَكَ أَزْوَاجُكُمْ",
"سوال: میاں بیوی کا حصہ؟ جواب: بیوی کی وفات پر شوہر کو اولاد نہ ہو تو نصف، اولاد ہو تو چوتھائی۔ شوہر کی وفات پر بیوی کو اولاد نہ ہو تو چوتھائی، اولاد ہو تو آٹھواں حصہ (النساء 4:12)۔ ایک سے زیادہ بیویاں ہوں تو یہی حصہ ان میں برابر تقسیم ہوگا۔",
"Quran 4:12",
"Inheritance 4: Spouses' Shares",
"Q: Spouses' shares? A: Husband: half if no children, quarter if children. Wife: quarter if no children, eighth if children (4:12). Multiple wives share that portion equally.",
"상속 4: 배우자의 몫",
"한국어 요약: 남편은 자녀 없으면 절반, 있으면 4분의 1; 아내는 없으면 4분의 1, 있으면 8분의 1입니다(4:12)."
],
[
"وراثت 5: وصیت کی حد — ایک تہائی",
"الثُّلُثُ، وَالثُّلُثُ كَثِيرٌ",
"سوال: کتنی وصیت کر سکتے ہیں؟ جواب: زیادہ سے زیادہ ایک تہائی مال کی، اور وارث کے حق میں وصیت دیگر ورثاء کی اجازت کے بغیر نافذ نہیں۔ حضرت سعد بن ابی وقاص رضی اللہ عنہ کو آپ ﷺ نے فرمایا: «تہائی، اور تہائی بھی زیادہ ہے؛ ورثاء کو مالدار چھوڑنا بہتر ہے»۔",
"Sahih al-Bukhari 2742; Sahih Muslim 1628",
"Inheritance 5: Limit of Bequest — One-Third",
"Q: How much can one bequeath? A: At most one-third, and a bequest to an heir needs other heirs' consent. The Prophet ﷺ told Sa'd: 'One-third, and one-third is much; leaving heirs wealthy is better.'",
"상속 5: 유언의 한계 — 3분의 1",
"한국어 요약: 최대 3분의 1까지 유언할 수 있고, 상속인에 대한 유언은 다른 상속인 동의가 필요합니다."
],
[
"وراثت 6: بیٹی کو وراثت سے محروم کرنا",
"لِلرِّجَالِ نَصِيبٌ مِّمَّا تَرَكَ الْوَالِدَانِ وَالْأَقْرَبُونَ وَلِلنِّسَاءِ نَصِيبٌ",
"سوال: «بیٹی کو جہیز دے دیا، اب وراثت نہیں» — درست ہے؟ جواب: نہیں؛ قرآن نے مردوں اور عورتوں دونوں کا حصہ مقرر کیا ہے، کم ہو یا زیادہ (النساء 4:7)۔ بیٹی کا حصہ روکنا ظلم اور گناہ ہے؛ جہیز وراثت کا بدل نہیں جب تک بالغ بیٹی خود خوشی سے معاف نہ کرے۔",
"Quran 4:7",
"Inheritance 6: Depriving Daughters of Inheritance",
"Q: 'She got dowry, so no inheritance' — correct? A: No; the Quran fixed shares for men and women, small or large (4:7). Withholding a daughter's share is injustice; dowry is no substitute unless the adult daughter freely waives it.",
"상속 6: 딸의 상속 박탈",
"한국어 요약: 꾸란은 남녀 모두의 몫을 정했습니다(4:7). 딸의 몫을 막는 것은 부당하며 지참금은 대체물이 아닙니다."
],
[
"وراثت 7: یتیم پوتے کی وراثت",
"يُوصِيكُمُ اللَّهُ فِي أَوْلَادِكُمْ",
"سوال: باپ کی زندگی میں بیٹا فوت ہو جائے تو پوتا؟ جواب: جمہور فقہاء کے نزدیک چچا موجود ہوں تو پوتا محروم ہوتا ہے (حجب)؛ بعض مسلم ممالک کے قانون میں «وصیتِ واجبہ» کے تحت پوتے کو حصہ دیا جاتا ہے۔ یہ اختلافی و قانونی مسئلہ ہے — اپنے ملک کے قانون اور مستند مفتی دونوں سے رجوع کریں، خود فیصلہ نہ کریں۔",
"Quran 4:11; Al-Hidayah, Kitab al-Fara'id (hajb); comparative family law",
"Inheritance 7: Orphaned Grandson's Inheritance",
"Q: If a son dies in his father's lifetime, what of the grandson? A: The majority hold uncles exclude the grandson (hajb); some Muslim countries grant him a share by obligatory bequest law. This is disputed and legal — consult both local law and a qualified mufti.",
"상속 7: 고아 손자의 상속",
"한국어 요약: 다수 학자는 삼촌이 있으면 손자가 제외된다고 보나, 일부 국가 법은 몫을 줍니다. 현지 법과 무프티 모두에게 문의하세요."
],
[
"وراثت 8: قرض اور مہر ترکے سے پہلے",
"فَهُوَ أَحَقُّ بِهِ مِنْ غَيْرِهِ",
"سوال: میت پر قرض یا بیوی کا مہر باقی ہو تو؟ جواب: وراثت سے پہلے قرض ادا ہوگا، بیوی کا باقی مہر بھی قرض ہی ہے اور ترکے سے ادا ہوگا۔ آپ ﷺ مقروض کی نمازِ جنازہ سے پہلے قرض کی ادائیگی کا انتظام پوچھتے تھے۔",
"Quran 4:11; Sahih al-Bukhari 2295",
"Inheritance 8: Debts and Mahr Before Inheritance",
"Q: If the deceased owed debts or unpaid mahr? A: Debts are paid before inheritance; unpaid mahr is a debt payable from the estate. The Prophet ﷺ would ask about debt settlement before praying over a debtor.",
"상속 8: 상속 전 빚과 마흐르",
"한국어 요약: 빚은 상속보다 먼저 갚아야 하며 미지급 마흐르도 빚입니다."
],
[
"وراثت 9: زندگی میں مال تقسیم کرنا (ہبہ)",
"اتَّقُوا اللَّهَ وَاعْدِلُوا بَيْنَ أَوْلَادِكُمْ",
"سوال: زندگی میں اولاد کو مال دینا؟ جواب: ہبہ جائز ہے مگر اولاد کے درمیان عدل لازم ہے؛ آپ ﷺ نے بشیر رضی اللہ عنہ کو ایک بیٹے کو خاص تحفہ دینے پر فرمایا: «اللہ سے ڈرو اور اولاد کے درمیان انصاف کرو» اور اس پر گواہ بننے سے انکار کیا۔ وراثت سے بچنے کی نیت سے نام نہاد تقسیم گناہ ہے۔",
"Sahih al-Bukhari 2587; Sahih Muslim 1623",
"Inheritance 9: Gifting Property in One's Lifetime",
"Q: Giving property to children while alive? A: Gifting is allowed but justice among children is required; the Prophet ﷺ told Bashir: 'Fear Allah and be just among your children,' refusing to witness favouritism. Sham distribution to evade inheritance is sinful.",
"상속 9: 생전 재산 증여",
"한국어 요약: 증여는 허용되나 자녀 간 공정함이 필요합니다. '알라를 두려워하고 자녀들 사이에서 공정하라.'"
],
[
"وراثت 10: مشترکہ خاندانی کاروبار اور جائیداد",
"وَلَا تَأْكُلُوا أَمْوَالَكُم بَيْنَكُم بِالْبَاطِلِ",
"سوال: والد کے کاروبار میں بیٹے کام کرتے رہے، وفات کے بعد؟ جواب: جو مال والد کا تھا وہ ترکے میں تقسیم ہوگا؛ بیٹوں کی محنت/سرمایہ الگ ثابت ہو تو وہ ان کا ہے۔ اسی لیے زندگی میں حساب، ملکیت اور شراکت تحریر میں واضح رکھنا چاہیے تاکہ ورثاء میں جھگڑا نہ ہو (البقرہ 2:188)۔",
"Quran 2:188; Fatawa Alamgiri, Kitab al-Fara'id",
"Inheritance 10: Joint Family Business and Property",
"Q: Sons worked in father's business; after his death? A: The father's property is divided as estate; sons' proven separate capital/effort is theirs. Hence accounts, ownership and partnership should be written clearly in life to prevent disputes (2:188).",
"상속 10: 공동 가족 사업과 재산",
"한국어 요약: 아버지 재산은 유산으로 나누고, 아들들의 별도 자본은 그들 것입니다. 생전에 기록을 명확히 해야 분쟁을 막습니다."
],
[
"وراثت 11: وراثت کے علم کی اہمیت اور تقسیم میں جلدی",
"تَعَلَّمُوا الْفَرَائِضَ وَعَلِّمُوهَا النَّاسَ",
"سوال: تقسیم میں تاخیر کرنا؟ جواب: تقسیم جلد اور شفاف کرنی چاہیے؛ تاخیر سے حقوق ضائع اور رشتے خراب ہوتے ہیں۔ آپ ﷺ نے فرمایا: «علمِ فرائض سیکھو اور لوگوں کو سکھاؤ»۔ حساب مستند عالم/ماہر سے کرا کر تحریری تقسیم نامہ بنائیں اور سب ورثاء کے دستخط لیں۔",
"Sunan Ibn Majah 2719; Jami at-Tirmidhi 2091",
"Inheritance 11: Importance of Fara'id and Prompt Division",
"Q: Delaying division? A: Divide promptly and transparently; delay destroys rights and relations. 'Learn the laws of inheritance and teach them.' Have the calculation done by a qualified scholar/expert, write a division deed and take all heirs' signatures.",
"상속 11: 상속법의 중요성과 신속한 분배",
"한국어 요약: 분배는 신속하고 투명하게 해야 합니다. '상속법을 배우고 가르치라.' 전문가 계산과 서면 분배서를 갖추세요."
]
]
);

/* ===== duasmauqa: 44 items ===== */
makeFolder("duasmauqa","دعائیں موقع کے حساب سے — مزید","🤲","سفر، بیماری، پریشانی اور رزق کی نئی دعائیں، عربی متن و حوالے کے ساتھ",
[
[
"سفر 1: سواری چلتے وقت — بسم اللہ مجراہا",
"بِسْمِ اللَّهِ مَجْرَاهَا وَمُرْسَاهَا ۚ إِنَّ رَبِّي لَغَفُورٌ رَّحِيمٌ",
"اللہ کے نام سے اس کا چلنا اور ٹھہرنا ہے، بے شک میرا رب بخشنے والا، رحم کرنے والا ہے۔ حضرت نوح علیہ السلام نے کشتی میں سوار ہوتے وقت یہ کہا (ہود 11:41)؛ گاڑی، جہاز یا کشتی کے سفر کی ابتدا میں پڑھیں۔",
"Quran 11:41",
"Travel 1: Setting Out — Bismillah Majraha",
"In Allah's name is its sailing and anchoring; my Lord is Forgiving, Merciful. Nuh said this boarding the ark (11:41); recite starting a car, plane or boat journey.",
"여행 1: 출발할 때 — 비스밀라 마즈라하",
"알라의 이름으로 운항하고 정박합니다. 누흐가 방주에 오를 때 한 말입니다(11:41)."
],
[
"سفر 2: اللہ ہمیں اپنے فضل سے دے گا",
"حَسْبُنَا اللَّهُ سَيُؤْتِينَا اللَّهُ مِن فَضْلِهِ وَرَسُولُهُ إِنَّا إِلَى اللَّهِ رَاغِبُونَ",
"اللہ ہمیں کافی ہے، اللہ ہمیں اپنے فضل سے دے گا اور اس کا رسول بھی، ہم اللہ ہی کی طرف راغب ہیں (التوبہ 9:59)۔ سفر و رزق میں توکل اور قناعت کی دعا۔",
"Quran 9:59",
"Travel 2: Allah Will Give Us of His Bounty",
"Allah suffices us; Allah will give us of His bounty, and His Messenger; to Allah we turn in hope (9:59). A dua of trust and contentment in travel and provision.",
"여행 2: 알라께서 은혜로 주실 것입니다",
"알라께서 우리에게 충분하시며 은혜로 주실 것입니다(9:59)."
],
[
"سفر 3: مسافر کو رخصت کرتے وقت کی دعا",
"زَوَّدَكَ اللَّهُ التَّقْوَى، وَغَفَرَ ذَنْبَكَ، وَيَسَّرَ لَكَ الْخَيْرَ حَيْثُ مَا كُنْتَ",
"اللہ تمہیں تقویٰ کا توشہ دے، تمہارا گناہ معاف کرے اور تم جہاں بھی ہو تمہارے لیے خیر آسان کرے۔ کسی کو سفر پر رخصت کرتے وقت یہ دعا دیں۔",
"Jami at-Tirmidhi 3444 (hasan)",
"Travel 3: Dua When Bidding a Traveller Farewell",
"May Allah provide you with taqwa, forgive your sin, and make good easy for you wherever you are. Say this when bidding a traveller farewell.",
"여행 3: 여행자를 배웅할 때의 기도",
"알라께서 당신에게 타크와를 주시고 죄를 용서하시며 어디에 있든 선을 쉽게 해주시기를 바랍니다."
],
[
"سفر 4: سفر میں صبح کی دعا",
"سَمِعَ سَامِعٌ بِحَمْدِ اللَّهِ وَحُسْنِ بَلَائِهِ عَلَيْنَا، رَبَّنَا صَاحِبْنَا وَأَفْضِلْ عَلَيْنَا، عَائِذًا بِاللَّهِ مِنَ النَّارِ",
"سننے والے نے اللہ کی حمد اور ہم پر اس کے اچھے احسان کو سن لیا۔ اے ہمارے رب! ہمارے ساتھ رہ اور ہم پر فضل فرما، میں آگ سے اللہ کی پناہ مانگتا ہوں۔ آپ ﷺ سفر میں صبح کے وقت یہ فرماتے تھے۔",
"Sahih Muslim 2718",
"Travel 4: Morning Dua While Travelling",
"A hearer has heard Allah's praise and His good favour upon us. Our Lord, accompany us and favour us; I seek Allah's refuge from the Fire. The Prophet ﷺ said this in the morning while travelling.",
"여행 4: 여행 중 아침 기도",
"듣는 자가 알라의 찬미와 우리에게 베푸신 은혜를 들었습니다. 주여, 우리와 함께하시고 은혜를 베푸소서."
],
[
"سفر 5: گمراہ ہونے اور گمراہ کرنے سے پناہ",
"اَللّٰهُمَّ إِنِّي أَعُوذُ بِكَ أَنْ أَضِلَّ أَوْ أُضَلَّ، أَوْ أَزِلَّ أَوْ أُزَلَّ، أَوْ أَظْلِمَ أَوْ أُظْلَمَ، أَوْ أَجْهَلَ أَوْ يُجْهَلَ عَلَيَّ",
"اے اللہ! میں اس سے تیری پناہ مانگتا ہوں کہ گمراہ ہوں یا گمراہ کیا جاؤں، پھسلوں یا پھسلایا جاؤں، ظلم کروں یا مجھ پر ظلم ہو، جہالت کروں یا میرے ساتھ جہالت کی جائے۔ گھر سے نکلتے وقت کی دعا ہے۔",
"Sunan Abi Dawud 5094; Jami at-Tirmidhi 3427",
"Travel 5: Refuge from Going Astray",
"O Allah, I seek refuge in You from going astray or being led astray, slipping or being made to slip, wronging or being wronged, acting ignorantly or being treated ignorantly. Said when leaving home.",
"여행 5: 길을 잃음으로부터 피난",
"오 알라여, 제가 길을 잃거나 잃게 되거나, 미끄러지거나, 부정을 행하거나 당하거나, 무지하게 행하거나 대우받는 것으로부터 피난을 구합니다."
],
[
"سفر 6: نئی جگہ اترتے وقت برکت کی دعا",
"رَبِّ أَنْزِلْنِي مُنْزَلًا مُّبَارَكًا وَأَنتَ خَيْرُ الْمُنزِلِينَ",
"اے میرے رب! مجھے برکت والی جگہ اتار، تو ہی بہترین اتارنے والا ہے۔ حضرت نوح علیہ السلام کی دعا (المؤمنون 23:29)؛ نئی جگہ، نئے شہر یا نئے گھر میں اترتے وقت پڑھیں۔",
"Quran 23:29",
"Travel 6: Blessed Landing Place",
"My Lord, land me in a blessed landing place; You are the best of those who bring to land. The dua of Nuh (23:29); recite on arriving in a new place, city or home.",
"여행 6: 축복받은 착륙지",
"주여, 저를 축복받은 곳에 내리게 하소서. 당신은 가장 좋게 내리게 하시는 분입니다(23:29)."
],
[
"سفر 7: سچائی کے ساتھ داخلہ اور خروج",
"رَبِّ أَدْخِلْنِي مُدْخَلَ صِدْقٍ وَأَخْرِجْنِي مُخْرَجَ صِدْقٍ وَاجْعَل لِّي مِن لَّدُنكَ سُلْطَانًا نَّصِيرًا",
"اے میرے رب! مجھے سچائی کے ساتھ داخل کر اور سچائی کے ساتھ نکال، اور اپنے پاس سے میرے لیے مددگار قوت عطا فرما۔ ہجرت کے موقع پر نازل ہونے والی دعا (الاسراء 17:80)؛ سفر اور نئے کام کی ابتدا میں پڑھیں۔",
"Quran 17:80",
"Travel 7: Entry and Exit in Truth",
"My Lord, cause me to enter in truth and exit in truth, and grant me from Yourself a supporting authority. Revealed around the Hijrah (17:80); recite for travel and new beginnings.",
"여행 7: 진실한 입장과 퇴장",
"주여, 저를 진실하게 들어가고 진실하게 나오게 하시고 당신으로부터 돕는 권능을 주소서(17:80)."
],
[
"سفر 8: برے پڑوسی اور گھریلو پریشانی سے پناہ",
"اَللّٰهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ جَارِ السُّوءِ، وَمِنْ زَوْجٍ تُشَيِّبُنِي قَبْلَ الْمَشِيبِ، وَمِنْ وَلَدٍ يَكُونُ عَلَيَّ رَبًّا، وَمِنْ مَالٍ يَكُونُ عَلَيَّ عَذَابًا، وَمِنْ خَلِيلٍ مَاكِرٍ",
"اے اللہ! میں برے پڑوسی، بڑھاپے سے پہلے بوڑھا کر دینے والے شریکِ حیات، آقا بن جانے والی اولاد، عذاب بن جانے والے مال اور دھوکے باز دوست سے تیری پناہ مانگتا ہوں۔ نئی جگہ اور نئے ماحول میں حفاظت کی دعا۔",
"At-Tabarani, Al-Mu'jam al-Awsat; Al-Bukhari, Al-Adab al-Mufrad",
"Travel 8: Refuge from Bad Neighbour and Domestic Distress",
"O Allah, I seek refuge in You from a bad neighbour, a spouse who ages me before old age, a child who becomes a master over me, wealth that becomes torment, and a deceitful friend. For protection in a new place.",
"여행 8: 나쁜 이웃과 가정 고민으로부터 피난",
"오 알라여, 나쁜 이웃과 괴로움이 되는 재산, 속이는 친구로부터 피난을 구합니다."
],
[
"سفر 9: صبر اور ثابت قدمی کی دعا",
"رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا وَثَبِّتْ أَقْدَامَنَا وَانصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ",
"اے ہمارے رب! ہم پر صبر انڈیل دے، ہمارے قدم جما دے اور کافر قوم پر ہماری مدد فرما۔ حضرت طالوت کے ساتھیوں کی دعا (البقرہ 2:250)؛ سفر اور مشکل مقابلے میں ثابت قدمی کے لیے پڑھیں۔",
"Quran 2:250",
"Travel 9: Dua for Patience and Firm Feet",
"Our Lord, pour patience upon us, make our feet firm and help us against the disbelieving people. The dua of Talut's companions (2:250); for steadfastness in travel and trials.",
"여행 9: 인내와 굳건한 발을 위한 기도",
"주여, 인내를 부어주시고 발을 굳건히 하시며 도와주소서(2:250)."
],
[
"سفر 10: شیطان اور نقصان دہ چیزوں سے حفاظت",
"أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّةِ مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ وَمِنْ كُلِّ عَيْنٍ لَامَّةٍ",
"میں اللہ کے مکمل کلمات کی پناہ مانگتا ہوں ہر شیطان، زہریلے جانور اور نظرِ بد سے۔ آپ ﷺ حضرت حسن و حسین رضی اللہ عنہما کو اس دعا سے دم کرتے تھے؛ بچوں اور مسافروں کی حفاظت کے لیے پڑھیں۔",
"Sahih al-Bukhari 3371",
"Travel 10: Protection from Shaytan and Harm",
"I seek refuge in Allah's perfect words from every devil, poisonous creature and evil eye. The Prophet ﷺ used it for Hasan and Husayn; recite for children and travellers.",
"여행 10: 샤이탄과 해악으로부터 보호",
"알라의 완전한 말씀으로 모든 악마와 독성 생물, 악한 눈으로부터 피난을 구합니다."
],
[
"سفر 11: نامِ اعظم کے وسیلے سے دعا",
"اَللّٰهُمَّ إِنِّي أَسْأَلُكَ بِأَنَّ لَكَ الْحَمْدَ، لَا إِلَٰهَ إِلَّا أَنْتَ، الْمَنَّانُ، بَدِيعُ السَّمَاوَاتِ وَالْأَرْضِ، يَا ذَا الْجَلَالِ وَالْإِكْرَامِ، يَا حَيُّ يَا قَيُّومُ",
"اے اللہ! میں تجھ سے اس وسیلے سے مانگتا ہوں کہ تمام حمد تیرے لیے ہے، تیرے سوا کوئی معبود نہیں، تو بہت احسان کرنے والا، آسمانوں اور زمین کا موجد ہے، اے جلال و اکرام والے، اے زندہ، اے قائم رکھنے والے۔ آپ ﷺ نے فرمایا اس نے اللہ کے اس نام سے دعا کی جس سے مانگا جائے تو عطا ہوتا ہے۔",
"Sunan Abi Dawud 1495; Jami at-Tirmidhi 3544",
"Travel 11: Dua by Allah's Greatest Name",
"O Allah, I ask You by virtue of all praise being Yours, none worthy of worship but You, the Bestower, Originator of heavens and earth, O Possessor of Majesty and Honour, O Ever-Living, O Sustainer. The Prophet ﷺ said he called by the Name by which requests are granted.",
"여행 11: 알라의 가장 위대한 이름으로 기도",
"오 알라여, 모든 찬미가 당신께 속하고 당신 외에 숭배받을 분이 없으며, 은혜를 베푸시고 하늘과 땅의 창시자이신 당신께 구합니다."
],
[
"بیماری 1: دم کی دعا — بسم اللہ ارقیک",
"بِسْمِ اللَّهِ أَرْقِيكَ، مِنْ كُلِّ شَيْءٍ يُؤْذِيكَ، مِنْ شَرِّ كُلِّ نَفْسٍ أَوْ عَيْنِ حَاسِدٍ، اللَّهُ يَشْفِيكَ، بِسْمِ اللَّهِ أَرْقِيكَ",
"اللہ کے نام سے میں تمہیں دم کرتا ہوں، ہر اس چیز سے جو تمہیں تکلیف دے، ہر نفس اور حسد کرنے والی آنکھ کے شر سے؛ اللہ تمہیں شفا دے، اللہ کے نام سے دم کرتا ہوں۔ حضرت جبرائیل علیہ السلام نے آپ ﷺ کو اس دعا سے دم کیا تھا۔",
"Sahih Muslim 2186",
"Illness 1: Ruqyah — Bismillah Arqik",
"In Allah's name I perform ruqyah for you, from everything harming you, from every soul and envious eye; may Allah heal you. Jibril performed ruqyah on the Prophet ﷺ with these words.",
"질병 1: 루키야 — 비스밀라 아르킥",
"알라의 이름으로 당신을 위해 루키야를 행합니다. 해치는 모든 것과 질투하는 눈으로부터, 알라께서 치유해 주시기를 바랍니다."
],
[
"بیماری 2: بیمار کے لیے شفا کی دعا",
"اَللّٰهُمَّ اشْفِ عَبْدَكَ يَنْكَأْ لَكَ عَدُوًّا أَوْ يَمْشِي لَكَ إِلَى صَلَاةٍ",
"اے اللہ! اپنے بندے کو شفا دے، وہ تیرے لیے دشمن کو زخمی کرے گا یا تیری طرف نماز کے لیے چل کر آئے گا۔ بیمار کی عیادت کے وقت یہ دعا پڑھیں۔",
"Sunan Abi Dawud 3107",
"Illness 2: Dua for the Sick Person",
"O Allah, heal Your servant, that he may wound an enemy for You or walk to prayer for You. Recite when visiting the sick.",
"질병 2: 환자를 위한 기도",
"오 알라여, 당신의 종을 치유하소서. 그가 당신을 위해 적을 상하게 하거나 예배로 걸어갈 것입니다."
],
[
"بیماری 3: پریشانی میں لا الہ الا اللہ العظیم الحلیم",
"لَا إِلَٰهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَٰهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لَا إِلَٰهَ إِلَّا اللَّهُ رَبُّ السَّمَاوَاتِ وَرَبُّ الْأَرْضِ وَرَبُّ الْعَرْشِ الْكَرِيمِ",
"اللہ کے سوا کوئی معبود نہیں، وہ عظیم و بردبار ہے؛ اللہ کے سوا کوئی معبود نہیں، عرشِ عظیم کا رب؛ اللہ کے سوا کوئی معبود نہیں، آسمانوں، زمین اور عرشِ کریم کا رب۔ آپ ﷺ مصیبت کے وقت یہ دعا پڑھتے تھے۔",
"Sahih al-Bukhari 6346; Sahih Muslim 2730",
"Illness 3: In Distress — La ilaha illallah al-Azim al-Halim",
"None is worthy of worship but Allah, the Magnificent, the Forbearing; none but Allah, Lord of the Mighty Throne; none but Allah, Lord of heavens, earth and the Noble Throne. The Prophet ﷺ said this in distress.",
"질병 3: 고통 속에서 — 라 일라하 일랄라",
"위대하고 관대하신 알라 외에 숭배받을 분이 없습니다. 위대한 옥좌의 주님, 하늘과 땅의 주님이십니다."
],
[
"بیماری 4: بخار کی دعا",
"بِسْمِ اللَّهِ الْكَبِيرِ، أَعُوذُ بِاللَّهِ الْعَظِيمِ مِنْ شَرِّ كُلِّ عِرْقٍ نَعَّارٍ، وَمِنْ شَرِّ حَرِّ النَّارِ",
"اللہِ کبیر کے نام سے، میں اللہِ عظیم کی پناہ مانگتا ہوں ہر ابلتی رگ کے شر سے اور آگ کی گرمی کے شر سے۔ بخار کے لیے آپ ﷺ نے یہ دعا سکھائی۔",
"Jami at-Tirmidhi 2075",
"Illness 4: Dua for Fever",
"In the name of Allah the Most Great, I seek refuge in Allah the Magnificent from the evil of every throbbing vein and from the heat of the Fire. Taught by the Prophet ﷺ for fever.",
"질병 4: 열을 위한 기도",
"가장 위대하신 알라의 이름으로, 뛰는 모든 혈관의 해악과 불의 열기로부터 위대하신 알라께 피난을 구합니다."
],
[
"بیماری 5: حضرت ایوب علیہ السلام کی دوسری دعا",
"أَنِّي مَسَّنِيَ الشَّيْطَانُ بِنُصْبٍ وَعَذَابٍ",
"(اے میرے رب!) شیطان نے مجھے تکلیف اور عذاب میں مبتلا کر دیا ہے۔ حضرت ایوب علیہ السلام کی دعا (ص 38:41)؛ اللہ نے قبول فرمائی اور شفا عطا کی۔ بیماری و آزمائش میں صبر کے ساتھ پڑھیں۔",
"Quran 38:41-44",
"Illness 5: Ayyub's Second Dua",
"(My Lord,) Satan has afflicted me with hardship and torment. The dua of Ayyub (38:41), which Allah answered with healing. Recite with patience in illness and trial.",
"질병 5: 아유브의 두 번째 기도",
"주여, 사탄이 저를 고난과 고통으로 괴롭혔습니다(38:41). 알라께서 치유로 응답하셨습니다."
],
[
"بیماری 6: حضرت سعد رضی اللہ عنہ کے لیے شفا کی دعا",
"اَللّٰهُمَّ اشْفِ سَعْدًا، اَللّٰهُمَّ اشْفِ سَعْدًا، اَللّٰهُمَّ اشْفِ سَعْدًا",
"اے اللہ! سعد کو شفا دے، اے اللہ! سعد کو شفا دے، اے اللہ! سعد کو شفا دے۔ آپ ﷺ نے بیمار حضرت سعد بن ابی وقاص رضی اللہ عنہ کے لیے تین مرتبہ یہ دعا فرمائی؛ بیمار کا نام لے کر اسی طرح دعا کی جا سکتی ہے۔",
"Sahih al-Bukhari 5659; Sahih Muslim 1628",
"Illness 6: Dua for Sa'd's Healing",
"O Allah, heal Sa'd; O Allah, heal Sa'd; O Allah, heal Sa'd. The Prophet ﷺ prayed thus three times for the ill Sa'd ibn Abi Waqqas; one may pray likewise naming the patient.",
"질병 6: 사드의 치유를 위한 기도",
"오 알라여, 사드를 치유하소서(세 번). 환자 이름을 넣어 같은 방식으로 기도할 수 있습니다."
],
[
"بیماری 7: دین میں مصیبت نہ آئے",
"اَللّٰهُمَّ لَا تَجْعَلْ مُصِيبَتَنَا فِي دِينِنَا، وَلَا تَجْعَلِ الدُّنْيَا أَكْبَرَ هَمِّنَا وَلَا مَبْلَغَ عِلْمِنَا",
"اے اللہ! ہماری مصیبت ہمارے دین میں نہ بنا، اور دنیا کو ہماری سب سے بڑی فکر اور علم کی انتہا نہ بنا۔ بیماری و مصیبت میں اصل حفاظت ایمان کی مانگیں۔",
"Jami at-Tirmidhi 3502 (hasan)",
"Illness 7: Let Calamity Not Strike Our Religion",
"O Allah, do not make our calamity in our religion, and do not make this world our greatest concern or the limit of our knowledge. In illness and calamity, ask chiefly for protection of faith.",
"질병 7: 재난이 종교에 닿지 않기를",
"오 알라여, 우리의 재난을 종교에 두지 마시고 현세를 가장 큰 근심으로 만들지 마소서."
],
[
"بیماری 8: بڑھاپے کی کمزوری اور فتنوں سے پناہ",
"اَللّٰهُمَّ إِنِّي أَعُوذُ بِكَ أَنْ أُرَدَّ إِلَى أَرْذَلِ الْعُمُرِ، وَأَعُوذُ بِكَ مِنْ فِتْنَةِ الدُّنْيَا، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ",
"اے اللہ! میں اس سے تیری پناہ مانگتا ہوں کہ نکمی عمر کی طرف لوٹایا جاؤں، دنیا کے فتنے سے اور قبر کے عذاب سے بھی تیری پناہ مانگتا ہوں۔",
"Sahih al-Bukhari 6370",
"Illness 8: Refuge from Feeble Old Age and Trials",
"O Allah, I seek refuge in You from being returned to the feeblest age, from the trial of this world, and from punishment of the grave.",
"질병 8: 쇠약한 노년과 시련으로부터 피난",
"오 알라여, 쇠약한 나이로 돌아가는 것과 현세의 시련, 무덤의 벌로부터 피난을 구합니다."
],
[
"بیماری 9: درد کی جگہ ہاتھ رکھ کر دعا",
"بِسْمِ اللَّهِ، أَعُوذُ بِعِزَّةِ اللَّهِ وَقُدْرَتِهِ مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ",
"اللہ کے نام سے، میں اللہ کی عزت اور قدرت کی پناہ مانگتا ہوں اس تکلیف کے شر سے جو میں محسوس کرتا ہوں اور جس سے ڈرتا ہوں۔ درد کی جگہ ہاتھ رکھ کر تین مرتبہ بسم اللہ اور سات مرتبہ یہ دعا پڑھیں، جیسا آپ ﷺ نے سکھایا۔",
"Sahih Muslim 2202",
"Illness 9: Dua Placing Hand on Pain",
"In Allah's name; I seek refuge in Allah's might and power from the evil of what I feel and fear. Place hand on the pain, say Bismillah three times and this seven times, as taught by the Prophet ﷺ.",
"질병 9: 아픈 곳에 손을 얹고 기도",
"알라의 위엄과 능력으로 제가 느끼고 두려워하는 해악으로부터 피난을 구합니다."
],
[
"بیماری 10: یا حنان یا منان",
"يَا حَنَّانُ يَا مَنَّانُ، يَا بَدِيعَ السَّمَاوَاتِ وَالْأَرْضِ، يَا ذَا الْجَلَالِ وَالْإِكْرَامِ",
"اے بہت شفقت کرنے والے، اے بہت احسان کرنے والے، اے آسمانوں اور زمین کے موجد، اے جلال و اکرام والے! ان اسماء کے وسیلے سے شفا و رحمت مانگیں۔",
"Musnad Ahmad; Sunan an-Nasa'i 1300",
"Illness 10: Ya Hannan, Ya Mannan",
"O Most Compassionate, O Most Bestowing, O Originator of heavens and earth, O Possessor of Majesty and Honour! Ask healing and mercy by these names.",
"질병 10: 야 한난, 야 만난",
"가장 자비로우시고 은혜를 베푸시며 하늘과 땅의 창시자이신 분이여, 치유와 자비를 구합니다."
],
[
"بیماری 11: اسمِ اعظم سے شفا کی طلب",
"اَللّٰهُمَّ إِنِّي أَسْأَلُكَ بِاسْمِكَ الْأَعْظَمِ الَّذِي إِذَا دُعِيتَ بِهِ أَجَبْتَ، وَإِذَا سُئِلْتَ بِهِ أَعْطَيْتَ",
"اے اللہ! میں تجھ سے تیرے اسمِ اعظم کے وسیلے سے مانگتا ہوں جس سے دعا کی جائے تو تو قبول کرتا ہے اور مانگا جائے تو عطا کرتا ہے۔ آپ ﷺ نے اس دعا کرنے والے کے بارے میں فرمایا کہ اس نے اسمِ اعظم سے دعا کی۔",
"Sunan Abi Dawud 1493; Jami at-Tirmidhi 3475",
"Illness 11: Asking by the Greatest Name",
"O Allah, I ask You by Your Greatest Name, by which when You are called You answer and when asked You give. The Prophet ﷺ said such a caller had invoked the Greatest Name.",
"질병 11: 가장 위대한 이름으로 구하기",
"오 알라여, 부르면 응답하시고 구하면 주시는 당신의 가장 위대한 이름으로 구합니다."
],
[
"پریشانی 1: گناہوں اور زیادتی کی معافی، قدم جمانا",
"رَبَّنَا اغْفِرْ لَنَا ذُنُوبَنَا وَإِسْرَافَنَا فِي أَمْرِنَا وَثَبِّتْ أَقْدَامَنَا وَانصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ",
"اے ہمارے رب! ہمارے گناہ اور ہمارے معاملے میں ہماری زیادتی معاف فرما، ہمارے قدم جما دے اور کافر قوم پر ہماری مدد فرما۔ اللہ والوں کی دعا (آل عمران 3:147)۔",
"Quran 3:147",
"Distress 1: Forgiveness and Firm Feet",
"Our Lord, forgive our sins and our excess in our affair, make our feet firm and help us against the disbelieving people. Dua of the godly (3:147).",
"고민 1: 용서와 굳건한 발",
"주여, 죄와 지나침을 용서하시고 발을 굳건히 하시며 도와주소서(3:147)."
],
[
"پریشانی 2: اپنا معاملہ اللہ کے سپرد کرنا",
"اَللّٰهُمَّ أَسْلَمْتُ نَفْسِي إِلَيْكَ، وَفَوَّضْتُ أَمْرِي إِلَيْكَ، وَأَلْجَأْتُ ظَهْرِي إِلَيْكَ، رَغْبَةً وَرَهْبَةً إِلَيْكَ، لَا مَلْجَأَ وَلَا مَنْجَا مِنْكَ إِلَّا إِلَيْكَ",
"اے اللہ! میں نے اپنا نفس تیرے سپرد کیا، اپنا معاملہ تیرے حوالے کیا اور اپنی پشت تیری طرف لگائی، تیری طرف رغبت اور خوف کے ساتھ؛ تیرے سوا کوئی پناہ اور نجات کی جگہ نہیں۔ پریشانی میں توکل کی جامع دعا۔",
"Sahih al-Bukhari 6311; Sahih Muslim 2710",
"Distress 2: Entrusting One's Affair to Allah",
"O Allah, I submit myself to You, entrust my affair to You and lean my back on You, in hope and fear of You; there is no refuge or escape from You except to You. A comprehensive dua of trust in distress.",
"고민 2: 일을 알라께 맡기기",
"오 알라여, 제 자신을 당신께 맡기고 일을 의탁하며 당신께 기대니, 당신 외에 피난처가 없습니다."
],
[
"پریشانی 3: آگ، قبر اور زندگی موت کے فتنے سے پناہ",
"اَللّٰهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ النَّارِ، وَمِنْ عَذَابِ الْقَبْرِ، وَمِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ، وَمِنْ شَرِّ فِتْنَةِ الْمَسِيحِ الدَّجَّالِ",
"اے اللہ! میں آگ کے عذاب، قبر کے عذاب، زندگی و موت کے فتنے اور مسیح دجال کے فتنے کے شر سے تیری پناہ مانگتا ہوں۔ نماز کے آخری تشہد میں پڑھنے کی دعا۔",
"Sahih Muslim 588; Sahih al-Bukhari 1377",
"Distress 3: Refuge from Fire, Grave and Trials",
"O Allah, I seek refuge in You from punishment of the Fire, punishment of the grave, trial of life and death, and evil trial of al-Masih ad-Dajjal. Recited in the final tashahhud.",
"고민 3: 불·무덤·시련으로부터 피난",
"오 알라여, 불의 벌과 무덤의 벌, 삶과 죽음의 시련, 다잘의 시련으로부터 피난을 구합니다."
],
[
"پریشانی 4: سلامت دل اور سچی زبان",
"اَللّٰهُمَّ إِنِّي أَسْأَلُكَ قَلْبًا سَلِيمًا، وَلِسَانًا صَادِقًا، وَأَسْأَلُكَ مِنْ خَيْرِ مَا تَعْلَمُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا تَعْلَمُ، وَأَسْتَغْفِرُكَ لِمَا تَعْلَمُ",
"اے اللہ! میں تجھ سے سلامت دل، سچی زبان مانگتا ہوں، اور اس خیر میں سے مانگتا ہوں جو تو جانتا ہے، اور اس شر سے پناہ مانگتا ہوں جو تو جانتا ہے، اور جو تو جانتا ہے اس پر مغفرت مانگتا ہوں۔",
"Jami at-Tirmidhi 3407; Musnad Ahmad",
"Distress 4: Sound Heart and Truthful Tongue",
"O Allah, I ask You for a sound heart and truthful tongue; I ask You of the good You know, seek refuge from the evil You know, and seek forgiveness for what You know.",
"고민 4: 건전한 마음과 진실한 혀",
"오 알라여, 건전한 마음과 진실한 혀를 구하며, 당신이 아시는 선을 구하고 악으로부터 피난을 구합니다."
],
[
"پریشانی 5: نفس کے شر سے پناہ",
"اَللّٰهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي، وَمِنْ شَرِّ كُلِّ دَابَّةٍ أَنْتَ آخِذٌ بِنَاصِيَتِهَا",
"اے اللہ! میں اپنے نفس کے شر سے اور ہر اس جاندار کے شر سے تیری پناہ مانگتا ہوں جس کی پیشانی تیرے قبضے میں ہے۔",
"Jami at-Tirmidhi 3529 (hasan)",
"Distress 5: Refuge from Evil of One's Self",
"O Allah, I seek refuge in You from the evil of myself and from the evil of every creature whose forelock You hold.",
"고민 5: 자기 자신의 악으로부터 피난",
"오 알라여, 제 자신의 악과 당신이 앞머리를 잡고 계신 모든 생물의 악으로부터 피난을 구합니다."
],
[
"پریشانی 6: شرک سے پناہ اور مغفرت",
"اَللّٰهُمَّ إِنِّي أَعُوذُ بِكَ أَنْ أُشْرِكَ بِكَ وَأَنَا أَعْلَمُ، وَأَسْتَغْفِرُكَ لِمَا لَا أَعْلَمُ",
"اے اللہ! میں اس سے تیری پناہ مانگتا ہوں کہ جانتے بوجھتے تیرے ساتھ شرک کروں، اور جو میں نہیں جانتا اس پر تجھ سے مغفرت مانگتا ہوں۔",
"Musnad Ahmad; Al-Bukhari, Al-Adab al-Mufrad 716",
"Distress 6: Refuge from Shirk and Seeking Forgiveness",
"O Allah, I seek refuge in You from associating partners with You knowingly, and I seek Your forgiveness for what I do not know.",
"고민 6: 시르크로부터 피난과 용서 구하기",
"오 알라여, 알면서 당신께 동등한 것을 두는 것으로부터 피난을 구하고 모르는 것에 대해 용서를 구합니다."
],
[
"پریشانی 7: سیر نہ ہونے والے نفس سے پناہ",
"اَللّٰهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ نَفْسٍ لَا تَشْبَعُ، وَمِنْ قَلْبٍ لَا يَخْشَعُ، وَمِنْ عِلْمٍ لَا يَنْفَعُ، وَمِنْ دَعْوَةٍ لَا يُسْتَجَابُ لَهَا",
"اے اللہ! میں سیر نہ ہونے والے نفس، نہ ڈرنے والے دل، نفع نہ دینے والے علم اور قبول نہ ہونے والی دعا سے تیری پناہ مانگتا ہوں۔",
"Sahih Muslim 2722",
"Distress 7: Refuge from an Insatiable Self",
"O Allah, I seek refuge in You from a self that is never satisfied, a heart that does not humble itself, knowledge that does not benefit, and a supplication not answered.",
"고민 7: 만족하지 않는 자아로부터 피난",
"오 알라여, 만족하지 않는 자아와 겸손하지 않는 마음, 유익하지 않은 지식, 응답받지 못하는 기도로부터 피난을 구합니다."
],
[
"پریشانی 8: رحمت کے اسباب کی طلب",
"اَللّٰهُمَّ إِنِّي أَسْأَلُكَ مُوجِبَاتِ رَحْمَتِكَ، وَعَزَائِمَ مَغْفِرَتِكَ، وَالسَّلَامَةَ مِنْ كُلِّ إِثْمٍ، وَالْغَنِيمَةَ مِنْ كُلِّ بِرٍّ، وَالْفَوْزَ بِالْجَنَّةِ، وَالنَّجَاةَ مِنَ النَّارِ",
"اے اللہ! میں تجھ سے تیری رحمت کے اسباب، تیری مغفرت کے پختہ ذرائع، ہر گناہ سے سلامتی، ہر نیکی کا حصہ، جنت کی کامیابی اور آگ سے نجات مانگتا ہوں۔",
"Al-Hakim, Al-Mustadrak (salat al-hajah narration)",
"Distress 8: Asking for Causes of Mercy",
"O Allah, I ask You for the causes of Your mercy, the means of Your forgiveness, safety from every sin, share of every righteousness, success with Paradise and salvation from the Fire.",
"고민 8: 자비의 원인을 구하기",
"오 알라여, 당신의 자비의 원인과 용서의 수단, 모든 죄로부터의 안전, 천국의 성공과 불로부터의 구원을 구합니다."
],
[
"پریشانی 9: اللہِ احد و صمد کے وسیلے سے دعا",
"اَللّٰهُمَّ إِنِّي أَسْأَلُكَ بِأَنَّكَ أَنْتَ اللَّهُ لَا إِلَٰهَ إِلَّا أَنْتَ، الْأَحَدُ الصَّمَدُ، الَّذِي لَمْ يَلِدْ وَلَمْ يُولَدْ، وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ",
"اے اللہ! میں تجھ سے اس وسیلے سے مانگتا ہوں کہ تو ہی اللہ ہے، تیرے سوا کوئی معبود نہیں، اکیلا، بے نیاز، نہ اس نے جنا نہ وہ جنا گیا، نہ کوئی اس کا ہمسر ہے۔ آپ ﷺ نے فرمایا اس نے اسمِ اعظم سے دعا کی۔",
"Sunan Abi Dawud 1493; Jami at-Tirmidhi 3475",
"Distress 9: Dua by Allah, the One, the Eternal",
"O Allah, I ask You by virtue of You being Allah, none worthy of worship but You, the One, the Eternal, who neither begets nor is begotten, and none is like Him. The Prophet ﷺ said he invoked the Greatest Name.",
"고민 9: 유일하시고 영원하신 알라로 기도",
"당신은 알라, 유일하시고 영원하시며 낳지도 낳아지지도 않으신 분이십니다."
],
[
"پریشانی 10: حضرت آدم علیہ السلام کی توبہ کی دعا",
"رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ",
"اے ہمارے رب! ہم نے اپنے آپ پر ظلم کیا، اگر تو نے ہمیں معاف نہ کیا اور ہم پر رحم نہ کیا تو ہم خسارہ پانے والوں میں ہو جائیں گے۔ حضرت آدم و حوا علیہما السلام کی دعا (الاعراف 7:23)؛ غلطی کے بعد توبہ و پریشانی میں پڑھیں۔",
"Quran 7:23",
"Distress 10: Adam's Dua of Repentance",
"Our Lord, we have wronged ourselves; if You do not forgive us and have mercy on us, we will be among the losers. The dua of Adam and Hawwa (7:23); recite in repentance and distress after a mistake.",
"고민 10: 아담의 회개 기도",
"주여, 저희가 스스로에게 부정을 행했으니 용서하고 자비를 베푸소서(7:23)."
],
[
"پریشانی 11: دلوں کو دین پر ثابت رکھ",
"اَللّٰهُمَّ يَا مُقَلِّبَ الْقُلُوبِ وَالْأَبْصَارِ، ثَبِّتْ قُلُوبَنَا عَلَى دِينِكَ",
"اے اللہ! اے دلوں اور نگاہوں کو پھیرنے والے، ہمارے دلوں کو اپنے دین پر ثابت رکھ۔ آپ ﷺ کی کثرت سے پڑھی جانے والی دعا۔",
"Sahih Muslim 2654",
"Distress 11: Keep Hearts Firm upon Religion",
"O Allah, Turner of hearts and sights, keep our hearts firm upon Your religion. A dua the Prophet ﷺ recited often.",
"고민 11: 마음을 종교 위에 굳건히",
"마음과 시선을 돌리시는 분이여, 우리 마음을 당신의 종교 위에 굳건히 하소서."
],
[
"رزق 1: حضرت موسیٰ علیہ السلام کی دعا — خیر کا محتاج",
"رَبِّ إِنِّي لِمَا أَنزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ",
"اے میرے رب! تو جو خیر بھی میری طرف اتارے، میں اس کا محتاج ہوں (القصص 28:24)۔ مدین میں حضرت موسیٰ علیہ السلام کی دعا، جس کے بعد اللہ نے روزگار اور گھر عطا فرمایا۔ رزق و روزگار کی تنگی میں پڑھیں۔",
"Quran 28:24",
"Rizq 1: Musa's Dua — In Need of Good",
"My Lord, I am in need of whatever good You send down to me (28:24). Musa's dua in Madyan, after which Allah granted work and home. Recite in tightness of provision.",
"생계 1: 무사의 기도 — 선이 필요합니다",
"주여, 당신께서 저에게 내려주시는 어떤 선이라도 저는 필요합니다(28:24)."
],
[
"رزق 2: قناعت کی دعا",
"اَللّٰهُمَّ قَنِّعْنِي بِمَا رَزَقْتَنِي، وَبَارِكْ لِي فِيهِ، وَاخْلُفْ عَلَى كُلِّ غَائِبَةٍ لِي بِخَيْرٍ",
"اے اللہ! جو رزق تو نے مجھے دیا اس پر مجھے قناعت دے، اس میں برکت دے، اور میری ہر غائب چیز کے بدلے خیر عطا فرما۔",
"Al-Hakim, Al-Mustadrak; Ibn Khuzaymah, Sahih",
"Rizq 2: Dua for Contentment",
"O Allah, make me content with what You have provided me, bless it for me, and replace every absent thing of mine with good.",
"생계 2: 만족을 위한 기도",
"오 알라여, 주신 양식에 만족하게 하시고 축복하시며, 잃은 모든 것을 선으로 바꿔 주소서."
],
[
"رزق 3: غنا کے فتنے سے پناہ",
"اَللّٰهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ شَرِّ فِتْنَةِ الْغِنَى، وَأَعُوذُ بِكَ مِنْ شَرِّ فِتْنَةِ الْفَقْرِ",
"اے اللہ! میں مالداری کے فتنے کے شر سے اور فقر کے فتنے کے شر سے تیری پناہ مانگتا ہوں۔ مال آئے تو تکبر و بخل سے، تنگی آئے تو مایوسی و حرام سے حفاظت کی دعا۔",
"Sahih al-Bukhari 6377; Sahih Muslim 589",
"Rizq 3: Refuge from Trials of Wealth and Poverty",
"O Allah, I seek refuge in You from the evil of the trial of wealth and from the evil of the trial of poverty. Protection from arrogance in plenty and despair/haram in hardship.",
"생계 3: 부와 가난의 시련으로부터 피난",
"오 알라여, 부의 시련과 가난의 시련의 해악으로부터 피난을 구합니다."
],
[
"رزق 4: اللہ کی محبت کا رزق",
"اَللّٰهُمَّ ارْزُقْنِي حُبَّكَ، وَحُبَّ مَنْ يَنْفَعُنِي حُبُّهُ عِنْدَكَ",
"اے اللہ! مجھے اپنی محبت عطا فرما اور اس شخص کی محبت جس کی محبت تیرے ہاں مجھے نفع دے۔ رزق صرف مال نہیں، اللہ کی محبت سب سے بڑا رزق ہے۔",
"Jami at-Tirmidhi 3491 (hasan gharib)",
"Rizq 4: Provision of Allah's Love",
"O Allah, grant me Your love and the love of one whose love benefits me with You. Provision is not only wealth; Allah's love is the greatest provision.",
"생계 4: 알라의 사랑이라는 양식",
"오 알라여, 당신의 사랑과, 그 사랑이 당신께 유익한 사람의 사랑을 주소서."
],
[
"رزق 5: ایمان کی محبت اور کفر سے نفرت",
"اَللّٰهُمَّ حَبِّبْ إِلَيْنَا الْإِيمَانَ وَزَيِّنْهُ فِي قُلُوبِنَا، وَكَرِّهْ إِلَيْنَا الْكُفْرَ وَالْفُسُوقَ وَالْعِصْيَانَ، وَاجْعَلْنَا مِنَ الرَّاشِدِينَ",
"اے اللہ! ایمان کو ہمارے لیے محبوب بنا اور ہمارے دلوں میں اسے مزین کر، کفر، فسق اور نافرمانی کو ہمارے لیے ناپسندیدہ بنا، اور ہمیں ہدایت یافتہ لوگوں میں شامل فرما۔ قرآنی دعا کا مفہوم (الحجرات 49:7)۔",
"Musnad Ahmad; Quran 49:7",
"Rizq 5: Love of Faith, Hatred of Disbelief",
"O Allah, make faith beloved to us and beautify it in our hearts, make disbelief, wickedness and disobedience hateful to us, and make us among the rightly guided (cf. 49:7).",
"생계 5: 믿음의 사랑, 불신의 미움",
"오 알라여, 믿음을 사랑하게 하시고 마음에 아름답게 하시며 불신과 죄를 미워하게 하소서(49:7)."
],
[
"رزق 6: اہل و مال میں برکت",
"اَللّٰهُمَّ بَارِكْ لِي فِي أَهْلِي وَمَالِي",
"اے اللہ! میرے اہل اور میرے مال میں برکت عطا فرما۔ قرض واپس کرنے والے کو دعا دینے کے الفاظ سے ماخوذ؛ اپنے گھر اور رزق کی برکت کے لیے بھی پڑھی جا سکتی ہے۔",
"Sunan Ibn Majah 2424; Sunan an-Nasa'i 4683",
"Rizq 6: Blessing in Family and Wealth",
"O Allah, bless me in my family and my wealth. From the words of dua for one who repays a loan; may also be recited for blessing in home and provision.",
"생계 6: 가족과 재산의 축복",
"오 알라여, 제 가족과 재산에 축복을 주소서."
],
[
"رزق 7: پاکیزہ چیزوں کی طلب",
"اَللّٰهُمَّ إِنِّي أَسْأَلُكَ الطَّيِّبَاتِ، وَتَرْكَ الْمُنْكَرَاتِ، وَحُبَّ الْمَسَاكِينِ",
"اے اللہ! میں تجھ سے پاکیزہ چیزیں، برائیوں کو چھوڑنا اور مسکینوں کی محبت مانگتا ہوں۔ خواب میں اللہ تعالیٰ کی تعلیم کردہ دعا کا حصہ؛ حلال و پاک رزق کی طلب۔",
"Jami at-Tirmidhi 3235",
"Rizq 7: Asking for Pure Things",
"O Allah, I ask You for pure things, abandoning evil deeds, and love of the poor. Part of a dua taught in a dream; asking for halal, pure provision.",
"생계 7: 순수한 것들을 구하기",
"오 알라여, 순수한 것들과 악행의 포기, 가난한 이들에 대한 사랑을 구합니다."
],
[
"رزق 8: اولاد و رزق کی دعا — رب لا تذرنی فرداً",
"رَبِّ لَا تَذَرْنِي فَرْدًا وَأَنتَ خَيْرُ الْوَارِثِينَ",
"اے میرے رب! مجھے اکیلا نہ چھوڑ، تو ہی بہترین وارث ہے۔ حضرت زکریا علیہ السلام کی دعا (الانبیاء 21:89)، اللہ نے قبول فرمائی اور حضرت یحییٰ علیہ السلام عطا فرمائے۔ اولاد کی خواہش میں پڑھیں۔",
"Quran 21:89-90",
"Rizq 8: Dua for Offspring — Do Not Leave Me Alone",
"My Lord, do not leave me alone; You are the best of inheritors. Zakariya's dua (21:89), answered with Yahya. Recite when desiring children.",
"생계 8: 자녀를 위한 기도",
"주여, 저를 홀로 두지 마소서. 당신은 가장 좋은 상속자이십니다(21:89)."
],
[
"رزق 9: حکمت اور نیک نامی کی دعا",
"رَبِّ هَبْ لِي حُكْمًا وَأَلْحِقْنِي بِالصَّالِحِينَ وَاجْعَل لِّي لِسَانَ صِدْقٍ فِي الْآخِرِينَ وَاجْعَلْنِي مِن وَرَثَةِ جَنَّةِ النَّعِيمِ",
"اے میرے رب! مجھے حکمت عطا فرما، نیک لوگوں میں شامل کر، بعد والوں میں میرا ذکرِ خیر جاری کر اور مجھے نعمتوں والی جنت کے وارثوں میں بنا۔ حضرت ابراہیم علیہ السلام کی دعا (الشعراء 26:83-85)؛ عزت و رزق کی طلب۔",
"Quran 26:83-85",
"Rizq 9: Dua for Wisdom and Good Name",
"My Lord, grant me wisdom, join me with the righteous, give me a truthful mention among later generations and make me an inheritor of the Garden of Bliss. Ibrahim's dua (26:83-85).",
"생계 9: 지혜와 좋은 이름을 위한 기도",
"주여, 지혜를 주시고 의로운 이들과 함께하게 하시며 후대에 진실한 언급을 남기소서(26:83-85)."
],
[
"رزق 10: نفع بخش علم، وسیع رزق اور شفا",
"اَللّٰهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا وَاسِعًا، وَشِفَاءً مِنْ كُلِّ دَاءٍ",
"اے اللہ! میں تجھ سے نفع بخش علم، وسیع رزق اور ہر بیماری سے شفا مانگتا ہوں۔ صبح کی جامع دعا۔",
"Al-Hakim, Al-Mustadrak; Ibn Majah (similar wording)",
"Rizq 10: Beneficial Knowledge, Wide Provision, Healing",
"O Allah, I ask You for beneficial knowledge, wide provision and healing from every disease. A comprehensive morning dua.",
"생계 10: 유익한 지식, 넓은 양식, 치유",
"오 알라여, 유익한 지식과 넓은 양식, 모든 병으로부터의 치유를 구합니다."
],
[
"رزق 11: فضلِ عظیم کی طلب",
"اَللّٰهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ الْعَظِيمِ",
"اے اللہ! میں تجھ سے تیرے عظیم فضل میں سے مانگتا ہوں۔ مسجد سے نکلتے وقت کی دعا کا حصہ؛ رزق اللہ کے فضل سے مانگنا سنت ہے: «اللہ سے اس کا فضل مانگو» (النساء 4:32)۔",
"Sahih Muslim 713; Quran 4:32",
"Rizq 11: Asking from Allah's Great Bounty",
"O Allah, I ask You from Your great bounty. Part of the dua on leaving the mosque; asking Allah for His bounty is Sunnah: 'Ask Allah of His bounty' (4:32).",
"생계 11: 알라의 큰 은혜를 구하기",
"오 알라여, 당신의 큰 은혜로부터 구합니다. '알라께 그분의 은혜를 구하라'(4:32)."
]
]
);

/* ===== hajjumrah: 28 items ===== */
makeFolder("hajjumrah","حج و عمرہ گائیڈ","🕋","مناسک قدم بہ قدم ترتیب سے، ہر مقام کی دعا عربی و ترجمے و حوالے کے ساتھ",
[
[
"مرحلہ 1: نیت، توبہ اور حلال خرچ کی تیاری",
"وَأَتِمُّوا الْحَجَّ وَالْعُمْرَةَ لِلَّهِ",
"حج و عمرہ اللہ کے لیے خالص نیت سے کریں: «حج اور عمرہ اللہ کے لیے پورا کرو» (البقرہ 2:196)۔ گناہوں سے توبہ، حقوق العباد کی ادائیگی، حلال مال اور رفقاء کے ساتھ حسنِ سلوک کی تیاری کریں۔ آپ ﷺ نے فرمایا حجِ مبرور کا بدلہ جنت ہی ہے۔",
"Quran 2:196-197; Sahih al-Bukhari 1773",
"Step 1: Intention, Repentance, Halal Provision",
"Perform Hajj and Umrah sincerely for Allah: 'Complete Hajj and Umrah for Allah' (2:196). Repent, settle people's rights, use halal wealth and prepare good conduct with companions. An accepted Hajj's reward is Paradise.",
"1단계: 의도, 회개, 할랄 준비",
"알라를 위해 하지와 움라를 완성하세요(2:196). 회개하고 사람들의 권리를 갚으며 할랄 재산으로 준비하세요."
],
[
"مرحلہ 2: میقات سے احرام اور تلبیہ",
"لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ",
"میقات پر غسل/وضو کر کے احرام باندھیں، دو رکعت نماز پڑھیں اور نیت کر کے تلبیہ بلند آواز سے کہیں: «حاضر ہوں اے اللہ حاضر ہوں، تیرا کوئی شریک نہیں، تمام حمد و نعمت اور بادشاہت تیری ہے»۔ احرام کی پابندیاں شروع ہو جاتی ہیں۔",
"Sahih al-Bukhari 1549; Sahih Muslim 1184",
"Step 2: Ihram at Miqat and Talbiyah",
"At the miqat, bathe/make wudu, wear ihram, pray two rak'ahs, intend and recite talbiyah aloud: 'Here I am, O Allah, here I am; You have no partner; all praise, blessing and sovereignty are Yours.' Ihram restrictions begin.",
"2단계: 미카트에서 이흐람과 탈비야",
"미카트에서 목욕/우두하고 이흐람을 입고 두 라카 예배 후 탈비야를 외우세요. 이흐람 제한이 시작됩니다."
],
[
"مرحلہ 3: احرام کی پابندیاں",
"فَلَا رَفَثَ وَلَا فُسُوقَ وَلَا جِدَالَ فِي الْحَجِّ",
"احرام میں خوشبو، بال و ناخن کاٹنا، شکار، نکاح و مباشرت اور مردوں کے لیے سلا ہوا لباس و سر ڈھانپنا منع ہے۔ قرآن: «حج میں نہ فحش بات، نہ گناہ، نہ جھگڑا» (البقرہ 2:197)۔ بھول کر خلاف ورزی ہو تو مفتی سے مسئلہ پوچھیں۔",
"Quran 2:197; Sahih al-Bukhari 1838; Sahih Muslim 1177",
"Step 3: Restrictions of Ihram",
"In ihram: no perfume, cutting hair/nails, hunting, marriage/intimacy; men wear no stitched clothes nor cover the head. 'No obscenity, sin or dispute during Hajj' (2:197). If a violation occurs forgetfully, ask a mufti.",
"3단계: 이흐람의 제한",
"향수, 머리카락·손톱 자르기, 사냥, 결혼·관계가 금지됩니다. '하지 중 음란, 죄, 다툼 없음'(2:197)."
],
[
"مرحلہ 4: مسجدِ حرام میں داخلہ اور کعبہ کی زیارت",
"اَللّٰهُمَّ زِدْ هَذَا الْبَيْتَ تَشْرِيفًا وَتَعْظِيمًا وَتَكْرِيمًا وَمَهَابَةً",
"مسجدِ حرام میں دایاں پاؤں رکھ کر داخل ہوں اور کعبہ دیکھ کر دعا کریں: «اے اللہ! اس گھر کی عزت، عظمت، تکریم اور ہیبت میں اضافہ فرما»۔ تلبیہ طواف شروع کرنے تک جاری رکھیں (عمرے میں)۔",
"Al-Bayhaqi, As-Sunan al-Kubra; Ibn Khuzaymah",
"Step 4: Entering al-Masjid al-Haram, Seeing the Kaaba",
"Enter with the right foot and on seeing the Kaaba pray: 'O Allah, increase this House in honour, greatness, nobility and awe.' Continue talbiyah until starting tawaf (in Umrah).",
"4단계: 하람 모스크 입장과 카바 보기",
"오른발로 들어가 카바를 보고 기도하세요. '오 알라여, 이 집의 명예와 위대함을 더하소서.'"
],
[
"مرحلہ 5: طواف — حجرِ اسود سے آغاز",
"بِسْمِ اللَّهِ وَاللَّهُ أَكْبَرُ",
"طواف حجرِ اسود کے سامنے سے شروع کریں، ممکن ہو تو استلام کریں ورنہ اشارہ کر کے «بسم اللہ واللہ اکبر» کہیں۔ کعبہ کو بائیں طرف رکھ کر سات چکر مکمل کریں؛ مرد پہلے تین چکروں میں رمل (تیز چال) کریں اگر ممکن ہو۔",
"Sahih Muslim 1218; Sahih al-Bukhari 1603",
"Step 5: Tawaf — Beginning at the Black Stone",
"Begin tawaf facing the Black Stone; touch/kiss if possible, else point saying 'Bismillah, Allahu Akbar'. Keep the Kaaba on your left for seven circuits; men walk briskly (ramal) in the first three if able.",
"5단계: 타와프 — 검은 돌에서 시작",
"검은 돌 앞에서 시작하고 가능하면 만지거나 가리키며 '비스밀라, 알라후 아크바르'라고 하세요. 카바를 왼쪽에 두고 일곱 바퀴 돕니다."
],
[
"مرحلہ 6: رکنِ یمانی اور حجرِ اسود کے درمیان دعا",
"رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
"رکنِ یمانی کو ممکن ہو تو چھوئیں، اشارہ نہ کریں۔ رکنِ یمانی اور حجرِ اسود کے درمیان یہ دعا پڑھیں: «اے ہمارے رب! ہمیں دنیا میں بھلائی اور آخرت میں بھلائی دے اور آگ کے عذاب سے بچا»۔ باقی طواف میں اپنی زبان میں دعا و ذکر کریں، کوئی مقررہ دعا ہر چکر کے لیے ثابت نہیں۔",
"Sunan Abi Dawud 1892; Quran 2:201; Sahih al-Bukhari 1609",
"Step 6: Dua Between Yemeni Corner and Black Stone",
"Touch the Yemeni Corner if possible, without pointing. Between it and the Black Stone recite: 'Our Lord, give us good in this world and good in the Hereafter, and shield us from the Fire.' Elsewhere in tawaf pray in your own words; no fixed dua per circuit is established.",
"6단계: 예멘 모서리와 검은 돌 사이 기도",
"'주여, 현세와 내세에서 선을 주시고 불의 벌로부터 지켜주소서.' 나머지 타와프에서는 자기 말로 기도하세요."
],
[
"مرحلہ 7: مقامِ ابراہیم پر دو رکعت اور زمزم",
"وَاتَّخِذُوا مِن مَّقَامِ إِبْرَاهِيمَ مُصَلًّى",
"طواف کے بعد مقامِ ابراہیم کے پیچھے (یا مسجد میں جہاں جگہ ملے) دو رکعت پڑھیں، پہلی میں سورۃ الکافرون اور دوسری میں سورۃ الاخلاص سنت ہے۔ پھر زمزم پیئیں؛ آپ ﷺ نے فرمایا: «زمزم کا پانی جس نیت سے پیا جائے اسی کے لیے ہے»۔",
"Quran 2:125; Sahih Muslim 1218; Sunan Ibn Majah 3062",
"Step 7: Two Rak'ahs at Maqam Ibrahim and Zamzam",
"After tawaf pray two rak'ahs behind Maqam Ibrahim (or wherever space allows), with Al-Kafirun then Al-Ikhlas. Then drink Zamzam: 'Zamzam water is for whatever it is drunk for.'",
"7단계: 마캄 이브라힘에서 두 라카와 잠잠",
"타와프 후 마캄 이브라힘 뒤에서 두 라카 예배하고 잠잠 물을 마시세요."
],
[
"مرحلہ 8: صفا و مروہ کی سعی کا آغاز",
"إِنَّ الصَّفَا وَالْمَرْوَةَ مِن شَعَائِرِ اللَّهِ ۖ أَبْدَأُ بِمَا بَدَأَ اللَّهُ بِهِ",
"صفا پہاڑی پر چڑھ کر کعبہ کی طرف رخ کر کے تین مرتبہ تکبیر و تہلیل اور دعا کریں، پھر مروہ کی طرف چلیں۔ سعی کے سات چکر صفا سے شروع اور مروہ پر ختم ہوتے ہیں۔ سبز نشانوں کے درمیان مرد دوڑیں۔",
"Quran 2:158; Sahih Muslim 1218",
"Step 8: Beginning Sa'i Between Safa and Marwah",
"Ascend Safa, face the Kaaba, recite takbir, tahlil and dua three times, then walk to Marwah. Seven lengths begin at Safa and end at Marwah; men jog between the green markers.",
"8단계: 사파와 마르와 사이 사이 시작",
"사파에 올라 카바를 향해 타크비르와 기도를 세 번 하고 마르와로 걸으세요. 일곱 번 오갑니다."
],
[
"مرحلہ 9: سعی میں دعا و ذکر",
"لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
"صفا و مروہ پر یہ کلمات اور دعا دہرائیں: «اللہ کے سوا کوئی معبود نہیں، وہ اکیلا ہے، اس کا کوئی شریک نہیں، بادشاہت و حمد اسی کی ہے، وہ ہر چیز پر قادر ہے»۔ سعی کے دوران اپنی حاجات کی دعا کریں۔",
"Sahih Muslim 1218",
"Step 9: Dua and Dhikr in Sa'i",
"On Safa and Marwah repeat: 'None is worthy of worship but Allah alone, without partner; His is sovereignty and praise; He has power over all things,' and pray for your needs during sa'i.",
"9단계: 사이 중 기도와 기념",
"사파와 마르와에서 타흘릴을 반복하고 필요를 위해 기도하세요."
],
[
"مرحلہ 10: حلق یا قصر — عمرہ مکمل",
"مُحَلِّقِينَ رُءُوسَكُمْ وَمُقَصِّرِينَ لَا تَخَافُونَ",
"سعی کے بعد مرد سر منڈوائیں (حلق افضل ہے) یا بال چھوٹے کرائیں، عورتیں انگلی کے پورے برابر بال کاٹیں۔ اس سے عمرہ مکمل اور احرام ختم ہو جاتا ہے۔ آپ ﷺ نے حلق کرانے والوں کے لیے تین مرتبہ اور قصر والوں کے لیے ایک مرتبہ مغفرت کی دعا کی۔",
"Quran 48:27; Sahih al-Bukhari 1727; Sahih Muslim 1301",
"Step 10: Shaving or Trimming — Umrah Complete",
"After sa'i men shave (preferred) or trim hair; women cut a fingertip's length. Umrah is complete and ihram ends. The Prophet ﷺ prayed for forgiveness thrice for those who shaved and once for those who trimmed.",
"10단계: 삭발 또는 다듬기 — 움라 완료",
"사이 후 남성은 삭발(권장)하거나 다듬고 여성은 손가락 끝만큼 자릅니다. 움라가 완료됩니다."
],
[
"مرحلہ 11: حج کی اقسام — تمتع، قران، افراد",
"فَمَن تَمَتَّعَ بِالْعُمْرَةِ إِلَى الْحَجِّ فَمَا اسْتَيْسَرَ مِنَ الْهَدْيِ",
"حج تین طرح کا ہے: تمتع (عمرہ کر کے احرام کھولنا، پھر 8 ذوالحجہ کو حج کا احرام)، قران (عمرہ و حج ایک احرام میں) اور افراد (صرف حج)۔ تمتع و قران میں قربانی (ہدی) واجب ہے؛ استطاعت نہ ہو تو دس روزے (تین حج میں، سات واپسی پر)۔",
"Quran 2:196; Sahih Muslim 1211",
"Step 11: Types of Hajj — Tamattu', Qiran, Ifrad",
"Three types: Tamattu' (Umrah, exit ihram, then Hajj ihram on 8 Dhul-Hijjah), Qiran (Umrah and Hajj in one ihram), Ifrad (Hajj only). Sacrifice is due in Tamattu'/Qiran; if unable, ten fasts (three in Hajj, seven after return).",
"11단계: 하지의 종류",
"타맛투, 키란, 이프라드 세 종류가 있으며 타맛투·키란에는 희생이 필요합니다."
],
[
"مرحلہ 12: 8 ذوالحجہ — یوم الترویہ، منیٰ روانگی",
"لَبَّيْكَ اللَّهُمَّ حَجًّا",
"8 ذوالحجہ کو مکہ سے حج کا احرام باندھ کر «لبیک اللہم حجاً» کہیں اور منیٰ جائیں۔ منیٰ میں ظہر، عصر، مغرب، عشاء اور فجر اپنے اوقات میں قصر کے ساتھ (مغرب و فجر پوری) پڑھیں اور رات منیٰ میں گزاریں۔",
"Sahih Muslim 1218; Sahih al-Bukhari 1653",
"Step 12: 8 Dhul-Hijjah — Day of Tarwiyah, to Mina",
"On 8 Dhul-Hijjah enter Hajj ihram from Makkah saying 'Labbayk Allahumma Hajjan' and go to Mina. Pray Zuhr, Asr, Maghrib, Isha and Fajr there in their times, shortened except Maghrib/Fajr, spending the night in Mina.",
"12단계: 둘힛자 8일 — 미나로",
"메카에서 하지 이흐람을 입고 미나로 가서 다섯 예배를 드리고 밤을 보내세요."
],
[
"مرحلہ 13: 9 ذوالحجہ — وقوفِ عرفات",
"الْحَجُّ عَرَفَةُ",
"9 ذوالحجہ کو عرفات جائیں؛ ظہر و عصر جمع و قصر کر کے پڑھیں، پھر غروبِ آفتاب تک وقوف کریں۔ آپ ﷺ نے فرمایا: «حج عرفات ہی ہے» اور «بہترین دعا عرفات کے دن کی دعا ہے»۔ اس دن روزہ حاجی کے لیے نہیں۔",
"Jami at-Tirmidhi 889; Sahih Muslim 1218; Sunan Abi Dawud 2440",
"Step 13: 9 Dhul-Hijjah — Standing at Arafat",
"Go to Arafat on 9 Dhul-Hijjah; pray Zuhr and Asr combined and shortened, then stand until sunset. 'Hajj is Arafat' and 'the best dua is the dua of Arafat day.' Pilgrims do not fast this day.",
"13단계: 둘힛자 9일 — 아라파트 체류",
"아라파트에서 주흐르와 아스르를 합쳐 단축해 드리고 일몰까지 머무세요. '하지는 아라파트이다.'"
],
[
"مرحلہ 14: عرفات کی دعا",
"لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
"عرفات میں یہ ذکر کثرت سے پڑھیں: «اللہ کے سوا کوئی معبود نہیں، وہ اکیلا ہے، اس کا کوئی شریک نہیں، بادشاہت و حمد اسی کی ہے، وہ ہر چیز پر قادر ہے» اور ہاتھ اٹھا کر گڑگڑا کر اپنے اور امت کے لیے دعا کریں۔",
"Jami at-Tirmidhi 3585",
"Step 14: Dua of Arafat",
"At Arafat repeat abundantly: 'None is worthy of worship but Allah alone, without partner; His is sovereignty and praise; He has power over all things,' and supplicate earnestly with raised hands for yourself and the ummah.",
"14단계: 아라파트의 기도",
"아라파트에서 타흘릴을 많이 반복하고 손을 들어 간절히 기도하세요."
],
[
"مرحلہ 15: مزدلفہ میں رات اور مغرب و عشاء",
"فَاذْكُرُوا اللَّهَ عِندَ الْمَشْعَرِ الْحَرَامِ",
"غروب کے بعد سکون سے مزدلفہ جائیں، وہاں مغرب و عشاء جمع کر کے پڑھیں، رات گزاریں اور کنکریاں جمع کریں۔ قرآن: «مشعرِ حرام کے پاس اللہ کا ذکر کرو» (البقرہ 2:198)۔ کمزور افراد آدھی رات کے بعد منیٰ جا سکتے ہیں۔",
"Quran 2:198; Sahih Muslim 1218; Sahih al-Bukhari 1676",
"Step 15: Night at Muzdalifah, Maghrib and Isha",
"After sunset proceed calmly to Muzdalifah, pray Maghrib and Isha combined, spend the night and collect pebbles. 'Remember Allah at al-Mash'ar al-Haram' (2:198). The weak may leave after midnight.",
"15단계: 무즈달리파의 밤",
"일몰 후 무즈달리파로 가서 마그립과 이샤를 합쳐 드리고 밤을 보내며 자갈을 모으세요."
],
[
"مرحلہ 16: 10 ذوالحجہ — جمرۂ عقبہ کی رمی",
"بِسْمِ اللَّهِ، اللَّهُ أَكْبَرُ",
"10 ذوالحجہ کو منیٰ میں بڑے جمرے (جمرۂ عقبہ) کو سات کنکریاں ایک ایک کر کے «بسم اللہ، اللہ اکبر» کہہ کر ماریں۔ کنکری چنے کے دانے جیسی ہو؛ کسی کو تکلیف پہنچانے سے بچیں۔",
"Sahih Muslim 1218, 1299",
"Step 16: 10 Dhul-Hijjah — Stoning Jamarat al-Aqabah",
"On 10 Dhul-Hijjah stone the large jamrah (al-Aqabah) with seven pebbles, one by one, saying 'Bismillah, Allahu Akbar'. Pebbles should be chickpea-sized; avoid harming others.",
"16단계: 둘힛자 10일 — 자마라트 알아카바 투석",
"큰 자마라에 자갈 일곱 개를 하나씩 '비스밀라, 알라후 아크바르' 하며 던지세요."
],
[
"مرحلہ 17: قربانی (ہدی)",
"فَصَلِّ لِرَبِّكَ وَانْحَرْ",
"رمی کے بعد قربانی کریں (تمتع و قران میں واجب)۔ قرآن: «اپنے رب کے لیے نماز پڑھو اور قربانی کرو» (الکوثر 108:2)۔ قربانی کا گوشت خود بھی کھائیں اور فقراء کو بھی دیں۔ آج کل سرکاری نظام سے قربانی کرانا بھی درست ہے بشرطیکہ وقت کا لحاظ ہو۔",
"Quran 108:2, 22:36; Sahih Muslim 1218",
"Step 17: Sacrifice (Hady)",
"After stoning, offer sacrifice (obligatory in Tamattu'/Qiran): 'Pray to your Lord and sacrifice' (108:2). Eat of it and feed the poor. Official voucher systems are valid if timing is observed.",
"17단계: 희생(하디)",
"투석 후 희생을 바치고 고기를 먹고 가난한 이들에게 나누세요(108:2)."
],
[
"مرحلہ 18: حلق/قصر اور تحللِ اول",
"ثُمَّ لْيَقْضُوا تَفَثَهُمْ",
"قربانی کے بعد سر منڈوائیں یا بال چھوٹے کرائیں؛ اس سے احرام کی اکثر پابندیاں ختم ہو جاتی ہیں (تحللِ اول)، صرف ازدواجی تعلق باقی رہتا ہے جو طوافِ زیارت کے بعد حلال ہوتا ہے۔",
"Quran 22:29; Sahih al-Bukhari 1727",
"Step 18: Shaving/Trimming and First Release",
"After sacrifice shave or trim; most ihram restrictions lift (first tahallul), except marital relations, which become lawful after Tawaf al-Ifadah.",
"18단계: 삭발/다듬기와 첫 해제",
"희생 후 삭발하면 대부분의 제한이 풀리고, 부부 관계는 타와프 알이파다 후 허용됩니다."
],
[
"مرحلہ 19: طوافِ زیارت (افاضہ) اور سعی",
"وَلْيَطَّوَّفُوا بِالْبَيْتِ الْعَتِيقِ",
"10 ذوالحجہ کو مکہ جا کر طوافِ زیارت کریں: «اور قدیم گھر کا طواف کریں» (الحج 22:29)۔ تمتع والے اس کے بعد سعی بھی کریں؛ قران و افراد والے اگر سعی پہلے نہ کی ہو تو اب کریں۔ اس کے بعد مکمل تحلل حاصل ہو جاتا ہے۔",
"Quran 22:29; Sahih Muslim 1218",
"Step 19: Tawaf al-Ziyarah (Ifadah) and Sa'i",
"On 10 Dhul-Hijjah go to Makkah for Tawaf al-Ziyarah: 'Let them circumambulate the Ancient House' (22:29). Tamattu' pilgrims then do sa'i; others do sa'i now if not done before. Full release follows.",
"19단계: 타와프 알지야라와 사이",
"메카에서 타와프 알지야라를 하고 필요하면 사이를 하세요(22:29). 이후 완전한 해제가 됩니다."
],
[
"مرحلہ 20: ایامِ تشریق — منیٰ میں قیام",
"وَاذْكُرُوا اللَّهَ فِي أَيَّامٍ مَّعْدُودَاتٍ",
"11، 12 اور (اگر رکیں تو) 13 ذوالحجہ منیٰ میں رہیں، تکبیراتِ تشریق پڑھیں اور ذکر کریں: «گنے چنے دنوں میں اللہ کا ذکر کرو» (البقرہ 2:203)۔ ان دنوں روزہ نہیں رکھا جاتا؛ یہ کھانے پینے اور ذکر کے دن ہیں۔",
"Quran 2:203; Sahih Muslim 1141",
"Step 20: Days of Tashriq — Staying in Mina",
"Stay in Mina on 11, 12 and (if remaining) 13 Dhul-Hijjah, reciting takbirat at-tashriq: 'Remember Allah during numbered days' (2:203). No fasting these days; they are days of eating, drinking and remembrance.",
"20단계: 타슈리크 날들 — 미나 체류",
"미나에 머물며 타크비르를 외우세요(2:203). 이 날들은 단식하지 않습니다."
],
[
"مرحلہ 21: تینوں جمرات کی رمی (11-13 ذوالحجہ)",
"اللَّهُ أَكْبَرُ",
"ہر دن زوال کے بعد چھوٹے، درمیانے اور بڑے جمرے کو ترتیب سے سات سات کنکریاں ماریں، ہر کنکری پر «اللہ اکبر» کہیں۔ چھوٹے اور درمیانے کے بعد قبلہ رخ ہو کر دعا کریں، بڑے کے بعد دعا کے لیے نہ رکیں۔",
"Sahih al-Bukhari 1751; Sahih Muslim 1218",
"Step 21: Stoning the Three Jamarat (11-13 Dhul-Hijjah)",
"Each day after zawal stone the small, medium and large jamarat in order, seven pebbles each, saying 'Allahu Akbar' with each. Supplicate facing qiblah after the small and medium, not after the large.",
"21단계: 세 자마라 투석",
"매일 자왈 후 작은, 중간, 큰 자마라 순으로 일곱 개씩 던지세요."
],
[
"مرحلہ 22: 12 ذوالحجہ کو جلدی روانگی کی اجازت",
"فَمَن تَعَجَّلَ فِي يَوْمَيْنِ فَلَا إِثْمَ عَلَيْهِ",
"جو 12 ذوالحجہ کو رمی کے بعد منیٰ سے نکل جائے اس پر کوئی گناہ نہیں، اور جو 13 تک رکے اس پر بھی نہیں — تقویٰ اختیار کرنے والوں کے لیے (البقرہ 2:203)۔ غروب سے پہلے نکلنا شرط ہے ورنہ 13 کی رمی بھی لازم ہوگی۔",
"Quran 2:203",
"Step 22: Permission to Leave Early on 12 Dhul-Hijjah",
"Whoever leaves Mina after stoning on 12 Dhul-Hijjah bears no sin, nor whoever stays to the 13th — for the God-conscious (2:203). Departure must be before sunset, else 13th stoning is due.",
"22단계: 둘힛자 12일 조기 출발 허용",
"12일에 투석 후 떠나도 죄가 없습니다(2:203). 일몰 전에 떠나야 합니다."
],
[
"مرحلہ 23: طوافِ وداع",
"لَا يَنْفِرَنَّ أَحَدٌ حَتَّى يَكُونَ آخِرُ عَهْدِهِ بِالْبَيْتِ",
"مکہ سے رخصت ہونے سے پہلے طوافِ وداع کریں تاکہ آخری عمل بیت اللہ کا طواف ہو۔ حیض والی عورت کے لیے طوافِ وداع معاف ہے۔ آپ ﷺ نے فرمایا: «کوئی اس وقت تک نہ نکلے جب تک اس کا آخری عہد بیت اللہ سے نہ ہو»۔",
"Sahih Muslim 1327; Sahih al-Bukhari 1755",
"Step 23: Farewell Tawaf",
"Before leaving Makkah perform Tawaf al-Wada' so your last act is circumambulating the House. Menstruating women are excused. 'None should depart until his last covenant is with the House.'",
"23단계: 고별 타와프",
"메카를 떠나기 전 고별 타와프를 하세요. 생리 중인 여성은 면제됩니다."
],
[
"مرحلہ 24: مدینہ منورہ اور مسجدِ نبوی کی زیارت",
"صَلَاةٌ فِي مَسْجِدِي هَذَا خَيْرٌ مِنْ أَلْفِ صَلَاةٍ فِيمَا سِوَاهُ إِلَّا الْمَسْجِدَ الْحَرَامَ",
"حج کا رکن نہیں مگر بڑی سعادت ہے کہ مدینہ جا کر مسجدِ نبوی میں نماز پڑھیں؛ آپ ﷺ نے فرمایا: «میری اس مسجد میں نماز دوسری مساجد کی ہزار نمازوں سے بہتر ہے سوائے مسجدِ حرام کے»۔ روضۂ رسول ﷺ پر ادب سے سلام پیش کریں، شرک و بدعت سے بچیں۔",
"Sahih al-Bukhari 1190; Sahih Muslim 1394",
"Step 24: Visiting Madinah and the Prophet's Mosque",
"Not a pillar of Hajj but a great blessing: pray in the Prophet's Mosque — 'Prayer in this mosque of mine is better than a thousand prayers elsewhere except al-Masjid al-Haram.' Offer salam at the Prophet's ﷺ chamber with reverence, avoiding shirk and innovation.",
"24단계: 마디나와 예언자 모스크 방문",
"예언자 모스크에서의 예배는 다른 곳 천 번보다 낫습니다. 경건하게 살람을 전하세요."
],
[
"مرحلہ 25: ریاض الجنہ اور مسجدِ قبا",
"مَا بَيْنَ بَيْتِي وَمِنْبَرِي رَوْضَةٌ مِنْ رِيَاضِ الْجَنَّةِ",
"ریاض الجنہ (حجرے اور منبر کے درمیان) میں نماز کی فضیلت ہے: «میرے گھر اور منبر کے درمیان جنت کے باغوں میں سے ایک باغ ہے»۔ مسجدِ قبا میں وضو کر کے دو رکعت پڑھنے کا اجر عمرے کے برابر ہے۔ بھیڑ میں دوسروں کو تکلیف نہ دیں۔",
"Sahih al-Bukhari 1196; Jami at-Tirmidhi 324",
"Step 25: Rawdah and Masjid Quba",
"Praying in the Rawdah (between chamber and minbar) is virtuous: 'Between my house and minbar is a garden of Paradise.' Two rak'ahs in Masjid Quba after wudu earn Umrah's reward. Do not harm others in crowds.",
"25단계: 라우다와 쿠바 모스크",
"라우다에서 예배하고 쿠바 모스크에서 두 라카를 드리면 움라의 보상을 받습니다."
],
[
"مرحلہ 26: خواتین کے لیے خاص احکام",
"لَا تُسَافِرِ الْمَرْأَةُ إِلَّا مَعَ ذِي مَحْرَمٍ",
"عورت کے لیے حج میں محرم کی شرط میں فقہاء کا اختلاف ہے؛ احتیاط محرم کے ساتھ سفر ہے۔ احرام میں عورت سلا لباس پہنے گی، چہرہ کھلا رکھے گی (اجنبیوں کے سامنے پردے کا اہتمام کرے)، رمل و دوڑ نہیں کرے گی اور بال انگلی برابر کاٹے گی۔ حیض میں طواف کے سوا باقی مناسک ادا کرے۔",
"Sahih al-Bukhari 1862; Sahih Muslim 1211",
"Step 26: Special Rulings for Women",
"Scholars differ on the mahram condition for women's Hajj; caution is travelling with a mahram. In ihram women wear stitched clothes, keep the face uncovered (observing hijab before non-mahrams), do not do ramal/jogging, and trim a fingertip of hair. In menstruation they perform all rites except tawaf.",
"26단계: 여성을 위한 특별 규정",
"마흐람 조건에 견해 차이가 있으니 마흐람과 동행이 안전합니다. 이흐람 중 얼굴을 가리지 않고, 람알을 하지 않으며, 생리 중에는 타와프 외 의식을 행합니다."
],
[
"مرحلہ 27: حج میں عام غلطیوں سے بچنا",
"خُذُوا عَنِّي مَنَاسِكَكُمْ",
"آپ ﷺ نے فرمایا: «مجھ سے اپنے مناسک سیکھ لو»۔ عام غلطیاں: ہر چکر کی مقررہ دعا سمجھنا، جمرات پر جوتے و بڑے پتھر مارنا، بھیڑ میں دھکم پیل، حجرِ اسود کے لیے لڑنا، اور عرفات میں غروب سے پہلے نکل جانا۔ مناسک سکون، علم اور دوسروں کی رعایت سے ادا کریں۔",
"Sahih Muslim 1297",
"Step 27: Avoiding Common Hajj Mistakes",
"'Learn your rites from me.' Common mistakes: fixed duas per circuit, throwing shoes/large stones at jamarat, pushing in crowds, fighting for the Black Stone, leaving Arafat before sunset. Perform rites calmly, with knowledge and consideration.",
"27단계: 흔한 하지 실수 피하기",
"'나에게서 의식을 배우라.' 고정된 기도, 큰 돌 던지기, 밀치기, 일몰 전 아라파트 떠나기를 피하세요."
],
[
"مرحلہ 28: واپسی اور حج کی قبولیت کی علامت",
"وَإِذَا قَضَيْتُم مَّنَاسِكَكُمْ فَاذْكُرُوا اللَّهَ كَذِكْرِكُمْ آبَاءَكُمْ أَوْ أَشَدَّ ذِكْرًا",
"مناسک پورے کر کے اللہ کا ذکر کثرت سے جاری رکھیں (البقرہ 2:200)۔ حجِ مبرور کی علامت زندگی میں تبدیلی ہے: نماز کی پابندی، گناہوں سے بچاؤ اور حقوق کی ادائیگی۔ گھر واپسی پر اہل کے لیے دعا اور صدقہ کریں۔",
"Quran 2:200; Sahih al-Bukhari 1773",
"Step 28: Return Home and Sign of Accepted Hajj",
"After completing rites, continue abundant remembrance (2:200). The sign of an accepted Hajj is a changed life: steadfast prayer, avoiding sins, fulfilling rights. On returning home, pray for family and give charity.",
"28단계: 귀가와 받아들여진 하지의 징표",
"의식 후에도 기념을 계속하세요(2:200). 받아들여진 하지의 징표는 변화된 삶입니다."
]
]
);

/* ===== bachonkahaniyan: 32 items ===== */
makeFolder("bachonkahaniyan","بچوں کے لیے — نئی کہانیاں اور سوال جواب","🧒","آسان زبان میں کہانیاں اور سوال جواب، حوالے کے ساتھ",
[
[
"کہانی: حضرت یونس علیہ السلام اور مچھلی",
"لَا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ",
"حضرت یونس علیہ السلام اپنی قوم سے ناراض ہو کر کشتی میں سوار ہوئے، پھر بڑی مچھلی نے انہیں نگل لیا۔ اندھیرے میں انہوں نے دعا کی: «تیرے سوا کوئی معبود نہیں، تو پاک ہے، میں ہی ظالموں میں سے ہوں»۔ اللہ نے انہیں بچا لیا۔ سبق: مشکل میں اللہ کو پکارو اور اپنی غلطی مان لو۔",
"Quran 21:87-88, 37:139-148",
"Story: Yunus and the Fish",
"Yunus left his people in anger and boarded a ship; a great fish swallowed him. In darkness he prayed: 'None is worthy of worship but You; glory be to You; I was among the wrongdoers.' Allah saved him. Lesson: call on Allah in trouble and admit your mistake.",
"이야기: 유누스와 물고기",
"유누스는 큰 물고기에 삼켜져 어둠 속에서 기도했고 알라께서 구하셨습니다. 교훈: 어려울 때 알라를 부르고 잘못을 인정하세요."
],
[
"کہانی: حضرت ایوب علیہ السلام کا صبر",
"إِنَّا وَجَدْنَاهُ صَابِرًا ۚ نِّعْمَ الْعَبْدُ",
"حضرت ایوب علیہ السلام مالدار اور صحت مند تھے، پھر مال، اولاد اور صحت سب چلا گیا، مگر انہوں نے شکوہ نہ کیا اور صبر کیا۔ اللہ نے انہیں سب کچھ واپس دے دیا اور فرمایا: «ہم نے اسے صابر پایا، کیا ہی اچھا بندہ تھا»۔ سبق: تکلیف میں صبر کرو، اللہ اجر دیتا ہے۔",
"Quran 38:41-44, 21:83-84",
"Story: Ayyub's Patience",
"Ayyub was wealthy and healthy, then lost wealth, children and health, yet never complained and remained patient. Allah restored everything and said: 'We found him patient; an excellent servant.' Lesson: be patient in hardship; Allah rewards.",
"이야기: 아유브의 인내",
"아유브는 모든 것을 잃고도 인내했고 알라께서 모두 돌려주셨습니다. 교훈: 어려움에서 인내하세요."
],
[
"کہانی: حضرت زکریا اور یحییٰ علیہما السلام",
"رَبِّ هَبْ لِي مِن لَّدُنكَ ذُرِّيَّةً طَيِّبَةً",
"حضرت زکریا علیہ السلام بوڑھے ہو گئے تھے اور اولاد نہ تھی۔ انہوں نے چپکے سے اللہ سے دعا کی۔ اللہ نے فرشتوں کے ذریعے حضرت یحییٰ علیہ السلام کی خوشخبری دی۔ سبق: دعا کبھی ضائع نہیں جاتی، اللہ سب سنتا ہے۔",
"Quran 3:38-41, 19:2-15",
"Story: Zakariya and Yahya",
"Zakariya was old with no child. He prayed quietly to Allah, who sent angels with glad tidings of Yahya. Lesson: dua is never wasted; Allah hears everything.",
"이야기: 자카리야와 야흐야",
"자카리야는 늙고 자녀가 없었으나 조용히 기도했고 알라께서 야흐야의 소식을 주셨습니다. 교훈: 기도는 헛되지 않습니다."
],
[
"کہانی: حضرت مریم علیہا السلام کی عبادت",
"يَا مَرْيَمُ اقْنُتِي لِرَبِّكِ وَاسْجُدِي وَارْكَعِي مَعَ الرَّاكِعِينَ",
"حضرت مریم علیہا السلام بچپن سے مسجد میں عبادت کرتی تھیں۔ اللہ نے انہیں بے موسم پھل عطا کیے اور فرشتوں نے کہا: «اے مریم! اپنے رب کی عبادت کرو، سجدہ کرو اور رکوع کرنے والوں کے ساتھ رکوع کرو»۔ وہ حضرت عیسیٰ علیہ السلام کی والدہ بنیں۔ سبق: اللہ عبادت کرنے والوں کو عزت دیتا ہے۔",
"Quran 3:37, 3:42-47, 19:16-34",
"Story: Maryam's Worship",
"Maryam worshipped in the sanctuary from childhood. Allah gave her out-of-season fruits and angels said: 'O Maryam, worship your Lord, prostrate and bow with those who bow.' She became mother of Isa. Lesson: Allah honours those who worship Him.",
"이야기: 마리아의 예배",
"마리아는 어릴 때부터 예배했고 알라께서 계절 밖 과일을 주셨습니다. 교훈: 알라는 예배하는 자를 높이십니다."
],
[
"کہانی: حضرت ہود علیہ السلام اور قومِ عاد",
"وَإِلَىٰ عَادٍ أَخَاهُمْ هُودًا",
"قومِ عاد بہت طاقتور تھی اور اونچی عمارتیں بناتی تھی، مگر اللہ کی نافرمانی کرتی تھی۔ حضرت ہود علیہ السلام نے سمجھایا مگر وہ نہ مانے۔ آخر تیز آندھی نے انہیں ہلاک کر دیا۔ سبق: طاقت پر گھمنڈ نہ کرو، اللہ سب سے بڑا ہے۔",
"Quran 7:65-72, 11:50-60",
"Story: Hud and the People of Ad",
"Ad were mighty and built tall structures but disobeyed Allah. Hud warned them; they refused, and a violent wind destroyed them. Lesson: do not boast of strength; Allah is greatest.",
"이야기: 후드와 아드 백성",
"아드는 강했지만 불순종했고 거센 바람에 멸망했습니다. 교훈: 힘을 자랑하지 마세요."
],
[
"کہانی: حضرت صالح علیہ السلام اور اونٹنی",
"هَٰذِهِ نَاقَةُ اللَّهِ لَكُمْ آيَةً",
"قومِ ثمود نے نشانی مانگی تو اللہ نے پہاڑ سے اونٹنی نکالی۔ حضرت صالح علیہ السلام نے کہا اسے تکلیف نہ دینا، مگر ظالموں نے اسے مار ڈالا۔ پھر زلزلے نے انہیں پکڑ لیا۔ سبق: اللہ کی نشانیوں کی قدر کرو اور ظلم نہ کرو۔",
"Quran 7:73-79, 11:61-68",
"Story: Salih and the She-Camel",
"Thamud asked for a sign and Allah brought a she-camel from the rock. Salih warned not to harm her, but wrongdoers killed her and an earthquake seized them. Lesson: value Allah's signs and do not oppress.",
"이야기: 살리흐와 암낙타",
"사무드는 표징을 요구해 암낙타를 받았으나 죽였고 지진이 그들을 덮쳤습니다. 교훈: 알라의 표징을 소중히 여기세요."
],
[
"کہانی: حضرت شعیب علیہ السلام اور ناپ تول",
"أَوْفُوا الْكَيْلَ وَالْمِيزَانَ بِالْقِسْطِ",
"مدین کے لوگ ناپ تول میں کمی کرتے تھے۔ حضرت شعیب علیہ السلام نے کہا: «ناپ اور تول انصاف سے پورا کرو»۔ جو نہ مانے وہ عذاب میں پکڑے گئے۔ سبق: خرید و فروخت میں ہمیشہ انصاف اور سچائی رکھو۔",
"Quran 7:85-93, 11:84-95",
"Story: Shu'ayb and Honest Measure",
"The people of Madyan gave short measure. Shu'ayb said: 'Give full measure and weight in justice.' Those who refused were punished. Lesson: always be just and honest in buying and selling.",
"이야기: 슈아이브와 정직한 도량",
"마디안 사람들은 도량을 속였고 슈아이브는 공정히 재라고 했습니다. 교훈: 거래에서 정직하세요."
],
[
"کہانی: حضرت داؤد علیہ السلام اور جالوت",
"فَهَزَمُوهُم بِإِذْنِ اللَّهِ وَقَتَلَ دَاوُودُ جَالُوتَ",
"نوجوان حضرت داؤد علیہ السلام نے بڑے پہلوان جالوت کو اللہ کے حکم سے شکست دی۔ اللہ نے انہیں بادشاہت اور حکمت دی۔ سبق: عمر چھوٹی ہو یا بڑی، اللہ پر بھروسا کرنے والا کامیاب ہوتا ہے۔",
"Quran 2:249-251",
"Story: Dawud and Jalut",
"Young Dawud defeated the mighty Jalut by Allah's leave, and Allah gave him kingship and wisdom. Lesson: young or old, whoever trusts Allah succeeds.",
"이야기: 다우드와 잘루트",
"젊은 다우드가 거대한 잘루트를 이겼습니다. 교훈: 알라를 의지하는 자가 성공합니다."
],
[
"کہانی: حضرت سلیمان علیہ السلام اور ہدہد",
"أَحَطتُ بِمَا لَمْ تُحِطْ بِهِ",
"ہدہد پرندہ سبا کی ملکہ بلقیس کی خبر لایا کہ وہ سورج کی عبادت کرتے ہیں۔ حضرت سلیمان علیہ السلام نے خط بھیجا، ملکہ آئیں اور اللہ پر ایمان لے آئیں۔ سبق: سچائی کی خبر اور نرمی سے دعوت دلوں کو بدل دیتی ہے۔",
"Quran 27:20-44",
"Story: Sulayman and the Hoopoe",
"The hoopoe brought news of Queen Bilqis of Saba, whose people worshipped the sun. Sulayman sent a letter; the queen came and believed in Allah. Lesson: true news and gentle invitation change hearts.",
"이야기: 술라이만과 후투티",
"후투티가 사바 여왕 소식을 가져왔고 여왕은 와서 알라를 믿었습니다. 교훈: 부드러운 초대가 마음을 바꿉니다."
],
[
"کہانی: قارون کا خزانہ اور گھمنڈ",
"إِنَّ قَارُونَ كَانَ مِن قَوْمِ مُوسَىٰ فَبَغَىٰ عَلَيْهِمْ",
"قارون کے پاس اتنا خزانہ تھا کہ چابیاں اٹھانا مشکل تھا، مگر وہ گھمنڈ کرتا اور کہتا یہ میری عقل سے ملا۔ اللہ نے اسے اس کے گھر سمیت زمین میں دھنسا دیا۔ سبق: مال اللہ کی نعمت ہے، گھمنڈ انسان کو لے ڈوبتا ہے۔",
"Quran 28:76-82",
"Story: Qarun's Treasure and Pride",
"Qarun had so much treasure its keys were heavy to carry, yet he boasted it came from his own knowledge. Allah caused the earth to swallow him and his home. Lesson: wealth is Allah's blessing; pride destroys.",
"이야기: 카룬의 보물과 교만",
"카룬은 보물을 자랑하다 집과 함께 땅에 삼켜졌습니다. 교훈: 재산은 알라의 축복이며 교만은 멸망시킵니다."
],
[
"کہانی: اصحابِ اخدود — آگ کی خندق والے",
"قُتِلَ أَصْحَابُ الْأُخْدُودِ",
"ایک بادشاہ نے ایمان والوں کو آگ کی خندق میں ڈالا کیونکہ وہ اللہ پر ایمان لائے تھے۔ وہ ثابت قدم رہے اور اللہ نے ان کی تعریف کی۔ سبق: سچائی پر ثابت قدم رہنا سب سے بڑی بہادری ہے۔",
"Quran 85:4-10; Sahih Muslim 3005",
"Story: People of the Ditch",
"A king threw believers into a ditch of fire because they believed in Allah. They remained steadfast and Allah praised them. Lesson: steadfastness upon truth is the greatest courage.",
"이야기: 도랑의 사람들",
"왕이 신자들을 불 도랑에 던졌으나 그들은 굳건했고 알라께서 칭찬하셨습니다. 교훈: 진리에 굳건함이 가장 큰 용기입니다."
],
[
"کہانی: اصحابِ فیل — ہاتھی والوں کا لشکر",
"أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَابِ الْفِيلِ",
"ابرہہ ہاتھیوں کا لشکر لے کر کعبہ گرانے آیا۔ اللہ نے پرندوں کے جھنڈ بھیجے جنہوں نے کنکریاں برسا کر لشکر کو کھائے ہوئے بھوسے جیسا کر دیا۔ سبق: اللہ اپنے گھر کی خود حفاظت کرتا ہے۔",
"Quran 105:1-5",
"Story: People of the Elephant",
"Abraha came with elephants to destroy the Kaaba. Allah sent flocks of birds pelting them with stones, leaving them like eaten straw. Lesson: Allah protects His House Himself.",
"이야기: 코끼리의 사람들",
"아브라하가 코끼리 군대로 카바를 부수러 왔으나 새 떼가 돌을 던져 물리쳤습니다. 교훈: 알라께서 그 집을 지키십니다."
],
[
"کہانی: حضرت لقمان علیہ السلام کی نصیحتیں",
"يَا بُنَيَّ لَا تُشْرِكْ بِاللَّهِ ۖ إِنَّ الشِّرْكَ لَظُلْمٌ عَظِيمٌ",
"حضرت لقمان نے بیٹے کو نصیحت کی: اللہ کے ساتھ شرک نہ کرنا، نماز قائم کرنا، بھلائی کا حکم دینا، برائی سے روکنا، صبر کرنا اور لوگوں سے گھمنڈ سے منہ نہ پھیرنا۔ سبق: یہ نصیحتیں ہر بچے کے لیے زندگی کا راستہ ہیں۔",
"Quran 31:13-19",
"Story: Luqman's Advice to His Son",
"Luqman advised his son: do not associate partners with Allah, establish prayer, enjoin good, forbid evil, be patient, and do not turn your cheek in pride. Lesson: this advice is a path of life for every child.",
"이야기: 루크만의 아들에게 한 조언",
"루크만은 아들에게 시르크 금지, 예배, 선행 명령, 인내, 겸손을 조언했습니다. 교훈: 모든 아이를 위한 삶의 길입니다."
],
[
"کہانی: غار والے تین آدمی",
"اَللّٰهُمَّ إِنْ كُنْتُ فَعَلْتُ ذَٰلِكَ ابْتِغَاءَ وَجْهِكَ فَفَرِّجْ عَنَّا",
"تین آدمی غار میں پھنس گئے، بڑا پتھر منہ پر آ گیا۔ ہر ایک نے اپنی نیکی کا واسطہ دے کر دعا کی: ایک نے والدین کی خدمت، دوسرے نے برائی سے بچنا، تیسرے نے امانت واپس کرنا۔ پتھر ہٹ گیا۔ سبق: نیک اعمال مشکل میں کام آتے ہیں۔",
"Sahih al-Bukhari 2272; Sahih Muslim 2743",
"Story: Three Men in the Cave",
"Three men were trapped in a cave by a boulder. Each prayed by a good deed: serving parents, avoiding evil, returning a trust. The boulder moved. Lesson: good deeds help in hardship.",
"이야기: 동굴 속 세 사람",
"세 사람이 동굴에 갇혀 각자 선행으로 기도하자 바위가 움직였습니다. 교훈: 선행은 어려움에서 도움이 됩니다."
],
[
"کہانی: کوڑھی، گنجا اور اندھا — شکر کی آزمائش",
"فَوَاللَّهِ لَا أَجْهَدُكَ الْيَوْمَ بِشَيْءٍ أَخَذْتَهُ لِلَّهِ",
"اللہ نے تین آدمیوں کو صحت و مال دیا، پھر فرشتہ مسکین بن کر آیا۔ دو نے انکار کیا، اندھے نے کہا جو چاہو لے لو، اللہ نے مجھے بینائی دی تھی۔ وہ کامیاب ہوا، باقی ناکام۔ سبق: نعمت ملے تو شکر کرو اور ضرورت مند کی مدد کرو۔",
"Sahih al-Bukhari 3464; Sahih Muslim 2964",
"Story: Leper, Bald Man and Blind Man — Test of Gratitude",
"Allah gave three men health and wealth; an angel came as a poor man. Two refused; the formerly blind man said take what you wish, Allah gave me sight. He succeeded. Lesson: thank Allah for blessings and help the needy.",
"이야기: 나병·대머리·맹인 — 감사의 시험",
"세 사람 중 시력을 회복한 맹인만 감사하며 베풀어 성공했습니다. 교훈: 축복에 감사하고 어려운 이를 도우세요."
],
[
"کہانی: بلی کو بھوکا رکھنے والی عورت",
"دَخَلَتِ امْرَأَةٌ النَّارَ فِي هِرَّةٍ رَبَطَتْهَا",
"ایک عورت نے بلی باندھ رکھی، نہ کھانا دیا نہ چھوڑا کہ خود کھا لے، بلی مر گئی۔ آپ ﷺ نے فرمایا وہ عورت اس وجہ سے آگ میں گئی۔ سبق: جانوروں پر بھی رحم کرو، ظلم چھوٹا نہیں ہوتا۔",
"Sahih al-Bukhari 3318; Sahih Muslim 2242",
"Story: Woman Who Starved a Cat",
"A woman tied a cat, neither feeding it nor letting it eat, until it died; the Prophet ﷺ said she entered the Fire for that. Lesson: be merciful to animals; cruelty is never small.",
"이야기: 고양이를 굶긴 여자",
"고양이를 묶어 굶겨 죽인 여자는 그 때문에 불에 들어갔습니다. 교훈: 동물에게도 자비를 베푸세요."
],
[
"کہانی: حضرت آسیہ علیہا السلام — فرعون کی بیوی",
"رَبِّ ابْنِ لِي عِندَكَ بَيْتًا فِي الْجَنَّةِ",
"فرعون کی بیوی حضرت آسیہ اللہ پر ایمان لائیں۔ فرعون نے ظلم کیا مگر وہ ثابت قدم رہیں اور دعا کی: «اے میرے رب! میرے لیے اپنے پاس جنت میں گھر بنا»۔ اللہ نے انہیں جنت کی عورتوں میں شامل کیا۔ سبق: ایمان ماحول سے بڑا ہوتا ہے۔",
"Quran 66:11; Sahih al-Bukhari 3411",
"Story: Asiyah — Wife of Pharaoh",
"Pharaoh's wife Asiyah believed in Allah. Despite his torture she stood firm, praying: 'My Lord, build for me a house with You in Paradise.' Allah counted her among Paradise's women. Lesson: faith is greater than environment.",
"이야기: 아시야 — 파라오의 아내",
"아시야는 고문에도 믿음을 지키며 천국에 집을 구했습니다. 교훈: 믿음은 환경보다 큽니다."
],
[
"کہانی: ذوالقرنین اور یاجوج ماجوج کی دیوار",
"آتُونِي زُبَرَ الْحَدِيدِ",
"ذوالقرنین نیک بادشاہ تھے۔ ایک قوم نے یاجوج ماجوج کے فساد کی شکایت کی تو انہوں نے لوہے اور پگھلے تانبے سے مضبوط دیوار بنا دی اور کہا یہ میرے رب کی رحمت ہے۔ سبق: طاقت و علم لوگوں کی حفاظت کے لیے استعمال کرو۔",
"Quran 18:83-98",
"Story: Dhul-Qarnayn and the Wall",
"Dhul-Qarnayn was a righteous king. When a people complained of Ya'juj and Ma'juj, he built a strong wall of iron and molten copper, saying it was his Lord's mercy. Lesson: use power and knowledge to protect people.",
"이야기: 둘카르나인과 벽",
"둘카르나인은 철과 녹인 구리로 벽을 쌓아 사람들을 보호했습니다. 교훈: 힘과 지식을 보호에 쓰세요."
],
[
"سوال: کلمہ طیبہ کیا ہے؟",
"لَا إِلَٰهَ إِلَّا اللَّهُ مُحَمَّدٌ رَسُولُ اللَّهِ",
"سوال: اسلام کا پہلا کلمہ کیا ہے؟ جواب: «لا الہ الا اللہ محمد رسول اللہ» — اللہ کے سوا کوئی معبود نہیں، محمد ﷺ اللہ کے رسول ہیں۔ یہی ایمان کی بنیاد ہے۔",
"Sahih al-Bukhari 8; Sahih Muslim 16",
"Question: What Is the Kalimah?",
"Q: What is Islam's first declaration? A: 'La ilaha illallah, Muhammadur Rasulullah' — none is worthy of worship but Allah, and Muhammad ﷺ is Allah's Messenger. This is faith's foundation.",
"질문: 칼리마란 무엇인가요?",
"'라 일라하 일랄라, 무함마두르 라술룰라' — 알라 외에 숭배받을 분이 없고 무함마드 ﷺ는 알라의 사자입니다."
],
[
"سوال: اسلام کے پانچ ارکان کون سے ہیں؟",
"بُنِيَ الْإِسْلَامُ عَلَى خَمْسٍ",
"سوال: اسلام کن پانچ چیزوں پر قائم ہے؟ جواب: کلمہ کی گواہی، نماز، زکوٰۃ، رمضان کے روزے اور حج (جو استطاعت رکھے)۔",
"Sahih al-Bukhari 8; Sahih Muslim 16",
"Question: What Are Islam's Five Pillars?",
"Q: On what five things is Islam built? A: Testimony of faith, prayer, zakat, Ramadan fasting, and Hajj for whoever is able.",
"질문: 이슬람의 다섯 기둥은?",
"신앙 고백, 예배, 자카트, 라마단 단식, 능력 있는 자의 하지입니다."
],
[
"سوال: فرشتوں کے سردار کون ہیں؟",
"جِبْرِيلُ عَلَيْهِ السَّلَامُ",
"سوال: سب سے بڑے فرشتے کون ہیں؟ جواب: حضرت جبرائیل علیہ السلام، جو اللہ کی وحی نبیوں تک لاتے تھے۔ حضرت میکائیل بارش و رزق، حضرت اسرافیل صور اور حضرت عزرائیل روح قبض کرنے پر مقرر ہیں۔",
"Quran 2:97-98; Sahih Muslim 8",
"Question: Who Is the Chief of Angels?",
"Q: Who is the greatest angel? A: Jibril, who brought revelation to prophets. Mika'il is over rain and provision, Israfil over the Trumpet, and the Angel of Death over taking souls.",
"질문: 천사들의 우두머리는 누구인가요?",
"지브릴로, 예언자들에게 계시를 전했습니다. 미카일은 비와 양식, 이스라필은 나팔을 맡았습니다."
],
[
"سوال: حج کس شہر میں ہوتا ہے؟",
"إِنَّ أَوَّلَ بَيْتٍ وُضِعَ لِلنَّاسِ لَلَّذِي بِبَكَّةَ مُبَارَكًا",
"سوال: حج کہاں ہوتا ہے؟ جواب: مکہ مکرمہ میں، جہاں اللہ کا گھر کعبہ ہے — لوگوں کے لیے بنایا گیا پہلا گھر، برکت والا (آل عمران 3:96)۔ حاجی عرفات، مزدلفہ اور منیٰ بھی جاتے ہیں۔",
"Quran 3:96-97",
"Question: In Which City Is Hajj?",
"Q: Where is Hajj performed? A: In Makkah, where Allah's House, the Kaaba, stands — the first House established for people, blessed (3:96). Pilgrims also go to Arafat, Muzdalifah and Mina.",
"질문: 하지는 어느 도시에서 하나요?",
"메카에서 하며, 그곳에 카바가 있습니다(3:96). 아라파트, 무즈달리파, 미나에도 갑니다."
],
[
"سوال: قرآن میں کتنی سورتیں ہیں؟",
"إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّا لَهُ لَحَافِظُونَ",
"سوال: قرآن مجید میں کتنی سورتیں ہیں؟ جواب: 114 سورتیں، سب سے لمبی سورۃ البقرہ اور سب سے چھوٹی سورۃ الکوثر۔ اللہ نے قرآن کی حفاظت کا وعدہ کیا ہے (الحجر 15:9)۔",
"Quran 15:9",
"Question: How Many Surahs in the Quran?",
"Q: How many surahs? A: 114; longest is Al-Baqarah, shortest Al-Kawthar. Allah promised to guard the Quran (15:9).",
"질문: 꾸란에는 몇 개의 수라가 있나요?",
"114개이며 가장 긴 것은 알바카라, 가장 짧은 것은 알카우사르입니다."
],
[
"سوال: سب سے پہلی وحی کون سی تھی؟",
"اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ",
"سوال: نبی ﷺ پر سب سے پہلے کیا نازل ہوا؟ جواب: سورۃ العلق کی پہلی پانچ آیات: «پڑھو اپنے رب کے نام سے جس نے پیدا کیا»۔ اس لیے اسلام میں علم کی بڑی اہمیت ہے۔",
"Quran 96:1-5; Sahih al-Bukhari 3",
"Question: What Was the First Revelation?",
"Q: What was first revealed to the Prophet ﷺ? A: First five verses of Al-Alaq: 'Read in the name of your Lord who created.' Hence knowledge is greatly honoured in Islam.",
"질문: 첫 계시는 무엇이었나요?",
"알알라크 장 첫 다섯 구절 '읽으라, 창조하신 주님의 이름으로'입니다."
],
[
"سوال: روزہ کس مہینے میں فرض ہے؟",
"الصَّوْمُ لِي وَأَنَا أَجْزِي بِهِ",
"سوال: روزے کس مہینے میں رکھتے ہیں؟ جواب: رمضان میں، جس میں قرآن نازل ہوا (البقرہ 2:185)۔ سحری کھا کر فجر سے مغرب تک کھانے پینے سے رکتے ہیں اور افطار پر شکر کرتے ہیں۔",
"Quran 2:183-185",
"Question: In Which Month Is Fasting Obligatory?",
"Q: In which month do we fast? A: Ramadan, in which the Quran was revealed (2:185). We eat suhur, abstain from Fajr to Maghrib, and break fast with gratitude.",
"질문: 단식은 어느 달에 의무인가요?",
"라마단이며 꾸란이 계시된 달입니다(2:185)."
],
[
"سوال: جمعہ کا دن کیوں خاص ہے؟",
"يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا نُودِيَ لِلصَّلَاةِ مِن يَوْمِ الْجُمُعَةِ فَاسْعَوْا إِلَىٰ ذِكْرِ اللَّهِ",
"سوال: جمعہ کی خاصیت کیا ہے؟ جواب: جمعہ مسلمانوں کا ہفتہ وار اجتماع ہے؛ اذان ہو تو نماز و خطبے کے لیے جلدی جاؤ اور کاروبار چھوڑ دو (الجمعہ 62:9)۔ اس دن سورۃ الکہف اور درود کی فضیلت ہے۔",
"Quran 62:9; Sahih Muslim 854",
"Question: Why Is Friday Special?",
"Q: What is special about Friday? A: It is Muslims' weekly gathering; when called, hasten to prayer and sermon and leave trade (62:9). Surah Al-Kahf and salawat are virtuous this day.",
"질문: 금요일은 왜 특별한가요?",
"무슬림의 주간 모임으로, 부름받으면 예배로 서두르고 거래를 놓아야 합니다(62:9)."
],
[
"سوال: صدقہ کسے کہتے ہیں؟",
"كُلُّ مَعْرُوفٍ صَدَقَةٌ",
"سوال: کیا صدقہ صرف پیسہ ہے؟ جواب: نہیں؛ آپ ﷺ نے فرمایا: «ہر نیکی صدقہ ہے» — مسکرانا، راستہ بتانا، تکلیف دہ چیز ہٹانا، اچھی بات کہنا سب صدقہ ہے۔",
"Sahih al-Bukhari 6021; Sahih Muslim 1009",
"Question: What Is Sadaqah?",
"Q: Is charity only money? A: No; 'Every good deed is charity' — smiling, guiding the way, removing harm, speaking kindly are all sadaqah.",
"질문: 사다카란 무엇인가요?",
"돈만이 아닙니다. '모든 선행이 사다카이다' — 미소, 길 안내, 해악 제거도 포함됩니다."
],
[
"سوال: ماں باپ کی خدمت کا اجر کیا ہے؟",
"الْجَنَّةُ تَحْتَ أَقْدَامِ الْأُمَّهَاتِ",
"سوال: والدین کے ساتھ کیسا سلوک ہو؟ جواب: اللہ نے اپنی عبادت کے بعد والدین سے حسنِ سلوک کا حکم دیا، انہیں «اف» تک نہ کہو اور نرمی سے بات کرو (الاسراء 17:23)۔ ماں کے قدموں تلے جنت ہے۔",
"Quran 17:23-24; Sunan an-Nasa'i 3104",
"Question: Reward for Serving Parents",
"Q: How should we treat parents? A: After worshipping Him, Allah commanded kindness to parents; do not say even 'uff' and speak gently (17:23). Paradise lies under the mother's feet.",
"질문: 부모 섬김의 보상은?",
"알라 예배 다음으로 부모에게 친절하라고 명하셨고 '우프'조차 말하지 말라 하셨습니다(17:23)."
],
[
"سوال: جھوٹ کیوں برا ہے؟",
"عَلَيْكُمْ بِالصِّدْقِ فَإِنَّ الصِّدْقَ يَهْدِي إِلَى الْبِرِّ",
"سوال: سچ اور جھوٹ کا انجام کیا ہے؟ جواب: آپ ﷺ نے فرمایا: «سچ نیکی کی طرف لے جاتا ہے اور نیکی جنت کی طرف؛ جھوٹ برائی کی طرف لے جاتا ہے اور برائی آگ کی طرف»۔",
"Sahih al-Bukhari 6094; Sahih Muslim 2607",
"Question: Why Is Lying Bad?",
"Q: What do truth and lies lead to? A: 'Truth leads to righteousness and righteousness to Paradise; lying leads to wickedness and wickedness to the Fire.'",
"질문: 거짓말은 왜 나쁜가요?",
"진실은 의로움과 천국으로, 거짓은 악과 불로 이끕니다."
],
[
"سوال: کھانے کے آداب کیا ہیں؟",
"يَا غُلَامُ سَمِّ اللَّهَ، وَكُلْ بِيَمِينِكَ، وَكُلْ مِمَّا يَلِيكَ",
"سوال: کھانا کیسے کھائیں؟ جواب: بسم اللہ کہو، دائیں ہاتھ سے کھاؤ اور اپنے سامنے سے کھاؤ — آپ ﷺ نے حضرت عمر بن ابی سلمہ رضی اللہ عنہ کو یہ سکھایا۔ کھانے میں عیب نہ نکالو اور شکر کرو۔",
"Sahih al-Bukhari 5376; Sahih Muslim 2022",
"Question: Manners of Eating",
"Q: How should we eat? A: Say Bismillah, eat with the right hand and from what is in front of you — taught to Umar ibn Abi Salamah. Do not criticise food; be grateful.",
"질문: 식사 예절은 무엇인가요?",
"비스밀라를 말하고 오른손으로 자기 앞의 것을 먹으세요. 음식을 헐뜯지 말고 감사하세요."
],
[
"سوال: سلام کا جواب کیسے دیں؟",
"وَإِذَا حُيِّيتُم بِتَحِيَّةٍ فَحَيُّوا بِأَحْسَنَ مِنْهَا أَوْ رُدُّوهَا",
"سوال: کوئی السلام علیکم کہے تو؟ جواب: وعلیکم السلام ورحمۃ اللہ وبرکاتہ کہو — اس سے بہتر یا اتنا ہی جواب دو (النساء 4:86)۔ سلام پھیلانا محبت بڑھاتا ہے۔",
"Quran 4:86; Sahih Muslim 54",
"Question: How to Reply to Salam",
"Q: If someone says Assalamu alaikum? A: Reply Wa alaikum assalam wa rahmatullah wa barakatuh — better or equal (4:86). Spreading salam increases love.",
"질문: 살람에 어떻게 답하나요?",
"와 알라이쿰 앗살람 와 라흐마툴라 와 바라카투후라고 더 좋게 또는 같게 답하세요(4:86)."
],
[
"سوال: اللہ کے سب سے پیارے نام کون سے ہیں؟",
"إِنَّ لِلَّهِ تِسْعَةً وَتِسْعِينَ اسْمًا",
"سوال: اللہ کے کتنے نام ہیں؟ جواب: آپ ﷺ نے فرمایا اللہ کے ننانوے نام ہیں، جو انہیں یاد کرے (سمجھ کر عمل کرے) جنت میں داخل ہوگا۔ الرحمٰن، الرحیم، الملک، القدوس، السلام ان میں سے ہیں۔",
"Sahih al-Bukhari 2736; Sahih Muslim 2677",
"Question: Allah's Beautiful Names",
"Q: How many names has Allah? A: Ninety-nine; whoever learns them (understanding and acting) enters Paradise. Ar-Rahman, Ar-Rahim, Al-Malik, Al-Quddus, As-Salam are among them.",
"질문: 알라의 아름다운 이름은?",
"아흔아홉 가지이며 배우고 실천하는 자는 천국에 들어갑니다. 아르라흐만, 아르라힘 등이 있습니다."
]
]
);

})();
