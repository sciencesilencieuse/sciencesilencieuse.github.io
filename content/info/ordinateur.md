+++
title = "Ordinateur"
date = 2021-03-06T14:20:50+01:00
weight = 3
chapter = false
csscommun = ["maths.css", "dyn.css", "tqc.css", "ordinateur.css"]
+++

# Dans la bête

Un thermos garde le chaud au chaud et le froid au froid. Mais comment fait-il pour savoir&nbsp;? C'est une vieille blague américaine, et J. Clark Scott en a fait le titre d'un livre, *But How Do It Know?*, qui pose la même question à l'ordinateur. La réponse aussi est la même&nbsp;: **il ne sait rien**. Des fils s'allument, d'autres s'éteignent, et l'assemblage est assez bien conçu pour que cela ressemble à de la pensée.

Cette page construit une machine complète, pièce par pièce, en suivant ce livre. Elle est minuscule, avec ses 256 octets de mémoire et ses quatre registres, mais il ne lui manque rien d'essentiel. À la fin, elle multipliera deux nombres sous vos yeux, puis elle affichera ce que vous tapez au clavier.

<div class="dyn-fig">
<div class="fig-titre">Le plan de la machine</div>
<div class="or-plan"></div>
<p class="dyn-cap">Les traits doubles sont le bus&nbsp;: huit fils qui font le tour de la machine. Les traits simples sont les fils de commande.</p>
</div>

Chaque bloc a sa section, et chaque section son banc d'essai&nbsp;:

