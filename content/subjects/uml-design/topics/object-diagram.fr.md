---
id: object-diagram
title: Diagrammes d'objets
lang: fr
---

## Learn

Un **diagramme de classes** modélise les **règles**. Un **diagramme d'objets** modélise des **faits** : des objets réels et leurs liens, figés à un instant. L'enseignant en demande un dans le DS après le diagramme de classes, à partir d'une courte histoire avec des noms et des valeurs.

### À quoi il sert

- Illustrer un diagramme de classes par un exemple concret qui l'explique.
- Montrer des détails qu'on ne voit pas dans le diagramme de classes.
- Modéliser un cas particulier ou une exception que le diagramme de classes ne généralise pas.

### Comment le dessiner

| Élément | Dans un diagramme de classes | Dans un diagramme d'objets |
| --- | --- | --- |
| Nom de la boîte | `Collaborateur` | `medsaid : Collaborateur`, **souligné** |
| Attributs | `nom : String` | `nom = "Ben Said"` (une valeur) |
| Compartiment des méthodes | affiché | **jamais affiché** |
| Relations | associations avec multiplicités | **liens**, sans multiplicités |
| Généralisation | dessinée | **jamais dessinée** |

- Le nom s'écrit `nomInstance : NomClasse`, souligné. On peut écrire `: NomClasse` seul pour un objet anonyme.
- Un attribut inconnu peut être omis : l'objet est alors **partiellement défini**.
- Chaque lien est une instance d'une association, donc il doit correspondre à une association du diagramme de classes.
- Pour l'héritage, on prend la **sous-classe** comme classe de l'objet et on lui donne aussi les attributs hérités.
- On peut dessiner une dépendance `<<instance of>>` d'un objet vers sa classe.

### Exemple corrigé (cours, activité bibliothèque)

La bibliothèque a « Robin Hood », « Histoire de la 2e guerre mondiale » et deux exemplaires de « Harry Potter ». Alain a emprunté Robin Hood. Félix a emprunté le livre d'histoire et un exemplaire de Harry Potter.

```mermaid
flowchart LR
  A["<u>alain : Abonne</u><br/>nom = Alain"] --- R["<u>ex1 : Exemplaire</u>"]
  R --- RH["<u>robin : Livre</u><br/>titre = Les Aventures de Robin Hood"]
  F["<u>felix : Abonne</u><br/>nom = Felix"] --- G["<u>ex2 : Exemplaire</u>"]
  G --- GM["<u>guerre : Livre</u><br/>titre = Histoire de la 2e guerre mondiale"]
  F --- H1["<u>ex3 : Exemplaire</u>"]
  H1 --- HP["<u>hp : Livre</u><br/>titre = Harry Potter"]
  H4["<u>ex4 : Exemplaire</u>"] --- HP
```
<p class="caption">Deux exemplaires pointent vers le même livre Harry Potter : le diagramme de classes a besoin d'une classe Livre et d'une classe Exemplaire.</p>

L'histoire impose le diagramme de classes : comme un titre a deux exemplaires, il faut **Livre** (le titre) et **Exemplaire** (une copie physique), avec Livre 1 — 1..* Exemplaire, et Abonné 0..1 — 0..* Exemplaire pour les emprunts.

<details><summary>Vérifie-toi : pourquoi n'y a-t-il pas de multiplicité sur les liens ?</summary>

Un lien relie deux objets précis. Les multiplicités comptent combien d'objets **peuvent** être liés, ce qui est une règle, donc elles n'ont leur place que dans le diagramme de classes.

</details>

### Erreurs fréquentes

- Oublier de souligner le nom de l'objet, ou n'écrire que le nom de la classe.
- Dessiner des méthodes ou des multiplicités.
- Dessiner une flèche d'héritage entre objets.
- Créer un lien qui n'a aucune association correspondante dans le diagramme de classes.

## Learn (beginner)

### Les règles contre une photo

Un diagramme de classes, c'est comme le règlement d'une école : « un élève appartient à une classe, une classe a plusieurs élèves ». Un diagramme d'objets est une **photo** prise un jour donné : « Sami est en 2B, Lina aussi ». La photo doit respecter les règles, mais elle montre de vrais noms et de vraies valeurs.

### Transformer une histoire en photo

1. Souligne chaque **chose nommée** dans l'histoire : une personne, un produit, un service. Chacune devient une boîte.
2. Écris son nom sous la forme `nom : Classe` et souligne-le.
3. Remplis les valeurs que donne l'histoire : `email = "..."`, `etat = neuf`.
4. Trace un trait pour chaque relation citée dans l'histoire : « travaille dans », « a emprunté », « validé par ».

