+++
title = "La route vers le chaos"
date = 2026-12-31T12:00:00+01:00
weight = 2
csscommun = ["maths.css", "dyn.css", "tqc.css", "chaos.css"]
+++

# La route vers le chaos

Une règle d'une ligne, sans aucun hasard, peut produire une suite de nombres que personne ne sait prévoir. Cette page suit le chemin qui mène du calme au chaos, et finit sur une surprise&nbsp;: ce chemin est le même partout, au nombre près.

Elle reprend la première moitié de cette vidéo.

{{< youtube-plus id="wkYMWw_NKoQ" ratio="16x9" width="800" shadow=true rounded=true >}}

## La touche cos

Prenez une calculatrice en radians, tapez un nombre quelconque, puis appuyez sur la touche **cos**, encore et encore. Le résultat finit toujours par se figer sur $0{,}739085\ldots$ Pourquoi&nbsp;?

<div class="dyn-fig">
<div class="fig-titre">Appuyer sans fin sur la même touche</div>
<div class="ro-cos"></div>
<p class="dyn-cap">Chaque appui dessine deux traits&nbsp;: on monte jusqu'à la courbe pour lire le cosinus, puis on va jusqu'à la diagonale pour remettre le résultat à l'entrée.</p>
</div>

Ce dessin s'appelle une **toile d'araignée**. Là où la courbe croise la diagonale, le nombre qui sort est celui qui est entré&nbsp;: c'est un **point fixe**. Reste à savoir s'il attire ou s'il repousse, et cela ne dépend que de la pente de la courbe à cet endroit.

<div class="dyn-gal ch-quatre">
<figure><div class="ro-pente" data-a="0.6"></div><figcaption><b>pente 0,6</b><br>on arrive en escalier</figcaption></figure>
<figure><div class="ro-pente" data-a="-0.7"></div><figcaption><b>pente −0,7</b><br>on arrive en spirale</figcaption></figure>
<figure><div class="ro-pente" data-a="1.4"></div><figcaption><b>pente 1,4</b><br>on s'enfuit en escalier</figcaption></figure>
<figure><div class="ro-pente" data-a="-1.3"></div><figcaption><b>pente −1,3</b><br>on s'enfuit en spirale</figcaption></figure>
</div>

À chaque tour, l'écart au point fixe est multiplié par la pente. **Entre −1 et 1, l'écart fond&nbsp;; au-delà, il grandit.** Pour le cosinus, la pente vaut environ $-0{,}67$&nbsp;: on arrive en spirale, d'où que l'on parte.

## Des libellules dans un étang

Changeons de règle. Une population de libellules se reproduit chaque année. Peu nombreuses, elles se multiplient par $r$. Trop nombreuses, elles manquent de place et de nourriture. En notant $x\_n$ la population de l'année $n$, rapportée au maximum possible, la règle la plus simple est l'**application logistique**&nbsp;:

$$x\_{n+1} = r\\,x\_n\\,(1 - x\_n).$$

Sa courbe est une bosse. Le nombre $r$, entre $0$ et $4$, règle la hauteur de cette bosse.

<div class="dyn-fig">
<div class="fig-titre">Un étang, une règle</div>
<div class="ro-pop"></div>
<p class="dyn-cap">En haut, l'étang. À gauche, la toile d'araignée&nbsp;; à droite, la population année après année. Essayez les cinq boutons, de l'extinction au chaos.</p>
</div>

Quand $r$ augmente, l'étang se vide, puis trouve un équilibre, puis hésite entre deux valeurs, puis entre quatre. Après $r \approx 3{,}57$, plus rien ne se répète.

## Est-ce encore une loi&nbsp;?

Voici deux suites. L'une est tirée au sort. L'autre obéit à la règle des libellules, avec $r = 4$.

<div class="dyn-fig">
<div class="fig-titre">Le hasard ou la loi&nbsp;?</div>
<div class="ro-hasard"></div>
<p class="dyn-cap">Faites votre choix, puis appuyez sur le premier bouton&nbsp;: chaque valeur est placée face à celle qui la suit.</p>
</div>

Dans l'ordre du temps, on ne peut pas trancher. Mais dans la suite chaotique, chaque valeur décide de la suivante, et le dessin le trahit. **Le chaos n'est pas du hasard&nbsp;: c'est une loi qui en a l'air.**

## Le figuier

Rassemblons tout. Pour chaque $r$, on laisse la population s'installer, puis on marque toutes les valeurs qu'elle visite. Une valeur donne un point, un cycle de deux en donne deux, le chaos remplit une colonne entière. Ce diagramme est surnommé **le figuier**, traduction du nom de Mitchell Feigenbaum, que l'on retrouvera plus bas.

<div class="dyn-fig">
<div class="fig-titre">Plonger dans le figuier</div>
<div class="ro-figuier"></div>
<p class="dyn-cap">Cliquez n'importe où pour agrandir. «&nbsp;Plonger dans une copie&nbsp;» vise une fenêtre claire au milieu du chaos&nbsp;: un petit figuier complet s'y cache.</p>
</div>

