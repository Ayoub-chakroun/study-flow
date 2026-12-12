# Study Flow

Personal study app for CS students: short lessons, quizzes, flashcards with spaced repetition, exam prep from past papers, and step-by-step roadmaps for languages and stacks. Content is plain Markdown files, so adding a subject is just adding a file.

React + TypeScript web app, installable on PC (Chrome/Edge "Install app") and Android (Chrome "Add to home screen"), and works offline.

## Run it

**Easiest (Windows):** double-click `Start Study Flow.bat`. The first time it installs what the app needs, then it opens the app in your browser. Keep the black window open while you study; close it to stop.

From a terminal:

```bash
npm install
npm run dev        # builds the content, then opens http://localhost:5173
npm run build      # production build in dist/
npm run content    # only check and pack the content files
```

To try it on your phone, run `npm run dev -- --host` and open the "Network" address it prints from your phone's browser (same Wi-Fi).

## Adding content

```
content/
  subjects/<course>/subject.yaml       # a uni course or language: title, exam date, topic order
  subjects/<course>/topics/<id>.md     # one topic = one file
  exams/<course>/<id>.md               # past exams and revision sheets, kept apart from courses
  roadmaps/<stack>/roadmap.yaml        # stages, mini-projects, topic order
  roadmaps/<stack>/topics/<id>.md
```

A topic file has a YAML header and these sections (only `## Learn` is required):

| Section | What goes in it |
| --- | --- |
| `## Learn` | The lesson: explanation, examples, code |
| `## Key points` | Bullet list, used to check your "explain it back" |
| `## Explain it back` | A prompt to explain the topic in your own words |
| `## Cards` | `Q:` / `A:` pairs, or `term :: definition` lines |
| `## Quiz` | `### Question`, then `- [ ]` / `- [x]` options, optional `> explanation` |
| `## Practice` | Exercises with `<details>` solutions |

Language rule: courses, languages and roadmaps are written in English only. French lives only in `content/exams/`: exam questions stay in French as on the paper, solutions are explained in English, and each exam file lists its French terms under `## Terms` (`pire cas :: worst case`), which become the exam glossary.

A roadmap stage in `roadmap.yaml` can have these fields (only `title` is required):

```yaml
summary: What the path is and why it matters.          # top of the roadmap
outcome: what you can do at the end.                    # shown as "At the end you can:"
capstone: One project that grows through every stage.   # shown as "Your project:"
stages:
  - title: Data and SQL
    hours: 20                       # rough hours of focused work
    goal: Why this stage matters.
    topics: [sql-in-practice]       # lesson ids, from any folder
    checks:                         # "You're done when you can:" boxes you can tick
      - Write a join across three tables
    project: What to add to your project in this stage.
    resources:                      # free books, docs or courses
      - PostgreSQL tutorial: https://www.postgresql.org/docs/current/tutorial.html
    questions:                      # answer out loud, as an interviewer would ask
      - When does an index make a query slower overall?
```

Ticks are saved by the text of the check, so each check must be unique within a roadmap (`npm run content` reports duplicates). Changing a check's wording clears its tick.

How to write lessons that are easy to read: see [content/WRITING.md](content/WRITING.md). `npm run content` prints readability tips for paragraphs or sentences that run too long.

`npm run content` checks every file (unique ids, a correct answer in each quiz question, topic references that exist) and prints the file and problem if something is wrong. See `content/subjects/algorithms/topics/big-o.md` for a full example.

## Adding features (nothing is hard-coded)

- **A new screen or tab:** create `src/features/<name>/index.tsx` that default-exports a `Feature` (see `src/core/feature.ts`). It is loaded automatically: its routes are added and, if it has a `tab`, it appears in the tab bar. Set `enabled: false` to switch it off.
- **A new kind of subject** (e.g. `certification`): add its label in `src/core/config.ts` and use `kind: certification` in a `subject.yaml`.
- **A new section in topic files** (e.g. `## Common mistakes`): just write it. Every section is kept as Markdown in `topic.sections`. To turn it into structured data, add a parser to `SECTION_PARSERS` in `scripts/build-content.ts`.
- **A new field in a file header** (e.g. `difficulty: 3`): just write it. Every header field is available as `meta` on topics, subjects, roadmaps and exams.

## What is in the app

- **Today:** exam countdown, flashcards due, streak, weak spots, and your reading pace for each subject.
- **Library:** lessons with a Standard and a Beginner level, flashcards, a quiz and "explain it back" for each one.
- **Exams:** past papers with solutions, a French word glossary, and a timed mock exam mode.
- **Search:** lessons, flashcards, exam exercises and French exam words, accent-insensitive.
- **Settings:** your own exam dates, new cards per day, and a backup file for your progress.

Your progress is saved in the browser (`src/core/progress.ts`). Flashcards use FSRS spaced repetition (`src/core/srs.ts`).

## Still to do

- Tauri builds (.exe and .apk). They need a Windows or Android toolchain, so they are built on your own computer.
- More courses from the ISIMM repo: add them under `content/` as described above. Courses in the app now: Algorithms (big-O, searching, sorting, recursion; general notes, not from an ISIMM file), Probability, Databases, Language Theory, Java, UML design, Enterprise Systems (ERP), Network Services, System Modeling and Simulation, Business Management, Software Testing (ISTQB), Compilation (Flex, LL(1), Bison), Foundations of AI (logic, search, A*, minimax), Business Intelligence (warehouses, pandas, k-means, k-NN), Digital Business Transformation (Scrum, DevOps, SVN, Git), Multimedia Indexing (inverted index, TF-IDF, precision and recall), Web Development (HTML, CSS, JavaScript, PHP), Python for beginners (language), Computer Law (data protection in Tunisia), Data Warehouse Design (ETL, star and snowflake), Graphs and Optimization (linear programming, simplex, duality, graph basics, Dijkstra, spanning trees). Graph colouring and planarity are not in the source files, so they are not included.

## License

All rights reserved. See [LICENSE](LICENSE).
