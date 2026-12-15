---
id: mutual-exclusion
title: Section critique et attente active (chapitre 2, partie 1)
lang: fr
---

## Learn

### Le problème : deux processus, un solde

Un compte contient 100. Le processus A retire 20 et le processus B retire 50. Chacun lit le solde, soustrait, puis réécrit le résultat.

| Étape | A | B | Solde en mémoire |
|---|---|---|---|
| 1 | lit 100 | | 100 |
| 2 | | lit 100 | 100 |
| 3 | écrit 100 − 20 = 80 | | 80 |
| 4 | | écrit 100 − 50 = 50 | 50 |

Le solde final est 50 au lieu de 30 : le retrait de A est perdu. La cause : le cycle lecture-modification-écriture a été interrompu au milieu.

Le SE répartit les ressources (surtout le processeur) entre des processus concurrents. Cela pose deux catégories de problèmes :

- La **compétition** pour les ressources : le SE règle les conflits, de façon transparente pour les processus.
- La **coopération** à une tâche globale : prévue dans le code de chaque processus, à l'aide de **primitives de synchronisation**.

### Ressources exclusives et section critique

Certaines ressources n'acceptent qu'un utilisateur à la fois : c'est l'**exclusion mutuelle**. Exemples : une imprimante, une donnée partagée modifiée par des cycles lecture-modification-écriture (un enregistrement dans un fichier), des données du SE modifiées à la fois au niveau principal et sous interruption.

La partie d'un programme qui accède à une donnée partagée est sa **section critique** (SC). Si un processus est dans sa section critique, tous les autres doivent rester hors des leurs. Ils continuent à s'exécuter ailleurs.

Chaque processus suit le même protocole :

1. `entrer_SC` : demander l'accès. Si quelqu'un est dedans, attendre.
2. `Section_Critique` : faire le travail seul.
3. `Quitter_SC` : déclarer la section libre pour les autres.

### Les quatre conditions

Pour que des processus parallèles coopèrent correctement sur un objet partagé :

1. Deux processus ne sont jamais en même temps dans leurs sections critiques.
2. Aucune hypothèse n'est faite sur les vitesses des processus.
3. Un processus suspendu en dehors de sa section critique ne doit pas bloquer les autres.
4. Aucun processus n'attend trop longtemps avant d'entrer dans sa section critique.

Être en section critique est un statut spécial : les autres sont bloqués pendant ce temps. Une section critique doit donc être **courte**.

### Deux façons d'attendre

- **Attente active** (busy waiting) : le processus tourne en boucle et teste une variable sans arrêt. Comme quelqu'un qui frappe à la porte d'un bureau toutes les 5 secondes pour demander « C'est libre ? ». Elle gaspille du temps CPU.
- **Attente non active** (sleep et wakeup) : le processus est endormi (bloqué) et retiré du processeur. Le processus qui sort de la section critique le réveille. Beaucoup plus efficace : le CPU fait autre chose pendant l'attente.

Cette leçon couvre les solutions par attente active. La suivante couvre les sémaphores et les moniteurs.

### Solution 1 : masquer les interruptions

Une interruption peut stopper un programme au milieu de sa section critique. L'idée est donc de masquer les interruptions avant d'entrer et de les démasquer en sortant.

```c
while (1) {
    /* section restante */
    masquer_interruptions();     /* le CPU ignore les interruptions matérielles */
    /* section critique */
    demasquer_interruptions();
}
```

Limites :

- **Risque de blocage permanent** : si un bug ou un plantage survient dans la section critique, les interruptions restent masquées et le processeur ne répond plus à aucun événement.
- **Retour au mono-programmé** : l'ordonnanceur est déclenché par l'interruption horloge, donc aucun changement de contexte n'est possible. Le multitâche est perdu pendant ce temps.
- **Privilège excessif** : masquer les interruptions est une instruction privilégiée. Un processus utilisateur qui pourrait l'utiliser pourrait monopoliser le processeur.

Elle convient pour de très courtes sections critiques dans le noyau, mais pas comme solution générale.

### Solution 2 : une variable verrou

