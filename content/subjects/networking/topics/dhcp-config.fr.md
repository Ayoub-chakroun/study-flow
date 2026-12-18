---
id: dhcp-config
title: Configurer DHCPv4 et DHCPv6
lang: fr
---

## Learn

### Rappel

DHCP donne automatiquement à un hôte son adresse IP, son masque, sa passerelle et son DNS, avec les quatre messages DORA sur UDP 67/68. La leçon « Couche transport, UDP et DHCP » explique l'échange. Cette leçon montre comment les TP le configurent sur un routeur Cisco.

### Étape 1 : découper le bloc d'adresses (VLSM)

Le TP DHCPv4 découpe `192.168.1.0/24` en trois sous-réseaux. On commence par le plus gros besoin.

| Sous-réseau | Hôtes nécessaires | Préfixe | Réseau | Plage utilisable |
| --- | --- | --- | --- | --- |
| A, VLAN clients sur R1 | 58 | /26 (62 hôtes) | 192.168.1.0 | .1 – .62 |
| B, VLAN de gestion sur R1 | 28 | /27 (30 hôtes) | 192.168.1.64 | .65 – .94 |
| C, LAN clients sur R2 | 12 | /28 (14 hôtes) | 192.168.1.96 | .97 – .110 |

Un /26 a 2⁶ − 2 = 62 adresses utilisables, assez pour 58. La première adresse utilisable de chaque sous-réseau va à l'interface du routeur, la passerelle.

### Étape 2 : un serveur DHCPv4 sur le routeur

```
R1(config)# ip dhcp excluded-address 192.168.1.1 192.168.1.5
R1(config)# ip dhcp pool R1_Client_LAN
R1(dhcp-config)# network 192.168.1.0 255.255.255.192
R1(dhcp-config)# default-router 192.168.1.1
R1(dhcp-config)# domain-name ccna-lab.com
```

- `excluded-address` réserve des adresses aux équipements configurés en statique, comme les interfaces du routeur. Le serveur ne les distribue jamais.
- `ip dhcp pool` crée un pool nommé. Chaque pool a besoin d'un nom unique.
- `network` fixe le sous-réseau servi par le pool.
- `default-router` fixe la passerelle donnée aux clients.

Le deuxième pool, pour le sous-réseau C :

```
R1(config)# ip dhcp excluded-address 192.168.1.97 192.168.1.101
R1(config)# ip dhcp pool R2_Client_LAN
R1(dhcp-config)# network 192.168.1.96 255.255.255.240
R1(dhcp-config)# default-router 192.168.1.97
R1(dhcp-config)# domain-name ccna-lab.com
```

### Étape 3 : un relais sur l'autre routeur

Le DHCP Discover est un **broadcast**, et les routeurs ne transmettent pas les broadcasts. PC-B est derrière R2, donc sa demande n'atteindrait jamais R1.

La solution est un **relais DHCP**. R2 capte le broadcast sur son interface LAN et l'envoie en **unicast** au serveur :

```
R2(config)# interface g0/0/1
R2(config-if)# ip helper-address 10.0.0.1
```

`10.0.0.1` est l'adresse de R1 sur le lien entre les routeurs. Les deux routeurs ont aussi besoin d'une route vers les LAN de l'autre. Le TP utilise des routes par défaut : `ip route 0.0.0.0 0.0.0.0 10.0.0.2` sur R1.

