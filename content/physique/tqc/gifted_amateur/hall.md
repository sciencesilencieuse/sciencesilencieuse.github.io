+++
title = "TQC-23 : l'effet Hall fractionnaire"
date = 2026-12-23T10:00:00+01:00
weight = 24
hidden = true
csscommun = ["maths.css", "dyn.css", "dyn-libre.css", "tqc.css"]
+++

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../monopoles/">‹ Partie 22</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../majorana/">Partie 24 ›</a>
</nav>

# Un tiers d'électron

<p class="tqc-source">Partie 23 des notes de lecture de <i>Quantum Field Theory for the Gifted Amateur</i>, de Thomas Lancaster et Stephen Blundell.</p>

On n'a jamais cassé un électron. On l'a lancé contre tout ce que l'on a pu trouver, avec une énergie des centaines de milliers de fois plus grande que sa masse. Il en est toujours ressorti entier, avec sa charge $e$, la même jusqu'au dernier chiffre.

Prenez maintenant un sandwich de deux semi-conducteurs, de la taille d'un ongle. Refroidissez-le près du zéro absolu, et placez-le dans un aimant très puissant. Faites-y passer un courant et écoutez-le arriver, grain par grain. Les grains portent **un tiers** de la charge de l'électron.

Aucun électron n'a été cassé. Ils sont tous là, entiers, et on peut les recompter. Pourtant ce tiers n'est pas une moyenne ni une façon de parler&nbsp;: c'est ce que l'on trouve quand on demande au liquide de quoi il est fait. Ce chapitre raconte comment une foule d'objets indivisibles peut avoir des habitants plus petits qu'eux.

Le chemin&nbsp;:

1. une résistance qui monte **en escalier**, et un argument qui transforme une résistance en compteur de charges&nbsp;;
2. un état que personne n'attendait, et la **danse** qui l'explique&nbsp;;
3. le **tiers**&nbsp;: trois façons de le voir, dont une avec des chaises&nbsp;;
4. des particules qui se souviennent d'avoir **tourné** l'une autour de l'autre&nbsp;;
5. ce que cela suggère à propos de nos propres particules élémentaires.

## Un escalier dans un aimant

### L'expérience de monsieur Hall

En 1879, Edwin Hall, étudiant à Baltimore, fait passer un courant dans une feuille d'or très fine et approche un aimant. Une tension apparaît **en travers** de la feuille.

L'explication tient en deux lignes. Les électrons avancent à la vitesse $v$. Le champ magnétique $B$ les pousse de côté. Ils s'accumulent sur un bord, jusqu'à ce que le champ électrique de cette accumulation compense la poussée&nbsp;: $E=vB$. Pour une bande de largeur $W$, la tension en travers est $V=vBW$. Et le courant est le nombre d'électrons par unité de surface $n$, multiplié par leur charge, leur vitesse et la largeur&nbsp;: $I=nevW$. Divisons&nbsp;:

<div class="bloc bloc-prop">
<div class="bloc-titre">résistance de Hall</div>

<p>$$R_H=\frac VI=\frac{B}{ne}$$</p>

</div>

La vitesse et la largeur ont disparu. Il reste une droite&nbsp;: deux fois plus de champ, deux fois plus de résistance. C'est ainsi que l'on compte les électrons d'un matériau.

### Un escalier

Cent ans plus tard, on sait enfermer des électrons dans une couche si mince que leur mouvement en épaisseur est gelé. Ils vivent en Flatland. On refroidit, on augmente le champ, et la droite devient un **escalier**. Sur chaque marche, la résistance ne dépend plus du champ, ni de la forme de l'échantillon, ni de ses impuretés. Elle vaut

<p>$$R_H=\frac1\nu\,\frac h{e^2},\qquad \nu=1,\,2,\,3\ldots$$</p>

avec $h/e^2=25\\,812{,}807$&nbsp;ohms. Un entier, avec neuf chiffres de précision, dans un morceau de cristal sale. Vous connaissez maintenant ce signe&nbsp;: quand la nature donne un entier que rien ne peut abîmer, c'est que quelque chose **compte des tours**.