- [le registre](#le-registre), [le bus](#le-bus) et [la RAM](#la-ram), pour se souvenir&nbsp;;
- [l'UAL](#lual), pour calculer, et [le trajet d'un calcul](#le-trajet-dun-calcul), où vous tenez les commandes&nbsp;;
- [l'horloge](#lhorloge) et [l'unité de contrôle](#lunité-de-contrôle), pour que tout se fasse sans vous&nbsp;;
- [le programme](#le-programme), à écrire vous-même, et [les périphériques](#les-périphériques), pour parler au monde extérieur.

Sous la plupart des figures, un encadré «&nbsp;À vous&nbsp;» propose de petits défis. Ils se cochent tout seuls dès que le montage est réussi.

## Portes et logique

Toute la machine est faite d'une seule brique, la porte **NON-ET**&nbsp;: sa sortie vaut 0 si ses deux entrées valent 1, et 1 dans tous les autres cas. On en tire le NON, le ET, le OU et le XOR, qui sont les seules pièces utilisées ici.

Leur histoire, leurs tables et leurs assemblages ont leur propre page&nbsp;: [De Boole aux portes quantiques](/maths/fondements/boole/). On y trouve en particulier&nbsp;:

- [les portes et leurs tables](/maths/fondements/boole/#lalgèbre-de-boole), avec la vidéo sur l'algèbre de Boole&nbsp;;
- [la construction de toutes les portes avec des NON-ET](/maths/fondements/boole/#luniversalité), et la vidéo qui la détaille&nbsp;;
- [les portes réversibles](/maths/fondements/boole/#calculer-sans-rien-oublier), qui calculent sans rien effacer, avec des boules de billard et même des crabes.

Du côté du raisonnement, les mêmes connecteurs se retrouvent dans le [calcul des propositions](/logique/propositions/semantique/).

## Le registre

Un registre retient un octet. C'est la pièce la plus répandue de la machine&nbsp;: il y en a neuf autour du calcul, et 256 autres dans la mémoire. Cette vidéo accompagne les trois premières sections, jusqu'à la RAM.

{{< youtube-plus id="VW1cvaSI01w" ratio="16x9" width="800px" rounded=true shadow=true >}}

### Un bit qui reste

Une porte n'a pas de mémoire&nbsp;: sa sortie suit ses entrées. Pour retenir quelque chose, il faut que la sortie **revienne à l'entrée**. Deux portes NON-ET rebouclées l'une sur l'autre se confirment mutuellement, et l'état se maintient tout seul.

<div class="dyn-fig">
<div class="fig-titre">Quatre portes pour un bit</div>
<div class="or-memoire"></div>
<p class="dyn-cap">Levez <i>s</i>, changez <i>i</i>, puis baissez <i>s</i>&nbsp;: la sortie ne bouge plus, quoi que fasse l'entrée. Chaque porte qui bascule s'éclaire un instant.</p>
</div>

L'entrée $s$ (*set*) joue le rôle d'un déclencheur d'appareil photo. Tant qu'elle vaut 1, la sortie recopie l'entrée. Dès qu'elle retombe à 0, l'image est prise.

### La mémoire dans le temps

Un bit de mémoire se comprend mieux sur une ligne de temps. Voici seize instants successifs&nbsp;: dessinez l'entrée et la commande, la sortie s'en déduit.

<div class="dyn-fig">
<div class="fig-titre">Dessiner une mémoire</div>
<div class="or-traces"></div>
<p class="dyn-cap">Cliquez sur les deux premières lignes pour les lever ou les baisser. Sur fond orangé, la porte est ouverte&nbsp;: la sortie suit l'entrée. Ailleurs, elle garde sa dernière valeur.</p>
</div>

### L'octet et le registre

Huit de ces circuits côte à côte, reliés au même $s$, retiennent un **octet**. Il manque de quoi le garder pour soi&nbsp;: huit portes ET, commandées par un second fil $e$ (*enable*), forment une barrière qui laisse sortir l'octet, ou qui ne laisse sortir que des 0.

<div class="bloc bloc-def">
<div class="bloc-titre">Registre</div>

Un **registre** est un octet de mémoire suivi d'une barrière. Il obéit à deux fils&nbsp;: $s$ pour **enregistrer** ce qui se présente à l'entrée, $e$ pour **laisser sortir** ce qu'il contient.

</div>

<div class="dyn-fig">
<div class="fig-titre">Un registre, fil par fil</div>
<div class="or-registre"></div>
<p class="dyn-cap">Cliquez sur les bits d'entrée, puis jouez avec <i>s</i> et <i>e</i>. Écrire et lire sont deux gestes indépendants.</p>
</div>

<details class="encadre anecdote">
<summary class="encadre-titre">La bascule</summary>
<p>En 1918, deux physiciens britanniques, William Eccles et Frank Jordan, relient deux lampes de radio de telle façon que chacune empêche l'autre de s'allumer. Le montage a deux positions stables et passe de l'une à l'autre sur commande.</p>
<p>Les Anglais l'appellent <i>flip-flop</i>, d'après le bruit d'une chose qui bascule. Son intérêt pour le calcul n'est apparu que bien plus tard. Presque tous les bits qui attendent leur tour dans un processeur descendent de ce circuit.</p>
</details>

<details class="encadre anecdote">
<summary class="encadre-titre">Bit, octet, bouchée</summary>
<p>En 1956, chez IBM, Werner Buchholz cherche un nom pour un petit paquet de bits que la machine avale d'un coup. Ce sera <i>bite</i>, la bouchée. Il l'écrit <b>byte</b>, avec un y, pour qu'une faute de frappe ne le transforme pas en <i>bit</i>.</p>
<p>Le byte n'a pas toujours compté huit bits&nbsp;: selon les machines, on en trouvait six, sept ou neuf. Les ordinateurs IBM 360 ont imposé le huit à partir de 1964. En français, <b>octet</b> lève toute ambiguïté.</p>
</details>

## Le bus

Pour faire voyager les octets d'un registre à l'autre, on pourrait relier chacun à tous les autres. Scott choisit plus simple&nbsp;: huit fils, un seul paquet, sur lequel **tout le monde** est branché. C'est le **bus**.

<div class="dyn-fig">
<div class="fig-titre">Cinq registres sur la même ligne</div>
<div class="or-bus"></div>
<p class="dyn-cap">Le bus est une conversation&nbsp;: <i>e</i> fait parler un registre, <i>s</i> le fait écouter. Essayez de faire parler deux registres à la fois.</p>
</div>

Autant de registres que l'on veut peuvent écouter en même temps, mais **un seul doit parler**. Presque tout le travail de l'unité de contrôle consistera à faire respecter cette règle.

<details class="encadre anecdote">
<summary class="encadre-titre">Pour tous</summary>
<p>Le mot vient d'<i>omnibus</i>, «&nbsp;pour tous&nbsp;» en latin. C'est le nom des voitures à chevaux qui, dans les années 1820, se mettent à transporter à Nantes puis à Paris quiconque paie sa place, le long d'une ligne fixe.</p>
<p>Les électriciens ont repris le mot pour la grosse barre de cuivre d'une centrale, à laquelle tout le monde vient se brancher. Les informaticiens l'ont emprunté aux électriciens. Le bus de la rue et celui du processeur ont donc le même grand-père.</p>
</details>

<details class="encadre anecdote">
<summary class="encadre-titre">Quand deux registres crient ensemble</summary>
<p>Dans la figure, une collision mélange les 1, et rien de plus. Dans un vrai circuit, un registre relie le fil au plus de l'alimentation pendant que l'autre le relie au moins. C'est un <b>court-circuit</b>&nbsp;: les transistors chauffent et peuvent griller.</p>
<p>Les vraies barrières ont donc trois positions&nbsp;: 0, 1, et «&nbsp;débranché&nbsp;». Un registre qui se tait ne met pas 0 sur le bus, il lâche le fil.</p>
</details>

## La RAM

La mémoire centrale aligne 256 registres. La difficulté n'est pas de les fabriquer, mais d'en désigner **un seul**.

### Le décodeur

On donne à chacun un numéro, son **adresse**, et on transforme ce numéro en un fil allumé parmi tous les autres.

<div class="dyn-fig">
<div class="fig-titre">D'un numéro à un fil</div>
<div class="or-decodeur"></div>
<p class="dyn-cap">Chaque entrée descend deux fois, telle quelle et inversée. Chaque porte ET guette une seule combinaison.</p>
</div>

Avec $n$ entrées, un décodeur a $2^n$ sorties, et **une seule** vaut 1.

### 256 cases à la croisée

Avec 8 bits, il faudrait un décodeur à 256 sorties. On préfère couper l'adresse en deux&nbsp;: quatre bits choisissent une colonne, quatre bits choisissent une ligne, et la case cherchée est à leur croisement. Deux décodeurs à 16 sorties suffisent, comme à la bataille navale.

<div class="dyn-fig">
<div class="fig-titre">256 octets et une adresse</div>
<div class="or-ram"></div>
<p class="dyn-cap">Cliquez sur une case de la grille ou changez l'adresse. À droite, le croisement choisi&nbsp;: la première porte ET y reconnaît sa ligne et sa colonne, les deux autres laissent passer <i>s</i> et <i>e</i>.</p>
</div>

L'adresse est elle-même gardée dans un registre, le **MAR** (*memory address register*), car le bus doit être libre pour transporter le contenu de la case. Lire ou écrire en mémoire demande donc toujours deux temps&nbsp;: **l'adresse d'abord, l'octet ensuite**.

On atteint toutes les cases aussi vite, dans n'importe quel ordre. D'où le nom de *random access memory*, «&nbsp;mémoire à accès quelconque&nbsp;», par opposition à une bande magnétique qu'il faut dérouler.

<details class="encadre anecdote">
<summary class="encadre-titre">Une mémoire qui fuit</summary>
<p>Le circuit à portes rebouclées existe bien dans nos machines&nbsp;: c'est la mémoire <i>statique</i>, très rapide, qui sert de registres et de mémoire cache au cœur du processeur. Elle demande en général six transistors par bit.</p>
<p>La mémoire principale, elle, est <i>dynamique</i>. En 1966, chez IBM, Robert Dennard a l'idée de réduire la case à un seul transistor et un minuscule condensateur, chargé ou déchargé. On en loge beaucoup plus sur la même surface, mais le condensateur fuit&nbsp;: il faut relire et réécrire chaque bit plusieurs fois par seconde, faute de quoi il s'efface.</p>
<p>Dans les deux cas, coupez le courant et tout disparaît. C'est pourquoi on parle de mémoire <i>vive</i>, et pourquoi il faut enregistrer son travail.</p>
</details>

<details class="encadre anecdote">
<summary class="encadre-titre">Une mémoire tricotée</summary>
<p>Des années 1950 aux années 1970, un bit de mémoire était un petit anneau de ferrite, aimanté dans un sens ou dans l'autre. Les anneaux étaient enfilés sur une grille de fils, souvent à la main et au microscope. Un fil par ligne, un fil par colonne, et le bit au croisement&nbsp;: c'est déjà notre grille.</p>
<p>Le programme de vol des missions Apollo, lui, était <b>tissé</b>. Un fil passait dans l'anneau pour un 1, à côté pour un 0. Les ouvrières qui faisaient ce travail ne pouvaient pas se tromper&nbsp;: corriger une erreur demandait de reprendre le tissage. Les programmeurs, eux, devaient avoir fini des mois avant le décollage.</p>
</details>

## L'UAL

{{< youtube-plus id="MIgq_C7h7DU" ratio="16x9" width="800px" rounded=true shadow=true >}}

L'**unité arithmétique et logique** (UAL) reçoit deux octets, $a$ et $b$, et en rend un troisième, $c$. Elle ne retient rien. C'est une simple réunion de petits circuits, que l'on va passer en revue.

### Décaler

Le plus simple des calculs ne demande aucune porte&nbsp;: il suffit de brancher les fils un cran plus loin.

<div class="dyn-fig">
<div class="fig-titre">Des fils branchés de travers</div>
<div class="or-decaleur"></div>
<p class="dyn-cap">Le bit qui tombe d'un côté sort sur un fil à part&nbsp;: c'est la retenue. Celui qui manque de l'autre côté vient de la retenue entrante.</p>
</div>

En base dix, ajouter un zéro à droite multiplie par dix. En base deux, cela multiplie par deux. Décaler vers la gauche (**SHL**, *shift left*) double donc un nombre, et décaler vers la droite (**SHR**, *shift right*) le divise par deux. Pour l'écriture en base deux elle-même, voir [les nombres en machine](/info/algorithmique/nombres/#compter-en-base-2).

### Huit portes d'un coup

Le NON, le ET, le OU et le XOR s'appliquent bit à bit&nbsp;: huit portes identiques, une par colonne, qui s'ignorent entre elles.

<div class="dyn-fig">
<div class="fig-titre">La même porte, huit fois</div>
<div class="or-huit"></div>
<p class="dyn-cap">Changez les bits de <i>a</i> et de <i>b</i>, puis la porte. Avec un ET, <i>b</i> sert de masque&nbsp;: il choisit les bits de <i>a</i> qui ont le droit de passer.</p>
</div>

Ces opérations servent tous les jours. En code ASCII, une minuscule et sa majuscule ne diffèrent que d'un bit, celui de poids 32&nbsp;: `a` s'écrit 0110&#8239;0001 et `A` s'écrit 0100&#8239;0001. Un ET avec le masque 1101&#8239;1111 met en majuscule, un OU avec 0010&#8239;0000 met en minuscule, et un XOR avec le même octet échange les deux.

### Additionner

Pour additionner une colonne, il faut trois entrées&nbsp;: les deux bits et la retenue de la colonne précédente. Cinq portes suffisent.

<div class="dyn-fig">
<div class="fig-titre">L'additionneur d'une colonne</div>
<div class="or-additionneur"></div>
<p class="dyn-cap">Un XOR dit si le nombre de 1 est impair&nbsp;: c'est le chiffre. La retenue apparaît quand au moins deux entrées sur trois valent 1.</p>
</div>

Huit étages à la suite, la retenue de l'un entrant dans le suivant, additionnent deux octets. Ils travaillent tous en même temps, mais avec les retenues dont ils disposent. Tant que la dernière n'est pas arrivée, le résultat affiché est faux.

<div class="dyn-fig">
<div class="fig-titre">La retenue qui court</div>
<div class="or-cascade"></div>
<p class="dyn-cap">Cliquez sur les bits, puis regardez la retenue courir de droite à gauche. La somme affichée en bas à gauche change à chaque retard de porte, jusqu'à la bonne réponse.</p>
</div>

C'est la retenue la plus lente possible qui décide de la vitesse de la machine&nbsp;: l'horloge doit lui laisser le temps d'arriver. Les vrais processeurs emploient des circuits qui devinent les retenues à l'avance.

<details class="encadre anecdote">
<summary class="encadre-titre">Le niveau 256</summary>
<p>Dans le jeu <i>Pac-Man</i> de 1980, le numéro du niveau tient dans un seul octet. Au niveau 256, le compteur déborde. La partie du programme qui dessine les fruits en bas de l'écran se met à en dessiner 256 au lieu d'une poignée. Elle déborde de sa zone et recouvre la moitié droite du labyrinthe de lettres et de symboles.</p>
<p>Il n'y a plus assez de points à manger pour finir le niveau. Le jeu, qui n'avait pas de fin prévue, en a trouvé une.</p>
</details>

<details class="encadre anecdote">
<summary class="encadre-titre">Trente-sept secondes</summary>
<p>Le 4 juin 1996, la première fusée Ariane 5 quitte sa trajectoire et se détruit 37 secondes après l'allumage du moteur principal. Un programme repris d'Ariane 4 rangeait une vitesse horizontale dans un nombre de seize bits. Ariane 5 accélérait plus fort, et le nombre a débordé.</p>
<p>Le calculateur de secours, qui exécutait le même programme, a commis la même erreur. Le calcul en cause ne servait d'ailleurs plus à rien après le décollage.</p>
</details>

### Soustraire

L'UAL n'a pas de soustracteur, et n'en a pas besoin. Un octet se comporte comme un cadran de 256 positions&nbsp;: après 255, on revient à 0. **Reculer de $b$ ou avancer de $256-b$, c'est donc arriver au même endroit.**

Or $256-b$ s'obtient sans calculer. Inverser les huit bits de $b$ donne $255-b$, et il suffit d'ajouter 1.

<div class="dyn-fig">
<div class="fig-titre">Reculer en avançant</div>
<div class="or-soustraire"></div>
<p class="dyn-cap">Point bleu, <i>a</i>. Point orange, <i>a</i> − <i>b</i>. Les deux flèches partent du même point et arrivent au même point.</p>
</div>

Les nombres négatifs s'écrivent de la même façon&nbsp;: $-1$ est l'octet 1111&#8239;1111, celui qui donne 0 quand on lui ajoute 1. L'additionneur n'a rien à savoir de cette convention. Pour en savoir plus, voir [les nombres en machine](/info/algorithmique/nombres/).

<details class="encadre anecdote">
<summary class="encadre-titre">La machine de Pascal</summary>
<p>Dans la calculatrice que Blaise Pascal met au point à partir de 1642, les roues ne tournent que dans un sens, à cause du mécanisme qui reporte les retenues. Elle additionne, mais ne peut pas reculer.</p>
<p>Pascal contourne l'obstacle comme nos processeurs&nbsp;: il ajoute le complément. En base dix, c'est le nombre que l'on obtient en remplaçant chaque chiffre par ce qui lui manque pour faire 9. Une seconde rangée de chiffres, visible en déplaçant une réglette, le donne sans calcul.</p>
</details>

### Comparer

Pour savoir lequel de deux nombres est le plus grand, on les lit comme on compare deux mots dans le dictionnaire&nbsp;: à partir de la gauche, et la première différence tranche. Or le XOR est justement la porte qui détecte les différences.

<div class="dyn-fig">
<div class="fig-titre">À la recherche de la première différence</div>
<div class="or-comparateur"></div>
<p class="dyn-cap">Le comparateur est une chaîne de huit étages identiques, du bit de poids fort au bit de poids faible. Chacun transmet deux nouvelles au suivant&nbsp;: «&nbsp;égaux jusqu'ici&nbsp;» et «&nbsp;<i>a</i> est plus grand&nbsp;».</p>
</div>

### L'UAL au complet

Il reste à réunir ces circuits. Tous calculent **en même temps**, tout le temps. Un décodeur à trois entrées choisit simplement le résultat qui a le droit de sortir.

<div class="dyn-fig">
<div class="fig-titre">Sept réponses, une seule sort</div>
<div class="or-ual"></div>
<p class="dyn-cap">Le code <i>op</i>, sur trois bits, ouvre une barrière et une seule. La huitième opération, CMP, n'en ouvre aucune&nbsp;: seule la comparaison l'intéresse.</p>
</div>

En plus de l'octet $c$, l'UAL rend quatre bits, les **drapeaux**&nbsp;: C pour la retenue (*carry*), A si $a$ est plus grand que $b$, E s'ils sont égaux, Z si le résultat est nul. Ce dernier est un grand NON-OU&nbsp;: il vaut 1 quand les huit bits de $c$ valent 0. C'est grâce à eux que la machine pourra [prendre une décision](#décider).

<details class="encadre anecdote">
<summary class="encadre-titre">Une division à 475 millions de dollars</summary>
<p>En 1994, le mathématicien Thomas Nicely additionne des inverses de nombres premiers et trouve des résultats qui ne tombent pas juste. Après des mois de vérifications, il ne reste qu'un suspect&nbsp;: le processeur, un Pentium tout neuf.</p>
<p>Pour diviser vite, celui-ci consultait une table gravée dans le silicium, et cinq de ses cases étaient restées vides par erreur. Le défaut ne touchait que de rares divisions. Intel a d'abord minimisé, puis a remplacé les processeurs, pour un coût de 475 millions de dollars.</p>
</details>

## Le trajet d'un calcul

L'UAL sait calculer, les registres savent retenir, le bus sait transporter. Voyons comment ils travaillent ensemble.

### TMP, bus 1 et ACC

Le bus ne transporte qu'un octet à la fois, alors qu'une addition en réclame deux et en produit un troisième. Deux registres encadrent donc l'UAL&nbsp;: **TMP** retient le second nombre pendant que le premier arrive, et **ACC**, l'accumulateur, retient le résultat jusqu'à ce que le bus soit libre.

Entre TMP et l'UAL se glisse une petite pièce, **bus 1**. Sur commande, elle remplace l'octet qui arrive par le nombre 1. L'UAL sait alors calculer $a+1$ sans que personne ait à lui fournir ce 1.

<div class="dyn-fig">
<div class="fig-titre">Bus 1</div>
<div class="or-bus1"></div>
<p class="dyn-cap">Sept portes ET qui effacent, et une porte OU qui impose le dernier bit.</p>
</div>

### À vous les commandes

Voici la machine sans son unité de contrôle. C'est vous qui la remplacez. À chaque battement, décidez **qui parle**, **qui écoute**, et ce que l'UAL doit calculer.

<div class="dyn-fig">
<div class="fig-titre">L'unité de contrôle, c'est vous</div>
<div class="or-manuel"></div>
<p class="dyn-cap">Choisissez une mission. Levez un fil <i>e</i>, un ou plusieurs fils <i>s</i>, puis faites battre l'horloge. L'opération de l'UAL ne compte que si ACC écoute.</p>
</div>

On remarque vite que tout calcul suit le même chemin&nbsp;: un nombre dans TMP, l'autre dans l'UAL, le résultat dans ACC, puis le rangement. Trois battements, toujours les mêmes. Une tâche aussi répétitive ne demande aucune intelligence, et un circuit peut s'en charger.

<details class="encadre anecdote">
<summary class="encadre-titre">Le goulot</summary>
<p>Programme et données passent tous par le même bus, un octet à la fois. L'UAL, si rapide qu'elle soit, passe son temps à attendre. En 1977, l'informaticien John Backus baptise ce défaut le <b>goulot de von Neumann</b>, du nom du mathématicien qui avait décrit cette architecture en 1945.</p>
<p>Il n'a fait que s'aggraver. Pendant qu'un processeur actuel attend un octet de la mémoire centrale, il aurait le temps d'exécuter des centaines d'instructions. C'est pour cela qu'il garde des copies à portée de main, dans ses mémoires caches.</p>
</details>

## L'horloge

Pour que la machine avance sans nous, il faut un métronome qui batte la mesure, et un compteur qui dise où l'on en est. La vidéo couvre cette section et la suivante.

{{< youtube-plus id="FqHE8uG7CJg" ratio="16x9" width="800px" rounded=true shadow=true >}}

### Un NON qui se mord la queue

Un NON dont la sortie revient à l'entrée ne trouve jamais le repos&nbsp;: 0 donne 1, qui donne 0, qui donne 1… Plus le fil de retour est long, plus le battement est lent. C'est l'**horloge**. Dans les vraies machines, un quartz la régularise.

<div class="dyn-fig">
<div class="fig-titre">L'anneau qui bat</div>
<div class="or-battement"></div>
<p class="dyn-cap">Le point prune est le signal qui revient par le fil. Changez le nombre de portes NON et la longueur du fil&nbsp;: tous les anneaux ne battent pas.</p>
</div>

La même boucle sert donc à deux choses. Avec un nombre **impair** d'inversions, elle ne peut jamais être d'accord avec elle-même&nbsp;: elle bat. Avec un nombre **pair**, elle se confirme&nbsp;: elle se souvient. L'horloge et la mémoire sont deux faces du même circuit.

<details class="encadre anecdote">
<summary class="encadre-titre">32&#8239;768 battements par seconde</summary>
<p>Le quartz d'une montre est un minuscule diapason, taillé pour vibrer 32&#8239;768 fois par seconde. Ce nombre n'a pas été tiré au sort&nbsp;: c'est 2<sup>15</sup>. Quinze circuits qui divisent par deux, l'un derrière l'autre, donnent exactement un battement par seconde.</p>
</details>

<details class="encadre anecdote">
<summary class="encadre-titre">La nanoseconde de Grace Hopper</summary>
<p>L'informaticienne Grace Hopper distribuait à ses auditeurs des bouts de fil de trente centimètres&nbsp;: la distance que la lumière parcourt en un milliardième de seconde. Elle voulait que chacun <i>voie</i> ce que l'on gaspille à chaque détour.</p>
<p>À trois milliards de battements par seconde, la lumière n'avance que de dix centimètres entre deux battements, et un signal dans un circuit va moins vite encore. C'est l'une des raisons pour lesquelles un processeur est petit.</p>
</details>

### Parler avant, écouter pendant

Pour une copie propre, le registre qui parle doit commencer avant que l'autre écoute, et se taire après. On fabrique une copie retardée de l'horloge, en lui faisant parcourir un long fil, et deux portes font le reste&nbsp;: le OU des deux signaux donne $e$, leur ET donne $s$.

<div class="dyn-fig">
<div class="fig-titre">Deux signaux tirés d'une horloge</div>
<div class="or-horloge"></div>
<p class="dyn-cap">Le créneau de <i>s</i> tombe toujours au milieu de celui de <i>e</i>. Entre deux étapes, le bus se vide.</p>
</div>

### Le pas-à-pas

Il faut ensuite savoir où l'on en est. Le **pas-à-pas** est une chaîne de douze bits de mémoire. Les impairs s'ouvrent quand l'horloge descend, les pairs quand elle monte. Un 1 posé à l'entrée progresse donc d'une case à chaque demi-battement, comme un bateau qui franchit des écluses, sans jamais trouver deux portes ouvertes à la suite.

<div class="dyn-fig">
<div class="fig-titre">Compter jusqu'à six</div>
<div class="or-pas"></div>
<p class="dyn-cap">Chaque porte ET cherche la frontière entre les 1 et les 0&nbsp;: un seul fil est allumé à la fois. Le septième vide la chaîne, et tout recommence.</p>
</div>

## L'unité de contrôle

Tout à l'heure, vous leviez les fils un à un. L'**unité de contrôle** fait la même chose, à partir de deux renseignements seulement&nbsp;: l'étape où l'on est, et l'instruction à exécuter.

### Six étapes, toujours les mêmes

Chaque instruction dure un tour du pas-à-pas, soit six étapes.

<div class="bloc bloc-def">
<div class="bloc-titre">Chercher, puis exécuter</div>

**Étapes 1 à 3, identiques pour toutes les instructions.** L'adresse contenue dans IAR part vers la RAM, et l'UAL en profite pour lui ajouter 1. L'octet lu s'installe dans IR. L'adresse augmentée retourne dans IAR.

**Étapes 4 à 6, propres à chaque instruction.** Le contenu d'IR décide des fils à lever.

</div>

**IAR** (*instruction address register*) est le marque-page du programme. **IR** (*instruction register*) contient l'ordre en cours. Ces deux registres se remplissent par le bus, comme les autres.

### Un octet, cinq lectures

Rien, dans la RAM, ne distingue une instruction d'un nombre, d'une lettre ou d'un morceau d'image. Un octet n'a **pas de sens par lui-même**. C'est la pièce où il arrive qui lui en donne un&nbsp;: nombre dans l'UAL, dessin sur l'écran, ordre dans IR.

<div class="dyn-fig">
<div class="fig-titre">Que veut dire cet octet&nbsp;?</div>
<div class="or-lectures"></div>
<p class="dyn-cap">Les huit mêmes bits, vus par cinq lecteurs différents. Aucun n'a plus raison que les autres.</p>
</div>

### Le code des instructions

Une instruction est un octet, et ses huit bits sont directement reliés aux portes de l'unité de contrôle. Le premier dit s'il faut calculer, les trois suivants quoi faire, les quatre derniers avec quels registres.

<div class="dyn-fig">
<div class="fig-titre">Lire un octet comme un ordre</div>
<div class="or-instruction"></div>
<p class="dyn-cap">Cliquez sur les bits&nbsp;: n'importe quel octet veut dire quelque chose. En bas, ce que feront les étapes 4, 5 et 6.</p>
</div>

<details class="encadre anecdote">
<summary class="encadre-titre">Les instructions que personne n'a écrites</summary>
<p>Dans le MOS 6502, le processeur de l'Apple II et de bien des consoles des années 1980, 151 codes sur 256 étaient documentés. Les 105 autres ne devaient pas servir. Mais comme ici, les bits de l'instruction étaient reliés directement aux portes, et les portes s'ouvraient quand même.</p>
<p>Des programmeurs curieux les ont essayés un par un. Certains codes bloquaient la machine, d'autres faisaient deux opérations à la fois. Des jeux s'en sont servis, au risque de ne plus marcher sur la version suivante. Le dernier défi de la figure en propose un, dans notre propre machine.</p>
</details>

Les suites de 0 et de 1 forment le **langage machine**. L'**assembleur** donne à chacune un nom lisible. C'est le même programme, et la traduction se fait mot à mot.

<div class="tableau-large">
<table class="tbl">
<tr><th>Assembleur</th><th>Langage machine</th><th>Effet</th></tr>
<tr><td>ADD RA, RB</td><td>1000 aabb</td><td>RA + RB, retenue comprise, rangé dans RB</td></tr>
<tr><td>SHR RA</td><td>1001 aaaa</td><td>décale RA vers la droite</td></tr>
<tr><td>SHL RA</td><td>1010 aaaa</td><td>décale RA vers la gauche</td></tr>
<tr><td>NOT RA</td><td>1011 aaaa</td><td>inverse les bits de RA</td></tr>
<tr><td>AND RA, RB</td><td>1100 aabb</td><td>RA ET RB, rangé dans RB</td></tr>
<tr><td>OR RA, RB</td><td>1101 aabb</td><td>RA OU RB, rangé dans RB</td></tr>
<tr><td>XOR RA, RB</td><td>1110 aabb</td><td>RA XOR RB, rangé dans RB</td></tr>
<tr><td>CMP RA, RB</td><td>1111 aabb</td><td>compare, et ne range que les drapeaux</td></tr>
<tr><td>LD RA, RB</td><td>0000 aabb</td><td>lit dans RB la case dont l'adresse est dans RA</td></tr>
<tr><td>ST RA, RB</td><td>0001 aabb</td><td>écrit RB dans la case dont l'adresse est dans RA</td></tr>
<tr><td>DATA RB, <i>n</i></td><td>0010 00bb, puis <i>n</i></td><td>met le nombre <i>n</i> dans RB</td></tr>
<tr><td>JMPR RB</td><td>0011 00bb</td><td>continue à l'adresse contenue dans RB</td></tr>
<tr><td>JMP <i>adresse</i></td><td>0100 0000, puis l'adresse</td><td>continue à cette adresse</td></tr>
<tr><td>JC, JA, JE, JZ…</td><td>0101 <i>caez</i>, puis l'adresse</td><td>n'y saute que si le drapeau est levé</td></tr>
<tr><td>CLF</td><td>0110 0000</td><td>baisse les quatre drapeaux</td></tr>
<tr><td>IN Data, RB ou IN Addr, RB</td><td>0111 0<i>x</i>bb</td><td>un périphérique envoie un octet dans RB</td></tr>
<tr><td>OUT Data, RB ou OUT Addr, RB</td><td>0111 1<i>x</i>bb</td><td>RB part vers un périphérique</td></tr>
</table>
</div>

Dans ce tableau, aa et bb sont les numéros des registres en binaire&nbsp;: 00 pour R0, 01 pour R1, 10 pour R2 et 11 pour R3. Quand il n'y a qu'un registre, on répète son numéro. Les deux dernières lignes servent à parler aux [périphériques](#les-périphériques)&nbsp;: $x$ vaut $1$ pour Addr et $0$ pour Data.

### Décider

Sans saut conditionnel, la machine déroulerait son programme comme un piano mécanique déroule son rouleau. Avec lui, la suite dépend du résultat d'un calcul&nbsp;: c'est le «&nbsp;si&nbsp;» de tous les langages, et la boucle avec.

Le circuit qui prend cette décision compte cinq portes. Les quatre derniers bits de l'instruction désignent les drapeaux à surveiller. Une porte ET par drapeau vérifie s'il est levé, et un OU réunit les quatre réponses.

<div class="dyn-fig">
<div class="fig-titre">Sauter ou ne pas sauter</div>
<div class="or-saut"></div>
<p class="dyn-cap">Cliquez sur les bits de l'instruction pour choisir les drapeaux surveillés. Les nombres <i>a</i> et <i>b</i> décident des drapeaux levés.</p>
</div>

<details class="encadre anecdote">
<summary class="encadre-titre">Des cartes à trous</summary>
<p>En 1804, le métier à tisser de Joseph Marie Jacquard lit son motif sur une chaîne de cartes perforées&nbsp;: un trou laisse passer un crochet, et le fil se lève. Changer de tissu, c'est changer de cartes. Le métier suit pourtant la chaîne dans l'ordre, sans jamais rien décider.</p>
<p>Dans les années 1830, Charles Babbage reprend les cartes pour sa machine analytique, et y ajoute ce qui manquait&nbsp;: selon le signe d'un résultat, la machine peut avancer ou reculer dans la chaîne. Elle ne fut jamais terminée. Le saut conditionnel, lui, était inventé.</p>
</details>

### Le câblage

Il ne reste qu'à relier l'instruction et l'étape aux fils de commande. L'essentiel tient dans une idée&nbsp;: une porte ET par couple «&nbsp;telle instruction, telle étape&nbsp;». Quand les deux sont là, elle s'allume et lève ses fils. Comme un même fil sert à plusieurs instructions, un OU rassemble toutes les demandes.

<div class="dyn-fig">
<div class="fig-titre">L'unité de contrôle, déployée</div>
<div class="or-cablage"></div>
<p class="dyn-cap">Cliquez sur une ligne&nbsp;: chaque point est une soudure. Les portes prune ont une condition de plus&nbsp;: un drapeau levé, une opération qui n'est pas CMP, ou le sens de l'échange avec un périphérique.</p>
</div>

En bas, une dernière rangée de portes donne la cadence&nbsp;: rien ne parle sans l'horloge $e$, rien n'écoute sans l'horloge $s$. Deux petits décodeurs, non dessinés, traduisent ensuite «&nbsp;reg. A&nbsp;» et «&nbsp;reg. B&nbsp;» en R0, R1, R2 ou R3, d'après les quatre derniers bits de l'instruction.

Voilà toute l'intelligence de la machine&nbsp;: une vingtaine de portes ET et une dizaine de portes OU. **Personne ne lit l'instruction.** Ses bits ouvrent des portes, et le courant fait le reste.

## Le programme

{{< youtube-plus id="Mcwb7FD3J_A" ratio="16x9" width="800px" rounded=true shadow=true >}}

### Multiplier sans savoir multiplier

Notre UAL ne sait pas multiplier. Elle sait doubler, diviser par deux et additionner, et les scribes égyptiens n'en demandaient pas plus. Le papyrus Rhind, copié vers 1550 avant notre ère, multiplie ainsi&nbsp;: on écrit les puissances de deux d'un côté, les doubles de l'autre, et on additionne les bonnes lignes.

<div class="dyn-fig">
<div class="fig-titre">La multiplication du scribe</div>
<div class="or-egypte"></div>
<p class="dyn-cap">Les lignes retenues sont celles où l'écriture en base deux du premier nombre porte un 1.</p>
</div>

C'est exactement la multiplication posée de l'école, faite en base deux&nbsp;: la table à savoir par cœur se réduit à $0\times 0=0$, $0\times 1=0$ et $1\times 1=1$. La preuve que la méthode donne toujours le bon résultat est faite sur la page [Prouver un algorithme](/info/algorithmique/prouver/#linvariant-de-boucle).

### La machine en marche

Le programme de la vidéo applique cette recette. R1 et R0 contiennent les deux nombres, R2 accumule le résultat.

<div class="encadre">
<div class="encadre-titre">La recette</div>

1. Diviser R0 par deux. Le bit qui tombe va dans le drapeau C.
2. S'il vaut 1, ajouter R1 à R2.
3. Doubler R1.
4. Recommencer, huit fois en tout.

</div>

Pour compter jusqu'à huit, R3 part de 1 et double à chaque tour. Au huitième, son 1 déborde dans la retenue, et le programme s'arrête&nbsp;: un bit qui marche vers la sortie tient lieu de compteur.

<div class="dyn-fig">
<div class="fig-titre">Un ordinateur complet</div>
<div class="or-machine"></div>
<p class="dyn-cap">Avancez d'abord étape par étape, le temps de reconnaître le refrain des étapes 1, 2 et 3. Lancez ensuite, en augmentant la vitesse. Au-delà de 255, le produit ne tient plus dans un octet.</p>
</div>

Tout y est vraiment calculé&nbsp;: à chaque étape, un registre parle, d'autres écoutent, l'UAL opère. Pour $9\times 21$, il faut 456 étapes. C'est beaucoup, mais à un milliard d'étapes par seconde, la réponse arrive en moins d'une demi-microseconde. **L'ordinateur n'est pas malin, il est rapide.**

{{%notice type="note" round="true"%}}
Dans la vidéo, les codes de SHR et de SHL sont intervertis sur les diapositives du programme. Ceux d'ici suivent la table de l'UAL&nbsp;: 001 pour SHR, 010 pour SHL.
{{%/notice%}}

Le programme «&nbsp;Fibonacci&nbsp;» montre une boucle qui s'arrête d'elle-même&nbsp;: elle calcule 1, 2, 3, 5, 8… jusqu'à ce que la retenue annonce que le terme suivant dépasse 255.

### L'atelier

À votre tour. Écrivez en assembleur, la traduction en langage machine se fait à mesure. Le bouton «&nbsp;Vérifier&nbsp;» essaie votre programme sur quarante couples de nombres, et vous rend le premier qui échoue.

<div class="dyn-fig">
<div class="fig-titre">Votre programme</div>
<div class="or-atelier"></div>
<p class="dyn-cap">Une instruction par ligne. Un mot suivi de deux-points, comme «&nbsp;tour:&nbsp;», nomme un endroit où sauter. Ce qui suit un point-virgule est un commentaire.</p>
</div>

Deux pièges attendent les débutants. ADD ajoute aussi la **retenue** du calcul précédent&nbsp;: CLF l'efface. Et il n'existe pas d'instruction pour copier un registre dans un autre&nbsp;: à vous d'en fabriquer une avec ce que vous avez.

<details class="encadre anecdote">
<summary class="encadre-titre">Le premier insecte</summary>
<p>Le 9 septembre 1947, à Harvard, le calculateur Mark II tombe en panne. On ouvre, et l'on trouve un papillon de nuit coincé dans un relais. L'insecte est collé dans le cahier de bord, avec cette mention&nbsp;: premier cas réel de <i>bug</i> trouvé.</p>
<p>La plaisanterie n'est drôle que parce que le mot existait déjà&nbsp;: les ingénieurs, Edison compris, appelaient <i>bug</i> toute panne inexpliquée. Le cahier et son papillon sont conservés dans un musée de Washington.</p>
</details>

<details class="encadre anecdote">
<summary class="encadre-titre">Le premier programme en mémoire</summary>
<p>Ranger le programme dans la même mémoire que les données paraît aller de soi. Les premiers calculateurs électroniques se programmaient pourtant en déplaçant des câbles, ce qui prenait des jours.</p>
<p>Le 21 juin 1948, à l'université de Manchester, une petite machine surnommée <i>Baby</i> exécute pour la première fois un programme enregistré dans une mémoire électronique. Il compte dix-sept instructions et cherche le plus grand diviseur de 2<sup>18</sup>, autre que lui-même, en essayant tous les candidats l'un après l'autre. La réponse, 131&#8239;072, n'a rien de surprenant. Mais il a fallu 52 minutes de calcul sans une erreur pour l'obtenir, et c'était bien ce que l'on voulait vérifier.</p>
</details>

<details class="encadre anecdote">
<summary class="encadre-titre">Et les vrais processeurs&nbsp;?</summary>
<p>Ils travaillent sur 64 bits au lieu de 8, possèdent des circuits de multiplication, gardent près d'eux des copies de la mémoire et commencent une instruction avant d'avoir fini la précédente. Ils devinent même l'issue des sauts conditionnels pour ne pas attendre.</p>
<p>Tout cela sert à aller plus vite, et n'ajoute rien à ce que la machine peut faire. Avec assez de mémoire et de patience, celle de cette page ferait tourner n'importe quel programme.</p>
</details>

## Les périphériques

Notre machine calcule, mais elle est sourde et muette. Clavier, écran, disque, imprimante, réseau&nbsp;: tout ce qui la relie au dehors s'appelle un **périphérique**. Les vidéos n'en parlent pas, le livre de Scott leur consacre plusieurs chapitres.

### Douze fils vers l'extérieur

On pourrait craindre un circuit particulier pour chaque appareil. Il n'en est rien. Le processeur ne sort que **douze fils**, les mêmes pour tous&nbsp;:

- les huit fils du bus&nbsp;;
- un fil qui dit le **sens** de l'échange, entrée ou sortie&nbsp;;
- un fil qui dit la **nature** de l'octet, adresse ou donnée&nbsp;;
- les deux horloges, $s$ et $e$.

Tous les périphériques sont branchés en parallèle sur ces douze fils, et chacun porte un numéro, son adresse. On retrouve la règle du bus&nbsp;: tout le monde entend, un seul répond. La conversation a donc deux temps. On **appelle** un appareil avec OUT Addr, puis on **échange** des octets avec lui, par IN Data ou OUT Data, jusqu'à en appeler un autre.

Entre les fils et l'appareil se trouve un petit circuit, l'**adaptateur**. Voici celui du clavier, à qui l'on donne l'adresse 15.

<div class="dyn-fig">
<div class="fig-titre">Le clavier attend qu'on l'appelle</div>
<div class="or-adaptateur"></div>
<p class="dyn-cap">En haut à gauche, une porte ET à huit entrées ne s'allume que pour l'octet 0000&#8239;1111. Le bit de mémoire retient la réponse. Appelez une autre adresse, puis essayez de lire.</p>
</div>

On reconnaît des pièces déjà vues&nbsp;: une ligne de décodeur, un bit de mémoire, une barrière. Un écran, un disque ou une carte réseau se branchent de la même façon. Le processeur ne sait rien d'eux, seulement leur numéro.

### Un clavier, un écran, trente-cinq octets

Un clavier envoie des nombres. En code ASCII, `A` est 65, `B` est 66, et l'espace est 32. Un écran, lui, est une grille de points, et sa mémoire contient un bit par point. Entre les deux, il manque un dessin pour chaque lettre&nbsp;: c'est la **police** de caractères.

Notre écran a 64 points sur 32, soit 32 cases de $8\times 8$ points. Une lettre tient donc en huit octets, un par ligne. L'écran, à l'adresse 7, suit une convention simple&nbsp;: le premier octet qu'il reçoit après l'appel est le numéro de la case, les huit suivants sont les lignes du dessin.

<div class="dyn-fig">
<div class="fig-titre">Ce que vous tapez s'affiche</div>
<div class="or-dialogue"></div>
<p class="dyn-cap">C'est la machine de cette page qui travaille, étape par étape. En surbrillance, les instructions en cours. Ralentissez pour suivre une lettre de bout en bout.</p>
</div>

La mémoire est presque pleine&nbsp;: l'espace occupe les adresses 0 à 7, les vingt-six lettres vont de 8 à 215, et le programme de 216 à 250. Il reste cinq octets.

Cette disposition ne doit rien au hasard. Les cinq derniers bits du code ASCII donnent le rang de la lettre, de 1 pour `A` à 26 pour `Z`, et 0 pour l'espace. Un masque les isole, trois décalages multiplient par huit, et **le code de la touche est devenu l'adresse de son dessin**. Pour la machine, il n'y a jamais eu de lettre.

<details class="encadre anecdote">
<summary class="encadre-titre">On est bientôt arrivés&nbsp;?</summary>
<p>Notre programme passe sa vie à demander au clavier s'il a quelque chose à dire, comme un enfant à l'arrière d'une voiture. Une touche frappée trop vite, pendant qu'il dessine, peut même en effacer une autre.</p>
<p>Les vrais ordinateurs préfèrent la sonnette. Quand une touche est frappée, un fil prévient le processeur, qui met de côté l'adresse où il en était, exécute un petit programme pour lire la touche, puis reprend son travail là où il l'avait laissé. C'est une <b>interruption</b>. Il s'en produit des centaines ou des milliers par seconde, sans que l'on s'en aperçoive.</p>
</details>

<details class="encadre anecdote">
<summary class="encadre-titre">Une mémoire plus lente, mais qui n'oublie pas</summary>
<p>Un disque se branche comme le reste. On lui envoie le numéro d'un bloc, on attend, et l'on reçoit ses octets un à un, que l'on range dans la RAM. S'ils forment un programme, il ne reste qu'à sauter à leur première adresse. «&nbsp;Ouvrir une application&nbsp;» ne veut rien dire d'autre.</p>
<p>Mais qui charge le premier programme, quand la RAM est vide à l'allumage&nbsp;? Un tout petit programme gravé dans une mémoire permanente, qui sait seulement aller chercher le suivant. Les Anglo-Saxons l'appellent <i>bootstrap</i>, d'après la languette de botte sur laquelle il faudrait tirer pour se soulever soi-même. De là vient le verbe «&nbsp;booter&nbsp;».</p>
</details>

<details class="encadre anecdote">
<summary class="encadre-titre">La cafetière la plus regardée du monde</summary>
<p>En 1991, au laboratoire d'informatique de Cambridge, la cafetière commune est à plusieurs étages de certains bureaux, et trop souvent vide à l'arrivée. Des chercheurs pointent une caméra dessus et affichent l'image sur leurs écrans.</p>
<p>En 1993, l'image est mise sur le Web tout neuf, et des millions de curieux viendront voir s'il reste du café. C'était l'une des premières webcams. Pour l'ordinateur, une caméra n'est qu'un périphérique de plus&nbsp;: une adresse, puis des octets.</p>
</details>

## En un coup d'œil

<div class="tableau-large">
<table class="tbl">
<tr><th>Pièce</th><th>Son métier</th><th>De quoi elle est faite</th></tr>
<tr><th>Registre</th><td>retenir un octet</td><td>huit bits rebouclés et une barrière</td></tr>
<tr><th>Bus</th><td>transporter un octet</td><td>huit fils partagés</td></tr>
<tr><th>Décodeur</th><td>changer un numéro en un fil</td><td>des NON et des ET</td></tr>
<tr><th>RAM</th><td>garder le programme et les données</td><td>256 registres, deux décodeurs et le MAR</td></tr>
<tr><th>UAL</th><td>calculer et comparer</td><td>sept circuits et un décodeur</td></tr>
<tr><th>Horloge</th><td>donner la cadence et compter les étapes</td><td>un NON rebouclé et douze bits en chaîne</td></tr>
<tr><th>Unité de contrôle</th><td>lever les bons fils au bon moment</td><td>une quarantaine de portes</td></tr>
<tr><th>Périphérique</th><td>relier la machine au dehors</td><td>un adaptateur, qui reconnaît son adresse</td></tr>
</table>
</div>

**Pour continuer**&nbsp;: [les portes logiques, réversibles et quantiques](/maths/fondements/boole/), [les nombres en machine](/info/algorithmique/nombres/), [ce que coûte l'oubli d'un bit](/physique/phistat/landauer/).

## Références

Scott, J. C. *But How Do It Know? The Basic Principles of Computers for Everyone* (2009).<br>
Petzold, C. *Code: The Hidden Language of Computer Hardware and Software*, Microsoft Press (1999).

<script src="/js/dynsys.js"></script>
<script src="/js/tqc/commun.js"></script>
<script src="/js/ordinateur/outils.js"></script>
<script src="/js/ordinateur/memoire.js"></script>
<script src="/js/ordinateur/ual.js"></script>
<script src="/js/ordinateur/machine.js"></script>
<script src="/js/ordinateur/commande.js"></script>
<script src="/js/ordinateur/essais.js"></script>
<script src="/js/ordinateur/atelier.js"></script>
<script src="/js/ordinateur/peripheriques.js"></script>
