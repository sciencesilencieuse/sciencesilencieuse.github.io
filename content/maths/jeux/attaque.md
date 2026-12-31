+++
title = "Attaque et défense"
date = 2021-03-06T14:20:50+01:00
weight = 1
chapter = false
csscommun = ["maths.css", "dyn.css", "tqc.css", "jeux.css"]
+++

# Attaque et défense

Un adversaire vous observe, réfléchit aussi bien que vous, et gagne exactement ce que vous perdez. Que faire&nbsp;? La réponse de John von Neumann surprend toujours&nbsp;: **le meilleur coup est parfois de tirer au sort**, à condition de bien truquer la pièce.

<p style="text-align:center;color:#475569;">Le début de cette page est très inspiré du livre <em>Chases and Escapes: The Mathematics of Pursuit and Evasion</em> de Paul Nahin.</p>

## Le problème des bombardiers

Un petit problème mathématique qui fleure bon la Guerre Froide&nbsp;:

> Deux bombardiers bleus sont en mission. L'un transporte une bombe H et l'autre des équipements pour brouiller les radars. Leur plan de vol est tel qu'un des deux bombardiers est mieux protégé par les mitrailleuses de l'autre. Pour éviter qu'un avion de chasse rouge abatte l'avion bleu transportant la bombe, que vaut-il mieux&nbsp;: le placer dans la position la mieux ou la moins bien protégée&nbsp;?

La réponse semble de prime abord évidente et pourtant...

Listons les stratégies possibles pour les Bleus et les Rouges&nbsp;:
- B1 : placer la bombe dans le bombardier le mieux protégé
- B2 : placer la bombe dans le bombardier le moins bien protégé
- R1 : attaquer le bombardier le mieux protégé
- R2 : attaquer le bombardier le moins bien protégé

<div class="jeu-tab-wrap">
<table class="jeu-tab" aria-label="Matrice de gains : B1 contre R1 80, B1 contre R2 100, B2 contre R1 100, B2 contre R2 60">
<tr><th></th><th class="r1">R1</th><th class="r2">R2</th></tr>
<tr><th class="b1">B1</th><td>80</td><td>100</td></tr>
<tr><th class="b2">B2</th><td>100</td><td>60</td></tr>
</table>
</div>

La matrice de gains ci-dessus peut s'interpréter ainsi&nbsp;: les chances de survie du bombardier le mieux protégé sont de 80&nbsp;% s'il est attaqué (et de 100&nbsp;% s'il ne l'est pas...) alors que le moins bien protégé n'a que 60&nbsp;% de chances de s'en sortir (et 100&nbsp;% si on le laisse tranquille).

<div class="bloc bloc-def">
<div class="bloc-titre">Jeu à somme nulle</div>

Un **jeu à somme nulle** à deux joueurs est décrit par une **matrice de gains** $A = (a_{ij})$&nbsp;: quand Bleu joue la stratégie $i$ et Rouge la stratégie $j$, Rouge verse $a_{ij}$ à Bleu. Les gains d'un joueur sont les pertes de l'autre. Bleu cherche à rendre ce gain le plus grand possible, Rouge le plus petit.

</div>

