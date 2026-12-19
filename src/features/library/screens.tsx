import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router';
import { kindOf } from '../../core/config';
import { content, useLesson } from '../../core/content';
import { Placeholder } from '../../core/Placeholder';
import { checkKey, examDateOf, markOpened, toggleCheck, useProgress } from '../../core/progress';
import { Outline } from '../../core/Outline';
import { RichText } from '../../core/RichText';
import { isQueued, markGotIt, markMissed } from '../../core/exerciseReview';
import { Sources } from '../../core/Sources';
import type { DeepCard, DeepExercise, Meta, Roadmap } from '../../types';
import { examName } from '../exams/names';
import { ExplainBack } from './ExplainBack';
import { LessonView } from './LessonView';
import { useT } from '../../core/i18n';
import { daysUntil, related, shelfLink, spine } from './util';

const NotFound = () => {
  const tr = useT();
  return <Placeholder title={tr('Not in your library')} note={tr("This item isn't in your content folder. Check its id, or go back to Courses.")} />;
};

export function ExamBadge({ date, many = false }: { date: string; many?: boolean }) {
  const tr = useT();
  const d = daysUntil(date);
  const label = many
    ? (d > 1 ? tr('Exams in {n} days', { n: d }) : tr(d === 1 ? 'Exams tomorrow' : d === 0 ? 'Exams today' : 'Exams passed'))
    : (d > 1 ? tr('Exam in {n} days', { n: d }) : tr(d === 1 ? 'Exam tomorrow' : d === 0 ? 'Exam today' : 'Exam passed'));
  return <span className={d >= 0 && d <= 14 ? 'badge badge-soon' : 'badge'}>{label}</span>;
}

/** The one main action on a course page: open the first lesson you haven't read yet. */
function ContinueButton({ ids }: { ids: string[] }) {
  const { opened } = useProgress();
  const tr = useT();
  const next = ids.find((id) => !opened[id] && content.topics[id]);
  if (!next) return null;
  const started = ids.some((id) => opened[id]);
  return (
    <Link to={`/topic/${next}`} className="big-button continue-button">
      <small>{tr(started ? 'Continue' : 'Start')}</small>
      <span>{content.topics[next].title}</span>
    </Link>
  );
}


