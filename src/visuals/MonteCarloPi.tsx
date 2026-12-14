import { useState } from 'react';
import { useT } from '../core/i18n';

type Pt = { x: number; y: number };

/** Throw random points in a square and estimate pi from the ones inside the quarter circle. */
export function MonteCarloPi() {
  const t = useT();
  const [pts, setPts] = useState<Pt[]>([]);

  const add = (n: number) => {
    const fresh = Array.from({ length: n }, () => ({ x: Math.random(), y: Math.random() }));
    setPts((p) => [...p, ...fresh].slice(-3000));
  };
  const inside = pts.filter((p) => p.x * p.x + p.y * p.y <= 1).length;
  const est = pts.length ? (4 * inside) / pts.length : 0;
  const size = 200;

  return (
    <div className="visual">
      <div className="visual-controls">
        <button type="button" className="chip" onClick={() => add(10)}>{t('+10 points')}</button>
        <button type="button" className="chip" onClick={() => add(100)}>+100</button>
        <button type="button" className="chip" onClick={() => add(1000)}>+1000</button>
        <button type="button" className="chip" onClick={() => setPts([])}>{t('Reset')}</button>
      </div>
      <svg viewBox={`0 0 ${size} ${size}`} width="100%" style={{ maxWidth: 260 }} role="img" aria-label={t('Random points in a square with a quarter circle')}>
        <rect x="0" y="0" width={size} height={size} fill="none" stroke="currentColor" />
        <path d={`M 0 ${size} A ${size} ${size} 0 0 1 ${size} 0`} fill="none" stroke="currentColor" />
        {pts.map((p, i) => (
          <circle key={i} cx={p.x * size} cy={size - p.y * size} r="1.6" fill={p.x * p.x + p.y * p.y <= 1 ? '#2563eb' : '#f97316'} />
        ))}
      </svg>
      <p className="visual-label">
        {t('{n} points, {inside} inside (blue). Estimate:', { n: pts.length, inside })} 4 x {inside} / {pts.length || 0} = <strong>{pts.length ? est.toFixed(3) : '?'}</strong>
        {pts.length ? ' ' + t('(real pi = 3.1416, error {e})', { e: Math.abs(est - Math.PI).toFixed(3) }) : null}
      </p>
    </div>
  );
}