<div class="encadre anecdote">
<div class="encadre-titre">Deux heures du matin</div>

Klaus von Klitzing connaît l'heure de sa découverte&nbsp;: la nuit du 4 au 5&nbsp;février 1980, vers deux heures du matin, au laboratoire des champs magnétiques intenses de Grenoble. Il voit une marche plate, calcule sa hauteur sur un coin de carnet, et ne trouve que $h$ et $e$. Rien sur le silicium. Dix ans plus tard, tous les laboratoires du monde étalonnaient leurs résistances de cette façon.

</div>

### Des sièges de la taille d'un quantum de flux

Pour comprendre l'escalier, il faut savoir comment un électron occupe la place dans un champ magnétique.

Sans mécanique quantique, il tourne en rond. Toujours à la même fréquence, quelle que soit la taille du cercle&nbsp;: c'est un ressort, et nous savons ce que cela donne. Des échelons égaux, comme à la [partie&nbsp;1](../tqc1/). On les appelle **niveaux de Landau**. Dans un champ intense, l'écart entre deux échelons est énorme, et la température ne peut rien y faire.

Mais combien d'électrons tiennent sur le même échelon&nbsp;? Une onde qui s'enroule en anneau de rayon $r$ doit se raccorder, donc faire un nombre entier $m$ de tours de flèche. Elle aurait alors l'impulsion $\hbar m/r$. Mais le champ de jauge en retire $eBr/2$, comme dans un supraconducteur. L'anneau s'installe là où les deux se compensent&nbsp;:

<p>$$\frac{\hbar m}r=\frac{eBr}2\qquad\Longleftrightarrow\qquad \pi r^2B = m\,\frac he$$</p>

<div class="bloc bloc-theo">
<div class="bloc-titre">la taille d'un siège</div>

L'anneau numéro $m$ entoure exactement $m$ quanta de flux $h/e$. D'un anneau au suivant, il y a toujours la même surface. **Dans un niveau de Landau, il y a un siège par quantum de flux.**

</div>

Le quantum $h/e$ est celui du pôle de Dirac de la [partie&nbsp;22](../monopoles/), et pour la même raison&nbsp;: une flèche doit retomber sur elle-même.

Appelons **remplissage** le nombre d'électrons par quantum de flux&nbsp;: $\nu=n\\,h/(eB)$. Il dit combien de rangées de sièges sont pleines. Remplaçons $n$ dans la formule de Hall&nbsp;: on trouve $R\_H=\frac1\nu\frac h{e^2}$. Quand le remplissage est entier, la résistance de Hall ne contient plus que des constantes de la nature.

<div class="dyn-fig">
<div class="fig-titre">Remplir des rangées</div>
<div class="tq-hall"></div>
<p class="dyn-cap">À gauche, douze électrons et leurs sièges. Il y a un siège par quantum de flux&nbsp;: plus le champ est fort, plus les rangées sont longues. À droite, la résistance de Hall. En pointillés, la droite de 1879. La largeur des marches est dessinée à la main.</p>
</div>

### Une résistance qui compte des charges

Reste le plus étonnant. Pourquoi la marche est-elle **plate**&nbsp;? Et pourquoi la valeur est-elle exacte alors que l'échantillon est sale&nbsp;? Robert Laughlin a trouvé en 1981 un argument qui ne parle ni de sièges, ni de saleté. Il va nous servir deux fois, alors prenons notre temps.

Donnons à l'échantillon la forme d'une rondelle, avec un trou au milieu. Dans le trou, plaçons un solénoïde très fin. Augmentons doucement son flux, de zéro à un quantum $h/e$.

Pendant que le flux augmente, il crée une tension le long de tout cercle autour du trou&nbsp;: c'est l'induction, $V={\mathrm{d}}\Phi/{\mathrm{d}} t$. Or, dans l'effet Hall, une tension dans un sens fait passer un courant dans l'autre. De la charge se déplace donc du bord intérieur vers le bord extérieur, avec un courant $I=V/R\_H$. En tout, il est passé