function TopicRows({ ids, plain }: { ids: string[]; plain?: boolean }) {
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
              <span className="topic-row-title">{plain && t ? t.title.replace(/\s*\(chapter [^)]*\)$/i, '') : t?.title ?? id}</span>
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
      <Link to={shelfLink(s)} className="back">{tr('Courses')}</Link>
      <header className="subject-head">
        <span className="notebook-kind">{tr(kindOf(s.kind).label)}{s.semester ? `, ${s.semester}` : ''}</span>
        <h1 className="page-title">{s.title}</h1>
        {examDate && <ExamBadge date={examDate} />}
        <div className="head-actions">
          <ContinueButton ids={scopeGroups(s)?.flatMap((g) => g.ids) ?? s.topics} />
        </div>
      </header>
      {s.comingSoon && s.topics.length === 0 && (
        <div className="empty"><p>{tr('Lessons for this course are coming soon.')}</p></div>
      )}
      <ExamScope meta={s.meta} />
      {s.topics.length > 0 && (() => {
        const groups = scopeGroups(s);
        if (groups) return groups.map((g) => (
          <div key={g.title}>
            <h2 className="section-title">{tr(g.title)}</h2>
            {g.note && <p className="group-note">{tr(g.note)}</p>}
            <TopicRows ids={g.ids} />
          </div>
        ));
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
      {s.topics.some((t) => content.topics[t]?.quiz.length || content.topics[t]?.cards.length) && (
        <>
          <h2 className="section-title">{tr('Practise the whole course')}</h2>
          <ul className="topic-rows">
            {s.topics.some((t) => content.topics[t]?.quiz.length) && (
              <li><Link to={`/quiz?subject=${s.id}`} className="topic-row"><span className="topic-row-title">{tr('Mixed quiz')}</span><span className="topic-row-time">{tr('{n} questions', { n: 10 })}</span></Link></li>
            )}
            <li><Link to={`/review?subject=${s.id}`} className="topic-row"><span className="topic-row-title">{tr('Flashcards from every lesson')}</span></Link></li>
          </ul>
        </>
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
      <Sources meta={s.meta} quiet />
    </main>
  );
}

const textList = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []);

/** The teacher's announcement of what the exam covers ("exam_scope:" in subject.yaml), shown at the top of the course. */
function ExamScope({ meta }: { meta: Record<string, unknown> }) {
  const tr = useT();
  const scope = meta.exam_scope as Record<string, unknown> | undefined;
  if (!scope || typeof scope !== 'object') return null;
  const items = textList(tr.lang === 'fr' && scope.fr ? scope.fr : scope.en);
  if (items.length === 0) return null;
  const note = tr.lang === 'fr' ? scope.note_fr : scope.note_en;
  const raw = scope.date instanceof Date ? scope.date.toISOString().slice(0, 10) : typeof scope.date === 'string' ? scope.date : '';
  const when = raw ? new Date(`${raw}T12:00:00`).toLocaleDateString(tr.locale, { day: 'numeric', month: 'long', year: 'numeric' }) : '';
  return (
    <section className="exam-scope" aria-label={tr('What the exam covers')}>
      <h2 className="exam-scope-title">{tr('What the exam covers')}</h2>
      {when && <p className="exam-scope-when">{tr("Announced in class, {date}", { date: when })}</p>}
      <ul>{items.map((i) => <li key={i}>{i}</li>)}</ul>
      {typeof note === 'string' && <p className="exam-scope-note">{note}</p>}
    </section>
  );
}

/** Topics grouped by the exam scope: "exam_focus" first, then the rest, then "not_on_exam". Null when the course has no such lists. */
function scopeGroups(s: { topics: string[]; meta: Record<string, unknown> }) {
  const focus = textList(s.meta.exam_focus);
  const off = textList(s.meta.not_on_exam);
  if (focus.length === 0 && off.length === 0) return null;
  const groups = [
    { title: 'On the exam', note: '', ids: s.topics.filter((t) => focus.includes(t)) },
    { title: 'Also useful', note: "Not in the announced list, but the exam problems build on these.", ids: s.topics.filter((t) => !focus.includes(t) && !off.includes(t)) },
    { title: 'Not on this exam', note: 'Left out of this exam. Keep them for later.', ids: s.topics.filter((t) => off.includes(t)) },
  ];
  return groups.filter((g) => g.ids.length > 0);
}

/** "Name: https://..." becomes a link; anything else stays plain text. */
function Resource({ line }: { line: string }) {
  const m = /^(.*?):\s*(https:\/\/\S+)$/.exec(line);
  return <li>{m ? <a href={m[2]} target="_blank" rel="noreferrer">{m[1]}</a> : line}</li>;
}

/** Per topic: how it works inside, the best places to learn it, and exercises whose check stays hidden until asked. */
/** An exercise whose check stays locked until you write your own answer, saved in this browser. */
function Exercise({ e, roadmap }: { e: DeepExercise; roadmap: string }) {
  const tr = useT();
  const key = `study-flow-answer:${e.task}`;
  const [text, setText] = useState(() => localStorage.getItem(key) ?? '');
  const [queued, setQueued] = useState(() => isQueued(e.task));
  const save = (v: string) => {
    setText(v);
    if (v.trim()) localStorage.setItem(key, v);
    else localStorage.removeItem(key);
  };
  return (
    <li>
      <RichText>{e.task}</RichText>
      <textarea className="deep-answer" rows={3} value={text} onChange={(ev) => save(ev.target.value)}
        aria-label={tr('Your answer')} placeholder={tr('Explain your answer in your own words before you look.')} />
      {text.trim().length >= 20 ? (
        <details className="deep-check">
          <summary>{tr('Show the check')}</summary>
          <RichText>{e.check}</RichText>
          <p className="deep-grade">
            <button type="button" className="text-button" onClick={() => { markGotIt(e.task); setQueued(false); }}>{tr('I got it')}</button>
            <button type="button" className="text-button" onClick={() => { markMissed(e.task, roadmap); setQueued(true); }}>{tr('I missed it')}</button>
            {queued && <span className="deep-queued">{tr('This comes back on Today in 3 days.')}</span>}
          </p>
        </details>
      ) : (
        <p className="deep-locked">{tr('Write at least a sentence to unlock the check.')}</p>
      )}
    </li>
  );
}

function DeepCards({ cards, roadmap }: { cards: DeepCard[]; roadmap: string }) {
  const tr = useT();
  return (
    <div className="deep">
      {cards.map((c) => (
        <details key={c.topic ?? c.title} className="deep-card">
          <summary>{tr('Go deeper: {topic}', { topic: c.title ?? (c.topic && content.topics[c.topic]?.title) ?? c.topic ?? '' })}</summary>
          {c.how && (
            <div className="deep-how">
              <strong>{tr('How it works')}</strong>
              <RichText>{c.how}</RichText>
            </div>
          )}
          <strong>{tr('Learn it from the source')}</strong>
          <ul className="deep-links">
            {c.resources.map((r) => (
              <li key={r.url}>
                <a href={r.url} target="_blank" rel="noreferrer">{r.title} <span aria-hidden="true">↗</span></a>
                {r.do && <span className="deep-do">{r.do}</span>}
                {r.answers && <span className="deep-answers">{tr('Answers:')} {r.answers}</span>}
              </li>
            ))}
          </ul>
          {c.exercises.length > 0 && (
            <>
              <strong>{tr('Do it yourself')}</strong>
              <ol className="deep-exercises">
                {c.exercises.map((e) => <Exercise key={e.task} e={e} roadmap={roadmap} />)}
              </ol>
            </>
          )}
        </details>
      ))}
    </div>
  );
}

function Related({ r }: { r: Roadmap }) {
  const tr = useT();
  const first = related(r.meta, 'needs_first');
  const along = related(r.meta, 'goes_with');
  if (first.length === 0 && along.length === 0) return null;
  const link = (id: string) => <Link to={`/roadmap/${id}`}>{content.roadmaps.find((o) => o.id === id)?.title ?? id}</Link>;
  return (
    <>
      {first.length > 0 && (
        <div className="roadmap-fact-wide">
          <dt>{tr(first.length > 1 ? 'Do these first, in order' : 'Do first')}</dt>
          <dd>
            {first.length > 1
              ? <ol className="roadmap-first">{first.map((x) => <li key={x.roadmap}>{link(x.roadmap)}, {x.why}</li>)}</ol>
              : <>{link(first[0].roadmap)}, {first[0].why}</>}
          </dd>
        </div>
      )}
      {along.map((x) => (
        <div key={x.roadmap} className="roadmap-fact-wide">
          <dt>{tr('Do it together with')}</dt>
          <dd>{link(x.roadmap)}, {x.why}</dd>
        </div>
      ))}
    </>
  );
}

/** The honest "what it takes to get hired" part of a roadmap, from job_ready: in roadmap.yaml. */
function JobReady({ meta }: { meta: Meta }) {
  const tr = useT();
  const raw = (meta.job_ready ?? {}) as Record<string, unknown>;
  const list = (k: string) => (Array.isArray(raw[k]) ? (raw[k] as unknown[]).filter((x): x is string => typeof x === 'string') : []);
  const parts = [
    { key: 'expected', title: tr('What a junior is expected to do') },
    { key: 'portfolio', title: tr('What to show, stage by stage') },
    { key: 'reality', title: tr('Internships and freelance, honestly') },
  ].filter((p) => list(p.key).length > 0);
  if (parts.length === 0) return null;
  return (
    <section className="job-ready">
      <h2 className="section-title">{tr('Getting hired')}</h2>
      {parts.map((p) => (
        <details key={p.key} className="job-part">
          <summary>{p.title}</summary>
          <ul>{list(p.key).map((x) => <li key={x}>{x}</li>)}</ul>
        </details>
      ))}
    </section>
  );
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
  // A stage marked done_in is taught in another roadmap, so its skills and hours count there, not here.
  const all = r.stages.flatMap((st) => (st.done_in ? [] : st.checks ?? []));
  const ticked = all.filter((c) => checks[checkKey(r.id, c)]).length;
  const hours = r.stages.reduce((n, st) => n + (st.moonshot || st.done_in ? 0 : st.hours ?? 0), 0);
  const text = (key: string) => (typeof r.meta[key] === 'string' ? (r.meta[key] as string) : undefined);
  const stageDone = (i: number) => !!r.stages[i].done_in || (r.stages[i].checks ?? []).every((c) => checks[checkKey(r.id, c)]);
  const current = r.stages.findIndex((_, i) => !stageDone(i));
  const here = current >= 0 ? r.stages[current] : undefined;
  const nextStep = here && (here.checks ?? []).find((c) => !checks[checkKey(r.id, c)]);
  return (
    <main className="page" style={spine(r.kind)}>
      <Link to="/courses?shelf=beyond" className="back">{tr('Courses')}</Link>
      <header className="subject-head">
        <span className="notebook-kind">{tr(kindOf(r.kind).label)}</span>
        <h1 className="page-title">{r.title}</h1>
        {text('summary') && <p className="lede">{text('summary')}</p>}
        <div className="roadmap-here">
          {here ? (
            <>
              <span className="roadmap-here-stage">{tr('Stage {n} of {total}', { n: current + 1, total: r.stages.length })}</span>
              <strong className="roadmap-here-title">{here.title}</strong>
              {nextStep && <span className="roadmap-here-next">{tr('Next: {step}', { step: nextStep })}</span>}
            </>
          ) : <strong className="roadmap-here-title">{tr('Every stage is done.')}</strong>}
          {all.length > 0 && <span className="meter" aria-hidden="true"><span style={{ width: `${(ticked / all.length) * 100}%` }} /></span>}
        </div>
        <dl className="roadmap-facts">
          {hours > 0 && <div><dt>{tr('Time')}</dt><dd>{tr('at least {n} hours for a first pass', { n: hours })}</dd></div>}
          {all.length > 0 && <div><dt>{tr('Skills')}</dt><dd>{tr('{done} of {total} ticked', { done: ticked, total: all.length })}</dd></div>}
          <Related r={r} />
        </dl>
        {text('outcome') && <p className="roadmap-outcome"><strong>{tr('At the end you can:')}</strong> {text('outcome')}</p>}
        {text('capstone') && <p className="project roadmap-capstone"><strong>{tr('Your project:')}</strong> {text('capstone')}</p>}
      </header>
      <ol className="path">
        {r.stages.map((st, i) => {
          const skip = st.done_in;
          const done = !skip && stageDone(i);
          const other = skip && content.roadmaps.find((o) => o.id === skip.roadmap);
          const deeper = (st.deep?.length ?? 0) + (st.questions?.length ?? 0) + (st.resources?.length ?? 0);
          return (
            <li key={st.title} className={`stage${done ? ' stage-done' : ''}${skip ? ' stage-skip' : ''}${st.moonshot ? ' stage-moonshot' : ''}${i === current && !done && !skip ? ' stage-current' : ''}`}>
              <span className="stage-marker" aria-hidden="true">{done ? '✓' : st.moonshot ? '★' : i + 1}</span>
              <details className="stage-body" open={i === current}>
                <summary>
                  {st.moonshot && <span className="moonshot-label">{tr('Final challenge')}</span>}
                  <h2 className="stage-title">{st.title}</h2>
                  {other ? <span className="badge">{tr('Done in {name}', { name: other.title })}</span>
                    : st.hours && <span className="badge">{tr('about {n} h', { n: st.hours })}</span>}
                  {st.goal && <span className="stage-goal">{st.goal}</span>}
                </summary>
                {st.moonshot && <p className="moonshot-note">{tr('A final challenge with no time estimate. Most people never finish it, and every step toward it still counts.')}</p>}
                {skip && other && (
                  <p className="stage-skip-note">
                    {tr('You do this in')} <Link to={`/roadmap/${other.id}`}>{other.title}</Link>,{' '}
                    {tr(skip.stages.length > 1 ? 'stages {n}' : 'stage {n}', { n: skip.stages.join(', ') })}. {tr('Skip it if you did that one. If not, the stage is still here.')}
                  </p>
                )}
                {(st.topics?.length ?? 0) > 0 && <TopicRows ids={st.topics ?? []} plain />}
                {st.project && (
                  <p className="project"><strong>{tr(st.moonshot ? 'Your goal:' : text('capstone') ? 'Add to your project:' : 'Build it:')}</strong> {st.project}</p>
                )}
                {st.checks && st.checks.length > 0 && <StageChecks roadmapId={r.id} items={st.checks} />}
                {deeper > 0 && (
                  <details className="go-deeper">
                    <summary>{tr('Go deeper')}</summary>
                    {st.deep && <DeepCards cards={st.deep} roadmap={r.id} />}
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
                  </details>
                )}
              </details>
            </li>
          );
        })}
      </ol>
      <JobReady meta={r.meta} />
    </main>
  );
}

export function TopicScreen() {
  const { id } = useParams();
  const tr = useT();
  const plural = (n: number, word: string) => tr.n(n, word);
  const t = id ? content.topics[id] : undefined;
  // The lesson text comes in its own file; the title, key points and buttons show while it loads.
  const { lesson, failed, retry } = useLesson(t?.id);
  // A lesson counts as read once you reach its end and have spent 15 seconds on it, so opening it and leaving does not.
  const end = useRef<HTMLDivElement>(null);
  const page = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = end.current;
    if (!t || !lesson || !el) return;
    const start = Date.now();
    let timer: number | undefined;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && timer === undefined) timer = window.setTimeout(() => markOpened(t.id), Math.max(0, 15000 - (Date.now() - start)));
    });
    io.observe(el);
    return () => { io.disconnect(); window.clearTimeout(timer); };
  }, [t, lesson]);
  if (!t) return <NotFound />;
  // A lesson belongs to a course or to a roadmap; "back" and "next" follow that one.
  const owner = content.subjects.find((s) => s.topics.includes(t.id));
  const road = owner ? undefined : content.roadmaps.find((r) => r.stages.some((st) => st.topics?.includes(t.id)));
  const order = owner?.topics ?? road?.stages.flatMap((st) => st.topics ?? []) ?? [];
  const nextId = order[order.indexOf(t.id) + 1];
  const next = nextId ? content.topics[nextId] : undefined;
  const up = owner ? { to: `/subject/${owner.id}`, label: owner.title } : road ? { to: `/roadmap/${road.id}`, label: road.title } : { to: '/courses', label: tr('Courses') };
  return (
    <main className="page reading" ref={page}>
      <Link to={up.to} className="back">{up.label}</Link>
      <h1 className="topic-title"><mark>{t.title}</mark></h1>
      <ul className="facts">
        {t.minutes && <li>{tr('{n} min read', { n: t.minutes })}</li>}
        <li>{plural(t.cards.length, 'flashcard')}</li>
        <li>{plural(t.quiz.length, 'quiz question')}</li>
      </ul>
      <Outline root={page} />
      {lesson ? (
        <LessonView topic={lesson} />
      ) : failed ? (
        <div className="empty">
          <p>{tr("This lesson couldn't load. Check your connection, then try again.")}</p>
          <button type="button" className="text-button" onClick={retry}>{tr('Try again')}</button>
        </div>
      ) : (
        <p className="lesson-loading" role="status">{tr('Loading the lesson…')}</p>
      )}
      {t.keyPoints.length > 0 && (
        <aside className="key-points">
          <h2 className="section-title">{tr('Key points')}</h2>
          <RichText>{t.keyPoints.map((k) => `- ${k}`).join('\n')}</RichText>
        </aside>
      )}
      {lesson?.sections['Practice'] && (
        <section className="practice">
          <h2 className="section-title">{tr('Practice')}</h2>
          <div className="lesson"><RichText>{lesson.sections['Practice']}</RichText></div>
        </section>
      )}
      {lesson && <div ref={end} aria-hidden="true" />}
      {(t.cards.length > 0 || t.quiz.length > 0 || t.keyPoints.length > 0) && (
        <section className="lesson-cta">
          <h2 className="section-title">{tr('Done reading?')}</h2>
          {t.cards.length > 0 && <p>{tr('Test yourself. The flashcards will also show up on Today from now on.')}</p>}
          {(t.quiz.length > 0 || t.cards.length > 0) && (
            <div className="cta-buttons">
              {t.quiz.length > 0 && <Link to={`/quiz?topic=${t.id}`} className="big-button">{tr('Take the quiz ({n})', { n: t.quiz.length })}</Link>}
              {t.cards.length > 0 && <Link to={`/review?topic=${t.id}`} className="big-button big-button-light">{tr('Practise {cards}', { cards: plural(t.cards.length, 'card') })}</Link>}
            </div>
          )}
          {lesson && <ExplainBack key={t.id} topic={lesson} />}
        </section>
      )}
      {next && (
        <Link to={`/topic/${next.id}`} className="next-lesson">
          <span className="next-label">{tr('Next lesson')}</span>
          <span className="next-title">{next.title}</span>
          <span className="menu-chevron" aria-hidden="true">›</span>
        </Link>
      )}
      <Sources meta={t.meta} quiet />
    </main>
  );
}
