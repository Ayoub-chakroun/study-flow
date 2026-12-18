---
id: vlan-trunking
title: VLAN, trunks et routage inter-VLAN
lang: fr
---

## Learn

### Ce qu'est un VLAN

Un **VLAN** découpe un réseau commuté physique en plusieurs réseaux **logiques**. Chaque VLAN est son propre **domaine de broadcast**.

Deux gains :

- **Performance** : des domaines de broadcast plus petits, donc moins de broadcast inutile.
- **Sécurité** : des groupes d'équipements sont isolés, et seul un routage avec filtrage leur permet de communiquer.

Deux PC dans **des VLAN différents ne peuvent pas communiquer directement** au niveau 2. Il faut un **routage inter-VLAN**, par un routeur ou un switch de niveau 3.

### VLAN par défaut

Tous les ports d'un switch Cisco sont au départ dans le **VLAN 1**, le VLAN par défaut. Les VLAN 1002 à 1005 sont réservés (fddi-default, token-ring-default, etc.). La base des VLAN est enregistrée en **flash** dans le fichier `vlan.dat`.

### Les numéros de VLAN

Un numéro de VLAN, le **VID**, s'écrit sur 12 bits, il va donc de 0 à 4095. Les numéros 0 et 4095 sont réservés.

| Plage | Numéros | Remarques |
| --- | --- | --- |
| Standard (normale) | 1 à 1005 | Enregistrée dans `vlan.dat`. Tu peux créer de 2 à 1001. |
| Réservés dedans | 1 et 1002 à 1005 | Existent dès le départ et ne peuvent pas être supprimés |
| Étendue | 1006 à 4094 | Enregistrée dans la configuration en cours, pour les grands réseaux |

### Comment un équipement est mis dans un VLAN

Le cours donne trois façons, une par couche :

- **Par port** (couche 1) : le port du switch décide. Branche le PC sur un autre port et son VLAN peut changer. C'est la façon habituelle chez Cisco.
- **Par adresse MAC** (couche 2) : le switch cherche l'adresse MAC du PC dans une table. Le PC garde son VLAN où qu'il se branche.
- **Par sous-réseau ou par protocole** (couche 3) : le VLAN suit le sous-réseau IP ou le protocole transporté par la trame.

Un VLAN réglé à la main sur un port est **statique**. Un VLAN choisi dans une table qui suit l'équipement (MAC, sous-réseau) est **dynamique**.

### Les types de VLAN sur un switch Cisco

| Type | Ce qu'il transporte |
| --- | --- |
| **VLAN de données** | Le trafic des utilisateurs. Il sépare les utilisateurs en groupes. Aussi appelé VLAN utilisateur. |
| **VLAN par défaut** | Le VLAN 1. Chaque port y démarre. |
| **VLAN natif** | Les trames non étiquetées sur un trunk. VLAN 1 tant que tu ne le changes pas. |
| **VLAN de gestion** | Le trafic pour administrer le switch (SSH, Telnet, HTTPS, SNMP), via une SVI. VLAN 1 tant que tu ne le changes pas. |
| **VLAN voix** | Le trafic des téléphones IP, qui demande une priorité et moins de 150 ms de délai. |

Bonne pratique : sors les VLAN natif et de gestion du VLAN 1, et donne-leur des numéros différents. Garde le trafic voix et le trafic de gestion hors des VLAN de données.

### Ports d'accès et ports trunk

- Un port **d'accès** appartient à un seul VLAN et relie un équipement terminal.
- Un port **trunk** transporte **plusieurs VLAN** sur un seul lien, entre switchs ou vers un routeur.

Sur un trunk, **IEEE 802.1Q** étiquette chaque trame avec son numéro de VLAN, pour que les VLAN restent séparés. Les trames du **VLAN natif** circulent sans étiquette. Les deux extrémités d'un trunk doivent utiliser le même VLAN natif.

Le cours appelle le VLAN natif d'un port trunk son **PVID** (port VLAN ID). Une trame non étiquetée qui arrive sur le trunk est mise dans ce VLAN. Avec `switchport trunk native vlan 666`, le PVID vaut 666.

<figure class="fig">
<svg viewBox="0 0 340 402" role="img" aria-label="PC-A et PC-B dans le VLAN 10 à travers un trunk">
<path class="f-line" style="stroke-width:7" d="M100,148 V238"/>
<path class="f-line" d="M100,50 V118 M100,268 V352"/>
<rect class="f-a" x="25" y="4" width="150" height="46" rx="6"/>
<text class="f-b" x="100" y="24.4">PC-A</text>
<text class="f-xs" x="100" y="40.4">VLAN 10</text>
<rect class="f-a" x="25" y="118" width="150" height="30" rx="6"/>
<text class="f-b" x="100" y="138.4">S1</text>
<rect class="f-a" x="25" y="238" width="150" height="30" rx="6"/>
<text class="f-b" x="100" y="258.4">S2</text>
<rect class="f-a" x="25" y="352" width="150" height="46" rx="6"/>
<text class="f-b" x="100" y="372.4">PC-B</text>
<text class="f-xs" x="100" y="388.4">VLAN 10</text>
<text class="f-s f-ink" x="118" y="90.9">accès F0/6</text>
<text class="f-s f-ink f-b" x="118" y="188.0">trunk F0/1</text>
<text class="f-s" x="118" y="206.0">VLAN 10, 20, 99</text>
<text class="f-s f-ink" x="118" y="315.9">accès F0/18</text>
</svg>
</figure>
<p class="caption">PC-A et PC-B partagent le VLAN 10 à travers deux switchs grâce au trunk.</p>

### ISL et 802.1Q

Deux protocoles peuvent étiqueter les trames sur un trunk :

| | **ISL** | **IEEE 802.1Q** |
| --- | --- | --- |
| Propriétaire | Cisco seulement | Norme ouverte, tous les constructeurs |
| Comment il marque une trame | Il enveloppe toute la trame dans un nouvel en-tête de 26 octets et une queue de 4 octets | Il insère une étiquette de 4 octets dans la trame |
| VLAN natif | Non | Oui, envoyé sans étiquette |
| Aujourd'hui | Obsolète | Utilisé partout |

### Dans l'étiquette 802.1Q

L'étiquette de 4 octets se place juste après l'adresse MAC source, avant le champ Type. La trame a changé, donc le switch recalcule un nouveau FCS.

| Champ | Taille | Sens |
| --- | --- | --- |
| TPID | 16 bits | Toujours 0x8100. Il signale « une étiquette suit ». |
| PRI | 3 bits | Priorité de 0 à 7 (802.1p), utilisée pour la voix |
| CFI | 1 bit | En général 0 |
| VID | 12 bits | Le numéro du VLAN |

PRI, CFI et VID forment ensemble le **TCI** de 16 bits. PRI et CFI remplissent exactement le premier chiffre hexadécimal du TCI. Le numéro du VLAN est donc formé des **trois derniers chiffres hexa**.

### Exemple résolu : lire le VLAN dans une capture

**Énoncé** (comme le TD 3, exercice 3) : une capture montre les octets d'étiquette `81 00 A0 14`. Donne la priorité et le VLAN.

**Étape 1 : est-ce une étiquette ?** Les deux premiers octets sont `81 00`, le TPID. C'est donc une trame 802.1Q.

**Étape 2 : découpe le TCI.** Le TCI vaut 0xA014, en binaire 1010 0000 0001 0100.

**Étape 3 : la priorité.** PRI, ce sont les 3 premiers bits : 101 = **5**. CFI est le bit suivant : 0.

**Étape 4 : le VLAN.** VID, ce sont les 12 derniers bits, 0x014 = 1 × 16 + 4 = **20**.