<p>$$Q=\int I\,{\mathrm{d}} t=\frac1{R_H}\int{\mathrm{d}}\Phi = \frac1{R_H}\,\frac he$$</p>

Et maintenant, regardons l'état final. Il y a un quantum de flux dans le trou. Un électron qui en fait le tour voit sa flèche tourner d'un tour complet (c'est l'effet Aharonov–Bohm, [partie&nbsp;10](../tqc10/)). Autant dire qu'il ne voit rien. **Un quantum entier de flux est invisible.** L'intérieur de la rondelle est donc exactement comme au départ. Si quelque chose a changé, c'est que des électrons sont passés d'un bord à l'autre. Et si les électrons sont entiers, il en est passé un nombre entier&nbsp;: $Q=\nu e$. Donc $R\_H=\frac1\nu\frac h{e^2}$.

<div class="bloc bloc-theo">
<div class="bloc-titre">la pompe de Laughlin</div>

La résistance de Hall dit combien de charge est poussée par un quantum de flux&nbsp;:

<p>$$\frac{Q}{e}=\frac{h/e^2}{R_H}$$</p>

</div>

Nulle part nous n'avons eu besoin d'un échantillon propre. Il suffit que l'intérieur ne puisse pas absorber d'énergie. Mieux&nbsp;: la saleté est utile. Quand on ajoute quelques électrons de trop, ils se coincent dans les défauts et ne participent plus. C'est pour cela que la marche a une largeur.

## Un tiers

### Ce qui ne devait pas arriver

En octobre 1981, Horst Störmer et Daniel Tsui portent dans un aimant encore plus fort un échantillon d'une pureté exceptionnelle, fabriqué par Arthur Gossard. Ils veulent voir un cristal d'électrons. Ils dépassent la dernière marche, $\nu=1$. Au-delà, il ne devrait plus rien y avoir&nbsp;: la première rangée n'est même pas pleine.

Il y a une marche. Sa résistance est **trois fois** $h/e^2$.

<div class="encadre anecdote">
<div class="encadre-titre">«&nbsp;Des quarks&nbsp;!&nbsp;»</div>

Störmer a raconté la scène. L'enregistreur trace la courbe sur du papier. Tsui prend entre deux doigts la distance qui sépare le champ nul de la marche $\nu=1$, la reporte vers la droite, et compte&nbsp;: une fois, deux fois, trois fois. La nouvelle marche tombe juste. «&nbsp;Des quarks&nbsp;!&nbsp;», dit-il en riant. Les quarks ont des charges en tiers. Ce n'était qu'une plaisanterie, et ce ne sont pas des quarks. Mais le tiers, lui, était vrai.

</div>

Mesurez l'ampleur du problème. Reprenons la pompe&nbsp;: si la résistance est $3h/e^2$, un quantum de flux pousse une charge $e/3$. **Un tiers d'électron.** Notre raisonnement disait pourtant que ce nombre devait être entier. Où est la faille&nbsp;?

Et ce n'est pas tout. Pour qu'il y ait une marche, il faut que le liquide ne puisse pas absorber d'énergie, donc qu'il y ait un seul état préféré, nettement séparé des autres. Or, à $\nu=\frac13$, il y a trois sièges pour un électron, tous de même énergie. Avec cent électrons, cela fait $10^{81}$ façons de s'asseoir, toutes équivalentes. Qui va choisir&nbsp;?

### La répulsion, et rien d'autre

Les électrons se repoussent. D'habitude, on traite cela comme une correction. Ici, c'est impossible&nbsp;: l'énergie de mouvement est la même pour tous les sièges, elle ne compte plus. La répulsion n'est petite devant rien. **Il n'y a pas de petit paramètre, donc pas de diagrammes de Feynman.** Toute la machine de la [partie&nbsp;7](../tqc7/) reste au garage.

Que faire&nbsp;? Laughlin a **deviné**. Voici comment on peut deviner avec lui.

### Une danse

Les électrons veulent s'éviter. Mais ils sont serrés, et ils sont tous sur le même échelon&nbsp;: ils ne peuvent pas se payer un mouvement compliqué. Que leur est-il permis&nbsp;?

