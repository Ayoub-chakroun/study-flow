---
id: use-case-diagram
title: Diagrammes de cas d'utilisation
lang: fr
---

## Learn

Le **diagramme de cas d'utilisation** est la première étape de l'analyse UML. Il modélise ce dont les utilisateurs ont besoin du système. C'est une vue fonctionnelle, vue par l'utilisateur, sans rien de technique.

Chaque examen depuis 2024 a une question de cas d'utilisation sur 8 ou 9 points. Le texte est toujours une petite histoire, et tu la transformes en dessin avec une méthode fixe.

### Les trois éléments

- **Les acteurs** : des utilisateurs extérieurs au système. Un acteur peut être une personne, un matériel (capteur, distributeur) ou un autre système.
- **Le système** : un cadre (la frontière). Les acteurs sont hors du cadre, les cas d'utilisation à l'intérieur.
- **Les cas d'utilisation** : des fonctions du système visibles de l'extérieur. On les écrit dans une ellipse avec un verbe à l'infinitif, comme « Retirer de l'argent ».

### Les acteurs

- Un acteur est toujours **à l'extérieur** du système. Définir les acteurs, c'est aussi définir la frontière du système.
- Pense en **rôles**, pas en personnes. Ahmed, pompiste, qui fait le plein de sa propre voiture joue le rôle « client ».
- L'acteur **principal** déclenche le cas d'utilisation. L'acteur **secondaire** est sollicité par le système (un réseau bancaire, une imprimante).
- Une personne peut jouer plusieurs rôles, et un rôle peut être joué par plusieurs personnes.
- Dessine les acteurs principaux à gauche et les acteurs secondaires à droite. L'examen le note comme lisibilité.

<details><summary>Vérifie-toi : dans un magasin, la caisse imprime un ticket. L'imprimante est-elle un acteur ?</summary>

Non, si l'imprimante fait partie de la caisse que tu modélises. Elle est dans le cadre. Elle devient acteur secondaire seulement si le texte en fait un système extérieur, comme un réseau bancaire.

</details>

### Les relations

| Relation | Sens | Notation |
| --- | --- | --- |
| Association | un acteur peut déclencher un cas | un trait simple (un `*` veut dire plusieurs fois) |
| Inclusion | X a toujours besoin de Y. C'est obligatoire | flèche pointillée de X vers Y, `<<include>>` |
| Extension | Y peut ajouter un comportement à X. C'est facultatif, souvent sous condition | flèche pointillée du cas qui étend vers le cas étendu, `<<extend>>` |
| Généralisation | X est un cas particulier de Y et hérite de ses liens | flèche pleine à triangle vide |

La flèche pointe toujours vers le cas **utilisé** ou **étendu**. Pour l'inclusion, le cas de base pointe vers la partie dont il a besoin. Pour l'extension, la partie facultative pointe vers le cas de base.

### Exemple

<figure class="fig">
<svg viewBox="0 0 340 326" role="img" aria-label="Cas d'utilisation d'un distributeur">
<rect class="f-box" x="74" y="2" width="198" height="320" rx="6"/>
<text class="f-s f-b f-l" x="84" y="24.9">DAB</text>
<ellipse class="f-a" cx="173" cy="60" rx="88" ry="23"/>
<text class="f-m" x="173" y="64.9">Imprimer le ticket</text>
<ellipse class="f-a" cx="173" cy="136" rx="88" ry="23"/>
<text class="f-m" x="173" y="140.9">Retirer de l'argent</text>
<ellipse class="f-a" cx="173" cy="212" rx="88" ry="23"/>
<text class="f-m" x="173" y="216.9">S'authentifier</text>
<ellipse class="f-a" cx="173" cy="288" rx="88" ry="23"/>
<text class="f-m" x="173" y="292.9">Consulter le solde</text>
<path class="f-line f-dash" d="M173,84 L173.0,104.0"/>
<polygon class="f-head" points="173.0,112.0 167.0,101.0 179.0,101.0"/>
<text class="f-xs f-l" x="181" y="102.5">«extend»</text>
<path class="f-line f-dash" d="M173,160 L173.0,180.0"/>
<polygon class="f-head" points="173.0,188.0 167.0,177.0 179.0,177.0"/>
<text class="f-xs f-l" x="181" y="178.6">«include»</text>
<path class="f-line f-dash" d="M173,264 L173.0,244.0"/>
<polygon class="f-head" points="173.0,236.0 179.0,247.0 167.0,247.0"/>
<text class="f-xs f-l" x="181" y="254.6">«include»</text>
<circle class="f-ring" cx="39" cy="193" r="7"/>
<path class="f-rule" d="M39,200 V218 M27,207 H51 M29,232 L39,218 L49,232"/>
<text class="f-s" x="39" y="250.9">Client</text>
<path class="f-line" d="M51,204 L89,146 M51,212 L89,280"/>
<circle class="f-ring" cx="306" cy="103" r="7"/>
<path class="f-rule" d="M306,110 V128 M294,117 H318 M296,142 L306,128 L316,142"/>
<text class="f-s" x="306" y="160.9">Réseau</text>
<text class="f-s" x="306" y="177.9">bancaire</text>
<path class="f-line" d="M294,118 L259,138"/>
</svg>
</figure>

<p class="caption">L'authentification est incluse par les deux cas. Imprimer le ticket est une extension facultative du retrait.</p>

### Quelle relation ? Lis les mots-clés

Le texte de l'examen te donne la relation avec quelques mots. Apprends ce tableau par cœur : il décide de la plupart des points.

| Mots dans le texte | Relation | Flèche |
| --- | --- | --- |
| doit, obligatoirement, toujours, avant toute opération | inclusion | du cas de base vers le cas nécessaire |
| peut, éventuellement, de manière optionnelle, si, dans certains cas | extension | du cas facultatif vers le cas de base |
| soit ... soit, il existe deux types de, cas particulier | généralisation | du cas particulier vers le cas général |
| après avoir vérifié X, l'acteur peut faire Y | inclusion, si Y a toujours besoin de X | de Y vers X |
| après avoir fait X, l'acteur peut aussi faire Y | extension | de Y vers X |

Le DS 2025 dit « le client peut réserver une voiture après avoir vérifié sa disponibilité ». Réserver a toujours besoin de la vérification, donc Réserver inclut Vérifier la disponibilité. Le même DS dit « après la consultation, le gérant peut, de manière optionnelle, générer des rapports financiers ». Le rapport est facultatif, donc il étend Consulter les statistiques.

