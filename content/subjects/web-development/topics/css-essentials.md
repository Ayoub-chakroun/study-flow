---
id: css-essentials
title: CSS essentials
lang: en
minutes: 25
tags: [css, selectors, box-model, position]
---

## Learn

### What CSS does

CSS controls the presentation. Three ways to add it: an external file (best, it separates content from layout), a `<style>` block, or inline `style="..."` attributes.

### Selectors

| Selector | Meaning |
| --- | --- |
| `p` | every `<p>` element |
| `.menu` | every element with class="menu" |
| `#top` | the one element with id="top" |
| `p.menu` | `<p>` elements that have class menu |
| `ul > li` | `<li>` that are direct children of `<ul>` |
| `#menu li:first-child` | the first `<li>` inside the element with id menu |

An id is unique. A class can be reused.

### Pseudo-classes for links

- `:link` unvisited, `:visited` visited, `:hover` mouse over, `:focus` has focus, `:active` **at the moment of the click**.

### Units

`px` is fixed. `em` is **relative to the font size of the parent**. `%` is relative to the parent size. `pt` is a print point.

### Useful properties

- `font-weight: bold;` for bold text.
- `border-radius: 10px;` rounds the corners.
- `display`: `block` takes a full line, `inline` flows with text, `inline-block` flows but accepts width and height. To turn a block element into an inline element use `display: inline`.

### The box model

Every element is a box: content, then `padding`, then `border`, then `margin` outside.

### Position

- `static`: normal flow (default).
- `relative`: shifted from its normal place.
- `absolute`: placed relative to the **nearest positioned ancestor** (not to the browser window unless there is none).
- `fixed`: placed relative to the window.

## Learn (beginner)

### Paint for the house

If HTML is the house, CSS is the paint. A rule says "which things" (the selector) and "what style" (the properties):

```css
p { color: blue; }
```

Read it as: all paragraphs get blue text.

### Class and id

An id is like a passport number: only one element has it. A class is like a club badge: many elements can wear it.

### The box

Imagine a gift: the present is the content, the bubble wrap is padding, the box is the border, and the space to the next gift is the margin.

### Check yourself

Difference between `#id`, `.class` and `element`?

<details><summary>Answer</summary>

`#id` selects the one element with that id, `.class` selects all elements with that class, and a bare element name selects every element of that type.

</details>

### In one sentence

CSS selects elements and sets their look, with a box around every element.

## Key points

- Best practice: external CSS file.
- `#id` unique, `.class` reusable, `a > b` direct children.
- `em` is relative to the parent font size.
- `:active` is the moment of the click.
- `position: absolute` is relative to the nearest positioned parent.
- `border-radius` rounds corners.

## Cards

Q: What is the recommended way to separate content from layout?
A: Put the CSS in an external style sheet linked with `<link>`.

Q: Difference between `#id`, `.class` and `element`?
A: `#id` selects the one element with that id, `.class` selects all elements with that class, and a bare element name selects every element of that type.

Q: What does `element.class` select?
A: Elements of that type that have the class, for example `p.menu`.

Q: What does `a > b` select?
A: Every `b` that is a direct child of `a`.

Q: What does `#menu li:first-child { font-weight: bold; }` do?
A: It bolds the first `<li>` inside the element that has id menu.

Q: Which unit is relative to the parent font size?
A: `em`.

Q: Which pseudo-class targets a link at the moment of the click?
A: `:active`.

Q: What does `position: absolute` mean?
A: The element is placed relative to its nearest positioned ancestor.

Q: Which property rounds corners?
A: `border-radius`.

Q: What is the box model order from inside out?
A: Content, padding, border, margin.

## Quiz

### Which unit depends on the parent's font size?
- [ ] px
- [ ] pt
- [x] em
> `em` is relative.

### Which pseudo-class matches a link while clicked?
- [ ] :hover
- [ ] :visited
- [x] :active
- [ ] :focus
> :hover is mouse over only.

### `position: absolute` places an element relative to...
- [ ] The browser window always
- [x] Its nearest positioned ancestor
- [ ] The centre of the page
> If no ancestor is positioned, the page is used.

## Practice

1. Differences between `#id`, `.class`, `element`, `element.class` and `element > element`?
   <details><summary>Solution</summary>

   `#id`: the unique element with that id. `.class`: all elements that have the class. `element`: all elements of that tag. `element.class`: only the elements of that tag that also have the class. `element > element`: the second one only when it is a direct child of the first (not a deeper descendant).

   </details>

2. Write CSS that makes every link inside the element with id "menu" bold with a 5px rounded blue border.
   <details><summary>Solution</summary>

   ```css
   #menu a {
     font-weight: bold;
     border: 2px solid blue;
     border-radius: 5px;
   }
   ```

   </details>
