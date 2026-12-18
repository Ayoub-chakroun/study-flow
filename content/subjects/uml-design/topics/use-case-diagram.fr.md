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

Dans le DS 2026, le collaborateur et le gestionnaire de stock doivent tous les deux s'authentifier. Tu peux dessiner un acteur abstrait Utilisateur, dont les deux sont des sortes. La flèche est pleine, à triangle vide, vers le parent.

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

**Étape 2 : un parent commun.** Le collaborateur et le gestionnaire s'authentifient tous les deux. Tu peux dessiner un acteur abstrait Utilisateur, dont les deux sont des sortes. C'est facultatif mais compte pour la lisibilité.

**Étape 3 : une ellipse par objectif.** Collaborateur : Consulter le catalogue, Demander un emprunt, Consulter l'historique, Annuler une demande. Gestionnaire : Gérer le catalogue, Traiter les demandes. Communs : S'authentifier, S'inscrire.

**Étape 4 : « doivent obligatoirement s'authentifier ».** « Obligatoirement » veut dire toujours : chaque cas **inclut** S'authentifier.

**Étape 5 : « sans compte ».** C'est une condition, donc S'inscrire **étend** S'authentifier. L'annuaire LDAP est relié à S'inscrire par un trait simple.

**Étape 6 : « ajouter, retirer, modifier ».** Trois façons particulières de gérer le catalogue. Chacune est une **généralisation** vers Gérer le catalogue.

**Étape 7 : « consulte ... et peut valider ou refuser ».** Consulter la liste arrive toujours, donc Traiter **inclut** Consulter les demandes en attente. Valider et refuser sont des choix, donc les deux **étendent** Traiter.

<figure class="fig">
<svg viewBox="0 0 410 530" role="img" aria-label="Cas d’utilisation du collaborateur">
<rect class="f-box" x="90" y="4" width="316" height="404" rx="6"/>
<text class="f-s f-b f-l" x="100" y="26.9">Gestion des emprunts</text>
<path class="f-line" d="M47,165 L139,89.4"/>
<path class="f-line" d="M47,165 L102.5,155.5"/>
<path class="f-line" d="M47,165 L124.2,202"/>
<path class="f-line" d="M47,165 L146.5,277.4"/>
<path class="f-line f-dash" d="M203.7,88.9 L296.5,157.7"/>
<polygon class="f-head" points="305.4,164.3 293,162.6 300.1,152.9"/>
<path class="f-line f-dash" d="M232,159.3 L271.6,169.1"/>
<polygon class="f-head" points="282.2,171.7 270.1,174.9 273,163.2"/>
<path class="f-line f-dash" d="M232,208.7 L271.6,198.9"/>
<polygon class="f-head" points="282.2,196.3 273,204.8 270.1,193.1"/>
<path class="f-line f-dash" d="M203.7,279.1 L296.5,210.3"/>
<polygon class="f-head" points="305.4,203.7 300.1,215.1 293,205.4"/>
<path class="f-line f-dash" d="M332,302 L332,217"/>
<polygon class="f-head" points="332,206 338,217 326,217"/>
<path class="f-line" d="M34,216 L34,304"/>
<polygon class="f-hol" points="34,318 26,304 42,304"/>
<path class="f-line" d="M332,428 L332,352"/>
<ellipse class="f-a" cx="170" cy="64" rx="74" ry="28"/>
<text class="f-m" x="170" y="60.4">Consulter le</text>
<text class="f-m" x="170" y="77.4">catalogue</text>
<ellipse class="f-a" cx="170" cy="144" rx="74" ry="28"/>
<text class="f-m" x="170" y="140.4">Demander</text>
<text class="f-m" x="170" y="157.4">un emprunt</text>
<ellipse class="f-a" cx="170" cy="224" rx="74" ry="28"/>
<text class="f-m" x="170" y="220.4">Consulter</text>
<text class="f-m" x="170" y="237.4">l’historique</text>
<ellipse class="f-a" cx="170" cy="304" rx="74" ry="28"/>
<text class="f-m" x="170" y="300.4">Annuler une</text>
<text class="f-m" x="170" y="317.4">demande</text>
<ellipse class="f-a" cx="332" cy="184" rx="60" ry="22"/>
<text class="f-m" x="332" y="188.9">S’authentifier</text>
<ellipse class="f-a" cx="332" cy="324" rx="60" ry="22"/>
<text class="f-m" x="332" y="328.9">S’inscrire</text>
<circle class="f-ring" cx="34" cy="150" r="7"/>
<path class="f-rule" d="M34,157 V175 M22,164 H46 M24,189 L34,175 L44,189"/>
<text class="f-s" x="34" y="207.9">Collaborateur</text>
<circle class="f-ring" cx="34" cy="330" r="7"/>
<path class="f-rule" d="M34,337 V355 M22,344 H46 M24,369 L34,355 L44,369"/>
<text class="f-s" x="34" y="387.9">Utilisateur</text>
<circle class="f-ring" cx="332" cy="440" r="7"/>
<path class="f-rule" d="M332,447 V465 M320,454 H344 M322,479 L332,465 L342,479"/>
<text class="f-s" x="332" y="497.9">Annuaire</text>
<text class="f-s" x="332" y="514.9">LDAP</text>
<text class="f-xs f-halo" x="259.6" y="126.9">«include»</text>
<text class="f-xs f-halo" x="257.1" y="162">«include»</text>
<text class="f-xs f-halo" x="257.1" y="219">«include»</text>
<text class="f-xs f-halo" x="259.6" y="254.1">«include»</text>
<text class="f-xs f-halo" x="366" y="258.5">«extend»</text>
</svg>
</figure>
<p class="caption">Partie 1 du dessin. Le collaborateur est une sorte d’utilisateur. Chaque cas inclut S’authentifier, et S’inscrire l’étend.</p>

