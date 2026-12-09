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

How to write lessons that are easy to read: see [content/WRITING.md](content/WRITING.md). `npm run content` prints readability tips for paragraphs or sentences that run too long.

`npm run content` checks every file (unique ids, a correct answer in each quiz question, topic references that exist) and prints the file and problem if something is wrong. See `content/subjects/algorithms/topics/big-o.md` for a full example.

## Adding features (nothing is hard-coded)

- **A new screen or tab:** create `src/features/<name>/index.tsx` that default-exports a `Feature` (see `src/core/feature.ts`). It is loaded automatically: its routes are added and, if it has a `tab`, it appears in the tab bar. Set `enabled: false` to switch it off.
- **A new kind of subject** (e.g. `certification`): add its label in `src/core/config.ts` and use `kind: certification` in a `subject.yaml`.
- **A new section in topic files** (e.g. `## Common mistakes`): just write it. Every section is kept as Markdown in `topic.sections`. To turn it into structured data, add a parser to `SECTION_PARSERS` in `scripts/build-content.ts`.
- **A new field in a file header** (e.g. `difficulty: 3`): just write it. Every header field is available as `meta` on topics, subjects, roadmaps and exams.

## Plan

1. **M0 Setup** (this): app shell, content pipeline, installable and offline
2. **M1 Read**: Markdown lessons with code highlighting and diagrams
3. **M2 Remember**: flashcards with FSRS spaced repetition, Today screen, local progress
4. **M3 Practice**: quizzes, explain it back, topic states, search
5. **M4 Exams**: exam packs, countdown, cram plan, mock exams, weak spots
6. **M5 Roadmaps and install**: roadmap screen, French exam glossary, Tauri builds (.exe and .apk)
