// Reads every file in content/, checks it, and writes what the app ships with (so it works offline):
// - src/generated/content.json: courses, roadmaps, exams, and every lesson's title, cards and quiz.
//   The app loads this when it opens.
// - src/generated/lessons/<course>.<lang>.json: the lesson text of one course in one language.
//   The app loads it when you open a lesson of that course, so the first load stays small.
// Run: npm run content
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { load as loadYaml } from 'js-yaml';
import type {
  Card,
  ContentIndex,
  DeepCard,
  Exam,
  Exercise,
  LessonText,
  QuizQuestion,
  Roadmap,
  Subject,
  Topic,
} from '../src/types.ts';

const ROOT = path.resolve(import.meta.dirname, '..');
const CONTENT = path.join(ROOT, 'content');
const OUT = path.join(ROOT, 'src', 'generated', 'content.json');
const LESSONS = path.join(ROOT, 'src', 'generated', 'lessons');

const errors: string[] = [];
const rel = (f: string) => path.relative(ROOT, f);
const fail = (file: string, msg: string) => errors.push(`${rel(file)}: ${msg}`);

/** Read a text file with Windows line endings (\r\n) turned into \n, so parsing works the same on every PC. */
function readText(file: string): string {
  return fs.readFileSync(file, 'utf8').replace(/\r\n?/g, '\n');
}

function walk(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });
}

/** Split Markdown into sections by a heading prefix ("## " or "### "). */
function splitSections(body: string, prefix: string): { heading: string; text: string }[] {
  const out: { heading: string; text: string }[] = [];
  let current: { heading: string; lines: string[] } | null = null;
  let inFence = false;
  for (const line of body.split('\n')) {
    if (line.trimStart().startsWith('```')) inFence = !inFence;
    if (!inFence && line.startsWith(prefix)) {
      if (current) out.push({ heading: current.heading, text: current.lines.join('\n').trim() });
      current = { heading: line.slice(prefix.length).trim(), lines: [] };
    } else if (current) {
      current.lines.push(line);
    }
  }
  if (current) out.push({ heading: current.heading, text: current.lines.join('\n').trim() });
  return out;
}

function parseCards(text: string, file: string): Card[] {
  const cards: Card[] = [];
  for (const block of text.split(/\n\s*\n/)) {
    const b = block.trim();
    if (!b) continue;
    const qa = b.match(/^Q:\s*([\s\S]+?)\nA:\s*([\s\S]+)$/);
    if (qa) {
      cards.push({ front: qa[1].trim(), back: qa[2].trim() });
      continue;
    }
    for (const line of b.split('\n')) {
      const idx = line.indexOf('::');
      if (idx > 0) cards.push({ front: line.slice(0, idx).trim(), back: line.slice(idx + 2).trim() });
      else fail(file, `card not understood: "${line.trim()}" (use Q:/A: or "term :: definition")`);
    }
  }
  return cards;
}

function parseQuiz(text: string, file: string): QuizQuestion[] {
  return splitSections(text, '### ').map(({ heading, text: body }) => {
    const options: QuizQuestion['options'] = [];
    const explanation: string[] = [];
    for (const line of body.split('\n')) {
      const opt = line.match(/^- \[( |x|X)\]\s*(.+)$/);
      if (opt) options.push({ text: opt[2].trim(), correct: opt[1] !== ' ' });
      else if (line.startsWith('>')) explanation.push(line.replace(/^>\s?/, ''));
    }
    if (options.length < 2) fail(file, `quiz "${heading}" needs at least 2 options`);
    if (!options.some((o) => o.correct)) fail(file, `quiz "${heading}" has no correct answer ([x])`);
    return { question: heading, options, explanation: explanation.join('\n') || undefined };
  });
}

function parseBullets(text: string): string[] {
  return text
    .split('\n')
    .filter((l) => l.startsWith('- '))
    .map((l) => l.slice(2).trim());
}

/** Which "## Section" of a topic file becomes which structured field. Add a parser here for a new section type. */
const SECTION_PARSERS = {
  keyPoints: { heading: 'Key points', parse: parseBullets },
  cards: { heading: 'Cards', parse: parseCards },
  quiz: { heading: 'Quiz', parse: parseQuiz },
} satisfies Record<string, { heading: string; parse: (text: string, file: string) => unknown[] }>;

