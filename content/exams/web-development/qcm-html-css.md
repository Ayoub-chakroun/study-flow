---
id: web-qcm-html-css
subject: web-development
type: past-exam
kind: td
year: 2026
session: QCM and exercises, 07/03/2026
duration_min: 60
lang: fr
source: ISIMM L2 Info, Web Development, QCM and exercises sheet of 07/03/2026 (solutions written for this app, check with your teacher; exercises 3 to 10 show pictures that are not reproduced here)
---

## Terms

balise :: tag
légende :: caption
feuille de style externe :: external style sheet
pseudo-classe :: pseudo-class
zone de saisie multiligne :: multi-line input area
liste déroulante :: drop-down list
bouton radio / case à cocher :: radio button / checkbox
fusion de cellules :: cell merging
balise sémantique :: semantic tag

### Exercice 1 : QCM (16 questions)
topics: [html-structure-forms, css-essentials]

Répondre aux 16 questions à choix multiples (HTML5, CSS, formulaires).

<details><summary>Solution</summary>

1. **A.** `<caption>` is the legend of a table.
2. **B.** `<b>` only bolds, `<strong>` indicates importance (semantic).
3. **B.** `<video controls><source src="video.mp4"></video>` shows controls and does not autoplay.
4. **C.** `<link rel="stylesheet" href="style.css">`.
5. **A.** `<header>` is new in HTML5.
6. **C.** It defines the character encoding.
7. **B.** `<textarea>`.
8. **B.** `action` gives the page that receives the data.
9. **C.** `em` is relative to the parent font size.
10. **B.** `display: inline` turns a block element into an inline one.
11. **C.** Bold on the first `<li>` inside the element with id menu.
12. **C.** `border-radius`.
13. **B.** `absolute` is relative to the nearest positioned ancestor.
14. **D.** `:active` matches a link at the moment of the click.
15. **A, B and D are true.** `email` validates the format, `number` accepts only numbers, `range` is a slider. C is false: `text` allows special characters.
16. **A, B and C.** `<header>`, `<main>` and `<section>` are structure tags. `<input>` is a form control.

</details>

### Exercice 2 : Questions de cours
topics: [css-essentials, html-structure-forms]

1. Quelle est la méthode la plus recommandée pour séparer le contenu de la mise en page ?
2. Quelle est la différence entre les sélecteurs CSS : #id, .class, element, element.class, element > element ?
3. Citer 3 balises HTML sémantiques introduites en HTML5 et leur rôle.

<details><summary>Solution</summary>

1. Put the layout in an **external CSS file** linked with `<link rel="stylesheet">`, and keep only content and structure in the HTML.
2. `#id` is the unique element with that id. `.class` is every element with that class. `element` is every element of that tag. `element.class` is elements of that tag that have that class. `element > element` is the second element when it is a direct child of the first.
3. `<header>`: introduction or top of a page or section. `<nav>`: group of navigation links. `<footer>`: bottom of a page or section (authors, contact). Others: `<main>` main content, `<section>` thematic block, `<article>` independent content, `<aside>` side content.

</details>

### Exercice 3 : Formulaire à compléter
topics: [html-structure-forms]

Compléter les balises manquantes :

```html
<form action="submit.php" method="post">
  <label for="nom">Nom :</label>
  <input type="text" id="nom" name="nom" required>
  <label for="pays">Pays :</label>
  <select id="pays" name="pays">
    <_____ label="Europe">
      <option value="fr">France</option>
      <option value="de">Allemagne</option>
    </_____>
  </select>
  <input type="submit" value="Envoyer">
</form>
```

<details><summary>Solution</summary>

Replace the blanks with `optgroup`: `<optgroup label="Europe">` and `</optgroup>`. It groups options under a title in the drop-down list.

</details>

### Exercice 4 : Quel est le rendu ?
topics: [html-structure-forms]

```html
<p>
  Ce texte est <span style="color:red;">rouge</span>
  et <span style="color:blue; font-weight:bold;">bleu gras</span>.
</p>
```

<details><summary>Solution</summary>

One paragraph: "Ce texte est rouge et bleu gras." with the word "rouge" in red and the words "bleu gras" in blue and bold. `<span>` is inline, so everything stays on the same line.

</details>

### Exercice 5 : Formulaire de newsletter à corriger
topics: [html-structure-forms]

```html
<form "action"="subscribe.php" method="GET">
  <p>Inscription à la newsletter :</p>
  <label for="newsletter_email">Email:</label>
  <input name="email" id="email" type="text">
  <input type="button" value="S'inscrire">
  <input type="checkbox" name="optin" value="yes">
  <label>J'accepte de recevoir des offres promotionnelles.</label>
</form>
```

a. Corriger la liaison entre le premier label et son champ. b. Corriger la sémantique du bouton. c. Corriger la liaison de la case à cocher et de son label. d. Trouver l'erreur dans `<form>`. e. Améliorer l'attribut method. f. Écrire le code final.

<details><summary>Solution</summary>

a. `for="newsletter_email"` does not match the input id `email`. Use `for="email"`.

b. A `type="button"` does nothing by itself. Use `type="submit"` so that it sends the form.

c. The checkbox has no id and the label has no `for`. Add `id="optin"` and `for="optin"`.

d. The attribute name is quoted: `"action"="subscribe.php"`. It must be `action="subscribe.php"`.

e. GET puts the e-mail in the URL (visible, stored in history and logs, length limited). Use `method="post"` for personal data.

f. Final code:

```html
<form action="subscribe.php" method="post">
  <p>Inscription à la newsletter :</p>
  <label for="email">Email :</label>
  <input type="email" name="email" id="email" required>
  <input type="checkbox" name="optin" id="optin" value="yes">
  <label for="optin">J'accepte de recevoir des offres promotionnelles.</label>
  <input type="submit" value="S'inscrire">
</form>
```

</details>
