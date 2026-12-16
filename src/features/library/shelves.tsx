import type { ReactElement } from 'react';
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
};

/** All the things you can study, as cards. Courses and paths share the same card. */
function useItems(): Item[] {
  const progress = useProgress();
  const count = (ids: string[]) => ids.filter((t) => progress.opened[t]).length;
  // Courses with lessons come first; "coming soon" ones follow so they never push real ones down.
  const subjects = [...content.subjects].sort((a, b) => Number(!!a.comingSoon) - Number(!!b.comingSoon));
  return [
    ...subjects.map((s) => ({
      key: s.id, to: `/subject/${s.id}`, kind: s.kind, semester: s.semester, title: s.title,
      read: count(s.topics), total: s.topics.length,
      examDate: examDateOf(progress, s), papers: s.exams.length, comingSoon: s.comingSoon,
    })),
    // Roadmaps follow the suggested order (order: in roadmap.yaml); ones without it go last.
    ...[...content.roadmaps].sort((a, b) => Number(a.meta.order ?? 99) - Number(b.meta.order ?? 99)).map((r) => {
      // Stages taught in another roadmap (done_in) are counted there, not here.
      const own = r.stages.filter((st) => !st.done_in);
      const topics = own.flatMap((st) => st.topics ?? []);
      const checks = own.flatMap((st) => st.checks ?? []);
      return {
        key: r.id, to: `/roadmap/${r.id}`, kind: r.kind, title: r.title,
        hours: own.reduce((n, st) => n + (st.moonshot ? 0 : st.hours ?? 0), 0),
        skills: { done: checks.filter((c) => progress.checks[checkKey(r.id, c)]).length, total: checks.length },
        moonshot: r.stages.find((st) => st.moonshot)?.title,
        read: count(topics), total: topics.length, papers: 0, stages: own.length,
        after: related(r.meta, 'needs_first').map((x) => content.roadmaps.find((o) => o.id === x.roadmap)?.title ?? x.roadmap).join(', ') || undefined,
      };
    }),
  ];
}

function Card({ it, showKind }: { it: Item; showKind: boolean }) {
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
          {it.examDate && <ExamBadge date={it.examDate} />}
          {it.papers > 0 && <span className="notebook-meta">{t.n(it.papers, 'paper')}</span>}
          {it.stages !== undefined && <span className="notebook-meta">{t.n(it.stages, 'stage')}</span>}
          {it.after && <span className="notebook-meta">{t('After {what}', { what: it.after })}</span>}
        </span>
      </Link>
    </li>
  );
}

function Shelf({ items, showKind = false }: { items: Item[]; showKind?: boolean }) {
  return <ul className="shelf">{items.map((it) => <Card key={it.key} it={it} showKind={showKind} />)}</ul>;
}

/** How far into a roadmap you are, or nothing if you have not started it. */
function Progress({ it }: { it: Item }) {
  const t = useT();
  const sk = it.skills;
  if (!sk || sk.done === 0) return null;
  return (
    <span className="beyond-progress">
      <span className="meter" aria-hidden="true"><span style={{ width: `${(sk.done / sk.total) * 100}%` }} /></span>
      <span>{t('{done} of {total} skills ticked', { done: sk.done, total: sk.total })}</span>
    </span>
  );
}

/** Job paths are a real sequence, so they are drawn as stops on one line, in order. */
function Route({ items }: { items: Item[] }) {
  const t = useT();
  return (
    <ol className="route">
      {items.map((it, i) => {
        const done = !!it.skills && it.skills.total > 0 && it.skills.done === it.skills.total;
        return (
          <li key={it.key} className={done ? 'route-done' : it.skills?.done ? 'route-started' : undefined} style={spine(it.kind)}>
            <Link to={it.to} className="route-stop">
              <span className="route-dot" aria-hidden="true">{done ? '✓' : i + 1}</span>
              <span className="route-body">
                <span className="route-title">{it.title}</span>
                {it.hours ? <span className="route-hours">{t('about {n} h', { n: it.hours })}</span> : null}
                <Progress it={it} />
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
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
            {it.moonshot && <span className="goal-dream"><span aria-hidden="true">★ </span>{t('Final challenge: {what}', { what: it.moonshot })}</span>}
            {it.after && <span className="goal-after">{t('After {what}', { what: it.after })}</span>}
            <Progress it={it} />
          </Link>
        </li>
      ))}
    </ul>
  );
}

const beyondLayout: Record<string, (p: { items: Item[] }) => ReactElement> = { careers: Route, tracks: TrackList, projects: GoalTiles };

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
          {year.sections.map((sec) => (
            <section key={sec.id} className="shelf-section">
              {sec.label && <h2 className="section-title">{t(sec.label)}</h2>}
              <Shelf items={sec.items} />
            </section>
          ))}
        </>
      ) : (
        beyond.map((g) => {
          const Layout = beyondLayout[g.id];
          return (
          <section key={g.id} className="shelf-section">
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
