import { useState } from 'react';
import { levels } from '../../core/config';
import { RichText } from '../../core/RichText';
import { useT } from '../../core/i18n';
import type { Topic } from '../../types';

const STORAGE_KEY = 'study-flow:lesson-level';

/**
 * Shows a topic's lesson. Most topics have one full lesson and show nothing else.
 * A topic that also has a simpler version gets one small link to switch, not a row of buttons.
 */
export function LessonView({ topic }: { topic: Topic }) {
  const t = useT();
  const available = levels.filter((l) => topic.levels[l.id]);
  // Levels a file defines that config doesn't list yet still show up, with their own name.
  for (const id of Object.keys(topic.levels))
    if (!available.some((l) => l.id === id)) {
      const label = id[0].toUpperCase() + id.slice(1);
      available.push({ id, label, offer: label });
    }

  const [chosen, setChosen] = useState(() => localStorage.getItem(STORAGE_KEY) ?? 'standard');
  const level = available.find((l) => l.id === chosen) ?? available[0];
  const choose = (id: string) => {
    setChosen(id);
    localStorage.setItem(STORAGE_KEY, id);
  };
  const others = available.filter((l) => l.id !== level?.id);
  const onDefault = level?.id === available[0]?.id;

  return (
    <>
      {others.length > 0 && (
        <p className="level-switch">
          {!onDefault && <span>{t("You're reading the simpler version.")} </span>}
          {others.map((l) => (
            <button key={l.id} type="button" className="text-button" onClick={() => choose(l.id)}>
              {t(l.offer)}
            </button>
          ))}
        </p>
      )}
      <div className="lesson">
        <RichText>{topic.levels[level?.id] ?? ''}</RichText>
      </div>
    </>
  );
}
