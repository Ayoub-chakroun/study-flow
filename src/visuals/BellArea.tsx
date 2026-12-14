import { useState } from 'react';
import { useT } from '../core/i18n';

/** Standard normal distribution function, Φ(z), from an erf approximation (error < 1e-7). */
function phi(z: number) {
  const t = 1 / (1 + 0.3275911 * Math.abs(z) / Math.SQRT2);
  const poly = t * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429))));
  const erf = 1 - poly * Math.exp(-(z * z) / 2);
  return z >= 0 ? (1 + erf) / 2 : (1 - erf) / 2;
}

const W = 320;
const H = 170;

/**
 * A trip takes m minutes on average, give or take σ. You have `limit` minutes.
 * The bell shows every possible trip time; the pink part is the chance of being late.
 * Below, the same question is turned into z = (limit − m) / σ and read with Φ.
 */
export function BellArea() {
  const t = useT();
  const [m, setM] = useState(13);
  const [s, setS] = useState(3);
  const [limit, setLimit] = useState(15);

  const lo = 0;
  const hi = 30;
  const x = (v: number) => ((v - lo) / (hi - lo)) * W;
  const y = (v: number) => H - 8 - (Math.exp(-0.5 * ((v - m) / s) ** 2) / s) * (H - 20);

  const points: string[] = [];
  const late: string[] = [`${x(Math.max(limit, lo))},${H - 8}`];
  for (let v = lo; v <= hi + 1e-9; v += 0.25) {
    points.push(`${x(v)},${y(v)}`);
    if (v >= limit) late.push(`${x(v)},${y(v)}`);
  }
  late.push(`${x(hi)},${H - 8}`);

  const z = (limit - m) / s;
  const pLate = 1 - phi(z);

  return (
    <div className="visual">
      <div className="visual-controls">
        <label htmlFor="ba-m">{t('Average trip (m):')}</label>
        <input id="ba-m" type="range" min={5} max={25} value={m} onChange={(e) => setM(Number(e.target.value))} />
        <strong className="big">{m}</strong>
      </div>
      <div className="visual-controls">
        <label htmlFor="ba-s">{t('Spread (σ):')}</label>
        <input id="ba-s" type="range" min={1} max={6} step={0.5} value={s} onChange={(e) => setS(Number(e.target.value))} />
        <strong className="big">{s}</strong>
      </div>
      <div className="visual-controls">
        <label htmlFor="ba-l">{t('Time you have:')}</label>
        <input id="ba-l" type="range" min={5} max={25} value={limit} onChange={(e) => setLimit(Number(e.target.value))} />
        <strong className="big">{limit}</strong>
      </div>

      <svg className="bell" viewBox={`0 0 ${W} ${H}`} role="img"
        aria-label={t('Bell curve of trip times. The part after {limit} minutes is the chance of being late.', { limit })}>
        <polygon className="bell-late" points={late.join(' ')} />
        <polyline className="bell-line" points={points.join(' ')} />
        <line className="bell-limit" x1={x(limit)} x2={x(limit)} y1={8} y2={H - 8} />
        <line className="bell-axis" x1={0} x2={W} y1={H - 8} y2={H - 8} />
        {[0, 10, 20, 30].map((v) => (
          <text key={v} className="bell-tick" x={Math.min(Math.max(x(v), 8), W - 8)} y={H}>{v}</text>
        ))}
      </svg>

      <p className="visual-note">
        {t('Standardise:')} z = ({limit} − {m}) ÷ {s} = <strong>{z.toFixed(2)}</strong>, {t('then late = 1 − Φ({z}).', { z: z.toFixed(2) })}
      </p>
      <p className="visual-result">{t('Chance of being late: {p}% (the pink part)', { p: (100 * pLate).toFixed(1) })}</p>
    </div>
  );
}
