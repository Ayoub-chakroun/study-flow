import { useEffect, useState, type CSSProperties } from 'react';
import { Link, useParams } from 'react-router';
import { groupItems, kindOf } from '../../core/config';
import { content } from '../../core/content';
import { Placeholder } from '../../core/Placeholder';
import { checkKey, examDateOf, markOpened, setFocus, toggleCheck, useProgress } from '../../core/progress';
import { RichText } from '../../core/RichText';
import { Sources } from '../../core/Sources';
import { examName } from '../exams/names';
import { ExplainBack } from './ExplainBack';
import { LessonView } from './LessonView';
import { useT } from '../../core/i18n';

const NotFound = () => {
  const tr = useT();
  return <Placeholder title={tr('Not in your library')} note={tr("This item isn't in your content folder. Check its id, or go back to the Library.")} />;
};

const spine = (kind: string) => ({ '--spine': kindOf(kind).color }) as CSSProperties;

function daysUntil(date: string) {
  const ms = Date.parse(date) - Date.parse(new Date().toISOString().slice(0, 10));
  return Math.round(ms / 864e5);
}

function ExamBadge({ date }: { date: string }) {
  const tr = useT();
  const d = daysUntil(date);
  const label = d > 1 ? tr('Exam in {n} days', { n: d }) : tr(d === 1 ? 'Exam tomorrow' : d === 0 ? 'Exam today' : 'Exam passed');
  return <span className={d >= 0 && d <= 14 ? 'badge badge-soon' : 'badge'}>{label}</span>;
}

function FocusButton({ id }: { id: string }) {
  const { settings } = useProgress();
  const on = settings.focus === id;
  const tr = useT();
  return (
    <button className={on ? 'pill-link chip-on' : 'pill-link'} onClick={() => setFocus(on ? undefined : id)}>
      {tr(on ? 'This is your focus (tap to clear)' : 'Make this my focus')}
    </button>
  );
}