La priorité vaut donc 5 et le VLAN est le **20**. Dans le TD 3, le champ VID vaut 0x020, donc le VLAN est 2 × 16 + 0 = **32**.

<details><summary>Vérifie-toi</summary>

Le TCI vaut 0x0063. Quel VLAN, et quelle priorité ?

Les trois derniers chiffres hexa sont 063, donc le VLAN est 6 × 16 + 3 = 99. Le premier chiffre vaut 0, donc la priorité est 0.

</details>

### Créer des VLAN et affecter des ports

```
S1(config)# vlan 10
S1(config-vlan)# name Operations
S1(config-vlan)# vlan 99
S1(config-vlan)# name Management
S1(config-vlan)# end

S1(config)# interface f0/6
S1(config-if)# switchport mode access
S1(config-if)# switchport access vlan 10
```

Les ports inutilisés vont dans un VLAN « parking » et sont désactivés :

```
S1(config)# interface range f0/2-5, f0/7-24, g0/1-2
S1(config-if-range)# switchport mode access
S1(config-if-range)# switchport access vlan 20
S1(config-if-range)# shutdown
```

### L'interface de gestion (SVI)

Un switch reçoit une adresse IP sur une interface VLAN virtuelle (une **SVI**), uniquement pour la gestion. Le TP la déplace du VLAN 1 vers le VLAN 99 :

```
S1(config)# interface vlan 1
S1(config-if)# no ip address
S1(config-if)# interface vlan 99
S1(config-if)# ip address 192.168.1.11 255.255.255.0
S1(config-if)# no shutdown
```

`show ip interface brief` peut alors afficher `Vlan99 … up down`. La SVI est activée, mais aucun port actif du VLAN 99 ne la porte encore.

<details><summary>Vérifie-toi (exemple du chapitre 3)</summary>

L'adresse de gestion du switch est sur `interface vlan 1`. Ton PC est branché sur un port d'accès du VLAN 10 et pingue cette adresse. Est-ce que ça marche ? Et si le port était dans le VLAN 1 ?

Depuis le VLAN 10, le ping échoue. La SVI appartient au VLAN 1, et le switch garde les trames du VLAN 10 dans le VLAN 10. Depuis un port du VLAN 1, le ping marche, car le PC et la SVI partagent un VLAN.

</details>

### Configurer un trunk

La commande se met **aux deux extrémités** du lien :

```
S1(config)# interface f0/1
S1(config-if)# switchport mode trunk
S1(config-if)# switchport trunk native vlan 8
S1(config-if)# switchport trunk allowed vlan 3,4,8
```

Avant le trunk, PC-A et PC-B (tous deux VLAN 10, même sous-réseau) ne peuvent pas se pinguer. Le lien F0/1 est encore un port d'accès du VLAN 1. Après le trunk, ils le peuvent, si le VLAN existe sur les deux switchs et est autorisé sur le trunk.

### DTP : comment un port devient trunk

Les switchs Cisco peuvent s'accorder seuls sur un trunk grâce à **DTP** (Dynamic Trunking Protocol), un protocole Cisco. Chaque port a un mode, et le couple de modes décide du lien :

| Une extrémité \ l'autre | trunk | dynamic desirable | dynamic auto | access |
| --- | --- | --- | --- | --- |
| **trunk** | Trunk | Trunk | Trunk | Erreur |
| **dynamic desirable** | Trunk | Trunk | Trunk | Accès |
| **dynamic auto** | Trunk | Trunk | Accès | Accès |
| **access** | Erreur | Accès | Accès | Accès |

Un port en dynamic auto attend seulement qu'on le lui demande. Deux ports en dynamic auto donnent donc un lien d'**accès**, car aucun ne demande. Beaucoup de switchs Cisco sortent d'usine en dynamic auto, c'est pourquoi les liens entre switchs neufs restent des ports d'accès.

Bonne pratique : configure les trunks à la main avec `switchport mode trunk`, et coupe DTP avec `switchport nonegotiate`. Coupe-le aussi quand l'autre extrémité n'est pas un équipement Cisco, et sur les ports côté utilisateurs, où un faux message DTP pourrait ouvrir un trunk.

### Quelques commandes en plus

```
S(config)# vlan 101,102-107                   ! plusieurs VLAN d'un coup
S(config)# no vlan 100                        ! supprime seulement le VLAN 100
S(config-if)# no switchport access vlan 30    ! le port revient dans le VLAN 1
S# show interfaces f0/1 switchport            ! mode, VLAN d'accès, VLAN voix
S# show vlan id 10
S# show vlan name Students
```

- Après `no vlan 100`, les ports du VLAN 100 ne passent pas dans le VLAN 1. Ils restent liés au VLAN supprimé et deviennent **inactifs** jusqu'à ce que tu leur donnes un autre VLAN.
- Si tu mets un port dans un VLAN qui n'existe pas encore, le switch affiche « % Access VLAN does not exist. Creating vlan 30 » et le crée.

Un port peut porter un PC et un téléphone IP branchés l'un derrière l'autre, avec un VLAN chacun :

```
S(config)# interface f0/18
S(config-if)# switchport mode access
S(config-if)# switchport access vlan 20       ! VLAN de données, pour le PC
S(config-if)# mls qos trust cos               ! faire confiance à la priorité du téléphone
S(config-if)# switchport voice vlan 150       ! VLAN voix, pour le téléphone
```

### Commandes de vérification

| Commande | Affiche |
| --- | --- |
| `show vlan brief` | Les VLAN et leurs ports d'accès |
| `show interfaces trunk` | Ports trunk, mode, encapsulation, VLAN natif, VLAN autorisés |
| `show ip interface brief` | Interfaces, adresses IP, état |
| `show flash:` | Si `vlan.dat` existe |
| `delete vlan.dat` | Réinitialise la base des VLAN (confirmer deux fois) |
| `copy running-config startup-config` | Enregistre la configuration |

### Routage inter-VLAN : router-on-a-stick

Une interface du routeur est reliée à un port **trunk** du switch. Elle est découpée en **sous-interfaces**, une par VLAN. Chaque sous-interface utilise 802.1Q et sert de **passerelle par défaut** à son VLAN.

```
R1(config)# interface g0/0/1
R1(config-if)# no shutdown
R1(config)# interface g0/0/1.3
R1(config-subif)# description Management
R1(config-subif)# encapsulation dot1Q 3
R1(config-subif)# ip address 192.168.3.1 255.255.255.0
R1(config)# interface g0/0/1.4
R1(config-subif)# encapsulation dot1Q 4
R1(config-subif)# ip address 192.168.4.1 255.255.255.0
R1(config)# interface g0/0/1.8
R1(config-subif)# encapsulation dot1Q 8 native
```

La sous-interface du VLAN natif n'a **pas d'adresse IP**. Un paquet de PC-B (VLAN 4) vers PC-A (VLAN 3) monte sur le trunk étiqueté 4, est routé par R1, et redescend étiqueté 3. `tracert` depuis PC-B affiche `192.168.4.1`, puis `192.168.3.3`.

