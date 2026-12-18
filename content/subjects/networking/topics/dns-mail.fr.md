---
id: dns-mail
title: DNS et messagerie
lang: fr
---

## Learn

### Pourquoi le DNS

Pour joindre un serveur web, un client a besoin de l'IP du serveur, du port et du protocole. Trois simplifications rendent cela facile :

1. Chaque protocole a un **port par défaut** (HTTP, c'est 80), donc on peut omettre le port.
2. L'URL devient `http://nom`.
3. Un **nom** remplace l'adresse IP, mais il faut alors une **résolution** : du nom vers l'IP.

### Résolveur, cache et serveurs

Le **résolveur** fait partie du système d'exploitation. L'application cliente lui donne un nom, et il contacte un serveur DNS. Le résolveur garde les réponses dans un **cache**, donc la requête suivante pour le même nom est immédiate. Cela réduit la charge du serveur DNS, accélère la communication et garde les applications simples.

Le client connaît l'adresse du serveur DNS par **DHCP** (dans l'ACK) ou par configuration manuelle.

Tout Internet ne tient pas dans une seule base, donc le DNS est une hiérarchie **distribuée**. Un domaine a des sous-domaines (`serveur1.isimm.tn`), chaque zone est gérée par un serveur DNS, avec la **racine** au sommet.

### Types de serveurs DNS

| Type | Rôle |
| --- | --- |
| Cache | Stocke les réponses temporairement. Accélère les requêtes suivantes |
| Forwarder (redirecteur) | Ne résout pas lui-même. Il transmet les requêtes à un autre cache ou forwarder |
| Primaire | Autorité pour un domaine. Contient la base officielle, le **fichier de zone** |
| Secondaire | Une copie du primaire. Il se synchronise en TCP. Il prend le relais si le primaire tombe en panne |

### Enregistrements et TTL

| Enregistrement | Rôle |
| --- | --- |
| A | Nom de domaine vers adresse IP |
| NS | Serveur de noms du domaine (qui fait autorité) |
| MX | Serveur de messagerie du domaine |

Chaque réponse est mise en cache pour sa durée **TTL** (time to live), par exemple 2 jours. Les réponses NS ne doivent pas rester trop longtemps en cache, sinon un changement d'adresse du serveur rend la zone injoignable.

### Résoudre `serveur1.isimm.tn`

Types de requêtes : **récursive** (le client veut la réponse finale, utilisée par le résolveur) et **itérative** (le serveur répond en partie et te renvoie vers un autre DNS).

<figure class="fig">
<svg viewBox="0 0 340 484" role="img" aria-label="Résolution de serveur1.isimm.tn étape par étape">
<rect class="f-a" x="1" y="2" width="66" height="46" rx="4"/>
<text class="f-xs f-ink" x="34" y="29.7">Résolveur</text>
<rect class="f-a" x="69" y="2" width="66" height="46" rx="4"/>
<text class="f-xs f-ink f-b" x="102" y="21.7">DNS</text>
<text class="f-xs" x="102" y="37.7">cache</text>
<rect class="f-a" x="137" y="2" width="66" height="46" rx="4"/>
<text class="f-xs f-ink f-b" x="170" y="21.7">DNS</text>
<text class="f-xs" x="170" y="37.7">racine</text>
<rect class="f-a" x="205" y="2" width="66" height="46" rx="4"/>
<text class="f-xs f-ink f-b" x="238" y="21.7">DNS</text>
<text class="f-xs" x="238" y="37.7">.tn</text>
<rect class="f-a" x="273" y="2" width="66" height="46" rx="4"/>
<text class="f-xs f-ink f-b" x="306" y="21.7">DNS</text>
<text class="f-xs" x="306" y="37.7">isimm.tn</text>
<path class="f-conn f-dash" d="M34,48 V482 M102,48 V482 M170,48 V482 M238,48 V482 M306,48 V482"/>
<text class="f-s f-ink f-halo" x="82" y="79.0">serveur1.isimm.tn ?</text>
<text class="f-s f-ink f-halo" x="82" y="96.0">(récursive)</text>
<path class="f-line" d="M34,108 L92.0,108"/>
<polygon class="f-head" points="100.0,108 89.0,102 89.0,114"/>
<text class="f-s f-ink f-halo" x="136" y="139.0">serveur1.isimm.tn ?</text>
<path class="f-line" d="M102,151 L160.0,151"/>
<polygon class="f-head" points="168.0,151 157.0,145 157.0,157"/>
<text class="f-s f-ink f-halo" x="136" y="182.0">je ne sais pas, demande</text>
<text class="f-s f-ink f-halo" x="136" y="199.0">à .tn (NS ip2)</text>
<path class="f-line f-dash" d="M170,211 L112.0,211"/>
<polygon class="f-head" points="104.0,211 115.0,205 115.0,217"/>
<text class="f-s f-ink f-halo" x="170" y="242.0">serveur1.isimm.tn ?</text>
<path class="f-line" d="M102,254 L228.0,254"/>
<polygon class="f-head" points="236.0,254 225.0,248 225.0,260"/>
<text class="f-s f-ink f-halo" x="170" y="285.0">demande à isimm.tn (NS</text>
<text class="f-s f-ink f-halo" x="170" y="302.0">ip1)</text>
<path class="f-line f-dash" d="M238,314 L112.0,314"/>
<polygon class="f-head" points="104.0,314 115.0,308 115.0,320"/>
<text class="f-s f-ink f-halo" x="204" y="345.0">serveur1.isimm.tn ?</text>
<path class="f-line" d="M102,357 L296.0,357"/>
<polygon class="f-head" points="304.0,357 293.0,351 293.0,363"/>
<text class="f-s f-ink f-halo" x="204" y="388.0">A 41.0.0.1</text>
<path class="f-line f-dash" d="M306,400 L112.0,400"/>
<polygon class="f-head" points="104.0,400 115.0,394 115.0,406"/>
<text class="f-s f-ink f-halo" x="78" y="431.0">A 41.0.0.1 (mis en</text>
<text class="f-s f-ink f-halo" x="78" y="448.0">cache)</text>
<path class="f-line f-dash" d="M102,460 L44.0,460"/>
<polygon class="f-head" points="36.0,460 47.0,454 47.0,466"/>
</svg>
</figure>

