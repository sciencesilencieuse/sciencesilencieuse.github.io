+++
title = "Paraboles"
date = 2021-03-06T14:20:50+01:00
weight = 5
csscommun = ["maths.css", "dyn.css", "cellules.css", "coriolis.css"]
+++

# Chutes libres et paraboles

Un feu d'artifice explose&nbsp;: où se placer pour ne rien recevoir&nbsp;? Sous quel angle lancer pour envoyer le plus loin possible&nbsp;? Ces questions se règlent à coups de dérivées. Elles se règlent aussi avec un cercle qui tombe, une feuille de papier pliée et un triangle. C'est ce chemin-là que l'on suit ici.


## Avancer et tomber à la fois

Une pomme pend à une branche. On la vise avec une balle, en ligne droite. Mais elle se décroche à l'instant même du tir. Faut-il viser plus bas&nbsp;?

<div class="dyn-fig">
<div class="fig-titre">La pomme qui se décroche</div>
<div class="pa-cible"></div>
<p class="dyn-cap">Les flèches bleues mesurent, au même instant, la chute de la balle sous sa ligne de visée et celle de la pomme.</p>
</div>

Non&nbsp;: il faut viser **droit sur la pomme**. La balle passe sous la ligne de visée, mais la pomme tombe elle aussi, et exactement d'autant. Elles se rencontrent quelle que soit la vitesse du tir. La chute ne dépend ni de la masse, ni de la vitesse avec laquelle on avance.

Retenons cette façon de voir, car toute la suite en découle&nbsp;: **un projectile avance en ligne droite, et tombe en même temps**. Pour qui tombe avec lui, il ne fait qu'avancer tout droit.

<details class="encadre">
<summary class="encadre-titre">Pourquoi une parabole&nbsp;?</summary>

Au bout d'un temps $t$, un projectile lancé à la vitesse $v\_0$ sous l'angle $\alpha$ a avancé de ${v\_0 t}$ le long de sa ligne de visée, et il est tombé de ${\tfrac12 g t^2}$. Ses coordonnées sont donc

$$x = v\_0\cos\alpha\\;t, \qquad y = v\_0\sin\alpha\\;t - \tfrac12\\,g\\,t^2.$$

On avance régulièrement, mais on tombe comme le carré du temps, donc comme le carré de la distance parcourue. En remplaçant $t$ par ${x/(v\_0\cos\alpha)}$, on obtient

$$y = x\tan\alpha - \frac{g\\,x^2}{2\\,v\_0^2\cos^2\alpha},$$

qui est l'équation d'une parabole.

</details>


## La parabole de sûreté

{{< youtube-plus id="Un5roSKDusQ" ratio="16x9" width="800" shadow=true rounded=true >}}

### Où se mettre à l'abri&nbsp;?

Des projectiles partent tous du même point, à la même vitesse, dans toutes les directions. Chacun décrit sa propre parabole. Ensemble, ils dessinent un dôme.

<div class="dyn-fig">
<div class="fig-titre">Une gerbe et son dôme</div>
<div class="pa3-gerbe"></div>
<p class="dyn-cap">Le mât doré s'arrête à la hauteur du dôme&nbsp;: au-dessus de lui, on ne risque rien. On peut tourner la scène à la souris ou au doigt.</p>
</div>

Le profil de ce dôme s'appelle la **parabole de sûreté**. Au-dessus, aucun projectile ne passe jamais. En dessous, tout point peut être touché. Reste à comprendre pourquoi c'est encore une parabole.

### Un cercle qui grandit en tombant

Regardons la gerbe en tombant avec elle. Pour nous, la pesanteur a disparu. Chaque projectile s'éloigne tout droit, à la même vitesse que les autres. À chaque instant, ils sont donc tous sur un même cercle, qui grandit régulièrement. Revenons au sol&nbsp;: c'est le même cercle, mais **son centre tombe comme une pierre**.

<div class="dyn-fig">
<div class="fig-titre">Des dizaines de paraboles, ou un seul cercle</div>
<div class="pa-cercle"></div>
<p class="dyn-cap">Projectiles lancés à 7&nbsp;m/s. Les cercles clairs montrent les positions tous les dixièmes de seconde.</p>
</div>

