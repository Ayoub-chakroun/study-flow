---
id: test-levels-types
title: Cycles de vie, niveaux de test et types de test
lang: fr
---

## Learn

### Modèles de cycle de vie et test

Un modèle de cycle de vie du développement logiciel (SDLC) décrit les activités de développement et leurs liens. Le modèle change notre façon de tester : la portée et le moment des activités de test, le niveau de détail de la documentation, les techniques, l'automatisation et le rôle du testeur.

- **Modèles séquentiels** (cascade, cycle en V) : chaque phase commence quand la précédente se termine. Dans le modèle en cascade, les tests ont lieu seulement après le développement. Le **cycle en V** relie chaque niveau de test à une phase de développement, donc le test commence tôt (conception des tests pendant les exigences et la conception).
- **Modèles itératifs et incrémentaux** (spirale, prototypage, Processus Unifié, agile) : le système grandit par morceaux. Chaque itération peut avoir des tests statiques et dynamiques à tous les niveaux. Les livraisons fréquentes demandent un retour rapide et de solides **tests de régression**.
- **Agile** (Scrum, Kanban, XP) : des sprints courts de 1 à 4 semaines, une documentation légère, beaucoup d'automatisation des tests, et surtout du test manuel basé sur l'expérience comme le test exploratoire.

### Le test comme moteur du développement