La réponse finale est mise en cache par le DNS cache puis par le résolveur. Il y a **13** serveurs racine (un primaire et 12 secondaires) pour qu'une panne n'arrête pas Internet. Une mise à jour du fichier de zone sur le primaire est copiée automatiquement vers les secondaires.

### Ce que chaque serveur doit avoir configuré

- **Résolveur** : l'IP d'un cache ou d'un forwarder. Seulement des requêtes récursives.
- **Cache** : l'IP des serveurs racine (ils sont 13).
- **Forwarder** : l'IP d'un ou plusieurs caches ou forwarders.
- **Secondaire** : l'IP du primaire.
- **Primaire** : le nom de domaine, le fichier de zone et ses enregistrements (type, nom, IP, TTL).

### Pourquoi un résolveur ne peut pas pointer vers un serveur root

Un **serveur root** répond seulement aux requêtes **itératives** : il dit « demande au serveur de `.tn` » et s'arrête. Un résolveur envoie des requêtes **récursives** : il veut l'IP finale. Donc un résolveur doit pointer vers un cache ou un forwarder, qui fait ensuite le parcours depuis la racine.

<details><summary>Vérifie-toi : quel serveur doit avoir les adresses des serveurs root configurées ?</summary>

Le DNS cache. Il commence chaque parcours par un serveur root, donc il doit connaître leurs 13 adresses.

</details>

### Déléguer un sous-domaine

**Déléguer** un sous-domaine, c'est le confier à d'autres serveurs. Le serveur de `tn` arrête de répondre pour `isimm.tn` et indique les serveurs qui le font. La délégation demande du travail des deux côtés.

Sur le serveur parent (celui de `tn`), ajoute des enregistrements NS qui nomment les nouveaux serveurs, et leurs enregistrements A :

```
isimm.tn.      NS  ns1.isimm.tn.
isimm.tn.      NS  ns2.isimm.tn.
ns1.isimm.tn.  A   193.95.32.2
ns2.isimm.tn.  A   193.95.32.3
```

Les deux enregistrements A s'appellent des **glue records**. Ils sont nécessaires car les noms `ns1.isimm.tn` et `ns2.isimm.tn` sont dans la zone qu'ils servent. Sans eux, personne ne trouverait l'IP des serveurs.

Sur les nouveaux serveurs, l'un devient **primaire** et l'autre **secondaire** :

- Primaire (193.95.32.2) : crée la zone `isimm.tn`, son fichier de zone, les mêmes NS et les enregistrements A de ns1 et ns2.
- Secondaire (193.95.32.3) : déclare la zone `isimm.tn` comme secondaire, avec l'IP du primaire. Il copie le fichier de zone en TCP.

