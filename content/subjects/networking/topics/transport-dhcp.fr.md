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

## Learn (beginner)

### Rue, maison et chambre

La couche réseau amène le colis jusqu'à la maison (la machine). Mais beaucoup de personnes vivent dans la maison. Le **port**, c'est le numéro de la chambre. Le port 80 est « la chambre du web ». Ainsi le colis arrive à la bonne personne.

### UDP est une carte postale, TCP une lettre recommandée

- **UDP** : tu glisses des cartes postales dans la boîte. Rapide, aucune garantie qu'elles arrivent, aucune garantie sur l'ordre.
- **TCP** : des lettres recommandées numérotées, avec accusés de réception. Plus lent, mais sûr et dans l'ordre.

Les appels vidéo utilisent des cartes postales, car une image perdue n'est pas grave. Une page web utilise des lettres recommandées.

### DHCP, c'est la réception de l'hôtel

Tu arrives dans un hôtel sans rien. Tu cries dans le hall : « Il me faut une chambre ! » (Discover). Un réceptionniste dit : « Voici la chambre 12, voici le mot de passe wifi, voici la sortie » (Offer). Tu réponds : « Je prends la chambre 12 » (Request). Le réceptionniste confirme (Acknowledge).

Retiens **DORA** : Discover, Offer, Request, Acknowledge.

Pourquoi crier ? Parce qu'au départ tu n'as pas d'adresse et tu ne sais pas qui est le réceptionniste. Le broadcast est donc le seul moyen. Et comme le broadcast ne marche pas avec TCP, DHCP utilise UDP.

### La clé est prêtée, pas donnée

Ta clé de chambre marche pendant 8 heures. Au bout de 4 heures, tu demandes au réceptionniste de prolonger. S'il est absent, tu continues d'essayer. S'il ne revient pas, tu cherches un autre réceptionniste avant que la clé ne s'arrête.

### Vérifie-toi

TCP ou UDP ?

<details><summary>Réponse</summary>

TCP est fiable et connecté, avec contrôle d'erreurs et de flux. UDP est non fiable, sans connexion et rapide.

</details>

### En une phrase

Les ports indiquent quelle application reçoit les données. UDP est rapide mais pas sûr. DHCP utilise l'échange DORA en quatre étapes sur UDP, ports 68 et 67, pour prêter une configuration IP.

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

## Practice

1. Liste les adresses et les ports utilisés dans un DHCP Discover, à chaque couche.
   <details><summary>Solution</summary>

   UDP : port source 68, port de destination 67. IP : source `0.0.0.0`, destination `255.255.255.255`. MAC : la source est la MAC du client, la destination est `FF:FF:FF:FF:FF:FF`.

   </details>

2. Un client a un bail de 8 heures. Quand essaie-t-il de renouveler pour la première fois, et que se passe-t-il si le serveur reste muet ?
   <details><summary>Solution</summary>

   À 4 heures, il envoie un Request en unicast au serveur. Sans ACK, il continue de réessayer, puis dans la dernière heure il considère le serveur en panne et envoie un nouveau Discover pour trouver un autre serveur avant la fin du bail.

   </details>
