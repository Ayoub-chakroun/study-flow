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

In the 2026 DS, both the employee and the stock manager must log in. You can draw an abstract actor User and make both a kind of User. The arrow is solid with a hollow triangle, pointing to the parent.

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

**Step 2: a common parent.** Employee and Stock manager both log in. You can draw an abstract actor User with both as kinds of User. This is optional but earns the mark for readability.

**Step 3: one ellipse per goal.** Employee: Browse the catalogue, Request a loan, View loan history, Cancel a request. Stock manager: Manage the catalogue, Process loan requests. Shared: Log in, Sign up.

**Step 4: "must log in".** "Must" means always, so every case **includes** Log in.

**Step 5: "without an account".** This is a condition, so Sign up **extends** Log in. The LDAP directory is linked to Sign up by a plain line.

**Step 6: "add, remove, edit".** Three special ways to manage the catalogue. Each is a **generalisation** of Manage the catalogue.

**Step 7: "views ... and may accept or refuse".** Viewing the pending list always happens, so Process **includes** View pending requests. Accepting and refusing are choices, so both **extend** Process.

<figure class="fig">
<svg viewBox="0 0 410 530" role="img" aria-label="Use cases of the employee in the loan app">
<rect class="f-box" x="90" y="4" width="316" height="404" rx="6"/>
<text class="f-s f-b f-l" x="100" y="26.9">Loan app</text>
<path class="f-line" d="M47,165 L139,89.4"/>
<path class="f-line" d="M47,165 L102.5,155.5"/>
<path class="f-line" d="M47,165 L124.2,202"/>
<path class="f-line" d="M47,165 L146.5,277.4"/>
<path class="f-line f-dash" d="M203.7,88.9 L296.5,157.7"/>
<polygon class="f-head" points="305.4,164.3 293,162.6 300.1,152.9"/>
<path class="f-line f-dash" d="M232,159.3 L271.6,169.1"/>
<polygon class="f-head" points="282.2,171.7 270.1,174.9 273,163.2"/>
<path class="f-line f-dash" d="M232,208.7 L271.6,198.9"/>
<polygon class="f-head" points="282.2,196.3 273,204.8 270.1,193.1"/>
<path class="f-line f-dash" d="M203.7,279.1 L296.5,210.3"/>
<polygon class="f-head" points="305.4,203.7 300.1,215.1 293,205.4"/>
<path class="f-line f-dash" d="M332,302 L332,217"/>
<polygon class="f-head" points="332,206 338,217 326,217"/>
<path class="f-line" d="M34,216 L34,304"/>
<polygon class="f-hol" points="34,318 26,304 42,304"/>
<path class="f-line" d="M332,428 L332,352"/>
<ellipse class="f-a" cx="170" cy="64" rx="74" ry="28"/>
<text class="f-m" x="170" y="60.4">Browse the</text>
<text class="f-m" x="170" y="77.4">catalogue</text>
<ellipse class="f-a" cx="170" cy="144" rx="74" ry="28"/>
<text class="f-m" x="170" y="140.4">Request</text>
<text class="f-m" x="170" y="157.4">a loan</text>
<ellipse class="f-a" cx="170" cy="224" rx="74" ry="28"/>
<text class="f-m" x="170" y="220.4">View loan</text>
<text class="f-m" x="170" y="237.4">history</text>
<ellipse class="f-a" cx="170" cy="304" rx="74" ry="28"/>
<text class="f-m" x="170" y="300.4">Cancel a</text>
<text class="f-m" x="170" y="317.4">request</text>
<ellipse class="f-a" cx="332" cy="184" rx="60" ry="22"/>
<text class="f-m" x="332" y="188.9">Log in</text>
<ellipse class="f-a" cx="332" cy="324" rx="60" ry="22"/>
<text class="f-m" x="332" y="328.9">Sign up</text>
<circle class="f-ring" cx="34" cy="150" r="7"/>
<path class="f-rule" d="M34,157 V175 M22,164 H46 M24,189 L34,175 L44,189"/>
<text class="f-s" x="34" y="207.9">Employee</text>
<circle class="f-ring" cx="34" cy="330" r="7"/>
<path class="f-rule" d="M34,337 V355 M22,344 H46 M24,369 L34,355 L44,369"/>
<text class="f-s" x="34" y="387.9">User</text>
<circle class="f-ring" cx="332" cy="440" r="7"/>
<path class="f-rule" d="M332,447 V465 M320,454 H344 M322,479 L332,465 L342,479"/>
<text class="f-s" x="332" y="497.9">LDAP</text>
<text class="f-s" x="332" y="514.9">directory</text>
<text class="f-xs f-halo" x="259.6" y="126.9">«include»</text>
<text class="f-xs f-halo" x="257.1" y="162">«include»</text>
<text class="f-xs f-halo" x="257.1" y="219">«include»</text>
<text class="f-xs f-halo" x="259.6" y="254.1">«include»</text>
<text class="f-xs f-halo" x="366" y="258.5">«extend»</text>
</svg>
</figure>
<p class="caption">Part 1 of the drawing. Employee is a kind of User. Every case includes Log in, and Sign up extends it.</p>

