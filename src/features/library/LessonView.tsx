import { useState } from 'react';
import Markdown, { type Components } from 'react-markdown';
import rehypeRaw from 'rehype-raw';
import remarkGfm from 'remark-gfm';
import { levels } from '../../core/config';
import type { Topic } from '../../types';
import { Diagram } from './Diagram';
import { visuals } from '../../visuals';

// ```mermaid blocks become diagrams; everything else renders as normal Markdown.
const components: Components = {
  pre({ children, ...rest }) {
    const child = Array.isArray(children) ? children[0] : children;
    const props = (child as { props?: { className?: string; children?: unknown } })?.props;
    if (props?.className === 'language-mermaid') return <Diagram code={String(props.children).trim()} />;
    return <pre {...rest}>{children}</pre>;
  },
  // <visual name="paper-race"></visual> embeds an interactive visual from src/visuals/.
  ...({
    visual({ name }: { name?: string }) {
      const Visual = name ? visuals[name] : undefined;
      return Visual ? <Visual /> : <p className="diagram-error">Unknown visual "{name}".</p>;
    },
  } as Components),
};

const STORAGE_KEY = 'study-flow:lesson-level';

/** Shows a topic's lesson, with a switch between the levels the topic offers (Standard, Beginner...). */
export function LessonView({ topic }: { topic: Topic }) {
  const available = levels.filter((l) => topic.levels[l.id]);
  // Levels a file defines that config doesn't list yet still show up, with their own name.
  for (const id of Object.keys(topic.levels))
    if (!available.some((l) => l.id === id))
      available.push({ id, label: id[0].toUpperCase() + id.slice(1), hint: '' });

  const [chosen, setChosen] = useState(() => localStorage.getItem(STORAGE_KEY) ?? 'standard');
  const level = available.find((l) => l.id === chosen) ?? available[0];
  const choose = (id: string) => {
    setChosen(id);
    localStorage.setItem(STORAGE_KEY, id);
  };

  return (
    <>
      {available.length > 1 && (
        <div className="level-switch" role="radiogroup" aria-label="Lesson level">
          {available.map((l) => (
            <button key={l.id} type="button" role="radio" aria-checked={l.id === level.id}
              className="level-option" onClick={() => choose(l.id)}>
              <span className="level-label">{l.label}</span>
              {l.hint && <span className="level-hint">{l.hint}</span>}
            </button>
          ))}
        </div>
      )}
      <div className="lesson">
        <Markdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]} components={components}>{topic.levels[level?.id] ?? ''}</Markdown>
      </div>
    </>
  );
}
