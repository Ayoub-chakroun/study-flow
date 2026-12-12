---
id: lan-ethernet
title: LAN, trames Ethernet et adresses MAC
lang: fr
---

## Learn

### LAN et WAN

- Un **LAN** (réseau local) relie de nombreuses machines sur un même support. Topologies : **bus** (un seul câble partagé) ou **étoile** (autour d'un hub ou d'un switch). C'est un réseau multipoint.
- Un **WAN** est point à point. Il relie deux LAN entre eux.

### Trois types de communication

| Type | Signification |
| --- | --- |
| Unicast | Une source, une destination |
| Multicast | Une source, un groupe de destinations |
| Broadcast | Une source, tous les voisins du LAN |

Dans ce cours, on ne regarde que les deux couches les plus basses : la couche **physique** et la couche **liaison**.

### Comment un message traverse un LAN

Le processus P1 de la machine M1 veut envoyer un message à P4 sur M4. Il construit une requête avec les données et les deux adresses MAC.

Le point clé : **chaque machine du LAN reçoit le signal**, même en unicast. Seule la couche liaison lit la MAC de destination, et la machine jette la trame si la MAC n'est pas la sienne.

- Unicast : la MAC de destination est celle de la machine visée.
- Broadcast : la MAC de destination est `FF:FF:FF:FF:FF:FF`. Toutes les machines l'acceptent.
- Multicast : une adresse MAC multicast spéciale, fixée par convention à la fabrication de la carte.

### La trame Ethernet (IEEE 802.3)

Le protocole qui transporte l'information d'une machine vers une ou plusieurs autres sur le LAN est **Ethernet** (IEEE 802.3). L'unité envoyée de la couche liaison à la couche physique est une **trame**.

| Champ | Taille |
| --- | --- |
| Marqueur de début (préambule + SFD) | 8 octets |
| MAC de destination | 6 octets |
| MAC source | 6 octets |
| Type / longueur | 2 octets |
| Données | 46 à 1500 octets |
| FCS (séquence de contrôle de trame) | 4 octets |

Le champ **type** dit quel protocole est transporté (par exemple IP). Le **FCS** sert à détecter les erreurs.

### L'adresse MAC

Une adresse MAC fait **48 bits = 6 octets**, écrits en hexadécimal, par exemple `1A:2B:3C:4D:5E:6F`. Elle a deux moitiés :