```mermaid
flowchart TD
  T["serveur tn : NS et glue A pour isimm.tn"] -->|délègue| P["ns1 193.95.32.2 : primaire de isimm.tn"]
  P -->|transfert de zone en TCP| S["ns2 193.95.32.3 : secondaire de isimm.tn"]
```
<p class="caption">Le parent ne fait qu'indiquer le chemin. Le fichier de zone est sur le primaire et copié sur le secondaire.</p>

### Ajouter un nom pour un serveur

Pour rendre un serveur web joignable sous le nom `www.isimm.tn`, ajoute un enregistrement A dans le fichier de zone du primaire de `isimm.tn` :

```
www.isimm.tn.  A  193.95.32.4
```

Le secondaire le reçoit par synchronisation. Le parent `tn` ne change rien, car il sait seulement qui gère `isimm.tn`.

Un serveur de messagerie demande un enregistrement MX pour le domaine, plus un enregistrement A pour le nom du serveur :

```
isimm.tn.       MX  10 mail.isimm.tn.
mail.isimm.tn.  A   193.95.32.7
```

Le nombre 10 est la préférence : avec plusieurs MX, le plus petit nombre est essayé d'abord. Le cours cite seulement le MX, donc ce détail vient de la norme DNS.

<details><summary>Vérifie-toi : après avoir ajouté www sur le primaire, que faut-il faire sur le secondaire ?</summary>

Rien à la main. Le secondaire copie le fichier de zone du primaire, donc le nouvel enregistrement arrive tout seul.

</details>

### Déplacer un serveur avec peu de coupure (TTL)

Les caches gardent une réponse pendant son **TTL**. Si tu changes une IP alors que le TTL est de 2 jours, certains clients gardent l'ancienne IP jusqu'à 2 jours. L'astuce est de baisser le TTL **avant** le déménagement.

1. Baisse le TTL de l'enregistrement à une petite valeur, sous la coupure permise. Pour une limite de 2 heures, prends 1 heure.
2. Attends au moins l'**ancien** TTL (2 jours), pour que chaque cache ait le TTL court.
3. Change l'IP sur le primaire. Garde l'ancien serveur allumé pendant la bascule.
4. En moins du nouveau TTL, chaque cache a la nouvelle IP. La coupure reste sous la limite.
5. Remets le TTL à sa valeur normale.

<details><summary>Vérifie-toi : pourquoi attendre l'ancien TTL à l'étape 2, et pas le nouveau ?</summary>

Un cache qui a pris l'enregistrement juste avant l'étape 1 le garde avec l'ancien TTL. C'est seulement après l'ancien TTL que toutes les copies ont une vie courte.

</details>

### Partager la charge avec le DNS (round robin)

Avec deux copies d'un site, ajoute deux enregistrements A pour le même nom :

```
www.isimm.tn.  A  193.95.32.5
www.isimm.tn.  A  193.95.32.6
```

Le serveur renvoie les deux et change leur ordre. La plupart des clients prennent le premier, donc des clients différents vont vers des serveurs différents. On appelle ça le **round robin DNS**.

Le partage n'est **pas équilibré**. Un cache garde une réponse pendant tout le TTL, donc tous ses clients vont vers le même serveur. Le cache d'un gros fournisseur peut envoyer des milliers d'utilisateurs vers une seule machine. Le DNS ne sait pas non plus si un serveur est chargé ou en panne.

### La messagerie

- Pour envoyer un mail, l'enregistrement DNS **MX** du domaine de destination donne le serveur de messagerie.
- **SMTP** envoie le courrier. **POP3** et **IMAP** le reçoivent.

### UDP ou TCP pour le DNS

Le DNS utilise **UDP** pour la plupart des échanges (rapide, léger) et **TCP** entre serveurs primaire et secondaire (les transferts de zone ont besoin de fiabilité). DHCP n'utilise que UDP, parce qu'il a besoin du broadcast.

### Exemple résolu : un nouveau domaine d'école

**Énoncé.** La zone `tn` est sur 41.228.0.1. On délègue `ecole.tn` à 41.228.10.2 et 41.228.10.3. Un serveur web sur 41.228.10.20 doit répondre au nom `www.ecole.tn`. Son TTL est de 1 jour. Plus tard le site passe sur 41.228.10.21 avec au plus 30 minutes de coupure. Puis une copie est mise sur 41.228.10.22.

**Étape 1 : les types.** 41.228.0.1 est le primaire de `tn`. 41.228.10.2 est le primaire de `ecole.tn`, et 41.228.10.3 son secondaire.

