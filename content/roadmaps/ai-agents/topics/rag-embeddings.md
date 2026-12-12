---
id: rag-embeddings
title: Retrieval-augmented generation (RAG)
lang: en
minutes: 30
tags: [ai, rag, embeddings, search]
prereqs: [llm-apis-structured-output]
---

## Learn

A model does not know your course notes, and its context window cannot hold all of them at once. **Retrieval-augmented generation** finds the few passages that matter for a question and puts only those in the prompt. The answer then comes from your sources, and you can show which ones.

### The pipeline

```mermaid
flowchart LR
  A[Documents] --> B[Split into chunks]
  B --> C[Embed each chunk]
  C --> D[(Vector index)]
  Q[Question] --> E[Embed the question]
  E --> F[Find nearest chunks]
  D --> F
  F --> G[Prompt with chunks + question]
  G --> H[Answer with sources]
```

Steps 1 to 3 run once, when documents change. Steps 4 to 6 run for every question.

### 1. Chunking

Split each document into passages of a few hundred words, with a small overlap so an idea cut in two still appears whole in one chunk. Keep the file name and page or heading with each chunk, so you can cite it later.

Chunk size is a trade-off. Small chunks match precisely but lose context. Large chunks keep context but dilute the match and fill the prompt.

### 2. Embeddings

An **embedding** is a list of numbers that represents the meaning of a text. Texts with similar meaning get vectors that point in similar directions, even when they share no words ("car" and "vehicle").

```python
from sentence_transformers import SentenceTransformer

model = SentenceTransformer("all-MiniLM-L6-v2")      # a small free model that runs locally
vectors = model.encode(chunks, normalize_embeddings=True)
```

Use the same embedding model for the chunks and the questions.

### 3. Similarity search

**Cosine similarity** measures how close two vectors point. With normalized vectors it is just the dot product:

```python
import numpy as np
q = model.encode([question], normalize_embeddings=True)[0]
scores = vectors @ q
top = np.argsort(-scores)[:5]
```

For thousands of chunks this is fine. For millions, use a vector index such as pgvector (inside PostgreSQL) or Chroma.

### 4. Hybrid search

Embeddings miss exact terms like error codes, names and course codes. Keyword search (BM25) catches them. Many systems run both and merge the two result lists. A common way is **reciprocal rank fusion**: each result scores `1 / (60 + rank)` in each list, and you add the scores.

### 5. The prompt

```text
Answer the question using only the sources below.
If they do not contain the answer, say you could not find it.
Cite sources as [1], [2].

[1] (databases.pdf, page 12) An index is ...
[2] (lecture-4.md) ...

Question: When does an index slow things down?
```

The "say you could not find it" rule cuts made-up answers.

### Measure retrieval separately

If the right chunk never reaches the prompt, no prompt will fix the answer. Check **recall at k**: for a set of test questions, how often is a correct chunk among the top k results? Fix retrieval first, then the prompt.

<details><summary>Check yourself: users ask about error code E1042 and the assistant never finds the right page, though it is in the notes. Why?</summary>

Embeddings match meaning, not exact strings, so a code like E1042 is easy to miss. Add keyword search (BM25), merge the two result lists, and measure recall at k on questions like this one.

</details>

### Common mistakes

- Chunks with no source information, so answers cannot be cited.
- Using different embedding models for chunks and questions.
- Only vector search, missing exact terms.
- Tuning the prompt when retrieval is the real problem.

In one sentence: chunk with sources, embed, search by meaning and keywords, answer only from what you retrieved, and measure retrieval on its own.

## Key points

- RAG puts the most relevant passages in the prompt instead of all documents
- Chunk with overlap and keep the source with every chunk
- Embeddings place similar meanings close together
- Cosine similarity ranks chunks for a question
- Combine vector and keyword search for exact terms
- Tell the model to answer only from sources and cite them
- Measure recall at k before tuning prompts

## Explain it back

Explain why a RAG system can give a wrong answer even with a perfect prompt, and how you would find out.

## Cards

Q: What does RAG stand for?
A: Retrieval-augmented generation.

Q: What is an embedding?
A: A vector of numbers that represents a text's meaning, so similar texts are close.

Q: Why overlap chunks?
A: So an idea split at a boundary still appears whole in one chunk.

Q: What do embeddings miss that keyword search catches?
A: Exact terms such as codes, names and rare words.

Q: What is recall at k?
A: How often a correct passage is among the top k search results.

Q: Why keep the file name and page with each chunk?
A: To cite sources in the answer.

## Quiz

### Answers are wrong, and the right passage is rarely in the top 5 results. What do you fix first?
- [ ] The prompt wording
- [x] Retrieval: chunking, embeddings or hybrid search
- [ ] The model's max_tokens

### A student searches for "error ORA-01403" and gets unrelated passages. What helps most?
- [ ] Bigger chunks
- [x] Adding keyword search
- [ ] A longer system prompt

## Practice

1. Index five of your course files, ask three questions, and print the top three chunks with their source and score for each.
   <details><summary>Solution</summary>Split files into ~300-word chunks with 50 words of overlap, storing `(text, file, position)`. Encode with one embedding model and `normalize_embeddings=True`. For each question, compute `vectors @ q`, take the top 3, and print file, position, score and the first line of text.</details>