### Ce qu'on ne dessine jamais

Pas de méthodes, pas de multiplicités, pas de flèches d'héritage. Si un objet est un Collaborateur, nomme simplement sa classe Collaborateur et liste toutes ses valeurs, y compris celles héritées d'Utilisateur.

### Vérifie-toi

<details><summary>Comment écrire un objet « ahmed » de la classe Gestionnaire ?</summary>

`ahmed : Gestionnaire`, souligné, avec ses valeurs : `matricule = G123`, `niveauAcces = 2`, etc.

</details>

### En une phrase

Un diagramme d'objets est une photo du diagramme de classes : des boîtes `nom : Classe` soulignées avec des valeurs, reliées sans multiplicités ni héritage.

## Key points

- Diagramme de classes = règles ; diagramme d'objets = faits à un instant.
- Nom d'un objet : `nom : Classe`, souligné.
- Les attributs reçoivent des valeurs ; les valeurs inconnues peuvent être omises (objet partiellement défini).
- Pas de compartiment des méthodes, pas de multiplicités, pas de généralisation.
- Chaque lien est une instance d'une association du diagramme de classes.
- Facultatif : une dépendance `<<instance of>>` vers la classe.

## Cards

Q: Différence entre un diagramme de classes et un diagramme d'objets ?
A: Le diagramme de classes modélise des règles (classes, associations, multiplicités) ; le diagramme d'objets modélise des faits (instances et liens à un instant).

Q: Comment nomme-t-on un objet dans un diagramme d'objets ?
A: `nomInstance : NomClasse`, souligné.

Q: Quelles parties d'une boîte de classe disparaissent dans un diagramme d'objets ?
A: Le compartiment des méthodes ; les attributs ne gardent que leurs valeurs.

Q: Dessine-t-on les multiplicités dans un diagramme d'objets ?
A: Non, les liens relient des objets précis.

Q: Dessine-t-on la généralisation dans un diagramme d'objets ?
A: Non, jamais. L'objet prend sa classe la plus spécifique.

Q: Qu'est-ce qu'un objet partiellement défini ?
A: Un objet dont toutes les valeurs d'attributs ne sont pas données.

Q: Trois usages d'un diagramme d'objets ?
A: Illustrer le diagramme de classes par un exemple, montrer des détails que le diagramme de classes cache, et modéliser des cas particuliers ou des exceptions.

## Quiz

### Quelle boîte est correcte pour un objet de la classe Service ?
- [ ] `Service` avec `code : String`
- [x] `srd : Service` souligné, avec `code = SRD`
- [ ] `srd : Service` avec `+getCode()`
> Un objet a un `nom : Classe` souligné et des valeurs d'attributs, jamais de méthodes.

### Dans un diagramme d'objets, tu vois `1..*` sur un lien. Qu'est-ce qui ne va pas ?
- [x] On ne dessine pas de multiplicités sur les liens
- [ ] Rien, c'est obligatoire
- [ ] Il faudrait `*`
> Les liens relient des objets précis ; le dénombrement appartient au diagramme de classes.

### Collaborateur hérite d'Utilisateur. Comment dessiner medsaid ?
- [ ] Deux boîtes reliées par une flèche d'héritage
- [x] Une boîte `medsaid : Collaborateur` avec tous ses attributs
- [ ] Une boîte `medsaid : Utilisateur`
> La généralisation n'est jamais dessinée : on prend la classe la plus spécifique et on lui donne aussi les valeurs héritées.

## Practice

1. Un hôtel a les chambres 101 (double, 80 D) et 102 (simple, 50 D). Mme Trabelsi occupe la chambre 101. Dessine le diagramme d'objets.
   <details><summary>Solution</summary>

   Boîtes : `h : Hotel`, `c101 : Chambre` (`numero = 101`, `typeLit = double`, `prix = 80`), `c102 : Chambre` (`numero = 102`, `typeLit = simple`, `prix = 50`), `p : Personne` (`nom = Trabelsi`). Liens : `h`–`c101`, `h`–`c102` (instances de composition), et `p`–`c101` (occupation). Tous les noms soulignés, pas de méthodes, pas de multiplicités.

   </details>

2. Pourquoi l'histoire de la bibliothèque demande-t-elle deux classes, Livre et Exemplaire ?
   <details><summary>Solution</summary>

   Harry Potter a deux exemplaires. Ils partagent le titre mais sont des objets physiques différents, et un seul est emprunté. Le titre (Livre) et la copie (Exemplaire) doivent donc être des classes séparées.

   </details>
