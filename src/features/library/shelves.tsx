import { useLayoutEffect, useRef, type ReactElement } from 'react';
import { Link, useSearchParams } from 'react-router';
import { groupItems, kindOf } from '../../core/config';
import { content } from '../../core/content';
import { checkKey, examDateOf, useProgress } from '../../core/progress';
import { useT } from '../../core/i18n';
import { ExamBadge } from './screens';
import { related, spine } from './util';

type Item = {
  key: string; to: string; kind: string; semester?: string; title: string;
  read: number; total: number; examDate?: string; papers: number; stages?: number;
  comingSoon?: boolean; after?: string;
  /** Roadmaps only: hours for a first pass, skills ticked, and the moonshot stage's title if it has one. */
  hours?: number; skills?: { done: number; total: number }; moonshot?: string;
  /** Roadmaps only: where you are, the first stage with skills left to tick (none once every stage is done). */
  stage?: { n: number; total: number; title: string };
  /** Roadmaps only: the start of the summary, enough to say what it is in a line. */
  blurb?: string;
  /** Job paths only: the roadmaps to finish first, in order. */
  steps?: { key: string; to: string; title: string; hours: number; done: boolean }[];
};

/** The first sentence of a summary, or the first two when the first is too short to say much. */
function blurbOf(summary: unknown): string | undefined {
  if (typeof summary !== 'string' || !summary.trim()) return undefined;
  const sentences = summary.match(/[^.!?]+[.!?]+(\s|$)/g) ?? [summary];
  let out = '';
  for (const x of sentences) {
    out += x;
    if (out.trim().length >= 55) break;
  }
  return out.trim();
}

/** Roadmaps as items, in the suggested order (order: in roadmap.yaml); ones without it go last. */
function roadmapItems(progress: ReturnType<typeof useProgress>): Item[] {
  const items = [...content.roadmaps].sort((a, b) => Number(a.meta.order ?? 99) - Number(b.meta.order ?? 99)).map((r) => {
    // Stages taught in another roadmap (done_in) are counted there, not here.
    const own = r.stages.filter((st) => !st.done_in);
    const topics = own.flatMap((st) => st.topics ?? []);
    const checks = own.flatMap((st) => st.checks ?? []);
    // The same "where you are" as the roadmap page and Today.
    const done = (c: string) => !!progress.checks[checkKey(r.id, c)];
    const cur = r.stages.findIndex((st) => !st.done_in && !(st.checks ?? []).every(done));
    return {
      key: r.id, to: `/roadmap/${r.id}`, kind: r.kind, title: r.title,
      hours: own.reduce((n, st) => n + (st.moonshot ? 0 : st.hours ?? 0), 0),
      skills: { done: checks.filter(done).length, total: checks.length },
      stage: cur >= 0 ? { n: cur + 1, total: r.stages.length, title: r.stages[cur].title } : undefined,
      moonshot: r.stages.find((st) => st.moonshot)?.title,
      blurb: blurbOf(r.meta.summary),
      read: 0, total: topics.length, papers: 0, stages: own.length, topics,
      after: related(r.meta, 'needs_first').map((x) => content.roadmaps.find((o) => o.id === x.roadmap)?.title ?? x.roadmap).join(', ') || undefined,
    };
  });
  const byId = new Map(items.map((it) => [it.key, it]));
  // Everything to finish before a roadmap: its "do first" list, and theirs before them, in order.
  const before = (id: string, seen: Set<string>): string[] => {
    const out: string[] = [];
    for (const x of related(content.roadmaps.find((o) => o.id === id)?.meta ?? {}, 'needs_first')) {
      if (seen.has(x.roadmap)) continue;
      seen.add(x.roadmap);
      out.push(...before(x.roadmap, seen), x.roadmap);
    }
    return out;
  };
  return items.map(({ topics, ...it }) => ({
    ...it,
    read: topics.filter((t) => progress.opened[t]).length,
    steps: before(it.key, new Set([it.key])).flatMap((id) => {
      const s = byId.get(id);
      return s ? [{ key: s.key, to: s.to, title: s.title, hours: s.hours ?? 0, done: s.skills.total > 0 && s.skills.done === s.skills.total }] : [];
    }),
  }));
}