<figure class="fig">
<svg viewBox="0 0 340 261" role="img" aria-label="Relais DHCP : R2 transmet la demande de PC-B à R1">
<rect class="f-a" x="3" y="2" width="107" height="46" rx="4"/>
<text class="f-s f-ink f-b" x="57" y="29.7">PC-B</text>
<rect class="f-a" x="116" y="2" width="107" height="46" rx="4"/>
<text class="f-s f-ink f-b" x="170" y="21.7">R2</text>
<text class="f-xs" x="170" y="37.7">relais</text>
<rect class="f-a" x="230" y="2" width="107" height="46" rx="4"/>
<text class="f-s f-ink f-b" x="283" y="21.7">R1</text>
<text class="f-xs" x="283" y="37.7">serveur DHCP</text>
<path class="f-conn f-dash" d="M57,48 V259 M170,48 V259 M283,48 V259"/>
<text class="f-s f-ink f-halo" x="113" y="79.0">Discover (broadcast)</text>
<path class="f-line" d="M57,91 L160.0,91"/>
<polygon class="f-head" points="168.0,91 157.0,85 157.0,97"/>
<text class="f-s f-ink f-halo" x="227" y="122.0">unicast vers 10.0.0.1</text>
<path class="f-line" d="M170,134 L273.3,134"/>
<polygon class="f-head" points="281.3,134 270.3,128 270.3,140"/>
<text class="f-s f-ink f-halo" x="227" y="165.0">Offer pour</text>
<text class="f-s f-ink f-halo" x="227" y="182.0">192.168.1.96/28</text>
<path class="f-line" d="M283,194 L180.0,194"/>
<polygon class="f-head" points="172.0,194 183.0,188 183.0,200"/>
<text class="f-s f-ink f-halo" x="113" y="225.0">Offer</text>
<path class="f-line" d="M170,237 L66.7,237"/>
<polygon class="f-head" points="58.7,237 69.7,231 69.7,243"/>
</svg>
</figure>
<p class="caption">Le relais transforme un broadcast local en un unicast que le serveur peut recevoir.</p>

### Vérifier DHCPv4

| Où | Commande | Affiche |
| --- | --- | --- |
| Routeur | `show ip dhcp pool` | Pools, réseaux, adresses libres et attribuées |
| Routeur | `show ip dhcp binding` | IP attribuée ↔ MAC du client (vide tant qu'aucun client n'a demandé) |
| PC | `ipconfig /renew` | Demande un nouveau bail |
| PC | `ipconfig` | Affiche l'adresse reçue |

### IPv6 : trois façons d'obtenir une adresse

Les routeurs IPv6 envoient des **Router Advertisements** (RA). Deux drapeaux dans le RA disent aux hôtes quoi faire.

| Méthode | Adresse fournie par | DNS et domaine fournis par | Drapeau du routeur |
| --- | --- | --- | --- |
| **SLAAC** | L'hôte la construit à partir du préfixe du RA | Non fournis | Aucun |
| **DHCPv6 sans état** | SLAAC | Serveur DHCPv6 | Drapeau **O** : `ipv6 nd other-config-flag` |
| **DHCPv6 avec état** | Serveur DHCPv6 | Serveur DHCPv6 | Drapeau **M** : `ipv6 nd managed-config-flag` |

« Sans état » (stateless) signifie que le serveur ne mémorise pas qui a quelle adresse. « Avec état » (stateful) signifie qu'il le fait, comme DHCPv4.

### Préparer le routeur pour IPv6

```
R1(config)# ipv6 unicast-routing
R1(config)# interface g0/0/1
R1(config-if)# ipv6 address fe80::1 link-local
R1(config-if)# ipv6 address 2001:db8:acad:1::1/64
R1(config-if)# no ipv6 nd ra suppress
R1(config-if)# no shutdown
R1(config)# ipv6 route ::/0 2001:db8:acad:2::2
```

`ipv6 unicast-routing` fait du routeur un routeur IPv6 qui envoie des RA. Avec seulement cela, PC-A se configure par **SLAAC** : une adresse dans `2001:db8:acad:1::/64` et la passerelle `fe80::1`.

### DHCPv6 sans état

```
R1(config)# ipv6 dhcp pool R1-STATELESS
R1(config-dhcpv6)# dns-server 2001:db8:acad::254
R1(config-dhcpv6)# domain-name STATELESS.com
R1(config)# interface g0/0/1
R1(config-if)# ipv6 nd other-config-flag
R1(config-if)# ipv6 dhcp server R1-STATELESS
```

PC-A garde son adresse SLAAC et reçoit en plus le serveur DNS et le nom de domaine.

### DHCPv6 avec état et relais

