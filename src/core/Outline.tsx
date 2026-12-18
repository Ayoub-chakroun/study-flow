import { useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react';
import { useT } from './i18n';

// The headings a reader steers by: lesson sections, Key points and Practice, and exam exercises.
// Headings inside Practice, answers and visuals are left out so the list stays short.
const HEADINGS = '.lesson h3, h2.section-title, h2.exercise-title';
const SKIP = '.practice .lesson, details, .lesson-cta, .visual, .stepper, .outline';

/**
 * Shows where you are on a long lesson or exam. On a phone it is a thin bar that sticks to the top of the
 * screen with the current part and a progress line, and opens into the list of parts. On a wide screen the
 * list sits beside the text and follows you down the page. Tapping a part jumps to it.
 */
export function Outline({ root }: { root: RefObject<HTMLElement | null> }) {
  const t = useT();
  const [titles, setTitles] = useState<string[]>([]);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);
  const heads = useRef<HTMLElement[]>([]);

  // Collect the headings now and again whenever the page content changes (lesson loads, level switch).
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let frame = 0;
    let last = '';
    const collect = () => {
      const found = [...el.querySelectorAll<HTMLElement>(HEADINGS)].filter((h) => !h.parentElement?.closest(SKIP));
      heads.current = found;
      const next = found.map((h) => h.textContent?.trim() ?? '');
      if (next.join('\n') !== last) { last = next.join('\n'); setTitles(next); }
    };
    const mo = new MutationObserver((records) => {
      if (records.every((r) => (r.target as Element).closest?.('.outline'))) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(collect);
    });
    mo.observe(el, { childList: true, subtree: true });
    collect();
    return () => { mo.disconnect(); cancelAnimationFrame(frame); };
  }, [root]);

  // Follow the scroll: the current part is the last heading above the top fifth of the screen.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.2;
      let i = 0;
      heads.current.forEach((h, n) => { if (h.getBoundingClientRect().top <= line) i = n; });
      setActive(i);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(frame); };
  }, [titles]);

  if (titles.length < 3) return null;
  const go = (i: number) => {
    heads.current[i]?.scrollIntoView({ block: 'start' });
    setOpen(false);
  };
  return (
    <nav className={open ? 'outline outline-open' : 'outline'} aria-label={t('On this page')}>
      <div className="outline-inner">
        <button type="button" className="outline-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span className="outline-count">{t('Part {n} of {total}', { n: active + 1, total: titles.length })}</span>
          <span className="outline-current">{titles[active]}</span>
          <span className="outline-chevron" aria-hidden="true">›</span>
        </button>
        <p className="outline-title">{t('On this page')}</p>
        <span className="outline-progress" aria-hidden="true"><span style={{ '--p': progress } as CSSProperties} /></span>
        <ol className="outline-list">
          {titles.map((title, i) => (
            <li key={i}>
              <button type="button" className={i === active ? 'outline-link outline-on' : 'outline-link'} aria-current={i === active ? 'location' : undefined} onClick={() => go(i)}>
                {title}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}
