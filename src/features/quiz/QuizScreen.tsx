import { useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { config } from '../../core/config';
import { content } from '../../core/content';
import { saveQuiz } from '../../core/progress';
import { RichText } from '../../core/RichText';
import { useT } from '../../core/i18n';
import type { QuizQuestion } from '../../types';

type Asked = QuizQuestion & { topicId: string };

function shuffle<T>(xs: T[]) {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** The questions for a quiz: every question of one topic, or a random mix from a whole subject. */
function questionsFor(topic?: string, subject?: string): Asked[] {
  const ids = topic ? [topic] : content.subjects.find((s) => s.id === subject)?.topics ?? [];
  const all = ids.flatMap((id) => (content.topics[id]?.quiz ?? []).map((q) => ({ ...q, topicId: id })));
  const picked = topic ? all : shuffle(all).slice(0, config.quiz.mixedSize);
  // Answer order is mixed each time, so you remember the answer and not its position.
  return picked.map((q) => ({ ...q, options: shuffle(q.options) }));
}

export function QuizScreen() {
  const [params] = useSearchParams();
  const [run, setRun] = useState(0);
  return (
    <Quiz key={`${params}#${run}`} topic={params.get('topic') ?? undefined}
      subject={params.get('subject') ?? undefined} restart={() => setRun((r) => r + 1)} />
  );
}

function Quiz({ topic, subject, restart }: { topic?: string; subject?: string; restart: () => void }) {
  const t = useT();
  const [questions] = useState(() => questionsFor(topic, subject));
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [wrong, setWrong] = useState<Asked[]>([]);

  const title = topic ? content.topics[topic]?.title : content.subjects.find((s) => s.id === subject)?.title;
  const back = topic ? `/topic/${topic}` : subject ? `/subject/${subject}` : '/';
  const q = questions[i];

  const choose = (n: number) => {
    if (picked !== null) return;
    setPicked(n);
    if (!q.options[n].correct) setWrong((w) => [...w, q]);
  };
  const next = () => {
    const last = i + 1 === questions.length;
    if (last && topic) saveQuiz(topic, questions.length - wrong.length, questions.length);
    setI(i + 1);
    setPicked(null);
  };

  if (questions.length === 0) {
    return (
      <main className="page quiz">
        <Link to={back} className="back">{title ?? t('Back')}</Link>
        <h1 className="page-title">{t('No quiz yet')}</h1>
        <div className="empty"><p>{t('This lesson has no quiz questions yet.')}</p></div>
      </main>
    );
  }

  if (!q) {
    const right = questions.length - wrong.length;
    const seen = new Set<string>();
    const reread = wrong.filter((w) => !seen.has(w.topicId) && seen.add(w.topicId));
    return (
      <main className="page quiz">
        <Link to={back} className="back">{title}</Link>
        <h1 className="page-title">{t('{a} out of {b}', { a: right, b: questions.length })}</h1>
        <div className="score-dots" aria-hidden="true">
          {questions.map((x, n) => <span key={n} className={wrong.includes(x) ? 'dot dot-wrong' : 'dot dot-right'} />)}
        </div>
        <p className="quiz-verdict">
          {t(right === questions.length ? 'All correct. You know this lesson well.'
            : right / questions.length >= 0.7 ? 'Good work. Look again at the ones you missed.'
            : 'Worth another read. Then try the quiz again.')}
        </p>
        {reread.length > 0 && (
          <>
            <h2 className="section-title">{t('Read again')}</h2>
            <ul className="topic-rows">
              {reread.map((w) => (
                <li key={w.topicId}>
                  <Link to={`/topic/${w.topicId}`} className="topic-row">
                    <span className="topic-row-title">{content.topics[w.topicId]?.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
        <div className="quiz-actions">
          <button type="button" className="big-button" onClick={restart}>{t(topic ? 'Try again' : 'New mixed quiz')}</button>
        </div>
      </main>
    );
  }

  return (
    <main className="page quiz">
      <Link to={back} className="back">{title}</Link>
      <div className="review-top">
        <span className="review-scope">{t(topic ? 'Quiz' : 'Mixed quiz')}</span>
        <span className="review-count">{t('Question {a} of {b}', { a: i + 1, b: questions.length })}</span>
      </div>
      <div className="review-bar" aria-hidden="true"><span style={{ width: `${(i / questions.length) * 100}%` }} /></div>

      {!topic && <span className="flashcard-topic">{content.topics[q.topicId]?.title}</span>}
      <div className="quiz-question"><RichText>{q.question}</RichText></div>

      <ol className="options">
        {q.options.map((o, n) => {
          const state = picked === null ? '' : o.correct ? 'option-right' : n === picked ? 'option-wrong' : 'option-dim';
          return (
            <li key={n}>
              <button type="button" className={`option ${state}`} onClick={() => choose(n)} disabled={picked !== null}>
                <span className="option-letter">{String.fromCharCode(65 + n)}</span>
                <span className="option-text"><RichText>{o.text}</RichText></span>
              </button>
            </li>
          );
        })}
      </ol>

      {picked !== null && (
        <div className={q.options[picked].correct ? 'feedback feedback-right' : 'feedback feedback-wrong'} aria-live="polite">
          <strong>{t(q.options[picked].correct ? 'Correct.' : 'Not quite.')}</strong>
          {q.explanation && <RichText>{q.explanation}</RichText>}
          <button type="button" className="big-button" onClick={next} autoFocus>
            {t(i + 1 === questions.length ? 'See my score' : 'Next question')}
          </button>
        </div>
      )}
    </main>
  );
}
