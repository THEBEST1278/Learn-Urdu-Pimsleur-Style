// Long and short vowels and the tricky sounds of Urdu, for the Long and short page (Letters › Long and
// short), Listen › Long or short, and Listen › Tricky sounds.
//
// Urdu has short vowels (a, i, u) and long ones (aa, ee, oo, and e, ai, o, au), and the length is part of
// the word: کم kam is less, کام kaam is work. The long vowels are said a good deal longer, and the short a is
// the quick a of about. The pages here draw a word syllable by syllable with its long vowels raised; a word
// with exactly one long vowel goes into the ear drill, which asks where it is.
//
//   check(word)        a word's syllables, which are long, and where the long vowel is (if only one)
//   CHART              words of two and three syllables, by where their one long vowel is
//   CONTRASTS          pairs that differ only in the length of a vowel, for the page and the ear drill
//   CHANGES            sounds that are not said the way a beginner would guess, with examples
//   SOUNDS, KINDS      pairs of words one sound apart, for Listen › Tricky sounds
//
// Have a native speaker check every word here (docs/REVIEW.md).
(function () {
  const LANG = typeof window !== 'undefined' && window.LANG ? window.LANG : require('./lang.js');

  const LIST = ['1', '2', '3', '4'];
  const ORD = { 1: 'first', 2: 'second', 3: 'third', 4: 'fourth', 5: 'fifth', 6: 'sixth' };
  const LABEL = { 1: 'Long vowel 1st', 2: 'Long vowel 2nd', 3: 'Long vowel 3rd', 4: 'Long vowel 4th' };
  const SHORT = { 1: '1st', 2: '2nd', 3: '3rd', 4: '4th' };
  const TONE_NAMES = { 1: 'long-first', 2: 'long-second', 3: 'long-third', 4: 'long-fourth' };
  const TONE_HOW = { 1: 'the first syllable is the long one', 2: 'the second syllable is the long one', 3: 'the third syllable is the long one', 4: 'the fourth syllable is the long one' };
  const peak = x => `M2 13 L${x - 3} 13 L${x - 3} 3 L${x + 3} 3 L${x + 3} 13 L22 13`;
  const CONTOUR = { 1: peak(6), 2: peak(10), 3: peak(15), 4: peak(19) };

  // A word, syllable by syllable. Null for anything that is not one word.
  function check(word) {
    const w = String(word || '').replace(LANG.notLetters, '');
    if (!w || w !== String(word).trim()) return null;
    const parts = LANG.syllables(w);
    const n = parts.length;
    const longs = parts.map((s, i) => (s.long ? i : -1)).filter(i => i >= 0);
    const k = longs.length === 1 ? longs[0] : -1;
    const syls = parts.map(s => ({ ch: s.ch, text: s.text, tone: s.long ? 'hi' : 'lo', stressed: s.long, drop: false }));
    const tone = k >= 0 && n > 1 ? String(k + 1) : null;
    const a = { syls, tones: syls.map(s => s.tone), tone, pattern: tone, drop: k + 1, morae: n, stress: k };
    a.sound = LANG.word(w);
    const list = syls.map(s => s.text).join('·');
    a.why = n < 2
      ? `One syllable, ${parts[0].long ? 'with a long vowel' : 'with a short vowel'}: said ${a.sound}.`
      : longs.length === 0
        ? `${n} syllables (${list}), all short: said quickly, ${a.sound}.`
        : longs.length === 1
          ? `${n} syllables (${list}): the ${ORD[k + 1]}, ${syls[k].text}, is long; hold it a little. Said ${a.sound}.`
          : `${n} syllables (${list}): ${longs.map(i => syls[i].text).join(' and ')} are long. Said ${a.sound}.`;
    return a;
  }

  const W = (th, rom, en) => [th, rom || LANG.romanize(th), en];

  const CHART = {
    heads: ['2 syllables', '3 syllables'],
    cols: [
      { key: '1', label: '1st', sub: 'long first' },
      { key: '2', label: '2nd', sub: 'long second' },
      { key: '3', label: '3rd', sub: 'long third' },
    ],
    rows: {
      '2 syllables': { 1: [W('بادل', null, "a cloud"), W('موسم', null, "the weather")], 2: [W('کتاب', null, "a book"), W('دکان', null, "a shop")], 3: [] },
      '3 syllables': { 1: [], 2: [W('عدالت', null, "a court"), W('حقیقت', null, "the truth")], 3: [W('سمجھنا', null, "to understand"), W('پہننا', null, "to wear")] },
    },
  };

  // Words that differ only in the length of one vowel. The ear drill plays one and asks which.
  const CONTRASTS = [
    { key: 'kam', title: 'کم، کام', note: "kam, short: less. kaam, long: work. Hold the long one about twice as long.",
      words: [W('کم', null, "less, little"), W('کام', null, "work")] },
    { key: 'bal', title: 'بَل، بال', note: "bal, a twist or a fold; baal, hair.",
      words: [W('بَل', null, "a twist, a fold"), W('بال', null, "hair")] },
    { key: 'kal', title: 'کل، کال', note: "kal, yesterday or tomorrow; kaal, a famine.",
      words: [W('کل', null, "yesterday; tomorrow"), W('کال', null, "a famine")] },
    { key: 'jal', title: 'جل، جال', note: "jal, burn; jaal, a net.",
      words: [W('جل', null, "burn"), W('جال', null, "a net")] },
    { key: 'din', title: 'دن، دین', note: "din, a day: a short i, as in bit. deen, religion: a long ee, as in seen.",
      words: [W('دن', null, "a day"), W('دین', null, "religion, faith")] },
    { key: 'mil', title: 'مِل، مِیل', note: "mil, meet; meel, a mile.",
      words: [W('مِل', null, "meet"), W('مِیل', null, "a mile")] },
    { key: 'phal', title: 'پھل، پھول', note: "pʰal, fruit: a short a, as in about. pʰool, a flower: a long oo, as in moon.",
      words: [W('پھل', null, "fruit"), W('پھول', null, "a flower")] },
  ];

  // Sounds a beginner would guess wrong. Shown on the Long and short page, one card each.
  const CHANGES = [
    { key: 'unwritten', title: 'The short vowels are not written', note: "Books, signs and phones leave a, i and u out: گھر is written gʰ-r and said gʰar, دکان is d-kaan and said dukaan. You learn the sound with the word. The guide and the recordings always have them.",
      words: [W('گھر', null, "a house, home"), W('دکان', null, "a shop"), W('کتاب', null, "a book"), W('مشکل', null, "difficult")] },
    { key: 'vao', title: 'One و, four sounds', note: "و is v before a vowel, and three long vowels: oo, o and au. Only the word tells you: وقت vaqt, time; دور door, far; دو do, two; اور aur, and.",
      words: [W('وقت', null, "time"), W('دور', null, "far"), W('دو', null, "two"), W('اور', null, "and")] },
    { key: 'puff', title: 'ھ is a puff of air', note: "kʰ, gʰ, chʰ, jʰ, tʰ, dʰ, pʰ and bʰ are single sounds with a puff of breath: hold your hand in front of your mouth and feel it. tʰ is never the th of think, and pʰ is not f.",
      words: [W('کھانا', null, "food; to eat"), W('گھر', null, "a house"), W('تھوڑا', null, "a little"), W('پھل', null, "fruit")] },
    { key: 'curl', title: 'Two kinds of t and d', note: "ت and د (t, d) touch the back of the top teeth. ٹ and ڈ (T, D) curl the tongue back to the roof of the mouth: the guide writes them as capitals. English t and d fall in between, so Urdu speakers hear an English t as ٹ.",
      words: [W('تم', null, "you (to a friend)"), W('ٹماٹر', null, "a tomato"), W('دال', null, "lentils"), W('ڈاک', null, "the post")] },
    { key: 'flap', title: 'ڑ: a flap', note: "ڑ is a quick flap of the curled-back tongue, like the tt of an American butter: بڑا baRaa, big; پڑھنا paRʰnaa, to read. It never starts a word.",
      words: [W('بڑا', null, "big"), W('گاڑی', null, "a car"), W('سڑک', null, "a road"), W('پڑھنا', null, "to read, to study")] },
    { key: 'nasal', title: 'Vowels through the nose', note: "ں at the end of a word sends the vowel through the nose: ہاں haaⁿ, yes; نہیں naheeⁿ, no. There is no n at the end: just let the vowel ring in the nose. In the middle of a word it is written like a plain ن: پانچ paaⁿch, five.",
      words: [W('ہاں', null, "yes"), W('نہیں', null, "no, not"), W('ہوں', null, "am"), W('پانچ', null, "five")] },
    { key: 'throat', title: 'خ غ ق: from the back', note: "خ kh is the ch of Scottish loch, غ gh the same place with the voice on, a gargled r, and ق q a k from as far back as you can. They came with words from Arabic and Persian.",
      words: [W('خوشی', null, "happiness"), W('غصہ', null, "anger"), W('قیمت', null, "a price"), W('وقت', null, "time")] },
    { key: 'ain', title: 'ع is not said', note: "ع is a deep throat sound in Arabic. Urdu keeps the letter and drops the sound: عمر is umr, age; بعد is baad, after; جمعہ is jumaa, Friday.",
      words: [W('عمر', null, "age"), W('بعد', null, "after"), W('شروع', null, "a beginning"), W('معاف', null, "forgiven")] },
    { key: 'ai', title: 'ai is said like the e of bed', note: "Written ai in the guide, but said as one long vowel, between the a of cat and the e of bed: ہے is hai, said heh; پیسے, money, is pai-se, said peh-se.",
      words: [W('ہے', null, "is"), W('پیسے', null, "money"), W('بیٹھیے', null, "please sit"), W('ایسا', null, "like this")] },
    { key: 'eh', title: 'a next to h', note: "A short a before or after h is said more like e in everyday speech: بہن behen, a sister; شہر shehar, a city; پہلے pehle, first.",
      words: [W('بہن', null, "a sister"), W('شہر', null, "a city"), W('پہلے', null, "first, before"), W('کہنا', null, "to say")] },
  ];

  // Pairs one sound apart, for Listen › Tricky sounds.
  const SOUNDS = [
    { key: 'kaal', kind: 'breath', title: 'کال or کھال', words: [W('کال', null, "a famine"), W('کھال', null, "skin, hide")] },
    { key: 'pal', kind: 'breath', title: 'پل or پھل', words: [W('پل', null, "a moment"), W('پھل', null, "fruit")] },
    { key: 'baat', kind: 'breath', title: 'بات or بھات', words: [W('بات', null, "a matter, talk"), W('بھات', null, "cooked rice")] },
    { key: 'daan', kind: 'breath', title: 'دان or دھان', words: [W('دان', null, "a gift, charity"), W('دھان', null, "rice in the field")] },
    { key: 'daal', kind: 'curl', title: 'دال or ڈال', words: [W('دال', null, "lentils"), W('ڈال', null, "a branch; put in")] },
    { key: 'taal', kind: 'curl', title: 'تال or ٹال', words: [W('تال', null, "a beat"), W('ٹال', null, "put it off")] },
    { key: 'kam', kind: 'len', title: 'کم or کام', words: [W('کم', null, "less"), W('کام', null, "work")] },
    { key: 'din', kind: 'len', title: 'دن or دین', words: [W('دن', null, "a day"), W('دین', null, "religion")] },
    { key: 'hai', kind: 'nasal', title: 'ہے or ہیں', words: [W('ہے', null, "is"), W('ہیں', null, "are")] },
    { key: 'kaha', kind: 'nasal', title: 'کہا or کہاں', words: [W('کہا', null, "said"), W('کہاں', null, "where")] },
    { key: 'pada', kind: 'flap', title: 'پڑا or پڑھا', words: [W('پڑا', null, "lying, fallen"), W('پڑھا', null, "read, studied")] },
    { key: 'raaz', kind: 'dot', title: 'راز or راج', words: [W('راز', null, "a secret"), W('راج', null, "rule, a kingdom")] },
    { key: 'khaan', kind: 'back', title: 'خان or کان', words: [W('خان', null, "Khan, a lord"), W('کان', null, "an ear")] },
    { key: 'qamar', kind: 'back', title: 'قمر or کمر', words: [W('قمر', null, "the moon (poetic)"), W('کمر', null, "the waist, the back")] },
    { key: 'mel', kind: 'ai', title: 'میل or مَیل', words: [W('میل', null, "harmony, a meeting"), W('مَیل', null, "dirt")] },
  ];
  const KINDS = { breath: 'puff or no puff', curl: 't d or T D', len: 'short or long', nasal: 'nasal or not', flap: 'R or Rh', dot: 'z or j', back: 'kh q or k', ai: 'e or ai' };

  // A word with no single long syllable: what to call it instead of a pattern.
  const tagFor = a => {
    const longs = a.syls.filter(x => x.stressed).length;
    if (a.syls.length < 2) return longs ? 'Long' : 'Short';
    return longs ? `${longs} long` : 'All short';
  };
  const api = { tagFor, check, CHART, CONTRASTS, CHANGES, SOUNDS, KINDS, LIST, LABEL, SHORT, CONTOUR, TONE_NAMES, TONE_HOW, TONE_SHORT: SHORT, BY_SYLLABLE: true, SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {} };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