<figure class="fig">
<svg viewBox="0 0 410 560" role="img" aria-label="Use cases of the stock manager in the loan app">
<rect class="f-box" x="90" y="4" width="316" height="548" rx="6"/>
<text class="f-s f-b f-l" x="100" y="26.9">Loan app</text>
<path class="f-line" d="M47,245 L144.2,146.2"/>
<path class="f-line" d="M47,245 L149.9,383.1"/>
<path class="f-line" d="M286,72.8 L233.3,94.2"/>
<polygon class="f-hol" points="220.4,99.5 230.3,86.8 236.3,101.6"/>
<path class="f-line" d="M270.1,122.5 L257.8,122.2"/>
<polygon class="f-hol" points="243.8,121.8 258,114.2 257.6,130.2"/>
<path class="f-line" d="M288.4,174.1 L229.9,147.4"/>
<polygon class="f-hol" points="217.2,141.6 233.3,140.1 226.6,154.7"/>
<path class="f-line f-dash" d="M199.3,145.7 L300.7,234.6"/>
<polygon class="f-head" points="309,241.8 296.7,239.1 304.6,230"/>
<path class="f-line f-dash" d="M198.3,384.1 L301.6,289.7"/>
<polygon class="f-head" points="309.8,282.3 305.7,294.2 297.6,285.3"/>
<path class="f-line f-dash" d="M218.8,388.9 L277.1,363.7"/>
<polygon class="f-head" points="287.2,359.4 279.5,369.2 274.7,358.2"/>
<path class="f-line f-dash" d="M270.6,416.2 L254,415.2"/>
<polygon class="f-head" points="243,414.5 254.4,409.2 253.6,421.2"/>
<path class="f-line f-dash" d="M292.9,478.3 L221.3,438.5"/>
<polygon class="f-head" points="211.7,433.1 224.2,433.2 218.4,443.7"/>
<path class="f-line" d="M34,313 L34,394"/>
<polygon class="f-hol" points="34,408 26,394 42,394"/>
<ellipse class="f-a" cx="170" cy="120" rx="74" ry="28"/>
<text class="f-m" x="170" y="116.4">Manage the</text>
<text class="f-m" x="170" y="133.4">catalogue</text>
<ellipse class="f-a" cx="332" cy="54" rx="62" ry="28"/>
<text class="f-m" x="332" y="50.4">Add</text>
<text class="f-m" x="332" y="67.4">equipment</text>
<ellipse class="f-a" cx="332" cy="124" rx="62" ry="28"/>
<text class="f-m" x="332" y="120.4">Remove</text>
<text class="f-m" x="332" y="137.4">equipment</text>
<ellipse class="f-a" cx="332" cy="194" rx="62" ry="28"/>
<text class="f-m" x="332" y="190.4">Edit a spec</text>
<text class="f-m" x="332" y="207.4">sheet</text>
<ellipse class="f-a" cx="332" cy="262" rx="58" ry="22"/>
<text class="f-m" x="332" y="266.9">Log in</text>
<ellipse class="f-a" cx="170" cy="410" rx="74" ry="28"/>
<text class="f-m" x="170" y="406.4">Process loan</text>
<text class="f-m" x="170" y="423.4">requests</text>
<ellipse class="f-a" cx="332" cy="340" rx="62" ry="28"/>
<text class="f-m" x="332" y="336.4">View pending</text>
<text class="f-m" x="332" y="353.4">requests</text>
<ellipse class="f-a" cx="332" cy="420" rx="62" ry="28"/>
<text class="f-m" x="332" y="416.4">Accept a</text>
<text class="f-m" x="332" y="433.4">request</text>
<ellipse class="f-a" cx="332" cy="500" rx="62" ry="28"/>
<text class="f-m" x="332" y="496.4">Refuse a</text>
<text class="f-m" x="332" y="513.4">request</text>
<circle class="f-ring" cx="34" cy="230" r="7"/>
<path class="f-rule" d="M34,237 V255 M22,244 H46 M24,269 L34,255 L44,269"/>
<text class="f-s" x="34" y="287.9">Stock</text>
<text class="f-s" x="34" y="304.9">manager</text>
<circle class="f-ring" cx="34" cy="420" r="7"/>
<path class="f-rule" d="M34,427 V445 M22,434 H46 M24,459 L34,445 L44,459"/>
<text class="f-s" x="34" y="477.9">User</text>
<text class="f-xs f-halo" x="251.6" y="217.1">«include»</text>
<text class="f-xs f-halo" x="218.5" y="342.8">«include»</text>
<text class="f-xs f-halo" x="256.4" y="367.2">«include»</text>
<text class="f-xs f-halo" x="256.8" y="411.9">«extend»</text>
<text class="f-xs f-halo" x="236.3" y="478.2">«extend»</text>
</svg>
</figure>
<p class="caption">Part 2 of the same drawing. The three ways to manage the catalogue are special cases. Accept and Refuse are optional extensions of processing. Both cases include Log in.</p>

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