<figure class="fig">
<svg viewBox="0 0 410 560" role="img" aria-label="Cas d’utilisation du gestionnaire de stock">
<rect class="f-box" x="90" y="4" width="316" height="548" rx="6"/>
<text class="f-s f-b f-l" x="100" y="26.9">Gestion des emprunts</text>
<path class="f-line" d="M47,245 L144.2,146.2"/>
<path class="f-line" d="M47,245 L149.9,383.1"/>
<path class="f-line" d="M286,72.8 L233.3,94.2"/>
<polygon class="f-hol" points="220.4,99.5 230.3,86.8 236.3,101.6"/>
<path class="f-line" d="M270.1,122.5 L257.8,122.2"/>
<polygon class="f-hol" points="243.8,121.8 258,114.2 257.6,130.2"/>
<path class="f-line" d="M288.4,174.1 L229.9,147.4"/>
<polygon class="f-hol" points="217.2,141.6 233.3,140.1 226.6,154.7"/>
<path class="f-line f-dash" d="M199.3,145.7 L300.7,234.6"/>
<polygon class="f-head" points="309,241.8 296.7,239.1 304.6,230"/>
<path class="f-line f-dash" d="M198.3,384.1 L301.6,289.7"/>
<polygon class="f-head" points="309.8,282.3 305.7,294.2 297.6,285.3"/>
<path class="f-line f-dash" d="M218.8,388.9 L272.2,365.9"/>
<polygon class="f-head" points="282.3,361.5 274.5,371.4 269.8,360.3"/>
<path class="f-line f-dash" d="M270.6,416.2 L254,415.2"/>
<polygon class="f-head" points="243,414.5 254.4,409.2 253.6,421.2"/>
<path class="f-line f-dash" d="M292.9,478.3 L221.3,438.5"/>
<polygon class="f-head" points="211.7,433.1 224.2,433.2 218.4,443.7"/>
<path class="f-line" d="M34,313 L34,394"/>
<polygon class="f-hol" points="34,408 26,394 42,394"/>
<ellipse class="f-a" cx="170" cy="120" rx="74" ry="28"/>
<text class="f-m" x="170" y="116.4">Gérer le</text>
<text class="f-m" x="170" y="133.4">catalogue</text>
<ellipse class="f-a" cx="332" cy="54" rx="62" ry="28"/>
<text class="f-m" x="332" y="50.4">Ajouter un</text>
<text class="f-m" x="332" y="67.4">équipement</text>
<ellipse class="f-a" cx="332" cy="124" rx="62" ry="28"/>
<text class="f-m" x="332" y="120.4">Retirer du</text>
<text class="f-m" x="332" y="137.4">matériel</text>
<ellipse class="f-a" cx="332" cy="194" rx="62" ry="28"/>
<text class="f-m" x="332" y="190.4">Modifier une</text>
<text class="f-m" x="332" y="207.4">fiche</text>
<ellipse class="f-a" cx="332" cy="262" rx="58" ry="22"/>
<text class="f-m" x="332" y="266.9">S’authentifier</text>
<ellipse class="f-a" cx="170" cy="410" rx="74" ry="28"/>
<text class="f-m" x="170" y="406.4">Traiter les</text>
<text class="f-m" x="170" y="423.4">demandes</text>
<ellipse class="f-a" cx="332" cy="340" rx="62" ry="36"/>
<text class="f-m" x="332" y="327.9">Consulter les</text>
<text class="f-m" x="332" y="344.9">demandes</text>
<text class="f-m" x="332" y="361.9">en attente</text>
<ellipse class="f-a" cx="332" cy="420" rx="62" ry="28"/>
<text class="f-m" x="332" y="416.4">Valider une</text>
<text class="f-m" x="332" y="433.4">demande</text>
<ellipse class="f-a" cx="332" cy="500" rx="62" ry="28"/>
<text class="f-m" x="332" y="496.4">Refuser une</text>
<text class="f-m" x="332" y="513.4">demande</text>
<circle class="f-ring" cx="34" cy="230" r="7"/>
<path class="f-rule" d="M34,237 V255 M22,244 H46 M24,269 L34,255 L44,269"/>
<text class="f-s" x="34" y="287.9">Gestionnaire</text>
<text class="f-s" x="34" y="304.9">de stock</text>
<circle class="f-ring" cx="34" cy="420" r="7"/>
<path class="f-rule" d="M34,427 V445 M22,434 H46 M24,459 L34,445 L44,459"/>
<text class="f-s" x="34" y="477.9">Utilisateur</text>
<text class="f-xs f-halo" x="251.6" y="217.1">«include»</text>
<text class="f-xs f-halo" x="218.5" y="342.8">«include»</text>
<text class="f-xs f-halo" x="253.7" y="368.3">«include»</text>
<text class="f-xs f-halo" x="256.8" y="411.9">«extend»</text>
<text class="f-xs f-halo" x="236.3" y="478.2">«extend»</text>
</svg>
</figure>
<p class="caption">Partie 2 du même dessin. Les trois façons de gérer le catalogue sont des cas particuliers. Valider et Refuser étendent le traitement, au choix. Les deux cas incluent S’authentifier.</p>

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