On a imaginé ainsi un «&nbsp;**jeu**&nbsp;» **à somme nulle**. Dans la nomenclature de la théorie des jeux, il s'agit d'un jeu **injuste** puisque toutes les entrées sont positives $\Rightarrow$ bleu repart forcément «&nbsp;gagnant&nbsp;» (même si ça n'a pas vraiment de sens ici).

## Stratégies pures et point col

La stratégie optimale pour deux joueurs rationnels va consister à minimiser le «&nbsp;score&nbsp;» maximum que l'autre joueur peut faire en suivant ainsi un principe du moindre mal. En effet, chaque joueur sait que l'autre va chercher à maximiser ses gains et va donc s'évertuer à rendre cette maximisation la plus faible possible.

Si une stratégie unique permet d'arriver à cette fin, sans que le joueur soit jamais motivé à changer de stratégie lors d'un prochain tour, on dit qu'il joue une **stratégie pure**. C'est le cas dans l'exemple suivant&nbsp;:

<div class="jeu-tab-wrap">
<table class="jeu-tab" aria-label="Matrice de gains : B1 contre R1 6, B1 contre R2 5, B2 contre R1 3, B2 contre R2 4">
<tr><th></th><th class="r1">R1</th><th class="r2">R2</th></tr>
<tr><th class="b1">B1</th><td>6</td><td class="jeu-res">5</td></tr>
<tr><th class="b2">B2</th><td>3</td><td>4</td></tr>
</table>
</div>

Bleu est incité à choisir la stratégie B1 pour maximiser ses gains minimums réalisables&nbsp;: dans le pire des cas, il recevra 5 alors qu'avec la stratégie B2, il recevrait au pire 3...<br>
Si Rouge joue sa première stratégie, il perd au pire 6 alors qu'avec la seconde, il perd au pire 5. Donc Rouge va jouer la seconde stratégie.

En résumé, Bleu choisit la ligne contenant le plus grand des gains minimums et Rouge choisit la colonne contenant le plus petit gain maximum possible.

<div class="bloc bloc-def">
<div class="bloc-titre">Valeurs inférieure et supérieure</div>

Pour une matrice de gains $A = (a_{ij})$, la **valeur inférieure** (ou maximin) est le plus grand des gains minimaux des lignes, la **valeur supérieure** (ou minimax) est le plus petit des gains maximaux des colonnes&nbsp;:
$$\underline{V} = \max_i \min_j a_{ij}, \qquad \overline{V} = \min_j \max_i a_{ij}.$$
On a toujours $\underline{V} \le \overline{V}$.

</div>

L'inégalité est claire&nbsp;: pour tous $i$ et $j$, $\min_{j'} a_{ij'} \le a_{ij} \le \max_{i'} a_{i'j}$, donc le plus grand des termes de gauche reste inférieur au plus petit des termes de droite.

<div class="bloc bloc-def">
<div class="bloc-titre">Point col</div>

Le jeu est **stable** quand $\underline{V} = \overline{V}$. Il possède alors un **point col** (ou point-selle) $(i^{\ast}, j^{\ast})$&nbsp;: le gain $a_{i^{\ast}j^{\ast}}$ est à la fois le plus petit de sa ligne et le plus grand de sa colonne. Aucun joueur n'est incité à changer de stratégie, et la valeur commune $V = a_{i^{\ast}j^{\ast}}$ est la **valeur du jeu**.

</div>

Le résultat de la partie est ici un gain de 5 pour Bleu, à l'intersection de la ligne B1 et de la colonne R2. C'est un point col (ou point-selle, en référence à une selle de cheval)&nbsp;: on a en effet un minimum local dans une direction et un maximum local dans l'autre.

La surface $z = x^2 - y^2$ est l'exemple type. L'origine y est un point col&nbsp;: la ligne bleue (qui suit $x$) y passe par un minimum, la ligne rouge (qui suit $y$) y passe par un maximum.

<div class="anim" data-anim="selle1"></div>

<div class="encadre anecdote">
<div class="encadre-titre">Un point col dans la mer de Bismarck</div>

Mars 1943. Un convoi japonais doit rejoindre la Nouvelle-Guinée, par le nord ou par le sud de la Nouvelle-Bretagne. Le général américain Kenney doit choisir où envoyer ses avions de reconnaissance. Au nord, le temps est mauvais. On compte les jours de bombardement possibles&nbsp;:

<div class="jeu-tab-wrap">
<table class="jeu-tab petit" aria-label="Jours de bombardement : avions au nord, 2 et 2 ; avions au sud, 1 et 3">
<tr><th></th><th class="r1">convoi au nord</th><th class="r2">convoi au sud</th></tr>
<tr><th class="b1">avions au nord</th><td class="jeu-res">2</td><td>2</td></tr>
<tr><th class="b2">avions au sud</th><td>1</td><td>3</td></tr>
</table>
</div>

Le nord est un point col, et c'est ce que les deux camps ont choisi. Le convoi fut presque entièrement détruit. Le commandement japonais n'avait pourtant pas commis d'erreur&nbsp;: **bien jouer ne protège pas d'un mauvais jeu.** Le colonel Haywood a tiré cet exemple des archives en 1954.

</div>

## Quand il n'y a pas de point col&nbsp;: les stratégies mixtes

Changeons de matrice de gain&nbsp;:

<div class="jeu-tab-wrap">
<table class="jeu-tab" aria-label="Matrice de gains : B1 contre R1 3, B1 contre R2 6, B2 contre R1 5, B2 contre R2 4">
<tr><th></th><th class="r1">R1</th><th class="r2">R2</th></tr>
<tr><th class="b1">B1</th><td>3</td><td>6</td></tr>
<tr><th class="b2">B2</th><td>5</td><td>4</td></tr>
</table>
</div>

Pour maximiser le gain minimal, Bleu choisit la stratégie B2 ($4>3$) alors que pour minimiser le gain maximal pour Bleu, Rouge choisit la stratégie R1 ($5<6$). On remarque que le plus grand gain minimal sur une rangée ($4$) est maintenant différent du plus petit gain maximal sur une colonne ($5$). La conséquence est que maintenant, chacun des deux joueurs est incité à changer sa stratégie. Si Rouge passe de la stratégie R1 à R2 par exemple, il réduit le gain de Bleu de $5$ à $4$ (en imaginant que Bleu ait bien choisi la stratégie B2). Mais alors, Bleu est tenté de passer de la stratégie B2 à B1 pour passer d'un gain de $4$ à un gain de $6$. Et ainsi de suite...

Jouer une stratégie pure n'est donc optimal pour aucun des joueurs. Le mieux qu'ils puissent faire est de jouer une **stratégie mixte** composée d'un mélange aléatoire (pour que l'autre joueur ne puisse pas anticiper) des stratégies 1 et 2.

