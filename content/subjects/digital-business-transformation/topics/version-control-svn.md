---
id: version-control-svn
title: Version control and SVN
lang: en
minutes: 25
tags: [version-control, svn, centralised, distributed]
---

## Learn

### What a version control system is

A **version control system** (VCS, in French SGV) manages the history of changes to a set of documents. Typically that is source code, but it can also be documentation, a website or configuration files.

Basic functions:

- keep a history of changes;
- let several people work together (locks, conflict handling);
- allow parallel changes (branches);
- guarantee security (integrity, availability, confidentiality).

### Basic concepts

- **Repository (dépôt):** the storage space that keeps the history of changes.
- **Revision:** each state of the data has a unique identifier. By abuse of language it is also called a **commit**. A project has a sequence of revisions ordered in time.
- **Branch:** a line of development that diverges from the current one and continues independently. Reasons: fix a problem on an old version, develop several ideas in parallel, keep your own version, merge later.
- **Tag:** a symbolic mark on a revision. It defines project versions and can name branches.

### Working together

There is **no lock** on the sources and everyone has their own copy. The VCS handles conflicts: first integrate the changes of others, then merge automatically. When two changes touch the same part, a **conflict** is detected and you resolve it by hand. A commit is blocked until the conflict is resolved.

Other functions:

- view the history in several ways;
- run scripts before or after a commit, such as validation tests or an e-mail after a commit;
- annotate the code with each person's contributions;
- import and export to other systems.

### Three working models

| Model | Idea | Examples |
| --- | --- | --- |
| Local | Works on the local file system, no network | SCCS, RCS |
| Client/server (centralised) | One server holds the repository | CVS, Subversion |
| Distributed | Many copies of the repository, local branches | BitKeeper, Mercurial, Git, Bazaar |

### Centralised model

The repository sits in one shared place (file system or network, over rsh/ssh or a dedicated protocol). Several working copies run in parallel and are merged. You need a connection to the repository to commit.

Advantages: proven technology, widely available.

Disadvantages: no exchange between repositories or between local copies, no offline work, slow updates on big projects, and if the server fails everything stops.

### Decentralised (distributed) model

The aims are to work offline, not depend on one central repository (failure, speed), and exchange files with only some developers. Each developer owns a **full repository** and working copy with private branches. **push** and **pull** synchronise with other repositories. Merging is simpler because merge history is kept.

Risk: a distributed system can become anarchic, with no "main" branch and everyone resolving conflicts in their own way. So a management policy is needed: define a reference branch and its owner, name shared branches with a convention, and encourage everyone to merge their work.

### Choosing a system

Criteria: durability (leading versus emerging systems), graphical interfaces, portability across operating systems, security and abundant documentation. SVN and Git are both open source, multi-OS, widespread and secure (ssh, https).

### Subversion (SVN)

SVN is one of the most used VCS and it is **centralised**. Windows users often use **TortoiseSVN**, which plugs into the file explorer. It is offered in forges and integrated in IDEs such as Eclipse.

SVN works on **text files** (.txt, .java, .c) and not on binary files such as Word documents. Developers should not change the same part of the same file. SVN merges two changes if they touch different parts of a file, otherwise it detects a conflict that the developers settle together.

### The SVN directory structure

- **trunk:** stable code for users. It is the main branch.
- **branches:** code for new versions while features are tested and developed. When a branch is created no file is moved.
- **tags:** a frozen version of the trunk files. The trunk moves on, but a tag never changes, so **never modify files in tags**.

Example: the trunk holds stable versions v1, v2, v3. A branch is created to fix a bug (v1a) and merged back into the trunk when fixed. A tag keeps version v1, useful if a function that worked in v1 breaks in v2.

### SVN servers and clients

- **svnserve:** a light server with its own TCP/IP protocol, for small installations. Default port **3690**.
- **Apache HTTP server** with the WebDAV module: access over HTTP, secured by SSL, traces client connections. SSH is more constraining and less secure here because it creates full users on the server.
- **VisualSVN Server** on Windows: packages Apache and Subversion with a graphical admin console for rights.

Clients can use the native protocol (port 3690) or HTTP (needs WebDAV). Both can be secured with an SSH tunnel or HTTPS, recommended on a public network. Clients exist as standalone programs and as IDE plugins.