/** All the things you can study, as cards. Courses and paths share the same card. */
function useItems(): Item[] {
  const progress = useProgress();
  const count = (ids: string[]) => ids.filter((t) => progress.opened[t]).length;
  // A subject whose lessons all sit in the roadmap with the same id (Python) would show twice; keep the roadmap.
  const inRoadmap = (s: (typeof content.subjects)[number]) => {
    const r = content.roadmaps.find((x) => x.id === s.id);
    return !!r && s.topics.length > 0 && s.topics.every((id) => r.stages.some((st) => st.topics?.includes(id)));
  };
  // Courses with lessons come first; "coming soon" ones follow so they never push real ones down.
  const subjects = content.subjects.filter((s) => !inRoadmap(s)).sort((a, b) => Number(!!a.comingSoon) - Number(!!b.comingSoon));
  return [
    ...subjects.map((s) => ({
      key: s.id, to: `/subject/${s.id}`, kind: s.kind, semester: s.semester, title: s.title,
      read: count(s.topics), total: s.topics.length,
      examDate: examDateOf(progress, s), papers: s.exams.length, comingSoon: s.comingSoon,
    })),
    ...roadmapItems(progress),
  ];
}

function Card({ it, showKind, hideExam }: { it: Item; showKind: boolean; hideExam?: boolean }) {
  const t = useT();
  const started = it.read > 0;
  return (
    <li>
      <Link to={it.to} className={it.comingSoon ? 'notebook notebook-soon' : 'notebook'} style={spine(it.kind)}>
        {showKind && <span className="notebook-kind">{t(kindOf(it.kind).label)}</span>}
        <span className="notebook-title">{it.title}</span>
        <span className="notebook-foot">
          {it.total > 0 && (
            <span className="notebook-progress">
              <span className="meter" aria-hidden="true"><span style={{ width: `${(it.read / it.total) * 100}%` }} /></span>
              <span>{started ? t('{read} of {total} lessons read', { read: it.read, total: it.total }) : t.n(it.total, 'lesson')}</span>
            </span>
          )}
          {it.comingSoon && <span className="notebook-meta">{t('Lessons coming soon')}</span>}
          {it.examDate && !hideExam && <ExamBadge date={it.examDate} />}
          {it.papers > 0 && <span className="notebook-meta">{t.n(it.papers, 'paper')}</span>}
          {it.stages !== undefined && <span className="notebook-meta">{t.n(it.stages, 'stage')}</span>}
          {it.after && <span className="notebook-meta">{t('After {what}', { what: it.after })}</span>}
        </span>
      </Link>
    </li>
  );
}

function Shelf({ items, showKind = false, hideExam = false }: { items: Item[]; showKind?: boolean; hideExam?: boolean }) {
  return <ul className="shelf">{items.map((it) => <Card key={it.key} it={it} showKind={showKind} hideExam={hideExam} />)}</ul>;
}

/** The current stage in words, like "Stage 2 of 8: React". */
function stageText(t: ReturnType<typeof useT>, it: Item) {
  return it.stage ? `${t('Stage {n} of {total}', { n: it.stage.n, total: it.stage.total })}: ${it.stage.title}` : t('Every stage is done.');
}

/** How far into a roadmap you are and the stage you are on, or nothing if you have not started it. */
function Progress({ it, withStage = true }: { it: Item; withStage?: boolean }) {
  const t = useT();
  const sk = it.skills;
  if (!sk || sk.done === 0) return null;
  return (
    <span className="beyond-progress">
      <span className="meter" aria-hidden="true"><span style={{ width: `${(sk.done / sk.total) * 100}%` }} /></span>
      <span>{withStage && `${stageText(t, it).replace(/\.$/, '')}. `}{t('{done} of {total} skills ticked', { done: sk.done, total: sk.total })}</span>
    </span>
  );
}

