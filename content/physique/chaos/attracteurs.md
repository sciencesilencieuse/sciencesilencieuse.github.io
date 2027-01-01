+++
title = "Attracteurs étranges"
date = 2027-01-01T00:00:00+01:00
weight = 3
csscommun = ["maths.css", "dyn.css", "tqc.css", "chaos.css"]
+++

# Attracteurs étranges

Une balle, un ruban de caramel, un papillon. Derrière ces images, une même recette&nbsp;: **étirer, replier, recommencer**. Elle suffit à fabriquer du chaos, et elle explique pourquoi le [figuier](../route/#le-figuier) pousse partout, même là où l'on ne voit aucune bosse.

## Une balle sur une table

Le figuier est né d'une règle d'une ligne, appliquée à un seul nombre. Les vrais objets, eux, bougent dans l'espace et sans saccades. Prenons-en un&nbsp;: une balle assez molle, lâchée sur une table qui monte et descend.

<div class="dyn-fig">
<div class="fig-titre">La table vibre, la balle rebondit</div>
<div class="at-balle"></div>
<p class="dyn-cap">Dessous, la hauteur de la balle (en magenta) et celle de la table (en bleu) au cours du temps. On tourne la scène à la souris ou au doigt.</p>
</div>

Secouée doucement, la balle suit le rythme de la table. Plus fort, elle alterne un grand saut et un petit. Encore plus fort, quatre sauts différents, puis plus aucun rythme.

Pourquoi retrouve-t-on la même histoire&nbsp;? Parce qu'entre deux rebonds, il ne se décide rien. Tout le vol est fixé au moment où la balle quitte la table&nbsp;: il suffit de connaître l'**instant** du rebond et sa **vitesse**. Un mouvement continu s'est réduit à une suite, rebond après rebond.

<div class="dyn-fig">
<div class="fig-titre">Le figuier de la balle</div>
<div class="at-rebonds"></div>
<p class="dyn-cap">À gauche, les vitesses de rebond pour chaque force de secousse. À droite, tous les rebonds pour la force choisie, un point par rebond.</p>
</div>

À gauche, un figuier, penché vers le bas. À droite, une surprise&nbsp;: en plein chaos, les rebonds ne vont pas n'importe où. Ils dessinent une courbe fine et tordue, toujours la même, d'où que parte la balle. Et si l'on place chaque vitesse face à la suivante, on voit apparaître une **bosse** arrondie, un peu dédoublée&nbsp;: de quoi faire pousser un figuier.

<div class="bloc bloc-def">
<div class="bloc-titre">Attracteur étrange</div>

Un **attracteur** est la forme vers laquelle le mouvement se rabat, d'où qu'il parte dans les environs. Il est **étrange** quand cette forme est infiniment feuilletée. Le plus souvent, deux mouvements voisins s'y séparent très vite&nbsp;: c'est du chaos.

</div>

## Étirer, replier

D'où vient cette courbe tordue&nbsp;? Le chaos a deux exigences qui semblent se contredire. Deux départs voisins doivent s'écarter toujours plus, et pourtant rien ne doit s'enfuir. Un boulanger résout ce problème tous les matins.

<div class="dyn-fig">
<div class="fig-titre">La recette de la pâte feuilletée</div>
<div class="at-pate"></div>
<p class="dyn-cap">Une pâte de deux couleurs, et deux grains de poivre voisins. À chaque tour, la pâte devient deux fois plus longue, puis elle est repliée sur elle-même.</p>
</div>

**Étirer sépare les voisins&nbsp;; replier empêche la fuite.** Les deux grains s'éloignent en doublant leur distance à chaque tour, jusqu'à se retrouver n'importe où l'un par rapport à l'autre. La pâte, elle, n'a pas bougé de la table, mais elle a deux fois plus de feuillets à chaque tour.

La bosse des libellules faisait déjà cela&nbsp;: elle étire le segment $[0, 1]$, puis elle le replie en deux.

### L'application de Hénon

En 1976, l'astronome Michel Hénon écrit la recette en deux lignes, avec un seul carré&nbsp;:

$$\begin{aligned}x\_{n+1} &= 1 - a\\,x\_n^2 + y\_n,\\\\ y\_{n+1} &= b\\,x\_n.\end{aligned}$$

Le carré courbe la nappe, le nombre $b$, plus petit que $1$, l'écrase, et l'échange de $x$ et de $y$ la remet dans le bon sens pour recommencer.

<div class="dyn-fig">
<div class="fig-titre">Trois gestes, sans fin</div>
<div class="at-henon"></div>
<p class="dyn-cap">À gauche, une nappe de points subit les trois gestes&nbsp;; recommencez cinq ou six fois. À droite, là où tout finit, avec ${a = 1{,}4}$ et ${b = 0{,}3}$&nbsp;: le rectangle orange indique la zone agrandie ensuite.</p>
</div>

De loin, un trait. De près, plusieurs traits côte à côte. D'encore plus près, chacun d'eux en est à son tour plusieurs. Le feuilletage ne s'arrête jamais&nbsp;: **un attracteur étrange est une fractale.**

### Une poussière bien rangée

Coupons cette pâte infiniment feuilletée, et regardons la tranche. On y trouve à peu près ceci&nbsp;: un segment dont on retire le tiers central, puis le tiers central de ce qui reste, et ainsi de suite.

<div class="dyn-fig">
<div class="fig-titre">L'ensemble de Cantor</div>
<div class="at-cantor"></div>
<p class="dyn-cap">Chaque segment en donne deux. L'arbre orange qui les relie ressemble fort à une cascade de dédoublements.</p>
</div>

À la limite, la longueur totale est nulle, et il reste pourtant [autant de points](../../../maths/fondements/infinis/) que dans le segment de départ, tous séparés les uns des autres.

## Le ruban de Rössler

Une balle rebondit, une pâte se plie&nbsp;: ce sont des gestes successifs. Mais comment un mouvement continu, sans à-coups, peut-il replier quoi que ce soit&nbsp;?

Sur une feuille de papier, il ne le peut pas. Deux trajectoires ne se croisent jamais, car un même état n'a qu'un seul avenir. Dans le plan, une trajectoire enfermée finit donc par s'arrêter ou par [tourner en rond](../dynamique/#le-cycle-limite-et-la-section-de-poincaré). **Pour se replier, il faut passer par-dessus, donc une troisième dimension.**

En 1976, Otto Rössler cherche le mouvement le plus simple qui y parvienne. Il s'inspire d'une machine de confiserie qui étire et replie la guimauve. Lâchons un ruban entier d'états voisins, et suivons-le.

<div class="dyn-fig">
<div class="fig-titre">Un ruban qui se replie en tournant</div>
<div class="at-ruban"></div>
<p class="dyn-cap">Les couleurs suivent chaque brin, du bleu (bord intérieur au départ) au magenta (bord extérieur). Tournez la scène pour voir le bord magenta passer par-dessus les autres. Les épaisseurs ont été un peu écartées, sinon elles se confondraient.</p>
</div>

En un tour, le ruban s'est élargi, puis son bord extérieur s'est dressé et rabattu vers l'intérieur. Il se recolle alors à son point de départ, en double épaisseur. Au tour suivant il y en a quatre, puis huit.

<details class="encadre calcul">
<summary class="encadre-titre">Les équations de Rössler</summary>

$$\begin{aligned}\dot x &= -y - z,\\\\ \dot y &= x + a\\,y,\\\\ \dot z &= b + z\\,(x - c).\end{aligned}$$

Près du plan ${z = 0}$, les deux premières lignes font tourner en s'écartant du centre&nbsp;: c'est l'étirement. Dès que $x$ dépasse $c$, la troisième fait bondir $z$&nbsp;: la trajectoire se dresse. Ce $z$ devenu grand ramène alors $x$ vers l'intérieur, et $z$ retombe&nbsp;: c'est le repliement. Les figures prennent ${a = b = 0{,}2}$, et ${c = 5{,}7}$ pour le ruban.

</details>

### Une coupe pour tout comprendre

Plantons une cloison en travers du mouvement, et notons où la trajectoire la traverse à chaque tour. C'est la [section de Poincaré](../dynamique/#le-cycle-limite-et-la-section-de-poincaré).

<div class="dyn-fig">
<div class="fig-titre">Un passage par tour</div>
<div class="at-rossler"></div>
<p class="dyn-cap">En magenta, les passages à travers la cloison. À gauche, la distance au centre d'un passage face à celle du passage suivant. À droite, le figuier obtenu en faisant varier <i>c</i>.</p>
</div>

Le ruban est si mince que ses feuillets se confondent. Les passages s'alignent donc presque sur un trait, et une seule distance suffit à les repérer. La loi qui donne le passage suivant est alors une courbe, et cette courbe est une **bosse**&nbsp;: elle monte parce que le ruban s'étire, elle redescend parce qu'il se replie.

Voilà pourquoi le figuier est partout. Un fluide, un circuit, une réaction chimique ont beaucoup de grandeurs. Mais les frottements en écrasent la plupart, et ce qui reste s'étire et se replie. **Au bout du compte, il ne reste qu'une bosse.**

## Le papillon de Lorenz

Au début des années 1960, le météorologue Edward Lorenz simule une atmosphère très simplifiée. Un jour, il relance un calcul en recopiant des nombres imprimés, arrondis à trois décimales. Au bout d'environ deux mois de temps simulé, la nouvelle météo n'a plus aucun rapport avec l'ancienne.

Pour comprendre, il réduit le problème à trois grandeurs, qui décrivent un fluide chauffé par le dessous&nbsp;:

$$\begin{aligned}\dot x &= \sigma\\,(y - x),\\\\ \dot y &= x\\,(\rho - z) - y,\\\\ \dot z &= x\\,y - \beta\\,z.\end{aligned}$$

La grandeur $x$ dit à quelle vitesse le fluide tourne, et dans quel sens&nbsp;; $y$ et $z$ décrivent les écarts de température. Le nombre $\rho$ mesure la force du chauffage.

<div class="dyn-fig">
<div class="fig-titre">Deux ailes</div>
<div class="at-lorenz"></div>
<p class="dyn-cap">Une aile par sens de rotation du fluide. Les réglages de Lorenz sont ${\sigma = 10}$, ${\rho = 28}$ et ${\beta = 8/3}$. Les autres boutons les modifient&nbsp;; chaque dessin est remis à la même taille.</p>
</div>

La trajectoire fait quelques tours sur une aile, passe sur l'autre, revient. Le nombre de tours a l'air tiré au sort. C'est encore la recette du ruban, en version symétrique&nbsp;: au lieu de se replier, le ruban se **déchire** en deux au milieu, et chaque moitié va se recoller sur une aile.

<div class="encadre anecdote">
<div class="encadre-titre">Les programmeuses du chaos</div>

Lorenz n'a pas fait ces calculs seul. Margaret Hamilton, puis Ellen Fetter, ont programmé et fait tourner sa machine, et Ellen Fetter a tracé les premières trajectoires. Lorenz la remercie à la fin de son article de 1963. Margaret Hamilton a ensuite dirigé l'équipe des logiciels de vol des missions Apollo. Quanta Magazine raconte leur histoire dans [The Hidden Heroines of Chaos](https://www.quantamagazine.org/the-hidden-heroines-of-chaos-20190520/) (en anglais).

</div>

## L'effet papillon

Remplaçons le point de départ par un petit cube de trois mille points. C'est ainsi qu'il faut imaginer une mesure&nbsp;: on ne connaît jamais l'état exact, seulement une petite région où il se trouve.

<div class="dyn-fig">
<div class="fig-titre">Un cube de possibles</div>
<div class="at-nuage"></div>
<p class="dyn-cap">Toutes les particules suivent exactement la même loi. Le cube est d'abord trop petit pour qu'on le distingue d'un point.</p>
</div>

Pendant un moment, le nuage reste groupé&nbsp;: la prévision est bonne. Puis il s'étire en un fil, le fil se partage entre les deux ailes, et bientôt les particules sont partout. On sait encore qu'elles sont **sur le papillon**, mais plus du tout où.

Combien de temps gagne-t-on en mesurant mieux&nbsp;? Très peu.

<div class="dyn-fig">
<div class="fig-titre">L'horizon de prévision</div>
<div class="dyn-lorenz"></div>
<p class="dyn-cap">En haut, deux trajectoires presque confondues au départ. En bas à gauche, leur écart&nbsp;: chaque graduation le multiplie par dix mille. En bas à droite, chaque sommet de <i>z</i> face au suivant&nbsp;: encore une bosse, pointue cette fois.</p>
</div>

L'écart grandit par multiplications&nbsp;: il est multiplié par dix toutes les $2{,}5$ unités de temps environ. Mesurer dix fois mieux ne fait donc gagner que ces $2{,}5$ unités, que l'on parte d'une mesure grossière ou excellente.

<details class="encadre calcul">
<summary class="encadre-titre">L'exposant de Lyapunov et le volume qui fond</summary>

Tant qu'il est petit, l'écart croît en moyenne comme $d\_0\\,\mathrm e^{\lambda t}$, où ${\lambda \approx 0{,}906}$ est l'**exposant de Lyapunov**. Il atteint la taille $\ell$ de l'attracteur au bout du temps
$$t^\* = \frac1\lambda\ln\frac{\ell}{d\_0}.$$
Diviser $d\_0$ par dix ajoute ${\ln 10/\lambda \approx 2{,}5}$.

Pourtant, le *volume* du petit cube diminue. Il varie au taux ${\partial\_x\dot x + \partial\_y\dot y + \partial\_z\dot z = -(\sigma + 1 + \beta) \approx -13{,}7}$, donc il est multiplié par ${\mathrm e^{-13{,}7\\,t}}$. Le cube s'allonge dans une direction et s'écrase encore plus vite dans une autre. Tout finit sur un objet sans volume, un peu plus épais qu'une surface&nbsp;: sa dimension fractale vaut environ $2{,}06$.

</details>

## Une seule mesure suffit

Dans un laboratoire, on ne mesure pas tout. On a souvent une seule grandeur, relevée au cours du temps. Peut-on retrouver la forme de l'attracteur&nbsp;?

L'idée tient en une ligne. On prend trois valeurs de la même grandeur, séparées par un petit délai $\tau$, et on fait comme si c'étaient trois coordonnées.

<div class="dyn-fig">
<div class="fig-titre">Reconstruire un attracteur</div>
<div class="at-retards"></div>
<p class="dyn-cap">En bas, la seule grandeur <i>x</i> du système de Rössler. Les trois points magenta donnent les trois coordonnées de la bille. Comparez avec l'original, puis changez le délai.</p>
</div>

La figure est déformée, mais on y reconnaît la boucle, le trou et le repli. Chaque grandeur est influencée par toutes les autres. **Son histoire en garde donc la trace.** En 1981, Floris Takens en fait un théorème.

En 1983, on applique la méthode à une réaction chimique qui oscille, celle de Belousov et Joutinski. Elle met en jeu plus de vingt substances. La concentration d'une seule, au cours du temps, suffit à montrer un attracteur étrange.

## Du minuscule au visible

Une balle qui rebondit s'échauffe et s'arrête&nbsp;: le mouvement d'ensemble se perd en agitation microscopique. Un attracteur étrange fait aussi le chemin inverse. En étirant sans cesse, il amplifie des détails trop petits pour être vus, et les amène à notre échelle. L'énergie descend vers le minuscule, et l'information en remonte.

En 1971, David Ruelle et Floris Takens proposent que la turbulence naisse ainsi. On ne sait toujours pas décrire toute la turbulence de cette façon, mais son début, dans des fluides bien contrôlés, a bien montré des attracteurs étranges.

## Sources

> La vidéo de la page [Chaos](../).<br>
 Strogatz, S. H. *Nonlinear Dynamics and Chaos*, 2<sup>e</sup> édition, Westview Press (2014).<br>
 Lorenz, E. N. «&nbsp;Deterministic nonperiodic flow&nbsp;», *Journal of the Atmospheric Sciences* 20, 130-141 (1963).<br>
 Hénon, M. «&nbsp;A two-dimensional mapping with a strange attractor&nbsp;», *Communications in Mathematical Physics* 50, 69-77 (1976).<br>
 Rössler, O. E. «&nbsp;An equation for continuous chaos&nbsp;», *Physics Letters A* 57, 397-398 (1976).<br>
 Takens, F. «&nbsp;Detecting strange attractors in turbulence&nbsp;», *Lecture Notes in Mathematics* 898, 366-381 (1981).<br>
 Roux, J.-C., Simoyi, R. H. et Swinney, H. L. «&nbsp;Observation of a strange attractor&nbsp;», *Physica D* 8, 257-266 (1983).<br>
 Ghys, É. «&nbsp;[L'attracteur de Lorenz, paradigme du chaos](https://seminaire-poincare.pages.math.cnrs.fr/ghys.pdf)&nbsp;», *Séminaire Poincaré* XIV, 1-52 (2010).

{{< script "js/dynsys.js" >}}
{{< script "js/tqc/commun.js" >}}
{{< script "js/dynsys2.js" >}}
{{< script "js/chaos/attracteurs.js" >}}
{{< script "js/chaos/attracteurs3d.js" "module" >}}
