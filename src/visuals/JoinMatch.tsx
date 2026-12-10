import { useState } from 'react';

const emps = [{ name: 'Ali', dept: 10 }, { name: 'Sana', dept: 20 }, { name: 'Omar', dept: 10 }];
const depts = [{ no: 10, name: 'Production' }, { no: 20, name: 'Finance' }];

/** A join pairs employees with departments. Forget the ON condition and every employee pairs with every department. */
export function JoinMatch() {
  const [withOn, setWithOn] = useState(true);
  const pairs = emps.flatMap((e) => depts.map((d) => ({ e, d, match: e.dept === d.no }))).filter((p) => !withOn || p.match);
  return (
    <div className="visual">
      <div className="visual-controls">
        <button type="button" className={withOn ? 'chip chip-on' : 'chip'} onClick={() => setWithOn(true)}>With ON condition</button>
        <button type="button" className={!withOn ? 'chip chip-on' : 'chip'} onClick={() => setWithOn(false)}>Forget the ON</button>
      </div>
      <pre className="sql-line"><code>{`SELECT e.name, d.name\nFROM Emp e JOIN Dept d${withOn ? '\n  ON e.dept = d.no' : ''};`}</code></pre>
      <table className="sql-table">
        <thead><tr><th>employee</th><th>department</th></tr></thead>
        <tbody>
          {pairs.map((p) => (
            <tr key={p.e.name + p.d.no} className={p.match ? 'row-hit' : 'row-miss'}>
              <td>{p.e.name}</td><td>{p.d.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="visual-label">
        <strong>{pairs.length}</strong> rows.{' '}
        {withOn ? 'Each employee is paired with their own department only.' : `3 employees times 2 departments gives ${3 * 2} rows. Most of them are wrong.`}
      </p>
    </div>
  );
}
