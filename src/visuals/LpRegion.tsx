import { useState } from 'react';
import { useT } from '../core/i18n';

const vertices = [
  { x: 0, y: 0 },
  { x: 4, y: 0 },
  { x: 3.2, y: 1.8 },
  { x: 2, y: 3 },
  { x: 0, y: 4 },
];
const W = 280;
const H = 220;
const S = 40; // pixels per unit
const px = (x: number) => 30 + x * S;
const py = (y: number) => H - 25 - y * S;
const z = (v: { x: number; y: number }) => 50 * v.x + 60 * v.y;

/** The factory problem: click a corner of the region and see the profit Z there. */
export function LpRegion() {
  const t = useT();
  const [i, setI] = useState(0);
  const v = vertices[i];
  const best = Math.max(...vertices.map(z));
  const poly = vertices.map((p) => `${px(p.x)},${py(p.y)}`).join(' ');
  return (
    <div className="visual">
      <p className="visual-label">{t('Click a corner of the allowed region:')}</p>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={t('Feasible region of the factory problem')} style={{ width: '100%', maxWidth: 360 }}>
        <line x1={px(0)} y1={py(0)} x2={px(5.5)} y2={py(0)} stroke="currentColor" opacity="0.4" />
        <line x1={px(0)} y1={py(0)} x2={px(0)} y2={py(4.6)} stroke="currentColor" opacity="0.4" />
        <polygon points={poly} fill="currentColor" opacity="0.12" stroke="currentColor" />
        {vertices.map((p, n) => (
          <circle
            key={n}
            cx={px(p.x)}
            cy={py(p.y)}
            r={n === i ? 8 : 6}
            fill={n === i ? 'var(--accent, #2563eb)' : 'currentColor'}
            style={{ cursor: 'pointer' }}
            onClick={() => setI(n)}
          />
        ))}
        <text x={px(5.5) - 4} y={py(0) + 14} fontSize="10" textAnchor="end">{t('x1 (units of A)')}</text>
        <text x={px(0) + 4} y={py(4.6)} fontSize="10">{t('x2 (units of B)')}</text>
      </svg>
      <div className="visual-controls chips">
        {vertices.map((p, n) => (
          <button key={n} type="button" className={n === i ? 'chip chip-on' : 'chip'} onClick={() => setI(n)}>
            ({p.x}, {p.y})
          </button>
        ))}
      </div>
      <p className="visual-label">
        {t('At ({x}, {y}) the profit is', { x: v.x, y: v.y })} Z = 50·{v.x} + 60·{v.y} = <strong>{Math.round(z(v) * 100) / 100}</strong>.{' '}
        {z(v) === best ? t('This is the best corner.') : t('The best corner gives {best}.', { best })}
      </p>
    </div>
  );
}