<div class="bloc bloc-def">
<div class="bloc-titre">Stratégie mixte</div>

Une **stratégie mixte** de Bleu est un choix aléatoire entre ses stratégies pures, avec des probabilités fixées&nbsp;: B1 avec la probabilité $p$ et B2 avec la probabilité $1 - p$. De même, Rouge joue R1 avec la probabilité $q$ et R2 avec la probabilité $1 - q$. Pour la matrice $\begin{pmatrix} a & b \\\\ c & d \end{pmatrix}$, le gain espéré de Bleu est
$$V(p, q) = p q a + p(1-q) b + (1-p) q c + (1-p)(1-q) d.$$

</div>

<div class="bloc bloc-theo">
<div class="bloc-titre">Minimax (von Neumann, 1928)</div>

Pour tout jeu à somme nulle fini à deux joueurs, il existe des stratégies mixtes optimales pour les deux joueurs, telles que Bleu, en choisissant $p^{\ast}$, s'assure un gain espéré au moins égal à un nombre $V$, et Rouge, en choisissant $q^{\ast}$, s'assure de ne pas perdre plus de $V$&nbsp;:
$$\max_p \min_q V(p, q) = \min_q \max_p V(p, q) = V.$$

</div>

Ce fut l'un des tours de force de John von Neumann de démontrer en 1928 qu'il existe pour tout jeu à deux opposants à somme nulle une stratégie mixte optimale pour les deux joueurs telle qu'ils puissent espérer le même gain moyen $V$, $V$ étant le meilleur possible. C'est le **théorème du minimax**.

