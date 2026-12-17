# Study Flow

Study Flow is a study app for university courses. Each course is a folder of Markdown files: short lessons that become flashcards and quizzes, past exam papers with solutions, and an exam date. Every morning the app shows what's left before the next exam and what to do today.

It started with my own CS courses at ISIMM, and those are the courses in the repo right now. The plan is for it to hold courses from most universities in Tunisia, shared by the students who take them. The app itself isn't tied to one school: put your own courses in `content/` and it works the same way (see [Using it for your own courses](#using-it-for-your-own-courses)).

It also covers what a degree usually doesn't: job paths such as back-end, security or game development, skill tracks such as Rust or TypeScript, and big goals like writing a compiler.

Try it at **[bluwry.github.io/study-flow](https://bluwry.github.io/study-flow/)**, which always runs the latest `main`. It works in the browser, installs like an app on a PC or an Android phone, and works offline once it's loaded.

<p align="center">
  <img src="docs/screenshots/today.png" alt="The Today screen: exam countdown, cards to review, a focus plan and the courses coming up" width="72%">
  <img src="docs/screenshots/phone.png" alt="The Today screen on a phone, dark theme" width="24%">
</p>

## The tabs

**Today** is where I start. It counts down to the next exam and has one "Up next" button: review the cards that are due, or read the next lesson of the course with the nearest exam. Under it are up to two more steps, like a quiz on a lesson I've read or one I keep forgetting, and a 25 minute timer that stays folded away until I want it. On the side each course shows a reading pace, like "about 1 lesson every 2 days", so I can see when I'm falling behind.

**Courses** has every course, grouped by year and then semester. The current year comes first, and older years stay there for revision. Each lesson has a regular version and a step-by-step version for starting from zero, then flashcards, a quiz, practice exercises with worked solutions and an "explain it back" box where I write the idea in my own words and check it against the key points.

**Exams** has past papers with worked solutions, sorted by exam date. Papers can stay in the language they were set in. Mine are French, with the solutions in English, and the French terms from every paper add up to a glossary. There's a timed mock mode for sitting one properly.

**Beyond class**, the last switch in Courses, is for learning outside the degree. It has three groups. Job paths (back-end, full stack, DevOps, AI engineer, security engineer, systems programmer, game developer) put the stages to job-ready in order, with rough hours, and end with what getting hired takes. Skill tracks cover one subject each: Python, TypeScript, C++, Rust, web security, AI agents, game development and coding interviews. Goals build one hard thing from start to finish, like a compiler, an operating system, a game or an AI product, and each ends with a final challenge. Every stage has a "you're done when you can" checklist, a piece to add to one project that grows through the whole path, free resources, and interview questions to answer out loud.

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

## Using it for your own courses

1. Delete or move the folders in `content/subjects/` and `content/exams/` that you don't need. The paths in `content/roadmaps/` aren't tied to any school, so you can keep them.
2. Add a folder per course with a `subject.yaml` (title, `semester`, `exam_date`, topic order) and one Markdown file per lesson. The formats are below.
3. Open `src/core/config.ts` and change the `groups` list to match your years. Right now it reads semesters like `L2 S1` for this year and `L1 S2` for last year. Today, Courses and Exams all group by that list.
4. Run `npm run content`. It tells you which file is wrong and why.

The exam dates in each `subject.yaml` are only defaults. You can change them in Settings without touching the files.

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
| `## Learn` | The regular lesson, in the outline described in `content/WRITING.md`. |
| `## Learn (beginner)` | The step-by-step version for a student starting from zero, also described there. |
| `## Key points` | Bullet list, used to check "explain it back" |
| `## Explain it back` | The prompt for explaining it in your own words |
| `## Cards` | `Q:` / `A:` pairs, or `term :: definition` lines |
| `## Quiz` | `### Question`, then `- [ ]` / `- [x]` options and an optional `> explanation` |
| `## Practice` | Exercises with the solution in `<details>` |

`content/subjects/algorithms/topics/big-o.md` uses all of them.

In this repo, courses, languages and paths are written in English, and French only appears in `content/exams/`. There the questions stay as they were on the paper, and each file lists its French terms under `## Terms` (`pire cas :: worst case`) for the glossary. If your exams are in English, leave `## Terms` out.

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

- A community tab where students can share courses and download the ones for their own university and year.
- Native builds with Tauri (an .exe and an .apk). They need a Windows or Android toolchain, so they get built on my own machine.
- More courses. The graphs course stops before colouring and planarity because they aren't in the source files I have.

## License

All rights reserved. The code and the lessons are here to read, not to reuse. See [LICENSE](LICENSE). The course files and past exams the lessons are based on belong to their authors and to the school that published them.
