+++
title = "Arcs-en-ciel"
date = 2026-12-30T12:00:00+01:00
weight = 1
csscommun = ["maths.css", "dyn.css"]
+++

<style>
.dyn-btns button[aria-pressed="true"] { background: #E0ECF7; }
.tableau-etroit table { width: auto; margin: 0 auto; }
@media (max-width: 480px) { #body-inner .anchor { display: none; } }
</style>

# Arcs-en-ciel

Un arc-en-ciel n'est pas un objet posé dans le paysage&nbsp;: c'est un ensemble de directions. Chaque goutte de pluie éclairée par le Soleil renvoie de la lumière un peu partout, mais surtout à 42° de la direction d'où elle vient, et cet angle dépend un peu de la couleur. On voit du rouge là où les gouttes sont dans la bonne direction pour nous envoyer du rouge. Deux personnes côte à côte ne voient donc pas le même arc.

La vidéo construit l'arc-en-ciel avec de petites modélisations en VPython, un ingrédient à la fois&nbsp;: les réfractions et la réflexion, la dispersion des couleurs, puis l'angle maximal où les rayons s'accumulent. Elle va jusqu'au cercle complet que l'on voit parfois d'avion et au second arc. Les [programmes](https://www.glowscript.org/#/user/cordier.info/folder/arcs-en-ciel/) sont en ligne et modifiables.

{{< youtube-plus id="AmoV0LIUjTk" ratio="16x9" width="800" shadow="true" rounded="true" >}}

Les animations qui suivent en reprennent les deux idées&nbsp;: ce qui se passe dans une goutte, puis ce que l'on voit quand il y en a des millions.

## Dans une goutte

Un rayon qui entre dans une goutte se réfracte, se réfléchit au fond, puis se réfracte en sortant. Notons $i$ l'angle d'incidence et $r$ l'angle de réfraction, avec $\sin i = n\sin r$. Le rayon tourne de $i - r$ à l'entrée, de $180° - 2r$ au fond et de $i - r$ à la sortie. L'angle entre le rayon qui ressort et la direction d'où il vient est ce qui manque pour un demi-tour&nbsp;:

<p>$$\theta = 180° - \bigl[2(i - r) + 180° - 2r\bigr] = 4r - 2i.$$</p>

Déplacez le rayon&nbsp;: quand il entre de plus en plus loin de l'axe, $\theta$ augmente, passe par un maximum, puis diminue.

<div class="dyn-fig">
<div class="fig-titre">Un rayon blanc dans une goutte d'eau</div>
<div class="oa-goutte"></div>
<p class="dyn-cap">À gauche, le trajet du rouge et celui du violet, que l'eau réfracte un peu plus. À droite, l'angle de sortie selon la hauteur à laquelle le rayon est entré. Le faisceau rouge montre où les rayons se serrent.</p>
</div>

<div class="bloc bloc-prop">
<div class="bloc-titre">Angle de l'arc-en-ciel</div>

L'angle $\theta$ est maximal quand $\cos^2 i = \dfrac{n^2 - 1}{3}$. Pour le rouge ($n \approx 1{,}331$), il vaut environ 42,3°&nbsp;; pour le violet ($n \approx 1{,}343$), environ 40,5°.

</div>

<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>

Au maximum, $\mathrm d\theta = 4\\,\mathrm dr - 2\\,\mathrm di = 0$, donc $\mathrm di = 2\\,\mathrm dr$. En différentiant $\sin i = n\sin r$, on a $\cos i\\,\mathrm di = n\cos r\\,\mathrm dr$, d'où $2\cos i = n\cos r$. On élève au carré, et on remplace $n^2\cos^2 r = n^2 - n^2\sin^2 r = n^2 - \sin^2 i = n^2 - 1 + \cos^2 i$&nbsp;: il vient $4\cos^2 i = n^2 - 1 + \cos^2 i$.

</div>

Le programme de la vidéo ne connaît pas cette formule&nbsp;: il lance des rayons dans une goutte et retient le plus grand angle rencontré. L'indice de l'eau y suit la loi de Cauchy, $n = 1{,}323 + 3850/\lambda^2$ avec $\lambda$ en nanomètres.

<div class="tableau-etroit">

| longueur d'onde | angle maximal |
|:-:|:-:|
| 450&nbsp;nm | 40,79° |
| 520&nbsp;nm | 41,47° |
| 570&nbsp;nm | 41,81° |
| 600&nbsp;nm | 41,98° |
| 650&nbsp;nm | 42,21° |
| 750&nbsp;nm | 42,54° |

</div>

**Pourquoi un maximum fait-il un arc&nbsp;?** Près d'un maximum, une courbe est plate&nbsp;: des rayons entrés à des hauteurs assez différentes ressortent presque tous dans la même direction. La lumière s'y accumule. Aux autres angles, elle est étalée. Comme le maximum n'est pas au même angle pour toutes les couleurs, les accumulations ne se superposent pas, et le blanc se sépare. En dessous de 42°, toutes les couleurs sont présentes, moins intenses et mélangées&nbsp;: l'intérieur de l'arc est blanchâtre, plus clair que l'extérieur.

Avec **deux réflexions** dans la goutte, l'angle passe par un minimum, vers 51°, et le violet sort plus loin que le rouge. C'est l'**arc secondaire**, plus pâle, aux couleurs inversées. Entre 42° et 51°, ni une ni deux réflexions ne peuvent envoyer de lumière&nbsp;: c'est la **bande sombre d'Alexandre**, du nom d'Alexandre d'Aphrodise qui l'a décrite vers l'an 200.

**Pourquoi le second arc est-il plus pâle&nbsp;?** À chaque rencontre avec la surface, la lumière se partage entre une part réfléchie et une part réfractée, données par les coefficients de Fresnel. Sous l'incidence de l'arc principal, environ 6&nbsp;% sont réfléchis et 94&nbsp;% traversent. Il faut entrer, se réfléchir une fois et sortir&nbsp;: il reste $0{,}94 \times 0{,}06 \times 0{,}94 \approx 5\\,\\%$ de la lumière reçue. Pour l'arc secondaire, les rayons arrivent plus rasants, 16&nbsp;% sont réfléchis, mais il faut deux réflexions&nbsp;: $0{,}84 \times 0{,}16 \times 0{,}16 \times 0{,}84 \approx 2\\,\\%$. Cette lumière est en plus étalée sur un arc plus large.

## Dans le ciel

L'angle de 42° se mesure à partir du **point antisolaire**, la direction exactement opposée au Soleil, où se trouve l'ombre de votre tête. Toutes les gouttes situées à 42° de cette direction envoient du rouge vers votre œil, qu'elles soient à dix mètres ou à un kilomètre. L'ensemble de ces directions est un cône dont votre œil est le sommet, et un cône vu de son sommet est un cercle.

<div class="dyn-fig">
<div class="fig-titre">Le cône de l'arc-en-ciel, vu de l'extérieur</div>
<div class="oa-cone"></div>
<p class="dyn-cap">La pluie tombe, et une goutte n'est colorée que pendant qu'elle traverse le cône&nbsp;: les gouttes passent, l'arc reste. Trois d'entre elles sont grossies, avec la lumière qu'elles reçoivent et la couleur qu'elles nous envoient. On tourne la scène à la souris ou au doigt&nbsp;; un double-clic ramène la vue de départ.</p>
</div>

Voici maintenant ce que voit l'œil placé au sommet du cône.

<div class="dyn-fig">
<div class="fig-titre">Un ciel de pluie, goutte après goutte</div>
<div class="oa-ciel"></div>
<p class="dyn-cap">Chaque point est une goutte tirée au hasard, colorée selon la lumière qu'elle envoie vers l'observateur. Aucun arc n'est dessiné&nbsp;: il apparaît. L'arc secondaire et la bande sombre viennent du même calcul.</p>
</div>

- **Le sol coupe le cercle.** Le point antisolaire est sous l'horizon, d'autant plus bas que le Soleil est haut. Au-delà de 42°, tout l'arc est sous l'horizon&nbsp;: en France, on ne voit pas d'arc-en-ciel à midi en été.
- **Depuis un avion**, il y a des gouttes au-dessous de soi, et le cercle est entier.
- **La lumière de l'arc est polarisée.** À travers un [polariseur](../polarisation/), une partie de l'arc disparaît, et la partie effacée tourne avec lui.

<div class="encadre">
<div class="encadre-titre">Pourquoi l'arc est polarisé</div>

Au fond de la goutte, le rayon de l'arc-en-ciel arrive avec un angle de 40°. Or, de l'eau vers l'air, une lumière dont le champ vibre dans le plan de la figure ne se réfléchit pas du tout sous un angle de 37° (c'est l'[angle de Brewster](../polarisation/#le-reflet)). On en est si près que cette polarisation est presque absente du rayon réfléchi. L'autre, perpendiculaire au plan de la figure, domine&nbsp;: dans le ciel, le champ vibre **le long de l'arc**, et la lumière est polarisée à plus de 90&nbsp;%.

</div>

## Sources

> Descartes, R. *Les Météores*, discours huitième (1637).<br>
 Nussenzveig, H. M. «&nbsp;The Theory of the Rainbow&nbsp;», *Scientific American* 236, 116 (1977).<br>
 Minnaert, M. *The Nature of Light and Colour in the Open Air*, Dover (1954).

<script src="/js/dynsys.js"></script>
{{< script "js/optique/commun.js" >}}
{{< script "js/optique/arcenciel.js" >}}
{{< script "js/optique/arcenciel3d.js" "module" >}}
{{< script "js/legendes.js" >}}
