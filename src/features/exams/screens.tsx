import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router';
import { groupItems } from '../../core/config';
import { content } from '../../core/content';
import { Sources } from '../../core/Sources';
import { Placeholder } from '../../core/Placeholder';
import { Outline } from '../../core/Outline';
import { RichText } from '../../core/RichText';
import { DateBadge } from '../../core/DateBadge';
import { examDateOf, useProgress } from '../../core/progress';
import { examName } from './names';
import { useT, type T } from '../../core/i18n';
import type { Subject } from '../../types';

function examWhen(t: T, iso?: string) {
  if (!iso) return t('No date set');
  const d = Math.round((Date.parse(iso) - Date.parse(new Date().toISOString().slice(0, 10))) / 864e5);
  return d > 1 ? t('In {n} days', { n: d }) : t(d === 1 ? 'Tomorrow' : d === 0 ? 'Today' : 'Passed');
}

function ExamSubject({ s }: { s: Subject }) {
  const t = useT();
  return (
    <details className="exam-subject">
      <summary>
        <span className="exam-subject-title">{s.title}</span>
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
  );
}

/** Past papers laid out like an exam calendar: the next exam first, last year's courses at the end. */
export function ExamsScreen() {
  const t = useT();
  const progress = useProgress();
  const [today] = useState(() => new Date().toISOString().slice(0, 10));
  const withExams = content.subjects.filter((s) => s.exams.length > 0);
  if (withExams.length === 0)
    return <Placeholder title={t('Exams')} note={t('Add past exams in content/exams/<course>/ and they show up here.')} />;
  const archive = groupItems(withExams).filter((g) => g.id !== 'l2').flatMap((g) => g.items);
  const current = withExams.filter((s) => !archive.includes(s));
  const dated = current.filter((s) => (examDateOf(progress, s) ?? '') >= today);
  const dates = [...new Set(dated.map((s) => examDateOf(progress, s)!))].sort();
  const undated = current.filter((s) => !dated.includes(s));
  return (
    <main className="page">
      <h1 className="page-title">{t('Exams')}</h1>
      <p className="lede">{t('Questions stay in French, as on the paper. Solutions are in English.')}</p>
      {dates.map((d) => (
        <section key={d} className="exam-day">
          <h2 className="exam-day-head">
            <DateBadge iso={d} />
            <span className="exam-day-text">
              {new Date(d + 'T00:00:00').toLocaleDateString(t.locale, { weekday: 'long', day: 'numeric', month: 'long' })}
              <small>{examWhen(t, d)}</small>
            </span>
          </h2>
          {dated.filter((s) => examDateOf(progress, s) === d).map((s) => <ExamSubject key={s.id} s={s} />)}
        </section>
      ))}
      {undated.length > 0 && (
        <section className="exam-day">
          <h2 className="section-title">{t('No date set')}</h2>
          <p className="group-note">{t('Add the date in Settings, under Exam dates, to get a countdown.')}</p>
          {undated.map((s) => <ExamSubject key={s.id} s={s} />)}
        </section>
      )}
      {archive.length > 0 && (
        <section className="exam-day">
          <h2 className="section-title">{t('First year (L1) and other notes')}</h2>
          <p className="group-note">{t('Kept for revision. No exams this year.')}</p>
          {archive.map((s) => <ExamSubject key={s.id} s={s} />)}
        </section>
      )}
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
  const page = useRef<HTMLElement>(null);
  const t = useT();
  const { id } = useParams();
  const e = id ? content.exams[id] : undefined;
  if (!e) return <Placeholder title={t('Exam not found')} note={t('Check its id, or go back to Exams.')} />;
  const subject = content.subjects.find((s) => s.id === e.subject);
  // In French, an exam with a French version shows it whole, solutions included.
  const fr = t.lang === 'fr' ? e.fr : undefined;
  const exercises = fr ? fr.exercises : e.exercises;
  return (
    <main className={timed ? 'page reading timed' : 'page reading'} ref={page}>
      <Link to={subject ? `/subject/${subject.id}` : '/exams'} className="back">{subject?.title ?? t('Exams')}</Link>
      <h1 className="topic-title"><mark>{examName(e)}</mark></h1>
      <ul className="facts">
        {e.durationMin && <li>{e.durationMin} min</li>}
        <li>{t.n(exercises.length, 'exercise')}</li>
        {e.lang === 'fr' && !fr && <li>{t('Questions in French, solutions in English')}</li>}
      </ul>
      <Outline root={page} />

      {e.durationMin && <MockTimer key={e.id} minutes={e.durationMin} running={timed} onStart={() => setTimed(true)} onStop={() => setTimed(false)} />}

      {e.terms.length > 0 && !fr && (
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

      {exercises.map((x) => (
        <section key={x.title} className="exercise">
          <h2 className="exercise-title">{x.title}</h2>
          {x.topics.length > 0 && (
            <p className="exercise-topics">
              {t('Revise:')}{' '}
              {x.topics.map((tid, i) => (
                <span key={tid}>{i > 0 && ', '}<Link to={`/topic/${tid}`}>{(fr && content.topics[tid]?.fr?.title) || content.topics[tid]?.title || tid}</Link></span>
              ))}
            </p>
          )}
          <div className="lesson">
            <RichText>{x.body}</RichText>
          </div>
        </section>
      ))}
      <Sources meta={e.meta} quiet />
    </main>
  );
}
