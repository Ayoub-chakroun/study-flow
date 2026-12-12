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

## Key points

- Une section critique est le code qui accède à une donnée partagée ; un seul processus peut y être.
- Quatre conditions : exclusion, aucune hypothèse de vitesse, pas de blocage depuis l'extérieur de la SC, pas d'attente infinie.
- L'attente active boucle et gaspille le CPU ; sleep/wakeup bloque le processus à la place.
- Masquer les interruptions : risqué, supprime le multitâche, privilégié.
- La simple variable verrou échoue : les deux processus peuvent voir false et entrer.
- L'alternance stricte assure l'exclusion mais viole la condition 3.
- Peterson : flag[i] = true, turn = j, attendre tant que flag[j] && turn == j. Le dernier à écrire turn attend.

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

## Practice

1. Deux processus incrémentent un compteur partagé `x = 5` avec `x = x + 1`, fait en lecture, addition, écriture. Montre un entrelacement qui finit avec 6 au lieu de 7.
   <details><summary>Solution</summary>

   P1 lit 5. P2 lit 5. P1 écrit 6. P2 écrit 6. Valeur finale 6 : une incrémentation est perdue. L'incrémentation est une section critique et doit être protégée.

   </details>

2. Avec Peterson, P1 exécute d'abord `flag[1]=true; turn=0;`, puis P0 exécute `flag[0]=true; turn=1;`. Qui entre ? Que se passe-t-il quand il sort ?
   <details><summary>Solution</summary>

   La dernière valeur de turn est 1 (écrite par P0). P1 teste `flag[0] && turn == 0` : turn == 0 est faux, donc P1 entre. P0 teste `flag[1] && turn == 1` : les deux sont vrais, donc P0 attend. Quand P1 sort, il met `flag[1] = false`. La condition de P0 devient fausse et P0 entre.

   </details>