/** Each job is one line: the job on the left, and what to finish before it on the right, in order. */
function JobLanes({ items }: { items: Item[] }) {
  const t = useT();
  const ref = useRef<HTMLUListElement>(null);
  useLayoutEffect(() => {
    const ul = ref.current;
    if (!ul) return;
    // When a route wraps, draw one curved line from the end of a row to the start of the next, so no step looks cut off.
    const draw = () => ul.querySelectorAll<HTMLElement>('.lane').forEach((lane) => {
      const box = lane.getBoundingClientRect();
      const row = getComputedStyle(lane.querySelector('.lane-path')!).flexDirection === 'row';
      const steps = [...lane.querySelectorAll<HTMLElement>('.lane-step')];
      const d = steps.map((s, i) => {
        const prev = steps[i - 1]?.querySelector('a')?.getBoundingClientRect();
        const next = s.querySelector('a')!.getBoundingClientRect();
        const bend = row && !!prev && next.top >= prev.bottom;
        s.classList.toggle('lane-step-bend', bend);
        if (!bend) return '';
        const x1 = prev.right - prev.height / 2 - box.left, x2 = next.left + 17 - box.left;
        const y1 = prev.bottom - box.top, y2 = next.top - box.top, ym = (y1 + y2) / 2, r = Math.max(0, Math.min(8, (y2 - y1) / 2, (x1 - x2) / 2));
        return `M${x1} ${y1}V${ym - r}Q${x1} ${ym} ${x1 - r} ${ym}H${x2 + r}Q${x2} ${ym} ${x2} ${ym + r}V${y2}`;
      }).join('');
      lane.querySelector('.lane-bends path')!.setAttribute('d', d);
    });
    const watch = new ResizeObserver(draw);
    ul.querySelectorAll('.lane-path').forEach((p) => watch.observe(p));
    document.fonts.ready.then(draw);
    return () => watch.disconnect();
  }, [items]);
  return (
    <ul className="lanes" ref={ref}>
      {items.map((it) => {
        const steps = it.steps ?? [];
        const total = (it.hours ?? 0) + steps.reduce((n, s) => n + s.hours, 0);
        return (
          <li key={it.key} className="lane" style={spine(it.kind)}>
            <Link to={it.to} className="lane-job">
              <span className="lane-title">{it.title}</span>
              {total > 0 && <span className="lane-hours">{t(steps.length ? 'about {n} h in all' : 'about {n} h', { n: total })}</span>}
              <Progress it={it} withStage={false} />
            </Link>
            <ol className="lane-path" aria-label={t('The way to this job')}>
              {steps.map((s, i) => (
                <li key={s.key} className={s.done ? 'lane-step lane-step-done' : 'lane-step'}>
                  <Link to={s.to}><span className="lane-n" aria-hidden="true">{s.done ? '✓' : i + 1}</span>{s.title}</Link>
                </li>
              ))}
              <li className="lane-step lane-goal">
                <Link to={it.to}>
                  <span className="lane-n" aria-hidden="true">{steps.length + 1}</span>
                  {stageText(t, it)}
                </Link>
              </li>
              {steps.length === 0 && <li className="lane-start">{t('Nothing to finish first')}</li>}
            </ol>
            <svg className="lane-bends" aria-hidden="true"><path /></svg>
          </li>
        );
      })}
    </ul>
  );
}

