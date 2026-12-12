import { useEffect, useState, type CSSProperties } from 'react';
import { Link, useParams } from 'react-router';
import { groupItems, kindOf } from '../../core/config';
import { content } from '../../core/content';
import { Placeholder } from '../../core/Placeholder';
import { examDateOf, markOpened, setFocus, useProgress } from '../../core/progress';
import { RichText } from '../../core/RichText';
import { Sources } from '../../core/Sources';
import { examName } from '../exams/names';
import { ExplainBack } from './ExplainBack';
import { LessonView } from './LessonView';

const NotFound = () => (
  <Placeholder title="Not in your library" note="This item isn't in your content folder. Check its id, or go back to the Library." />
);

const spine = (kind: string) => ({ '--spine': kindOf(kind).color }) as CSSProperties;

function daysUntil(date: string) {
  const ms = Date.parse(date) - Date.parse(new Date().toISOString().slice(0, 10));
  return Math.round(ms / 864e5);
}

function ExamBadge({ date }: { date: string }) {
  const d = daysUntil(date);
  const label = d > 1 ? `Exam in ${d} days` : d === 1 ? 'Exam tomorrow' : d === 0 ? 'Exam today' : 'Exam passed';
  return <span className={d >= 0 && d <= 14 ? 'badge badge-soon' : 'badge'}>{label}</span>;
}

function FocusButton({ id }: { id: string }) {
  const { settings } = useProgress();
  const on = settings.focus === id;
  return (
    <button className={on ? 'pill-link chip-on' : 'pill-link'} onClick={() => setFocus(on ? undefined : id)}>
      {on ? 'This is your focus (tap to clear)' : 'Make this my focus'}
    </button>
  );
}

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

