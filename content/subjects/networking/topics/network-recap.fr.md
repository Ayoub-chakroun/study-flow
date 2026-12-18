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

### Exemple résolu : décrire une connexion

**Énoncé** (type examen) : un navigateur sur le PC `10.0.0.5` ouvre une page web sur le serveur `198.51.100.7`. Le PC choisit le port `51000`. Donne le protocole de transport, les deux sockets et la connexion. Chaque port est-il privilégié ?

**Étape 1 : le protocole.** Une page web utilise HTTP, et HTTP fonctionne au-dessus de **TCP**.

**Étape 2 : les ports.** Le serveur écoute sur le port **80**, le port de HTTP. Le client utilise le port qu'il a choisi, **51000**.

**Étape 3 : les sockets.** Une socket est IP + port. Client : `10.0.0.5:51000`. Serveur : `198.51.100.7:80`.

**Étape 4 : la connexion.** C'est le quintuplet (TCP, 10.0.0.5, 51000, 198.51.100.7, 80).

**Étape 5 : privilégié ou non.** 80 est dans 1–1023 : **privilégié**. 51000 est dans 1024–65535 : **libre pour les utilisateurs**.

**Vérification.** Un deuxième onglet vers le même serveur reçoit un autre port client, par exemple 51001. Son quintuplet est différent, donc c'est une autre connexion.

### Erreurs fréquentes

- **Confondre les techniques de commutation.** La commutation de circuits réserve un chemin pour tout l'appel. La commutation de paquets partage les liaisons. Seule la commutation de cellules (ATM) utilise des cellules fixes de 53 octets.
- **Dire que le half duplex a « deux canaux ».** Le half duplex a un seul canal utilisé à tour de rôle. Le full duplex en a deux.
- **Mettre DHCP sur TCP.** DHCP utilise UDP, tout comme les questions DNS ordinaires, comme le dit la diapo UDP du chapitre 0. HTTP, FTP et Telnet utilisent TCP. La diapo TCP cite aussi DNS, car les serveurs DNS se copient des zones entières en TCP.
- **Dire que l'IEEE définit les 7 couches.** IEEE 802 ne couvre que les couches 1 et 2, et coupe la couche 2 en MAC et LLC.
- **Appeler un hub un switch.** Un hub recopie chaque trame sur tous les ports. Un switch l'envoie seulement vers le port de la MAC de destination.
- **Lire `100 Base TX` comme 100 mètres.** Le premier nombre est le débit en Mb/s.

### En une phrase

Les paquets partagent les liaisons, TCP et UDP les transportent entre des applications identifiées par des ports, et hubs, switchs et routeurs les font avancer aux couches 1, 2 et 3.

## Learn (beginner)

### Ce que tu sauras faire

- Distinguer commutation de circuits, de paquets et de cellules.
- Nommer unicast, multicast, broadcast, et simplex, half duplex, full duplex.
- Dire ce qu'IEEE 802 ajoute à OSI et lire un nom de câble.
- Choisir TCP ou UDP, et écrire une socket et une connexion.
- Dire ce que font un hub, un switch et un routeur.

### Étape 1 : à quoi sert un réseau

Un réseau permet aux équipements de communiquer pour **partager des ressources**. Certaines sont matérielles, comme une imprimante ou un disque. D'autres sont logicielles, comme des fichiers ou une application.

Imagine un bureau avec une seule imprimante. Sans réseau, chacun copie son fichier sur une clé USB et va jusqu'à l'imprimante. Avec un réseau, chacun imprime depuis son poste.

<details><summary>Essaie : un dossier partagé sur un serveur est-il une ressource matérielle ou logicielle ?</summary>

Logicielle : ce sont des fichiers qui sont partagés, pas un appareil.

</details>

### Étape 2 : trois façons de commuter l'information

« Commuter », c'est la façon dont le réseau transporte les données de l'émetteur au récepteur.

