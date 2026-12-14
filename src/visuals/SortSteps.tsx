import { useState } from 'react';
import { useT } from '../core/i18n';

type Algo = 'insertion' | 'selection' | 'bubble';
type Note = [string, Record<string, number>?];

/** Build every step of a sorting run: the array, the two items being compared, and the counters. */
function run(algo: Algo, input: number[]) {
  const a = [...input];
  // note: text to translate, with the values to fill in
  const steps: { arr: number[]; cmp: [number, number] | null; comps: number; moves: number; note: Note }[] = [];
  let comps = 0;
  let moves = 0;
  const push = (cmp: [number, number] | null, note: Note) => steps.push({ arr: [...a], cmp, comps, moves, note });
  push(null, ['start']);
  if (algo === 'bubble') {
    for (let i = 0; i < a.length - 1; i++)
      for (let j = 0; j < a.length - 1 - i; j++) {
        comps++;
        if (a[j] > a[j + 1]) {
          [a[j], a[j + 1]] = [a[j + 1], a[j]];
          moves++;
          push([j, j + 1], ['{a} > {b}: swap', { a: a[j + 1], b: a[j] }]);
        } else push([j, j + 1], ['in order: keep']);
      }
  } else if (algo === 'selection') {
    for (let i = 0; i < a.length - 1; i++) {
      let m = i;
      for (let j = i + 1; j < a.length; j++) {
        comps++;
        if (a[j] < a[m]) m = j;
        push([m, j], ['looking for the minimum, best so far {v}', { v: a[m] }]);
      }
      if (m !== i) {
        [a[i], a[m]] = [a[m], a[i]];
        moves++;
      }
      push([i, m], ['put {v} at position {i}', { v: a[i], i }]);
    }
  } else {
    for (let i = 1; i < a.length; i++) {
      const key = a[i];
      let j = i - 1;
      while (j >= 0) {
        comps++;
        if (a[j] > key) {
          a[j + 1] = a[j];
          moves++;
          push([j, j + 1], ['{a} > {k}: shift right', { a: a[j], k: key }]);
          j--;
        } else {
          push([j, j + 1], ['{a} <= {k}: stop', { a: a[j], k: key }]);
          break;
        }
      }
      a[j + 1] = key;
      push(null, ['insert {k} at position {i}', { k: key, i: j + 1 }]);
    }
  }
  return steps;
}

/** Step through a sorting algorithm and watch comparisons and moves grow. */
export function SortSteps() {
  const t = useT();
  const [algo, setAlgo] = useState<Algo>('insertion');
  const [seed, setSeed] = useState([5, 2, 4, 6, 1, 3]);
  const [k, setK] = useState(0);
  const steps = run(algo, seed);
  const s = steps[Math.min(k, steps.length - 1)];
  const done = k >= steps.length - 1;

  const shuffle = () => {
    const a = [1, 2, 3, 4, 5, 6, 7, 8];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    setSeed(a.slice(0, 6));
    setK(0);
  };

  return (
    <div className="visual">
      <div className="visual-controls">
        {(['insertion', 'selection', 'bubble'] as Algo[]).map((x) => (
          <button key={x} type="button" className={x === algo ? 'chip chip-on' : 'chip'} onClick={() => { setAlgo(x); setK(0); }}>{t(x)}</button>
        ))}
      </div>
      <div className="buckets">
        <div className="bucket">
          {s.arr.map((v, i) => (
            <span key={i} className={s.cmp && (s.cmp[0] === i || s.cmp[1] === i) ? 'chip chip-on' : 'chip'} style={{ minWidth: 34, textAlign: 'center' }}>{v}</span>
          ))}
        </div>
      </div>
      <div className="visual-controls">
        <button type="button" className="chip" disabled={k === 0} onClick={() => setK(k - 1)}>{t('back')}</button>
        <button type="button" className="chip chip-on" disabled={done} onClick={() => setK(k + 1)}>{t('next step')}</button>
        <button type="button" className="chip" onClick={shuffle}>{t('new list')}</button>
      </div>
      <p className="visual-label">
        {t('Step {n} of {total}:', { n: Math.min(k, steps.length - 1), total: steps.length - 1 })} {t(s.note[0], s.note[1])}. {t('Comparisons so far:')} <strong>{s.comps}</strong>, {t('moves:')} <strong>{s.moves}</strong>.
      </p>
    </div>
  );
}