**Étape 2 : la délégation.** Sur 41.228.0.1, ajoute :

```
ecole.tn.      NS  ns1.ecole.tn.
ecole.tn.      NS  ns2.ecole.tn.
ns1.ecole.tn.  A   41.228.10.2
ns2.ecole.tn.  A   41.228.10.3
```

Sur 41.228.10.2, crée la zone `ecole.tn` avec les mêmes NS et A. Sur 41.228.10.3, déclare `ecole.tn` comme secondaire avec le primaire 41.228.10.2.

**Étape 3 : le nom web.** Sur le primaire 41.228.10.2, ajoute `www.ecole.tn. A 41.228.10.20` avec un TTL de 1 jour. Le secondaire le copie.

**Étape 4 : le déménagement.** Au moins 1 jour avant, baisse le TTL de `www` à 15 minutes. Après 1 jour, change-le en 41.228.10.21. En 15 minutes, chaque cache a la nouvelle IP. Puis remets le TTL à 1 jour.

**Étape 5 : la copie.** Ajoute un deuxième enregistrement A `www.ecole.tn. A 41.228.10.22`. Le serveur alterne les deux adresses, mais les caches rendent le partage inégal.

**Vérifie le résultat.** Le parent n'a que des NS et des glue records. Chaque enregistrement de machine est sur le primaire de `ecole.tn`. Le nouveau TTL (15 minutes) est sous la limite de 30 minutes.

### Erreurs fréquentes

- **Pointer un résolveur vers un serveur root.** Un root répond seulement en itératif. Utilise un cache ou un forwarder.
- **Oublier les glue records.** Quand les noms des serveurs sont dans la zone déléguée, le parent a besoin de leurs enregistrements A.
- **Ajouter www sur le parent.** Les enregistrements de machines vont dans le fichier de zone du primaire du sous-domaine.
- **Configurer à la main les enregistrements du secondaire.** Il les copie du primaire. Il a seulement besoin de l'IP du primaire.
- **Changer l'IP d'abord, puis baisser le TTL.** Les caches ont déjà le TTL long. Baisse-le d'abord et attends l'ancien TTL.
- **Dire que le round robin équilibre parfaitement.** Les caches envoient tous leurs clients vers une adresse pendant tout le TTL.

### En une phrase

Le parent indique le sous-domaine avec des NS et des glue records, le primaire a le fichier de zone, et le TTL décide combien de temps les caches gardent une réponse.

## Learn (beginner)

### Ce que tu sauras faire

- Dire ce qu'il faut configurer sur un résolveur, un cache, un forwarder, un primaire et un secondaire.
- Écrire les enregistrements qui délèguent un sous-domaine.
- Ajouter un nom pour un serveur web ou de messagerie.
- Préparer le déménagement d'un serveur avec peu de coupure, grâce au TTL.
- Expliquer le partage de charge par DNS et pourquoi il est inégal.

### Étape 1 : des noms et des numéros

Les machines parlent avec des adresses IP, comme `193.95.32.4`. Les gens préfèrent des noms, comme `www.isimm.tn`. Le **DNS** (Domain Name System) est l'annuaire qui transforme un nom en IP.

La question « quelle IP a ce nom ? » s'appelle une **résolution**. La réponse est un **enregistrement**. Un **enregistrement A** dit : ce nom a cette IP.

```
www.isimm.tn.  A  193.95.32.4
```

Lis-le de gauche à droite : le nom `www.isimm.tn`, le type A, l'IP `193.95.32.4`. Le point à la fin veut dire « nom complet, rien à ajouter ».

<details><summary>Essaie : que dit `mail.isimm.tn. A 193.95.32.7` ?</summary>

La machine nommée `mail.isimm.tn` a l'IP `193.95.32.7`. C'est un enregistrement A, donc nom vers IP.

</details>

### Étape 2 : les assistants de ton côté

Ton ordinateur a un petit programme, le **résolveur**. Il demande à un serveur DNS pour toi et garde les réponses dans un **cache**, un carnet des réponses récentes.

Le résolveur ne cherche pas seul. Il envoie une requête **récursive** : « donne-moi la réponse finale ». Il l'envoie à un serveur **DNS cache**. Ce serveur parcourt la hiérarchie pour toi et garde aussi les réponses. Un **forwarder** est un serveur qui ne parcourt jamais lui-même. Il passe chaque requête à un autre cache ou forwarder.

| Qui | Ce qu'il faut configurer |
| --- | --- |
| Résolveur | L'IP d'un cache ou d'un forwarder |
| Cache | Les IP des serveurs root |
| Forwarder | L'IP d'un ou plusieurs caches ou forwarders |

