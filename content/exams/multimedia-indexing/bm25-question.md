---
id: mmi-bm25
subject: multimedia-indexing
type: past-exam
kind: td
year: 2026
session: BM25 question (photographed sheet)
duration_min: 15
lang: fr
source: ISIMM L2 Info, Techniques d'indexation et recherche multimedia, photographed question about BM25 (I. Chebbi). The answer was written for this app from general IR knowledge, because the course slides do not cover BM25.
---

## Terms

pondération :: weighting
longueur du document :: document length
longueur moyenne :: average length (avgdl)
saturation de la fréquence :: term frequency saturation

### Exercice 1 : La formule BM25
topics: [retrieval-models]

score(D, Q) = somme sur les termes t de Q de IDF(t) * f(t, D) * (k + 1) / ( f(t, D) + k * (1 - b + b * |D| / avgdl) )

1. Expliquer les paramètres k et b.
2. Pourquoi BM25 est meilleur que TF-IDF ?

<details><summary>Solution</summary>

**1. Parameters.**

- **k** controls the **saturation** of the term frequency. With a small k, a term repeated many times quickly stops adding to the score. With a large k the score grows almost linearly with the frequency. Typical values are between 1.2 and 2.
- **b** controls the **length normalisation**, between 0 and 1. With b = 0 the length of the document is ignored. With b = 1 the frequency is fully normalised by |D| / avgdl, so long documents are penalised. A common value is 0.75.

Here f(t, D) is the frequency of term t in document D, |D| the length of D and avgdl the average document length.

**2. BM25 versus TF-IDF.**

- Plain TF grows without limit. A document that repeats a word 100 times is not 100 times more relevant. In BM25 the frequency **saturates**.
- BM25 **normalises by document length** in a tunable way, so long documents do not win just because they contain more words.
- It has tunable parameters (k, b) that can be adjusted to the collection.
- It uses the probabilistic idea of relevance with a smoothed IDF, and in practice it ranks better. It is the default in many search engines.

Link with the DS: the TF used in the DS, `f / (1.5 * |D|/avgdl + f + 0.5)`, has the same shape as the BM25 term-frequency part. It saturates and depends on the length ratio.

</details>
