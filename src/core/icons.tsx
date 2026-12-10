// Small stroke icons for the navigation. Add one here when a new feature needs it.
const Svg = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

export const icons = {
  today: <Svg d="M4 7h16M4 7v12h16V7M4 7l2-3h12l2 3M9 12h6" />,
  library: <Svg d="M5 4h4v16H5zM10 4h4v16h-4zM15.5 5l3.5-1 2.5 15.5-3.5 1z" />,
  exams: <Svg d="M7 3h7l5 5v13H7zM14 3v5h5M10 13l2 2 4-4" />,
  settings: <Svg d="M4 7h10M18 7h2M4 17h2M10 17h10M16 4v6M8 14v6" />,
  search: <Svg d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4" />,
};
