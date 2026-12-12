---
id: ci-cd-github-actions
title: CI/CD with GitHub Actions
lang: en
minutes: 20
tags: [ci, cd, github-actions, devops]
prereqs: [git-team-workflow]
---

## Learn

**Continuous integration (CI)** means every change is built and tested automatically, as soon as it is pushed. **Continuous delivery or deployment (CD)** means a change that passes goes to production with no manual steps. Together they make releases small, frequent and boring, which is what you want.

### The pipeline

```mermaid
flowchart LR
  P[Push or pull request] --> L[Lint and type check]
  L --> T[Tests]
  T --> B[Build image]
  B --> D{On main?}
  D -- yes --> X[Deploy]
  D -- no --> R[Report on the PR]
```

### A workflow file

GitHub Actions reads YAML files in `.github/workflows/`.

```yaml
name: ci
on:
  pull_request:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:17
        env: { POSTGRES_PASSWORD: test }
        ports: ["5432:5432"]
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-java@v4
        with: { distribution: temurin, java-version: '21', cache: maven }
      - run: ./mvnw -B verify

  deploy:
    needs: test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: ./deploy.sh
        env:
          DEPLOY_KEY: ${{ secrets.DEPLOY_KEY }}
```

| Word | Meaning |
| --- | --- |
| Workflow | One YAML file, run on events |
| `on` | The events: push, pull_request, a schedule |
| Job | A group of steps on one fresh machine. Jobs run in parallel unless `needs` orders them |
| Step | One command (`run`) or a ready-made action (`uses`) |
| Secret | A value stored in the repository settings, hidden from logs |

### Worked example: make main always deployable

1. In the repository settings, protect `main`: changes only through pull requests, and the `test` job must pass.
2. Every PR runs lint and tests. A red check blocks the merge.
3. Merging to main runs `deploy`, which builds an image tagged with the commit id and starts it.
4. If the release is bad, redeploy the previous tag. One command, no panic.

<details><summary>Check yourself: tests pass on a pull request, but nothing deploys after the merge. In the workflow above, what decides whether deploy runs?</summary>

`needs: test` makes it wait for the test job, and `if: github.ref == 'refs/heads/main'` limits it to runs on main. Check that the merge started a run on main and that its test job passed.

</details>

### Common mistakes

- Printing secrets in logs with `echo`. GitHub hides known secrets, but not ones you transform.
- Pipelines that take 30 minutes. Cache dependencies and run jobs in parallel.
- Deploying from your laptop "just this once". Then nobody knows what is running.

In one sentence: every push is tested by itself, and every passing change on main is deployed by itself.

## Key points

- CI tests every change automatically
- CD deploys passing changes with no manual steps
- Workflows live in .github/workflows and run on events
- Jobs run on fresh machines; needs orders them
- Secrets live in repository settings, never in the YAML
- Protect main so failing checks block merges

## Explain it back

Explain what happens from opening a pull request to the change running in production, in a project with CI/CD.

## Cards

Q: What is continuous integration?
A: Building and testing every change automatically when it is pushed.

Q: In GitHub Actions, what does `needs: test` do?
A: Makes the job wait until the test job has passed.

Q: Where do you keep a deploy key for a workflow?
A: In the repository's secrets, used as ${{ secrets.NAME }}.

Q: Why tag images with the commit id?
A: You know exactly what code runs, and you can redeploy an older tag to roll back.

Q: What does branch protection on main do?
A: Blocks merges until required checks pass and changes come through pull requests.

## Quiz

### Where does GitHub look for workflow files?
- [ ] In the root of the repository
- [x] In .github/workflows/
- [ ] In the repository settings

### A deploy job should run only after tests pass and only on main. What do you need?
- [x] `needs: test` and an `if` on the branch
- [ ] Two separate repositories
- [ ] A secret called main

## Practice

1. Write a workflow that runs `npm ci` and `npm test` on every pull request.
   <details><summary>Solution</summary>`on: pull_request`, one job on `ubuntu-latest` with steps `actions/checkout@v4`, `actions/setup-node@v4` with `node-version: 22` and `cache: npm`, then `run: npm ci` and `run: npm test`.</details>
