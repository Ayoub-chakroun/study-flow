---
id: text-indexing
title: Text indexing and the inverted index
lang: en
minutes: 35
tags: [indexing, stemming, stop-words, inverted-index, compression]
---

## Learn

### Why we index

Without an index, a search engine would have to visit every document for every query, read it, judge it and build the answer. That is impossible at the scale of the Web, so an **index** is essential.

An index holds an interpretation of each document instead of the whole document: the representative **terms** and their **weights** (importance) in each document.

### Kinds of indexing

- **Manual:** done by indexers with a controlled vocabulary (thesaurus, ontology). Used in libraries. It allows search by concept and gives a standard terminology, but it is expensive, hard to maintain, subjective, and users do not always know the vocabulary.
- **Automatic:** done by computer, based on statistics (word distribution) and/or natural language processing. It rests on two simple hypotheses: a word that repeats is important, and words that appear together mark the subject.
- **Semi-automatic:** a mix of both.

A free language takes terms directly from the documents. A controlled language uses a lexicon or thesaurus.

### The automatic indexing process

**Step 1, extraction of words (tokenisation).** A term is a sequence of characters cut at spaces, punctuation and special characters. This depends on the language.

**Step 2, normalisation.** The usual stages:

1. **Stop-word removal:** drop article, preposition and conjunction words that carry no subject. Use a ready list, or drop words whose frequency in the collection is above a threshold. This shrinks the index and speeds up answers.
2. **Stemming** (racinisation): reduce variants to a single root. For example économie, économiquement, économiste all become "économ", and retrieve, retrieving, retrieval, retrieved, retrieves all become "retriev". Methods: lookup table, removing affixes (Porter algorithm), truncation, n-grams. The drawback is that it can destroy the meaning of the original term.
3. **Lemmatisation.**
4. Extraction of compound words.
5. Extraction of named entities.

### Order of the modules

For an indexer with a format filter, a language detector, a stop-word remover and a stemmer, the order from TD4 is:

1. format filter (extract the raw text from PDF, Word, ...);
2. language detector (stop words and stemming depend on the language);
3. stop-word remover;
4. stemmer.

### The inverted index

After indexing, each document is a **bag of words**. These terms are stored in an **inverted file**, which links each distinct term to the list of documents that contain it. It turns "which words are in this page?" into "in which pages is this word?".

It has two parts:

1. the **vocabulary** V, all the distinct terms;
2. for each term, a **posting list**.

A **posting** is a record (term, document). It usually holds the document id, the frequency of the term in the document and optionally the positions. The term also usually stores its document frequency in the collection. The index does not depend on the retrieval model.

**Building it:** extract the terms of each document, sort by term then by document, then group by term to get the list of documents and the number of documents.

Example. D1 = "information retrieval systems", D2 = "retrieval of images", D3 = "images and information". After removing "of" and "and":

| Term | Document frequency | Posting list |
| --- | --- | --- |
| images | 2 | 2, 3 |
| information | 2 | 1, 3 |
| retrieval | 2 | 1, 2 |
| systems | 1 | 1 |

The query "information AND retrieval" intersects {1, 3} and {1, 2}, which gives {1}.

Linked lists are preferred to arrays because space is allocated dynamically and inserting is easy, even though pointers add overhead.

### Intersecting two posting lists

Sorted lists are merged by comparing the current elements. TD4 example: the list [4, 6, 10, 12, 14, 16, 18, 20, 22, 32, 47, 81, 120, 122, 157, 180] is intersected with [47]. 47 is compared with 4, 6, 10, 12, 14, 16, 18, 20, 22, 32 and finally 47, which is **11 comparisons**.

### Distributed indexing

For very large collections a master server splits the work into parallel tasks and assigns each to a free machine. Google proposed the Google File System with **MapReduce**, and the open implementation is **Hadoop**. In MapReduce, a **map** function processes the data and a **reduce** function merges the intermediate results. Map tasks run on the machines that store the data.

### Compression

The dictionary and the postings can be compressed.

- **Dictionary:** storing every term in a fixed 28 bytes wastes space (400,000 terms is about 11.2 MB), because the average English word has about 8 characters. Store the dictionary as one long string with pointers, and keep a pointer only for every k-th term.
- **Postings:** a docID needs about log2(1,000,000), roughly 20 bits for a million documents. A frequent word such as "the" would cost 20 million bits. Instead, store the **gaps** between increasing docIDs. For computer: 33, 47, 154, 159, 202 becomes 33, 14, 107, 5, 43.

**Variable byte (VB) code.** Each byte has 7 bits of data and one continuation bit. In the course, the last byte of a number starts with 1 and the other bytes start with 0.

- 5 is `10000101`.
- 824 is `00000110 10111000`.
- 214577 is `00001101 00001100 10110001`.

Bytes are glued together with no separator. The decoder stops when it sees a byte starting with 1.

**Gamma code.** For an integer G of 1 or more: write G in binary. The **offset** is that binary without the leading 1. The **length** is the length of the offset written in unary (that many 1s, then a 0). The code is length followed by offset.