<details><summary>Vérifie-toi : « pour payer, le client doit saisir un code ». Inclusion ou extension ?</summary>

Inclusion. « Doit » veut dire que chaque paiement a besoin du code. La flèche va de Payer vers Saisir le code.

</details>

### La généralisation entre acteurs

Deux acteurs qui partagent des cas peuvent avoir un parent commun. L'enfant hérite de tous les liens du parent et ajoute les siens.

Dans la correction de l'examen 2024 sur la vie scolaire, un parent peut faire tout ce que fait un élève, et plus. Le prof dessine donc Parent comme une sorte d'Élève. La flèche est pleine, à triangle vide, vers l'acteur parent (ici Élève).

Utilise-la seulement si elle enlève des traits répétés. Avec deux acteurs et un seul cas commun, des traits simples sont plus clairs.

### Multiplicités et sens (chapitre 2)

- Une multiplicité **côté cas d'utilisation** (par exemple `1..n` près de « Transférer des fonds ») signifie qu'un acteur participe à plusieurs cas de ce type : en parallèle, l'un après l'autre ou à des moments différents.
- Une multiplicité **côté acteur** (par exemple `2..n` près de Joueur pour « Jouer aux cartes ») signifie qu'il faut plusieurs acteurs de ce type pour un même cas.
- Une flèche sur le trait acteur–cas indique qui démarre l'interaction. Sans flèche, l'interaction va dans les deux sens.
- Ne relie jamais deux cas d'utilisation par un trait simple, et ne dessine pas d'ordre dans le temps entre eux. Les traits simples servent seulement aux interactions acteur–cas.

### Description textuelle

Le diagramme est court exprès. Les détails vont dans une description textuelle de chaque cas. Le modèle du cours a ces parties :

- **Identification** : titre, résumé, acteurs, date et version.
- **Préconditions** : ce qui est vrai avant le début.
- **Scénario nominal** : le chemin normal, en étapes numérotées.
- **Scénarios alternatifs** : d'autres chemins qui réussissent, notés A1, A2.
- **Scénarios d'erreur** : les chemins qui échouent, notés E1, E2.
- **Postconditions** : ce qui est vrai à la fin.

Chaque étape dit qui agit : « Le client ... », « Le système ... ». Une alternative dit où elle démarre et où elle rejoint : « A1 démarre au point 3, rejoint le point 5 ».

Voici « Réserver une voiture en ligne » du DS 2025.

- **Acteurs** : Client (principal).
- **Précondition** : le client est authentifié.
- **Scénario nominal** :
  1. Le client choisit une voiture et les dates.
  2. Le système vérifie que la voiture est libre à ces dates.
  3. Le système affiche le prix.
  4. Le client confirme la réservation.
  5. Le système enregistre la réservation et affiche une confirmation.
- **A1, imprimer le reçu** : démarre au point 5. Le client demande le reçu et le système l'imprime.
- **E1, voiture indisponible** : démarre au point 2. Le système indique que la voiture est prise et le cas se termine.
- **Postcondition** : la réservation est enregistrée et la voiture est bloquée pour ces dates.

### Conseils

- Pas plus de 6 à 8 cas par diagramme. Si le texte en a plus, fais un diagramme par acteur, comme plus bas.
- N'utilise les relations que si le texte les demande.
- Ce n'est pas l'inventaire de toutes les fonctions. Garde les principales.

### Exemple résolu : la gestion des emprunts (DS 2026)

**Énoncé.** Une entreprise prête du matériel informatique à ses employés. Le gestionnaire de stock gère le catalogue : ajouter de nouveaux équipements, retirer du matériel défectueux, modifier les fiches techniques. Il traite les demandes d'emprunt : il consulte les demandes en attente et peut les valider ou les refuser. Le collaborateur consulte le catalogue, fait une demande d'emprunt, consulte l'historique de ses emprunts et annule une demande pas encore validée. Les deux doivent obligatoirement s'authentifier. Sans compte, ils remplissent un formulaire d'inscription, validé par l'annuaire LDAP de l'entreprise. Identifie les acteurs, puis élabore le diagramme.

**Étape 1 : les acteurs.** Les personnes hors de l'application qui l'utilisent : Collaborateur et Gestionnaire de stock. Les deux déclenchent des cas, donc ils sont principaux. L'annuaire LDAP est un système extérieur appelé par l'application : c'est un acteur secondaire.

**Étape 2 : s'inscrire est un objectif des deux.** Quelqu'un sans compte ouvre l'application pour s'inscrire. S'inscrire est donc un cas à part, relié aux deux acteurs. La correction du professeur le dessine ainsi.

**Étape 3 : une ellipse par objectif.** Collaborateur : Consulter le catalogue, Demander un emprunt, Consulter l'historique, Annuler une demande. Gestionnaire : Gérer le catalogue, Traiter les demandes. Communs : S'authentifier, S'inscrire.

**Étape 4 : « doivent obligatoirement s'authentifier ».** « Obligatoirement » veut dire toujours : chaque cas **inclut** S'authentifier.

**Étape 5 : « validée par l'annuaire LDAP ».** Un système extérieur termine l'inscription, donc l'annuaire LDAP est un acteur secondaire. Il est relié à S'inscrire par un trait simple.

**Étape 6 : « ajouter, retirer, modifier ».** Trois façons particulières de gérer le catalogue. Chacune est une **généralisation** vers Gérer le catalogue.

**Étape 7 : « consulte ... et peut valider ou refuser ».** Valider et refuser sont deux sortes de traitement, donc chacun est une **généralisation** vers Traiter les demandes. Les deux ont d'abord besoin de la liste, donc chacun **inclut** Consulter les demandes en attente.