Chaque branche se divise, et ses branches se divisent à leur tour, de plus en plus vite. Au milieu du chaos s'ouvrent des bandes claires où l'ordre revient. Et dans ces bandes, tout recommence en miniature.

## Pourquoi les branches se dédoublent

Tout vient de la pente. Monter la bosse, c'est raidir la courbe au point d'équilibre. La pente y vaut $2 - r$&nbsp;: elle atteint $-1$ quand $r = 3$. Au-delà, l'équilibre repousse. La population saute d'un côté à l'autre, sans pouvoir s'échapper&nbsp;: elle alterne entre deux valeurs.

<div class="dyn-fig">
<div class="fig-titre">La même histoire, deux fois plus loin</div>
<div class="ro-iterees"></div>
<p class="dyn-cap">Points pleins&nbsp;: équilibres qui attirent, avec leur tangente. Points creux&nbsp;: équilibres qui repoussent. Choisissez «&nbsp;deux&nbsp;», puis augmentez <i>r</i>.</p>
</div>

Regardons une année sur deux. Les deux valeurs du cycle sont alors deux points fixes ordinaires. En augmentant encore $r$, leur pente descend à son tour jusqu'à $-1$, et chacun se dédouble&nbsp;: quatre valeurs, puis huit, puis seize. Plus on compose la règle avec elle-même, plus la courbe est accidentée, et plus il est facile d'atteindre la pente fatale. Les dédoublements se bousculent, jusqu'à être une infinité en $r\_\infty \approx 3{,}5699$.

## Deux voisins qui se perdent de vue

Que devient une erreur minuscule sur le point de départ&nbsp;?

<div class="dyn-fig">
<div class="fig-titre">Un écart d'un millionième</div>
<div class="ro-voisins"></div>
<p class="dyn-cap">En haut, deux populations presque égales au départ. En bas, leur écart&nbsp;: chaque graduation le multiplie par dix mille. Les pointillés montrent un écart qui double chaque année.</p>
</div>

Pour $r = 4$, l'écart double en moyenne à chaque génération. Mille fois plus de précision au départ ne fait donc gagner que dix générations, car $2^{10} \approx 1000$. **Chaque génération consomme un peu de la précision du départ, et quand il n'en reste plus, on ne prévoit plus rien.**

<div class="bloc bloc-def">
<div class="bloc-titre">Chaos</div>

Un comportement est **chaotique** quand il obéit à une loi sans hasard, qu'il ne se répète jamais, et que deux départs voisins finissent par donner des suites très différentes.

</div>

## Le calme avant les bouffées

La plus large des bandes claires commence en $r = 1 + \sqrt 8 \approx 3{,}8284$, avec un cycle de trois. Juste avant ce seuil, la population hésite&nbsp;: de longues périodes presque régulières, coupées de bouffées de chaos.

<div class="dyn-fig">
<div class="fig-titre">Coincé dans un goulot</div>
<div class="ro-goulot"></div>
<p class="dyn-cap">En vert, les périodes calmes&nbsp;; en magenta, les bouffées. En bas, on regarde une génération sur trois&nbsp;: la courbe frôle la diagonale, et la population se faufile à petits pas dans l'espace qui reste.</p>
</div>

Le cycle de trois n'existe pas encore, mais il ne manque presque rien. Dans le passage étroit, chaque pas est minuscule, et la population semble immobile. Puis elle sort, erre un moment, et y retombe. Plus on s'éloigne du seuil, plus le goulot est large et plus les bouffées sont fréquentes. C'est une seconde route vers le chaos, l'**intermittence**.

## Le figuier est partout

Y a-t-il quelque chose de magique dans cette parabole&nbsp;? Remplaçons-la.

<div class="dyn-fig">
<div class="fig-titre">Changer la bosse</div>
<div class="ro-bosses"></div>
<p class="dyn-cap">Une sinusoïde, une bosse de travers, un creux&nbsp;: le figuier se déforme, mais ses branches sont dans le même ordre. Seule la pointe fait exception.</p>
</div>

Seul compte le sommet arrondi. Mieux&nbsp;: mesurons l'écart entre deux dédoublements, et divisons-le par le suivant. Quelle que soit la bosse, on tend vers le même nombre. C'est la découverte de Mitchell Feigenbaum, dans les années 1970.

<div class="bloc bloc-prop">
<div class="bloc-titre">Constantes de Feigenbaum</div>

Pour toute bosse lisse au sommet arrondi comme celui d'une parabole, les écarts entre dédoublements successifs sont divisés à la longue par $\delta = 4{,}669\ldots$, et la taille des fourches par $|\alpha| = 2{,}502\ldots$

</div>

## Pourquoi le même nombre&nbsp;?

Plaçons-nous au seuil du chaos. Prenons la courbe d'une année sur deux, et regardons le petit carré autour de son sommet&nbsp;: on y voit la bosse de départ, en plus petit et à l'envers. Agrandissons-le, retournons-le, et recommençons. C'est la **renormalisation**.

<div class="dyn-fig">
<div class="fig-titre">Trois bosses, une seule limite</div>
<div class="ro-renorm"></div>
<p class="dyn-cap">À gauche, la parabole itérée et le carré que l'on agrandit. À droite, le résultat pour trois bosses différentes&nbsp;: au bout de quelques étapes, on ne les distingue plus.</p>
</div>

