// Shapes of the content bundle that scripts/build-content.ts produces
// from the Markdown and YAML files in content/.
//
// Every item also carries `meta`: all fields from its file header, including ones
// this code does not know yet, so new features can read new fields without a schema change.

export type Meta = Record<string, unknown>;

/** keyFront: the text the card's progress is saved under (the English front for a French card). */
export type Card = { front: string; back: string; keyFront?: string };

export type QuizQuestion = {
  question: string;
  options: { text: string; correct: boolean }[];
  explanation?: string;
};

export type Topic = {
  id: string;
  title: string;
  lang: string;
  minutes?: number;
  tags: string[];
  prereqs: string[];
  /** Raw Markdown of every section, keyed by heading (Learn, Key points, or any new one). */
  sections: Record<string, string>;
  /** The lesson at each level: "standard" from ## Learn, "beginner" from ## Learn (beginner), ... */
  levels: Record<string, string>;
  keyPoints: string[];
  cards: Card[];
  quiz: QuizQuestion[];
  meta: Meta;
  file: string;
  /** French version from "<id>.fr.md", used when the app language is French. */
  fr?: Pick<Topic, 'title' | 'sections' | 'levels' | 'keyPoints' | 'cards' | 'quiz' | 'file'>;
};

export type Subject = {
  id: string;
  title: string;
  /** course | language | career | track | project | practice | stack, or any new kind listed in src/core/config.ts */
  kind: string;
  lang: string;
  semester?: string;
  examDate?: string;
  /** True when the course is listed but has no lessons yet ("status: coming-soon" in subject.yaml). */
  comingSoon?: boolean;
  topics: string[];
  exams: string[];
  meta: Meta;
};

export type Stage = {
  title: string;
  topics?: string[];
  goal?: string;
  /** What to add to the roadmap's main project in this stage. */
  project?: string;
  /** "You're done when" list: skills you can tick off once you can really do them. */
  checks?: string[];
  /** The same stage already exists in another roadmap (1-based stage numbers there), so it shows as one line you can skip. */
  done_in?: { roadmap: string; stages: number[] };
  /** A final challenge stage: very hard, open-ended, shown with its own look. */
  moonshot?: boolean;
  /** Rough hours of focused work for this stage. */
  hours?: number;
  /** Free books, docs or courses for this stage, written as "Name: https://..." lines. */
  resources?: string[];
  /** Questions to answer out loud in your own words, the way an interviewer would ask them. */
  questions?: string[];
  /** Deep resource cards for this stage's topics, from the roadmap's resources.yaml. */
  deep?: DeepCard[];
};

/** One link in a deep resource card: what to read or watch, and the question it answers. */
export type DeepResource = { title: string; url: string; do?: string; answers?: string };
/** A hands-on task, and the check that tells you whether you got it right (hidden until asked). */
export type DeepExercise = { task: string; check: string };
/** Per topic: how it works inside, where to learn it properly, and how to check yourself. */
export type DeepCard = { topic?: string; stage?: number; title?: string; how?: string; resources: DeepResource[]; exercises: DeepExercise[] };

export type Roadmap = {
  id: string;
  title: string;
  kind: string;
  lang: string;
  stages: Stage[];
  meta: Meta;
};

export type Exercise = { title: string; topics: string[]; body: string };

export type Exam = {
  id: string;
  subject: string;
  type: 'past-exam' | 'revision-sheet';
  year?: number;
  session?: string;
  durationMin?: number;
  /** Exams keep their original language (usually French). */
  lang: string;
  /** French exam term -> English meaning, from the exam file's "## Terms" section. */
  terms: { term: string; meaning: string }[];
  exercises: Exercise[];
  /** The whole exam in French, solutions included, from "<name>.fr.md" with the same id. Shown when the app is in French. */
  fr?: { exercises: Exercise[]; file: string };
  meta: Meta;
  file: string;
};

export type ContentBundle = {
  builtAt: string;
  subjects: Subject[];
  roadmaps: Roadmap[];
  topics: Record<string, Topic>;
  exams: Record<string, Exam>;
};

/** A topic's lesson text: loaded only when you open a lesson of its course. */
export type LessonText = Pick<Topic, 'sections' | 'levels'>;

/**
 * Everything about a topic except its lesson text; loaded when the app opens.
 * `chunk` names the file its lesson text is in (one file per course and language).
 */
export type TopicInfo = Omit<Topic, 'sections' | 'levels' | 'fr'> & {
  chunk: string;
  fr?: Omit<NonNullable<Topic['fr']>, 'sections' | 'levels'>;
};

/** What the app loads when it opens: the bundle without the lesson text. */
export type ContentIndex = Omit<ContentBundle, 'topics'> & { topics: Record<string, TopicInfo> };

/** A topic with its lesson text loaded. */
export type Lesson = TopicInfo & LessonText;