export function LibraryScreen() {
  const progress = useProgress();
  const [tab, setTab] = useState('all');
  const tr = useT();
  const plural = (n: number, word: string) => tr.n(n, word);
  const doneOf = (ids: string[]) => (ids.length ? ids.filter((t) => progress.opened[t]).length / ids.length : undefined);
  const readOf = (ids: string[]) => tr('{read} of {total} lessons read', { read: ids.filter((t) => progress.opened[t]).length, total: ids.length });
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
      <h1 className="page-title">{tr('Library')}</h1>
      {items.length === 0 ? (
        <div className="empty"><p>{tr('Your library is empty. Add a folder under content/ to start a subject.')}</p></div>
      ) : (
        <>
        <div className="chips tabs" role="tablist">
          {[{ id: 'all', label: tr('All') }, ...groupItems(items).map((g) => ({ id: g.id, label: tr(g.label === 'Languages and roadmaps' ? 'Roadmaps' : g.label) }))].map((t) => (
            <button key={t.id} role="tab" aria-selected={tab === t.id} className={tab === t.id ? 'chip chip-on' : 'chip'} onClick={() => setTab(t.id)}>{t.label}</button>
          ))}
        </div>
        {groupItems(items).filter((g) => tab === 'all' || tab === g.id).map((g) => (
          <section key={g.id}>
            <h2 className="section-title">{tr(g.label)}</h2>
            <p className="group-note">{tr(g.note)}</p>
            {g.sections.map((sec) => (
            <div key={sec.id}>
            {sec.label && <h3 className="subsection-title">{tr(sec.label)}</h3>}
            <ul className="shelf">
              {sec.items.map((it) => (
                <li key={it.key}>
                  <Link to={it.to} className="notebook" style={spine(it.kind)}>
                    <span className="notebook-kind">{tr(kindOf(it.kind).label)}</span>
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
            </div>
            ))}
          </section>
        ))}
        </>
      )}
    </main>
  );
}

function TopicRows({ ids }: { ids: string[] }) {
  const { quiz, opened } = useProgress();
  const tr = useT();
  return (
    <ul className="topic-rows">
      {ids.map((id) => {
        const t = content.topics[id];
        return (
          <li key={id}>
            <Link to={`/topic/${id}`} className={opened[id] ? 'topic-row topic-row-read' : 'topic-row'}>
              <span className="topic-row-mark" aria-label={opened[id] ? tr('Read') : tr('Not read yet')}>{opened[id] ? '✓' : ''}</span>
              <span className="topic-row-title">{t?.title ?? id}</span>
              {quiz[id] && (
                <span className={quiz[id].best === quiz[id].of ? 'quiz-chip quiz-chip-full' : 'quiz-chip'} title={tr('Best quiz score')}>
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
  const tr = useT();
  const s = content.subjects.find((x) => x.id === id);
  if (!s) return <NotFound />;
  const examDate = examDateOf(progress, s);
  return (
    <main className="page" style={spine(s.kind)}>
      <Link to="/library" className="back">{tr('Library')}</Link>
      <header className="subject-head">
        <span className="notebook-kind">{tr(kindOf(s.kind).label)}{s.semester ? `, ${s.semester}` : ''}</span>
        <h1 className="page-title">{s.title}</h1>
        {examDate && <ExamBadge date={examDate} />}
        <div className="head-actions">
          <FocusButton id={s.id} />
          <Sources meta={s.meta} />
        </div>
      </header>
      {(() => {
        const cut = typeof s.meta.background_from === 'string' ? s.topics.indexOf(s.meta.background_from) : -1;
        if (cut <= 0) return (<><h2 className="section-title">{tr('Topics')}</h2><TopicRows ids={s.topics} /></>);
        return (
          <>
            <h2 className="section-title">{tr("This year's course")}</h2>
            <TopicRows ids={s.topics.slice(0, cut)} />
            <h2 className="section-title">{tr("From last year's course")}</h2>
            <p className="group-note">{tr('Another teacher taught these last year. Read them as background and for the past exams.')}</p>
            <TopicRows ids={s.topics.slice(cut)} />
          </>
        );
      })()}
      {s.topics.some((t) => content.topics[t]?.quiz.length) && (
        <div className="subject-actions">
          <Link to={`/quiz?subject=${s.id}`} className="pill-link">{tr('Mixed quiz on the whole subject')}</Link>
          <Link to={`/review?subject=${s.id}`} className="pill-link">{tr("Review this subject's cards")}</Link>
        </div>
      )}
      {s.exams.length > 0 && (
        <>
          <h2 className="section-title">{tr('Past exams')}</h2>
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

/** "Name: https://..." becomes a link; anything else stays plain text. */
function Resource({ line }: { line: string }) {
  const m = /^(.*?):\s*(https:\/\/\S+)$/.exec(line);
  return <li>{m ? <a href={m[2]} target="_blank" rel="noreferrer">{m[1]}</a> : line}</li>;
}

function StageChecks({ roadmapId, items }: { roadmapId: string; items: string[] }) {
  const { checks } = useProgress();
  const tr = useT();
  const done = items.filter((c) => checks[checkKey(roadmapId, c)]).length;
  return (
    <div className="checks">
      <p className="checks-head">
        <strong>{tr("You're done when you can:")}</strong>{' '}
        <span className="checks-count">{tr('{done} of {total}', { done, total: items.length })}</span>
      </p>
      <ul>
        {items.map((c) => {
          const key = checkKey(roadmapId, c);
          return (
            <li key={c}>
              <label className={checks[key] ? 'check check-done' : 'check'}>
                <input type="checkbox" checked={!!checks[key]} onChange={() => toggleCheck(key)} />
                <span>{c}</span>
              </label>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function RoadmapScreen() {
  const { id } = useParams();
  const tr = useT();
  const { checks } = useProgress();
  const r = content.roadmaps.find((x) => x.id === id);
  if (!r) return <NotFound />;
  const all = r.stages.flatMap((st) => st.checks ?? []);
  const ticked = all.filter((c) => checks[checkKey(r.id, c)]).length;
  const hours = r.stages.reduce((n, st) => n + (st.hours ?? 0), 0);
  const text = (key: string) => (typeof r.meta[key] === 'string' ? (r.meta[key] as string) : undefined);
  return (
    <main className="page" style={spine(r.kind)}>
      <Link to="/library" className="back">{tr('Library')}</Link>
      <header className="subject-head">
        <span className="notebook-kind">{tr(kindOf(r.kind).label)}</span>
        <h1 className="page-title">{r.title}</h1>
        {text('summary') && <p className="lede">{text('summary')}</p>}
        {text('outcome') && <p className="roadmap-outcome"><strong>{tr('At the end you can:')}</strong> {text('outcome')}</p>}
        {text('capstone') && <p className="project roadmap-capstone"><strong>{tr('Your project:')}</strong> {text('capstone')}</p>}
        {(all.length > 0 || hours > 0) && (
          <p className="roadmap-stats">
            {all.length > 0 && tr('{done} of {total} skills ticked', { done: ticked, total: all.length })}
            {all.length > 0 && hours > 0 && ' · '}
            {hours > 0 && tr('about {n} hours of work', { n: hours })}
          </p>
        )}
        <FocusButton id={r.id} />
      </header>
      <ol className="path">
        {r.stages.map((st, i) => (
          <li key={st.title} className="stage">
            <span className="stage-marker" aria-hidden="true">{i + 1}</span>
            <div>
              <h2 className="stage-title">{st.title}</h2>
              {st.hours && <span className="badge">{tr('about {n} h', { n: st.hours })}</span>}
              {st.goal && <p className="stage-goal">{st.goal}</p>}
              <TopicRows ids={st.topics ?? []} />
              {st.checks && st.checks.length > 0 && <StageChecks roadmapId={r.id} items={st.checks} />}
              {st.project && (
                <p className="project"><strong>{tr(text('capstone') ? 'Add to your project:' : 'Build it:')}</strong> {st.project}</p>
              )}
              {st.questions && st.questions.length > 0 && (
                <details className="questions">
                  <summary>{tr('Say it out loud ({n} questions)', { n: st.questions.length })}</summary>
                  <p className="questions-hint">{tr('Answer each one in your own words, as if an interviewer asked. If you get stuck, reread the lesson.')}</p>
                  <ol>{st.questions.map((q) => <li key={q}>{q}</li>)}</ol>
                </details>
              )}
              {st.resources && st.resources.length > 0 && (
                <div className="resources">
                  <strong>{tr('Read or watch:')}</strong>
                  <ul>{st.resources.map((line) => <Resource key={line} line={line} />)}</ul>
                </div>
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
  const tr = useT();
  const plural = (n: number, word: string) => tr.n(n, word);
  const t = id ? content.topics[id] : undefined;
  useEffect(() => { if (t) markOpened(t.id); }, [t]);
  if (!t) return <NotFound />;
  const owner = content.subjects.find((s) => s.topics.includes(t.id));
  const nextId = owner?.topics[owner.topics.indexOf(t.id) + 1];
  const next = nextId ? content.topics[nextId] : undefined;
  return (
    <main className="page reading">
      <Link to={owner ? `/subject/${owner.id}` : '/library'} className="back">
        {owner?.title ?? tr('Library')}
      </Link>
      <h1 className="topic-title"><mark>{t.title}</mark></h1>
      <ul className="facts">
        {t.minutes && <li>{tr('{n} min read', { n: t.minutes })}</li>}
        <li>{plural(t.cards.length, 'flashcard')}</li>
        <li>{plural(t.quiz.length, 'quiz question')}</li>
      </ul>
      <Sources meta={t.meta} />
      <LessonView topic={t} />
      {t.keyPoints.length > 0 && (
        <aside className="key-points">
          <h2 className="section-title">{tr('Key points')}</h2>
          <RichText>{t.keyPoints.map((k) => `- ${k}`).join('\n')}</RichText>
        </aside>
      )}
      {t.sections['Practice'] && (
        <section className="practice">
          <h2 className="section-title">{tr('Practice')}</h2>
          <div className="lesson"><RichText>{t.sections['Practice']}</RichText></div>
        </section>
      )}
      <ExplainBack key={t.id} topic={t} />
      {t.cards.length > 0 && (
        <aside className="lesson-cta">
          <p>{tr('Done reading? Test yourself. The flashcards will also show up on Today from now on.')}</p>
          <div className="cta-buttons">
            {t.quiz.length > 0 && <Link to={`/quiz?topic=${t.id}`} className="big-button">{tr('Take the quiz ({n})', { n: t.quiz.length })}</Link>}
            <Link to={`/review?topic=${t.id}`} className="big-button big-button-light">{tr('Practise {cards}', { cards: plural(t.cards.length, 'card') })}</Link>
          </div>
        </aside>
      )}
      {next && (
        <Link to={`/topic/${next.id}`} className="next-lesson">
          <span className="next-label">{tr('Next lesson')}</span>
          <span className="next-title">{next.title}</span>
          <span className="menu-chevron" aria-hidden="true">›</span>
        </Link>
      )}
    </main>
  );
}
