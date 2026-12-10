import { useState, type CSSProperties } from 'react';
import { Link } from 'react-router';
import { groupItems, kindOf } from '../../core/config';
import { content } from '../../core/content';
import { examDateOf, localDay, useProgress, type Progress } from '../../core/progress';
import { buildDeck, cardKey } from '../../core/srs';

const daysUntil = (date: string) =>
  Math.round((Date.parse(date) - Date.parse(localDay())) / 864e5);

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

/** Days in a row, up to today, on which you answered at least one card. */
function streak(p: Progress) {
  const days = new Set(p.log.map((l) => localDay(new Date(l.t))));
  const d = new Date();
  if (!days.has(localDay(d))) d.setDate(d.getDate() - 1); // today still counts as kept until midnight
  let n = 0;
  while (days.has(localDay(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

/** A plain-words pace, like "about 1 lesson every 3 days". */
function pace(lessons: number, days: number) {
  if (lessons <= 0) return 'All lessons read. Keep reviewing your cards.';
  if (days <= 0) return `${plural(lessons, 'lesson')} left to read.`;
  if (lessons >= days) return `${plural(lessons, 'lesson')} left: about ${Math.ceil(lessons / days)} a day.`;
  return `${plural(lessons, 'lesson')} left: about 1 lesson every ${Math.floor(days / lessons)} days.`;
}

export function TodayScreen() {
  const p = useProgress();
  const deck = buildDeck({}, p);
  const todo = deck.due.length + deck.fresh.length;
  const s = streak(p);
  const reviewedToday = p.log.filter((l) => localDay(new Date(l.t)) === localDay()).length;

  const exams = content.subjects
    .map((x) => ({ ...x, examDate: examDateOf(p, x) }))
    .filter((x) => x.examDate && daysUntil(x.examDate) >= 0)
    .sort((a, b) => a.examDate!.localeCompare(b.examDate!));
  const next = exams[0];

  const subjects = content.subjects.map((sub) => {
    const unread = sub.topics.filter((t) => !p.opened[t]);
    const cards = sub.topics.flatMap((t) => (content.topics[t]?.cards ?? []).map((c) => cardKey(t, c)));
    const d = buildDeck({ subject: sub.id }, p);
    return {
      sub, unread,
      learned: cards.filter((k) => p.cards[k]).length,
      cards: cards.length,
      todo: d.due.length + d.fresh.length,
      read: sub.topics.length - unread.length,
      quizzes: sub.topics.filter((t) => content.topics[t]?.quiz.length).length,
      passed: sub.topics.filter((t) => p.quiz[t] && p.quiz[t].best / p.quiz[t].of >= 0.7).length,
    };
  });

  // Weak spots: lessons where you recently forgot cards or scored under 70% on the quiz.
  const since = new Date(localDay()).getTime() - 13 * 864e5;
  const slips: Record<string, number> = {};
  for (const l of p.log)
    if (l.g === 1 && Date.parse(l.t) >= since) { const t = l.k.split(':')[0]; slips[t] = (slips[t] ?? 0) + 1; }
  const weak = Object.keys(content.topics)
    .map((id) => {
      const q = p.quiz[id];
      const lowQuiz = q ? q.last / q.of < 0.7 : false;
      return { id, slips: slips[id] ?? 0, lowQuiz, score: (slips[id] ?? 0) + (lowQuiz ? 3 : 0) };
    })
    .filter((w) => w.slips >= 2 || w.lowQuiz)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  const [date] = useState(() => new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }));

  return (
    <main className="page today">
      <p className="today-date">{date}</p>
      <h1 className="page-title">Today</h1>

      {next && (
        <section className="countdown">
          <span className="countdown-number">{daysUntil(next.examDate!)}</span>
          <span className="countdown-text">
            {daysUntil(next.examDate!) === 1 ? 'day' : 'days'} until your next exam
            <small>{(() => { const same = exams.filter((e) => e.examDate === next.examDate); return same.length > 3 ? `${same.length} subjects, starting around this date` : same.map((e) => e.title).join(', '); })()}</small>
          </span>
        </section>
      )}

      <section className="today-review">
        {todo > 0 ? (
          <>
            <h2 className="today-review-title">{plural(todo, 'card')} to review</h2>
            <p className="today-review-detail">
              {deck.due.length > 0 && `${deck.due.length} due again`}
              {deck.due.length > 0 && deck.fresh.length > 0 && ', '}
              {deck.fresh.length > 0 && `${deck.fresh.length} new`}
              . About {Math.max(1, Math.round(todo * 0.25))} min.
            </p>
            <Link to="/review" className="big-button">Start review</Link>
          </>
        ) : Object.keys(p.opened).length === 0 ? (
          <>
            <h2 className="today-review-title">Read a lesson to start</h2>
            <p className="today-review-detail">Each lesson you open unlocks its flashcards here. Start with the first lesson below.</p>
          </>
        ) : (
          <>
            <h2 className="today-review-title">{reviewedToday ? 'Reviews done for now' : 'No cards due'}</h2>
            <p className="today-review-detail">
              {reviewedToday ? `You answered ${plural(reviewedToday, 'card')} today. ` : ''}
              {deck.freshWaiting > 0 ? 'New cards wait until tomorrow, so you never get overloaded.' : 'Read a new lesson to unlock more cards.'}
            </p>
          </>
        )}
        {s > 0 && <p className="streak">{s}-day streak</p>}
      </section>

      {weak.length > 0 && (
        <>
          <h2 className="section-title">Weak spots</h2>
          <ul className="topic-rows weak">
            {weak.map((w) => (
              <li key={w.id}>
                <Link to={`/topic/${w.id}`} className="topic-row">
                  <span className="topic-row-title">{content.topics[w.id].title}</span>
                  <span className="topic-row-time">
                    {w.lowQuiz ? 'low quiz score' : `forgot ${w.slips} cards`}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}

      {groupItems(subjects.map((x) => ({ ...x, kind: x.sub.kind, semester: x.sub.semester }))).map((g) => (
        <section key={g.id}>
          <h2 className="section-title">{g.label}</h2>
          <p className="group-note">{g.note}</p>
          <ul className="today-subjects">
            {g.items.map(({ sub, unread, learned, cards, todo: n, read, quizzes, passed }) => {
          const nextTopic = unread[0] ? content.topics[unread[0]] : undefined;
          const examDate = examDateOf(p, sub);
          const days = examDate ? daysUntil(examDate) : undefined;
          return (
            <li key={sub.id} className="today-subject" style={{ '--spine': kindOf(sub.kind).color } as CSSProperties}>
              <Link to={`/subject/${sub.id}`} className="today-subject-title">{sub.title}</Link>
              <div className="meter" aria-label={`${read} of ${sub.topics.length} lessons read`}>
                <span style={{ width: `${(read / Math.max(1, sub.topics.length)) * 100}%` }} />
              </div>
              <p className="today-subject-stats">
                {read} of {plural(sub.topics.length, 'lesson')} read, {learned} of {plural(cards, 'card')} learned
                {quizzes > 0 && `, ${passed} of ${quizzes} ${quizzes === 1 ? 'quiz' : 'quizzes'} passed`}
              </p>
              {days !== undefined && days >= 0 && <p className="today-subject-pace">{pace(unread.length, days)}</p>}
              <div className="today-subject-actions">
                {nextTopic && (
                  <Link to={`/topic/${nextTopic.id}`} className="pill-link">
                    {read === 0 ? 'Start' : 'Next'}: {nextTopic.title}
                  </Link>
                )}
                {n > 0 && <Link to={`/review?subject=${sub.id}`} className="pill-link">Review {plural(n, 'card')}</Link>}
              </div>
            </li>
          );
        })}
          </ul>
        </section>
      ))}
    </main>
  );
}
