import type { CSSProperties } from 'react';
import { Link } from 'react-router';
import { kindOf } from '../../core/config';
import { content } from '../../core/content';
import { checkKey, type Progress } from '../../core/progress';
import { useT } from '../../core/i18n';

/** Your goal: the roadmap you set as your focus, or else the one you last ticked a skill in or read a lesson from. */
function goalOf(p: Progress) {
  const focus = content.roadmaps.find((r) => r.id === p.settings.focus);
  if (focus) return focus;
  let best: { r: (typeof content.roadmaps)[number]; at: string } | undefined;
  for (const r of content.roadmaps) {
    let at = '';
    for (const [k, t] of Object.entries(p.checks)) if (k.startsWith(`${r.id}::`) && t > at) at = t;
    for (const st of r.stages) if (!st.done_in) for (const id of st.topics ?? []) if (p.opened[id] > at) at = p.opened[id];
    if (at && (!best || at > best.at)) best = { r, at };
  }
  return best?.r;
}

export function GoalCard({ p }: { p: Progress }) {
  const t = useT();
  const r = goalOf(p);
  if (!r) {
    return (
      <section>
        <h2 className="section-title today-section">{t('Your goal')}</h2>
        <Link to="/courses?shelf=beyond" className="today-subject" style={{ '--spine': 'var(--rule)' } as CSSProperties}>
          <span className="today-subject-title">{t('Pick a job path or goal')}</span>
          <span className="today-subject-stats">{t('Open one in Beyond class and tick a skill. It will show here with your next step.')}</span>
        </Link>
      </section>
    );
  }
  // The same "where you are" as the roadmap page: the first stage with skills left to tick.
  const done = (c: string) => !!p.checks[checkKey(r.id, c)];
  const all = r.stages.flatMap((st) => (st.done_in ? [] : st.checks ?? []));
  const ticked = all.filter(done).length;
  const current = r.stages.findIndex((st) => !st.done_in && !(st.checks ?? []).every(done));
  const here = r.stages[current];
  const next = here?.checks?.find((c) => !done(c));
  return (
    <section>
      <h2 className="section-title today-section">{t('Your goal')}</h2>
      <Link to={`/roadmap/${r.id}`} className="today-subject" style={{ '--spine': kindOf(r.kind).color } as CSSProperties}>
        <span className="today-subject-head">
          <span className="today-subject-title">{r.title}</span>
          {all.length > 0 && <span className="today-subject-count" aria-label={t('{done} of {total} skills ticked', { done: ticked, total: all.length })}>{ticked}/{all.length}</span>}
        </span>
        {all.length > 0 && <span className="meter" aria-hidden="true"><span style={{ width: `${(ticked / all.length) * 100}%` }} /></span>}
        <span className="today-subject-stats">
          {here ? (
            <>
              <strong className="today-subject-when">{t('Stage {n} of {total}', { n: current + 1, total: r.stages.length })}: {here.title}.</strong>{' '}
              {next && t('Next: {step}', { step: next })}
            </>
          ) : t('Every stage is done.')}
        </span>
      </Link>
    </section>
  );
}
