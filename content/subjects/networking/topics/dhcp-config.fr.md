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