R1 contient un pool pour le LAN derrière R2 :

```
R1(config)# ipv6 dhcp pool R2-STATEFUL
R1(config-dhcpv6)# address prefix 2001:db8:acad:3:aaaa::/80
R1(config)# interface g0/0/0
R1(config-if)# ipv6 dhcp server R2-STATEFUL
```

R2 active le drapeau M et relaie les demandes vers R1 :

```
R2(config)# interface g0/0/1
R2(config-if)# ipv6 nd managed-config-flag
R2(config-if)# ipv6 dhcp relay destination 2001:db8:acad:2::1 g0/0/0
```

PC-B reçoit alors de R1 une adresse dans `2001:db8:acad:3:aaaa::/80`.

<details><summary>Vérifie-toi</summary>

Un hôte a une adresse IPv6 obtenue par SLAAC mais pas de serveur DNS. Quel drapeau et quelle commande sur le routeur corrigent cela sans changer la méthode d'adressage ?

Le drapeau O : `ipv6 nd other-config-flag`, plus un pool DHCPv6 sans état avec `dns-server`, appliqué par `ipv6 dhcp server` sur l'interface.

</details>

### Exemple résolu : un PC derrière R2 ne reçoit pas d'adresse

**Énoncé** (type examen) : le serveur DHCP est sur R1. PC-B est sur le LAN de R2, 192.168.1.96/28. `ipconfig` sur PC-B affiche `169.254.20.7`. Trouve la cause et corrige-la.

**Étape 1 : lire le symptôme.** Une adresse dans 169.254.0.0/16 est celle que Windows se donne quand aucun serveur DHCP ne répond. Le Discover de PC-B n'a donc reçu aucun Offer.

**Étape 2 : où s'arrête le Discover ?** Discover est un broadcast. R2 ne relaie pas les broadcasts, donc il n'atteint jamais R1.

**Étape 3 : y a-t-il un relais ?** `show running-config` sur R2 ne montre aucun `ip helper-address` sur G0/0/1, l'interface du LAN. **C'est la cause.**

**Étape 4 : corriger**, sur l'interface tournée vers PC-B :

```
R2(config)# interface g0/0/1
R2(config-if)# ip helper-address 10.0.0.1
```

**Étape 5 : vérifier le reste.** R1 a un pool pour 192.168.1.96/28, et les deux routeurs ont des routes vers les LAN de l'autre, donc l'Offer peut revenir.

**Vérification.** `ipconfig /renew` sur PC-B donne une adresse entre .102 et .110 (.97 à .101 sont exclues). `show ip dhcp binding` sur R1 la liste avec la MAC de PC-B.

### Erreurs fréquentes

- **Mettre `ip helper-address` sur la mauvaise interface.** Il va sur l'interface tournée vers les **clients**, là où arrive leur broadcast.
- **Mettre le mauvais masque dans `network`.** Un pool en /26 demande 255.255.255.192, pas 255.255.255.0.
- **Oublier d'exclure la passerelle.** Exclus l'adresse du routeur, comme dans le TP, pour qu'elle ne soit jamais proposée à un PC.
- **Trier le VLSM du plus petit au plus grand.** Commence par le plus gros besoin, sinon les blocs ne s'alignent pas.
- **Oublier le − 2.** Un /27 donne 30 adresses utilisables, pas 32.
- **Confondre les drapeaux O et M.** O (« other ») : seulement le DNS et le domaine par DHCPv6. M (« managed ») : l'adresse aussi.
- **Oublier `ipv6 unicast-routing`.** Sans lui, le routeur n'envoie pas de RA, donc SLAAC ne peut pas démarrer.

### En une phrase

Donne à chaque sous-réseau VLSM un pool avec exclusions et passerelle, relaie avec `ip helper-address` à travers les routeurs, et en IPv6 choisis SLAAC, le drapeau O ou le drapeau M.

## Learn (beginner)

### Ce que tu sauras faire

