# Writing lessons that are easy to read

Every topic should feel quick to study, even when you're tired. These rules keep it that way.

## One full lesson per topic

Each topic has one lesson, in `## Learn`. It is complete: it explains every idea the cards, quiz and practice ask about, so a student can learn the topic from it alone. The app shows it with no level switch.

Older topics may still have a `## Learn (beginner)` section. The app then shows one small "Prefer a simpler version?" link. When you rewrite such a topic, fold the best of both into one `## Learn` and delete the beginner section.

Every lesson follows the same outline, so students always know where they are:

1. **Opening**: one or two short paragraphs. What problem the idea solves, and what the lesson will cover.
2. **Concept sections**: one `###` heading per idea, in the order the course teaches them. Each section explains, then shows a small example right away, and adds a table or diagram when a structure or comparison is the point.
3. **Check yourself**: a `<details>` question after every one or two concept sections, ideally taken from a TP or a past exam.
4. **`### Worked example: ...`**: one real task from a TP or exam, solved in steps: **Task**, **Step 1**, **Step 2**..., then **Check the result**.
5. **`### Common mistakes`**: each one starts with the mistake in bold, then says why it is wrong or what to do instead.
6. **`### In one sentence`**: the whole topic in one line.

After `## Learn` come `## Key points`, `## Cards`, `## Quiz` and `## Practice`. Practice ends with exercises in the style of the TPs and past exams, each with a full solution.

Facts must come from the course files listed in `sources:`. When a lesson adds something the course does not cover, say so in the sentence. Run every piece of code you show, and copy outputs and error messages from the real run.

## French versions

A topic can have a French twin, `<id>.fr.md`, with only `id`, `title` and `lang: fr` in its header. It follows the same outline in informal French ("tu"), with "Vérifie-toi :", "Exemple résolu :", "Erreurs fréquentes" and "En une phrase".

- The twin must have the same number of cards, in the same order. `npm run content` fails otherwise.
- Never change the question of an existing English card: saved progress is keyed on it. Add new cards at the end of `## Cards`, in both files.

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

Every lesson uses all of them. The outline above puts each one in a fixed place.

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

- A topic covers one coherent part of the course. A full lesson takes 20 to 45 minutes to read. Split bigger topics.
- Use `### Subheadings` when the Learn section has more than five paragraphs.
- Lists for steps or parallel items, paragraphs for explanations.

## Example

Hard to read:

> Big-O notation is a mathematical notation used in computer science to describe the asymptotic upper bound of the time complexity of an algorithm as a function of the input size, ignoring constant factors and lower-order terms.

Easy to read:

> Big-O tells you how fast an algorithm slows down as its input grows.
>
> It ignores the exact time. It only cares about the shape of the growth.
