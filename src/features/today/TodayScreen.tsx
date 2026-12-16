import { useState, type CSSProperties } from 'react';
import { Link } from 'react-router';
import { kindOf } from '../../core/config';
import { content } from '../../core/content';
import { examDateOf, localDay, useProgress, type Progress } from '../../core/progress';
import { FocusTimer } from './FocusTimer';
import { ActivityGrid } from './ActivityGrid';
import { buildDeck, cardKey, weakCards } from '../../core/srs';
import { useT, type T } from '../../core/i18n';
import { dueExercises } from '../../core/exerciseReview';

const daysUntil = (date: string) =>
  Math.round((Date.parse(date) - Date.parse(localDay())) / 864e5);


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
function pace(t: T, lessons: number, days: number) {
  if (lessons <= 0) return t('You have opened every lesson. Keep reviewing your cards.');
  if (days <= 0) return t('{lessons} left to read.', { lessons: t.n(lessons, 'lesson') });
  if (lessons >= days || days < lessons * 2) return t('{lessons} left: about {n} a day.', { lessons: t.n(lessons, 'lesson'), n: Math.ceil(lessons / days) });
  return t('{lessons} left: about 1 lesson every {n} days.', { lessons: t.n(lessons, 'lesson'), n: Math.floor(days / lessons) });
}

type Step = { label: string; detail?: string; to: string };

/** When you last did anything in a subject: opened one of its lessons or answered one of its cards. */
function lastTouched(p: Progress, topics: string[]) {
  const mine = new Set(topics);
  let last = '';
  for (const id of topics) if (p.opened[id] && p.opened[id] > last) last = p.opened[id];
  for (const l of p.log) if (l.t > last && mine.has(l.k.split(':')[0])) last = l.t;
  return last;
}

