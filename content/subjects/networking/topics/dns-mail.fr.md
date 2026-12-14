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
<text class="f-xs f-ink f-b" x="34" y="29.7">Résolveur</text>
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

### La messagerie

- Pour envoyer un mail, l'enregistrement DNS **MX** du domaine de destination donne le serveur de messagerie.
- **SMTP** envoie le courrier. **POP3** et **IMAP** le reçoivent.

### UDP ou TCP pour le DNS

Le DNS utilise **UDP** pour la plupart des échanges (rapide, léger) et **TCP** entre serveurs primaire et secondaire (les transferts de zone ont besoin de fiabilité). DHCP n'utilise que UDP, parce qu'il a besoin du broadcast.

## Learn (beginner)

### L'annuaire téléphonique

Tu ne retiens pas les numéros de téléphone, tu retiens les noms. Le DNS est l'annuaire d'Internet : tu donnes un nom (`www.isimm.tn`) et tu obtiens un numéro (l'IP).

### Pourquoi un assistant, le résolveur ?

Imagine demander à l'opérateur chaque fois que tu veux le numéro de ton ami. Lent. À la place, tu gardes un **carnet** (le cache) avec les numéros déjà cherchés. Le résolveur, c'est ce carnet à l'intérieur de ton ordinateur. Tu demandes une fois, tu réutilises souvent.

### Pas un seul annuaire

L'annuaire d'Internet est trop gros pour une seule personne. Alors il est découpé en parties. Pense à des dossiers dans des répertoires :

- La **racine** sait qui gère `.tn`.
- `.tn` sait qui gère `isimm.tn`.
- `isimm.tn` connaît l'adresse de `serveur1`.

Tu suis la chaîne : demander à la racine, demander à .tn, demander à isimm.tn. Chacun indique le suivant. L'assistant fait le chemin pour toi et note le résultat dans le carnet.

### Qui est qui

- Le **primaire** est le propriétaire du vrai annuaire.
- Le **secondaire** est une photocopie tenue à jour. Si le propriétaire est absent, la copie répond.
- Le **cache** est un employé qui se souvient des réponses récentes.
- Le **forwarder** est un employé qui dit toujours « demande à mon collègue ».

### Les enregistrements

- **A** : du nom vers l'adresse.
- **NS** : qui est responsable de cette partie.
- **MX** : où envoyer le courrier.

### Vérifie-toi

Qu'est-ce que le résolveur ?

<details><summary>Réponse</summary>

Une partie du système d'exploitation qui demande les noms aux serveurs DNS et met les réponses en cache.

</details>

### En une phrase

Le DNS transforme les noms en adresses IP grâce à une hiérarchie de serveurs, avec des caches partout, et son enregistrement MX indique aussi où livrer le courrier.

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

## Practice

1. Décris les étapes pour résoudre `serveur1.isimm.tn` quand rien n'est en cache.
   <details><summary>Solution</summary>

   Le résolveur interroge le DNS cache (récursif). Le cache interroge un serveur racine, qui le renvoie vers le serveur `.tn`. Le serveur `.tn` le renvoie vers le serveur `isimm.tn`. Ce serveur renvoie l'enregistrement A. Le cache le stocke et le renvoie au résolveur, qui le stocke aussi.

   </details>

2. Pourquoi faut-il un DNS secondaire ?
   <details><summary>Solution</summary>

   Pour la tolérance aux pannes. Il garde une copie du fichier de zone du primaire et répond si le primaire est en panne. Les mises à jour ne se font que sur le primaire.

   </details>
