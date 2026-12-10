---
id: retrieval-models
title: Queries and retrieval models
lang: en
minutes: 35
tags: [boolean, vector-space, tf-idf, cosine, probabilistic]
---

## Learn

### Kinds of queries

- **Keyword query:** a list of terms, read as a soft AND. A returned document does not have to contain all the terms. In some systems the word order matters.
- **Boolean query:** terms joined by AND, OR, NOT. A document is returned only if the query is logically true for it (exact match). Users rarely write complex ones, so engines accept a restricted form.
- **Phrase query:** a sequence of words in quotation marks, for example "Web mining techniques and applications". The document must contain the exact phrase.
- **Proximity query:** a relaxed phrase query. Documents where the query terms are close together are ranked higher.

### Boolean model

A document is a set of terms. A query is a boolean expression. The document either matches or it does not, so there is no ranking.

Example with documents D1 (click), D2 (click), D3 (metal), D4 (metal, click): the query `metal OR click` returns all four, `metal AND click` returns only D4.

Weakness: no ordering and no notion of term importance.

### Vector space model

Each document is a vector of weights, one per term of the collection. The **axes of the space are the terms** of the vocabulary. The query is a vector too, and we compare vectors.

**Term frequency (TF)** says how often a term occurs in a document. **Inverse document frequency (IDF)** says how rare a term is in the collection:

$$IDF(t) = \log\frac{N}{N_t}$$

N is the number of documents and N_t the number of documents containing t. A term found in **one document only** is very **discriminating**, because it identifies that document. A term in every document has IDF 0 and says nothing. The weight is TF times IDF.

The DS used a normalised TF that depends on document length:

$$TF = \frac{freq(t,d)}{1.5 \cdot \frac{|d|}{avg|d|} + freq(t,d) + 0.5}$$

### Cosine similarity

The similarity of two documents A and B is the cosine of the angle between their weight vectors:

$$\cos(A,B)=\frac{\sum_j w_{jA}\,w_{jB}}{\sqrt{\sum_j w_{jA}^2}\,\sqrt{\sum_j w_{jB}^2}}$$

The two weight arrays have the **same size**: the number of terms in the collection. TD1 asks for a function `COR_COS(WEIGHT_A, WEIGHT_B, size)`:

```c
float COR_COS(float A[], float B[], int size) {
    float dot = 0, sa = 0, sb = 0;
    for (int i = 0; i < size; i++) {
        sa  += A[i] * A[i];
        sb  += B[i] * B[i];
        dot += A[i] * B[i];
    }
    return dot / (sqrt(sa) * sqrt(sb));
}
```

(The printed correction has a typo, `-=` for the dot product. It must be `+=`.)

**TD4 example.** Use only term frequencies and ignore the stop words "is" and "are". Document a = "precision is very very high" gives precision 1, very 2, high 1. Document b = "high precision is very very very important" gives high 1, precision 1, very 3, important 1.

Dot product = 1 x 1 + 2 x 3 + 1 x 1 = 8. Norm of a = sqrt(1 + 4 + 1) = sqrt(6). Norm of b = sqrt(1 + 1 + 9 + 1) = sqrt(12). Cosine = 8 / sqrt(72) = **0.943**. The documents are very similar.

### The DS computation

D1 = {efficacité, recherche, mesurée, précision, moyenne} and D2 = {modèles, recherche, efficaces, langage, vectoriel}. Each document has 5 terms and the average length is 5.

- Frequency table: every term has frequency 1 in its own document and 0 in the other. "recherche" is in both. Note that "efficacité" and "efficaces" are different terms unless you apply stemming.
- TF for a term with freq 1: 1 / (1.5 x 1 + 1 + 0.5) = 1/3.
- IDF: N = 2. "recherche" is in 2 documents so IDF = log(2/2) = 0. Every other term is in 1 document so IDF = log 2 = 0.693 (natural log) or 0.301 (log base 10).
- TF x IDF: "recherche" = 0. Every other term = 0.693 / 3 = **0.231** (natural log), or 0.100 with log base 10.

So the term shared by both documents is useless to tell them apart, and the terms unique to one document are discriminating.

### Extended boolean model

It mixes the boolean and vector models. Documents are lists of weighted terms and the query is boolean. Algebraic distances measure the relevance, so documents can be ranked. For a two-term AND query in the course table: both terms strong gives similarity 1, one strong term gives about 0.29, none gives 0. The values match the formula

$$sim_{AND} = 1-\sqrt{\frac{(1-w_1)^2+(1-w_2)^2}{2}}$$

and the OR query uses $\sqrt{(w_1^2+w_2^2)/2}$ (my reading, check with your course). The fuzzy-logic model is the other extension.

### Probabilistic model

It assumes that for a query there is a class of relevant documents and a class of non relevant ones. It needs relevance judgements from users. It estimates P(relevant | D) and P(non relevant | D).

Only the presence (1) or absence (0) of a term is used. If terms are assumed independent, the model is a binary **naive Bayes** classifier. By Bayes' rule a document is relevant if

