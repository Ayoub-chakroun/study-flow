---
id: network-recap
title: Rappel sur les réseaux (chapitre 0)
lang: fr
---

## Learn

### À quoi sert un réseau

Un réseau est l'ensemble du matériel et des logiciels qui permettent à des équipements de communiquer. Son but est le **partage de ressources** : matérielles (disques, imprimantes) et logicielles (fichiers, applications). Les réseaux vont du filaire au sans-fil et du LAN au WAN.

### Trois techniques de commutation

| Technique | Fonctionnement | Utilisée par |
| --- | --- | --- |
| Commutation de **circuits** | Un circuit physique est réservé de bout en bout pendant toute la communication, utilisé ou non | Réseau téléphonique (RTC), RNIS, GSM |
| Commutation de **paquets** | Les données sont découpées en paquets qui partagent les liens avec tout le monde | LAN, Internet, Frame Relay, X.25 |
| Commutation de **cellules** | Cellules fixes de **53 octets** (5 d'en-tête + 48 de données) | ATM, avec qualité de service |

La commutation de circuits convient à la voix. La commutation de paquets convient aux données.

### Modes de diffusion et liaisons

- **Unicast** : une source vers une destination.
- **Multicast** : une source vers un groupe de destinations.
- **Broadcast** : une source vers toutes les machines du LAN.

La voie montante va de l'utilisateur vers le point d'accès. La voie descendante va dans l'autre sens.

| Liaison | Canaux | Sens |
| --- | --- | --- |
| Simplex | 1 | Un seul sens |
| Half duplex | 1 | Émettre, puis recevoir |
| Full duplex | 2 | Émettre et recevoir en même temps |

Le **mode connecté** a trois phases : établissement de la connexion, transfert, libération. Il permet l'authentification et le contrôle de flux. Le **mode non connecté** n'a aucune négociation, comme l'envoi d'une lettre.

### OSI et IEEE 802

OSI a 7 couches. L'IEEE ne définit que les 2 premières, et divise la couche 2 en deux :

- **MAC** (Medium Access Control) : accès au support et contrôle d'erreurs.
- **LLC** (Logical Link Control) : établit la liaison logique.

Le comité 802 a démarré en **février 1980** (80 pour l'année, 2 pour le mois).

| Norme | Sujet |
| --- | --- |
| 802.1 | Architecture générale |
| 802.2 | LLC |
| 802.3 | Ethernet CSMA/CD |
| 802.5 | Token Ring |
| 802.11 | Réseau local sans fil |
| 802.15 | WPAN, Bluetooth |

Un nom de câble se lit **débit – signal – câble** : `100 Base TX` signifie 100 Mb/s, bande de base, paire torsadée.

### TCP, UDP et ports

IP achemine des datagrammes entre **machines**, sans garantie. La couche transport relie des **applications**.

- **TCP** : connecté, fiable, ordonné, avec contrôle de flux et de congestion. Utilisé par HTTP, FTP, Telnet.
- **UDP** : non connecté, sans garantie, petit en-tête, rapide. Utilisé par DNS, SNMP, DHCP et le multimédia.

Un numéro de port (16 bits) désigne un processus. Les ports **1–1023** sont privilégiés (administrateur seulement). Les ports **1024–65535** sont libres pour les utilisateurs.

Une **socket** est une adresse IP plus un port. Une **connexion** est un quintuplet : (protocole, IP source, port source, IP destination, port destination).

### Hub, switch, routeur

| Équipement | Couche | Comportement |
| --- | --- | --- |
| Hub (concentrateur) | 1 | Recopie chaque trame sur tous les autres ports (diffusion) |
| Switch (commutateur) | 2 (parfois 3) | Filtre et transfère les trames selon l'adresse MAC |
| Routeur | 3 | Transfère les paquets selon l'adresse IP |

<details><summary>Vérifie-toi</summary>

Pourquoi un appel téléphonique convenait-il mal à la commutation de paquets dans les anciens réseaux, et un transfert de fichier mal à la commutation de circuits ?

Un appel demande un délai régulier, ce que donne un circuit réservé. Un transfert de fichier arrive par rafales, donc un circuit réservé resterait inutilisé la plupart du temps.

</details>

## Key points

- La commutation de circuits réserve un chemin. La commutation de paquets partage les liens. ATM utilise des cellules de 53 octets.
- Simplex : un sens. Half duplex : un canal, à tour de rôle. Full duplex : deux canaux.
- L'IEEE divise la couche 2 en MAC et LLC. 802.3 est Ethernet, 802.11 est le Wi-Fi.
- TCP est fiable et connecté. UDP est rapide et non connecté.
- Les ports 1–1023 sont privilégiés. Socket = IP + port. Connexion = quintuplet.
- Le hub répète, le switch filtre par MAC, le routeur transfère par IP.

## Cards

Q: Taille d'une cellule ATM ?
A: 53 octets : 5 octets d'en-tête et 48 octets de données.

Q: Quelle commutation utilise le réseau téléphonique (RTC) ?
A: La commutation de circuits.

Q: Half duplex ou full duplex ?
A: Le half duplex utilise un canal à tour de rôle. Le full duplex utilise deux canaux, donc émission et réception se font ensemble.

Q: Quelles deux sous-couches l'IEEE définit-elle pour la couche 2 ?
A: MAC (accès au support) et LLC (contrôle de la liaison logique).

Q: Que définit 802.3 ? Et 802.11 ?
A: 802.3 est Ethernet CSMA/CD. 802.11 est le réseau local sans fil.

Q: Quels ports sont privilégiés ?
A: De 1 à 1023. Seul un administrateur (root) peut les ouvrir.

Q: Qu'est-ce qu'une adresse de socket ?
A: Une adresse IP plus un numéro de port sur 16 bits.

Q: Cite les 5 valeurs qui identifient une connexion.
A: Protocole, IP source, port source, IP destination, port destination.

Q: Pourquoi DNS et DHCP utilisent-ils UDP ?
A: Ils envoient de petits messages et n'ont pas besoin de la connexion fiable de TCP.

## Quiz

### Quel réseau utilise des cellules de 53 octets ?
- [ ] Ethernet
- [x] ATM
- [ ] X.25
> 5 octets d'en-tête et 48 octets de données.

### Une liaison avec un seul canal utilisé à tour de rôle est :
- [ ] Simplex
- [x] Half duplex
- [ ] Full duplex
> Le full duplex demande deux canaux.

### Quel équipement travaille en couche 2 et filtre par adresse MAC ?
- [ ] Hub
- [x] Switch
- [ ] Routeur
> Le hub répète tout. Le routeur travaille avec IP.

### Quelle plage de ports est privilégiée ?
- [x] 1 à 1023
- [ ] 1024 à 49151
- [ ] 1024 à 65535
> Les ports à partir de 1024 peuvent être ouverts par tout utilisateur.

## Practice

1. Décode le nom de câble `1000 Base T`.
   <details><summary>Solution</summary>

   1000 Mb/s (Gigabit), signal en bande de base, câble à paire torsadée.

   </details>

2. Un navigateur sur 10.0.0.5 ouvre deux onglets sur le même serveur 41.0.0.9 port 80. Comment distingue-t-on les deux connexions ?
   <details><summary>Solution</summary>

   Le navigateur utilise un port source différent pour chaque onglet, par exemple 50001 et 50002. Les quintuplets (TCP, 10.0.0.5, 50001, 41.0.0.9, 80) et (TCP, 10.0.0.5, 50002, 41.0.0.9, 80) diffèrent, donc les deux connexions partagent la socket du serveur.

   </details>
