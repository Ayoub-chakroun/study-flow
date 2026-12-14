import { useState } from 'react';
import { useT } from '../core/i18n';

/** Step an LCG by hand and watch the sequence loop back. */
export function LcgSteps() {
  const t = useT();
  const [a, setA] = useState(5);
  const [c, setC] = useState(3);
  const [m, setM] = useState(9);
  const [x0, setX0] = useState(7);

  const seq: number[] = [x0 % m];
  let repeatAt = -1;
  for (let i = 0; i < 30 && repeatAt < 0; i++) {
    const next = (a * seq[seq.length - 1] + c) % m;
    const seen = seq.indexOf(next);
    seq.push(next);
    if (seen >= 0) repeatAt = seen;
  }
  const period = repeatAt >= 0 ? seq.length - 1 - repeatAt : 0;

  const field = (label: string, value: number, set: (n: number) => void, min: number, max: number) => (
    <label className="visual-label">
      {label} = <strong>{value}</strong>
      <input type="range" min={min} max={max} value={value} onChange={(e) => set(Number(e.target.value))} />
    </label>
  );

  return (
    <div className="visual">
      <div className="visual-controls">
        {field('a', a, setA, 1, 12)}
        {field('c', c, setC, 0, 12)}
        {field('m', m, setM, 2, 20)}
        {field('X0', x0, setX0, 0, 19)}
      </div>
      <pre className="sql-line"><code>{`X(n+1) = (${a} * X(n) + ${c}) mod ${m}`}</code></pre>
      <div className="buckets">
        <div className="bucket">
          {seq.map((v, i) => (
            <span key={i} className={i === seq.length - 1 && repeatAt >= 0 ? 'chip chip-on' : 'chip'}>{v}</span>
          ))}
        </div>
      </div>
      <p className="visual-label">
        {period > 0
          ? <>{t('The last value {v} was already seen. The sequence repeats with a', { v: seq[seq.length - 1] })} <strong>{t('period of {p}', { p: period })}</strong> {t('(at most m = {m}).', { m })}</>
          : t('Keep going.')}
      </p>
    </div>
  );
}
