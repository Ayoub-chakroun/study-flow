---
id: attention-transformers
title: Tokens, embeddings and attention, how a transformer reads text
lang: en
minutes: 35
tags: [ai, transformers, attention, embeddings, llm]
prereqs: [backprop-autograd, llm-basics]
---

## Learn

A language model is a neural network trained on one task: given some text, predict the next piece. The network inside almost every modern model is a **transformer**. Its key part, attention, lets each word look at the other words before it and pull in what it needs.

This lesson follows text from characters to a prediction. You already know the training part from backpropagation. Here the new ideas are tokens, embeddings and attention.

### Tokens

A network works on numbers, not letters. So text is cut into **tokens** and each token gets an id from a fixed list called the vocabulary. The simplest scheme uses one token per character.

```python
text = "to be or not to be"
vocab = sorted(set(text))
ids = [vocab.index(ch) for ch in text]
print(vocab)
print(ids[:8])
```

Output:

```
[' ', 'b', 'e', 'n', 'o', 'r', 't']
[6, 4, 0, 1, 2, 0, 4, 5]
```

Real models use subword tokens from a method called byte pair encoding. Common words are one token, and rare words split into pieces. That is why a model's limits and prices are counted in tokens, not words.

### Embeddings

A token id like 4 means nothing by itself. Each id is looked up in a table to get a vector, its **embedding**. The table is a matrix of weights, learned by backpropagation like any other.

After training, tokens used in similar ways get vectors that point in similar directions. That is the same cosine similarity you met in the math lesson.

<details><summary>Check yourself: a vocabulary has 50,000 tokens and each embedding has 768 numbers. How many weights are in the embedding table?</summary>

50,000 × 768 = 38,400,000. One row of 768 numbers per token.

</details>

### Attention: each token asks a question

Take "the cat sat". To predict what comes after "sat", the model needs to know who sat. **Attention** lets the "sat" position look back and pull in information from "cat".

Each token's vector is turned into three vectors by three learned matrices:

- a **query**: what this token is looking for
- a **key**: what this token offers to others
- a **value**: what this token passes on if chosen

The query of one token is compared with the key of every earlier token by a dot product. A **softmax** turns those scores into weights that are positive and add up to 1. The output is the values mixed by those weights.

```mermaid
flowchart LR
  Q["query of 'sat'"] --> S["dot with each key"]
  K["keys of 'the', 'cat', 'sat'"] --> S
  S --> SM["softmax: weights add to 1"]
  SM --> M["weighted mix"]
  V["values of 'the', 'cat', 'sat'"] --> M
  M --> O["new vector for 'sat'"]
```

<p class="caption">Attention is a soft lookup: every earlier token is used, in proportion to how well its key matches the query.</p>

### Worked example: one attention step by hand

Task: tokens "the", "cat" and "sat" have 2-number keys and values. The query for "sat" is [1.0, 0.5]. Compute the attention weights and the output.

Step 1, the scores. Dot the query with each key and divide by √2, the square root of the vector size. Dividing keeps scores from growing too big as vectors get longer.

- "the", key [0.1, 0.0]: (1.0·0.1 + 0.5·0.0) / 1.414 = 0.071
- "cat", key [1.0, 0.2]: (1.0 + 0.1) / 1.414 = 0.778
- "sat", key [0.3, 1.0]: (0.3 + 0.5) / 1.414 = 0.566

Step 2, softmax. Take e to the power of each score, then divide by their sum. "cat" has the biggest score, so it gets the biggest weight.

Step 3, mix the values with those weights. Here is the whole step in code.

```python
import math

def softmax(scores):
    exps = [math.exp(s) for s in scores]
    total = sum(exps)
    return [e / total for e in exps]

def dot(a, b):
    return sum(x * y for x, y in zip(a, b))

keys = {"the": [0.1, 0.0], "cat": [1.0, 0.2], "sat": [0.3, 1.0]}
values = {"the": [0.0, 0.1], "cat": [1.0, 0.0], "sat": [0.0, 1.0]}
query = [1.0, 0.5]

scale = math.sqrt(len(query))
scores = [dot(query, keys[t]) / scale for t in keys]
weights = softmax(scores)
mixed = [sum(w * values[t][i] for w, t in zip(weights, keys)) for i in range(2)]
print([round(s, 3) for s in scores])
print([round(w, 3) for w in weights])
print([round(m, 3) for m in mixed])
```

Output:

```
[0.071, 0.778, 0.566]
[0.214, 0.434, 0.351]
[0.434, 0.373]
```

Check the result. The weights add up to 0.999, which is 1 after rounding. The first output number is 0.434, the weight on "cat", because only "cat" has a 1 there in its value.

