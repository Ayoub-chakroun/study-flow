/**
 * French text for the lesson pictures in this folder. Same rule as src/core/i18n.ts:
 * the English text is the key, and {name} is a value to fill in.
 * Course terms stay as the French lessons use them (Ouvert/Fermé, zone d'index, rappel...),
 * and code (SQL, git commands, grammar rules) stays as it is.
 */
export const frVisuals: Record<string, string> = {
  // Shared buttons
  back: 'retour',
  'next step': 'étape suivante',
  restart: 'recommencer',
  Restart: 'Recommencer',
  reset: 'réinitialiser',
  Reset: 'Réinitialiser',
  'Step {n} of {total}.': 'Étape {n} sur {total}.',
  'Step {n} of {total}:': 'Étape {n} sur {total} :',

  // Drawn graphs and step-by-step examples in lessons (```graph and ```steps blocks)
  'Step {n} of {total}': 'Étape {n} sur {total}',
  'Start again': 'Recommencer',
  'Worked example, step by step': 'Exemple résolu, étape par étape',
  'Graph with {n} vertices and {m} edges': 'Graphe à {n} sommets et {m} arêtes',
  'Graph lines not understood:': 'Lignes du graphe non comprises :',

  // A* (artificial intelligence)
  'Weighted graph used for the A star example': "Graphe pondéré de l'exemple A*",
  'Pick {node}: f = {g} + {h} = {f}, the lowest in Open.': 'On prend {node} : f = {g} + {h} = {f}, le plus petit dans Ouvert.',
  '{node} is reopened with a better g = {g}.': '{node} est rouvert avec un meilleur g = {g}.',
  'The goal is selected: stop.': "Le but est choisi : on s'arrête.",
  'Open (g, f)': 'Ouvert (g, f)',
  Closed: 'Fermé',
  empty: 'vide',
  'Shortest path:': 'Plus court chemin :',
  'cost {n}': 'coût {n}',
  'Start at A, goal H. Dark circles are closed, thick rings are open. Press next step.':
    'Départ en A, but H. Les cercles foncés sont fermés, les anneaux épais sont ouverts. Appuie sur étape suivante.',

  // Normal law
  'Average trip (m):': 'Trajet moyen (m) :',
  'Spread (σ):': 'Écart-type (σ) :',
  'Time you have:': 'Temps disponible :',
  'Bell curve of trip times. The part after {limit} minutes is the chance of being late.':
    "Courbe en cloche des durées de trajet. La partie après {limit} minutes est la probabilité d'être en retard.",
  'Standardise:': 'Centrer-réduire :',
  'then late = 1 − Φ({z}).': 'puis retard = 1 − Φ({z}).',
  'Chance of being late: {p}% (the pink part)': "Probabilité d'être en retard : {p} % (la partie rose)",

  // Boundary values (software testing)
  'Pass mark: {mark} (marks go from 0 to {max})': "Note d'admission : {mark} (les notes vont de 0 à {max})",
  '2-value': '2 valeurs',
  '3-value': '3 valeurs',
  Invalid: 'Invalide',
  Refused: 'Refusé',
  Admitted: 'Admis',
  invalid: 'invalide',
  refused: 'refusé',
  admitted: 'admis',
  'below 0': 'sous 0',
  '{a} to {b}': '{a} à {b}',
  'above {max}': 'au-dessus de {max}',
  'Test values ({n}):': 'Valeurs de test ({n}) :',

  // Binomial law (coins: heads = pile, as in the French lessons)
  'Coins (n):': 'Pièces (n) :',
  'Chance of heads (p):': 'Probabilité de pile (p) :',
  'Last flip:': 'Dernier lancer :',
  '{n} heads': '{n} piles',
  'not yet': 'pas encore',
  'Flip once': 'Lancer une fois',
  'Flip 100 times': 'Lancer 100 fois',
  'How often each number of heads came up': 'Combien de fois chaque nombre de piles est sorti',
  'Press a button to flip.': 'Appuie sur un bouton pour lancer.',
  '{rounds} rounds. Average heads: {avg}. Theory says n × p = {np}.': '{rounds} lancers. Moyenne de piles : {avg}. En théorie, n × p = {np}.',

  // Finite automata
  'ends with ab': 'finit par ab',
  'even number of a': 'nombre pair de a',
  'contains aa': 'contient aa',
  '0 nothing yet': '0 rien encore',
  '1 just read a': '1 vient de lire a',
  '2 just read ab': '2 vient de lire ab',
  'E even': 'P pair',
  'O odd': 'I impair',
  '0 no a yet': '0 pas encore de a',
  '1 one a': '1 un a',
  '2 aa seen': '2 aa vu',
  'Try aab (accepted) then add an a (rejected).': 'Essaie aab (accepté) puis ajoute un a (rejeté).',
  'Every a flips the state. b does nothing.': "Chaque a inverse l'état. b ne change rien.",
  'Once aa is seen you stay in state 2 forever.': "Une fois aa vu, tu restes dans l'état 2 pour toujours.",
  '{state} (final)': '{state} (final)',
  'you are here': 'tu es ici',
  'read a': 'lire a',
  'read b': 'lire b',
  undo: 'annuler',
  'Word:': 'Mot :',
  '(empty word)': '(mot vide)',
  'Path of states:': 'Chemin des états :',
  'The word is': 'Le mot est',
  ACCEPTED: 'ACCEPTÉ',
  rejected: 'rejeté',

  // Dijkstra
  'Dijkstra on a small weighted graph': 'Dijkstra sur un petit graphe pondéré',
  'Fix the closest vertex ({v})': 'Fixer le sommet le plus proche ({v})',
  'The number above each vertex is its best known distance from A. Filled vertices are final. Thick lines show the shortest paths found.':
    'Le nombre au-dessus de chaque sommet est sa meilleure distance connue depuis A. Les sommets remplis sont définitifs. Les traits épais montrent les plus courts chemins trouvés.',

  // Git
  'Two files are saved in the repository. Edit one to begin.': 'Deux fichiers sont enregistrés dans le dépôt. Modifie-en un pour commencer.',
  'You edited {name}. It is now "modified": the change lives only in the working directory.':
    'Tu as modifié {name}. Il est maintenant « modifié » : le changement existe seulement dans le répertoire de travail.',
  'git add {name}: a snapshot of {name} is placed in the staging area.': "git add {name} : un instantané de {name} est placé dans la zone d'index.",
  'git reset {name}: the file leaves the staging area but your edit is kept.':
    "git reset {name} : le fichier quitte la zone d'index mais ta modification est gardée.",
  'git commit does nothing: nothing is staged. Only staged files are committed.':
    "git commit ne fait rien : rien n'est indexé. Seuls les fichiers indexés sont commités.",
  'git commit: the staged snapshot is saved in the repository as commit {n}.':
    "git commit : l'instantané indexé est enregistré dans le dépôt comme commit {n}.",
  'Back to the start.': 'Retour au début.',
  'Initial commit': 'Commit initial',
  'edit {name}': 'modifier {name}',
  'Working directory (modified)': 'Répertoire de travail (modifié)',
  'Staging area (staged)': "Zone d'index (indexé)",
  'Repository (committed, unchanged)': 'Dépôt (commité, inchangé)',

  // SQL: GROUP BY, joins, WHERE (SQL and the table data stay as they are)
  'No GROUP BY': 'Sans GROUP BY',
  'One answer for the whole table:': 'Une seule réponse pour toute la table :',
  'removed by HAVING': 'retiré par HAVING',
  'The result has one row per bucket that survives.': 'Le résultat a une ligne par groupe qui reste.',
  'With ON condition': 'Avec la condition ON',
  'Forget the ON': 'Oublier le ON',
  'rows.': 'lignes.',
  'Each employee is paired with their own department only.': 'Chaque employé est associé uniquement à son propre département.',
  '{e} employees times {d} departments gives {n} rows. Most of them are wrong.':
    '{e} employés fois {d} départements donnent {n} lignes. La plupart sont fausses.',
  'Choose a condition:': 'Choisis une condition :',
  'of {n} rows returned.': 'lignes renvoyées sur {n}.',
  'BETWEEN includes both ends: 100 and 200 count.': 'BETWEEN inclut les deux bornes : 100 et 200 comptent.',
  '_ is exactly one character, so the second letter must be i.': '_ vaut exactement un caractère, donc la deuxième lettre doit être i.',
  'Comparing with = NULL is never true. Always write IS NULL.': "Comparer avec = NULL n'est jamais vrai. Écris toujours IS NULL.",
  'AND needs both parts to be true.': 'AND demande que les deux parties soient vraies.',
  'OR needs at least one part to be true.': "OR demande qu'au moins une partie soit vraie.",

  // Bayes
  'Students who know:': 'Étudiants qui savent :',
  'Choices per question:': 'Choix par question :',
  'Knew it:': 'Savaient :',
  'Guessed right:': 'Ont deviné juste :',
  '(1 in {m} of the {g} guessers)': '(1 sur {m} des {g} qui devinent)',
  'Guessed wrong:': 'Ont deviné faux :',
  '{correct} students answered right. Only {know} of them really knew, so {share}%.':
    '{correct} étudiants ont bien répondu. Seuls {know} savaient vraiment, donc {share} %.',

  // K-means
  'Course example': 'Exemple du cours',
  'Eight points': 'Huit points',
  'Scatter plot with two centroids': 'Nuage de points avec deux centroïdes',
  'next round': 'tour suivant',
  'Round {n}. Assign: {assign}. New centroids: {cents}.': 'Tour {n}. Affectation : {assign}. Nouveaux centroïdes : {cents}.',
  '{p} to {c}': '{p} dans {c}',
  and: 'et',
  'The centroids no longer move: converged.': 'Les centroïdes ne bougent plus : convergence atteinte.',
  'Start: C1 = ({c1}) and C2 = ({c2}). Press next round.': 'Départ : C1 = ({c1}) et C2 = ({c2}). Appuie sur tour suivant.',

  // Random numbers, Monte Carlo
  'The last value {v} was already seen. The sequence repeats with a': 'La dernière valeur {v} est déjà apparue. La suite se répète avec une',
  'period of {p}': 'période de {p}',
  '(at most m = {m}).': '(au plus m = {m}).',
  'Keep going.': 'Continue.',
  '+10 points': '+10 points',
  'Random points in a square with a quarter circle': 'Points au hasard dans un carré avec un quart de cercle',
  '{n} points, {inside} inside (blue). Estimate:': "{n} points, {inside} à l'intérieur (en bleu). Estimation :",
  '(real pi = 3.1416, error {e})': '(vrai pi = 3.1416, erreur {e})',

  // LL(1) parsing
  'empty cell M[{top}, {a}]: syntax error': 'case vide M[{top}, {a}] : erreur de syntaxe',
  'match $: accepted': 'dépiler $ : mot accepté',
  'match {a}': 'dépiler {a}',
  'expected {top}, found {a}: syntax error': 'attendu {top}, trouvé {a} : erreur de syntaxe',
  'Stack (top first)': 'Pile (sommet en premier)',
  'Input left': 'Entrée restante',
  stop: 'arrêt',

  // Loans
  'Loan V0 =': 'Emprunt V0 =',
  'Rate i =': 'Taux i =',
  'Years n =': 'Années n =',
  'Annuity a =': 'Annuité a =',
  'Total interest =': 'Intérêts totaux =',
  Year: 'Année',
  Interest: 'Intérêt',
  Amortisation: 'Amortissement',
  'Split of the annuity': "Partage de l'annuité",
  'Orange is interest, blue is amortisation. Interest shrinks and amortisation grows.':
    "L'orange est l'intérêt, le bleu l'amortissement. L'intérêt baisse et l'amortissement augmente.",

  // Loops (big O)
  'Items (n):': 'Éléments (n) :',
  'One loop:': 'Une boucle :',
  steps: 'étapes',
  'Loop inside a loop:': 'Boucle dans une boucle :',
  Play: 'Lancer',

  // Linear programming
  'Click a corner of the allowed region:': 'Clique sur un sommet de la région réalisable :',
  'Feasible region of the factory problem': "Région réalisable du problème de l'usine",
  'x1 (units of A)': 'x1 (unités de A)',
  'x2 (units of B)': 'x2 (unités de B)',
  'At ({x}, {y}) the profit is': 'En ({x}, {y}) le profit est',
  'This is the best corner.': "C'est le meilleur sommet.",
  'The best corner gives {best}.': 'Le meilleur sommet donne {best}.',

  // Minimax
  minimax: 'minimax',
  'alpha-beta': 'alpha-bêta',
  cut: 'coupé',
  Leaves: 'Feuilles',
  'With cuts, a node such as d shows a bound (8), not its true minimax value (5). The root is still exact.':
    'Avec les coupures, un nœud comme d affiche une borne (8), pas sa vraie valeur minimax (5). La racine reste exacte.',
  'Root value:': 'Valeur de la racine :',
  'Leaves looked at:': 'Feuilles examinées :',
  'of {n}.': 'sur {n}.',

  // Searching papers (big O)
  'Papers:': 'Copies :',
  'The bar shows the papers they still have to search.': "La barre montre les copies qu'il reste à fouiller.",
  'one by one': 'une par une',
  'half each time': 'la moitié à chaque fois',
  'Skip to the end': 'Aller à la fin',
  'Race again': 'Refaire la course',
  'Mariem: {a} looks. Yassine: {b} looks.': 'Mariem : {a} essais. Yassine : {b} essais.',
  'Mariem found it in {n} looks!': "Mariem l'a trouvée en {n} essais !",
  '{n} papers left': '{n} copies restantes',
  'Found!': 'Trouvée !',
  '{n} looks': '{n} essais',

  // Podium and team (counting)
  'Friends (n):': 'Amis (n) :',
  'Spots (p):': 'Places (p) :',
  'The friends': 'Les amis',
  'Podium: order matters': "Podium : l'ordre compte",
  'Place {n}': 'Place {n}',
  choices: 'choix',
  'different podiums': 'podiums différents',
  'Team: order does not matter': "Équipe : l'ordre ne compte pas",
  'The team {team} can stand on the podium in': "L'équipe {team} peut monter sur le podium de",
  'ways:': 'façons :',
  'Pick another team': 'Choisir une autre équipe',
  'Every team is counted {pf} times in the podiums, so teams = {podiums} ÷ {pf} = {teams}':
    'Chaque équipe est comptée {pf} fois dans les podiums, donc équipes = {podiums} ÷ {pf} = {teams}',

  // Precision and recall
  'Documents returned (k):': 'Documents renvoyés (k) :',
  '(relevant)': '(pertinent)',
  '(not relevant)': '(non pertinent)',
  'Relevant found:': 'Pertinents trouvés :',
  'of {n} in the collection.': 'sur {n} dans la collection.',
  'Precision =': 'Précision =',
  'Recall =': 'Rappel =',
  'Return more documents and recall can only go up, while precision usually drops.':
    'Renvoie plus de documents : le rappel ne peut que monter, alors que la précision baisse en général.',

  // Sorting
  start: 'départ',
  '{a} > {b}: swap': '{a} > {b} : échange',
  'in order: keep': "dans l'ordre : on garde",
  'looking for the minimum, best so far {v}': "recherche du minimum, meilleur pour l'instant {v}",
  'put {v} at position {i}': 'placer {v} en position {i}',
  '{a} > {k}: shift right': '{a} > {k} : décalage à droite',
  '{a} <= {k}: stop': '{a} <= {k} : arrêt',
  'insert {k} at position {i}': 'insérer {k} en position {i}',
  insertion: 'insertion',
  selection: 'sélection',
  bubble: 'bulles',
  'new list': 'nouvelle liste',
  'Comparisons so far:': "Comparaisons jusqu'ici :",
  'moves:': 'déplacements :',

  // Subnetting
  'Address:': 'Adresse :',
  'IPv4 address': 'Adresse IPv4',
  'Prefix length:': 'Longueur du préfixe :',
  'Prefix length': 'Longueur du préfixe',
  'Type a valid address such as 192.168.1.100.': 'Tape une adresse valide, par exemple 192.168.1.100.',
  Blue: 'Bleu',
  Orange: 'Orange',
  'network bits ({n}).': 'bits réseau ({n}).',
  'host bits ({n}).': 'bits hôte ({n}).',
  'Network address': 'Adresse réseau',
  'Broadcast address': 'Adresse de diffusion',
  'First host': 'Premier hôte',
  'Last host': 'Dernier hôte',
  'Usable hosts': 'Hôtes utilisables',

  // TF-IDF (the three example documents stay in English, like the table data in SQL)
  '"{word}" appears in': '« {word} » apparaît dans',
  'of {n} documents, so': 'des {n} documents, donc',
  'Doc {i}: "{d}".': 'Doc {i} : « {d} ».',
  'Words found in every document, like "the", always score 0. Rare words score high.':
    'Les mots présents dans tous les documents, comme « the », valent toujours 0. Les mots rares ont un score élevé.',
};