<details><summary>Essaie : pourquoi le cache a-t-il besoin des IP des serveurs root, et pas le résolveur ?</summary>

Le cache commence chaque parcours par un serveur root. Le résolveur ne parcourt jamais. Il demande seulement au cache.

</details>

### Étape 3 : la hiérarchie et ses propriétaires

Aucun serveur ne connaît tous les noms. Les noms forment un arbre : la **racine** en haut, puis `tn`, puis `isimm.tn`. Chaque partie de l'arbre est une **zone**, qui a ses propres serveurs.

- Le serveur **primaire** d'une zone a la liste officielle, le **fichier de zone**. C'est là qu'on modifie les enregistrements.
- Le **secondaire** garde une copie. Il copie le fichier de zone du primaire en TCP. Il répond si le primaire est en panne.

Un serveur root répond seulement en **itératif** : « je ne sais pas, demande au serveur de `tn` ». C'est pour ça qu'un résolveur ne peut pas pointer vers un root. Le résolveur veut une réponse finale.

<details><summary>Essaie : que faut-il configurer sur un secondaire ?</summary>

Seulement l'IP de son primaire. Il récupère tous les enregistrements en copiant le fichier de zone.

</details>

### Étape 4 : déléguer un sous-domaine

**Déléguer** `isimm.tn`, c'est quand le serveur de `tn` confie cette partie à d'autres serveurs. Comme une grande entreprise qui donne à un service sa propre liste de téléphones.

Sur le serveur de `tn`, écris qui est responsable, avec des enregistrements **NS** (name server), plus leurs IP :

```
isimm.tn.      NS  ns1.isimm.tn.
isimm.tn.      NS  ns2.isimm.tn.
ns1.isimm.tn.  A   193.95.32.2
ns2.isimm.tn.  A   193.95.32.3
```

Lignes 1 et 2 : `isimm.tn` est géré par ns1 et ns2. Lignes 3 et 4 : leurs IP. Ce sont des **glue records**. Sans eux, il faudrait l'IP de ns1 pour trouver l'IP de ns1, ce qui tourne en rond.

Ensuite, sur 193.95.32.2, crée la zone en primaire. Sur 193.95.32.3, déclare-la en secondaire avec l'IP du primaire.

<details><summary>Essaie : dans cette délégation, quel est le type de chaque serveur ?</summary>

Le serveur de `tn` est le primaire de `tn`. 193.95.32.2 est le primaire de `isimm.tn`. 193.95.32.3 est son secondaire.

</details>

### Étape 5 : ajouter un serveur web ou de messagerie

Un nouveau nom va toujours dans le fichier de zone du **primaire** de sa propre zone. Pour `www.isimm.tn`, c'est le primaire de `isimm.tn` :

```
www.isimm.tn.  A  193.95.32.4
```

Le secondaire le reçoit en copiant. Le serveur de `tn` ne change rien, car il sait seulement qui gère `isimm.tn`.

Pour la messagerie, ajoute un enregistrement **MX** (mail exchanger) qui nomme le serveur de messagerie, plus l'enregistrement A de ce serveur :

```
isimm.tn.       MX  10 mail.isimm.tn.
mail.isimm.tn.  A   193.95.32.7
```

<details><summary>Essaie : un étudiant ajoute www sur le serveur de tn. Pourquoi est-ce faux ?</summary>

`tn` a délégué `isimm.tn`, donc il n'est plus l'autorité pour les noms à l'intérieur. L'enregistrement va sur le primaire de `isimm.tn`.

</details>

### Étape 6 : le TTL et le déménagement d'un serveur

Chaque réponse porte un **TTL** (time to live) : combien de temps les caches peuvent la garder. Avec un TTL de 2 jours, un cache garde une ancienne IP jusqu'à 2 jours.

Donc pour déménager un serveur avec peu de coupure :

1. Baisse d'abord le TTL, sous la coupure permise.
2. Attends l'ancien TTL, pour que tous les caches aient le TTL court.
3. Change l'IP sur le primaire.
4. Remonte le TTL après le déménagement.

<details><summary>Essaie : le TTL est de 3 jours et la coupure doit rester sous 1 heure. Quand baisses-tu le TTL, et à quelle valeur ?</summary>

Au moins 3 jours avant le déménagement, à une valeur sous 1 heure, par exemple 30 minutes.

</details>

### Étape 7 : partager les visites entre deux serveurs

