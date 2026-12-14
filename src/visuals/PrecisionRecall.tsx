import { useState } from 'react';
import { useT } from '../core/i18n';

// TD1 exercise 2: ranked results, 10 relevant documents exist in the whole collection.
const results = [
  { id: 588, rel: true }, { id: 589, rel: true }, { id: 576, rel: true }, { id: 590, rel: false },
  { id: 986, rel: false }, { id: 592, rel: true }, { id: 884, rel: false }, { id: 988, rel: false },
  { id: 578, rel: true }, { id: 985, rel: false },
];
const totalRelevant = 10;

/** Slide k along a ranked result list and watch precision and recall change. */
export function PrecisionRecall() {
  const t = useT();
  const [k, setK] = useState(3);
  const shown = results.slice(0, k);
  const hits = shown.filter((r) => r.rel).length;
  const p = k ? hits / k : 0;
  const r = hits / totalRelevant;
  return (
    <div className="visual">
      <div className="visual-controls">
        <label className="visual-label">
          {t('Documents returned (k):')} <strong>{k}</strong>
          <input type="range" min={1} max={10} value={k} onChange={(e) => setK(Number(e.target.value))} />
        </label>
      </div>
      <div className="visual-controls">
        {results.map((x, i) => (
          <span key={x.id} className={i < k ? (x.rel ? 'chip chip-on' : 'chip') : 'chip'} style={{ opacity: i < k ? 1 : 0.35 }}>
            {i + 1}. doc {x.id} {x.rel ? t('(relevant)') : t('(not relevant)')}
          </span>
        ))}
      </div>
      <p className="visual-label">
        {t('Relevant found:')} <strong>{hits}</strong> {t('of {n} in the collection.', { n: totalRelevant })}{' '}
        {t('Precision =')} {hits}/{k} = <strong>{p.toFixed(2)}</strong>. {t('Recall =')} {hits}/{totalRelevant} = <strong>{r.toFixed(2)}</strong>.
      </p>
      <p className="visual-label">{t('Return more documents and recall can only go up, while precision usually drops.')}</p>
    </div>
  );
}