<figure class="fig">
<svg viewBox="0 0 340 295" role="img" aria-label="Routeur sur un bâton : du VLAN 4 au VLAN 3">
<rect class="f-a" x="3" y="2" width="79" height="46" rx="4"/>
<text class="f-xs f-ink f-b" x="42" y="21.7">PC-B</text>
<text class="f-xs" x="42" y="37.7">VLAN 4</text>
<rect class="f-a" x="88" y="2" width="79" height="46" rx="4"/>
<text class="f-xs f-ink f-b" x="128" y="21.7">Switch</text>
<text class="f-xs" x="128" y="37.7">trunk</text>
<rect class="f-a" x="173" y="2" width="79" height="46" rx="4"/>
<text class="f-xs f-ink f-b" x="212" y="21.7">R1</text>
<text class="f-xs" x="212" y="37.7">G0/0/1</text>
<rect class="f-a" x="258" y="2" width="79" height="46" rx="4"/>
<text class="f-xs f-ink f-b" x="298" y="21.7">PC-A</text>
<text class="f-xs" x="298" y="37.7">VLAN 3</text>
<path class="f-conn f-dash" d="M42,48 V293 M128,48 V293 M212,48 V293 M298,48 V293"/>
<text class="f-s f-ink f-halo" x="102" y="79.0">trame vers la passerelle</text>
<text class="f-s f-ink f-halo" x="102" y="96.0">192.168.4.1</text>
<path class="f-line" d="M42,108 L117.5,108"/>
<polygon class="f-head" points="125.5,108 114.5,102 114.5,114"/>
<text class="f-s f-ink f-halo" x="170" y="139.0">étiquetée VLAN 4 sur le</text>
<text class="f-s f-ink f-halo" x="170" y="156.0">trunk</text>
<path class="f-line" d="M128,168 L202.5,168"/>
<polygon class="f-head" points="210.5,168 199.5,162 199.5,174"/>
<text class="f-s f-ink f-halo" x="170" y="199.0">routée, étiquetée VLAN 3</text>
<path class="f-line" d="M212,211 L137.5,211"/>
<polygon class="f-head" points="129.5,211 140.5,205 140.5,217"/>
<text class="f-s f-ink f-halo" x="212" y="242.0">sans étiquette sur le</text>
<text class="f-s f-ink f-halo" x="212" y="259.0">port d'accès</text>
<path class="f-line" d="M128,271 L287.5,271"/>
<polygon class="f-head" points="295.5,271 284.5,265 284.5,277"/>
</svg>
</figure>
<p class="caption">Un seul lien physique, deux passages : à l'aller en VLAN 4, au retour en VLAN 3.</p>

<details><summary>Vérifie-toi</summary>

Dans le TP, `show interfaces trunk` sur S1 liste F0/1 mais pas F0/5, le port vers le routeur, alors que F0/5 est configuré en trunk. Pourquoi ?

L'interface G0/0/1 du routeur est encore éteinte, donc le lien est down. Un trunk n'apparaît que lorsque le lien est up. Après `no shutdown` sur R1, F0/5 apparaît.

</details>

### Les autres façons de router entre VLAN

| Méthode | Comment | Limite |
| --- | --- | --- |
| **Ancienne (legacy)** | Un port de routeur par VLAN, chacun câblé à un port d'accès | Tu manques vite de ports sur le routeur |
| **Router-on-a-stick** | Un lien trunk, une sous-interface par VLAN | Un seul lien porte tout le trafic entre VLAN |
| **Switch de couche 3** | Une SVI par VLAN comme passerelle, avec `ip routing` | Plus cher, mais il route en matériel, donc c'est le plus rapide |

Sur un switch de couche 3 :

```
S(config)# ip routing
S(config)# interface vlan 10
S(config-if)# ip address 192.168.10.1 255.255.255.0
S(config-if)# no shutdown
S(config)# interface vlan 20
S(config-if)# ip address 192.168.20.1 255.255.255.0
S(config-if)# no shutdown
```

Les PC du VLAN 10 utilisent 192.168.10.1 comme passerelle. Une SVI ne monte que si son VLAN existe et qu'au moins un port de ce VLAN est up. Avec `no switchport`, un port d'un switch de couche 3 devient un **port routé**. Il reçoit une adresse IP comme un port de routeur et n'appartient à aucun VLAN.

### Exemple résolu : pourquoi les deux PC ne se pinguent-ils pas ?

**Énoncé** (type examen) : PC-A (192.168.10.3/24) est sur S1 F0/6, PC-B (192.168.10.4/24) sur S2 F0/18. Les deux ports sont des ports d'accès du VLAN 10. S1 F0/1 et S2 F0/1 sont reliés. PC-A ne peut pas pinguer PC-B. Trouve la cause.

**Étape 1 : même VLAN et même sous-réseau ?** Les deux dans le VLAN 10, les deux dans 192.168.10.0/24. Aucun routeur n'est nécessaire.

**Étape 2 : le VLAN 10 existe-t-il sur les deux switchs ?** `show vlan brief` sur chacun liste le VLAN 10 avec le bon port. Oui.

**Étape 3 : le lien est-il un trunk ?** `show interfaces trunk` sur S1 liste F0/1, mode on, 802.1q, VLAN natif 1. Oui.

**Étape 4 : le VLAN 10 est-il autorisé sur le trunk ?** La même sortie indique « Vlans allowed on trunk: 20,99 ». Le VLAN 10 manque : **c'est la cause**.

**Étape 5 : corriger**, sur les deux extrémités :

```
S1(config)# interface f0/1
S1(config-if)# switchport trunk allowed vlan add 10
```

**Vérification.** `show interfaces trunk` liste maintenant 10,20,99 et le ping fonctionne.

### Exemple d'examen : quatre VLAN sur trois switchs (TD 3, exercices 4 et 5)

S1 est au centre. Son G0/1 va vers S2 G0/1 et son G0/2 vers S3 G0/2. Sur S2 et S3, les ports F0/1, F0/2 et F0/3 relient des PC des VLAN 11 (Etudiants), 12 (Enseignants) et 13 (Invites). Le VLAN 88 est Management. Il faut tout configurer, avec le VLAN 88 comme VLAN natif sur les trunks.

Le TD appelle deux de ces PC PC-A et PC-B, et sa table d'adressage les met dans des VLAN différents. Les étiquettes Q1 à Q7 ci-dessous sont les numéros de questions du TD.

```graph
S1 switch at 2 0
S2 switch at 0.6 1.5
S3 switch at 3.4 1.5
PC1 pc at -0.2 3
PC2 pc at 0.6 3
PC3 pc at 1.4 3
PC4 pc at 2.6 3
PC5 pc at 3.4 3
PC6 pc at 4.2 3
S1:G0/1 - S2:G0/1
S1:G0/2 - S3:G0/2
S2 - PC1
S2 - PC2
S2 - PC3
S3 - PC4
S3 - PC5
S3 - PC6
step: **Q1 et Q2.** Par défaut, tous les ports sont dans le VLAN 1 : les six PC partagent un seul domaine de broadcast.
port PC1 S2 1
port PC2 S2 1
port PC3 S2 1
port PC4 S3 1
port PC5 S3 1
port PC6 S3 1
step: **Q3 à Q6.** On crée les VLAN 11, 12, 13 et 88 sur les trois switchs. Sur S2 et S3, F0/1 va dans le VLAN 11, F0/2 dans le 12, F0/3 dans le 13.
port PC1 S2 11
port PC2 S2 12
port PC3 S2 13
port PC4 S3 11
port PC5 S3 12
port PC6 S3 13
step: **Q7.** Les liens entre switchs sont encore des ports d'accès dans le VLAN 1. Donc PC1 et PC4, tous deux dans le VLAN 11, ne se joignent pas encore.
bad S1-S2 S1-S3
note S1-S2 VLAN 1
note S1-S3 VLAN 1
step: **Exercice 5.** G0/1 et G0/2 deviennent des trunks : VLAN natif 88, autorisés 11, 12, 13 et 88. PC1 joint PC4 maintenant. PC1 et PC2 ont encore besoin d'un routeur.
plain S1-S2 S1-S3
good S2-PC1 S1-S2 S1-S3 S3-PC4
note S1-S2 trunk
note S1-S3 trunk
note S1 native 88
```