Donne à un nom deux enregistrements A, un par serveur. Le serveur DNS renvoie les deux et change leur ordre à chaque fois. Des clients différents vont alors vers des serveurs différents. C'est le **round robin**.

Ce n'est pas un partage juste. Un cache garde une réponse pendant tout son TTL, donc tous ses clients vont vers le même serveur. Et le DNS ne sait pas si un serveur est surchargé ou en panne.

<details><summary>Essaie : pourquoi un serveur peut-il recevoir beaucoup plus de visites que l'autre ?</summary>

Le cache d'un gros fournisseur a donné un ordre à des milliers d'utilisateurs et le garde pendant tout le TTL. Ils vont tous vers le même serveur.

</details>

### Méthode pour l'examen : ce qu'il faut configurer sur chaque serveur

1. Résolveur : IP d'un cache ou d'un forwarder.
2. Cache : IP des serveurs root.
3. Forwarder : IP d'un ou plusieurs caches ou forwarders.
4. Primaire : nom du domaine, fichier de zone, enregistrements (type, nom, IP, TTL).
5. Secondaire : IP du primaire.

### Méthode pour l'examen : la délégation

1. Donne le type de chaque serveur (primaire du parent, primaire du fils, secondaire du fils).
2. Sur le parent : deux NS pour le sous-domaine, plus les glue records A.
3. Sur le primaire du fils : crée la zone, ses NS et ses A.
4. Sur le secondaire du fils : déclare la zone en secondaire, avec l'IP du primaire.

### Méthode pour l'examen : déménager sous une limite de coupure

1. Choisis un nouveau TTL sous la limite.
2. Baisse le TTL au moins un ancien TTL avant le déménagement.
3. Change l'enregistrement A sur le primaire. Garde l'ancien serveur allumé pendant la bascule.
4. La coupure dure au plus le nouveau TTL. Remets le TTL ensuite.

### Exercice type examen, résolu lentement

**Exercice.** La zone `tn` est sur 197.0.0.1. On délègue `club.tn` à 197.0.5.1 et 197.0.5.2. Un serveur web sur 197.0.5.10 doit s'appeler `www.club.tn`. Son TTL est de 12 heures. Plus tard il passe sur 197.0.5.11 avec au plus 1 heure de coupure.

1. Donne le type de chaque serveur.
2. Détaille la délégation.
3. Que configures-tu pour `www.club.tn` ?
4. Détaille le déménagement.

**1. Types.** 197.0.0.1 a la zone `tn`, donc c'est le primaire de `tn`. Des deux nouveaux serveurs, on choisit 197.0.5.1 comme primaire de `club.tn` et 197.0.5.2 comme son secondaire.

**2. Délégation.** Sur 197.0.0.1 on ajoute les NS et les glue records :

```
club.tn.      NS  ns1.club.tn.
club.tn.      NS  ns2.club.tn.
ns1.club.tn.  A   197.0.5.1
ns2.club.tn.  A   197.0.5.2
```

Sur 197.0.5.1 on crée la zone `club.tn`, avec les mêmes NS et A. Sur 197.0.5.2 on déclare `club.tn` en secondaire, avec le primaire 197.0.5.1.

La même délégation en image. Utilise Suivant pour ajouter un morceau à la fois.

```graph
T server at 1.5 0 "tn · 197.0.0.1"
P server at 0 1.4 "ns1 · 197.0.5.1"
S server at 3 1.4 "ns2 · 197.0.5.2"
W server at 0 2.8 "www · 197.0.5.10"
T -> P
T -> S
P -> S
P - W
step: Le parent `tn` sur 197.0.0.1 ne sait encore rien de `club.tn`.
focus T
dim P S W T-P T-S P-S P-W
step: **Délégation.** Le parent reçoit deux enregistrements NS et deux glue records (A). Ils pointent vers ns1 et ns2, et rien d'autre.
plain P S
seen T-P T-S
note T NS + glue seulement
step: **Primaire et secondaire.** ns1 tient la zone `club.tn`. ns2 la copie depuis ns1 par transfert de zone.
good P-S
note P primaire
note S secondaire
step: **Le nom web.** `www A 197.0.5.10` va sur le primaire ns1. Le secondaire le copie, et le parent ne change rien.
plain W
good P-W
done P
```

**3. Le nom web.** Sur le primaire 197.0.5.1 on ajoute `www.club.tn. A 197.0.5.10`, TTL 12 heures. Le secondaire le copie. Le serveur de `tn` ne change rien.

