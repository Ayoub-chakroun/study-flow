import { useState } from 'react';
import { RichText } from '../../core/RichText';
import { saveExplained, useProgress } from '../../core/progress';
import type { Lesson } from '../../types';
import { useT } from '../../core/i18n';

/**
 * "Explain it back": say the lesson out loud in your own words, then tick the key points you covered.
 * Explaining from memory is one of the best ways to find what you have not understood yet.
 * It lives inside the end-of-lesson panel as a quiet text link, under the quiz and card buttons.
 */
export function ExplainBack({ topic }: { topic: Lesson }) {
  const saved = useProgress().explained[topic.id];
  const [open, setOpen] = useState(false);
  const tr = useT();
  const [ticked, setTicked] = useState<Set<number>>(new Set());
  const [done, setDone] = useState(false);
  if (topic.keyPoints.length === 0) return null;

  const prompt = topic.sections['Explain it back'];
  const finish = () => { saveExplained(topic.id, ticked.size, topic.keyPoints.length); setDone(true); };

  if (!open)
    return (
      <p className="explain-offer">
        <button type="button" className="text-button" onClick={() => setOpen(true)}>{tr('Or explain the lesson out loud')}</button>
        {saved && <span> {tr('Last time you covered {a} of {b} key points.', { a: saved.covered, b: saved.of })}</span>}
      </p>
    );

  return (
    <div className="explain">
      <h3 className="explain-title">{tr('Explain it back')}</h3>
      {prompt && <RichText>{prompt}</RichText>}
      <p>{tr('Explain the lesson out loud first. Then tick every point you mentioned without looking.')}</p>
      <ul className="explain-list">
        {topic.keyPoints.map((k, i) => (
          <li key={i}>
            <label>
              <input type="checkbox" disabled={done} checked={ticked.has(i)}
                onChange={() => setTicked((t) => { const n = new Set(t); if (n.has(i)) n.delete(i); else n.add(i); return n; })} />
              <span><RichText>{k}</RichText></span>
            </label>
          </li>
        ))}
      </ul>
      {!done ? (
        <div className="explain-actions">
          <button type="button" className="big-button" onClick={finish}>{tr('Done')}</button>
          <button type="button" className="text-button" onClick={() => setOpen(false)}>{tr('Hide')}</button>
        </div>
      ) : (
        <p className="explain-result">
          {ticked.size === topic.keyPoints.length
            ? tr('You covered everything. You really know this one.')
            : tr('You covered {a} of {b}. Re-read the points you left unticked, then try again later.', { a: ticked.size, b: topic.keyPoints.length })}
        </p>
      )}
    </div>
  );
}