Débusquons cette stratégie optimale pour le dernier exemple. On va supposer que Bleu joue la stratégie B1 avec une probabilité $p$ et B2 avec donc une probabilité $1-p$. Et Rouge joue R1 avec la probabilité $q$ et R2 avec la probabilité $1-q$.

Si Bleu joue B1, il gagne $3q + 6(1-q)$. Et s'il joue B2, il gagne $5q+4(1-q)$. L'espérance de gain de Bleu est donc $V(p,q)=p[3q+6(1-q)]+(1-p)[5q+4(1-q)]=4+2p+q-4pq$.

Du point de vue de Rouge, on obtient une espérance de gain valant $q[3p+5(1-p)]+(1-q)[6p+4(1-p)]=4+2p+q-4pq$. On obtient donc à nouveau $V(p,q)$.

Tracer $V(p,q)$ fait apparaître une selle de cheval. La stratégie optimale pour Bleu et Rouge va donc consister à placer leurs stratégies sur le point col&nbsp;; le point minimax.

<div class="anim" data-anim="selle2"></div>

Bleu veut choisir $p$ tel que $\displaystyle \frac{\partial V}{\partial q} = 0$. Cela donne $1-4p=0$ et donc $p=1/4$. La distribution de probabilité optimale pour Bleu est donc $\left(\frac{1}{4}\ ; \frac{3}{4}\right)$.

Rouge veut choisir $q$ tel que $\displaystyle \frac{\partial V}{\partial p} = 0$. Cela donne $2-4q=0$ et donc $q=1/2$. La distribution de probabilité optimale pour Rouge est donc $\left(\frac{1}{2}\ ; \frac{1}{2}\right)$.

Le gain pour les deux au point minimax est alors $V(p=1/4,q=1/2) = 4,5$.

<div class="bloc bloc-prop">
<div class="bloc-titre">Stratégies optimales d'un jeu 2 × 2 sans point col</div>

Pour la matrice de gains $\begin{pmatrix} a & b \\\\ c & d \end{pmatrix}$ sans point col, avec $\Delta = a - b - c + d \neq 0$, les stratégies mixtes optimales et la valeur du jeu sont
$$p^{\ast} = \frac{d - c}{\Delta}, \qquad q^{\ast} = \frac{d - b}{\Delta}, \qquad V = \frac{ad - bc}{\Delta}.$$

</div>

On les obtient en annulant les dérivées partielles de $V(p, q)$&nbsp;: $\frac{\partial V}{\partial q} = p(a - b) + (1 - p)(c - d) = 0$ donne $p^{\ast}$, et $\frac{\partial V}{\partial p} = q(a - c) + (1 - q)(b - d) = 0$ donne $q^{\ast}$. Pour la matrice précédente ($a = 3$, $b = 6$, $c = 5$, $d = 4$), $\Delta = -4$, donc $p^{\ast} = \frac{4 - 5}{-4} = \frac{1}{4}$, $q^{\ast} = \frac{4 - 6}{-4} = \frac{1}{2}$ et $V = \frac{12 - 30}{-4} = 4{,}5$.

<details class="encadre">
<summary class="encadre-titre">L'optimum rend l'adversaire indifférent</summary>
<p>Dans la figure précédente, la ligne bleue suit le gain de Bleu quand il fait varier $p$ alors que Rouge joue sa stratégie optimale $q^{\ast} = \frac{1}{2}$. La ligne est horizontale&nbsp;: quelle que soit la valeur de $p$, Bleu gagne $4{,}5$. De même, la ligne rouge est horizontale. À l'équilibre, chaque joueur choisit ses probabilités pour que <b>l'autre ne puisse tirer aucun avantage de sa propre stratégie</b>. C'est pourquoi une stratégie mixte optimale ne se déduit pas des gains du joueur lui-même, mais de ceux de son adversaire. Dans la surface, cela se lit par une pente nulle dans les deux directions au point col.</p>
</details>