**4. Le déménagement.** La limite est de 1 heure, donc on choisit un nouveau TTL de 30 minutes. Au moins 12 heures avant, on met le TTL de `www` à 30 minutes. Après 12 heures, chaque cache a le TTL de 30 minutes.

On change ensuite l'enregistrement en 197.0.5.11 et on garde l'ancien serveur allumé. En 30 minutes tous les caches ont la nouvelle IP. Enfin on remet le TTL à 12 heures.

**Vérifie.** Le parent n'a que les NS et les glue. L'enregistrement de la machine est sur le primaire du fils. La coupure dure au plus 30 minutes, sous la limite de 1 heure.

### À retenir

- Résolveur vers cache ou forwarder (récursif). Cache vers root (itératif).
- Délégation : NS plus glue A sur le parent.
- Les enregistrements de machines vont sur le primaire de leur zone. Le secondaire les copie.
- Baisse le TTL avant un déménagement, et attends l'ancien TTL.
- Round robin = plusieurs A pour un nom. Jamais exactement équilibré.

## Key points

- DNS : système distribué, du nom vers l'IP (ou du domaine vers le serveur de messagerie).
- Le résolveur (dans l'OS) garde un cache et interroge un DNS cache ou un forwarder.
- Types de serveurs : cache, forwarder, primaire, secondaire.
- Enregistrements : A, NS, MX. Le TTL règle la durée en cache.
- Requête récursive (résolveur) ou itérative (de serveur à serveur).
- 13 serveurs racine pour la tolérance aux pannes.
- Le secondaire copie le fichier de zone du primaire en TCP.
- Le DNS utilise UDP et TCP. DHCP n'utilise que UDP.
- SMTP envoie le courrier. POP3 et IMAP le reçoivent.
- Délégation : NS et glue A sur le parent, zone sur le primaire du fils, IP du primaire sur le secondaire.
- Pour déménager un serveur, baisse d'abord le TTL et attends l'ancien TTL. Le round robin partage la charge, mais de façon inégale.

## Cards

Q: Que fait le DNS ?
A: Il associe les noms de domaine aux adresses IP (et un domaine à son serveur de messagerie).

Q: Qu'est-ce que le résolveur ?
A: Une partie du système d'exploitation qui demande les noms aux serveurs DNS et met les réponses en cache.

Q: Pourquoi utiliser un résolveur entre les deux ?
A: Il résout une fois et met en cache, donc moins de charge sur le DNS, une communication plus rapide et des applications plus simples.

Q: Qu'est-ce qu'un forwarder DNS ?
A: Un serveur qui ne résout pas lui-même mais transmet les requêtes à un autre DNS.

Q: Qu'est-ce qu'un serveur DNS primaire ?
A: L'autorité pour un domaine, avec la base officielle appelée fichier de zone.

Q: Que fait un DNS secondaire ?
A: Il garde une copie des données du primaire, synchronisée en TCP, et prend le relais en cas de panne.

Q: Enregistrements A, NS et MX ?
A: A : du nom vers l'IP. NS : serveur de noms qui fait autorité. MX : serveur de messagerie.

Q: Qu'est-ce que le TTL dans le DNS ?
A: La durée pendant laquelle une réponse peut rester en cache.

Q: Requête récursive ou itérative ?
A: La récursive demande la réponse finale. L'itérative renvoie une réponse partielle qui pointe vers un autre serveur.

Q: Pourquoi 13 serveurs racine ?
A: Tolérance aux pannes : une panne ne doit pas arrêter la résolution pour tout Internet.

Q: Quel transport le DNS utilise-t-il ?
A: Surtout UDP, et TCP entre primaire et secondaire.

Q: Protocoles de messagerie ?
A: SMTP pour envoyer. POP3 ou IMAP pour recevoir.

Q: Que doit-on configurer sur un serveur DNS cache ?
A: Les adresses IP des serveurs DNS racine.

Q: Un résolveur peut-il pointer directement vers un serveur root ?
A: Non. Un root répond seulement en itératif, et le résolveur a besoin d'une réponse récursive d'un cache ou d'un forwarder.

Q: De quoi le serveur parent a-t-il besoin pour déléguer un sous-domaine ?
A: Des enregistrements NS qui nomment les serveurs du sous-domaine, et de leurs enregistrements A (glue records).

Q: Qu'est-ce qu'un glue record ?
A: L'enregistrement A d'un serveur de noms dont le nom est dans la zone qu'il sert, stocké sur le parent.

Q: Où ajoutes-tu l'enregistrement A de www.isimm.tn ?
A: Dans le fichier de zone du primaire de isimm.tn. Le secondaire le copie.

Q: Comment déménager un serveur avec peu de coupure ?
A: Baisser d'abord le TTL, attendre l'ancien TTL, changer l'IP, puis remettre le TTL.

Q: Qu'est-ce que le round robin DNS ?
A: Plusieurs enregistrements A pour un nom, renvoyés dans un ordre qui tourne, pour répartir les clients sur plusieurs serveurs.

Q: Pourquoi le round robin DNS n'est-il pas équilibré ?
A: Les caches gardent une réponse pendant tout le TTL, et le DNS ne connaît pas la charge ni l'état d'un serveur.

## Quiz

### Quel enregistrement donne le serveur de messagerie d'un domaine ?
- [ ] A
- [ ] NS
- [x] MX
> MX sert au courrier.

### Quel serveur contient le fichier de zone ?
- [ ] Cache
- [x] Primaire
- [ ] Forwarder
> Le primaire fait autorité.

### Quel type de requête le résolveur et le DNS cache utilisent-ils entre eux ?
- [x] Une requête récursive
- [ ] Une requête itérative
- [ ] Un broadcast
> Le résolveur veut la réponse finale.

### Quels protocoles reçoivent le courrier ?
- [ ] SMTP
- [x] POP3 et IMAP
- [ ] DNS
> SMTP sert à envoyer.

### Entre DNS primaire et secondaire, quel transport est utilisé ?
- [ ] UDP
- [x] TCP
> Le transfert de zone a besoin de fiabilité.

### Où vont les glue records de isimm.tn ?
- [ ] Sur le secondaire de isimm.tn
- [x] Sur le serveur parent de tn
- [ ] Sur le résolveur
> Le parent a besoin des IP des serveurs de noms qu'il indique.

### Le TTL est de 2 jours et la coupure doit rester sous 2 heures. Quand baisses-tu le TTL ?
- [ ] Juste après avoir changé l'IP
- [ ] 2 heures avant le déménagement
- [x] Au moins 2 jours avant le déménagement
> Les caches peuvent garder l'ancien enregistrement pendant l'ancien TTL.

### Deux enregistrements A pour www, un par serveur. Qu'est-ce que c'est ?
- [x] Du round robin DNS
- [ ] Un transfert de zone
- [ ] Une délégation
> Le serveur fait tourner l'ordre des réponses.

## Practice

1. Décris les étapes pour résoudre `serveur1.isimm.tn` quand rien n'est en cache.
   <details><summary>Solution</summary>

   Le résolveur interroge le DNS cache (récursif). Le cache interroge un serveur racine, qui le renvoie vers le serveur `.tn`. Le serveur `.tn` le renvoie vers le serveur `isimm.tn`. Ce serveur renvoie l'enregistrement A. Le cache le stocke et le renvoie au résolveur, qui le stocke aussi.

   </details>

2. Pourquoi faut-il un DNS secondaire ?
   <details><summary>Solution</summary>

   Pour la tolérance aux pannes. Il garde une copie du fichier de zone du primaire et répond si le primaire est en panne. Les mises à jour ne se font que sur le primaire.

   </details>

3. La zone `tn` est sur 193.95.0.1. On délègue `labo.tn` à 193.95.9.1 (primaire) et 193.95.9.2 (secondaire). Liste les enregistrements sur chaque serveur, puis ajoute un serveur de messagerie sur 193.95.9.20 pour le domaine.
   <details><summary>Solution</summary>

   Sur 193.95.0.1 : `labo.tn NS ns1.labo.tn`, `labo.tn NS ns2.labo.tn`, `ns1.labo.tn A 193.95.9.1`, `ns2.labo.tn A 193.95.9.2`.

   Sur 193.95.9.1 : la zone `labo.tn` avec les mêmes NS et A. Sur 193.95.9.2 : la zone `labo.tn` en secondaire, avec le primaire 193.95.9.1.

   Pour la messagerie, sur le primaire 193.95.9.1 : `labo.tn MX 10 mail.labo.tn` et `mail.labo.tn A 193.95.9.20`. Le secondaire les copie.

   </details>

4. Le TTL d'un site est de 1 jour. Il doit déménager avec au plus 10 minutes de coupure. Donne le plan.
   <details><summary>Solution</summary>

   Au moins 1 jour avant, baisse le TTL sous 10 minutes, par exemple 5 minutes. Après 1 jour, change l'enregistrement A sur le primaire et garde l'ancien serveur allumé. En 5 minutes chaque cache a la nouvelle IP. Puis remets le TTL à 1 jour.

   </details>