**Q1 et Q2. Configuration par défaut ? PC-A et PC-B peuvent-ils communiquer ?** Chaque port est dans le VLAN 1, le VLAN par défaut. Avant tout changement, tous les PC partagent donc un seul domaine de broadcast, et PC-A et PC-B communiquent : ils sont tous les deux dans le VLAN 1.

**Q3 et Q4. Crée les VLAN, puis vérifie-les.** Sur les trois switchs, S1 compris :

```
S1(config)# vlan 11
S1(config-vlan)# name Etudiants
S1(config-vlan)# vlan 12
S1(config-vlan)# name Enseignants
S1(config-vlan)# vlan 13
S1(config-vlan)# name Invites
S1(config-vlan)# vlan 88
S1(config-vlan)# name Management
```

Pourquoi aussi sur S1 ? Il n'a aucun PC, mais les trames des VLAN 11 à 13 le traversent. Un switch rejette les trames d'un VLAN qu'il ne connaît pas. Vérifie avec `show vlan`.

**Q5 et Q6. Affecte les ports d'accès, puis vérifie-les.** Sur S2, et pareil sur S3 :

```
S2(config)# interface fa0/1
S2(config-if)# switchport mode access
S2(config-if)# switchport access vlan 11
S2(config-if)# interface fa0/2
S2(config-if)# switchport mode access
S2(config-if)# switchport access vlan 12
S2(config-if)# interface fa0/3
S2(config-if)# switchport mode access
S2(config-if)# switchport access vlan 13
```

Vérifie avec `show vlan brief` : F0/1 apparaît sous le VLAN 11, F0/2 sous le 12, F0/3 sous le 13.

**Q7. Pourquoi PC-A et PC-B ne se pinguent-ils plus ?** Ils sont maintenant dans des VLAN différents, donc dans des domaines de broadcast différents, et il n'y a pas de routeur. De plus, les liens entre switchs sont encore des ports d'accès du VLAN 1. Même deux PC du VLAN 11, l'un sur S2 et l'autre sur S3, ne peuvent donc pas encore se joindre.

**Exercice 5. Configure les trunks avec le VLAN natif 88.**

```
S1(config)# interface range g0/1-2
S1(config-if-range)# switchport mode trunk
S1(config-if-range)# switchport trunk native vlan 88
S1(config-if-range)# switchport trunk allowed vlan 11,12,13,88
```

S2 sur G0/1 et S3 sur G0/2 reçoivent les trois mêmes commandes. Les raisons, une par ligne :

- `mode trunk` aux deux extrémités, car deux ports en dynamic auto resteraient en accès.
- Le même VLAN natif aux deux extrémités, sinon les switchs signalent un désaccord de VLAN natif.
- La correction écrit `allowed vlan 11,12,13`. Cela suffit pour les PC. Mais le VLAN 88 est alors bloqué sur les trunks, donc une adresse de gestion dans le VLAN 88 ne passerait pas. Ajouter 88 ne coûte rien.

Maintenant `show interfaces trunk` sur S1 liste G0/1 et G0/2, mode on, natif 88, VLAN 11,12,13,88. Deux PC du même VLAN sur S2 et S3 se pinguent. Des PC de VLAN différents ne le peuvent toujours pas : il faut du routage.

Cisco conseille un VLAN natif différent du VLAN de gestion. Le TD 3, exercice 6, fait ainsi : natif 99, gestion 88.

### Erreurs fréquentes

- **Croire que deux VLAN peuvent communiquer sans routeur.** Chaque VLAN est son propre domaine de broadcast. Il faut un routage inter-VLAN.
- **Mettre une adresse IP sur la sous-interface du VLAN natif.** Dans le TP, elle n'en a pas : seulement `encapsulation dot1Q 8 native`.
- **Oublier `no shutdown` sur le port physique du routeur.** Les sous-interfaces restent down tant que le port physique n'est pas up.
- **Utiliser des VLAN natifs différents aux deux extrémités.** Ils doivent être identiques.
- **Donner aux PC la mauvaise passerelle.** La passerelle de chaque PC est l'adresse de la sous-interface de son propre VLAN.
- **Prendre la SVI pour un routeur.** Sur un switch de couche 2, l'interface VLAN 99 sert seulement à administrer le switch.
- **Essayer de supprimer le VLAN 1.** C'est le VLAN par défaut, il ne peut pas être supprimé.
- **Créer les VLAN seulement sur les switchs qui ont des PC.** Un switch au milieu rejette les trames d'un VLAN qu'il ne connaît pas.
- **Oublier un VLAN utile dans la liste autorisée.** Le VLAN natif ou de gestion est alors rejeté sur le trunk.
- **Compter sur DTP.** Deux ports en dynamic auto restent des ports d'accès. Écris `switchport mode trunk`.
- **Lire tout le TCI comme numéro de VLAN.** Seuls les 12 derniers bits, les trois derniers chiffres hexa, forment le VID.
- **Croire que `no vlan 100` déplace ses ports dans le VLAN 1.** Ils restent liés au VLAN supprimé et deviennent inactifs.

### En une phrase

Les VLAN coupent un switch en domaines de broadcast séparés, les trunks transportent plusieurs VLAN sur un lien avec des étiquettes 802.1Q, et un routeur avec une sous-interface par VLAN les fait communiquer.

## Learn (beginner)

### Ce que tu sauras faire

- Dire ce qu'est un VLAN et ce qu'il améliore.
- Distinguer un port d'accès d'un port trunk, et dire ce qu'est le VLAN natif.
- Écrire les commandes qui créent des VLAN, affectent des ports et montent un trunk.
- Configurer router-on-a-stick et donner à chaque PC sa passerelle.
- Vérifier étape par étape pourquoi deux PC ne se pinguent pas.

### Étape 1 : un switch, plusieurs réseaux séparés

Sans VLAN, chaque PC d'un switch entend chaque broadcast. Un **VLAN** coupe un switch physique en plusieurs réseaux **logiques**. Chaque VLAN est son propre **domaine de broadcast**.

Imagine un immeuble avec plusieurs entreprises. Elles partagent les murs et les câbles, mais chacune a son propre étage fermé à clé. Ce qu'on crie à un étage reste à cet étage.

Deux gains : **moins de trafic de broadcast** (performance) et **des groupes séparés** (sécurité). Deux PC dans des VLAN différents ne peuvent pas communiquer directement, même sur le même switch.

<details><summary>Essaie : PC1 est dans le VLAN 10 et PC2 dans le VLAN 20, sur le même switch. PC2 entend-il le broadcast de PC1 ?</summary>

Non. Chaque VLAN est son propre domaine de broadcast.

</details>

### Étape 2 : le VLAN par défaut

Sur un switch Cisco neuf, tous les ports sont dans le **VLAN 1**, le VLAN par défaut. Les VLAN **1002 à 1005** sont réservés. La liste des VLAN est enregistrée en flash, dans le fichier **`vlan.dat`**.

<details><summary>Essaie : tu effaces la configuration de démarrage, mais tes VLAN reviennent après un redémarrage. Pourquoi ?</summary>

Ils sont dans `vlan.dat`, pas dans la configuration de démarrage. `delete vlan.dat` les supprime.

</details>

### Étape 3 : ports d'accès et ports trunk

- Un **port d'accès** appartient à **un seul VLAN**. Un PC ou une imprimante s'y branche.
- Un **port trunk** transporte **plusieurs VLAN** sur un seul câble, entre deux switchs ou vers un routeur.

Sur un trunk, le switch ajoute à chaque trame une petite **étiquette 802.1Q** avec son numéro de VLAN, comme une gommette de couleur sur un colis. L'autre switch lit la gommette et garde les VLAN séparés. Un VLAN circule **sans** étiquette : le **VLAN natif**. Les deux extrémités doivent être d'accord sur lui.

