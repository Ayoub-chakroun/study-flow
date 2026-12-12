import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { config } from '../../core/config';
import { content } from '../../core/content';
import { RichText } from '../../core/RichText';
import { useT, type T } from '../../core/i18n';
import { answer, buildDeck, grades, previewIntervals, useScheduler, type DeckCard, type GradeValue, type Scope } from '../../core/srs';

function scopeName(t: T, scope: Scope) {
  if (scope.weak) return t('Cards you keep forgetting');
  if (scope.topic) return content.topics[scope.topic]?.title ?? t('This topic');
  if (scope.subject) return content.subjects.find((s) => s.id === scope.subject)?.title ?? t('This subject');
  return t('All subjects');
}

/** Where the Back link goes: the page the session was started from. */
function backTo(t: T, scope: Scope) {
  if (scope.topic) return { to: `/topic/${scope.topic}`, label: content.topics[scope.topic]?.title ?? t('Topic') };
  if (scope.subject) return { to: `/subject/${scope.subject}`, label: scopeName(t, scope) };
  return { to: '/', label: t('Today') };
}

export function ReviewScreen() {
  const [params] = useSearchParams();
  const scope: Scope = { topic: params.get('topic') ?? undefined, subject: params.get('subject') ?? undefined, weak: params.get('weak') === '1' || undefined };
  // A new address starts a new session.
  return <Session key={params.toString()} scope={scope} />;
}

function Session({ scope }: { scope: Scope }) {
  const t = useT();
  const scheduler = useScheduler();

  // The queue is fixed when the session starts; missed cards are added back to its end.
  const [queue, setQueue] = useState<DeckCard[]>(() => {
    const deck = buildDeck(scope);
    return [...deck.due, ...deck.fresh];
  });
  const [total] = useState(queue.length);
  const [done, setDone] = useState(0);
  const [missed, setMissed] = useState(0);
  const [shown, setShown] = useState(false);

  const card = queue[0];
  const waits = scheduler && card && shown ? previewIntervals(scheduler, card.key) : undefined;

  const grade = (g: GradeValue) => {
    if (!scheduler || !card) return;
    const dueAt = answer(scheduler, card.key, g);
    const comesBack = dueAt.getTime() - Date.now() <= config.review.sameSessionMinutes * 60000;
    setQueue([...queue.slice(1), ...(comesBack ? [card] : [])]);
    if (comesBack) setMissed((m) => m + 1);
    else setDone((d) => d + 1);
    setShown(false);
  };

  // Keyboard on PC: Space shows the answer, 1 to 4 picks a grade.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!card || e.target instanceof HTMLInputElement) return;
      if (!shown && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); setShown(true); }
      const g = shown && grades.find((x) => x.key === e.key);
      if (g) grade(g.grade);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const back = backTo(t, scope);

  if (!card) {
    return (
      <main className="page review">
        <Link to={back.to} className="back">{back.label}</Link>
        <h1 className="page-title">{t(total ? 'All done' : 'Nothing to review')}</h1>
        <div className="empty review-done">
          {total ? (
            <p>{t('You finished {cards}.', { cards: t.n(total, 'card') })}{missed ? ' ' + t('The ones you found hard came back in this session, so they stick.') : ''} {t('Each card will come back just before you would forget it.')}</p>
          ) : (
            <p>{t('No cards are due here right now. Open a lesson to unlock its flashcards, or come back later.')}</p>
          )}
          <p><Link to="/">{t('Back to Today')}</Link></p>
        </div>
      </main>
    );
  }

  const topic = content.topics[card.topicId];
  const left = queue.length;
  return (
    <main className="page review">
      <Link to={back.to} className="back">{back.label}</Link>
      <div className="review-top">
        <span className="review-scope">{scope.weak || (!scope.topic && !scope.subject) ? scopeName(t, scope) : t('Flashcards')}</span>
        <span className="review-count">{t('{n} left', { n: left })}</span>
      </div>
      <div className="review-bar" aria-hidden="true">
        <span style={{ width: `${total ? (done / (done + left)) * 100 : 0}%` }} />
      </div>

      <article className="flashcard" aria-live="polite">
        {!scope.topic && topic && <span className="flashcard-topic">{topic.title}</span>}
        <div className="flashcard-front"><RichText>{card.front}</RichText></div>
        {shown && (
          <>
            <hr className="flashcard-rule" />
            <div className="flashcard-back"><RichText>{card.back}</RichText></div>
          </>
        )}
      </article>

      {!shown ? (
        <button type="button" className="big-button" onClick={() => setShown(true)}>
          {t('Show answer')}
        </button>
      ) : (
        <>
          <p className="grade-ask">{t('How well did you know it?')}</p>
          <div className="grades">
            {grades.map((g) => (
              <button key={g.grade} type="button" className={`grade grade-${g.grade}`} onClick={() => grade(g.grade)}>
                <span className="grade-label">{t(g.label)}</span>
                <span className="grade-wait">{waits?.[g.grade] ?? ''}</span>
              </button>
            ))}
          </div>
          <p className="grade-help">{t('Be honest: picking Forgot brings the card back soon, so you learn it today.')}</p>
        </>
      )}
    </main>
  );
}
