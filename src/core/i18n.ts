import { usePrefs } from './prefs';

/**
 * UI translations. The English text is the key, so a string with no translation yet
 * still shows in English instead of breaking. Write {name} for a value to fill in.
 * Lessons are not translated here: a topic adds a French lesson with "## Learn (fr)".
 */
const fr: Record<string, string> = {
  // Navigation
  Today: "Aujourd'hui",
  Exams: 'Examens',
  Library: 'Bibliothèque',
  Search: 'Recherche',
  Settings: 'Réglages',
  'Page not found': 'Page introuvable',
  "This page doesn't exist. Pick a tab to keep studying.": "Cette page n'existe pas. Choisis un onglet pour continuer.",
  // Groups
  'First year (L1)': 'Première année (L1)',
  "Last year's ISIMM courses, kept for revision. No exams this year.": "Les cours ISIMM de l'an dernier, gardés pour réviser. Pas d'examen cette année.",
  'Semester 1': 'Semestre 1',
  'Semester 2': 'Semestre 2',
  Goals: 'Objectifs',
  'Languages and roadmaps': 'Langues et parcours',
  'Extra notes': 'Notes en plus',
  'These exams come first.': 'Ces examens arrivent en premier.',
  'Later in the year, no countdown yet.': "Plus tard dans l'année, pas encore de compte à rebours.",
  'Things you want to build. Each one has small steps that lead to it.': 'Ce que tu veux construire. Chaque objectif a de petites étapes.',
  'Your own learning, no exams.': 'Ton apprentissage perso, sans examen.',
  'General notes, not from a class file.': "Notes générales, pas tirées d'un fichier de cours.",
  // Today
  'day until your next exam': "jour avant ton prochain examen",
  'days until your next exam': 'jours avant ton prochain examen',
  '{n} subjects, starting around this date': '{n} matières, à partir de cette date environ',
  'Your focus: {title}': 'Ta priorité : {title}',
  'Clear focus': 'Retirer la priorité',
  'Suggested focus: {title}': 'Priorité suggérée : {title}',
  'Working on one subject at a time is faster than jumping between them. This Semester 1 subject is the least studied.':
    "Travailler une matière à la fois va plus vite que de sauter de l'une à l'autre. C'est la matière du semestre 1 la moins étudiée.",
  'Make it my focus': 'En faire ma priorité',
  '{cards} you keep forgetting': '{cards} que tu oublies souvent',
  'A few minutes now will fix them': 'Quelques minutes suffisent pour les fixer',
  Practise: "S'entraîner",
  '{cards} to review': '{cards} à réviser',
  '{n} due again': '{n} à revoir',
  '{n} new': '{n} nouvelles',
  'About {min} min.': 'Environ {min} min.',
  'Start review': 'Commencer la révision',
  'Read a lesson to start': 'Lis une leçon pour commencer',
  'Each lesson you open unlocks its flashcards here. Start with the first lesson below.':
    'Chaque leçon ouverte débloque ses cartes ici. Commence par la première leçon ci-dessous.',
  'Reviews done for now': 'Révisions terminées pour le moment',
  'No cards due': 'Aucune carte à revoir',
  'You answered {cards} today.': "Tu as répondu à {cards} aujourd'hui.",
  'New cards wait until tomorrow, so you never get overloaded.': 'Les nouvelles cartes attendent demain, pour ne jamais te surcharger.',
  'Read a new lesson to unlock more cards.': 'Lis une nouvelle leçon pour débloquer plus de cartes.',
  '{n}-day streak': '{n} jours de suite',
  'Weak spots': 'Points faibles',
  'low quiz score': 'quiz raté',
  'forgot {n} cards': '{n} cartes oubliées',
  '{read} of {total} lessons read': '{read} leçons lues sur {total}',
  '{a}/{b} cards, {c}/{d} quizzes.': '{a}/{b} cartes, {c}/{d} quiz.',
  Start: 'Commencer',
  Next: 'Suite',
  Review: 'Réviser',
  Read: 'Lire',
  'Quiz yourself': 'Teste-toi',
  Build: 'Construire',
  'Review {cards} (about {min} min)': 'Réviser {cards} (environ {min} min)',
  'Nothing left for today. Rest, or pick a new focus in the Library.': "Plus rien pour aujourd'hui. Repose-toi, ou choisis une nouvelle priorité dans la Bibliothèque.",
  'You have opened every lesson. Keep reviewing your cards.': 'Tu as ouvert toutes les leçons. Continue à réviser tes cartes.',
  '{lessons} left to read.': '{lessons} à lire.',
  '{lessons} left: about {n} a day.': '{lessons} restantes : environ {n} par jour.',
  '{lessons} left: about 1 lesson every {n} days.': '{lessons} restantes : environ 1 leçon tous les {n} jours.',
  // Settings
  Appearance: 'Apparence',
  'Language, theme, font and text size': 'Langue, thème, police et taille du texte',
  Flashcards: 'Cartes mémoire',
  'New cards per day': 'Nouvelles cartes par jour',
  'Exam dates': "Dates d'examen",
  'Countdown and reading pace': 'Compte à rebours et rythme de lecture',
  'Data and install': 'Données et installation',
  'Backup, restore and install the app': "Sauvegarder, restaurer et installer l'appli",
  Language: 'Langue',
  'This changes the buttons and menus. Lessons stay in English; exams are in French, so key terms also show their French name.':
    "Cela change les boutons et les menus. Les leçons restent en anglais ; les examens sont en français, donc les termes clés montrent aussi leur nom français.",
  Theme: 'Thème',
  'Match my phone': 'Comme mon téléphone',
  Light: 'Clair',
  Dark: 'Sombre',
  'Mono Ice': 'Mono Ice',
  Cahier: 'Cahier',
  special: 'spécial',
  Font: 'Police',
  'Default, easy to read': 'Par défaut, facile à lire',
  'Phone font': 'Police du téléphone',
  "Your phone's own style": 'Le style de ton téléphone',
  'Book style': 'Style livre',
  'Techy and sharp': 'Technique et net',
  'Text size': 'Taille du texte',
  Small: 'Petit',
  Normal: 'Normal',
  Large: 'Grand',
  'Extra large': 'Très grand',
  Preview: 'Aperçu',
  'Binary search halves the list at every step, so 1 000 items need about 10 steps.':
    'La recherche dichotomique coupe la liste en deux à chaque étape : 1 000 éléments demandent environ 10 étapes.',
  'Fewer new cards keeps your daily reviews short. 10 to 20 works well for most people.':
    'Moins de nouvelles cartes garde tes révisions courtes. 10 à 20 convient à la plupart des gens.',
  'Set the day each exam starts. Today uses these for the countdown and your reading pace.':
    "Indique le jour de début de chaque examen. Aujourd'hui s'en sert pour le compte à rebours et ton rythme de lecture.",
  'Add a date for other subjects': 'Ajouter une date pour les autres matières',
  'Your data': 'Tes données',
  'Your progress ({cards} cards learned, {lessons} lessons opened) is saved on this device only. Back it up before clearing your browser, or to move to another device.':
    'Ta progression ({cards} cartes apprises, {lessons} leçons ouvertes) est enregistrée sur cet appareil seulement. Sauvegarde-la avant de vider ton navigateur, ou pour changer d’appareil.',
  'Download backup': 'Télécharger une sauvegarde',
  'Save your progress as a file': 'Enregistrer ta progression dans un fichier',
  'Restore from backup': 'Restaurer une sauvegarde',
  'Load a file you saved before': 'Charger un fichier enregistré avant',
  'Backup saved to your downloads.': 'Sauvegarde enregistrée dans tes téléchargements.',
  'Backup restored.': 'Sauvegarde restaurée.',
  'Could not read that file.': 'Impossible de lire ce fichier.',
  'Start over': 'Recommencer',
  'Erase all my progress': 'Effacer toute ma progression',
  'This cannot be undone.': 'Impossible de revenir en arrière.',
  'Yes, erase everything': 'Oui, tout effacer',
  Cancel: 'Annuler',
  'Progress erased.': 'Progression effacée.',
  Install: 'Installer',
  Phone: 'Téléphone',
  'Open the browser menu, then choose "Add to home screen".': "Ouvre le menu du navigateur, puis choisis « Ajouter à l'écran d'accueil ».",
  'Click the install icon in the address bar of Chrome or Edge.': "Clique sur l'icône d'installation dans la barre d'adresse de Chrome ou Edge.",
  Offline: 'Hors ligne',
  'Once installed, the app works without internet.': "Une fois installée, l'appli marche sans internet.",
  'This version': 'Cette version',
  'Built on {date}.': 'Construite le {date}.',
  'Ready to use offline.': 'Prête pour le hors ligne.',
  'Offline mode is not ready yet. Open the app once with internet and wait a moment.': "Le mode hors ligne n'est pas encore prêt. Ouvre l'appli une fois avec internet et attends un instant.",
  'New versions show an "Update now" banner at the top.': 'Les nouvelles versions affichent une bannière « Mettre à jour » en haut.',
  'A new version is ready.': 'Une nouvelle version est prête.',
  'Update now': 'Mettre à jour',
  'Study timer': "Minuteur d'étude",
  Study: 'Étude',
  Break: 'Pause',
  Stop: 'Arrêter',
  'Start 25 min': 'Lancer 25 min',
  'Start break': 'Lancer la pause',
  'Study activity': "Activité d'étude",
  'Your last 6 months': 'Tes 6 derniers mois',
  '{n} study days in the last 6 months': "{n} jours d'étude ces 6 derniers mois",
  'Study today and your first square lights up.': "Étudie aujourd'hui et ta première case s'allume.",
  '{days} of study': "{days} d'étude",
  ', {n} in a row': ', dont {n} de suite',
  // Review
  'Cards you keep forgetting': 'Cartes que tu oublies souvent',
  'This topic': 'Cette leçon',
  'This subject': 'Cette matière',
  'All subjects': 'Toutes les matières',
  Topic: 'Leçon',
  'All done': 'Terminé',
  'Nothing to review': 'Rien à réviser',
  'You finished {cards}.': 'Tu as fini {cards}.',
  'The ones you found hard came back in this session, so they stick.': 'Celles qui étaient difficiles sont revenues pendant la séance, pour bien rester.',
  'Each card will come back just before you would forget it.': "Chaque carte reviendra juste avant que tu l'oublies.",
  'No cards are due here right now. Open a lesson to unlock its flashcards, or come back later.': 'Aucune carte à revoir ici pour le moment. Ouvre une leçon pour débloquer ses cartes, ou reviens plus tard.',
  'Back to Today': "Retour à Aujourd'hui",
  '{n} left': '{n} restantes',
  'Show answer': 'Voir la réponse',
  'How well did you know it?': 'Tu la connaissais comment ?',
  Forgot: 'Oubliée',
  Hard: 'Difficile',
  'Got it': 'Trouvée',
  Easy: 'Facile',
  'Be honest: picking Forgot brings the card back soon, so you learn it today.': "Sois honnête : choisir Oubliée fait revenir la carte vite, pour l'apprendre aujourd'hui.",
  // Quiz
  Back: 'Retour',
  'No quiz yet': 'Pas encore de quiz',
  'This lesson has no quiz questions yet.': "Cette leçon n'a pas encore de questions de quiz.",
  '{a} out of {b}': '{a} sur {b}',
  'All correct. You know this lesson well.': 'Tout juste. Tu connais bien cette leçon.',
  'Good work. Look again at the ones you missed.': 'Bon travail. Revois celles que tu as ratées.',
  'Worth another read. Then try the quiz again.': 'Relis la leçon, puis refais le quiz.',
  'Read again': 'À relire',
  'Try again': 'Recommencer',
  'New mixed quiz': 'Nouveau quiz mélangé',
  Quiz: 'Quiz',
  'Mixed quiz': 'Quiz mélangé',
  'Question {a} of {b}': 'Question {a} sur {b}',
  'Correct.': 'Correct.',
  'Not quite.': 'Pas tout à fait.',
  'See my score': 'Voir mon score',
  'Next question': 'Question suivante',
  // Library
  'Not in your library': "Pas dans ta bibliothèque",
  "This item isn't in your content folder. Check its id, or go back to the Library.": "Cet élément n'est pas dans ton dossier de contenu. Vérifie son id, ou reviens à la Bibliothèque.",
  'Exam in {n} days': 'Examen dans {n} jours',
  'Exam tomorrow': 'Examen demain',
  'Exam today': "Examen aujourd'hui",
  'Exam passed': 'Examen passé',
  'This is your focus (tap to clear)': 'Ta priorité (touche pour retirer)',
  'Make this my focus': 'En faire ma priorité',
  'Your library is empty. Add a folder under content/ to start a subject.': 'Ta bibliothèque est vide. Ajoute un dossier dans content/ pour commencer une matière.',
  All: 'Tout',
  Roadmaps: 'Parcours',
  'Uni course': 'Cours fac',
  Roadmap: 'Parcours',
  Goal: 'Objectif',
  'Best quiz score': 'Meilleur score au quiz',
  Topics: 'Leçons',
  'Mixed quiz on the whole subject': 'Quiz mélangé sur toute la matière',
  "Review this subject's cards": 'Réviser les cartes de cette matière',
  'Past exams': 'Anciens examens',
  'Build it:': 'À construire :',
  '{n} min read': '{n} min de lecture',
  'Key points': 'Points clés',
  'Done reading? Test yourself. The flashcards will also show up on Today from now on.': "Fini de lire ? Teste-toi. Les cartes apparaîtront aussi dans Aujourd'hui à partir de maintenant.",
  'Take the quiz ({n})': 'Faire le quiz ({n})',
  'Practise {cards}': "S'entraîner sur {cards}",
  'Next lesson': 'Leçon suivante',
  'Lesson level': 'Niveau de la leçon',
  Standard: 'Standard',
  Beginner: 'Débutant',
  'The short version': 'La version courte',
  'Slower, with more examples': "Plus lent, avec plus d'exemples",
  // Exams
  'No date set': 'Pas de date',
  'In {n} days': 'Dans {n} jours',
  Tomorrow: 'Demain',
  Passed: 'Passé',
  'Add past exams in content/exams/<course>/ and they show up here.': 'Ajoute des anciens examens dans content/exams/<cours>/ et ils apparaîtront ici.',
  'Tap a subject to see its papers. Questions stay in French, as on the paper. Solutions are in English.': "Touche une matière pour voir ses sujets. Les questions restent en français, comme sur la feuille. Les corrigés sont en anglais.",
  Exam: 'Examen',
  'Try it as a real exam: a {n} minute timer, with solutions hidden until you stop.': "Fais-le comme un vrai examen : un minuteur de {n} minutes, corrigés cachés jusqu'à ce que tu arrêtes.",
  'Start mock exam': "Commencer l'examen blanc",
  'Finish and see solutions': 'Terminer et voir les corrigés',
  'Exam not found': 'Examen introuvable',
  'Check its id, or go back to Exams.': 'Vérifie son id, ou reviens aux Examens.',
  'Questions in French, solutions in English': 'Questions en français, corrigés en anglais',
  'French words in this exam ({n})': 'Mots français de cet examen ({n})',
  'Revise:': 'À réviser :',
  // Search
  'Search lessons, cards, exams…': 'Chercher leçons, cartes, examens…',
  'Try "subnet", "Scrum", "inheritance" or a French exam word like "espérance".': 'Essaie « subnet », « Scrum », « inheritance » ou un mot d’examen comme « espérance ».',
  'Top 40 results': '40 meilleurs résultats',
  // Explain it back
  'Explain it back.': 'Réexplique.',
  'Explain it back': 'Réexplique',
  'Close your eyes and explain this lesson out loud, as if teaching a friend.': 'Ferme les yeux et explique cette leçon à voix haute, comme à un ami.',
  'Last time you covered {a} of {b} key points.': 'La dernière fois, tu as couvert {a} points clés sur {b}.',
  'Check myself': 'Me tester',
  'Explain the lesson out loud first. Then tick every point you mentioned without looking.': "Explique d'abord la leçon à voix haute. Puis coche chaque point cité sans regarder.",
  Done: 'Terminé',
  'You covered everything. You really know this one.': 'Tu as tout couvert. Tu maîtrises cette leçon.',
  'You covered {a} of {b}. Re-read the points you left unticked, then try again later.': 'Tu as couvert {a} sur {b}. Relis les points non cochés, puis réessaie plus tard.',
  'Not read yet': 'Pas encore lue',
  "This year's course": 'Le cours de cette année',
  "From last year's course": "Du cours de l'an dernier",
  'Another teacher taught these last year. Read them as background and for the past exams.': "Un autre enseignant les a faites l'an dernier. Lis-les comme base et pour les anciens examens.",
  Practice: 'Exercices',
  // Sources
  Sources: 'Sources',
  'Written from these class files. Open one to check a detail against the original.':
    'Écrit à partir de ces fichiers de cours. Ouvre-en un pour vérifier un détail dans l’original.',
};

