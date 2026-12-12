---
id: js-tooling
title: JavaScript and TypeScript tooling
lang: en
minutes: 15
tags: [npm, vite, eslint, tooling]
prereqs: []
---

## Learn

A modern JavaScript project is more than code. A few tools install libraries, build the app, catch mistakes and format the code. You set them up once and they work for you on every save.

### The tools and their jobs

| Tool | Job |
| --- | --- |
| npm (or pnpm) | Installs packages and runs scripts |
| package.json | Lists dependencies and scripts |
| package-lock.json | Pins the exact versions, so every machine installs the same |
| tsc | Checks types (and can compile TypeScript) |
| Vite | Dev server with instant reload, and the production build |
| ESLint or oxlint | Finds likely bugs and bad patterns |
| Prettier | Formats code the same way for everyone |
| Vitest | Runs tests |

```mermaid
flowchart LR
  S[Save a file] --> V[Vite reloads the page]
  S --> L[Linter and tsc flag mistakes]
  P[Push] --> CI["CI: npm ci, lint, test, build"]
```

<p class="caption">The same checks run on every save and again in CI, with the versions from the lock file.</p>

### package.json

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "lint": "eslint .",
    "test": "vitest"
  },
  "dependencies": { "react": "^19.3.0" },
  "devDependencies": { "typescript": "~7.0.0", "vite": "^8.4.0" }
}
```

`dependencies` ship with the app. `devDependencies` are only for building and testing. `^19.3.0` allows 19.3.0 or any later 19.x version, which should have no breaking changes. `~7.0.0` is stricter and allows only 7.0.x fixes.

`npm install` adds packages and updates the lock file. `npm ci` installs exactly what the lock file says, which is what CI should use.

### Worked example: a new project

1. `npm create vite@latest budget -- --template react-ts`
2. `cd budget && npm install`
3. `npm run dev` opens the app with live reload.
4. In `tsconfig.json`, check that `"strict": true` is on.
5. Add a lint step and run `npm run lint` before each commit.
6. Commit `package-lock.json`. Never commit `node_modules`.

<details><summary>Check yourself: CI installs a different version of a library than your laptop. What should CI run, and what must be in Git?</summary>

`npm ci`, which installs exactly what `package-lock.json` says. That file must be committed.

</details>

### Common mistakes

- Deleting the lock file to "fix" an install. You lose the pinned versions.
- Installing build tools as normal dependencies.
- Ignoring linter warnings until there are hundreds.

In one sentence: npm installs and runs, the lock file pins versions, Vite builds, the linter and formatter keep code clean.

## Key points

- package.json lists dependencies and scripts; the lock file pins exact versions
- npm ci installs exactly the lock file, for CI
- Vite runs the dev server and builds for production
- Linters catch likely bugs; formatters end style debates
- Never commit node_modules; always commit the lock file

## Explain it back

Explain the difference between npm install and npm ci, and when to use each.

## Cards

Q: What is package-lock.json for?
A: It pins the exact version of every package so all machines install the same.

Q: dependencies versus devDependencies?
A: dependencies ship with the app; devDependencies are only for building and testing.

Q: What does ^19.3.0 allow?
A: 19.3.0 or any later 19.x version, but not 20.

Q: Which command should CI use to install?
A: npm ci

Q: Should node_modules be committed?
A: No. It is rebuilt from package.json and the lock file.

## Quiz

### What does a formatter such as Prettier do?
- [ ] Finds bugs
- [x] Rewrites code into one consistent style
- [ ] Installs packages

## Practice

1. Create a Vite React TypeScript project, add a script `check` that runs type checking and lint together, and run it.
   <details><summary>Solution</summary>Add `"check": "tsc -b && eslint ."` to scripts and run `npm run check`.</details>
