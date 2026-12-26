"""Urdu text helpers for the tools: words and their keys (the same rules as app/lang.js)."""
import re
import unicodedata

_L = '\u0621-\u063A\u0641-\u0652\u0654\u0670\u0679\u067E\u0686\u0688\u0691\u0698\u06A9\u06AF\u06BA\u06BE\u06C1-\u06C3\u06CC\u06D2\u06D3'
LETTERS = _L + '\\-'  # Urdu letters and vowel marks, and the hyphen (app/lang.js: notLetters)
WORD_RE = re.compile(f'[{_L}]+')
UNIT_RE = re.compile('[^\\s—–]+')


def norm(s):
    return unicodedata.normalize('NFC', s).replace('\u0640', '').replace('\u064A', '\u06CC').replace('\u0643', '\u06A9')


def word_ends(text):
    """Where each word ends in the text (character index after its last letter)."""
    return {m.end() for m in WORD_RE.finditer(text)}


def count_words(piece):
    """How many pronunciation-guide units a piece of text has (app/lang.js: romUnit)."""
    return max(1, len([u for u in UNIT_RE.findall(piece) if WORD_RE.search(u)]))


def word_key(text, start, end):
    """The key of a word's own recording and meaning, as app/lang.js: wordKey makes it."""
    return re.sub(f'[^{LETTERS}]', '', norm(text[start:end]))


# Words the voices (Asad and Uzma, ur-PK) get wrong as written: most short vowels are not written, and they guess. They
# also stumble over most vowel marks (اُس is read as is), so these are mostly spelled with letters. Only the voices get
# these spellings; the screen shows the normal ones. Found by comparing every recording with the guide.
SAY = {
    'اُس': 'اوس',  # us, that (was: is, this)
    'اِسے': 'اسے',  # ise (was: asi)
    'کِیا': 'کییا',  # kiyaa (was: kana)
    'کافی': 'کوفی',  # kofee
    'چھٹی': 'چھٹٹی',  # chʰuTTee (was: chaTee)
    'قسمت': 'کسمت',  # qismat (was: qasmat)
    'سِم': 'سم',  # sim (was: sanam)
    'بَل': 'بلل',  # bal (was: bil)
    'باس': 'بوس',  # bos (was: bas)
    'دکھا': 'دیکا',  # dikʰaa, show (was: dhoka, a trick)
    'دکھائیے': 'دیکھائیے',  # dikʰaaie (was: dke)
    'بلائیے': 'بولائیے',  # bulaaie (was: bilaa)
    'چلو': 'چَلو',  # chalo (was: chiloo)
    'پکّا': 'پکا',  # pakkaa (was: pakkua)
    'مِل': 'مل',  # mil
    'میل': 'مِیل',  # mel, harmony (was: meel)
    'مِیل': 'میل',  # meel, a mile (was: mel)
}


def tts(text):
    """What the voices are given: the same words in the same order, those in SAY spelled as they are said."""
    return WORD_RE.sub(lambda m: SAY.get(norm(m.group(0)), m.group(0)), text)