## Retour aux bombardiers

Revenons maintenant à notre problème de guerre froide.

<div class="jeu-tab-wrap">
<table class="jeu-tab" aria-label="Matrice de gains : B1 contre R1 80, B1 contre R2 100, B2 contre R1 100, B2 contre R2 60">
<tr><th></th><th class="r1">R1</th><th class="r2">R2</th></tr>
<tr><th class="b1">B1</th><td>80</td><td>100</td></tr>
<tr><th class="b2">B2</th><td>100</td><td>60</td></tr>
</table>
</div>

Avant de calculer, dessinons. Bleu choisit la part du temps où il joue B1. Pour chaque choix, Rouge a deux réponses, donc il y a deux droites. Un Rouge malin prend toujours la plus basse. Ce qui reste à Bleu est la ligne brisée épaisse&nbsp;: un toit, et Bleu veut monter sur le faîte.

<div class="dyn-fig">
<div class="fig-titre">Monter sur le toit</div>
<div class="je-droites"></div>
<p class="dyn-cap">Glissez le point bleu. Tout le reste de la page tient dans ce dessin&nbsp;: au sommet, les deux réponses de Rouge se valent, et il n'a plus rien à deviner.</p>
</div>

Passons au calcul. Il n'y a clairement pas de point col pour des stratégies pures puisque le plus grand minimum pour les lignes est $80$ alors que le plus petit maximum pour les colonnes est $100$. Il faut donc jouer des stratégies mixtes.

Supposons, comme dans l'exemple précédent, que la stratégie mixte de Bleu soit $(p\ ; 1-p)$ et que celle de Rouge soit $(q\ ; 1-q)$.

- Pour Bleu : $V(p,q)= p[80q+100(1-q)]+(1-p)[100q+60(1-q)]$
- Pour Rouge : $V(p,q)=q[80p+100(1-p)]+(1-q)[100p+60(1-p)]$

Dans les deux cas, $V(p,q)=60+40p+40q-60pq$. On obtient bien à nouveau une selle de cheval. Cherchons son point col.

<div class="anim" data-anim="selle3"></div>

Le point minimax est tel que $\displaystyle \frac{\partial V}{\partial p} = \frac{\partial V}{\partial q}  = 0$. Cela donne $40-60q=0$ et $40-60p=0$, d'où $p=q=2/3$. Les stratégies mixtes optimales pour Bleu et Rouge ont la même distribution de probabilités&nbsp;: $\left(\frac{2}{3}\ ; \frac{1}{3}\right)$.

Contrairement à l'intuition, Bleu doit donc placer la bombe dans l'avion le moins protégé dans 1/3 des cas. Et toujours dans 1/3 des cas, Rouge doit attaquer ce bombardier (le moins protégé).

La valeur du gain au point minimax vaut $\displaystyle V\left(\frac{2}{3},\frac{2}{3}\right)=60+40\left(\frac{2}{3}\right)+40\left(\frac{2}{3}\right)-60\left(\frac{2}{3}\right)\left(\frac{2}{3}\right)=\frac{260}{3}\approx 86,7$. Le porteur de la bombe va donc survivre avec une probabilité de $86,7$&nbsp;% qui est supérieure aux $80$&nbsp;% correspondant à la stratégie évidente, mais finalement naïve, de toujours placer la bombe dans le bombardier le mieux protégé.

Et que se passe-t-il si Bleu applique la stratégie mais pas Rouge&nbsp;?<br>
On a alors $\displaystyle V\left(\frac{2}{3},q\right) = 60+40\left(\frac{2}{3}\right)+40q-60\left(\frac{2}{3}\right)q=\frac{260}{3}+40q-40q=\frac{260}{3}$. Le résultat est indépendant de $q$&nbsp;! Quelle que soit la stratégie de Rouge, le gain est assuré par Bleu. Et à l'inverse, si Rouge applique la stratégie mais pas Bleu, on obtient à nouveau le même résultat, indépendant de $p$.