```mermaid
xychart-beta
  title "Attention weights for the token 'sat'"
  x-axis ["the", "cat", "sat"]
  y-axis "Weight" 0 --> 0.5
  bar [0.214, 0.434, 0.351]
```

<p class="caption">"sat" pulls most from "cat". In a trained model these weights come from learned matrices, not hand-picked numbers.</p>

<details><summary>Check yourself: why can a token only attend to earlier tokens in a language model?</summary>

The model learns to predict the next token. If a position could see later tokens, it would read the answer. A mask sets the scores for later tokens to minus infinity, so softmax gives them weight 0.

</details>

### The transformer block

A **transformer block** is attention followed by a small two-layer network applied to each position. Each part adds its result to its input instead of replacing it. This is called a residual connection, and it helps gradients flow through deep stacks.

Real models run many attention **heads** side by side, each with its own query, key and value matrices. One head might track grammar while another tracks names. Large models stack dozens of blocks.

At the end, a last matrix turns the final vector at each position into one score per vocabulary token. Softmax turns the scores into probabilities for the next token. Training lowers the cross-entropy loss, which is minus the log of the probability given to the right token.

### Why the context window is limited

Every token's query is compared with every earlier token's key. For n tokens that is about n² dot products per head per layer. Doubling the prompt length roughly quadruples that work and memory.

This is why models have a maximum context length. It is also why long prompts cost more and why retrieval, which sends only the useful passages, matters.

### Common mistakes

- Thinking the model reads words. It reads tokens, and a word can be several tokens.
- Thinking attention weights explain the model's reasoning. They show where it looked, not why.
- Forgetting the causal mask when you build your own model, so training loss drops to nearly zero by cheating.
- Treating embeddings as fixed. They are weights and change during training.

In one sentence: text becomes tokens, tokens become vectors, attention mixes each vector with earlier ones by query-key match, and stacked blocks turn the result into next-token probabilities.

## Key points

- Text is split into tokens, and each token id has a learned embedding vector
- Attention compares one token's query with earlier tokens' keys
- Softmax turns the scores into weights that add up to 1
- The output is the values mixed by those weights
- A mask stops a position from seeing later tokens
- Attention costs about n² work, which limits context length

## Explain it back

Explain, with the "the cat sat" example, how the token "sat" ends up with a vector that carries information from "cat". Use the words query, key, value and softmax.

## Cards

Q: What is a token?
A: A piece of text with an id from a fixed vocabulary. It may be a word, part of a word or a character.

Q: What is an embedding table?
A: A learned matrix with one vector per token id.

Q: In attention, what do the query, key and value do?
A: The query says what a token looks for, the key says what a token offers, and the value is what it passes on.

Q: What does softmax do to a list of scores?
A: It makes every number positive and scales them to add up to 1.

Q: Why divide attention scores by the square root of the vector size?
A: To stop the scores growing large with long vectors, which would make softmax pick one token almost entirely.

Q: Why is context length limited?
A: Attention compares every token with every earlier token, so cost grows with the square of the length.

## Quiz

### Attention scores for three tokens are [2.0, 2.0, 2.0]. What are the weights?
- [ ] [2.0, 2.0, 2.0]
- [x] [1/3, 1/3, 1/3]
- [ ] [1, 0, 0]
> Equal scores give equal weights after softmax, and the weights add up to 1.

### What stops a language model from looking at the next token during training?
- [ ] The embedding table
- [x] A causal mask that gives later tokens a weight of zero
- [ ] The learning rate
> Without the mask, each position could read the answer it is trained to predict.

### A prompt grows from 2,000 to 4,000 tokens. Roughly how does attention work change?
- [ ] It stays the same
- [ ] It doubles
- [x] It roughly quadruples
> The number of token pairs grows with the square of the length.

## Practice

1. Change the query in the worked example to [0.0, 1.0]. Which token gets the most weight now, and why?
   <details><summary>Solution</summary>The scores become 0, 0.141 and 0.707, so "sat" gets the most weight. Its key [0.3, 1.0] matches a query that cares about the second number. The weights are about 0.24, 0.28 and 0.49.</details>
2. Add a causal mask to the code for a query at position 1 ("cat"), so it can see only "the" and "cat".
   <details><summary>Solution</summary>Before softmax, set the score for "sat" to `float("-inf")`. `math.exp` of minus infinity is 0, so "sat" gets weight 0 and the other two share the rest.</details>
3. Follow Karpathy's "Let's build GPT" video and train a character-level transformer on a small text file. Plot training and validation loss.
   <details><summary>Solution</summary>Tokenise by character, as in this lesson. Build the embedding table, one attention head with a mask, then several heads, a feed-forward layer and residual connections. Train with cross-entropy and AdamW. Keep 10% of the text for validation and stop when validation loss stops falling.</details>
