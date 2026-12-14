import { useState } from 'react';
import { useT } from '../core/i18n';

type Machine = {
  name: string;
  states: string[];
  finals: number[];
  next: Record<string, number[]>; // symbol -> next state for each state index
  hint: string;
};

const machines: Machine[] = [
  {
    name: 'ends with ab',
    states: ['0 nothing yet', '1 just read a', '2 just read ab'],
    finals: [2],
    next: { a: [1, 1, 1], b: [0, 2, 0] },
    hint: 'Try aab (accepted) then add an a (rejected).',
  },
  {
    name: 'even number of a',
    states: ['E even', 'O odd'],
    finals: [0],
    next: { a: [1, 0], b: [0, 1] },
    hint: 'Every a flips the state. b does nothing.',
  },
  {
    name: 'contains aa',
    states: ['0 no a yet', '1 one a', '2 aa seen'],
    finals: [2],
    next: { a: [1, 2, 2], b: [0, 0, 2] },
    hint: 'Once aa is seen you stay in state 2 forever.',
  },
];

/** Feed letters to a small DFA and watch the state change. */
export function DfaRunner() {
  const t = useT();
  const [mi, setMi] = useState(0);
  const [word, setWord] = useState('');
  const m = machines[mi];

  let state = 0;
  const path = [0];
  for (const ch of word) {
    state = m.next[ch][state];
    path.push(state);
  }
  const accepted = m.finals.includes(state);

  return (
    <div className="visual">
      <div className="visual-controls">
        {machines.map((x, i) => (
          <button key={x.name} type="button" className={i === mi ? 'chip chip-on' : 'chip'} onClick={() => { setMi(i); setWord(''); }}>{t(x.name)}</button>
        ))}
      </div>
      <div className="buckets">
        {m.states.map((s, i) => (
          <div key={s} className="bucket" style={i === state ? { borderStyle: 'solid', borderColor: 'var(--highlight)' } : undefined}>
            <strong>{m.finals.includes(i) ? t('{state} (final)', { state: t(s) }) : t(s)}</strong>
            {i === state ? <span className="chip chip-on">{t('you are here')}</span> : null}
          </div>
        ))}
      </div>
      <div className="visual-controls">
        <button type="button" className="chip" onClick={() => setWord(word + 'a')}>{t('read a')}</button>
        <button type="button" className="chip" onClick={() => setWord(word + 'b')}>{t('read b')}</button>
        <button type="button" className="chip" onClick={() => setWord(word.slice(0, -1))}>{t('undo')}</button>
        <button type="button" className="chip" onClick={() => setWord('')}>{t('reset')}</button>
      </div>
      <p className="visual-label">
        {t('Word:')} <strong>{word || t('(empty word)')}</strong>. {t('Path of states:')} <strong>{path.join(' → ')}</strong>.
      </p>
      <p className="visual-label">
        {t('The word is')} <strong>{accepted ? t('ACCEPTED') : t('rejected')}</strong>. {t(m.hint)}
      </p>
    </div>
  );
}