## Le hasard est une arme

Un tireur de penalty et un gardien jouent exactement à ce jeu. Tirer toujours de son meilleur côté&nbsp;? Le gardien y sera. Il faut mélanger, et surtout mélanger **sans régularité**. Or c'est très difficile&nbsp;: l'être humain est un piètre générateur de hasard.

Essayez. La machine choisit son côté *avant* votre tir. Elle ne triche pas&nbsp;: elle se contente de chercher des habitudes dans vos tirs passés.

<div class="dyn-fig">
<div class="fig-titre">Êtes-vous imprévisible&nbsp;?</div>
<div class="je-tir"></div>
<p class="dyn-cap">Tirez une cinquantaine de fois, vite, en essayant de tromper le gardien. Puis laissez une pièce tirer à votre place&nbsp;: la courbe revient vers la moitié.</p>
</div>

La plupart des gens alternent trop. Ils évitent les longues séries, qui leur semblent peu naturelles, et la machine s'en aperçoit. Face à une pièce, elle ne peut rien. **Le hasard n'est pas ici un renoncement&nbsp;: c'est le seul plan que l'adversaire ne peut pas lire.**

<div class="encadre anecdote">
<div class="encadre-titre">Les machines à lire dans les pensées</div>

Au début des années 1950, aux laboratoires Bell, David Hagelbarger construit une machine qui joue à pile ou face contre ses collègues, et gagne. Claude Shannon, le père de la théorie de l'information, en fabrique une version plus simple, avec une toute petite mémoire. On finit par les brancher l'une contre l'autre, avec une troisième machine pour arbitre. C'est la plus simple qui l'emporte, à 55 contre 45 environ.

</div>

<div class="encadre anecdote">
<div class="encadre-titre">Les footballeurs sont de bons mathématiciens</div>

L'économiste Ignacio Palacios-Huerta a étudié plus de 1400 penalties tirés par des professionnels. Voici le pourcentage de buts, selon que chacun choisit le côté fort du tireur ou l'autre&nbsp;:

<div class="jeu-tab-wrap">
<table class="jeu-tab petit" aria-label="Pourcentage de buts : tir côté fort 70 si le gardien y va, 93 sinon ; tir côté faible 95 si le gardien va du côté fort, 58 sinon">
<tr><th></th><th class="r1">gardien côté fort</th><th class="r2">gardien côté faible</th></tr>
<tr><th class="b1">tir côté fort</th><td>70</td><td>93</td></tr>
<tr><th class="b2">tir côté faible</th><td>95</td><td>58</td></tr>
</table>
</div>

La théorie conseille au tireur de viser son côté fort 61&nbsp;% du temps. Les joueurs le font 60&nbsp;% du temps. Pour les gardiens, 58&nbsp;% conseillés, 58&nbsp;% observés. Aucun n'a fait le calcul&nbsp;: des années d'entraînement y mènent tout seuls. Ce sera aussi [l'idée de l'évolution](../evolution/).

</div>

## Progresser d'un côté pour jouer de l'autre

Voici plus étrange. Remontez à la figure du toit et entrez les nombres des penalties&nbsp;: 70, 93, 95 et 58. Le sommet est à 62&nbsp;% (les nombres sont arrondis). Le tireur s'entraîne ensuite dur de son côté fort, et ne rate plus jamais quand le gardien part à l'opposé&nbsp;: portez 93 à 100. Le sommet glisse à 55&nbsp;%.

**Il est devenu meilleur de son côté fort, et il doit l'utiliser moins souvent.** Le gardien, qui le sait, surveille davantage ce côté. Le progrès se récolte donc de l'autre&nbsp;! Un joueur de tennis qui améliore son revers se sert de même davantage de son coup droit&nbsp;: l'adversaire n'ose plus viser le revers.

## L'art du bluff

