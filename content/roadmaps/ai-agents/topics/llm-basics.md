---
id: llm-basics
title: What an LLM is
lang: en
minutes: 10
tags: [ai]
prereqs: []
---

## Learn

A large language model (LLM) predicts the next piece of text (a token) from everything before it.
A chatbot is a loop: send the conversation so far, get the next message, append it, repeat.

## Key points

- The model only knows what is in the conversation you send it
- "Memory" in a chatbot is just resending earlier messages

## Cards

Q: What does an LLM predict?
A: The next token, given all the text before it.

## Quiz

### Why does a chatbot seem to remember earlier messages?
- [ ] The model stores them in its weights
- [x] The app resends them with every request
