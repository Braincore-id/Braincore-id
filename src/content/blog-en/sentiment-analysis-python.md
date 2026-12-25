---
source: "analisis-sentimen-python"
title: "Sentiment Analysis in Python: A Worked Example for Your Thesis"
seoTitle: "Sentiment Analysis in Python: Indonesian Reviews Example"
description: "Sentiment analysis in Python for Indonesian reviews: labeling, the Sastrawi stopword trap, TF-IDF, Naive Bayes, and SVM, with code you can run yourself."
keywords: "sentiment analysis python, sentiment analysis, indonesian sentiment analysis, naive bayes sentiment analysis, sastrawi stopwords, tf-idf svm python, sentiment analysis thesis"
excerpt: "A sentiment analysis example on Indonesian reviews: labeling, the Sastrawi stopword trap, TF-IDF, and a comparison of Naive Bayes and SVM."
coverAlt: "Horizontal lines sorted from positively weighted words to negatively weighted words on both sides of an axis"
ogImageAlt: "Horizontal lines sorted from positively weighted words to negatively weighted words on both sides of an axis"
---

You can do sentiment analysis in Python in four steps: label the reviews, clean the text, turn the text into numbers with TF-IDF, then train a classifier such as Naive Bayes or SVM. For Indonesian text, the step to watch is stopword removal. The default Sastrawi stopword list contains "tidak" (not) and "belum" (not yet), so "pelayanan belum memuaskan" (the service is not yet satisfying) becomes "pelayanan memuaskan" (the service is satisfying).

This article shows the problem with code you can run, then gives you a safer pipeline setup for an undergraduate thesis. The data and the tools here are Indonesian, so the examples keep the original Indonesian text, and the explanations around each block say what the words mean.

## Label the data before you touch a model

A model learns from labels, so label quality caps the final result. Star ratings work as starting labels, but spot-check them. A five-star review that says "tolong diperbaiki, sering keluar sendiri" (please fix this, it keeps closing on its own) should not be labeled positive.

An approach that is easier to defend in front of your thesis committee is to have two labelers work separately. Write a one-page labeling guide, then measure their agreement with Cohen's kappa. The example below uses 100 made-up reviews. The two labelers agree on 80 of them.

```python
from sklearn.metrics import cohen_kappa_score

pelabel_a = ["positif"] * 45 + ["negatif"] * 35 + ["positif"] * 12 + ["negatif"] * 8
pelabel_b = ["positif"] * 45 + ["negatif"] * 35 + ["negatif"] * 12 + ["positif"] * 8
print(round(cohen_kappa_score(pelabel_a, pelabel_b), 3))
```

