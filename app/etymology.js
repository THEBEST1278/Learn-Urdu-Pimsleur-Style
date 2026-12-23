// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
// Urdu grew in the camps and courts of north India: its frame and its small words are the same as Hindi's,
// and its learned and polite words come from Persian, Arabic and Turkish. Once you know the pieces, many
// long words come apart.
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [Urdu or source word, guide, meaning of the piece on its own]
//          (guide: null, from app/lang.js at the end of this file)
//   note:  optional; the story behind it, or other words built the same way
// The keys are the words as they appear in the course.
// The stories are the ones teachers tell; for some, scholars know an older, more complicated history.
// Every entry should be checked by a native speaker (docs/REVIEW.md).
window.ETYMOLOGY = {
  "سلام": { en: "peace; a greeting", parts: [["s-l-m", "s-l-m", "Arabic root: whole, safe, at peace"]], note: "سلامتی, safety and peace, and the names Islam and Salma are from the same root. Hebrew shalom is its cousin." },
  "السلام": { en: "the peace", parts: [["ال", "al", "Arabic: the"], ["سلام", null, "peace"]], note: "السلام علیکم: the peace be upon you." },
  "علیکم": { en: "upon you", parts: [["علیٰ", "alaa", "Arabic: on"], ["کم", "kum", "Arabic: you (many)"]], note: "It is said to one person too, out of respect." },
  "شکریہ": { en: "thank you", parts: [["شکر", null, "Arabic: thanks, gratitude"], ["یہ", "iyaa", "(makes a noun)"]], note: "خدا کا شکر ہے, thank God, is the same word." },
  "حافظ": { en: "a keeper, a guardian", parts: [["h-f-z", "h-f-z", "Arabic root: keeping, guarding"]], note: "God is your keeper: اللہ حافظ. Someone who keeps the whole Quran in memory is also called a حافظ." },
  "خدا": { en: "God", parts: [["خود", null, "Persian: self"], ["آ", "aa", "come"]], note: "The usual story: the one who came to be by himself. خود, self, is an everyday word." },
  "خوش": { en: "happy, glad", parts: [["خوش", null, "Persian: good, pleasant"]], note: "It starts many words: خوشی, happiness; خوبصورت is a cousin by meaning, not by root." },
  "خوشی": { en: "happiness", parts: [["خوش", null, "happy"], ["ی", "ee", "-ness"]], note: "The ending ی makes a noun of a quality: دوستی, friendship; گرمی, heat." },
  "آمدید": { en: "you came", parts: [["آمد", null, "Persian: coming, arrival"], ["ید", "eed", "you"]], note: "خوش آمدید: you came happily. آمد is written over the arrivals door of every airport." },
  "بخیر": { en: "in goodness, well", parts: [["ب", "ba", "Persian: with, in"], ["خیر", "khair", "goodness"]], note: "شب بخیر, a night in goodness. صبح بخیر is good morning." },
  "شب": { en: "night (Persian)", parts: [["شب", null, "Persian: night"]], note: "رات is the everyday word. شب بخیر keeps the Persian one." },
  "خوبصورت": { en: "beautiful", parts: [["خوب", "khoob", "Persian: good"], ["صورت", null, "a face, a form"]], note: "Of good face." },
  "زبردست": { en: "excellent, mighty", parts: [["زبر", null, "Persian: above"], ["دست", "dast", "Persian: a hand"]], note: "With the upper hand. زبر is also the name of the little mark above a letter." },
  "مزیدار": { en: "delicious", parts: [["مزہ", null, "taste, fun"], ["دار", "daar", "Persian: having"]], note: "Having taste. دار is in دکاندار, a shopkeeper." },
  "سبزی": { en: "vegetables", parts: [["سبز", "sabz", "Persian: green"], ["ی", "ee", "-ness"]], note: "Greens." },
  "خور": { en: "an eater", parts: [["خور", null, "Persian: eating, eater"]], note: "سبزی خور eats greens, گوشت خور eats meat." },
  "روپیہ": { en: "a rupee", parts: [["rupya", "rupya", "Sanskrit: worked silver"]], note: "The silver coin of Sher Shah, who ruled Delhi in the 1540s." },
  "صفر": { en: "zero", parts: [["صفر", null, "Arabic: empty"]], note: "Through Latin and Italian it gave English both zero and cipher." },
  "دوپہر": { en: "noon, the afternoon", parts: [["دو", null, "two"], ["پہر", "pehar", "a watch of three hours"]], note: "The day had four watches, پہر; noon is when the second one ends." },
  "ہفتہ": { en: "a week; Saturday", parts: [["ہفت", "haft", "Persian: seven"]], note: "Seven days, and then the day that closes them. ہفت is a cousin of Latin septem." },
  "جمعہ": { en: "Friday", parts: [["j-m-ain", "j-m-'", "Arabic root: gathering"]], note: "The day people gather for prayer. جمع, plus, and جماعت, a class, a group, are from the same root." },
  "جمعرات": { en: "Thursday", parts: [["جمعہ", null, "Friday"], ["رات", null, "a night"]], note: "Friday's night: the evening before, as the old calendar counted days from sunset." },
  "اتوار": { en: "Sunday", parts: [["aaditya", "aaditya", "Sanskrit: the sun"], ["vaar", "vaar", "a day"]], note: "Sun-day." },
  "منگل": { en: "Tuesday", parts: [["mangal", "mangal", "Sanskrit: Mars"]], note: "Mars-day, like French mardi." },
  "بدھ": { en: "Wednesday", parts: [["budh", "budʰ", "Sanskrit: Mercury"]], note: "Mercury-day, like French mercredi." },
  "پاکستان": { en: "Pakistan", parts: [["پاک", "paak", "Persian: pure"], ["ستان", "staan", "Persian: a land, a place"]], note: "The land of the pure. ستان is in افغانستان, and in گلستان, a garden: a place of flowers." },
  "پاکستانی": { en: "Pakistani", parts: [["پاکستان", null, "Pakistan"], ["ی", "ee", "of, from"]], note: "The same ی makes لاہوری, from Lahore, and انگریزی, English." },
  "اردو": { en: "Urdu", parts: [["ordu", "ordu", "Turkish: a camp, an army"]], note: "The language of the royal camp in Delhi, where Persian, Arabic, Turkish and local speech met. English horde is the same word." },
  "انگریزی": { en: "English (the language)", parts: [["انگریز", "angrez", "an English person (from Portuguese inglês)"], ["ی", "ee", "of, from"]], note: "The Portuguese came first, so Urdu named the English in their words." },
  "خاندان": { en: "a family", parts: [["خان", "khaan", "Persian: a house"], ["دان", "daan", "Persian: a holder"]], note: "Those who hold one house." },
  "والدین": { en: "parents", parts: [["والد", null, "Arabic: a father"], ["ین", "ain", "Arabic: two of them"]], note: "Two begetters. والدہ is mother." },
  "خانہ": { en: "a house, a room", parts: [["خانہ", null, "Persian: a house"]], note: "باورچی خانہ, the cook's room; ڈاک خانہ, the post house." },
  "عجائب": { en: "wonders", parts: [["عجیب", "ajeeb", "Arabic: strange, wonderful"]], note: "عجائب گھر, the house of wonders, is a museum. Lahore's is the Wonder House of Kipling's Kim." },
  "مسجد": { en: "a mosque", parts: [["s-j-d", "s-j-d", "Arabic root: bowing to the ground"]], note: "A place of bowing down. English mosque is the same word, much travelled." },
  "بادشاہی": { en: "royal", parts: [["بادشاہ", "baadshaah", "Persian: an emperor"], ["ی", "ee", "of, from"]], note: "The emperor was Aurangzeb, who built Lahore's great mosque in 1673." },
  "ہسپتال": { en: "a hospital", parts: [["hospital", "hospital", "English"]], note: "The English word, shaped to Urdu sounds." },
  "کمرہ": { en: "a room", parts: [["câmara", "kamara", "Portuguese: a chamber"]], note: "One of a few Portuguese words of the house, with چابی, a key, from chave, and تولیہ, a towel, from toalha." },
  "چابی": { en: "a key", parts: [["chave", "shaav", "Portuguese: a key"]], note: "Portuguese sailors brought the thing and the word." },
  "تولیہ": { en: "a towel", parts: [["toalha", "twalya", "Portuguese: a towel"]], note: "From Portuguese, like کمرہ, a room." },
  "چائے": { en: "tea", parts: [["chá", "chaa", "Chinese: tea"]], note: "It came overland through Persia as chai. By sea, from another part of China, it came to English as tea." },
  "دفتر": { en: "an office", parts: [["دفتر", null, "Persian: a register, a ledger"]], note: "Once the book of records, then the room where it was kept." },
  "بازار": { en: "a market", parts: [["بازار", null, "Persian: a market"]], note: "From Persian into English too, as bazaar." },
  "سموسہ": { en: "a samosa", parts: [["sambosa", "sambosa", "Persian: a filled pastry"]], note: "It came from Central Asia with traders, and found its potatoes here." },
  "بریانی": { en: "biryani", parts: [["بریان", "biryaan", "Persian: fried, roasted"]], note: "Persian cooks brought the word; the spices are local." },
  "شاعری": { en: "poetry", parts: [["شاعر", "shaair", "a poet"], ["ی", "ee", "the art of"]], note: "شعر is a verse, شاعر one who makes it." },
  "موسیقی": { en: "music", parts: [["mousike", "mousike", "Greek: the art of the Muses"]], note: "Through Arabic. English music is the same word." },
  "طالب": { en: "a seeker", parts: [["طالب", null, "Arabic: one who seeks"]], note: "طالب علم, a seeker of knowledge, is a student." },
  "علم": { en: "knowledge", parts: [["ain-l-m", "'-l-m", "Arabic root: knowing"]], note: "معلوم is known, تعلیم education." },
  "استاد": { en: "a teacher, a master", parts: [["استاد", null, "Persian: a master"]], note: "A great musician or craftsman is an استاد too." },
  "ڈاکٹر": { en: "a doctor", parts: [["doctor", "doctor", "English"]], note: "One of many English words Urdu has made its own: اسٹیشن, بس, ٹکٹ." },
  "مہربانی": { en: "kindness", parts: [["مہر", "mehr", "Persian: love, kindness"], ["بان", "baan", "Persian: a keeper"], ["ی", "ee", "-ness"]], note: "مہربان is kind: a keeper of kindness." },
  "تشریف": { en: "(polite) your presence", parts: [["sh-r-f", "sh-r-f", "Arabic root: honour"]], note: "شریف, noble or decent, is from it. You bring your honour, تشریف لائیے, and you put it down, تشریف رکھیے." },
  "معذرت": { en: "an apology", parts: [["ain-z-r", "'-z-r", "Arabic root: an excuse"]], note: "عذر is an excuse." },
  "مبارک": { en: "blessed; congratulations", parts: [["b-r-k", "b-r-k", "Arabic root: blessing"]], note: "برکت, a blessing, is from it. So is the name Barack." },
  "برکت": { en: "a blessing", parts: [["b-r-k", "b-r-k", "Arabic root: blessing"]], note: "Hebrew berakhah is its cousin." },
  "رمضان": { en: "Ramadan", parts: [["r-m-z", "r-m-z", "Arabic root: burning heat"]], note: "The month that burned: it fell in summer when it was named." },
  "مسیح": { en: "Christ, the Messiah", parts: [["m-s-h", "m-s-h", "Arabic: anointed"]], note: "From the same old word as Messiah. A Christian is a مسیحی." },
  "یسوع": { en: "Jesus", parts: [["yeshua", "yeshua", "Hebrew: he saves"]], note: "The name as Aramaic Christians say it." },
  "الحمد": { en: "the praise", parts: [["ال", "al", "Arabic: the"], ["حمد", "hamd", "Arabic: praise"]], note: "The names محمد and احمد are from the same root." },
  "بالکل": { en: "absolutely", parts: [["ب", "bi", "Arabic: with"], ["الکل", "al-kul", "Arabic: the whole"]], note: "With the whole of it: altogether." },
  "واقعی": { en: "really", parts: [["واقع", "vaaqe", "Arabic: what happens"], ["ی", "ee", "of, from"]], note: "واقعہ is an event." },
  "اعزاز": { en: "an honour", parts: [["ain-z-z", "'-z-z", "Arabic root: strength, honour"]], note: "عزت, respect, is from it, one of the great words of Urdu." },
  "ٹیلی": { en: "far (in ٹیلی ویژن)", parts: [["tele", "tele", "Greek: far"]], note: "From English television." },
};