**Décision 2 : les objectifs du gérant.** Gérer les voitures, avec deux façons particulières : Ajouter une voiture et Modifier une voiture. C'est une généralisation. Consulter les statistiques est un objectif à part.

**Décision 3 : « peut de manière optionnelle générer des rapports ».** « Optionnelle » donne une extension. Générer un rapport financier étend Consulter les statistiques.

<figure class="fig">
<svg viewBox="0 0 410 384" role="img" aria-label="Cas d’utilisation du gérant">
<rect class="f-box" x="90" y="4" width="316" height="376" rx="6"/>
<text class="f-s f-b f-l" x="100" y="26.9">Location de voitures</text>
<path class="f-line" d="M47,145 L137.3,88.3"/>
<path class="f-line" d="M47,145 L143,218.6"/>
<path class="f-line" d="M152.3,126.7 L160.6,104.8"/>
<polygon class="f-hol" points="165.5,91.7 168.1,107.7 153.1,102"/>
<path class="f-line" d="M223.1,128.3 L204.1,102.4"/>
<polygon class="f-hol" points="195.9,91.1 210.6,97.6 197.7,107.1"/>
<path class="f-line f-dash" d="M176,306 L176,283"/>
<polygon class="f-head" points="176,272 182,283 170,283"/>
<path class="f-line f-dash" d="M220.5,87 L306.8,131.7"/>
<polygon class="f-head" points="316.6,136.7 304.1,137 309.6,126.3"/>
<path class="f-line f-dash" d="M220.5,221 L306.8,176.3"/>
<polygon class="f-head" points="316.6,171.3 309.6,181.7 304.1,171"/>
<ellipse class="f-a" cx="176" cy="64" rx="78" ry="28"/>
<text class="f-m" x="176" y="60.4">Gérer les</text>
<text class="f-m" x="176" y="77.4">voitures</text>
<ellipse class="f-a" cx="142" cy="154" rx="48" ry="28"/>
<text class="f-m" x="142" y="150.4">Ajouter</text>
<text class="f-m" x="142" y="167.4">une voiture</text>
<ellipse class="f-a" cx="242" cy="154" rx="48" ry="28"/>
<text class="f-m" x="242" y="150.4">Modifier</text>
<text class="f-m" x="242" y="167.4">une voiture</text>
<ellipse class="f-a" cx="176" cy="244" rx="78" ry="28"/>
<text class="f-m" x="176" y="240.4">Consulter les</text>
<text class="f-m" x="176" y="257.4">statistiques</text>
<ellipse class="f-a" cx="176" cy="334" rx="78" ry="28"/>
<text class="f-m" x="176" y="330.4">Générer un</text>
<text class="f-m" x="176" y="347.4">rapport financier</text>
<ellipse class="f-a" cx="350" cy="154" rx="54" ry="22"/>
<text class="f-m" x="350" y="158.9">S’authentifier</text>
<circle class="f-ring" cx="34" cy="130" r="7"/>
<path class="f-rule" d="M34,137 V155 M22,144 H46 M24,169 L34,155 L44,169"/>
<text class="f-s" x="34" y="187.9">Gérant</text>
<text class="f-xs f-halo" x="210" y="293.5">«extend»</text>
<text class="f-xs f-halo" x="294.1" y="109.3">«include»</text>
<text class="f-xs f-halo" x="294.1" y="209.7">«include»</text>
</svg>
</figure>
<p class="caption">Le gérant. Ajouter et Modifier sont des cas particuliers de Gérer les voitures. Le rapport est facultatif après les statistiques.</p>