<figure class="fig">
<svg viewBox="0 0 410 346" role="img" aria-label="Cas d’utilisation du collaborateur">
<rect class="f-box" x="90" y="4" width="316" height="338" rx="6"/>
<text class="f-s f-b f-l" x="100" y="26.9">Gestion des emprunts</text>
<path class="f-line" d="M47,179 L153.7,89.4"/>
<path class="f-line" d="M47,179 L123.8,159.4"/>
<path class="f-line" d="M47,179 L129,205.9"/>
<path class="f-line" d="M47,179 L155.8,278.2"/>
<path class="f-line f-dash" d="M216.8,88.9 L307.3,157.7"/>
<polygon class="f-head" points="316.1,164.3 303.7,162.4 311,152.9"/>
<path class="f-line f-dash" d="M244.3,159.3 L283.1,169.1"/>
<polygon class="f-head" points="293.8,171.8 281.6,174.9 284.6,163.3"/>
<path class="f-line f-dash" d="M244.3,208.7 L283.1,198.9"/>
<polygon class="f-head" points="293.8,196.2 284.6,204.7 281.6,193.1"/>
<path class="f-line f-dash" d="M216.8,279.1 L307.3,210.3"/>
<polygon class="f-head" points="316.1,203.7 311,215.1 303.7,205.6"/>
<ellipse class="f-a" cx="184" cy="64" rx="72" ry="28"/>
<text class="f-m" x="184" y="60.4">Consulter le</text>
<text class="f-m" x="184" y="77.4">catalogue</text>
<ellipse class="f-a" cx="184" cy="144" rx="72" ry="28"/>
<text class="f-m" x="184" y="140.4">Demander</text>
<text class="f-m" x="184" y="157.4">un emprunt</text>
<ellipse class="f-a" cx="184" cy="224" rx="72" ry="28"/>
<text class="f-m" x="184" y="220.4">Consulter</text>
<text class="f-m" x="184" y="237.4">l’historique</text>
<ellipse class="f-a" cx="184" cy="304" rx="72" ry="28"/>
<text class="f-m" x="184" y="300.4">Annuler une</text>
<text class="f-m" x="184" y="317.4">demande</text>
<ellipse class="f-a" cx="342" cy="184" rx="58" ry="22"/>
<text class="f-m" x="342" y="188.9">S’authentifier</text>
<circle class="f-ring" cx="34" cy="164" r="7"/>
<path class="f-rule" d="M34,171 V189 M22,178 H46 M24,203 L34,189 L44,203"/>
<text class="f-s" x="34" y="221.9">Collaborateur</text>
<text class="f-xs f-halo" x="271.4" y="126.9">«include»</text>
<text class="f-xs f-halo" x="269" y="162">«include»</text>
<text class="f-xs f-halo" x="269" y="219">«include»</text>
<text class="f-xs f-halo" x="271.4" y="254.1">«include»</text>
</svg>
</figure>
<p class="caption">Partie 1 du dessin, le collaborateur. Chaque cas inclut S’authentifier.</p>

<figure class="fig">
<svg viewBox="0 0 410 620" role="img" aria-label="Cas d’utilisation du gestionnaire de stock">
<rect class="f-box" x="90" y="4" width="316" height="612" rx="6"/>
<text class="f-s f-b f-l" x="100" y="26.9">Gestion des emprunts</text>
<path class="f-line" d="M47,235 L144.2,136.2"/>
<path class="f-line" d="M47,235 L180.9,344.6"/>
<path class="f-line" d="M282.8,71 L237.9,86.5"/>
<polygon class="f-hol" points="224.6,91.1 235.3,79 240.5,94.1"/>
<path class="f-line" d="M271.1,118.7 L256.1,117.4"/>
<polygon class="f-hol" points="242.1,116.2 256.8,109.5 255.4,125.4"/>
<path class="f-line" d="M291.3,172.9 L226,139.1"/>
<polygon class="f-hol" points="213.6,132.6 229.7,132 222.4,146.2"/>
<path class="f-line f-dash" d="M196.2,136.2 L307.7,247.7"/>
<polygon class="f-head" points="315.4,255.4 303.4,251.9 311.9,243.4"/>
<path class="f-line f-dash" d="M245,344.9 L301.3,302.3"/>
<polygon class="f-head" points="310,295.7 304.9,307.1 297.7,297.5"/>
<path class="f-line" d="M167.5,437.5 L186.4,408.9"/>
<polygon class="f-hol" points="194.1,397.2 193.1,413.3 179.7,404.4"/>
<path class="f-line" d="M258,437.6 L238.3,408.7"/>
<polygon class="f-hol" points="230.5,397.1 245,404.2 231.7,413.2"/>
<path class="f-line f-dash" d="M166.2,490.7 L185.2,521.9"/>
<polygon class="f-head" points="190.9,531.3 180.1,525.1 190.3,518.8"/>
<path class="f-line f-dash" d="M259.3,490.6 L239.5,522.1"/>
<polygon class="f-head" points="233.7,531.4 234.5,518.9 244.6,525.3"/>
<ellipse class="f-a" cx="170" cy="110" rx="74" ry="28"/>
<text class="f-m" x="170" y="106.4">Gérer le</text>
<text class="f-m" x="170" y="123.4">catalogue</text>
<ellipse class="f-a" cx="332" cy="54" rx="62" ry="28"/>
<text class="f-m" x="332" y="50.4">Ajouter un</text>
<text class="f-m" x="332" y="67.4">équipement</text>
<ellipse class="f-a" cx="332" cy="124" rx="62" ry="28"/>
<text class="f-m" x="332" y="120.4">Retirer du</text>
<text class="f-m" x="332" y="137.4">matériel</text>
<ellipse class="f-a" cx="332" cy="194" rx="62" ry="28"/>
<text class="f-m" x="332" y="190.4">Modifier une</text>
<text class="f-m" x="332" y="207.4">fiche</text>
<ellipse class="f-a" cx="336" cy="276" rx="58" ry="22"/>
<text class="f-m" x="336" y="280.9">S’authentifier</text>
<ellipse class="f-a" cx="212" cy="370" rx="74" ry="28"/>
<text class="f-m" x="212" y="366.4">Traiter les</text>
<text class="f-m" x="212" y="383.4">demandes</text>
<ellipse class="f-a" cx="150" cy="464" rx="54" ry="28"/>
<text class="f-m" x="150" y="460.4">Valider une</text>
<text class="f-m" x="150" y="477.4">demande</text>
<ellipse class="f-a" cx="276" cy="464" rx="54" ry="28"/>
<text class="f-m" x="276" y="460.4">Refuser une</text>
<text class="f-m" x="276" y="477.4">demande</text>
<ellipse class="f-a" cx="212" cy="566" rx="78" ry="36"/>
<text class="f-m" x="212" y="553.9">Consulter les</text>
<text class="f-m" x="212" y="570.9">demandes</text>
<text class="f-m" x="212" y="587.9">en attente</text>
<circle class="f-ring" cx="34" cy="220" r="7"/>
<path class="f-rule" d="M34,227 V245 M22,234 H46 M24,259 L34,245 L44,259"/>
<text class="f-s" x="34" y="277.9">Gestionnaire</text>
<text class="f-s" x="34" y="294.9">de stock</text>
<text class="f-xs f-halo" x="253.8" y="220.3">«include»</text>
<text class="f-xs f-halo" x="243.5" y="320.8">«include»</text>
<text class="f-xs f-halo" x="144.6" y="515.5">«include»</text>
<text class="f-xs f-halo" x="280.5" y="515.5">«include»</text>
</svg>
</figure>
<p class="caption">Partie 2 du même dessin. Ajouter, Retirer et Modifier sont des cas particuliers de Gérer le catalogue. Valider et Refuser sont des cas particuliers de Traiter, et chacun inclut Consulter les demandes en attente.</p>

