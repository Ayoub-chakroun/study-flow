import { HashRouter, Link, NavLink, Route, Routes, useParams } from 'react-router';
import { content } from './content';

const kindLabel = { course: 'Course', language: 'Language', stack: 'Roadmap' } as const;

function Library() {
  return (
    <main>
      <h1>Library</h1>
      <ul className="cards">
        {content.subjects.map((s) => (
          <li key={s.id}>
            <Link to={`/subject/${s.id}`}>
              <span className="kind">{kindLabel[s.kind]}</span>
              <strong>{s.title}</strong>
              <span className="meta">
                {s.topics.length} topic(s){s.examDate ? ` · exam ${s.examDate}` : ''}
              </span>
            </Link>
          </li>
        ))}
        {content.roadmaps.map((r) => (
          <li key={r.id}>
            <Link to={`/roadmap/${r.id}`}>
              <span className="kind">Roadmap</span>
              <strong>{r.title}</strong>
              <span className="meta">{r.stages.length} stage(s)</span>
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

function SubjectPage() {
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

function RoadmapPage() {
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

function TopicPage() {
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

function Placeholder({ title, milestone }: { title: string; milestone: string }) {
  return (
    <main>
      <h1>{title}</h1>
      <p className="meta">Coming in {milestone}.</p>
    </main>
  );
}

function NotFound() {
  return <Placeholder title="Not found" milestone="never" />;
}

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Placeholder title="Today" milestone="M2 (reviews and exam countdown)" />} />
        <Route path="/library" element={<Library />} />
        <Route path="/subject/:id" element={<SubjectPage />} />
        <Route path="/roadmap/:id" element={<RoadmapPage />} />
        <Route path="/topic/:id" element={<TopicPage />} />
        <Route path="/exams" element={<Placeholder title="Exams" milestone="M4" />} />
        <Route path="/search" element={<Placeholder title="Search" milestone="M3" />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <nav className="tabs">
        <NavLink to="/" end>Today</NavLink>
        <NavLink to="/library">Library</NavLink>
        <NavLink to="/exams">Exams</NavLink>
        <NavLink to="/search">Search</NavLink>
      </nav>
    </HashRouter>
  );
}
