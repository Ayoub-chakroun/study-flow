---
id: sequence-diagram
title: Sequence diagrams
lang: en
minutes: 25
tags: [uml, sequence, interaction]
prereqs: [use-case-diagram]
sources:
  - title: TD 3 Diagramme de séquence
    url: https://drive.google.com/file/d/18hph5XfCbSXexNTJhhUjK5qggyHt6dgy/view
---

## Learn

A **sequence diagram** shows **how** actors and parts of the system exchange messages over time. It has two main uses:

1. Documenting a use case (functional view).
2. Describing precise interactions between objects (dynamic view).

### Layout

- Each participant has a **lifeline**, a dashed vertical line going down. Time flows downwards.
- Messages are horizontal arrows between lifelines.
- A thin rectangle on a lifeline is an **activation**: the period when the object is working.

### Kinds of message

| Kind | Arrow | Meaning |
| --- | --- | --- |
| Synchronous | solid line, filled head | the sender waits for the answer (a method call) |
| Asynchronous | solid line, open head | the sender continues at once |
| Return | dashed line | the answer to a synchronous message (optional) |
| Reflexive | arrow back to the same lifeline | an object calls its own method, or recursion |
| Found / lost | from or to a black dot | origin unknown / never received |

### Combined fragments

A fragment is a framed block with a keyword:

- `opt`: runs only if a condition is true.
- `alt`: if / else, with several parts.
- `loop`: repeats while a condition holds.
- `break`: runs, then leaves the enclosing fragment.
- `ref`: refers to another sequence diagram, like a function call.

### Analysis level: actor and system

At analysis level the system is a **black box**. The diagram has the actor and one lifeline for the system:

- messages are named after the use case, they are not real methods;
- arguments are simple data (text, numbers) typed by the user;
- return values are what is displayed.

### Example: withdraw cash

<figure class="fig">
<svg viewBox="0 0 340 442" role="img" aria-label="Withdrawing cash: messages over time">
<circle class="f-ring" cx="52" cy="9" r="7"/>
<path class="f-rule" d="M52,16 V34 M40,23 H64 M42,48 L52,34 L62,48"/>
<text class="f-s" x="52" y="66.9">Customer</text>
<rect class="f-a" x="210" y="14" width="124" height="40" rx="4"/>
<text class="f-b" x="272" y="39.6">System</text>
<path class="f-conn f-dash" d="M52,82 V412 M272,56 V412"/>
<path class="f-line" d="M52,96 L262.0,96.0"/>
<polygon class="f-head" points="270.0,96.0 259.0,102.0 259.0,90.0"/>
<text class="f-c" x="162" y="90.2">insertCard(card)</text>
<path class="f-line f-dash" d="M272,136 L62.0,136.0"/>
<polygon class="f-head" points="54.0,136.0 65.0,130.0 65.0,142.0"/>
<text class="f-c" x="162" y="130.2">askCode</text>
<path class="f-line" d="M52,176 L262.0,176.0"/>
<polygon class="f-head" points="270.0,176.0 259.0,182.0 259.0,170.0"/>
<text class="f-c" x="162" y="170.2">enterCode(code)</text>
<path class="f-line" d="M14,196 H330 V402 H14 Z"/>
<path class="f-hol" d="M14,196 H56 V210 L50,218 H14 Z"/>
<text class="f-c f-b" x="35" y="212.2">alt</text>
<text class="f-c f-acc f-l" x="64" y="213.2">[code correct]</text>
<path class="f-line f-dash" d="M272,240 L62.0,240.0"/>
<polygon class="f-head" points="54.0,240.0 65.0,234.0 65.0,246.0"/>
<text class="f-c" x="162" y="234.2">showMenu</text>
<path class="f-line" d="M52,280 L262.0,280.0"/>
<polygon class="f-head" points="270.0,280.0 259.0,286.0 259.0,274.0"/>
<text class="f-c" x="162" y="274.2">withdraw(amount)</text>
<path class="f-line f-dash" d="M272,320 L62.0,320.0"/>
<polygon class="f-head" points="54.0,320.0 65.0,314.0 65.0,326.0"/>
<text class="f-c" x="162" y="314.2">giveCash</text>
<path class="f-line f-dash" d="M14,340 H330"/>
<text class="f-c f-acc f-l" x="22" y="358.2">[code wrong]</text>
<path class="f-line f-dash" d="M272,384 L62.0,384.0"/>
<polygon class="f-head" points="54.0,384.0 65.0,378.0 65.0,390.0"/>
<text class="f-c" x="162" y="378.2">showError</text>
<text class="f-xs" x="170" y="434.6">time runs downwards</text>
</svg>
</figure>

