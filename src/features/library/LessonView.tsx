import { useState } from 'react';
import { levels } from '../../core/config';
import { RichText } from '../../core/RichText';
import { useT } from '../../core/i18n';
import type { Topic } from '../../types';

const STORAGE_KEY = 'study-flow:lesson-level';

/** Shows a topic's lesson, with a switch between the levels the topic offers (Standard, Beginner...). */
export function LessonView({ topic }: { topic: Topic }) {
  const t = useT();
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
        <div className="level-switch" role="radiogroup" aria-label={t('Lesson level')}>
          {available.map((l) => (
            <button key={l.id} type="button" role="radio" aria-checked={l.id === level.id}
              className="level-option" onClick={() => choose(l.id)}>
              <span className="level-label">{t(l.label)}</span>
              {l.hint && <span className="level-hint">{t(l.hint)}</span>}
            </button>
          ))}
        </div>
      )}
      <div className="lesson">
        <RichText>{topic.levels[level?.id] ?? ''}</RichText>
      </div>
    </>
  );
}