- Dire ce que DHCP donne à un hôte et nommer les quatre messages DORA.
- Découper un bloc d'adresses avec VLSM.
- Écrire un pool DHCPv4 avec exclusions sur un routeur Cisco.
- Expliquer pourquoi un LAN distant a besoin d'un relais, et le configurer.
- Choisir entre SLAAC, DHCPv6 sans état et DHCPv6 avec état d'après les drapeaux du routeur.

### Étape 1 : ce que fait DHCP

Un PC neuf ne sait rien : pas d'adresse IP, pas de passerelle, pas de DNS. **DHCP** lui donne tout cela automatiquement, pour un temps : un **bail**. C'est comme l'accueil d'un hôtel qui te donne une clé de chambre jusqu'au départ.

Il faut quatre messages, **DORA**, sur UDP (port 67 côté serveur, port 68 côté client) :

1. **Discover** : le PC crie « y a-t-il un serveur DHCP ? » (broadcast).
2. **Offer** : un serveur propose une adresse.
3. **Request** : le PC dit « je prends celle-ci ».
4. **Ack** : le serveur confirme.

<details><summary>Essaie : pourquoi Discover est-il un broadcast ?</summary>

Le PC n'a pas encore d'adresse et ne connaît pas celle du serveur, donc il ne peut que demander à tout le monde.

</details>

### Étape 2 : découper le bloc en sous-réseaux (VLSM)

Avant de configurer DHCP, chaque LAN a besoin d'un sous-réseau. **VLSM** donne à chaque LAN un bloc de la bonne taille.

1. Trie les LAN du **plus** d'hôtes au **moins** d'hôtes.
2. Pour chacun, trouve le plus petit bloc qui a assez d'adresses utilisables : 2^(bits d'hôte) − 2.
3. Place les blocs les uns après les autres.

| Préfixe | Masque | Hôtes utilisables |
| --- | --- | --- |
| /25 | 255.255.255.128 | 126 |
| /26 | 255.255.255.192 | 62 |
| /27 | 255.255.255.224 | 30 |
| /28 | 255.255.255.240 | 14 |

La **première adresse utilisable** de chaque sous-réseau va en général au routeur : la passerelle.

<details><summary>Essaie : un LAN a besoin de 40 hôtes. Quel préfixe ?</summary>

/26 : 62 utilisables. Un /27 n'en donne que 30.

</details>

### Étape 3 : garder des adresses pour toi (exclusions)

Certains équipements ont des adresses fixes : le routeur, une imprimante, un serveur. Dis au serveur DHCP de ne jamais les distribuer :

```
R1(config)# ip dhcp excluded-address 192.168.1.1 192.168.1.5
```

Cela garde .1 à .5 hors de tous les pools.

<details><summary>Essaie : pourquoi exclure l'adresse de la passerelle ?</summary>

Pour qu'aucun PC ne reçoive l'adresse du routeur, ce qui créerait un conflit d'adresses.

</details>

### Étape 4 : écrire le pool

```
R1(config)# ip dhcp pool R1_Client_LAN
R1(dhcp-config)# network 192.168.1.0 255.255.255.192
R1(dhcp-config)# default-router 192.168.1.1
R1(dhcp-config)# domain-name ccna-lab.com
```

Ligne par ligne : créer un pool avec un nom unique ; donner le sous-réseau qu'il sert (adresse réseau et masque) ; donner la passerelle ; donner le nom de domaine. `dns-server` ajoute un serveur DNS de la même façon.

<details><summary>Essaie : quelle ligne indique aux PC leur passerelle ?</summary>

`default-router 192.168.1.1`.

</details>

### Étape 5 : un LAN derrière un autre routeur (relais)

Les routeurs ne relaient **pas** les broadcasts. Si le serveur est sur R1 et le PC derrière R2, le Discover s'arrête à R2.

La solution : sur R2, sur l'interface tournée vers les PC, ajoute un **relais**. R2 attrape le broadcast et l'envoie en **unicast** au serveur :

```
R2(config)# interface g0/0/1
R2(config-if)# ip helper-address 10.0.0.1
```

10.0.0.1 est l'adresse de R1. Les deux routeurs ont aussi besoin de routes vers les réseaux de l'autre, pour que la réponse puisse revenir.