<p class="caption">An alt block has two parts. Only one of them is executed.</p>

### Design level

Later, the messages inside the system become **operations of the class diagram**. A message from `objA : ClassA` to `objB : ClassB` must be an operation of `ClassB`.

### Common mistakes

- Putting internal method names in an analysis diagram.
- Drawing arrows upward. Time always goes down.

## Learn (beginner)

### A conversation drawn as a ladder

Picture a phone chat between two people. Each person has a vertical line. Each message is an arrow from one line to the other. The first message is at the top. The last is at the bottom. That is a sequence diagram.

### Lifeline and activation

The dashed line says "this participant is alive". The thin box on it says "right now, this participant is busy answering".

### Waiting or not

- **Synchronous**: you ask a question and wait for the answer, like a phone call.
- **Asynchronous**: you send a text message and carry on with your day.
- The dashed **return** arrow is the answer coming back.

### Decisions and repeats

- `alt` is "if the code is correct, do this, otherwise do that". Two parts in one frame.
- `opt` is an "if" with no "else".
- `loop` repeats a block, like "ask the code up to three times".
- `ref` hides a long sequence in a box with a name, to keep the picture small.

### Analysis versus design

First you draw a simple picture with the actor and the system as one box. You use plain words like `enterCode(code)`. Later you open the box and show the real objects inside, with real operations.

### Rule to remember

If an arrow goes from object A to object B, the method named on the arrow belongs to the class of B. B is the one who does the work.

### Mistakes students make

- Mixing the analysis and design levels in one diagram.
- Forgetting the condition in an `alt` or `opt`.

### Check yourself

What is a lifeline?

<details><summary>Answer</summary>

The vertical dashed line that represents one participant over time.

</details>

### In one sentence

A sequence diagram is a timeline of messages between the actor and the system, with frames for decisions and loops.

## Key points

- Participants have lifelines. Time goes down.
- Synchronous messages wait for a return. Asynchronous ones do not.
- Activation boxes show when an object is working.
- Fragments: `opt`, `alt`, `loop`, `break`, `ref`.
- Analysis level: actor and system only, informal messages named after the use case.
- At design level a message to ClassB is an operation of ClassB.

## Cards

Q: What does a sequence diagram show?
A: The messages exchanged between participants, in time order.

Q: What is a lifeline?
A: The vertical dashed line that represents one participant over time.

Q: Synchronous versus asynchronous message?
A: A synchronous sender waits for the return. An asynchronous sender continues at once.

Q: What is the dashed arrow?
A: A return message.

Q: Which fragment is an if/else?
A: `alt`.

Q: Which fragment repeats a block?
A: `loop`.

Q: What does `ref` do?
A: It refers to another sequence diagram, like a function call.

Q: Where does the operation of a message belong?
A: To the class of the receiver.

## Quiz

### Which fragment runs only if a condition is true, with no else?
- [ ] `alt`
- [x] `opt`
- [ ] `loop`
> `opt` is an optional block.

### A sender continues its work without waiting. Which message?
- [ ] Synchronous
- [x] Asynchronous
- [ ] Return
> An asynchronous message does not block the sender.

### In which direction does time go?
- [ ] Left to right
- [x] Top to bottom
- [ ] Bottom to top
> Lifelines are vertical, and time flows down them.

### A message goes from `a : A` to `b : B`. Which class has the operation?
- [ ] `A`
- [x] `B`
- [ ] Both
> The receiver does the work.

## Practice

1. Draw the scenario "customer enters a wrong code".
   <details><summary>Solution</summary>

   Customer sends `insertCard`. System returns `askCode`. Customer sends `enterCode(code)`. In an `alt` block, the "wrong" branch shows `showError`.

   </details>

2. How do you show "ask the code at most 3 times"?
   <details><summary>Solution</summary>

   Wrap the `askCode` and `enterCode` messages in a `loop` fragment with the condition "fewer than 3 failures".

   </details>
