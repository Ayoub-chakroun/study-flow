---
id: react-data-forms
title: Loading data and forms in React
lang: en
minutes: 25
tags: [react, fetch, forms, data]
prereqs: [react-components-state]
---

## Learn

A real app talks to a server. It shows a spinner while loading, shows an error when the request fails, and sends forms back. Each request has three states, and your screen must handle all three.

### The three states of a request

| State | What the user sees |
| --- | --- |
| Loading | A spinner or placeholder |
| Error | A message and a way to retry |
| Success | The data, or an "empty" message if there is none |

```mermaid
stateDiagram-v2
  [*] --> Loading
  Loading --> Success: data arrived
  Loading --> Error: request failed
  Error --> Loading: retry
  Success --> [*]
```

<p class="caption">Every request ends in success or error, and the screen needs something to show in each state.</p>

### Fetching by hand

```tsx
function Expenses() {
  const [data, setData] = useState<Expense[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/expenses')
      .then((r) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); })
      .then((json) => { if (!cancelled) setData(json); })
      .catch((e) => { if (!cancelled) setError(e.message); });
    return () => { cancelled = true; };   // ignore the answer if the screen closed
  }, []);

  if (error) return <p>Could not load: {error}</p>;
  if (!data) return <p>Loading…</p>;
  if (data.length === 0) return <p>No expenses yet.</p>;
  return <ExpenseList expenses={data} />;
}
```

Note that `fetch` does not fail on a 404 or 500. You have to check `r.ok` yourself.

### Use a data library for real apps

Writing that for every screen gets long, and it has no caching. **TanStack Query** does it for you:

```tsx
const { data, isPending, error } = useQuery({
  queryKey: ['expenses'],
  queryFn: () => api.get<Expense[]>('/api/expenses'),
});
```

It caches results, refetches when the window regains focus, and shares one request between components that ask for the same key.

### Forms

A **controlled** input keeps its value in state:

```tsx
const [label, setLabel] = useState('');
<input value={label} onChange={(e) => setLabel(e.target.value)} />
```

On submit, stop the browser reload, check the values, then send:

```tsx
async function onSubmit(e: React.FormEvent) {
  e.preventDefault();
  if (!label.trim()) return setFormError('Label is required');
  setSaving(true);
  try {
    await api.post('/api/expenses', { label, amount: Number(amount) });
    setLabel(''); setAmount('');
  } catch {
    setFormError('Could not save. Try again.');
  } finally {
    setSaving(false);
  }
}
```

Disable the button while `saving` is true, so a double click does not create two expenses.

### Validate on both sides

Checking in the browser gives fast feedback. The server must check again, because anyone can send a request without your form.

### After saving: refresh the list

With TanStack Query, use a mutation and invalidate the list so it reloads:

```tsx
const qc = useQueryClient();
const add = useMutation({
  mutationFn: (e: NewExpense) => api.post('/api/expenses', e),
  onSuccess: () => qc.invalidateQueries({ queryKey: ['expenses'] }),
});
```

<details><summary>Check yourself: the server answers 500, but your screen shows "No expenses yet." What went wrong?</summary>

`fetch` does not throw on a 500, so the error body was treated as data. Check `r.ok` and throw when it is false, so the error state shows.

</details>

### Common mistakes

- Showing nothing while loading, so the page looks broken.
- Forgetting the error and empty states.
- Trusting that `fetch` throws on 404.
- Letting the submit button be pressed twice.

In one sentence: handle loading, error and empty every time, check r.ok, and validate forms in the browser and again on the server.

## Key points

- Every request is loading, error or success, and the screen shows each
- fetch does not throw on HTTP errors; check r.ok
- TanStack Query adds caching and shared requests
- Controlled inputs keep their value in state
- Prevent the default submit, disable the button while saving
- The server validates again; the browser check is only for speed

## Explain it back

Walk through what the user sees from clicking Save to the list updating, including what happens if the server returns 500.

## Cards

Q: Does fetch throw when the server answers 404?
A: No. Check response.ok and throw yourself.

Q: What three states must a data screen handle?
A: Loading, error and success (including empty).

Q: What is a controlled input?
A: An input whose value lives in React state and updates through onChange.

Q: Why call e.preventDefault() in onSubmit?
A: To stop the browser from reloading the page.

Q: Why validate on the server if the form already checks?
A: Anyone can send requests without the form.

Q: What does invalidateQueries do?
A: Marks cached data as stale so it is fetched again.

## Quiz

### The API returns 500 and your code only has .then and .catch. What happens?
- [ ] The catch runs automatically
- [x] The then runs with the error body, unless you check r.ok
- [ ] React shows an error page

### How do you stop a double submit?
- [ ] Validate the label
- [x] Disable the button while saving
- [ ] Use a key on the form

## Practice

1. Build an "add expense" form with label and amount that shows a field error for an empty label, disables the button while saving and reloads the list after success.
   <details><summary>Solution</summary>Controlled inputs for label and amount, a `saving` flag set around the POST, `disabled={saving}` on the button, an error message state, and either a refetch of the list or `invalidateQueries(['expenses'])` in onSuccess.</details>