Au poker, vous misez. Votre adversaire hésite&nbsp;: avez-vous de bonnes cartes&nbsp;? Simplifions. Une fois sur deux, vos cartes sont les meilleures, et vous misez. Sinon, elles ne valent rien&nbsp;: vous pouvez abandonner, ou bluffer.

<div class="dyn-fig">
<div class="fig-titre">Ni saint ni menteur</div>
<div class="je-droites" data-mode="bluff"></div>
<p class="dyn-cap">À gauche, on ne bluffe jamais&nbsp;; à droite, toujours. Les deux rapportent autant, et peu. Augmentez la mise&nbsp;: il faut alors bluffer davantage.</p>
</div>

Qui ne bluffe jamais ne gagne rien avec ses bonnes cartes, car tout le monde se couche. Qui bluffe toujours est suivi à chaque fois. Au sommet, avec une mise égale au pot, on bluffe avec la moitié des mauvaises cartes. Le bluff ne sert pas tant à voler des pots qu'à **se faire payer quand on dit la vérité**.

<div class="encadre anecdote">
<div class="encadre-titre">Le poker de von Neumann</div>

Von Neumann aimait le poker, sans y être très fort. C'est en pensant à ce jeu, et non aux échecs, qu'il a construit sa théorie. Il l'expliquait ainsi au mathématicien Jacob Bronowski, dans un taxi londonien&nbsp;: aux échecs, il existe un bon coup, qu'il suffirait de calculer. La vraie vie n'est pas ainsi. Elle est faite de bluff, de petites ruses, et de questions sur ce que l'autre croit que l'on va faire.

</div>

## Un laboratoire&nbsp;: essayez avec vos matrices

Saisissez les quatre gains de Bleu. La page repère le point col s'il existe, sinon calcule les stratégies mixtes optimales, et trace la surface $V(p, q)$ avec son point minimax. Les valeurs de départ sont celles du problème de la guerre froide.

<div class="anim" data-anim="labo-jeu"></div>

<details class="encadre">
<summary class="encadre-titre">Pierre-papier-ciseaux, et au-delà de deux stratégies</summary>
<p>Le théorème du minimax vaut pour un nombre quelconque de stratégies. Pour pierre-papier-ciseaux, avec les gains $+1$ pour une victoire, $-1$ pour une défaite et $0$ pour un match nul, la matrice est
$$\begin{pmatrix} 0 & -1 & 1 \\ 1 & 0 & -1 \\ -1 & 1 & 0 \end{pmatrix}.$$
Il n'y a pas de point col (les gains minimaux des lignes valent $-1$, les gains maximaux des colonnes valent $+1$). La stratégie mixte optimale est de jouer les trois coups avec la probabilité $\frac{1}{3}$, et la valeur du jeu est $0$&nbsp;: personne ne peut exploiter un joueur qui tire au hasard, et un joueur qui privilégie un coup peut être exploité par l'autre. Pour un nombre quelconque de stratégies, on trouve les stratégies optimales par la <b>programmation linéaire</b>. George Dantzig, l'inventeur de l'algorithme du simplexe, a raconté que John von Neumann lui avait expliqué en 1947 l'équivalence entre les jeux à somme nulle et la programmation linéaire.</p>
</details>

<details class="encadre">
<summary class="encadre-titre">Des jeux à somme nulle à l'équilibre de Nash</summary>
<p>Les jeux à somme nulle sont un cas particulier. Dans la plupart des situations réelles, ce que l'un gagne n'est pas ce que l'autre perd (commerce, coopération, dilemme du prisonnier)&nbsp;: c'est le sujet de <a href="../equilibres/">la page suivante</a>. John von Neumann et Oskar Morgenstern ont fondé la théorie des jeux en 1944 avec <i>Theory of Games and Economic Behavior</i>. En 1950, John Nash a généralisé la notion de stratégie optimale à un nombre quelconque de joueurs et à des gains quelconques&nbsp;: un <b>équilibre de Nash</b> est un ensemble de stratégies (éventuellement mixtes) où aucun joueur n'a intérêt à changer de stratégie seul. Pour un jeu à somme nulle à deux joueurs, c'est exactement le couple de stratégies du théorème du minimax, c'est-à-dire le point col de la surface $V(p, q)$.</p>
</details>

