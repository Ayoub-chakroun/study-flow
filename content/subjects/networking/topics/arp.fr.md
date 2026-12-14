---
id: arp
title: ARP, relier adresses IP et MAC
lang: fr
---

## Learn

### Pourquoi ARP

Sur un LAN, les machines communiquent par adresses MAC (couche liaison). Mais les routeurs n'utilisent jamais les adresses MAC pour faire traverser un paquet entre réseaux. Ils utilisent les adresses IP. Il faut un moyen de relier les deux. C'est le travail d'**ARP** (Address Resolution Protocol).

ARP donne l'**adresse MAC qui correspond à une adresse IP connue**. Chaque machine a une adresse IP (logique), une adresse MAC (physique) et une table de routage.

### Deux machines sur le même LAN

La machine A (192.0.2.1) veut envoyer des données à B (192.0.2.2) et ne connaît pas la MAC de B.

1. **Requête ARP**. A envoie une trame à la MAC de broadcast `FF:FF:FF:FF:FF:FF`. Tous les hôtes du LAN la reçoivent. Le contenu est : IP source, MAC source, IP de destination (192.0.2.2), MAC de destination inconnue (que des zéros).
2. **Réception**. Tout le monde reçoit la trame, mais seul B possède l'IP demandée.
3. **Réponse ARP**. B répond à A en **unicast**, directement à la MAC de A, en donnant son IP et sa MAC.

A enregistre la réponse dans sa **table ARP**, puis envoie les données IP dans des trames vers B.

<figure class="fig">
<svg viewBox="0 0 340 323" role="img" aria-label="ARP : A demande l'adresse MAC de B">
<rect class="f-a" x="3" y="2" width="107" height="46" rx="4"/>
<text class="f-s f-ink f-b" x="57" y="21.7">A</text>
<text class="f-xs" x="57" y="37.7">192.0.2.1</text>
<rect class="f-a" x="116" y="2" width="107" height="46" rx="4"/>
<text class="f-s f-ink f-b" x="170" y="21.7">Tous les</text>
<text class="f-xs" x="170" y="37.7">hôtes</text>
<rect class="f-a" x="230" y="2" width="107" height="46" rx="4"/>
<text class="f-s f-ink f-b" x="283" y="21.7">B</text>
<text class="f-xs" x="283" y="37.7">192.0.2.2</text>
<path class="f-conn f-dash" d="M57,48 V321 M170,48 V321 M283,48 V321"/>
<text class="f-s f-ink f-halo" x="113" y="79.0">Requête ARP (broadcast)</text>
<text class="f-s f-ink f-halo" x="113" y="96.0">:</text>
<text class="f-s f-ink f-halo" x="113" y="113.0">qui a 192.0.2.2 ?</text>
<path class="f-line" d="M57,125 L160.0,125"/>
<polygon class="f-head" points="168.0,125 157.0,119 157.0,131"/>
<text class="f-s f-ink f-halo" x="227" y="156.0">B reconnaît son IP</text>
<path class="f-line f-dash" d="M170,168 L273.3,168"/>
<polygon class="f-head" points="281.3,168 270.3,162 270.3,174"/>
<text class="f-s f-ink f-halo" x="170" y="199.0">Réponse ARP (unicast) :</text>
<text class="f-s f-ink f-halo" x="170" y="216.0">192.0.2.2 est à la MAC de</text>
<text class="f-s f-ink f-halo" x="170" y="233.0">B</text>
<path class="f-line" d="M283,245 L66.7,245"/>
<polygon class="f-head" points="58.7,245 69.7,239 69.7,251"/>
<rect class="f-box" x="4" y="263" width="196" height="46" rx="4"/>
<text class="f-s f-ink" x="102" y="282.0">A l'enregistre dans sa</text>
<text class="f-s f-ink" x="102" y="299.0">table ARP</text>
</svg>
</figure>

### À travers un routeur

Si la destination est sur un autre LAN, le broadcast ARP ne peut pas traverser le routeur. Donc :