**Decision 2: the manager's goals.** Manage the cars, with two special ways: Add a car and Edit a car. That is a generalisation. View rental statistics is a goal of its own.

**Decision 3: "may optionally produce reports".** "Optionally" means extend. Produce a financial report extends View rental statistics.

<figure class="fig">
<svg viewBox="0 0 410 384" role="img" aria-label="Use cases of the manager">
<rect class="f-box" x="90" y="4" width="316" height="376" rx="6"/>
<text class="f-s f-b f-l" x="100" y="26.9">Car rental</text>
<path class="f-line" d="M47,145 L137.3,88.3"/>
<path class="f-line" d="M47,145 L143,218.6"/>
<path class="f-line" d="M150.2,132.3 L160.6,104.8"/>
<polygon class="f-hol" points="165.5,91.7 168.1,107.7 153.1,102"/>
<path class="f-line" d="M226.7,133.1 L204.1,102.4"/>
<polygon class="f-hol" points="195.9,91.1 210.6,97.6 197.7,107.1"/>
<path class="f-line f-dash" d="M176,306 L176,283"/>
<polygon class="f-head" points="176,272 182,283 170,283"/>
<path class="f-line f-dash" d="M220.5,87 L306.8,131.7"/>
<polygon class="f-head" points="316.6,136.7 304.1,137 309.6,126.3"/>
<path class="f-line f-dash" d="M220.5,221 L306.8,176.3"/>
<polygon class="f-head" points="316.6,171.3 309.6,181.7 304.1,171"/>
<ellipse class="f-a" cx="176" cy="64" rx="78" ry="28"/>
<text class="f-m" x="176" y="60.4">Manage the</text>
<text class="f-m" x="176" y="77.4">cars</text>
<ellipse class="f-a" cx="142" cy="154" rx="48" ry="22"/>
<text class="f-m" x="142" y="158.9">Add a car</text>
<ellipse class="f-a" cx="242" cy="154" rx="48" ry="22"/>
<text class="f-m" x="242" y="158.9">Edit a car</text>
<ellipse class="f-a" cx="176" cy="244" rx="78" ry="28"/>
<text class="f-m" x="176" y="240.4">View rental</text>
<text class="f-m" x="176" y="257.4">statistics</text>
<ellipse class="f-a" cx="176" cy="334" rx="78" ry="28"/>
<text class="f-m" x="176" y="330.4">Produce a</text>
<text class="f-m" x="176" y="347.4">financial report</text>
<ellipse class="f-a" cx="350" cy="154" rx="54" ry="22"/>
<text class="f-m" x="350" y="158.9">Log in</text>
<circle class="f-ring" cx="34" cy="130" r="7"/>
<path class="f-rule" d="M34,137 V155 M22,144 H46 M24,169 L34,155 L44,169"/>
<text class="f-s" x="34" y="187.9">Manager</text>
<text class="f-xs f-halo" x="210" y="293.5">«extend»</text>
<text class="f-xs f-halo" x="294.1" y="109.3">«include»</text>
<text class="f-xs f-halo" x="294.1" y="209.7">«include»</text>
</svg>
</figure>
<p class="caption">The manager. Add and Edit are special cases of Manage the cars. The report is optional after the statistics.</p>

