---
id: git-essentials
title: Git essentials
lang: en
minutes: 35
tags: [git, commit, branch, merge, rebase, remote]
---

## Learn

### What Git is

Git is a **distributed** version control system. Linus Torvalds started it in 2005 to replace the proprietary BitKeeper in hosting the Linux kernel code, and it has hosted that development since.

A Git repository is like a small file system (a database). It records the versions of the project files at precise moments as **snapshots**.

At each commit, Git takes a snapshot of your working space and stores a reference to it. If a file did not change, Git does not store it again and keeps a link to the original. Most other systems store a list of file changes instead.

### The three sections

- **Git directory:** the metadata and the object database of the project.
- **Working directory:** a single checkout of one version of the project, taken from the database.
- **Staging area (index):** a simple file that says what will go into the next commit.

Standard flow:

1. You modify files in the working directory.
2. You **stage** the changed files, so their snapshots go to the staging area.
3. You **commit**, so the staged snapshots go into the Git directory.

<visual name="git-areas"></visual>

### The four states of a file

1. **Untracked** (non versionné): not managed by Git.
2. **Unmodified:** safely stored in its current version in the database.
3. **Modified:** changed since the last commit.
4. **Staged** (indexé): will be part of the next commit in its current version.

### The commit object

Each commit creates an object that contains a pointer to the snapshot of the staged content, metadata (author, message) and a pointer to the previous commit. Following these pointers gives the history.

### Basic commands

| Goal | Command |
| --- | --- |
| Create a repository | `git init` |
| Show file states | `git status` |
| Stage a new or changed file | `git add <file>` |
| Unstage a file | `git reset <file>` |
| Undo unstaged changes of a file | `git checkout -- <file>` |
| Stage a deletion | `git rm <file>` |
| Stop tracking but keep the file | `git rm --cached <file>` |
| Show unstaged changes | `git diff` |
| Show staged changes | `git diff --staged` |
| Commit the staged changes | `git commit` |
| Show the history | `git log` |

`git status` lists **Untracked files**, **Changes to be committed** (staged) and **Changes not staged for commit**.

### Branches

A branch is a **pointer to a commit**. By default there is one branch, called **master** in the course (many tools now call it main). **HEAD** is a special pointer to the branch you are working on.

- `git branch <name>` creates a branch.
- `git branch` lists local branches.
- `git branch -d <name>` deletes a branch.
- `git checkout <name>` switches branch and updates the index, the working directory and HEAD.

### Merge

`git merge <branch>` brings the changes of a branch into the current branch (HEAD).

- **Fast-forward:** if the commit of the other branch is a descendant of the current commit, Git just moves the current pointer forward. No new commit is needed.
- **Three-way merge:** otherwise Git uses three snapshots: the current commit, the commit of the other branch, and their most recent common ancestor. It creates a new snapshot and a **merge commit**.

### Conflicts

If the same part was changed on both sides the merge pauses and **no merge commit is created**. `git status` lists the files as "unmerged". Git puts conflict markers in those files. You edit them by hand, then run `git add <file>` to mark the conflict as resolved. When all conflicts are resolved, `git commit` creates the merge commit.

### Rebase

`git rebase <branch>` replays the commits of your current branch on top of the other branch. Git goes to the common ancestor and saves the changes each of your commits introduced. It then points your branch at the same commit as `<branch>` and re-applies the changes one by one. The result is a straight history instead of a merge commit.

### Remote repositories

Remote data (commits and snapshots) is fully copied into your local repository. For each remote branch Git keeps a read-only local branch `<remote>/<branch>` that shows where it is.

| Goal | Command |
| --- | --- |
| List remotes | `git remote` |
| Add a remote | `git remote add <name> <URL>` |
| Clone (remote is named origin) | `git clone <URL> [<directory>]` |
| Download remote changes | `git fetch <remote>` |
| Send local commits | `git push <remote> <branch>` |
| fetch + merge | `git pull <remote> <branch>` |
| fetch + rebase | `git pull --rebase <remote> <branch>` |

A push works only if the last commit of the remote branch has already been fetched and integrated into your local branch. If not, fetch and merge first.

GitHub is a web service for hosting and managing projects with Git, with a wiki and an issue (ticket) system.

## Learn (beginner)

### Three boxes

Imagine packing a parcel.

1. Your desk is the **working directory**. You change things on it freely.
2. The parcel box is the **staging area**. You choose what goes in the box with `git add`.
3. The sealed and stamped parcel in the post office archive is the **repository**. `git commit` seals it and stores it, with a label (the message).

Try it in the visual above: edit a file, add it, commit it.

### A photo album, not a list of edits

