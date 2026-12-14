---
id: use-case-diagram
title: Use case diagrams
lang: en
minutes: 25
tags: [uml, use-case, analysis]
sources:
  - title: Conception des SI, chapitre 2 (diagramme des cas d'utilisation)
    url: https://drive.google.com/file/d/1O435kxq7leqrsIfmgHX6t3FMqZozCoEb/view
  - title: TD 1 Use case, correction
    url: https://drive.google.com/file/d/1QsznQkvAjS1tfeUbg1qnXiq1ffsY1SIU/view
---

## Learn

The **use case diagram** is the first step of UML analysis. It models what users need from the system. It is a very abstract, functional view of the system, and a user view, not a technical one.

### The three elements

- **Actors**: users outside the system. An actor can be a person, a piece of hardware (sensor, ATM) or another system.
- **The system**: a frame (the boundary). Actors are outside the frame, use cases are inside.
- **Use cases**: functions of the system that the outside world can see. Written as an ellipse with a verb in the infinitive, such as "Withdraw cash".

### Actors

- An actor is always **outside** the system. Defining the actors also defines the boundary of the system.
- Think in **roles**, not people. Ahmed the station attendant who fills his own car is playing the role "customer".
- The **primary** actor starts the use case. The **secondary** actor is called on by the system (a bank network, a printer).
- One person may play several roles, and one role may be played by several people.

### Relations

| Relation | Meaning | Notation |
| --- | --- | --- |
| Association | an actor can trigger a use case | a plain line (a `*` means several times) |
| Include | X always needs Y. It is mandatory | dashed arrow X to Y, `<<include>>` |
| Extend | Y may add behaviour to X. It is optional, often under a condition | dashed arrow from the extending case to the extended case, `<<extend>>` |
| Generalisation | X is a special case of Y and inherits its links | solid arrow with a triangle head |

### Example

<figure class="fig">
<svg viewBox="0 0 340 326" role="img" aria-label="Use cases of a cash machine">
<rect class="f-box" x="74" y="2" width="198" height="320" rx="6"/>
<text class="f-s f-b f-l" x="84" y="24.9">ATM</text>
<ellipse class="f-a" cx="173" cy="60" rx="88" ry="23"/>
<text class="f-m" x="173" y="64.9">Print receipt</text>
<ellipse class="f-a" cx="173" cy="136" rx="88" ry="23"/>
<text class="f-m" x="173" y="140.9">Withdraw cash</text>
<ellipse class="f-a" cx="173" cy="212" rx="88" ry="23"/>
<text class="f-m" x="173" y="216.9">Authenticate</text>
<ellipse class="f-a" cx="173" cy="288" rx="88" ry="23"/>
<text class="f-m" x="173" y="292.9">Check balance</text>
<path class="f-line f-dash" d="M173,84 L173.0,104.0"/>
<polygon class="f-head" points="173.0,112.0 167.0,101.0 179.0,101.0"/>
<text class="f-xs f-l" x="181" y="102.5">«extend»</text>
<path class="f-line f-dash" d="M173,160 L173.0,180.0"/>
<polygon class="f-head" points="173.0,188.0 167.0,177.0 179.0,177.0"/>
<text class="f-xs f-l" x="181" y="178.6">«include»</text>
<path class="f-line f-dash" d="M173,264 L173.0,244.0"/>
<polygon class="f-head" points="173.0,236.0 179.0,247.0 167.0,247.0"/>
<text class="f-xs f-l" x="181" y="254.6">«include»</text>
<circle class="f-ring" cx="39" cy="193" r="7"/>
<path class="f-rule" d="M39,200 V218 M27,207 H51 M29,232 L39,218 L49,232"/>
<text class="f-s" x="39" y="250.9">Customer</text>
<path class="f-line" d="M51,204 L89,146 M51,212 L89,280"/>
<circle class="f-ring" cx="306" cy="103" r="7"/>
<path class="f-rule" d="M306,110 V128 M294,117 H318 M296,142 L306,128 L316,142"/>
<text class="f-s" x="306" y="160.9">Bank</text>
<text class="f-s" x="306" y="177.9">network</text>
<path class="f-line" d="M294,118 L259,138"/>
</svg>
</figure>

<p class="caption">Mermaid has no real UML use case shape, so ellipses are drawn as rounded boxes. Authentication is included by both cases. Printing a receipt is an optional extension.</p>

### Multiplicities and direction (chapter 2)

- A multiplicity **on the use case end** (for example `1..n` near "Transférer des fonds") means one actor takes part in several such use cases: in parallel, one at a time, or at different moments.
- A multiplicity **on the actor end** (for example `2..n` near Joueur for "Jouer aux cartes") means several actors of that kind are needed for one use case.
- An arrow on the actor–use case line shows who starts the interaction. No arrow means both directions.
- Never link two use cases with a plain line or draw a time order between them. Plain lines are only for actor–use case interactions.

### Textual description

The diagram is short on purpose. Details go in a text description of each use case:

- title and summary;
- actors;
- preconditions (checked before it starts);
- nominal sequence, as numbered steps;
- alternative sequences ("a. If ... then ...");
- postconditions (true after it ends).

### Advice

- No more than 6 to 8 use cases per diagram.
- Use relations only when needed.
- It is not an inventory of all functions. Keep the main ones.

### Common mistakes

- Making a part of the system (a button, a gun) an actor.
- Reversing the arrow direction of include and extend.

## Learn (beginner)

### A picture of "who does what"

Imagine you explain a cash machine to a friend who has never seen one. You would say who uses it and what they can do. That is the use case diagram. No code, no screens.

### Actor: whoever stands outside

Draw a frame around the system. Anyone or anything outside the frame that talks to it is an actor. The customer is outside. The bank network is outside. The buttons on the machine are inside, so they are not actors.

Ask "what role?" instead of "which person?". If Ahmed works at a petrol station and also buys petrol for his car, he is a customer in that moment. It is the same person but a different role.

### Use case: something useful

A use case is a goal the actor can reach, like "Withdraw cash". Name it with a verb. If it is not a complete, useful goal, it is probably only a step.

### Include and extend with one picture

- **Include** is like "you cannot enter the cinema without a ticket". Every time you do X, you also do Y.
- **Extend** is like "you may add popcorn". It is a bonus that happens only sometimes.

A way to remember the arrows: for include, the arrow goes **to** the thing that is needed. For extend, it goes **to** the case being extended.

### Writing a scenario

Number the steps of the normal path.

1. The customer inserts the card.
2. The system asks for the code.
3. The customer types the code.
4. The system shows the menu.

Then list the exceptions, such as "wrong code three times: the card is kept".

### Mistakes students make

- Drawing too many use cases, so the diagram becomes unreadable.
- Putting technical steps like "save in database" as use cases.

### Check yourself

What is a use case?

<details><summary>Answer</summary>

A function of the system that is visible from outside, named with a verb.

</details>

### In one sentence

A use case diagram shows who uses the system and the main goals they can reach, without saying how.

## Key points

- Use case diagram: actors, system boundary, use cases.
- An actor is outside the system and is defined by a role.
- Primary actor starts the case. Secondary actor is used by it.
- Include is mandatory. Extend is optional. Generalisation is "is a special case of".
- Details go in a textual description with a nominal scenario and variants.
- Keep diagrams small: 6 to 8 use cases.

## Cards

Q: What is an actor?
A: An external user of the system: a person, a device or another system, defined by a role.

Q: What is a use case?
A: A function of the system that is visible from outside, named with a verb.

Q: Primary versus secondary actor?
A: The primary actor starts the use case. The secondary actor is called by the system.

Q: Include relation?
A: X always needs Y. It is mandatory and written `<<include>>`.

Q: Extend relation?
A: Y optionally adds behaviour to X, often under a condition. Written `<<extend>>`.

Q: Generalisation between use cases?
A: A special case that inherits the behaviour and the links of the general case.

Q: Which parts does a textual use case description have?
A: Title, summary, actors, preconditions, postconditions, nominal scenario, variants and errors.

Q: Why think of roles when finding actors?
A: One person can play several roles, and one role can be played by several people.

## Quiz

### In a petrol station, is the gun an actor?
- [ ] Yes
- [x] No
- [ ] Only the trigger
> The customer is the actor. The gun is part of the system.

### Which relation is optional?
- [ ] Include
- [x] Extend
- [ ] Association
> Extend adds behaviour only in some cases.

### Every card operation needs authentication. Which relation?
- [x] Include
- [ ] Extend
- [ ] Generalisation
> It is mandatory every time, so `<<include>>`.

### What is written in a use case name?
- [ ] A noun
- [x] A verb in the infinitive and its object
- [ ] The actor's name
> For example "Withdraw cash".

## Practice

1. Find the actors and three use cases for a library system.
   <details><summary>Solution</summary>

   Actors: Member, Librarian. Use cases: Borrow a book, Return a book, Search the catalogue. "Pay a fine" could extend "Return a book" when the book is late.

   </details>

2. A "Pay online" case must always check the card. Which relation links them?
   <details><summary>Solution</summary>

   `<<include>>` from "Pay online" to "Check card", because the check is mandatory.

   </details>