The result is 0.597, far below the 80 percent raw agreement, because kappa subtracts the agreement that could happen by chance. The [scikit-learn documentation](https://scikit-learn.org/stable/modules/model_evaluation.html) says values above 0.8 are generally considered good agreement. If your value is low, read the disputed reviews together, tighten the guide, and label again. Report the kappa value before and after the fix.

## Test Sastrawi stopwords on negated sentences

[Sastrawi for Python](https://github.com/har07/PySastrawi) is widely used to reduce affixed Indonesian words to their root form. The library also ships a stopword remover. Install the packages first.

```bash
python -m pip install scikit-learn Sastrawi
```

Then run the stopword remover on a few short sentences.

```python
from Sastrawi.StopWordRemover.StopWordRemoverFactory import StopWordRemoverFactory

pabrik = StopWordRemoverFactory()
daftar = pabrik.get_stop_words()
print([k for k in ["tidak", "belum", "tanpa", "bukan", "kurang"] if k in daftar])

penghapus = pabrik.create_stop_word_remover()
for kalimat in [
    "pelayanan belum memuaskan",
    "barang tidak rusak",
    "aplikasi ini tidak bagus",
]:
    print(kalimat, "->", penghapus.remove(kalimat))
```

Output from Sastrawi 1.0.1:

```text
['tidak', 'belum', 'tanpa']
pelayanan belum memuaskan -> pelayanan memuaskan
barang tidak rusak -> barang rusak
aplikasi ini tidak bagus -> aplikasi tidak bagus
```

The first two sentences flip their meaning: "the service is not yet satisfying" becomes "the service is satisfying", and "the item is not damaged" becomes "the item is damaged". The third sentence shows a different problem. When two stopwords sit next to each other, here "ini tidak" (this not), only the first one is removed. So whether "tidak" survives depends on the word in front of it, and that kind of result is hard to explain in your methods chapter.

### Check the stemming output too

Stemming, which strips affixes, makes several forms of a word count as one feature. Sastrawi turns "mengecewakan" (disappointing) and "kekecewaan" (disappointment) into "kecewa", and that helps. But the same version turns "memuaskan" (satisfying) into "muas" and "kepuasan" (satisfaction) into "puas", so two words with the same meaning stay separate.

A riskier case is "diperbaiki" (to be fixed), which becomes "baik" (good). A review that says "tolong diperbaiki" (please fix this) then contributes a word that usually appears in positive reviews. Run the most frequent words in your data through the stemmer before you decide to use it.

```python
from Sastrawi.Stemmer.StemmerFactory import StemmerFactory

pemotong = StemmerFactory().create_stemmer()
for kata in ["mengecewakan", "kekecewaan", "memuaskan", "kepuasan", "diperbaiki"]:
    print(kata, "->", pemotong.stem(kata))
```

### The Sastrawi dictionary license

The PySastrawi code is MIT licensed, but its root-word dictionary comes from Kateglo under the CC-BY-NC-SA 3.0 license. Check that non-commercial condition before you use Sastrawi in a commercial product.

## Compare three ways to prepare features

The code below generates 300 short reviews, all of them distinct. About 40 percent use the word "tidak", which flips the meaning of the adjective after it. Synthetic data means the correct answer is known for certain, and you can repeat the experiment without downloading anything.

```python
import random

from Sastrawi.StopWordRemover.StopWordRemoverFactory import StopWordRemoverFactory
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.model_selection import StratifiedKFold, cross_val_score
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import make_pipeline
from sklearn.svm import LinearSVC

random.seed(42)
topik = ["aplikasi", "pengiriman", "admin", "kemasan", "pembayaran", "tampilan"]
baik = ["bagus", "cepat", "rapi", "ramah", "mudah", "memuaskan"]
buruk = ["jelek", "lambat", "berantakan", "kasar", "sulit", "mengecewakan"]
pembuka = ["", "menurut saya ", "sejauh ini ", "jujur saja "]


def ulasan(label):
    ingkar = random.random() < 0.3
    kata = baik if (label == "positif") != ingkar else buruk
    isi = f"{random.choice(topik)} {'tidak ' if ingkar else ''}{random.choice(kata)}"
    return random.choice(pembuka) + isi


data = {}
while len(data) < 300:
    label = random.choice(["positif", "negatif"])
    data[ulasan(label)] = label
teks, label = list(data), list(data.values())

stopword = StopWordRemoverFactory().get_stop_words()
aman = [k for k in stopword if k not in {"tidak", "belum", "tanpa", "nggak"}]
fitur = {
    "stopword Sastrawi": dict(stop_words=stopword),
    "negasi dipertahankan": dict(stop_words=aman),
    "negasi + bigram": dict(stop_words=aman, ngram_range=(1, 2)),
}
cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
print(label.count("positif"), "positif,", label.count("negatif"), "negatif")
print(sum("tidak" in t.split() for t in teks), "kalimat memakai kata tidak")
for nama, opsi in fitur.items():
    for model in (MultinomialNB(), LinearSVC()):
        pipa = make_pipeline(TfidfVectorizer(**opsi), model)
        skor = cross_val_score(pipa, teks, label, cv=cv, scoring="f1_macro")
        print(f"{nama:22}{type(model).__name__:15}{skor.mean():.3f}")
```

The generated data has 140 positive and 160 negative reviews, and 119 sentences use the word "tidak". Mean macro F1 across five folds, run with Python 3.13.17 and scikit-learn 1.10.0:

| Features | Naive Bayes | Linear SVM |
|---|---|---|
| Sastrawi stopwords as is | 0.520 | 0.548 |
| Negation words kept, single words | 0.538 | 0.548 |
| Negation words kept, plus bigrams | 0.949 | 0.997 |

### Why keeping "tidak" is not enough on its own

The second row barely moves from the first. TF-IDF on single words counts "tidak" and "bagus" (good) separately, with no idea that they sit side by side. Bigrams add the pair "tidak bagus" (not good) as one feature, so the model can give that pair a negative weight. The scikit-learn guide describes bigrams as a way to [preserve some of the word order information](https://scikit-learn.org/stable/modules/feature_extraction.html).

### Limits of this experiment

The 0.997 score comes from short sentences with a small vocabulary. Real reviews contain typos, abbreviations, sarcasm, and two opinions in one sentence, so do not aim for that number. The gap between rows on your data may also be much smaller. What you should copy is the comparison method: same data, same folds, and only one thing changed at a time.

## Swap the sample data for your own

Save your reviews in a CSV file with `teks` (text) and `label` columns, then replace the data-generating part with the code below. This snippet drops texts that are exact duplicates once case and spacing are normalized.

```python
import csv

data = {}
with open("ulasan.csv", encoding="utf-8", newline="") as berkas:
    for baris in csv.DictReader(berkas):
        kunci = " ".join(baris["teks"].lower().split())
        if kunci:
            data[kunci] = baris["label"].strip()
teks, label = list(data), list(data.values())
```

You need to drop duplicate reviews because identical copies can land in the training data and the test data at the same time. The model then looks smart when it is only memorizing. If two duplicate reviews have different labels, the code above keeps the last label, so check those cases by hand.

Keep `TfidfVectorizer` inside `make_pipeline`. That way the vocabulary and the TF-IDF weights are recomputed from the training data only, in every fold.

## Choose between Naive Bayes and SVM

Run both and report both. Multinomial Naive Bayes [is commonly used for text classification](https://scikit-learn.org/stable/modules/naive_bayes.html) and trains quickly, which makes it a good first baseline. In the experiment above, linear SVM scored slightly higher, but that only holds for that synthetic data.

A thesis that compares two algorithms gets stronger when you also discuss the kinds of errors. Take 20 reviews the model got wrong, group them by cause, for example negation, sarcasm, or a wrong label, then count each group. The guide to [reading 2x2 and 3x3 confusion matrices](/en/blog/how-to-read-a-confusion-matrix) helps if you use a neutral class.

## Checklist for your methods chapter

- Review source, date range, and the count before and after filtering
- Labeling rules, number of labelers, and the kappa value
- The stopword list you used, including the negation words you removed from it
- N-gram range, library versions, and `random_state`
- Macro F1 per fold, along with the results of the baseline model

Braincore takes on [machine learning projects](/en/machine-learning-services), from building the model through deployment. For research, our support covers data processing and methods, and we do not write theses on behalf of students.
