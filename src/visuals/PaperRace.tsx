import { useEffect, useRef, useState } from 'react';
import { useT } from '../core/i18n';

const SIZES = [16, 100, 1000];

/**
 * Two students look for their exam paper in the same pile.
 * Yassine checks papers one by one; Mariem throws away half the pile each look.
 * Each bar shows the papers they still have to search.
 */
export function PaperRace() {
  const t = useT();
  const [n, setN] = useState(100);
  const [slow, setSlow] = useState({ looks: 0, left: 100 });
  const [fast, setFast] = useState({ looks: 0, left: 100 });
  const [running, setRunning] = useState(false);
  const timers = useRef<number[]>([]);

  const clear = () => {
    timers.current.forEach((t) => clearInterval(t));
    timers.current = [];
  };
  useEffect(() => clear, []);

  const reset = (size: number) => {
    clear();
    setRunning(false);
    setSlow({ looks: 0, left: size });
    setFast({ looks: 0, left: size });
  };

  const start = () => {
    reset(n);
    setRunning(true);
    const tick = Math.max(5, Math.round(5000 / n)); // one look = one tick, for both
    let a = 0;
    let b = n;
    let bLooks = 0;
    timers.current = [
      window.setInterval(() => {
        a += 1;
        setSlow({ looks: a, left: n - a });
        if (a >= n) {
          clear();
          setRunning(false);
        }
      }, tick),
      window.setInterval(() => {
        if (b <= 1) return;
        b = Math.ceil(b / 2);
        bLooks += 1;
        setFast({ looks: bLooks, left: b === 1 ? 0 : b });
      }, tick),
    ];
  };

  const finish = () => {
    clear();
    setRunning(false);
    setSlow({ looks: n, left: 0 });
    setFast({ looks: Math.ceil(Math.log2(n)), left: 0 });
  };

  const started = slow.looks > 0;
  const bothDone = slow.left === 0 && fast.left === 0 && started;

  return (
    <div className="visual">
      <div className="visual-controls">
        <span>{t('Papers:')}</span>
        {SIZES.map((s) => (
          <button key={s} type="button" className={s === n ? 'chip chip-on' : 'chip'}
            onClick={() => { setN(s); reset(s); }}>
            {s}
          </button>
        ))}
      </div>

      <p className="visual-note">{t('The bar shows the papers they still have to search.')}</p>
      <Runner name="Yassine" how={t('one by one')} looks={slow.looks} left={slow.left} total={n} color="var(--spine-stack)" />
      <Runner name="Mariem" how={t('half each time')} looks={fast.looks} left={fast.left} total={n} color="var(--blue)" />

      <div className="visual-controls">
        {running ? (
          <button type="button" className="chip" onClick={finish}>{t('Skip to the end')}</button>
        ) : (
          <button type="button" className="go" onClick={start}>{started ? t('Race again') : t('Start')}</button>
        )}
      </div>
      <p className="visual-result" aria-live="polite">
        {bothDone
          ? t('Mariem: {a} looks. Yassine: {b} looks.', { a: fast.looks, b: n })
          : started && fast.left === 0
            ? t('Mariem found it in {n} looks!', { n: fast.looks })
            : ' '}
      </p>
    </div>
  );
}

function Runner(props: { name: string; how: string; looks: number; left: number; total: number; color: string }) {
  const { name, how, looks, left, total, color } = props;
  const found = looks > 0 && left === 0;
  const t = useT();
  return (
    <div className="runner" style={{ ['--lane' as string]: color }}>
      <p className="runner-who"><strong>{name}</strong> {how}</p>
      <div className="runner-row">
        <div className="bar" role="img" aria-label={t('{n} papers left', { n: left })}>
          <div className="bar-fill" style={{ width: `${(left / total) * 100}%` }} />
        </div>
        <span className="runner-looks">{found ? t('Found!') : t('{n} looks', { n: looks })}</span>
      </div>
    </div>
  );
}
