---
id: version-control-svn
title: Gestion de versions et SVN
lang: fr
---

## Learn

### Ce qu'est un système de gestion de versions

Un **système de gestion de versions** (SGV, en anglais VCS) gère l'historique des modifications d'un ensemble de documents. En général c'est du code source, mais cela peut aussi être de la documentation, un site web ou des fichiers de configuration.

Fonctions de base :

- garder un historique des modifications ;
- permettre à plusieurs personnes de travailler ensemble (verrous, gestion des conflits) ;
- permettre des modifications en parallèle (branches) ;
- garantir la sécurité (intégrité, disponibilité, confidentialité).

### Concepts de base

- **Dépôt (repository) :** l'espace de stockage qui garde l'historique des modifications.
- **Révision :** chaque état des données a un identifiant unique. Par abus de langage on l'appelle aussi **commit**. Un projet a une suite de révisions ordonnées dans le temps.
- **Branche :** une ligne de développement qui diverge de la ligne courante et continue de façon indépendante. Raisons : corriger un problème sur une ancienne version, développer plusieurs idées en parallèle, garder sa propre version, fusionner plus tard.
- **Tag (étiquette) :** une marque symbolique sur une révision. Il définit des versions du projet et peut nommer des branches.

### Travailler ensemble

Il n'y a **pas de verrou** sur les sources et chacun a sa propre copie. Le SGV gère les conflits : d'abord intégrer les modifications des autres, puis fusionner automatiquement. Quand deux modifications touchent la même partie, un **conflit** est détecté et on le résout à la main. Un commit est bloqué tant que le conflit n'est pas résolu.

Autres fonctions :

- voir l'historique de plusieurs façons ;
- lancer des scripts avant ou après un commit, comme des tests de validation ou un e-mail après un commit ;
- annoter le code avec les contributions de chacun ;
- importer et exporter vers d'autres systèmes.

### Trois modèles de fonctionnement

| Modèle | Idée | Exemples |
| --- | --- | --- |
| Local | Travaille sur le système de fichiers local, sans réseau | SCCS, RCS |
| Client/serveur (centralisé) | Un serveur contient le dépôt | CVS, Subversion |
| Distribué | Beaucoup de copies du dépôt, branches locales | BitKeeper, Mercurial, Git, Bazaar |

### Le modèle centralisé

Le dépôt se trouve dans un seul endroit partagé (système de fichiers ou réseau, via rsh/ssh ou un protocole dédié). Plusieurs copies de travail avancent en parallèle et sont fusionnées. Il faut une connexion au dépôt pour faire un commit.

Avantages : technologie éprouvée, largement disponible.

Inconvénients : pas d'échange entre dépôts ni entre copies locales, pas de travail hors ligne, mises à jour lentes sur les gros projets, et si le serveur tombe en panne tout s'arrête.

### Le modèle décentralisé (distribué)

Les buts sont de travailler hors ligne, de ne pas dépendre d'un seul dépôt central (panne, vitesse) et d'échanger des fichiers avec seulement certains développeurs. Chaque développeur possède un **dépôt complet** et une copie de travail avec des branches privées. **push** et **pull** synchronisent avec les autres dépôts. La fusion est plus simple car l'historique des fusions est gardé.

Risque : un système distribué peut devenir anarchique, sans branche « principale », chacun résolvant les conflits à sa façon. Il faut donc une politique de gestion : définir une branche de référence et son responsable, nommer les branches partagées selon une convention, et encourager chacun à fusionner son travail.

### Choisir un système

Critères : la pérennité (systèmes leaders contre émergents), les interfaces graphiques, la portabilité entre systèmes d'exploitation, la sécurité et une documentation abondante. SVN et Git sont tous deux libres, multi-OS, répandus et sûrs (ssh, https).

### Subversion (SVN)

SVN est l'un des SGV les plus utilisés et il est **centralisé**. Sous Windows on utilise souvent **TortoiseSVN**, qui s'intègre à l'explorateur de fichiers. Il est proposé dans les forges et intégré dans des IDE comme Eclipse.

SVN travaille sur des **fichiers texte** (.txt, .java, .c) et non sur des fichiers binaires comme les documents Word. Les développeurs ne doivent pas modifier la même partie du même fichier. SVN fusionne deux modifications si elles touchent des parties différentes d'un fichier, sinon il détecte un conflit que les développeurs règlent ensemble.

### L'arborescence SVN

- **trunk (tronc) :** le code stable pour les utilisateurs. C'est la branche principale.
- **branches :** le code des nouvelles versions pendant que des fonctionnalités sont testées et développées. Quand une branche est créée, aucun fichier n'est déplacé.
- **tags :** une version figée des fichiers du tronc. Le tronc avance, mais un tag ne change jamais, donc **ne modifie jamais les fichiers dans tags**.

Exemple : le tronc contient les versions stables v1, v2, v3. Une branche est créée pour corriger un bogue (v1a) et refusionnée dans le tronc une fois corrigée. Un tag garde la version v1, utile si une fonction qui marchait en v1 est cassée en v2.

### Serveurs et clients SVN

- **svnserve :** un serveur léger avec son propre protocole TCP/IP, pour les petites installations. Port par défaut **3690**.
- **Serveur HTTP Apache** avec le module WebDAV : accès par HTTP, sécurisé par SSL, trace les connexions des clients. SSH est ici plus contraignant et moins sûr car il crée de vrais utilisateurs sur le serveur.
- **VisualSVN Server** sous Windows : regroupe Apache et Subversion avec une console d'administration graphique pour les droits.

Les clients peuvent utiliser le protocole natif (port 3690) ou HTTP (demande WebDAV). Les deux peuvent être sécurisés par un tunnel SSH ou HTTPS, recommandé sur un réseau public. Les clients existent en programmes autonomes et en extensions d'IDE.

