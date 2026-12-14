import { useDeferredValue, useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { RichText } from '../../core/RichText';
import { fold, loadFullText, search } from './searchIndex';
import { useT } from '../../core/i18n';

/** Shows the text with every searched word marked in yellow. Folding keeps lengths for Latin text, so indices line up. */
function Marked({ text, words }: { text: string; words: string[] }) {
  const f = fold(text);
  if (f.length !== text.length || !words.length) return <>{text}</>;
  const parts: { s: string; hit: boolean }[] = [];
  let i = 0;
  while (i < text.length) {
    const w = words.find((x) => f.startsWith(x, i));
    if (w) { parts.push({ s: text.slice(i, i + w.length), hit: true }); i += w.length; }
    else { const last = parts[parts.length - 1]; if (last && !last.hit) last.s += text[i]; else parts.push({ s: text[i], hit: false }); i++; }
  }
  return <>{parts.map((p, n) => (p.hit ? <mark key={n}>{p.s}</mark> : <span key={n}>{p.s}</span>))}</>;
}

export function SearchScreen() {
  const t = useT();
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const query = useDeferredValue(q);
  // Lesson text loads in the background; results update when it is in.
  const [, setFullText] = useState(false);
  useEffect(() => { let live = true; loadFullText().then(() => live && setFullText(true)); return () => { live = false; }; }, []);
  const results = search(query);
  const words = fold(query).split(/\s+/).filter((w) => w.length > 1 || /\d/.test(w));
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => { input.current?.focus(); }, []);

  return (
    <main className="page search">
      <h1 className="page-title">{t('Search')}</h1>
      <input ref={input} className="search-box" type="search" value={q} placeholder={t('Search lessons, cards, exams…')}
        aria-label={t('Search')} onChange={(e) => setParams(e.target.value ? { q: e.target.value } : {}, { replace: true })} />
      {!query.trim() ? (
        <p className="search-hint">{t('Try "subnet", "Scrum", "inheritance" or a French exam word like "espérance".')}</p>
      ) : results.length === 0 ? (
        <p className="search-hint">Nothing found for "{query}". Try a shorter word.</p>
      ) : (
        <>
          <p className="search-hint">{results.length === 40 ? t('Top 40 results') : t.n(results.length, 'result')}</p>
          <ul className="results">
            {results.map((r, n) => (
              <li key={n}>
                <Link to={r.to} className="result">
                  <span className="result-kind">{r.kind}{r.where ? ` · ${r.where}` : ''}</span>
                  {r.md ? (
                    <>
                      <div className="result-title result-md"><RichText>{r.md.title}</RichText></div>
                      <div className="result-snippet result-md"><RichText>{r.md.text}</RichText></div>
                    </>
                  ) : (
                    <>
                      <span className="result-title"><Marked text={r.title} words={words} /></span>
                      {r.snippet && <span className="result-snippet"><Marked text={r.snippet} words={words} /></span>}
                    </>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </main>
  );
}
