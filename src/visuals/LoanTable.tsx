import { useState } from 'react';
import { useT } from '../core/i18n';

/** Change the loan and watch interest shrink while amortisation grows. */
export function LoanTable() {
  const t = useT();
  const [v0, setV0] = useState(50000);
  const [rate, setRate] = useState(10);
  const [n, setN] = useState(5);

  const i = rate / 100;
  const a = (v0 * i) / (1 - Math.pow(1 + i, -n));
  const rows: { y: number; crdp: number; int: number; am: number; crfp: number }[] = [];
  let c = v0;
  for (let y = 1; y <= n; y++) {
    const int = c * i;
    const am = a - int;
    rows.push({ y, crdp: c, int, am, crfp: Math.max(0, c - am) });
    c -= am;
  }
  const fmt = (x: number) => x.toLocaleString(t.locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const maxBar = a;

  return (
    <div className="visual">
      <div className="visual-controls">
        <label className="visual-label">{t('Loan V0 =')} <strong>{v0}</strong>
          <input type="range" min={10000} max={100000} step={5000} value={v0} onChange={(e) => setV0(Number(e.target.value))} /></label>
        <label className="visual-label">{t('Rate i =')} <strong>{rate}%</strong>
          <input type="range" min={1} max={20} value={rate} onChange={(e) => setRate(Number(e.target.value))} /></label>
        <label className="visual-label">{t('Years n =')} <strong>{n}</strong>
          <input type="range" min={2} max={10} value={n} onChange={(e) => setN(Number(e.target.value))} /></label>
      </div>
      <p className="visual-label">{t('Annuity a =')} <strong>{fmt(a)}</strong>. {t('Total interest =')} <strong>{fmt(a * n - v0)}</strong></p>
      <div style={{ overflowX: 'auto' }}>
      <table className="sql-table">
        <thead><tr><th>{t('Year')}</th><th>CRDP</th><th>{t('Interest')}</th><th>{t('Amortisation')}</th><th>CRFP</th><th>{t('Split of the annuity')}</th></tr></thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.y}>
              <td>{r.y}</td><td>{fmt(r.crdp)}</td><td>{fmt(r.int)}</td><td>{fmt(r.am)}</td><td>{fmt(r.crfp)}</td>
              <td style={{ minWidth: 90 }}>
                <div style={{ display: 'flex', height: 10 }}>
                  <div style={{ width: `${(r.int / maxBar) * 100}%`, background: '#f97316' }} />
                  <div style={{ width: `${(r.am / maxBar) * 100}%`, background: '#2563eb' }} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
      <p className="visual-label">{t('Orange is interest, blue is amortisation. Interest shrinks and amortisation grows.')}</p>
    </div>
  );
}
