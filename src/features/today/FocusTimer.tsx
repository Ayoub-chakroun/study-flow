import { useEffect, useState } from 'react';
import { useT } from '../../core/i18n';

const WORK = 25 * 60;
const BREAK = 5 * 60;
const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

/** A 25 minute study timer followed by a 5 minute break. It runs only while this page is open. */
export function FocusTimer() {
  const t = useT();
  const [mode, setMode] = useState<'work' | 'break'>('work');
  const [endAt, setEndAt] = useState<number>();
  const [left, setLeft] = useState(WORK);

  useEffect(() => {
    if (!endAt) return;
    const id = setInterval(() => {
      const l = Math.round((endAt - Date.now()) / 1000);
      if (l > 0) { setLeft(l); return; }
      clearInterval(id);
      const next = mode === 'work' ? 'break' : 'work';
      setMode(next);
      setLeft(next === 'work' ? WORK : BREAK);
      setEndAt(undefined);
      navigator.vibrate?.(200);
    }, 500);
    return () => clearInterval(id);
  }, [endAt, mode]);

  return (
    <div className="timer" role="timer" aria-label={t('Study timer')}>
      <span className="timer-time">{clock(left)}</span>
      <span className="timer-mode">{t(mode === 'work' ? 'Study' : 'Break')}</span>
      {endAt ? (
        <button type="button" className="pill-link" onClick={() => { setEndAt(undefined); setLeft(mode === 'work' ? WORK : BREAK); }}>{t('Stop')}</button>
      ) : (
        <button type="button" className="pill-link" onClick={() => setEndAt(Date.now() + left * 1000)}>{t(mode === 'work' ? 'Start 25 min' : 'Start break')}</button>
      )}
    </div>
  );
}
