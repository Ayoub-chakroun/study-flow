import { useState } from 'react';
import { Link } from 'react-router';
import { groupItems, kindOf } from '../../core/config';
import { content } from '../../core/content';
import { examDateOf, useProgress } from '../../core/progress';
import { useT } from '../../core/i18n';
import { ExamBadge } from './screens';
import { spine } from './util';

type Item = {
  key: string; to: string; kind: string; semester?: string; title: string;
  read: number; total: number; examDate?: string; papers: number; stages?: number;
  comingSoon?: boolean;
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
    ...content.roadmaps.map((r) => {
      const topics = r.stages.flatMap((st) => st.topics ?? []);
      return {
        key: r.id, to: `/roadmap/${r.id}`, kind: r.kind, title: r.title,
        read: count(topics), total: topics.length, papers: 0, stages: r.stages.length,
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
        </span>
      </Link>
    </li>
  );
}

function Shelf({ items, showKind = false }: { items: Item[]; showKind?: boolean }) {
  return <ul className="shelf">{items.map((it) => <Card key={it.key} it={it} showKind={showKind} />)}</ul>;
}

/** Uni courses only: this year by semester first, last year and loose notes one tap away. */
export function CoursesScreen() {
  const t = useT();
  const items = useItems().filter((x) => x.kind === 'course');
  const years = groupItems(items);
  const [pick, setPick] = useState<string>();
  const year = years.find((y) => y.id === pick) ?? years[0];
  if (!year)
    return (
      <main className="page">
        <h1 className="page-title">{t('Courses')}</h1>
        <div className="empty"><p>{t('No courses yet. Add a folder under content/subjects/ to start one.')}</p></div>
      </main>
    );
  return (
    <main className="page page-wide">
      <h1 className="page-title">{t('Courses')}</h1>
      {years.length > 1 && (
        <div className="segmented" role="tablist" aria-label={t('School year')}>
          {years.map((y) => (
            <button key={y.id} role="tab" aria-selected={y === year} className="segment" onClick={() => setPick(y.id)}>
              {t(y.short ?? y.label)} <span className="segment-count">{y.items.length}</span>
            </button>
          ))}
        </div>
      )}
      <p className="group-note">{t(year.note)}</p>
      {year.sections.map((sec) => (
        <section key={sec.id} className="shelf-section">
          {sec.label && <h2 className="section-title">{t(sec.label)}</h2>}
          <Shelf items={sec.items} />
        </section>
      ))}
    </main>
  );
}

/** Your own learning: goals you want to build, roadmaps and languages. No exams here. */
export function PathsScreen() {
  const t = useT();
  const groups = groupItems(useItems().filter((x) => x.kind !== 'course'));
  return (
    <main className="page page-wide">
      <h1 className="page-title">{t('Paths')}</h1>
      {groups.length === 0 && <div className="empty"><p>{t('Add a roadmap under content/roadmaps/ and it shows up here.')}</p></div>}
      {groups.map((g) => (
        <section key={g.id} className="shelf-section">
          <h2 className="section-title">{t(g.label)}</h2>
          <p className="group-note">{t(g.note)}</p>
          <Shelf items={g.items} showKind={new Set(g.items.map((x) => x.kind)).size > 1} />
        </section>
      ))}
    </main>
  );
}
