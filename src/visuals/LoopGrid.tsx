import { useEffect, useState } from 'react';

/** Shows why a loop inside a loop costs n × n: dots light up one step at a time. */
export function LoopGrid() {
  const [n, setN] = useState(4);
  const [step, setStep] = useState(0);
  const total = n * n;

  useEffect(() => {
    if (step === 0 || step >= total) return;
    const t = window.setTimeout(() => setStep((s) => s + 1), Math.max(30, 1200 / total));
    return () => clearTimeout(t);
  }, [step, total]);

  const play = () => setStep(1);
  const i = Math.min(Math.floor(Math.max(step - 1, 0) / n), n - 1);
  const j = Math.max(step - 1, 0) % n;

  return (
    <div className="visual">
      <div className="visual-controls">
        <label htmlFor="loop-n">n =</label>
        <input id="loop-n" type="range" min={1} max={10} value={n}
          onChange={(e) => { setN(Number(e.target.value)); setStep(0); }} />
        <strong className="big">{n}</strong>
      </div>
      <div className="loop-compare">
        <div>
          <p className="visual-label">One loop</p>
          <div className="dots" style={{ gridTemplateColumns: `repeat(${n}, 1fr)`, ['--n' as string]: n }}>
            {Array.from({ length: n }, (_, k) => <span key={k} className="dot dot-on" />)}
          </div>
          <p className="visual-note"><strong>{n}</strong> steps</p>
        </div>
        <div>
          <p className="visual-label">Loop inside a loop</p>
          <div className="dots" style={{ gridTemplateColumns: `repeat(${n}, 1fr)`, ['--n' as string]: n }}>
            {Array.from({ length: total }, (_, k) => (
              <span key={k} className={k < step ? 'dot dot-on' : 'dot'} />
            ))}
          </div>
          <p className="visual-note"><strong>{step || total}</strong> steps{step > 0 && step < total ? ` (i = ${i}, j = ${j})` : ''}</p>
        </div>
      </div>
      <div className="visual-controls">
        <button type="button" className="go" onClick={play}>Watch it run</button>
      </div>
      <p className="visual-note">Make n bigger: one loop grows a little, the grid grows a lot.</p>
    </div>
  );
}
