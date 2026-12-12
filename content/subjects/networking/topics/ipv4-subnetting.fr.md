---
id: ipv4-subnetting
title: Adressage IPv4 et sous-réseaux
lang: fr
---

## Learn

### L'adresse IP

Une adresse IP identifie une machine (hôte, routeur, imprimante) dans un réseau. Chaque interface a besoin d'une adresse unique dans son sous-réseau. IP l'utilise pour localiser la destination et lui acheminer les paquets.

Une adresse IPv4 fait **32 bits**, écrits sous forme de quatre nombres : la *notation décimale pointée*, par exemple `192.168.10.15`. Elle a une **partie réseau** (quel réseau) et une **partie hôte** (quelle machine dans ce réseau).

Classes classiques : la classe A utilise 8 bits pour le réseau, la classe B 16 bits, la classe C 24 bits.

### Le masque de sous-réseau

Le masque indique combien de bits appartiennent à la partie réseau. `255.255.255.0` correspond à `/24` : 24 bits pour le réseau, 8 bits pour les hôtes.

Avec l'adresse `192.168.10.15/24` :

- **adresse réseau** : tous les bits hôte à 0, ce qui donne `192.168.10.0` ;
- **adresse de broadcast** : tous les bits hôte à 1, ce qui donne `192.168.10.255` ;
- **hôtes utilisables** : de `192.168.10.1` à `192.168.10.254`.

Avec `h` bits hôte, un sous-réseau a `2^h` adresses et `2^h - 2` hôtes utilisables (le réseau et le broadcast sont réservés).

### Le découpage en sous-réseaux

Le découpage en sous-réseaux coupe un grand réseau en petits pour mieux gérer les adresses. Pour faire `2^k` sous-réseaux, on **emprunte k bits** à la partie hôte.

Exemple : découper `192.168.1.0/24` en 4 sous-réseaux. On emprunte 2 bits, donc le masque devient `/26`. Chaque sous-réseau a 64 adresses.

| Sous-réseau | Réseau | Broadcast | Hôtes |
| --- | --- | --- | --- |
| 00 | 192.168.1.0 | 192.168.1.63 | .1 à .62 |
| 01 | 192.168.1.64 | 192.168.1.127 | .65 à .126 |
| 10 | 192.168.1.128 | 192.168.1.191 | .129 à .190 |
| 11 | 192.168.1.192 | 192.168.1.255 | .193 à .254 |

### La notation CIDR

`192.168.1.0/24` signifie un masque réseau de 24 bits, soit `255.255.255.0`. CIDR apporte de la souplesse : on choisit le nombre de bits adapté au nombre d'hôtes nécessaires.

### Qui attribue les adresses

L'**IANA** gère l'attribution des adresses IP publiques, les blocs donnés aux registres régionaux (**RIR**), ainsi que les ports et les numéros de protocole. En Afrique, le RIR est l'**AFRINIC**, et la Tunisie en dépend, avec l'**ATI** comme membre principal.

Exemple de chaîne : l'IANA donne `197.0.0.0/8` (2^24 = 16 777 216 adresses) à l'AFRINIC. L'AFRINIC donne `197.1.0.0/16` à l'ATI. L'ATI donne `197.1.1.0/24` à Tunisie Telecom ou Ooredoo. Ta machine reçoit alors `197.1.1.25`.

### Les plages privées

Les adresses privées sont utilisées à l'intérieur des réseaux et **ne sont pas routables sur Internet**.

| Plage | Masque | Nombre d'adresses |
| --- | --- | --- |
| 10.0.0.0/8 | 255.0.0.0 | 2^24 (16 millions) |
| 172.16.0.0/12 | 255.240.0.0 | 2^20 (1 million) |
| 192.168.0.0/16 | 255.255.0.0 | 2^16 = 65 536 |

<visual name="subnet-calc"></visual>

## Learn (beginner)

### Une adresse, c'est une rue et un numéro de maison

