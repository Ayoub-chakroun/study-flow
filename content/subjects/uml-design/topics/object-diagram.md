---
id: object-diagram
title: Object diagrams
lang: en
minutes: 20
tags: [uml, object-diagram, class-diagram]
prereqs: [class-diagram]
sources:
  - title: Conception Orientée Objet, chapitre 3 (diagramme de classes et diagramme d'objets)
    url: https://drive.google.com/file/d/1nK_hvRkeM3KYW-YhVsHAuH8ND2P_eE01/view
  - title: DS UML 2026 (étude de cas, partie 3 diagramme d'objets)
    url: https://drive.google.com/file/d/1b4iR-c3-RwBaZefxICR2rNPyCIVbtdBW/view
---

## Learn

A **class diagram** models the **rules**. An **object diagram** models **facts**: real objects and their links, frozen at one moment. Your teacher asks for one in the DS after the class diagram, using a short story with names and values.

### What it is for

- To illustrate a class diagram with a concrete example that explains it.
- To show details you can't see in the class diagram.
- To model a special case or an exception that the class diagram doesn't generalise.

### How to draw it

| Element | In a class diagram | In an object diagram |
| --- | --- | --- |
| Box name | `Collaborateur` | `medsaid : Collaborateur`, **underlined** |
| Attributes | `nom : String` | `nom = "Ben Said"` (a value) |
| Methods compartment | shown | **never shown** |
| Relations | associations with multiplicities | **links**, no multiplicities |
| Generalisation | drawn | **never drawn** |

- The name is `instanceName : ClassName`, underlined. You can write `: ClassName` alone for an anonymous object.
- An attribute you don't know can be left out: the object is then **partially defined**.
- Each link is an instance of an association, so it must match one in the class diagram.
- For inheritance, use the **subclass** as the object's class and give it the inherited attributes too.
- You may draw an `<<instance of>>` dependency from an object to its class.

### Worked example (course, library activity)

The library has "Robin Hood", "Histoire de la 2e guerre mondiale" and two copies of "Harry Potter". Alain borrowed Robin Hood. Félix borrowed the war history book and one copy of Harry Potter.

<figure class="fig">
<svg viewBox="0 0 340 574" role="img" aria-label="Library objects and their links">
<rect class="f-box" x="20" y="2" width="300" height="66" rx="4"/>
<text class="f-b" x="170" y="27.6">alain : Abonne</text>
<path class="f-rule" d="M102.4,30.8 H237.6"/>
<text class="f-s" x="170" y="50.9">name = Alain</text>
<path class="f-line" d="M170,68 V90"/>
<rect class="f-box" x="85" y="90" width="170" height="40" rx="4"/>
<text class="f-m f-b" x="170" y="114.9">ex1 : Exemplaire</text>
<path class="f-rule" d="M101.5,117.7 H238.5"/>
<path class="f-line" d="M170,130 V152"/>
<rect class="f-box" x="20" y="152" width="300" height="66" rx="4"/>
<text class="f-b" x="170" y="177.6">robin : Livre</text>
<path class="f-rule" d="M113.0,180.8 H227.0"/>
<text class="f-s" x="170" y="200.9">title = Les Aventures de Robin Hood</text>
<rect class="f-box" x="20" y="248" width="300" height="66" rx="4"/>
<text class="f-b" x="170" y="273.6">felix : Abonne</text>
<path class="f-rule" d="M104.9,276.8 H235.1"/>
<text class="f-s" x="170" y="296.9">name = Felix</text>
<path class="f-line" d="M120,314 L87,342 M220,314 L253,342"/>
<rect class="f-box" x="8" y="342" width="158" height="40" rx="4"/>
<text class="f-m f-b" x="87" y="366.9">ex2 : Exemplaire</text>
<path class="f-rule" d="M18.5,369.7 H155.5"/>
<rect class="f-box" x="174" y="342" width="158" height="40" rx="4"/>
<text class="f-m f-b" x="253" y="366.9">ex3 : Exemplaire</text>
<path class="f-rule" d="M184.5,369.7 H321.5"/>
<path class="f-line" d="M87,382 V408 M253,382 V408"/>
<rect class="f-box" x="8" y="408" width="158" height="86" rx="4"/>
<text class="f-m f-b" x="87" y="432.9">guerre : Livre</text>
<path class="f-rule" d="M31.2,435.7 H142.8"/>
<text class="f-xs" x="87" y="456.6">title = Histoire de la</text>
<text class="f-xs" x="87" y="476.6">2e guerre mondiale</text>
<rect class="f-box" x="174" y="408" width="158" height="66" rx="4"/>
<text class="f-m f-b" x="253" y="432.9">hp : Livre</text>
<path class="f-rule" d="M214.2,435.7 H291.8"/>
<text class="f-xs" x="253" y="456.6">title = Harry Potter</text>
<path class="f-line" d="M253,474 V500"/>
<rect class="f-box" x="174" y="500" width="158" height="40" rx="4"/>
<text class="f-m f-b" x="253" y="524.9">ex4 : Exemplaire</text>
<path class="f-rule" d="M184.5,527.7 H321.5"/>
<text class="f-xs" x="170" y="566.5">ex3 and ex4: two copies of the same book</text>
</svg>
</figure>
<p class="caption">Two copies point to the same Harry Potter book: the class diagram needs a Livre class and an Exemplaire class.</p>

The story forces the class diagram. One title has two copies, so you need **Livre** (the title) and **Exemplaire** (a physical copy). The links are Livre 1 — 1..* Exemplaire, and Abonné 0..1 — 0..* Exemplaire for the loans.

<details><summary>Check yourself: why is there no multiplicity on the links?</summary>

A link joins two specific objects. Multiplicities count how many objects **can** be linked, which is a rule, so they only belong in the class diagram.

</details>

### Common mistakes

- Forgetting to underline the object name, or writing only the class name.
- Drawing methods or multiplicities.
- Drawing an inheritance arrow between objects.
- Creating a link that has no matching association in the class diagram.

## Learn (beginner)

### Rules versus a photo

A class diagram is like the rules of a school: "a student belongs to one class, a class has many students". An object diagram is a **photo** taken on one day: "Sami is in class 2B, and so is Lina". The photo must respect the rules, but it shows real names and values.

### Turning a story into a photo

1. Underline every **named thing** in the story: a person, a product, a service. Each becomes a box.
2. Write its name as `name : Class` and underline it.
3. Fill in the values the story gives: `email = "..."`, `etat = neuf`.
4. Draw a line for each relation the story mentions: "works in", "borrowed", "validated by".

### What you never draw

No methods, no multiplicities, no inheritance arrows. If an object is a Collaborateur, just name its class Collaborateur and list all its values, including those inherited from Utilisateur.

### Check yourself

<details><summary>How do you write an object "ahmed" of class Gestionnaire?</summary>

`ahmed : Gestionnaire`, underlined, with its values: `matricule = G123`, `niveauAcces = 2`, and so on.

</details>

### In one sentence

An object diagram is a photo of the class diagram: underlined `name : Class` boxes with values, linked without multiplicities or inheritance.

## Key points

- Class diagram = rules; object diagram = facts at one moment.
- Object name: `name : Class`, underlined.
- Attributes get values; unknown values can be left out (partially defined object).
- No methods compartment, no multiplicities, no generalisation.
- Each link is an instance of an association of the class diagram.
- Optional: an `<<instance of>>` dependency to the class.

## Cards

Q: Difference between a class diagram and an object diagram?
A: The class diagram models rules (classes, associations, multiplicities); the object diagram models facts (instances and links at one moment).

Q: How is an object named in an object diagram?
A: `instanceName : ClassName`, underlined.

Q: Which parts of a class box disappear in an object diagram?
A: The methods compartment; attributes keep only their values.

Q: Are multiplicities drawn in an object diagram?
A: No, links join specific objects.

Q: Is generalisation drawn in an object diagram?
A: No, never. The object takes its most specific class.

Q: What is a partially defined object?
A: An object whose attribute values are not all given.

Q: Three uses of an object diagram?
A: Illustrate the class diagram with an example, show details the class diagram hides, and model special cases or exceptions.

## Quiz

### Which box is correct for an object of class Service?
- [ ] `Service` with `code : String`
- [x] `srd : Service` underlined, with `code = SRD`
- [ ] `srd : Service` with `+getCode()`
> An object has an underlined `name : Class` and attribute values, never methods.

### In an object diagram, you see `1..*` on a link. What is wrong?
- [x] Multiplicities are not drawn on links
- [ ] Nothing, it's required
- [ ] It should be `*`
> Links connect specific objects; counting belongs to the class diagram.

### Collaborateur inherits from Utilisateur. How do you draw medsaid?
- [ ] Two boxes linked by an inheritance arrow
- [x] One box `medsaid : Collaborateur` with all its attributes
- [ ] One box `medsaid : Utilisateur`
> Generalisation is never drawn: use the most specific class and give it the inherited values too.

## Practice

1. A hotel has rooms 101 (double, 80 D) and 102 (single, 50 D). Mme Trabelsi stays in room 101. Draw the object diagram.
   <details><summary>Solution</summary>

   Boxes: `h : Hotel`, `c101 : Chambre` (`numero = 101`, `typeLit = double`, `prix = 80`), `c102 : Chambre` (`numero = 102`, `typeLit = simple`, `prix = 50`), `p : Personne` (`nom = Trabelsi`). Links: `h`–`c101`, `h`–`c102` (composition instances), and `p`–`c101` (occupation). All names underlined, no methods, no multiplicities.

   </details>

2. Why does the library story need two classes, Livre and Exemplaire?
   <details><summary>Solution</summary>

   Harry Potter has two copies. They share the title but are different physical objects, and only one is borrowed. So the title (Livre) and the copy (Exemplaire) must be separate classes.

   </details>
