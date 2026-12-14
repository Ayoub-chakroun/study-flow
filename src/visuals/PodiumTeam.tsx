import { useMemo, useState } from 'react';
import { useT } from '../core/i18n';

const NAMES = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];

const fact = (k: number): number => (k <= 1 ? 1 : k * fact(k - 1));

/** Every order of the items in a list (fine for up to 4 items: 24 orders). */
function orders(items: string[]): string[][] {
  if (items.length <= 1) return [items];
  return items.flatMap((x, i) => orders([...items.slice(0, i), ...items.slice(i + 1)]).map((rest) => [x, ...rest]));
}

function randomTeam(n: number, p: number): string[] {
  const pool = NAMES.slice(0, n);
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, p).sort();
}

/**
 * n friends, p spots.
 * A podium cares about order (gold, silver, bronze). A team does not.
 * The scene shows that one team can stand on the podium in p! ways,
 * so teams = podiums ÷ p!.
 */
export function PodiumTeam() {
  const t = useT();
  const [n, setN] = useState(5);
  const [p, setP] = useState(3);
  const [team, setTeam] = useState<string[]>(['A', 'B', 'C']);

  const choices = Array.from({ length: p }, (_, k) => n - k);
  const podiums = choices.reduce((a, b) => a * b, 1);
  const pf = fact(p);
  const teams = podiums / pf;
  const teamOrders = useMemo(() => (team.length <= 4 ? orders(team) : []), [team]);

  const update = (nextN: number, nextP: number) => {
    const safeP = Math.min(nextP, nextN);
    setN(nextN);
    setP(safeP);
    setTeam(NAMES.slice(0, safeP));
  };

  return (
    <div className="visual">
      <div className="visual-controls">
        <label htmlFor="pt-n">{t('Friends (n):')}</label>
        <input id="pt-n" type="range" min={2} max={7} value={n} onChange={(e) => update(Number(e.target.value), p)} />
        <strong className="big">{n}</strong>
      </div>
      <div className="visual-controls">
        <label htmlFor="pt-p">{t('Spots (p):')}</label>
        <input id="pt-p" type="range" min={1} max={Math.min(4, n)} value={p} onChange={(e) => update(n, Number(e.target.value))} />
        <strong className="big">{p}</strong>
      </div>

      <div className="people" aria-label={t('The friends')}>
        {NAMES.slice(0, n).map((name) => (
          <span key={name} className={team.includes(name) ? 'person person-on' : 'person'}>{name}</span>
        ))}
      </div>

      <p className="visual-label">{t('Podium: order matters')}</p>
      <div className="slots">
        {choices.map((c, k) => (
          <span key={k} className="slot">
            <span className="slot-place">{t('Place {n}', { n: k + 1 })}</span>
            <strong>{c}</strong>
            <span className="slot-note">{t('choices')}</span>
          </span>
        ))}
      </div>
      <p className="visual-note">
        {choices.join(' × ')} = <strong>{podiums}</strong> {t('different podiums')}
      </p>

      <p className="visual-label">{t('Team: order does not matter')}</p>
      <p className="visual-note">
        {t('The team {team} can stand on the podium in', { team: `{${team.join(', ')}}` })} {p}! = <strong>{pf}</strong> {t('ways:')}
      </p>
      <div className="orders">
        {teamOrders.map((o) => <span key={o.join('')} className="order">{o.join('')}</span>)}
      </div>
      <div className="visual-controls">
        <button type="button" className="go" onClick={() => setTeam(randomTeam(n, p))}>{t('Pick another team')}</button>
      </div>

      <p className="visual-result">
        {t('Every team is counted {pf} times in the podiums, so teams = {podiums} ÷ {pf} = {teams}', { pf, podiums, teams })}
      </p>
    </div>
  );
}
