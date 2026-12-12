---
id: react-components-state
title: React components and state
lang: en
minutes: 25
tags: [react, components, state, hooks]
prereqs: [javascript-arrays-objects]
---

## Learn

React builds a page out of **components**: functions that take data and return what the screen should show. When the data changes, React redraws only what changed. You describe the result, not the steps to update the page.

### A component

```tsx
type Props = { label: string; amount: number };

function ExpenseRow({ label, amount }: Props) {
  return (
    <li>
      {label}: <strong>{amount.toFixed(2)} €</strong>
    </li>
  );
}
```

The HTML-like syntax is JSX. Curly braces hold any JavaScript expression. **Props** are the inputs, and a component must never change its own props.

### State with useState

State is data that a component remembers between redraws.

```tsx
function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>Clicked {count} times</button>;
}
```

Calling `setCount` tells React to run the function again with the new value. Never change state directly, as in `count++`. React would not notice.

### Lists and keys

```tsx
<ul>
  {expenses.map((e) => <ExpenseRow key={e.id} label={e.label} amount={e.amount} />)}
</ul>
```

`key` lets React match each row between redraws. Use a stable id, not the array index, when rows can be added, removed or sorted.

### Lifting state up

Two components that need the same data should not each keep a copy. Move the state to their closest shared parent and pass it down as props, with a function to change it.

```mermaid
flowchart TD
  A["BudgetPage (holds expenses)"] --> B["ExpenseForm (gets onAdd)"]
  A --> C["ExpenseList (gets expenses)"]
  A --> D["Total (gets expenses)"]
```

### Derived values: do not store them

The total is computed from the expenses. Calculate it while rendering:

```tsx
const total = expenses.reduce((sum, e) => sum + e.amount, 0);
```

Storing it in its own state means two sources of truth that can disagree.

### Updating arrays and objects

State must be replaced, not changed in place:

```tsx
setExpenses([...expenses, newExpense]);                    // add
setExpenses(expenses.filter((e) => e.id !== id));          // remove
setExpenses(expenses.map((e) => e.id === id ? { ...e, amount } : e)); // edit
```

### useEffect, only for the outside world

`useEffect` runs code after a render, to sync with something outside React: a timer, a subscription, the page title. It is not for computing values. Many effects in beginner code are derived values in disguise.

<details><summary>Check yourself: expenses.push(newExpense) followed by setExpenses(expenses) does not update the screen. Why?</summary>

The same array was changed in place, so React sees the same reference and skips the redraw. Pass a new array: `setExpenses([...expenses, newExpense])`.

</details>

### Common mistakes

- Changing state in place with `push` or `obj.x = 1`.
- Storing values that can be computed.
- Using the array index as a key in a list that changes.
- Reaching for useEffect to "update" state from other state.

In one sentence: components are functions of props and state, state is replaced not changed, and shared state lives in the closest common parent.

## Key points

- A component is a function that returns JSX from props and state
- useState keeps data between renders; set it, never change it directly
- Lists need stable keys
- Lift shared state to the closest common parent
- Compute derived values during render instead of storing them
- useEffect is only for syncing with things outside React

## Explain it back

Explain why storing the total of a list in its own state causes bugs, and what to do instead.

## Cards

Q: What are props?
A: The inputs a parent passes to a component. The component must not change them.

Q: What happens when you call a state setter?
A: React runs the component again with the new value and updates the page.

Q: Why do list items need a key?
A: So React can match each item between renders when the list changes.

Q: What does "lifting state up" mean?
A: Moving shared state to the closest common parent and passing it down.

Q: How do you add an item to an array in state?
A: setItems([...items, newItem])

Q: What is useEffect for?
A: Syncing with something outside React, such as a timer or a subscription.

## Quiz

### A list and a total both need the expenses. Where should the expenses live?
- [ ] In the list, copied into the total
- [x] In their closest shared parent, passed down as props
- [ ] In a global variable

### Which update is correct?
- [ ] expenses.push(e); setExpenses(expenses)
- [x] setExpenses([...expenses, e])
- [ ] expenses = [...expenses, e]

## Practice

1. Build a to-do list with an input, an Add button, a list where each item can be deleted, and a count of items left.
   <details><summary>Solution</summary>Keep `const [todos, setTodos] = useState<{id:number;text:string}[]>([])` in the parent. Add with `setTodos([...todos, { id: Date.now(), text }])`, delete with `filter`, and compute the count as `todos.length` during render.</details>