function parseTopic(file: string): Topic | null {
  const { data, content } = matter(readText(file));
  if (!data.id) return fail(file, 'missing "id" in the header'), null;
  if (!data.title) fail(file, 'missing "title" in the header');
  const sections: Record<string, string> = {};
  for (const s of splitSections(content, '## ')) sections[s.heading] = s.text;
  if (!sections['Learn']) fail(file, 'missing "## Learn" section');
  // "## Learn" is the standard lesson; "## Learn (beginner)" or any "## Learn (<level>)" adds another level.
  const levels: Record<string, string> = {};
  for (const [heading, text] of Object.entries(sections)) {
    const m = heading.match(/^Learn(?:\s*\((.+)\))?$/i);
    if (m) levels[m[1] ? m[1].trim().toLowerCase() : 'standard'] = text;
  }
  // Sections listed in SECTION_PARSERS get turned into structured data.
  // Any other "## Heading" is still kept as raw Markdown in `sections`, so a new
  // feature can use a new kind of section without changing this script.
  const parse = <K extends keyof typeof SECTION_PARSERS>(k: K) => {
    const { heading, parse: fn } = SECTION_PARSERS[k];
    return (sections[heading] ? fn(sections[heading], file) : []) as ReturnType<(typeof SECTION_PARSERS)[K]['parse']>;
  };
  return {
    id: String(data.id),
    title: String(data.title ?? data.id),
    lang: String(data.lang ?? 'en'),
    minutes: data.minutes,
    tags: data.tags ?? [],
    prereqs: data.prereqs ?? [],
    sections,
    levels,
    keyPoints: parse('keyPoints'),
    cards: parse('cards'),
    quiz: parse('quiz'),
    meta: data,
    file: rel(file),
  };
}

