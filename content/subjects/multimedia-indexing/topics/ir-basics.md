---
id: ir-basics
title: Information retrieval basics
lang: en
minutes: 20
tags: [information-retrieval, multimedia, semantic-gap]
---

## Learn

### What information retrieval is

**Information retrieval (IR, in French RI)** means finding weakly structured data (text, images, audio, video) in a large collection, according to an information need. The tools that do it are **information retrieval systems (IRS, in French SRI)**.

The main goal of an IRS is to return the **relevant** objects for a user query. They come back as a list ordered by estimated relevance, and the user extracts the information from the results.

Examples: search on your computer, in your mailbox, on the Web, in a document base.

### Three key notions

- **Query:** expresses the information need of the user.
- **Document:** any unit that can answer a query: a text, a passage, a web page, an image, a video.
- **Relevance:** in a relevant document the user finds the information they need. The system must judge whether a document is given as an answer.

### IR versus a database system

A database query such as SELECT is an **exact match**. An IRS looks for the **best match** using a similarity. A classic DBMS cannot answer "find all images that look like this image".

### Multimedia

Multimedia combines types of media:

- static media: text, images, 3D objects;
- dynamic media: sound, 2D video, 3D video.

They need very large storage. Searching them by the text around them is not enough, because that text can be missing, wrong or incomplete. So we use **content-based retrieval (CBR, in French RBC)**. Metadata standards help: **MPEG-7** says how to describe content and **MPEG-21** is a framework for interoperable multimedia.

### The semantic gap

The **semantic gap** is the lack of match between the visual information and the way a user interprets it in a given situation. A computer sees numbers. A person sees "a woman with a hat". Closing this gap is the central difficulty.

### Signal level and semantic level

- **Signal level:** arrays of numbers, low level. A mono sound sampled at 16 kHz on 16 bits, a grey image on a 2D grid of 8-bit values, a video as a sequence of images at 24 to 30 Hz.
- **Semantic level:** concepts and keywords, high level, abstract and subjective.

Search can go in four directions:

- semantic to semantic (classic for text);
- semantic to signal (find images for a concept);
- signal to signal (an image contains part of another);
- signal to semantic (find concepts for an image).

**Bottom-up** goes signal to semantic. **Top-down** goes semantic to signal.

### Two search styles

- **Query by example (RPE):** extract descriptors from the query and from the documents, compute a **matching function** (a distance or a relevance score), then rank and return a sorted list.
- **Supervised learning:** train a model on annotated training documents, then predict the probability that a concept is present in test documents.

### Representation and search engine choices

Representation models: keywords, concepts, conceptual graphs (semantic level); feature vectors, interest points (signal level); audio transcripts, key frames (intermediate level). The index method, the organisation of indexes and the search engine must be chosen. Difficulties: huge data volume, manual work and the quality versus cost trade-off.

### Examples of applications

Google Photos groups photos by people, places and things using automatic recognition. Google Lens reads objects, barcodes, QR codes and text with a neural network. Systems can be static (many reads, few changes) or dynamic, passive (answer requests) or active (trigger actions, for example a rain alert from satellite photos).

### Efficiency and effectiveness

**Efficiency** is about resources: memory, CPU time, I/O operations, response time, scaling to big collections. **Effectiveness** is about the quality of the result and the real needs of the user. Which matters more depends on the application.

## Learn (beginner)

### The library with no labels

Imagine a huge library where books have no titles. To find a recipe for couscous you would open every book. An information retrieval system is the librarian who has already looked at every book and can point at the right shelf.

### Searching for a picture

If you type "cat" the system can look at the file name. But the file may be named IMG_204. So the system looks **inside** the picture and builds numbers about colours and shapes. The trouble is that a computer sees numbers while you see "a cat on a sofa". That distance is the **semantic gap**.

### Best match, not exact match

A database answers "all students with grade 12". An IR system answers "the 10 documents closest to my question", sorted from closest to farthest.

### Check yourself

What are the three key notions of IR?

<details><summary>Answer</summary>

Query, document and relevance.

</details>

### In one sentence

IR finds the most relevant documents for a query in a huge collection, and for multimedia it must bridge the gap between raw numbers and human meaning.

## Key points

- IR: find relevant documents for a query, returned as a ranked list.
- Three notions: query, document, relevance.
- DBMS: exact match. IRS: best match with similarity.
- Content-based retrieval is needed because surrounding text is unreliable.
- Semantic gap: signal numbers versus human interpretation.
- Query by example: descriptors, matching function, ranking.
- Efficiency (resources) versus effectiveness (quality).

## Cards

Q: What is an information retrieval system?
A: A system that finds the documents relevant to a user query in a large collection and returns them as a ranked list.

Q: What are the three key notions of IR?
A: Query, document and relevance.

Q: IR system versus database system?
A: A DBMS does exact matching. An IRS does best-match retrieval by similarity.

Q: What is the semantic gap?
A: The lack of match between low-level visual information and the interpretation a user makes of it.

Q: Why is content-based retrieval needed for images?
A: The text around an image can be missing, inaccurate or incomplete.

Q: What are MPEG-7 and MPEG-21?
A: MPEG-7 standardises how to describe content. MPEG-21 is a framework for interoperable multimedia.

Q: What is query by example?
A: The query is an object. Descriptors are extracted from it and from the documents, a matching function scores them and the results are ranked.

Q: Signal level versus semantic level?
A: Signal level is arrays of numbers (low level). Semantic level is concepts and keywords (high level).

Q: Bottom-up versus top-down?
A: Bottom-up goes from signal to semantic. Top-down goes from semantic to signal.

Q: Efficiency versus effectiveness of retrieval?
A: Efficiency is the use of resources (time, memory). Effectiveness is the quality of the results.

## Quiz

### A classic DBMS cannot answer...
- [ ] List all students in group 2
- [x] Find all images that look like this image
- [ ] Count the orders of 2024
> Similarity search is the job of an IR system.

### The semantic gap is...
- [ ] A slow network
- [x] The mismatch between visual data and human interpretation
- [ ] A missing index
> A computer sees numbers, a person sees meaning.

### Results of an IRS are returned...
- [ ] Randomly
- [x] As a list ordered by estimated relevance
- [ ] As a single answer
> Ranking is central.

## Practice

1. A search engine returns pictures of a "jaguar" car when the user wanted the animal. Which IR notion is at fault and why is it hard?
   <details><summary>Solution</summary>

   Relevance depends on the user's information need, and the query "jaguar" is ambiguous. The system cannot know the intent without more context, so an ambiguous query gives false alarms (non-relevant documents returned).

   </details>