<details><summary>Essaie : sur quelle interface de R2 va `ip helper-address` ?</summary>

Celle tournée vers les clients, là où arrive leur broadcast (G0/0/1 ici).

</details>

### Étape 6 : vérifier que ça marche

| Où | Commande | Affiche |
| --- | --- | --- |
| Routeur | `show ip dhcp pool` | Les pools et le nombre d'adresses attribuées |
| Routeur | `show ip dhcp binding` | Chaque IP attribuée avec la MAC du client |
| PC | `ipconfig /renew` | Demande un nouveau bail |
| PC | `ipconfig` | L'adresse reçue |

Un PC qui affiche **169.254.x.x** n'a reçu de réponse d'aucun serveur.

### Étape 7 : IPv6, trois façons

Un routeur IPv6 envoie des **Router Advertisements (RA)** avec un préfixe et deux drapeaux.

| Drapeaux | Méthode | Adresse fournie par | DNS fourni par |
| --- | --- | --- | --- |
| Aucun | **SLAAC** | Le PC la construit à partir du préfixe | Personne |
| O | **DHCPv6 sans état** | SLAAC | Serveur DHCPv6 |
| M | **DHCPv6 avec état** | Serveur DHCPv6 | Serveur DHCPv6 |

« Sans état » : le serveur ne mémorise pas qui a quelle adresse. « Avec état » : il le fait, comme DHCPv4.

Le routeur n'envoie des RA qu'après `ipv6 unicast-routing`. Le drapeau O est `ipv6 nd other-config-flag`. Le drapeau M est `ipv6 nd managed-config-flag`. En IPv6, un relais est `ipv6 dhcp relay destination <adresse du serveur>`, côté clients.

<details><summary>Essaie : le PC doit recevoir son adresse du serveur. Quel drapeau ?</summary>

M, avec `ipv6 nd managed-config-flag`.

</details>

### Méthode pour l'examen : planifier les sous-réseaux

1. Trie les besoins du plus grand au plus petit.
2. Pour chacun, prends le plus petit préfixe dont 2^(32 − préfixe) − 2 suffit.
3. Commence le premier bloc à l'adresse réseau. Chaque bloc suivant commence juste après l'adresse de broadcast du précédent.
4. Pour chaque bloc, écris réseau, masque, première utilisable (passerelle), dernière utilisable, broadcast.

### Méthode pour l'examen : écrire un serveur DHCPv4

1. `ip dhcp excluded-address première dernière` pour les adresses fixes.
2. `ip dhcp pool NOM`.
3. `network adresse masque`, avec le masque du sous-réseau.
4. `default-router passerelle`, puis `dns-server` et `domain-name` si on les demande.
5. Un pool par sous-réseau. Pour un sous-réseau derrière un autre routeur, ajoute `ip helper-address` sur ce routeur.

### Exercice type examen, résolu lentement

**Exercice.** Tu as 192.168.20.0/24. LAN1, sur R1, a besoin de 100 hôtes. LAN2, derrière R2, a besoin de 25 hôtes. Le serveur DHCP est R1. R1 et R2 sont reliés par 10.0.0.0/30 (R1 10.0.0.1, R2 10.0.0.2). Planifie les sous-réseaux, exclus les dix premières adresses de LAN1 et les cinq premières de LAN2, et écris la configuration.

1. **Trier.** LAN1 (100), puis LAN2 (25).
2. **LAN1.** 100 hôtes demandent 7 bits d'hôte : 2⁷ − 2 = 126. **/25**, masque 255.255.255.128. Réseau 192.168.20.0, utilisables .1 à .126, broadcast .127. Passerelle .1.
3. **LAN2.** 25 hôtes demandent 5 bits d'hôte : 2⁵ − 2 = 30. **/27**, masque 255.255.255.224. Il commence après .127 : réseau 192.168.20.128, utilisables .129 à .158, broadcast .159. Passerelle .129.
4. **Exclusions sur R1.**

   ```
   R1(config)# ip dhcp excluded-address 192.168.20.1 192.168.20.10
   R1(config)# ip dhcp excluded-address 192.168.20.129 192.168.20.133
   ```

