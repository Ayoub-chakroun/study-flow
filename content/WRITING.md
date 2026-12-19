# Writing lessons that are easy to read

Every topic should feel quick to study, even when you're tired. These rules keep it that way.

## Two versions of every lesson

Every topic has two versions of the lesson. Both cover the same ideas, so the cards, quiz and practice fit either one. The app opens the regular lesson and shows one small link, "Need it simpler? Read it step by step".

- `## Learn` is the **regular lesson**, for a student who follows the course.
- `## Learn (beginner)` is the **step-by-step version**, for a student who starts from zero and finds the subject hard.

The bar for the step-by-step version: a student who knows nothing, reads only this version, does its exercises and reviews the cards can pass the exam. Explaining a little more gently is not enough.

### The regular lesson

Every regular lesson follows the same outline, so students always know where they are:

1. **Opening**: one or two short paragraphs. What problem the idea solves, and what the lesson will cover.
2. **Concept sections**: one `###` heading per idea, in the order the course teaches them. Each section explains why the idea exists, then shows a small example right away, and adds a table or diagram when a structure or comparison is the point.
3. **Check yourself**: a `<details>` question after every one or two concept sections, ideally taken from a TP or a past exam.
4. **`### Worked example: ...`**: one real task from a TP or exam, solved in steps: **Task**, **Step 1**, **Step 2**..., then **Check the result**.
5. **`### Common mistakes`**: each one starts with the mistake in bold, then says why it is wrong or what to do instead.
6. **`### In one sentence`**: the whole topic in one line.

### The step-by-step version

It assumes nothing: not the previous lesson, not programming, not the vocabulary. It goes slower, so it is usually longer than the regular lesson. Its outline:

1. **`### What you will be able to do`**: three to five things, written as exam tasks ("say whether a program compiles", "write a class from a description").
2. **`### Step 1: ...`, `### Step 2: ...`**: one small idea per step, never two. Each step:
   - defines every new word the first time, in plain words, with an everyday comparison;
   - shows a tiny example, then explains it **line by line**, and gives its exact output;
   - ends with a `<details><summary>Try it: ...` question whose answer says why, not only what.
3. **`### Exam recipe: ...`**: for each kind of exam question on the topic, a numbered procedure a student can follow mechanically, like a checklist.
4. **`### Exam-style exercise, solved slowly`**: one exercise in the style of the past exams, solved one decision at a time, with every line of the answer explained.
5. **`### Remember this`**: three to six lines to learn by heart.

Write short sentences (about 15 words) with everyday words. When memory or references matter, draw the boxes in a table or diagram.

After `## Learn` come `## Key points`, `## Cards`, `## Quiz` and `## Practice`. Practice ends with exercises in the style of the TPs and past exams, each with a full solution.

Facts must come from the course files listed in `sources:`. When a lesson adds something the course does not cover, say so in the sentence. Run every piece of code you show, and copy outputs and error messages from the real run.

## French versions

A topic can have a French twin, `<id>.fr.md`, with only `id`, `title` and `lang: fr` in its header. It follows the same outline in informal French ("tu"), with "Vérifie-toi :", "Exemple résolu :", "Erreurs fréquentes" and "En une phrase". Its step-by-step version uses "Ce que tu sauras faire", "Étape 1 :", "Essaie :", "Méthode pour l'examen :", "Exercice type examen, résolu lentement" and "À retenir".

- The twin must have the same number of cards, in the same order. `npm run content` fails otherwise.
- Never change the question of an existing English card: saved progress is keyed on it. Add new cards at the end of `## Cards`, in both files.

An exam page (questions in French, solutions in English) can have a French twin too: `<name>.fr.md` next to it, with the same `id` and the same exercises in the same order, solutions written in French. The app shows it whole when the language is French. `npm run content` fails if the number of exercises differs.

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

Available: `paper-race` (searching one by one vs halving), `loop-grid` (why nested loops cost n × n). New ones are React components in `src/visuals/`, listed in `src/visuals/index.tsx`. Write their text with `useT()` and put the French in `src/visuals/fr.ts`, so the picture follows the app's language.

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

