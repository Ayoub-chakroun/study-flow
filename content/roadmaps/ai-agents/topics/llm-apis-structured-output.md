---
id: llm-apis-structured-output
title: Calling a model API and getting structured answers
lang: en
minutes: 25
tags: [ai, llm, api, json, pydantic]
prereqs: [llm-basics]
---

## Learn

A chat window is for people. Your program needs answers it can read: a list, a number, a yes or no. This lesson shows how to call a model from Python and get back data in a fixed shape.

### The request

Every call sends three things: a **system prompt** (the rules), the **messages** so far, and a **limit** on how long the answer can be. The examples use Anthropic's Python SDK (`pip install anthropic`). Other providers work the same way with different names.

```python
import anthropic

client = anthropic.Anthropic()   # reads ANTHROPIC_API_KEY from the environment
MODEL = "model-id-here"          # copy a current id from the provider's model list

response = client.messages.create(
    model=MODEL,
    max_tokens=2000,
    system="You are a tutor. Answer in at most three sentences.",
    messages=[{"role": "user", "content": "What is a foreign key?"}],
)
for block in response.content:
    if block.type == "text":
        print(block.text)
```

Never put the API key in your code or in Git. Keep it in an environment variable.

```mermaid
sequenceDiagram
  participant P as Your program
  participant A as Model API
  P->>A: system prompt, messages, max_tokens
  A-->>P: content, stop_reason, usage
  P->>A: same history, the reply, a new question
  A-->>P: next reply
```

<p class="caption">The API keeps nothing between calls, so each request carries the whole conversation.</p>

### Keeping a conversation

The model remembers nothing between calls. To continue a chat, send the whole history each time:

```python
history.append({"role": "user", "content": question})
response = client.messages.create(model=MODEL, max_tokens=2000, messages=history)
history.append({"role": "assistant", "content": response.content})
```

History grows, and every token you send costs money and time. Long chats need trimming: keep the last few turns, or replace old ones with a short summary.

### Tokens and cost

Models read and write **tokens**, pieces of words. Prices are per million input and output tokens, and output costs more. `response.usage` tells you how many each call used. You can count before sending:

```python
count = client.messages.count_tokens(model=MODEL, messages=history)
print(count.input_tokens)
```

### Structured output

Asking "reply in JSON" in the prompt works most of the time. "Most of the time" breaks programs. Structured output makes the API return data that matches your schema. With a Pydantic model:

```python
from pydantic import BaseModel

class Flashcard(BaseModel):
    question: str
    answer: str

class Deck(BaseModel):
    topic: str
    cards: list[Flashcard]

response = client.messages.parse(
    model=MODEL,
    max_tokens=4000,
    messages=[{"role": "user", "content": f"Make 5 flashcards from these notes:\n{notes}"}],
    output_format=Deck,
)
deck = response.parsed_output      # a real Deck object, already validated
print(deck.cards[0].question)
```

Your code now works with typed objects, not strings to parse.

### Errors and retries

APIs fail: rate limits (429), overloaded servers (5xx), network drops. The official SDK already retries these a couple of times with a growing wait. Catch what is left:

```python
try:
    response = client.messages.create(...)
except anthropic.RateLimitError:
    print("Too many requests. Try again in a minute.")
except anthropic.APIConnectionError:
    print("Network problem.")
```

Also check `response.stop_reason`. `"max_tokens"` means the answer was cut off, so raise the limit.

<details><summary>Check yourself: some replies crash your program with "unexpected end of JSON". What two things do you check?</summary>

First `stop_reason`: `"max_tokens"` means the answer was cut off, so raise the limit. Then switch from parsing JSON out of free text to structured output, so every reply matches your schema.

</details>

### Common mistakes

- Parsing free text with regular expressions instead of using structured output.
- Forgetting the model has no memory between calls.
- Sending the whole history forever until requests get slow and expensive.
- Committing the API key.

In one sentence: send a system prompt and the history, ask for a schema, and treat the reply as data your code checks.

## Key points

- A call sends a system prompt, the messages so far and a token limit
- The model keeps no memory; you resend history every time
- You pay per token in and out; usage is on every response
- Structured output returns data that matches your schema
- The SDK retries rate limits and server errors; handle what remains
- stop_reason "max_tokens" means the answer was cut off
- Keep API keys in environment variables

## Explain it back

Explain why "just ask for JSON in the prompt" is not enough for a program, and what structured output changes.

## Cards

Q: What three things does every model call send?
A: A system prompt, the message history and a maximum length for the answer.

Q: How does a chatbot remember earlier turns?
A: The app resends the conversation with every request.

Q: What does stop_reason "max_tokens" mean?
A: The answer hit the length limit and was cut off.

Q: What does structured output guarantee?
A: The reply matches the schema you gave, so your code can use it directly.

Q: Where should an API key live?
A: In an environment variable, never in code or Git.

Q: Which costs more per token, input or output?
A: Output.

## Quiz

### Your program parses the model's reply with a regex and fails once in 50 calls. What is the best fix?
- [ ] Retry until it works
- [x] Use structured output with a schema
- [ ] Add "please" to the prompt

### Requests get slower and more expensive the longer a chat goes on. Why?
- [ ] The model gets tired
- [x] The whole history is sent with every request
- [ ] The API rate limit grows

## Practice

1. Write a script that reads a text file of notes and prints five flashcards, using a Pydantic schema for the result and printing the token usage.
   <details><summary>Solution</summary>Define `Flashcard` and `Deck` models, call `client.messages.parse(..., output_format=Deck)` with the file content in the user message, loop over `response.parsed_output.cards`, then print `response.usage.input_tokens` and `response.usage.output_tokens`.</details>