<figure class="fig">
<svg viewBox="0 0 410 200" role="img" aria-label="S’inscrire, commun aux deux acteurs et validé par l’annuaire LDAP">
<rect class="f-box" x="90" y="4" width="230" height="190" rx="6"/>
<text class="f-s f-b f-l" x="100" y="26.9">Gestion des emprunts</text>
<path class="f-line" d="M47,31 L162.5,78.5"/>
<path class="f-line" d="M47,127 L145.6,107.7"/>
<path class="f-line" d="M357,85 L273.2,91.1"/>
<ellipse class="f-a" cx="205" cy="96" rx="70" ry="22"/>
<text class="f-m" x="205" y="100.9">S’inscrire</text>
<circle class="f-ring" cx="34" cy="16" r="7"/>
<path class="f-rule" d="M34,23 V41 M22,30 H46 M24,55 L34,41 L44,55"/>
<text class="f-s" x="34" y="73.9">Collaborateur</text>
<circle class="f-ring" cx="34" cy="112" r="7"/>
<path class="f-rule" d="M34,119 V137 M22,126 H46 M24,151 L34,137 L44,151"/>
<text class="f-s" x="34" y="169.9">Gestionnaire</text>
<text class="f-s" x="34" y="186.9">de stock</text>
<circle class="f-ring" cx="370" cy="70" r="7"/>
<path class="f-rule" d="M370,77 V95 M358,84 H382 M360,109 L370,95 L380,109"/>
<text class="f-s" x="370" y="127.9">Annuaire</text>
<text class="f-s" x="370" y="144.9">LDAP</text>
</svg>
</figure>
<p class="caption">Partie 3 du même dessin. Les deux acteurs peuvent s’inscrire, et l’annuaire LDAP valide le nouveau compte.</p>


Dans ce DS, la correction dessine les flèches d'inclusion de S'authentifier vers les cas. Toutes les autres corrections et le cours les dessinent du cas vers S'authentifier. Dessine-les ainsi.

**Vérifie le résultat.** Chaque phrase du texte a donné un élément. Aucune flèche entre deux cas n'est sans stéréotype. L'acteur secondaire est à droite, les acteurs principaux à gauche.

### Erreurs fréquentes

- **Faire d'une partie du système un acteur.** Un bouton, un écran ou une base de données sont dans le cadre.
- **Inverser les flèches d'inclusion et d'extension.** Inclusion : de la base vers la partie nécessaire. Extension : de la partie facultative vers la base.
- **Mettre une inclusion pour « peut ».** « Peut » n'est jamais obligatoire, donc c'est une extension.
- **Relier deux cas par un trait simple.** Les traits simples vont seulement entre un acteur et un cas.
- **Dessiner des étapes comme des cas.** « Cliquer sur OK » ou « enregistrer en base » est une étape, pas un objectif.
- **Oublier le cadre et son nom.** Le cadre est la frontière du système et rapporte des points.
- **Ajouter des cas que le texte ne cite pas.** Modélise seulement l'histoire donnée.

### En une phrase

Mets les acteurs hors du cadre et leurs objectifs dedans, puis laisse les mots-clés choisir l'inclusion (toujours), l'extension (peut) ou la généralisation (sortes de).

## Learn (beginner)

### Ce que tu sauras faire

- Trouver les acteurs dans un énoncé et dire s'ils sont principaux ou secondaires.
- Transformer chaque objectif en ellipse nommée par un verbe.
- Choisir inclusion, extension ou généralisation à partir des mots du texte.
- Dessiner tout le diagramme pour qu'il reste lisible.
- Écrire la description textuelle d'un cas.

### Étape 1 : dessine le cadre et trouve les acteurs

Dessine un grand rectangle et écris le nom du système en haut. Tout ce que le système fait va dedans.

Lis le texte et entoure chaque **qui** : le gérant, l'employé, le client. Ce sont les acteurs, dessinés en bonhommes hors du cadre. Demande « quel rôle ? » et pas « quelle personne ? ».

Un acteur peut aussi être une machine ou un autre logiciel, comme un réseau bancaire ou un annuaire LDAP. Si le système l'appelle pour finir un travail, c'est un acteur **secondaire**. Mets-le à droite.

<details><summary>Essaie : « le client paie par carte et la banque autorise le paiement ». Qui sont les acteurs ?</summary>

Le client est acteur principal : il lance le paiement. La banque est acteur secondaire : le système l'appelle pour autoriser. La carte n'est pas un acteur, c'est juste une donnée.

</details>

### Étape 2 : une ellipse par objectif

Un cas d'utilisation est un objectif que l'acteur peut atteindre, comme « Demander un emprunt ». Écris-le dans une ellipse dans le cadre. Commence le nom par un verbe.

Teste chaque objectif avec une question : « l'acteur serait-il content si seulement ça était fait ? ». Si oui, c'est un cas. Si non, c'est une étape d'un cas plus grand.

<details><summary>Essaie : « Saisir le mot de passe ». Cas ou étape ?</summary>

Une étape. Personne n'ouvre l'application juste pour taper un mot de passe. Elle fait partie de « S'authentifier », qui est un cas.

</details>

### Étape 3 : relie les acteurs par des traits simples

Trace un trait simple de chaque acteur vers chaque cas qu'il déclenche. Ne mets pas de flèche sur ces traits, sauf si le texte dit qui démarre.

Ne trace jamais de trait simple entre deux ellipses. Deux ellipses se relient seulement par inclusion, extension ou généralisation.

### Étape 4 : « toujours » donne une inclusion

Quand le texte dit **doit**, **obligatoirement** ou **avant toute opération**, le cas a besoin d'un autre cas à chaque fois. Trace une flèche pointillée du cas de base vers le cas nécessaire et écris «include».