**Décision 4 : les objectifs de l'employé.** Quatre objectifs simples : Enregistrer une location, Enregistrer un retour, Facturer le client, Consulter la disponibilité. Aucun mot-clé ne les relie, donc pas de flèche entre eux.

<figure class="fig">
<svg viewBox="0 0 410 356" role="img" aria-label="Cas d’utilisation de l’employé">
<rect class="f-box" x="90" y="4" width="316" height="348" rx="6"/>
<text class="f-s f-b f-l" x="100" y="26.9">Location de voitures</text>
<path class="f-line" d="M47,171 L144.5,91.6"/>
<path class="f-line" d="M47,171 L107.4,159.3"/>
<path class="f-line" d="M47,171 L125.8,204.6"/>
<path class="f-line" d="M47,171 L150.7,279.5"/>
<path class="f-line f-dash" d="M211.4,91 L309.8,160.4"/>
<polygon class="f-head" points="318.8,166.8 306.3,165.3 313.2,155.5"/>
<path class="f-line f-dash" d="M241.2,161.3 L287.3,172.2"/>
<polygon class="f-head" points="298,174.7 285.9,178 288.6,166.3"/>
<path class="f-line f-dash" d="M241.2,210.7 L287.3,199.8"/>
<polygon class="f-head" points="298,197.3 288.6,205.7 285.9,194"/>
<path class="f-line f-dash" d="M211.4,281 L309.8,211.6"/>
<polygon class="f-head" points="318.8,205.2 313.2,216.5 306.3,206.7"/>
<ellipse class="f-a" cx="176" cy="66" rx="78" ry="28"/>
<text class="f-m" x="176" y="62.4">Enregistrer</text>
<text class="f-m" x="176" y="79.4">une location</text>
<ellipse class="f-a" cx="176" cy="146" rx="78" ry="28"/>
<text class="f-m" x="176" y="142.4">Enregistrer</text>
<text class="f-m" x="176" y="159.4">un retour</text>
<ellipse class="f-a" cx="176" cy="226" rx="78" ry="28"/>
<text class="f-m" x="176" y="222.4">Facturer</text>
<text class="f-m" x="176" y="239.4">le client</text>
<ellipse class="f-a" cx="176" cy="306" rx="78" ry="28"/>
<text class="f-m" x="176" y="302.4">Consulter la</text>
<text class="f-m" x="176" y="319.4">disponibilité</text>
<ellipse class="f-a" cx="346" cy="186" rx="56" ry="22"/>
<text class="f-m" x="346" y="190.9">S’authentifier</text>
<circle class="f-ring" cx="34" cy="156" r="7"/>
<path class="f-rule" d="M34,163 V181 M22,170 H46 M24,195 L34,181 L44,195"/>
<text class="f-s" x="34" y="213.9">Employé</text>
<text class="f-xs f-halo" x="270.4" y="129.2">«include»</text>
<text class="f-xs f-halo" x="269.6" y="164.5">«include»</text>
<text class="f-xs f-halo" x="269.6" y="220.5">«include»</text>
<text class="f-xs f-halo" x="270.4" y="255.8">«include»</text>
</svg>
</figure>
<p class="caption">L’employé. Quatre cas simples, chacun inclut S’authentifier.</p>

