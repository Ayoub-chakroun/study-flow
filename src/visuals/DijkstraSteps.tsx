import { useState } from 'react';
import { useT } from '../core/i18n';

const nodes: Record<string, [number, number]> = { A: [30, 100], B: [100, 30], C: [110, 110], D: [210, 40], E: [250, 110], F: [170, 170] };
const edges: [string, string, number][] = [
  ['A', 'B', 7], ['A', 'C', 9], ['A', 'F', 14], ['B', 'C', 10], ['B', 'D', 15],
  ['C', 'D', 11], ['C', 'F', 2], ['D', 'E', 6], ['E', 'F', 9],
];
const order = ['A', 'B', 'C', 'F', 'D', 'E'];

function run(steps: number) {
  const dist: Record<string, number> = { A: 0 };
  const via: Record<string, string> = {};
  const fixed: string[] = [];
  for (let s = 0; s < steps; s++) {
    const u = order[s];
    fixed.push(u);
    for (const [a, b, w] of edges) {
      for (const [p, q] of [[a, b], [b, a]]) {
        if (p === u && !fixed.includes(q) && (dist[q] === undefined || dist[u] + w < dist[q])) {
          dist[q] = dist[u] + w;
          via[q] = u;
        }
      }
    }
  }
  return { dist, via, fixed };
}

/** Step through Dijkstra from A: the next closest vertex is fixed at each click. */
export function DijkstraSteps() {
  const t = useT();
  const [n, setN] = useState(0);
  const { dist, via, fixed } = run(n);
  const next = order[n];
  return (
    <div className="visual">
      <svg viewBox="0 0 290 200" role="img" aria-label={t('Dijkstra on a small weighted graph')} style={{ width: '100%', maxWidth: 380 }}>
        {edges.map(([a, b, w]) => {
          const onTree = via[b] === a || via[a] === b;
          const [x1, y1] = nodes[a];
          const [x2, y2] = nodes[b];
          return (
            <g key={a + b}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth={onTree ? 3 : 1} opacity={onTree ? 1 : 0.35} />
              <text x={(x1 + x2) / 2} y={(y1 + y2) / 2 - 3} fontSize="10" textAnchor="middle">{w}</text>
            </g>
          );
        })}
        {Object.entries(nodes).map(([k, [x, y]]) => (
          <g key={k}>
            <circle cx={x} cy={y} r="14" fill={fixed.includes(k) ? 'var(--accent, #2563eb)' : 'var(--bg, #fff)'} stroke="currentColor" />
            <text x={x} y={y + 4} fontSize="11" textAnchor="middle" fill={fixed.includes(k) ? '#fff' : 'currentColor'}>{k}</text>
            <text x={x} y={y - 18} fontSize="10" textAnchor="middle">{dist[k] === undefined ? '∞' : dist[k]}</text>
          </g>
        ))}
      </svg>
      <div className="visual-controls">
        <button type="button" className="go" disabled={n >= order.length} onClick={() => setN(n + 1)}>
          {n >= order.length ? t('Done') : t('Fix the closest vertex ({v})', { v: next })}
        </button>{' '}
        <button type="button" className="chip" onClick={() => setN(0)}>{t('Restart')}</button>
      </div>
      <p className="visual-label">
        {t('The number above each vertex is its best known distance from A. Filled vertices are final. Thick lines show the shortest paths found.')}
      </p>
    </div>
  );
}