Regardons deux électrons, et faisons tourner l'un autour de l'autre. La flèche de leur fonction d'onde doit se raccorder&nbsp;: elle fait un nombre entier de tours, $m$. Si $m$ n'est pas nul, il y a un tourbillon, et au centre d'un tourbillon la flèche doit s'annuler. **La probabilité de les trouver au même endroit est nulle.** Plus il y a de tours, plus le trou est large&nbsp;: à petite distance $r$, l'amplitude est comme $r^m$, donc la probabilité comme $r^{2m}$.

Tous les nombres sont-ils permis&nbsp;? Non. Un demi-tour échange les deux électrons, et des fermions exigent un signe moins. Un demi-tour donne $m$ demi-tours de flèche. Il faut donc que $m$ soit **impair**.

La plus simple des danses est alors celle-ci&nbsp;: **chaque électron est un tourbillon à $m$ tours pour chacun des autres**. Avec $z=x+{\mathrm{i}} y$ pour repérer un point du plan, un tourbillon à $m$ tours s'écrit $z^m$, et l'on obtient

<div class="bloc bloc-theo">
<div class="bloc-titre">l'état de Laughlin</div>

<p>$$\Psi = \prod_{i&lt;j}(z_i-z_j)^m\ \times\ {\mathrm{e}}^{-\sum_i|z_i|^2/4\ell^2}$$</p>

L'exponentielle est celle de tout état du premier niveau de Landau. Elle retient la goutte. $\ell=\sqrt{\hbar/eB}$ est la taille d'un siège.

</div>

Aucun nombre à ajuster, sauf un entier. Quel remplissage cela donne-t-il&nbsp;? Comptons. Un électron fait le tour de toute la goutte. Il entoure les $N-1$ autres, et chacun fait tourner sa flèche de $m$ tours. Cela fait $m(N-1)$ tours, donc il est sur l'anneau numéro $m(N-1)$, donc la goutte contient $m(N-1)$ quanta de flux. Pour $N$ électrons&nbsp;:

<p>$$\nu=\frac{\text{électrons}}{\text{quanta}}=\frac1m$$</p>

Avec $m=1$, c'est la rangée pleine. La marche suivante est $m=3$. **Le tiers vient de ce que 3 est le premier nombre impair après 1.** Et il ne doit pas y avoir de marche simple à $\frac12$&nbsp;: en effet, il n'y en a pas.

<div class="dyn-fig">
<div class="fig-titre">La danse de Laughlin</div>
<div class="tq-danse"></div>
<p class="dyn-cap">Un vrai tirage au sort, avec les probabilités de la formule. À gauche, quarante électrons, vus du dessus. À droite, la fréquence des distances entre deux électrons, comparée à celle d'une foule sans règle. Avec $m=3$, personne ne s'approche de personne. Percez ensuite un trou, et attendez que le compteur se stabilise.</p>
</div>

<div class="encadre">
<div class="encadre-titre">Une devinette notée 99 sur 100</div>

Pour quelques électrons, un ordinateur peut calculer l'état exact, avec la vraie répulsion électrique. On compare ensuite avec la formule de Laughlin. Le recouvrement dépasse 99&nbsp;%. Rien n'a été ajusté. C'est peut-être la meilleure devinette de la physique quantique.

</div>

## Trois façons de voir un tiers

### En perçant un trou

Plantons notre solénoïde très fin au beau milieu du liquide, et augmentons son flux jusqu'à un quantum. La pompe fonctionne&nbsp;: une charge $e/3$ s'éloigne du point percé. À la fin, le quantum est invisible, on peut retirer le solénoïde. Il reste dans le liquide un petit creux, où il **manque un tiers d'électron**.

On peut le lire sur la formule. Percer un trou au point $w$, c'est demander à chaque électron de l'éviter, donc multiplier $\Psi$ par $\prod\_i(z\_i-w)$&nbsp;: un tourbillon à **un** tour. Mais un électron, pour les autres, est un tourbillon à **trois** tours. Trois trous au même endroit repoussent donc le liquide exactement comme un électron. Trois trous valent un électron en moins. Un trou vaut un tiers.

