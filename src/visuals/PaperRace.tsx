import { useEffect, useRef, useState } from 'react';

const SIZES = [16, 100, 1000];

/** Two students search a pile for their exam paper: one checks every paper, one splits the pile in half. */
export function PaperRace() {
  const [n, setN] = useState(100);
  const [left, setLeft] = useState({ looks: 0, pile: 100 }); // one by one
  const [right, setRight] = useState({ looks: 0, pile: 100 }); // halving
  const [running, setRunning] = useState(false);
  const timers = useRef<number[]>([]);

  const stop = () => {
    timers.current.forEach(clearInterval);
    timers.current = [];
    setRunning(false);
  };
  const reset = (size = n) => {
    stop();
    setLeft({ looks: 0, pile: size });
    setRight({ looks: 0, pile: size });
  };
  useEffect(() => stop, []);

  const race = () => {
    reset();
    setRunning(true);
    // Each look takes the same time for both students.
    const tick = Math.max(4, Math.round(6000 / n));
    let a = 0;
    let b = n;
    let bLooks = 0;
    const t1 = window.setInterval(() => {
      a += 1;
      setLeft({ looks: a, pile: n - a });
      if (a >= n) clearInterval(t1);
    }, tick);
    const t2 = window.setInterval(() => {
      b = Math.max(1, Math.ceil(b / 2));
      bLooks += 1;
      setRight({ looks: bLooks, pile: b });
      if (b <= 1) clearInterval(t2);
    }, tick);
    timers.current = [t1, t2];
    window.setTimeout(() => setRunning(false), tick * n + 50);
  };

  const skip = () => {
    stop();
    setLeft({ looks: n, pile: 0 });
    setRight({ looks: Math.ceil(Math.log2(n)), pile: 1 });
  };

  const rightDone = right.pile <= 1 && right.looks > 0;
  const leftDone = left.looks >= n;

  return (
    <div className="visual race">
      <div className="visual-controls">
        <span>Papers in the pile:</span>
        {SIZES.map((s) => (
          <button key={s} type="button" className={s === n ? 'chip chip-on' : 'chip'}
            onClick={() => { setN(s); reset(s); }}>
            {s}
          </button>
        ))}
      </div>
      <div className="race-lanes">
        <Lane name="Yassine" method="checks every paper" pile={left.pile} total={n}
          looks={left.looks} done={leftDone} color="var(--spine-stack)" />
        <Lane name="Mariem" method="splits the pile in half" pile={right.pile} total={n}
          looks={right.looks} done={rightDone} color="var(--blue)" />
      </div>
      <div className="visual-controls">
        <button type="button" className="go" onClick={race} disabled={running}>
          {left.looks || right.looks ? 'Race again' : 'Start the race'}
        </button>
        {running && <button type="button" className="chip" onClick={skip}>Skip to the end</button>}
      </div>
      <p className="visual-note" aria-live="polite">
        {leftDone && rightDone
          ? `Same pile, ${n} papers: Yassine needed ${n} looks, Mariem only ${right.looks}.`
          : rightDone
            ? `Mariem found it in ${right.looks} looks. Yassine is still looking...`
            : 'Both start at the same time and each look takes the same time.'}
      </p>
    </div>
  );
}

function Lane(props: { name: string; method: string; pile: number; total: number; looks: number; done: boolean; color: string }) {
  const { name, method, pile, total, looks, done, color } = props;
  // Draw the pile as up to 12 sheets, scaled to how many papers are left.
  const sheets = done ? 1 : pile <= 0 ? 0 : Math.max(1, Math.round((pile / total) * 12));
  return (
    <div className="lane" style={{ ['--lane' as string]: color }}>
      <div className="lane-who">
        <Student done={done} />
        <span><strong>{name}</strong> {method}</span>
      </div>
      <div className="pile" aria-hidden="true">
        {Array.from({ length: sheets }, (_, i) => (
          <span key={i} className={done ? 'sheet sheet-found' : 'sheet'} style={{ bottom: i * 7, left: (i % 2) * 4 }} />
        ))}
      </div>
      <div className="lane-count">
        <span className="big">{looks}</span> looks
        {done && <span className="found">Found it!</span>}
      </div>
    </div>
  );
}

/** A simple drawn student in the lane's colour; raises both arms when the paper is found. */
function Student({ done }: { done: boolean }) {
  return (
    <svg className="avatar" viewBox="0 0 40 40" width="36" height="36" aria-hidden="true">
      <circle cx="20" cy="11" r="7" fill="var(--lane)" />
      <path d="M8 38c0-8 5-14 12-14s12 6 12 14z" fill="var(--lane)" />
      {done ? (
        <path d="M10 26 4 14M30 26l6-12" stroke="var(--lane)" strokeWidth="3.5" strokeLinecap="round" />
      ) : (
        <rect x="12" y="25" width="16" height="11" rx="1.5" fill="var(--surface)" stroke="var(--lane)" strokeWidth="2" />
      )}
    </svg>
  );
}
