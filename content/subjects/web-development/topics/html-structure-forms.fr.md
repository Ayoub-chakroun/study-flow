---
id: html-structure-forms
title: Structure HTML, tableaux et formulaires
lang: fr
---

## Learn

### Une page en HTML5

HTML décrit la **structure et le sens** d'une page. CSS décrit l'apparence. Une page minimale :

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My page</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Hello</h1>
</body>
</html>
```

- `<meta charset="UTF-8">` définit l'**encodage des caractères**.
- `<link rel="stylesheet" href="style.css">` relie une feuille de style **externe**. C'est la façon recommandée de séparer le contenu de la mise en page.

### Balises de texte

- `<b>` met seulement le texte en gras. `<strong>` dit que le texte est **important** (sens sémantique). La même idée vaut pour `<i>` et `<em>`.
- `<span>` est un conteneur en ligne. `<div>` est un conteneur de bloc.

### Les balises sémantiques de HTML5

HTML5 a ajouté des balises qui nomment le rôle d'une zone : `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`. Elles n'existaient pas en HTML4. `<div>`, `<span>` et `<table>` existaient déjà en HTML4. Les balises de structure sont `<header>`, `<main>`, `<section>`. `<input>` est un contrôle de formulaire, pas une balise de structure.

### Les médias

`<video controls><source src="video.mp4"></video>` affiche une vidéo avec des boutons de lecture. `autoplay` la lancerait toute seule.

### Les listes

```html
<ol><li>First</li><li>Second</li></ol>   <!-- numérotée -->
<ul><li>Apple</li><li>Pear</li></ul>     <!-- à puces -->
```

### Les tableaux

```html
<table border="1">
  <caption>Marks</caption>
  <tr><th>Name</th><th>Mark</th></tr>
  <tr><td>Sara</td><td>15</td></tr>
  <tr><td colspan="2">Merged cells</td></tr>
</table>
```

- `<caption>` est la **légende d'un tableau**.
- `colspan` fusionne des cellules sur plusieurs colonnes et `rowspan` sur plusieurs lignes.
- Anciens attributs utilisés dans les exercices : `cellspacing` (espace entre les cellules, la largeur de bordure dans l'exercice), `cellpadding` (espace entre le texte et le bord de la cellule), `border`, `width="40%"`, `align="center"`, `bgcolor="silver"` pour l'en-tête.

### Les formulaires

```html
<form action="submit.php" method="post">
  <label for="nom">Name:</label>
  <input type="text" id="nom" name="nom" required>

  <label for="pays">Country:</label>
  <select id="pays" name="pays">
    <optgroup label="Europe">
      <option value="fr">France</option>
      <option value="de">Germany</option>
    </optgroup>
  </select>

  <textarea name="msg"></textarea>
  <input type="submit" value="Send">