Vous pouvez le vérifier avec l'animation&nbsp;: elle compte réellement les électrons autour du trou. Avec $m=1$, il en manque un. Avec $m=3$, un tiers.

### Avec des chaises

Voici la version sans formule. Elle est moins fidèle, mais on ne l'oublie plus. (Elle devient exacte si l'on étire l'échantillon en un cylindre très fin.)

Rangeons les sièges en une longue ligne. Un siège sur trois est occupé. Les électrons se repoussent, donc ils s'installent régulièrement&nbsp;:

● ○ ○ ● ○ ○ ● ○ ○ ● ○ ○ ● ○ ○

Retirons **un** électron. Il reste un grand vide, de cinq sièges. C'est trop&nbsp;: les voisins se sentent à l'aise de ce côté, et poussés de l'autre. L'un d'eux se décale d'un siège, puis le suivant. Et le grand vide se partage en trois petits défauts, qui s'en vont chacun de leur côté&nbsp;:

● ○ ○ **○** ● ○ ○ ● ○ ○ **○** ● ○ ○ ● ○ ○ **○** ● ○ ○

Chaque défaut est un siège vide de trop. Ils sont identiques. Nous avons retiré une charge $e$, et il y a trois défauts. **Chacun porte donc un tiers de la charge manquante.** Aucun électron n'a été coupé. C'est le décalage de toute la rangée qui est partagé. On peut aussi fabriquer un défaut tout seul, sans retirer personne&nbsp;: il suffit d'ajouter **un siège**, donc un quantum de flux. C'est exactement ce que fait le solénoïde.

<div class="dyn-fig">
<div class="fig-titre">Un électron en moins, trois défauts</div>
<div class="tq-chaises"></div>
<p class="dyn-cap">La ligne de sièges est refermée en anneau. Retirez un électron en cliquant dessus&nbsp;: chaque flèche rose marque un siège vide de trop. Puis recommencez, et ajoutez seulement un siège, c'est-à-dire un quantum de flux.</p>
</div>

Vous avez déjà rencontré un tel objet. À la [partie&nbsp;10](../tqc10/), le kink séparait deux vides différents. Ici, il y a **trois** vides&nbsp;: on peut asseoir les électrons sur les sièges 1, 4, 7…, ou 2, 5, 8…, ou 3, 6, 9… Le défaut est la frontière entre deux de ces rangements. Et voilà la faille du raisonnement précédent&nbsp;: un quantum de flux décale tout d'un cran, d'un vide au suivant. Il faut **trois** quanta pour revenir vraiment au départ, et pousser un électron entier.

### En écoutant tomber la pluie

Tout cela est bien joli. L'a-t-on vu&nbsp;?

La pluie sur un toit fait du bruit parce qu'elle tombe par gouttes. À quantité d'eau égale, de grosses gouttes font plus de bruit que de la bruine&nbsp;: si $N$ gouttes tombent en moyenne, leur nombre varie d'environ $\sqrt N$, et moins il y a de gouttes, plus cette variation compte. En mesurant le débit et le bruit, on connaît la taille des gouttes **sans jamais en voir une**.

En 1997, à Saclay et à l'Institut Weizmann, deux équipes pincent le liquide de Hall pour forcer les charges à sauter une par une d'un bord à l'autre. Elles mesurent le courant, et son bruit. La goutte vaut $e/3$.

## Ni bosons, ni fermions

### Une trace qui ne s'efface pas

Faisons faire à un trou le tour d'une région du liquide. De combien sa flèche tourne-t-elle&nbsp;?

Un trou est un tourbillon à un tour pour chaque électron. Vu de l'électron, c'est le trou qui passe autour de lui. Chaque électron entouré ajoute donc un tour complet, $2\pi$. En tout, $2\pi$ multiplié par le nombre d'électrons entourés.

Plaçons maintenant un second trou dans la région. Rien d'autre ne change, mais il y a en moyenne **un tiers d'électron de moins** à l'intérieur. Donc un tiers de tour de moins&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">la statistique des trous</div>

Quand un trou fait le tour d'un autre, la flèche tourne de

