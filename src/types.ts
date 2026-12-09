// Shapes of the content bundle that scripts/build-content.ts produces
// from the Markdown and YAML files in content/.

export type Card = { front: string; back: string };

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
  /** Raw Markdown of each section, keyed by heading (Learn, Key points, ...). */
  sections: Record<string, string>;
  keyPoints: string[];
  cards: Card[];
  quiz: QuizQuestion[];
  file: string;
};

export type Subject = {
  id: string;
  title: string;
  kind: 'course' | 'language' | 'stack';
  lang: string;
  examTerms?: string;
  semester?: string;
  examDate?: string;
  topics: string[];
  exams: string[];
};

export type Stage = { title: string; topics: string[]; project?: string };

export type Roadmap = {
  id: string;
  title: string;
  kind: 'stack';
  lang: string;
  stages: Stage[];
};

export type Exercise = { title: string; topics: string[]; body: string };

export type Exam = {
  id: string;
  subject: string;
  type: 'past-exam' | 'revision-sheet';
  year?: number;
  session?: string;
  durationMin?: number;
  exercises: Exercise[];
  file: string;
};

export type ContentBundle = {
  builtAt: string;
  subjects: Subject[];
  roadmaps: Roadmap[];
  topics: Record<string, Topic>;
  exams: Record<string, Exam>;
};
