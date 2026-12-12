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

```mermaid
flowchart LR
  A["<u>alain : Abonne</u><br/>nom = Alain"] --- R["<u>ex1 : Exemplaire</u>"]
  R --- RH["<u>robin : Livre</u><br/>titre = Les Aventures de Robin Hood"]
  F["<u>felix : Abonne</u><br/>nom = Felix"] --- G["<u>ex2 : Exemplaire</u>"]
  G --- GM["<u>guerre : Livre</u><br/>titre = Histoire de la 2e guerre mondiale"]
  F --- H1["<u>ex3 : Exemplaire</u>"]
  H1 --- HP["<u>hp : Livre</u><br/>titre = Harry Potter"]
  H4["<u>ex4 : Exemplaire</u>"] --- HP
```
<p class="caption">Two copies point to the same Harry Potter book: the class diagram needs a Livre class and an Exemplaire class.</p>

The story forces the class diagram: since one title has two copies, you need **Livre** (the title) and **Exemplaire** (a physical copy), with Livre 1 — 1..* Exemplaire, and Abonné 0..1 — 0..* Exemplaire for the loans.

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
