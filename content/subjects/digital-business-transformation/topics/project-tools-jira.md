---
id: project-tools-jira
title: Project tools (Jira and Quire)
lang: en
minutes: 15
tags: [jira, quire, tickets, jql]
---

## Learn

### Jira

**Jira** is an issue ("ticket") tracking tool made by Atlassian. It can be a bug tracker, a help desk and a project management tool for agile teams. Its main strength is flexibility: administrators can customise almost everything. Jira Software is aimed at agile, iterative, client-centred ways of working. The name comes from "Gojira", the Japanese name of Godzilla.

A **project** is a container that groups tasks. You create one from Projects, then Create project, and choose a type such as "Scrum software development". You give it a name and a **key** (a short abbreviation) and name a project lead.

### Tickets

A ticket is not only a problem. It can track almost anything. The four standard types:

- **Story:** a user story, for example a feature to build.
- **Task:** work to be done.
- **Bug:** a problem to fix.
- **Epic:** a large amount of work that takes a while.

To create one click **Create**. Choose the project, the issue type and the reporter. Write a short summary and a detailed description. Be precise: do not assume the reader knows the context. You can add labels, attachments, a priority, a sprint and an assignee.

### Working with tickets

- **Link** tickets: blocked by, duplicate of, relates to.
- **Clone** a ticket to repeat a task or track it in several projects.
- **Move** a ticket to change its project or type.
- Create **sub-tasks**, track **time**, watch, comment and share tickets, and receive notifications.
- A **workflow** gives statuses such as To Do, In Progress, Done (sometimes Reopened). The status tells the team where the work is.

### Searching with JQL

**JQL** (Jira Query Language) searches tickets with conditions on fields such as assignee, priority, project, sprint, status and type.

```
assignee = "joebloggs"
assignee = "joebloggs" OR project = "Using JQL"
assignee != "joebloggs" AND project = "Using JQL"
assignee = NULL
```

You can save searches as filters, subscribe to them, build reports, export data and show results on a **dashboard** that you can customise and share.

### Quire (TP1)

Quire is a task tool built around nested tasks. Steps in the TP:

1. Create a project (the "+" icon at top right).
2. Add tasks with `t` or "+", press Enter for the next one, Tab to make a sub-task, Esc to stop.
3. Add a due date, assign people (they get an e-mail invitation) and add colour **tags** such as Sponsor, Location, Advertising. You can filter by tag.
4. Quick add: `<date>` for a due date, `@name` to assign, `#tag` to tag, for example `Bring list of goodies <Friday> @David #Advertising`.
5. Open the details panel for a description, attachments and comments (Markdown is supported).
6. Drag and drop to organise. Useful keys: Enter (new task), F2 (rename), arrows (move), Space (details), Ctrl + arrows (move or change level), Ctrl + M (assign to yourself).

## Learn (beginner)

### A to-do wall

Picture a wall with sticky notes. Each note is a **ticket**. You colour them by type: story, task, bug, epic. You move a note from the To Do column to In Progress and then Done. Jira is that wall on a screen, and anyone on the team can see it.

### Search like a sentence

JQL reads almost like English. `assignee = "ali" AND status = "In Progress"` means "show me what Ali is working on right now".

### Quire

Quire is the same idea with a tree: a task can contain sub-tasks, and you can type fast with `@` for a person and `#` for a tag.

### Check yourself

Name the four standard Jira ticket types.

<details><summary>Answer</summary>

Story, Task, Bug, Epic.

</details>

### In one sentence

Jira and Quire track who does what and in which state, so an agile team can see the sprint at a glance.

## Key points

- Jira ticket types: Story, Task, Bug, Epic.
- A project has a name and a key.
- Workflow statuses show progress (To Do, In Progress, Done).
- JQL: conditions on fields combined with AND, OR, !=, NULL.
- Quire quick add: `<date>`, `@person`, `#tag`.

## Cards

Q: What is Jira?
A: An Atlassian issue-tracking and project management tool, used a lot by agile teams.

Q: Name the four standard Jira ticket types.
A: Story, Task, Bug, Epic.

Q: What is an epic?
A: A large amount of work that takes a while to complete.

Q: What is JQL?
A: Jira Query Language, used to search tickets with conditions on fields.

Q: What does a workflow define in Jira?
A: The statuses a ticket goes through, such as To Do, In Progress and Done.

Q: What does Move do to a ticket?
A: It changes the ticket's project or its type.

Q: In Quire, what do @ and # do when adding a task?
A: @ assigns the task to a person and # adds a tag.

Q: In Quire, how do you turn a task into a sub-task?
A: Press Tab.

## Quiz

### Which is NOT a standard Jira ticket type?
- [ ] Story
- [ ] Bug
- [x] Sprint
- [ ] Epic
> A sprint is a time box, not a ticket type.

### Which JQL finds unassigned tickets?
- [ ] assignee = unassigned
- [x] assignee = NULL
- [ ] assignee != NULL
> NULL means no value.

### What does JQL stand for?
- [ ] Java Query Language
- [x] Jira Query Language
- [ ] Join Query Layer
> It searches tickets with conditions on fields.

### What does a workflow define in Jira?
- [ ] The users of a project
- [x] The statuses a ticket goes through
- [ ] The colour of the board
> Such as To Do, In Progress and Done.

## Practice

1. Write a JQL query for tickets in project "Study" assigned to "sara" that are not Done.
   <details><summary>Solution</summary>

   ```
   project = "Study" AND assignee = "sara" AND status != "Done"
   ```

   </details>
