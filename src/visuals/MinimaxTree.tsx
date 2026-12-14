import { useState } from 'react';
import { useT } from '../core/i18n';

type Node = { id: string; kind: 'max' | 'min'; kids: (Node | number)[] };

const tree: Node = {
  id: 'a', kind: 'max', kids: [
    { id: 'b', kind: 'min', kids: [{ id: 'e', kind: 'max', kids: [4, 8] }, { id: 'f', kind: 'max', kids: [8, 3] }] },
    { id: 'c', kind: 'min', kids: [{ id: 'g', kind: 'max', kids: [7, 9] }, { id: 'h', kind: 'max', kids: [4, 1] }, { id: 'i', kind: 'max', kids: [0, 5] }] },
    { id: 'd', kind: 'min', kids: [{ id: 'j', kind: 'max', kids: [7, 8] }, { id: 'k', kind: 'max', kids: [1, 5] }] },
  ],
};

type Res = { val: Map<string, number>; cut: Set<string>; leavesSeen: number };

function solve(pruning: boolean): Res {
  const val = new Map<string, number>();
  const cut = new Set<string>();
  let leavesSeen = 0;
  const go = (n: Node, alpha: number, beta: number): number => {
    let v = n.kind === 'max' ? -Infinity : Infinity;
    for (let i = 0; i < n.kids.length; i++) {
      const c = n.kids[i];
      let r: number;
      if (typeof c === 'number') {
        leavesSeen++;
        r = c;
      } else r = go(c, alpha, beta);
      if (n.kind === 'max') {
        v = Math.max(v, r);
        alpha = Math.max(alpha, v);
      } else {
        v = Math.min(v, r);
        beta = Math.min(beta, v);
      }
      if (pruning && alpha >= beta) {
        for (let j = i + 1; j < n.kids.length; j++) {
          const k = n.kids[j];
          cut.add(typeof k === 'number' ? `${n.id}#${j}` : k.id);
        }
        break;
      }
    }
    val.set(n.id, v);
    return v;
  };
  go(tree, -Infinity, Infinity);
  return { val, cut, leavesSeen };
}

/** The ISIMM TD game tree. Switch between plain minimax and alpha-beta to see the cuts. */
export function MinimaxTree() {
  const t = useT();
  const [ab, setAb] = useState(false);
  const r = solve(ab);
  const rows: Node[][] = [[tree], tree.kids as Node[], (tree.kids as Node[]).flatMap((k) => k.kids as Node[])];
  const isCut = (id: string) => r.cut.has(id);
  const pruneSub = (n: Node): boolean => isCut(n.id);
  return (
    <div className="visual">
      <div className="visual-controls">
        <button type="button" className={!ab ? 'chip chip-on' : 'chip'} onClick={() => setAb(false)}>{t('minimax')}</button>
        <button type="button" className={ab ? 'chip chip-on' : 'chip'} onClick={() => setAb(true)}>{t('alpha-beta')}</button>
      </div>
      {rows.map((row, ri) => (
        <div key={ri} className="visual-controls">
          <span className="visual-label">{ri === 1 ? 'MIN' : 'MAX'}</span>
          {row.map((n) => {
            const skipped = pruneSub(n);
            return (
              <span key={n.id} className={skipped ? 'chip' : 'chip chip-on'} style={skipped ? { opacity: 0.45, textDecoration: 'line-through' } : undefined}>
                {n.id}: {skipped ? t('cut') : String(r.val.get(n.id))}
              </span>
            );
          })}
        </div>
      ))}
      <div className="visual-controls">
        <span className="visual-label">{t('Leaves')}</span>
        {(rows[2]).map((n) => (
          <span key={n.id} className="chip">
            {n.kids.map((k, j) => {
              const c = isCut(`${n.id}#${j}`) || pruneSub(n);
              return <span key={j} style={c ? { opacity: 0.4, textDecoration: 'line-through' } : undefined}>{String(k)}{j < n.kids.length - 1 ? ' ' : ''}</span>;
            })}
          </span>
        ))}
      </div>
      {ab ? <p className="visual-label">{t('With cuts, a node such as d shows a bound (8), not its true minimax value (5). The root is still exact.')}</p> : null}
      <p className="visual-label">{t('Root value:')} <strong>{String(r.val.get('a'))}</strong>. {t('Leaves looked at:')} <strong>{r.leavesSeen}</strong> {t('of {n}.', { n: 14 })}</p>
    </div>
  );
}
