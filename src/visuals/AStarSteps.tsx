import { useMemo, useState } from 'react';
import { useT } from '../core/i18n';

const pos: Record<string, [number, number]> = {
  A: [60, 40], E: [170, 40], I: [280, 40], B: [20, 100], C: [115, 100], G: [225, 100], J: [315, 100], D: [60, 160], F: [170, 160], H: [280, 160],
};
const edges: [string, string, number][] = [
  ['A', 'B', 2], ['A', 'E', 3], ['A', 'C', 5], ['B', 'C', 4], ['B', 'D', 5], ['C', 'D', 4], ['C', 'E', 1], ['C', 'G', 9], ['C', 'F', 4],
  ['D', 'F', 3], ['E', 'G', 12], ['E', 'I', 11], ['F', 'G', 8], ['F', 'H', 2], ['G', 'H', 2], ['G', 'I', 7], ['G', 'J', 6], ['I', 'J', 8], ['J', 'H', 9],
];
const h: Record<string, number> = { A: 9, B: 7, C: 3, D: 2, E: 6, F: 1, G: 2, H: 0, I: 4, J: 6 };

type Rec = { g: number; from: string | null };
type Step = { node: string; g: number; open: Record<string, Rec>; closed: Record<string, Rec>; reopen: [string, number][] };

function runAll(): Step[] {
  const adj: Record<string, [string, number][]> = {};
  for (const [a, b, w] of edges) {
    (adj[a] ||= []).push([b, w]);
    (adj[b] ||= []).push([a, w]);
  }
  let open: Record<string, Rec> = { A: { g: 0, from: null } };
  let closed: Record<string, Rec> = {};
  const steps: Step[] = [];
  while (Object.keys(open).length) {
    // lowest f, ties broken by the smaller g
    const s = Object.keys(open).sort((x, y) => open[x].g + h[x] - (open[y].g + h[y]) || open[x].g - open[y].g || x.localeCompare(y))[0];
    const rec = open[s];
    delete open[s];
    closed = { ...closed, [s]: rec };
    const reopen: [string, number][] = [];
    if (s !== 'H') {
      const nextOpen = { ...open };
      const nextClosed = { ...closed };
      for (const [v, w] of adj[s]) {
        const ng = rec.g + w;
        if (nextOpen[v] && ng < nextOpen[v].g) nextOpen[v] = { g: ng, from: s };
        else if (nextClosed[v] && ng < nextClosed[v].g) {
          delete nextClosed[v];
          nextOpen[v] = { g: ng, from: s };
          reopen.push([v, ng]);
        } else if (!nextOpen[v] && !nextClosed[v]) nextOpen[v] = { g: ng, from: s };
      }
      open = nextOpen;
      closed = nextClosed;
    }
    steps.push({ node: s, g: rec.g, open: { ...open }, closed: { ...closed }, reopen });
    if (s === 'H') break;
  }
  return steps;
}

/** A* on the course graph from A to H, one expansion per click. */
export function AStarSteps() {
  const t = useT();
  const steps = useMemo(() => runAll(), []);
  const [n, setN] = useState(0);
  const st = n > 0 ? steps[n - 1] : null;
  const path: string[] = [];
  if (st && st.node === 'H') {
    let c: string | null = 'H';
    while (c) {
      path.unshift(c);
      c = st.closed[c].from;
    }
  }
  const onPath = (a: string, b: string) => path.some((p, i) => i < path.length - 1 && ((p === a && path[i + 1] === b) || (p === b && path[i + 1] === a)));
  return (
    <div className="visual">
      <svg viewBox="0 0 340 190" role="img" aria-label={t('Weighted graph used for the A star example')} style={{ width: '100%', maxWidth: 420 }}>
        {edges.map(([a, b, w]) => {
          const [x1, y1] = pos[a];
          const [x2, y2] = pos[b];
          const hot = onPath(a, b);
          return (
            <g key={a + b}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth={hot ? 3.5 : 1} opacity={hot ? 1 : 0.35} />
              <text x={(x1 + x2) / 2} y={(y1 + y2) / 2 - 2} fontSize="9" textAnchor="middle" fill="currentColor">{w}</text>
            </g>
          );
        })}
        {Object.entries(pos).map(([k, [x, y]]) => {
          const isCur = st?.node === k;
          const isClosed = !!st?.closed[k];
          const isOpen = !!st?.open[k];
          return (
            <g key={k}>
              <circle cx={x} cy={y} r="14" fill={isCur ? 'var(--highlight)' : isClosed ? 'var(--blue)' : 'var(--surface)'} stroke="currentColor" strokeWidth={isOpen ? 3 : 1} />
              <text x={x} y={y + 4} fontSize="12" textAnchor="middle" fontWeight="700" fill={isCur ? 'var(--highlight-ink)' : isClosed ? 'var(--paper)' : 'currentColor'}>{k}</text>
              <text x={x} y={y + 25} fontSize="8" textAnchor="middle" fill="currentColor" opacity="0.7">h={h[k]}</text>
            </g>
          );
        })}
      </svg>
      <div className="visual-controls">
        <button type="button" className="chip" disabled={n === 0} onClick={() => setN(n - 1)}>{t('back')}</button>
        <button type="button" className="chip chip-on" disabled={n >= steps.length} onClick={() => setN(n + 1)}>{t('next step')}</button>
        <button type="button" className="chip" onClick={() => setN(0)}>{t('restart')}</button>
      </div>
      {st ? (
        <>
          <p className="visual-label">
            {t('Step {n} of {total}.', { n, total: steps.length })}{' '}
            {t('Pick {node}: f = {g} + {h} = {f}, the lowest in Open.', { node: st.node, g: st.g, h: h[st.node], f: st.g + h[st.node] })}
            {st.reopen.map(([v, g]) => ' ' + t('{node} is reopened with a better g = {g}.', { node: v, g })).join('')}
            {st.node === 'H' ? ' ' + t('The goal is selected: stop.') : ''}
          </p>
          <div className="buckets">
            <div className="bucket">
              <strong>{t('Open (g, f)')}</strong>
              <span>{Object.entries(st.open).map(([k, r]) => `${k}(${r.g}, ${r.g + h[k]})`).join('  ') || t('empty')}</span>
            </div>
            <div className="bucket">
              <strong>{t('Closed')}</strong>
              <span>{Object.entries(st.closed).map(([k, r]) => `${k}(${r.g})`).join('  ')}</span>
            </div>
          </div>
          {path.length ? <p className="visual-label">{t('Shortest path:')} <strong>{path.join(' - ')}</strong>, {t('cost {n}', { n: st.g })}</p> : null}
        </>
      ) : (
        <p className="visual-label">{t('Start at A, goal H. Dark circles are closed, thick rings are open. Press next step.')}</p>
      )}
    </div>
  );
}
