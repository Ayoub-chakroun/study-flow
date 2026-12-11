import { useRef, useState } from 'react';
import { Link, useParams } from 'react-router';
import { prefOptions, setPref, usePrefs } from '../../core/prefs';
import { config } from '../../core/config';
import { content } from '../../core/content';
import { getProgress, importProgress, resetProgress, setExamDate, setNewPerDay, useProgress } from '../../core/progress';

function DateBadge({ iso }: { iso?: string }) {
  const d = iso ? new Date(iso + 'T00:00:00') : null;
  return (
    <span className="date-badge" aria-hidden="true">
      <b>{d ? d.getDate() : '–'}</b>
      <small>{d ? d.toLocaleString('en', { month: 'short' }) : 'no date'}</small>
    </span>
  );
}

export function SettingsScreen() {
  const p = useProgress();
  const file = useRef<HTMLInputElement>(null);
  const [note, setNote] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const { section } = useParams();
  const prefs = usePrefs();
  const offline = typeof navigator !== 'undefined' && 'serviceWorker' in navigator && !!navigator.serviceWorker.controller;

  const download = () => {
    const blob = new Blob([JSON.stringify(getProgress())], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `study-flow-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
    setNote('Backup saved to your downloads.');
  };

  const restore = async (f?: File) => {
    if (!f) return;
    try {
      importProgress(JSON.parse(await f.text()));
      setNote('Backup restored.');
    } catch (e) {
      setNote(e instanceof Error ? e.message : 'Could not read that file.');
    }
    if (file.current) file.current.value = '';
  };

  const cardsDone = Object.keys(p.cards).length;
  return (
    <main className="page settings">
      {!section ? (
        <>
          <h1 className="page-title">Settings</h1>
          <ul className="menu-list">
            {[
              ['look', 'Appearance', 'Theme, font and text size'],
              ['study', 'Flashcards', 'New cards per day'],
              ['exams', 'Exam dates', 'Countdown and reading pace'],
              ['data', 'Data and install', 'Backup, restore and install the app'],
            ].map(([id, title, sub]) => (
              <li key={id}>
                <Link to={`/settings/${id}`} className="menu-row">
                  <span className="menu-text"><strong>{title}</strong><small>{sub}</small></span>
                  <span className="menu-chevron" aria-hidden="true">›</span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <>
          <Link to="/settings" className="back">Settings</Link>
          <h1 className="page-title">
            {{ look: 'Appearance', study: 'Flashcards', exams: 'Exam dates', data: 'Data and install' }[section] ?? 'Settings'}
          </h1>
        </>
      )}
      {section === 'look' && (
        <>
      <h2 className="section-title">Theme</h2>
      <div className="pick-grid">
        {prefOptions.theme.map((o) => (
          <button key={o.id} type="button" className={prefs.theme === o.id ? 'pick pick-on' : 'pick'} onClick={() => setPref('theme', o.id)} aria-pressed={prefs.theme === o.id}>
            <span className="mini" style={{ background: o.paper, borderColor: o.accent }}>
              {'split' in o && <span className="mini-split" style={{ background: o.split }} />}
              <i style={{ background: o.ink }} />
              <i style={{ background: o.ink, width: '55%' }} />
              <b style={{ background: o.accent }} />
            </span>
            <span className="pick-name">{o.label}{'special' in o && <em> special</em>}</span>
          </button>
        ))}
      </div>
      <h2 className="section-title">Font</h2>
      <div className="pick-list">
        {prefOptions.font.map((o) => (
          <button key={o.id} type="button" className={prefs.font === o.id ? 'pick pick-row pick-on' : 'pick pick-row'} onClick={() => setPref('font', o.id)} aria-pressed={prefs.font === o.id}>
            <span className="font-aa" style={{ fontFamily: o.family }}>Aa</span>
            <span className="pick-text">
              <span className="pick-name" style={{ fontFamily: o.family }}>{o.label}</span>
              <small>{o.note}</small>
            </span>
          </button>
        ))}
      </div>
      <h2 className="section-title">Text size</h2>
      <div className="seg">
        {prefOptions.size.map((o) => (
          <button key={o.id} type="button" className={prefs.size === o.id ? 'chip chip-on' : 'chip'} onClick={() => setPref('size', o.id)}>{o.label}</button>
        ))}
      </div>
      <div className="preview">
        <h3>Preview</h3>
        <p>Binary search halves the list at every step, so 1 000 items need about 10 steps.</p>
      </div>
        </>
      )}
      {section === 'study' && (
        <>
      <h2 className="section-title">New cards per day</h2>
      <div className="seg">
        {[5, 10, 20, 30].map((n) => (
          <button key={n} type="button" className={(p.settings.newPerDay ?? config.review.newPerDay) === n ? 'chip chip-on' : 'chip'} onClick={() => setNewPerDay(n)}>{n}</button>
        ))}
      </div>
      <p className="settings-help">Fewer new cards keeps your daily reviews short. 10 to 20 works well for most people.</p>

        </>
      )}
      {section === 'exams' && (
        <>
      <p className="settings-help">Set the day each exam starts. Today uses these for the countdown and your reading pace.</p>
      <ul className="setting-rows">
        {content.subjects.filter((s) => s.examDate || p.settings.examDates[s.id]).map((s) => (
          <li key={s.id} className="setting-row">
            <label htmlFor={`d-${s.id}`}><DateBadge iso={p.settings.examDates[s.id] ?? s.examDate} />{s.title}</label>
            <input id={`d-${s.id}`} type="date" value={p.settings.examDates[s.id] ?? s.examDate ?? ''}
              onChange={(e) => setExamDate(s.id, e.target.value)} />
          </li>
        ))}
      </ul>
      {content.subjects.some((s) => !s.examDate && !p.settings.examDates[s.id]) && (
        <details className="settings-fold">
          <summary>Add a date for other subjects</summary>
          <ul className="setting-rows">
            {content.subjects.filter((s) => !s.examDate && !p.settings.examDates[s.id]).map((s) => (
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
      <h2 className="section-title">Your data</h2>
      <p className="settings-help">
        Your progress ({cardsDone} cards learned, {Object.keys(p.opened).length} lessons opened) is saved on this device only.
        Back it up before clearing your browser, or to move to another device.
      </p>
      <div className="action-cards">
        <button type="button" className="action-card" onClick={download}>
          <span className="action-icon" aria-hidden="true">↓</span>
          <span className="menu-text"><strong>Download backup</strong><small>Save your progress as a file</small></span>
        </button>
        <button type="button" className="action-card" onClick={() => file.current?.click()}>
          <span className="action-icon" aria-hidden="true">↑</span>
          <span className="menu-text"><strong>Restore from backup</strong><small>Load a file you saved before</small></span>
        </button>
        <input ref={file} type="file" accept="application/json,.json" hidden onChange={(e) => restore(e.target.files?.[0])} />
      </div>
      {note && <p className="settings-note" role="status">{note}</p>}

      <h2 className="section-title">Start over</h2>
      {!confirmReset ? (
        <button type="button" className="pill-link pill-danger" onClick={() => setConfirmReset(true)}>Erase all my progress</button>
      ) : (
        <div className="settings-actions">
          <span>This cannot be undone.</span>
          <button type="button" className="pill-link pill-danger" onClick={() => { resetProgress(); setConfirmReset(false); setNote('Progress erased.'); }}>Yes, erase everything</button>
          <button type="button" className="pill-link" onClick={() => setConfirmReset(false)}>Cancel</button>
        </div>
      )}

      <h2 className="section-title">Install</h2>
      <ol className="steps-list">
        <li><strong>Phone</strong><span>Open the browser menu, then choose "Add to home screen".</span></li>
        <li><strong>PC</strong><span>Click the install icon in the address bar of Chrome or Edge.</span></li>
        <li><strong>Offline</strong><span>Once installed, the app works without internet.</span></li>
      </ol>
      <h2 className="section-title">This version</h2>
      <p className="settings-help">
        Built on {__BUILD_DATE__}. {offline ? 'Ready to use offline.' : 'Offline mode is not ready yet. Open the app once with internet and wait a moment.'}
        {' '}New versions show an "Update now" banner at the top.
      </p>
        </>
      )}
    </main>
  );
}