function parseExam(file: string): Exam | null {
  const { data, content } = matter(readText(file));
  if (!data.id) return fail(file, 'missing "id" in the header'), null;
  const termsText = (splitSections(content, '## ').find((x) => x.heading === 'Terms')?.text ?? '').split(/^### /m)[0];
  const exercises: Exercise[] = splitSections(content, '### ').map(({ heading, text }) => {
    const m = text.match(/^topics:\s*\[(.*)\]\s*$/m);
    const topics = m ? m[1].split(',').map((t) => t.trim()).filter(Boolean) : [];
    return { title: heading, topics, body: text.replace(/^topics:.*$/m, '').trim() };
  });
  return {
    id: String(data.id),
    subject: String(data.subject ?? ''),
    type: data.type ?? 'past-exam',
    year: data.year,
    session: data.session,
    durationMin: data.duration_min,
    lang: String(data.lang ?? 'fr'),
    terms: termsText ? parseCards(termsText, file).map((c) => ({ term: c.front, meaning: c.back })) : [],
    exercises,
    meta: data,
    file: rel(file),
  };
}

const files = walk(CONTENT);
const topics: Record<string, Topic> = {};
const exams: Record<string, Exam> = {};
const subjects: Subject[] = [];
const roadmaps: Roadmap[] = [];

// "<id>.fr.md" next to a topic is its French version. It is attached to the topic, not listed on its own.
const french: Record<string, Topic> = {};
for (const file of files.filter((f) => f.endsWith('.fr.md') && /[\\/]topics[\\/]/.test(f))) {
  const item = parseTopic(file);
  if (item) french[item.id] = item;
}
// "<name>.fr.md" next to an exam, with the same "id", is that exam fully in French (solutions included).
// The app shows it when the language is French; it is not listed on its own.
const frenchExams: Record<string, Exam> = {};
for (const file of files.filter((f) => f.endsWith('.fr.md') && /[\\/]exams[\\/]/.test(f))) {
  const item = parseExam(file);
  if (item) frenchExams[item.id] = item;
}

for (const file of files.filter((f) => f.endsWith('.md') && !f.endsWith('.fr.md') && /[\\/](topics|exams)[\\/]/.test(f))) {
  const isExam = file.split(path.sep).includes('exams');
  const item = isExam ? parseExam(file) : parseTopic(file);
  if (!item) continue;
  const table: Record<string, Topic | Exam> = isExam ? exams : topics;
  if (table[item.id]) fail(file, `id "${item.id}" is already used by ${table[item.id].file}`);
  table[item.id] = item;
}

for (const [id, fr] of Object.entries(frenchExams)) {
  const en = exams[id];
  if (!en) { fail(fr.file, `no exam with id "${id}" for this French version`); continue; }
  if (fr.exercises.length !== en.exercises.length)
    fail(fr.file, `has ${fr.exercises.length} exercises but the main version has ${en.exercises.length}; keep the same exercises in the same order`);
  en.fr = { exercises: fr.exercises, file: fr.file };
}

for (const [id, fr] of Object.entries(french)) {
  const en = topics[id];
  if (!en) { fail(fr.file, `no English topic "${id}" for this French version`); continue; }
  if (fr.cards.length !== en.cards.length)
    fail(fr.file, `has ${fr.cards.length} cards but the English topic has ${en.cards.length}; keep the same cards in the same order`);
  en.fr = {
    title: fr.title,
    sections: fr.sections,
    levels: fr.levels,
    keyPoints: fr.keyPoints,
    // Each French card keeps the English front as its key, so progress is shared between languages.
    cards: fr.cards.map((c, i) => ({ ...c, keyFront: en.cards[i]?.front })),
    quiz: fr.quiz,
    file: fr.file,
  };
}

/**
 * Reads a roadmap's resources.yaml: one card per topic (or per stage, for milestones with no lesson) with how it works, deep links and exercises.
 * Each problem is reported with the card's topic, so a typo points straight at the line to fix.
 */
function readDeep(file: string): DeepCard[] {
  if (!fs.existsSync(file)) return [];
  const data = loadYaml(readText(file)) as { cards?: unknown };
  if (!Array.isArray(data?.cards)) {
    fail(file, 'expected a "cards:" list');
    return [];
  }
  const text = (x: unknown) => typeof x === 'string' && x.trim() !== '';
  return data.cards.flatMap((raw, i): DeepCard[] => {
    const c = raw as Partial<DeepCard>;
    const where = `card ${i + 1} (${c?.topic ?? c?.title ?? 'no topic'})`;
    const byStage = Number.isInteger(c?.stage) && (c.stage as number) > 0;
    if (!text(c?.topic) && !byStage) return (fail(file, `${where}: needs a "topic" or a "stage" number`), []);
    if (byStage && !text(c.title)) return (fail(file, `${where}: a stage card needs a "title"`), []);
    const resources = Array.isArray(c.resources) ? c.resources : [];
    const exercises = Array.isArray(c.exercises) ? c.exercises : [];
    if (resources.length === 0) fail(file, `${where}: needs at least one resource`);
    for (const r of resources) {
      if (!text(r?.title)) fail(file, `${where}: a resource has no "title"`);
      if (typeof r?.url !== 'string' || !r.url.startsWith('https://')) fail(file, `${where}: "${r?.title}" needs an https:// url`);
    }
    for (const e of exercises) if (!text(e?.task) || !text(e?.check)) fail(file, `${where}: each exercise needs "task" and "check"`);
    const id = byStage ? { stage: c.stage, title: c.title } : { topic: c.topic as string };
    return [{ ...id, how: text(c.how) ? c.how : undefined, resources, exercises }];
  });
}

for (const file of files.filter((f) => /(subject|roadmap)\.ya?ml$/.test(f))) {
  const data = loadYaml(readText(file)) as Record<string, unknown>;
  if (!data?.id) {
    fail(file, 'missing "id"');
    continue;
  }
  if (path.basename(file).startsWith('roadmap')) {
    const deep = readDeep(path.join(path.dirname(file), 'resources.yaml'));
    const stages = (data.stages as Roadmap['stages']) ?? [];
    const stageTopics = new Set(stages.flatMap((st) => st.topics ?? []));
    for (const c of deep) {
      if (c.stage && c.stage > stages.length) errors.push(`roadmap "${data.id}" resources.yaml: there is no stage ${c.stage}`);
      if (c.topic && !stageTopics.has(c.topic)) errors.push(`roadmap "${data.id}" resources.yaml: topic "${c.topic}" is not in any stage`);
    }
    const cardsFor = (st: Roadmap['stages'][number], n: number) => {
      const own = deep.filter((c) => (c.stage ? c.stage === n : st.topics?.includes(c.topic as string)));
      return own.length > 0 ? own : undefined;
    };
    roadmaps.push({
      id: String(data.id),
      title: String(data.title ?? data.id),
      kind: String(data.kind ?? 'stack'),
      lang: String(data.lang ?? 'en'),
      stages: stages.map((st, i) => ({
        ...st,
        // YAML reads "Name: https://..." as a one-key map, so turn it back into a line.
        resources: st.resources?.map((x: unknown) =>
          x && typeof x === 'object' ? Object.entries(x).map(([k, v]) => `${k}: ${v}`).join(' ') : x,
        ) as string[] | undefined,
        deep: cardsFor(st, i + 1),
      })),
      meta: data,
    });
  } else {
    subjects.push({
      id: String(data.id),
      title: String(data.title ?? data.id),
      kind: String(data.kind ?? 'course'),
      lang: String(data.lang ?? 'en'),
      semester: data.semester as string | undefined,
      examDate: data.exam_date ? new Date(data.exam_date as string).toISOString().slice(0, 10) : undefined,
      comingSoon: data.status === 'coming-soon' || undefined,
      topics: (data.topics as string[]) ?? [],
      exams: Object.values(exams)
        .filter((e) => e.subject === String(data.id))
        .map((e) => e.id),
      meta: data,
    });
  }
}

// A course marked "coming soon" is a placeholder: it lists no lessons yet.
for (const s of subjects) {
  if (s.meta.status !== undefined && s.meta.status !== 'coming-soon') errors.push(`subject "${s.id}": unknown status "${s.meta.status}" (only "coming-soon" is supported)`);
  if (s.comingSoon && s.topics.length > 0) errors.push(`subject "${s.id}": marked coming-soon but lists topics; remove "status: coming-soon" once lessons exist`);
}

// "needs_first" and "goes_with" name other roadmaps, so a typo would leave a dead link.
for (const r of roadmaps) {
  for (const key of ['needs_first', 'goes_with']) {
    const list = r.meta[key];
    if (list === undefined) continue;
    if (!Array.isArray(list)) { errors.push(`roadmap "${r.id}": ${key} must be a list`); continue; }
    for (const x of list as { roadmap?: unknown; why?: unknown }[]) {
      if (!roadmaps.some((o) => o.id === x?.roadmap)) errors.push(`roadmap "${r.id}": ${key} names unknown roadmap "${x?.roadmap}"`);
      if (typeof x?.why !== 'string') errors.push(`roadmap "${r.id}": each ${key} entry needs a "why" line`);
    }
  }
  if (r.meta.order !== undefined && typeof r.meta.order !== 'number') errors.push(`roadmap "${r.id}": order must be a number`);
  r.stages.forEach((st, i) => {
    if (!st.done_in) return;
    const other = roadmaps.find((o) => o.id === st.done_in?.roadmap);
    if (!other) errors.push(`roadmap "${r.id}" stage ${i + 1}: done_in names unknown roadmap "${st.done_in.roadmap}"`);
    else if (!Array.isArray(st.done_in.stages) || !st.done_in.stages.every((n) => Number.isInteger(n) && n >= 1 && n <= other.stages.length))
      errors.push(`roadmap "${r.id}" stage ${i + 1}: done_in stages must be stage numbers of "${other.id}"`);
  });
}

// Cross-file checks: every referenced topic must exist.
const known = (id: string) => id in topics;
for (const t of Object.values(topics))
  for (const p of t.prereqs) if (!known(p)) fail(path.join(ROOT, t.file), `prereq "${p}" is not a topic id`);
for (const s of subjects)
  for (const id of s.topics) if (!known(id)) errors.push(`subject "${s.id}": unknown topic "${id}"`);
for (const r of roadmaps)
  for (const st of r.stages)
    for (const id of st.topics ?? []) if (!known(id)) errors.push(`roadmap "${r.id}": unknown topic "${id}"`);
// Roadmap stage fields: checks, resources and questions are lists of text, hours is a number.
const isTextList = (x: unknown) => Array.isArray(x) && x.every((y) => typeof y === 'string');
for (const r of roadmaps)
  for (const st of r.stages) {
    const where = `roadmap "${r.id}", stage "${st.title}"`;
    if (st.checks !== undefined && !isTextList(st.checks)) errors.push(`${where}: "checks" must be a list of text lines`);
    if (st.resources !== undefined && !isTextList(st.resources)) errors.push(`${where}: "resources" must be a list of text lines`);
    if (st.questions !== undefined && !isTextList(st.questions)) errors.push(`${where}: "questions" must be a list of text lines`);
    if (st.hours !== undefined && typeof st.hours !== 'number') errors.push(`${where}: "hours" must be a number`);
    if (st.moonshot !== undefined && typeof st.moonshot !== 'boolean') errors.push(`${where}: "moonshot" must be true or false`);
    if (st.moonshot && st !== r.stages[r.stages.length - 1]) errors.push(`${where}: only the last stage can be a moonshot`);
  }
for (const r of roadmaps) {
  const all = r.stages.flatMap((st) => st.checks ?? []);
  const dup = all.find((c, i) => all.indexOf(c) !== i);
  if (dup) errors.push(`roadmap "${r.id}": the check "${dup}" appears twice (ticks are saved by its text, so each must be unique)`);
}
for (const e of Object.values(exams))
  if (!subjects.some((s) => s.id === e.subject))
    fail(path.join(ROOT, e.file), `subject "${e.subject}" is not a course id (set "subject:" in the header)`);
for (const e of Object.values(exams))
  for (const ex of e.exercises)
    for (const id of ex.topics) if (!known(id)) fail(path.join(ROOT, e.file), `"${ex.title}" tests unknown topic "${id}"`);

// Readability: long paragraphs and sentences are hard to study from. These are warnings, not errors.
const warnings: string[] = [];
const MAX_PARAGRAPH_WORDS = 60;
const MAX_SENTENCE_WORDS = 28;
for (const t of Object.values(topics)) for (const [level, lesson] of Object.entries(t.levels)) {
  const where = `${t.file} (${level})`;
  const prose = lesson.replace(/```[\s\S]*?```/g, '').replace(/<details>[\s\S]*?<\/details>/g, '').replace(/<figure[\s\S]*?<\/figure>/g, '');
  const paragraphs = prose.split(/\n\s*\n/).filter((p) => p.trim() && !/^\s*([-*>|]|\d+\.)/.test(p));
  for (const p of paragraphs) {
    const words = p.split(/\s+/).filter(Boolean).length;
    if (words > MAX_PARAGRAPH_WORDS)
      warnings.push(`${where}: a paragraph has ${words} words (aim for ${MAX_PARAGRAPH_WORDS} or fewer): "${p.slice(0, 50)}..."`);
    for (const sentence of p.split(/(?<=[.!?])\s+/)) {
      const n = sentence.split(/\s+/).filter(Boolean).length;
      if (n > MAX_SENTENCE_WORDS)
        warnings.push(`${where}: a sentence has ${n} words (aim for ${MAX_SENTENCE_WORDS} or fewer): "${sentence.slice(0, 50)}..."`);
    }
  }
}
if (warnings.length) console.warn(`Readability tips (${warnings.length}):\n` + warnings.map((w) => '  - ' + w).join('\n'));

if (errors.length) {
  console.error(`Content has ${errors.length} problem(s):\n` + errors.map((e) => '  - ' + e).join('\n'));
  process.exit(1);
}

// Lesson text (every "## Learn" level and the other raw sections) goes into one file per course
// and language; the rest stays in content.json. A lesson's course is the folder it sits in,
// e.g. content/subjects/database/topics/x.md -> subjects-database.
const builtAt = new Date().toISOString();
const chunkOf = (t: Topic) => {
  const parts = t.file.split(/[\\/]/);
  return `${parts[1]}-${parts[2]}`;
};
const index: ContentIndex = { builtAt, subjects, roadmaps, exams, topics: {} };
const lessons: Record<string, Record<string, LessonText>> = {};
for (const t of Object.values(topics)) {
  const { sections, levels, fr, ...info } = t;
  const chunk = chunkOf(t);
  index.topics[t.id] = {
    ...info,
    chunk,
    ...(fr ? { fr: { title: fr.title, keyPoints: fr.keyPoints, cards: fr.cards, quiz: fr.quiz, file: fr.file } } : {}),
  };
  // The "## Learn" sections are already in `levels`, so they are left out of `sections` to halve the file.
  const text = (x: LessonText): LessonText => ({
    sections: Object.fromEntries(Object.entries(x.sections).filter(([h]) => !/^Learn(\s*\(.+\))?$/i.test(h))),
    levels: x.levels,
  });
  // A topic with no French version shows its English text in French too.
  (lessons[`${chunk}.en`] ??= {})[t.id] = text({ sections, levels });
  (lessons[`${chunk}.fr`] ??= {})[t.id] = text(fr ?? { sections, levels });
}
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, JSON.stringify(index));
fs.rmSync(LESSONS, { recursive: true, force: true });
fs.mkdirSync(LESSONS, { recursive: true });
for (const [name, data] of Object.entries(lessons)) fs.writeFileSync(path.join(LESSONS, `${name}.json`), JSON.stringify(data));
const cardCount = Object.values(topics).reduce((n, t) => n + t.cards.length, 0);
console.log(
  `Content OK: ${subjects.length} subject(s), ${roadmaps.length} roadmap(s), ` +
    `${Object.keys(topics).length} topic(s), ${cardCount} card(s), ${Object.keys(exams).length} exam(s)`,
);
