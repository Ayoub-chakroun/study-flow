import { useState } from 'react';
import { useT } from '../core/i18n';

const STUDENTS = 100;

/**
 * 100 students answer one multiple-choice question.
 * Some know the answer; the rest guess among m choices.
 * Among the correct answers, how many students really knew?  (Bayes, shown with people instead of formulas.)
 */
export function GuessCrowd() {
  const t = useT();
  const [know, setKnow] = useState(60); // out of 100
  const [m, setM] = useState(4);

  const guessers = STUDENTS - know;
  const lucky = Math.round(guessers / m);
  const correct = know + lucky;
  const share = correct ? Math.round((100 * know) / correct) : 0;

  const kinds = Array.from({ length: STUDENTS }, (_, i) =>
    i < know ? 'know' : i < know + lucky ? 'lucky' : 'wrong');

  return (
    <div className="visual">
      <div className="visual-controls">
        <label htmlFor="gc-know">{t('Students who know:')}</label>
        <input id="gc-know" type="range" min={0} max={100} step={5} value={know} onChange={(e) => setKnow(Number(e.target.value))} />
        <strong className="big">{know}</strong>
      </div>
      <div className="visual-controls">
        <span>{t('Choices per question:')}</span>
        {[2, 3, 4, 5].map((c) => (
          <button key={c} type="button" className={c === m ? 'chip chip-on' : 'chip'} onClick={() => setM(c)}>{c}</button>
        ))}
      </div>

      <div className="crowd" aria-hidden="true">
        {kinds.map((k, i) => <span key={i} className={`head head-${k}`} />)}
      </div>
      <ul className="legend">
        <li><span className="head head-know" /> {t('Knew it:')} <strong>{know}</strong></li>
        <li><span className="head head-lucky" /> {t('Guessed right:')} <strong>{lucky}</strong> {t('(1 in {m} of the {g} guessers)', { m, g: guessers })}</li>
        <li><span className="head head-wrong" /> {t('Guessed wrong:')} <strong>{guessers - lucky}</strong></li>
      </ul>

      <p className="visual-result">
        {t('{correct} students answered right. Only {know} of them really knew, so {share}%.', { correct, know, share })}
      </p>
    </div>
  );
}