## Learn (beginner)

### The shared notebook

Imagine a group writing a report. Without a system, people e-mail files named report_final, report_final2, report_REALfinal. Nobody knows which is the latest. A version control system is a shared notebook that remembers every change, who made it and why.

### Two ways to share it

- **Centralised (SVN):** one master notebook at the school office. To write you must go there. If the office is closed, nobody can work.
- **Distributed (Git):** everyone has a full photocopy of the notebook at home. You write at home, and later you exchange pages with friends (push and pull).

### Trunk, branches and tags in a garden

- The **trunk** is the main tree: the version people use.
- A **branch** is a side limb where you try something new. If it works, you graft it back on the trunk.
- A **tag** is a photograph of the tree on one day. You never repaint a photograph.

### Conflicts

If two people change the same line, the system does not guess. It says "conflict" and you two decide which line to keep.

### Check yourself

What is a branch used for?

<details><summary>Answer</summary>

To fix an old version, to develop ideas in parallel or to keep your own version, then merge later.

</details>

### In one sentence

A version control system keeps the history of a project, lets many people work in parallel with branches, and warns you when changes collide.

## Key points

- VCS: history, teamwork, parallel work (branches), security.
- Models: local, centralised (SVN, CVS), distributed (Git).
- Centralised: needs the server, no offline work, single point of failure.
- Distributed: a full repository per developer, push/pull, needs a management policy.
- SVN: text files, trunk (stable), branches (new work), tags (frozen, never edit).
- svnserve default port 3690. TortoiseSVN is the Windows GUI.

## Cards

Q: What is a revision (commit)?
A: A state of the data with a unique identifier. Revisions form an ordered sequence in time.

Q: What is a branch used for?
A: To fix an old version, to develop ideas in parallel or to keep your own version, then merge later.

Q: What is a tag?
A: A symbolic mark on a revision, used to name project versions.

Q: Name one local, one centralised and one distributed VCS.
A: RCS (local), Subversion (centralised), Git (distributed).

Q: Name two disadvantages of the centralised model.
A: No offline work and the server is a single point of failure (also slow updates on big projects).

Q: Why does a distributed model need a management policy?
A: Without a reference branch and naming rules, the project can become anarchic.

Q: In SVN, what does the trunk contain?
A: The stable code for users, the main branch.

Q: In SVN, can you edit files in tags?
A: No. A tag is a frozen version and must not be modified.

Q: Which kind of files does SVN work with?
A: Text and source files (.txt, .java, .c), not Word documents.

Q: What is the default port of the native SVN protocol?
A: 3690.

Q: What is TortoiseSVN?
A: The graphical SVN client for Windows, integrated in the file explorer.

Q: What is svnserve?
A: A light SVN server with its own TCP/IP protocol, for small installations.

## Quiz

### SVN works mainly with...
- [ ] Word files
- [ ] PDF files
- [x] Text and source code files
- [ ] Images
> Binary documents cannot be merged line by line.

### What does the trunk contain in SVN?
- [ ] Frozen versions
- [x] The stable code for users
- [ ] Unit tests only
> Frozen versions are in tags.

### Default port of the native SVN protocol?
- [ ] 22
- [ ] 80
- [x] 3690
- [ ] 443
> 22 is SSH, 80 HTTP, 443 HTTPS.

### Which is a disadvantage of the centralised model?
- [ ] History is lost
- [x] No offline work
- [ ] No branches
> You need the server to commit.

## Practice

1. Two developers change the same line of a file in SVN. Describe what happens.
   <details><summary>Solution</summary>

   The second developer to update or commit gets a **conflict**: SVN cannot merge two changes on the same part. The commit is blocked until the developers talk, decide which version to keep, resolve the conflict by hand and commit again.

   </details>

2. A bug appears in version 1 of an app while version 2 is in development. How do you use trunk, branches and tags?
   <details><summary>Solution</summary>

   The tag for v1 keeps the exact released code and is never edited. Create a branch (for example v1a) to fix the bug, test it, then merge the fix back into the trunk. Version 2 work stays separate in its own branch until it is stable.

   </details>