Être à l'abri, c'est ne jamais être rattrapé par ce cercle. Au début, il grandit plus vite qu'il ne tombe, et il gagne du terrain vers le haut. Mais sa chute s'accélère, alors que son rayon augmente toujours au même rythme. Il finit par descendre tout entier. La parabole de sûreté est la trace de ses avancées les plus lointaines.

<div class="bloc bloc-prop">
<div class="bloc-titre">Parabole de sûreté</div>

Des projectiles lancés à la vitesse $v\_0$ depuis l'origine restent sous la courbe

$$y = h - \frac{x^2}{4h}, \qquad\text{avec } h = \frac{v\_0^2}{2g}.$$

La hauteur $h$ est celle qu'atteint un tir vertical. Au sol, aucun projectile ne va plus loin que $2h$.

</div>

Le dôme est donc deux fois plus large de chaque côté qu'il n'est haut, quelle que soit la vitesse.

<details class="encadre">
<summary class="encadre-titre">Le calcul avec le cercle</summary>

Au temps $t$, le cercle a pour rayon $v\_0t$ et pour centre le point d'altitude ${-\tfrac12 gt^2}$. Son équation est

$$x^2 + \left(y + \tfrac12\\,g\\,t^2\right)^2 = v\_0^2\\,t^2.$$

Pour un point $(x\\,; y)$ donné, c'est une équation du second degré en $t^2$&nbsp;:

$$\tfrac14\\,g^2\\,t^4 + \left(g\\,y - v\_0^2\right)t^2 + x^2 + y^2 = 0.$$

Le point est à l'abri si elle n'a pas de solution. La frontière correspond au discriminant nul&nbsp;: ${(g\\,y - v\_0^2)^2 = g^2\\,(x^2+y^2)}$. On développe, les termes en $y^2$ disparaissent, et il reste ${y = \dfrac{v\_0^2}{2g} - \dfrac{g\\,x^2}{2\\,v\_0^2}}$.

</details>

<details class="encadre">
<summary class="encadre-titre">Le calcul avec les angles</summary>

On peut aussi se placer à une distance $x$ et chercher l'angle qui fait passer le projectile le plus haut possible. Comme ${1/\cos^2\alpha = 1 + \tan^2\alpha}$, l'altitude au-dessus de $x$ vaut

$$y = x\tan\alpha - \frac{g\\,x^2}{2\\,v\_0^2}\left(1+\tan^2\alpha\right).$$

C'est un trinôme en $\tan\alpha$, maximal pour ${\tan\alpha = \dfrac{v\_0^2}{g\\,x}}$. On remplace, et l'on retrouve la même courbe.

</details>

### La roue mouillée

L'idée du cercle vient à bout de problèmes d'apparence bien plus compliquée. Une roue de vélo mouillée tourne vite, et projette des gouttes tout autour d'elle. Jusqu'où montent-elles&nbsp;?

<div class="dyn-fig">
<div class="fig-titre">Les gouttes d'une roue</div>
<div class="pa-roue"></div>
<p class="dyn-cap">Roue de 33&nbsp;cm de rayon. Toutes les gouttes représentées se détachent au même instant. La hauteur maximale est mesurée depuis l'axe de la roue.</p>
</div>

Chaque goutte part du bord, dans le sens de la rotation. Pour qui tombe avec elles, elles s'éloignent toutes de la même façon&nbsp;: elles forment **encore un cercle qui grandit**. Il part simplement du rayon $R$ de la roue au lieu de partir de zéro. Le théorème de Pythagore donne son rayon au temps $t$&nbsp;: ${\sqrt{R^2 + v\_0^2t^2}}$. La frontière est la même parabole, remontée de ${\dfrac{g\\,R^2}{2\\,v\_0^2}}$.

### Une corde tendue

Voici la preuve la plus élégante. Elle repose sur la définition géométrique d'une parabole&nbsp;: c'est l'ensemble des points **aussi éloignés d'un point**, le foyer, **que d'une droite**, la directrice.

Toutes les trajectoires de la gerbe ont un secret en commun&nbsp;: **la même directrice**, à la hauteur $h$. Cette droite marque l'altitude où toute l'énergie du projectile serait rangée en hauteur. Tous partent avec la même énergie, donc tous ont la même.

Quant aux foyers, le point de départ $O$ est sur chaque trajectoire, à la distance $h$ de la directrice. Il est donc aussi à la distance $h$ de chaque foyer. **Les foyers sont sur un cercle** centré en $O$, de rayon $h$.

