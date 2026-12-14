import { useEffect, useState } from 'react';
import { useT } from '../core/i18n';

/** One loop = a row of n dots. A loop inside a loop = a square of n × n dots. */
export function LoopGrid() {
  const t = useT();
  const [n, setN] = useState(5);
  const [lit, setLit] = useState(-1); // -1 means "show all"
  const total = n * n;

  useEffect(() => {
    if (lit < 0 || lit >= total) return;
    const t = window.setTimeout(() => setLit((s) => s + 1), Math.max(25, 1500 / total));
    return () => clearTimeout(t);
  }, [lit, total]);

  const shown = lit < 0 ? total : lit;

  return (
    <div className="visual">
      <div className="visual-controls">
        <label htmlFor="loop-n">{t('Items (n):')}</label>
        <input id="loop-n" type="range" min={2} max={10} value={n}
          onChange={(e) => { setN(Number(e.target.value)); setLit(-1); }} />
        <strong className="big">{n}</strong>
      </div>

      <p className="visual-label">{t('One loop:')} <strong>{n}</strong> {t('steps')}</p>
      <div className="dots" style={{ ['--n' as string]: n }}>
        {Array.from({ length: n }, (_, k) => <span key={k} className="dot dot-on" />)}
      </div>

      <p className="visual-label">{t('Loop inside a loop:')} <strong>{shown}</strong> {t('steps')}</p>
      <div className="dots" style={{ ['--n' as string]: n }}>
        {Array.from({ length: total }, (_, k) => <span key={k} className={k < shown ? 'dot dot-on' : 'dot'} />)}
      </div>

      <div className="visual-controls">
        <button type="button" className="go" onClick={() => setLit(0)}>{t('Play')}</button>
      </div>
    </div>
  );
}