<p>$$\frac{2\pi}3$$</p>

</div>

Pour des bosons ou des fermions, un tour complet ramène toujours la flèche au départ. Pas ici. Ce sont les **anyons** de la [partie&nbsp;10](../tqc10/). Nous les avions fabriqués avec un lagrangien étrange, celui de Chern–Simons, où toute charge transporte un flux. Le voici en laboratoire.

En 2020, à l'université Purdue, l'équipe de Michael Manfra fait interférer un courant avec lui-même autour d'un îlot de liquide. Les franges défilent régulièrement quand on change le champ. Puis, de temps en temps, elles **sautent**. Un trou vient d'entrer dans l'îlot. Le saut mesuré est un tiers de tour. Voir une frange sauter, c'est voir qu'une particule a senti une autre particule, sans la toucher, sans aucune force, simplement parce qu'elle en avait fait le tour.

<div class="dyn-fig">
<div class="fig-titre">Une frange qui saute</div>
<div class="tq-franges"></div>
<p class="dyn-cap">À gauche, un courant fait le tour d'un îlot de liquide et interfère avec lui-même. La flèche rose, en bas, indique le retard dû aux trous. À droite, les franges mesurées, et en pointillés celles d'un îlot sans trou. Faites entrer un trou, puis un deuxième. Devinez ce que fera le troisième.</p>
</div>

### Un superfluide déguisé

Il y a une dernière façon de tout comprendre d'un coup. Elle réunit la moitié de ces notes.

Dans la danse, chaque électron est accompagné de trois tourbillons. Considérons l'ensemble, un électron **et** trois quanta de flux, comme une nouvelle particule. Échangeons-en deux. L'électron apporte un signe moins. Les trois quanta apportent trois demi-tours, donc encore un signe moins. Au total, un signe plus&nbsp;: **c'est un boson**.

Quel champ magnétique ces bosons sentent-ils&nbsp;? À $\nu=\frac13$, il y a exactement trois quanta par électron, et ils sont tous déjà attachés. Il ne reste rien. Des bosons, à froid, sans champ&nbsp;: ils se condensent, comme l'hélium de la [partie&nbsp;11](../superfluides/). Et ils sont chargés&nbsp;: c'est un supraconducteur, comme à la [partie&nbsp;19](../supraconducteurs/).

Tout se retrouve.

<div class="tableau-large">

| Le supraconducteur | Le liquide de Hall à $\frac13$ |
|---|---|
| des paires d'électrons | des électrons habillés de trois quanta |
| le champ ne peut pas entrer | le remplissage ne peut pas changer&nbsp;: c'est la **marche** |
| il entre par vortex d'un quantum | un quantum de trop fait un vortex |
| un vortex porte un flux | un vortex porte un flux, donc une **charge** $e/3$ |
| il faut une énergie pour casser une paire | il faut une énergie pour créer un trou |

</div>

Un quantum de flux de trop, alors qu'il en faut trois par électron&nbsp;: c'est un tiers d'électron qui manque. Le tiers est un vortex.

## Un monde dans le monde

### Un ordre invisible

Un cristal se reconnaît à ses rangées, un aimant à sa direction. Que voit-on dans le liquide de Hall&nbsp;? Rien. Photographiez-le&nbsp;: c'est un fluide parfaitement uniforme. Il ne brise aucune symétrie. Les idées de la [partie&nbsp;9](../tqc9/) sur les vides qui choisissent ne s'appliquent pas.

Pourtant il est ordonné, d'une façon que l'on ne voit qu'en **faisant un tour**. Sur une ligne de chaises fermée en anneau, il y a trois rangements possibles, et aucune mesure faite en un seul endroit ne permet de savoir lequel est le bon. L'information n'est nulle part, elle est dans l'ensemble. C'est l'**ordre topologique**.

Une information que rien de local ne peut lire, rien de local ne peut non plus l'abîmer. D'où une idée&nbsp;: s'en servir pour calculer. Dans certains liquides de Hall plus compliqués, échanger deux anyons ne ferait pas seulement tourner une flèche, mais changerait l'état. Un programme serait une tresse. Personne n'y est encore parvenu.