<div class="dyn-fig">
<div class="fig-titre">Le chemin direct et le détour</div>
<div class="pa-foyer"></div>
<p class="dyn-cap">En bleu, la trajectoire, de foyer F. En vert plein, la directrice commune, à la hauteur <i>h</i>&nbsp;; en vert tireté, la droite située à la hauteur 2<i>h</i>. Les segments de même couleur ont la même longueur.</p>
</div>

Allons de $O$ à un point $M$ de la trajectoire en passant par le foyer. Un détour est toujours plus long que la ligne droite&nbsp;: ${OM \leqslant OF + FM}$. Mais $OF$ vaut $h$, comme $HK$, et $FM$ vaut $MH$. Le détour a donc la longueur $MK$, qui est la distance de $M$ à la droite du haut.

Chaque point atteint est ainsi plus proche de $O$ que de cette droite. Et la frontière, où les deux distances sont égales, est par définition **une parabole de foyer $O$**. On la touche quand il n'y a plus de détour, c'est-à-dire quand $O$, $F$ et $M$ sont alignés, comme sur une corde tendue.

### Une parabole en papier

Prenez une feuille, marquez un point $F$ près du bord, puis repliez la feuille pour amener un point du bord sur $F$. Dépliez, et recommencez avec un autre point du bord. Au bout d'une vingtaine de plis, une courbe apparaît.

<div class="dyn-fig">
<div class="fig-titre">Le pliage</div>
<div class="pa-pli"></div>
<p class="dyn-cap">Le bord de la feuille sert de directrice. Le pli est la droite violette, le rabat est en jaune foncé.</p>
</div>

Le pli est l'axe de symétrie entre $H$ et $F$. Tous ses points sont donc aussi loin de l'un que de l'autre. Un seul est juste au-dessus de $H$, donc à égale distance de $F$ et du **bord**&nbsp;: c'est $M$, l'unique point du pli situé sur la parabole. Le pli ne fait que la frôler&nbsp;: c'est une **tangente**.

Et comme le pli est un axe de symétrie, il coupe en deux l'angle $\widehat{HMF}$. Un rayon qui descend tout droit vers la parabole y rebondit donc vers $F$. C'est le principe des antennes paraboliques et des fours solaires.

### Viser juste

Les tangentes au dôme et cette histoire d'angle coupé en deux donnent une règle de tir d'une grande simplicité.

<div class="dyn-fig">
<div class="fig-titre">Deux tirs pour une cible</div>
<div class="pa-viser"></div>
<p class="dyn-cap">Déplacez la cible à la souris ou au doigt. La droite violette coupe en deux l'angle entre la verticale et la direction de la cible.</p>
</div>

Une cible sous le dôme peut être touchée de deux façons, par un tir tendu ou par un tir en cloche. Les deux directions sont placées symétriquement de part et d'autre de la **bissectrice entre la verticale et la cible**. Si l'on éloigne la cible, elles se rapprochent. Sur la parabole de sûreté, elles se confondent. Au-delà, il n'y a plus rien à faire.

D'où la règle&nbsp;: pour toucher une cible en limite de portée, **viser à mi-chemin entre la cible et la verticale**. Pour une cible au sol, à l'horizontale, cela fait 45°. Pour une cible en hauteur, il faut viser plus haut, et pour une cible en contrebas, plus bas.


## Lancer le plus loin possible

{{< youtube-plus id="I9HfX9-3oRk" ratio="16x9" width="800" shadow=true rounded=true >}}

### Pourquoi 45°&nbsp;?

Pour aller loin, il faut avancer vite **et** rester longtemps en l'air. Un tir trop tendu avance vite, mais retombe aussitôt. Un tir trop vertical vole longtemps, mais n'avance pas. La portée est le produit de ces deux qualités. À vitesse de lancer fixée, elles se partagent un même budget, et le produit est maximal quand le partage est égal, à 45°.

Cela suppose de lancer depuis le sol. Et si l'on part d'une certaine hauteur, comme au lancer du poids&nbsp;? La chute depuis cette hauteur offre du temps de vol gratuit. Autant dépenser un peu plus pour avancer&nbsp;: il faut tirer **plus tendu**. De combien&nbsp;?

### Une portée qui se lit comme une aire