`192.168.10.15` : la première partie est la **rue** (le réseau), la dernière partie est la **maison** (l'hôte). Le masque dit où finit le nom de la rue et où commence le numéro de maison.

Avec `/24`, les trois premiers nombres sont la rue, et le dernier est la maison. Donc `192.168.10.15` habite la rue `192.168.10`, maison `15`.

### Deux maisons spéciales

Dans chaque rue, deux numéros sont réservés.

- La maison **0** : le nom de la rue elle-même (l'adresse réseau).
- La **dernière** maison, 255 : le haut-parleur de toute la rue (l'adresse de broadcast).

Donc dans une rue `/24`, il y a 256 numéros mais seulement **254** vraies maisons.

### Couper une rue en petites rues

Une rue de 256 maisons, c'est trop grand. On la coupe en 4 rues de 64 maisons. Chaque nouvelle rue a besoin de son propre nom. Pour cela, on emprunte 2 bits au numéro de maison : 2 bits donnent 4 combinaisons, donc 4 rues. Le masque passe de `/24` à `/26`.

Les rues commencent à 0, 64, 128 et 192. Il suffit d'ajouter 64 à chaque fois.

### Méthode rapide pour trouver un bloc

1. Écris la longueur du masque, par exemple `/26`.
2. Bits hôte = 32 - 26 = 6, donc taille du bloc = 2^6 = 64.
3. Les sous-réseaux commencent aux multiples de 64 : 0, 64, 128, 192.
4. Broadcast = début suivant moins 1.

### Public et privé

Les adresses publiques sont comme de vrais numéros de téléphone, valables partout. Les adresses privées sont comme des numéros de poste à l'intérieur d'un bâtiment. Beaucoup de bâtiments peuvent réutiliser le même numéro de poste, mais on ne peut pas appeler un poste depuis l'extérieur.

### Vérifie-toi

Que signifie /24 ?

<details><summary>Réponse</summary>

Les 24 premiers bits forment la partie réseau. Le masque est 255.255.255.0.

</details>

### En une phrase

Le masque sépare une IP en réseau et hôte, et le découpage emprunte des bits hôte pour créer des réseaux plus petits.

## Key points

- IPv4 = 32 bits, en décimal pointé.
- Masque `/n` = n bits réseau. Bits hôte = 32 - n.
- Adresse réseau = bits hôte à 0. Broadcast = bits hôte à 1.
- Hôtes utilisables = 2^h - 2.
- Découpage : emprunter k bits pour 2^k sous-réseaux.
- Notation CIDR : `adresse/longueur`.
- IANA, puis RIR (AFRINIC), puis ATI, puis opérateurs.
- Privé : 10/8, 172.16/12, 192.168/16.

## Cards

Q: Combien de bits a une adresse IPv4 ?
A: 32 bits, écrits en décimal pointé.

Q: Que signifie /24 ?
A: Les 24 premiers bits forment la partie réseau. Le masque est 255.255.255.0.

Q: Comment trouver l'adresse réseau ?
A: Mettre tous les bits hôte à 0.

Q: Comment trouver l'adresse de broadcast ?
A: Mettre tous les bits hôte à 1.

Q: Hôtes utilisables pour h bits hôte ?
A: 2^h - 2.

Q: Combien de sous-réseaux obtient-on en empruntant 2 bits à un /24 ?
A: 4 sous-réseaux, avec un masque /26 et 64 adresses chacun.

Q: Que signifie la notation CIDR ?
A: L'adresse suivie d'une barre oblique et du nombre de bits réseau, par exemple 192.168.1.0/24.

Q: Que fait l'IANA ?
A: Elle gère l'attribution des IP publiques, donne des blocs aux RIR, et gère les ports et les numéros de protocole.

Q: Quel RIR sert la Tunisie ?
A: L'AFRINIC (l'ATI est le principal membre tunisien).

Q: Trois plages IPv4 privées ?
A: 10.0.0.0/8, 172.16.0.0/12 et 192.168.0.0/16.

Q: Les adresses privées peuvent-elles être routées sur Internet ?
A: Non. Elles restent à l'intérieur des réseaux internes.

## Quiz

### Adresse 192.168.10.15/24. Quelle est l'adresse réseau ?
- [ ] 192.168.10.1
- [x] 192.168.10.0
- [ ] 192.168.0.0
> Bits hôte mis à 0.

### Combien d'hôtes utilisables a un sous-réseau /26 ?
- [ ] 64
- [x] 62
- [ ] 60
> 2^6 - 2 = 62.

### Le broadcast de 192.168.1.64/26 est...
- [ ] 192.168.1.128
- [ ] 192.168.1.126
- [x] 192.168.1.127
> Le bloc va de 64 à 127.

### Laquelle de ces adresses est privée ?
- [ ] 197.1.1.25
- [x] 172.16.192.7
- [ ] 41.226.10.5
> Elle est dans 172.16.0.0/12.

### Emprunter 3 bits à un /24 donne...
- [ ] 6 sous-réseaux
- [x] 8 sous-réseaux avec un masque /27
- [ ] 4 sous-réseaux
> 2^3 = 8.

## Practice

1. Donne l'adresse réseau, l'adresse de broadcast et la plage d'hôtes de `192.168.10.15/24`.
   <details><summary>Solution</summary>

   Réseau `192.168.10.0`, broadcast `192.168.10.255`, hôtes de `192.168.10.1` à `192.168.10.254`.

   </details>

2. Découpe `192.168.1.0/24` en 4 sous-réseaux. Donne le masque et le deuxième sous-réseau.
   <details><summary>Solution</summary>

   On emprunte 2 bits, donc le masque est `/26` (`255.255.255.192`). Le deuxième sous-réseau est `192.168.1.64/26`, avec le broadcast `192.168.1.127` et les hôtes de `.65` à `.126`.

   </details>

3. Un sous-réseau /28. Combien d'adresses et d'hôtes utilisables ?
   <details><summary>Solution</summary>

   Il y a 4 bits hôte, donc 2^4 = 16 adresses et 14 hôtes utilisables.

   </details>