// Families: words that share a piece. They are shown in Words › Families, and when a word is tapped.
window.ROOTS = [
  { root: "والا", en: "the one who does or has it", note: "It changes like an adjective: والی for a woman, والے for many.", words: [["چائے والا", null, "a tea seller"], ["رکشے والا", null, "a rickshaw driver"], ["سبزی والا", null, "a vegetable seller"], ["گھر والے", null, "family: the house people"]] },
  { root: "خانہ", en: "a house, a room (Persian)", words: [["باورچی خانہ", null, "a kitchen: the cook's room"], ["ڈاک خانہ", null, "a post office: the post house"], ["غسل خانہ", null, "a bathroom: the washing room"], ["کتب خانہ", null, "a library: a house of books"]] },
  { root: "گھر", en: "a house", words: [["گھر", null, "a house, home"], ["عجائب گھر", null, "a museum: a house of wonders"], ["چڑیا گھر", null, "a zoo: a house of birds"], ["گھر والی", null, "a wife: the woman of the house"]] },
  { root: "خوش", en: "good, pleasant (Persian)", words: [["خوش", null, "happy"], ["خوشی", null, "happiness"], ["خوش آمدید", null, "welcome"], ["خوشبو", null, "perfume: a good smell"], ["خوش قسمت", null, "lucky: of good fortune"]] },
  { root: "ش ک ر", en: "thanks (an Arabic root)", note: "Arabic words grow from three consonants, and Urdu took whole families of them.", words: [["شکر", null, "thanks to God"], ["شکریہ", null, "thank you"], ["شکر گزار", null, "grateful"]] },
  { root: "س ل م", en: "peace, safety (an Arabic root)", words: [["سلام", null, "peace; a greeting"], ["سلامتی", null, "peace, safety"], ["اسلام", null, "Islam"], ["مسلمان", null, "a Muslim"]] },
  { root: "ک ت ب", en: "writing (an Arabic root)", words: [["کتاب", null, "a book"], ["کتابیں", null, "books"], ["کتب خانہ", null, "a library"], ["مکتب", null, "a school (old-fashioned)"]] },
  { root: "ع ل م", en: "knowing (an Arabic root)", words: [["علم", null, "knowledge"], ["طالب علم", null, "a student: a seeker of knowledge"], ["معلوم", null, "known"], ["تعلیم", null, "education"]] },
  { root: "ب ر ک", en: "blessing (an Arabic root)", words: [["برکت", null, "a blessing"], ["مبارک", null, "blessed; congratulations"], ["عید مبارک", null, "happy Eid"]] },
  { root: "دار", en: "having (Persian)", words: [["مزیدار", null, "delicious: having taste"], ["دکاندار", null, "a shopkeeper"], ["رشتے دار", null, "a relative"], ["ایماندار", null, "honest: having faith"]] },
  { root: "ستان", en: "a land, a place (Persian)", words: [["پاکستان", null, "Pakistan"], ["ہندوستان", null, "India"], ["گلستان", null, "a garden: a place of flowers"], ["قبرستان", null, "a graveyard"]] },
  { root: "پڑھ", en: "reading, studying", words: [["پڑھنا", null, "to read, to study"], ["پڑھائی", null, "studies"], ["پڑھانا", null, "to teach: to make read"], ["پڑھا لکھا", null, "educated: read and written"]] },
  { root: "ی", en: "from a thing, its quality", words: [["خوشی", null, "happiness, from خوش"], ["گرمی", null, "heat, from گرم"], ["دوستی", null, "friendship, from دوست"], ["پاکستانی", null, "Pakistani, from پاکستان"]] },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