Les trois approches définissent les tests **avant** le code (l'idée du « shift left »).

| Approche | Niveau des tests | Idée |
| --- | --- | --- |
| **TDD** | Composant, écrits par les développeurs | Rouge : écrire un test qui échoue. Vert : écrire le code pour le réussir. Refactoriser. |
| **BDD** | Comportement du système | Critères d'acceptation en langage courant : Given, When, Then (outils : Cucumber, Behave) |
| **ATDD** | Acceptation | Développeurs, testeurs et métier écrivent les tests d'acceptation à partir des user stories |

```python
def test_total():
    assert total_price([10, 20, 30]) == 60   # écrit en premier, échoue (rouge)

def total_price(cart):
    return sum(cart)                          # le code le plus simple qui passe (vert)
```

**DevOps** réunit développement et exploitation avec la CI (intégration continue : fusionner souvent et lancer des tests automatisés) et la CD (livraison ou déploiement continus : garder toujours le code déployable). Il donne un retour rapide et un bon shift left, mais le pipeline doit être construit et maintenu, et des tests manuels du point de vue de l'utilisateur restent nécessaires.

Le **shift left** veut dire tester plus tôt : relire les spécifications, écrire les tests avant le code, lancer les tests statiques avant les dynamiques et commencer les tests non fonctionnels au niveau composant. Cela coûte un peu d'effort au début et en fait gagner davantage ensuite.

Une **rétrospective** à la fin d'une itération demande ce qui a marché, ce qui n'a pas marché et comment s'améliorer.

### Les niveaux de test

Un niveau de test est un groupe d'activités de test gérées ensemble. Les niveaux diffèrent par l'objet de test, les objectifs, la base de test, les défauts typiques, l'approche et qui s'en charge.

1. **Test de composant (unitaire).** Un composant isolé, en général par les développeurs, souvent avec un framework unitaire ou un harnais de test.
2. **Test d'intégration des composants.** Les interfaces et les interactions entre composants. La stratégie peut être ascendante, descendante ou big bang (tout en même temps, tard et risqué).
3. **Test système.** Le comportement de tout le système : tests fonctionnels, de bout en bout et non fonctionnels, souvent par une équipe indépendante dans un environnement représentatif.
4. **Test d'intégration système.** Les interfaces avec d'autres systèmes, progiciels et micro-services, y compris des services web externes.
5. **Test d'acceptation.** La validation que le système est prêt à être déployé et répond aux besoins métier, idéalement par les utilisateurs. Formes :
   - acceptation utilisateur ;
   - acceptation opérationnelle (par les opérateurs et les administrateurs) ;
   - acceptation contractuelle et réglementaire ;
   - tests **alpha** (sur le site du développeur, par des personnes extérieures à l'équipe de développement) ;
   - tests **bêta** (sur les sites mêmes des clients).

### Les types de test

Un type de test regroupe des activités de test qui visent des caractéristiques précises.

- Les **tests fonctionnels** vérifient ce que fait le système. Ils s'appliquent à tous les niveaux.
- Les **tests non fonctionnels** vérifient à quel point il le fait bien, par exemple la performance, l'utilisabilité, la sécurité, la fiabilité et la compatibilité. Ils peuvent aussi commencer au niveau composant.
- Les **tests boîte blanche** sont basés sur la structure interne, comme la couverture du code.
- Les **tests liés aux changements** suivent une modification. Le **test de confirmation** vérifie qu'un défaut corrigé l'est vraiment. Le **test de régression** vérifie qu'une modification n'a pas cassé quelque chose qui marchait.

Les tests boîte noire utilisent seulement les spécifications. Les tests boîte blanche utilisent la structure. Les deux peuvent être fonctionnels ou non fonctionnels.

### Le test de maintenance

Un logiciel déjà en production change encore : modifications, migration vers une nouvelle plateforme, mise hors service. Le **test de maintenance** est le test après de tels changements. Il combine la confirmation du changement avec une analyse d'impact et des tests de régression des parties qui pourraient être touchées.

## Learn (beginner)

### Les niveaux comme la construction d'une voiture

- Vérifier un seul boulon ou une seule bougie, c'est le **test de composant**.
- Vérifier que le moteur et la boîte de vitesses fonctionnent ensemble, c'est le **test d'intégration**.
- Conduire toute la voiture sur la piste, c'est le **test système**.
- Laisser le client la conduire et dire « oui, c'est ce que je voulais », c'est le **test d'acceptation**.

Chaque étape trouve un genre de problème différent, donc il nous les faut toutes.

### Alpha et bêta

L'alpha est une répétition générale au théâtre, avec des invités bienveillants. La bêta est la vraie première chez d'autres personnes, avec de vrais spectateurs.

### Confirmation contre régression

Tu répares un robinet qui fuit. Tu l'ouvres pour vérifier qu'il ne fuit plus : c'est la **confirmation**. Tu vérifies aussi que la douche marche encore : c'est la **régression**.

### TDD en trois mots

Rouge, vert, refactoriser. D'abord écrire un test et le voir échouer. Ensuite écrire le plus petit code qui passe. Ensuite nettoyer le code pendant que le test te protège.

### Vérifie-toi

Quelles sont les trois étapes du TDD ?

<details><summary>Réponse</summary>

Rouge (écrire un test qui échoue), vert (écrire le code qui passe), refactoriser.

</details>

### En une phrase

On teste d'abord les petits morceaux, puis les plus gros, puis avec de vrais utilisateurs, et chaque type de test regarde quelque chose de différent.

## Key points

- Cycle en V : chaque phase de développement a un niveau de test correspondant, et la conception des tests commence tôt.
- Agile : itérations courtes, automatisation, tests de régression et test exploratoire.
- Le TDD écrit d'abord les tests unitaires. Le BDD utilise Given, When, Then. L'ATDD part des critères d'acceptation.
- Niveaux : composant, intégration des composants, système, intégration système, acceptation.
- Alpha : sur le site du développeur. Bêta : sur les sites des clients.
- Les tests de confirmation vérifient une correction. Les tests de régression vérifient que rien d'autre n'est cassé.
- Le test de maintenance suit les changements d'un système déjà en production.

## Cards

Q: Qu'est-ce que le cycle en V ?
A: Un modèle séquentiel où chaque phase de développement est liée à un niveau de test, donc les activités de test commencent tôt.

Q: Quelles sont les trois étapes du TDD ?
A: Rouge (écrire un test qui échoue), vert (écrire le code qui passe), refactoriser.

Q: Que décrivent Given, When, Then en BDD ?
A: Given : l'état initial. When : l'action. Then : le résultat attendu.

Q: Sur quoi porte le test d'intégration des composants ?
A: Les interfaces et les interactions entre composants.

Q: L'intégration big bang ?
A: Tous les composants sont intégrés en même temps, en général tard dans le projet.

Q: Test alpha contre test bêta ?
A: L'alpha a lieu dans l'organisation du développeur, par des personnes qui ne font pas partie de l'équipe de développement. La bêta a lieu sur les sites mêmes des clients.

Q: Test de confirmation contre test de régression ?
A: La confirmation vérifie qu'un défaut corrigé est corrigé. La régression vérifie qu'un changement n'a pas cassé le comportement existant.

Q: Qu'apporte la CI/CD au test ?
A: Des tests automatisés lancés à chaque changement, donc un retour rapide et un code qui reste déployable.

Q: Qu'est-ce que le shift left ?
A: Faire les activités de test plus tôt dans le cycle de vie.

Q: Qu'est-ce que le test de maintenance ?
A: Le test après un changement, une migration ou une mise hors service d'un système en production, avec une analyse d'impact et des tests de régression.

## Quiz

### Dans quel modèle le test a-t-il lieu seulement après la fin de tout le développement ?
- [x] La cascade
- [ ] Le cycle en V
- [ ] Scrum
> Le cycle en V et les modèles itératifs ramènent le test plus tôt.

### Quel niveau se concentre sur les interfaces entre composants ?
- [ ] Le test de composant
- [x] Le test d'intégration des composants
- [ ] Le test d'acceptation
> Le test de composant se fait en isolation.

### Après avoir corrigé un défaut, tu relances le test qui échouait. De quoi s'agit-il ?
- [x] Test de confirmation
- [ ] Test de régression
- [ ] Test alpha
> La régression relancerait d'autres tests pour trouver des effets de bord.

### En TDD, qu'est-ce qui vient en premier ?
- [ ] Le code
- [x] Un test automatisé qui échoue
- [ ] La refactorisation
> Le rouge vient en premier.

### Qui mène normalement un test bêta ?
- [ ] Les développeurs sur leurs propres machines
- [x] Des clients potentiels ou existants sur leurs propres sites
- [ ] Le responsable des tests
> L'alpha se fait sur le site du développeur.

## Practice

1. Une application bancaire calcule les intérêts composés dans une fonction, envoie des données de l'écran vers la couche métier, permet à un client de demander une ligne de crédit, appelle un service externe de notation de crédit, et permet au banquier d'approuver un prêt. Donne le niveau de test de chacun.
   <details><summary>Solution</summary>

   La fonction des intérêts composés : test de composant. Les données de l'écran vers la couche métier : test d'intégration des composants. Le client qui demande une ligne de crédit : test système. L'usage du service externe de notation : test d'intégration système. Le banquier qui approuve ou refuse une demande de prêt : test d'acceptation.

   </details>

2. Écris la première étape TDD (rouge) pour une fonction `is_even(n)`.
   <details><summary>Solution</summary>

   ```python
   def test_is_even():
       assert is_even(4) is True
       assert is_even(7) is False
   ```

   Il échoue car `is_even` n'existe pas encore. Ensuite on écrit le plus petit code qui passe, par exemple `return n % 2 == 0`, et on refactorise.

   </details>
