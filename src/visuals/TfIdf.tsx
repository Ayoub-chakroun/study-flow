import { useState } from 'react';
import { useT } from '../core/i18n';

const docs = [
  'the cat sat on the mat',
  'the dog chased the cat',
  'the dog sat on the log',
];

/** Pick a word and see its TF, IDF and TF-IDF in each of three small documents. */
export function TfIdf() {
  const t = useT();
  const words = Array.from(new Set(docs.flatMap((d) => d.split(' '))));
  const [word, setWord] = useState('cat');
  const df = docs.filter((d) => d.split(' ').includes(word)).length;
  const idf = Math.log(docs.length / df);
  return (
    <div className="visual">
      <div className="visual-controls">
        {words.map((w) => (
          <button key={w} className={w === word ? 'chip chip-on' : 'chip'} onClick={() => setWord(w)}>{w}</button>
        ))}
      </div>
      <p className="visual-label">
        {t('"{word}" appears in', { word })} <strong>{df}</strong> {t('of {n} documents, so', { n: docs.length })} IDF = ln({docs.length}/{df}) = <strong>{idf.toFixed(3)}</strong>.
      </p>
      {docs.map((d, i) => {
        const toks = d.split(' ');
        const n = toks.filter((t) => t === word).length;
        const tf = n / toks.length;
        return (
          <p key={d} className="visual-label">
            {t('Doc {i}: "{d}".', { i: i + 1, d })} TF = {n}/{toks.length} = {tf.toFixed(3)}, TF-IDF = <strong>{(tf * idf).toFixed(3)}</strong>
          </p>
        );
      })}
      <p className="visual-label">{t('Words found in every document, like "the", always score 0. Rare words score high.')}</p>
    </div>
  );
}