<details><summary>Essaie : quelle sorte de port relie un PC ?</summary>

Un port d'accès.

</details>

### Étape 4 : créer des VLAN et y mettre des ports

```
S1(config)# vlan 10
S1(config-vlan)# name Operations
S1(config-vlan)# exit
S1(config)# interface f0/6
S1(config-if)# switchport mode access
S1(config-if)# switchport access vlan 10
```

Lis-le ainsi : créer le VLAN 10 et le nommer, puis faire de F0/6 un port d'accès du VLAN 10. `interface range f0/2-5` fait la même chose pour plusieurs ports à la fois. Les ports inutilisés vont dans un VLAN de côté et reçoivent `shutdown`.

<details><summary>Essaie : quelle commande met le port dans le VLAN 10 ?</summary>

`switchport access vlan 10`.

</details>

### Étape 5 : monter un trunk

Sur les **deux** switchs, sur le port du lien entre eux :

```
S1(config)# interface f0/1
S1(config-if)# switchport mode trunk
S1(config-if)# switchport trunk native vlan 8
S1(config-if)# switchport trunk allowed vlan 3,4,8
```

`native vlan` fixe le VLAN sans étiquette. `allowed vlan` liste les VLAN qui ont le droit de passer. Un VLAN absent de cette liste ne passe pas, même s'il existe sur les deux switchs.

<details><summary>Essaie : le trunk autorise les VLAN 3,4,8. Un PC du VLAN 10 sur S1 pingue un PC du VLAN 10 sur S2. Ça marche ?</summary>

Non. Le VLAN 10 n'est pas autorisé sur le trunk.

</details>

### Étape 6 : une adresse pour administrer le switch (SVI)

Pour joindre le switch en Telnet ou SSH, donne-lui une adresse IP sur une interface VLAN virtuelle, la **SVI** :

```
S1(config)# interface vlan 99
S1(config-if)# ip address 192.168.1.11 255.255.255.0
S1(config-if)# no shutdown
```

Elle reste **up/down** tant qu'aucun port actif du VLAN 99 n'existe. La SVI sert seulement à l'administration.

<details><summary>Essaie : `show ip interface brief` affiche Vlan99 up, protocole down. Que manque-t-il ?</summary>

