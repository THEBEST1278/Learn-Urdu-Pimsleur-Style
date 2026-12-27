// The language this app teaches. Everything the engine (app.js) needs to know about Urdu is here.
//
// Urdu is written right to left in its own form of the Arabic script, and leaves most short vowels out:
// کم is kam, but it could be read kim or kum. You are expected to know the word. So the pronunciation guide
// cannot be made from the spelling: every word the course uses is in WORDS below, with its guide, and that
// table is the one place to correct how a word is said. A few words that are spelled the same but said
// differently keep a small mark that tells them apart, in the text and for the voices: مَیں maiⁿ, I, and میں
// meⁿ, in; کِیا kiyaa, did, and کیا kyaa, what; سَو sau, a hundred, and سو so, asleep; اِس is, this, and اُس us, that.
// The guide:
//   long vowels are doubled or written as pairs: aa, ee, oo (and e, ai, o, au, which are long too);
//   a short a is the a of about (the u of cup);
//   ʰ is a puff of air after a consonant: kʰ, gʰ, chʰ, jʰ, tʰ, dʰ, pʰ, bʰ (written with ھ);
//   kh (خ) is the ch of Scottish loch, gh (غ) a gargled r, q (ق) a k from deep in the throat;
//   a capital is a retroflex sound, said with the tongue curled back: T, Tʰ, D, Dʰ, R, Rʰ;
//   ⁿ makes the vowel before it nasal, said partly through the nose: haiⁿ, naheeⁿ.
(function () {
  const NORM = s => String(s).normalize('NFC').replace(/\u0640/g, '').replace(/\u064A/g, '\u06CC').replace(/\u0643/g, '\u06A9'); // Urdu's own ی and ک
  const MARKS = /[\u064B-\u0652\u0654\u0670]/;
  const STRIP = s => NORM(s).replace(/[\u064B-\u0652\u0670]/g, '');

  // Every word of the course and how it is said: word guide, word guide, ... in the order of the Urdu alphabet.
  const WORDS = {};
  for (const pair of `
سوؤ so'o, تمہارے tumhaare, کیفے kaife, اُسے use, آدمی aadmee, پلیز pleez, انڈے anDe, ہمیں hameⁿ, لینا lenaa, مہنگی mehngee, کھلا kʰulaa,
آ aa, آؤ aao, آؤٹ aauT, آؤں aaooⁿ, آئی aaee, آئیڈیا aaiDiyaa, آئیں aaeⁿ, آئیے aaie, آئے aae, آباد aabaad,
آتا aataa, آتی aatee, آج aaj, آخر aakhir, آخری aakhiree, آداب aadaab, آدھا aadʰaa, آرام aaraam, آسان aasaan,
آلو aaloo, آمد aamad, آمدید aamdeed, آمین aameen, آنے aane, آواز aavaaz, آٹھ aaTʰ, آپ aap, آہستہ aahistaa,
آیا aayaa, اب ab, ابو abboo, ابھی abʰee, اتار utaar, اتاریے utaarie, اتنا itnaa, اتوار itvaar, اجازت ijaazat,
اجالا ujaalaa, احمد ehmad, اداس udaas, اردو urdoo, ارمان armaan, ارے are, استاد ustaad, استانی ustaanee,
اسلام islaam, اسٹاپ sTop, اسٹیشن sTeshan, اعزاز ezaaz, الحمد al-hamd, الرجی elarjee, السلام assalaam, الف alif,
اللہ allaah, الگ alag, امریکہ amerikaa, امی ammee, امید ummeed, ان in, انتظار intazaar, اندر andar,
اندھیرا andʰeraa, انکل ankal, انگریزی angrezee, اور aur, اونچا ooⁿchaa, اُس us, اِس is, اِسے ise, اٹھو uTʰo,
اپنا apnaa, اپنی apnee, اچانک achaanak, اچھا achchʰaa, اچھی achchʰee, اچھے achchʰe, اکیلا akelaa, اکیلی akelee,
اگر agar, اگلے agle, ایسا aisaa, ایسی aisee, ایم em, ایمان eemaan, ایماندار eemaandaar, ایمبولینس embulens,
اینڈ enD, ایک ek, اے e, بائبل baaibal, بائیں baaeⁿ, بات baat, باتھ baatʰ, باجی baajee, بادشاہ baadshaah,
بادشاہی baadshaahee, بادل baadal, بار baar, بارش baarish, بارہ baareh, بازار baazaar, باس bos, باغ baagh,
باقی baaqee, بال baal, بالکل bilkul, بان baan, باورچی baavarchee, باہر baahar, بتاؤ bataao, بجا bajaa,
بجاتا bajaataa, بجاتی bajaatee, بجلی bijlee, بجے baje, بخار bukhaar, بخیر bakhair, بدل badal, بدھ budʰ,
برا buraa, براہِ baraahe, برسات barsaat, برکت barkat, بریانی biryaanee, بس bas, بعد baad, بل bil, بلائیے bulaaie,
بن ban, بند band, بور bor, بول bol, بولتا boltaa, بولتی boltee, بولتے bolte, بولیے bolie, بَل bal, بٹوا baTuaa,
بٹھاتا biTʰaataa, بچاؤ bachaao, بچے bachche, بڑا baRaa, بڑی baRee, بکنگ buking, بھ bʰe, بھائی bʰaaee, بھات bʰaat,
بھول bʰool, بھوک bʰook, بھی bʰee, بھیجوں bʰejooⁿ, بہت bahut, بہتر behtar, بہن behen, بہنیں behneⁿ, بیس bees,
بیمار beemaar, بینک baink, بیوی beevee, بیٹا beTaa, بیٹری baiTree, بیٹھ baiTʰ, بیٹھیے baiTʰie, بیٹی beTee,
بیگ baig, بے be, تال taal, تشریف tashreef, تصویر tasveer, تصویریں tasveereⁿ, تعریف taareef, تعلیم taaleem,
تم tum, تمنا tamannaa, تمہارا tumhaaraa, تمہاری tumhaaree, تمہیں tumheⁿ, تو to, تولیہ tauliyaa, تکلف takalluf,
تکلیف takleef, تھ tʰe, تھا tʰaa, تھوڑا tʰoRaa, تھوڑی tʰoRee, تھک tʰak, تھی tʰee, تھیلا tʰailaa, تھیں tʰeeⁿ,
تھے tʰe, تیار taiyaar, تیرنا tairnaa, تیز tez, تیس tees, تین teen, تیکھا teekʰaa, تے te, ثابت saabit, ثے se,
جا jaa, جاؤ jaao, جاؤں jaaooⁿ, جائیے jaaie, جائے jaae, جاتا jaataa, جاتی jaatee, جان jaan, جانا jaanaa,
جانے jaane, جب jab, جل jal, جلدی jaldee, جمعرات jumeraat, جمعہ jumaa, جمعے jume, جوتے joote, جگہ jagah, جی jee,
جیتی jeetee, جیتے jeete, جیسا jaisaa, جیم jeem, جیون jeevan, حافظ haafiz, حال haal, حالات haalaat,
حالانکہ haalaaⁿke, حبس habs, حسن hasan, حقیقت haqeeqat, حلال halaal, حے he, خالی khaalee, خان khaan,
خاندان khaandaan, خانہ khaanaa, ختم khatm, خدا khudaa, خداوند khudaavand, خدایا khudaayaa, خواہش khaahish,
خواہشیں khaahisheⁿ, خوبصورت khoobsoorat, خود khud, خور khor, خوش khush, خوشبو khushboo, خوشی khushee,
خیال khayaal, خے khe, دائیں daaeⁿ, دادا daadaa, دادی daadee, دار daar, دال daal, دان daan, درد dard, دس das,
دعا duaa, دفتر daftar, دفعہ dafaa, دم dam, دن din, دنیا dunyaa, دو do, دوائی davaaee, دودھ doodʰ, دور door,
دوست dost, دوستی dostee, دوسرا doosraa, دوپہر dopahar, دوں dooⁿ, دکان dukaan, دکاندار dukaandaar, دکھا dikʰaa,
دکھائیے dikʰaaie, دھ dʰe, دھان dʰaan, دھند dʰund, دھوپ dʰoop, دھیان dʰyaan, دیجیے deejie, دیر der, دین deen,
دیکھ dekʰ, دیکھا dekʰaa, دیکھنے dekʰne, دیکھی dekʰee, دیں deⁿ, دے de, ذال zaal, ذرا zaraa, ذکر zikr, رات raat,
راتوں raatoⁿ, راج raaj, راحت raahat, راز raaz, راستہ raastaa, راستے raaste, رانی raanee, رسید raseed,
رشتے rishte, رمضان ramzaan, رنگ rang, روز roz, روم room, روٹی roTee, روپیہ rupyaa, روپے rupye, روکیے rokie,
رکشہ rikshaa, رکشے rikshe, رکھ rakʰ, رکھتا rakʰtaa, رکھتی rakʰtee, رکھیے rakʰie, رکیے rukie, رہا rahaa,
رہتا rehtaa, رہتی rehtee, رہتے rehte, رہنے rehne, رہو raho, رہوں rahooⁿ, رہی rahee, رہے rahe, ریلوے relve, رے re,
زبان zabaan, زبر zabar, زبردست zabardast, زبور zaboor, زندگی zindagee, زور zor, زکام zukaam, زیادہ zyaadaa,
زیر zer, زے ze, سا saa, سائز saaiz, سات saat, ساتھ saatʰ, سارہ saaraa, سال saal, سامان saamaan, سامنے saamne,
ساڑھے saaRʰe, سب sab, سبزی sabzee, ستان staan, سر sar, سردی sardee, سستا sastaa, سفید safed, سلام salaam,
سلامتی salaamatee, سمجھ samajʰ, سمجھنا samajʰnaa, سمجھیے samjʰie, سموسہ samosaa, سموسے samose, سن sun, سو so,
سوئی soee, سوا savaa, سونے sone, سوچوں sochooⁿ, سویا soyaa, سَو sau, سِم sim, سڑک saRak, سکتا saktaa,
سکتی saktee, سکتے sakte, سی see, سیب seb, سیدھے seedʰe, سین seen, سیٹ seeT, سیکھ seekʰ, سیکھوں seekʰooⁿ, سے se,
شاء shaa, شاباش shaabaash, شادی shaadee, شاعری shaairee, شالامار shaalaamaar, شام shaam, شامل shaamil,
شاید shaayad, شب shab, شروع shuroo, شمع shamaa, شوہر shauhar, شکر shukr, شکریہ shukriyaa, شہر shehar, شین sheen,
صاف saaf, صبح subah, صحیح sahee, صرف sirf, صفر sifar, صواد svaad, صورت soorat, ضرور zaroor, ضروری zarooree,
ضواد zvaad, طالب taalib, طالبہ taalibaa, طرح tarah, طرف taraf, طوئے toe, ظوئے zoe, عائشہ aaishaa, عجائب ajaaib,
عدالت adaalat, علم ilm, علی alee, علیکم alaikum, عمر umr, عید eed, عیسیٰ eesaa, عین ain, غسل ghusal, غصہ ghussaa,
غلط ghalat, غلطی ghaltee, غنہ ghunnaa, غین ghain, فائی faaee, فارم faarm, فرق farq, فرمائیے farmaaie,
فلائٹ flaaiT, فلم film, فون fon, فکر fikr, فے fe, قاف qaaf, قبرستان qabristaan, قریب qareeb, قسمت qismat,
قمر qamar, قیمت qeemat, لائق laaiq, لائیے laaie, لال laal, لام laam, لاہور laahaur, لب lab, لفٹ lifT,
للہ lillaah, لمبا lambaa, لمبی lambee, لندن landan, لو lo, لوگوں logoⁿ, لوں looⁿ, لڑکا laRkaa, لکھا likʰaa,
لکھو likʰo, لکھیے likʰie, لگ lag, لگا lagaa, لگاؤ lagaao, لگتا lagtaa, لگی lagee, لگے lage, لیجیے leejie,
لیٹ leT, لیکن lekin, لیں leⁿ, لیے lie, لے le, ماشاء maashaa, مبارک mubaarak, مت mat, متفق muttafiq, مجھے mujʰe,
مد madd, مدد madad, مر mar, مرچ mirch, مری maree, مرے mire, مزہ mazaa, مزیدار mazedaar, مسئلہ masalaa,
مسجد masjid, مسلمان musalmaan, مسیح maseeh, مشکل mushkil, مصروف masroof, مطلب matlab, معاف maaf, معافی maafee,
معذرت maazarat, معلوم maaloom, مل mil, ملا milaa, ملتے milte, ملی milee, ملیں mileⁿ, منحصر munhasir, مندر mandir,
منٹ minaT, منگل mangal, موسم mausam, موسیقی mauseeqee, مونگ mooⁿg, مَیل mail, مِیل meel, پھول pʰool, مَیں maiⁿ, مچھلی machʰlee,
مڑیے muRie, مکتب maktab, مہربانی meherbaanee, مہنگا mehngaa, مہینے maheene, میرا meraa, میری meree, میرے mere,
میسج maisej, میل mel, میم meem, مینیو menyoo, میٹنگ meeTing, میں meⁿ, ناشتہ naashtaa, نام naam, نانا naanaa,
نانی naanee, ناچتے naachte, نظر nazar, نقد naqad, نقشے naqshe, نمبر nambar, نمک namak, نو nau, نون noon,
نکالو nikaalo, نکلی niklee, نکلے nikle, نہ na, نہیں naheeⁿ, نیا nayaa, نیلا neelaa, نیٹ neT, نے ne, واؤ vaao,
وائی vaaee, واقعی vaaqaee, والا vaalaa, والد vaalid, والدہ vaalidaa, والدین vaalidain, والی vaalee, والے vaale,
واپس vaapas, واہ vaah, ورزش varzish, ورڈ varD, ورک vark, وعدہ vaadaa, وعلیکم vaalaikum, وقت vaqt, وہ voh,
وہاں vahaaⁿ, ویژن vizhan, ویک veek, ٹال Taal, ٹرین Tren, ٹماٹر TamaaTar, ٹکٹ TikaT, ٹھ Tʰe, ٹھنڈ TʰanD,
ٹھنڈا TʰanDaa, ٹھہروں Tʰehrooⁿ, ٹھہریں Tʰehreⁿ, ٹھیک Tʰeek, ٹی Tee, ٹیبل Tebal, ٹیلی Telee, ٹے Te, پارک paark,
پاس paas, پاسپورٹ paasporT, پانچ paaⁿch, پانی paanee, پاک paak, پاکستان paakistaan, پاکستانی paakistaanee,
پتا pataa, پتی pattee, پتے pate, پر par, پرانا puraanaa, پرانی puraanee, پرانے puraane, پرسوں parsoⁿ,
پسند pasand, پسندیدہ pasandeedaa, پل pal, پلان plaan, پلیٹ pleT, پندرہ pandreh, پولیس pulis, پونے paune,
پچاس pachaas, پچھلی pichʰlee, پچھلے pichʰle, پڑا paRaa, پڑتا paRtaa, پڑھ paRʰ, پڑھا paRʰaa, پڑھائی paRʰaaee,
پڑھانا paRʰaanaa, پڑھنا paRʰnaa, پڑھی paRʰee, پکا pakaa, پکانا pakaanaa, پکّا pakkaa, پھ pʰe, پھر pʰir, پھل pʰal,
پھلی pʰalee, پہ pe, پہلی pehlee, پہلے pehle, پہن pehen, پہننا pehennaa, پی pee, پیار pyaar, پیاس pyaas,
پیتے peete, پیر peer, پیسے paise, پیش pesh, پیلا peelaa, پیمنٹ pemenT, پینے peene, پیو piyo, پیٹ peT, پیک paik,
پے pe, چائے chaae, چابی chaabee, چار chaar, چالیس chaalees, چاول chaaval, چاہتا chaahtaa, چاہتی chaahtee,
چاہیے chaahie, چراگاہوں charaagaahoⁿ, چرچ charch, چشموں chashmoⁿ, چشمی chashmee, چل chal, چلا chalaa,
چلتے chalte, چلو chalo, چلی chalee, چلیں chaleⁿ, چلیے chalie, چمکنے chamakne, چوری choree, چوپان chaupaan,
چچا chachaa, چڑیا chiRyaa, چکن chikan, چھ chʰe, چھتری chʰatree, چھوٹا chʰoTaa, چھوٹی chʰoTee, چھوڑ chʰoR,
چھٹی chʰuTTee, چھے chʰe, چیز cheez, چینی cheenee, چیک chek, چے che, ڈال Daal, ڈاک Daak, ڈاکٹر DokTar, ڈر Dar,
ڈرامے Draame, ڈگری Digree, ڈھائی Dʰaaee, ڈھونڈ DʰooⁿD, ڈیڑھ DeRʰ, ڑے Re, ژے zhe, کا kaa, کارڈ kaarD, کاف kaaf,
کافی kofee, کال kaal, کالا kaalaa, کام kaam, کان kaan, کب kab, کتاب kitaab, کتابیں kitaabeⁿ, کتب kutub,
کتنا kitnaa, کتنی kitnee, کتنے kitne, کدھر kidʰar, کر kar, کراچی karaachee, کرایہ kiraayaa, کرتا kartaa,
کرتی kartee, کرتے karte, کرسمس krismas, کرنا karnaa, کرو karo, کروں karooⁿ, کرکٹ krikeT, کریں kareⁿ, کس kis,
کل kal, کلو kilo, کم kam, کمال kamaal, کمر kamar, کمرہ kamraa, کمپیوٹر kampyooTar, کمی kamee, کو ko, کوئی koee,
کون kaun, کِیا kiyaa, کپڑے kapRe, کچھ kuchʰ, کھ kʰe, کھا kʰaa, کھائیے kʰaaie, کھائے kʰaae, کھاتا kʰaataa,
کھاتی kʰaatee, کھال kʰaal, کھانا kʰaanaa, کھانسی kʰaaⁿsee, کھایا kʰaayaa, کھلی kʰulee, کھو kʰo, کھیل kʰel,
کھینچ kʰeench, کہ ke, کہا kahaa, کہاں kahaaⁿ, کہتی kehtee, کہتے kehte, کہنا kehnaa, کہیے kahie, کی kee, کیا kyaa,
کیجیے keejie, کیسا kaisaa, کیسی kaisee, کیسے kaise, کیونکہ kyoⁿke, کیوں kyoⁿ, کے ke, گئی gaee, گئے gae, گا gaa,
گاف gaaf, گانے gaane, گاڑی gaaRee, گردوارہ gurdvaaraa, گرم garm, گرمی garmee, گرمیوں garmiyoⁿ, گزار guzaar,
گلستان gulistaan, گندا gandaa, گوشت gosht, گٹار giTaar, گھ gʰe, گھر gʰar, گھنٹے gʰanTe, گھومنے gʰoomne, گی gee,
گیا gayaa, گیارہ gyaareh, گے ge, ہاتھ haatʰ, ہاں haaⁿ, ہر har, ہرا haraa, ہری haree, ہزار hazaar,
ہزاروں hazaaroⁿ, ہسپتال haspataal, ہفتہ haftaa, ہفتے hafte, ہم ham, ہماری hamaaree, ہمزہ hamzaa,
ہندوستان hindustaan, ہنزہ hunzaa, ہو ho, ہوئی huee, ہوا huaa, ہوتا hotaa, ہوتی hotee, ہوٹل hoTal, ہوں hooⁿ,
ہَوا havaa, ہی hee, ہیلو hailo, ہیں haiⁿ, ہے hai, ی ee, یا yaa, یاد yaad, ید eed, یسوع yasoo, یہ yeh,
یہاں yahaaⁿ, یہیں yaheeⁿ, یے ye
`.split(/[,\n]+/)) {
    const [w, g] = pair.trim().split(' ');
    if (w) WORDS[NORM(w)] = g;
  }

  // For a word that is not in the table (a learner's own text): the consonants, and the vowels that are written.
  const CONS = {
    'ب': 'b', 'پ': 'p', 'ت': 't', 'ٹ': 'T', 'ث': 's', 'ج': 'j', 'چ': 'ch', 'ح': 'h', 'خ': 'kh', 'د': 'd', 'ڈ': 'D', 'ذ': 'z',
    'ر': 'r', 'ڑ': 'R', 'ز': 'z', 'ژ': 'zh', 'س': 's', 'ش': 'sh', 'ص': 's', 'ض': 'z', 'ط': 't', 'ظ': 'z', 'ع': '', 'غ': 'gh',
    'ف': 'f', 'ق': 'q', 'ک': 'k', 'گ': 'g', 'ل': 'l', 'م': 'm', 'ن': 'n', 'ں': 'ⁿ', 'ہ': 'h', 'ھ': 'ʰ', 'ۃ': 't', 'ء': '',
    'ا': 'aa', 'آ': 'aa', 'و': 'o', 'ؤ': 'o', 'ی': 'ee', 'ئ': '', 'ے': 'e', 'ۓ': 'e', '\u064E': 'a', '\u0650': 'i', '\u064F': 'u', '\u0670': 'aa',
  };
  const lookup = w => WORDS[NORM(w)] || WORDS[STRIP(w)] || null;
  const guess = w => [...NORM(w)].map(c => CONS[c] ?? '').join('') || w;
  function word(w) {
    return lookup(w) || guess(w);
  }

  // The guide as sounds: consonants (with their puff), vowels (with their ⁿ).
  const UNIT = /(chʰ|kh|gh|sh|zh|ch|[kgjTDRtdpb]ʰ|[bpttTdDkgqjszrRlmnhfvy])|(aa|ee|oo|ai|au|e(?=h(?![aeiou]))|[eo]|[aiu])(ⁿ?)|'/g;
  const LONG = new Set(['aa', 'ee', 'oo', 'e', 'ai', 'o', 'au']);
  function sounds(g) {
    const out = [];
    g.replace(UNIT, (m, c, v, n, at) => {
      if (c) out.push({ t: 'C', r: c });
      else if (v) out.push({ t: 'V', r: v + (n || ''), v, long: LONG.has(v) && !(v === 'e' && (g[at + 1] === 'h' || (g[at - 1] === 'h' && at < g.length - 1))) }); // the e next to an h is a short a
      return '';
    });
    return out;
  }
  // Which letters can write a sound (longest first).
  const SPELL = {
    k: ['ک'], kʰ: ['کھ'], g: ['گ'], gʰ: ['گھ'], q: ['ق'], kh: ['خو', 'خ'], gh: ['غ'], ch: ['چ'], chʰ: ['چھ'], j: ['ج'], jʰ: ['جھ'],
    T: ['ٹ'], Tʰ: ['ٹھ'], D: ['ڈ'], Dʰ: ['ڈھ'], R: ['ڑ'], Rʰ: ['ڑھ'], t: ['ت', 'ط', 'ۃ'], tʰ: ['تھ'], d: ['د'], dʰ: ['دھ'], n: ['ن', 'ں'],
    p: ['پ'], pʰ: ['پھ'], f: ['ف'], b: ['ب'], bʰ: ['بھ'], m: ['م', 'ن'], y: ['ی', 'ئ', ''], r: ['ر'], l: ['ل'], v: ['و'],
    sh: ['ش'], zh: ['ژ'], s: ['س', 'ص', 'ث'], z: ['ز', 'ذ', 'ض', 'ظ'], h: ['ہ', 'ح', 'ھ'],
    a: ['اَ', 'عَ', 'ا', 'ع', 'ہ', '\u064E', ''], i: ['اِ', 'عِ', 'ا', 'ع', 'ئ', 'ی', '\u0650', ''], u: ['اُ', 'عُ', 'ا', 'ع', 'و', '\u064F', ''],
    aa: ['آ', 'عا', 'ا', 'ہ', 'یٰ', 'ى', 'ی', 'ٰ', '\u0670', 'اع', 'ع', ''], ee: ['ئی', 'ای', 'عی', 'یع', 'ی', 'ِی', 'ئ', 'ِ'], oo: ['ؤ', 'او', 'اُو', 'عو', 'ُو', 'و'],
    e: ['ئے', 'اے', 'ای', 'یے', 'ے', 'ی', 'ئ', 'ۓ', 'ہ', 'ا', 'ع', ''], ai: ['اَے', 'اے', 'عی', 'َی', 'َے', 'ای', 'ی', 'ے'], o: ['ؤ', 'او', 'اؤ', 'عو', 'و', 'ہ'], au: ['او', 'َو', 'عو', 'و'],
  };
  const SILENT = new Set(['ع', 'ء', 'ئ', '\u0651', '\u0652', 'ہ', 'و', 'ا', 'ل', '\u064B', '\u0654']);
  // Match the sounds of a word to its letters, so a syllable can be shown in Urdu letters too.
  function align(w, snd) {
    const s = NORM(w), memo = new Set();
    const go = (i, k, prev) => {
      if (k === snd.length) return [...s.slice(i)].every(c => SILENT.has(c)) ? [s.slice(i)] : null;
      const id = `${i},${k}`;
      if (memo.has(id)) return null;
      const u = snd[k], base = u.t === 'V' ? u.v : u.r;
      const list = SPELL[base] || [];
      const nasal = u.t === 'V' && u.r.endsWith('ⁿ');
      const tries = [];
      for (const f of list) {
        if (!s.startsWith(f, i)) continue;
        if (nasal) { for (const n of ['ں', 'ن']) if (s.startsWith(n, i + f.length)) tries.push(f + n); } else tries.push(f);
      }
      // a doubled consonant is written once: اچھا achchʰaa
      if (u.t === 'C' && k && snd[k - 1].t === 'C' && snd[k - 1].r[0] === u.r[0]) tries.push('');
      if (u.t === 'C' && snd[k + 1] && snd[k + 1].t === 'C' && snd[k + 1].r.startsWith(u.r)) tries.push('');
      for (const f of tries) {
        const r = go(i + f.length, k + 1, f);
        if (r) return [f, ...r];
      }
      if (i < s.length && SILENT.has(s[i])) { const r = go(i + 1, k, ''); if (r) { r[0] = s[i] + r[0]; return r; } }
      memo.add(id);
      return null;
    };
    const r = go(0, 0, '');
    if (!r) return null;
    const tail = r.pop();
    if (tail) r[r.length - 1] += tail;
    return r;
  }

  // Syllables of a word as said: [{ ch, text, long }] (ch in Urdu letters, text in the guide).
  function syllables(w) {
    const g = word(w), snd = sounds(g);
    const vi = snd.map((s, i) => (s.t === 'V' ? i : -1)).filter(i => i >= 0);
    const src = align(w, snd);
    const whole = [{ ch: NORM(w), text: g, long: snd.some(s => s.long) }];
    if (vi.length < 2 || !src) return whole;
    const groups = vi.map(() => []);
    let k = 0;
    snd.forEach((s, i) => {
      const x = { ...s, src: src[i] };
      if (s.t === 'V') { groups[k].push(x); k++; return; }
      const nextV = vi.find(v => v > i);
      if (nextV == null) { groups[groups.length - 1].push(x); return; }
      const prevV = [...vi].reverse().find(v => v < i);
      if (prevV == null) { groups[k].push(x); return; }
      const run = nextV - prevV - 1, pos = i - prevV; // consonants between two vowels: one opens the next syllable
      if (pos === run) groups[k].push(x); else groups[k - 1].push(x);
    });
    return groups.map(x => ({ ch: x.map(s => s.src).join(''), text: x.map(s => s.r).join(''), long: x.some(s => s.long) }));
  }

  const LETTER = '\u0621-\u063A\u0641-\u0652\u0654\u0670\u0679\u067E\u0686\u0688\u0691\u0698\u06A9\u06AF\u06BA\u06BE\u06C1-\u06C3\u06CC\u06D2\u06D3';
  const WORD = new RegExp(`[${LETTER}]+`, 'g');
  const CONSONANT = new RegExp(`[${LETTER.replace('\\u0641-\\u0652\\u0654\\u0670', '\\u0641-\\u064A')}]`);

  const api = {
    code: 'ur',
    bcp47: 'ur-PK',
    name: 'Urdu',
    dir: 'rtl',
    // The two people in every conversation (Microsoft's voices Asad and Uzma, until native recordings
    // replace them).
    speakers: { male: 'Ali', female: 'Ayesha' },
    testPhrase: 'السلام علیکم! آپ کیسے ہیں؟',
    // Anything that is not part of a word: Urdu letters and vowel marks are.
    notLetters: new RegExp(`[^${LETTER}]`, 'g'),
    wordRe: new RegExp(`[${LETTER}]`),
    romUnit: /[^\s—–]+/g,
    plainReading: false,
    stripPoints: s => s,
    combining: /[\u064B-\u0652\u0654\u0670]/,
    // Speech recognition: compare without vowel marks, hamza, punctuation or spaces.
    speechNorm: s => STRIP(s).replace(/[أإآٱ]/g, 'ا').replace(/ۂ/g, 'ہ').replace(/ؤ/g, 'و').replace(/ئ/g, 'ی')
      .replace(/[\s.,!?…'"“”:;()—–،؟؛۔-]/g, ''),
    syncUrl: 'https://learn-urdu-sync.businessempire767.workers.dev',

    // Letters › Sounds: which characters of `text` are the letter of the card `it` (one true / false per
    // character). A card's th lists its forms, separated by spaces.
    part(it, text) {
      const t = [...NORM(text)], marks = new Array(t.length).fill(false);
      const forms = (it.marks || NORM(it.th).replace(/[\u25CC\u0640]/g, '').split(/\s+/)).filter(Boolean).map(f => [...NORM(f)]);
      for (const f of forms) for (let i = 0; i + f.length <= t.length; i++) {
        if (f.every((c, j) => t[i + j] === c)) {
          // a letter's card does not light the same letter with its puff (ک is not کھ)
          if (f.length === 1 && t[i + 1] === 'ھ' && f[0] !== 'ھ') continue;
          for (let j = 0; j < f.length; j++) marks[i + j] = true;
          if (f.length === 1 && CONSONANT.test(f[0])) for (let j = i + 1; j < t.length && MARKS.test(t[j]); j++) marks[j] = true;
        }
      }
      return marks;
    },

    // The Letters tab: the Urdu script.
    letters: {
      tab: 'Letters',
      kinds: { letter: 'letter', long: 'letter', curl: 'letter', throat: 'letter', puff: 'letter pair', vowel: 'vowel mark', sign: 'sign' },
      intro: k => `This ${k} sounds like this:`,
      ask: k => `How do you say this ${k}?`,
      which: k => `Which ${k} makes this sound? Picture it, or write it in the air.`,
      soundAsk: it => 'How is this said?',
      soundIntro: n => `${n} letters and signs, a few new ones each round`,
      spoken: false,
      today: 'Five minutes on the Urdu letters.',
    },

    // The pronunciation guide: one unit per word.
    romanize(text) {
      return NORM(text).replace(WORD, word).replace(/،/g, ',').replace(/؟/g, '?').replace(/؛/g, ';').replace(/۔/g, '.').replace(/[“”«»]/g, '"');
    },
    // The key of a word's own recording and meaning: the word itself, with any mark it has.
    wordKey(text, from, to) {
      return NORM(text.slice(from, to)).replace(api.notLetters, '');
    },
    syllables,
    word,
    known: w => !!lookup(w), // in the table? (tools/check_course.js)
    aligned: w => !!align(w, sounds(word(w))), // does the guide fit the spelling? (tools/check_course.js)

    // Urdu changes for who is speaking and who is spoken to: مَیں تھک گیا ہوں / مَیں تھک گئی ہوں (a man / a
    // woman says "I'm tired"), آپ کیسے ہیں؟ / آپ کیسی ہیں؟ (how are you, to a man / to a woman).
    //   {m|f}      the speaker's form: male | female
    //   {>m|f}     the listener's form: to a man | to a woman
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