Pense au cinéma : tu ne peux pas voir le film sans billet. Voir le film inclut Acheter un billet.

<details><summary>Essaie : « toute opération demande que l'agent s'authentifie ». Quelles flèches ?</summary>

Une flèche «include» de chaque opération vers S'authentifier. Les flèches pointent vers S'authentifier, car c'est la partie dont chaque opération a besoin.

</details>

### Étape 5 : « peut » donne une extension

Quand le texte dit **peut**, **éventuellement**, **de manière optionnelle**, **si** ou **dans certains cas**, le cas en plus n'arrive que parfois. Trace une flèche pointillée du cas facultatif vers le cas de base et écris «extend».

Au cinéma, tu peux acheter du pop-corn. Acheter du pop-corn étend Voir le film. La flèche pointe vers le film, car le pop-corn est le bonus.

<details><summary>Essaie : « le client peut optionnellement imprimer le reçu de réservation ». Quelle flèche ?</summary>

Imprimer le reçu «extend» Réserver une voiture, avec la flèche d'Imprimer vers Réserver. Imprimer est facultatif.

</details>

### Étape 6 : « sortes de » donne une généralisation

Parfois le texte liste des façons particulières de faire une chose, comme « ajouter, retirer ou modifier du matériel ». Trace une flèche pleine à triangle vide de chaque cas particulier vers le cas général.

La même flèche marche entre acteurs. Si deux acteurs partagent les mêmes cas, ils peuvent être des sortes d'un acteur parent.

### Étape 7 : écris le texte derrière une ellipse

Certains examens demandent la description d'un cas. Utilise le modèle : acteurs, précondition, étapes nominales numérotées, alternatives A1, erreurs E1, postcondition.

Numérote chaque étape et commence-la par qui agit. « Le client choisit une voiture. » « Le système vérifie les dates. » Chaque alternative dit à quelle étape elle démarre.

### Méthode pour l'examen : diagramme de cas à partir d'un texte

1. Dessine le cadre et nomme le système.
2. Entoure les acteurs. Les personnes à gauche, les systèmes extérieurs à droite.
3. Réponds d'abord à la question 1 : liste les acteurs, principaux ou secondaires.
4. Souligne chaque objectif et dessine une ellipse par objectif, nommée par un verbe.
5. Relie chaque acteur à ses cas par des traits simples.
6. « Doit » ou « obligatoirement » : «include», de la base vers le cas nécessaire.
7. « Peut », « éventuellement » ou « si » : «extend», du cas facultatif vers la base.
8. « Sortes de » ou une liste de variantes : généralisation, du particulier vers le général.
9. Trop de cas ? Fais un diagramme par acteur et répète les cas communs.
10. Vérifie : chaque phrase utilisée, rien d'inventé, chaque flèche pointillée a un stéréotype.

### Méthode pour l'examen : description textuelle

1. Titre, acteurs, court résumé.
2. Précondition : ce qui doit être vrai avant.
3. Scénario nominal : étapes numérotées, chacune commence par qui agit.
4. Alternatives A1, A2 : où elles démarrent et où elles rejoignent.
5. Erreurs E1, E2 : où elles démarrent et comment le cas se termine.
6. Postcondition : ce qui est vrai après un succès.

### Exercice type examen, résolu lentement

**Texte (DS 2025).** Une agence de location de voitures utilise une application. Le gérant gère les voitures : il ajoute de nouvelles voitures et modifie leurs informations. Il consulte les statistiques de location et, après la consultation, peut de manière optionnelle générer des rapports financiers. L'employé enregistre une location, enregistre un retour de véhicule, facture le client et consulte la disponibilité des voitures. Le client réserve une voiture en ligne après avoir vérifié sa disponibilité, consulte les tarifs, annule une réservation et accède à son historique. Il peut optionnellement imprimer le reçu de réservation. Le client, le gérant et les employés doivent obligatoirement s'authentifier avant toute opération. Identifie les acteurs et élabore le diagramme.

**Décision 1 : les acteurs.** Trois personnes utilisent l'application : Gérant, Employé, Client. Les trois déclenchent des cas, donc tous sont principaux. Aucun système extérieur n'est cité, donc pas d'acteur secondaire.

**Décision 2 : les objectifs du gérant.** La correction les met tous sous un seul cas, Gérer les voitures. Ajouter une voiture, Modifier une voiture et Consulter les statistiques sont ses cas particuliers, dessinés en généralisation.

**Décision 3 : « peut de manière optionnelle générer des rapports ».** « Optionnelle » donne une extension. Générer un rapport financier étend Consulter les statistiques.

<figure class="fig">
<svg viewBox="0 0 410 390" role="img" aria-label="Cas d’utilisation du gérant">
<rect class="f-box" x="90" y="4" width="316" height="382" rx="6"/>
<text class="f-s f-b f-l" x="100" y="26.9">Location de voitures</text>
<path class="f-line" d="M47,55 L99.4,58.7"/>
<path class="f-line" d="M147.2,133.1 L159.1,104.6"/>
<polygon class="f-hol" points="164.5,91.7 166.5,107.7 151.7,101.5"/>
<path class="f-line" d="M219.8,134.2 L200.5,103.2"/>
<polygon class="f-hol" points="193.1,91.3 207.3,99 193.7,107.4"/>
<path class="f-line" d="M176,222 L176,106"/>
<polygon class="f-hol" points="176,92 184,106 168,106"/>
<path class="f-line f-dash" d="M176,312 L176,289"/>
<polygon class="f-head" points="176,278 182,289 170,289"/>
<path class="f-line f-dash" d="M218.9,87.4 L311,137.6"/>
<polygon class="f-head" points="320.6,142.9 308.1,142.9 313.8,132.3"/>
<ellipse class="f-a" cx="176" cy="64" rx="78" ry="28"/>
<text class="f-m" x="176" y="60.4">Gérer les</text>
<text class="f-m" x="176" y="77.4">voitures</text>
<ellipse class="f-a" cx="136" cy="160" rx="40" ry="28"/>
<text class="f-m" x="136" y="156.4">Ajouter</text>
<text class="f-m" x="136" y="173.4">voiture</text>
<ellipse class="f-a" cx="236" cy="160" rx="42" ry="28"/>
<text class="f-m" x="236" y="156.4">Modifier</text>
<text class="f-m" x="236" y="173.4">infos</text>
<ellipse class="f-a" cx="176" cy="250" rx="78" ry="28"/>
<text class="f-m" x="176" y="246.4">Consulter les</text>
<text class="f-m" x="176" y="263.4">statistiques</text>
<ellipse class="f-a" cx="176" cy="340" rx="78" ry="28"/>
<text class="f-m" x="176" y="336.4">Générer un</text>
<text class="f-m" x="176" y="353.4">rapport financier</text>
<ellipse class="f-a" cx="352" cy="160" rx="50" ry="22"/>
<text class="f-m" x="352" y="164.9">S’authentifier</text>
<circle class="f-ring" cx="34" cy="40" r="7"/>
<path class="f-rule" d="M34,47 V65 M22,54 H46 M24,79 L34,65 L44,79"/>
<text class="f-s" x="34" y="97.9">Gérant</text>
<text class="f-xs f-halo" x="210" y="299.5">«extend»</text>
<text class="f-xs f-halo" x="301.9" y="115.2">«include»</text>
</svg>
</figure>
<p class="caption">Le gérant. Ajouter, Modifier et Consulter les statistiques sont des cas particuliers de Gérer les voitures. Le rapport est facultatif après les statistiques.</p>