## Learn (beginner)

### Le cahier partagé

Imagine un groupe qui écrit un rapport. Sans système, on s'envoie par e-mail des fichiers nommés rapport_final, rapport_final2, rapport_VRAIfinal. Personne ne sait lequel est le dernier. Un système de gestion de versions est un cahier partagé qui se souvient de chaque modification, de qui l'a faite et pourquoi.

### Deux façons de le partager

- **Centralisé (SVN) :** un seul cahier maître au bureau de l'école. Pour écrire, tu dois y aller. Si le bureau est fermé, personne ne peut travailler.
- **Distribué (Git) :** chacun a une photocopie complète du cahier chez soi. Tu écris chez toi, et plus tard tu échanges des pages avec tes amis (push et pull).

### Tronc, branches et tags dans un jardin

- Le **tronc** est l'arbre principal : la version que les gens utilisent.
- Une **branche** est un membre latéral où tu essaies quelque chose de nouveau. Si ça marche, tu la greffes sur le tronc.
- Un **tag** est une photo de l'arbre un jour donné. On ne repeint jamais une photo.

### Les conflits

Si deux personnes changent la même ligne, le système ne devine pas. Il dit « conflit » et vous décidez tous les deux quelle ligne garder.

### Vérifie-toi

À quoi sert une branche ?

<details><summary>Réponse</summary>

À corriger une ancienne version, à développer des idées en parallèle ou à garder sa propre version, puis à fusionner plus tard.

</details>

### En une phrase

Un système de gestion de versions garde l'historique d'un projet, permet à beaucoup de personnes de travailler en parallèle avec des branches, et prévient quand des modifications entrent en collision.

## Key points

- SGV : historique, travail en équipe, travail en parallèle (branches), sécurité.
- Modèles : local, centralisé (SVN, CVS), distribué (Git).
- Centralisé : demande le serveur, pas de travail hors ligne, point de défaillance unique.
- Distribué : un dépôt complet par développeur, push/pull, demande une politique de gestion.
- SVN : fichiers texte, trunk (stable), branches (nouveau travail), tags (figés, ne jamais modifier).
- Port par défaut de svnserve : 3690. TortoiseSVN est l'interface graphique pour Windows.

## Cards

Q: Qu'est-ce qu'une révision (commit) ?
A: Un état des données avec un identifiant unique. Les révisions forment une suite ordonnée dans le temps.

Q: À quoi sert une branche ?
A: À corriger une ancienne version, à développer des idées en parallèle ou à garder sa propre version, puis à fusionner plus tard.

Q: Qu'est-ce qu'un tag ?
A: Une marque symbolique sur une révision, utilisée pour nommer les versions du projet.

Q: Cite un SGV local, un centralisé et un distribué.
A: RCS (local), Subversion (centralisé), Git (distribué).

Q: Cite deux inconvénients du modèle centralisé.
A: Pas de travail hors ligne et le serveur est un point de défaillance unique (aussi des mises à jour lentes sur les gros projets).

Q: Pourquoi un modèle distribué demande-t-il une politique de gestion ?
A: Sans branche de référence ni règles de nommage, le projet peut devenir anarchique.

Q: Dans SVN, que contient le trunk ?
A: Le code stable pour les utilisateurs, la branche principale.

Q: Dans SVN, peut-on modifier des fichiers dans tags ?
A: Non. Un tag est une version figée et ne doit pas être modifié.

Q: Avec quel genre de fichiers SVN travaille-t-il ?
A: Des fichiers texte et source (.txt, .java, .c), pas des documents Word.

Q: Quel est le port par défaut du protocole natif de SVN ?
A: 3690.

Q: Qu'est-ce que TortoiseSVN ?
A: Le client SVN graphique pour Windows, intégré à l'explorateur de fichiers.

Q: Qu'est-ce que svnserve ?
A: Un serveur SVN léger avec son propre protocole TCP/IP, pour les petites installations.

## Quiz

### SVN travaille surtout avec...
- [ ] Des fichiers Word
- [ ] Des fichiers PDF
- [x] Des fichiers texte et de code source
- [ ] Des images
> Les documents binaires ne peuvent pas être fusionnés ligne par ligne.

### Que contient le trunk dans SVN ?
- [ ] Des versions figées
- [x] Le code stable pour les utilisateurs
- [ ] Seulement des tests unitaires
> Les versions figées sont dans tags.

### Port par défaut du protocole natif de SVN ?
- [ ] 22
- [ ] 80
- [x] 3690
- [ ] 443
> 22 est SSH, 80 HTTP, 443 HTTPS.

### Lequel est un inconvénient du modèle centralisé ?
- [ ] L'historique est perdu
- [x] Pas de travail hors ligne
- [ ] Pas de branches
> Il faut le serveur pour faire un commit.

## Practice

1. Deux développeurs modifient la même ligne d'un fichier dans SVN. Décris ce qui se passe.
   <details><summary>Solution</summary>

   Le deuxième développeur qui fait une mise à jour ou un commit obtient un **conflit** : SVN ne peut pas fusionner deux modifications sur la même partie. Le commit est bloqué jusqu'à ce que les développeurs se parlent, décident quelle version garder, résolvent le conflit à la main et refassent un commit.

   </details>

2. Un bogue apparaît dans la version 1 d'une application pendant que la version 2 est en développement. Comment utilises-tu trunk, branches et tags ?
   <details><summary>Solution</summary>

   Le tag de v1 garde exactement le code publié et n'est jamais modifié. Crée une branche (par exemple v1a) pour corriger le bogue, teste-la, puis refusionne la correction dans le trunk. Le travail sur la version 2 reste séparé dans sa propre branche jusqu'à ce qu'il soit stable.

   </details>
