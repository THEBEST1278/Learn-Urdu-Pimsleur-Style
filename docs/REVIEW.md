# Checking the Urdu: a guide for native speakers

The course was written by a non-native speaker, so every phrase needs a native speaker's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would people in Pakistan actually say it this way?** The course teaches everyday spoken Urdu, with
   the English words people really use. If a word sounds bookish, or more Hindi than Urdu, change it.
2. **Polite or friendly.** The prompt says when a phrase is for a friend (*تم*); everything else is *آپ*.
3. **The man's and woman's forms**: for who speaks (`{گیا|گئی}`) and for who is spoken to
   (`{>کیسے|کیسی}`): both right, and nothing missing.
4. **The pronunciation guide** under each phrase (*شکریہ* → *shukriyaa*). It comes from the table of words
   in [app/lang.js](../app/lang.js): if a word is wrong, change it there and it is right everywhere.
5. **The spelling**, and the few marks that tell words apart (*مَیں* and *میں*, *کِیا* and *کیا*, *سَو* and *سو*).
6. **The English meaning** and the short notes the narrator reads.
7. **The computer voice.** Listen to the phrase in the app: if the voice says a word wrong, note it. A
   recording of yours (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id and the correction. After
changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look:

- **The letters** in [app/letters.js](../app/letters.js): the names, the key words and how each sound is
  described for an English speaker.
- **The long-and-short page** in [app/tones.js](../app/tones.js): the chart, the pairs, the tricky sounds.
- **New sentences** in [app/drills.js](../app/drills.js): short sentences built from known words.
- **Word stories and families** in [app/etymology.js](../app/etymology.js): please flag any that are wrong.
- **Songs** in [app/songs.js](../app/songs.js).
- **Word meanings** in [app/lexicon.js](../app/lexicon.js).

## Please check these first

These are the things the author is least sure of:

| What | Question |
|---|---|
| the guide | *ai* for the vowel of ہے, *e* before h (*behen*, *shehar*, *pehle*), *vaqt* for وقت, *jumeraat*, *mehngaa*: is that how you would teach them? |
| Unit 24, Faith | It speaks for Muslims and Christians in Pakistan: خدا, الحمد للہ, ان شاء اللہ, یسوع مسیح, بڑا دن. Is it fair to everyone, and are these the words Pakistani Christians use? |
| Unit 25, Good manners | تشریف رکھیے, تکلف مت کیجیے, پہلے آپ, فرمائیے, جیتے رہو: natural today, or old-fashioned? |
| اللہ حافظ | The course teaches it for goodbye. Would you teach خدا حافظ first? |
| دودھ پتی | For milky tea at a stall: right? |
| ضرور، خوشی سے | For accepting an invitation: natural? |
| آپ کی تعریف؟ | For asking politely who someone is: still said? |
| the food words | Would you order this way in a café or a dhaba? |
| the chant | The long and short pairs: کم کام, دن دین, کل کال, بَل بال. Are they good ones? |
| لب پہ آتی ہے دعا | Iqbal's words, from memory: please check them against a printed copy. |
| ہزاروں خواہشیں ایسی | Ghalib's two lines: right to the letter? |
| خداوند میرا چوپان ہے | Psalm 23 in the old Urdu Bible: right to the letter? |
| the voices | Asad and Uzma (ur-PK). Where do they go wrong? |

## Spellings for the voices

Every recording was compared with the guide. 17 words came out wrong, mostly a short vowel guessed wrong (*is*, this, for
اُس *us*, that; *dhoka*, a trick, for دکھا *dikʰaa*, show). The voices also stumble over most vowel marks, so they get those
words in letters that sound right; the screen keeps the normal spelling. The list is `SAY` in [tools/ur.py](../tools/ur.py).
Still not quite right: امی *ammee* (close to *ummee*) and کھلی *kʰulee* (close to *kʰilee*), good ones for a native recording.