**Décision 4 : les objectifs de l'employé.** « Enregistrer des informations telles qu'une location ou un retour » donne un cas, Enregistrer les infos, avec deux cas particuliers : Location et Retour. Facturer le client et Consulter la disponibilité sont des objectifs simples.

<figure class="fig">
<svg viewBox="0 0 410 376" role="img" aria-label="Cas d’utilisation de l’employé">
<rect class="f-box" x="90" y="4" width="316" height="368" rx="6"/>
<text class="f-s f-b f-l" x="100" y="26.9">Location de voitures</text>
<path class="f-line" d="M47,229 L159.5,135.4"/>
<path class="f-line" d="M47,229 L122.6,240.1"/>
<path class="f-line" d="M47,229 L155.3,305.5"/>
<path class="f-line" d="M300.4,70.3 L256,86.2"/>
<polygon class="f-hol" points="242.8,91 253.3,78.7 258.7,93.8"/>
<path class="f-line" d="M296,138.3 L262.9,129.4"/>
<polygon class="f-hol" points="249.4,125.8 265,121.7 260.8,137.2"/>
<path class="f-line f-dash" d="M212.5,136.6 L317.3,260.7"/>
<polygon class="f-head" points="324.4,269.1 312.7,264.6 321.9,256.8"/>
<path class="f-line f-dash" d="M249.6,265.7 L284.8,275"/>
<polygon class="f-head" points="295.5,277.8 283.3,280.8 286.4,269.2"/>
<path class="f-line f-dash" d="M249.6,314.3 L284.8,305"/>
<polygon class="f-head" points="295.5,302.2 286.4,310.8 283.3,299.2"/>
<ellipse class="f-a" cx="190" cy="110" rx="72" ry="28"/>
<text class="f-m" x="190" y="106.4">Enregistrer</text>
<text class="f-m" x="190" y="123.4">les infos</text>
<ellipse class="f-a" cx="340" cy="56" rx="52" ry="22"/>
<text class="f-m" x="340" y="60.9">Location</text>
<ellipse class="f-a" cx="340" cy="150" rx="52" ry="22"/>
<text class="f-m" x="340" y="154.9">Retour</text>
<ellipse class="f-a" cx="190" cy="250" rx="72" ry="28"/>
<text class="f-m" x="190" y="246.4">Facturer</text>
<text class="f-m" x="190" y="263.4">le client</text>
<ellipse class="f-a" cx="190" cy="330" rx="72" ry="28"/>
<text class="f-m" x="190" y="326.4">Consulter la</text>
<text class="f-m" x="190" y="343.4">disponibilité</text>
<ellipse class="f-a" cx="342" cy="290" rx="56" ry="22"/>
<text class="f-m" x="342" y="294.9">S’authentifier</text>
<circle class="f-ring" cx="34" cy="214" r="7"/>
<path class="f-rule" d="M34,221 V239 M22,228 H46 M24,253 L34,239 L44,253"/>
<text class="f-s" x="34" y="271.9">Employé</text>
<text class="f-xs f-halo" x="251.8" y="223.3">«include»</text>
<text class="f-xs f-halo" x="272.6" y="266.2">«include»</text>
<text class="f-xs f-halo" x="272.6" y="326.8">«include»</text>
</svg>
</figure>
<p class="caption">L’employé. Location et Retour sont des cas particuliers de Enregistrer les infos. Chaque cas relié à l’employé inclut S’authentifier.</p>

**Décision 5 : « réserve après avoir vérifié la disponibilité ».** Réserver a toujours besoin de la vérification, donc Réserver une voiture en ligne inclut Vérifier la disponibilité. « Peut optionnellement imprimer » donne Imprimer le reçu étend Réserver.

**Décision 6 : « doivent obligatoirement s'authentifier avec un identifiant et mot de passe ».** « Obligatoirement » donne une inclusion : chaque cas relié à un acteur inclut S'authentifier. La correction donne aussi à S'authentifier deux cas inclus, Identifiant et Mot de passe.

La correction est un seul diagramme. Ici il est découpé en une image par acteur pour tenir sur un écran de téléphone.