export function TodayScreen() {
  const p = useProgress();
  const t = useT();
  const plural = (n: number, word: string) => t.n(n, word);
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

  const [now] = useState(() => new Date());
  const date = now.toLocaleDateString(t.locale, { weekday: 'long', day: 'numeric', month: 'long' });
  const studied = p.log.length > 0 || Object.keys(p.opened).length > 0;

  // The courses with the nearest exams, so the pace you need is on the first screen.
  const soon = subjects
    .map((x) => ({ ...x, examDate: examDateOf(p, x.sub) }))
    .filter((x) => x.examDate && daysUntil(x.examDate) >= 0)
    .sort((a, b) => a.examDate!.localeCompare(b.examDate!) || a.read / Math.max(1, a.sub.topics.length) - b.read / Math.max(1, b.sub.topics.length))
    .slice(0, 5);

  // The course to work on: the nearest exam. Among courses on that date, keep going with the one
  // you touched last, so you finish one subject instead of jumping between them.
  const nearest = subjects
    .map((x) => ({ ...x, examDate: examDateOf(p, x.sub) }))
    .filter((x) => x.examDate && x.examDate === soon[0]?.examDate && x.unread.length > 0);
  const target = nearest.sort((a, b) => lastTouched(p, b.sub.topics).localeCompare(lastTouched(p, a.sub.topics)))[0]
    ?? subjects
      .filter((x) => x.sub.kind === 'course' && /S[12]/.test(x.sub.semester ?? '') && !x.sub.semester?.startsWith('L1') && x.unread.length > 0)
      .sort((a, b) => lastTouched(p, b.sub.topics).localeCompare(lastTouched(p, a.sub.topics)) || a.read - b.read)[0];
  const forgotten = weakCards(p).length;

  // Today's plan: at most three steps, the first one as the big button.
  const steps: Step[] = [];
  if (todo > 0)
    steps.push({ label: t('Review {cards}', { cards: plural(todo, 'card') }), detail: t('About {min} min', { min: Math.max(1, Math.round(todo * 0.25)) }), to: '/review' });
  if (target) {
    const id = target.unread[0];
    const topic = content.topics[id];
    if (topic) steps.push({ label: `${t('Read')}: ${topic.title}`, detail: [target.sub.title, topic.minutes ? t('{n} min read', { n: topic.minutes }) : ''].filter(Boolean).join(' · '), to: `/topic/${id}` });
  }
  if (forgotten > 0)
    steps.push({ label: t('Practise {cards} you keep forgetting', { cards: plural(forgotten, 'card') }), to: '/review?weak=1' });
  const toQuiz = target?.sub.topics.find((id) => p.opened[id] && content.topics[id]?.quiz.length && !p.quiz[id]);
  if (toQuiz) steps.push({ label: `${t('Quiz')}: ${content.topics[toQuiz].title}`, detail: target!.sub.title, to: `/quiz?topic=${toQuiz}` });
  for (const w of weak)
    steps.push({ label: `${t('Read again')}: ${content.topics[w.id].title}`, detail: w.lowQuiz ? t('low quiz score') : t('forgot {n} cards', { n: w.slips }), to: `/topic/${w.id}` });
  const [first, ...rest] = steps.slice(0, 3);

  return (
    <main className="page today">
      <p className="today-date">{date}</p>
      <h1 className="page-title">{t('Today')}</h1>

      <div className="today-grid">
        <div className="today-main">
          {next && (
            <section className="countdown">
              <span className="countdown-number">{daysUntil(next.examDate!)}</span>
              <span className="countdown-text">
                {t(daysUntil(next.examDate!) === 1 ? 'day until your next exam' : 'days until your next exam')}
                <small>{(() => { const same = exams.filter((e) => e.examDate === next.examDate); return same.length > 3 ? t('{n} subjects, starting around this date', { n: same.length }) : same.map((e) => e.title).join(', '); })()}</small>
              </span>
            </section>
          )}

          <section className="card plan">
            {first ? (
              <>
                <h2 className="card-title">{t('Up next')}</h2>
                <Link to={first.to} className="big-button plan-main">
                  <span>{first.label}</span>
                  {first.detail && <small>{first.detail}</small>}
                </Link>
                {rest.length > 0 && (
                  <>
                    <p className="plan-then">{t('Then')}</p>
                    <ul className="topic-rows">
                      {rest.map((st) => (
                        <li key={st.to}>
                          <Link to={st.to} className="topic-row plan-row">
                            <span className="topic-row-title">{st.label}{st.detail && <small>{st.detail}</small>}</span>
                            <span className="menu-chevron" aria-hidden="true">›</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </>
            ) : (
              <>
                <h2 className="card-title">{t(reviewedToday ? 'Reviews done for now' : "You're up to date")}</h2>
                <p className="card-detail">
                  {reviewedToday ? t('You answered {cards} today.', { cards: plural(reviewedToday, 'card') }) + ' ' : ''}
                  {t(deck.freshWaiting > 0 ? 'New cards wait until tomorrow, so you never get overloaded.' : 'Pick a lesson in Courses to unlock more cards.')}
                </p>
              </>
            )}
            {s > 0 && <p className="streak">{t('{n}-day streak', { n: s })}</p>}
            <details className="plan-timer">
              <summary>{t('Study timer')}</summary>
              <FocusTimer />
            </details>
          </section>
        </div>

        <div className="today-side">
          {dueExercises().length > 0 && (
            <section>
              <h2 className="section-title today-section">{t('Exercises to redo')}</h2>
              <ul className="today-redo">
                {dueExercises().map(({ task, roadmap }) => (
                  <li key={task}>
                    <Link to={`/roadmap/${roadmap}`}>{content.roadmaps.find((r) => r.id === roadmap)?.title ?? roadmap}</Link>
                    <p>{task}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {soon.length > 0 && (
            <section>
              <h2 className="section-title today-section">{t('Coming up')}</h2>
              <ul className="today-subjects">
                {soon.map(({ sub, unread, read, examDate }) => (
                  <li key={sub.id}>
                    <Link to={`/subject/${sub.id}`} className="today-subject" style={{ '--spine': kindOf(sub.kind).color } as CSSProperties}>
                      <span className="today-subject-head">
                        <span className="today-subject-title">{sub.title}</span>
                        <span className="today-subject-count" aria-label={t('{read} of {total} lessons read', { read, total: sub.topics.length })}>{read}/{sub.topics.length}</span>
                      </span>
                      <span className="meter" aria-hidden="true">
                        <span style={{ width: `${(read / Math.max(1, sub.topics.length)) * 100}%` }} />
                      </span>
                      <span className="today-subject-stats"><strong className="today-subject-when">{t('Exam in {days}.', { days: t.n(daysUntil(examDate!), 'day') })}</strong> {pace(t, unread.length, daysUntil(examDate!))}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link to="/exams" className="more-link">{t('All exams')}</Link>
            </section>
          )}

          {studied && <ActivityGrid progress={p} />}
        </div>
      </div>
    </main>
  );
}
