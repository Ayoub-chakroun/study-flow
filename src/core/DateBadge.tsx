import { useT } from './i18n';

/** A small calendar tile: day number over month. */
export function DateBadge({ iso }: { iso?: string }) {
  const t = useT();
  const d = iso ? new Date(iso + 'T00:00:00') : null;
  return (
    <span className="date-badge" aria-hidden="true">
      <b>{d ? d.getDate() : '–'}</b>
      <small>{d ? d.toLocaleString(t.locale, { month: 'short' }) : t('no date')}</small>
    </span>
  );
}

