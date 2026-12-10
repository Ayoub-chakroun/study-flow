---
id: html-structure-forms
title: HTML structure, tables and forms
lang: en
minutes: 30
tags: [html, forms, tables, semantic]
---

## Learn

### A page in HTML5

HTML describes the **structure and meaning** of a page. CSS describes the look. A minimal page:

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

- `<meta charset="UTF-8">` defines the **character encoding**.
- `<link rel="stylesheet" href="style.css">` links an **external** style sheet. This is the recommended way to separate content from layout.

### Text tags

- `<b>` only makes text bold. `<strong>` says the text is **important** (semantic meaning). The same idea holds for `<i>` and `<em>`.
- `<span>` is an inline container. `<div>` is a block container.

### Semantic tags of HTML5

HTML5 added tags that name the role of a zone: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`. They were not in HTML4. `<div>`, `<span>` and `<table>` already existed in HTML4. Structure tags are `<header>`, `<main>`, `<section>`. `<input>` is a form control, not a structure tag.

### Media

`<video controls><source src="video.mp4"></video>` shows a video with play controls. `autoplay` would start it by itself.

### Lists

```html
<ol><li>First</li><li>Second</li></ol>   <!-- numbered -->
<ul><li>Apple</li><li>Pear</li></ul>     <!-- bullets -->
```

### Tables

```html
<table border="1">
  <caption>Marks</caption>
  <tr><th>Name</th><th>Mark</th></tr>
  <tr><td>Sara</td><td>15</td></tr>
  <tr><td colspan="2">Merged cells</td></tr>
</table>
```

- `<caption>` is the **legend of a table**.
- `colspan` merges cells across columns and `rowspan` merges them across rows.
- Old attributes used in the exercises: `cellspacing` (space between cells, the border width in the exercise), `cellpadding` (space between text and cell edge), `border`, `width="40%"`, `align="center"`, `bgcolor="silver"` for the header.

### Forms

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

- `action` is the page that receives the data. `method` is GET or POST.
- `<textarea>` is the multi-line input. `<optgroup>` groups options.
- A `<label for="x">` is linked to the field whose **id** is `x`. Clicking the label focuses the field.
- `<fieldset>` groups related fields and `<legend>` is its title.
- **checkbox**: several can be ticked. **radio**: only one of a group (same `name`).
- HTML5 inputs: `type="email"` validates the email format, `type="number"` accepts numbers only, `type="range"` shows a slider. `type="text"` does **not** block special characters.

## Learn (beginner)

### The page as a house

HTML is the skeleton of the house: walls, doors, rooms. CSS is the paint and furniture. Never paint on the skeleton itself (inline styles): keep the paint in a separate file.

### Tags come in pairs

A tag opens and closes: `<p>text</p>`. Tags can sit inside each other like boxes.

### Forms are paper forms

A paper form has boxes for name, tick boxes and a send button. In HTML `<input>` makes a box, `<label>` is the printed text next to it, and `action` is the address the form is posted to.

### Check yourself

Difference between `<b>` and `<strong>`?

<details><summary>Answer</summary>

`<b>` only makes text bold. `<strong>` marks it as important (semantic meaning).

</details>

### In one sentence

HTML gives meaning and structure to content with tags, and forms collect what the visitor types and send it to a page.

## Key points

- Link CSS with `<link rel="stylesheet" href="...">`.
- `<meta charset="UTF-8">` sets the encoding.
- `<strong>` is semantic. `<b>` is only style.
- `<caption>` legends a table. `colspan`/`rowspan` merge cells.
- Form: `action` target, `method`, `label for` = input id.
- radio: one choice. checkbox: many.

## Cards

Q: Which tag gives a table a legend?
A: `<caption>`.

Q: Difference between `<b>` and `<strong>`?
A: `<b>` only makes text bold. `<strong>` marks it as important (semantic meaning).

Q: What does `<meta charset="UTF-8">` do?
A: It defines the character encoding of the page.

Q: How do you link an external CSS file?
A: `<link rel="stylesheet" href="style.css">`.

Q: Which tag creates a multi-line text input?
A: `<textarea>`.

Q: Which form attribute sends the data to another page?
A: `action`.

Q: Name three semantic tags introduced in HTML5.
A: `<header>` (top of page or section), `<nav>` (navigation links), `<footer>` (bottom), also `<main>`, `<section>`, `<article>`, `<aside>`.

Q: What are `<fieldset>` and `<legend>` for?
A: `<fieldset>` groups related form fields and `<legend>` gives the group a title.

Q: Checkbox versus radio?
A: Several checkboxes can be ticked together. Radio buttons with the same name allow only one choice.

Q: How do you merge table cells?
A: `colspan` for columns and `rowspan` for rows.

Q: What groups the options of a select list?
A: `<optgroup label="...">`.

## Quiz

### Which tag gives a legend to a table?
- [x] `<caption>`
- [ ] `<legend>`
- [ ] `<summary>`
- [ ] `<title>`
> `<legend>` is for a fieldset.

### Which tag did NOT exist in HTML4?
- [x] `<header>`
- [ ] `<div>`
- [ ] `<table>`
- [ ] `<span>`
> `<header>` came with HTML5.

### Which input type validates an e-mail format?
- [ ] `text`
- [x] `email`
- [ ] `range`
> HTML5 validates it automatically.

## Practice

1. Fix this form: `<form "action"="subscribe.php" method="GET"><label for="newsletter_email">Email:</label><input name="email" id="email" type="text"><input type="button" value="Subscribe"><input type="checkbox" name="optin" value="yes"><label>I accept offers.</label></form>`
   <details><summary>Solution</summary>

   - The `for` of the first label must equal the input id: use `for="email"`.
   - The button must be `type="submit"` so that it sends the form.
   - The checkbox needs an id and the label needs `for` with the same id.
   - The form tag is wrong: it must be `action="subscribe.php"` without quotes around the attribute name.
   - GET puts the e-mail in the URL where it is visible and logged. Use `method="post"` for personal data.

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

2. Write a flight booking form with first and last name, a destination list, a class (Economy, Business, First) by radio buttons and a Book button.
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

   The three radios share one `name`, so only one can be chosen.

   </details>
