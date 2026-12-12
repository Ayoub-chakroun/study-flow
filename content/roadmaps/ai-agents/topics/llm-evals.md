---
id: llm-evals
title: Evaluating LLM apps
lang: en
minutes: 25
tags: [ai, evals, testing]
prereqs: [rag-embeddings]
---

## Learn

You change a prompt and the answers "feel better". Feelings do not survive the next change. An **eval** is a fixed set of test questions with a way to score the answers, run after every change, so you know whether it helped.

### Build the test set

Start with 30 to 50 real questions, the kind your users actually ask. For each, write what a good answer must contain and, for RAG, which source should be retrieved.

```json
{"id": 12, "question": "When does an index slow down writes?",
 "must_mention": ["insert", "update"], "source": "databases.pdf#12"}
```

Include hard cases: questions the notes cannot answer, tricky wording and very short questions. Add every real bug you find as a new case.

```mermaid
flowchart LR
  A[Fixed test set] --> B[Run the current version]
  B --> C[Score every case]
  C --> D{Better than the baseline, nothing important worse?}
  D -- yes --> E[Keep it as the new baseline]
  D -- no --> F[Read the failures, change one thing]
  F --> B
```

<p class="caption">The same cases run every time, so two scores can be compared.</p>

### Ways to score

| Method | Use when | Example |
| --- | --- | --- |
| Exact check | The answer has one right form | A number, a label, valid JSON |
| Contains check | Key facts must appear | `must_mention` words |
| Retrieval check | You can say which source is right | Is the source in the top 5? |
| Model as judge | Quality is open-ended | A second model grades against a short rubric |
| Human review | Small samples, to check the judge | You read 20 answers |

Use cheap exact checks wherever you can. A model judge needs a clear rubric, such as "Score 1 if the sources support the answer and it answers the question, else 0". Check the judge against your own grades on a sample.

### Run it

```python
def run_eval(answer_fn, cases):
    passed = 0
    for case in cases:
        answer = answer_fn(case["question"])
        ok = all(word in answer.lower() for word in case["must_mention"])
        passed += ok
        if not ok:
            print("FAIL", case["id"], answer[:80])
    return passed / len(cases)

print(f"Score: {run_eval(my_assistant, cases):.0%}")
```

Save each run's score, the date and what you changed. Track cost and time per answer next to quality, since a small gain can cost double.

### Compare, then decide

1. Record a **baseline** score.
2. Change one thing (chunk size, prompt, model).
3. Run the same cases again.
4. Keep the change only if the score improves and nothing important got worse.
5. Read the cases that changed from pass to fail.

Model answers vary between runs. For small differences, run each version two or three times before deciding.

<details><summary>Check yourself: version B scores 82% and version A 80% on 50 cases, each run once. Is B better?</summary>

Not yet. Two points is a single case, and answers vary between runs. Run each version two or three times and read the cases that changed before you decide.

</details>

### Common mistakes

- Testing on three questions you made up.
- Changing several things at once, so you cannot tell what helped.
- Trusting a model judge you never checked.
- Looking only at the score and never at the failing answers.

In one sentence: a fixed test set, cheap checks where possible, one change at a time, and read the failures.

## Key points

- An eval is fixed test cases plus a scoring method, run after every change
- Use real questions, hard cases and every bug you find
- Prefer exact and contains checks; use a model judge with a rubric
- Check the judge against your own grades
- Record a baseline and change one thing at a time
- Track cost and time next to quality

## Explain it back

Explain how you would prove that a new chunk size improved your study assistant.

## Cards

Q: What is an eval?
A: A fixed set of test cases and a scoring method, run after every change.

Q: What is a baseline?
A: The score before a change, used for comparison.

Q: When should you use a model as judge?
A: When quality is open-ended and no exact check works, with a clear rubric.

Q: Why change only one thing at a time?
A: So you know which change caused the result.

Q: Why run each version more than once?
A: Model answers vary between runs.

## Quiz

### The score went from 70% to 72% after you changed the prompt and the model together. What can you conclude?
- [ ] The prompt helped
- [ ] The model helped
- [x] Not much; change one thing and rerun several times

## Practice

1. Write 20 test questions for your notes with must-mention words, score your assistant, then change one setting and compare.
   <details><summary>Solution</summary>Store cases as JSON lines, run `run_eval` for the baseline and save the score with a note. Change one setting, run again, and list the cases that flipped from pass to fail or fail to pass before deciding.</details>
