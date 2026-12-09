import { Link, useParams } from 'react-router';
import { content } from '../../core/content';
import { Placeholder } from '../../core/Placeholder';
import { RichText } from '../../core/RichText';
import { examName } from './names';

export function ExamsScreen() {
  const withExams = content.subjects.filter((s) => s.exams.length > 0);
  if (withExams.length === 0)
    return <Placeholder title="Exams" note="Add past exams in content/exams/<course>/ and they show up here." />;
  return (
    <main className="page">
      <h1 className="page-title">Exams</h1>
      <p className="lede">Past papers for each course. Questions stay in French, as on the paper. Solutions are in English.</p>
      {withExams.map((s) => (
        <section key={s.id}>
          <h2 className="section-title">{s.title}</h2>
          <ul className="topic-rows">
            {s.exams.map((id) => {
              const e = content.exams[id];
              return (
                <li key={id}>
                  <Link to={`/exam/${id}`} className="topic-row">
                    <span className="topic-row-title">{examName(e)}</span>
                    {e.durationMin && <span className="topic-row-time">{e.durationMin} min</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </main>
  );
}

export function ExamScreen() {
  const { id } = useParams();
  const e = id ? content.exams[id] : undefined;
  if (!e) return <Placeholder title="Exam not found" note="Check its id, or go back to Exams." />;
  const subject = content.subjects.find((s) => s.id === e.subject);
  return (
    <main className="page reading">
      <Link to={subject ? `/subject/${subject.id}` : '/exams'} className="back">{subject?.title ?? 'Exams'}</Link>
      <h1 className="topic-title"><mark>{examName(e)}</mark></h1>
      <ul className="facts">
        {e.durationMin && <li>{e.durationMin} min</li>}
        <li>{e.exercises.length} exercises</li>
        {e.lang === 'fr' && <li>Questions in French, solutions in English</li>}
      </ul>

      {e.terms.length > 0 && (
        <details className="terms">
          <summary>French words in this exam ({e.terms.length})</summary>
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
              Revise:{' '}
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
