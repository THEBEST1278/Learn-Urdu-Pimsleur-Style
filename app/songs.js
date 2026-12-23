// Songs for the Song tab. Only words that are free to use: a vowel chant written for this app, a nursery
// rhyme every child knows, two verses of Iqbal's school prayer (1902), a couplet of Ghalib (19th century),
// and two verses of Psalm 23 in the old Urdu Bible. (A modern song needs its writer's permission; one
// without it can still be "words only", with sections: [], teaching its vocabulary while the lyrics are
// read at the source.)
//   sections: lines of th (Urdu), en (meaning), gloss: [English, Urdu] pairs in English order, so the
//             meaning lights up word by word. rom (pronunciation guide) comes from app/lang.js.
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
window.SONGS = [
  {
    id: "vowels",
    title: "چھوٹا، لمبا",
    titleEn: "The long and short chant",
    artist: "A vowel chant · written for this app",
    source: '',
    video: '',
    about: "In Urdu a short vowel and a long one make different words: kam is less, kaam is work. Say each pair, clap once for the short word and hold your hands apart for the long one.",
    sections: [
      { name: "Chant", lines: [
        { th: "کم، کام", en: "less, work", gloss: [["less", "کم"], ["work", "کام"]] },
        { th: "دن، دین", en: "a day, religion", gloss: [["a day", "دن"], ["religion", "دین"]] },
        { th: "کل، کال", en: "tomorrow, a famine", gloss: [["tomorrow", "کل"], ["a famine", "کال"]] },
        { th: "بَل، بال", en: "a twist, hair", gloss: [["a twist", "بَل"], ["hair", "بال"]] },
        { th: "چھوٹا، لمبا، چھوٹا، لمبا!", en: "short, long, short, long!", gloss: [["short", "چھوٹا"], ["long", "لمبا"], ["short", "چھوٹا"], ["long", "لمبا"]] },
      ] },
    ],
    words: [
      { id: "song-short", en: "short, small (a he-word)", th: "چھوٹا" },
      { id: "song-long", en: "long, tall (a he-word)", th: "لمبا" },
    ],
    more: [
      { id: "song-hair", en: "hair", th: "بال" },
    ],
  },
  {
    id: "machhli",
    title: "مچھلی جل کی رانی ہے",
    titleEn: "The Fish Is Queen of the Water",
    artist: "A nursery rhyme · traditional",
    source: '',
    video: '',
    about: "Every child learns this one, with hands swimming like a fish. Touch her and she gets scared; take her out and she dies. Notice جائے گی, she will go: the fish is a she-word.",
    sections: [
      { name: "Rhyme", lines: [
        { th: "مچھلی جل کی رانی ہے", en: "the fish is the queen of the water", gloss: [["the fish", "مچھلی"], ["is", "ہے"], ["the queen", "رانی"], ["of", "کی"], ["the water", "جل"]] },
        { th: "جیون اُس کا پانی ہے", en: "water is her life", gloss: [["water", "پانی"], ["is", "ہے"], ["her", "اُس کا"], ["life", "جیون"]] },
        { th: "ہاتھ لگاؤ، ڈر جائے گی", en: "touch her, she will get scared", gloss: [["touch", "ہاتھ لگاؤ"], ["she will get scared", "ڈر جائے گی"]] },
        { th: "باہر نکالو، مر جائے گی", en: "take her out, she will die", gloss: [["take", "نکالو"], ["out", "باہر"], ["she will die", "مر جائے گی"]] },
      ] },
    ],
    words: [
      { id: "song-fish", en: "a fish", th: "مچھلی" },
      { id: "song-queen", en: "a queen", th: "رانی" },
    ],
    more: [
      { id: "song-hand", en: "a hand", th: "ہاتھ" },
      { id: "song-outside", en: "outside, out", th: "باہر" },
    ],
  },
  {
    id: "lab-pe",
    title: "لب پہ آتی ہے دعا",
    titleEn: "A Prayer Comes to My Lips",
    artist: "Muhammad Iqbal · 1902",
    source: '',
    video: '',
    about: "A child's prayer by the national poet of Pakistan, sung in school assemblies every morning. The child asks to be like a candle and light up the world. پہ is a poet's پر, on; مرے is میرے, my.",
    sections: [
      { name: "Verse 1", lines: [
        { th: "لب پہ آتی ہے دعا بن کے تمنا میری", en: "my wish comes to my lips as a prayer", gloss: [["my", "میری"], ["wish", "تمنا"], ["comes", "آتی ہے"], ["to my lips", "لب پہ"], ["as", "بن کے"], ["a prayer", "دعا"]] },
        { th: "زندگی شمع کی صورت ہو خدایا میری", en: "may my life, O God, be like a candle", gloss: [["may", "ہو"], ["my", "میری"], ["life", "زندگی"], ["O God", "خدایا"], ["like", "کی صورت"], ["a candle", "شمع"]] },
      ] },
      { name: "Verse 2", lines: [
        { th: "دور دنیا کا مرے دم سے اندھیرا ہو جائے", en: "may the world's darkness go away through me", gloss: [["may", "ہو جائے"], ["the world's", "دنیا کا"], ["darkness", "اندھیرا"], ["away", "دور"], ["through me", "مرے دم سے"]] },
        { th: "ہر جگہ میرے چمکنے سے اجالا ہو جائے", en: "may every place grow bright from my shining", gloss: [["may", "ہو جائے"], ["every", "ہر"], ["place", "جگہ"], ["bright", "اجالا"], ["from", "سے"], ["my", "میرے"], ["shining", "چمکنے"]] },
      ] },
    ],
    words: [
      { id: "song-prayer", en: "a prayer", th: "دعا" },
      { id: "song-life", en: "life", th: "زندگی" },
      { id: "song-world", en: "the world", th: "دنیا" },
    ],
    more: [
      { id: "song-candle", en: "a candle", th: "شمع" },
      { id: "song-darkness", en: "darkness", th: "اندھیرا" },
      { id: "song-everywhere", en: "everywhere", th: "ہر جگہ" },
    ],
  },
  {
    id: "ghalib",
    title: "ہزاروں خواہشیں ایسی",
    titleEn: "Thousands of Wishes",
    artist: "Mirza Ghalib · 19th century",
    source: '',
    video: '',
    about: "The most quoted couplet in Urdu, by its best-loved poet. A ghazal is made of couplets like this, each a poem of its own. When someone recites one, the listeners answer: واہ، واہ!",
    sections: [
      { name: "The couplet", lines: [
        { th: "ہزاروں خواہشیں ایسی کہ ہر خواہش پہ دم نکلے", en: "thousands of wishes, each one enough to die for", gloss: [["thousands", "ہزاروں"], ["of wishes", "خواہشیں"], ["each", "ہر"], ["one", "خواہش"], ["enough", "ایسی"], ["to die", "دم نکلے"], ["for", "پہ"]] },
        { th: "بہت نکلے مرے ارمان لیکن پھر بھی کم نکلے", en: "many of my longings came true, and still they were few", gloss: [["many", "بہت"], ["of my", "مرے"], ["longings", "ارمان"], ["came true", "نکلے"], ["and", "لیکن"], ["still", "پھر بھی"], ["they were few", "کم نکلے"]] },
      ] },
    ],
    words: [
      { id: "song-wish", en: "a wish, a desire", th: "خواہش" },
      { id: "song-longing", en: "a longing", th: "ارمان" },
    ],
    more: [
      { id: "song-thousands", en: "thousands", th: "ہزاروں" },
      { id: "song-even-so", en: "even so, still", th: "پھر بھی" },
    ],
  },
  {
    id: "psalm",
    title: "زبور ۲۳",
    titleEn: "Psalm 23",
    artist: "The Urdu Bible · old version",
    source: '',
    video: '',
    about: "The Lord is my shepherd, in the Urdu Bible that Christians in Pakistan and India have read for generations. زبور, the Psalms, is a word Muslims know too: the book of David. Read slowly, and let each phrase rest.",
    sections: [
      { name: "Verses 1 and 2", lines: [
        { th: "خداوند میرا چوپان ہے", en: "the Lord is my shepherd", gloss: [["the Lord", "خداوند"], ["is", "ہے"], ["my", "میرا"], ["shepherd", "چوپان"]] },
        { th: "مجھے کمی نہ ہو گی", en: "I shall not want (I shall lack nothing)", gloss: [["I", "مجھے"], ["shall not", "نہ ہو گی"], ["want", "کمی"]] },
        { th: "وہ مجھے ہری ہری چراگاہوں میں بٹھاتا ہے", en: "he makes me lie down in green pastures", gloss: [["he", "وہ"], ["makes", "بٹھاتا ہے"], ["me", "مجھے"], ["in", "میں"], ["green", "ہری ہری"], ["pastures", "چراگاہوں"]] },
        { th: "وہ مجھے راحت کے چشموں کے پاس لے جاتا ہے", en: "he leads me beside the springs of comfort", gloss: [["he", "وہ"], ["leads", "لے جاتا ہے"], ["me", "مجھے"], ["beside", "کے پاس"], ["the springs", "چشموں"], ["of comfort", "راحت کے"]] },
      ] },
    ],
    words: [
      { id: "song-the-lord", en: "the Lord", th: "خداوند" },
      { id: "song-shepherd", en: "a shepherd", th: "چوپان" },
      { id: "song-green", en: "green (a she-word)", th: "ہری" },
    ],
    more: [
      { id: "song-lack", en: "a lack, a shortage", th: "کمی" },
      { id: "song-comfort", en: "comfort, rest", th: "راحت" },
    ],
  },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
