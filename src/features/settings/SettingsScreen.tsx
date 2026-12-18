import { useRef, useState } from 'react';
import { Link, useParams } from 'react-router';
import { prefOptions, setPref, usePrefs, type Prefs } from '../../core/prefs';
import { config } from '../../core/config';
import { DateBadge } from '../../core/DateBadge';
import { useT } from '../../core/i18n';
import { content } from '../../core/content';
import { getProgress, importProgress, resetProgress, setExamDate, setNewPerDay, useProgress } from '../../core/progress';

export function SettingsScreen() {
  const p = useProgress();
  const file = useRef<HTMLInputElement>(null);
  const [note, setNote] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const { section } = useParams();
  const prefs = usePrefs();
  const t = useT();
  const offline = typeof navigator !== 'undefined' && 'serviceWorker' in navigator && !!navigator.serviceWorker.controller;

  const download = () => {
    const blob = new Blob([JSON.stringify(getProgress())], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `study-flow-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
    setNote(t('Backup saved to your downloads.'));
  };

  const restore = async (f?: File) => {
    if (!f) return;
    try {
      importProgress(JSON.parse(await f.text()));
      setNote(t('Backup restored.'));
    } catch (e) {
      setNote(e instanceof Error ? e.message : t('Could not read that file.'));
    }
    if (file.current) file.current.value = '';
  };

  const cardsDone = Object.keys(p.cards).length;
  return (
    <main className="page settings">
      {!section ? (
        <>
          <h1 className="page-title">{t('Settings')}</h1>
          <ul className="menu-list">
            {[
              ['look', 'Appearance', 'Language, theme, font, text size and reading comfort'],
              ['study', 'Flashcards', 'New cards per day'],
              ['exams', 'Exam dates', 'Countdown and reading pace'],
              ['data', 'Data and install', 'Backup, restore and install the app'],
            ].map(([id, title, sub]) => (
              <li key={id}>
                <Link to={`/settings/${id}`} className="menu-row">
                  <span className="menu-text"><strong>{t(title)}</strong><small>{t(sub)}</small></span>
                  <span className="menu-chevron" aria-hidden="true">›</span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <>
          <Link to="/settings" className="back">{t('Settings')}</Link>
          <h1 className="page-title">
            {t({ look: 'Appearance', study: 'Flashcards', exams: 'Exam dates', data: 'Data and install' }[section] ?? 'Settings')}
          </h1>
        </>
      )}
      {section === 'look' && (
        <>
      <h2 className="section-title">{t('Language')}</h2>
      <div className="seg">
        {prefOptions.lang.map((o) => (
          <button key={o.id} type="button" lang={o.id} className={prefs.lang === o.id ? 'chip chip-on' : 'chip'} onClick={() => setPref('lang', o.id)} aria-pressed={prefs.lang === o.id}>{o.label}</button>
        ))}
      </div>
      <p className="settings-help">{t('This changes the buttons, menus and lessons. Past exams stay in French as they were set.')}</p>
      <h2 className="section-title">{t('Theme')}</h2>
      <div className="pick-grid">
        {prefOptions.theme.map((o) => (
          <button key={o.id} type="button" className={prefs.theme === o.id ? 'pick pick-on' : 'pick'} onClick={() => setPref('theme', o.id)} aria-pressed={prefs.theme === o.id}>
            <span className="mini" style={{ background: o.paper, borderColor: o.accent }}>
              {'split' in o && <span className="mini-split" style={{ background: o.split }} />}
              {'notebook' in o && <><span className="mini-lines" /><span className="mini-margin" style={{ background: o.accent }} /></>}
              <i style={{ background: o.ink }} />
              <i style={{ background: o.ink, width: '55%' }} />
              <b style={{ background: o.accent }} />
            </span>
            <span className="pick-name">{t(o.label)}{'special' in o && <em> {t('special')}</em>}</span>
          </button>
        ))}
      </div>
      <h2 className="section-title">{t('Font')}</h2>
      <div className="pick-list">
        {prefOptions.font.map((o) => (
          <button key={o.id} type="button" className={prefs.font === o.id ? 'pick pick-row pick-on' : 'pick pick-row'} onClick={() => setPref('font', o.id)} aria-pressed={prefs.font === o.id}>
            <span className="font-aa" style={{ fontFamily: o.family }}>Aa</span>
            <span className="pick-text">
              <span className="pick-name" style={{ fontFamily: o.family }}>{t(o.label)}</span>
              <small>{t(o.note)}</small>
            </span>
          </button>
        ))}
      </div>
      <h2 className="section-title">{t('Text size')}</h2>
      <Choice name="size" />
      <h2 className="section-title">{t('Line spacing')}</h2>
      <Choice name="leading" />
      <h2 className="section-title">{t('Line length')}</h2>
      <Choice name="width" />
      <p className="settings-help">{t('Changes lessons on a computer or tablet. On a phone the text already fills the screen.')}</p>
      <h2 className="section-title">{t('Contrast')}</h2>
      <Choice name="contrast" />
      <p className="settings-help">{t('High makes grey text and lines stand out more, underlines links and makes bold words bolder.')}</p>
      <div className="preview">
        <h3>{t('Preview')}</h3>
        <p>{t('Binary search halves the list at every step, so 1 000 items need about 10 steps. Each step throws away the half that cannot hold the answer.')}</p>
        <small>{t('A grey note looks like this.')}</small>
      </div>
      <h2 className="section-title">{t('Motion')}</h2>
      <Choice name="motion" />
      <p className="settings-help">{t('Less motion turns off slides, fades and moving highlights in the app, even if your phone allows them.')}</p>
        </>
      )}
      {section === 'study' && (
        <>
      <h2 className="section-title">{t('New cards per day')}</h2>
      <div className="seg">
        {[5, 10, 20, 30].map((n) => (
          <button key={n} type="button" className={(p.settings.newPerDay ?? config.review.newPerDay) === n ? 'chip chip-on' : 'chip'} onClick={() => setNewPerDay(n)}>{n}</button>
        ))}
      </div>
      <p className="settings-help">{t('Fewer new cards keeps your daily reviews short. 10 to 20 works well for most people.')}</p>

        </>
      )}
      {section === 'exams' && (
        <>
      <p className="settings-help">{t('Set the day each exam starts. Today uses these for the countdown and your reading pace.')}</p>
      <ul className="setting-rows">
        {content.subjects.filter((s) => s.examDate || p.settings.examDates[s.id]).map((s) => (
          <li key={s.id} className="setting-row">
            <label htmlFor={`d-${s.id}`}><DateBadge iso={p.settings.examDates[s.id] ?? s.examDate} />{s.title}</label>
            <input id={`d-${s.id}`} type="date" value={p.settings.examDates[s.id] ?? s.examDate ?? ''}
              onChange={(e) => setExamDate(s.id, e.target.value)} />
          </li>
        ))}
      </ul>
      {content.subjects.some((s) => !s.comingSoon && !s.examDate && !p.settings.examDates[s.id]) && (
        <details className="settings-fold">
          <summary>{t('Add a date for other subjects')}</summary>
          <ul className="setting-rows">
            {content.subjects.filter((s) => !s.comingSoon && !s.examDate && !p.settings.examDates[s.id]).map((s) => (
          <li key={s.id} className="setting-row">
            <label htmlFor={`d-${s.id}`}><DateBadge iso={p.settings.examDates[s.id] ?? s.examDate} />{s.title}</label>
            <input id={`d-${s.id}`} type="date" value={p.settings.examDates[s.id] ?? s.examDate ?? ''}
              onChange={(e) => setExamDate(s.id, e.target.value)} />
          </li>
            ))}
          </ul>
        </details>
      )}

        </>
      )}
      {section === 'data' && (
        <>
      <h2 className="section-title">{t('Your data')}</h2>
      <p className="settings-help">
        {t('Your progress ({cards} cards learned, {lessons} lessons opened) is saved on this device only. Back it up before clearing your browser, or to move to another device.', { cards: cardsDone, lessons: Object.keys(p.opened).length })}
      </p>
      <div className="action-cards">
        <button type="button" className="action-card" onClick={download}>
          <span className="action-icon" aria-hidden="true">↓</span>
          <span className="menu-text"><strong>{t('Download backup')}</strong><small>{t('Save your progress as a file')}</small></span>
        </button>
        <button type="button" className="action-card" onClick={() => file.current?.click()}>
          <span className="action-icon" aria-hidden="true">↑</span>
          <span className="menu-text"><strong>{t('Restore from backup')}</strong><small>{t('Load a file you saved before')}</small></span>
        </button>
        <input ref={file} type="file" accept="application/json,.json" hidden onChange={(e) => restore(e.target.files?.[0])} />
      </div>
      {note && <p className="settings-note" role="status">{note}</p>}

      <h2 className="section-title">{t('Start over')}</h2>
      {!confirmReset ? (
        <button type="button" className="pill-link pill-danger" onClick={() => setConfirmReset(true)}>{t('Erase all my progress')}</button>
      ) : (
        <div className="settings-actions">
          <span>{t('This cannot be undone.')}</span>
          <button type="button" className="pill-link pill-danger" onClick={() => { resetProgress(); setConfirmReset(false); setNote(t('Progress erased.')); }}>{t('Yes, erase everything')}</button>
          <button type="button" className="pill-link" onClick={() => setConfirmReset(false)}>{t('Cancel')}</button>
        </div>
      )}

      <h2 className="section-title">{t('Install')}</h2>
      <ol className="steps-list">
        <li><strong>{t('Phone')}</strong><span>{t('Open the browser menu, then choose "Add to home screen".')}</span></li>
        <li><strong>PC</strong><span>{t('Click the install icon in the address bar of Chrome or Edge.')}</span></li>
        <li><strong>{t('Offline')}</strong><span>{t('Once installed, the app works without internet.')}</span></li>
      </ol>
      <h2 className="section-title">{t('This version')}</h2>
      <p className="settings-help">
        {t('Built on {date}.', { date: __BUILD_DATE__ })} {offline ? t('Ready to use offline.') : t('Offline mode is not ready yet. Open the app once with internet and wait a moment.')}
        {' '}{t('New versions show an "Update now" banner at the top.')}
      </p>
        </>
      )}
    </main>
  );
}

type ChoiceKey = 'size' | 'leading' | 'width' | 'contrast' | 'motion';

/** One row of chips for a look-and-feel choice that has a few named options. */
function Choice({ name }: { name: ChoiceKey }) {
  const prefs = usePrefs();
  const t = useT();
  return (
    <div className="seg">
      {prefOptions[name].map((o) => (
        <button key={o.id} type="button" className={prefs[name] === o.id ? 'chip chip-on' : 'chip'}
          onClick={() => setPref(name, o.id as Prefs[typeof name])} aria-pressed={prefs[name] === o.id}>{t(o.label)}</button>
      ))}
    </div>
  );
}
