import { HashRouter, NavLink, Route, Routes } from 'react-router';
import { Placeholder } from './core/Placeholder';
import { features, tabs } from './core/registry';

/** The app shell: routes and tabs come from the features in src/features/. */
export default function App() {
  return (
    <HashRouter>
      <Routes>
        {features.flatMap((f) =>
          f.routes.map((r) => <Route key={`${f.id}:${r.path}`} path={r.path} element={r.element} />),
        )}
        <Route path="*" element={<Placeholder title="Not found" note="This page does not exist." />} />
      </Routes>
      <nav className="tabs">
        {tabs.map((t) => (
          <NavLink key={t.path} to={t.path} end>
            {t.label}
          </NavLink>
        ))}
      </nav>
    </HashRouter>
  );
}