Traçons les vitesses au lieu de la trajectoire. Au départ, le projectile a la vitesse $\vec v\_0$. À l'arrivée, il a la vitesse $\vec v\_P$. Entre les deux, la pesanteur a ajouté une vitesse verticale ${\vec g\\,t\_P}$. Ces trois flèches forment un triangle.

<div class="dyn-fig">
<div class="fig-titre">La trajectoire et le triangle des vitesses</div>
<div class="pa-portee"></div>
<p class="dyn-cap">Lancer à 10&nbsp;m/s. En bleu la vitesse au départ, en rose la vitesse à l'arrivée, en doré la vitesse prise en tombant. En vert tireté, le meilleur tir possible depuis cette hauteur.</p>
</div>

L'aire de ce triangle est la moitié du produit de sa base dorée, qui grandit avec la **durée du vol**, par sa largeur, qui est la **vitesse horizontale**. Or ces deux facteurs multipliés donnent justement la distance parcourue. **La portée se lit dans l'aire du triangle**&nbsp;: plus il est grand, plus on va loin.

Il ne reste qu'à agrandir ce triangle. La longueur du côté bleu est imposée&nbsp;: c'est la vitesse du lancer. Celle du côté rose aussi, car la vitesse d'arrivée ne dépend que de l'énergie, donc de la hauteur de départ, [pas de l'angle](../energie/#peu-importe-le-chemin). On a donc deux tiges de longueurs fixes, articulées en un point. Quand le triangle est-il le plus grand&nbsp;? Quand les deux tiges sont **à angle droit**.

<div class="bloc bloc-theo">
<div class="bloc-titre">Portée maximale</div>

Pour un lancer à la vitesse $v\_0$ depuis une hauteur $H$, la portée est maximale quand la vitesse d'arrivée est perpendiculaire à la vitesse de départ. Elle vaut alors

$$x\_\text{max} = \frac{v\_0\\,v\_P}{g}, \qquad\text{avec } v\_P = \sqrt{v\_0^2 + 2gH},$$

et l'angle du lancer est donné par ${\tan\alpha = v\_0/v\_P}$.

</div>

Si l'on part du sol, les deux vitesses sont égales, et l'angle vaut 45°. Plus on part de haut, plus la vitesse d'arrivée l'emporte, et plus l'angle diminue.

<details class="encadre">
<summary class="encadre-titre">Le calcul</summary>

L'aire du triangle s'écrit de deux façons. Avec la base verticale ${g\\,t\_P}$ et la largeur ${v\_0\cos\alpha}$, elle vaut

$$\mathcal A = \tfrac12\\,g\\,t\_P\times v\_0\cos\alpha = \tfrac12\\,g\\,x\_P,$$

car ${x\_P = v\_0\cos\alpha\\;t\_P}$ est la portée. Avec les deux côtés $v\_0$ et $v\_P$, qui font entre eux un angle $\varphi$, elle vaut

$$\mathcal A = \tfrac12\\,v\_0\\,v\_P\sin\varphi.$$

On égale les deux&nbsp;: ${x\_P = v\_0 v\_P\sin\varphi/g}$. Et la conservation de l'énergie, ${\tfrac12 mv\_0^2 + mgH = \tfrac12 mv\_P^2}$, fixe $v\_P$. La portée est donc maximale pour ${\varphi = 90°}$.

</details>

<div class="encadre">
<div class="encadre-titre">Dans la vraie vie</div>

Au lancer du poids, la boule part à 2&nbsp;m de haut et à 14&nbsp;m/s environ. L'angle idéal est alors de 42°, pour une portée de 22&nbsp;m. Les athlètes lancent pourtant à moins de 40°&nbsp;: le bras pousse mieux vers l'avant que vers le haut, et mieux vaut perdre quelques degrés que de la vitesse.

L'air change aussi la donne. En 1918, le canon qui bombardait Paris à 120&nbsp;km de distance tirait à plus de 50°. Le but était d'atteindre au plus vite les hautes altitudes, où l'air très mince ne freine presque plus l'obus. Sans atmosphère, celui-ci aurait porté à plus de 250&nbsp;km.

</div>

<script src="/js/dynsys.js"></script>
<script src="/js/tqc/commun.js"></script>
<script src="/js/meca/outils.js"></script>
<script src="/js/paraboles.js"></script>
{{< script "js/paraboles3d.js" "module" >}}
