---
id: transport-dhcp
title: Couche transport, UDP et DHCP
lang: fr
---

## Learn

### Pourquoi une couche transport

La couche réseau livre seulement les paquets à la bonne **machine**. Or une machine fait tourner beaucoup d'applications. La **couche transport** livre à la bonne **application**, grâce aux **numéros de port** : le port source identifie l'application émettrice et le port de destination l'application réceptrice.

Elle utilise deux protocoles : **TCP** (fiable, connecté, avec contrôle d'erreurs et contrôle de flux) et **UDP** (non fiable, sans connexion, rapide).

Exemple pour une page web :

- HTTP (couche application) définit comment la page est demandée.
- TCP (transport) découpe le fichier en segments numérotés, contrôle les erreurs et garantit l'ordre.
- IP (réseau) achemine les segments.

Autres couches : la couche **présentation** convertit les formats et les codages (ASCII et Unicode). La couche **session** gère les sessions, par exemple en FTP un envoi ou un téléchargement, chaque opération étant liée à sa propre session.

### UDP

UDP est non fiable, sans connexion et léger. Un segment UDP, ce sont les **données** plus un en-tête de 8 octets avec quatre champs de 2 octets :

| Champ | Rôle |
| --- | --- |
| Port source | Application émettrice |
| Port de destination | Application réceptrice |
| Longueur | En-tête plus données |
| Somme de contrôle (checksum) | Contrôle d'erreur simple |

UDP a deux limites : pas de **fiabilité** et pas d'**ordre**. Avec ECMP, deux segments peuvent prendre des chemins de même coût, et le second peut arriver en premier. Quand la fiabilité et l'ordre comptent (web, mail), on utilise TCP.

### Les services réseau

Un service réseau (démon) est une application qui tourne en permanence en arrière-plan : serveurs DHCP, DNS, web, FTP. Le client et le serveur, sur des machines différentes, communiquent par un **protocole applicatif**.

### DHCP

La couche IP a besoin de quatre choses : **adresse IP, masque, passerelle par défaut, DNS**. **DHCP** (Dynamic Host Configuration Protocol) les fournit automatiquement. Il est client/serveur et utilise uniquement **UDP** : le port client est toujours **68** et le port serveur **67**.

DHCP utilise quatre messages, **DORA** :

| Étape | Sens | Contenu |
| --- | --- | --- |
| **D**iscover | client vers tous | Le client n'a pas d'IP : IP source `0.0.0.0`, destination `255.255.255.255`, MAC de destination `FF:FF:FF:FF:FF:FF`, UDP 68 vers 67 |
| **O**ffer | serveur vers client | IP proposée, masque, passerelle, DNS, identifiant du serveur. Le client est reconnu par sa MAC dans la partie fixe du message |
| **R**equest | client vers tous | Le client accepte une offre, et annonce en broadcast aux autres serveurs qu'il refuse les leurs |
| **A**cknowledge | serveur vers client | Le client peut maintenant utiliser l'IP |

Si le serveur voit un problème (IP déjà utilisée), le client envoie un **Decline**. Plusieurs serveurs DHCP peuvent coexister sur un réseau, mais chacun doit avoir un **pool d'adresses différent**, sinon il y a des conflits d'adresses.

DHCP n'utilise que UDP parce que ses messages doivent être envoyés en **broadcast**, et TCP ne fonctionne qu'en unicast.

<figure class="fig">
<svg viewBox="0 0 340 380" role="img" aria-label="Échange DHCP : DISCOVER, OFFER, REQUEST, ACK">
<rect class="f-a" x="3" y="2" width="164" height="46" rx="4"/>
<text class="f-s f-ink f-b" x="85" y="21.7">Client</text>
<text class="f-xs" x="85" y="37.7">(sans IP)</text>
<rect class="f-a" x="173" y="2" width="164" height="46" rx="4"/>
<text class="f-s f-ink f-b" x="255" y="29.7">Serveur DHCP</text>
<path class="f-conn f-dash" d="M85,48 V378 M255,48 V378"/>
<text class="f-s f-ink f-halo" x="170" y="79.0">DISCOVER</text>
<text class="f-s f-ink f-halo" x="170" y="96.0">broadcast, 0.0.0.0 vers</text>
<text class="f-s f-ink f-halo" x="170" y="113.0">255.255.255.255</text>
<path class="f-line" d="M85,125 L245.0,125"/>
<polygon class="f-head" points="253.0,125 242.0,119 242.0,131"/>
<text class="f-s f-ink f-halo" x="170" y="156.0">OFFER</text>
<text class="f-s f-ink f-halo" x="170" y="173.0">IP, masque, passerelle,</text>
<text class="f-s f-ink f-halo" x="170" y="190.0">DNS</text>
<path class="f-line" d="M255,202 L95.0,202"/>
<polygon class="f-head" points="87.0,202 98.0,196 98.0,208"/>
<text class="f-s f-ink f-halo" x="170" y="233.0">REQUEST</text>
<text class="f-s f-ink f-halo" x="170" y="250.0">broadcast, accepte une</text>
<text class="f-s f-ink f-halo" x="170" y="267.0">offre</text>
<path class="f-line" d="M85,279 L245.0,279"/>
<polygon class="f-head" points="253.0,279 242.0,273 242.0,285"/>
<text class="f-s f-ink f-halo" x="170" y="310.0">ACK</text>
<text class="f-s f-ink f-halo" x="170" y="327.0">le client peut utiliser</text>
<text class="f-s f-ink f-halo" x="170" y="344.0">l'IP</text>
<path class="f-line" d="M255,356 L95.0,356"/>
<polygon class="f-head" points="87.0,356 98.0,350 98.0,362"/>
</svg>
</figure>

### Bail et renouvellement

L'adresse est seulement **prêtée**, pour une durée de bail, par exemple 8 heures.

- **T1, renouvellement (4 h)** : à mi-parcours, le client envoie un DHCP Request en unicast à son serveur. S'il répond ACK, le bail repart pour 8 h.
- **T2, rebinding (3 h)** : si le serveur n'a pas répondu, le client continue d'essayer.
- **Expiration (1 h)** : le serveur est considéré comme en panne. Le client envoie un nouveau Discover pour trouver un autre serveur avant la fin des 8 heures.

### Ce qu'il faut configurer sur le serveur et sur le client

Les examens commencent souvent par cette question. Le **serveur** a besoin de tout ce qu'il va distribuer :

- le **pool** : la plage d'adresses qu'il peut prêter ;
- le **masque** de sous-réseau ;
- la **passerelle par défaut** (le routeur du LAN) ;
- l'adresse du **serveur DNS** ;
- la durée du **bail**.

Les adresses déjà prises par des machines fixes, comme la passerelle et les serveurs, doivent rester hors du pool.

Le **client** n'a presque rien. Il est seulement réglé sur « obtenir une adresse automatiquement ». Il reçoit IP, masque, passerelle et DNS du serveur.

<details><summary>Vérifie-toi : pourquoi l'adresse de la passerelle doit-elle rester hors du pool ?</summary>

La passerelle l'utilise déjà. Si le serveur la prêtait à un PC, deux machines auraient la même IP, c'est un conflit.

</details>

### Broadcast ou unicast : quel message, quand

Un message est en **broadcast** quand il va à toutes les machines du LAN, et en **unicast** quand il va à une seule machine connue. La règle est simple : broadcast quand le client n'a pas d'IP ou ne sait pas à quel serveur parler.

| Message | Envoi | Pourquoi |
| --- | --- | --- |
| Discover | Broadcast | Le client n'a pas d'IP et ne connaît aucun serveur |
| Offer | Vers le client | Le serveur répond à la machine qui a demandé, reconnue par sa MAC |
| Request, premier bail | Broadcast | Pour dire à tous les serveurs quelle offre est prise, et que les autres libèrent leurs adresses |
| Ack | Vers le client | Confirme le bail |
| Request à T1 (renouvellement) | Unicast | Le client a une IP et connaît son serveur |
| Request à T2 (rebinding) | Broadcast | Le serveur habituel se tait, donc n'importe quel serveur peut répondre |

Le cours dit seulement que le client « continue d'essayer » à T2. Le broadcast à T2 vient de la norme DHCP (RFC 2131).

<details><summary>Vérifie-toi : un client renouvelle son bail à la moitié. Broadcast ou unicast ? Pourquoi ?</summary>

Unicast. Le client a déjà une IP et connaît le serveur qui l'a prêtée, donc il lui demande directement.

</details>

### Le déroulement du bail

Les temps suivent des fractions fixes du bail. **T1** tombe à la moitié du bail, et **T2** à 87,5 %. L'exemple du cours avec 8 heures correspond : renouvellement à 4 h, rebinding à 7 h (après 3 heures de plus), expiration à 8 h.

```mermaid
flowchart LR
  A["0 h : Ack, début du bail"] --> B["4 h : T1, Request en unicast"]
  B --> C["7 h : T2, Request en broadcast"]
  C --> D["8 h : expiration, nouveau Discover"]
```
<p class="caption">Un bail de 8 heures. Chaque ACK remet l'horloge à 0.</p>

### Deux serveurs DHCP dans un même LAN

Deux serveurs peuvent partager un LAN, par exemple pour que l'un continue si l'autre tombe. Leurs pools ne doivent **pas se chevaucher**. Sinon les deux pourraient prêter la même IP à deux machines.

Exemple pour `192.168.10.0/24` : le serveur 1 prête de 192.168.10.10 à 192.168.10.129, le serveur 2 de 192.168.10.130 à 192.168.10.249. Chaque pool a 120 adresses.

<details><summary>Vérifie-toi : pourquoi le Request en broadcast aide-t-il quand deux serveurs ont fait une offre ?</summary>

Les deux serveurs entendent quelle offre est prise. Le serveur dont l'offre est refusée libère l'adresse qu'il avait réservée.

</details>

### Exemple résolu : un LAN avec deux serveurs DHCP

**Énoncé.** Le LAN `192.168.10.0/24` a sa passerelle sur 192.168.10.1 et son DNS sur 192.168.10.2. Deux serveurs DHCP sont sur 192.168.10.3 et 192.168.10.4. Le bail dure 6 heures. Configure-les, puis décris le premier bail d'un PC et son renouvellement.

**Étape 1 : réglages des serveurs.** Les deux reçoivent le masque 255.255.255.0, la passerelle 192.168.10.1, le DNS 192.168.10.2 et un bail de 6 heures.

**Étape 2 : les pools.** Les pools ne doivent pas se chevaucher et doivent sauter .1 à .4. Serveur 1 : de 192.168.10.10 à 192.168.10.129. Serveur 2 : de 192.168.10.130 à 192.168.10.249.

**Étape 3 : réglage du client.** Le PC est réglé pour obtenir son adresse automatiquement. Rien d'autre.

**Étape 4 : premier bail.** Le PC envoie un Discover en broadcast : source `0.0.0.0`, destination `255.255.255.255`, UDP 68 vers 67. Les deux serveurs envoient une Offer. Le PC envoie un Request en broadcast qui nomme l'offre du serveur 1. Le serveur 2 libère son adresse. Le serveur 1 envoie l'Ack.

**Étape 5 : renouvellement.** T1 est la moitié de 6 h, donc à 3 h le PC envoie un Request en unicast à 192.168.10.3. Sans réponse, à T2 (87,5 % de 6 h, soit 5 h 15 min) il envoie un Request en broadcast. Si le bail finit sans réponse, il recommence avec un Discover.

**Vérifie le résultat.** Aucune adresse n'est dans les deux pools. Les machines fixes .1 à .4 sont hors des pools. Seul le renouvellement à T1 est en unicast.

### Erreurs fréquentes

- **Configurer IP, masque et passerelle sur le client.** Un client DHCP est seulement réglé sur « automatique ». Les réglages sont sur le serveur.
- **Des pools qui se chevauchent.** Deux serveurs dans un LAN ont besoin de plages séparées.
- **Dire que tout Request est en broadcast.** Le premier Request est en broadcast. Le renouvellement à T1 est en unicast.
- **Dire que DHCP utilise TCP.** TCP a besoin d'un correspondant connu et de l'unicast. DHCP commence par des broadcasts, donc il utilise UDP, ports 68 et 67.
- **Laisser la passerelle dans le pool.** Les adresses fixes doivent être exclues.

### En une phrase

Le serveur DHCP a tous les réglages, et le client parle en broadcast tant qu'il n'a ni IP ni serveur connu, puis renouvelle en unicast à la moitié du bail.

## Learn (beginner)

### Ce que tu sauras faire

- Lister ce qu'il faut configurer sur un serveur DHCP et sur un client DHCP.
- Expliquer pourquoi DHCP utilise UDP.
- Dire quand un message DHCP est en broadcast et quand il est en unicast.
- Mettre deux serveurs DHCP dans un LAN sans conflit.
- Donner les temps de renouvellement d'un bail.

### Étape 1 : les quatre réglages dont une machine a besoin

Pour parler sur un réseau, une machine a besoin de quatre choses :

| Réglage | Sens | Exemple |
| --- | --- | --- |
| Adresse IP | Son propre numéro sur le réseau | 192.168.10.25 |
| Masque | Quelles adresses sont sur le même LAN | 255.255.255.0 |
| Passerelle par défaut | Le routeur pour sortir du LAN | 192.168.10.1 |
| Serveur DNS | Qui transforme les noms en IP | 192.168.10.2 |

Les taper à la main sur 200 PC est long et source d'erreurs. **DHCP** (Dynamic Host Configuration Protocol) les distribue automatiquement.

<details><summary>Essaie : un PC a une IP et un masque corrects mais pas de passerelle. Que peut-il joindre ?</summary>

Seulement les machines de son propre LAN. Sans passerelle, il ne sait pas quel routeur mène à l'extérieur.

</details>

### Étape 2 : qui est configuré, le serveur ou le client ?

Le **serveur DHCP** est un programme qui prête des réglages. Il a tout : le **pool** (plage d'adresses à prêter), le masque, la passerelle, le DNS et le **bail** (combien de temps dure un prêt). Les adresses fixes, comme celle de la passerelle, restent hors du pool.

Le **client DHCP**, c'est le PC. Il est seulement réglé sur « obtenir une adresse automatiquement ». Comme un client d'hôtel : la réception a les clés, le client demande seulement.

<details><summary>Essaie : que configures-tu sur un client DHCP ?</summary>

Seulement « obtenir une adresse automatiquement ». Il reçoit IP, masque, passerelle et DNS du serveur.

</details>

### Étape 3 : crier ou parler à une seule personne

Un **broadcast** va à toutes les machines du LAN, comme crier dans le hall. Son IP est `255.255.255.255` et sa MAC `FF:FF:FF:FF:FF:FF`. Un **unicast** va à une seule machine, comme un appel privé.

Au départ le PC n'a pas d'IP (il utilise `0.0.0.0`) et ne sait pas où est le serveur. Donc il ne peut que crier.

<details><summary>Essaie : pourquoi un nouveau PC ne peut-il pas envoyer un unicast au serveur DHCP ?</summary>

Il ne connaît pas l'adresse du serveur, et il n'a pas encore d'IP à lui.

</details>

### Étape 4 : pourquoi UDP et pas TCP

**TCP** ouvre une connexion entre deux machines connues avant d'envoyer des données. Il faut de l'unicast. **UDP** envoie simplement, sans connexion.

DHCP doit commencer par des broadcasts, donc TCP ne peut pas marcher. DHCP utilise UDP : le client utilise le port **68** et le serveur le port **67**.

<details><summary>Essaie : donne les ports d'un DHCP Discover.</summary>

Port source 68 (client), port destination 67 (serveur), en UDP.

</details>

### Étape 5 : DORA, les quatre messages

| Message | Envoi | Sens |
| --- | --- | --- |
| Discover | Broadcast | « Y a-t-il un serveur DHCP ? » |
| Offer | Vers le client | « Tu peux avoir 192.168.10.25 » |
| Request | Broadcast | « Je prends l'offre du serveur 1 » |
| Ack | Vers le client | « Confirmé, elle est à toi » |

Le Request est en broadcast exprès. Si deux serveurs ont fait une offre, les deux entendent laquelle est prise. L'autre libère son adresse.

<details><summary>Essaie : pourquoi le premier Request n'est-il pas envoyé seulement au serveur choisi ?</summary>

Les autres serveurs doivent apprendre que leur offre est refusée, pour libérer l'adresse qu'ils avaient réservée.

</details>

### Étape 6 : le bail et son renouvellement

L'adresse est prêtée, pas donnée. Avec un bail de 8 heures :

- À la **moitié** du bail (T1, 4 h), le PC demande à son serveur de prolonger. Il envoie un Request en **unicast**, car il a maintenant une IP et connaît le serveur.
- Si le serveur se tait, à **87,5 %** (T2, 7 h) il demande à n'importe quel serveur, en **broadcast**.
- Si le bail finit, il recommence avec un Discover.

<details><summary>Essaie : un bail dure 2 heures. Quand tombe T1, et quand tombe T2 ?</summary>

T1 à 1 heure (la moitié). T2 à 1 h 45 min (87,5 % de 120 minutes, c'est 105 minutes).

</details>

### Étape 7 : deux serveurs dans un même LAN

Deux serveurs peuvent travailler dans le même LAN, par exemple en secours. Chacun doit prêter dans sa propre plage, **sans chevauchement**. Sinon les deux peuvent prêter la même IP à deux PC : un conflit.

<details><summary>Essaie : le serveur 1 prête de .10 à .150, le serveur 2 de .100 à .200. Qu'est-ce qui ne va pas ?</summary>

Les plages se chevauchent de .100 à .150. Deux PC pourraient avoir la même adresse.

</details>

### Méthode pour l'examen : questions de réglages

1. Serveur : pool, masque, passerelle, DNS, bail. Exclure les adresses fixes.
2. Client : seulement « obtenir automatiquement ».
3. Deux serveurs : même masque, passerelle et DNS, mais pools séparés.

### Méthode pour l'examen : broadcast ou unicast

1. Le client n'a pas d'IP, ou pas de serveur connu ? Broadcast.
2. C'est le premier Request après les offres ? Broadcast, pour prévenir les autres serveurs.
3. C'est le renouvellement à T1 ? Unicast, vers le serveur qui a prêté l'adresse.
4. C'est le rebinding à T2 ? Broadcast, vers n'importe quel serveur.

### Méthode pour l'examen : « pourquoi UDP ? »

1. Les premiers messages sont en broadcast.
2. TCP a besoin d'une connexion avec une machine connue, donc de l'unicast.
3. Donc DHCP utilise UDP, port client 68, port serveur 67.

### Exercice type examen, résolu lentement

**Exercice.** Un LAN `172.20.0.0/24` a sa passerelle sur 172.20.0.1 et son DNS sur 172.20.0.2. Deux serveurs DHCP sont sur 172.20.0.3 et 172.20.0.4. Le bail dure 4 heures.

1. Que configures-tu sur chaque serveur ?
2. Que configures-tu sur un client ?
3. Pourquoi DHCP utilise-t-il UDP ?
4. Les deux serveurs peuvent-ils travailler ensemble ? Comment ?
5. Quand le Request est-il en broadcast, et quand en unicast ?

**1. Serveurs.** Les deux reçoivent le masque 255.255.255.0, la passerelle 172.20.0.1, le DNS 172.20.0.2 et un bail de 4 heures. Chacun a son propre pool.

**2. Client.** Seulement « obtenir une adresse automatiquement ».

**3. UDP.** Le Discover et le premier Request sont en broadcast, car le client n'a pas d'IP et ne connaît pas le serveur. TCP marche seulement entre deux machines connues, en unicast. Donc DHCP utilise UDP, ports 68 et 67.

**4. Deux serveurs.** Oui, avec des pools qui ne se chevauchent pas et qui sautent .1 à .4. Par exemple de 172.20.0.10 à 172.20.0.129 sur le premier, et de 172.20.0.130 à 172.20.0.249 sur le second.

Suis les quatre messages DORA et le renouvellement avec Suivant. Les liens foncés portent un broadcast, le vert est un unicast.

```graph
C pc at 0 0.8 "client"
SW switch at 1.6 0.8
S3 server at 3.2 0 "172.20.0.3"
S4 server at 3.2 1.6 "172.20.0.4"
C - SW
SW - S3
SW - S4
step: Le client démarre sans adresse IP. Chaque serveur a son propre pool.
note C pas d'IP
note S3 .10 à .129
note S4 .130 à .249
step: **Discover**, en broadcast : le client ne connaît aucun serveur, et il n'a pas d'adresse où recevoir la réponse.
focus C
seen C-SW SW-S3 SW-S4
step: **Offer** : les deux serveurs répondent, chacun avec une adresse de son propre pool.
plain C C-SW SW-S3 SW-S4
note S3 propose .10
note S4 propose .130
step: **Request**, encore en broadcast : « je prends .10 de 172.20.0.3 ». Le broadcast dit aussi à 172.20.0.4 de garder .130 pour quelqu'un d'autre.
focus C
seen C-SW SW-S3 SW-S4
step: **Ack** de 172.20.0.3. Le client a maintenant .10 pour 4 heures.
plain C C-SW SW-S3 SW-S4
note C 172.20.0.10
note S4 .130 gardée
done S3
step: **Renouvellement** à T1 = 2 heures : le client a une IP et connaît son serveur, donc ce Request est en **unicast** vers 172.20.0.3 seulement.
good C-SW SW-S3
```

**5. Request.** Il est en broadcast juste après les offres, pour dire à chaque serveur quelle offre est prise. Il est en unicast au renouvellement, à T1 = 2 heures, car le client a une IP et connaît son serveur.

**Vérifie.** Les pools n'ont aucune adresse en commun. Chaque réponse donne la raison, pas seulement le fait.

### À retenir

- Serveur : pool, masque, passerelle, DNS, bail. Client : « automatique ».
- DORA : Discover, Offer, Request, Ack.
- Broadcast quand il n'y a pas d'IP ou pas de serveur connu. Renouvellement en unicast à T1.
- UDP à cause du broadcast. Client 68, serveur 67.
- Deux serveurs : pools séparés.
- T1 = la moitié du bail, T2 = 87,5 %.

## Key points

- Couche transport : de bout en bout entre applications, avec les ports.
- TCP fiable, UDP non.
- En-tête UDP : 8 octets, 4 champs : port source, port de destination, longueur, checksum.
- Limites d'UDP : pas de fiabilité, pas d'ordre.
- DHCP fournit IP, masque, passerelle, DNS.
- DORA : Discover, Offer, Request, Acknowledge.
- Port client 68, port serveur 67, UDP uniquement (broadcast).
- Bail de 8 h : renouvellement à 4 h, puis rebinding, puis nouveau Discover.
- Plusieurs serveurs DHCP doivent avoir des pools différents.
- Le serveur a le pool, le masque, la passerelle, le DNS et le bail. Le client est seulement réglé sur « automatique ».
- Le premier Request est en broadcast. Le renouvellement à T1 est en unicast. Le rebinding à T2 est en broadcast.

## Cards

Q: Pourquoi a-t-on besoin de la couche transport ?
A: La couche réseau atteint la bonne machine. La couche transport atteint la bonne application, grâce aux numéros de port.

Q: TCP ou UDP ?
A: TCP est fiable et connecté, avec contrôle d'erreurs et de flux. UDP est non fiable, sans connexion et rapide.

Q: Champs de l'en-tête UDP ?
A: Port source, port de destination, longueur et checksum, 2 octets chacun (8 octets au total).

Q: Deux limites d'UDP ?
A: Pas de fiabilité et pas d'ordre des segments.

Q: Que fournit DHCP à un client ?
A: Adresse IP, masque de sous-réseau, passerelle par défaut et serveur DNS.

Q: Que signifie DORA ?
A: Discover, Offer, Request, Acknowledge.

Q: Ports DHCP ?
A: Client 68, serveur 67, sur UDP.

Q: Pourquoi DHCP utilise-t-il UDP et pas TCP ?
A: Ses messages sont en broadcast, et TCP ne fonctionne qu'en unicast.

Q: Adresses d'un DHCP Discover ?
A: IP source 0.0.0.0, IP de destination 255.255.255.255, MAC de destination FF:FF:FF:FF:FF:FF.

Q: Pourquoi le DHCP Request est-il en broadcast ?
A: Pour dire aux autres serveurs que leurs offres sont refusées, afin qu'ils libèrent ces adresses.

Q: Durées de renouvellement du bail dans l'exemple du cours ?
A: Bail de 8 h. Renouvellement à 4 h (requête unicast), puis rebinding pendant 3 h, puis nouveau Discover dans la dernière heure.

Q: Deux serveurs DHCP dans un même réseau ?
A: Autorisé seulement avec des pools d'adresses différents, sinon conflits d'adresses.

Q: Que faut-il configurer sur un serveur DHCP ?
A: Le pool d'adresses, le masque, la passerelle par défaut, le serveur DNS et la durée du bail, en gardant les adresses fixes hors du pool.

Q: Que faut-il configurer sur un client DHCP ?
A: Seulement qu'il obtient son adresse automatiquement.

Q: Quand un DHCP Request est-il en unicast ?
A: Au renouvellement (T1, la moitié du bail), car le client a une IP et connaît son serveur.

Q: À quel moment du bail tombe T2 (rebinding) ?
A: À 87,5 % du bail. Le client envoie alors un Request en broadcast à n'importe quel serveur.

Q: Comment deux serveurs DHCP peuvent-ils travailler dans le même LAN ?
A: Avec le même masque, la même passerelle et le même DNS, mais des pools d'adresses qui ne se chevauchent pas.

## Quiz

### Qu'est-ce qui identifie l'application réceptrice ?
- [ ] L'adresse MAC
- [ ] L'adresse IP
- [x] Le port de destination
> Le port désigne l'application.

### Quels sont les ports DHCP ?
- [ ] 80 et 443
- [x] 67 (serveur) et 68 (client)
- [ ] 53 et 25
> Client 68, serveur 67.

### Ordre des messages DHCP ?
- [ ] Offer, Discover, Ack, Request
- [x] Discover, Offer, Request, Acknowledge
- [ ] Request, Offer, Discover, Ack
> DORA.

### Pourquoi UDP peut-il désordonner les données ?
- [ ] Il trie les segments
- [x] Il n'y a pas de numérotation, et des chemins de même coût peuvent livrer les segments dans un autre ordre
- [ ] Il est trop lent
> C'est pourquoi le web et le mail utilisent TCP.

### IP source d'un DHCP Discover ?
- [x] 0.0.0.0
- [ ] 255.255.255.255
- [ ] L'IP du serveur
> Le client n'a pas encore d'adresse.

### Que configure-t-on sur un client DHCP ?
- [ ] IP, masque et passerelle
- [x] Seulement « obtenir une adresse automatiquement »
- [ ] Le pool et le bail
> Le serveur a les réglages.

### Un client renouvelle son bail à T1. Comment le Request est-il envoyé ?
- [ ] En broadcast
- [x] En unicast vers son serveur
> Il a une IP et connaît le serveur.

### Le bail dure 6 heures. Quand tombe T1 ?
- [ ] 1 heure
- [x] 3 heures
- [ ] 5 heures 15 minutes
> T1 est la moitié du bail. 5 h 15 min, c'est T2.

## Practice

1. Liste les adresses et les ports utilisés dans un DHCP Discover, à chaque couche.
   <details><summary>Solution</summary>

   UDP : port source 68, port de destination 67. IP : source `0.0.0.0`, destination `255.255.255.255`. MAC : la source est la MAC du client, la destination est `FF:FF:FF:FF:FF:FF`.

   </details>

2. Un client a un bail de 8 heures. Quand essaie-t-il de renouveler pour la première fois, et que se passe-t-il si le serveur reste muet ?
   <details><summary>Solution</summary>

   À 4 heures, il envoie un Request en unicast au serveur. Sans ACK, il continue de réessayer, puis dans la dernière heure il considère le serveur en panne et envoie un nouveau Discover pour trouver un autre serveur avant la fin du bail.

   </details>

3. Un LAN `10.10.0.0/24` a la passerelle 10.10.0.1 et le DNS 10.10.0.2. Deux serveurs DHCP sont sur 10.10.0.3 et 10.10.0.4. Le bail dure 12 heures. Donne les réglages de chaque serveur, puis T1 et T2.
   <details><summary>Solution</summary>

   Les deux : masque 255.255.255.0, passerelle 10.10.0.1, DNS 10.10.0.2, bail de 12 heures. Des pools qui ne se chevauchent pas et qui sautent .1 à .4, par exemple de 10.10.0.10 à 10.10.0.129 et de 10.10.0.130 à 10.10.0.249.

   T1 est la moitié de 12 h, donc 6 h (Request en unicast). T2 est 87,5 % de 12 h, donc 10 h 30 min (Request en broadcast).

   </details>

4. Deux serveurs DHCP font chacun une offre à un nouveau PC. Le PC prend la première. Quels messages suivent, et comment chacun est-il envoyé ?
   <details><summary>Solution</summary>

   Le PC envoie en broadcast un Request qui nomme le premier serveur. Le second serveur le voit et libère l'adresse qu'il avait offerte. Le premier serveur envoie un Ack au PC. Plus tard, à T1, le PC renouvelle avec un Request en unicast vers le premier serveur.

   </details>