/** Nouns that change in the plural: English singular -> [French singular, French plural]. */
const frNouns: Record<string, [string, string]> = {
  card: ['carte', 'cartes'],
  lesson: ['leçon', 'leçons'],
  flashcard: ['carte mémoire', 'cartes mémoire'],
  'quiz question': ['question de quiz', 'questions de quiz'],
  question: ['question', 'questions'],
  subject: ['matière', 'matières'],
  day: ['jour', 'jours'],
  quiz: ['quiz', 'quiz'],
  exercise: ['exercice', 'exercices'],
  activity: ['activité', 'activités'],
  min: ['min', 'min'],
  stage: ['étape', 'étapes'],
  paper: ['sujet', 'sujets'],
  result: ['résultat', 'résultats'],
};

const fill = (s: string, vars?: Record<string, string | number>) =>
  vars ? s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m)) : s;

export type T = ((text: string, vars?: Record<string, string | number>) => string) & {
  /** "3 cards" / "3 cartes". */
  n: (count: number, singular: string, plural?: string) => string;
  lang: 'en' | 'fr';
  /** Locale for dates, like "fr-FR". */
  locale: string;
};

export function translator(lang: 'en' | 'fr'): T {
  const t = ((text, vars) => fill(lang === 'fr' ? (fr[text] ?? text) : text, vars)) as T;
  t.n = (count, singular, plural) => {
    if (lang === 'fr') {
      const forms = frNouns[singular];
      const word = forms ? forms[count > 1 ? 1 : 0] : singular;
      return `${count} ${word}`;
    }
    return `${count} ${count === 1 ? singular : (plural ?? `${singular}s`)}`;
  };
  t.lang = lang;
  t.locale = lang === 'fr' ? 'fr-FR' : 'en-GB';
  return t;
}

/** The translate function for the language picked in Settings. */
export function useT(): T {
  return translator(usePrefs().lang);
}
