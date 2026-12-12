import { useState, type CSSProperties } from 'react';
import { Link } from 'react-router';
import { kindOf } from '../../core/config';
import { icons } from '../../core/icons';
import { content } from '../../core/content';
import { examDateOf, localDay, setFocus, useProgress, type Progress } from '../../core/progress';
import { FocusTimer } from './FocusTimer';
import { ActivityGrid } from './ActivityGrid';
import { buildDeck, cardKey, weakCards } from '../../core/srs';
import { useT, type T } from '../../core/i18n';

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
  if (lessons >= days) return t('{lessons} left: about {n} a day.', { lessons: t.n(lessons, 'lesson'), n: Math.ceil(lessons / days) });
  return t('{lessons} left: about 1 lesson every {n} days.', { lessons: t.n(lessons, 'lesson'), n: Math.floor(days / lessons) });
}

type FocusStep = { text: string; to?: string };

/** A short plan of up to three steps for one subject or roadmap. */
function focusPlan(t: T, id: string, p: Progress): { title: string; steps: FocusStep[] } | undefined {
  const sub = content.subjects.find((x) => x.id === id);
  const road = content.roadmaps.find((x) => x.id === id);
  const topics = sub ? sub.topics : road ? road.stages.flatMap((st) => st.topics ?? []) : [];
  const title = sub?.title ?? road?.title;
  if (!title) return undefined;
  const steps: FocusStep[] = [];
  const d = buildDeck(sub ? { subject: id } : {}, p);
  const n = sub ? d.due.length + d.fresh.length : 0;
  if (n > 0) steps.push({ text: t('Review {cards} (about {min} min)', { cards: t.n(Math.min(n, 15), 'card'), min: Math.max(1, Math.round(Math.min(n, 15) * 0.25)) }), to: `/review?subject=${id}` });
  const next = topics.find((t) => !p.opened[t]);
  if (next) steps.push({ text: `${t('Read')}: ${content.topics[next]?.title ?? next}`, to: `/topic/${next}` });
  const toQuiz = topics.find((t) => p.opened[t] && content.topics[t]?.quiz.length && !p.quiz[t]);
  if (toQuiz) steps.push({ text: `${t('Quiz yourself')}: ${content.topics[toQuiz]?.title ?? toQuiz}`, to: `/topic/${toQuiz}` });
  if (road && !next) {
    const stage = road.stages.find((st) => st.project);
    if (stage) steps.push({ text: `${t('Build')}: ${stage.project}` });
  }
  if (steps.length === 0) steps.push({ text: t('Nothing left for today. Rest, or pick a new focus in Courses or Paths.') });
  return { title, steps: steps.slice(0, 3) };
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

  const focusId = p.settings.focus;
  const plan = focusId ? focusPlan(t, focusId, p) : undefined;
  const suggestion = plan ? undefined : subjects
    .filter((x) => x.sub.semester?.includes('S1') && !x.sub.semester.startsWith('L1') && x.unread.length > 0)
    .sort((a, b) => a.read / Math.max(1, a.sub.topics.length) - b.read / Math.max(1, b.sub.topics.length))[0];
  const forgotten = weakCards(p).length;

  return (
    <main className="page today">
      <header className="today-head">
        <div>
          <p className="today-date">{date}</p>
          <h1 className="page-title">{t('Today')}</h1>
        </div>
        <Link to="/settings" className="icon-button today-settings" aria-label={t('Settings')}>{icons.settings}</Link>
      </header>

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

          <section className="card today-review">
            {todo > 0 ? (
              <>
                <h2 className="card-title">{t('{cards} to review', { cards: plural(todo, 'card') })}</h2>
                <p className="card-detail">
                  {deck.due.length > 0 && t('{n} due again', { n: deck.due.length })}
                  {deck.due.length > 0 && deck.fresh.length > 0 && ', '}
                  {deck.fresh.length > 0 && t('{n} new', { n: deck.fresh.length })}
                  . {t('About {min} min.', { min: Math.max(1, Math.round(todo * 0.25)) })}
                </p>
                <Link to="/review" className="big-button">{t('Start review')}</Link>
              </>
            ) : Object.keys(p.opened).length === 0 ? (
              <>
                <h2 className="card-title">{t('Read a lesson to start')}</h2>
                <p className="card-detail">{t('Each lesson you open unlocks its flashcards here. Start with the first lesson below.')}</p>
              </>
            ) : (
              <>
                <h2 className="card-title">{t(reviewedToday ? 'Reviews done for now' : 'No cards due')}</h2>
                <p className="card-detail">
                  {reviewedToday ? t('You answered {cards} today.', { cards: plural(reviewedToday, 'card') }) + ' ' : ''}
                  {t(deck.freshWaiting > 0 ? 'New cards wait until tomorrow, so you never get overloaded.' : 'Read a new lesson to unlock more cards.')}
                </p>
              </>
            )}
            {s > 0 && <p className="streak">{t('{n}-day streak', { n: s })}</p>}
          </section>

          {plan && (
            <section className="card focus-card">
              <h2 className="card-title">{t('Your focus: {title}', { title: plan.title })}</h2>
              <ol className="focus-steps">
                {plan.steps.map((st) => (
                  <li key={st.text}>{st.to ? <Link to={st.to}>{st.text}</Link> : st.text}</li>
                ))}
              </ol>
              <FocusTimer />
              <button className="text-button" onClick={() => setFocus(undefined)}>{t('Clear focus')}</button>
            </section>
          )}
          {suggestion && (
            <section className="card focus-card">
              <h2 className="card-title">{t('Suggested focus: {title}', { title: suggestion.sub.title })}</h2>
              <p className="card-detail">{t('Working on one subject at a time is faster than jumping between them. This Semester 1 subject is the least studied.')}</p>
              <button className="pill-link" onClick={() => setFocus(suggestion.sub.id)}>{t('Make it my focus')}</button>
            </section>
          )}
        </div>

        <div className="today-side">
          {(forgotten > 0 || weak.length > 0) && (
            <section>
              <h2 className="section-title">{t('Weak spots')}</h2>
              {forgotten > 0 && (
                <div className="weak-card">
                  <div><strong>{t('{cards} you keep forgetting', { cards: plural(forgotten, 'card') })}</strong><small>{t('A few minutes now will fix them')}</small></div>
                  <Link to="/review?weak=1" className="pill-link">{t('Practise')}</Link>
                </div>
              )}
              {weak.length > 0 && (
                <ul className="topic-rows">
                  {weak.map((w) => (
                    <li key={w.id}>
                      <Link to={`/topic/${w.id}`} className="topic-row">
                        <span className="topic-row-title">{content.topics[w.id].title}</span>
                        <span className="topic-row-time">{w.lowQuiz ? t('low quiz score') : t('forgot {n} cards', { n: w.slips })}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          )}

          {soon.length > 0 && (
            <section>
              <h2 className="section-title">{t('Coming up')}</h2>
              <ul className="today-subjects">
                {soon.map(({ sub, unread, todo: n, read, examDate }) => {
                  const nextTopic = unread[0] ? content.topics[unread[0]] : undefined;
                  return (
                    <li key={sub.id} className="today-subject" style={{ '--spine': kindOf(sub.kind).color } as CSSProperties}>
                      <div className="today-subject-head">
                        <Link to={`/subject/${sub.id}`} className="today-subject-title">{sub.title}</Link>
                        <span className="today-subject-count" aria-label={t('{read} of {total} lessons read', { read, total: sub.topics.length })}>{read}/{sub.topics.length}</span>
                      </div>
                      <div className="meter" aria-hidden="true">
                        <span style={{ width: `${(read / Math.max(1, sub.topics.length)) * 100}%` }} />
                      </div>
                      <p className="today-subject-stats">{pace(t, unread.length, daysUntil(examDate!))}</p>
                      {(nextTopic || n > 0) && (
                        <div className="today-subject-actions">
                          {nextTopic && (
                            <Link to={`/topic/${nextTopic.id}`} className="today-subject-next">
                              {t(read === 0 ? 'Start' : 'Next')}: {nextTopic.title}
                            </Link>
                          )}
                          {n > 0 && <Link to={`/review?subject=${sub.id}`} className="pill-link">{t('Review')} {n}</Link>}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
              <Link to="/courses" className="more-link">{t('All courses')}</Link>
            </section>
          )}

          {studied && <ActivityGrid progress={p} />}
        </div>
      </div>
    </main>
  );
}