</form>
```

- `action` est la page qui reçoit les données. `method` est GET ou POST.
- `<textarea>` est la zone de saisie sur plusieurs lignes. `<optgroup>` regroupe des options.
- Un `<label for="x">` est relié au champ dont l'**id** est `x`. Cliquer sur le label donne le focus au champ.
- `<fieldset>` regroupe des champs liés et `<legend>` est son titre.
- **checkbox** (case à cocher) : on peut en cocher plusieurs. **radio** (bouton radio) : un seul par groupe (même `name`).
- Champs HTML5 : `type="email"` valide le format de l'e-mail, `type="number"` accepte seulement des nombres, `type="range"` affiche un curseur. `type="text"` ne bloque **pas** les caractères spéciaux.

## Learn (beginner)

### La page comme une maison

HTML est le squelette de la maison : les murs, les portes, les pièces. CSS est la peinture et les meubles. Ne peins jamais directement sur le squelette (styles en ligne) : garde la peinture dans un fichier séparé.

### Les balises vont par paires

Une balise s'ouvre et se ferme : `<p>text</p>`. Les balises peuvent se mettre les unes dans les autres comme des boîtes.

### Les formulaires sont des formulaires papier

Un formulaire papier a des cases pour le nom, des cases à cocher et un bouton d'envoi. En HTML, `<input>` crée une case, `<label>` est le texte imprimé à côté, et `action` est l'adresse où le formulaire est envoyé.

### Vérifie-toi

Différence entre `<b>` et `<strong>` ?

<details><summary>Réponse</summary>

`<b>` met seulement le texte en gras. `<strong>` le marque comme important (sens sémantique).

</details>

### En une phrase

HTML donne du sens et une structure au contenu avec des balises, et les formulaires recueillent ce que le visiteur tape et l'envoient à une page.

## Key points

- Relier le CSS avec `<link rel="stylesheet" href="...">`.
- `<meta charset="UTF-8">` fixe l'encodage.
- `<strong>` est sémantique. `<b>` est seulement du style.
- `<caption>` légende un tableau. `colspan`/`rowspan` fusionnent des cellules.
- Formulaire : cible `action`, `method`, `label for` = id du champ.
- radio : un seul choix. checkbox : plusieurs.

## Cards

Q: Quelle balise donne une légende à un tableau ?
A: `<caption>`.

Q: Différence entre `<b>` et `<strong>` ?
A: `<b>` met seulement le texte en gras. `<strong>` le marque comme important (sens sémantique).

Q: Que fait `<meta charset="UTF-8">` ?
A: Il définit l'encodage des caractères de la page.

Q: Comment relier un fichier CSS externe ?
A: `<link rel="stylesheet" href="style.css">`.

Q: Quelle balise crée une zone de saisie sur plusieurs lignes ?
A: `<textarea>`.

Q: Quel attribut de formulaire envoie les données à une autre page ?
A: `action`.

Q: Cite trois balises sémantiques introduites en HTML5.
A: `<header>` (haut de page ou de section), `<nav>` (liens de navigation), `<footer>` (bas), aussi `<main>`, `<section>`, `<article>`, `<aside>`.

Q: À quoi servent `<fieldset>` et `<legend>` ?
A: `<fieldset>` regroupe des champs de formulaire liés et `<legend>` donne un titre au groupe.

Q: Checkbox contre radio ?
A: On peut cocher plusieurs cases à cocher ensemble. Les boutons radio avec le même name ne permettent qu'un seul choix.

Q: Comment fusionner des cellules de tableau ?
A: `colspan` pour les colonnes et `rowspan` pour les lignes.

Q: Qu'est-ce qui regroupe les options d'une liste select ?
A: `<optgroup label="...">`.

## Quiz

### Quelle balise donne une légende à un tableau ?
- [x] `<caption>`
- [ ] `<legend>`
- [ ] `<summary>`
- [ ] `<title>`
> `<legend>` sert pour un fieldset.

### Quelle balise n'existait PAS en HTML4 ?
- [x] `<header>`
- [ ] `<div>`
- [ ] `<table>`
- [ ] `<span>`
> `<header>` est arrivée avec HTML5.

### Quel type de champ valide un format d'e-mail ?
- [ ] `text`
- [x] `email`
- [ ] `range`
> HTML5 le valide automatiquement.

## Practice

1. Corrige ce formulaire : `<form "action"="subscribe.php" method="GET"><label for="newsletter_email">Email:</label><input name="email" id="email" type="text"><input type="button" value="Subscribe"><input type="checkbox" name="optin" value="yes"><label>I accept offers.</label></form>`
   <details><summary>Solution</summary>

   - Le `for` du premier label doit être égal à l'id du champ : utilise `for="email"`.
   - Le bouton doit être `type="submit"` pour envoyer le formulaire.
   - La case à cocher a besoin d'un id et le label a besoin d'un `for` avec le même id.
   - La balise form est fausse : il faut `action="subscribe.php"` sans guillemets autour du nom de l'attribut.
   - GET met l'e-mail dans l'URL, où il est visible et enregistré dans les journaux. Utilise `method="post"` pour les données personnelles.

   ```html
   <form action="subscribe.php" method="post">
     <p>Newsletter signup:</p>
     <label for="email">Email:</label>
     <input type="email" name="email" id="email" required>
     <input type="checkbox" name="optin" id="optin" value="yes">
     <label for="optin">I accept to receive offers.</label>
     <input type="submit" value="Subscribe">
   </form>
   ```

   </details>

2. Écris un formulaire de réservation de vol avec le nom et le prénom, une liste de destinations, une classe (Économique, Affaires, Première) par boutons radio et un bouton Réserver.
   <details><summary>Solution</summary>

   ```html
   <form action="book.php" method="post">
     <label for="nom">Last name</label> <input type="text" id="nom" name="nom" required>
     <label for="prenom">First name</label> <input type="text" id="prenom" name="prenom" required>
     <label for="dest">Destination</label>
     <select id="dest" name="dest">
       <option>Paris</option><option>Tunis</option><option>Rome</option>
     </select>
     <fieldset>
       <legend>Class</legend>
       <input type="radio" name="classe" id="eco" value="eco"><label for="eco">Economy</label>
       <input type="radio" name="classe" id="aff" value="aff"><label for="aff">Business</label>
       <input type="radio" name="classe" id="pre" value="pre"><label for="pre">First</label>
     </fieldset>
     <input type="submit" value="Book">
   </form>
   ```

   Les trois boutons radio partagent un même `name`, donc on ne peut en choisir qu'un.

   </details>