Un port actif (d'accès ou trunk) qui transporte le VLAN 99.

</details>

### Étape 7 : faire communiquer les VLAN (router-on-a-stick)

Un port du routeur est relié à un port **trunk** du switch. Le routeur coupe son port en **sous-interfaces**, une par VLAN. Chaque sous-interface lit l'étiquette de son VLAN et sert de **passerelle par défaut** à ce VLAN.

```
R1(config)# interface g0/0/1
R1(config-if)# no shutdown
R1(config)# interface g0/0/1.3
R1(config-subif)# encapsulation dot1Q 3
R1(config-subif)# ip address 192.168.3.1 255.255.255.0
```

Un paquet du VLAN 4 vers le VLAN 3 monte sur le trunk avec l'étiquette 4, est routé par R1, et redescend avec l'étiquette 3. Un câble, deux trajets.

<details><summary>Essaie : quelle passerelle utilise un PC du VLAN 3 ?</summary>

192.168.3.1, l'adresse de la sous-interface g0/0/1.3.

</details>

### Étape 8 : vérifier ton travail

| Commande | Ce qu'elle t'apprend |
| --- | --- |
| `show vlan brief` | Quels VLAN existent et quels ports d'accès sont dans chacun |
| `show interfaces trunk` | Quels ports sont des trunks, le VLAN natif et les VLAN autorisés |
| `show ip interface brief` | Interfaces, adresses IP, up ou down |

### Méthode pour l'examen : « PC-X peut-il pinguer PC-Y ? »

1. Même VLAN ? Sinon, y a-t-il un routeur (ou un switch de couche 3) avec une passerelle pour chaque VLAN, et la passerelle de chaque PC est-elle juste ?
2. Même VLAN sur deux switchs : le VLAN existe-t-il sur les deux (`show vlan brief`) ?
3. Le lien entre eux est-il un trunk aux deux extrémités (`show interfaces trunk`) ?
4. Le VLAN est-il dans la liste autorisée, et les VLAN natifs sont-ils identiques ?
5. Les adresses IP sont-elles dans le bon sous-réseau ?

### Méthode pour l'examen : écrire router-on-a-stick

1. Sur le switch : créer les VLAN, affecter les ports d'accès, mettre le port vers le routeur en trunk.
2. Sur le routeur : `no shutdown` sur le port physique.
3. Pour chaque VLAN : `interface g0/0/1.N`, `encapsulation dot1Q N`, `ip address` (la passerelle).
4. Donner à chaque PC comme passerelle l'adresse de la sous-interface de son VLAN.

### Méthode pour l'examen : le numéro de VLAN dans une capture

1. Trouve les 4 octets après la MAC source. S'ils commencent par `81 00`, c'est une étiquette 802.1Q.
2. Les 2 octets suivants forment le TCI, quatre chiffres hexa.
3. Enlève le premier chiffre hexa. Il ne contient que la priorité et le CFI.
4. Convertis les trois derniers chiffres : premier × 256 + deuxième × 16 + troisième.
5. Exemple : le TCI 0x0020 donne 020, donc 0 × 256 + 2 × 16 + 0 = **VLAN 32**.

Si on te demande la priorité : écris le premier chiffre hexa en binaire et garde ses 3 premiers bits.

### Méthode pour l'examen : des VLAN sur plusieurs switchs

1. Crée chaque VLAN sur chaque switch, même sur un switch sans PC.
2. Chaque port de PC : `switchport mode access`, puis `switchport access vlan N`.
3. Chaque lien entre switchs : `switchport mode trunk`, avec le même VLAN natif aux deux extrémités.
4. Si tu écris une liste autorisée, mets chaque VLAN qui doit passer, natif et gestion compris.
5. Des VLAN différents ont toujours besoin d'un routeur ou d'un switch de couche 3.
6. Justifie chaque commande en une ligne. Le DS note la raison, pas seulement la commande.

### Exercice type examen, résolu lentement

**Exercice.** Sur le switch S1, le VLAN 10 (Ventes, 192.168.10.0/24) utilise les ports F0/2 et F0/3. Le VLAN 20 (Info, 192.168.20.0/24) utilise le port F0/4. Le port G0/0/1 du routeur R1 est relié à F0/1 de S1. Écris la configuration pour que les deux VLAN communiquent, et donne la passerelle de chaque PC.

Voici le réseau, et ce qui se passe quand un PC Ventes pingue le PC Info une fois la configuration en place. Utilise Suivant.

```graph
R1 router at 1.5 0
S1 switch at 1.5 1.6
A pc at 0 3.2 "F0/2 · VLAN 10"
B pc at 1.5 3.2 "F0/3 · VLAN 10"
C pc at 3 3.2 "F0/4 · VLAN 20"
R1:G0/0/1 - S1:F0/1
S1 - A
S1 - B
S1 - C
port S1 R1 trunk
step: S1 et ses ports : F0/2 et F0/3 dans le VLAN 10 (Ventes), F0/4 dans le VLAN 20 (Info), et F0/1 en trunk vers R1. Sans R1, A et C ne peuvent pas se parler.
step: A pingue C. C est dans un autre sous-réseau, donc A envoie à sa passerelle 192.168.10.1. La trame monte par le trunk avec **l'étiquette 10** et arrive sur la sous-interface G0/0/1.10.
focus A
good S1-A R1-S1
note R1 .10.1 et .20.1
step: R1 route le paquet vers 192.168.20.0/24 et le renvoie par le **même trunk** avec **l'étiquette 20** (sous-interface G0/0/1.20). S1 le livre sur F0/4 seulement.
plain A S1-A
focus C
good S1-C
done R1-S1
```

1. **Créer les VLAN sur S1.**

   ```
   S1(config)# vlan 10
   S1(config-vlan)# name Ventes
   S1(config-vlan)# vlan 20
   S1(config-vlan)# name Info
   S1(config-vlan)# exit
   ```

2. **Affecter les ports d'accès.**

   ```
   S1(config)# interface range f0/2-3
   S1(config-if-range)# switchport mode access
   S1(config-if-range)# switchport access vlan 10
   S1(config-if-range)# interface f0/4
   S1(config-if)# switchport mode access
   S1(config-if)# switchport access vlan 20
   ```

3. **Mettre le port vers le routeur en trunk.** Il doit transporter les deux VLAN.

   ```
   S1(config)# interface f0/1
   S1(config-if)# switchport mode trunk
   ```

4. **Réveiller le port du routeur.**

   ```
   R1(config)# interface g0/0/1
   R1(config-if)# no shutdown
   ```

5. **Une sous-interface par VLAN**, chacune avec la première adresse de son sous-réseau.

   ```
   R1(config)# interface g0/0/1.10
   R1(config-subif)# encapsulation dot1Q 10
   R1(config-subif)# ip address 192.168.10.1 255.255.255.0
   R1(config-subif)# interface g0/0/1.20
   R1(config-subif)# encapsulation dot1Q 20
   R1(config-subif)# ip address 192.168.20.1 255.255.255.0
   ```

6. **Passerelles.** Les PC des Ventes utilisent 192.168.10.1. Le PC Info utilise 192.168.20.1.

**Réponse :** VLAN et ports d'accès sur S1, F0/1 en trunk, `no shutdown` sur G0/0/1, sous-interfaces .10 et .20 avec `encapsulation dot1Q`, et passerelles .10.1 et .20.1.

### À retenir

- Un VLAN est un domaine de broadcast. Des VLAN différents ont besoin d'un routeur.
- Tous les ports commencent dans le VLAN 1. Les VLAN sont enregistrés dans `vlan.dat`.
- Port d'accès : un VLAN, pour un PC. Trunk : plusieurs VLAN, étiquetés en 802.1Q, VLAN natif sans étiquette.
- Un VLAN ne traverse un trunk que s'il y est autorisé.
- Router-on-a-stick : lien trunk, une sous-interface `encapsulation dot1Q` par VLAN, chacune passerelle de son VLAN.
- VLAN standard : 1 à 1005 (tu crées de 2 à 1001). Étendus : 1006 à 4094.
- Étiquette 802.1Q : 0x8100, puis 3 bits de priorité, 1 bit CFI, 12 bits de VLAN. Les trois derniers chiffres hexa sont le VLAN.
- DTP : deux ports en dynamic auto restent en accès. Configure les trunks à la main.

## Key points

- Un VLAN est un domaine de broadcast. Des VLAN différents ont besoin de routage pour communiquer.
- Tous les ports démarrent dans le VLAN 1. La base des VLAN est `vlan.dat` en flash.
- Port d'accès : un VLAN, un équipement terminal. Port trunk : plusieurs VLAN, étiquetés en 802.1Q.
- Le VLAN natif n'est pas étiqueté et doit être le même aux deux extrémités.
- `switchport mode trunk` se met aux deux extrémités du lien.
- Router-on-a-stick : un lien trunk, une sous-interface 802.1Q par VLAN, chacune passerelle de son VLAN.
- Étiquette 802.1Q : TPID 0x8100, PRI 3 bits, CFI 1 bit, VID 12 bits. ISL est propre à Cisco et obsolète.
- VLAN standard de 1 à 1005, étendus de 1006 à 4094.
- Types de VLAN : données, par défaut, natif, gestion, voix. Sors le natif et la gestion du VLAN 1, et sépare-les.
- Routage entre VLAN : ancienne méthode, router-on-a-stick, ou switch de couche 3 avec une SVI par VLAN.

## Cards

Q: Qu'est-ce qu'un VLAN ?
A: Un réseau logique à l'intérieur d'un réseau commuté. Chaque VLAN est son propre domaine de broadcast.

Q: Deux avantages des VLAN ?
A: Meilleures performances (domaines de broadcast plus petits) et meilleure sécurité (groupes isolés).

Q: Deux PC dans des VLAN différents peuvent-ils se pinguer avec seulement des switchs ?
A: Non. Il faut un routage inter-VLAN (routeur ou switch de niveau 3).

Q: VLAN par défaut sur un switch Cisco ?
A: Le VLAN 1.

Q: Où est stockée la base des VLAN ?
A: En flash, dans le fichier `vlan.dat`.

Q: Port d'accès ou port trunk ?
A: Accès : un VLAN, vers un équipement terminal. Trunk : plusieurs VLAN sur un seul lien.

Q: Quelle norme étiquette les trames sur un trunk ?
A: IEEE 802.1Q.

Q: Qu'a de particulier le VLAN natif ?
A: Ses trames traversent le trunk sans étiquette. Les deux extrémités doivent s'accorder dessus.

Q: Commandes pour mettre F0/6 dans le VLAN 10 ?
A: `switchport mode access` puis `switchport access vlan 10`.

Q: Commande pour vérifier les trunks ?
A: `show interfaces trunk`

Q: Qu'est-ce qu'une SVI ?
A: Une interface VLAN virtuelle (par exemple `interface vlan 99`) qui donne au switch une adresse IP pour la gestion.

Q: Router-on-a-stick en une phrase ?
A: Un lien du routeur vers un trunk du switch, découpé en sous-interfaces 802.1Q, une par VLAN, chacune étant la passerelle de son VLAN.

Q: Commande de sous-interface pour le VLAN 3 ?
A: `encapsulation dot1Q 3`, puis l'adresse IP de la passerelle.

Q: La sous-interface du VLAN natif reçoit-elle une adresse IP ?
A: Non.

Q: Les plages de numéros de VLAN ?
A: Standard de 1 à 1005 (tu peux créer de 2 à 1001). Étendue de 1006 à 4094.

Q: Quels VLAN existent dès le départ et ne peuvent pas être supprimés ?
A: Le VLAN 1 et les VLAN 1002 à 1005.

Q: Trois façons de mettre un équipement dans un VLAN ?
A: Par port (couche 1), par adresse MAC (couche 2), par sous-réseau ou protocole (couche 3).

Q: Cinq types de VLAN sur un switch Cisco ?
A: Données, par défaut, natif, gestion et voix.

Q: ISL ou 802.1Q ?
A: ISL est propre à Cisco et enveloppe toute la trame. 802.1Q est une norme et insère une étiquette de 4 octets.

Q: Les champs de l'étiquette 802.1Q ?
A: TPID 0x8100 (16 bits), PRI (3 bits), CFI (1 bit), VID (12 bits).

Q: Le TCI vaut 0x0020. Quel VLAN ?
A: Les trois derniers chiffres hexa sont 020 : 2 × 16 = 32.

Q: Les deux extrémités d'un lien sont en dynamic auto. Que devient le lien ?
A: Un lien d'accès. Aucun trunk ne se forme.

Q: Commande qui coupe DTP sur un port ?
A: `switchport nonegotiate`

Q: Que deviennent les ports d'un VLAN supprimé ?
A: Ils lui restent liés et deviennent inactifs jusqu'à ce que tu leur donnes un autre VLAN.

Q: Commande qui règle le VLAN du téléphone sur un port ?
A: `switchport voice vlan N`

Q: Trois façons de router entre VLAN ?
A: L'ancienne méthode (un port de routeur par VLAN), router-on-a-stick, et un switch de couche 3 avec des SVI.

Q: Commande qui permet à un switch de couche 3 de router entre ses SVI ?
A: `ip routing`

Q: Que fait `no switchport` sur un port de switch de couche 3 ?
A: Il en fait un port routé, avec sa propre adresse IP et sans VLAN.

Q: Quels matériels font fonctionner un réseau de VLAN ?
A: Des switchs, plus un routeur (ou un switch de couche 3) pour relier les VLAN.

Q: Que règles-tu sur un PC pour le mettre dans un VLAN ?
A: Rien. Le PC ne connaît pas son VLAN. C'est le port du switch qui décide.

Q: Pourquoi les VLAN aident-ils la sécurité ?
A: Les groupes sont séparés, et le trafic entre eux doit passer par un routeur, où l'administrateur ne laisse passer que ce que la politique autorise.

Q: Avec un sous-réseau par VLAN, un VLAN n'est-il qu'un sous-réseau ?
A: Non. Un VLAN sépare les domaines de broadcast au niveau 2, regroupe les PC où qu'ils se branchent, et économise des switchs et du câblage.

Q: Donne deux cas réels où les VLAN sont indispensables.
A: Un domaine de broadcast devenu trop grand, et un câblage fixe alors que le rôle de chaque poste change.

Q: Qu'est-ce que le PVID d'un port trunk ?
A: Son port VLAN ID : le VLAN natif. Les trames non étiquetées qui arrivent sur le trunk vont dans ce VLAN.

Q: Une école a un VLAN enseignants et un VLAN étudiants. Comment un étudiant peut-il envoyer un mail à un enseignant ?
A: Par un routeur (ou un switch de niveau 3) entre les deux VLAN, comme entre deux réseaux séparés.

## Quiz

### Que réduit un VLAN ?
- [ ] Le nombre de domaines de collision
- [x] La taille des domaines de broadcast
- [ ] Le nombre d'adresses MAC
> Chaque VLAN est un domaine de broadcast séparé.

### PC-A et PC-B sont tous deux dans le VLAN 10 sur deux switchs, reliés par un port d'accès du VLAN 1. Peuvent-ils se pinguer ?
- [ ] Oui
- [x] Non, le lien doit être un trunk qui transporte le VLAN 10
> Un port d'accès du VLAN 1 ne transporte que le VLAN 1.

### Quelle commande affiche les VLAN et leurs ports ?
- [x] `show vlan brief`
- [ ] `show interfaces trunk`
- [ ] `show ip route`

### Sur un trunk, les trames du VLAN natif sont :
- [ ] Étiquetées deux fois
- [x] Sans étiquette
- [ ] Supprimées

### En router-on-a-stick, le port du routeur est relié à un port du switch en mode :
- [ ] Accès
- [x] Trunk
> Il doit transporter tous les VLAN.

### Qu'est-ce qui réinitialise la base des VLAN ?
- [ ] `erase startup-config`
- [x] `delete vlan.dat`
- [ ] `no vlan 1`
> Les VLAN sont dans `vlan.dat`, pas dans la configuration de démarrage.

### Sur un trunk, quel VLAN transporte les trames sans étiquette ?
- [ ] Le VLAN de gestion
- [x] Le VLAN natif
- [ ] Le VLAN voix
- [ ] Un VLAN de données

### Quel type de VLAN sert à SSH, Telnet, HTTPS et SNMP vers le switch ?
- [ ] Données
- [x] Gestion
- [ ] Natif
- [ ] Voix

### Quel type de VLAN est prévu pour moins de 150 ms de délai ?
- [ ] Données
- [ ] Natif
- [x] Voix
> Les appels se coupent quand le délai est trop long.

### Un port du VLAN 30 reçoit `no switchport access vlan 30`. Que se passe-t-il ?
- [ ] Le port s'éteint
- [x] Le port revient dans le VLAN 1
- [ ] Le VLAN 30 est supprimé

### Quelle commande supprime seulement le VLAN 100 ?
- [ ] `delete vlan.dat`
- [x] `no vlan 100`
- [ ] `erase vlan 100`
> `delete vlan.dat` efface tous les VLAN.

### Les deux extrémités d'un lien sont en dynamic auto. Le lien devient :
- [ ] Un trunk
- [x] Un lien d'accès
- [ ] Éteint
> Chaque extrémité attend que l'autre demande.

### Le champ VID d'une étiquette 802.1Q vaut 0x020. Le VLAN est :
- [ ] 20
- [x] 32
- [ ] 2
> La valeur est en hexa : 2 × 16 + 0 = 32.

### Quelle commande affiche le mode, le VLAN d'accès et le VLAN voix de F0/1 ?
- [ ] `show vlan brief`
- [x] `show interfaces f0/1 switchport`
- [ ] `show interfaces trunk`

### Avec le routage par SVI sur un switch de couche 3, qu'est-ce qui est vrai ?
- [x] Chaque VLAN reçoit une `interface vlan` qui porte l'adresse de sa passerelle
- [ ] Chaque VLAN a besoin de son propre port physique de routeur
- [ ] Le switch route sans `ip routing`

## Practice

1. Écris la configuration du switch : VLAN 30 « Students » sur F0/10, F0/24 en trunk avec le VLAN natif 99, autorisant les VLAN 30 et 99.
   <details><summary>Solution</summary>

   ```
   S(config)# vlan 30
   S(config-vlan)# name Students
   S(config-vlan)# vlan 99
   S(config-vlan)# exit
   S(config)# interface f0/10
   S(config-if)# switchport mode access
   S(config-if)# switchport access vlan 30
   S(config)# interface f0/24
   S(config-if)# switchport mode trunk
   S(config-if)# switchport trunk native vlan 99
   S(config-if)# switchport trunk allowed vlan 30,99
   ```

   Les mêmes réglages de trunk doivent être faits à l'autre extrémité du lien.

   </details>

2. Le VLAN 10 utilise 172.16.10.0/24 et le VLAN 20 utilise 172.16.20.0/24. Configure router-on-a-stick sur G0/0, avec la première adresse de chaque sous-réseau comme passerelle.
   <details><summary>Solution</summary>

   ```
   R(config)# interface g0/0
   R(config-if)# no shutdown
   R(config)# interface g0/0.10
   R(config-subif)# encapsulation dot1Q 10
   R(config-subif)# ip address 172.16.10.1 255.255.255.0
   R(config)# interface g0/0.20
   R(config-subif)# encapsulation dot1Q 20
   R(config-subif)# ip address 172.16.20.1 255.255.255.0
   ```

   Les PC du VLAN 10 utilisent 172.16.10.1 comme passerelle, ceux du VLAN 20 utilisent 172.16.20.1. Le port du switch face à G0/0 doit être un trunk.

   </details>

3. Une capture montre les octets d'étiquette `81 00 60 0A`. Donne la priorité et le VLAN.
   <details><summary>Solution</summary>

   `81 00` est le TPID, c'est donc une étiquette 802.1Q. Le TCI vaut 0x600A, en binaire 0110 0000 0000 1010.

   PRI, ce sont les 3 premiers bits, 011 = 3. CFI vaut 0. VID, ce sont les trois derniers chiffres hexa, 00A = 10.

   Priorité 3, VLAN 10.

   </details>

4. Quel lien donnent ces couples DTP ? a) trunk et dynamic auto, b) dynamic auto et dynamic auto, c) dynamic desirable et dynamic auto, d) dynamic desirable et access.
   <details><summary>Solution</summary>

   a) Trunk : l'extrémité trunk demande et l'extrémité auto accepte. b) Accès : personne ne demande. c) Trunk : desirable demande. d) Accès : un port access ne devient jamais trunk.

   </details>

