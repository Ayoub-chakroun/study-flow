import { useState } from 'react';
import { useT } from '../core/i18n';

function parse(ip: string): number[] | null {
  const p = ip.split('.').map((x) => Number(x));
  if (p.length !== 4 || p.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) return null;
  return p;
}
const toInt = (p: number[]) => ((p[0] << 24) | (p[1] << 16) | (p[2] << 8) | p[3]) >>> 0;
const toIp = (n: number) => [n >>> 24, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join('.');

/** Type an address, move the mask, see network bits, host bits and the key addresses. */
export function SubnetCalc() {
  const t = useT();
  const [ip, setIp] = useState('192.168.1.100');
  const [len, setLen] = useState(26);
  const p = parse(ip);
  const bits = p ? toInt(p).toString(2).padStart(32, '0') : '';
  const mask = len === 0 ? 0 : (0xffffffff << (32 - len)) >>> 0;
  const net = p ? (toInt(p) & mask) >>> 0 : 0;
  const bc = (net | (~mask >>> 0)) >>> 0;
  const hostBits = 32 - len;
  const usable = hostBits >= 2 ? 2 ** hostBits - 2 : 0;
  return (
    <div className="visual">
      <p className="visual-label">{t('Address:')}</p>
      <div className="visual-controls">
        <input value={ip} onChange={(e) => setIp(e.target.value.trim())} aria-label={t('IPv4 address')} style={{ fontFamily: 'monospace', maxWidth: '11em' }} />
      </div>
      <p className="visual-label">{t('Prefix length:')} <strong>/{len}</strong> ({toIp(mask)})</p>
      <div className="visual-controls">
        <input type="range" min={8} max={30} value={len} onChange={(e) => setLen(Number(e.target.value))} aria-label={t('Prefix length')} style={{ width: '100%' }} />
      </div>
      {!p ? (
        <p className="visual-label">{t('Type a valid address such as 192.168.1.100.')}</p>
      ) : (
        <>
          <pre className="sql-line" style={{ overflowX: 'auto' }}>
            <code>
              {[0, 1, 2, 3].map((o) => (
                <span key={o}>
                  {bits
                    .slice(o * 8, o * 8 + 8)
                    .split('')
                    .map((b, k) => {
                      const idx = o * 8 + k;
                      return (
                        <span key={k} style={{ color: idx < len ? '#1d6fd6' : '#c2410c', fontWeight: 700 }}>{b}</span>
                      );
                    })}
                  {o < 3 ? '.' : ''}
                </span>
              ))}
            </code>
          </pre>
          <p className="visual-label"><span style={{ color: '#1d6fd6', fontWeight: 700 }}>{t('Blue')}</span> = {t('network bits ({n}).', { n: len })} <span style={{ color: '#c2410c', fontWeight: 700 }}>{t('Orange')}</span> = {t('host bits ({n}).', { n: hostBits })}</p>
          <table className="sql-table">
            <tbody>
              <tr><td>{t('Network address')}</td><td>{toIp(net)}</td></tr>
              <tr><td>{t('Broadcast address')}</td><td>{toIp(bc)}</td></tr>
              <tr><td>{t('First host')}</td><td>{usable ? toIp(net + 1) : '-'}</td></tr>
              <tr><td>{t('Last host')}</td><td>{usable ? toIp(bc - 1) : '-'}</td></tr>
              <tr><td>{t('Usable hosts')}</td><td>2^{hostBits} - 2 = {usable}</td></tr>
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}