| Number | Binary | Length | Offset | Gamma code |
| --- | --- | --- | --- | --- |
| 1 | 1 | 0 | none | 0 |
| 2 | 10 | 10 | 0 | 10,0 |
| 3 | 11 | 10 | 1 | 10,1 |
| 4 | 100 | 110 | 00 | 110,00 |
| 9 | 1001 | 1110 | 001 | 1110,001 |
| 13 | 1101 | 1110 | 101 | 1110,101 |
| 24 | 11000 | 11110 | 1000 | 11110,1000 |

Gamma is very good for small numbers and self-delimiting. Zero cannot be coded. It is less efficient than VB for very large numbers.

## Learn (beginner)

### The book index

At the back of a textbook there is an index: "recursion: pages 12, 45, 78". You do not read the whole book to find recursion. A search engine builds the same thing for millions of pages. This is the **inverted index**: for each word, the list of pages where it appears.

### Cleaning the words

Before filing words we clean them:

- cut the text into words (tokens);
- throw away tiny useless words such as "the", "of", "and" (stop words);
- cut words to their root, so "retrieving" and "retrieved" go to the same shelf (stemming).

### Shrinking the lists

The list for a very common word is long. Instead of writing page numbers 33, 47, 154, 159, 202 we write the jumps between them: 33, 14, 107, 5, 43. Small numbers need fewer bits, and codes like VB and gamma are made for small numbers.

### Check yourself

Name two disadvantages of manual indexing.

<details><summary>Answer</summary>

It is expensive and subjective (also hard to maintain, and users may not know the vocabulary).

</details>

### In one sentence

Indexing cleans the words of every document. It files them in an inverted index that maps each term to its documents, so a search is a quick lookup.

## Key points

- Index: representative terms and weights, never the full document.
- Process: tokenise, stop words, stemming or lemmatisation, then inverted index.
- Inverted index = vocabulary + posting lists.
- Order in the indexer: format filter, language detector, stop words, stemmer.
- Distributed indexing: MapReduce, Hadoop.
- Compression: store gaps, then VB or gamma code.

## Cards

Q: What does an index contain?
A: The representative terms of each document and their weights, instead of the whole document.

Q: Name two disadvantages of manual indexing.
A: It is expensive and subjective (also hard to maintain, and users may not know the vocabulary).

Q: What are the two hypotheses of automatic indexing?
A: A word that repeats is important, and words that appear together mark the subject.

Q: What is a stop word?
A: A non significant word (article, preposition, conjunction) that does not describe the subject. Removing them shrinks the index.

Q: What is stemming?
A: Reducing the variants of a word to one root, for example retrieving and retrieved to retriev.

Q: Drawback of stemming?
A: It can remove the meaning of the original terms.

Q: What is an inverted index?
A: A structure linking each distinct term to the list of documents that contain it.

Q: What are the two parts of an inverted index?
A: The vocabulary of distinct terms and a posting list for each term.

Q: What does a posting usually contain?
A: The document id, the term frequency in that document and optionally the positions.

Q: In which order does the indexer run format filter, language detector, stop-word remover and stemmer?
A: Format filter, language detector, stop-word remover, stemmer.

Q: What is MapReduce?
A: A model where a map function processes the data in parallel and a reduce function merges the intermediate results. Hadoop is the open implementation.

Q: Why store gaps instead of docIDs?
A: Gaps are much smaller numbers, so they fit in fewer bits.

Q: How does the variable byte code mark the end of a number?
A: The last byte starts with bit 1, the continuation bytes start with 0.

Q: What is the gamma code of 13?
A: 1110,101.

## Quiz

### What is the correct order in the indexer?
- [ ] Stemmer, stop words, language, format
- [x] Format, language, stop words, stemmer
- [ ] Language, format, stemmer, stop words
> You need the text first, then the language to choose stop words and stemming.

### Gamma code of 4?
- [ ] 10,0
- [x] 110,00
- [ ] 1110,001
> 4 is 100. The offset is 00 and the length is 110.

### Posting list for "computer" is 33, 47, 154. Its gaps are...
- [ ] 33, 47, 154
- [x] 33, 14, 107
- [ ] 14, 107, 154
> Each gap is the difference with the previous docID.

## Practice

1. Index D1 = "the cat sat", D2 = "the dog sat", D3 = "a cat ran" with stop words {the, a}. Give the inverted index and the result of "cat AND sat".
   <details><summary>Solution</summary>

   After removing the stop words: D1 = cat, sat. D2 = dog, sat. D3 = cat, ran.

   Index: cat: 1, 3. dog: 2. ran: 3. sat: 1, 2. Query: {1, 3} intersect {1, 2} = {1}.

   </details>

2. Encode the number 13 with the gamma code and the number 5 with VB.
   <details><summary>Solution</summary>

   13 is 1101 in binary. The offset is 101 and the length is 1110 (three 1s for the three offset bits, then a 0). Gamma code: 1110,101. VB of 5 is a single byte with the end bit 1: 10000101.

   </details>

3. Compute the gaps of the posting list 824, 829, 215406.
   <details><summary>Solution</summary>

   The first gap is 824, then 829 - 824 = 5, then 215406 - 829 = 214577. The big numbers need several VB bytes, but the small gap 5 fits in one.

   </details>
