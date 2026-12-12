import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { groupItems } from '../../core/config';
import { content } from '../../core/content';
import { Sources } from '../../core/Sources';
import { Placeholder } from '../../core/Placeholder';
import { RichText } from '../../core/RichText';
import { DateBadge } from '../../core/DateBadge';
import { examDateOf, useProgress } from '../../core/progress';
import { examName } from './names';
import { useT, type T } from '../../core/i18n';

function examWhen(t: T, iso?: string) {
  if (!iso) return t('No date set');
  const d = Math.round((Date.parse(iso) - Date.parse(new Date().toISOString().slice(0, 10))) / 864e5);
  return d > 1 ? t('In {n} days', { n: d }) : t(d === 1 ? 'Tomorrow' : d === 0 ? 'Today' : 'Passed');
}

export function ExamsScreen() {
  const [tab, setTab] = useState('l2-s1');
  const t = useT();
  const progress = useProgress();
  const withExams = content.subjects.filter((s) => s.exams.length > 0);
  if (withExams.length === 0)
    return <Placeholder title={t('Exams')} note={t('Add past exams in content/exams/<course>/ and they show up here.')} />;
  // One tab per semester of a year (Semester 1, Semester 2), or per group when it has no semesters.
  const years = groupItems(withExams);
  const tabs = years.flatMap((y) =>
    y.sections.map((sec) => ({ id: sec.id, label: sec.label && y.id === 'l2' ? t(sec.label) : sec.label ? `${t(y.label)}, ${t(sec.label)}` : t(y.label), items: sec.items })),
  );
  return (
    <main className="page">
      <h1 className="page-title">{t('Exams')}</h1>
      <p className="lede">{t('Tap a subject to see its papers. Questions stay in French, as on the paper. Solutions are in English.')}</p>
      <div className="chips tabs" role="tablist">
        {tabs.map((g) => (
          <button key={g.id} role="tab" aria-selected={tab === g.id} className={tab === g.id ? 'chip chip-on' : 'chip'} onClick={() => setTab(g.id)}>{g.label}</button>
        ))}
      </div>
      {tabs.filter((g) => g.id === tab || !tabs.some((x) => x.id === tab)).map((g) => (
        <div key={g.id}>
          {g.items.map((s) => (
            <details key={s.id} className="exam-subject">
              <summary>
                <DateBadge iso={examDateOf(progress, s)} />
                <span className="exam-subject-title">
                  {s.title}
                  <small>{examWhen(t, examDateOf(progress, s))}</small>
                </span>
                <span className="exam-count">{t.n(s.exams.length, 'paper')}</span>
              </summary>
              <ul className="topic-rows">
                {s.exams.map((id) => {
                  const e = content.exams[id];
                  const kind = e.meta?.kind === 'ds' ? 'DS' : e.meta?.kind === 'td' ? 'TD' : 'Exam';
                  const kindLabel = kind === 'Exam' ? t('Exam') : kind;
                  return (
                    <li key={id}>
                      <Link to={`/exam/${id}`} className="topic-row">
                        <span className={`exam-kind exam-kind-${kind.toLowerCase()}`}>{kindLabel}</span>
                        <span className="topic-row-title">{examName(e)}</span>
                        {e.durationMin && <span className="topic-row-time">{e.durationMin} min</span>}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </details>
          ))}
        </div>
      ))}
    </main>
  );
}

const clock = (sec: number) => {
  const s = Math.max(0, sec);
  const h = Math.floor(s / 3600);
  const m = String(Math.floor((s % 3600) / 60)).padStart(h ? 2 : 1, '0');
  return `${h ? `${h}:` : ''}${m}:${String(s % 60).padStart(2, '0')}`;
};

/** Mock exam mode: a countdown for the paper's real duration, with solutions hidden until you finish. */
function MockTimer({ minutes, running, onStart, onStop }: { minutes: number; running: boolean; onStart: () => void; onStop: () => void }) {
  const [left, setLeft] = useState(minutes * 60);
  const t = useT();
  useEffect(() => {
    if (!running) return;
    const end = Date.now() + left * 1000;
    const id = setInterval(() => {
      const l = Math.round((end - Date.now()) / 1000);
      setLeft(l);
      if (l <= 0) { clearInterval(id); onStop(); }
    }, 1000);
    return () => clearInterval(id);
    // The countdown restarts only when the mock exam starts or stops.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);
  if (!running)
    return (
      <div className="mock">
        <p>{t('Try it as a real exam: a {n} minute timer, with solutions hidden until you stop.', { n: minutes })}</p>
        <button type="button" className="big-button big-button-light" onClick={() => { setLeft(minutes * 60); onStart(); }}>{t('Start mock exam')}</button>
      </div>
    );
  return (
    <div className="mock mock-running" role="timer">
      <span className="mock-time">{clock(left)}</span>
      <button type="button" className="pill-link" onClick={onStop}>{t('Finish and see solutions')}</button>
    </div>
  );
}

export function ExamScreen() {
  const [timed, setTimed] = useState(false);
  const t = useT();
  const { id } = useParams();
  const e = id ? content.exams[id] : undefined;
  if (!e) return <Placeholder title={t('Exam not found')} note={t('Check its id, or go back to Exams.')} />;
  const subject = content.subjects.find((s) => s.id === e.subject);
  return (
    <main className={timed ? 'page reading timed' : 'page reading'}>
      <Link to={subject ? `/subject/${subject.id}` : '/exams'} className="back">{subject?.title ?? t('Exams')}</Link>
      <h1 className="topic-title"><mark>{examName(e)}</mark></h1>
      <ul className="facts">
        {e.durationMin && <li>{e.durationMin} min</li>}
        <li>{t.n(e.exercises.length, 'exercise')}</li>
        {e.lang === 'fr' && <li>{t('Questions in French, solutions in English')}</li>}
      </ul>
      <Sources meta={e.meta} />

      {e.durationMin && <MockTimer key={e.id} minutes={e.durationMin} running={timed} onStart={() => setTimed(true)} onStop={() => setTimed(false)} />}

      {e.terms.length > 0 && (
        <details className="terms">
          <summary>{t('French words in this exam ({n})', { n: e.terms.length })}</summary>
          <dl>
            {e.terms.map((t) => (
              <div key={t.term} className="term">
                <dt lang="fr">{t.term}</dt>
                <dd><RichText>{t.meaning}</RichText></dd>
              </div>
            ))}
          </dl>
        </details>
      )}

      {e.exercises.map((x) => (
        <section key={x.title} className="exercise">
          <h2 className="exercise-title">{x.title}</h2>
          {x.topics.length > 0 && (
            <p className="exercise-topics">
              {t('Revise:')}{' '}
              {x.topics.map((tid, i) => (
                <span key={tid}>{i > 0 && ', '}<Link to={`/topic/${tid}`}>{content.topics[tid]?.title ?? tid}</Link></span>
              ))}
            </p>
          )}
          <div className="lesson">
            <RichText>{x.body}</RichText>
          </div>
        </section>
      ))}
    </main>
  );
}