Each commit is a photo of the whole project. Git saves the photo and a link to the previous photo, so you can flip back through the album.

### Branches are sticky notes

A branch is a sticky note on one photo. When you commit, the note moves to the new photo. You can have many notes, one per idea, and HEAD tells you which note you are holding.

### Merge and rebase

- **Merge** ties two lines together with a knot (a merge commit).
- **Rebase** picks up your work and puts it down again at the end of the other line, so the line stays straight.

### Fetch, pull, push

- `fetch`: look at what is new on the server, without changing your work.
- `pull`: fetch and then merge.
- `push`: send your commits to the server.

### Check yourself

What does Git store at each commit?

<details><summary>Answer</summary>

A snapshot of the project, with a reference to the previous commit and metadata (author, message).

</details>

### In one sentence

Git stores snapshots of your project; you choose what to snapshot by staging, you commit to save it, and you branch, merge and push to work with others.

## Key points

- Git is distributed and stores snapshots, not lists of changes.
- Three sections: Git directory, working directory, staging area.
- Four states: untracked, unmodified, modified, staged.
- Flow: modify, `git add`, `git commit`.
- A branch is a pointer to a commit. HEAD points to the current branch.
- Merge: fast-forward or three-way. Conflict: resolve by hand, `git add`, `git commit`.
- Push only works if you already integrated the remote's last commit.

## Cards

Q: Who created Git, and when?
A: Linus Torvalds, in 2005, to host Linux kernel development after BitKeeper.

Q: What does Git store at each commit?
A: A snapshot of the project, with a reference to the previous commit and metadata (author, message).

Q: What are the three sections of a Git project?
A: The Git directory, the working directory and the staging area.

Q: What are the four states of a file?
A: Untracked, unmodified, modified, staged.

Q: What does git add do?
A: It stages the new or changed file so it goes into the next commit.

Q: Which command unstages a file?
A: git reset <file>.

Q: How do you undo unstaged changes of a file?
A: git checkout -- <file>.

Q: How do you stage the deletion of a file?
A: git rm <file>.

Q: What does git rm --cached do?
A: Stops tracking the file but keeps it in the working directory.

Q: What is a branch in Git?
A: A pointer to a commit. HEAD points to the current branch.

Q: What is a fast-forward merge?
A: The current branch pointer just moves forward because the other commit is its descendant. No merge commit.

Q: What happens when a merge conflict occurs?
A: The merge pauses and no commit is created. You fix the marked files, git add them, then git commit.

Q: What does git rebase do?
A: It replays the commits of the current branch on top of another branch, giving a straight history.

Q: When does git push succeed?
A: Only if the last remote commit has already been fetched and integrated into the local branch.

Q: What does git pull combine?
A: git fetch and git merge (or git fetch and git rebase with --rebase).

Q: What does git remote show?
A: The list of configured remote repositories.

## Quiz

### What does a Git commit object contain?
- [ ] Only the names of changed files
- [x] A pointer to a snapshot, metadata and a pointer to the previous commit
- [ ] A full copy of the file system
> This chain of pointers is the history.

### Which command shows the commit history?
- [ ] git diff
- [x] git log
- [ ] git show-branches
> git diff shows changes, git log shows the history.

### After resolving a conflict in a file you should...
- [ ] Delete the file
- [x] Run git add on it, then commit
- [ ] Run git revert
> git add marks the conflict as resolved.

### What happens in git merge if the other branch is a direct descendant?
- [ ] A conflict
- [ ] Both branches are deleted
- [x] A fast-forward
> Only the pointer moves.

### Which command undoes a staged change of a file?
- [ ] git checkout <file>
- [x] git reset <file>
- [ ] git status
> git reset unstages. git checkout -- discards unstaged edits.

## Practice

1. Write the commands to start tracking `notes.txt`, save it with the message "first notes", then see the history.
   <details><summary>Solution</summary>

   ```bash
   git init
   git add notes.txt
   git commit -m "first notes"
   git log
   ```

   `git status` before and after shows the file go from Untracked to Changes to be committed to clean.

   </details>

2. You are on master and want to try a risky idea without touching master. Give the commands, then bring the idea back when it works.
   <details><summary>Solution</summary>

   ```bash
   git branch idea
   git checkout idea
   # edit, git add, git commit ...
   git checkout master
   git merge idea
   git branch -d idea
   ```

   If master did not move meanwhile the merge is a fast-forward. Otherwise Git makes a three-way merge commit.

   </details>

3. `git push origin master` is refused. Why, and what do you do?
   <details><summary>Solution</summary>

   The remote branch contains a commit you do not have. Run `git fetch origin` then `git merge origin/master` (or `git pull origin master`), solve any conflicts, then push again.

   </details>
