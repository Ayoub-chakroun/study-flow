---
id: typescript-types
title: TypeScript types
lang: en
minutes: 25
tags: [typescript, types]
prereqs: [javascript-basics]
---

## Learn

In JavaScript, `user.nmae` is a bug you find when a user clicks a button. In TypeScript, the editor underlines it before you save. Types describe the shape of your data, and the compiler checks every use.

### Basic annotations

```ts
let count: number = 0;
const names: string[] = ['Ana', 'Sami'];

function total(prices: number[], discount = 0): number {
  return prices.reduce((a, b) => a + b, 0) * (1 - discount);
}
```

You rarely need to write types for local variables. TypeScript **infers** them. Write them on function parameters, return values and shared data.

### Describing objects

```ts
interface Expense {
  id: number;
  label: string;
  amount: number;
  paidBy: string;
  note?: string;          // optional
  readonly createdAt: Date;
}
```

`type` can do the same, and also names unions and other combinations. Teams usually pick one style for objects.

### Union types and narrowing

A union says "one of these". Narrowing is checking which one you have.

```ts
type Result =
  | { ok: true; data: Expense[] }
  | { ok: false; error: string };

function show(r: Result) {
  if (r.ok) {
    console.log(r.data.length);   // here TypeScript knows data exists
  } else {
    console.log(r.error);         // here it knows error exists
  }
}
```

The shared field `ok` is called a **discriminant**. This pattern replaces a lot of null checks.

```mermaid
flowchart TD
  R["r: Result"] --> Q{"r.ok?"}
  Q -- true --> A["r.data exists"]
  Q -- false --> B["r.error exists"]
```

<p class="caption">Checking the shared field narrows the union, so each branch knows which fields exist.</p>

### Generics: types with a parameter

```ts
function first<T>(items: T[]): T | undefined {
  return items[0];
}
const e = first(expenses);   // e is Expense | undefined
const n = first([1, 2, 3]);  // n is number | undefined
```

### Utility types

| Type | Gives |
| --- | --- |
| `Partial<Expense>` | Every field optional, handy for updates |
| `Pick<Expense, 'id' \| 'label'>` | Only those fields |
| `Omit<Expense, 'id'>` | Everything except id, handy for "create" input |
| `Record<string, number>` | An object map from strings to numbers |

### Worked example: typing an API response

1. The API returns JSON, which TypeScript sees as `any`. That turns checking off.
2. Say what you expect: `const data: unknown = await res.json();`
3. `unknown` forces you to check before use. Validate it with a schema library such as Zod:

```ts
const ExpenseSchema = z.object({ id: z.number(), label: z.string(), amount: z.number() });
const expenses = z.array(ExpenseSchema).parse(data);   // throws if the shape is wrong
```

4. Now `expenses` has a real type, and bad data fails loudly at the edge instead of deep in your UI.

### Turn on strict mode

In `tsconfig.json`, `"strict": true` turns on null checks and other rules. Without it, TypeScript misses many real bugs.

<details><summary>Check yourself: what type does Omit<Expense, 'id' | 'createdAt'> describe, and when would you use it?</summary>

An Expense without `id` and `createdAt`. It is the input for creating an expense, since the server sets those two fields.

</details>

### Common mistakes

- Writing `any` to silence an error. Use `unknown` and check.
- Using `as Expense` to force a type. It tells the compiler to trust you, and it checks nothing at runtime.
- Thinking types exist at runtime. They are removed when the code is compiled.

In one sentence: describe your data with interfaces and unions, narrow before use, and validate anything that comes from outside.

## Key points

- Annotate parameters, return values and shared data; let local types be inferred
- Interfaces describe object shapes; ? marks optional fields
- Union types plus narrowing replace many null checks
- Generics write one function for many types
- Prefer unknown to any, and validate outside data
- Types disappear at runtime; turn on strict mode

## Explain it back

Explain why `as Expense` on API data is risky, and what to do instead.

## Cards

Q: What is the difference between any and unknown?
A: any turns checking off. unknown makes you check the value before using it.

Q: What does Partial<T> do?
A: Makes every field of T optional.

Q: What is narrowing?
A: Using a check (like if, typeof or a shared field) so TypeScript knows which type of a union you have.

Q: Do TypeScript types exist when the code runs?
A: No. They are removed when compiling, so outside data must be validated.

Q: What does `function first<T>(items: T[]): T` mean?
A: A generic function: it works for any type T and returns that same type.

Q: Which tsconfig option turns on null checks and other important rules?
A: "strict": true

## Quiz

### Which type fits the input of "create an expense", where the server makes the id?
- [ ] Partial<Expense>
- [x] Omit<Expense, 'id'>
- [ ] Record<string, Expense>

### You write `const e = data as Expense` on API data and the API sends a different shape. What happens?
- [ ] The compiler throws an error
- [x] Nothing checks it, and the bug appears later in the UI
- [ ] TypeScript converts the data

## Practice

1. Write a type for a payment that is either cash with an amount, or card with an amount and the last four digits, and a function that prints a label for each.
   <details><summary>Solution</summary>`type Payment = { kind: 'cash'; amount: number } | { kind: 'card'; amount: number; last4: string };` then `function label(p: Payment) { return p.kind === 'card' ? `Card ${p.last4}` : 'Cash'; }`</details>
