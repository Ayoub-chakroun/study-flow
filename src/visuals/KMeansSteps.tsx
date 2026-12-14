import { useMemo, useState } from 'react';
import { useT } from '../core/i18n';

type Pt = { name: string; x: number; y: number };
type Set = { label: string; pts: Pt[]; init: [number, number][] };

const sets: Set[] = [
  {
    label: 'Course example',
    pts: [{ name: 'A', x: 1, y: 1 }, { name: 'B', x: 1, y: 3 }, { name: 'C', x: 4, y: 3 }, { name: 'D', x: 5, y: 4 }],
    init: [[1, 1], [4, 3]],
  },
  {
    label: 'Eight points',
    pts: [
      { name: 'A', x: 1, y: 1 }, { name: 'B', x: 2, y: 1 }, { name: 'C', x: 1, y: 2 }, { name: 'D', x: 2, y: 3 },
      { name: 'E', x: 6, y: 5 }, { name: 'F', x: 7, y: 5 }, { name: 'G', x: 6, y: 6 }, { name: 'H', x: 8, y: 7 },
    ],
    init: [[2, 1], [7, 5]],
  },
];

type Round = { cents: [number, number][]; assign: number[] };

function iterate(s: Set): Round[] {
  let cents = s.init.map((c) => [...c] as [number, number]);
  const rounds: Round[] = [];
  for (let it = 0; it < 10; it++) {
    const assign = s.pts.map((p) => {
      const d = cents.map((c) => Math.hypot(p.x - c[0], p.y - c[1]));
      return d[0] <= d[1] ? 0 : 1;
    });
    rounds.push({ cents, assign });
    const next = cents.map((c, k) => {
      const m = s.pts.filter((_, i) => assign[i] === k);
      return m.length ? ([m.reduce((a, p) => a + p.x, 0) / m.length, m.reduce((a, p) => a + p.y, 0) / m.length] as [number, number]) : c;
    });
    const same = next.every((c, k) => c[0] === cents[k][0] && c[1] === cents[k][1]);
    cents = next;
    if (same) break;
  }
  return rounds;
}

/** K-means with K = 2: assign each point to the nearest centroid, then move the centroids. */
export function KMeansSteps() {
  const t = useT();
  const [si, setSi] = useState(0);
  const [n, setN] = useState(0); // 0 = start, k = after round k
  const s = sets[si];
  const rounds = useMemo(() => iterate(s), [s]);
  const round = n > 0 ? rounds[n - 1] : null;
  const colors = ['var(--blue)', '#B0399A'];
  const sx = (x: number) => 20 + x * 32;
  const sy = (y: number) => 190 - y * 22;
  const cents: [number, number][] = n === 0 ? rounds[0].cents : (rounds[n]?.cents ?? rounds[n - 1].cents);
  const last = n === rounds.length;
  return (
    <div className="visual">
      <div className="visual-controls">
        {sets.map((x, i) => (
          <button key={x.label} type="button" className={i === si ? 'chip chip-on' : 'chip'} onClick={() => { setSi(i); setN(0); }}>{t(x.label)}</button>
        ))}
      </div>
      <svg viewBox="0 0 300 200" role="img" aria-label={t('Scatter plot with two centroids')} style={{ width: '100%', maxWidth: 380 }}>
        <line x1="20" y1="190" x2="290" y2="190" stroke="currentColor" opacity="0.4" />
        <line x1="20" y1="10" x2="20" y2="190" stroke="currentColor" opacity="0.4" />
        {s.pts.map((p, i) => (
          <g key={p.name}>
            <circle cx={sx(p.x)} cy={sy(p.y)} r="7" fill={round ? colors[round.assign[i]] : 'var(--surface)'} stroke="currentColor" />
            <text x={sx(p.x)} y={sy(p.y) - 11} fontSize="10" textAnchor="middle" fill="currentColor">{p.name}</text>
          </g>
        ))}
        {cents.map((c, k) => (
          <g key={k}>
            <rect x={sx(c[0]) - 6} y={sy(c[1]) - 6} width="12" height="12" fill={colors[k]} stroke="var(--highlight)" strokeWidth="2" />
            <text x={sx(c[0]) + 10} y={sy(c[1]) + 4} fontSize="9" fill="currentColor">C{k + 1}</text>
          </g>
        ))}
      </svg>
      <div className="visual-controls">
        <button type="button" className="chip" disabled={n === 0} onClick={() => setN(n - 1)}>{t('back')}</button>
        <button type="button" className="chip chip-on" disabled={last} onClick={() => setN(n + 1)}>{t('next round')}</button>
        <button type="button" className="chip" onClick={() => setN(0)}>{t('restart')}</button>
      </div>
      <p className="visual-label">
        {round
          ? t('Round {n}. Assign: {assign}. New centroids: {cents}.', {
              n,
              assign: s.pts.map((p, i) => t('{p} to {c}', { p: p.name, c: `C${round.assign[i] + 1}` })).join(', '),
              cents: cents.map((c) => `(${c[0]}, ${c[1]})`).join(` ${t('and')} `),
            }) + (last ? ' ' + t('The centroids no longer move: converged.') : '')
          : t('Start: C1 = ({c1}) and C2 = ({c2}). Press next round.', { c1: s.init[0].join(', '), c2: s.init[1].join(', ') })}
      </p>
    </div>
  );
}
