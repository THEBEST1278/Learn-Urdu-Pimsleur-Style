// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Urdu, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
// node tools/check_course.js checks these too.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S('greetings', ['السلام علیکم! آپ ٹھیک ہیں؟', 'Hello! Are you well?'], ['اُس کا نام سارہ ہے۔', 'Her name is Sara.'], ['شکریہ، مَیں بھی ٹھیک ہوں۔', "Thanks, I'm fine too."], ['شب بخیر، امی۔', 'Good night, mum.']),
  S('getting-by', ['مَیں اردو نہیں {بولتا|بولتی}۔', "I don't speak Urdu."], ['کیا آپ کو سمجھ آئی؟', 'Did you understand?'], ['پھر سے آہستہ بولیے۔', 'Say it again slowly, please.'], ['مجھے نہیں پتا یہ کیا ہے۔', "I don't know what this is."]),
  S('numbers', ['مَیں بیس سال {کا|کی} ہوں۔', "I'm twenty."], ['تین اور چار، سات۔', 'Three and four, seven.'], ['سَو اور ایک۔', 'A hundred and one.'], ['کتنے؟ پانچ؟', 'How many? Five?']),
  S('money', ['یہ دس روپے کا ہے۔', 'This costs ten rupees.'], ['یہ بہت سستا ہے!', "That's very cheap!"], ['کیا مَیں نقد دے {سکتا|سکتی} ہوں؟', 'Can I pay in cash?'], ['میرے پاس کارڈ نہیں ہے۔', "I don't have a card."]),
  S('want-have-can', ['مجھے کافی نہیں چاہیے۔', "I don't want coffee."], ['کیا آپ کے پاس چائے ہے؟', 'Do you have tea?'], ['مجھے وقت چاہیے۔', 'I need time.'], ['کیا مَیں یہاں بیٹھ {سکتا|سکتی} ہوں؟', 'Can I sit here?']),
  S('question-words', ['آپ کی امی کہاں رہتی ہیں؟', 'Where does your mother live?'], ['وہاں کون ہے؟', 'Who is there?'], ['تم یہاں کیوں ہو؟', 'Why are you here?'], ['یہ کہاں سے ہے؟', 'Where is this from?']),
  S('cafe', ['دو چائے، کم چینی۔', 'Two teas, with less sugar.'], ['دودھ والی کافی۔', 'Coffee with milk.'], ['ایک کافی، پیک کر دیجیے۔', 'One coffee, packed to take away.'], ['ایک ٹھنڈا پانی دیجیے۔', 'A cold water, please.']),
  S('food', ['مجھے دال پسند ہے۔', 'I like lentils.'], ['مَیں مچھلی نہیں {کھاتا|کھاتی}۔', "I don't eat fish."], ['یہ روٹی بہت اچھی ہے!', 'This flatbread is very good!'], ['آلو اور چاول۔', 'Potatoes and rice.']),
  S('market', ['کیا چھوٹا سائز ہے؟', 'Is there a smaller size?'], ['کیا مَیں یہ دیکھ {سکتا|سکتی} ہوں؟', 'Can I see this?'], ['بازار بند ہے۔', 'The market is closed.'], ['مَیں دو لوں {گا|گی}۔', "I'll take two."]),
  S('directions', ['بینک دائیں طرف ہے۔', 'The bank is on the right.'], ['بائیں، پھر سیدھے۔', 'Left, then straight on.'], ['یہ بہت دور ہے۔', "It's very far."], ['مسجد قریب ہے۔', 'The mosque is nearby.']),
  S('transport', ['مَیں بس سے جا {رہا|رہی} ہوں۔', "I'm going by bus."], ['اسلام آباد کے دو ٹکٹ۔', 'Two tickets to Islamabad.'], ['رکشہ کہاں ہے؟', 'Where is the auto-rickshaw?'], ['ٹرین پانچ بجے ہے۔', 'The train is at five.']),
  S('airport', ['میرا پاسپورٹ کہاں ہے؟', 'Where is my passport?'], ['مَیں ایک ہفتے کے لیے {آیا|آئی} ہوں۔', "I've come for a week."], ['میرا سامان یہاں ہے۔', 'My luggage is here.'], ['مَیں لندن سے ہوں، اور آپ؟', "I'm from London, and you?"]),
  S('hotel', ['دو راتوں کے لیے کمرہ۔', 'A room for two nights.'], ['میری چابی کہاں ہے؟', 'Where is my key?'], ['لفٹ کام نہیں کر رہی۔', "The lift isn't working."], ['ناشتہ آٹھ بجے ہے۔', 'Breakfast is at eight.']),
  S('about-you', ['مَیں لاہور میں {رہتا|رہتی} ہوں۔', 'I live in Lahore.'], ['کیا آپ {>طالب علم|طالبہ} ہیں؟', 'Are you a student?'], ['مَیں چالیس سال {کا|کی} ہوں۔', "I'm forty."], ['مَیں انگریزی سیکھ {رہا|رہی} ہوں۔', "I'm learning English."]),
  S('family', ['میری ایک بہن ہے۔', 'I have a sister.'], ['میرے ابو ڈاکٹر ہیں۔', 'My father is a doctor.'], ['کیا یہ آپ کا بیٹا ہے؟', 'Is this your son?'], ['میری دادی پاکستان میں رہتی ہیں۔', 'My grandmother lives in Pakistan.']),
  S('free-time', ['مجھے موسیقی بہت پسند ہے۔', 'I like music a lot.'], ['کیا تمہیں ورزش پسند ہے؟', 'Do you like exercise?'], ['چلو، پارک چلتے ہیں۔', "Come on, let's go to the park."], ['ہفتے کو مَیں مصروف ہوں۔', "I'm busy on Saturday."]),
  S('days', ['کل اتوار ہے۔', 'Tomorrow is Sunday.'], ['مَیں ہر دن کام {کرتا|کرتی} ہوں۔', 'I work every day.'], ['آج منگل ہے۔', 'Today is Tuesday.'], ['جمعے کو مَیں گھر پر ہوں۔', "On Friday I'm at home."]),
  S('telling-time', ['پانچ بجے ہیں۔', "It's five o'clock."], ['نو بجے؟', 'At nine?'], ['دس منٹ میں۔', 'In ten minutes.'], ['دکان آٹھ بجے بند ہے۔', 'The shop is closed at eight.']),
  S('weather', ['آج بہت ٹھنڈ ہے۔', "It's very cold today."], ['کل دھوپ ہو گی۔', 'Tomorrow it will be sunny.'], ['مجھے برسات پسند ہے۔', 'I like the rainy season.'], ['لاہور میں بہت گرمی ہے۔', "It's very hot in Lahore."]),
  S('feelings', ['مَیں بہت بور ہو {رہا|رہی} ہوں۔', "I'm getting very bored."], ['کیا تم تھک {>گئے|گئی} ہو؟', 'Are you tired?'], ['آج مَیں خوش نہیں ہوں۔', "I'm not happy today."], ['فکر مت کرو، سب ٹھیک ہے۔', "Don't worry, everything's fine."]),
  S('health', ['میرے پیٹ میں بہت درد ہے۔', 'My stomach hurts a lot.'], ['ڈاکٹر کہاں ہے؟', 'Where is the doctor?'], ['مجھے ہسپتال جانا ہے۔', 'I have to go to the hospital.'], ['کیا تمہیں بخار ہے؟', 'Do you have a fever?']),
  S('phone', ['میرا فون نمبر لکھو۔', 'Write down my phone number.'], ['مَیں بعد میں میسج بھیجوں {گا|گی}۔', "I'll send a message later."], ['تمہاری آواز نہیں آ رہی۔', "I can't hear you."], ['کون بول رہا ہے؟ حسن؟', "Who's speaking? Hassan?"]),
  S('city', ['عجائب گھر کہاں ہے؟', 'Where is the museum?'], ['یہ شہر بہت خوبصورت ہے۔', 'This city is very beautiful.'], ['بازار قریب ہے۔', 'The market is nearby.'], ['یہاں تصویریں مت لیجیے۔', "Please don't take photos here."]),
  S('faith', ['مَیں خدا سے دعا {کرتا|کرتی} ہوں۔', 'I pray to God.'], ['آج بڑا دن ہے!', 'Today is Christmas!'], ['مسجد بہت خوبصورت ہے۔', 'The mosque is very beautiful.'], ['سب کے لیے سلامتی۔', 'Peace for everyone.']),
  S('manners', ['براہِ مہربانی، بیٹھیے۔', 'Please, have a seat.'], ['آپ کی اجازت سے۔', 'With your permission.'], ['پہلے آپ، پھر مَیں۔', 'First you, then me.'], ['امی کو سلام کہیے گا۔', 'Say hello to your mother.']),
  S('reactions', ['واقعی؟ کمال ہے!', 'Really? Amazing!'], ['مجھے نہیں لگتا۔', "I don't think so."], ['شاید پرسوں۔', 'Maybe the day after tomorrow.'], ['ارے، واہ!', 'Oh, wow!']),
  S('home', ['باورچی خانہ کہاں ہے؟', 'Where is the kitchen?'], ['کھانا بہت اچھا ہے۔', 'The food is very good.'], ['میرا گھر چھوٹا ہے۔', 'My house is small.'], ['چائے تیار ہے!', 'The tea is ready!']),
  S('problems', ['میرا بیگ کھو گیا۔', 'My bag has got lost.'], ['پولیس بلائیے!', 'Call the police!'], ['فون کام نہیں کر رہا۔', "The phone isn't working."], ['یہاں نیٹ ورک نہیں ہے۔', "There's no signal here."]),
  S('opinions', ['مجھے یہ پسند نہیں آیا۔', "I didn't like it."], ['میرے خیال میں یہ غلط ہے۔', 'In my opinion it is wrong.'], ['تم ٹھیک {>کہتے|کہتی} ہو۔', "You're right."], ['یہ بہت ضروری ہے۔', "It's very important."]),
  S('work', ['مَیں آٹھ بجے کام شروع {کرتا|کرتی} ہوں۔', 'I start work at eight.'], ['آج بہت کام ہے۔', "There's a lot of work today."], ['میری میٹنگ دو بجے ہے۔', 'My meeting is at two.'], ['کل مَیں گھر سے کام کروں {گا|گی}۔', "Tomorrow I'll work from home."]),
  S('describing', ['یہ کمرہ بہت بڑا ہے۔', 'This room is very big.'], ['میری گاڑی پرانی ہے۔', 'My car is old.'], ['پانی بہت ٹھنڈا ہے۔', 'The water is very cold.'], ['اردو آسان ہے!', 'Urdu is easy!']),
  S('past', ['کل مَیں بازار {گیا|گئی}۔', 'Yesterday I went to the market.'], ['مَیں نے ایک کتاب پڑھی۔', 'I read a book.'], ['ہم لاہور میں تھے۔', 'We were in Lahore.'], ['تم نے کیا کھایا؟', 'What did you eat?']),
  S('future', ['کل مَیں گھر پر رہوں {گا|گی}۔', "Tomorrow I'll stay at home."], ['مَیں تمہیں فون کروں {گا|گی}۔', "I'll call you."], ['اگلے ہفتے بارش ہو گی۔', 'Next week it will rain.'], ['ہم ہفتے کو ملیں گے۔', 'We will meet on Saturday.']),
  S('doing-now', ['مَیں چائے پی {رہا|رہی} ہوں۔', "I'm drinking tea."], ['بچے کھیل رہے ہیں۔', 'The children are playing.'], ['ابو سو رہے ہیں۔', 'Father is sleeping.'], ['مَیں فلم دیکھ {رہا|رہی} ہوں۔', "I'm watching a film."]),
  S('comparing', ['چائے کافی سے اچھی ہے۔', 'Tea is better than coffee.'], ['لاہور کراچی سے چھوٹا ہے۔', 'Lahore is smaller than Karachi.'], ['یہ سب سے سستا ہے۔', 'This is the cheapest.'], ['مجھے یہ زیادہ پسند ہے۔', 'I like this one more.']),
  S('connectors', ['مَیں تھک {گیا|گئی} ہوں، اِس لیے گھر جا {رہا|رہی} ہوں۔', "I'm tired, so I'm going home."], ['اگر بارش ہو گی، تو مَیں نہیں آؤں {گا|گی}۔', "If it rains, I won't come."], ['چائے یا کافی، صرف ایک۔', 'Tea or coffee, only one.'], ['مجھے بھی بھوک لگی ہے۔', "I'm hungry too."]),
  S('story', ['ایک دن، ایک لڑکا بازار گیا۔', 'One day, a boy went to the market.'], ['اچانک بارش ہوئی۔', 'Suddenly it rained.'], ['آخر میں سب ٹھیک تھا۔', 'In the end everything was fine.'], ['پھر وہ گھر گیا۔', 'Then he went home.']),
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const set of window.SENTENCES) for (const it of set.items) if (!it[1]) it[1] = window.LANG.romanize(it[0]);
})();