**Decision 4: the employee's goals.** Four plain goals: Record a rental, Record a return, Bill the client, Check car availability. No key word links them, so no arrows between them.

<figure class="fig">
<svg viewBox="0 0 410 356" role="img" aria-label="Use cases of the employee">
<rect class="f-box" x="90" y="4" width="316" height="348" rx="6"/>
<text class="f-s f-b f-l" x="100" y="26.9">Car rental</text>
<path class="f-line" d="M47,171 L144.5,91.6"/>
<path class="f-line" d="M47,171 L107.4,159.3"/>
<path class="f-line" d="M47,171 L125.8,204.6"/>
<path class="f-line" d="M47,171 L150.7,279.5"/>
<path class="f-line f-dash" d="M211.4,91 L309.8,160.4"/>
<polygon class="f-head" points="318.8,166.8 306.3,165.3 313.2,155.5"/>
<path class="f-line f-dash" d="M241.2,161.3 L287.3,172.2"/>
<polygon class="f-head" points="298,174.7 285.9,178 288.6,166.3"/>
<path class="f-line f-dash" d="M241.2,210.7 L287.3,199.8"/>
<polygon class="f-head" points="298,197.3 288.6,205.7 285.9,194"/>
<path class="f-line f-dash" d="M211.4,281 L309.8,211.6"/>
<polygon class="f-head" points="318.8,205.2 313.2,216.5 306.3,206.7"/>
<ellipse class="f-a" cx="176" cy="66" rx="78" ry="28"/>
<text class="f-m" x="176" y="62.4">Record a</text>
<text class="f-m" x="176" y="79.4">rental</text>
<ellipse class="f-a" cx="176" cy="146" rx="78" ry="28"/>
<text class="f-m" x="176" y="142.4">Record a</text>
<text class="f-m" x="176" y="159.4">return</text>
<ellipse class="f-a" cx="176" cy="226" rx="78" ry="28"/>
<text class="f-m" x="176" y="222.4">Bill the</text>
<text class="f-m" x="176" y="239.4">client</text>
<ellipse class="f-a" cx="176" cy="306" rx="78" ry="28"/>
<text class="f-m" x="176" y="302.4">Check car</text>
<text class="f-m" x="176" y="319.4">availability</text>
<ellipse class="f-a" cx="346" cy="186" rx="56" ry="22"/>
<text class="f-m" x="346" y="190.9">Log in</text>
<circle class="f-ring" cx="34" cy="156" r="7"/>
<path class="f-rule" d="M34,163 V181 M22,170 H46 M24,195 L34,181 L44,195"/>
<text class="f-s" x="34" y="213.9">Employee</text>
<text class="f-xs f-halo" x="270.4" y="129.2">«include»</text>
<text class="f-xs f-halo" x="269.6" y="164.5">«include»</text>
<text class="f-xs f-halo" x="269.6" y="220.5">«include»</text>
<text class="f-xs f-halo" x="270.4" y="255.8">«include»</text>
</svg>
</figure>
<p class="caption">The employee. Four plain cases, each including Log in.</p>

