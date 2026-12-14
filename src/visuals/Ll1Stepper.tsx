import { useMemo, useState } from 'react';
import { useT } from '../core/i18n';

// Grammar: E -> T E'   E' -> + T E' | e   T -> F T'   T' -> * F T' | e   F -> ( E ) | id
const table: Record<string, Record<string, string[]>> = {
  E: { '(': ['T', "E'"], id: ['T', "E'"] },
  "E'": { '+': ['+', 'T', "E'"], ')': [], $: [] },
  T: { '(': ['F', "T'"], id: ['F', "T'"] },
  "T'": { '*': ['*', 'F', "T'"], '+': [], ')': [], $: [] },
  F: { '(': ['(', 'E', ')'], id: ['id'] },
};

const inputs = ['id + id * id', 'id * ( id + id )', 'id + * id'];

/** What happened at a step: text to translate, with the values to fill in. */
type Action = [string, Record<string, string>?];
type Row = { stack: string[]; rest: string[]; action: Action; error?: boolean };

function run(text: string): Row[] {
  const toks = [...text.split(' '), '$'];
  const stack = ['$', 'E'];
  let i = 0;
  const rows: Row[] = [];
  for (let guard = 0; guard < 80; guard++) {
    const top = stack[stack.length - 1];
    const a = toks[i];
    const base = { stack: [...stack].reverse(), rest: toks.slice(i) };
    if (top in table) {
      const rule = table[top][a];
      if (!rule) {
        rows.push({ ...base, action: ['empty cell M[{top}, {a}]: syntax error', { top, a }], error: true });
        return rows;
      }
      rows.push({ ...base, action: [`${top} -> ${rule.length ? rule.join(' ') : 'e'}`] });
      stack.pop();
      for (let k = rule.length - 1; k >= 0; k--) stack.push(rule[k]);
    } else if (top === a) {
      rows.push({ ...base, action: top === '$' ? ['match $: accepted'] : ['match {a}', { a }] });
      if (top === '$') return rows;
      stack.pop();
      i++;
    } else {
      rows.push({ ...base, action: ['expected {top}, found {a}: syntax error', { top, a }], error: true });
      return rows;
    }
  }
  return rows;
}

/** Step through an LL(1) parse of an expression using the parsing table. */
export function Ll1Stepper() {
  const t = useT();
  const [pick, setPick] = useState(0);
  const [step, setStep] = useState(0);
  const rows = useMemo(() => run(inputs[pick]), [pick]);
  const row = rows[Math.min(step, rows.length - 1)];
  const done = step >= rows.length - 1;

  return (
    <div className="visual">
      <div className="visual-controls">
        {inputs.map((x, i) => (
          <button key={x} type="button" className={i === pick ? 'chip chip-on' : 'chip'} onClick={() => { setPick(i); setStep(0); }}>{x}</button>
        ))}
      </div>
      <div className="visual-controls">
        <button type="button" className="chip" disabled={step === 0} onClick={() => setStep(step - 1)}>{t('back')}</button>
        <button type="button" className="chip chip-on" disabled={done} onClick={() => setStep(step + 1)}>{t('next step')}</button>
        <button type="button" className="chip" onClick={() => setStep(0)}>{t('restart')}</button>
      </div>
      <div className="buckets">
        <div className="bucket"><strong>{t('Stack (top first)')}</strong><span>{row.stack.join(' ')}</span></div>
        <div className="bucket"><strong>{t('Input left')}</strong><span>{row.rest.join(' ')}</span></div>
      </div>
      <p className="visual-label">{t('Step {n} of {total}:', { n: Math.min(step, rows.length - 1) + 1, total: rows.length })} <strong>{t(row.action[0], row.action[1])}</strong>{done && row.error ? ` (${t('stop')})` : ''}</p>
    </div>
  );
}
