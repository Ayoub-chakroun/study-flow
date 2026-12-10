import { useState } from 'react';
import { RichText } from '../../core/RichText';
import { saveExplained, useProgress } from '../../core/progress';
import type { Topic } from '../../types';

/**
 * "Explain it back": say the lesson out loud in your own words, then tick the key points you covered.
 * Explaining from memory is one of the best ways to find what you have not understood yet.
 */
export function ExplainBack({ topic }: { topic: Topic }) {
  const saved = useProgress().explained[topic.id];
  const [open, setOpen] = useState(false);
  const [ticked, setTicked] = useState<Set<number>>(new Set());
  const [done, setDone] = useState(false);
  if (topic.keyPoints.length === 0) return null;

  const prompt = topic.sections['Explain it back'];
  const finish = () => { saveExplained(topic.id, ticked.size, topic.keyPoints.length); setDone(true); };

  if (!open)
    return (
      <aside className="lesson-cta">
        <p>
          <strong>Explain it back.</strong> Close your eyes and explain this lesson out loud, as if teaching a friend.
          {saved && ` Last time you covered ${saved.covered} of ${saved.of} key points.`}
        </p>
        <button type="button" className="big-button big-button-light" onClick={() => setOpen(true)}>Check myself</button>
      </aside>
    );

  return (
    <aside className="lesson-cta explain">
      <h2 className="section-title">Explain it back</h2>
      {prompt && <RichText>{prompt}</RichText>}
      <p>Explain the lesson out loud first. Then tick every point you mentioned without looking.</p>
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
        <button type="button" className="big-button" onClick={finish}>Done</button>
      ) : (
        <p className="explain-result">
          {ticked.size === topic.keyPoints.length
            ? 'You covered everything. You really know this one.'
            : `You covered ${ticked.size} of ${topic.keyPoints.length}. Re-read the points you left unticked, then try again later.`}
        </p>
      )}
    </aside>
  );
}