<figure class="fig">
<svg viewBox="0 0 410 396" role="img" aria-label="Cas d’utilisation du client">
<rect class="f-box" x="90" y="4" width="316" height="388" rx="6"/>
<text class="f-s f-b f-l" x="100" y="26.9">Location de voitures</text>
<path class="f-line" d="M47,205 L167.6,86"/>
<path class="f-line" d="M47,205 L124.4,197.1"/>
<path class="f-line" d="M47,205 L146.5,249"/>
<path class="f-line" d="M47,205 L167.6,324"/>
<path class="f-line f-dash" d="M309.9,128.6 L243,89"/>
<polygon class="f-head" points="233.5,83.4 246,83.8 239.9,94.2"/>
<path class="f-line f-dash" d="M266,60 L279,60"/>
<polygon class="f-head" points="290,60 279,66 279,54"/>
<path class="f-line f-dash" d="M213.5,87 L324.2,239.9"/>
<polygon class="f-head" points="330.7,248.8 319.4,243.4 329.1,236.4"/>
<path class="f-line f-dash" d="M236.8,212.5 L302.8,247.2"/>
<polygon class="f-head" points="312.5,252.4 300,252.6 305.6,241.9"/>
<path class="f-line f-dash" d="M266,270 L279,270"/>
<polygon class="f-head" points="290,270 279,276 279,264"/>
<path class="f-line f-dash" d="M236.8,327.5 L302.8,292.8"/>
<polygon class="f-head" points="312.5,287.6 305.6,298.1 300,287.4"/>
<ellipse class="f-a" cx="194" cy="60" rx="72" ry="28"/>
<text class="f-m" x="194" y="56.4">Réserver une</text>
<text class="f-m" x="194" y="73.4">voiture en ligne</text>
<ellipse class="f-a" cx="346" cy="150" rx="56" ry="28"/>
<text class="f-m" x="346" y="146.4">Imprimer</text>
<text class="f-m" x="346" y="163.4">le reçu</text>
<ellipse class="f-a" cx="194" cy="190" rx="72" ry="28"/>
<text class="f-m" x="194" y="186.4">Consulter</text>
<text class="f-m" x="194" y="203.4">les tarifs</text>
<ellipse class="f-a" cx="194" cy="270" rx="72" ry="28"/>
<text class="f-m" x="194" y="266.4">Annuler une</text>
<text class="f-m" x="194" y="283.4">réservation</text>
<ellipse class="f-a" cx="194" cy="350" rx="72" ry="28"/>
<text class="f-m" x="194" y="346.4">Consulter</text>
<text class="f-m" x="194" y="363.4">l’historique</text>
<ellipse class="f-a" cx="346" cy="60" rx="56" ry="28"/>
<text class="f-m" x="346" y="56.4">Vérifier la</text>
<text class="f-m" x="346" y="73.4">disponibilité</text>
<ellipse class="f-a" cx="346" cy="270" rx="56" ry="22"/>
<text class="f-m" x="346" y="274.9">S’authentifier</text>
<circle class="f-ring" cx="34" cy="190" r="7"/>
<path class="f-rule" d="M34,197 V215 M22,204 H46 M24,229 L34,215 L44,229"/>
<text class="f-s" x="34" y="247.9">Client</text>
<text class="f-xs f-halo" x="285.7" y="98.5">«extend»</text>
<text class="f-xs f-halo" x="278" y="44.5">«include»</text>
<text class="f-xs f-halo" x="217.7" y="147.7">«include»</text>
<text class="f-xs f-halo" x="274.6" y="228.9">«include»</text>
<text class="f-xs f-halo" x="278" y="286.5">«include»</text>
<text class="f-xs f-halo" x="278.4" y="322.1">«include»</text>
</svg>
</figure>
<p class="caption">Le client. Réserver vérifie toujours la disponibilité d’abord. Imprimer le reçu est facultatif.</p>

<figure class="fig">
<svg viewBox="0 0 410 140" role="img" aria-label="S’authentifier et ses deux cas inclus">
<rect class="f-box" x="4" y="4" width="402" height="132" rx="6"/>
<text class="f-s f-b f-l" x="14" y="26.9">Location de voitures</text>
<path class="f-line f-dash" d="M210,56.7 L264.5,46.4"/>
<polygon class="f-head" points="275.3,44.3 265.6,52.3 263.3,40.5"/>
<path class="f-line f-dash" d="M209.1,79.8 L265.2,91"/>
<polygon class="f-head" points="276,93.2 264,96.9 266.4,85.2"/>
<ellipse class="f-a" cx="150" cy="68" rx="70" ry="22"/>
<text class="f-m" x="150" y="72.9">S’authentifier</text>
<ellipse class="f-a" cx="330" cy="34" rx="62" ry="22"/>
<text class="f-m" x="330" y="38.9">Identifiant</text>
<ellipse class="f-a" cx="330" cy="104" rx="62" ry="22"/>
<text class="f-m" x="330" y="108.9">Mot de passe</text>
<text class="f-xs f-halo" x="242.6" y="45">«include»</text>
<text class="f-xs f-halo" x="242.5" y="107">«include»</text>
</svg>
</figure>
<p class="caption">S’authentifier, partagé par les trois acteurs. Il inclut toujours la saisie de l’identifiant et du mot de passe.</p>

**Vérification.** Chaque verbe du texte a son ellipse. « Optionnellement » a donné deux extensions. « Après avoir vérifié » et « obligatoirement » ont donné des inclusions. Aucun cas inventé, et aucun trait simple entre deux ellipses.

### À retenir

- Les acteurs restent hors du cadre. Principaux à gauche, secondaires à droite.
- Une ellipse par objectif, nommée par un verbe.
- Doit ou obligatoirement : inclusion, flèche de la base vers le cas nécessaire.
- Peut, éventuellement ou si : extension, flèche du cas facultatif vers la base.
- Sortes de : généralisation, triangle vide sur le cas général.
- Jamais de trait simple entre deux ellipses.

## Key points

- Diagramme de cas d'utilisation : acteurs, frontière du système, cas d'utilisation.
- Un acteur est extérieur au système et se définit par un rôle.
- L'acteur principal déclenche le cas. L'acteur secondaire est sollicité par lui.
- L'inclusion est obligatoire. L'extension est facultative. La généralisation signifie « est un cas particulier de ».
- Les mots-clés décident : doit donne inclusion, peut donne extension, sortes de donne généralisation.
- Les détails vont dans une description textuelle avec un scénario nominal, des alternatives et des erreurs.
- Garder les diagrammes petits : 6 à 8 cas, ou un diagramme par acteur.

## Cards

Q: Qu'est-ce qu'un acteur ?
A: Un utilisateur extérieur au système : une personne, un appareil ou un autre système, défini par un rôle.

Q: Qu'est-ce qu'un cas d'utilisation ?
A: Une fonction du système visible de l'extérieur, nommée par un verbe.

Q: Acteur principal ou secondaire ?
A: L'acteur principal déclenche le cas d'utilisation. L'acteur secondaire est sollicité par le système.

Q: Relation d'inclusion ?
A: X a toujours besoin de Y. C'est obligatoire et s'écrit `<<include>>`.

Q: Relation d'extension ?
A: Y ajoute facultativement un comportement à X, souvent sous condition. S'écrit `<<extend>>`.

Q: Généralisation entre cas d'utilisation ?
A: Un cas particulier qui hérite du comportement et des liens du cas général.

Q: Quelles parties contient une description textuelle de cas d'utilisation ?
A: Titre, résumé, acteurs, préconditions, postconditions, scénario nominal, variantes et erreurs.