À chaque étape, on ne garde qu'un voisinage plus étroit du sommet. La forme générale de la bosse est oubliée, et tous les sommets arrondis se ressemblent. **Il ne reste qu'une courbe, la même pour toutes, et ses nombres sont donc les mêmes pour toutes.**

<details class="encadre calcul">
<summary class="encadre-titre">Calculer α à la main</summary>

La courbe limite $g$ ne change plus quand on la renormalise&nbsp;: elle vérifie ${g(x) = \alpha\\,g\big(g(x/\alpha)\big)}$. On impose ${g(0) = 1}$ et on cherche ${g(x) \approx 1 + c\_2x^2 + c\_4x^4}$. En identifiant les premiers coefficients, on obtient

$$\begin{aligned}1 &= \alpha\\,(1 + c\_2 + c\_4),\\\\ c\_2 &= \frac{2c\_2^2 + 4c\_2c\_4}{\alpha},\\\\ c\_4 &= \frac{c\_2^3 + 6c\_2^2c\_4 + 2c\_2c\_4 + 4c\_4^2}{\alpha^3}.\end{aligned}$$

La solution est $c\_2 \approx -1{,}522$, $c\_4 \approx 0{,}128$ et $\alpha \approx -2{,}534$. Avec trois termes seulement, on est à un peu plus de 1&nbsp;% de la vraie valeur, $-2{,}5029$.

</details>

## Le figuier vu d'en haut

Le figuier a un cousin célèbre, et l'on peut les faire se rencontrer. En changeant seulement d'unité, la règle des libellules devient «&nbsp;élever au carré, puis ajouter $c$&nbsp;»&nbsp;:

$$z \longmapsto z^2 + c.$$

C'est celle de l'[ensemble de Mandelbrot](../../../maths/arithmetique/complexes/#ensemble-de-mandelbrot), où $c$ n'est plus un réglage sur une droite, mais un point dans un plan. Posons cet ensemble à plat, et dressons le figuier dessus.

<div class="dyn-fig">
<div class="fig-titre">Le figuier sur l'ensemble de Mandelbrot</div>
<div class="ro-mandel"></div>
<p class="dyn-cap">À chaque point du sol correspond un réglage&nbsp;; au-dessus, les valeurs visitées. Une même couleur, un même nombre de valeurs. Tournez la scène, puis soulevez tout l'ensemble.</p>
</div>

Chaque fourche est exactement à l'endroit où l'on passe d'un bourgeon au suivant. Au-dessus du grand cœur, une seule branche. Au-dessus du disque voisin, deux. Puis quatre, puis huit, au-dessus de disques de plus en plus petits.

**Le figuier est le profil de l'ensemble de Mandelbrot.** Le nombre $4{,}669$ se lit donc aussi au sol&nbsp;: c'est, à la longue, le rapport entre un disque et le suivant. Et la bande claire du cycle de trois se dresse sur une minuscule copie de l'ensemble entier, posée sur son antenne.

Et les autres bourgeons, sur les côtés&nbsp;? Sur la droite, une valeur qui perd l'équilibre ne peut que sauter d'un côté à l'autre&nbsp;: elle se dédouble. Dans le plan, elle peut aussi **tourner**. Si elle tourne d'un tiers de tour à chaque pas, elle se partage en trois&nbsp;; d'un quart de tour, en quatre. Le figuier n'est que la tranche d'un arbre bien plus touffu.

<details class="encadre calcul">
<summary class="encadre-titre">Le changement d'unité</summary>

Posons ${z = r\\,\big(\tfrac12 - x\big)}$. Si ${x' = r\\,x\\,(1 - x)}$, alors
$$z' = \frac r2 - r^2x\\,(1 - x) = \frac r2 - r^2\Big(\frac14 - \frac{z^2}{r^2}\Big) = z^2 + c,\qquad c = \frac r2 - \frac{r^2}4.$$

Le premier dédoublement, en ${r = 3}$, tombe en ${c = -\tfrac34}$, au point où le disque touche le cœur. Le deuxième, en ${r = 1 + \sqrt 6}$, tombe en ${c = -\tfrac54}$, à l'autre bout du disque. Et ${r = 4}$ donne ${c = -2}$, la pointe de l'antenne. La hauteur dessinée est $-z$, qui augmente avec la population.

</details>

## Sources

> Feigenbaum, M. J. «&nbsp;Quantitative universality for a class of nonlinear transformations&nbsp;», *Journal of Statistical Physics* 19, 25-52 (1978).<br>
 May, R. M. «&nbsp;Simple mathematical models with very complicated dynamics&nbsp;», *Nature* 261, 459-467 (1976).<br>
 Strogatz, S. H. *Nonlinear Dynamics and Chaos*, 2<sup>e</sup> édition, Westview Press (2014), une introduction passionnante au domaine.

{{< script "js/dynsys.js" >}}
{{< script "js/tqc/commun.js" >}}
{{< script "js/chaos/route.js" >}}
{{< script "js/chaos/route3d.js" "module" >}}