5. **Pools sur R1.**

   ```
   R1(config)# ip dhcp pool LAN1
   R1(dhcp-config)# network 192.168.20.0 255.255.255.128
   R1(dhcp-config)# default-router 192.168.20.1
   R1(dhcp-config)# ip dhcp pool LAN2
   R1(dhcp-config)# network 192.168.20.128 255.255.255.224
   R1(dhcp-config)# default-router 192.168.20.129
   ```

6. **Relais sur R2**, sur l'interface de LAN2 :

   ```
   R2(config)# interface g0/0/1
   R2(config-if)# ip helper-address 10.0.0.1
   ```

7. **Routes.** R1 a besoin d'une route vers 192.168.20.128/27 par 10.0.0.2, et R2 d'une route de retour par 10.0.0.1, pour que l'Offer puisse atteindre R2.

**Réponse :** LAN1 est 192.168.20.0/25 (les PC reçoivent .11 à .126), LAN2 est 192.168.20.128/27 (les PC reçoivent .134 à .158), deux pools sur R1 et `ip helper-address 10.0.0.1` sur l'interface LAN de R2.

Le dessin montre le plan, puis comment un PC du LAN2 obtient son adresse par le relais. Utilise Suivant.

```graph
R1 router at 0 0 "serveur DHCP"
R2 router at 3 0
PC1 pc at 0 1.8 "LAN1 · .0/25"
PC2 pc at 3 1.8 "LAN2 · .128/27"
R1:.1 - R2:.2 10.0.0.0/30
R1 - PC1
R2:G0/0/1 - PC2
step: Le plan : LAN1 est 192.168.20.0/25 avec la passerelle .1 sur R1. LAN2 est 192.168.20.128/27 avec la passerelle .129 sur R2. R1 porte les deux pools.
note PC1 gw .1
note PC2 gw .129
step: Un PC du LAN2 démarre et diffuse un DHCP Discover. Une diffusion s'arrête au premier routeur : R2.
focus PC2
seen R2-PC2
step: Grâce à `ip helper-address 10.0.0.1` sur G0/0/1, R2 envoie le Discover à R1 en unicast normal. Il y ajoute son adresse du LAN2, .129, pour que R1 sache quel pool utiliser.
plain PC2 R2-PC2
port R2 PC2 helper
good R1-R2
step: R1 choisit le pool LAN2. .129 à .133 sont exclues, il propose donc .134. L'Offer revient par R2 jusqu'au PC : c'est pour ça que R1 a besoin d'une route vers LAN2.
plain R1-R2
done R1-R2 R2-PC2
focus PC2
note PC2 .134, gw .129
```

### À retenir

- DHCP donne adresse, masque, passerelle et DNS avec DORA sur UDP 67/68.
- VLSM : le plus gros besoin d'abord, utilisables = 2^(bits d'hôte) − 2.
- `ip dhcp excluded-address`, puis `ip dhcp pool` avec `network` et `default-router`.
- Les routeurs arrêtent les broadcasts : `ip helper-address` côté clients de chaque autre routeur.
- IPv6 : pas de drapeau SLAAC, drapeau O sans état, drapeau M avec état. `ipv6 unicast-routing` d'abord.

## Key points

- Découper le bloc en VLSM, le plus gros besoin d'abord. La passerelle prend la première adresse utilisable.
- `ip dhcp excluded-address`, puis `ip dhcp pool` avec `network` et `default-router`.
- Les routeurs bloquent les broadcasts, donc un LAN distant a besoin de `ip helper-address` (relais DHCP).
- `show ip dhcp binding` liste les baux. `ipconfig /renew` en demande un.
- IPv6 : SLAAC (aucun drapeau), DHCPv6 sans état (drapeau O), DHCPv6 avec état (drapeau M).
- `ipv6 unicast-routing` est nécessaire avant qu'un routeur envoie des RA.