Q: Pourquoi penser en rôles pour trouver les acteurs ?
A: Une personne peut jouer plusieurs rôles, et un rôle peut être joué par plusieurs personnes.

Q: Dans quel sens va la flèche d'inclusion ?
A: Du cas de base vers le cas dont il a toujours besoin.

Q: Dans quel sens va la flèche d'extension ?
A: Du cas facultatif vers le cas qu'il étend.

Q: Le texte dit « doit » ou « obligatoirement ». Quelle relation ?
A: L'inclusion, car le comportement arrive à chaque fois.

Q: Le texte dit « peut » ou « éventuellement ». Quelle relation ?
A: L'extension, car le comportement n'arrive que parfois.

Q: Quand dessiner une généralisation entre acteurs ?
A: Quand deux acteurs partagent des cas ; les deux deviennent des sortes d'un acteur parent.

Q: Que veulent dire A1 et E1 dans une description textuelle ?
A: A1 est un chemin alternatif qui réussit. E1 est un chemin d'erreur qui termine le cas.

Q: Deux cas peuvent-ils être reliés par un trait simple ?
A: Non. Les traits simples relient seulement un acteur et un cas.

Q: Le texte a trop de cas pour un seul dessin. Que fais-tu ?
A: Un diagramme par acteur, en répétant les cas communs comme S'authentifier.

## Quiz

### Dans une station-service, le pistolet est-il un acteur ?
- [ ] Oui
- [x] Non
- [ ] Seulement la gâchette
> Le client est l'acteur. Le pistolet fait partie du système.

### Quelle relation est facultative ?
- [ ] L'inclusion
- [x] L'extension
- [ ] L'association
> L'extension ajoute un comportement seulement dans certains cas.

### Chaque opération par carte demande une authentification. Quelle relation ?
- [x] Inclusion
- [ ] Extension
- [ ] Généralisation
> C'est obligatoire à chaque fois, donc `<<include>>`.

### Qu'écrit-on dans le nom d'un cas d'utilisation ?
- [ ] Un nom
- [x] Un verbe à l'infinitif et son complément
- [ ] Le nom de l'acteur
> Par exemple « Retirer de l'argent ».

### « Après la consultation des statistiques, le gérant peut optionnellement générer un rapport. » Quelle flèche ?
- [ ] Consulter les statistiques «include» Générer un rapport
- [x] Générer un rapport «extend» Consulter les statistiques
- [ ] Générer un rapport «include» Consulter les statistiques
> « Optionnellement » donne une extension, et la flèche va du cas facultatif vers le cas de base.

### L'annuaire LDAP valide les nouveaux comptes. Qu'est-ce que c'est ?
- [ ] Un cas d'utilisation
- [ ] Un acteur principal
- [x] Un acteur secondaire
> C'est un système extérieur que l'application appelle. Il ne déclenche rien.

## Practice

1. Trouve les acteurs et trois cas d'utilisation pour un système de bibliothèque.
   <details><summary>Solution</summary>

   Acteurs : Adhérent, Bibliothécaire. Cas d'utilisation : Emprunter un livre, Rendre un livre, Rechercher dans le catalogue. « Payer une amende » pourrait étendre « Rendre un livre » quand le livre est en retard.

   </details>

2. Un cas « Payer en ligne » doit toujours vérifier la carte. Quelle relation les relie ?
   <details><summary>Solution</summary>

   `<<include>>` de « Payer en ligne » vers « Vérifier la carte », car la vérification est obligatoire.

   </details>

3. (TD 1, exercice 1) Un agent passe des commandes et les suit. Suivre a toujours besoin d'une commande passée. Une commande est urgente ou classique. L'agent peut expédier une commande, totalement ou partiellement. Passer une commande valide toujours l'utilisateur. Donne les cas et les relations.
   <details><summary>Solution</summary>

   - Acteur : Agent, relié à Passer une commande, Suivre une commande et Expédier une commande.
   - Suivre une commande «include» Passer une commande : le suivi a toujours besoin d'une commande.
   - Passer une commande urgente et Passer une commande classique sont des cas particuliers (généralisation) de Passer une commande.
   - Expédier totalement et Expédier partiellement sont des cas particuliers d'Expédier une commande.
   - Passer une commande «include» Valider l'utilisateur : « toujours ».

   </details>

4. (TD 1, exercice 2) Un distributeur. Tout porteur de carte peut retirer de l'argent. Un client de la banque peut aussi consulter son solde et déposer de l'argent ou des chèques. Chaque opération demande le code de la carte. Un opérateur de maintenance recharge l'appareil et récupère les dépôts. Donne les acteurs et les relations.
   <details><summary>Solution</summary>

   - Porteur de carte : Retirer de l'argent.
   - Client de la banque est une sorte de Porteur de carte (généralisation d'acteurs) : il hérite de Retirer et ajoute Consulter le solde et Déposer.
   - Déposer de l'argent liquide et Déposer un chèque sont des cas particuliers de Déposer.
   - Retirer, Consulter le solde et Déposer «include» chacun S'authentifier.
   - Opérateur de maintenance : Recharger l'appareil, Récupérer les dépôts.

   </details>

5. (DS 2024, exercice 2) Un internaute consulte une offre immobilière et peut éventuellement faire une visite virtuelle. Un client affiche son panier et peut modifier une quantité ou supprimer un produit. Un comptable traite les factures ; une remise est toujours calculée, et les factures étrangères demandent un traitement particulier. Donne les trois petits diagrammes.
   <details><summary>Solution</summary>

   - Effectuer une visite virtuelle «extend» Consulter une offre : « éventuellement ».
   - Modifier la quantité «extend» Afficher le panier, et Supprimer un produit «extend» Afficher le panier : ce sont des choix.
   - Traiter une facture «include» Calculer la remise : « toujours ».
   - Traiter une facture étrangère «extend» Traiter une facture : seulement pour certaines factures. Une généralisation est aussi acceptée.

   </details>

6. (Chapitre 2, exercice 2) Un étudiant relie « Insérer la carte » à « Saisir le code » par un trait simple, puis « Saisir le code » à « Retirer de l'argent ». Qu'est-ce qui ne va pas ?
   <details><summary>Solution</summary>

   Deux erreurs. Les traits simples relient seulement un acteur et un cas. Et un diagramme de cas n'a pas d'ordre dans le temps : les étapes vont dans la description textuelle. La correction est un seul cas, Retirer de l'argent, qui «include» S'authentifier.

   </details>
