import { useState, type KeyboardEvent, type ReactNode } from 'react';
import { useT } from './i18n';

/**
 * The frame around a picture that changes step by step: the picture, what this step does,
 * then Back and Next under the thumb. The arrow keys work too once the frame has focus.
 */
export function StepThrough({ count, label, render }: {
  count: number;
  label: string;
  render: (index: number) => { picture: ReactNode; caption: ReactNode };
}) {
  const t = useT();
  const [i, setI] = useState(0);
  const go = (n: number) => setI(Math.max(0, Math.min(count - 1, n)));
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') { go(i + 1); e.preventDefault(); }
    if (e.key === 'ArrowLeft') { go(i - 1); e.preventDefault(); }
  };
  const { picture, caption } = render(i);
  const last = i === count - 1;
  return (
    <figure className="visual stepper" tabIndex={0} onKeyDown={onKey} aria-label={label}>
      {picture}
      <figcaption className="stepper-caption" aria-live="polite">
        <span className="stepper-head">
          <span className="stepper-count">{t('Step {n} of {total}', { n: i + 1, total: count })}</span>
          {count <= 16 && (
            <span className="stepper-dots">
              {Array.from({ length: count }, (_, n) => (
                <button
                  key={n}
                  type="button"
                  className={'stepper-dot' + (n === i ? ' on' : n < i ? ' seen' : '')}
                  aria-label={t('Step {n} of {total}', { n: n + 1, total: count })}
                  aria-current={n === i ? 'step' : undefined}
                  onClick={() => go(n)}
                />
              ))}
            </span>
          )}
        </span>
        {caption}
      </figcaption>
      <div className="stepper-bar">
        <button type="button" className="chip" disabled={i === 0} onClick={() => go(i - 1)}>{t('Back')}</button>
        <button type="button" className="go" onClick={() => (last ? setI(0) : go(i + 1))}>
          {last ? t('Start again') : t('Next')}
        </button>
      </div>
    </figure>
  );
}

/**
 * A ```steps block: Markdown cut into steps by lines that start with "step:".
 * Text before the first step stays on top in every step. Good for simplex tableaux.
 */
export function MarkdownSteps({ source, render }: { source: string; render: (md: string) => ReactNode }) {
  const t = useT();
  const parts = source.split(/^step\s*:\s*(.*)$/im);
  const intro = parts[0].trim();
  const steps: { caption: string; body: string }[] = [];
  for (let k = 1; k < parts.length; k += 2) steps.push({ caption: parts[k].trim(), body: parts[k + 1].trim() });
  if (steps.length === 0) return <>{render(source)}</>;
  return (
    <StepThrough
      count={steps.length}
      label={t('Worked example, step by step')}
      render={(i) => ({
        picture: (
          <div className="stepper-body">
            {intro && render(intro)}
            {render(steps[i].body)}
          </div>
        ),
        caption: <div className="stepper-text">{render(steps[i].caption)}</div>,
      })}
    />
  );
}
