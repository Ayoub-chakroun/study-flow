import { useState } from 'react';
import { useT } from '../core/i18n';

type Row = { id: number; name: string; color: string | null; qty: number; price: number };

const rows: Row[] = [
  { id: 1, name: 'orange', color: 'R', qty: 30, price: 150 },
  { id: 2, name: 'sugar', color: null, qty: 10, price: 80 },
  { id: 3, name: 'salt', color: 'B', qty: 50, price: 210 },
  { id: 4, name: 'oil', color: 'G', qty: 5, price: 120 },
  { id: 5, name: 'rice', color: 'R', qty: 25, price: 95 },
  { id: 6, name: 'tomato', color: 'R', qty: 18, price: 200 },
];

const tests: { sql: string; ok: (r: Row) => boolean; note?: string }[] = [
  { sql: 'qty > 20', ok: (r) => r.qty > 20 },
  { sql: "color IN ('R', 'B')", ok: (r) => r.color === 'R' || r.color === 'B' },
  { sql: 'price BETWEEN 100 AND 200', ok: (r) => r.price >= 100 && r.price <= 200, note: 'BETWEEN includes both ends: 100 and 200 count.' },
  { sql: "name LIKE 'o%'", ok: (r) => r.name.startsWith('o') },
  { sql: "name LIKE '_i%'", ok: (r) => r.name[1] === 'i', note: '_ is exactly one character, so the second letter must be i.' },
  { sql: 'color IS NULL', ok: (r) => r.color === null },
  { sql: 'color = NULL', ok: () => false, note: 'Comparing with = NULL is never true. Always write IS NULL.' },
  { sql: "color = 'R' AND qty > 20", ok: (r) => r.color === 'R' && r.qty > 20, note: 'AND needs both parts to be true.' },
  { sql: "color = 'R' OR qty > 20", ok: (r) => r.color === 'R' || r.qty > 20, note: 'OR needs at least one part to be true.' },
];

/** Pick a WHERE condition and see which rows of a small table pass. */
export function RowFilter() {
  const tr = useT();
  const [i, setI] = useState(0);
  const t = tests[i];
  const hits = rows.filter(t.ok).length;
  return (
    <div className="visual">
      <p className="visual-label">{tr('Choose a condition:')}</p>
      <div className="visual-controls chips">
        {tests.map((x, n) => (
          <button key={x.sql} type="button" className={n === i ? 'chip chip-on' : 'chip'} onClick={() => setI(n)}>{x.sql}</button>
        ))}
      </div>
      <pre className="sql-line"><code>{`SELECT * FROM Product\nWHERE ${t.sql};`}</code></pre>
      <table className="sql-table">
        <thead><tr><th>id</th><th>name</th><th>color</th><th>qty</th><th>price</th></tr></thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} className={t.ok(r) ? 'row-hit' : 'row-miss'}>
              <td>{r.id}</td><td>{r.name}</td><td>{r.color ?? <em>NULL</em>}</td><td>{r.qty}</td><td>{r.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="visual-label"><strong>{hits}</strong> {tr('of {n} rows returned.', { n: rows.length })} {t.note ? tr(t.note) : ''}</p>
    </div>
  );
}
