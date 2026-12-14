import { useState } from 'react';
import { useT } from '../core/i18n';

const emps = [{ name: 'SMITH', dept: 20 }, { name: 'ALLEN', dept: 30 }, { name: 'CLARK', dept: 10 }];
const depts = [{ no: 10, name: 'ACCOUNTING' }, { no: 20, name: 'RESEARCH' }, { no: 30, name: 'SALES' }];

/** A join pairs employees with departments. Forget the ON condition and every employee pairs with every department. */
export function JoinMatch() {
  const t = useT();
  const [withOn, setWithOn] = useState(true);
  const pairs = emps.flatMap((e) => depts.map((d) => ({ e, d, match: e.dept === d.no }))).filter((p) => !withOn || p.match);
  return (
    <div className="visual">
      <div className="visual-controls">
        <button type="button" className={withOn ? 'chip chip-on' : 'chip'} onClick={() => setWithOn(true)}>{t('With ON condition')}</button>
        <button type="button" className={!withOn ? 'chip chip-on' : 'chip'} onClick={() => setWithOn(false)}>{t('Forget the ON')}</button>
      </div>
      <pre className="sql-line"><code>{`SELECT e.ENAME, d.DNAME\nFROM EMP e JOIN DEPT d${withOn ? '\n  ON e.DEPTNO = d.DEPTNO' : ''};`}</code></pre>
      <table className="sql-table">
        <thead><tr><th>ENAME</th><th>DNAME</th></tr></thead>
        <tbody>
          {pairs.map((p) => (
            <tr key={p.e.name + p.d.no} className={p.match ? 'row-hit' : 'row-miss'}>
              <td>{p.e.name}</td><td>{p.d.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="visual-label">
        <strong>{pairs.length}</strong> {t('rows.')}{' '}
        {withOn
          ? t('Each employee is paired with their own department only.')
          : t('{e} employees times {d} departments gives {n} rows. Most of them are wrong.', { e: emps.length, d: depts.length, n: emps.length * depts.length })}
      </p>
    </div>
  );
}
