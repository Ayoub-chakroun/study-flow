import { Link, useParams } from 'react-router';
import { config } from '../../core/config';
import { content } from '../../core/content';
import { Placeholder } from '../../core/Placeholder';

const NotFound = () => <Placeholder title="Not found" note="This item is not in your content folder." />;

export function LibraryScreen() {
  const items = [
    ...content.subjects.map((s) => ({
      key: s.id,
      to: `/subject/${s.id}`,
      kind: s.kind,
      title: s.title,
      meta: `${s.topics.length} topic(s)${s.examDate ? ` · exam ${s.examDate}` : ''}`,
    })),
    ...content.roadmaps.map((r) => ({
      key: r.id,
      to: `/roadmap/${r.id}`,
      kind: r.kind,
      title: r.title,
      meta: `${r.stages.length} stage(s)`,
    })),
  ];
  return (
    <main>
      <h1>Library</h1>
      <ul className="cards">
        {items.map((it) => (
          <li key={it.key}>
            <Link to={it.to}>
              <span className="kind">{config.kindLabels[it.kind] ?? it.kind}</span>
              <strong>{it.title}</strong>
              <span className="meta">{it.meta}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}

function TopicList({ ids }: { ids: string[] }) {
  return (
    <ol className="topics">
      {ids.map((id) => (
        <li key={id}>
          <Link to={`/topic/${id}`}>{content.topics[id]?.title ?? id}</Link>
        </li>
      ))}
    </ol>
  );
}

export function SubjectScreen() {
  const { id } = useParams();
  const s = content.subjects.find((x) => x.id === id);
  if (!s) return <NotFound />;
  return (
    <main>
      <Link to="/library" className="back">← Library</Link>
      <h1>{s.title}</h1>
      {s.examDate && <p className="meta">Exam on {s.examDate}</p>}
      <TopicList ids={s.topics} />
    </main>
  );
}

export function RoadmapScreen() {
  const { id } = useParams();
  const r = content.roadmaps.find((x) => x.id === id);
  if (!r) return <NotFound />;
  return (
    <main>
      <Link to="/library" className="back">← Library</Link>
      <h1>{r.title}</h1>
      {r.stages.map((st, i) => (
        <section key={st.title} className="stage">
          <h2>
            Stage {i + 1}: {st.title}
          </h2>
          <TopicList ids={st.topics} />
          {st.project && <p className="meta">Mini-project: {st.project}</p>}
        </section>
      ))}
    </main>
  );
}

export function TopicScreen() {
  const { id } = useParams();
  const t = id ? content.topics[id] : undefined;
  if (!t) return <NotFound />;
  return (
    <main>
      <Link to="/library" className="back">← Library</Link>
      <h1>{t.title}</h1>
      <p className="meta">
        {t.minutes ? `${t.minutes} min · ` : ''}
        {t.cards.length} card(s) · {t.quiz.length} quiz question(s)
      </p>
      {/* M1 replaces this with proper Markdown, code highlighting and diagrams. */}
      <pre className="lesson">{t.sections['Learn']}</pre>
    </main>
  );
}
