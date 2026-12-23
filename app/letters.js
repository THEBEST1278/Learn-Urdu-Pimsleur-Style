// The Urdu script, for the Letters tab. It is written right to left, and most letters join the next one,
// so a letter has up to four shapes: on its own, at the start of a word, in the middle, at the end
// (ب بـ ـبـ ـب). A few (ا د ڈ ذ ر ڑ ز ژ و ے) never join the letter after them. It is the Arabic script with
// letters added for sounds Arabic doesn't have. Only consonants and long vowels are written; the short
// vowels are small marks that books and signs leave out.
//
// Each item is one letter, pair, mark or sign.
//   th      – the letter, shown big on screen; its shapes are separated by a space
//   name    – what the Urdu voice says for it (its name)
//   rom     – the name in the guide's letters (from app/lang.js)
//   kind    – 'letter', 'long' (a letter that is also a long vowel), 'throat', 'curl' (tongue curled back),
//             'puff' (with ھ), 'vowel' (a mark) or 'sign'
//   sound   – the sound, short: shown big on the Sounds card
//   say     – what the English narrator says about the sound
//   example – a word with it {th, en}
// Every example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (kind, th, name, sound, say, example, more = {}) => ({ id: 'L:' + th.split(' ')[0], th, name, kind, sound, say, example, ...more });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: 'letters1', title: 'Letters 1 · ا ب پ ت ٹ ث',
        items: [
          S('long', 'ا ـا', 'الف', 'aa', 'Alif, a straight line, is the long vowel aa, as in father. It never joins the letter after it. At the start of a word it carries a short vowel: a, i or u', ex('نام', 'a name')),
          S('letter', 'ب بـ ـبـ ـب', 'بے', 'b', 'Be, a dish with one dot below, is b', ex('بات', 'a matter, talk')),
          S('letter', 'پ پـ ـپـ ـپ', 'پے', 'p', 'Pe has three dots below. It is p, a sound Arabic does not have', ex('پانی', 'water')),
          S('letter', 'ت تـ ـتـ ـت', 'تے', 't', 'Te has two dots above. It is a soft t, with the tongue on the back of the top teeth', ex('تم', 'you (to a friend)')),
          S('curl', 'ٹ ٹـ ـٹـ ـٹ', 'ٹے', 'T', 'Te with a little stroke on top is T: curl the tongue back to the roof of the mouth. English t sounds like this one to an Urdu speaker', ex('ٹھیک', 'fine, OK'), { marks: ['ٹ', 'ٹھ'] }),
          S('letter', 'ث ثـ ـثـ ـث', 'ثے', 's', 'Se has three dots above. It is s, and found only in words from Arabic', ex('ثابت', 'proved')),
        ],
      },
      {
        key: 'letters2', title: 'Letters 2 · ج چ ح خ د ڈ ذ',
        items: [
          S('letter', 'ج جـ ـجـ ـج', 'جیم', 'j', 'Jeem, one dot in its belly, is j', ex('جی', 'yes (politely)')),
          S('letter', 'چ چـ ـچـ ـچ', 'چے', 'ch', 'Che, three dots in its belly, is ch, as in chai', ex('چائے', 'tea')),
          S('letter', 'ح حـ ـحـ ـح', 'بڑی حے', 'h', 'The big he, with no dot, is a plain h in Urdu. It is found in words from Arabic', ex('حال', 'a state, how one is')),
          S('throat', 'خ خـ ـخـ ـخ', 'خے', 'kh', 'Khe, one dot above, is kh, the rasp of Scottish loch or German Bach', ex('خوشی', 'happiness')),
          S('letter', 'د ـد', 'دال', 'd', 'Daal is a soft d, with the tongue on the teeth. It never joins the letter after it', ex('دال', 'lentils')),
          S('curl', 'ڈ ـڈ', 'ڈال', 'D', 'Daal with a stroke on top is D: tongue curled back', ex('ڈاکٹر', 'a doctor')),
          S('letter', 'ذ ـذ', 'ذال', 'z', 'Zaal, with a dot, is z. Urdu has four letters for z, kept from Arabic spelling', ex('ذرا', 'a little, just')),
        ],
      },
      {
        key: 'letters3', title: 'Letters 3 · ر ڑ ز ژ س ش',
        items: [
          S('letter', 'ر ـر', 'رے', 'r', 'Re is a tapped r, as in Spanish pero. It sits low and never joins forward', ex('رات', 'night')),
          S('curl', 'ڑ ـڑ', 'ڑے', 'R', 'Re with a stroke on top is R: a quick flap of the curled-back tongue, like the tt of an American butter. It never starts a word', ex('بڑا', 'big')),
          S('letter', 'ز ـز', 'زے', 'z', 'Ze, with a dot, is the everyday z', ex('زبان', 'a language; the tongue')),
          S('letter', 'ژ ـژ', 'ژے', 'zh', 'Zhe, with three dots, is the s of measure. It is rare: you will meet it in television', ex('ٹیلی ویژن', 'television')),
          S('letter', 'س سـ ـسـ ـس', 'سین', 's', 'Seen, three little teeth, is the everyday s', ex('سات', 'seven')),
          S('letter', 'ش شـ ـشـ ـش', 'شین', 'sh', 'Sheen, the teeth with three dots, is sh', ex('شام', 'evening')),
        ],
      },
      {
        key: 'letters4', title: 'Letters 4 · ص ض ط ظ ع غ',
        items: [
          S('letter', 'ص صـ ـصـ ـص', 'صواد', 's', 'Svaad is one more s. In Arabic it is a heavy sound; in Urdu it is said like any s', ex('صبح', 'morning')),
          S('letter', 'ض ضـ ـضـ ـض', 'ضواد', 'z', 'Zvaad, with a dot, is z', ex('ضرور', 'of course')),
          S('letter', 'ط طـ ـطـ ـط', 'طوئے', 't', 'Toe, a loop with a tall stroke, is t, just like te', ex('طرف', 'a side, a direction')),
          S('letter', 'ظ ظـ ـظـ ـظ', 'ظوئے', 'z', 'Zoe, with a dot, is z', ex('نظر', 'a look, eyesight')),
          S('throat', 'ع عـ ـعـ ـع', 'عین', '(silent)', 'Ain is a throat sound in Arabic. In Urdu it is not said: it only carries or lengthens the vowel next to it', ex('عمر', 'age')),
          S('throat', 'غ غـ ـغـ ـغ', 'غین', 'gh', 'Ghain, with a dot, is gh: a gargled r, like the French r', ex('غصہ', 'anger')),
        ],
      },
      {
        key: 'letters5', title: 'Letters 5 · ف ق ک گ ل م',
        items: [
          S('letter', 'ف فـ ـفـ ـف', 'فے', 'f', 'Fe, one dot above a little loop, is f', ex('فون', 'a phone')),
          S('throat', 'ق قـ ـقـ ـق', 'قاف', 'q', 'Qaaf, two dots, is q: a k made as far back in the mouth as you can. Many people say it as k', ex('قیمت', 'a price')),
          S('letter', 'ک کـ ـکـ ـک', 'کاف', 'k', 'Kaaf, with one long stroke, is k', ex('کام', 'work')),
          S('letter', 'گ گـ ـگـ ـگ', 'گاف', 'g', 'Gaaf, kaaf with a second stroke, is g, as in go', ex('گرم', 'hot')),
          S('letter', 'ل لـ ـلـ ـل', 'لام', 'l', 'Laam is l, a tall hook', ex('لال', 'red')),
          S('letter', 'م مـ ـمـ ـم', 'میم', 'm', 'Meem, a little round head, is m', ex('میرا', 'my')),
        ],
      },
      {
        key: 'letters6', title: 'Letters 6 · ن ں و ہ ی ے',
        items: [
          S('letter', 'ن نـ ـنـ ـن', 'نون', 'n', 'Noon, a deep dish with one dot above, is n', ex('نمک', 'salt')),
          S('sign', 'ں ـں', 'نون غنہ', 'ⁿ', 'Noon ghunna, noon without its dot, is not said itself: it sends the vowel before it through the nose. It stands only at the end of a word', ex('ہاں', 'yes')),
          S('long', 'و ـو', 'واؤ', 'v, oo, o, au', 'Vaao is v before a vowel, and it is also three long vowels: oo as in food, o as in go, au as in or. You learn which with each word', ex('دو', 'two')),
          S('letter', 'ہ ہـ ـہـ ـہ', 'چھوٹی ہے', 'h', 'The small he is the everyday h. At the end of a word it is usually a vowel, aa: ہفتہ, haftaa, a week', ex('ہفتہ', 'a week; Saturday'), { rom: 'chʰoTee he' }),
          S('long', 'ی یـ ـیـ ـی', 'چھوٹی یے', 'y, ee', 'The small ye is y before a vowel, and the long vowel ee, as in see. In the middle of a word it can be e or ai too', ex('پانی', 'water')),
          S('long', 'ے ـے', 'بڑی یے', 'e, ai', 'The big ye stands only at the end of a word: it is e, as in they, or ai, like the e of bed held long', ex('ہے', 'is')),
        ],
      },
      {
        key: 'puffs', title: 'Letters 7 · With a puff: ھ',
        items: [
          S('puff', 'ھ ـھ', 'دو چشمی ہے', 'ʰ', 'The two-eyed he is never on its own: it adds a puff of air to the letter before it. Hold your hand in front of your mouth and feel it', ex('گھر', 'a house, home'), { rom: 'do chashmee he' }),
          S('puff', 'بھ', 'بھ', 'bʰ', 'Be with a puff', ex('بھائی', 'a brother')),
          S('puff', 'پھ', 'پھ', 'pʰ', 'Pe with a puff: p and h together, never f', ex('پھر', 'again; then')),
          S('puff', 'تھ', 'تھ', 'tʰ', 'Te with a puff: never the th of think', ex('تھوڑا', 'a little')),
          S('puff', 'ٹھ', 'ٹھ', 'Tʰ', 'The curled T with a puff', ex('ٹھنڈا', 'cold')),
          S('puff', 'چھ', 'چھے', 'chʰ', 'Che with a puff. On its own it is also the number six', ex('اچھا', 'good')),
          S('puff', 'دھ', 'دھ', 'dʰ', 'Daal with a puff', ex('دودھ', 'milk')),
          S('puff', 'کھ', 'کھ', 'kʰ', 'Kaaf with a puff: not the rasp of khe', ex('کھانا', 'food; to eat')),
          S('puff', 'گھ', 'گھ', 'gʰ', 'Gaaf with a puff', ex('گھنٹے', 'hours')),
        ],
      },
      {
        key: 'marks', title: 'Letters 8 · Marks and signs',
        items: [
          S('vowel', 'بَ', 'زبر', 'a', 'Zabar, a small stroke above the letter, is a short a, like the u of cup. Books leave it out', ex('سَو', 'a hundred'), { marks: ['\u064E'] }),
          S('vowel', 'بِ', 'زیر', 'i', 'Zer, the same stroke below, is a short i, as in bit', ex('اِس', 'this'), { marks: ['\u0650'] }),
          S('vowel', 'بُ', 'پیش', 'u', 'Pesh, a tiny vaao above, is a short u, as in put', ex('اُس', 'that'), { marks: ['\u064F'] }),
          S('sign', 'آ', 'الف مد', 'aa', 'Alif madd, an alif with a wave on top, is a long aa at the start of a word', ex('آپ', 'you (polite)')),
          S('sign', 'ئ ـئـ ء', 'ہمزہ', '(a break)', 'Hamza stands between two vowels and keeps them apart: گئی, ga-ee, went', ex('کوئی', 'some, any')),
        ],
      },
    ],
  };

  // The names and the examples in the guide's letters come from app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = it.rom || window.LANG.romanize(it.name);
    if (it.example && !it.example.rom) it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