Un **verrou** est une variable partagée avec deux opérations : `lock` le prend (ou attend s'il est pris), `unlock` le libère. La première idée est un booléen partagé `v`, faux quand la section est libre.

```text
Var v : SHARED BOOLEEN (:= false)
P1 : Test1 : if v then goto Test1      // il attend
             else v := true            // il verrouille
                  Section critique
                  v := false           // il libère
P2 : même code avec Test2
```

Cette solution **n'assure pas l'exclusion mutuelle**. P1 et P2 peuvent tester `v` au même moment. Les deux voient false, les deux mettent `v := true`, et les deux entrent en section critique. Tester et affecter sont deux étapes séparées, et une commutation peut tomber entre les deux. Elle fait aussi de l'attente active.

### Solution 3 : l'alternance stricte

Une variable partagée `passage` (1 ou 2) donne le numéro du processus autorisé à entrer. Chaque processus a la politesse de passer le tour à son partenaire en sortant.

```text
Var passage : SHARED INTEGER (:= 1)
P1 : Test1 : if passage <> 1 then goto Test1
             else Section critique
                  passage := 2
P2 : Test2 : if passage <> 2 then goto Test2
             else Section critique
                  passage := 1
```

Celle-ci **assure l'exclusion mutuelle** : seul le processus dont le numéro est dans `passage` peut entrer, et `passage` ne change qu'après la section critique.

Mais elle impose une alternance stricte P1, P2, P1, P2… Supposons que P1 sorte de sa section critique et se termine. Sa dernière ligne (`passage := 2`) laisse P2 entrer une fois. Puis P2 met `passage := 1`, et P2 ne peut plus jamais entrer. Un processus hors de sa section critique bloque l'autre : **la condition 3 est violée**. Elle fait aussi de l'attente active.

### Solution 4 : l'algorithme de Peterson

La solution de Peterson synchronise deux processus par attente active, sans matériel spécial. Elle utilise deux variables partagées :

```c
boolean flag[2];   /* flag[i] = true si Pi veut entrer */
int turn;          /* à qui c'est le tour */
```

Chaque processus dit « je veux entrer » puis « je te laisse la priorité » :

```c
/* code de Pi, où j est l'autre processus */
flag[i] = true;
turn = j;
while (flag[j] && turn == j)
    ;                     /* attendre */
/* section critique */
flag[i] = false;
```

**Exemple : les deux veulent entrer en même temps.**

1. P0 exécute `flag[0] = true; turn = 1;`
2. P1 exécute `flag[1] = true; turn = 0;`

Maintenant `turn` vaut 0, la dernière valeur écrite (par P1).

- P0 teste `flag[1] && turn == 1` : flag[1] est vrai mais turn == 1 est faux. La condition est fausse, donc **P0 entre**.
- P1 teste `flag[0] && turn == 0` : les deux sont vrais, donc **P1 attend**.

Un seul entre, même s'ils essaient simultanément. Le processus qui a écrit `turn` en dernier est celui qui attend. Quand P0 sort, il met `flag[0] = false`, et la condition de P1 devient fausse : P1 entre.

### Conclusion : ce qui manque encore

Toutes ces solutions font de l'attente active, ce qui nuit aux performances. Un bon mécanisme doit :

- assurer l'exclusion mutuelle ;
- ne jamais laisser un processus bloqué hors de sa section critique arrêter les autres ;
- éviter l'attente active.

Peterson remplit les deux premières. Les sémaphores et les moniteurs remplissent les trois.

| Solution | Exclusion mutuelle ? | Problème principal |
|---|---|---|
| Masquer les interruptions | oui (un seul CPU) | dangereux, tue le multitâche, privilégié |
| Variable verrou | **non** | test et affectation peuvent s'entrelacer |
| Alternance stricte | oui | un processus hors de sa SC peut bloquer l'autre |
| Peterson | oui | attente active |

<details><summary>Vérifie-toi : pourquoi garde-t-on une section critique courte ?</summary>

Pendant qu'un processus est dedans, tous les autres qui veulent entrer sont bloqués. Une longue section critique les fait tous attendre.

</details>

### Deux autres propositions vues aux examens

Les sujets d'examen donnent souvent un algorithme « presque juste » et demandent s'il marche. Deux cas classiques n'utilisent que les deux drapeaux `flag`.

**Proposition A : lever mon drapeau, puis attendre.**

```c
flag[i] = true;
while (flag[j])
    ;                     /* attente */
/* section critique */
flag[i] = false;
```

L'exclusion mutuelle est assurée : un processus n'entre que si le drapeau de l'autre est baissé, et le sien est déjà levé. Mais si P0 et P1 lèvent tous les deux leur drapeau avant de tester, les deux bouclent pour toujours. C'est un **interblocage**.

**Proposition B : attendre, puis lever mon drapeau.**

```c
while (flag[j])
    ;                     /* attente */
flag[i] = true;
/* section critique */
flag[i] = false;
```

Les deux processus peuvent tester pendant que les deux drapeaux sont encore à false, et les deux entrent. L'exclusion mutuelle échoue, comme avec la variable verrou.

Peterson, c'est la proposition A plus la variable `turn`. Quand les deux drapeaux sont levés, `turn` décide, donc personne n'attend pour toujours.

### Interblocage et famine

- **Interblocage** (deadlock) : chaque processus attend quelque chose que seul un autre processus en attente peut donner. Plus personne ne bouge.
- **Famine** (starvation) : un processus attend sans fin pendant que les autres avancent. Le système marche, mais pas pour ce processus.

La condition 4 (pas d'attente sans fin) interdit les deux.

### Aide du matériel : l'instruction TSL

Certains cours ajoutent une solution matérielle. Beaucoup de processeurs ont une instruction qui teste et pose un verrou en un seul geste atomique, appelée **TSL** (Test and Set Lock).

```text
entrer_SC:  TSL R, verrou    | copie verrou dans R et met verrou à 1, en un seul geste
            CMP R, 0         | le verrou était-il libre ?
            JNE entrer_SC    | non : on recommence
            RET              | oui : on entre
quitter_SC: MOV verrou, 0    | libère le verrou
```

Le test et l'affectation ne peuvent plus être séparés, donc le défaut de la variable verrou disparaît. TSL attend quand même en bouclant.

<details><summary>Vérifie-toi : quelle différence entre un interblocage et une famine ?</summary>

Dans un interblocage, tous les processus du groupe sont bloqués et personne ne bouge. Dans une famine, les autres avancent, mais un processus n'a jamais son tour.

</details>

### Exemple résolu : vérifier une solution avec les quatre conditions

**Énoncé** (style examen) : l'alternance stricte respecte-t-elle les quatre conditions ? Justifie chacune.

**Étape 1 : condition 1, jamais deux à l'intérieur.** `passage` vaut 1 ou 2, jamais les deux. Un processus n'entre que si `passage` contient son numéro, et `passage` ne change qu'après la section critique. Deux processus ne sont donc jamais dedans ensemble : **respectée**.

**Étape 2 : condition 2, aucune hypothèse de vitesse.** Le code marche quelle que soit la vitesse de P1 et P2. Un processus lent retarde seulement l'autre. **Respectée.**

**Étape 3 : condition 3, un processus dehors ne doit pas bloquer les autres.** P1 se termine après sa section critique et laisse `passage = 2`. P2 entre une fois et met `passage := 1`. Maintenant P2 boucle pour toujours sur `passage <> 2`, alors que personne n'est dedans. **Violée.**

**Étape 4 : condition 4, pas d'attente infinie.** D'après l'étape 3, P2 peut attendre pour toujours. **Violée** aussi.

**Vérifie le résultat.** L'exclusion mutuelle est assurée, mais les conditions 3 et 4 échouent, et le processus attend en bouclant (attente active). L'algorithme de Peterson corrige les conditions 3 et 4.

### Exemple résolu : vérifier la proposition A avec les quatre conditions

**Énoncé** (style examen) : deux processus exécutent `flag[i] = true; while (flag[j]); section critique; flag[i] = false;`, avec les deux drapeaux à false au départ. Vérifie les quatre conditions.

**Étape 1 : essayer de bloquer les deux.** On commute entre les processus après chaque ligne :

| Ligne exécutée | flag[0] | flag[1] | Effet |
|---|---|---|---|
| P0 : flag[0] = true | true | false | P0 veut entrer |
| P1 : flag[1] = true | true | true | P1 veut entrer |
| P0 teste flag[1] | true | true | vrai, P0 boucle |
| P1 teste flag[0] | true | true | vrai, P1 boucle |

Personne ne peut remettre un drapeau à false, donc les deux bouclent pour toujours.

**Étape 2 : condition 1, jamais deux à l'intérieur.** Chaque processus lève son drapeau avant de tester. Celui qui teste en second voit toujours l'autre drapeau levé. Donc deux processus ne sont jamais dedans ensemble : **respectée**.

**Étape 3 : condition 2, aucune hypothèse de vitesse.** Aucune ligne ne dépend de la vitesse. **Respectée.**

**Étape 4 : condition 3, un processus dehors ne bloque pas les autres.** Hors de sa section, un processus a son drapeau baissé, donc il ne bloque personne. **Respectée.**

**Étape 5 : condition 4, pas d'attente sans fin.** L'étape 1 montre les deux en attente pour toujours. **Violée** : c'est un interblocage.

**Vérifie le résultat.** L'exclusion mutuelle est assurée, mais l'algorithme peut s'interbloquer, et il attend en bouclant. Ajouter `turn`, comme dans Peterson, départage les deux.

### Erreurs fréquentes

- **Dire que la variable verrou assure l'exclusion mutuelle.** Non : les deux processus peuvent tester `v` avant que l'un d'eux le mette à vrai.
- **Dire que l'alternance stricte casse l'exclusion mutuelle.** Elle l'assure. Son défaut est la condition 3 : un processus hors de sa section peut bloquer l'autre.
- **Se tromper de gagnant dans Peterson.** Regarde la dernière valeur écrite dans `turn`. Le processus qui l'a écrite en dernier attend.
- **Dire que Peterson n'a pas d'attente active.** La boucle `while` teste sans arrêt : c'est de l'attente active.
- **Croire que masquer les interruptions convient aux programmes utilisateur.** C'est privilégié, ça arrête le multitâche et ça peut figer la machine si la section plante.
- **Dire qu'un algorithme est correct parce que l'exclusion mutuelle tient.** Vérifie aussi la condition 4 : deux drapeaux sans `turn` peuvent s'interbloquer.
- **Confondre interblocage et famine.** Dans un interblocage personne ne bouge ; dans une famine les autres avancent et un processus attend pour toujours.
- **Écrire `turn = i` dans Peterson.** Chaque processus doit donner le tour à l'autre (`turn = j`). Avec `turn = i`, les deux peuvent entrer.

### En une phrase

Un seul processus à la fois peut être en section critique ; Peterson y arrive pour deux processus, mais il attend encore en bouclant.

## Learn (beginner)

### Ce que tu sauras faire

- Montrer avec un tableau comment deux processus peuvent perdre une mise à jour.
- Dire ce qu'est une section critique et citer les quatre conditions.
- Dire, pour chaque solution à attente active, si elle assure l'exclusion mutuelle et ce qui ne va pas.
- Dire quel processus entre en premier dans l'algorithme de Peterson.
- Repérer un interblocage dans un algorithme à deux drapeaux.

### Étape 1 : deux processus modifient la même valeur

Deux processus tournent « en même temps ». Sur un seul processeur, le système passe de l'un à l'autre très souvent, et il peut changer au milieu de n'importe quelle ligne.

Prends `x = x + 1`. Le processeur le fait en trois petits gestes : lire `x`, ajouter 1, écrire `x`. Imagine deux caissiers qui mettent à jour le même total sur papier. Chacun recopie le total, ajoute sur sa calculette, puis écrit le nouveau total.

Avec `x = 5` et deux processus qui font `x = x + 1` :

| Geste | P1 | P2 | x en mémoire |
|---|---|---|---|
| 1 | lit 5 | | 5 |
| 2 | | lit 5 | 5 |
| 3 | écrit 6 | | 6 |
| 4 | | écrit 6 | 6 |

On attendait 7 et on obtient 6 : un incrément est perdu. C'est une **situation de compétition** : le résultat dépend de qui passe quand.

<details><summary>Essaie : dans l'ordre P1 lit, P1 écrit, P2 lit, P2 écrit, que vaut x ?</summary>

7. P2 lit après que P1 a écrit 6, donc il écrit 7. L'erreur n'arrive que quand un changement tombe entre une lecture et son écriture.

</details>

### Étape 2 : la section critique

La **section critique** est la partie du code qui touche à la valeur partagée. Ici, c'est `x = x + 1`. La règle est l'**exclusion mutuelle** : quand un processus est dans sa section critique, aucun autre ne peut entrer dans la sienne.

Chaque processus suit les mêmes trois étapes :

1. `entrer_SC` : demander à entrer, et attendre si quelqu'un est dedans ;
2. la section critique elle-même, faite seul ;
3. `Quitter_SC` : dire que la section est libre.

Pense à une seule salle de bain avec un verrou. Tu vérifies la porte, tu entres seul, et tu déverrouilles en sortant.

<details><summary>Essaie : deux processus lisent seulement x sans jamais l'écrire. Est-ce une section critique ?</summary>

Non. Lire seul ne peut pas perdre de mise à jour. Le problème demande au moins un processus qui écrit.

</details>

### Étape 3 : les quatre conditions

Une bonne solution doit respecter quatre conditions :

1. Jamais deux processus dans leur section critique en même temps.
2. Aucune hypothèse sur la vitesse des processus.
3. Un processus hors de sa section critique ne doit pas bloquer les autres.
4. Aucun processus n'attend indéfiniment pour entrer.

Les examens demandent souvent « quelle condition est violée ? ». La condition 1, c'est l'exclusion mutuelle elle-même. La condition 3 est celle que l'alternance stricte casse.

<details><summary>Essaie : une solution ne laisse plus entrer personne quand un processus s'arrête définitivement. Quelle condition échoue ?</summary>

La condition 3, puis la condition 4, car les autres attendent pour toujours.

</details>

### Étape 4 : attente active ou sommeil

Un processus qui ne peut pas entrer a deux façons d'attendre.

- **Attente active** : il boucle et teste une variable encore et encore, comme frapper à la porte toutes les 5 secondes. Il brûle du temps processeur pour rien.
- **Sommeil** : le système le bloque et le réveille quand la section est libre. Aucun temps processeur n'est gaspillé.

Les quatre solutions de cette leçon utilisent l'attente active, ou coupent les interruptions. Les sémaphores, dans la leçon suivante, utilisent le sommeil.

<details><summary>Essaie : `while (occupe) ;`, c'est quelle attente ?</summary>

De l'attente active : la boucle teste `occupe` sans arrêt et occupe le processeur tout le temps.

</details>

### Étape 5 : masquer les interruptions

Le système change de processus quand une interruption arrive (par exemple l'horloge). Une idée est donc de masquer les interruptions avant la section critique et de les démasquer après.

Ça marche sur un processeur, mais c'est dangereux. Si le programme plante dedans, les interruptions restent coupées et la machine ne répond plus. Rien d'autre ne peut tourner pendant ce temps. Et masquer est une instruction privilégiée, donc un programme utilisateur n'a pas le droit de le faire.

<details><summary>Essaie : qui peut utiliser cette solution sans risque ?</summary>

Le noyau lui-même, pour des sections critiques très courtes. Pas les programmes utilisateur.

</details>

### Étape 6 : la variable verrou échoue

Idée : un booléen partagé `v`, faux quand la pièce est libre. On le teste ; s'il est faux, on le met à vrai et on entre ; on le remet à faux en sortant.

Le test et l'affectation sont deux gestes séparés. Un changement peut tomber entre les deux :

| Geste | P1 | P2 | v |
|---|---|---|---|
| 1 | teste v : faux | | faux |
| 2 | | teste v : faux | faux |
| 3 | met v = vrai, entre | | vrai |
| 4 | | met v = vrai, entre | vrai |

Les deux sont dedans : **pas d'exclusion mutuelle**. C'est la même erreur qu'à l'étape 1, déplacée sur le verrou lui-même.

<details><summary>Essaie : qu'est-ce qui ferait marcher la variable verrou ?</summary>

Tester et affecter `v` en un seul geste que rien ne peut couper. Une simple lecture suivie d'une écriture ne peut pas le garantir.

</details>

### Étape 7 : l'alternance stricte

Idée : un entier partagé `passage` dit à qui c'est le tour (1 ou 2). P1 n'entre que si `passage = 1` et donne le tour à P2 en sortant, et inversement.

L'exclusion mutuelle tient : un seul numéro tient dans `passage`. Mais les tours doivent alterner P1, P2, P1, P2. Si P1 s'arrête définitivement après son tour, P2 entre une fois, rend le tour à P1, puis attend pour toujours. Un processus hors de sa section (P1) bloque l'autre : **la condition 3 échoue**.

<details><summary>Essaie : P2 veut entrer deux fois de suite pendant que P1 fait autre chose. Peut-il ?</summary>

Non. Après sa première entrée, il met `passage := 1` et doit attendre que P1 entre et sorte.

</details>

### Étape 8 : l'algorithme de Peterson

L'algorithme de Peterson utilise deux variables partagées. `flag[i]` est vrai quand Pi veut entrer. `turn` dit qui doit céder.

```c
/* code de Pi ; j est l'autre processus */
flag[i] = true;            /* je veux entrer */
turn = j;                  /* mais passe d'abord */
while (flag[j] && turn == j)
    ;                      /* attendre */
/* section critique */
flag[i] = false;           /* je sors */
```

Ligne par ligne : Pi dit qu'il veut entrer, puis cède poliment le tour. Il n'attend que tant que l'autre veut aussi entrer et que c'est le tour de l'autre. En sortant, il baisse son drapeau.

Quand les deux arrivent ensemble, les deux écrivent `turn`. Seule la **dernière** valeur reste. Celui qui a écrit en dernier a cédé en dernier, donc **il attend**, et l'autre entre.

```mermaid
flowchart TD
  A["Pi : flag i = true, turn = j"] --> B{"flag j vrai ET turn == j ?"}
  B -- oui --> B
  B -- non --> C[section critique]
  C --> D[flag i = false]
```
<p class="caption">Pi boucle sur le test tant que l'autre veut entrer et a le tour.</p>

Il respecte les quatre conditions, mais il boucle encore pendant l'attente.

<details><summary>Essaie : P0 écrit turn = 1, puis P1 écrit turn = 0. Qui entre ?</summary>

P0. La dernière valeur est 0, écrite par P1. Le test de P1 `flag[0] && turn == 0` est vrai, donc P1 attend. Le test de P0 `turn == 1` est faux, donc P0 entre.

</details>

### Étape 9 : deux drapeaux, et l'ordre des lignes

Un drapeau dit « je veux entrer ». L'endroit où tu le lèves change tout.

- **Lever ton drapeau, puis attendre** que celui de l'autre soit baissé : un seul peut entrer. Mais si les deux lèvent leur drapeau au même moment, les deux attendent pour toujours. C'est un **interblocage**.
- **Attendre d'abord, puis lever ton drapeau** : les deux peuvent passer le test avant qu'un drapeau soit levé, et les deux entrent.

Peterson ajoute `turn` pour départager quand les deux drapeaux sont levés.

<details><summary>Essaie : dans « flag[i] = true; while (flag[j]); », quelle condition échoue ?</summary>

La condition 4. Après que les deux ont levé leur drapeau, les deux attendent pour toujours : un interblocage. L'exclusion mutuelle tient quand même.

</details>

### Méthode pour l'examen : « cette solution assure-t-elle l'exclusion mutuelle ? »

1. Repère les variables partagées et le code avant la section critique.
2. Essaie de mettre les deux processus dedans : fais tourner P1 jusqu'à juste avant qu'il modifie la variable, puis fais tourner P2.
3. Si les deux peuvent être dedans, écris l'entrelacement en tableau : la réponse est non.
4. Sinon, explique pourquoi une seule valeur laisse entrer un processus.
5. Vérifie ensuite la condition 3 : arrête définitivement un processus hors de sa section. L'autre peut-il encore entrer ?
6. Termine en disant si elle utilise l'attente active.

### Méthode pour l'examen : qui entre dans Peterson ?

1. Écris l'ordre des écritures dans `turn`.
2. Prends la **dernière** valeur de `turn`.
3. Le processus qui a écrit cette valeur attend ; l'autre entre.
4. Quand celui qui est dedans met son drapeau à faux, celui qui attend entre.

### Méthode pour l'examen : y a-t-il un interblocage ?

1. Fais avancer chaque processus jusqu'à sa boucle d'attente, une ligne à la fois, en commutant après chaque ligne.
2. Écris les variables partagées après chaque ligne dans un tableau.
3. Si tous les processus sont bloqués dans une boucle et qu'aucun ne peut changer les variables, c'est un interblocage : la condition 4 échoue.
4. Si l'un peut toujours passer, cherche une famine : le même processus peut-il perdre à chaque fois ?

### Exercice type examen, résolu lentement

**Exercice.** Un étudiant propose cette solution pour deux processus, avec `occupe` partagé et faux au départ :

```text
while (occupe) ;      // attendre
occupe = true;
section critique
occupe = false;
```

Assure-t-elle l'exclusion mutuelle ? Utilise-t-elle l'attente active ?

1. **Variable partagée.** `occupe`, faux au départ. C'est la variable verrou de l'étape 6.
2. **Essaie de mettre les deux dedans.** P1 teste `occupe` : faux, il sort de la boucle. Le système change de processus avant que P1 le mette à vrai.
3. **P2 tourne.** P2 teste `occupe` : toujours faux. Il sort de la boucle, met `occupe = true` et entre.
4. **Retour à P1.** P1 reprend à `occupe = true` et entre aussi. Les deux sont dedans.
5. **Conclusion sur l'exclusion mutuelle.** Non, car le test et l'affectation sont deux gestes séparés.
6. **Attente.** `while (occupe) ;` boucle et teste sans arrêt : attente active.

**Réponse :** elle n'assure pas l'exclusion mutuelle, et elle utilise l'attente active.

### Deuxième exercice type examen : un Peterson faux

**Exercice.** Un étudiant écrit Peterson avec `turn = i` au lieu de `turn = j` :

```c
flag[i] = true;
turn = i;
while (flag[j] && turn == j)
    ;                     /* attente */
/* section critique */
flag[i] = false;
```

Assure-t-il l'exclusion mutuelle ?

1. **P0 commence.** Il exécute `flag[0] = true; turn = 0;`.
2. **P0 teste.** `flag[1] && turn == 1` : flag[1] est false, donc le test est faux et P0 entre.
3. **P1 commence.** Il exécute `flag[1] = true; turn = 1;`.
4. **P1 teste.** `flag[0] && turn == 0` : flag[0] est true, mais `turn` vaut 1, donc le test est faux. P1 entre aussi.
5. **Conclusion.** Les deux sont dedans.

**Réponse :** non. Chaque processus se donne la priorité à lui-même, donc le test d'attente peut être faux pour les deux. Avec `turn = j`, le dernier qui écrit `turn` attend, comme dans le vrai algorithme.

### À retenir

- `x = x + 1`, c'est lire, ajouter, écrire : un changement entre les deux peut perdre une mise à jour.
- Section critique : un processus à la fois. Quatre conditions ; l'alternance stricte casse la troisième.
- Variable verrou : pas d'exclusion mutuelle (test et affectation peuvent s'entrelacer).
- Peterson : le processus qui a écrit `turn` en dernier attend.
- Toutes ces solutions attendent en bouclant, ce qui gaspille le processeur.
- Drapeau puis attente : exclusion mutuelle, mais interblocage. Attente puis drapeau : pas d'exclusion mutuelle.
- Interblocage : personne ne bouge. Famine : un processus attend pour toujours pendant que les autres avancent.
- Dans Peterson, `turn = j` (on donne la priorité à l'autre), jamais `turn = i`.

## Key points

- Une section critique est le code qui accède à une donnée partagée ; un seul processus peut y être.
- Quatre conditions : exclusion, aucune hypothèse de vitesse, pas de blocage depuis l'extérieur de la SC, pas d'attente infinie.
- L'attente active boucle et gaspille le CPU ; sleep/wakeup bloque le processus à la place.
- Masquer les interruptions : risqué, supprime le multitâche, privilégié.
- La simple variable verrou échoue : les deux processus peuvent voir false et entrer.
- L'alternance stricte assure l'exclusion mais viole la condition 3.
- Peterson : flag[i] = true, turn = j, attendre tant que flag[j] && turn == j. Le dernier à écrire turn attend.
- `flag[i] = true; while (flag[j]);` assure l'exclusion mutuelle mais peut s'interbloquer ; tester avant de lever le drapeau casse l'exclusion mutuelle.
- Interblocage : chaque processus attend un autre ; famine : un processus attend pour toujours pendant que les autres avancent.
- TSL teste et pose un verrou en une seule instruction atomique, mais attend toujours en bouclant.

## Cards

Q: Qu'est-ce qu'une section critique ?
A: La partie d'un programme qui accède à une donnée partagée. Un seul processus à la fois peut être dans sa section critique.

Q: Les quatre conditions d'une coopération correcte ?
A: Jamais deux processus en SC ensemble ; aucune hypothèse de vitesse ; un processus hors de sa SC ne bloque jamais les autres ; aucun processus n'attend trop longtemps.

Q: Attente active ou sleep/wakeup ?
A: L'attente active boucle sur un test et gaspille le CPU. Sleep/wakeup bloque le processus jusqu'à ce que le processus sortant le réveille.

Q: Trois limites du masquage des interruptions ?
A: Un plantage en SC bloque le système ; plus de changement de contexte donc plus de multitâche ; c'est une instruction privilégiée qu'un processus utilisateur ne doit pas avoir.

Q: Pourquoi le simple verrou booléen échoue-t-il ?
A: Les deux processus peuvent tester v = false au même moment, puis le mettre à true et entrer tous les deux.

Q: Quel est le défaut de l'alternance stricte ?
A: Elle force P1, P2, P1… Si un processus s'arrête hors de sa SC, l'autre ne peut plus entrer (condition 3).

Q: Les deux variables partagées de Peterson ?
A: flag[2] (qui veut entrer) et turn (qui a la priorité).

Q: Code d'entrée de Peterson pour Pi ?
A: flag[i] = true; turn = j; while (flag[j] && turn == j) attendre;

Q: Avec Peterson, les deux écrivent turn. Qui entre ?
A: Celui qui n'a pas écrit turn en dernier. Le dernier à écrire cède la priorité et attend.

Q: Que manque-t-il à toutes les solutions par attente active ?
A: L'efficacité : les processus en attente consomment du temps CPU. Les sémaphores et les moniteurs évitent cela.

Q: Qu'est-ce qu'un interblocage ?
A: Chaque processus d'un groupe attend quelque chose que seul un autre processus en attente peut donner, donc plus aucun ne bouge.

Q: Qu'est-ce que la famine ?
A: Un processus attend sans fin pendant que les autres processus continuent d'avancer.

Q: flag[i] = true; while (flag[j]); quel est le problème ?
A: L'exclusion mutuelle tient, mais si les deux processus lèvent leur drapeau avant de tester, les deux bouclent pour toujours : un interblocage.

Q: Que fait l'instruction TSL ?
A: En un seul geste atomique, elle copie le verrou dans un registre et met le verrou à 1. Le test et l'affectation ne peuvent pas être séparés, donc deux processus ne peuvent pas voir tous les deux un verrou libre.

## Quiz

### Quelle solution n'assure PAS l'exclusion mutuelle ?
- [ ] L'alternance stricte
- [x] Un simple verrou booléen partagé
- [ ] L'algorithme de Peterson
> Tester v et l'affecter sont deux étapes séparées ; les deux processus peuvent passer le test.

### L'alternance stricte viole quelle condition ?
- [ ] Jamais deux processus en SC ensemble
- [x] Un processus hors de sa SC ne doit pas bloquer les autres
- [ ] Aucune hypothèse sur les vitesses
> Si P1 se termine, P2 entre une fois puis reste bloqué pour toujours.

### P0 exécute flag[0]=true; turn=1; puis P1 exécute flag[1]=true; turn=0. Qui entre en premier ?
- [x] P0
- [ ] P1
- [ ] Les deux
- [ ] Aucun
> turn = 0, donc la condition de P0 (turn == 1) est fausse et P0 entre. La condition de P1 est vraie, il attend.

### Pourquoi masquer les interruptions ne convient-il pas aux processus utilisateur ?
- [ ] C'est trop lent
- [x] C'est privilégié et permet à un processus de monopoliser le CPU
- [ ] Cela n'assure pas l'exclusion mutuelle sur un seul CPU
> Cela arrête aussi l'ordonnanceur piloté par l'horloge.

### Quelle façon d'attendre utilise l'algorithme de Peterson ?
- [x] L'attente active
- [ ] Sleep et wakeup
> Le processus boucle sur la condition du while.

### Les deux processus exécutent « flag[i] = true; while (flag[j]); » en même temps. Que se passe-t-il ?
- [ ] Les deux entrent en section critique
- [x] Les deux attendent pour toujours
- [ ] P0 entre toujours le premier
> Chacun voit le drapeau de l'autre levé : un interblocage. L'exclusion mutuelle tient quand même.

### Dans l'algorithme de Peterson, un étudiant écrit turn = i au lieu de turn = j. Alors :
- [x] Les deux processus peuvent être ensemble en section critique
- [ ] Il marche toujours
- [ ] Les deux processus attendent pour toujours
> Chaque processus se donne la priorité à lui-même, donc les deux tests d'attente peuvent être faux.

## Practice

1. Deux processus incrémentent un compteur partagé `x = 5` avec `x = x + 1`, fait en lecture, addition, écriture. Montre un entrelacement qui finit avec 6 au lieu de 7.
   <details><summary>Solution</summary>

   P1 lit 5. P2 lit 5. P1 écrit 6. P2 écrit 6. Valeur finale 6 : une incrémentation est perdue. L'incrémentation est une section critique et doit être protégée.

   </details>

2. Avec Peterson, P1 exécute d'abord `flag[1]=true; turn=0;`, puis P0 exécute `flag[0]=true; turn=1;`. Qui entre ? Que se passe-t-il quand il sort ?
   <details><summary>Solution</summary>

   La dernière valeur de turn est 1 (écrite par P0). P1 teste `flag[0] && turn == 0` : turn == 0 est faux, donc P1 entre. P0 teste `flag[1] && turn == 1` : les deux sont vrais, donc P0 attend. Quand P1 sort, il met `flag[1] = false`. La condition de P0 devient fausse et P0 entre.

   </details>

3. Vérifie `while (flag[j]); flag[i] = true; section critique; flag[i] = false;` avec les conditions 1, 3 et 4. Les deux drapeaux sont à false au départ.
   <details><summary>Solution</summary>

   **La condition 1 échoue.** P0 teste flag[1] : false, donc il sort de la boucle. Le système commute avant que P0 lève son drapeau. P1 teste flag[0] : false, lève flag[1] et entre. P0 reprend, lève flag[0] et entre aussi. Les deux sont dedans.

   **Les conditions 3 et 4 tiennent.** Hors de sa section, un processus a son drapeau baissé, donc il ne bloque personne, et aucun entrelacement ne laisse les deux en attente. L'algorithme reste faux, car la condition 1 échoue, et il attend en bouclant.

   </details>