**Décision 5 : « réserve après avoir vérifié la disponibilité ».** Réserver a toujours besoin de la vérification, donc Réserver une voiture en ligne inclut Vérifier la disponibilité. « Peut optionnellement imprimer » donne Imprimer le reçu étend Réserver.

**Décision 6 : « doivent obligatoirement s'authentifier ».** « Obligatoirement » donne une inclusion. Chaque cas déclenché par un acteur inclut S'authentifier. Sur une seule page, ça fait trop de flèches, donc on fait un diagramme par acteur. C'est permis, et la correction du professeur fait pareil.

<figure class="fig">
<svg viewBox="0 0 410 396" role="img" aria-label="Cas d’utilisation du client">
<rect class="f-box" x="90" y="4" width="316" height="388" rx="6"/>
<text class="f-s f-b f-l" x="100" y="26.9">Location de voitures</text>
<path class="f-line" d="M47,205 L152.3,86.7"/>
<path class="f-line" d="M47,205 L101.8,198.6"/>
<path class="f-line" d="M47,205 L130.7,247.2"/>
<path class="f-line" d="M47,205 L152.3,323.3"/>
<path class="f-line f-dash" d="M307.5,129.6 L229.5,88.3"/>
<polygon class="f-head" points="219.8,83.2 232.3,83 226.7,93.6"/>
<path class="f-line f-dash" d="M254,60 L279,60"/>
<polygon class="f-head" points="290,60 279,66 279,54"/>
<path class="f-line f-dash" d="M197.8,86.9 L322.1,240.5"/>
<polygon class="f-head" points="329,249 317.4,244.3 326.8,236.7"/>
<path class="f-line f-dash" d="M223.3,212.3 L300.2,248.4"/>
<polygon class="f-head" points="310.1,253.1 297.6,253.9 302.7,243"/>
<path class="f-line f-dash" d="M254,270 L279,270"/>
<polygon class="f-head" points="290,270 279,276 279,264"/>
<path class="f-line f-dash" d="M223.3,327.7 L300.2,291.6"/>
<polygon class="f-head" points="310.1,286.9 302.7,297 297.6,286.1"/>
<ellipse class="f-a" cx="176" cy="60" rx="78" ry="28"/>
<text class="f-m" x="176" y="56.4">Réserver une</text>
<text class="f-m" x="176" y="73.4">voiture en ligne</text>
<ellipse class="f-a" cx="346" cy="150" rx="56" ry="28"/>
<text class="f-m" x="346" y="146.4">Imprimer</text>
<text class="f-m" x="346" y="163.4">le reçu</text>
<ellipse class="f-a" cx="176" cy="190" rx="78" ry="28"/>
<text class="f-m" x="176" y="186.4">Consulter</text>
<text class="f-m" x="176" y="203.4">les tarifs</text>
<ellipse class="f-a" cx="176" cy="270" rx="78" ry="28"/>
<text class="f-m" x="176" y="266.4">Annuler une</text>
<text class="f-m" x="176" y="283.4">réservation</text>
<ellipse class="f-a" cx="176" cy="350" rx="78" ry="28"/>
<text class="f-m" x="176" y="346.4">Consulter</text>
<text class="f-m" x="176" y="363.4">l’historique</text>
<ellipse class="f-a" cx="346" cy="60" rx="56" ry="28"/>
<text class="f-m" x="346" y="56.4">Vérifier la</text>
<text class="f-m" x="346" y="73.4">disponibilité</text>
<ellipse class="f-a" cx="346" cy="270" rx="56" ry="22"/>
<text class="f-m" x="346" y="274.9">S’authentifier</text>
<circle class="f-ring" cx="34" cy="190" r="7"/>
<path class="f-rule" d="M34,197 V215 M22,204 H46 M24,229 L34,215 L44,229"/>
<text class="f-s" x="34" y="247.9">Client</text>
<text class="f-xs f-halo" x="277.7" y="98.9">«extend»</text>
<text class="f-xs f-halo" x="272" y="44.5">«include»</text>
<text class="f-xs f-halo" x="207" y="147.8">«include»</text>
<text class="f-xs f-halo" x="266.7" y="229.2">«include»</text>
<text class="f-xs f-halo" x="272" y="286.5">«include»</text>
<text class="f-xs f-halo" x="271" y="321.8">«include»</text>
</svg>
</figure>
<p class="caption">Le client. Réserver vérifie toujours la disponibilité d’abord. Imprimer le reçu est facultatif.</p>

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
