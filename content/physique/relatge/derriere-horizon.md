+++
title = "Derrière l'horizon"
date = 2026-12-31T00:00:00+01:00
weight = 7
csscommun = ["maths.css", "dyn.css", "tqc.css", "relat.css", "relatge.css"]
+++

<nav class="tqc-nav" aria-label="Navigation entre les pages">
<a class="tqc-prec" href="../trous-noirs/">‹ L'horizon</a>
<a class="tqc-som" href="../">Relativité générale</a>
<a class="tqc-suiv" href="../ondes/">Ondes gravitationnelles ›</a>
</nav>

# Derrière l'horizon

La [rivière](../trous-noirs/#la-riviere) nous a fait passer l'horizon. Mais jusqu'où va l'espace-temps&nbsp;? Pour le savoir, il faut une carte complète, où aucun voyageur ne disparaît au bord de la feuille sans raison. Cette carte réserve des surprises&nbsp;: un trou blanc, un autre univers, et un pont que personne ne peut traverser.

<h2 id="la-carte-complete" class="rel-num">La carte complète</h2>

En 1960, Martin Kruskal trouve le bon quadrillage. Sa carte a une qualité merveilleuse&nbsp;: **la lumière y va partout à 45°**, comme en relativité restreinte. On lit donc l'avenir d'un voyageur d'un coup d'œil.

<div class="dyn-fig">
<div class="fig-titre">Où puis-je encore aller&nbsp;?</div>
<div class="ge-kruskal"></div>
<p class="dyn-cap">Déplacez le voyageur. En jaune, tout ce qu'il pourra jamais atteindre. Les deux droites rouges sont l'horizon, les bords gris la singularité.</p>
</div>

<div class="tableau-large">


| région | ce que c'est | ce qu'on peut y faire |
|---|---|---|
| I | notre univers, hors du trou noir | partir au loin, ou tomber |
| II | l'intérieur du trou noir | rien d'autre que finir sur la singularité |
| III | un autre univers, semblable au nôtre | rien qui nous concerne |
| IV | un trou blanc | en sortir, jamais y rentrer |


</div>

La **singularité** est en haut, et elle est horizontale. C'est la confirmation que nous attendions&nbsp;: ce n'est pas un point au milieu d'une pièce, c'est une date dans le futur. Elle n'est pas quelque part, elle est **plus tard**. À cet endroit, la courbure devient infinie. Ce n'est plus la carte qui est mauvaise, c'est la théorie qui s'arrête.

<details class="encadre calcul">
<summary class="encadre-titre">Le quadrillage de Kruskal</summary>


On prend $R\_S$ comme unité de longueur. À l'extérieur, avec $t$ l'heure lointaine,

<p>$$X=\sqrt{r-1}\;e^{r/2}\cosh\frac t2$$</p>

<p>$$T=\sqrt{r-1}\;e^{r/2}\sinh\frac t2$$</p>

<p>$$X^2-T^2=(r-1)\,e^r$$</p>

Les lignes $r$ constant sont des hyperboles, comme pour les [rotations hyperboliques](../../relatres/geometrie/#les-rotations-hyperboliques) et comme pour la [fusée d'Alice](../trous-noirs/#un-horizon-dans-le-vide). L'horizon $r=1$ correspond aux deux diagonales, et la singularité $r=0$ à $T^2-X^2=1$. La métrique devient

<p>$$c^2\mathrm d\tau^2=\frac{4\,e^{-r}}{r}\,\big(\mathrm dT^2-\mathrm dX^2\big)-r^2\,\mathrm d\Omega^2$$</p>

et plus rien ne s'y passe à l'horizon.


</details>

<h2 id="un-pont-qui-se-referme" class="rel-num">Un pont qui se referme</h2>

Coupons cette carte par une ligne horizontale. C'est l'espace tout entier, à un instant donné. En partant de la droite, on s'approche du trou noir, le tour de l'astre rétrécit, passe par un minimum... et **se remet à grandir**. On est ressorti dans l'autre univers.

<div class="dyn-fig">
<div class="fig-titre">Le pont d'Einstein et Rosen</div>
<div class="ge-pont"></div>
<p class="dyn-cap">À gauche, la tranche choisie. À droite, la forme de l'espace à cet instant. Seule la surface compte, pas le vide autour. Tournez-la pour regarder dans le col.</p>
</div>

Einstein et Nathan Rosen ont trouvé ce pont en 1935. Wheeler lui a donné en 1957 un nom plus parlant, le **trou de ver**. Peut-on le traverser&nbsp;? Il s'ouvre, il s'élargit jusqu'au rayon $R\_S$, puis il se pince. La carte de Kruskal répond sans calcul&nbsp;: pour aller de la région I à la région III, il faudrait un trait plus penché que 45°. Même la lumière n'a pas le temps.

Epstein, qui recousait les bords de ses surfaces déchirées, avait deviné la [même possibilité](../../relatres/temps-propre/#le-bord-du-temps). Et l'on se demande aujourd'hui si ces ponts n'ont pas un rapport avec l'intrication quantique, c'est l'idée [ER = EPR](../../quantique/erepr/).

<h2 id="l-infini-sur-une-feuille" class="rel-num">L'infini sur une feuille</h2>

Roger Penrose a poussé l'art de la carte un cran plus loin. Il comprime les lointains, de plus en plus fort, jusqu'à faire tenir **l'infini** sur la page. Une seule règle&nbsp;: la lumière doit rester à 45°.

<div class="dyn-fig">
<div class="fig-titre">Comprimer sans plier la lumière</div>
<div class="ge-penrose"></div>
<p class="dyn-cap">L'espace-temps vide, sans aucune masse. En bleu, une étoile immobile. En jaune, un rayon de lumière qui arrive, passe au centre et repart. Poussez la compression jusqu'au bout.</p>
</div>

Sur le triangle final, on lit les destinées. Tout ce qui a une masse part du coin du bas et finit au coin du haut. Toute la lumière finit sur le côté oblique. On peut alors définir proprement un trou noir&nbsp;: **c'est la région d'où l'on ne peut pas atteindre ce côté**. Rien dans cette phrase ne parle de distance, de force ni de masse.

<h2 id="la-naissance-d-un-horizon" class="rel-num">La naissance d'un horizon</h2>

Tout cela suppose un trou noir éternel. Les vrais naissent un jour, quand une étoile s'effondre. Le passé de la carte est alors remplacé par de la matière ordinaire. Adieu trou blanc, autre univers et trou de ver&nbsp;: **ils n'ont jamais existé**.

Reste une question. L'horizon apparaît-il quand l'étoile devient assez petite&nbsp;? Prenons le cas le plus simple, une coquille de lumière qui se referme sur un espace vide.

<div class="dyn-fig">
<div class="fig-titre">Trop tard, sans le savoir</div>
<div class="ge-formation"></div>
<p class="dyn-cap">Un éclair part du centre. Choisissez son heure de départ. La ligne pointillée horizontale est l'instant présent.</p>
</div>

L'horizon ne surgit pas d'un coup à la bonne taille. Il **naît au centre et grandit**, avant même que la coquille n'arrive. À cet endroit et à ce moment, l'espace est vide, plat, calme. Rien ne signale quoi que ce soit. Et pourtant l'éclair qui en part est déjà condamné, parce que la coquille va se refermer devant lui.

L'horizon dépend donc de ce qui arrivera **plus tard**. Aucune expérience locale ne peut le détecter. Il se pourrait que vous en traversiez un en ce moment même.

<div class="encadre anecdote">
<div class="encadre-titre">Un théorème et un prix Nobel</div>


On a longtemps espéré que les vraies étoiles, imparfaites et en rotation, manqueraient leur centre en s'effondrant. En 1965, Penrose a démontré le contraire. Dès que la lumière lancée vers l'extérieur se met à converger, **une singularité est inévitable**, quelle que soit la forme de l'étoile. Il a reçu le prix Nobel en 2020, avec Reinhard Genzel et Andrea Ghez, qui ont pesé le trou noir de notre galaxie en suivant les étoiles qui l'entourent.


</div>

<h2 id="pas-forcement-dense" class="rel-num">Pas forcément dense</h2>

On imagine un trou noir comme de la matière écrasée au-delà de toute mesure. Pas toujours. Le rayon de Schwarzschild est proportionnel à la masse. Le volume augmente alors comme son cube, et la densité nécessaire **s'effondre** quand la masse grandit.

<div class="dyn-fig">
<div class="fig-titre">À chaque densité, son trou noir</div>
<div class="ge-zoo"></div>
<p class="dyn-cap">Chaque graduation multiplie par dix. La droite bleue est une matière de densité donnée&nbsp;: elle finit toujours par entrer dans la zone rouge. Changez la densité.</p>
</div>

À la densité de l'eau, il suffit de réunir 140 millions de soleils. M87* contient 6,5 milliards de masses solaires, et sa densité moyenne est inférieure à celle de l'air. Voilà pourquoi on franchit son horizon sans rien sentir.

Ces objets ont cessé d'être une curiosité mathématique. Le télescope Event Horizon a publié en 2019 l'image de l'ombre de M87*, puis celle de Sagittarius A* en 2022. On y voit un cercle sombre entouré d'un anneau. La lumière peut tourner autour du trou à la distance $1{,}5\\,R\_S$, au [sommet de la colline](../tests/#l-ellipse-qui-tourne). Un rayon venu de loin qui passe plus près y tombe. Et depuis 2015, on les **entend** se rencontrer&nbsp;: c'est le sujet de la [dernière page](../ondes/).

## À retenir

1. Sur la carte de Kruskal, la lumière va partout à 45°, et l'on voit d'un coup d'œil qui peut rejoindre qui.
2. La singularité n'est pas un lieu, c'est une date.
3. Le trou de ver existe dans l'équation, mais il se referme avant qu'on l'ait traversé. Un vrai trou noir n'en a pas.
4. L'horizon naît au centre et grandit, avant l'arrivée de la matière. **Aucune mesure locale ne le révèle.**
5. Plus un trou noir est gros, moins il est dense.

La version détaillée, avec les calculs, est dans [mes notes, partie 4 (PDF)](http://cordier-phychi.toile-libre.org/phy/Relativite_files/Partie%204.pdf).

<script src="/js/dynsys.js"></script>
<script src="/js/tqc/commun.js"></script>
<script src="/js/relat/outils.js"></script>
<script src="/js/relatge/outils.js"></script>
<script src="/js/relatge/derriere-horizon.js"></script>
<script type="module" src="/js/relatge/espace.js"></script>
