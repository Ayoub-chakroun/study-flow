import { useState } from 'react';
import { useT } from '../core/i18n';

// The 14 rows of EMP, with only the columns this picture needs.
const people = [
  { name: 'SMITH', dept: 20 },
  { name: 'ALLEN', dept: 30 },
  { name: 'WARD', dept: 30 },
  { name: 'JONES', dept: 20 },
  { name: 'MARTIN', dept: 30 },
  { name: 'BLAKE', dept: 30 },
  { name: 'CLARK', dept: 10 },
  { name: 'SCOTT', dept: 20 },
  { name: 'KING', dept: 10 },
  { name: 'TURNER', dept: 30 },
  { name: 'ADAMS', dept: 20 },
  { name: 'JAMES', dept: 30 },
  { name: 'FORD', dept: 20 },
  { name: 'MILLER', dept: 10 },
];

const depts = [10, 20, 30];

/** Rows fall into one bucket per department. HAVING then throws away the small buckets. */
export function GroupCount() {
  const t = useT();
  const [grouped, setGrouped] = useState(false);
  const [min, setMin] = useState(0);

  return (
    <div className="visual">
      <div className="visual-controls">
        <button type="button" className={!grouped ? 'chip chip-on' : 'chip'} onClick={() => setGrouped(false)}>{t('No GROUP BY')}</button>
        <button type="button" className={grouped ? 'chip chip-on' : 'chip'} onClick={() => setGrouped(true)}>GROUP BY DEPTNO</button>
      </div>
      {grouped && (
        <div className="visual-controls">
          <label htmlFor="gc-min">HAVING COUNT(*) &gt;</label>
          <input id="gc-min" type="range" min={0} max={5} value={min} onChange={(e) => setMin(Number(e.target.value))} />
          <strong className="big">{min}</strong>
        </div>
      )}
      <pre className="sql-line"><code>{grouped
        ? `SELECT DEPTNO, COUNT(*)\nFROM EMP\nGROUP BY DEPTNO${min > 0 ? `\nHAVING COUNT(*) > ${min}` : ''};`
        : 'SELECT COUNT(*) FROM EMP;'}</code></pre>

      {!grouped ? (
        <>
          <div className="buckets"><div className="bucket">{people.map((p) => <span key={p.name} className={`dot-person d-${depts.indexOf(p.dept)}`}>{p.name}</span>)}</div></div>
          <p className="visual-label">{t('One answer for the whole table:')} <strong>COUNT(*) = {people.length}</strong></p>
        </>
      ) : (
        <>
          <div className="buckets">
            {depts.map((d, k) => {
              const members = people.filter((p) => p.dept === d);
              const kept = members.length > min;
              return (
                <div key={d} className={kept ? 'bucket' : 'bucket bucket-out'}>
                  <strong>DEPTNO {d}</strong>
                  {members.map((p) => <span key={p.name} className={`dot-person d-${k}`}>{p.name}</span>)}
                  <span className="bucket-count">COUNT = {members.length}{!kept && ` (${t('removed by HAVING')})`}</span>
                </div>
              );
            })}
          </div>
          <p className="visual-label">{t('The result has one row per bucket that survives.')}</p>
        </>
      )}
    </div>
  );
}
