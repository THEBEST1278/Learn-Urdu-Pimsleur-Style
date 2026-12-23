# Contributing

Corrections and new phrases are welcome. Open an issue or a pull request.

## Conventions

- **Audience:** English-speaking beginners. Keep explanations short and concrete.
- **Everyday Urdu:** what people say in Pakistan today, with the English words they really use (*ٹیبل*,
  *موبائل*). Prefer the Urdu word to the Hindi one: *وقت* not *سمے*, *کتاب* not *پستک*.
- **Spelling:** ordinary Urdu spelling, without vowel marks, with the Urdu letters ی, ک and ہ (not the Arabic
  ي, ك and ه). Only words that would be read two ways keep a mark: *مَیں* / *میں*, *کِیا* / *کیا*, *سَو* / *سو*,
  *اِس* / *اُس*, *ہَوا* / *ہوا*.
- **A man's and a woman's forms:** for who speaks, `{man's form|woman's form}`: `مَیں تھک {گیا|گئی} ہوں۔` For who
  is spoken to, `{>to a man|to a woman}`: `آپ {>کیسے|کیسی} ہیں؟`. The app adds "(to a man)" or "(to a woman)" to
  the meaning.
- **Pronunciation guide:** leave `rom` out. A new word goes in the `WORDS` table of `app/lang.js` with its
  guide, and in `app/lexicon.js` with its meaning.
- **Notes:** a note can have Urdu in it, in [square brackets]; the Urdu voice says that part. Only whole
  words: write an ending in English letters (-aa, -ee).
- **Check your work:** `node tools/check_course.js` catches duplicates, mismatched forms, and words with no
  guide or meaning.
- **Accuracy:** if you're not a native speaker, say so in your pull request so a native speaker can review.
