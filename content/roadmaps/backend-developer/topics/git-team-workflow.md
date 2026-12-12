---
id: git-team-workflow
title: Git in a team
lang: en
minutes: 20
tags: [git, github, teamwork]
prereqs: [git-essentials]
---

## Learn

Alone, Git is a save button. In a team, it is how several people change the same code without breaking each other's work. Almost every company uses the same flow.

### The pull request flow

```mermaid
gitGraph
  commit id: "main"
  branch feature/cart-total
  checkout feature/cart-total
  commit id: "add total"
  commit id: "add tests"
  checkout main
  commit id: "teammate's fix"
  checkout feature/cart-total
  merge main
  checkout main
  merge feature/cart-total id: "PR merged"
```

1. Update main: `git switch main && git pull`.
2. Make a branch: `git switch -c feature/cart-total`.
3. Commit small steps with clear messages.
4. Push and open a pull request (PR) on GitHub.
5. CI runs the tests. A teammate reviews.
6. Fix what the review asks, then merge.

### Good commits

A commit should do one thing. The message says why, not only what.

```text
Fix total when a cart has a discount and free shipping

The discount was applied after shipping, so free shipping was lost
for carts just above 50 TND.
```

### Worked example: a merge conflict

You and a teammate both changed the same line of `cart.py`.

1. `git merge main` stops and marks the file:

```text
<<<<<<< HEAD
SHIPPING_LIMIT = 50
=======
SHIPPING_LIMIT = 60
>>>>>>> main
```

2. Decide what the line should be. Talk to your teammate if you are not sure.
3. Edit the file, remove the markers, then `git add cart.py` and `git commit`.
4. Run the tests before you push.

### Merge or rebase?

| | Merge | Rebase |
| --- | --- | --- |
| What it does | Joins two histories with a merge commit | Replays your commits on top of the latest main |
| History | Shows exactly what happened | Straight line, easier to read |
| Danger | None | Rewrites commits. Never rebase a branch others already use |

### Reviews

When you review, look for bugs, missing tests and unclear names, and ask questions instead of giving orders. When you are reviewed, keep PRs small. A 50-line PR gets a careful review, a 2,000-line PR gets "looks good".

<details><summary>Check yourself: your branch is shared with a teammate and is behind main. Should you rebase it and force-push?</summary>

No. Rebasing rewrites commits your teammate already has. Merge main into the branch instead, or agree with them first and push with `--force-with-lease`.

</details>

### Common mistakes

- Working on main directly.
- One giant commit called "update".
- `git push --force` on a shared branch. Use `--force-with-lease` on your own branch only.

In one sentence: branch, commit small steps, open a small pull request, let CI and a teammate check it, then merge.

## Key points

- Never work directly on main; use a branch per change
- A pull request gets tests and a review before merging
- Commit messages explain why
- Resolve conflicts by editing the marked lines, then add and commit
- Rebase only your own branches; never force-push shared ones

## Explain it back

Explain the steps from "I want to fix a bug" to "my fix is in main" in a team.

## Cards

Q: What is a pull request?
A: A request to merge your branch, where CI runs tests and teammates review the change.

Q: What do the <<<<<<< and >>>>>>> markers mean?
A: A merge conflict: two versions of the same lines that you must choose between.

Q: When must you not rebase?
A: On a branch that other people already pulled.

Q: What should a commit message explain?
A: Why the change was made, not only what changed.

Q: Why keep pull requests small?
A: Small changes get careful reviews and are easy to undo.

## Quiz

### Your teammate already pulled your branch. You want to clean up its history. What do you do?
- [ ] Rebase and force-push
- [x] Leave the history and add new commits
- [ ] Delete the branch on GitHub
> Rewriting shared history breaks your teammate's copy.

### Which commit message is best?
- [ ] update
- [ ] fixed stuff
- [x] Fix free shipping lost when a discount is applied

## Practice

1. In a test repository, make a conflict on purpose: change the same line on two branches, merge them and resolve it.
   <details><summary>Solution</summary>`git switch -c a`, edit line 1, commit. `git switch main`, edit line 1 differently, commit. `git merge a` stops with a conflict. Edit the file, remove the markers, `git add`, `git commit`.</details>