5. TD 3, exercice 6, switch S1 seulement. Crée les VLAN 10 ventes, 20 Production, 30 Marketing, 88 Gestion et 99 Natif. S1 s'administre en 172.31.88.2/24 avec la passerelle 172.31.88.1. G0/1 et G0/2 sont des trunks avec le VLAN natif 99. Écris la configuration et justifie-la.
   <details><summary>Solution</summary>

   ```
   S1(config)# interface vlan 88
   S1(config-if)# ip address 172.31.88.2 255.255.255.0
   S1(config-if)# no shutdown
   S1(config-if)# exit
   S1(config)# ip default-gateway 172.31.88.1
   S1(config)# vlan 10
   S1(config-vlan)# name ventes
   S1(config-vlan)# vlan 20
   S1(config-vlan)# name Production
   S1(config-vlan)# vlan 30
   S1(config-vlan)# name Marketing
   S1(config-vlan)# vlan 88
   S1(config-vlan)# name Gestion
   S1(config-vlan)# vlan 99
   S1(config-vlan)# name Natif
   S1(config-vlan)# exit
   S1(config)# interface range g0/1-2
   S1(config-if-range)# switchport mode trunk
   S1(config-if-range)# switchport trunk native vlan 99
   S1(config-if-range)# switchport trunk allowed vlan 10,20,30,88,99
   ```

   La SVI du VLAN 88 donne à S1 une adresse de gestion. `ip default-gateway` lui permet de répondre depuis d'autres réseaux. Le VLAN natif 99 n'est pas le VLAN de gestion 88, comme Cisco le conseille. La liste autorisée contient chaque VLAN qui doit passer, 88 et 99 compris.

   </details>