## Cards

Q: Pourquoi utiliser `ip dhcp excluded-address` ?
A: Pour garder hors du pool les adresses des équipements statiques (interfaces du routeur, serveurs).

Q: Quelle commande du pool fixe la passerelle donnée aux clients ?
A: `default-router`

Q: Pourquoi un LAN distant a-t-il besoin d'un relais DHCP ?
A: Le Discover est un broadcast et les routeurs ne transmettent pas les broadcasts.

Q: Commande Cisco pour un relais DHCPv4 ?
A: `ip helper-address <IP du serveur>` sur l'interface côté clients.

Q: Quelle commande montre quel client a reçu quelle adresse ?
A: `show ip dhcp binding`

Q: Préfixe pour 58 hôtes ? Pour 28 ? Pour 12 ?
A: /26 (62 hôtes), /27 (30 hôtes), /28 (14 hôtes).

Q: Qu'est-ce que SLAAC ?
A: L'autoconfiguration d'adresse sans état : l'hôte construit son adresse IPv6 à partir du préfixe de l'annonce du routeur.

Q: Que fournit DHCPv6 sans état ?
A: Seulement des informations supplémentaires (DNS, domaine). L'adresse vient toujours de SLAAC.

Q: Quel drapeau signifie DHCPv6 avec état ?
A: Le drapeau M (managed) : `ipv6 nd managed-config-flag`.

Q: Quel drapeau signifie DHCPv6 sans état ?
A: Le drapeau O (other) : `ipv6 nd other-config-flag`.

Q: Commande pour qu'un routeur route l'IPv6 et envoie des RA ?
A: `ipv6 unicast-routing`

Q: Commande de relais DHCPv6 ?
A: `ipv6 dhcp relay destination <adresse du serveur> <interface>`

Q: Des clients DHCP n'obtiennent pas d'adresse alors que le serveur a encore des baux libres, et certains PC ont une adresse fixe. Cause probable ?
A: Les adresses fixes n'ont pas été exclues du pool. Le serveur propose une adresse qu'un PC fixe utilise déjà, donc le client tombe sur un conflit et n'a pas d'adresse utilisable.

## Quiz

### Les PC derrière R2 ne reçoivent aucune adresse du serveur DHCP sur R1. Que manque-t-il sur R2 ?
- [ ] `ip dhcp pool`
- [x] `ip helper-address` sur l'interface LAN
- [ ] `ipv6 unicast-routing`
> R2 doit relayer le broadcast vers R1.

### Quel préfixe convient à un sous-réseau de 28 hôtes en gaspillant le moins d'adresses ?
- [ ] /26
- [x] /27
- [ ] /28
> /27 donne 30 adresses utilisables, /28 seulement 14.

### Le routeur n'active que le drapeau O. L'hôte obtient son adresse par :
- [x] SLAAC
- [ ] Le serveur DHCPv6
- [ ] DHCPv4
> O signifie « autres informations seulement ».

### Quelle commande liste les baux attribués par un serveur DHCP Cisco ?
- [ ] `show ip dhcp pool`
- [x] `show ip dhcp binding`
- [ ] `show ip interface brief`
> La commande pool affiche des compteurs, pas qui a quelle adresse.

## Practice

1. Découpe `10.1.1.0/24` pour le LAN X (100 hôtes), le LAN Y (50 hôtes) et le LAN Z (20 hôtes). Donne les commandes du pool pour le LAN Y, en excluant ses trois premières adresses.
   <details><summary>Solution</summary>

   - X : /25, réseau 10.1.1.0, utilisables .1 – .126.
   - Y : /26, réseau 10.1.1.128, utilisables .129 – .190.
   - Z : /27, réseau 10.1.1.192, utilisables .193 – .222.

   ```
   R(config)# ip dhcp excluded-address 10.1.1.129 10.1.1.131
   R(config)# ip dhcp pool LAN_Y
   R(dhcp-config)# network 10.1.1.128 255.255.255.192
   R(dhcp-config)# default-router 10.1.1.129
   ```

   </details>

