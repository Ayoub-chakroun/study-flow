# Study Flow

I built Study Flow for my own CS courses at ISIMM. It holds each course as short lessons, turns every lesson into flashcards and a quiz, keeps past exam papers next to the course they belong to, and shows me each morning what's left before the next exam.

It also has longer paths for things the degree doesn't cover, like back-end work, Rust or writing a compiler.

It runs in the browser, installs like an app on a PC or an Android phone, and works offline once it's loaded. The latest version of `main` is online at **[ayoub-chakroun.github.io/study-flow](https://ayoub-chakroun.github.io/study-flow/)**.

<p align="center">
  <img src="docs/screenshots/today.png" alt="The Today screen: exam countdown, cards to review, a focus plan and the courses coming up" width="72%">
  <img src="docs/screenshots/phone.png" alt="The Today screen on a phone, dark theme" width="24%">
</p>

## The tabs

**Today** is where I start. It counts down to the next exam and shows how many flashcards are due. If I've picked a course to focus on, it gives up to three small steps for it (review its cards, read the next lesson, quiz myself on one I've read) and a 25 minute timer. On the side it lists weak spots from quizzes that went badly, and a reading pace for each course, like "about 1 lesson every 2 days", so I can see when I'm falling behind.

**Courses** has every uni course, grouped by year and then semester. This year (L2) comes first, and last year's L1 courses stay there for revision. Each lesson has a short version and a slower beginner version, then flashcards, a quiz and an "explain it back" box where I write the idea in my own words and check it against the key points.

**Exams** has past papers with worked solutions, sorted by exam date. The papers stay in French like the real ones, the solutions are in English, and the French terms from every paper add up to a glossary. There's a timed mock mode for sitting one properly.

**Paths** is for learning outside the degree. Some paths cover a language or a job (Python, TypeScript, C++, Rust, back-end, full stack, DevOps, AI agents, game development). Others build one thing from start to finish: a compiler, an operating system, a game, a commercial website, an AI product. Every stage has a "you're done when you can" checklist, a piece to add to one project that grows through the whole path, free resources, and interview questions to answer out loud.

**Search** looks through lessons, flashcards, exam exercises and the French glossary, and ignores accents, so `systeme` finds `système`.

Settings has exam dates, new cards per day, a progress backup file, the app language (English or French), font and text size, and five themes: light, dark, match my phone, Mono Ice (black and ice blue) and Cahier (a French school notebook).

<p align="center">
  <img src="docs/screenshots/courses-dark.png" alt="The Courses screen in the dark theme, with this year's courses grouped by semester" width="80%">
</p>

## Running it

You need [Node.js](https://nodejs.org). The deploy uses version 22.

On Windows the easy way is to double-click `Start Study Flow.bat`. The first time, it installs what the app needs, then it opens the app in your browser. Keep the black window open while you study and close it to stop.

From a terminal:

```bash
npm install
npm run dev        # checks the content, then serves the app on http://localhost:5173
npm run build      # production build in dist/
npm run content    # only check and pack the content files
npm run lint
```

To try it on a phone, run `npm run dev -- --host` and open the Network address it prints, on the same Wi-Fi.

Every push to `main` builds the app and publishes it to GitHub Pages (`.github/workflows/deploy.yml`). Progress is saved in the browser, so the online version and a local copy each keep their own. The backup file in Settings moves it from one to the other.

## How it's put together

All the study material is plain Markdown and YAML under `content/`. The app is React and TypeScript on Vite, and no course is hard-coded: a build script reads `content/`, checks it and packs it into the JSON the app loads.

```
content/
  subjects/<course>/subject.yaml       a course or language: title, semester, exam date, topic order
  subjects/<course>/topics/<id>.md     one lesson per file
  exams/<course>/<id>.md               past papers and revision sheets
  roadmaps/<path>/roadmap.yaml         stages, checklists, the running project
  roadmaps/<path>/topics/<id>.md
  WRITING.md                           how to write a lesson that's easy to read

scripts/build-content.ts               reads content/, validates it, writes the JSON
src/core/                              progress, spaced repetition, prefs, config, shared pieces
src/features/<name>/                   one folder per screen: today, library, exams, paths, search, quiz, review, settings
src/visuals/                           small interactive widgets used inside lessons
```

Flashcards are scheduled with FSRS (`src/core/srs.ts`, built on `ts-fsrs`). Lessons can use LaTeX through KaTeX, Mermaid diagrams, and the widgets in `src/visuals/`, such as a step-by-step Dijkstra, an LL(1) parser, a subnet calculator or a k-means run.

### Writing a lesson

A lesson file has a YAML header and a few sections. Only `## Learn` is required.

| Section | What goes in it |
| --- | --- |
| `## Learn` | The lesson itself. `## Learn (beginner)` adds the slower version. |
| `## Key points` | Bullet list, used to check "explain it back" |
| `## Explain it back` | The prompt for explaining it in your own words |
| `## Cards` | `Q:` / `A:` pairs, or `term :: definition` lines |
| `## Quiz` | `### Question`, then `- [ ]` / `- [x]` options and an optional `> explanation` |
| `## Practice` | Exercises with the solution in `<details>` |

`content/subjects/algorithms/topics/big-o.md` uses all of them.

Courses, languages and paths are written in English. French only appears in `content/exams/`, where questions stay as they were on the paper and each file lists its French terms under `## Terms` (`pire cas :: worst case`).

`npm run content` stops with the file and the reason when something is wrong: a duplicate id, a quiz question with no correct answer, a lesson that points at a topic that doesn't exist, two identical checks in one roadmap. It also points out paragraphs and sentences that run long.

### A roadmap stage

Only `title` is required.

```yaml
summary: What the path is and why it matters.
outcome: what you can do at the end.
capstone: One project that grows through every stage.
stages:
  - title: Data and SQL
    hours: 20
    goal: Why this stage matters.
    topics: [sql-in-practice]          # lesson ids, from any folder
    checks:
      - Write a join across three tables
    project: What to add to the project in this stage.
    resources:
      - PostgreSQL tutorial: https://www.postgresql.org/docs/current/tutorial.html
    questions:
      - When does an index make a query slower overall?
```

Ticks are saved by the text of the check, so rewording a check clears its tick.

### Adding to the app

A new screen is a folder: add `src/features/<name>/index.tsx` that default-exports a `Feature` (see `src/core/feature.ts`). Its routes get picked up on their own, and if it has a `tab` it shows in the tab bar.

A new kind of subject, say `certification`, needs a label in `src/core/config.ts` and `kind: certification` in its `subject.yaml`. The year and semester groups are a list in the same file, so adding a third year there shows up in Today, Courses and Exams at once.

New sections and header fields in lesson files need no code. Every section ends up in `topic.sections` and every header field in `meta`. If a section should become real data instead of Markdown, add a parser to `SECTION_PARSERS` in `scripts/build-content.ts`.

## Not done yet

- Native builds with Tauri (an .exe and an .apk). They need a Windows or Android toolchain, so they get built on my own machine.
- More of the ISIMM courses. Graph colouring and planarity aren't in the source files I have, so the graphs course stops before them.

## License

All rights reserved. The code and the lessons are here to read, not to reuse. See [LICENSE](LICENSE). The course files and past exams the lessons are based on belong to their authors and to ISIMM.