<div class="encadre">
<div class="encadre-titre">Sans aimant</div>

En 2023, on a retrouvé les marches fractionnaires dans deux feuillets d'un cristal, le ditellurure de molybdène, posés l'un sur l'autre avec un petit angle. Sans aucun champ magnétique extérieur&nbsp;: c'est le matériau lui-même qui joue le rôle de l'aimant. Le sujet avance vite.

</div>

### La fable du physicien plat

Imaginons un physicien minuscule qui vivrait dans ce liquide. Il est très doué. Il construit des accélérateurs et dresse la liste des particules élémentaires de son univers. Il trouve des objets de charge $\frac13$, tous rigoureusement identiques, ni bosons ni fermions. Il cherche à les casser, et n'y arrive jamais. Il écrit leur théorie des champs, celle de Chern–Simons. Elle est belle, et elle prédit tout.

Un jour, l'un de ses étudiants suggère que leur vide est peut-être un liquide, fait de grains de charge 1. On lui demande de rester sérieux&nbsp;: comment un objet de charge $\frac13$ serait-il fait d'objets **plus gros que lui**&nbsp;?

Nous savons, nous, que l'étudiant a raison.

Et nous&nbsp;? Nos électrons sont tous identiques. Ils font deux tours pour en faire un. Nous n'arrivons pas à les casser. Personne n'a de raison solide de penser que notre vide est un tel liquide. Mais depuis 1982, on ne peut plus dire que l'idée est absurde.

## À retenir

1. Dans un champ magnétique, il y a un siège par quantum de flux $h/e$. Le remplissage $\nu$ est le nombre d'électrons par quantum.
2. La résistance de Hall mesure la charge poussée par un quantum de flux. À $3h/e^2$, c'est $e/3$.
3. À $\nu=\frac13$, l'énergie de mouvement ne départage personne. La répulsion fait tout, et aucun calcul par petites corrections ne marche.
4. Dans l'état de Laughlin, chaque électron est un tourbillon à trois tours pour tous les autres. Trois, parce que des fermions exigent un nombre impair.
5. Un trou est un tourbillon à un tour. Il vaut un tiers d'électron, et quand il en entoure un autre, la flèche garde un tiers de tour.
6. Un électron et trois quanta de flux forment un boson. Le liquide de Hall est leur condensat.

<div class="encadre pieges">
<div class="encadre-titre">Pièges</div>

- Aucun électron n'est coupé en trois. La charge totale de l'échantillon est toujours entière&nbsp;: ce qui manque autour d'un trou se retrouve ailleurs, sur un autre trou ou sur le bord.
- Le tiers n'est pas une moyenne du genre «&nbsp;un électron présent une fois sur trois&nbsp;». La charge d'un trou ne fluctue pas.
- Ce tiers n'a rien à voir avec celui des quarks.
- L'escalier entier s'explique avec des électrons qui s'ignorent. L'escalier fractionnaire est impossible sans leur répulsion.
- Il existe d'autres marches, à $\frac25$, $\frac37$, $\frac23$… La même idée d'électrons habillés de flux les explique, avec un peu plus de travail. La marche à $\frac52$, elle, garde des secrets.
- Nous avons oublié le spin&nbsp;: dans un champ aussi intense, on peut supposer que tous les électrons pointent du même côté.

</div>

**Et maintenant&nbsp;?** Une foule d'électrons sait faire des tiers. Peut-on, avec un seul électron, faire deux **moitiés**&nbsp;? Oui, sur le papier, depuis 1937. L'idée vient d'un jeune Sicilien qui se demandait si une particule pouvait être son propre reflet, et qui a disparu un an plus tard, en mer ou ailleurs. C'est la [partie&nbsp;24](../majorana/).

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../monopoles/">‹ Partie 22</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../majorana/">Partie 24 ›</a>
</nav>

<script src="/js/legendes.js"></script>
<script src="/js/dynsys.js"></script>
<script src="/js/tqc/commun.js"></script>
<script src="/js/tqc/hall.js"></script>
