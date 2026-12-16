import { localDay, type Progress } from '../../core/progress';
import { useT } from '../../core/i18n';

const WEEKS = 26;

function buildDays(progress: Progress) {
  const counts: Record<string, number> = {};
  const add = (iso: string) => {
    const d = localDay(new Date(iso));
    counts[d] = (counts[d] ?? 0) + 1;
  };
  progress.log.forEach((l) => add(l.t));
  Object.values(progress.opened).forEach(add);

  const today = new Date();
  today.setHours(12, 0, 0, 0);
  // Start on the Monday WEEKS-1 weeks back, so each column is one week.
  const start = new Date(today);
  start.setDate(start.getDate() - ((start.getDay() + 6) % 7) - (WEEKS - 1) * 7);
  const days: { day: string; n: number; future: boolean }[] = [];
  for (let i = 0; i < WEEKS * 7; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const day = localDay(d);
    days.push({ day, n: counts[day] ?? 0, future: d > today });
  }
  return days;
}

/** A GitHub-style grid: one square per day, darker means more study that day. */
export function ActivityGrid({ progress }: { progress: Progress }) {
  const t = useT();
  const days = buildDays(progress);
  const level = (n: number) => (n === 0 ? 0 : n < 5 ? 1 : n < 15 ? 2 : n < 30 ? 3 : 4);
  const active = days.filter((d) => d.n > 0).length;
  let streak = 0;
  for (let i = days.findIndex((d) => d.future) - 1; i >= 0 && days[i] !== undefined; i--) {
    if (days[i].n > 0) streak++;
    else if (i === days.findIndex((d) => d.future) - 1) continue; // today may still be empty
    else break;
  }
  return (
    <section className="activity" aria-label={t('Study activity')}>
      <h2 className="section-title today-section">{t('Your last 6 months')}</h2>
      <div className="activity-grid" role="img" aria-label={t('{n} study days in the last 6 months', { n: active })}>
        {days.map((d, i) => (
          <i key={d.day} style={{ animationDelay: `${Math.floor(i / 7) * 18}ms` }} className={d.future ? 'cell cell-future' : `cell cell-${level(d.n)}`} title={`${d.day}: ${t.n(d.n, 'activity', 'activities')}`} />
        ))}
      </div>
      <p className="activity-note">
        {active === 0 ? t('Study today and your first square lights up.') : t('{days} of study', { days: t.n(active, 'day') }) + (streak > 1 ? t(', {n} in a row', { n: streak }) : '') + '.'}
      </p>
    </section>
  );
}
