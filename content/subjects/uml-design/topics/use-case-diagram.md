---
id: use-case-diagram
title: Use case diagrams
lang: en
minutes: 35
tags: [uml, use-case, analysis]
sources:
  - title: Conception des SI, chapitre 2 (diagramme des cas d'utilisation)
    url: https://drive.google.com/file/d/1O435kxq7leqrsIfmgHX6t3FMqZozCoEb/view
  - title: TD 1 Use case, correction
    url: https://drive.google.com/file/d/1QsznQkvAjS1tfeUbg1qnXiq1ffsY1SIU/view
  - title: DS UML 2025, correction
    url: https://drive.google.com/file/d/1hWaTAB23OsxeDbXZdi6oxGkipqioGKIy/view
---

## Learn

The **use case diagram** is the first step of UML analysis. It models what users need from the system. It is a functional view, seen by the user, with nothing technical in it.

Every exam since 2024 has a use case question worth 8 or 9 points. The text is always a short story, and you turn it into a drawing with a fixed method.

### The three elements

- **Actors**: users outside the system. An actor can be a person, a piece of hardware (sensor, ATM) or another system.
- **The system**: a frame (the boundary). Actors are outside the frame, use cases are inside.
- **Use cases**: functions of the system that the outside world can see. Written as an ellipse with a verb in the infinitive, such as "Withdraw cash".

### Actors

- An actor is always **outside** the system. Defining the actors also defines the boundary of the system.
- Think in **roles**, not people. Ahmed the station attendant who fills up their own car is playing the role "customer".
- The **primary** actor starts the use case. The **secondary** actor is called on by the system (a bank network, a printer).
- One person may play several roles, and one role may be played by several people.
- Draw primary actors on the left and secondary actors on the right. The exam marks this as readable.

<details><summary>Check yourself: in a shop, the till prints a receipt. Is the printer an actor?</summary>

No, if the printer is part of the till you are modelling. It is inside the frame. It becomes a secondary actor only when the text calls it an outside system, like a bank network.

</details>

### Relations

| Relation | Meaning | Notation |
| --- | --- | --- |
| Association | an actor can trigger a use case | a plain line (a `*` means several times) |
| Include | X always needs Y. It is mandatory | dashed arrow X to Y, `<<include>>` |
| Extend | Y may add behaviour to X. It is optional, often under a condition | dashed arrow from the extending case to the extended case, `<<extend>>` |
| Generalisation | X is a special case of Y and inherits its links | solid arrow with a hollow triangle head |

The arrow always points to the case that is **used** or **extended**. For include, the base case points to the part it needs. For extend, the optional part points back to the base case.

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

<p class="caption">Authentication is included by both cases. Printing a receipt is an optional extension of withdrawing cash.</p>

### Which relation? Read the key words

The exam text tells you the relation with a few words. Learn this table by heart: it decides most of the points.

| Words in the text | Relation | Arrow |
| --- | --- | --- |
| must, always, before any operation, mandatory | include | base case to the needed case |
| may, can optionally, if, in some cases, possibly | extend | optional case to the base case |
| either ... or, there are two kinds of, special case | generalisation | special case to the general case |
| after checking X, the actor can do Y | include, when Y always needs X | Y to X |
| after doing X, the actor may also do Y | extend | Y to X |

The 2025 DS says "the client books a car after checking its availability". Booking always needs the check, so Book includes Check availability. The same DS says "after viewing the statistics, the manager can optionally produce financial reports". The report is optional, so it extends View statistics.

<details><summary>Check yourself: "to pay, the customer must enter a code". Include or extend?</summary>

Include. "Must" means every payment needs the code. The arrow goes from Pay to Enter the code.

</details>

### Generalisation between actors

Two actors who share use cases can have a common parent. The child inherits every link of the parent and adds its own.

In the teacher's correction of the 2024 school life exam, a parent can do everything a pupil can, and more. So Parent is drawn as a kind of Pupil. The arrow is solid with a hollow triangle, pointing to the parent actor (here Pupil).

Use it only when it removes repeated lines. With two actors and one shared case, plain lines are clearer.

### Multiplicities and direction (chapter 2)

- A multiplicity **on the use case end** (for example `1..n` near "Transférer des fonds") means one actor takes part in several such use cases: in parallel, one at a time, or at different moments.
- A multiplicity **on the actor end** (for example `2..n` near Joueur for "Jouer aux cartes") means several actors of that kind are needed for one use case.
- An arrow on the actor–use case line shows who starts the interaction. No arrow means both directions.
- Never link two use cases with a plain line or draw a time order between them. Plain lines are only for actor–use case interactions.

### Textual description

The diagram is short on purpose. Details go in a text description of each use case. The course template has these parts:

- **Identification**: title, summary, actors, date and version.
- **Preconditions**: what is true before it starts.
- **Nominal scenario**: the normal path, as numbered steps.
- **Alternative scenarios**: other paths that still succeed, written A1, A2.
- **Error scenarios**: paths that fail, written E1, E2.
- **Postconditions**: what is true after it ends.

Each step names who acts: "The client ...", "The system ...". An alternative says where it starts and where it rejoins: "A1 starts at step 3, rejoins step 5".

Here is "Book a car online" from the 2025 DS.

- **Actors**: Client (primary).
- **Precondition**: the client is logged in.
- **Nominal scenario**:
  1. The client chooses a car and the dates.
  2. The system checks that the car is free on those dates.
  3. The system shows the price.
  4. The client confirms the booking.
  5. The system saves the booking and shows a confirmation.
- **A1, print the receipt**: starts at step 5. The client asks for the receipt and the system prints it.
- **E1, car not available**: starts at step 2. The system says the car is taken and the case ends.
- **Postcondition**: the booking is saved and the car is reserved for those dates.

### Advice

- No more than 6 to 8 use cases per diagram. If the text has more, draw one diagram per actor, as below.
- Use relations only when the text asks for them.
- It is not an inventory of all functions. Keep the main ones.

### Worked example: equipment loans (DS 2026)

**Task.** A company lends computer equipment to its staff. The stock manager manages the catalogue: add new equipment, remove faulty equipment, edit spec sheets. The manager also processes loan requests: they view the pending requests and may accept or refuse them. An employee browses the catalogue, requests a loan, views their loan history and cancels a request not yet accepted. Both must log in. Without an account, they fill in a sign-up form, and the company's LDAP directory validates it. Find the actors, then draw the use case diagram.

**Step 1: the actors.** People outside the app who use it: Employee and Stock manager. Both start use cases, so both are primary. The LDAP directory is an outside system called by the app, so it is a secondary actor.

**Step 2: signing up is a goal of both.** Someone without an account opens the app to sign up. So Sign up is a use case of its own, linked to both actors. The teacher's correction draws it this way.

**Step 3: one ellipse per goal.** Employee: Browse the catalogue, Request a loan, View loan history, Cancel a request. Stock manager: Manage the catalogue, Process loan requests. Shared: Log in, Sign up.

**Step 4: "must log in".** "Must" means always, so every case **includes** Log in.

**Step 5: "the LDAP directory validates".** An outside system finishes the sign-up, so the LDAP directory is a secondary actor. It is linked to Sign up by a plain line.

**Step 6: "add, remove, edit".** Three special ways to manage the catalogue. Each is a **generalisation** of Manage the catalogue.

**Step 7: "views ... and may accept or refuse".** Accepting and refusing are two kinds of processing, so each is a **generalisation** of Process loan requests. Both need the pending list first, so each **includes** View pending requests.

<figure class="fig">
<svg viewBox="0 0 410 346" role="img" aria-label="Use cases of the employee in the loan app">
<rect class="f-box" x="90" y="4" width="316" height="338" rx="6"/>
<text class="f-s f-b f-l" x="100" y="26.9">Loan app</text>
<path class="f-line" d="M47,179 L153.7,89.4"/>
<path class="f-line" d="M47,179 L123.8,159.4"/>
<path class="f-line" d="M47,179 L129,205.9"/>
<path class="f-line" d="M47,179 L155.8,278.2"/>
<path class="f-line f-dash" d="M216.8,88.9 L307.3,157.7"/>
<polygon class="f-head" points="316.1,164.3 303.7,162.4 311,152.9"/>
<path class="f-line f-dash" d="M244.3,159.3 L283.1,169.1"/>
<polygon class="f-head" points="293.8,171.8 281.6,174.9 284.6,163.3"/>
<path class="f-line f-dash" d="M244.3,208.7 L283.1,198.9"/>
<polygon class="f-head" points="293.8,196.2 284.6,204.7 281.6,193.1"/>
<path class="f-line f-dash" d="M216.8,279.1 L307.3,210.3"/>
<polygon class="f-head" points="316.1,203.7 311,215.1 303.7,205.6"/>
<ellipse class="f-a" cx="184" cy="64" rx="72" ry="28"/>
<text class="f-m" x="184" y="60.4">Browse the</text>
<text class="f-m" x="184" y="77.4">catalogue</text>
<ellipse class="f-a" cx="184" cy="144" rx="72" ry="28"/>
<text class="f-m" x="184" y="140.4">Request</text>
<text class="f-m" x="184" y="157.4">a loan</text>
<ellipse class="f-a" cx="184" cy="224" rx="72" ry="28"/>
<text class="f-m" x="184" y="220.4">View loan</text>
<text class="f-m" x="184" y="237.4">history</text>
<ellipse class="f-a" cx="184" cy="304" rx="72" ry="28"/>
<text class="f-m" x="184" y="300.4">Cancel a</text>
<text class="f-m" x="184" y="317.4">request</text>
<ellipse class="f-a" cx="342" cy="184" rx="58" ry="22"/>
<text class="f-m" x="342" y="188.9">Log in</text>
<circle class="f-ring" cx="34" cy="164" r="7"/>
<path class="f-rule" d="M34,171 V189 M22,178 H46 M24,203 L34,189 L44,203"/>
<text class="f-s" x="34" y="221.9">Employee</text>
<text class="f-xs f-halo" x="271.4" y="126.9">«include»</text>
<text class="f-xs f-halo" x="269" y="162">«include»</text>
<text class="f-xs f-halo" x="269" y="219">«include»</text>
<text class="f-xs f-halo" x="271.4" y="254.1">«include»</text>
</svg>
</figure>
<p class="caption">Part 1 of the drawing, the employee. Every case includes Log in.</p>

<figure class="fig">
<svg viewBox="0 0 410 620" role="img" aria-label="Use cases of the stock manager in the loan app">
<rect class="f-box" x="90" y="4" width="316" height="612" rx="6"/>
<text class="f-s f-b f-l" x="100" y="26.9">Loan app</text>
<path class="f-line" d="M47,235 L144.2,136.2"/>
<path class="f-line" d="M47,235 L180.9,344.6"/>
<path class="f-line" d="M282.8,71 L237.9,86.5"/>
<polygon class="f-hol" points="224.6,91.1 235.3,79 240.5,94.1"/>
<path class="f-line" d="M271.1,118.7 L256.1,117.4"/>
<polygon class="f-hol" points="242.1,116.2 256.8,109.5 255.4,125.4"/>
<path class="f-line" d="M291.3,172.9 L226,139.1"/>
<polygon class="f-hol" points="213.6,132.6 229.7,132 222.4,146.2"/>
<path class="f-line f-dash" d="M196.2,136.2 L307.7,247.7"/>
<polygon class="f-head" points="315.4,255.4 303.4,251.9 311.9,243.4"/>
<path class="f-line f-dash" d="M245,344.9 L301.3,302.3"/>
<polygon class="f-head" points="310,295.7 304.9,307.1 297.7,297.5"/>
<path class="f-line" d="M167.5,437.5 L186.4,408.9"/>
<polygon class="f-hol" points="194.1,397.2 193.1,413.3 179.7,404.4"/>
<path class="f-line" d="M258,437.6 L238.3,408.7"/>
<polygon class="f-hol" points="230.5,397.1 245,404.2 231.7,413.2"/>
<path class="f-line f-dash" d="M166.2,490.7 L189.7,529.2"/>
<polygon class="f-head" points="195.4,538.6 184.5,532.4 194.8,526.1"/>
<path class="f-line f-dash" d="M259.3,490.6 L235,529.4"/>
<polygon class="f-head" points="229.1,538.7 229.9,526.2 240.1,532.6"/>
<ellipse class="f-a" cx="170" cy="110" rx="74" ry="28"/>
<text class="f-m" x="170" y="106.4">Manage the</text>
<text class="f-m" x="170" y="123.4">catalogue</text>
<ellipse class="f-a" cx="332" cy="54" rx="62" ry="28"/>
<text class="f-m" x="332" y="50.4">Add</text>
<text class="f-m" x="332" y="67.4">equipment</text>
<ellipse class="f-a" cx="332" cy="124" rx="62" ry="28"/>
<text class="f-m" x="332" y="120.4">Remove</text>
<text class="f-m" x="332" y="137.4">equipment</text>
<ellipse class="f-a" cx="332" cy="194" rx="62" ry="28"/>
<text class="f-m" x="332" y="190.4">Edit a spec</text>
<text class="f-m" x="332" y="207.4">sheet</text>
<ellipse class="f-a" cx="336" cy="276" rx="58" ry="22"/>
<text class="f-m" x="336" y="280.9">Log in</text>
<ellipse class="f-a" cx="212" cy="370" rx="74" ry="28"/>
<text class="f-m" x="212" y="366.4">Process loan</text>
<text class="f-m" x="212" y="383.4">requests</text>
<ellipse class="f-a" cx="150" cy="464" rx="54" ry="28"/>
<text class="f-m" x="150" y="460.4">Accept a</text>
<text class="f-m" x="150" y="477.4">request</text>
<ellipse class="f-a" cx="276" cy="464" rx="54" ry="28"/>
<text class="f-m" x="276" y="460.4">Refuse a</text>
<text class="f-m" x="276" y="477.4">request</text>
<ellipse class="f-a" cx="212" cy="566" rx="78" ry="28"/>
<text class="f-m" x="212" y="562.4">View pending</text>
<text class="f-m" x="212" y="579.4">requests</text>
<circle class="f-ring" cx="34" cy="220" r="7"/>
<path class="f-rule" d="M34,227 V245 M22,234 H46 M24,259 L34,245 L44,259"/>
<text class="f-s" x="34" y="277.9">Stock</text>
<text class="f-s" x="34" y="294.9">manager</text>
<text class="f-xs f-halo" x="253.8" y="220.3">«include»</text>
<text class="f-xs f-halo" x="243.5" y="320.8">«include»</text>
<text class="f-xs f-halo" x="146.8" y="519.2">«include»</text>
<text class="f-xs f-halo" x="278.2" y="519.2">«include»</text>
</svg>
</figure>
<p class="caption">Part 2 of the same drawing. Add, Remove and Edit are special cases of Manage the catalogue. Accept and Refuse are special cases of Process, and each includes View pending requests.</p>

<figure class="fig">
<svg viewBox="0 0 410 200" role="img" aria-label="Sign up, shared by both actors and validated by the LDAP directory">
<rect class="f-box" x="90" y="4" width="230" height="190" rx="6"/>
<text class="f-s f-b f-l" x="100" y="26.9">Loan app</text>
<path class="f-line" d="M47,31 L162.5,78.5"/>
<path class="f-line" d="M47,127 L145.6,107.7"/>
<path class="f-line" d="M357,85 L273.2,91.1"/>
<ellipse class="f-a" cx="205" cy="96" rx="70" ry="22"/>
<text class="f-m" x="205" y="100.9">Sign up</text>
<circle class="f-ring" cx="34" cy="16" r="7"/>
<path class="f-rule" d="M34,23 V41 M22,30 H46 M24,55 L34,41 L44,55"/>
<text class="f-s" x="34" y="73.9">Employee</text>
<circle class="f-ring" cx="34" cy="112" r="7"/>
<path class="f-rule" d="M34,119 V137 M22,126 H46 M24,151 L34,137 L44,151"/>
<text class="f-s" x="34" y="169.9">Stock</text>
<text class="f-s" x="34" y="186.9">manager</text>
<circle class="f-ring" cx="370" cy="70" r="7"/>
<path class="f-rule" d="M370,77 V95 M358,84 H382 M360,109 L370,95 L380,109"/>
<text class="f-s" x="370" y="127.9">LDAP</text>
<text class="f-s" x="370" y="144.9">directory</text>
</svg>
</figure>
<p class="caption">Part 3 of the same drawing. Both actors can sign up, and the LDAP directory validates the new account.</p>

In this DS the correction draws the include arrows from Log in to the cases. All the other corrections and the course draw them from the case to Log in. Draw them that way.

**Check the result.** Every sentence of the text gave one element. No arrow joins two cases without a stereotype. Secondary actor on the right, primary actors on the left.

### Common mistakes

- **Making a part of the system an actor.** A button, a screen or a database is inside the frame.
- **Reversing include and extend arrows.** Include: base to needed part. Extend: optional part to base.
- **Using include for "may".** "May" is never mandatory, so it is extend.
- **Linking two use cases with a plain line.** Plain lines go only between an actor and a case.
- **Drawing steps as use cases.** "Click OK" or "save in the database" is a step, not a goal.
- **Forgetting the frame and its name.** The frame is the system boundary and earns marks.
- **Adding cases the text never names.** Model only the story you are given.

### In one sentence

Put the actors outside the frame and their goals inside, then let the key words choose include (always), extend (may) or generalisation (kinds of).

## Learn (beginner)

### What you will be able to do

- Find the actors in an exam text and say which are primary or secondary.
- Turn each goal into an ellipse named with a verb.
- Choose include, extend or generalisation from the words of the text.
- Draw the whole diagram so that it stays readable.
- Write the textual description of one use case.

### Step 1: draw the frame and find the actors

Draw a big rectangle and write the name of the system at the top. Everything the system does goes inside.

Now read the text and circle every **who**: the manager, the employee, the client. Those are actors, drawn as stick figures outside the frame. Ask "what role?" and not "which person?".

An actor can also be a machine or another program, like a bank network or an LDAP directory. If the system calls it to finish a job, it is a **secondary** actor. Put it on the right.

<details><summary>Try it: "the client pays by card and the bank authorises the payment". Who are the actors?</summary>

The client is a primary actor: they start the payment. The bank is a secondary actor: the system calls it to authorise. The card is not an actor; it is just data.

</details>

### Step 2: one ellipse per goal

A use case is a goal the actor can reach, like "Request a loan". Write it in an ellipse inside the frame. Start the name with a verb.

Test each goal with one question: "would the actor be happy if only this was done?". If yes, it is a use case. If no, it is a step inside a bigger case.

<details><summary>Try it: "Type the password". Use case or step?</summary>

A step. Nobody opens the app just to type a password. It belongs inside "Log in", which is a use case.

</details>

### Step 3: link actors with plain lines

Draw a plain line from each actor to each case they start. Do not put arrows on these lines unless the text says who starts.

Never draw a plain line between two ellipses. Two ellipses are linked only by include, extend or generalisation.

### Step 4: "always" means include

When the text says **must**, **always** or **before any operation**, the case needs another case every time. Draw a dashed arrow from the base case to the needed case and write «include».

Think of a cinema: you cannot watch the film without a ticket. Watch the film includes Buy a ticket.

<details><summary>Try it: "every operation requires the agent to log in". Which arrows?</summary>

One «include» arrow from each operation to Log in. The arrows point to Log in, because Log in is the part every operation needs.

</details>

### Step 5: "may" means extend

When the text says **may**, **optionally**, **if** or **in some cases**, the extra case happens only sometimes. Draw a dashed arrow from the optional case back to the base case and write «extend».

At the cinema, you may buy popcorn. Buy popcorn extends Watch the film. The arrow points to the film, because the popcorn is the extra.

<details><summary>Try it: "the client can optionally print the receipt of the booking". Which arrow?</summary>

Print the receipt «extend» Book a car, with the arrow from Print to Book. Printing is optional.

</details>

### Step 6: "kinds of" means generalisation

Sometimes the text lists special ways to do one thing, like "add, remove or edit equipment". Draw a solid arrow with a hollow triangle from each special case to the general case.

The same arrow works between actors. If two actors share the same cases, they can be kinds of one parent actor.

### Step 7: write the text behind one ellipse

Some exams ask for the description of one case. Use the template: actors, precondition, numbered nominal steps, alternatives A1, errors E1, postcondition.

Number every step and start it with who acts. "The client chooses a car." "The system checks the dates." Each alternative says at which step it starts.

### Exam recipe: use case diagram from a text

1. Draw the frame and name the system.
2. Circle the actors. People on the left, outside systems on the right.
3. Answer question 1 first: list the actors, primary or secondary.
4. Underline each goal and draw one ellipse per goal, named with a verb.
5. Link each actor to its cases with plain lines.
6. "Must" or "always": «include», base to needed case.
7. "May", "optionally" or "if": «extend», optional case to base.
8. "Kinds of" or a list of variants: generalisation, special to general.
9. Too many cases? Split into one diagram per actor and repeat the shared cases.
10. Check: every sentence used, nothing invented, every dashed arrow has a stereotype.

### Exam recipe: textual description

1. Title, actors, short summary.
2. Precondition: what must be true before.
3. Nominal scenario: numbered steps, each starting with who acts.
4. Alternatives A1, A2: where they start and where they rejoin.
5. Errors E1, E2: where they start and how the case ends.
6. Postcondition: what is true after success.

### Exam-style exercise, solved slowly

**Text (DS 2025).** A car rental agency uses an app. The manager manages the cars: they add new cars and edit their details. They view the rental statistics and, after that, may optionally produce financial reports. The employee records a rental, records a car return, bills the client and checks car availability. The client books a car online after checking its availability, views the prices, cancels a booking and views their rental history. They may optionally print the booking receipt. The client, the manager and the employees must log in with a login and password before any operation. Find the actors and draw the use case diagram.

**Decision 1: the actors.** Three people use the app: Manager, Employee, Client. All three start cases, so all are primary. No outside system is named, so there is no secondary actor.

**Decision 2: the manager's goals.** The correction puts them all under one case, Manage the cars. Add a car, Edit a car and View rental statistics are its special cases, drawn as generalisations.

**Decision 3: "may optionally produce reports".** "Optionally" means extend. Produce a financial report extends View rental statistics.

<figure class="fig">
<svg viewBox="0 0 410 390" role="img" aria-label="Use cases of the manager">
<rect class="f-box" x="90" y="4" width="316" height="382" rx="6"/>
<text class="f-s f-b f-l" x="100" y="26.9">Car rental</text>
<path class="f-line" d="M47,55 L99.4,58.7"/>
<path class="f-line" d="M147.2,133.1 L159.1,104.6"/>
<polygon class="f-hol" points="164.5,91.7 166.5,107.7 151.7,101.5"/>
<path class="f-line" d="M219.8,134.2 L200.5,103.2"/>
<polygon class="f-hol" points="193.1,91.3 207.3,99 193.7,107.4"/>
<path class="f-line" d="M176,222 L176,106"/>
<polygon class="f-hol" points="176,92 184,106 168,106"/>
<path class="f-line f-dash" d="M176,312 L176,289"/>
<polygon class="f-head" points="176,278 182,289 170,289"/>
<path class="f-line f-dash" d="M218.9,87.4 L311,137.6"/>
<polygon class="f-head" points="320.6,142.9 308.1,142.9 313.8,132.3"/>
<ellipse class="f-a" cx="176" cy="64" rx="78" ry="28"/>
<text class="f-m" x="176" y="60.4">Manage the</text>
<text class="f-m" x="176" y="77.4">cars</text>
<ellipse class="f-a" cx="136" cy="160" rx="40" ry="28"/>
<text class="f-m" x="136" y="156.4">Add</text>
<text class="f-m" x="136" y="173.4">a car</text>
<ellipse class="f-a" cx="236" cy="160" rx="42" ry="28"/>
<text class="f-m" x="236" y="156.4">Edit</text>
<text class="f-m" x="236" y="173.4">a car</text>
<ellipse class="f-a" cx="176" cy="250" rx="78" ry="28"/>
<text class="f-m" x="176" y="246.4">View rental</text>
<text class="f-m" x="176" y="263.4">statistics</text>
<ellipse class="f-a" cx="176" cy="340" rx="78" ry="28"/>
<text class="f-m" x="176" y="336.4">Produce a</text>
<text class="f-m" x="176" y="353.4">financial report</text>
<ellipse class="f-a" cx="352" cy="160" rx="50" ry="22"/>
<text class="f-m" x="352" y="164.9">Log in</text>
<circle class="f-ring" cx="34" cy="40" r="7"/>
<path class="f-rule" d="M34,47 V65 M22,54 H46 M24,79 L34,65 L44,79"/>
<text class="f-s" x="34" y="97.9">Manager</text>
<text class="f-xs f-halo" x="210" y="299.5">«extend»</text>
<text class="f-xs f-halo" x="301.9" y="115.2">«include»</text>
</svg>
</figure>
<p class="caption">The manager. Add, Edit and View statistics are special cases of Manage the cars. The report is optional after the statistics.</p>

**Decision 4: the employee's goals.** "Records information such as a rental or a return" gives one case, Record information, with two special cases: Rental and Return. Bill the client and Check car availability are plain goals.

<figure class="fig">
<svg viewBox="0 0 410 376" role="img" aria-label="Use cases of the employee">
<rect class="f-box" x="90" y="4" width="316" height="368" rx="6"/>
<text class="f-s f-b f-l" x="100" y="26.9">Car rental</text>
<path class="f-line" d="M47,229 L159.5,135.4"/>
<path class="f-line" d="M47,229 L122.6,240.1"/>
<path class="f-line" d="M47,229 L155.3,305.5"/>
<path class="f-line" d="M300.4,70.3 L256,86.2"/>
<polygon class="f-hol" points="242.8,91 253.3,78.7 258.7,93.8"/>
<path class="f-line" d="M296,138.3 L262.9,129.4"/>
<polygon class="f-hol" points="249.4,125.8 265,121.7 260.8,137.2"/>
<path class="f-line f-dash" d="M212.5,136.6 L317.3,260.7"/>
<polygon class="f-head" points="324.4,269.1 312.7,264.6 321.9,256.8"/>
<path class="f-line f-dash" d="M249.6,265.7 L284.8,275"/>
<polygon class="f-head" points="295.5,277.8 283.3,280.8 286.4,269.2"/>
<path class="f-line f-dash" d="M249.6,314.3 L284.8,305"/>
<polygon class="f-head" points="295.5,302.2 286.4,310.8 283.3,299.2"/>
<ellipse class="f-a" cx="190" cy="110" rx="72" ry="28"/>
<text class="f-m" x="190" y="106.4">Record</text>
<text class="f-m" x="190" y="123.4">information</text>
<ellipse class="f-a" cx="340" cy="56" rx="52" ry="22"/>
<text class="f-m" x="340" y="60.9">Rental</text>
<ellipse class="f-a" cx="340" cy="150" rx="52" ry="22"/>
<text class="f-m" x="340" y="154.9">Return</text>
<ellipse class="f-a" cx="190" cy="250" rx="72" ry="28"/>
<text class="f-m" x="190" y="246.4">Bill the</text>
<text class="f-m" x="190" y="263.4">client</text>
<ellipse class="f-a" cx="190" cy="330" rx="72" ry="28"/>
<text class="f-m" x="190" y="326.4">Check car</text>
<text class="f-m" x="190" y="343.4">availability</text>
<ellipse class="f-a" cx="342" cy="290" rx="56" ry="22"/>
<text class="f-m" x="342" y="294.9">Log in</text>
<circle class="f-ring" cx="34" cy="214" r="7"/>
<path class="f-rule" d="M34,221 V239 M22,228 H46 M24,253 L34,239 L44,253"/>
<text class="f-s" x="34" y="271.9">Employee</text>
<text class="f-xs f-halo" x="251.8" y="223.3">«include»</text>
<text class="f-xs f-halo" x="272.6" y="266.2">«include»</text>
<text class="f-xs f-halo" x="272.6" y="326.8">«include»</text>
</svg>
</figure>
<p class="caption">The employee. Rental and Return are special cases of Record information. Each case linked to the employee includes Log in.</p>

**Decision 5: "books after checking availability".** Booking always needs the check, so Book a car online includes Check availability. "May optionally print" gives Print the receipt extends Book.

**Decision 6: "must log in with a login and password".** "Must" means include, so every case linked to an actor includes Log in. The correction also gives Log in two included cases, Login and Password, from the words "with a login and password".

The correction is one diagram. Here it is cut into one picture per actor so it fits a phone screen.

<figure class="fig">
<svg viewBox="0 0 410 396" role="img" aria-label="Use cases of the client">
<rect class="f-box" x="90" y="4" width="316" height="388" rx="6"/>
<text class="f-s f-b f-l" x="100" y="26.9">Car rental</text>
<path class="f-line" d="M47,205 L167.6,86"/>
<path class="f-line" d="M47,205 L124.4,197.1"/>
<path class="f-line" d="M47,205 L146.5,249"/>
<path class="f-line" d="M47,205 L167.6,324"/>
<path class="f-line f-dash" d="M309.9,128.6 L243,89"/>
<polygon class="f-head" points="233.5,83.4 246,83.8 239.9,94.2"/>
<path class="f-line f-dash" d="M266,60 L279,60"/>
<polygon class="f-head" points="290,60 279,66 279,54"/>
<path class="f-line f-dash" d="M213.5,87 L324.2,239.9"/>
<polygon class="f-head" points="330.7,248.8 319.4,243.4 329.1,236.4"/>
<path class="f-line f-dash" d="M236.8,212.5 L302.8,247.2"/>
<polygon class="f-head" points="312.5,252.4 300,252.6 305.6,241.9"/>
<path class="f-line f-dash" d="M266,270 L279,270"/>
<polygon class="f-head" points="290,270 279,276 279,264"/>
<path class="f-line f-dash" d="M236.8,327.5 L302.8,292.8"/>
<polygon class="f-head" points="312.5,287.6 305.6,298.1 300,287.4"/>
<ellipse class="f-a" cx="194" cy="60" rx="72" ry="28"/>
<text class="f-m" x="194" y="56.4">Book a car</text>
<text class="f-m" x="194" y="73.4">online</text>
<ellipse class="f-a" cx="346" cy="150" rx="56" ry="28"/>
<text class="f-m" x="346" y="146.4">Print the</text>
<text class="f-m" x="346" y="163.4">receipt</text>
<ellipse class="f-a" cx="194" cy="190" rx="72" ry="28"/>
<text class="f-m" x="194" y="186.4">View the</text>
<text class="f-m" x="194" y="203.4">prices</text>
<ellipse class="f-a" cx="194" cy="270" rx="72" ry="28"/>
<text class="f-m" x="194" y="266.4">Cancel a</text>
<text class="f-m" x="194" y="283.4">booking</text>
<ellipse class="f-a" cx="194" cy="350" rx="72" ry="28"/>
<text class="f-m" x="194" y="346.4">View rental</text>
<text class="f-m" x="194" y="363.4">history</text>
<ellipse class="f-a" cx="346" cy="60" rx="56" ry="28"/>
<text class="f-m" x="346" y="56.4">Check</text>
<text class="f-m" x="346" y="73.4">availability</text>
<ellipse class="f-a" cx="346" cy="270" rx="56" ry="22"/>
<text class="f-m" x="346" y="274.9">Log in</text>
<circle class="f-ring" cx="34" cy="190" r="7"/>
<path class="f-rule" d="M34,197 V215 M22,204 H46 M24,229 L34,215 L44,229"/>
<text class="f-s" x="34" y="247.9">Client</text>
<text class="f-xs f-halo" x="285.7" y="98.5">«extend»</text>
<text class="f-xs f-halo" x="278" y="44.5">«include»</text>
<text class="f-xs f-halo" x="217.7" y="147.7">«include»</text>
<text class="f-xs f-halo" x="274.6" y="228.9">«include»</text>
<text class="f-xs f-halo" x="278" y="286.5">«include»</text>
<text class="f-xs f-halo" x="278.4" y="322.1">«include»</text>
</svg>
</figure>
<p class="caption">The client. Booking always checks availability first. Printing the receipt is optional.</p>

<figure class="fig">
<svg viewBox="0 0 410 140" role="img" aria-label="Log in and its two included cases">
<rect class="f-box" x="4" y="4" width="402" height="132" rx="6"/>
<text class="f-s f-b f-l" x="14" y="26.9">Car rental</text>
<path class="f-line f-dash" d="M210,56.7 L264.5,46.4"/>
<polygon class="f-head" points="275.3,44.3 265.6,52.3 263.3,40.5"/>
<path class="f-line f-dash" d="M209.1,79.8 L265.2,91"/>
<polygon class="f-head" points="276,93.2 264,96.9 266.4,85.2"/>
<ellipse class="f-a" cx="150" cy="68" rx="70" ry="22"/>
<text class="f-m" x="150" y="72.9">Log in</text>
<ellipse class="f-a" cx="330" cy="34" rx="62" ry="22"/>
<text class="f-m" x="330" y="38.9">Login</text>
<ellipse class="f-a" cx="330" cy="104" rx="62" ry="22"/>
<text class="f-m" x="330" y="108.9">Password</text>
<text class="f-xs f-halo" x="242.6" y="45">«include»</text>
<text class="f-xs f-halo" x="242.5" y="107">«include»</text>
</svg>
</figure>
<p class="caption">Log in, shared by the three actors. It always includes entering the login and the password.</p>

**Check.** Every verb of the text has an ellipse. "Optionally" gave two extends. "After checking" and "must" gave includes. No case was invented, and no plain line joins two ellipses.

### Remember this

- Actors stay outside the frame. Primary on the left, secondary on the right.
- One ellipse per goal, named with a verb.
- Must or always: include, arrow from the base to the needed case.
- May, optionally or if: extend, arrow from the optional case to the base.
- Kinds of: generalisation, hollow triangle on the general case.
- Never a plain line between two ellipses.

## Key points

- Use case diagram: actors, system boundary, use cases.
- An actor is outside the system and is defined by a role.
- Primary actor starts the case. Secondary actor is used by it.
- Include is mandatory. Extend is optional. Generalisation is "is a special case of".
- Key words decide the relation: must gives include, may gives extend, kinds of gives generalisation.
- Details go in a textual description with a nominal scenario, alternatives and errors.
- Keep diagrams small: 6 to 8 use cases, or one diagram per actor.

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

Q: Which way does the include arrow point?
A: From the base case to the case it always needs.

Q: Which way does the extend arrow point?
A: From the optional case back to the case it extends.

Q: The text says "must". Which relation?
A: Include, because the behaviour happens every time.

Q: The text says "may" or "optionally". Which relation?
A: Extend, because the behaviour happens only sometimes.

Q: When do you draw a generalisation between actors?
A: When two actors share use cases; both become kinds of one parent actor.

Q: What do A1 and E1 mean in a textual description?
A: A1 is an alternative path that still succeeds. E1 is an error path that ends the case.

Q: Can two use cases be joined by a plain line?
A: No. Plain lines only join an actor and a use case.

Q: The text has too many use cases for one drawing. What do you do?
A: Draw one diagram per actor and repeat the shared cases, like Log in.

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

### "After viewing the statistics, the manager can optionally produce a report." Which arrow?
- [ ] View statistics «include» Produce a report
- [x] Produce a report «extend» View statistics
- [ ] Produce a report «include» View statistics
> "Optionally" means extend, and the arrow goes from the optional case to the base case.

### The LDAP directory validates new accounts. What is it?
- [ ] A use case
- [ ] A primary actor
- [x] A secondary actor
> It is an outside system that the app calls. It does not start anything.

## Practice

1. Find the actors and three use cases for a library system.
   <details><summary>Solution</summary>

   Actors: Member, Librarian. Use cases: Borrow a book, Return a book, Search the catalogue. "Pay a fine" could extend "Return a book" when the book is late.

   </details>

2. A "Pay online" case must always check the card. Which relation links them?
   <details><summary>Solution</summary>

   `<<include>>` from "Pay online" to "Check card", because the check is mandatory.

   </details>

3. (TD 1, exercise 1) An agent places orders and tracks them. Tracking always needs the order to be placed. An order is urgent or ordinary. The agent may ship an order, fully or partly. Placing an order always checks the user. Give the use cases and relations.
   <details><summary>Solution</summary>

   - Actor: Agent, linked to Place an order, Track an order and Ship an order.
   - Track an order «include» Place an order: tracking always needs an order.
   - Place an urgent order and Place an ordinary order are special cases (generalisation) of Place an order.
   - Ship fully and Ship partly are special cases of Ship an order.
   - Place an order «include» Check the user: "always".

   </details>

4. (TD 1, exercise 2) A cash machine. Any card holder can withdraw cash. A customer of the bank can also check the balance and deposit cash or cheques. Every operation needs the card code. A maintenance operator refills the machine and collects deposits. Give the actors and the relations.
   <details><summary>Solution</summary>

   - Card holder: Withdraw cash.
   - Bank customer is a kind of Card holder (actor generalisation): it inherits Withdraw cash and adds Check balance and Deposit.
   - Deposit cash and Deposit a cheque are special cases of Deposit.
   - Withdraw, Check balance and Deposit each «include» Authenticate.
   - Maintenance operator: Refill the machine, Collect deposits.

   </details>

5. (DS 2024, exercise 2) A visitor views a property offer and may take a virtual tour. A client displays their cart and may change a quantity or remove a product. An accountant processes invoices; a discount is always computed, and foreign invoices need special processing. Give the three small diagrams.
   <details><summary>Solution</summary>

   - Take a virtual tour «extend» View an offer: "may".
   - Change the quantity «extend» Display the cart, and Remove a product «extend» Display the cart: both are choices.
   - Process an invoice «include» Compute the discount: "always".
   - Process a foreign invoice «extend» Process an invoice: only for some invoices. A generalisation is also accepted.

   </details>

6. (Chapter 2, exercise 2) A student links "Insert the card" to "Type the code" with a plain line, then "Type the code" to "Withdraw cash". What is wrong?
   <details><summary>Solution</summary>

   Two mistakes. Plain lines only join an actor and a use case. And a use case diagram has no time order: the steps belong in the textual description. The fix is one case, Withdraw cash, that «include» Authenticate.

   </details>