## À retenir

1. Quand ce que l'un gagne, l'autre le perd, chacun se prépare au pire&nbsp;: c'est le principe du minimax.
2. S'il y a un point col, une stratégie pure suffit, même si l'adversaire la connaît.
3. Sinon, il faut tirer au sort, avec des probabilités qui rendent l'adversaire indifférent.
4. Ces probabilités dépendent des gains de l'adversaire autant que des vôtres. D'où des surprises&nbsp;: un coup que l'on améliore peut servir moins souvent.

<details class="exercice">
<summary class="exercice-titre">Trois exercices</summary>
<p><b>1.</b> Résoudre le jeu de matrice de gains $\begin{pmatrix} 2 & 5 \\ 4 & 3 \end{pmatrix}$ (point col éventuel, sinon stratégies mixtes optimales et valeur).</p>
<details class="solution">
<summary>Solution</summary>
<p>Les gains minimaux des lignes sont $2$ et $3$ (maximin $3$), les gains maximaux des colonnes sont $4$ et $5$ (minimax $4$). Comme $3 < 4$, il n'y a pas de point col. Avec $\Delta = 2 - 5 - 4 + 3 = -4$&nbsp;: $p^{\ast} = \frac{3 - 4}{-4} = \frac{1}{4}$, $q^{\ast} = \frac{3 - 5}{-4} = \frac{1}{2}$ et $V = \frac{6 - 20}{-4} = 3{,}5$.</p>
</details>
<p><b>2.</b> À «&nbsp;pile ou face&nbsp;», Bleu gagne $1$ si les deux joueurs montrent le même côté et perd $1$ sinon. Quelle est la stratégie optimale&nbsp;? Quelle est la valeur du jeu&nbsp;?</p>
<details class="solution">
<summary>Solution</summary>
<p>La matrice est $\begin{pmatrix} 1 & -1 \\ -1 & 1 \end{pmatrix}$, sans point col (maximin $-1$, minimax $1$). $\Delta = 4$, donc $p^{\ast} = \frac{1 - (-1)}{4} = \frac{1}{2}$, $q^{\ast} = \frac{1}{2}$ et $V = \frac{1 - 1}{4} = 0$. Chaque joueur doit jouer pile ou face au hasard, et le jeu est équitable.</p>
</details>
<p><b>3.</b> Montrer que $\underline{V} \le \overline{V}$ pour toute matrice de gains.</p>
<details class="solution">
<summary>Solution</summary>
<p>Soit $i_0$ une ligne qui réalise $\underline{V}$, c'est-à-dire telle que $\min_j a_{i_0 j} = \underline{V}$, et $j_0$ une colonne qui réalise $\overline{V}$, c'est-à-dire telle que $\max_i a_{i j_0} = \overline{V}$. Alors $\underline{V} \le a_{i_0 j_0}$ (c'est le minimum de sa ligne) et $a_{i_0 j_0} \le \overline{V}$ (c'est un élément de la colonne dont le maximum vaut $\overline{V}$), donc $\underline{V} \le \overline{V}$.</p>
</details>
</details>

<div class="tqc-nav"><a class="tqc-som" href="../">Théorie des jeux</a><a href="../equilibres/">Équilibres et dilemmes →</a></div>

{{< script "js/dynsys.js" >}}
{{< script "js/tqc/commun.js" >}}
{{< script "js/jeux/outils.js" >}}
{{< script "js/jeux/attaque.js" >}}
{{< script "js/selles3d.js" "module" >}}