**Decision 5: "books after checking availability".** Booking always needs the check, so Book a car online includes Check availability. "May optionally print" gives Print the receipt extends Book.

**Decision 6: "must log in before any operation".** "Must" means include. Every case that an actor starts includes Log in. Drawing that on one page gives too many arrows, so we draw one diagram per actor. That is allowed and the teacher's correction does the same.

<figure class="fig">
<svg viewBox="0 0 410 396" role="img" aria-label="Use cases of the client">
<rect class="f-box" x="90" y="4" width="316" height="388" rx="6"/>
<text class="f-s f-b f-l" x="100" y="26.9">Car rental</text>
<path class="f-line" d="M47,205 L152.3,86.7"/>
<path class="f-line" d="M47,205 L101.8,198.6"/>
<path class="f-line" d="M47,205 L130.7,247.2"/>
<path class="f-line" d="M47,205 L152.3,323.3"/>
<path class="f-line f-dash" d="M307.5,129.6 L229.5,88.3"/>
<polygon class="f-head" points="219.8,83.2 232.3,83 226.7,93.6"/>
<path class="f-line f-dash" d="M254,60 L279,60"/>
<polygon class="f-head" points="290,60 279,66 279,54"/>
<path class="f-line f-dash" d="M197.8,86.9 L322.1,240.5"/>
<polygon class="f-head" points="329,249 317.4,244.3 326.8,236.7"/>
<path class="f-line f-dash" d="M223.3,212.3 L300.2,248.4"/>
<polygon class="f-head" points="310.1,253.1 297.6,253.9 302.7,243"/>
<path class="f-line f-dash" d="M254,270 L279,270"/>
<polygon class="f-head" points="290,270 279,276 279,264"/>
<path class="f-line f-dash" d="M223.3,327.7 L300.2,291.6"/>
<polygon class="f-head" points="310.1,286.9 302.7,297 297.6,286.1"/>
<ellipse class="f-a" cx="176" cy="60" rx="78" ry="28"/>
<text class="f-m" x="176" y="56.4">Book a car</text>
<text class="f-m" x="176" y="73.4">online</text>
<ellipse class="f-a" cx="346" cy="150" rx="56" ry="28"/>
<text class="f-m" x="346" y="146.4">Print the</text>
<text class="f-m" x="346" y="163.4">receipt</text>
<ellipse class="f-a" cx="176" cy="190" rx="78" ry="28"/>
<text class="f-m" x="176" y="186.4">View the</text>
<text class="f-m" x="176" y="203.4">prices</text>
<ellipse class="f-a" cx="176" cy="270" rx="78" ry="28"/>
<text class="f-m" x="176" y="266.4">Cancel a</text>
<text class="f-m" x="176" y="283.4">booking</text>
<ellipse class="f-a" cx="176" cy="350" rx="78" ry="28"/>
<text class="f-m" x="176" y="346.4">View rental</text>
<text class="f-m" x="176" y="363.4">history</text>
<ellipse class="f-a" cx="346" cy="60" rx="56" ry="28"/>
<text class="f-m" x="346" y="56.4">Check</text>
<text class="f-m" x="346" y="73.4">availability</text>
<ellipse class="f-a" cx="346" cy="270" rx="56" ry="22"/>
<text class="f-m" x="346" y="274.9">Log in</text>
<circle class="f-ring" cx="34" cy="190" r="7"/>
<path class="f-rule" d="M34,197 V215 M22,204 H46 M24,229 L34,215 L44,229"/>
<text class="f-s" x="34" y="247.9">Client</text>
<text class="f-xs f-halo" x="277.7" y="98.9">«extend»</text>
<text class="f-xs f-halo" x="272" y="44.5">«include»</text>
<text class="f-xs f-halo" x="207" y="147.8">«include»</text>
<text class="f-xs f-halo" x="266.7" y="229.2">«include»</text>
<text class="f-xs f-halo" x="272" y="286.5">«include»</text>
<text class="f-xs f-halo" x="271" y="321.8">«include»</text>
</svg>
</figure>
<p class="caption">The client. Booking always checks availability first. Printing the receipt is optional.</p>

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
