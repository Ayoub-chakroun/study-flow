# Writing lessons that are easy to read

Every topic should feel quick to study, even when you're tired. These rules keep it that way.

## Two levels per topic

- `## Learn` is the **Standard** lesson: short, for when you already have some background.
- `## Learn (beginner)` is the **Beginner** lesson: longer and slower, assumes nothing. The app shows a switch between the two and remembers your choice.
- Both cover the same ideas, so the flashcards and quiz fit either one.

## Teaching methods every lesson uses

| Method | What it looks like in a lesson | Why it works |
| --- | --- | --- |
| Why first | Open with the problem the idea solves | You remember what you care about |
| Concrete before abstract | A real situation, then the general rule | The rule has something to hang on |
| Analogy | Compare to something familiar (a pile of exam papers) | Reuses what you already know |
| Worked example | Solve one problem step by step, numbered | Shows how to think, not just the answer |
| Dual coding | A Mermaid diagram or table next to the words | Two ways in, easier to recall |
| Check yourself | A question with a hidden answer (`<details>`) every few sections | Retrieval practice makes memory stick |
| Common mistakes | List the traps, say why they're wrong | Stops errors before they become habits |
| One-sentence summary | End with the idea in one line | Easy to recall during the exam |

The Beginner version uses all of them. The Standard version keeps at least the worked example, a table or diagram, one Check yourself and the common mistake.

## Fun visuals first

Visuals are there to make an idea simpler, not to add a chart. Prefer a small interactive scene (a race, a grid you can slide) over a graph with axes. Embed one with:

```
<visual name="paper-race"></visual>
```

Available: `paper-race` (searching one by one vs halving), `loop-grid` (why nested loops cost n × n). New ones are React components in `src/visuals/`, listed in `src/visuals/index.tsx`.

## Diagrams

Use a diagram when a flow or structure is the point. Every topic needs at least one picture (a visual or a diagram): research shows words plus a diagram beat words alone, for everyone (there's no such thing as a "visual learner" who needs only pictures). Write diagrams as Mermaid code; the app draws them:

````
```mermaid
flowchart TD
  A[Is a loop inside another loop?] -- yes --> B[Multiply]
  A -- no --> C[Add]
```
````

Good choices: `flowchart` for steps and decisions, `xychart-beta` for growth and numbers, `block-beta` for grids and memory layouts, `sequenceDiagram` for messages between parts, `classDiagram` for OOP. Add a one-line caption under it with `<p class="caption">...</p>` saying what to notice.

A Check yourself block looks like this (keep the blank lines):

```
<details><summary>Check yourself: what is O(5n + n²)?</summary>

O(n²). Drop the constant 5, then keep the biggest term.

</details>
```

## Paragraphs

- One idea per paragraph. Start a new one when the idea changes.
- Three sentences at most, around 60 words. `npm run content` warns above that.
- Sentences of 20 words or fewer when you can, never more than 28.
- Put the main point first. Details and exceptions come after.

## Words

- Plain English. Write "uses" not "utilises", "so" not "therefore".
- Define a term the first time it appears, in the same sentence: "We call the input size **n**."
- Bold only the one term a paragraph introduces. Never bold whole sentences.
- No French in courses. French terms belong in exam files under `## Terms`.

## Examples

- Show an example right after the idea it explains, not at the end of the lesson.
- Use small numbers and short code: 3 to 8 lines.
- After code, one sentence on what to notice: "Double n and this code does four times the work."

## Structure

- A topic covers one concept you can explain in 15 minutes. Split bigger topics.
- Use `### Subheadings` when the Learn section has more than five paragraphs.
- Lists for steps or parallel items, paragraphs for explanations.

## Example

Hard to read:

> Big-O notation is a mathematical notation used in computer science to describe the asymptotic upper bound of the time complexity of an algorithm as a function of the input size, ignoring constant factors and lower-order terms.

Easy to read:

> Big-O tells you how fast an algorithm slows down as its input grows.
>
> It ignores the exact time. It only cares about the shape of the growth.