1. A envoie une requête ARP pour trouver la MAC de sa **passerelle** (l'interface du routeur, MACR1).
2. Le routeur répond avec MACR1.
3. A envoie le paquet IP dans une trame vers MACR1.
4. Le routeur transfère le paquet vers l'autre réseau.
5. Il envoie une requête ARP sur le LAN2 pour trouver la MAC de C.
6. C répond, et le routeur envoie la trame à C.

**Règle clé :** les adresses IP restent les mêmes de bout en bout, mais **les adresses MAC changent à chaque saut**, car la trame est reconstruite sur chaque réseau. ARP ne fonctionne qu'à l'intérieur d'un réseau local.

## Learn (beginner)

### Noms et numéros de téléphone

Tu connais le nom de ton amie (l'adresse IP) mais il te faut son numéro de téléphone (l'adresse MAC) pour l'appeler. ARP, c'est comme se lever dans une salle et crier : « Qui est Sara ? ». Tout le monde entend. Seule Sara répond : « C'est moi, mon numéro est ... ». Tu le notes dans ton carnet (la table ARP) pour ne pas avoir à crier de nouveau.

### Pourquoi crier et pas chuchoter ?

Au début, tu ne sais pas qui est Sara, donc tu ne peux pas lui parler directement. Tu dois crier à tout le monde : c'est le broadcast. Mais sa réponse ne s'adresse qu'à toi, c'est de l'unicast, parce qu'elle sait maintenant qui a demandé.

### Des salles différentes

Si Sara est dans une autre salle, crier ne sert à rien, car le cri ne traverse pas le mur. Tu donnes ton message au portier (le routeur). Tu trouves le numéro du portier avec ARP, tu lui envoies le message, et il crie dans l'autre salle pour trouver Sara.

### Qu'est-ce qui change en chemin ?

Imagine un colis qui voyage par relais. L'adresse finale sur le colis (IP) ne change jamais. Mais le livreur change à chaque relais, donc le livreur « de » et « vers » (MAC) change à chaque fois.

### Vérifie-toi

Une requête ARP est-elle en broadcast ou en unicast ? Et la réponse ?

<details><summary>Réponse</summary>

La requête est en broadcast (FF:FF:FF:FF:FF:FF). La réponse est en unicast.

</details>

### En une phrase

ARP demande « qui a cette IP ? » en broadcast et récupère la MAC en unicast, et il ne fonctionne qu'à l'intérieur d'un LAN.

## Key points

- ARP relie une adresse IP à une adresse MAC.
- La requête est en broadcast. La réponse est en unicast.
- Le résultat est enregistré dans la table ARP.
- Autre réseau : on demande à ARP la MAC de la passerelle, pas celle de la machine finale.
- L'IP reste constante. La MAC change à chaque saut.

## Cards

Q: Que fait ARP ?
A: Il trouve l'adresse MAC qui correspond à une adresse IP connue sur le réseau local.

Q: Une requête ARP est-elle en broadcast ou en unicast ? Et la réponse ?
A: La requête est en broadcast (FF:FF:FF:FF:FF:FF). La réponse est en unicast.

Q: Que contient une requête ARP ?
A: L'IP et la MAC source, l'IP de destination, et une MAC de destination inconnue (à zéro).

Q: Où va la réponse ?
A: Dans la table ARP de la machine qui a demandé.

Q: A et C sont sur des LAN différents. Quelle MAC A cherche-t-elle ?
A: La MAC de sa passerelle par défaut (l'interface du routeur).

Q: Qu'est-ce qui change à chaque saut : l'IP ou la MAC ?
A: Les adresses MAC changent. Les adresses IP restent les mêmes.

Q: Une requête ARP peut-elle traverser un routeur ?
A: Non. Les broadcasts restent dans le LAN.

## Quiz

### Comment une requête ARP est-elle envoyée ?
- [ ] En unicast vers la cible
- [x] En broadcast à tous les hôtes du LAN
- [ ] En multicast
> L'expéditeur ne connaît pas encore la MAC de la cible.

### La machine A envoie à une machine d'un autre LAN. Pour qui A fait-elle un ARP ?
- [ ] La MAC de la machine finale
- [x] La MAC de la passerelle
- [ ] Personne
> A confie le paquet au routeur.

### Qu'est-ce qui reste inchangé sur le chemin ?
- [x] Les IP source et destination
- [ ] La MAC source
- [ ] La MAC de destination
> Les adresses MAC sont reconstruites sur chaque réseau.

## Practice

1. A (192.0.0.2) envoie à P4 (192.0.1.2) à travers le routeur R, avec LAN1 192.0.0.0/24 et LAN2 192.0.1.0/24. Liste les échanges ARP.
   <details><summary>Solution</summary>

   D'abord A demande « qui a 192.0.0.254 ? » (le routeur, broadcast sur LAN1) et R répond avec MAC1. A envoie la trame à MAC1 avec l'IP de destination 192.0.1.2. Ensuite R voit que 192.0.1.0/24 est sur sa seconde interface, demande « qui a 192.0.1.2 ? » sur LAN2, et P4 répond avec sa MAC. R envoie la trame avec MAC source = interface 2 de R et MAC de destination = P4. L'IP source et l'IP de destination ne changent jamais.

   </details>
