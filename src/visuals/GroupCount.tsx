import { useState } from 'react';

const people = [
  { name: 'Ali', dept: 'Production', salary: 1200 },
  { name: 'Fathi', dept: 'Production', salary: 1250 },
  { name: 'Rania', dept: 'Production', salary: 1150 },
  { name: 'Mariem', dept: 'Admin', salary: 1000 },
  { name: 'Hichem', dept: 'Finance', salary: 1300 },
  { name: 'Sami', dept: 'Finance', salary: 1400 },
];

const depts = ['Production', 'Admin', 'Finance'];

/** Rows fall into one bucket per department. HAVING then throws away the small buckets. */
export function GroupCount() {
  const [grouped, setGrouped] = useState(false);
  const [min, setMin] = useState(0);

  return (
    <div className="visual">
      <div className="visual-controls">
        <button type="button" className={!grouped ? 'chip chip-on' : 'chip'} onClick={() => setGrouped(false)}>No GROUP BY</button>
        <button type="button" className={grouped ? 'chip chip-on' : 'chip'} onClick={() => setGrouped(true)}>GROUP BY department</button>
      </div>
      {grouped && (
        <div className="visual-controls">
          <label htmlFor="gc-min">HAVING COUNT(*) &gt;</label>
          <input id="gc-min" type="range" min={0} max={3} value={min} onChange={(e) => setMin(Number(e.target.value))} />
          <strong className="big">{min}</strong>
        </div>
      )}
      <pre className="sql-line"><code>{grouped
        ? `SELECT department, COUNT(*)\nFROM Employee\nGROUP BY department${min > 0 ? `\nHAVING COUNT(*) > ${min}` : ''};`
        : 'SELECT COUNT(*) FROM Employee;'}</code></pre>

      {!grouped ? (
        <>
          <div className="buckets"><div className="bucket">{people.map((p) => <span key={p.name} className={`dot-person d-${depts.indexOf(p.dept)}`}>{p.name}</span>)}</div></div>
          <p className="visual-label">One answer for the whole table: <strong>COUNT(*) = {people.length}</strong></p>
        </>
      ) : (
        <>
          <div className="buckets">
            {depts.map((d, k) => {
              const members = people.filter((p) => p.dept === d);
              const kept = members.length > min;
              return (
                <div key={d} className={kept ? 'bucket' : 'bucket bucket-out'}>
                  <strong>{d}</strong>
                  {members.map((p) => <span key={p.name} className={`dot-person d-${k}`}>{p.name}</span>)}
                  <span className="bucket-count">COUNT = {members.length}{!kept && ' (removed by HAVING)'}</span>
                </div>
              );
            })}
          </div>
          <p className="visual-label">The result has one row per bucket that survives.</p>
        </>
      )}
    </div>
  );
}
