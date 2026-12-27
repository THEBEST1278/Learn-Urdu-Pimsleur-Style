// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Urdu, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["کھلا ہے", null, "Open"],
    ["آج بند ہے", null, "Closed today"],
    ["باہر کا راستہ", null, "Exit"],
    ["باتھ روم", null, "Toilet"],
    ["دوائی کی دکان", null, "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Ayesha introduces herself", kind: "An introduction", lines: [
    ["السلام علیکم! میرا نام عائشہ ہے۔", null, "Hello! My name is Ayesha."],
    ["مَیں لاہور میں رہتی ہوں۔", null, "I live in Lahore."],
    ["مَیں تیس سال کی ہوں، اور مَیں استانی ہوں۔", null, "I'm thirty, and I'm a teacher."],
    ["میری شادی ہو گئی ہے، اور میرے دو بچے ہیں۔", null, "I'm married and I have two children."],
    ["مجھے موسیقی پسند ہے۔", null, "I like music."],
  ], questions: [
    ["How old is Ayesha?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["السلام علیکم! معاف کرنا، دیر ہو گئی۔", null, "Hi! Sorry, I'm late."],
    ["بہت بارش ہو رہی ہے۔", null, "It's raining a lot."],
    ["مَیں بس میں ہوں۔", null, "I'm on the bus."],
    ["مَیں دس منٹ میں کیفے میں آ رہا ہوں۔", null, "I'll be at the café in ten minutes."],
    ["مجھے بہت بھوک لگی ہے! بعد میں ملتے ہیں!", null, "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "market", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["بازار جاؤ، پلیز۔", null, "Please go to the market."],
    ["ہمیں روٹی، دودھ اور انڈے چاہیے۔", null, "We need bread, milk and eggs."],
    ["اور ایک کلو ٹماٹر۔", null, "And a kilo of tomatoes."],
    ["مچھلی مت لینا، بہت مہنگی ہے۔", null, "Don't buy fish: it's too expensive."],
    ["شکریہ! شام کو ملتے ہیں۔", null, "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "past", voice: "female", title: "A message from Karachi", kind: "A message", lines: [
    ["السلام علیکم! مَیں ابھی کراچی میں ہوں۔", null, "Hi! I'm in Karachi now."],
    ["مَیں پہلی بار یہاں آئی ہوں، یہ بہت خوبصورت ہے۔", null, "This is my first time here, and it's very beautiful."],
    ["کل مَیں عجائب گھر گئی۔", null, "Yesterday I went to the museum."],
    ["کھانا بہت مزیدار ہے، اور سستا ہے۔", null, "The food is very good, and it's cheap."],
    ["کل بارش ہو گی، اِس لیے مَیں ہوٹل میں رہوں گی۔", null, "Tomorrow it will rain, so I'm staying at the hotel."],
    ["مجھے تمہاری یاد آتی ہے!", null, "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["السلام علیکم، بیٹا! آج تم کیسے ہو؟", null, "Hello, my dear! How are you today?"],
    ["امی کہتی ہیں کہ تمہیں بخار ہے۔", null, "Your mum says you have a fever."],
    ["چائے پیو اور بہت سوؤ۔", null, "Drink tea and sleep a lot."],
    ["کل کام پر مت جاؤ۔", null, "Don't go to work tomorrow."],
    ["مَیں تمہارے لیے دعا کرتی ہوں۔", null, "I'm praying for you."],
    ["جلدی ٹھیک ہو جاؤ! خدا تمہیں برکت دے!", null, "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["ایک دن، سارہ بازار گئی۔", null, "One day Sara went to the market."],
    ["اچانک اُس نے کہا: \"میرا بٹوا کہاں ہے؟\"", null, "Suddenly she said: “Where is my wallet?”"],
    ["اُسے بہت فکر ہوئی۔", null, "She was very worried."],
    ["ایک آدمی نے کہا: \"کیا یہ آپ کا بٹوا ہے؟\"", null, "A man said: “Is this your wallet?”"],
    ["\"ہاں! شکریہ!\" سارہ نے کہا۔", null, "“Yes! Thank you!” said Sara."],
    ["آخر میں وہ خوش تھی۔ \"خدا کا شکر ہے!\"", null, "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Sara go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