export function LibraryScreen() {
  const progress = useProgress();
  const [tab, setTab] = useState('all');
  const doneOf = (ids: string[]) => (ids.length ? ids.filter((t) => progress.opened[t]).length / ids.length : undefined);
  const readOf = (ids: string[]) => `${ids.filter((t) => progress.opened[t]).length} of ${plural(ids.length, 'lesson')} read`;
  const items = [
    ...content.subjects.map((s) => ({
      key: s.id, to: `/subject/${s.id}`, kind: s.kind, semester: s.semester, title: s.title,
      detail: readOf(s.topics), ratio: doneOf(s.topics), examDate: examDateOf(progress, s),
    })),
    ...content.roadmaps.map((r) => ({
      key: r.id, to: `/roadmap/${r.id}`, kind: r.kind, semester: undefined as string | undefined, title: r.title,
      detail: `${plural(r.stages.length, 'stage')}`, ratio: undefined as number | undefined, examDate: undefined as string | undefined,
    })),
  ];
  return (
    <main className="page">
      <h1 className="page-title">Library</h1>
      {items.length === 0 ? (
        <div className="empty"><p>Your library is empty. Add a folder under content/ to start a subject.</p></div>
      ) : (
        <>
        <div className="chips tabs" role="tablist">
          {[{ id: 'all', label: 'All' }, ...groupItems(items).map((g) => ({ id: g.id, label: g.label.replace('Languages and roadmaps', 'Roadmaps') }))].map((t) => (
            <button key={t.id} role="tab" aria-selected={tab === t.id} className={tab === t.id ? 'chip chip-on' : 'chip'} onClick={() => setTab(t.id)}>{t.label}</button>
          ))}
        </div>
        {groupItems(items).filter((g) => tab === 'all' || tab === g.id).map((g) => (
          <section key={g.id}>
            <h2 className="section-title">{g.label}</h2>
            <p className="group-note">{g.note}</p>
            <ul className="shelf">
              {g.items.map((it) => (
                <li key={it.key}>
                  <Link to={it.to} className="notebook" style={spine(it.kind)}>
                    <span className="notebook-kind">{kindOf(it.kind).label}</span>
                    <span className="notebook-title">{it.title}</span>
                    {it.ratio !== undefined && (
                      <span className="bar" aria-hidden="true"><span style={{ width: `${Math.round(it.ratio * 100)}%` }} /></span>
                    )}
                    <span className="notebook-foot">
                      <span>{it.detail}</span>
                      {it.examDate && <ExamBadge date={it.examDate} />}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
        </>
      )}
    </main>
  );
}

function TopicRows({ ids }: { ids: string[] }) {
  const { quiz } = useProgress();
  return (
    <ul className="topic-rows">
      {ids.map((id) => {
        const t = content.topics[id];
        return (
          <li key={id}>
            <Link to={`/topic/${id}`} className="topic-row">
              <span className="topic-row-title">{t?.title ?? id}</span>
              {quiz[id] && (
                <span className={quiz[id].best === quiz[id].of ? 'quiz-chip quiz-chip-full' : 'quiz-chip'} title="Best quiz score">
                  {quiz[id].best}/{quiz[id].of}
                </span>
              )}
              {t?.minutes && <span className="topic-row-time">{t.minutes} min</span>}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function SubjectScreen() {
  const { id } = useParams();
  const progress = useProgress();
  const s = content.subjects.find((x) => x.id === id);
  if (!s) return <NotFound />;
  const examDate = examDateOf(progress, s);
  return (
    <main className="page" style={spine(s.kind)}>
      <Link to="/library" className="back">Library</Link>
      <header className="subject-head">
        <span className="notebook-kind">{kindOf(s.kind).label}{s.semester ? `, ${s.semester}` : ''}</span>
        <h1 className="page-title">{s.title}</h1>
        {examDate && <ExamBadge date={examDate} />}
        <div className="head-actions">
          <FocusButton id={s.id} />
          <Sources meta={s.meta} />
        </div>
      </header>
      <h2 className="section-title">Topics</h2>
      <TopicRows ids={s.topics} />
      {s.topics.some((t) => content.topics[t]?.quiz.length) && (
        <div className="subject-actions">
          <Link to={`/quiz?subject=${s.id}`} className="pill-link">Mixed quiz on the whole subject</Link>
          <Link to={`/review?subject=${s.id}`} className="pill-link">Review this subject's cards</Link>
        </div>
      )}
      {s.exams.length > 0 && (
        <>
          <h2 className="section-title">Past exams</h2>
          <ul className="topic-rows">
            {s.exams.map((eid) => {
              const e = content.exams[eid];
              return (
                <li key={eid}>
                  <Link to={`/exam/${eid}`} className="topic-row">
                    <span className="topic-row-title">{e ? examName(e) : eid}</span>
                    {e?.durationMin && <span className="topic-row-time">{e.durationMin} min</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </main>
  );
}

export function RoadmapScreen() {
  const { id } = useParams();
  const r = content.roadmaps.find((x) => x.id === id);
  if (!r) return <NotFound />;
  return (
    <main className="page" style={spine(r.kind)}>
      <Link to="/library" className="back">Library</Link>
      <header className="subject-head">
        <span className="notebook-kind">{kindOf(r.kind).label}</span>
        <h1 className="page-title">{r.title}</h1>
        {typeof r.meta.summary === 'string' && <p className="lede">{r.meta.summary}</p>}
        <FocusButton id={r.id} />
      </header>
      <ol className="path">
        {r.stages.map((st, i) => (
          <li key={st.title} className="stage">
            <span className="stage-marker" aria-hidden="true">{i + 1}</span>
            <div>
              <h2 className="stage-title">{st.title}</h2>
              {st.goal && <p className="stage-goal">{st.goal}</p>}
              <TopicRows ids={st.topics ?? []} />
              {st.project && (
                <p className="project"><strong>Build it:</strong> {st.project}</p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </main>
  );
}

export function TopicScreen() {
  const { id } = useParams();
  const t = id ? content.topics[id] : undefined;
  useEffect(() => { if (t) markOpened(t.id); }, [t]);
  if (!t) return <NotFound />;
  const owner = content.subjects.find((s) => s.topics.includes(t.id));
  const nextId = owner?.topics[owner.topics.indexOf(t.id) + 1];
  const next = nextId ? content.topics[nextId] : undefined;
  return (
    <main className="page reading">
      <Link to={owner ? `/subject/${owner.id}` : '/library'} className="back">
        {owner?.title ?? 'Library'}
      </Link>
      <h1 className="topic-title"><mark>{t.title}</mark></h1>
      <ul className="facts">
        {t.minutes && <li>{t.minutes} min read</li>}
        <li>{plural(t.cards.length, 'flashcard')}</li>
        <li>{plural(t.quiz.length, 'quiz question')}</li>
      </ul>
      <Sources meta={t.meta} />
      <LessonView topic={t} />
      {t.keyPoints.length > 0 && (
        <aside className="key-points">
          <h2 className="section-title">Key points</h2>
          <RichText>{t.keyPoints.map((k) => `- ${k}`).join('\n')}</RichText>
        </aside>
      )}
      <ExplainBack key={t.id} topic={t} />
      {t.cards.length > 0 && (
        <aside className="lesson-cta">
          <p>Done reading? Test yourself. The flashcards will also show up on Today from now on.</p>
          <div className="cta-buttons">
            {t.quiz.length > 0 && <Link to={`/quiz?topic=${t.id}`} className="big-button">Take the quiz ({t.quiz.length})</Link>}
            <Link to={`/review?topic=${t.id}`} className="big-button big-button-light">Practise {plural(t.cards.length, 'card')}</Link>
          </div>
        </aside>
      )}
      {next && (
        <Link to={`/topic/${next.id}`} className="next-lesson">
          <span className="next-label">Next lesson</span>
          <span className="next-title">{next.title}</span>
          <span className="menu-chevron" aria-hidden="true">›</span>
        </Link>
      )}
    </main>
  );
}
