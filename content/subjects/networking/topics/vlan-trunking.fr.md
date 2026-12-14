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

### Ports d'accès et ports trunk

- Un port **d'accès** appartient à un seul VLAN et relie un équipement terminal.
- Un port **trunk** transporte **plusieurs VLAN** sur un seul lien, entre switchs ou vers un routeur.

Sur un trunk, **IEEE 802.1Q** étiquette chaque trame avec son numéro de VLAN, pour que les VLAN restent séparés. Les trames du **VLAN natif** circulent sans étiquette. Les deux extrémités d'un trunk doivent utiliser le même VLAN natif.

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

### Configurer un trunk

La commande se met **aux deux extrémités** du lien :

```
S1(config)# interface f0/1
S1(config-if)# switchport mode trunk
S1(config-if)# switchport trunk native vlan 8
S1(config-if)# switchport trunk allowed vlan 3,4,8
```

Avant le trunk, PC-A et PC-B (tous deux VLAN 10, même sous-réseau) ne peuvent pas se pinguer. Le lien F0/1 est encore un port d'accès du VLAN 1. Après le trunk, ils le peuvent, si le VLAN existe sur les deux switchs et est autorisé sur le trunk.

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

### Erreurs fréquentes

- **Croire que deux VLAN peuvent communiquer sans routeur.** Chaque VLAN est son propre domaine de broadcast. Il faut un routage inter-VLAN.
- **Mettre une adresse IP sur la sous-interface du VLAN natif.** Dans le TP, elle n'en a pas : seulement `encapsulation dot1Q 8 native`.
- **Oublier `no shutdown` sur le port physique du routeur.** Les sous-interfaces restent down tant que le port physique n'est pas up.
- **Utiliser des VLAN natifs différents aux deux extrémités.** Ils doivent être identiques.
- **Donner aux PC la mauvaise passerelle.** La passerelle de chaque PC est l'adresse de la sous-interface de son propre VLAN.
- **Prendre la SVI pour un routeur.** Sur un switch de couche 2, l'interface VLAN 99 sert seulement à administrer le switch.
- **Essayer de supprimer le VLAN 1.** C'est le VLAN par défaut, il ne peut pas être supprimé.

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

### Exercice type examen, résolu lentement

**Exercice.** Sur le switch S1, le VLAN 10 (Ventes, 192.168.10.0/24) utilise les ports F0/2 et F0/3. Le VLAN 20 (Info, 192.168.20.0/24) utilise le port F0/4. Le port G0/0/1 du routeur R1 est relié à F0/1 de S1. Écris la configuration pour que les deux VLAN communiquent, et donne la passerelle de chaque PC.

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

## Key points

- Un VLAN est un domaine de broadcast. Des VLAN différents ont besoin de routage pour communiquer.
- Tous les ports démarrent dans le VLAN 1. La base des VLAN est `vlan.dat` en flash.
- Port d'accès : un VLAN, un équipement terminal. Port trunk : plusieurs VLAN, étiquetés en 802.1Q.
- Le VLAN natif n'est pas étiqueté et doit être le même aux deux extrémités.
- `switchport mode trunk` se met aux deux extrémités du lien.
- Router-on-a-stick : un lien trunk, une sous-interface 802.1Q par VLAN, chacune passerelle de son VLAN.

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
