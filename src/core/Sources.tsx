import type { Meta } from '../types';
import { useT } from './i18n';

export type SourceLink = { title: string; url?: string; note?: string };

/**
 * Reads `sources:` from a file header. Each entry is either a plain title
 * or { title, url, note }. Anything else is ignored, so a typo never breaks a page.
 */
export function readSources(meta: Meta): SourceLink[] {
  const raw = meta.sources;
  if (!Array.isArray(raw)) return [];
  return raw.flatMap((s): SourceLink[] => {
    if (typeof s === 'string') return [{ title: s }];
    if (s && typeof s === 'object' && typeof (s as SourceLink).title === 'string') {
      const { title, url, note } = s as SourceLink;
      return [{ title, url: typeof url === 'string' ? url : undefined, note: typeof note === 'string' ? note : undefined }];
    }
    return [];
  });
}

/**
 * A "Sources" button that opens the list of class files a page was written from.
 * `quiet` draws it as a small text link, for the foot of a lesson.
 */
export function Sources({ meta, quiet = false }: { meta: Meta; quiet?: boolean }) {
  const t = useT();
  const list = readSources(meta);
  if (list.length === 0) return null;
  if (quiet)
    return (
      <details className="sources sources-quiet">
        <summary className="text-button">{t('Sources')} ({list.length})</summary>
        <SourcesPanel list={list} />
      </details>
    );
  return (
    <details className="sources">
      <summary className="sources-button">
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" /><path d="M14 3v6h6" />
        </svg>
        {t('Sources')} <span className="sources-count">{list.length}</span>
      </summary>
      <SourcesPanel list={list} />
    </details>
  );
}

function SourcesPanel({ list }: { list: SourceLink[] }) {
  const t = useT();
  return (
    <div className="sources-panel">
      <p className="sources-note">{t('Written from these class files. Open one to check a detail against the original.')}</p>
      <ul>
        {list.map((s) => (
          <li key={s.title + (s.url ?? '')}>
            {s.url ? <a href={s.url} target="_blank" rel="noreferrer">{s.title} <span aria-hidden="true">↗</span></a> : <span>{s.title}</span>}
            {s.note && <small>{s.note}</small>}
          </li>
        ))}
      </ul>
    </div>
  );
}
