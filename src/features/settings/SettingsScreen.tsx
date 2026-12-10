import { useRef, useState } from 'react';
import { prefOptions, setPref, usePrefs } from '../../core/prefs';
import { config } from '../../core/config';
import { content } from '../../core/content';
import { getProgress, importProgress, resetProgress, setExamDate, setNewPerDay, useProgress } from '../../core/progress';

export function SettingsScreen() {
  const p = useProgress();
  const file = useRef<HTMLInputElement>(null);
  const [note, setNote] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const [tab, setTab] = useState('look');
  const prefs = usePrefs();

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
      <h1 className="page-title">Settings</h1>
      <div className="chips tabs" role="tablist">
        {[['look', 'Appearance'], ['study', 'Study'], ['data', 'Data and install']].map(([id, label]) => (
          <button key={id} role="tab" aria-selected={tab === id} className={tab === id ? 'chip chip-on' : 'chip'} onClick={() => setTab(id)}>{label}</button>
        ))}
      </div>
      {tab === 'look' && (
        <>
      <h2 className="section-title">Theme</h2>
      <div className="seg">
        {prefOptions.theme.map((o) => (
          <button key={o.id} type="button" className={prefs.theme === o.id ? 'chip chip-on' : 'chip'} onClick={() => setPref('theme', o.id)}>{o.label}</button>
        ))}
      </div>
      <h2 className="section-title">Font</h2>
      <div className="seg">
        {prefOptions.font.map((o) => (
          <button key={o.id} type="button" className={prefs.font === o.id ? 'chip chip-on' : 'chip'} onClick={() => setPref('font', o.id)}>{o.label}</button>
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
      {tab === 'study' && (
        <>
      <h2 className="section-title">Flashcards</h2>
      <div className="setting-row">
        <label htmlFor="newpd">New cards per day</label>
        <input id="newpd" type="number" min={0} max={200} value={p.settings.newPerDay ?? config.review.newPerDay}
          onChange={(e) => setNewPerDay(e.target.value === '' ? undefined : Math.max(0, Number(e.target.value)))} />
      </div>
      <p className="settings-help">A lower number keeps your daily reviews short. Around 10 to 20 works well.</p>

      <h2 className="section-title">Exam dates</h2>
      <p className="settings-help">Set the day each exam starts. Today uses these for the countdown and your reading pace.</p>
      <ul className="setting-rows">
        {content.subjects.filter((s) => s.examDate || p.settings.examDates[s.id]).map((s) => (
          <li key={s.id} className="setting-row">
            <label htmlFor={`d-${s.id}`}>{s.title}</label>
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
            <label htmlFor={`d-${s.id}`}>{s.title}</label>
            <input id={`d-${s.id}`} type="date" value={p.settings.examDates[s.id] ?? s.examDate ?? ''}
              onChange={(e) => setExamDate(s.id, e.target.value)} />
          </li>
            ))}
          </ul>
        </details>
      )}

        </>
      )}
      {tab === 'data' && (
        <>
      <h2 className="section-title">Your data</h2>
      <p className="settings-help">
        Your progress ({cardsDone} cards learned, {Object.keys(p.opened).length} lessons opened) is saved on this device only.
        Back it up before clearing your browser, or to move to another device.
      </p>
      <div className="settings-actions">
        <button type="button" className="pill-link" onClick={download}>Download backup</button>
        <button type="button" className="pill-link" onClick={() => file.current?.click()}>Restore from backup</button>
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
      <p className="settings-help">
        On a PC, use the install icon in the address bar of Chrome or Edge. On Android, open the browser menu and choose
        "Add to home screen". Once installed it works without internet.
      </p>
        </>
      )}
    </main>
  );
}
