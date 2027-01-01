/* Sunnah With Zohaib — add-ulama.js (2027-01-01, Sir ka hukm)
   Paanch naye folders: Silsila-e-Nasab, Sahaba Karam (ilm ka silsila),
   Tabi'een, Charon Imam aur shagird, Muhaddiseen. Darakht wali tartib:
   Nabi ﷺ se Sahaba, Tabi'een, Imam, Muhaddiseen tak.
   Format add-content-dec28.js jaisa: DATA/TR/EXTRA_F/F.
   Har item source ke saath; nasab mein ikhtilaf wazeh likha hai.
   Urdu/English/Korean mukammal; baqi languages mein English fallback
   app ka maujooda rule hai, khaali screen kabhi nahi. */
(function(){
if(typeof DATA==='undefined'||typeof TR==='undefined')return;
var ULAMA_F={"nasab": {"en": ["Lineage of Muhammad ﷺ", "The agreed chain from Abdullah to Adnan, then to Ibrahim and Adam with the disagreement explained"], "ko": ["무함마드 ﷺ의 계보", "압둘라부터 아드난까지 합의된 계보, 이후 이브라힘과 아담까지 이견 설명 포함"]}, "sahabaSilsila": {"en": ["The Companions — Chain of Knowledge", "Companions who took knowledge from the Prophet ﷺ, their teachers, students and sources"], "ko": ["교우들 — 지식의 계보", "예언자 ﷺ에게서 지식을 받은 교우들, 그들의 스승과 제자와 출처"]}, "tabieen": {"en": ["The Tabi'een", "The generation that learned from the Companions — imams of Madinah, Makkah, Kufa and Basra"], "ko": ["타비인", "교우들에게서 배운 세대 — 메디나, 메카, 쿠파, 바스라의 이맘들"]}, "imam": {"en": ["The Four Imams and Their Students", "Abu Hanifa, Malik, ash-Shafi'i and Ahmad, with their famous students and books"], "ko": ["네 이맘과 그들의 제자들", "아부 하니파, 말릭, 앗샤피이, 아흐마드와 유명한 제자들 및 저서"]}, "muhaddiseen": {"en": ["The Great Muhadditheen", "Imams who collected hadith, from al-Bukhari and Muslim to Ibn Hajar, with their books"], "ko": ["위대한 하디스 학자들", "알부카리와 무슬림부터 이븐 하자르까지 하디스를 수집한 이맘들과 저서"]}};
if(typeof EXTRA_F!=='undefined')Object.assign(EXTRA_F,ULAMA_F);
if(typeof F!=='undefined')Object.assign(F,ULAMA_F);
function makeFolder(key,title,icon,desc,rows){
  if(DATA[key])return;
  DATA[key]={title:title,icon:icon,desc:desc,items:[]};
  rows.forEach(function(r,idx){
    DATA[key].items.push({n:r[0],c:1,a:r[1],u:r[2],i:'حوالہ: '+r[3]});
    TR[key+':'+idx]={ne:r[4],ue:r[5],ie:'Source: '+r[3],
                     nk:r[6],uk:r[7],ik:'출처: '+r[3]};
  });
}
/* ===== nasab: 8 items ===== */
makeFolder("nasab","سلسلۂ نسبِ محمد ﷺ","🌙","عبداللہ سے عدنان تک متفق علیہ سلسلہ، پھر ابراہیم و آدم علیہما السلام تک اختلاف کی وضاحت کے ساتھ",
[
 [
  "🌙 سلسلۂ نسب — تعارف اور حدیث",
  "نَسَبُ النَّبِيِّ ﷺ",
  "نبی کریم ﷺ کا نسب تین حصوں میں بیان کیا جاتا ہے: پہلا حصہ آپ ﷺ سے عدنان تک، جس پر سیرت اور نسب کے تمام علما متفق ہیں۔ دوسرا حصہ عدنان سے ابراہیم علیہ السلام تک، جس کے ناموں اور تعداد میں اختلاف ہے۔ تیسرا حصہ ابراہیم علیہ السلام سے آدم علیہ السلام تک، جس میں بعض باتیں درست نہیں مانی جاتیں۔ آپ ﷺ نے فرمایا: اللہ نے اسماعیل کی اولاد میں سے کنانہ کو چنا، کنانہ میں سے قریش کو، قریش میں سے بنو ہاشم کو، اور بنو ہاشم میں سے مجھے چنا۔",
  "Sahih Muslim 2276; Safiur Rahman Mubarakpuri, Ar-Raheeq Al-Makhtum, Nasab an-Nabi",
  "🌙 The Lineage — Introduction and Hadith",
  "The lineage of the Prophet ﷺ is described in three parts: first, from him to Adnan, agreed by all scholars of seerah and genealogy; second, from Adnan to Ibrahim (peace be upon him), where names and numbers differ; third, from Ibrahim to Adam (peace be upon them), which contains matters not considered sound. He ﷺ said: Allah chose Kinanah from the children of Isma'il, Quraysh from Kinanah, Banu Hashim from Quraysh, and me from Banu Hashim.",
  "🌙 계보 — 소개와 하디스",
  "예언자 ﷺ의 계보는 세 부분으로 설명됩니다. 첫째는 그분부터 아드난까지로 모든 학자가 동의합니다. 둘째는 아드난부터 이브라힘(그에게 평화가 있기를)까지로 이름과 수에 이견이 있습니다. 셋째는 이브라힘부터 아담까지로 정확하지 않은 내용이 포함되어 있습니다. 그분 ﷺ은 알라께서 이스마일의 자손 중 키나나를, 키나나 중 쿠라이시를, 쿠라이시 중 바누 하심을, 바누 하심 중 나를 선택하셨다고 말씀하셨습니다."
 ],
 [
  "🌙 متفق علیہ سلسلہ — محمد ﷺ سے عدنان تک",
  "مُحَمَّدُ بْنُ عَبْدِ اللَّهِ بْنِ عَبْدِ الْمُطَّلِبِ بْنِ هَاشِمٍ بْنِ عَبْدِ مَنَافٍ بْنِ قُصَيٍّ بْنِ كِلَابٍ بْنِ مُرَّةَ بْنِ كَعْبٍ بْنِ لُؤَيٍّ بْنِ غَالِبٍ بْنِ فِهْرٍ بْنِ مَالِكٍ بْنِ النَّضْرِ بْنِ كِنَانَةَ بْنِ خُزَيْمَةَ بْنِ مُدْرِكَةَ بْنِ إِلْيَاسَ بْنِ مُضَرَ بْنِ نِزَارٍ بْنِ مَعَدٍّ بْنِ عَدْنَانَ",
  "یہ اکیس پشتوں کا سلسلہ ہے جس پر تمام علما متفق ہیں: محمد ﷺ بن عبداللہ، بن عبدالمطلب (اصل نام شیبہ)، بن ہاشم (اصل نام عمرو)، بن عبد مناف (اصل نام مغیرہ)، بن قصی (اصل نام زید)، بن کلاب، بن مرہ، بن کعب، بن لؤی، بن غالب، بن فہر، بن مالک، بن نضر (اصل نام قیس)، بن کنانہ، بن خزیمہ، بن مدرکہ (اصل نام عامر)، بن الیاس، بن مضر، بن نزار، بن معد، بن عدنان۔ امام بخاری نے یہی سلسلہ اپنی صحیح میں ذکر کیا ہے۔",
  "Sahih al-Bukhari, Kitab Manaqib al-Ansar, Bab Mab'ath an-Nabi ﷺ; Ibn Hisham, As-Seerah an-Nabawiyyah 1/1-2; Ar-Raheeq Al-Makhtum",
  "🌙 The Agreed Chain — Muhammad ﷺ to Adnan",
  "This is the chain of twenty-one generations agreed by all scholars: Muhammad ﷺ ibn Abdullah, ibn Abd al-Muttalib (named Shaybah), ibn Hashim (named Amr), ibn Abd Manaf (named al-Mughirah), ibn Qusayy (named Zayd), ibn Kilab, ibn Murrah, ibn Ka'b, ibn Lu'ayy, ibn Ghalib, ibn Fihr, ibn Malik, ibn an-Nadr (named Qays), ibn Kinanah, ibn Khuzaymah, ibn Mudrikah (named Amir), ibn Ilyas, ibn Mudar, ibn Nizar, ibn Ma'add, ibn Adnan. Imam al-Bukhari recorded this same chain in his Sahih.",
  "🌙 합의된 계보 — 무함마드 ﷺ부터 아드난까지",
  "이것은 모든 학자가 동의하는 21세대의 계보입니다: 무함마드 ﷺ 이븐 압둘라, 이븐 압드 알무탈립(본명 샤이바), 이븐 하심(본명 아므르), 이븐 압드 마나프(본명 알무기라), 이븐 쿠사이(본명 자이드), 이븐 킬라브, 이븐 무라, 이븐 카브, 이븐 루아이, 이븐 갈립, 이븐 피흐르, 이븐 말릭, 이븐 안나드르(본명 카이스), 이븐 키나나, 이븐 쿠자이마, 이븐 무드리카(본명 아미르), 이븐 일야스, 이븐 무다르, 이븐 니자르, 이븐 마아드, 이븐 아드난. 이맘 알부카리가 자신의 사히흐에 이 계보를 기록했습니다."
 ],
 [
  "🌙 والدین اور دادا — عبداللہ، آمنہ اور عبدالمطلب",
  "عَبْدُ اللَّهِ بْنُ عَبْدِ الْمُطَّلِبِ، آمِنَةُ بِنْتُ وَهْبٍ",
  "والد حضرت عبداللہ بن عبدالمطلب تھے، جن کی وفات آپ ﷺ کی ولادت سے پہلے ہو گئی تھی۔ والدہ حضرت آمنہ بنت وہب بن عبد مناف بن زہرہ بن کلاب تھیں؛ اس طرح والدہ کا سلسلہ کلاب پر والد کے سلسلے سے مل جاتا ہے۔ دادا عبدالمطلب مکہ کے سردار تھے، انہوں نے زمزم کا کنواں دوبارہ کھودا، اور ولادت کے بعد آپ ﷺ کی پرورش کی؛ ان کی وفات کے بعد چچا ابو طالب نے کفالت کی۔",
  "Ibn Hisham, As-Seerah an-Nabawiyyah; Ar-Raheeq Al-Makhtum, Nasab an-Nabi wa Usratuh",
  "🌙 Parents and Grandfather — Abdullah, Aminah and Abd al-Muttalib",
  "His father was Abdullah ibn Abd al-Muttalib, who passed away before his birth. His mother was Aminah bint Wahb ibn Abd Manaf ibn Zuhrah ibn Kilab; her line thus joins his father's at Kilab. His grandfather Abd al-Muttalib was a chief of Makkah who re-dug the well of Zamzam and raised him after his birth; after the grandfather's death, his uncle Abu Talib cared for him.",
  "🌙 부모와 할아버지 — 압둘라, 아미나, 압드 알무탈립",
  "그분의 아버지는 압둘라 이븐 압드 알무탈립으로, 그분이 태어나기 전에 별세했습니다. 어머니는 아미나 빈트 와흐브 이븐 압드 마나프 이븐 주흐라 이븐 킬라브로, 어머니의 계보는 킬라브에서 아버지의 계보와 만납니다. 할아버지 압드 알무탈립은 잠잠 우물을 다시 판 메카의 지도자였으며 그분을 키웠고, 할아버지가 별세한 후 삼촌 아부 탈립이 돌보았습니다."
 ],
 [
  "🌙 ہاشم، عبد مناف اور قصی — قریش کی سرداری",
  "هَاشِمٌ، عَبْدُ مَنَافٍ، قُصَيٌّ",
  "قصی بن کلاب نے قریش کو مکہ میں جمع کیا، دارالندوہ بنایا اور حجاج کی خدمت کا نظام قائم کیا۔ ان کے بیٹے عبد مناف کی اولاد میں ہاشم ہوئے، جن سے بنو ہاشم کا خاندان ہے؛ ہاشم نے سردی اور گرمی کے تجارتی سفر (رحلۃ الشتاء والصیف) کا آغاز کیا اور حاجیوں کو کھانا کھلانے کی خدمت سنبھالی۔ اسی لیے آپ ﷺ کا خاندان ہاشمی کہلاتا ہے۔",
  "Ibn Hisham, As-Seerah an-Nabawiyyah; Ibn Kathir, Al-Bidayah wan-Nihayah; Ar-Raheeq Al-Makhtum",
  "🌙 Hashim, Abd Manaf and Qusayy — Leadership of Quraysh",
  "Qusayy ibn Kilab gathered Quraysh in Makkah, built Dar an-Nadwah and organised the service of the pilgrims. Among the descendants of his son Abd Manaf was Hashim, from whom the clan of Banu Hashim comes; Hashim began the winter and summer trade journeys and took charge of feeding the pilgrims. This is why the Prophet's ﷺ family is called Hashimi.",
  "🌙 하심, 압드 마나프, 쿠사이 — 쿠라이시의 지도력",
  "쿠사이 이븐 킬라브는 쿠라이시를 메카에 모으고 다르 안나드와를 세워 순례자 봉사를 조직했습니다. 그의 아들 압드 마나프의 후손 중 하심이 있었고, 그로부터 바누 하심 가문이 나왔습니다. 하심은 겨울과 여름 무역 여행을 시작하고 순례자들에게 음식을 제공하는 일을 맡았습니다. 그래서 예언자 ﷺ의 가문은 하시미라고 불립니다."
 ],
 [
  "🌙 فہر (قریش)، کنانہ اور عدنان",
  "فِهْرٌ، كِنَانَةُ، عَدْنَانُ",
  "فہر بن مالک کو قریش کا لقب دیا جاتا ہے اور قبیلہ قریش انہی کی طرف منسوب ہے، اگرچہ بعض علما نضر بن کنانہ کو قریش کی اصل کہتے ہیں — یہاں اختلاف ہے۔ کنانہ بن خزیمہ کا ذکر حدیث میں بھی آیا ہے کہ اللہ نے اسماعیل علیہ السلام کی اولاد میں سے کنانہ کو چنا۔ عدنان شمالی عرب کے قبائل کے جدِ اعلیٰ ہیں اور متفق علیہ سلسلہ انہی پر ختم ہوتا ہے؛ اس سے آگے کے ناموں میں اختلاف ہے۔",
  "Sahih Muslim 2276; Ibn Hisham, As-Seerah an-Nabawiyyah; Ar-Raheeq Al-Makhtum",
  "🌙 Fihr (Quraysh), Kinanah and Adnan",
  "Fihr ibn Malik is given the title Quraysh and the tribe is ascribed to him, though some scholars trace Quraysh to an-Nadr ibn Kinanah — there is disagreement here. Kinanah ibn Khuzaymah is mentioned in the hadith that Allah chose Kinanah from the children of Isma'il (peace be upon him). Adnan is the ancestor of the northern Arab tribes, and the agreed chain ends with him; names beyond him are disputed.",
  "🌙 피흐르(쿠라이시), 키나나, 아드난",
  "피흐르 이븐 말릭은 쿠라이시라는 칭호를 받았고 부족은 그에게 귀속되지만, 일부 학자는 쿠라이시를 안나드르 이븐 키나나로 거슬러 올라갑니다. 여기에는 이견이 있습니다. 키나나 이븐 쿠자이마는 알라께서 이스마일(그에게 평화가 있기를)의 자손 중 키나나를 선택하셨다는 하디스에 언급됩니다. 아드난은 북부 아랍 부족의 조상이며 합의된 계보는 그에게서 끝납니다. 그 이후의 이름은 논쟁 중입니다."
 ],
 [
  "🌙 عدنان سے اسماعیل علیہ السلام تک — یہاں اختلاف ہے",
  "عَدْنَانُ بْنُ أُدَدَ بْنِ مُقَوِّمٍ بْنِ نَاحُورَ بْنِ تَيْرَحَ بْنِ يَعْرُبَ بْنِ يَشْجُبَ بْنِ نَابِتٍ بْنِ إِسْمَاعِيلَ بْنِ إِبْرَاهِيمَ عَلَيْهِمَا السَّلَامُ",
  "تمام علما متفق ہیں کہ عدنان اسماعیل بن ابراہیم علیہما السلام کی اولاد میں سے ہیں، لیکن درمیان کے ناموں اور تعداد میں بڑا اختلاف ہے: ابن اسحاق نے سات نام دیے ہیں — عدنان بن ادد بن مقوم بن ناحور بن تیرح بن یعرب بن یشجب بن نابت بن اسماعیل۔ دوسری روایات میں تیس سے چالیس تک نام آتے ہیں اور سلسلہ قیدار بن اسماعیل سے گزرتا ہے۔ عروہ بن زبیر رحمہ اللہ نے فرمایا کہ عدنان سے آگے کا نسب کسی کو یقینی طور پر معلوم نہیں۔ اس لیے یہ حصہ اختلاف کے ساتھ ہی لکھا جاتا ہے۔",
  "Ibn Hisham, As-Seerah an-Nabawiyyah (from Ibn Ishaq); adh-Dhahabi, Siyar A'lam an-Nubala; Ar-Raheeq Al-Makhtum",
  "🌙 From Adnan to Isma'il — Here There Is Disagreement",
  "All scholars agree Adnan descends from Isma'il ibn Ibrahim (peace be upon them), but the names and number between them differ greatly: Ibn Ishaq gave seven — Adnan ibn Udad ibn Muqawwim ibn Nahur ibn Tayrah ibn Ya'rub ibn Yashjub ibn Nabit ibn Isma'il. Other reports give thirty to forty names, passing through Qaydar ibn Isma'il. Urwah ibn az-Zubayr said no one knows the lineage beyond Adnan with certainty. So this part is written with the disagreement stated.",
  "🌙 아드난부터 이스마일까지 — 여기에 이견이 있습니다",
  "모든 학자는 아드난이 이스마일 이븐 이브라힘(그들에게 평화가 있기를)의 후손이라는 데 동의하지만, 그 사이의 이름과 수는 크게 다릅니다. 이븐 이스하크는 일곱 명을 제시했습니다: 아드난 이븐 우다드 이븐 무카윔 이븐 나후르 이븐 타이라흐 이븐 야으루브 이븐 야슈주브 이븐 나비트 이븐 이스마일. 다른 전승은 30~40명을 제시하며 카이다르 이븐 이스마일을 거칩니다. 우르와 이븐 아즈주바이르는 아드난 이후의 계보를 확실히 아는 사람은 없다고 말했습니다. 그래서 이 부분은 이견을 밝히며 기록됩니다."
 ],
 [
  "🌙 ابراہیم علیہ السلام سے آدم علیہ السلام تک — احتیاط کے ساتھ",
  "إِبْرَاهِيمُ بْنُ تَارَحَ بْنِ نَاحُورَ بْنِ سَارُوغَ بْنِ رَاعُو بْنِ فَالَخَ بْنِ عَابِرَ بْنِ شَالَخَ بْنِ أَرْفَخْشَدَ بْنِ سَامٍ بْنِ نُوحٍ بْنِ لَامَكَ بْنِ مَتُوشَلَخَ بْنِ أَخْنُوخَ بْنِ يَرْدَ بْنِ مَهْلَائِيلَ بْنِ قَيْنَانَ بْنِ أَنُوشَ بْنِ شِيثَ بْنِ آدَمَ عَلَيْهِمُ السَّلَامُ",
  "ابن ہشام وغیرہ نے یہ سلسلہ لکھا ہے: ابراہیم بن تارح (آزر) بن ناحور بن ساروغ بن راعو بن فالخ بن عابر بن شالخ بن ارفخشذ بن سام بن نوح علیہ السلام بن لامک بن متوشلخ بن اخنوخ (کہا جاتا ہے یہی ادریس علیہ السلام ہیں) بن یرد بن مہلائیل بن قینان بن انوش بن شیث بن آدم علیہ السلام۔ علما کہتے ہیں اس حصے کا بیشتر انحصار اہلِ کتاب کی روایات پر ہے اور اس میں بعض باتیں درست نہیں، اس لیے اسے یقینی نسب نہیں کہا جاتا۔ قرآن نے یہ فہرست نہیں دی۔",
  "Ibn Hisham, As-Seerah an-Nabawiyyah; Ar-Raheeq Al-Makhtum (third part of the lineage)",
  "🌙 From Ibrahim to Adam — With Caution",
  "Ibn Hisham and others recorded this chain: Ibrahim ibn Tarih (Azar) ibn Nahur ibn Sarugh ibn Ra'u ibn Falakh ibn Abir ibn Shalakh ibn Arfakhshad ibn Sam ibn Nuh (peace be upon him) ibn Lamak ibn Mattushalakh ibn Akhnukh (said to be Idris, peace be upon him) ibn Yard ibn Mahla'il ibn Qaynan ibn Anush ibn Shith ibn Adam (peace be upon him). Scholars say this part rests mostly on reports of the People of the Book and contains matters that are not sound, so it is not called a certain lineage. The Quran does not give this list.",
  "🌙 이브라힘부터 아담까지 — 주의와 함께",
  "이븐 히샴 등은 이 계보를 기록했습니다: 이브라힘 이븐 타리흐(아자르) 이븐 나후르 이븐 사루그 이븐 라우 이븐 팔라흐 이븐 아비르 이븐 샬라흐 이븐 아르파흐샤드 이븐 삼 이븐 누흐(그에게 평화가 있기를) 이븐 라마크 이븐 마투샬라흐 이븐 아흐누흐(이드리스라고 전해짐) 이븐 야르드 이븐 마흘라일 이븐 카이난 이븐 아누쉬 이븐 시스 이븐 아담(그에게 평화가 있기를). 학자들은 이 부분이 주로 성서의 백성의 전승에 의존하며 정확하지 않은 내용이 포함되어 있어 확실한 계보라고 부르지 않는다고 말합니다. 꾸란은 이 목록을 제시하지 않습니다."
 ],
 [
  "🌙 خلاصہ — یقینی سلسلہ کہاں تک ہے",
  "خُلَاصَةُ النَّسَبِ",
  "خلاصہ یہ ہے: محمد ﷺ سے عدنان تک اکیس پشتوں کا سلسلہ متفق علیہ اور یقینی ہے۔ عدنان کا اسماعیل بن ابراہیم علیہما السلام کی اولاد سے ہونا بھی متفق علیہ ہے، لیکن درمیان کے نام مختلف ہیں۔ ابراہیم علیہ السلام سے آدم علیہ السلام تک کی فہرست پرانی روایات سے لی گئی ہے اور اس پر اعتماد نہیں کیا جاتا۔ اسی لیے بڑے علما، امام بخاری سمیت، سلسلہ عدنان پر روک دیتے ہیں۔",
  "Sahih al-Bukhari, Kitab Manaqib al-Ansar; Ar-Raheeq Al-Makhtum; adh-Dhahabi, Siyar A'lam an-Nubala",
  "🌙 Summary — How Far the Certain Chain Goes",
  "In summary: the chain of twenty-one generations from Muhammad ﷺ to Adnan is agreed and certain. That Adnan descends from Isma'il ibn Ibrahim (peace be upon them) is also agreed, but the names between differ. The list from Ibrahim to Adam (peace be upon them) comes from old reports and is not relied upon. That is why the great scholars, including Imam al-Bukhari, stop the chain at Adnan.",
  "🌙 요약 — 확실한 계보는 어디까지인가",
  "요약하면, 무함마드 ﷺ부터 아드난까지 21세대의 계보는 합의되고 확실합니다. 아드난이 이스마일 이븐 이브라힘(그들에게 평화가 있기를)의 후손이라는 것도 합의되었지만 그 사이의 이름은 다릅니다. 이브라힘부터 아담(그들에게 평화가 있기를)까지의 목록은 오래된 전승에서 온 것으로 신뢰하지 않습니다. 그래서 이맘 알부카리를 비롯한 위대한 학자들은 계보를 아드난에서 멈춥니다."
 ]
]);
/* ===== sahabaSilsila: 12 items ===== */
makeFolder("sahabaSilsila","صحابۂ کرام — علم کا سلسلہ","⭐","نبی ﷺ سے علم لینے والے صحابہ، ان کے استاد، شاگرد اور حوالے",
[
 [
  "⭐ نبی کریم ﷺ — حضرت محمد ﷺ",
  "محمد بن عبد الله ﷺ",
  "آپ ﷺ تقریباً 570ء، ہجرت سے 53 سال قبل مکہ میں پیدا ہوئے اور 11ھ/632ء میں مدینہ منورہ میں وفات پائی۔ آپ ﷺ پر اللہ تعالیٰ کی وحی حضرت جبرائیل علیہ السلام کے ذریعے نازل ہوئی، اس لیے آپ تمام صحابہ کرام کے استاد اور علم کے سلسلے کا سرچشمہ ہیں۔ آپ کے شاگردوں میں خلفائے راشدین سمیت ہزاروں صحابہ شامل ہیں۔ آپ کا سب سے بڑا کام قرآن کریم کی تبلیغ، سنت کی تعلیم اور مدینہ میں اسلامی معاشرے کی بنیاد رکھنا ہے۔",
  "Ibn Hisham, As-Seerah an-Nabawiyyah; Sahih al-Bukhari",
  "Prophet Muhammad ﷺ",
  "He was born in Makkah around 570 CE, about fifty-three years before the Hijrah, and died in Madinah in 11 AH/632 CE. Revelation came to him from Allah through Jibreel, so he is the teacher of all the Companions and the source of the chain of knowledge. His students include the rightly guided caliphs and thousands of Companions. His greatest work was conveying the Quran, teaching the Sunnah, and establishing the Islamic society in Madinah.",
  "예언자 무함마드 ﷺ",
  "그는 히즈라보다 약 53년 전인 서기 570년경 메카에서 태어나 11 AH/632년에 메디나에서 세상을 떠났으며, 알라의 계시는 지브릴을 통해 그에게 내려졌습니다. 그는 모든 교우들의 스승이자 지식 전승의 근원이며, 그의 제자에는 정통 칼리프들을 비롯한 수천 명의 교우들이 있습니다. 그는 꾸란을 전하고 순나를 가르치며 메디나에 이슬람 사회를 세웠습니다."
 ],
 [
  "⭐ صحابی — حضرت ابوبکر صدیق رضی اللہ عنہ",
  "أبو بكر الصديق رضي الله عنه",
  "آپ تقریباً 573ء میں مکہ میں پیدا ہوئے اور 13ھ/634ء میں مدینہ میں وفات پائی۔ آپ رسول اللہ ﷺ کے سب سے قریبی ساتھی اور پہلے خلیفہ تھے، آپ نے براہ راست نبی کریم ﷺ سے علم حاصل کیا۔ آپ کے شاگردوں اور روایت کرنے والوں میں حضرت عمر، حضرت عائشہ اور دیگر صحابہ شامل ہیں۔ آپ کا مشہور کام مرتدین کے خلاف جہاد، قرآن کریم کو پہلی مرتبہ ایک مصحف میں جمع کروانا اور اسلامی ریاست کو مضبوط کرنا ہے۔",
  "Ibn Hajar, Al-Isabah; adh-Dhahabi, Siyar A'lam an-Nubala",
  "Abu Bakr as-Siddiq RA",
  "He was born in Makkah around 573 CE and died in Madinah in 13 AH/634 CE. He was the closest companion of the Prophet ﷺ and the first caliph, learning directly from the Prophet ﷺ himself. Those who narrated from him include Umar, Aisha, and other Companions. His famous work includes fighting apostasy, having the Quran collected into one mushaf for the first time, and strengthening the Islamic state.",
  "아부 바크르 앗시디크 (라)",
  "그는 서기 573년경 메카에서 태어나 13 AH/634년에 메디나에서 세상을 떠났으며, 예언자 ﷺ의 가장 가까운 동료이자 첫 번째 칼리프로서 예언자 ﷺ에게서 직접 배웠습니다. 그에게서 전승한 사람들에는 우마르와 아이샤를 비롯한 교우들이 있습니다. 그는 배교 세력과 맞서 싸우고 꾸란을 처음으로 하나의 무스하프로 모으게 했으며 이슬람 국가를 굳건히 했습니다."
 ],
 [
  "⭐ صحابی — حضرت عمر بن خطاب رضی اللہ عنہ",
  "عمر بن الخطاب رضي الله عنه",
  "آپ تقریباً 584ء میں مکہ میں پیدا ہوئے اور 23ھ/644ء میں مدینہ میں شہید ہوئے۔ آپ رسول اللہ ﷺ اور حضرت ابوبکر رضی اللہ عنہ سے علم حاصل کرنے والے دوسرے خلیفہ تھے۔ آپ کے شاگردوں میں حضرت عبداللہ بن عباس، حضرت عبداللہ بن عمر اور بہت سے تابعین شامل ہیں۔ آپ کا مشہور کام اسلامی ریاست کا انتظامی نظام، دیوان، بیت المال اور ہجری تقویم قائم کرنا اور شام، مصر اور فارس کی فتوحات ہیں۔",
  "Ibn Hajar, Al-Isabah; Ibn Sa'd, At-Tabaqat",
  "Umar ibn al-Khattab RA",
  "He was born in Makkah around 584 CE and was martyred in Madinah in 23 AH/644 CE. He was the second caliph and learned from the Prophet ﷺ and from Abu Bakr RA. His students include Abdullah ibn Abbas, Abdullah ibn Umar, and many Tabi'een. His famous work includes establishing the administration of the Islamic state, the diwan, the bayt al-mal, and the Hijri calendar, along with the conquests of Syria, Egypt, and Persia.",
  "우마르 이븐 알카타브 (라)",
  "그는 서기 584년경 메카에서 태어나 23 AH/644년에 메디나에서 순교했으며, 두 번째 칼리프로서 예언자 ﷺ와 아부 바크르에게서 배웠습니다. 그의 제자에는 압둘라 이븐 압바스와 압둘라 이븐 우마르를 비롯한 많은 타비인 학자들이 있습니다. 그는 이슬람 국가의 행정 제도와 디완, 바이트 알말, 히즈라력을 세웠고 시리아와 이집트, 페르시아 정복을 이끌었습니다."
 ],
 [
  "⭐ صحابی — حضرت عثمان بن عفان رضی اللہ عنہ",
  "عثمان بن عفان رضي الله عنه",
  "آپ تقریباً 576ء میں مکہ میں پیدا ہوئے اور 35ھ/656ء میں مدینہ میں شہید ہوئے۔ آپ رسول اللہ ﷺ کے داماد اور تیسرے خلیفہ تھے، آپ نے براہ راست نبی کریم ﷺ سے قرآن اور سنت سیکھی۔ آپ سے روایت کرنے والوں میں حضرت عبداللہ بن عمر اور دیگر صحابہ و تابعین شامل ہیں۔ آپ کا سب سے مشہور کام قرآن کریم کو ایک قراءت پر جمع کر کے مصاحف مختلف شہروں میں بھیجنا اور مسجد نبوی کی توسیع ہے۔",
  "Ibn Hajar, Al-Isabah; adh-Dhahabi, Siyar A'lam an-Nubala",
  "Uthman ibn Affan RA",
  "He was born in Makkah around 576 CE and was martyred in Madinah in 35 AH/656 CE. He was the son-in-law of the Prophet ﷺ and the third caliph, learning the Quran and Sunnah directly from the Prophet ﷺ. Those who narrated from him include Abdullah ibn Umar and other Companions and Tabi'een. His most famous work was standardising the Quran in one mushaf, sending copies to the cities, and expanding the Prophet's Mosque.",
  "우스만 이븐 아판 (라)",
  "그는 서기 576년경 메카에서 태어나 35 AH/656년에 메디나에서 순교했으며, 예언자 ﷺ의 사위이자 세 번째 칼리프로서 예언자 ﷺ에게서 꾸란과 순나를 직접 배웠습니다. 그에게서 전승한 사람들에는 압둘라 이븐 우마르와 다른 교우 및 타비인들이 있습니다. 그는 꾸란을 하나의 무스하프로 통일해 각 도시에 사본을 보냈고 예언자의 모스크를 확장한 것으로 유명합니다."
 ],
 [
  "⭐ صحابی — حضرت علی بن ابی طالب رضی اللہ عنہ",
  "علي بن أبي طالب رضي الله عنه",
  "آپ تقریباً 600ء میں مکہ میں پیدا ہوئے اور 40ھ/661ء میں کوفہ میں شہید ہوئے۔ آپ رسول اللہ ﷺ کے چچا زاد بھائی، داماد اور چوتھے خلیفہ تھے، بچپن سے نبی کریم ﷺ کی تربیت میں رہے۔ آپ کے شاگردوں میں حضرت عبداللہ بن عباس، حسن بصری اور کوفہ کے بہت سے تابعین شامل ہیں۔ آپ کا مشہور کام قضا، فقہ اور تفسیر میں گہرا علم اور نہج البلاغہ سے منسوب خطبات ہیں، اگرچہ اس کتاب کی نسبت میں اہل علم کا اختلاف ہے۔",
  "Ibn Hajar, Al-Isabah; adh-Dhahabi, Siyar A'lam an-Nubala",
  "Ali ibn Abi Talib RA",
  "He was born in Makkah around 600 CE and was martyred in Kufa in 40 AH/661 CE. He was the cousin and son-in-law of the Prophet ﷺ and the fourth caliph, raised from childhood under the Prophet's ﷺ care. His students include Abdullah ibn Abbas, Hasan al-Basri, and many Tabi'een of Kufa. He is famous for deep knowledge of judgements, fiqh, and tafsir, and for sermons attributed in Nahj al-Balagha, though scholars differ about that attribution.",
  "알리 이븐 아비 탈리브 (라)",
  "그는 서기 600년경 메카에서 태어나 40 AH/661년에 쿠파에서 순교했으며, 예언자 ﷺ의 사촌이자 사위이고 네 번째 칼리프로서 어린 시절부터 예언자 ﷺ의 보살핌 아래 자랐습니다. 그의 제자에는 압둘라 이븐 압바스와 하산 알바스리를 비롯한 쿠파의 많은 타비인들이 있습니다. 그는 판결과 피끄, 타프시르에 깊은 지식을 가졌으며 나흐즈 알발라가에 귀속된 설교로도 알려져 있으나 그 귀속에 대해서는 학자들의 의견이 다릅니다."
 ],
 [
  "⭐ صحابیہ — حضرت عائشہ بنت ابی بکر رضی اللہ عنہا",
  "عائشة بنت أبي بكر رضي الله عنها",
  "آپ تقریباً 613/614ء میں مکہ میں پیدا ہوئیں اور 58ھ/678ء میں مدینہ میں وفات پائیں۔ آپ رسول اللہ ﷺ کی زوجہ اور حضرت ابوبکر رضی اللہ عنہ کی صاحبزادی تھیں، آپ نے براہ راست نبی کریم ﷺ سے دین سیکھا۔ آپ کے مشہور شاگردوں میں عروہ بن زبیر، قاسم بن محمد اور مسروق شامل ہیں۔ آپ کا مشہور کام دو ہزار سے زائد احادیث روایت کرنا اور فقہ، فرائض اور سیرت میں صحابہ کی رہنمائی کرنا ہے۔",
  "Ibn Hajar, Al-Isabah; adh-Dhahabi, Siyar A'lam an-Nubala",
  "Aisha bint Abi Bakr RA",
  "She was born in Makkah around 613/614 CE and died in Madinah in 58 AH/678 CE. She was the wife of the Prophet ﷺ and daughter of Abu Bakr RA, learning the religion directly from the Prophet ﷺ. Her famous students include Urwa ibn az-Zubayr, Qasim ibn Muhammad, and Masruq. Her famous work was narrating more than two thousand hadith and guiding the Companions in fiqh, inheritance law, and seerah.",
  "아이샤 빈트 아비 바크르 (라)",
  "그녀는 서기 613/614년경 메카에서 태어나 58 AH/678년에 메디나에서 세상을 떠났으며, 예언자 ﷺ의 아내이자 아부 바크르의 딸로서 예언자 ﷺ에게서 종교를 직접 배웠습니다. 그녀의 유명한 제자에는 우르와 이븐 아즈주바이르와 카심 이븐 무함마드, 마스루크가 있습니다. 그녀는 2천 개가 넘는 하디스를 전승했고 피끄와 상속법, 시라 분야에서 교우들을 지도했습니다."
 ],
 [
  "⭐ صحابی — حضرت عبداللہ بن مسعود رضی اللہ عنہ",
  "عبد الله بن مسعود رضي الله عنه",
  "آپ مکہ میں اسلام کے ابتدائی دور میں مسلمان ہوئے اور 32ھ/652-653ء میں مدینہ میں وفات پائی، پیدائش کا سال یقینی طور پر معلوم نہیں۔ آپ رسول اللہ ﷺ کے خادم اور قریبی ساتھی تھے اور حضرت عمر رضی اللہ عنہ نے آپ کو کوفہ بھیجا۔ آپ کے مشہور شاگردوں میں علقمہ بن قیس، اسود بن یزید اور مسروق شامل ہیں۔ آپ کا مشہور کام کوفہ میں فقہ و قراءت کے مدرسے کی بنیاد رکھنا ہے۔",
  "Ibn Hajar, Al-Isabah; Ibn Sa'd, At-Tabaqat",
  "Abdullah ibn Masud RA",
  "He accepted Islam in Makkah in its early period and died in Madinah in 32 AH/652-653 CE; his birth year is not known with certainty. He was a servant and close companion of the Prophet ﷺ, and Umar RA sent him to Kufa. His famous students include Alqama ibn Qays, Aswad ibn Yazid, and Masruq. His famous work was founding the school of fiqh and qira'at in Kufa, which shaped later Iraqi scholarship.",
  "압둘라 이븐 마스우드 (라)",
  "그는 메카에서 이슬람 초기 시기에 무슬림이 되었고 32 AH/652-653년에 메디나에서 세상을 떠났으며 출생 연도는 정확히 알려져 있지 않고, 예언자 ﷺ의 시종이자 가까운 동료로서 우마르에 의해 쿠파로 보내졌습니다. 그의 유명한 제자에는 알카마 이븐 카이스와 아스와드 이븐 야지드, 마스루크가 있습니다. 그는 쿠파에 피끄와 키라아트 학파의 기초를 세운 것으로 유명합니다."
 ],
 [
  "⭐ صحابی — حضرت عبداللہ بن عباس رضی اللہ عنہما",
  "عبد الله بن عباس رضي الله عنهما",
  "آپ تقریباً 619ء میں مکہ میں پیدا ہوئے اور 68ھ/687-688ء میں طائف میں وفات پائی۔ آپ رسول اللہ ﷺ کے چچا زاد بھائی تھے اور نبی کریم ﷺ نے آپ کے لیے قرآن کی فہم کی دعا فرمائی، بعد میں آپ نے بڑے صحابہ سے بھی علم لیا۔ آپ کے مشہور شاگردوں میں مجاہد بن جبر، عکرمہ اور عطاء بن ابی رباح شامل ہیں۔ آپ کا مشہور کام تفسیر قرآن میں امامت اور ترجمان القرآن کہلانا ہے۔",
  "Ibn Hajar, Al-Isabah; adh-Dhahabi, Siyar A'lam an-Nubala",
  "Abdullah ibn Abbas RA",
  "He was born in Makkah around 619 CE and died in Taif in 68 AH/687-688 CE. He was the cousin of the Prophet ﷺ, who prayed for his understanding of the Quran, and later he also learned from senior Companions. His famous students include Mujahid ibn Jabr, Ikrimah, and Ata ibn Abi Rabah. His famous work was his leadership in tafsir of the Quran, for which he was called Tarjuman al-Quran, interpreter of the Quran.",
  "압둘라 이븐 압바스 (라)",
  "그는 서기 619년경 메카에서 태어나 68 AH/687-688년에 타이프에서 세상을 떠났으며, 예언자 ﷺ의 사촌으로서 꾸란 이해를 위한 예언자 ﷺ의 기도를 받았고 이후 원로 교우들에게서도 배웠습니다. 그의 유명한 제자에는 무자히드 이븐 자브르와 이크리마, 아타 이븐 아비 라바흐가 있습니다. 그는 꾸란 타프시르의 지도자로서 타르주만 알꾸란이라 불렸습니다."
 ],
 [
  "⭐ صحابی — حضرت ابو ہریرہ رضی اللہ عنہ",
  "أبو هريرة رضي الله عنه",
  "آپ یمن سے مدینہ آئے، 7ھ میں مسلمان ہوئے اور وفات میں اختلاف ہے: مشہور قول 57ھ/676-677ء ہے، بعض نے 59ھ کہا ہے۔ آپ نے رسول اللہ ﷺ کی صحبت میں رہ کر براہ راست احادیث یاد کیں اور حضرت ابی بن کعب وغیرہ سے بھی روایت کی۔ آپ کے شاگردوں میں سعید بن مسیب، ابو سلمہ اور بہت سے تابعین شامل ہیں۔ آپ کا مشہور کام سب سے زیادہ احادیث روایت کرنا ہے، آپ سے پانچ ہزار سے زائد روایات منقول ہیں۔",
  "Ibn Hajar, Al-Isabah; adh-Dhahabi, Siyar A'lam an-Nubala",
  "Abu Hurayra RA",
  "He came from Yemen to Madinah, accepted Islam in 7 AH, and scholars differ about his death: the well-known view is 57 AH/676-677 CE, while some said 59 AH. He stayed with the Prophet ﷺ and memorised hadith directly, also narrating from Ubayy ibn Ka'b and others. His students include Sa'id ibn al-Musayyib, Abu Salama, and many Tabi'een. He is famous for narrating the most hadith, with more than five thousand reports transmitted from him.",
  "아부 후라이라 (라)",
  "그는 예멘에서 메디나로 와서 7 AH에 이슬람을 받아들였으며 사망 연도는 의견이 달라 유명한 견해는 57 AH/676-677년이고 일부는 59 AH라고 하며, 예언자 ﷺ와 함께 지내며 하디스를 직접 암기했습니다. 그의 제자에는 사이드 이븐 알무사이브와 아부 살라마를 비롯한 많은 타비인들이 있습니다. 그는 가장 많은 하디스를 전승한 것으로 유명하며 그에게서 5천 개가 넘는 전승이 전해집니다."
 ],
 [
  "⭐ صحابی — حضرت زید بن ثابت رضی اللہ عنہ",
  "زيد بن ثابت رضي الله عنه",
  "آپ مدینہ میں پیدا ہوئے، پیدائش تقریباً 611ء بتائی جاتی ہے، اور 45ھ/665-666ء میں مدینہ میں وفات پائی۔ آپ رسول اللہ ﷺ کے کاتب وحی تھے اور نبی کریم ﷺ سے براہ راست قرآن سیکھا۔ آپ کے شاگردوں میں سعید بن مسیب، قاسم بن محمد اور خارجہ بن زید شامل ہیں۔ آپ کا سب سے مشہور کام حضرت ابوبکر کے دور میں قرآن جمع کرنا اور حضرت عثمان کے دور میں مصحف کی تیاری کی نگرانی کرنا ہے۔",
  "Ibn Hajar, Al-Isabah; Ibn Sa'd, At-Tabaqat",
  "Zayd ibn Thabit RA",
  "He was born in Madinah, around 611 CE according to reports, and died in Madinah in 45 AH/665-666 CE. He was a scribe of revelation for the Prophet ﷺ and learned the Quran directly from him. His students include Sa'id ibn al-Musayyib, Qasim ibn Muhammad, and Kharija ibn Zayd. His most famous work was collecting the Quran under Abu Bakr and supervising preparation of the mushaf under Uthman.",
  "자이드 이븐 사비트 (라)",
  "그는 메디나에서 서기 611년경 태어난 것으로 전해지고 45 AH/665-666년에 메디나에서 세상을 떠났으며, 예언자 ﷺ의 계시 서기로서 그에게서 꾸란을 직접 배웠습니다. 그의 제자에는 사이드 이븐 알무사이브와 카심 이븐 무함마드, 카리자 이븐 자이드가 있습니다. 그는 아부 바크르 시대에 꾸란을 모으고 우스만 시대에 무스하프 제작을 감독한 것으로 가장 유명합니다."
 ],
 [
  "⭐ صحابی — حضرت معاذ بن جبل رضی اللہ عنہ",
  "معاذ بن جبل رضي الله عنه",
  "آپ مدینہ کے انصاری صحابی تھے، تقریباً 603ء میں پیدا ہوئے اور 18ھ/639ء میں شام میں طاعون عمواس میں وفات پائی۔ آپ نے رسول اللہ ﷺ سے براہ راست علم حاصل کیا اور نبی کریم ﷺ نے آپ کو یمن کا قاضی اور معلم بنا کر بھیجا۔ آپ کے شاگردوں میں اہل یمن اور شام کے بہت سے تابعین شامل ہیں۔ آپ کا مشہور کام حلال و حرام کا گہرا علم اور یمن میں اسلام کی تعلیم و تبلیغ ہے۔",
  "Ibn Hajar, Al-Isabah; adh-Dhahabi, Siyar A'lam an-Nubala",
  "Muadh ibn Jabal RA",
  "He was an Ansari Companion from Madinah, born around 603 CE, and died in Syria during the plague of Amwas in 18 AH/639 CE. He learned directly from the Prophet ﷺ, who sent him to Yemen as a judge and teacher. His students include many Tabi'een of Yemen and Syria. He is famous for deep knowledge of halal and haram and for teaching and spreading Islam in Yemen.",
  "무아드 이븐 자발 (라)",
  "그는 메디나 출신의 안사르 교우로 서기 603년경 태어나 18 AH/639년에 시리아에서 암와스 역병으로 세상을 떠났으며, 예언자 ﷺ에게서 직접 배워 판관이자 교사로 예멘에 보내졌습니다. 그의 제자에는 예멘과 시리아의 많은 타비인들이 있습니다. 그는 할랄과 하람에 대한 깊은 지식과 예멘에서 이슬람을 가르치고 전파한 것으로 유명합니다."
 ],
 [
  "⭐ صحابی — حضرت ابی بن کعب رضی اللہ عنہ",
  "أبي بن كعب رضي الله عنه",
  "آپ مدینہ کے انصاری صحابی اور کاتب وحی تھے، پیدائش کا سال معلوم نہیں اور وفات میں اختلاف ہے: بعض نے 19ھ اور بعض نے 32ھ/652-653ء کہا ہے۔ آپ نے رسول اللہ ﷺ سے براہ راست قرآن سیکھا اور نبی کریم ﷺ نے آپ کو قرآن پڑھ کر سنایا۔ آپ کے شاگردوں میں ابو ہریرہ، عبداللہ بن عباس اور مدینہ کے قراء شامل ہیں۔ آپ کا مشہور کام قراءت قرآن میں امامت اور سید القراء کہلانا ہے۔",
  "Ibn Hajar, Al-Isabah; Ibn Sa'd, At-Tabaqat",
  "Ubayy ibn Ka'b RA",
  "He was an Ansari Companion from Madinah and a scribe of revelation; his birth year is unknown and scholars differ about his death, some saying 19 AH and others 32 AH/652-653 CE. He learned the Quran directly from the Prophet ﷺ, who recited the Quran to him. His students include Abu Hurayra, Abdullah ibn Abbas, and the reciters of Madinah. He is famous for leadership in qira'at of the Quran and was called Sayyid al-Qurra.",
  "우바이 이븐 카브 (라)",
  "그는 메디나 출신의 안사르 교우이자 계시 서기였으며 출생 연도는 알려져 있지 않고 사망 연도는 일부가 19 AH, 일부가 32 AH/652-653년이라고 하며, 예언자 ﷺ에게서 꾸란을 직접 배웠습니다. 그의 제자에는 아부 후라이라와 압둘라 이븐 압바스, 메디나의 낭송자들이 있습니다. 그는 꾸란 키라아트의 지도자로서 사이이드 알꾸라라 불렸습니다."
 ]
]);
/* ===== tabieen: 12 items ===== */
makeFolder("tabieen","تابعین عظام","🌿","صحابہ سے علم لینے والی نسل، مدینہ، مکہ، کوفہ اور بصرہ کے امام",
[
 [
  "🌿 تابعی — حضرت سعید بن مسیب رحمہ اللہ",
  "سعيد بن المسيب رحمه الله",
  "آپ 15ھ/636ء میں مدینہ میں پیدا ہوئے اور 94ھ/712-713ء میں مدینہ میں وفات پائی۔ آپ نے حضرت ابو ہریرہ، حضرت زید بن ثابت اور حضرت عائشہ رضی اللہ عنہم سے علم حاصل کیا۔ آپ کے شاگردوں میں ابن شہاب زہری، قتادہ اور یحییٰ بن سعید انصاری شامل ہیں۔ آپ کا مشہور کام مدینہ کے فقہائے سبعہ میں سب سے مقدم ہونا اور قضایا و فتاویٰ میں امامت ہے۔",
  "adh-Dhahabi, Siyar A'lam an-Nubala; Ibn Sa'd, At-Tabaqat",
  "Sa'id ibn al-Musayyib",
  "He was born in Madinah in 15 AH/636 CE and died in Madinah in 94 AH/712-713 CE. He learned from Abu Hurayra, Zayd ibn Thabit, and Aisha RA. His students include Ibn Shihab az-Zuhri, Qatada, and Yahya ibn Sa'id al-Ansari. He is famous as the foremost of the seven jurists of Madinah and as an imam in judgements and fatwas of his time.",
  "사이드 이븐 알무사이브",
  "그는 15 AH/636년에 메디나에서 태어나 94 AH/712-713년에 메디나에서 세상을 떠났으며, 아부 후라이라와 자이드 이븐 사비트, 아이샤에게서 배웠습니다. 그의 제자에는 이븐 시하브 아즈주흐리와 카타다, 야흐야 이븐 사이드 알안사리가 있습니다. 그는 메디나의 일곱 법학자 중 가장 앞선 인물이자 판결과 파트와 분야의 이맘으로 유명합니다."
 ],
 [
  "🌿 تابعی — حضرت عروہ بن زبیر رحمہ اللہ",
  "عروة بن الزبير رحمه الله",
  "آپ 23ھ/643-644ء میں مدینہ میں پیدا ہوئے اور 94ھ/712-713ء میں مدینہ میں وفات پائی۔ آپ حضرت عائشہ رضی اللہ عنہا کے بھانجے اور ان کے سب سے قریبی شاگرد تھے، آپ نے ان سے اور دیگر صحابہ سے علم لیا۔ آپ کے شاگردوں میں ابن شہاب زہری اور آپ کے صاحبزادے ہشام بن عروہ شامل ہیں۔ آپ کا مشہور کام سیرت و مغازی کی روایات جمع کرنا اور مدینہ کے فقہائے سبعہ میں شامل ہونا ہے۔",
  "adh-Dhahabi, Siyar A'lam an-Nubala; Ibn Sa'd, At-Tabaqat",
  "Urwa ibn az-Zubayr",
  "He was born in Madinah in 23 AH/643-644 CE and died in Madinah in 94 AH/712-713 CE. He was the nephew of Aisha RA and her closest student, learning from her and from other Companions. His students include Ibn Shihab az-Zuhri and his son Hisham ibn Urwa. He is famous for collecting reports of seerah and maghazi and for being one of the seven jurists of Madinah.",
  "우르와 이븐 아즈주바이르",
  "그는 23 AH/643-644년에 메디나에서 태어나 94 AH/712-713년에 메디나에서 세상을 떠났으며, 아이샤의 조카이자 가장 가까운 제자로서 그녀와 다른 교우들에게서 배웠습니다. 그의 제자에는 이븐 시하브 아즈주흐리와 아들 히샴 이븐 우르와가 있습니다. 그는 시라와 마가지 전승을 모은 것과 메디나의 일곱 법학자 중 한 명인 것으로 유명합니다."
 ],
 [
  "🌿 تابعی — حضرت علقمہ بن قیس رحمہ اللہ",
  "علقمة بن قيس رحمه الله",
  "آپ کوفہ کے بڑے تابعی تھے، پیدائش نبی کریم ﷺ کے دور میں ہوئی مگر سال یقینی نہیں، اور 62ھ/681-682ء میں کوفہ میں وفات پائی۔ آپ حضرت عبداللہ بن مسعود رضی اللہ عنہ کے سب سے قریبی شاگرد تھے اور ان سے فقہ و قراءت سیکھی۔ آپ کے شاگردوں میں ابراہیم نخعی اور شعبی شامل ہیں۔ آپ کا مشہور کام کوفہ میں ابن مسعود کے علم کو آگے بڑھانا اور فقہ عراق کی بنیاد مضبوط کرنا ہے۔",
  "adh-Dhahabi, Siyar A'lam an-Nubala; Ibn Sa'd, At-Tabaqat",
  "Alqama ibn Qays",
  "He was a senior Tabi'i of Kufa, born during the lifetime of the Prophet ﷺ though the exact year is uncertain, and died in Kufa in 62 AH/681-682 CE. He was the closest student of Abdullah ibn Masud RA, learning fiqh and qira'at from him. His students include Ibrahim an-Nakha'i and ash-Sha'bi. He is famous for carrying forward Ibn Masud's knowledge in Kufa and strengthening the foundation of Iraqi fiqh.",
  "알카마 이븐 카이스",
  "그는 쿠파의 원로 타비인이었으며 예언자 ﷺ 생전에 태어났으나 정확한 연도는 불확실하고 62 AH/681-682년에 쿠파에서 세상을 떠났으며, 압둘라 이븐 마스우드의 가장 가까운 제자로 그에게서 피끄와 키라아트를 배웠습니다. 그의 제자에는 이브라힘 안나카이와 앗샤비가 있습니다. 그는 쿠파에서 이븐 마스우드의 지식을 이어 전하고 이라크 피끄의 기초를 굳힌 것으로 유명합니다."
 ],
 [
  "🌿 تابعی — حضرت ابراہیم نخعی رحمہ اللہ",
  "إبراهيم النخعي رحمه الله",
  "آپ تقریباً 46ھ/666ء میں کوفہ میں پیدا ہوئے اور 96ھ/714-715ء میں کوفہ میں وفات پائی۔ آپ نے علقمہ بن قیس، اسود بن یزید اور مسروق سے علم حاصل کیا جو ابن مسعود کے شاگرد تھے۔ آپ کے مشہور شاگردوں میں حماد بن ابی سلیمان شامل ہیں جن سے امام ابو حنیفہ نے پڑھا۔ آپ کا مشہور کام کوفہ کی فقہ کو منظم کرنا اور قیاس و رائے کے اصولوں کی بنیاد رکھنا ہے۔",
  "adh-Dhahabi, Siyar A'lam an-Nubala; Ibn Sa'd, At-Tabaqat",
  "Ibrahim an-Nakha'i",
  "He was born in Kufa around 46 AH/666 CE and died in Kufa in 96 AH/714-715 CE. He learned from Alqama ibn Qays, Aswad ibn Yazid, and Masruq, who were students of Ibn Masud. His famous student was Hammad ibn Abi Sulayman, from whom Imam Abu Hanifa later learned. He is famous for organising the fiqh of Kufa and laying foundations for principles of analogy and reasoned judgement.",
  "이브라힘 안나카이",
  "그는 46 AH/666년경 쿠파에서 태어나 96 AH/714-715년에 쿠파에서 세상을 떠났으며, 이븐 마스우드의 제자들이었던 알카마와 아스와드, 마스루크에게서 배웠습니다. 그의 유명한 제자는 함마드 이븐 아비 술라이만으로 이후 이맘 아부 하니파가 그에게서 배웠습니다. 그는 쿠파의 피끄를 체계화하고 유추와 이성적 판단의 원리 기초를 놓은 것으로 유명합니다."
 ],
 [
  "🌿 تابعی — حضرت حسن بصری رحمہ اللہ",
  "الحسن البصري رحمه الله",
  "آپ 21ھ/642ء میں مدینہ میں پیدا ہوئے اور 110ھ/728ء میں بصرہ میں وفات پائی۔ آپ نے حضرت انس بن مالک، حضرت عبداللہ بن عباس اور دیگر صحابہ سے علم حاصل کیا۔ آپ کے شاگردوں میں قتادہ، ایوب سختیانی اور یونس بن عبید شامل ہیں۔ آپ کا مشہور کام بصرہ میں وعظ و نصیحت، زہد اور تفسیر و فقہ کی تعلیم ہے، آپ کے مواعظ آج بھی مشہور ہیں۔",
  "adh-Dhahabi, Siyar A'lam an-Nubala; Ibn Sa'd, At-Tabaqat",
  "Hasan al-Basri",
  "He was born in Madinah in 21 AH/642 CE and died in Basra in 110 AH/728 CE. He learned from Anas ibn Malik, Abdullah ibn Abbas, and other Companions. His students include Qatada, Ayyub as-Sakhtiyani, and Yunus ibn Ubayd. He is famous for preaching and admonition in Basra, for asceticism, and for teaching tafsir and fiqh; his sermons remain well known today.",
  "하산 알바스리",
  "그는 21 AH/642년에 메디나에서 태어나 110 AH/728년에 바스라에서 세상을 떠났으며, 아나스 이븐 말릭과 압둘라 이븐 압바스를 비롯한 교우들에게서 배웠습니다. 그의 제자에는 카타다와 아이유브 앗사크티야니, 유누스 이븐 우바이드가 있습니다. 그는 바스라에서의 설교와 훈계, 금욕 생활, 타프시르와 피끄 교육으로 유명하며 그의 설교는 오늘날에도 잘 알려져 있습니다."
 ],
 [
  "🌿 تابعی — حضرت محمد بن سیرین رحمہ اللہ",
  "محمد بن سيرين رحمه الله",
  "آپ 33ھ/653-654ء میں بصرہ میں پیدا ہوئے اور 110ھ/729ء میں بصرہ میں وفات پائی۔ آپ نے حضرت انس بن مالک، حضرت ابو ہریرہ اور حضرت عبداللہ بن عباس رضی اللہ عنہم سے علم حاصل کیا۔ آپ کے شاگردوں میں ایوب سختیانی، ہشام بن حسان اور ابن عون شامل ہیں۔ آپ کا مشہور کام حدیث میں احتیاط، فقہ اور خوابوں کی تعبیر ہے، اگرچہ تعبیر والی مشہور کتاب کی نسبت میں اہل علم کا اختلاف ہے۔",
  "adh-Dhahabi, Siyar A'lam an-Nubala; Ibn Sa'd, At-Tabaqat",
  "Muhammad ibn Sirin",
  "He was born in Basra in 33 AH/653-654 CE and died in Basra in 110 AH/729 CE. He learned from Anas ibn Malik, Abu Hurayra, and Abdullah ibn Abbas RA. His students include Ayyub as-Sakhtiyani, Hisham ibn Hassan, and Ibn Awn. He is famous for caution in hadith, for fiqh, and for interpretation of dreams, though scholars differ about attribution of the famous dream book to him.",
  "무함마드 이븐 시린",
  "그는 33 AH/653-654년에 바스라에서 태어나 110 AH/729년에 바스라에서 세상을 떠났으며, 아나스 이븐 말릭과 아부 후라이라, 압둘라 이븐 압바스에게서 배웠습니다. 그의 제자에는 아이유브 앗사크티야니와 히샴 이븐 핫산, 이븐 아운이 있습니다. 그는 하디스 전승의 신중함과 피끄, 꿈 해석으로 유명하나 유명한 꿈 해석 책의 귀속에 대해서는 학자들의 의견이 다릅니다."
 ],
 [
  "🌿 تابعی — حضرت عطاء بن ابی رباح رحمہ اللہ",
  "عطاء بن أبي رباح رحمه الله",
  "آپ تقریباً 27ھ/647ء میں پیدا ہوئے اور 114ھ/732ء میں مکہ مکرمہ میں وفات پائی۔ آپ نے حضرت عبداللہ بن عباس، حضرت عبداللہ بن عمر اور حضرت عائشہ رضی اللہ عنہم سے علم حاصل کیا۔ آپ کے مشہور شاگردوں میں امام ابو حنیفہ، ابن جریج اور اوزاعی شامل ہیں۔ آپ کا مشہور کام مکہ میں مناسک حج کے مسائل میں امامت ہے، لوگ حج کے مسائل آپ سے پوچھتے تھے۔",
  "adh-Dhahabi, Siyar A'lam an-Nubala; Ibn Sa'd, At-Tabaqat",
  "Ata ibn Abi Rabah",
  "He was born around 27 AH/647 CE and died in Makkah in 114 AH/732 CE. He learned from Abdullah ibn Abbas, Abdullah ibn Umar, and Aisha RA. His famous students include Imam Abu Hanifa, Ibn Jurayj, and al-Awza'i. He is famous as an imam in the rites of Hajj in Makkah, and people would ask him about questions of Hajj during the season.",
  "아타 이븐 아비 라바흐",
  "그는 27 AH/647년경 태어나 114 AH/732년에 메카에서 세상을 떠났으며, 압둘라 이븐 압바스와 압둘라 이븐 우마르, 아이샤에게서 배웠습니다. 그의 유명한 제자에는 이맘 아부 하니파와 이븐 주라이즈, 알아우자이가 있습니다. 그는 메카에서 하지 의례 문제의 이맘으로 유명했으며 사람들은 하지 기간에 그에게 질문했습니다."
 ],
 [
  "🌿 تابعی — حضرت مجاہد بن جبر رحمہ اللہ",
  "مجاهد بن جبر رحمه الله",
  "آپ 21ھ/642ء میں مکہ میں پیدا ہوئے اور 104ھ/722-723ء میں مکہ میں وفات پائی، بعض نے وفات کا سال مختلف بھی کہا ہے۔ آپ نے حضرت عبداللہ بن عباس رضی اللہ عنہما سے قرآن تفسیر کے ساتھ پڑھا اور ان کے خاص شاگرد رہے۔ آپ کے شاگردوں میں ابن ابی نجیح، حکم بن عتیبہ اور خصیف شامل ہیں۔ آپ کا مشہور کام تفسیر قرآن ہے، آپ کی تفسیر بعد کے مفسرین کا بڑا ماخذ بنی۔",
  "adh-Dhahabi, Siyar A'lam an-Nubala; Ibn Sa'd, At-Tabaqat",
  "Mujahid ibn Jabr",
  "He was born in Makkah in 21 AH/642 CE and died in Makkah in 104 AH/722-723 CE, though some reports give a different year for his death. He studied the Quran with tafsir under Abdullah ibn Abbas RA and was his special student. His students include Ibn Abi Najih, Hakam ibn Utayba, and Khusayf. He is famous for tafsir of the Quran, and his exegesis became a major source for later commentators.",
  "무자히드 이븐 자브르",
  "그는 21 AH/642년에 메카에서 태어나 104 AH/722-723년에 메카에서 세상을 떠났으나 일부 전승은 사망 연도를 다르게 전하며, 압둘라 이븐 압바스에게서 타프시르와 함께 꾸란을 공부했습니다. 그의 제자에는 이븐 아비 나지흐와 하캄 이븐 우타이바, 쿠사이프가 있습니다. 그는 꾸란 타프시르로 유명하며 그의 해설은 후대 주석가들의 중요한 출처가 되었습니다."
 ],
 [
  "🌿 تابعی — حضرت نافع مولیٰ ابن عمر رحمہ اللہ",
  "نافع مولى ابن عمر رحمه الله",
  "آپ حضرت عبداللہ بن عمر رضی اللہ عنہما کے آزاد کردہ غلام تھے، پیدائش کا سال یقینی نہیں اور 117ھ/735ء میں مدینہ میں وفات پائی۔ آپ نے اپنے استاد ابن عمر سے طویل صحبت میں حدیث و فقہ سیکھی اور حضرت ابو ہریرہ و عائشہ سے بھی روایت کی۔ آپ کے مشہور شاگردوں میں امام مالک بن انس اور ایوب سختیانی شامل ہیں۔ آپ کا مشہور کام سلسلہ مالک عن نافع عن ابن عمر ہے جو صحیح ترین اسناد میں شمار ہوتا ہے۔",
  "adh-Dhahabi, Siyar A'lam an-Nubala; Ibn Sa'd, At-Tabaqat",
  "Nafi, mawla of Ibn Umar",
  "He was the freed slave of Abdullah ibn Umar RA; his birth year is not certain, and he died in Madinah in 117 AH/735 CE. He learned hadith and fiqh during long companionship with his teacher Ibn Umar, and also narrated from Abu Hurayra and Aisha. His famous students include Imam Malik ibn Anas and Ayyub as-Sakhtiyani. He is famous for the chain Malik from Nafi from Ibn Umar, counted among the soundest chains of narration.",
  "이븐 우마르의 마울라 나피",
  "그는 압둘라 이븐 우마르의 해방된 노예였으며 출생 연도는 정확하지 않고 117 AH/735년에 메디나에서 세상을 떠났으며, 스승 이븐 우마르와 오랫동안 함께 지내며 하디스와 피끄를 배웠습니다. 그의 유명한 제자에는 이맘 말릭 이븐 아나스와 아이유브 앗사크티야니가 있습니다. 그는 말릭-나피-이븐 우마르로 이어지는 전승 사슬로 유명하며 이는 가장 건전한 이스나드 중 하나로 꼽힙니다."
 ],
 [
  "🌿 تابعی — حضرت ابن شہاب زہری رحمہ اللہ",
  "ابن شهاب الزهري رحمه الله",
  "آپ تقریباً 50ھ/670ء میں مدینہ میں پیدا ہوئے اور 124ھ/742ء میں شام میں وفات پائی۔ آپ نے سعید بن مسیب، عروہ بن زبیر اور انس بن مالک رضی اللہ عنہ سے علم حاصل کیا۔ آپ کے شاگردوں میں امام مالک، سفیان بن عیینہ اور معمر بن راشد شامل ہیں۔ آپ کا سب سے مشہور کام خلیفہ عمر بن عبدالعزیز کے حکم پر حدیث کی تدوین کا آغاز کرنا اور سنت کو کتابی صورت میں جمع کرنا ہے۔",
  "adh-Dhahabi, Siyar A'lam an-Nubala; Ibn Sa'd, At-Tabaqat",
  "Ibn Shihab az-Zuhri",
  "He was born in Madinah around 50 AH/670 CE and died in Syria in 124 AH/742 CE. He learned from Sa'id ibn al-Musayyib, Urwa ibn az-Zubayr, and Anas ibn Malik RA. His students include Imam Malik, Sufyan ibn Uyayna, and Ma'mar ibn Rashid. His most famous work was beginning the written compilation of hadith by order of Caliph Umar ibn Abd al-Aziz and collecting the Sunnah in book form.",
  "이븐 시하브 아즈주흐리",
  "그는 50 AH/670년경 메디나에서 태어나 124 AH/742년에 시리아에서 세상을 떠났으며, 사이드 이븐 알무사이브와 우르와 이븐 아즈주바이르, 아나스 이븐 말릭에게서 배웠습니다. 그의 제자에는 이맘 말릭과 수피얀 이븐 우야이나, 마마르 이븐 라시드가 있습니다. 그는 칼리프 우마르 이븐 압둘아지즈의 명령으로 하디스의 문서 편찬을 시작하고 순나를 책 형태로 모은 것으로 가장 유명합니다."
 ],
 [
  "🌿 تابعی — حضرت قتادہ بن دعامہ رحمہ اللہ",
  "قتادة بن دعامة رحمه الله",
  "آپ 60ھ/680ء میں بصرہ میں پیدا ہوئے اور 117ھ/735ء میں واسط میں وفات پائی، بعض نے 118ھ بھی کہا ہے۔ آپ نے حضرت انس بن مالک رضی اللہ عنہ، حسن بصری اور سعید بن مسیب سے علم حاصل کیا۔ آپ کے شاگردوں میں شعبہ بن حجاج، ہشام دستوائی اور سعید بن ابی عروبہ شامل ہیں۔ آپ کا مشہور کام تفسیر، حدیث اور عرب انساب و تاریخ کا وسیع حافظہ ہے۔",
  "adh-Dhahabi, Siyar A'lam an-Nubala; Ibn Sa'd, At-Tabaqat",
  "Qatada ibn Di'ama",
  "He was born in Basra in 60 AH/680 CE and died in Wasit in 117 AH/735 CE, though some said 118 AH. He learned from Anas ibn Malik RA, Hasan al-Basri, and Sa'id ibn al-Musayyib. His students include Shu'ba ibn al-Hajjaj, Hisham ad-Dastawa'i, and Sa'id ibn Abi Aruba. He is famous for his vast memory in tafsir, hadith, Arab genealogy, and history of his age.",
  "카타다 이븐 디아마",
  "그는 60 AH/680년에 바스라에서 태어나 117 AH/735년에 와시트에서 세상을 떠났으나 일부는 118 AH라고 하며, 아나스 이븐 말릭과 하산 알바스리, 사이드 이븐 알무사이브에게서 배웠습니다. 그의 제자에는 슈바 이븐 알하지와 히샴 앗다스타와이, 사이드 이븐 아비 아루바가 있습니다. 그는 타프시르와 하디스, 아랍 족보와 역사에 대한 방대한 암기력으로 유명합니다."
 ],
 [
  "🌿 تابعی — حضرت عمر بن عبدالعزیز رحمہ اللہ",
  "عمر بن عبد العزيز رحمه الله",
  "آپ 61ھ/680-681ء میں مدینہ میں پیدا ہوئے اور 101ھ/720ء میں شام میں وفات پائی۔ آپ نے انس بن مالک رضی اللہ عنہ اور مدینہ کے فقہا سے علم حاصل کیا اور اموی خلیفہ بنے۔ آپ کے دور میں ابن شہاب زہری اور دیگر علما نے آپ کے حکم پر حدیث جمع کی۔ آپ کا مشہور کام عدل و انصاف، مظالم کی واپسی اور حدیث جمع کرنے کا سرکاری حکم دینا ہے، اسی لیے آپ کو پانچواں خلیفہ راشد کہا جاتا ہے۔",
  "adh-Dhahabi, Siyar A'lam an-Nubala; Ibn Sa'd, At-Tabaqat",
  "Umar ibn Abd al-Aziz",
  "He was born in Madinah in 61 AH/680-681 CE and died in Syria in 101 AH/720 CE. He learned from Anas ibn Malik RA and the jurists of Madinah, and became the Umayyad caliph. During his rule, Ibn Shihab az-Zuhri and other scholars collected hadith by his order. He is famous for justice, returning wrongfully taken property, and ordering official collection of hadith, so he is called the fifth rightly guided caliph.",
  "우마르 이븐 압둘아지즈",
  "그는 61 AH/680-681년에 메디나에서 태어나 101 AH/720년에 시리아에서 세상을 떠났으며, 아나스 이븐 말릭과 메디나의 법학자들에게서 배워 우마이야 칼리프가 되었습니다. 그의 통치 기간에 이븐 시하브 아즈주흐리와 다른 학자들이 그의 명령으로 하디스를 모았습니다. 그는 정의와 부당하게 빼앗긴 재산의 반환, 하디스 공식 수집 명령으로 유명하며 다섯 번째 정통 칼리프라 불립니다."
 ]
]);
/* ===== imam: 12 items ===== */
makeFolder("imam","چاروں امام اور ان کے شاگرد","🕌","ابو حنیفہ، مالک، شافعی، احمد رحمہم اللہ اور ان کے مشہور شاگرد، کتابوں کے ساتھ",
[
 [
  "🕌 امام — ابو حنیفہ نعمان بن ثابت",
  "أبو حنيفة النعمان بن ثابت",
  "امام ابو حنیفہ نعمان بن ثابت 80ھ/699ء میں کوفہ میں پیدا ہوئے اور 150ھ/767ء میں بغداد میں وفات پائی۔ آپ کے بڑے استاد حماد بن ابی سلیمان تھے، جن کی مجلس میں آپ نے فقہ حاصل کی۔ آپ کے مشہور شاگردوں میں امام ابو یوسف اور امام محمد بن حسن شیبانی شامل ہیں، جنہوں نے آپ کے فقہی اقوال کو کتابوں میں مرتب کیا۔ آپ کی طرف منسوب مشہور کتاب الفقہ الاکبر ہے، جبکہ آپ کے مسائل شاگردوں کی کتب میں محفوظ ہوئے۔",
  "adh-Dhahabi, Siyar A'lam an-Nubala; al-Khatib, Tarikh Baghdad",
  "🕌 Imam — Abu Hanifa Nu'man ibn Thabit",
  "Imam Abu Hanifa Nu'man ibn Thabit was born in Kufa in 80 AH/699 CE and died in Baghdad in 150 AH/767 CE. His principal teacher was Hammad ibn Abi Sulayman, in whose circle he studied jurisprudence for many years. His famous students included Abu Yusuf and Muhammad ibn al-Hasan ash-Shaybani, who recorded and transmitted his legal opinions in their books. Al-Fiqh al-Akbar is attributed to him, while his juristic views were preserved mainly through his students' works.",
  "🕌 이맘 — 아부 하니파 누만 이븐 사비트",
  "아부 하니파는 히즈라 80년/서기 699년 쿠파에서 태어나 히즈라 150년/서기 767년 바그다드에서 세상을 떠났습니다. 그의 주요 스승은 함마드 이븐 아비 술라이만이었으며, 아부 유수프와 무함마드 이븐 알하산 앗샤이바니가 대표적인 제자입니다. 그에게 귀속되는 유명한 저작으로는 『알피크흐 알아크바르』가 있으며, 그의 법학적 견해는 제자들의 책을 통해 전해졌습니다."
 ],
 [
  "🕌 امام — مالک بن انس",
  "مالك بن أنس",
  "امام مالک بن انس 93ھ/711ء میں مدینہ منورہ میں پیدا ہوئے اور 179ھ/795ء میں وہیں وفات پائی۔ آپ کے اساتذہ میں نافع مولیٰ ابن عمر اور ابن شہاب زہری نمایاں ہیں۔ آپ کے شاگردوں میں امام شافعی، عبداللہ بن وہب اور عبدالرحمن بن قاسم شامل ہیں، جنہوں نے آپ کا علم مختلف علاقوں میں پھیلایا۔ آپ کی مشہور کتاب الموطأ ہے، جس میں احادیث اور اہل مدینہ کے فقہی مسائل جمع کیے گئے ہیں۔",
  "adh-Dhahabi, Siyar A'lam an-Nubala; Ibn Khallikan, Wafayat al-A'yan",
  "🕌 Imam — Malik ibn Anas",
  "Imam Malik ibn Anas was born in Madinah in 93 AH/711 CE and died there in 179 AH/795 CE. His teachers included Nafi, the freedman of Ibn Umar, and Ibn Shihab az-Zuhri, from whom he learned hadith and law. His students included ash-Shafi'i, Abdullah ibn Wahb and Abd ar-Rahman ibn al-Qasim, who spread his teaching widely. His famous book is Al-Muwatta, which collects hadith together with the legal practice and opinions of Madinah.",
  "🕌 이맘 — 말릭 이븐 아나스",
  "말릭 이븐 아나스는 히즈라 93년/서기 711년 메디나에서 태어나 히즈라 179년/서기 795년에 그곳에서 세상을 떠났습니다. 그의 스승으로는 나피와 이븐 시합 앗주흐리가 있으며, 앗샤피이와 압드 아르라흐만 이븐 알카심이 대표적인 제자입니다. 그의 유명한 책 『알무왓타』에는 하디스와 메디나 사람들의 법학적 견해가 함께 수록되어 있습니다."
 ],
 [
  "🕌 امام — محمد بن ادریس شافعی",
  "محمد بن إدريس الشافعي",
  "امام محمد بن ادریس شافعی 150ھ/767ء میں غزہ میں پیدا ہوئے اور 204ھ/820ء میں مصر میں وفات پائی۔ آپ کے اساتذہ میں امام مالک بن انس اور امام محمد بن حسن شیبانی شامل ہیں، اس لیے آپ نے حجاز اور عراق دونوں کی فقہ حاصل کی۔ آپ کے شاگردوں میں امام احمد بن حنبل، مزنی اور ربیع بن سلیمان مشہور ہیں۔ آپ کی معروف کتابیں الرسالہ اور الام ہیں، جن سے اصول فقہ اور شافعی فقہ کی بنیاد مضبوط ہوئی۔",
  "adh-Dhahabi, Siyar A'lam an-Nubala; Ibn Khallikan, Wafayat al-A'yan",
  "🕌 Imam — Muhammad ibn Idris ash-Shafi'i",
  "Imam Muhammad ibn Idris ash-Shafi'i was born in Gaza in 150 AH/767 CE and died in Egypt in 204 AH/820 CE. His teachers included Malik ibn Anas and Muhammad ibn al-Hasan ash-Shaybani, so he learned the jurisprudence of both the Hijaz and Iraq. His students included Ahmad ibn Hanbal, al-Muzani and ar-Rabi' ibn Sulayman. His well-known books are Ar-Risalah and Al-Umm, which laid firm foundations for legal theory and Shafi'i jurisprudence.",
  "🕌 이맘 — 무함마드 이븐 이드리스 앗샤피이",
  "앗샤피이는 히즈라 150년/서기 767년 가자에서 태어나 히즈라 204년/서기 820년 이집트에서 세상을 떠났습니다. 그는 말릭 이븐 아나스와 무함마드 이븐 알하산 앗샤이바니에게 배웠으며, 아흐마드 이븐 한발과 알무자니가 대표적인 제자입니다. 그의 유명한 책으로는 『아르리살라』와 『알움』이 있습니다."
 ],
 [
  "🕌 امام — احمد بن حنبل",
  "أحمد بن محمد بن حنبل",
  "امام احمد بن محمد بن حنبل 164ھ/780ء میں بغداد میں پیدا ہوئے اور 241ھ/855ء میں وہیں وفات پائی۔ آپ کے اساتذہ میں امام شافعی، سفیان بن عیینہ اور عبدالرزاق صنعانی شامل ہیں۔ آپ کے شاگردوں میں آپ کے بیٹے عبداللہ اور صالح، نیز ابو بکر خلال کے واسطے سے آپ کا فقہی مذہب مرتب ہوا۔ آپ کی سب سے مشہور کتاب المسند ہے، جس میں بڑی تعداد میں احادیث جمع کی گئی ہیں۔",
  "adh-Dhahabi, Siyar A'lam an-Nubala; al-Khatib, Tarikh Baghdad",
  "🕌 Imam — Ahmad ibn Hanbal",
  "Imam Ahmad ibn Muhammad ibn Hanbal was born in Baghdad in 164 AH/780 CE and died there in 241 AH/855 CE. His teachers included ash-Shafi'i, Sufyan ibn Uyaynah and Abd ar-Razzaq as-San'ani, from whom he learned hadith and jurisprudence. His students included his sons Abdullah and Salih, while Abu Bakr al-Khallal later gathered his legal school. His most famous book is Al-Musnad, a vast collection containing a great number of hadith reports.",
  "🕌 이맘 — 아흐마드 이븐 한발",
  "아흐마드 이븐 한발은 히즈라 164년/서기 780년 바그다드에서 태어나 히즈라 241년/서기 855년에 그곳에서 세상을 떠났습니다. 그는 앗샤피이와 수피얀 이븐 우야이나 등에게 배웠으며, 아들 압둘라와 살리흐가 대표적인 제자입니다. 그의 가장 유명한 책은 방대한 하디스 모음집인 『알무스나드』입니다."
 ],
 [
  "🕌 امام — ابو یوسف یعقوب بن ابراہیم",
  "أبو يوسف يعقوب بن إبراهيم الأنصاري",
  "امام ابو یوسف یعقوب بن ابراہیم انصاری 113ھ/731ء میں کوفہ میں پیدا ہوئے اور 182ھ/798ء میں بغداد میں وفات پائی۔ آپ کے بڑے استاد امام ابو حنیفہ تھے، جن کے ساتھ آپ طویل عرصہ رہے۔ آپ عباسی دور میں قاضی القضاۃ مقرر ہوئے اور عدالتی نظام میں حنفی فقہ کو عملی صورت دی۔ آپ کے شاگردوں میں محمد بن حسن شیبانی شامل ہیں۔ آپ کی مشہور کتاب کتاب الخراج ہے، جو مالی اور انتظامی احکام پر اہم ماخذ ہے۔",
  "adh-Dhahabi, Siyar A'lam an-Nubala; al-Khatib, Tarikh Baghdad",
  "🕌 Imam — Abu Yusuf Ya'qub ibn Ibrahim",
  "Imam Abu Yusuf Ya'qub ibn Ibrahim al-Ansari was born in Kufa in 113 AH/731 CE and died in Baghdad in 182 AH/798 CE. His principal teacher was Abu Hanifa, with whom he studied for a long period. Under the Abbasids he became Qadi al-Qudat, chief judge, and gave Hanafi law practical judicial form. His students included Muhammad ibn al-Hasan ash-Shaybani. His famous book is Kitab al-Kharaj, an important source on taxation and administration.",
  "🕌 이맘 — 아부 유수프 야쿱 이븐 이브라힘",
  "아부 유수프는 히즈라 113년/서기 731년 쿠파에서 태어나 히즈라 182년/서기 798년 바그다드에서 세상을 떠났습니다. 그는 아부 하니파의 제자였으며 압바스 시대에 최고 재판관인 카디 알쿠다트가 되었습니다. 그의 유명한 책 『키타브 알카라즈』는 세금과 행정에 관한 중요한 자료입니다."
 ],
 [
  "🕌 امام — محمد بن حسن شیبانی",
  "محمد بن الحسن الشيباني",
  "امام محمد بن حسن شیبانی 132ھ/750ء میں واسط میں پیدا ہوئے اور 189ھ/805ء میں رے کے قریب وفات پائی۔ آپ کے اساتذہ میں امام ابو حنیفہ، امام ابو یوسف اور امام مالک شامل ہیں۔ آپ کے شاگردوں میں امام شافعی نمایاں ہیں، جنہوں نے آپ سے عراقی فقہ حاصل کی۔ آپ کی ظاہر الروایہ کتابیں، جیسے المبسوط، الجامع الصغیر اور الجامع الکبیر، حنفی مذہب کی بنیادی کتب شمار ہوتی ہیں اور آج بھی پڑھائی جاتی ہیں۔",
  "adh-Dhahabi, Siyar A'lam an-Nubala; Ibn Khallikan, Wafayat al-A'yan",
  "🕌 Imam — Muhammad ibn al-Hasan ash-Shaybani",
  "Imam Muhammad ibn al-Hasan ash-Shaybani was born in Wasit in 132 AH/750 CE and died near Rayy in 189 AH/805 CE. His teachers included Abu Hanifa, Abu Yusuf and Malik ibn Anas. Among his students, ash-Shafi'i is especially notable, having learned Iraqi jurisprudence from him. His Zahir ar-Riwayah books, such as Al-Mabsut, Al-Jami' as-Saghir and Al-Jami' al-Kabir, are foundational works of the Hanafi school and are still studied today.",
  "🕌 이맘 — 무함마드 이븐 알하산 앗샤이바니",
  "무함마드 이븐 알하산 앗샤이바니는 히즈라 132년/서기 750년 와시트에서 태어나 히즈라 189년/서기 805년 라이 근처에서 세상을 떠났습니다. 그는 아부 하니파, 아부 유수프, 말릭에게 배웠으며 앗샤피이가 대표적인 제자입니다. 『알맙수트』를 비롯한 그의 자히르 아르리와야 저작들은 하나피 학파의 기초 문헌입니다."
 ],
 [
  "🕌 امام — زفر بن ہذیل",
  "زفر بن الهذيل العنبري",
  "امام زفر بن ہذیل عنبری 110ھ/728ء میں پیدا ہوئے اور 158ھ/775ء میں بصرہ میں وفات پائی۔ آپ امام ابو حنیفہ کے بڑے شاگردوں میں سے تھے اور قیاس میں خاص مہارت رکھتے تھے۔ آپ کے استاد امام ابو حنیفہ کے علاوہ دیگر کوفی علماء بھی تھے۔ آپ کے شاگردوں اور راویوں نے آپ کے فقہی اقوال حنفی کتب میں نقل کیے۔ آپ کی کوئی مستقل مشہور کتاب محفوظ نہیں، مگر آپ کے اقوال حنفی فقہ کی کتابوں میں اہم مقام رکھتے ہیں۔",
  "adh-Dhahabi, Siyar A'lam an-Nubala; Ibn Khallikan, Wafayat al-A'yan",
  "🕌 Imam — Zufar ibn al-Hudhayl",
  "Imam Zufar ibn al-Hudhayl al-Anbari was born in 110 AH/728 CE and died in Basra in 158 AH/775 CE. He was among the senior students of Abu Hanifa and was especially skilled in analogical reasoning, qiyas. Besides Abu Hanifa, he also learned from other scholars of Kufa. His students and transmitters preserved his legal opinions in Hanafi books. No independent famous book of his survives, but his views hold an important place in Hanafi jurisprudence.",
  "🕌 이맘 — 주파르 이븐 알후자일",
  "주파르 이븐 알후자일은 히즈라 110년/서기 728년에 태어나 히즈라 158년/서기 775년 바스라에서 세상을 떠났습니다. 그는 아부 하니파의 주요 제자 중 한 명이었으며 유추 추론인 키야스에 특히 뛰어났습니다. 독립된 저작은 전해지지 않지만 그의 견해는 하나피 법학 서적에 중요하게 기록되어 있습니다."
 ],
 [
  "🕌 امام — عبدالرحمن بن قاسم",
  "عبد الرحمن بن القاسم العتقي",
  "امام عبدالرحمن بن قاسم عتقی 132ھ/750ء میں مصر میں پیدا ہوئے اور 191ھ/806ء میں وفات پائی۔ آپ کے بڑے استاد امام مالک بن انس تھے، جن کے ساتھ آپ مدینہ میں طویل عرصہ رہے۔ آپ کے شاگردوں میں سحنون بن سعید شامل ہیں، جنہوں نے آپ سے امام مالک کے مسائل روایت کیے۔ آپ کی روایات المدونہ کی بنیاد بنیں، جو مالکی فقہ کی سب سے اہم ابتدائی کتاب شمار ہوتی ہے۔",
  "adh-Dhahabi, Siyar A'lam an-Nubala; Ibn Khallikan, Wafayat al-A'yan",
  "🕌 Imam — Abd ar-Rahman ibn al-Qasim",
  "Imam Abd ar-Rahman ibn al-Qasim al-Utaqi was born in Egypt in 132 AH/750 CE and died in 191 AH/806 CE. His principal teacher was Malik ibn Anas, with whom he stayed in Madinah for a long period. His students included Sahnun ibn Sa'id, who transmitted Malik's legal questions from him. His narrations formed the foundation of Al-Mudawwana, regarded as the most important early book of Maliki jurisprudence and its transmission.",
  "🕌 이맘 — 압드 아르라흐만 이븐 알카심",
  "압드 아르라흐만 이븐 알카심은 히즈라 132년/서기 750년 이집트에서 태어나 히즈라 191년/서기 806년에 세상을 떠났습니다. 그는 말릭 이븐 아나스의 제자였으며 사흐눈 이븐 사이드가 그의 대표적인 제자입니다. 그의 전승은 말리키 법학의 중요한 초기 문헌인 『알무다와나』의 기초가 되었습니다."
 ],
 [
  "🕌 امام — سحنون بن سعید",
  "سحنون بن سعيد التنوخي",
  "امام سحنون بن سعید تنوخی 160ھ/776ء میں قیروان میں پیدا ہوئے اور 240ھ/854ء میں وفات پائی۔ آپ کے اساتذہ میں عبدالرحمن بن قاسم اور عبداللہ بن وہب شامل ہیں، جن سے آپ نے مالکی فقہ حاصل کی۔ آپ کے شاگردوں میں آپ کے بیٹے محمد بن سحنون مشہور ہیں۔ آپ کی مشہور کتاب المدونۃ الکبریٰ ہے، جس میں امام مالک کے مسائل ابن قاسم کی روایت سے مرتب کیے گئے اور مالکی مذہب کی بنیاد مضبوط ہوئی۔",
  "adh-Dhahabi, Siyar A'lam an-Nubala; Ibn Khallikan, Wafayat al-A'yan",
  "🕌 Imam — Sahnun ibn Sa'id",
  "Imam Sahnun ibn Sa'id at-Tanukhi was born in Qayrawan in 160 AH/776 CE and died in 240 AH/854 CE. His teachers included Abd ar-Rahman ibn al-Qasim and Abdullah ibn Wahb, from whom he learned Maliki jurisprudence. His son Muhammad ibn Sahnun was among his well-known students. His famous book is Al-Mudawwana al-Kubra, in which Malik's legal questions were arranged through Ibn al-Qasim's narration, strengthening the Maliki school.",
  "🕌 이맘 — 사흐눈 이븐 사이드",
  "사흐눈 이븐 사이드는 히즈라 160년/서기 776년 카이루완에서 태어나 히즈라 240년/서기 854년에 세상을 떠났습니다. 그는 압드 아르라흐만 이븐 알카심과 압둘라 이븐 와흐브에게 배웠으며 아들 무함마드 이븐 사흐눈이 대표적인 제자입니다. 그의 유명한 책은 『알무다와나 알쿠브라』입니다."
 ],
 [
  "🕌 امام — اسماعیل بن یحییٰ مزنی",
  "إسماعيل بن يحيى المزني",
  "امام اسماعیل بن یحییٰ مزنی 175ھ/791ء میں مصر میں پیدا ہوئے اور 264ھ/878ء میں وفات پائی۔ آپ کے بڑے استاد امام شافعی تھے، جن کے قریبی شاگردوں میں آپ شمار ہوتے ہیں۔ آپ کے شاگردوں میں ابو جعفر طحاوی اور دیگر مصری علماء شامل ہیں۔ آپ کی مشہور کتاب مختصر المزنی ہے، جس میں شافعی فقہ کو مختصر اور مرتب انداز میں پیش کیا گیا اور بعد میں اس پر بہت سی شروح لکھی گئیں۔",
  "adh-Dhahabi, Siyar A'lam an-Nubala; Ibn Khallikan, Wafayat al-A'yan",
  "🕌 Imam — Isma'il ibn Yahya al-Muzani",
  "Imam Isma'il ibn Yahya al-Muzani was born in Egypt in 175 AH/791 CE and died in 264 AH/878 CE. His principal teacher was ash-Shafi'i, among whose close students he was counted. His students included Abu Ja'far at-Tahawi and other Egyptian scholars who transmitted his learning. His famous book is Mukhtasar al-Muzani, which presented Shafi'i jurisprudence in a concise, ordered form and later received many commentaries by Shafi'i jurists.",
  "🕌 이맘 — 이스마일 이븐 야흐야 알무자니",
  "이스마일 이븐 야흐야 알무자니는 히즈라 175년/서기 791년 이집트에서 태어나 히즈라 264년/서기 878년에 세상을 떠났습니다. 그는 앗샤피이의 가까운 제자였으며 아부 자파르 앗타하위가 대표적인 제자입니다. 그의 유명한 책 『무흐타사르 알무자니』는 샤피이 법학을 간결하게 정리한 작품입니다."
 ],
 [
  "🕌 امام — ربیع بن سلیمان مرادی",
  "الربيع بن سليمان المرادي",
  "امام ربیع بن سلیمان مرادی 174ھ/790ء میں مصر میں پیدا ہوئے اور 270ھ/884ء میں وفات پائی۔ آپ کے بڑے استاد امام شافعی تھے، جن کی کتابوں کے آپ سب سے معتبر راوی سمجھے جاتے ہیں۔ آپ کے شاگردوں میں ابو جعفر طحاوی اور دیگر محدثین و فقہاء شامل ہیں۔ آپ کی بڑی خدمت کتاب الام کی روایت ہے، جس کے ذریعے امام شافعی کی فقہ محفوظ ہوئی اور شافعی مذہب آگے بڑھا۔",
  "adh-Dhahabi, Siyar A'lam an-Nubala; Ibn Khallikan, Wafayat al-A'yan",
  "🕌 Imam — Ar-Rabi' ibn Sulayman al-Muradi",
  "Imam ar-Rabi' ibn Sulayman al-Muradi was born in Egypt in 174 AH/790 CE and died in 270 AH/884 CE. His principal teacher was ash-Shafi'i, and he is regarded as the most reliable transmitter of ash-Shafi'i's books. His students included Abu Ja'far at-Tahawi and other hadith scholars and jurists. His great service was transmitting Kitab al-Umm, through which ash-Shafi'i's jurisprudence was preserved and the Shafi'i school was carried forward.",
  "🕌 이맘 — 아르라비 이븐 술라이만 알무라디",
  "아르라비 이븐 술라이만 알무라디는 히즈라 174년/서기 790년 이집트에서 태어나 히즈라 270년/서기 884년에 세상을 떠났습니다. 그는 앗샤피이의 제자이자 그의 책들을 가장 신뢰성 있게 전한 전승자입니다. 특히 『키타브 알움』의 전승을 통해 샤피이 법학이 보존되었습니다."
 ],
 [
  "🕌 امام — ابو بکر خلال",
  "أبو بكر أحمد بن محمد الخلال",
  "امام ابو بکر احمد بن محمد خلال 234ھ/848ء میں بغداد میں پیدا ہوئے اور 311ھ/923ء میں وفات پائی۔ آپ نے امام احمد بن حنبل کے شاگردوں، خاص طور پر ابو بکر مروزی، سے علم حاصل کیا۔ آپ کے شاگردوں میں عبدالعزیز غلام الخلال مشہور ہیں۔ آپ نے حنبلی مذہب کے مسائل کو جمع کر کے مرتب کیا، اس لیے آپ کو حنبلی مذہب کا جامع کہا جاتا ہے۔ آپ کی مشہور کتاب الجامع ہے۔",
  "adh-Dhahabi, Siyar A'lam an-Nubala; al-Khatib, Tarikh Baghdad",
  "🕌 Imam — Abu Bakr al-Khallal",
  "Imam Abu Bakr Ahmad ibn Muhammad al-Khallal was born in Baghdad in 234 AH/848 CE and died in 311 AH/923 CE. He learned from the students of Ahmad ibn Hanbal, especially Abu Bakr al-Marrudhi, gathering their reports of the Imam's views. His students included Abd al-Aziz, known as Ghulam al-Khallal. He collected and arranged the Hanbali school's questions, so he is called its compiler. His famous book is Al-Jami'.",
  "🕌 이맘 — 아부 바크르 알할랄",
  "아부 바크르 알할랄은 히즈라 234년/서기 848년 바그다드에서 태어나 히즈라 311년/서기 923년에 세상을 떠났습니다. 그는 아흐마드 이븐 한발의 제자들에게 배웠으며 한발리 학파의 견해를 모아 정리한 인물로 알려져 있습니다. 그의 유명한 책은 『알자미』입니다."
 ]
]);
/* ===== muhaddiseen: 12 items ===== */
makeFolder("muhaddiseen","محدثین عظام","📚","حدیث جمع کرنے والے امام، بخاری و مسلم سے ابن حجر تک، کتابوں کے ساتھ",
[
 [
  "📚 محدث — عبداللہ بن مبارک",
  "عبد الله بن المبارك",
  "امام عبداللہ بن مبارک 118ھ/736ء میں مرو میں پیدا ہوئے اور 181ھ/797ء میں ہیئت میں وفات پائی۔ آپ کے اساتذہ میں سفیان ثوری، مالک بن انس اور ابو حنیفہ شامل ہیں۔ آپ کے شاگردوں میں یحییٰ بن معین اور دیگر محدثین نمایاں ہیں۔ آپ حدیث، فقہ، زہد اور جہاد میں مشہور تھے۔ آپ کی معروف کتاب کتاب الزہد والرقائق ہے، جس میں زہد اور دل کی نرمی سے متعلق روایات جمع ہیں۔",
  "adh-Dhahabi, Siyar A'lam an-Nubala; al-Khatib, Tarikh Baghdad",
  "📚 Muhaddith — Abdullah ibn al-Mubarak",
  "Imam Abdullah ibn al-Mubarak was born in Marw in 118 AH/736 CE and died at Hit in 181 AH/797 CE. His teachers included Sufyan ath-Thawri, Malik ibn Anas and Abu Hanifa, from whom he learned hadith and jurisprudence. His students included Yahya ibn Ma'in and other hadith scholars. He was renowned for hadith, law, asceticism and striving. His well-known book is Kitab az-Zuhd wa ar-Raqa'iq, collecting reports on renunciation and softness of heart.",
  "📚 무핫디스 — 압둘라 이븐 알무바라크",
  "압둘라 이븐 알무바라크는 히즈라 118년/서기 736년 메르브에서 태어나 히즈라 181년/서기 797년 히트에서 세상을 떠났습니다. 그는 수피얀 앗사우리, 말릭 이븐 아나스, 아부 하니파에게 배웠으며 야흐야 이븐 마인이 대표적인 제자입니다. 그의 유명한 책은 『키타브 앗주흐드 와 아르라카이크』입니다."
 ],
 [
  "📚 محدث — محمد بن اسماعیل بخاری",
  "محمد بن إسماعيل البخاري",
  "امام محمد بن اسماعیل بخاری 194ھ/810ء میں بخارا میں پیدا ہوئے اور 256ھ/870ء میں خرتنگ میں وفات پائی۔ آپ کے اساتذہ میں امام احمد بن حنبل اور علی بن مدینی نمایاں ہیں۔ آپ کے شاگردوں میں امام مسلم، ترمذی اور نسائی شامل ہیں۔ آپ کی سب سے مشہور کتاب الجامع الصحیح ہے، جو صحیح بخاری کے نام سے معروف ہے اور قرآن کے بعد سب سے صحیح کتاب سمجھی جاتی ہے۔",
  "adh-Dhahabi, Siyar A'lam an-Nubala; al-Khatib, Tarikh Baghdad",
  "📚 Muhaddith — Muhammad ibn Isma'il al-Bukhari",
  "Imam Muhammad ibn Isma'il al-Bukhari was born in Bukhara in 194 AH/810 CE and died in Khartank in 256 AH/870 CE. His teachers included Ahmad ibn Hanbal and Ali ibn al-Madini, leading hadith critics of their age. His students included Muslim, at-Tirmidhi and an-Nasa'i, who transmitted hadith from him. His most famous book is Al-Jami' as-Sahih, known as Sahih al-Bukhari, regarded as the most authentic book after the Qur'an.",
  "📚 무핫디스 — 무함마드 이븐 이스마일 알부하리",
  "무함마드 이븐 이스마일 알부하리는 히즈라 194년/서기 810년 부하라에서 태어나 히즈라 256년/서기 870년 하르탕크에서 세상을 떠났습니다. 그는 아흐마드 이븐 한발과 알리 이븐 알마디니에게 배웠으며 무슬림과 앗티르미지가 대표적인 제자입니다. 그의 가장 유명한 책은 『사히흐 알부하리』로 알려진 『알자미 앗사히흐』입니다."
 ],
 [
  "📚 محدث — مسلم بن حجاج نیشاپوری",
  "مسلم بن الحجاج النيسابوري",
  "امام مسلم بن حجاج نیشاپوری 204ھ/820ء میں نیشاپور میں پیدا ہوئے اور 261ھ/875ء میں وہیں وفات پائی۔ آپ کے اساتذہ میں امام بخاری، یحییٰ بن معین اور احمد بن حنبل شامل ہیں۔ آپ کے شاگردوں میں ابو عیسیٰ ترمذی اور دیگر محدثین نمایاں ہیں۔ آپ کی سب سے مشہور کتاب الجامع الصحیح ہے، جو صحیح مسلم کے نام سے معروف ہے اور صحیح بخاری کے بعد احادیث کی اہم ترین کتابوں میں شمار ہوتی ہے۔",
  "adh-Dhahabi, Siyar A'lam an-Nubala; al-Khatib, Tarikh Baghdad",
  "📚 Muhaddith — Muslim ibn al-Hajjaj an-Naysaburi",
  "Imam Muslim ibn al-Hajjaj an-Naysaburi was born in Nishapur in 204 AH/820 CE and died there in 261 AH/875 CE. His teachers included al-Bukhari, Yahya ibn Ma'in and Ahmad ibn Hanbal. His students included Abu Isa at-Tirmidhi and other hadith scholars who learned from him. His most famous book is Al-Jami' as-Sahih, known as Sahih Muslim, counted among the most important hadith collections after Sahih al-Bukhari.",
  "📚 무핫디스 — 무슬림 이븐 알핫자즈 안나이샤부리",
  "무슬림 이븐 알핫자즈는 히즈라 204년/서기 820년 니샤푸르에서 태어나 히즈라 261년/서기 875년에 그곳에서 세상을 떠났습니다. 그는 알부하리와 야흐야 이븐 마인, 아흐마드 이븐 한발에게 배웠으며 앗티르미지가 대표적인 제자입니다. 그의 가장 유명한 책은 『사히흐 무슬림』으로 알려진 『알자미 앗사히흐』입니다."
 ],
 [
  "📚 محدث — ابو داؤد سجستانی",
  "أبو داود سليمان بن الأشعث السجستاني",
  "امام ابو داؤد سلیمان بن اشعث سجستانی 202ھ/817ء میں سجستان میں پیدا ہوئے اور 275ھ/889ء میں بصرہ میں وفات پائی۔ آپ کے اساتذہ میں امام احمد بن حنبل اور یحییٰ بن معین شامل ہیں۔ آپ کے شاگردوں میں امام ترمذی اور نسائی نمایاں ہیں۔ آپ کی مشہور کتاب السنن ہے، جو سنن ابی داؤد کے نام سے معروف ہے اور فقہی احکام کی احادیث کے لیے خاص طور پر اہم ماخذ سمجھی جاتی ہے۔",
  "adh-Dhahabi, Siyar A'lam an-Nubala; al-Khatib, Tarikh Baghdad",
  "📚 Muhaddith — Abu Dawud as-Sijistani",
  "Imam Abu Dawud Sulayman ibn al-Ash'ath as-Sijistani was born in Sijistan in 202 AH/817 CE and died in Basra in 275 AH/889 CE. His teachers included Ahmad ibn Hanbal and Yahya ibn Ma'in, from whom he learned hadith criticism. His students included at-Tirmidhi and an-Nasa'i. His famous book is As-Sunan, known as Sunan Abi Dawud, regarded as an especially important source for hadith concerning legal rulings and practice.",
  "📚 무핫디스 — 아부 다우드 앗시지스타니",
  "아부 다우드 앗시지스타니는 히즈라 202년/서기 817년 시지스탄에서 태어나 히즈라 275년/서기 889년 바스라에서 세상을 떠났습니다. 그는 아흐마드 이븐 한발과 야흐야 이븐 마인에게 배웠으며 앗티르미지와 안나사이가 대표적인 제자입니다. 그의 유명한 책은 『수난 아비 다우드』로 알려진 『앗수난』입니다."
 ],
 [
  "📚 محدث — محمد بن عیسیٰ ترمذی",
  "محمد بن عيسى الترمذي",
  "امام محمد بن عیسیٰ ترمذی 209ھ/824ء میں ترمذ میں پیدا ہوئے اور 279ھ/892ء میں وہیں وفات پائی۔ آپ کے اساتذہ میں امام بخاری، مسلم اور ابو داؤد شامل ہیں۔ آپ کے شاگردوں میں محمد بن احمد محبوبی مشہور ہیں، جنہوں نے آپ کی کتاب روایت کی۔ آپ کی مشہور کتاب الجامع ہے، جو جامع ترمذی کے نام سے معروف ہے، جس میں احادیث کے ساتھ فقہاء کے اقوال بھی ذکر کیے گئے ہیں۔",
  "adh-Dhahabi, Siyar A'lam an-Nubala; Ibn Khallikan, Wafayat al-A'yan",
  "📚 Muhaddith — Muhammad ibn Isa at-Tirmidhi",
  "Imam Muhammad ibn Isa at-Tirmidhi was born in Tirmidh in 209 AH/824 CE and died there in 279 AH/892 CE. His teachers included al-Bukhari, Muslim and Abu Dawud, the leading hadith masters of the time. His students included Muhammad ibn Ahmad al-Mahbubi, who transmitted his book. His famous work is Al-Jami', known as Jami' at-Tirmidhi, which mentions the opinions of jurists alongside the hadith reports it contains.",
  "📚 무핫디스 — 무함마드 이븐 이사 앗티르미지",
  "무함마드 이븐 이사 앗티르미지는 히즈라 209년/서기 824년 티르미지에서 태어나 히즈라 279년/서기 892년에 그곳에서 세상을 떠났습니다. 그는 알부하리, 무슬림, 아부 다우드에게 배웠으며 무함마드 이븐 아흐마드 알마흐부비가 대표적인 제자입니다. 그의 유명한 책은 『자미 앗티르미지』로 알려진 『알자미』입니다."
 ],
 [
  "📚 محدث — احمد بن شعیب نسائی",
  "أحمد بن شعيب النسائي",
  "امام احمد بن شعیب نسائی 215ھ/829ء میں نسا میں پیدا ہوئے اور 303ھ/915ء میں رملہ میں وفات پائی۔ آپ کے اساتذہ میں اسحاق بن راہویہ اور ابو داؤد شامل ہیں۔ آپ کے شاگردوں میں ابو بشر دولابی اور دیگر محدثین نمایاں ہیں۔ آپ کی مشہور کتاب السنن الصغریٰ ہے، جو سنن نسائی کے نام سے معروف ہے، جبکہ آپ کی السنن الکبریٰ بھی حدیث کا بڑا ذخیرہ ہے۔",
  "adh-Dhahabi, Siyar A'lam an-Nubala; Ibn Khallikan, Wafayat al-A'yan",
  "📚 Muhaddith — Ahmad ibn Shu'ayb an-Nasa'i",
  "Imam Ahmad ibn Shu'ayb an-Nasa'i was born in Nasa in 215 AH/829 CE and died in Ramla in 303 AH/915 CE. His teachers included Ishaq ibn Rahwayh and Abu Dawud, from whom he learned hadith. His students included Abu Bishr ad-Dulabi and other hadith scholars. His famous book is As-Sunan as-Sughra, known as Sunan an-Nasa'i, while his As-Sunan al-Kubra is also a large and important hadith collection.",
  "📚 무핫디스 — 아흐마드 이븐 슈아이브 안나사이",
  "아흐마드 이븐 슈아이브 안나사이는 히즈라 215년/서기 829년 나사에서 태어나 히즈라 303년/서기 915년 람라에서 세상을 떠났습니다. 그는 이스하크 이븐 라흐와이와 아부 다우드에게 배웠으며 아부 비슈르 앗둘라비가 대표적인 제자입니다. 그의 유명한 책은 『수난 안나사이』로 알려진 『앗수난 앗수그라』입니다."
 ],
 [
  "📚 محدث — محمد بن یزید ابن ماجہ",
  "محمد بن يزيد بن ماجه القزويني",
  "امام محمد بن یزید ابن ماجہ قزوینی 209ھ/824ء میں قزوین میں پیدا ہوئے اور 273ھ/887ء میں وہیں وفات پائی۔ آپ کے اساتذہ میں ابو بکر بن ابی شیبہ اور علی بن محمد طنافسی شامل ہیں۔ آپ کے شاگردوں میں ابو الحسن قطان مشہور ہیں، جنہوں نے آپ کی کتاب روایت کی۔ آپ کی مشہور کتاب السنن ہے، جو سنن ابن ماجہ کے نام سے معروف ہے اور صحاح ستہ میں شامل کی جاتی ہے۔",
  "adh-Dhahabi, Siyar A'lam an-Nubala; Ibn Khallikan, Wafayat al-A'yan",
  "📚 Muhaddith — Muhammad ibn Yazid Ibn Majah",
  "Imam Muhammad ibn Yazid Ibn Majah al-Qazwini was born in Qazwin in 209 AH/824 CE and died there in 273 AH/887 CE. His teachers included Abu Bakr ibn Abi Shaybah and Ali ibn Muhammad at-Tanafisi. His students included Abu al-Hasan al-Qattan, who transmitted his book. His famous work is As-Sunan, known as Sunan Ibn Majah, which is counted among the six canonical hadith collections, the Sihah Sittah.",
  "📚 무핫디스 — 무함마드 이븐 야지드 이븐 마자",
  "무함마드 이븐 야지드 이븐 마자는 히즈라 209년/서기 824년 카즈윈에서 태어나 히즈라 273년/서기 887년에 그곳에서 세상을 떠났습니다. 그는 아부 바크르 이븐 아비 샤이바 등에게 배웠으며 아부 알하산 알카탄이 대표적인 제자입니다. 그의 유명한 책은 『수난 이븐 마자』로 알려진 『앗수난』입니다."
 ],
 [
  "📚 محدث — عبداللہ بن عبدالرحمن دارمی",
  "عبد الله بن عبد الرحمن الدارمي",
  "امام عبداللہ بن عبدالرحمن دارمی 181ھ/797ء میں سمرقند میں پیدا ہوئے اور 255ھ/869ء میں وفات پائی۔ آپ کے اساتذہ میں یزید بن ہارون اور عبید اللہ بن موسیٰ شامل ہیں۔ آپ کے شاگردوں میں امام مسلم، ترمذی اور ابو داؤد نمایاں ہیں۔ آپ کی مشہور کتاب السنن ہے، جو مسند دارمی بھی کہلاتی ہے، جس میں احادیث فقہی ابواب کی ترتیب سے جمع کی گئی ہیں۔",
  "adh-Dhahabi, Siyar A'lam an-Nubala; al-Khatib, Tarikh Baghdad",
  "📚 Muhaddith — Abdullah ibn Abd ar-Rahman ad-Darimi",
  "Imam Abdullah ibn Abd ar-Rahman ad-Darimi was born in Samarkand in 181 AH/797 CE and died in 255 AH/869 CE. His teachers included Yazid ibn Harun and Ubaydullah ibn Musa, from whom he learned hadith. His students included Muslim, at-Tirmidhi and Abu Dawud, who transmitted from him. His famous book is As-Sunan, also called Musnad ad-Darimi, in which hadith are arranged according to chapters of jurisprudence.",
  "📚 무핫디스 — 압둘라 이븐 압드 아르라흐만 앗다리미",
  "압둘라 이븐 압드 아르라흐만 앗다리미는 히즈라 181년/서기 797년 사마르칸드에서 태어나 히즈라 255년/서기 869년에 세상을 떠났습니다. 그는 야지드 이븐 하룬 등에게 배웠으며 무슬림, 앗티르미지, 아부 다우드가 대표적인 제자입니다. 그의 유명한 책은 『무스나드 앗다리미』라고도 불리는 『앗수난』입니다."
 ],
 [
  "📚 محدث — محمد بن حبان بستی",
  "محمد بن حبان البستي",
  "امام محمد بن حبان بستی بست میں پیدا ہوئے اور 354ھ/965ء میں وہیں وفات پائی۔ آپ کے اساتذہ میں امام نسائی اور ابن خزیمہ شامل ہیں، جن سے آپ نے حدیث اور جرح و تعدیل حاصل کی۔ آپ کے شاگردوں میں حاکم نیشاپوری اور دیگر محدثین نمایاں ہیں۔ آپ کی مشہور کتاب الصحیح ہے، جو صحیح ابن حبان کے نام سے معروف ہے، اس کے علاوہ کتاب الثقات بھی راویوں کے حالات پر اہم کتاب ہے۔",
  "adh-Dhahabi, Siyar A'lam an-Nubala; Ibn Khallikan, Wafayat al-A'yan",
  "📚 Muhaddith — Muhammad ibn Hibban al-Busti",
  "Imam Muhammad ibn Hibban al-Busti was born in Bust and died there in 354 AH/965 CE. His teachers included an-Nasa'i and Ibn Khuzaymah, from whom he learned hadith and narrator criticism. His students included al-Hakim an-Naysaburi and other hadith scholars. His famous book is As-Sahih, known as Sahih Ibn Hibban, while his Kitab ath-Thiqat is also an important work on the biographies of reliable narrators.",
  "📚 무핫디스 — 무함마드 이븐 히반 알부스티",
  "무함마드 이븐 히반 알부스티는 부스트에서 태어나 히즈라 354년/서기 965년에 그곳에서 세상을 떠났습니다. 그는 안나사이와 이븐 쿠자이마에게 배웠으며 알하킴 안나이샤부리가 대표적인 제자입니다. 그의 유명한 책은 『사히흐 이븐 히반』으로 알려진 『앗사히흐』이며, 『키타브 앗시카트』도 중요합니다."
 ],
 [
  "📚 محدث — حاکم نیشاپوری",
  "أبو عبد الله محمد بن عبد الله الحاكم النيسابوري",
  "امام ابو عبداللہ محمد بن عبداللہ حاکم نیشاپوری 321ھ/933ء میں نیشاپور میں پیدا ہوئے اور 405ھ/1014ء میں وفات پائی۔ آپ کے اساتذہ میں ابن حبان اور دارقطنی شامل ہیں۔ آپ کے شاگردوں میں امام بیہقی نمایاں ہیں، جنہوں نے آپ سے بہت روایت کی۔ آپ کی مشہور کتاب المستدرک علی الصحیحین ہے، جس میں آپ نے بخاری و مسلم کی شرط پر مزید احادیث جمع کرنے کی کوشش کی۔",
  "adh-Dhahabi, Siyar A'lam an-Nubala; al-Khatib, Tarikh Baghdad",
  "📚 Muhaddith — Al-Hakim an-Naysaburi",
  "Imam Abu Abdullah Muhammad ibn Abdullah al-Hakim an-Naysaburi was born in Nishapur in 321 AH/933 CE and died in 405 AH/1014 CE. His teachers included Ibn Hibban and ad-Daraqutni, leading hadith critics of their time. His students included al-Bayhaqi, who transmitted a great deal from him. His famous book is Al-Mustadrak ala as-Sahihayn, in which he sought to gather further hadith meeting the conditions of al-Bukhari and Muslim.",
  "📚 무핫디스 — 알하킴 안나이샤부리",
  "알하킴 안나이샤부리는 히즈라 321년/서기 933년 니샤푸르에서 태어나 히즈라 405년/서기 1014년에 세상을 떠났습니다. 그는 이븐 히반과 앗다라쿠트니에게 배웠으며 알바이하키가 대표적인 제자입니다. 그의 유명한 책은 『알무스타드라크 알라 앗사히하인』입니다."
 ],
 [
  "📚 محدث — یحییٰ بن شرف نووی",
  "يحيى بن شرف النووي",
  "امام یحییٰ بن شرف نووی 631ھ/1233ء میں نوا میں پیدا ہوئے اور 676ھ/1277ء میں وہیں وفات پائی۔ آپ کے اساتذہ میں ابو اسحاق ابراہیم مرادی اور دیگر دمشقی علماء شامل ہیں۔ آپ کے شاگردوں میں ابن عطار اور دیگر شافعی علماء نمایاں ہیں۔ آپ کی مشہور کتابیں شرح صحیح مسلم اور ریاض الصالحین ہیں، اس کے علاوہ الاربعین النوویہ بھی بہت مقبول ہے اور مدارس میں پڑھائی جاتی ہے۔",
  "adh-Dhahabi, Tarikh al-Islam; Ibn Kathir, Al-Bidayah wa an-Nihayah",
  "📚 Muhaddith — Yahya ibn Sharaf an-Nawawi",
  "Imam Yahya ibn Sharaf an-Nawawi was born in Nawa in 631 AH/1233 CE and died there in 676 AH/1277 CE. His teachers included Abu Ishaq Ibrahim al-Muradi and other scholars of Damascus. His students included Ibn al-Attar and other Shafi'i scholars who transmitted his works. His famous books are Sharh Sahih Muslim and Riyad as-Salihin, while Al-Arba'in an-Nawawiyyah is also very popular and widely taught.",
  "📚 무핫디스 — 야흐야 이븐 샤라프 안나와위",
  "야흐야 이븐 샤라프 안나와위는 히즈라 631년/서기 1233년 나와에서 태어나 히즈라 676년/서기 1277년에 그곳에서 세상을 떠났습니다. 그는 다마스쿠스의 학자들에게 배웠으며 이븐 알아타르가 대표적인 제자입니다. 그의 유명한 책으로는 『샤르흐 사히흐 무슬림』과 『리야드 앗살리힌』이 있습니다."
 ],
 [
  "📚 محدث — ابن حجر عسقلانی",
  "أحمد بن علي بن حجر العسقلاني",
  "حافظ احمد بن علی ابن حجر عسقلانی 773ھ/1372ء میں قاہرہ میں پیدا ہوئے اور 852ھ/1449ء میں وہیں وفات پائی۔ آپ کے اساتذہ میں حافظ عراقی اور دیگر مصری محدثین شامل ہیں۔ آپ کے شاگردوں میں امام سخاوی نمایاں ہیں، جنہوں نے آپ کے حالات بھی لکھے۔ آپ کی مشہور کتابیں فتح الباری شرح صحیح بخاری اور الاصابہ فی تمییز الصحابہ ہیں، جو حدیث اور رجال کے علم میں بنیادی ماخذ سمجھی جاتی ہیں۔",
  "as-Sakhawi, Al-Jawahir wa ad-Durar; as-Sakhawi, Ad-Daw' al-Lami'",
  "📚 Muhaddith — Ibn Hajar al-Asqalani",
  "Hafiz Ahmad ibn Ali Ibn Hajar al-Asqalani was born in Cairo in 773 AH/1372 CE and died there in 852 AH/1449 CE. His teachers included al-Hafiz al-Iraqi and other Egyptian hadith scholars. His students included as-Sakhawi, who also wrote his biography. His famous books are Fath al-Bari, a commentary on Sahih al-Bukhari, and Al-Isabah fi Tamyiz as-Sahabah, both regarded as foundational sources in hadith and narrator studies.",
  "📚 무핫디스 — 이븐 하자르 알아스칼라니",
  "이븐 하자르 알아스칼라니는 히즈라 773년/서기 1372년 카이로에서 태어나 히즈라 852년/서기 1449년에 그곳에서 세상을 떠났습니다. 그는 알하피즈 알아이라키 등에게 배웠으며 앗사하위가 대표적인 제자입니다. 그의 유명한 책으로는 『파트흐 알바리』와 『알이사바 피 탐이이즈 앗사하바』가 있습니다."
 ]
]);
})();