2. PC-B est derrière R2, et le serveur DHCPv6 est R1 à `2001:db8:acad:2::1`, joint par la G0/0/0 de R2. PC-B doit obtenir son adresse du serveur. Configure la G0/0/1 de R2.
   <details><summary>Solution</summary>

   ```
   R2(config)# interface g0/0/1
   R2(config-if)# ipv6 nd managed-config-flag
   R2(config-if)# ipv6 dhcp relay destination 2001:db8:acad:2::1 g0/0/0
   ```

   Le drapeau M indique à PC-B d'utiliser DHCPv6 avec état. Le relais transmet sa demande à R1.

   </details>

3. Ancien examen (série de révision, exercice 2 A). Tu as le réseau de classe C 199.150.30.0/24. a) Il faut 4 sous-réseaux A, B, C, D d'une dizaine de machines chacun. Quel masque ? Combien de stations au plus par sous-réseau ? Dans quel sous-réseau est 199.150.30.19 ? b) Découpe maintenant le même réseau en trois sous-réseaux : un de 100 hôtes et deux de 50. Donne chaque masque, adresse de réseau et adresse de diffusion. c) Pourquoi le VLSM n'est-il pas utilisé partout ?
   <details><summary>Solution</summary>

   a) Une dizaine de machines demande 4 bits d'hôte : 2⁴ − 2 = 14 ≥ 10, alors que 3 bits n'en donnent que 6. Le masque est donc /28, **255.255.255.240**, avec au plus **14 stations** par sous-réseau. Les blocs font 16 adresses : 0, 16, 32… Comme 16 ≤ 19 < 32, 199.150.30.19 est dans le sous-réseau **199.150.30.16**.

   Un /26 (4 sous-réseaux de 62 hôtes) donnerait aussi 4 sous-réseaux. La correction choisit /28 car il colle au nombre d'hôtes et laisse 12 sous-réseaux libres pour plus tard.

   b) Le plus grand d'abord.

   | Sous-réseau | Hôtes | Préfixe et masque | Réseau | Utilisables | Diffusion |
   | --- | --- | --- | --- | --- | --- |
   | 1 | 100 | /25, 255.255.255.128 | 199.150.30.0 | .1 – .126 | .127 |
   | 2 | 50 | /26, 255.255.255.192 | 199.150.30.128 | .129 – .190 | .191 |
   | 3 | 50 | /26, 255.255.255.192 | 199.150.30.192 | .193 – .254 | .255 |

   100 hôtes demandent 7 bits d'hôte (2⁷ − 2 = 126). 50 hôtes en demandent 6 (2⁶ − 2 = 62). Les trois blocs remplissent exactement le /24 : 128 + 64 + 64 = 256.

   c) Chaque routeur doit comprendre des masques de longueurs différentes. RIPv1 n'envoie pas le masque dans ses mises à jour, donc il ne gère pas le VLSM. RIPv2 et OSPF le gèrent.

   </details>

4. Ancien examen (série de révision, exercices 1 et 3). a) Un réseau a des clients DHCP et des machines à adresse IP fixe. Des clients DHCP se plaignent de ne pas obtenir d'adresse, pourtant le serveur n'a pas attribué tous ses baux. Quel est le problème ? b) Quelles adresses IP utilise un DHCP Discover ? c) Quels réglages un serveur DHCP distribue-t-il ?
   <details><summary>Solution</summary>

   a) Les adresses fixes n'ont pas été exclues. Le serveur propose une adresse qu'une machine fixe utilise déjà, et le client la trouve prise. Correction : `ip dhcp excluded-address` pour chaque adresse fixe.

   b) Source `0.0.0.0`, car le client n'a pas encore d'adresse. Destination `255.255.255.255`, car il ne connaît pas le serveur et doit demander à tout le monde. La correction de l'examen ne donne que 0.0.0.0, qui est la source. Donne les deux.

   c) L'adresse IP et le masque, la passerelle par défaut et le serveur DNS. La correction cite aussi un serveur WINS, un ancien service de noms Windows.

   </details>
