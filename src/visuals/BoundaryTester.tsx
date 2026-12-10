import { useState } from 'react';

/** Pick a pass mark on a 0 to 30 scale and see the partitions and the boundary values. */
export function BoundaryTester() {
  const max = 30;
  const [mark, setMark] = useState(24);
  const [three, setThree] = useState(false);

  const two = [-1, 0, mark - 1, mark, max, max + 1];
  const threeV = [-1, 0, 1, mark - 2, mark - 1, mark, mark + 1, max - 1, max, max + 1];
  const values = Array.from(new Set(three ? threeV : two)).filter((v) => v >= -1 && v <= max + 1).sort((a, b) => a - b);

  const kind = (v: number) => {
    if (v < 0 || v > max) return 'invalid';
    return v >= mark ? 'admitted' : 'refused';
  };

  return (
    <div className="visual">
      <label className="visual-label">
        Pass mark: {mark} (marks go from 0 to {max})
        <input type="range" min={2} max={max - 1} value={mark} onChange={(e) => setMark(Number(e.target.value))} />
      </label>
      <div className="visual-controls">
        <button type="button" className={!three ? 'chip chip-on' : 'chip'} onClick={() => setThree(false)}>2-value</button>
        <button type="button" className={three ? 'chip chip-on' : 'chip'} onClick={() => setThree(true)}>3-value</button>
      </div>
      <div className="buckets">
        <div className="bucket"><strong>Invalid</strong><span>below 0</span></div>
        <div className="bucket"><strong>Refused</strong><span>0 to {mark - 1}</span></div>
        <div className="bucket"><strong>Admitted</strong><span>{mark} to {max}</span></div>
        <div className="bucket"><strong>Invalid</strong><span>above {max}</span></div>
      </div>
      <p className="visual-label">Test values ({values.length}):</p>
      <div className="visual-controls">
        {values.map((v) => (
          <span key={v} className="chip chip-on" title={kind(v)}>{v}: {kind(v)}</span>
        ))}
      </div>
    </div>
  );
}