6. Un switch de couche 3 doit router entre le VLAN 10 (192.168.10.0/24) et le VLAN 20 (192.168.20.0/24), avec la première adresse de chaque sous-réseau comme passerelle. Écris la configuration. Quand chaque SVI monte-t-elle ?
   <details><summary>Solution</summary>

   ```
   S(config)# ip routing
   S(config)# interface vlan 10
   S(config-if)# ip address 192.168.10.1 255.255.255.0
   S(config-if)# no shutdown
   S(config)# interface vlan 20
   S(config-if)# ip address 192.168.20.1 255.255.255.0
   S(config-if)# no shutdown
   ```

   Une SVI monte quand son VLAN existe et qu'au moins un port de ce VLAN est up. Sans `ip routing`, le switch ne routerait pas entre les deux SVI.

   </details>

7. TD 3, exercice 1. Réponds aux huit questions, avec une raison pour chacune. 1) Pourquoi les VLAN sont-ils utiles ? 2) Pourquoi comptent-ils pour la sécurité ? 3) Quels équipements font fonctionner un réseau de VLAN ? 4) Que faut-il régler sur un poste pour le mettre dans un VLAN ? 5) Comment deux VLAN peuvent-ils communiquer ? 6) Avec un sous-réseau IP par VLAN, un VLAN n'est-il qu'un sous-réseau ? 7) Quels protocoles font fonctionner les VLAN ? 8) Donne des cas réels où les VLAN sont indispensables.
   <details><summary>Solution</summary>

   1. Ils regroupent les PC en domaines de broadcast selon leur fonction, où qu'ils soient branchés. Les broadcasts restent alors dans chaque groupe, donc il y a moins de trafic inutile.
   2. Les VLAN séparent les groupes. Le trafic entre eux doit passer par un routeur, où l'administrateur ne laisse passer que ce que la politique de sécurité autorise.
   3. Des switchs, plus un routeur (ou un switch de niveau 3) pour relier les VLAN.
   4. Rien. Le PC ne connaît pas son VLAN : c'est le port du switch qui décide.
   5. Avec un routeur, exactement comme entre deux réseaux physiques séparés.
   6. Non. Sur un seul switch, les VLAN économisent des interfaces et des switchs. Sur plusieurs switchs, ils libèrent du câblage : un PC change de VLAN par une commande, pas en déplaçant un câble.
   7. Un protocole d'étiquetage sur les trunks : ISL (Cisco) ou IEEE 802.1Q. La correction cite aussi VTP, qui recopie la liste des VLAN de switch en switch. Le chapitre 3 ne détaille pas VTP.
   8. Un domaine de broadcast devenu trop grand qu'il faut découper. Des utilisateurs reconnus par leur adresse MAC où qu'ils se branchent. Un câblage figé alors que le rôle de chaque poste change.

   </details>

8. TD 3, exercice 6, switch S2. Les VLAN 10, 20, 30, 88 et 99 existent, comme sur S1 à la question 5. S2 s'administre en 172.31.88.3/24 avec la passerelle 172.31.88.1. G0/1 va vers S1. Les ports F0/7 à F0/12 sont pour le VLAN 10, F0/13 à F0/20 pour le VLAN 20, et F0/1 à F0/6 pour le VLAN 30. Écris la configuration et justifie-la.
   <details><summary>Solution</summary>

   ```
   S2(config)# interface vlan 88
   S2(config-if)# ip address 172.31.88.3 255.255.255.0
   S2(config-if)# no shutdown
   S2(config-if)# exit
   S2(config)# ip default-gateway 172.31.88.1
   S2(config)# interface g0/1
   S2(config-if)# switchport mode trunk
   S2(config-if)# switchport trunk native vlan 99
   S2(config-if)# switchport trunk allowed vlan 10,20,30,88,99
   S2(config-if)# exit
   S2(config)# interface range fa0/7 - 12
   S2(config-if-range)# switchport mode access
   S2(config-if-range)# switchport access vlan 10
   S2(config-if-range)# interface range fa0/13 - 20
   S2(config-if-range)# switchport mode access
   S2(config-if-range)# switchport access vlan 20
   S2(config-if-range)# interface range fa0/1 - 6
   S2(config-if-range)# switchport mode access
   S2(config-if-range)# switchport access vlan 30
   ```

   - Les VLAN doivent exister avant, créés avec les mêmes commandes et les mêmes noms que sur S1 à la question 5. Un switch rejette les trames d'un VLAN qu'il ne connaît pas.
   - La SVI prend l'adresse libre suivante du sous-réseau de gestion : .2 est S1, donc S2 prend .3.
   - G0/1 reçoit les mêmes réglages de trunk que le G0/1 de S1, car les deux extrémités doivent être d'accord sur le VLAN natif 99 et laisser passer les mêmes VLAN.
   - `interface range` met tout un bloc de ports de PC dans un VLAN en trois lignes.

   Sur S3, la correction ajoute un mot de passe console, `enable secret`, et la sécurité de port sur F0/6 (`switchport port-security maximum 2` avec `mac-address sticky`). Ce port accepte alors au plus deux adresses MAC et les retient. La sécurité de port ne fait pas partie du chapitre 3.

   </details>

9. Questions d'un ancien examen (série de révision, exercice 1). a) Donne trois avantages principaux des VLAN dans un grand LAN. b) Une école d'ingénieurs a un VLAN « professeurs » et un VLAN « étudiants ». Comment un étudiant peut-il envoyer un e-mail à un professeur ?
   <details><summary>Solution</summary>

   a) Chaque VLAN est son propre domaine de broadcast, donc moins de broadcasts et moins de trafic. Le trafic entre VLAN peut être filtré (par le routeur ou un pare-feu), ce qui ajoute de la sécurité. Un utilisateur peut changer de groupe par une commande, sans recâbler.

   b) Deux VLAN sont deux domaines de broadcast séparés, comme deux réseaux séparés. Le mail doit donc passer par un routeur (ou un switch de niveau 3) qui route entre eux. Chaque PC utilise comme passerelle l'adresse du routeur dans son propre VLAN.

   </details>
