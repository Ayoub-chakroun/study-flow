import { useState } from 'react';

/**
 * Flip n coins, count the heads, drop the count into its column.
 * After many rounds the columns take the shape of the binomial law B(n, p),
 * and the running average settles near n·p.
 */
export function CoinStack() {
  const [n, setN] = useState(10);
  const [p, setP] = useState(0.5);
  const [last, setLast] = useState<boolean[]>([]);
  const [counts, setCounts] = useState<number[]>(() => Array(11).fill(0));

  const rounds = counts.reduce((a, b) => a + b, 0);
  const average = rounds ? counts.reduce((s, c, k) => s + c * k, 0) / rounds : 0;
  const tallest = Math.max(1, ...counts);

  const reset = (nextN: number, nextP: number) => {
    setN(nextN);
    setP(nextP);
    setLast([]);
    setCounts(Array(nextN + 1).fill(0));
  };

  const flip = (times: number) => {
    const next = [...counts];
    let coins: boolean[] = [];
    for (let t = 0; t < times; t++) {
      coins = Array.from({ length: n }, () => Math.random() < p);
      next[coins.filter(Boolean).length]++;
    }
    setLast(coins);
    setCounts(next);
  };

  return (
    <div className="visual">
      <div className="visual-controls">
        <label htmlFor="cs-n">Coins (n):</label>
        <input id="cs-n" type="range" min={1} max={20} value={n} onChange={(e) => reset(Number(e.target.value), p)} />
        <strong className="big">{n}</strong>
      </div>
      <div className="visual-controls">
        <span>Chance of heads (p):</span>
        {[0.5, 0.3, 0.1].map((v) => (
          <button key={v} type="button" className={v === p ? 'chip chip-on' : 'chip'} onClick={() => reset(n, v)}>{v}</button>
        ))}
      </div>

      <p className="visual-label">Last flip: {last.length ? `${last.filter(Boolean).length} heads` : 'not yet'}</p>
      <div className="coins" aria-hidden="true">
        {(last.length ? last : Array(n).fill(false)).map((h, i) => (
          <span key={i} className={h ? 'coin coin-heads' : 'coin'}>{h ? 'H' : 'T'}</span>
        ))}
      </div>

      <div className="visual-controls">
        <button type="button" className="go" onClick={() => flip(1)}>Flip once</button>
        <button type="button" className="go" onClick={() => flip(100)}>Flip 100 times</button>
      </div>

      <p className="visual-label">How often each number of heads came up</p>
      <div className="columns" style={{ ['--cols' as string]: n + 1 }}>
        {counts.map((c, k) => (
          <div key={k} className="column">
            <span className="column-bar" style={{ height: `${(100 * c) / tallest}%` }} />
            <span className="column-label">{k}</span>
          </div>
        ))}
      </div>

      <p className="visual-result">
        {rounds === 0
          ? 'Press a button to flip.'
          : `${rounds} rounds. Average heads: ${average.toFixed(2)}. Theory says n × p = ${(n * p).toFixed(1)}.`}
      </p>
    </div>
  );
}
