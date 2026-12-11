import { useEffect } from 'react';
import { HashRouter, NavLink, Route, Routes, useLocation } from 'react-router';
import { config } from './core/config';
import { Placeholder } from './core/Placeholder';
import { features, tabs } from './core/registry';
import { UpdateBanner } from './core/UpdateBanner';

/** Starts every new page at the top, like a normal website. */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

/** The app shell: routes and navigation come from the features in src/features/. */
export default function App() {
  return (
    <HashRouter>
      <div className="shell">
        <ScrollToTop />
        <UpdateBanner />
        <nav className="nav" aria-label="Main">
          <span className="wordmark">{config.appName}</span>
          {tabs.map((t) => (
            <NavLink key={t.path} to={t.path} end={t.path === '/'} className="nav-link">
              {t.icon}
              <span>{t.label}</span>
            </NavLink>
          ))}
        </nav>
        <Routes>
          {features.flatMap((f) =>
            f.routes.map((r) => <Route key={`${f.id}:${r.path}`} path={r.path} element={r.element} />),
          )}
          <Route path="*" element={<Placeholder title="Page not found" note="This page doesn't exist. Pick a tab to keep studying." />} />
        </Routes>
      </div>
    </HashRouter>
  );
}