- **Commutation de circuits** : un chemin est réservé de bout en bout pendant tout l'appel, même pendant les silences. C'est comme louer une route entière pour une seule voiture. L'ancien réseau téléphonique (RTC), RNIS et GSM fonctionnent ainsi.
- **Commutation de paquets** : les données sont découpées en paquets, et tous les paquets partagent les mêmes liaisons. C'est comme des voitures qui partagent une autoroute. Les LAN et Internet fonctionnent ainsi.
- **Commutation de cellules** : comme les paquets, mais toutes les cellules ont la même taille, **53 octets** (5 d'en-tête, 48 de données). ATM l'utilise, avec qualité de service.

Un circuit réservé donne un délai stable, ce qui convient à la voix. Les données arrivent par rafales, donc partager les liaisons gaspille moins.

<details><summary>Essaie : un réseau transporte des unités de 53 octets. Quelle technique ?</summary>

La commutation de cellules, comme dans ATM.

</details>

### Étape 3 : qui reçoit, et dans quel sens

Trois modes de diffusion :

- **Unicast** : un émetteur vers un récepteur, comme un appel téléphonique.
- **Multicast** : un émetteur vers un groupe, comme une discussion de groupe.
- **Broadcast** : un émetteur vers toutes les machines du LAN, comme une annonce au haut-parleur.

Trois sortes de liaisons :

| Liaison | Canaux | Comme |
| --- | --- | --- |
| Simplex | 1 | Une radio : tu écoutes seulement |
| Half duplex | 1 | Un talkie-walkie : on parle, puis on écoute |
| Full duplex | 2 | Un appel téléphonique : les deux parlent en même temps |

<details><summary>Essaie : une liaison talkie-walkie est de quelle sorte ?</summary>

Half duplex : un seul canal, utilisé à tour de rôle.

</details>

### Étape 4 : connecté ou non

Le **mode connecté** a trois phases : ouvrir la connexion, transférer, la fermer. Comme pour un appel, tu vérifies que l'autre est là avant de parler. Cela permet l'authentification et le contrôle de flux.

Le **mode non connecté** n'a aucune préparation. On envoie, comme on poste une lettre.

<details><summary>Essaie : quel mode a besoin d'une phase de fermeture ?</summary>

Le mode connecté. Le mode non connecté n'a rien ouvert, donc il n'y a rien à fermer.

</details>

### Étape 5 : OSI et IEEE 802

OSI découpe le réseau en **7 couches**, du câble (couche 1) à l'application (couche 7). IEEE 802 ne travaille que sur les couches **1 et 2**, et coupe la couche 2 en deux :

- **MAC** : qui a le droit d'utiliser le support maintenant, et contrôle d'erreurs.
- **LLC** : établit la liaison logique au-dessus.

Le nom 802 vient de la date de création du comité : **février 1980**. Les normes à connaître : **802.3** Ethernet, **802.11** Wi-Fi, **802.15** Bluetooth, **802.5** Token Ring, **802.2** LLC.

Un nom de câble se lit **débit, signal, câble**. `100 Base TX` veut dire 100 Mb/s, bande de base, paire torsadée. `1000 Base T` veut dire 1 Gb/s sur paire torsadée.

<details><summary>Essaie : quelle norme couvre le Wi-Fi ?</summary>

802.11.

</details>

### Étape 6 : TCP, UDP et ports

IP transporte les paquets entre **machines**. La couche transport les transporte entre **applications** sur ces machines.

- **TCP** ressemble à une lettre recommandée : connecté, fiable, dans l'ordre, avec contrôle de flux et de congestion. HTTP, FTP et Telnet l'utilisent.
- **UDP** ressemble à une carte postale : pas de connexion, pas de garantie, mais petit et rapide. DNS, SNMP, DHCP, la vidéo et la voix l'utilisent.

Un **port** est un nombre de 16 bits qui désigne une application sur une machine. Les ports **1–1023** sont privilégiés : seul l'administrateur peut les ouvrir. Les ports **1024–65535** sont libres pour les utilisateurs.

Une **socket** est adresse IP + port, comme l'adresse d'un immeuble + le numéro d'appartement. Une **connexion** est le quintuplet (protocole, IP source, port source, IP destination, port destination).

<details><summary>Essaie : un appel vidéo perd une image de temps en temps et continue. TCP ou UDP ?</summary>

UDP. Une image en retard ne sert plus à rien, donc la vitesse compte plus qu'une garantie.

</details>

### Étape 7 : hub, switch, routeur

- Un **hub** (couche 1) recopie chaque trame sur tous les autres ports, comme quelqu'un qui crie dans une salle.
- Un **switch** (couche 2) lit l'adresse MAC de destination et envoie la trame seulement vers le bon port, comme un réceptionniste qui remet une lettre à une seule personne.
- Un **routeur** (couche 3) lit l'adresse IP de destination et envoie le paquet vers le bon réseau, comme la poste qui envoie une lettre vers une autre ville.

<details><summary>Essaie : quel équipement regarde les adresses IP ?</summary>

Le routeur.

</details>

### Méthode pour l'examen : « TCP ou UDP ? »

1. L'application a-t-elle besoin de chaque octet, dans l'ordre ? Alors **TCP** (web, transfert de fichiers, connexion à distance).
2. La vitesse ou un petit en-tête comptent-ils plus qu'une garantie ? Alors **UDP** (DNS, DHCP, SNMP, voix, vidéo).
3. Donne une raison en une phrase : « fiable et connecté » ou « rapide et non connecté ».

### Méthode pour l'examen : écrire une socket et une connexion

1. Trouve le protocole de transport.
2. Trouve le port connu du serveur et le port choisi par le client.
3. Socket = IP:port, une fois pour chaque côté.
4. Connexion = (protocole, IP source, port source, IP destination, port destination).
5. Dis si chaque port est privilégié (1–1023) ou non.

### Exercice type examen, résolu lentement

**Exercice.** Réponds à chaque question par un mot et une raison.

a) Un ancien réseau téléphonique réserve une ligne pour chaque appel. Quelle technique de commutation ?
b) Une liaison permet aux deux côtés d'émettre en même temps. Quelle sorte de liaison ?
c) Quel équipement répète une trame sur tous ses ports ?
d) Que veut dire `10 Base T` ?
e) Une application utilise le port 8080. Est-il privilégié ?

1. **a)** Une ligne réservée pour tout l'appel, c'est la **commutation de circuits**.
2. **b)** Émettre dans les deux sens en même temps demande deux canaux : **full duplex**.
3. **c)** Répéter sur tous les ports sans lire les adresses, c'est un **hub**.
4. **d)** Débit, signal, câble : **10 Mb/s, bande de base, paire torsadée**.
5. **e)** 8080 est au-dessus de 1023, donc il n'est **pas privilégié**.

### À retenir

- Circuits : on réserve. Paquets : on partage. Cellules : 53 octets (ATM).
- Simplex dans un seul sens, half duplex à tour de rôle, full duplex dans les deux sens à la fois.
- IEEE 802 couvre les couches 1 et 2 : MAC et LLC. 802.3 Ethernet, 802.11 Wi-Fi.
- TCP fiable et connecté, UDP rapide et non connecté.
- Ports 1–1023 privilégiés. Socket = IP + port. Connexion = quintuplet.
- Le hub répète, le switch utilise la MAC, le routeur utilise l'IP.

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

Q: Deux connexions peuvent-elles aboutir à la même socket ?
A: Oui. Deux onglets atteignent la même socket serveur (41.0.0.9:80). Leurs ports clients diffèrent, donc leurs quintuplets diffèrent.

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