/** Skill tracks are a quiet index: one line each, with what to do first. */
function TrackList({ items }: { items: Item[] }) {
  const t = useT();
  return (
    <ul className="track-list">
      {items.map((it) => (
        <li key={it.key} style={spine(it.kind)}>
          <Link to={it.to} className="track-row">
            <span className="track-title">{it.title}</span>
            <span className="track-hours">{it.hours ? t('about {n} h', { n: it.hours }) : t.n(it.total, 'lesson')}</span>
            {it.blurb && <span className="track-blurb">{it.blurb}</span>}
            {it.after && <span className="track-after">{t('After {what}', { what: it.after })}</span>}
            <Progress it={it} />
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Goals are the big builds, so each shows its final challenge. */
function GoalTiles({ items }: { items: Item[] }) {
  const t = useT();
  return (
    <ul className="goal-grid">
      {items.map((it) => (
        <li key={it.key}>
          <Link to={it.to} className="goal-tile">
            <span className="goal-title">{it.title}</span>
            {it.hours ? <span className="goal-hours">{t('about {n} h', { n: it.hours })}</span> : null}
            {it.after && <span className="goal-after">{t('After {what}', { what: it.after })}</span>}
            {it.moonshot && <span className="goal-dream"><span aria-hidden="true">★ </span>{t('Final challenge: {what}', { what: it.moonshot })}</span>}
            <Progress it={it} />
          </Link>
        </li>
      ))}
    </ul>
  );
}

const beyondLayout: Record<string, (p: { items: Item[] }) => ReactElement> = { careers: JobLanes, tracks: TrackList, projects: GoalTiles };

/** Segments on the Courses screen: this year's courses, last year's, and learning beyond class. */
const BEYOND = 'beyond';

/**
 * Everything you can study, on one screen with one switch at the top.
 * This year's courses come first; last year's courses and your own learning
 * (roadmaps, languages, goals, loose notes) are one tap away, never in the way.
 */
export function CoursesScreen() {
  const t = useT();
  const all = useItems();
  const groups = groupItems(all);
  const years = groups.filter((g) => g.id === 'l2' || g.id === 'l1');
  const beyond = groups.filter((g) => !years.includes(g));
  const tabs = [
    ...years.map((y) => ({ id: y.id, label: y.short ?? y.label })),
    ...(beyond.length ? [{ id: BEYOND, label: 'Beyond class' }] : []),
  ];
  const [params, setParams] = useSearchParams();
  const pick = tabs.find((x) => x.id === params.get('shelf')) ?? tabs[0];
  if (!pick)
    return (
      <main className="page">
        <h1 className="page-title">{t('Courses')}</h1>
        <div className="empty"><p>{t('No courses yet. Add a folder under content/subjects/ to start one.')}</p></div>
      </main>
    );
  const year = years.find((y) => y.id === pick.id);
  return (
    <main className="page page-wide">
      <h1 className="page-title">{t('Courses')}</h1>
      {tabs.length > 1 && (
        <div className="segmented" role="tablist" aria-label={t('Show')}>
          {tabs.map((x) => (
            <button key={x.id} role="tab" aria-selected={x === pick} className="segment"
              onClick={() => setParams(x === tabs[0] ? {} : { shelf: x.id }, { replace: true })}>
              {t(x.label)}
            </button>
          ))}
        </div>
      )}
      {year ? (
        <>
          <p className="group-note">{t(year.note)}</p>
          {year.sections.map((sec) => ({ ...sec, items: sec.items.filter((it) => !it.comingSoon) })).filter((sec) => sec.items.length > 0).map((sec) => {
            // When every course in a section has the same exam date, say it once by the heading.
            const date = sec.items[0]?.examDate;
            const shared = sec.items.length > 1 && date && sec.items.every((it) => it.examDate === date) ? date : undefined;
            return (
              <section key={sec.id} className="shelf-section">
                {sec.label && (
                  <div className="shelf-head">
                    <h2 className="section-title">{t(sec.label)}</h2>
                    {shared && <ExamBadge date={shared} many />}
                  </div>
                )}
                <Shelf items={sec.items} hideExam={!!shared && !!sec.label} />
              </section>
            );
          })}
          {/* Courses with no lessons yet wait in one short line at the bottom, so they never push real ones down. */}
          {year.items.some((it) => it.comingSoon) && (
            <section className="shelf-section">
              <h2 className="section-title">{t('Lessons coming soon')}</h2>
              <p className="group-note">{year.items.filter((it) => it.comingSoon).map((it) => it.title).join(', ')}</p>
            </section>
          )}
        </>
      ) : (
        beyond.map((g) => {
          const Layout = beyondLayout[g.id];
          return (
          <section key={g.id} className="shelf-section beyond-section">
            <h2 className="section-title">{t(g.label)}</h2>
            <p className="group-note">{t(g.note)}</p>
            {Layout
              ? <Layout items={g.items} />
              : <Shelf items={g.items} showKind={new Set(g.items.map((x) => x.kind)).size > 1} />}
          </section>
          );
        })
      )}
    </main>
  );
}
