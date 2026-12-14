import { useState } from 'react';
import { useT } from '../core/i18n';

/** Pick a pass mark on a 0 to 30 scale and see the partitions and the boundary values. */
export function BoundaryTester() {
  const t = useT();
  const max = 30;
  const [mark, setMark] = useState(24);
  const [three, setThree] = useState(false);

  const two = [-1, 0, mark - 1, mark, max, max + 1];
  const threeV = [-1, 0, 1, mark - 2, mark - 1, mark, mark + 1, max - 1, max, max + 1];
  const values = Array.from(new Set(three ? threeV : two)).filter((v) => v >= -1 && v <= max + 1).sort((a, b) => a - b);

  const kind = (v: number) => {
    if (v < 0 || v > max) return 'invalid';
    return v >= mark ? 'admitted' : 'refused';
  };

  return (
    <div className="visual">
      <label className="visual-label">
        {t('Pass mark: {mark} (marks go from 0 to {max})', { mark, max })}
        <input type="range" min={2} max={max - 1} value={mark} onChange={(e) => setMark(Number(e.target.value))} />
      </label>
      <div className="visual-controls">
        <button type="button" className={!three ? 'chip chip-on' : 'chip'} onClick={() => setThree(false)}>{t('2-value')}</button>
        <button type="button" className={three ? 'chip chip-on' : 'chip'} onClick={() => setThree(true)}>{t('3-value')}</button>
      </div>
      <div className="buckets">
        <div className="bucket"><strong>{t('Invalid')}</strong><span>{t('below 0')}</span></div>
        <div className="bucket"><strong>{t('Refused')}</strong><span>{t('{a} to {b}', { a: 0, b: mark - 1 })}</span></div>
        <div className="bucket"><strong>{t('Admitted')}</strong><span>{t('{a} to {b}', { a: mark, b: max })}</span></div>
        <div className="bucket"><strong>{t('Invalid')}</strong><span>{t('above {max}', { max })}</span></div>
      </div>
      <p className="visual-label">{t('Test values ({n}):', { n: values.length })}</p>
      <div className="visual-controls">
        {values.map((v) => (
          <span key={v} className="chip chip-on" title={t(kind(v))}>{v}: {t(kind(v))}</span>
        ))}
      </div>
    </div>
  );
}