- **OUI** (identifiant unique d'organisation) : les 3 premiers octets, le fabricant de la carte réseau (`1A:2B:3C`).
- Partie **NIC** : les 3 derniers octets, le numéro unique de la carte (`4D:5E:6F`).

## Learn (beginner)

### Une classe où l'on parle fort

Un LAN ressemble à une classe où tout le monde entend tout le monde. Si l'enseignant dit « Ahmed, ouvre ton livre », tous les élèves entendent la phrase. Mais seul Ahmed agit, parce que lui seul reconnaît son nom. Les autres l'ignorent simplement.

C'est exactement ainsi que fonctionne un LAN. Le **nom**, c'est l'adresse MAC.

### Trois façons de parler

- **Unicast** : tu parles à une personne en l'appelant par son nom.
- **Multicast** : tu parles à un groupe, comme « tous les élèves du rang 2 ».
- **Broadcast** : tu cries « tout le monde ! ». L'adresse spéciale `FF:FF:FF:FF:FF:FF` veut dire tout le monde.

### La trame est une enveloppe

Pense à une lettre. L'enveloppe porte l'adresse du destinataire, celle de l'expéditeur, et une étiquette qui dit ce qu'il y a dedans. Puis la lettre elle-même (les données). À la fin, un petit tampon pour vérifier que la lettre n'a pas été abîmée (le FCS).

- Adresse du destinataire : MAC de destination.
- Adresse de l'expéditeur : MAC source.
- Étiquette : type.
- Lettre : données (46 à 1500 octets).
- Vérification : FCS.

### Une adresse MAC est une plaque d'immatriculation

Une moitié te dit qui a fabriqué la carte (comme la marque), et l'autre moitié est son propre numéro de série. Deux cartes au monde ne devraient jamais avoir la même adresse MAC.

### Vérifie-toi

Unicast, multicast, broadcast ?

<details><summary>Réponse</summary>

Un vers un, un vers un groupe, un vers tous les voisins du LAN.

</details>

### En une phrase

Sur un LAN, chaque machine entend chaque trame, et chacune ne garde que les trames adressées à sa propre MAC (ou au broadcast, ou à son groupe multicast).

## Key points

- LAN : multipoint (bus ou étoile). WAN : point à point entre des LAN.
- Unicast, multicast, broadcast. La MAC de broadcast est faite de `F`.
- Tout le monde reçoit, seule la MAC qui correspond garde la trame.
- Ethernet = IEEE 802.3. Unité = la trame.
- Trame : préambule+SFD 8, MAC dest 6, MAC source 6, type 2, données 46 à 1500, FCS 4.
- MAC = 48 bits = 6 octets, en hexadécimal. OUI (fabricant) + NIC (numéro de carte).

## Cards

Q: Topologie d'un LAN et d'un WAN ?
A: Le LAN est multipoint (bus ou étoile). Le WAN est point à point et relie deux LAN.

Q: Unicast, multicast, broadcast ?
A: Un vers un, un vers un groupe, un vers tous les voisins du LAN.

Q: Adresse MAC de broadcast ?
A: FF:FF:FF:FF:FF:FF.

Q: Une machine reçoit-elle une trame unicast qui ne lui est pas destinée ?
A: Oui, elle reçoit le signal, mais la couche liaison la jette parce que la MAC de destination est différente.

Q: Quel protocole transporte les trames sur un LAN ?
A: Ethernet, IEEE 802.3.

Q: Champs d'une trame Ethernet ?
A: Préambule et SFD (8 octets), MAC de destination (6), MAC source (6), type ou longueur (2), données (46 à 1500), FCS (4).

Q: Rôle du FCS ?
A: Frame Check Sequence, sert à détecter les erreurs.

Q: Taille d'une adresse MAC ?
A: 48 bits, soit 6 octets, écrits en hexadécimal.

Q: Que sont l'OUI et le NIC dans une adresse MAC ?
A: L'OUI identifie le fabricant (première moitié). Le NIC est le numéro unique de la carte (seconde moitié).

## Quiz

### La machine M2 reçoit une trame envoyée à M4. Que se passe-t-il ?
- [ ] M2 traite les données
- [x] La couche liaison la jette car la MAC n'est pas celle de M2
- [ ] Elle plante
> Chaque machine entend le signal, mais seule la MAC de destination le garde.

### Quelle adresse est la MAC de broadcast ?
- [ ] 00:00:00:00:00:00
- [x] FF:FF:FF:FF:FF:FF
- [ ] 1A:2B:3C:4D:5E:6F
> Tous les bits à 1.

### Quelle est la taille d'une adresse MAC ?
- [ ] 32 bits
- [x] 48 bits
- [ ] 64 bits
> Cela fait 6 octets.

### Quel champ détecte les erreurs ?
- [ ] Type
- [x] FCS
- [ ] Préambule
> La séquence de contrôle de trame.

## Practice

1. Dans la MAC `1A:2B:3C:4D:5E:6F`, quels sont l'OUI et la partie NIC ?
   <details><summary>Solution</summary>

   L'OUI est `1A:2B:3C` (le fabricant). La partie NIC est `4D:5E:6F` (la carte).

   </details>

2. Quelle est la plus petite et la plus grande charge utile d'une trame, et combien d'octets fixes d'en-tête et de fin ?
   <details><summary>Solution</summary>

   Les données vont de 46 à 1500 octets. La partie fixe fait 8 + 6 + 6 + 2 + 4 = 26 octets.

   </details>