## Graphs and networks, drawn and stepped through

Use a ```` ```graph ```` block for any graph, tree or network: every worked example and exam exercise on a graph or topology gets one, with the answer marked on it. Add `step:` lines to walk through an algorithm with Back and Next. The app draws it in the theme's colours, and whatever changed in a step gets a yellow highlighter so the eye goes there first.

````
```graph
A at 0 1
B at 1 0
C at 1.2 1.3
A - B 7
A - C 9
B - C 10
note A 0
step: Start: $d(A) = 0$.
focus A
step: **Fix A.** B gets 7, C gets 9.
done A
note B 7
note C 9
step: **Fix B** (7). Through B, C would cost 17, worse than 9.
done B A-B
```
````

- **Vertices**: `A at 0 1` places A on a grid (x to the right, y down; halves are fine). Without positions the vertices go on a circle; place them when the course drawing has a shape the student should recognise. Keep about 1 to 1.5 squares between vertices, and 3 between switches that have port badges.
- **Names**: `E1 as "E" at 1 0` shows E1 as "E". Use it when two vertices show the same name (a derivation tree) or a name has symbols (`A as "{S1,S2}"`). A long name turns the circle into a pill.
- **Automata**: `start q0` draws the arrow that enters the start state, and `final q2 q3` draws final states with a double circle. Write a loop as `q0 -> q0 a,b`: it goes on the side with the most room, top first.
- **Devices**: `S1 switch at 0 0 "32768 · AA"` draws a switch with a small line under it. Kinds: `switch`, `router`, `pc`, `hub`, `server`.
- **Edges**: `A - B 7` (edge with label 7), `A -> B 7` (arc), `S1:F0/1 - S2:F0/2 19` (link with port names at each end). `A -> A` is a loop.
- **Marks**: `done`, `seen`, `good`, `bad`, `dim` or `focus`, followed by vertices and edges (`A`, `A-B`). `done` is blue (fixed, finished, in the tree), `seen` grey (discovered but not finished, the course's grey), `good` green (root, final path), `bad` red and dashed (blocked, rejected, makes a cycle), `dim` faded (not used). `plain A` removes a mark.
- **Notes**: `note A d=0` puts a small label next to A (distances, colours, dates); `note A-B 3/5` replaces an edge's label. `note A` alone removes it.
- **Ports**: `port S1 S2 RP` puts a badge on the port of S1 that faces S2. RP is green, DP blue, BLK (or ALT) red; any other text (a VLAN number, `trunk`) stays plain.
- **Steps**: each `step: text` starts a step that keeps every mark of the step before. Lines before the first step hold for all steps. The step text is Markdown, so keep it to one or two sentences that say what happens and why.

For tables that change step by step (simplex tableaux, a table of distances), use a ```` ```steps ```` block: Markdown cut into steps by `step: text` lines. Text before the first step stays on top. Mark the pivot with `<mark>…</mark>`.

````
```steps
step: $x_2$ enters (biggest $C_j - Z_j$), row 2 leaves (smallest ratio).

| B | b | $x_1$ | $x_2$ |
| --- | --- | --- | --- |
| $e_2$ | 12 | 0 | <mark>2</mark> |

step: Divide the pivot row by 2.

| B | b | $x_1$ | $x_2$ |
| --- | --- | --- | --- |
| $x_2$ | 6 | 0 | 1 |
```
````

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

- A topic covers one coherent part of the course. A regular lesson takes 20 to 45 minutes to read. Split bigger topics.
- Use `### Subheadings` when the Learn section has more than five paragraphs.
- Lists for steps or parallel items, paragraphs for explanations.

## Example

Hard to read:

> Big-O notation is a mathematical notation used in computer science to describe the asymptotic upper bound of the time complexity of an algorithm as a function of the input size, ignoring constant factors and lower-order terms.

Easy to read:

> Big-O tells you how fast an algorithm slows down as its input grows.
>
> It ignores the exact time. It only cares about the shape of the growth.
