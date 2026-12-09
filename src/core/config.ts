/** App-wide settings in one place, so nothing is scattered through the screens. */
export const config = {
  appName: 'Study Flow',
  /** Label shown for each kind of subject in content/. Add a kind here to support it. */
  kindLabels: {
    course: 'Course',
    language: 'Language',
    stack: 'Roadmap',
  } as Record<string, string>,
};