$$P(D\mid REL)\,P(REL) > P(D\mid NREL)\,P(NREL)$$

Documents are then ranked by their probability of relevance. Modelling dependencies between terms would need an exponential number of combinations, so only a few pairs are used in practice.

## Learn (beginner)

### Rare words are the clues

In a detective story, everybody has "a coat", but only one person has "a red scarf". The red scarf is the clue. TF-IDF works like this: a word is important in a document if it appears **often there** (TF) and **rarely elsewhere** (IDF).

Try it below. Pick a word and watch its score change.

<visual name="tf-idf"></visual>

### Documents as arrows

Draw each document as an arrow from the origin. The more two arrows point in the same direction, the more the documents are alike. The **cosine** measures that angle: 1 means the same direction (very similar), 0 means at right angles (nothing in common).

### Yes or no versus how much

- **Boolean:** a document either matches or not, like a bouncer at a door.
- **Vector:** every document gets a score, so you can sort them from best to worst.
- **Probabilistic:** every document gets a probability of being relevant.

### The worked mini example

Two documents of 5 terms, one shared word. Each own word gets a score of 0.231 and the shared word gets 0, because a word found everywhere cannot tell the documents apart.

### Check yourself

What is a phrase query?

<details><summary>Answer</summary>

A query for an exact sequence of words, written in quotation marks.

</details>

### In one sentence

Retrieval models score documents against a query: boolean says yes or no, the vector model uses TF-IDF and cosine, and the probabilistic model estimates the chance of relevance.

## Key points

- Query kinds: keyword, boolean, phrase, proximity.
- Boolean: exact match, no ranking.
- Vector model: axes are the terms. Weight = TF x IDF. Similarity = cosine.
- IDF = log(N / N_t). A term in one document only is discriminating.
- Extended boolean mixes boolean queries with weighted vectors.
- Probabilistic model: relevant and non relevant classes, Bayes rule, binary term presence.

## Cards

Q: What does a boolean model return?
A: The documents for which the boolean expression is true. There is no ranking.

Q: What is a phrase query?
A: A query for an exact sequence of words, written in quotation marks.

Q: What is a proximity query?
A: A relaxed phrase query: documents where the terms are close together rank higher.

Q: What do the axes of the vector space correspond to?
A: The terms (the vocabulary) of the collection.

Q: Formula of IDF?
A: IDF(t) = log(N / N_t), N documents in total and N_t documents containing t.

Q: Is a term that appears in only one document of the corpus discriminating?
A: Yes. It identifies that document, and it has the highest IDF.

Q: What is the cosine similarity of two documents?
A: The dot product of their weight vectors divided by the product of their norms.

Q: What is the size of the weight arrays WEIGHT_A and WEIGHT_B?
A: The number of terms in the collection, the same for both documents.

Q: What does TF-IDF weight mean?
A: Frequency of the term in the document times its rarity in the collection.

Q: What does the extended boolean model combine?
A: The boolean and the vector models: boolean queries over weighted terms, scored with algebraic distances.

Q: What does the probabilistic model assume?
A: A class of relevant documents and a class of non relevant ones for each query.

Q: What model is the probabilistic one with independent terms?
A: A binary naive Bayes classifier.

## Quiz

### Is a term appearing in one document only of a corpus discriminating?
- [x] Yes, it identifies that document
- [ ] No, it is too rare
- [ ] Only for the boolean model
> Rare terms have a high IDF.

### In the vector model the axes are...
- [ ] The documents
- [x] The terms
- [ ] The users
> Each document is a vector of term weights.

### What is the IDF of a term present in every document?
- [ ] 1
- [x] 0
- [ ] Infinity
> log(N/N) = log 1 = 0.

### Which query is a soft AND of terms?
- [x] Keyword query
- [ ] Boolean query
- [ ] Phrase query
> Documents do not have to contain all the terms.

## Practice

1. Compute the cosine of a = "precision is very very high" and b = "high precision is very very very important" with term frequencies only and stop words "is" and "are".
   <details><summary>Solution</summary>

   Vectors over (precision, very, high, important): a = (1, 2, 1, 0) and b = (1, 3, 1, 1). Dot product 1 + 6 + 1 + 0 = 8. Norm a = sqrt(6), norm b = sqrt(12). Cosine = 8 / sqrt(72) = 0.943.

   </details>

2. A corpus has N = 100 documents. The term "web" is in 50 of them and "arachnocentric" in 1. Compare their IDF (log base 10).
   <details><summary>Solution</summary>

   IDF(web) = log(100/50) = log 2 = 0.30. IDF(arachnocentric) = log(100/1) = 2. The rare term is far more discriminating.

   </details>

3. Explain why the boolean model cannot rank results and what the vector model adds.
   <details><summary>Solution</summary>

   In the boolean model a document either satisfies the expression or not, so every returned document is equal. The vector model gives each document a numeric weight and a similarity score with the query, so documents can be sorted by relevance.

   </details>
