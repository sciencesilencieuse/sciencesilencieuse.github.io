+++
title = "Intégrales de contour"
date = 2027-01-01T12:00:00+01:00
weight = 2
csscommun = ["maths.css", "dyn.css", "tqc.css"]
+++

# Intégrales de contour

Voici une bosse, parmi les plus communes de la physique&nbsp;: $\frac{1}{1+x^2}$. C'est la forme d'une raie dans un spectre, ou celle de la réponse d'un verre que l'on fait chanter. Calculons son aire.

<p>$$\int_{-\infty}^{\infty}\frac{\mathrm{d}x}{1+x^2} = \pi$$</p>

$\pi$&nbsp;? Il n'y a pourtant aucun cercle dans cette histoire. Ni dans la formule, ni dans la courbe. Quand $\pi$ apparaît sans son cercle, c'est que le cercle est caché quelque part. Cherchons-le.

Sur la droite réelle, $1+x^2$ ne s'annule jamais, et il ne se passe rien de remarquable. Mais rien n'interdit de quitter la droite. Remplaçons $x$ par un [nombre complexe](../plan/) $z$, c'est-à-dire par un point du plan. En $z=\mathrm{i}$, on a $z^2=-1$&nbsp;: le dénominateur s'annule, et la fonction s'envole à l'infini. De même en $z=-\mathrm{i}$. Dessinons ce paysage, avec pour altitude la taille de la fonction.

<div class="dyn-fig">
<div class="fig-titre">La route et les volcans</div>
<div class="ct-paysage"></div>
<p class="dyn-cap">En bleu, la route&nbsp;: la droite réelle, et la bosse qu'on y rencontre. De part et d'autre, deux volcans, en $\mathrm{i}a$ et en $-\mathrm{i}a$. Le paysage se tourne à la souris ou au doigt.</p>
</div>

Le voyageur qui suit la route monte, puis redescend, sans comprendre pourquoi. Il franchit en fait un col entre deux volcans qu'il ne voit pas. Si les volcans se rapprochent de la route, la bosse devient un pic étroit. Toute la forme de la courbe est décidée par deux points **qui ne sont pas sur elle**.

D'où l'idée folle de cette page&nbsp;: pour connaître l'aire sous la route, il est inutile de la parcourir. Il suffit d'aller interroger un volcan, et de lui demander un seul nombre.

## Additionner en marchant {#marche}

Une intégrale ordinaire se calcule en avançant sur la droite à petits pas $\mathrm{d}x$. On multiplie chaque pas par la valeur de $f$ à cet endroit, et l'on additionne tout. Gardons cette recette, mot pour mot. Seule nouveauté&nbsp;: nous marchons maintenant dans un plan, et le pas peut partir dans n'importe quelle direction. C'est une petite flèche, donc un nombre complexe, $\mathrm{d}z$.

<div class="bloc bloc-def">
<div class="bloc-titre">Intégrale le long d'un chemin</div>

On découpe le chemin $C$ en petits pas $\mathrm{d}z$, et l'on additionne les $f(z)\\,\mathrm{d}z$. Si le chemin est décrit par un point $z(t)$, avec $t$ allant de $a$ à $b$,

<p>$$\int_C f(z)\,\mathrm{d}z = \int_a^b f\big(z(t)\big)\,z'(t)\,\mathrm{d}t$$</p>

Quand le chemin se referme, on note $\oint$, et l'on tourne dans le sens direct, celui qui laisse l'intérieur à sa gauche.

</div>

Que fait-on vraiment, quand on multiplie le pas par $f(z)$&nbsp;? [Multiplier par un complexe, c'est tourner et étirer](../plan/#plan). Chaque pas est donc remplacé par un autre, tourné et étiré selon les ordres que donne $f$ à cet endroit. Mettons ces nouveaux pas bout à bout&nbsp;: nous obtenons **une seconde promenade**. L'intégrale est la flèche qui joint son départ à son arrivée.

<div class="dyn-fig">
<div class="fig-titre">Une promenade et son image</div>
<div class="ct-marche"></div>
<p class="dyn-cap">À gauche, on fait le tour d'une boucle. À droite, les mêmes pas, de la même couleur, transformés par $f$ puis mis bout à bout. La boucle se déplace à la souris ou au doigt.</p>
</div>

Essayez les fonctions une par une. Avec $f=1$, la seconde promenade copie la première, et se referme comme elle. Avec $z$, ou $z^2$, elle se tord, fait des boucles… et revient quand même exactement à son point de départ. L'intégrale est nulle, où que soit la boucle, quelle que soit sa forme.

Passez à $1/z$. Tant que la boucle évite $0$, la promenade se referme encore. Mais si elle entoure $0$, tout change&nbsp;: elle ne revient plus, et finit toujours à la même hauteur, $6{,}28$. Agrandissez la boucle, déformez-la, décentrez-la&nbsp;: toujours $2\pi$.

### Le compte-tours

D'où vient cette obstination&nbsp;? Plaçons la boucle bien au centre, sur un cercle de rayon $r$. Marcher sur un cercle, c'est avancer perpendiculairement au rayon. Le pas $\mathrm{d}z$ est donc la flèche $z$, tournée d'un quart de tour (facteur $\mathrm{i}$) et raccourcie à proportion de l'angle parcouru&nbsp;: $\mathrm{d}z=\mathrm{i}z\\,\mathrm{d}\theta$. Divisons par $z$&nbsp;:

<p>$$\frac{\mathrm{d}z}{z} = \mathrm{i}\,\mathrm{d}\theta$$</p>

Le rayon a disparu. Tous les pas de la seconde promenade pointent vers le haut, et leur longueur est un angle. Au bout d'un tour, on est monté de $2\pi$.

Et si la boucle n'est pas un cercle&nbsp;? On s'éloigne et on se rapproche de $0$ en chemin. Le pas a alors un second morceau, le long du rayon, et $\frac{\mathrm{d}z}{z}=\frac{\mathrm{d}r}{r}+\mathrm{i}\\,\mathrm{d}\theta$. Mais $\frac{\mathrm{d}r}{r}$ est la variation de $\ln r$, et une boucle revient à son rayon de départ&nbsp;: au total, ce morceau ne donne rien. Seul l'angle se souvient d'avoir tourné.

<div class="bloc bloc-prop">
<div class="bloc-titre">Le compte-tours</div>

<p>$$\oint\frac{\mathrm{d}z}{z} = 2\pi\mathrm{i}\times(\text{nombre de tours autour de } 0)$$</p>

</div>

Voilà notre cercle. Partout où $\frac1z$ se cache, un tour attend d'être compté.

### Un parking à étages

On peut voir la même chose de plus haut. Pour intégrer, on cherche d'habitude une primitive&nbsp;: une altitude $F$, dont $f$ est la pente. L'intégrale est alors le dénivelé entre l'arrivée et le départ. Sur une boucle, l'arrivée est le départ, et le dénivelé est nul. C'est pourquoi $z$, $z^2$ et même $\frac1{z^2}$ se referment&nbsp;: leurs primitives, $\frac{z^2}2$, $\frac{z^3}3$ et $-\frac1z$, sont d'honnêtes altitudes, une par lieu.

Celle de $\frac1z$ est le logarithme, $\ln z=\ln r+\mathrm{i}\theta$. Et là, il y a un piège&nbsp;: l'angle $\theta$ d'un lieu n'est défini qu'à un tour près. Ce n'est pas une colline, c'est la rampe d'un parking.

<div class="dyn-fig">
<div class="fig-titre">La rampe du logarithme</div>
<div class="ct-rampe"></div>
<p class="dyn-cap">L'altitude est la partie imaginaire de $\ln z$, c'est-à-dire l'angle. Au sol, le chemin suivi dans le plan. Il se referme toujours&nbsp;; sur la rampe, c'est une autre affaire.</p>
</div>

Un tour autour du pilier, et vous êtes revenu au même endroit… à l'étage au-dessus. Une boucle à côté du pilier, elle, monte puis redescend d'autant.

<div class="bloc bloc-theo">
<div class="bloc-titre">Une seule puissance survit</div>

Pour $n$ entier, positif ou négatif, et une boucle qui fait un tour autour de $0$,

<p>$$\oint z^n\,\mathrm{d}z = \begin{cases} 2\pi\mathrm{i} & \text{si } n=-1\\[2pt] 0 & \text{sinon}\end{cases}$$</p>

</div>

Gardez ce résultat en tête&nbsp;: c'est tout le secret de la page.

## Un contour est un élastique {#elastique}

Jusqu'ici, nous avons joué avec des puissances. Que se passe-t-il pour une fonction quelconque&nbsp;? Découpons l'intérieur de la boucle en petits carrés, et faisons le tour de chacun d'eux.

<div class="schema">
<div class="sch-wrap">
<div class="sch-fig" style="--w:200px">
<div style="position:relative"><svg viewBox="0 0 200 156" role="img" aria-label="Une région pavée de petits carrés, chacun parcouru dans le sens direct." style="display:block;width:100%;height:auto"><rect x="17" y="17" width="34" height="34" rx="5" fill="#E8F1F8" stroke="#004D80" stroke-width="1.5" opacity="1"/><polygon points="38.4,51.0 30.0,54.4 30.0,47.6" fill="#004D80"/><polygon points="29.6,17.0 38.0,13.6 38.0,20.4" fill="#004D80"/><polygon points="17.0,38.4 13.6,30.0 20.4,30.0" fill="#004D80"/><polygon points="51.0,29.6 54.4,38.0 47.6,38.0" fill="#004D80"/><rect x="17" y="61" width="34" height="34" rx="5" fill="#E8F1F8" stroke="#004D80" stroke-width="1.5" opacity="1"/><polygon points="38.4,95.0 30.0,98.4 30.0,91.6" fill="#004D80"/><polygon points="29.6,61.0 38.0,57.6 38.0,64.4" fill="#004D80"/><polygon points="17.0,82.4 13.6,74.0 20.4,74.0" fill="#004D80"/><polygon points="51.0,73.6 54.4,82.0 47.6,82.0" fill="#004D80"/><rect x="17" y="105" width="34" height="34" rx="5" fill="#E8F1F8" stroke="#004D80" stroke-width="1.5" opacity="1"/><polygon points="38.4,139.0 30.0,142.4 30.0,135.6" fill="#004D80"/><polygon points="29.6,105.0 38.0,101.6 38.0,108.4" fill="#004D80"/><polygon points="17.0,126.4 13.6,118.0 20.4,118.0" fill="#004D80"/><polygon points="51.0,117.6 54.4,126.0 47.6,126.0" fill="#004D80"/><rect x="61" y="17" width="34" height="34" rx="5" fill="#E8F1F8" stroke="#004D80" stroke-width="1.5" opacity="1"/><polygon points="82.4,51.0 74.0,54.4 74.0,47.6" fill="#004D80"/><polygon points="73.6,17.0 82.0,13.6 82.0,20.4" fill="#004D80"/><polygon points="61.0,38.4 57.6,30.0 64.4,30.0" fill="#004D80"/><polygon points="95.0,29.6 98.4,38.0 91.6,38.0" fill="#004D80"/><rect x="61" y="61" width="34" height="34" rx="5" fill="#E8F1F8" stroke="#004D80" stroke-width="1.5" opacity="1"/><polygon points="82.4,95.0 74.0,98.4 74.0,91.6" fill="#004D80"/><polygon points="73.6,61.0 82.0,57.6 82.0,64.4" fill="#004D80"/><polygon points="61.0,82.4 57.6,74.0 64.4,74.0" fill="#004D80"/><polygon points="95.0,73.6 98.4,82.0 91.6,82.0" fill="#004D80"/><rect x="61" y="105" width="34" height="34" rx="5" fill="#E8F1F8" stroke="#004D80" stroke-width="1.5" opacity="1"/><polygon points="82.4,139.0 74.0,142.4 74.0,135.6" fill="#004D80"/><polygon points="73.6,105.0 82.0,101.6 82.0,108.4" fill="#004D80"/><polygon points="61.0,126.4 57.6,118.0 64.4,118.0" fill="#004D80"/><polygon points="95.0,117.6 98.4,126.0 91.6,126.0" fill="#004D80"/><rect x="105" y="17" width="34" height="34" rx="5" fill="#E8F1F8" stroke="#004D80" stroke-width="1.5" opacity="1"/><polygon points="126.4,51.0 118.0,54.4 118.0,47.6" fill="#004D80"/><polygon points="117.6,17.0 126.0,13.6 126.0,20.4" fill="#004D80"/><polygon points="105.0,38.4 101.6,30.0 108.4,30.0" fill="#004D80"/><polygon points="139.0,29.6 142.4,38.0 135.6,38.0" fill="#004D80"/><rect x="105" y="61" width="34" height="34" rx="5" fill="#E8F1F8" stroke="#004D80" stroke-width="1.5" opacity="1"/><polygon points="126.4,95.0 118.0,98.4 118.0,91.6" fill="#004D80"/><polygon points="117.6,61.0 126.0,57.6 126.0,64.4" fill="#004D80"/><polygon points="105.0,82.4 101.6,74.0 108.4,74.0" fill="#004D80"/><polygon points="139.0,73.6 142.4,82.0 135.6,82.0" fill="#004D80"/><rect x="105" y="105" width="34" height="34" rx="5" fill="#E8F1F8" stroke="#004D80" stroke-width="1.5" opacity="1"/><polygon points="126.4,139.0 118.0,142.4 118.0,135.6" fill="#004D80"/><polygon points="117.6,105.0 126.0,101.6 126.0,108.4" fill="#004D80"/><polygon points="105.0,126.4 101.6,118.0 108.4,118.0" fill="#004D80"/><polygon points="139.0,117.6 142.4,126.0 135.6,126.0" fill="#004D80"/><rect x="149" y="17" width="34" height="34" rx="5" fill="#E8F1F8" stroke="#004D80" stroke-width="1.5" opacity="1"/><polygon points="170.4,51.0 162.0,54.4 162.0,47.6" fill="#004D80"/><polygon points="161.6,17.0 170.0,13.6 170.0,20.4" fill="#004D80"/><polygon points="149.0,38.4 145.6,30.0 152.4,30.0" fill="#004D80"/><polygon points="183.0,29.6 186.4,38.0 179.6,38.0" fill="#004D80"/><rect x="149" y="61" width="34" height="34" rx="5" fill="#E8F1F8" stroke="#004D80" stroke-width="1.5" opacity="1"/><polygon points="170.4,95.0 162.0,98.4 162.0,91.6" fill="#004D80"/><polygon points="161.6,61.0 170.0,57.6 170.0,64.4" fill="#004D80"/><polygon points="149.0,82.4 145.6,74.0 152.4,74.0" fill="#004D80"/><polygon points="183.0,73.6 186.4,82.0 179.6,82.0" fill="#004D80"/><rect x="149" y="105" width="34" height="34" rx="5" fill="#E8F1F8" stroke="#004D80" stroke-width="1.5" opacity="1"/><polygon points="170.4,139.0 162.0,142.4 162.0,135.6" fill="#004D80"/><polygon points="161.6,105.0 170.0,101.6 170.0,108.4" fill="#004D80"/><polygon points="149.0,126.4 145.6,118.0 152.4,118.0" fill="#004D80"/><polygon points="183.0,117.6 186.4,126.0 179.6,126.0" fill="#004D80"/></svg></div>
<p style="margin:.3em 0 0;text-align:center">tous les petits tours</p>
</div>
<div class="sch-fig" style="--w:202px">
<div style="position:relative"><svg viewBox="0 0 202 156" role="img" aria-label="Le côté commun à deux carrés voisins est parcouru deux fois, en sens contraires." style="display:block;width:100%;height:auto"><rect x="10" y="22" width="78" height="92" rx="8" fill="#E8F1F8" stroke="#004D80" stroke-width="2"/><polygon points="55.0,114.0 43.5,118.6 43.5,109.4" fill="#004D80"/><polygon points="43.0,22.0 54.5,17.4 54.5,26.6" fill="#004D80"/><rect x="114" y="22" width="78" height="92" rx="8" fill="#E8F1F8" stroke="#004D80" stroke-width="2"/><polygon points="159.1,114.0 147.5,118.6 147.5,109.4" fill="#004D80"/><polygon points="146.9,22.0 158.5,17.4 158.5,26.6" fill="#004D80"/><polygon points="10.0,74.0 5.4,62.5 14.6,62.5" fill="#004D80"/><polygon points="192.0,62.0 196.6,73.5 187.4,73.5" fill="#004D80"/><rect x="80" y="28" width="42" height="80" rx="21" fill="#970E53" fill-opacity=".10"/><g opacity="1"><line x1="88.0" y1="100.0" x2="88.0" y2="36.0" stroke="#970E53" stroke-width="3" stroke-linecap="round"/><polygon points="88.0,54.5 93.5,68.1 82.5,68.1" fill="#970E53"/></g><g opacity="1"><line x1="114.0" y1="36.0" x2="114.0" y2="100.0" stroke="#970E53" stroke-width="3" stroke-linecap="round"/><polygon points="114.0,81.6 108.5,67.9 119.5,67.9" fill="#970E53"/></g></svg></div>
<p style="margin:.3em 0 0;text-align:center">le côté commun s’annule</p>
</div>
<div class="sch-fig" style="--w:200px">
<div style="position:relative"><svg viewBox="0 0 200 156" role="img" aria-label="Il ne reste que le tour extérieur." style="display:block;width:100%;height:auto"><rect x="12" y="12" width="176" height="132" rx="7" fill="#F4F8FB" stroke="#004D80" stroke-width="3.4"/><line x1="56" y1="12" x2="56" y2="144" stroke="#CBD5E1" stroke-width="1" stroke-dasharray="3 4"/><line x1="100" y1="12" x2="100" y2="144" stroke="#CBD5E1" stroke-width="1" stroke-dasharray="3 4"/><line x1="144" y1="12" x2="144" y2="144" stroke="#CBD5E1" stroke-width="1" stroke-dasharray="3 4"/><line x1="12" y1="56" x2="188" y2="56" stroke="#CBD5E1" stroke-width="1" stroke-dasharray="3 4"/><line x1="12" y1="100" x2="188" y2="100" stroke="#CBD5E1" stroke-width="1" stroke-dasharray="3 4"/><polygon points="107.7,144.0 93.0,149.9 93.0,138.1" fill="#004D80"/><polygon points="92.3,12.0 107.0,6.1 107.0,17.9" fill="#004D80"/><polygon points="12.0,85.7 6.1,71.0 17.9,71.0" fill="#004D80"/><polygon points="188.0,70.3 193.9,85.0 182.1,85.0" fill="#004D80"/></svg></div>
<p style="margin:.3em 0 0;text-align:center">il reste le grand tour</p>
</div>
</div>
<p class="schema-cap">De l'intérieur, rien ne survit&nbsp;: chaque côté est parcouru deux fois, en sens contraires.</p>
</div>

Un côté situé à l'intérieur sert à deux carrés voisins, qui le parcourent en sens contraires&nbsp;: ses deux contributions se détruisent. Il ne reste que les côtés du bord. Le tour de la grande boucle est donc la somme des tours de tous les petits carrés.

Or un petit carré se calcule. Vue de tout près, une fonction dérivable est presque droite&nbsp;: autour d'un point $z\_0$,

<p>$$f(z) \approx f(z_0)+f'(z_0)\,(z-z_0)$$</p>

Une constante, plus un multiple de $z-z\_0$. Ces deux-là, nous les connaissons&nbsp;: leurs promenades se referment. Chaque carré donne donc zéro, à une erreur près, bien plus petite que son aire. Divisez la taille des carrés par dix&nbsp;: il y en a cent fois plus, mais l'erreur de chacun fond encore plus vite. À la limite, il ne reste rien.

<div class="bloc bloc-theo">
<div class="bloc-titre">Théorème de Cauchy</div>

Si $f$ est dérivable en tout point de la boucle $C$ et de son intérieur,

<p>$$\oint_C f(z)\,\mathrm{d}z = 0$$</p>

</div>

<details class="encadre">
<summary class="encadre-titre">Ce que cache le mot «&nbsp;dérivable&nbsp;»</summary>

Il est bien plus exigeant qu'il n'en a l'air. Dans le plan, on peut s'éloigner de $z\_0$ dans toutes les directions. La formule $f(z)\approx f(z\_0)+f\'(z\_0)(z-z\_0)$ demande qu'un **seul** nombre, $f\'(z\_0)$, convienne à toutes. Autrement dit&nbsp;: regardée au microscope, $f$ ne fait que tourner et agrandir. Elle ne déforme rien, et ne retourne rien. Une telle fonction est dite **holomorphe**.

Le conjugué $\bar{z}$ ne passe pas l'examen&nbsp;: il retourne le plan comme un miroir. Essayez-le dans l'animation de la promenade. Sa boucle ne se referme jamais, et l'écart vaut toujours $2\mathrm{i}$ fois l'aire entourée&nbsp;: cette fois, chaque petit carré apporte sa part.

Avec $z=x+\mathrm{i}y$ et $f=u+\mathrm{i}v$, la condition s'écrit en deux égalités, les **équations de Cauchy-Riemann**. On dérive le long de $x$, puis le long de $\mathrm{i}y$, et l'on exige le même résultat&nbsp;:

<p>$$\frac{\partial u}{\partial x}=\frac{\partial v}{\partial y},\qquad \frac{\partial v}{\partial x}=-\frac{\partial u}{\partial y}$$</p>

Heureusement, tout ce que l'on fabrique avec $z$, des sommes, des produits, des quotients, des exponentielles, est holomorphe, sauf là où l'on divise par zéro.

</details>

La conséquence est spectaculaire. Déformez un peu la boucle&nbsp;: vous ajoutez ou retirez une petite région, dont le tour vaut zéro. L'intégrale ne bouge pas.

<div class="bloc bloc-prop">
<div class="bloc-titre">L'élastique</div>

On peut déformer un contour à volonté sans changer l'intégrale, tant qu'il ne franchit aucun point où $f$ explose.

</div>

Le contour est un élastique posé sur une planche, et les points où $f$ explose sont des clous. L'élastique glisse librement, mais ne traverse pas les clous.

<div class="encadre anecdote">
<div class="encadre-titre">Le théorème que Gauss a gardé pour lui</div>

Le 18 décembre 1811, Gauss écrit à son ami l'astronome Bessel. Il lui explique qu'une intégrale entre deux points du plan complexe ne dépend pas du chemin suivi, tant que la fonction ne devient infinie nulle part entre les deux. C'est, dit-il, un très beau théorème, dont il donnera la démonstration, pas bien difficile, à l'occasion. L'occasion ne se présenta jamais. En février 1825, Augustin Louis Cauchy présente à l'Académie des sciences un mémoire «&nbsp;sur les intégrales définies prises entre des limites imaginaires&nbsp;», et le théorème porte son nom. Ses contemporains ne le trouvent pas facile à lire. De passage à Paris l'année suivante, le jeune Abel écrit que Cauchy est celui qui sait le mieux comment traiter les mathématiques, et que sa manière manque de clarté.

</div>

## Ce qui reste&nbsp;: les résidus {#residus}

Serrons l'élastique. Il se colle aux clous, et finit par n'être plus qu'une suite de minuscules cercles, un autour de chaque clou.

<div class="schema">
<div class="sch-wrap">
<div class="sch-fig" style="--w:202px">
<div style="position:relative"><svg viewBox="0 0 202 176" role="img" aria-label="Une grande boucle autour de trois clous." style="display:block;width:100%;height:auto"><path d="M188.0 88.0C190.7 68.7 187.3 42.7 176.0 30.0C164.7 17.3 141.0 14.3 120.0 12.0C99.0 9.7 67.7 7.7 50.0 16.0C32.3 24.3 16.7 44.0 14.0 62.0C11.3 80.0 21.0 107.3 34.0 124.0C47.0 140.7 71.0 158.3 92.0 162.0C113.0 165.7 144.0 158.3 160.0 146.0C176.0 133.7 185.3 107.3 188.0 88.0Z" fill="#970E53" fill-opacity=".07" stroke="#970E53" stroke-width="3.2"/><polygon points="188.0,82.3 193.9,97.0 182.1,97.0" fill="#970E53"/><polygon points="14.0,69.7 8.1,55.0 19.9,55.0" fill="#970E53"/><radialGradient id="ct-ca0" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#F3CE9A"/><stop offset=".5" stop-color="#C2700A"/><stop offset="1" stop-color="#8A4B00"/></radialGradient><circle cx="58" cy="62" r="7" fill="url(#ct-ca0)"/><radialGradient id="ct-ca1" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#F3CE9A"/><stop offset=".5" stop-color="#C2700A"/><stop offset="1" stop-color="#8A4B00"/></radialGradient><circle cx="146" cy="48" r="7" fill="url(#ct-ca1)"/><radialGradient id="ct-ca2" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#F3CE9A"/><stop offset=".5" stop-color="#C2700A"/><stop offset="1" stop-color="#8A4B00"/></radialGradient><circle cx="112" cy="124" r="7" fill="url(#ct-ca2)"/></svg></div>
<p style="margin:.3em 0 0;text-align:center">une grande boucle</p>
</div>
<div class="sch-fig" style="--w:202px">
<div style="position:relative"><svg viewBox="0 0 202 176" role="img" aria-label="La boucle s’est resserrée autour des clous, reliés par d’étroits couloirs." style="display:block;width:100%;height:auto"><path d="M102.7 85.5L105.5 108.3A17 17 0 1 0 114.4 107.2L111.6 84.4L116.0 74.5L135.2 61.1A17 17 0 1 0 130.0 53.7L110.8 67.2L98.6 69.2L75.0 62.3A17 17 0 1 0 72.5 70.9L96.1 77.8Z" fill="#970E53" fill-opacity=".07" stroke="#970E53" stroke-width="2.6" stroke-linejoin="round"/><polygon points="120.7,140.1 108.8,146.6 107.5,136.6" fill="#970E53"/><polygon points="156.1,32.8 167.5,40.3 159.2,46.1" fill="#970E53"/><polygon points="39.8,63.6 38.5,50.1 48.2,52.9" fill="#970E53"/><radialGradient id="ct-cb0" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#F3CE9A"/><stop offset=".5" stop-color="#C2700A"/><stop offset="1" stop-color="#8A4B00"/></radialGradient><circle cx="58" cy="62" r="7" fill="url(#ct-cb0)"/><radialGradient id="ct-cb1" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#F3CE9A"/><stop offset=".5" stop-color="#C2700A"/><stop offset="1" stop-color="#8A4B00"/></radialGradient><circle cx="146" cy="48" r="7" fill="url(#ct-cb1)"/><radialGradient id="ct-cb2" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#F3CE9A"/><stop offset=".5" stop-color="#C2700A"/><stop offset="1" stop-color="#8A4B00"/></radialGradient><circle cx="112" cy="124" r="7" fill="url(#ct-cb2)"/></svg></div>
<p style="margin:.3em 0 0;text-align:center">on serre</p>
</div>
<div class="sch-fig" style="--w:202px">
<div style="position:relative"><svg viewBox="0 0 202 176" role="img" aria-label="Il reste un petit cercle autour de chaque clou." style="display:block;width:100%;height:auto"><circle cx="58" cy="62" r="17" fill="#970E53" fill-opacity=".07" stroke="#970E53" stroke-width="3"/><polygon points="75.0,55.4 80.0,68.0 70.0,68.0" fill="#970E53"/><circle cx="146" cy="48" r="17" fill="#970E53" fill-opacity=".07" stroke="#970E53" stroke-width="3"/><polygon points="163.0,41.4 168.0,54.0 158.0,54.0" fill="#970E53"/><circle cx="112" cy="124" r="17" fill="#970E53" fill-opacity=".07" stroke="#970E53" stroke-width="3"/><polygon points="129.0,117.4 134.0,130.0 124.0,130.0" fill="#970E53"/><radialGradient id="ct-cc0" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#F3CE9A"/><stop offset=".5" stop-color="#C2700A"/><stop offset="1" stop-color="#8A4B00"/></radialGradient><circle cx="58" cy="62" r="7" fill="url(#ct-cc0)"/><radialGradient id="ct-cc1" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#F3CE9A"/><stop offset=".5" stop-color="#C2700A"/><stop offset="1" stop-color="#8A4B00"/></radialGradient><circle cx="146" cy="48" r="7" fill="url(#ct-cc1)"/><radialGradient id="ct-cc2" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#F3CE9A"/><stop offset=".5" stop-color="#C2700A"/><stop offset="1" stop-color="#8A4B00"/></radialGradient><circle cx="112" cy="124" r="7" fill="url(#ct-cc2)"/></svg></div>
<p style="margin:.3em 0 0;text-align:center">un petit tour par clou</p>
</div>
</div>
<p class="schema-cap">Les couloirs sont parcourus dans les deux sens, et ne comptent pas. Une grande boucle vaut donc autant que la somme des petits tours.</p>
</div>

Il ne reste qu'à savoir ce que donne un clou tout seul. Au voisinage d'un point $z\_0$ où elle explose, une fonction raisonnable s'écrit comme une somme de puissances de $z-z\_0$, dont quelques-unes sont négatives&nbsp;:

<p>$$f(z) = \dots+\frac{a_{-2}}{(z-z_0)^2}+\frac{a_{-1}}{z-z_0}+a_0+\dots$$</p>

Faisons le tour. Chaque puissance referme sa boucle et disparaît, toutes sauf une. De la fonction entière, avec son infinité de coefficients, le tour ne retient que $a\_{-1}$. C'est ce qui reste&nbsp;: on l'appelle le **résidu**. Le point $z\_0$ est un **pôle**, simple si le développement commence à $a\_{-1}$.

<div class="bloc bloc-theo">
<div class="bloc-titre">Théorème des résidus</div>

<p>$$\oint_C f(z)\,\mathrm{d}z = 2\pi\mathrm{i}\sum_{\text{pôles entourés}} \operatorname{Rés}(f,z_k)$$</p>

</div>

Un long calcul le long d'une courbe est devenu une addition de quelques nombres. Et ces nombres se lisent sans effort. Pour un pôle simple, on multiplie par $z-z\_0$, ce qui retire l'explosion, et l'on regarde ce qui reste en $z\_0$.

Interrogeons notre volcan. Le dénominateur se factorise, $1+z^2=(z-\mathrm{i})(z+\mathrm{i})$. On retire le premier facteur, et l'on se place en $z=\mathrm{i}$&nbsp;:

<p>$$\operatorname{Rés}\left(\frac{1}{1+z^2},\,\mathrm{i}\right) = \frac{1}{\mathrm{i}+\mathrm{i}} = \frac{1}{2\mathrm{i}}$$</p>

Un tour autour de lui donne $2\pi\mathrm{i}\times\frac1{2\mathrm{i}}=\pi$. Le même $\pi$ que l'aire de la bosse. Nous tenons le coupable, il reste à relier le volcan à la route.

<details class="encadre">
<summary class="encadre-titre">Trois façons de trouver un résidu</summary>

- **Pôle simple.** $\operatorname{Rés}(f,z\_0)=\lim\_{z\to z\_0}(z-z\_0)\\,f(z)$.
- **Quotient.** Si $f=P/Q$, avec $Q$ qui s'annule simplement en $z\_0$, alors $Q(z)\approx Q\'(z\_0)(z-z\_0)$, et le résidu vaut $P(z\_0)/Q\'(z\_0)$. C'est la plus rapide. Ici, $Q\'=2z$, d'où $\frac1{2\mathrm{i}}$ tout de suite.
- **Pôle double.** $(z-z\_0)^2f(z)=a\_{-2}+a\_{-1}(z-z\_0)+\dots$ On dérive pour isoler $a\_{-1}$, puis on prend la valeur en $z\_0$.

</details>

<details class="encadre">
<summary class="encadre-titre">Le bord sait tout de l'intérieur</summary>

Appliquons le théorème à $\frac{f(z)}{z-z\_0}$, où $f$ n'explose nulle part. L'unique pôle est $z\_0$, et son résidu est $f(z\_0)$&nbsp;:

<p>$$f(z_0) = \frac{1}{2\pi\mathrm{i}}\oint_C\frac{f(z)}{z-z_0}\,\mathrm{d}z$$</p>

C'est la **formule de Cauchy**. Les valeurs de $f$ sur la boucle suffisent à connaître toutes celles de l'intérieur. Si la boucle est un cercle centré en $z\_0$, alors $\frac{\mathrm{d}z}{z-z\_0}=\mathrm{i}\\,\mathrm{d}\theta$, et la formule dit simplement que **la valeur au centre est la moyenne des valeurs sur le cercle**.

Un physicien connaît bien cette règle. C'est celle de la température d'une plaque en équilibre, ou du potentiel électrique loin des charges. Chaque point y est la moyenne de ses voisins, et il suffit de fixer le bord pour que tout l'intérieur s'ensuive.

</details>

## Le même théorème, en électricité {#champ}

Un physicien a peut-être une impression de déjà-vu. Une surface que l'on déforme à volonté, tant qu'elle ne traverse aucune charge&nbsp;; un total qui ne dépend que de ce qui est enfermé… Mais c'est le théorème de Gauss&nbsp;!

Ce n'est pas une ressemblance. Écrivons $f=u+\mathrm{i}v$ et $\mathrm{d}z=\mathrm{d}x+\mathrm{i}\\,\mathrm{d}y$, et développons le produit&nbsp;:

<p>$$f\,\mathrm{d}z = \underbrace{(u\,\mathrm{d}x-v\,\mathrm{d}y)}_{\text{circulation}}+\mathrm{i}\,\underbrace{(u\,\mathrm{d}y+v\,\mathrm{d}x)}_{\text{flux}}$$</p>

Considérons le champ de flèches $\vec{F}=(u,-v)$. La première parenthèse est ce que ce champ pousse **le long** du pas. La seconde est ce qui **traverse** le pas, de l'intérieur vers l'extérieur. Une seule intégrale complexe porte donc deux mesures à la fois.

Pour $f=\frac1z$, ce champ pointe droit vers l'extérieur et décroît comme $\frac1r$. C'est le champ électrique d'un long fil chargé, vu en coupe, ou l'eau qui sort d'un petit tuyau au milieu d'une table. Son flux vaut $2\pi$ à travers toute boucle qui entoure la source. Multiplions par $-\mathrm{i}$&nbsp;: toutes les flèches tournent d'un quart de tour, et la source devient un tourbillon, comme le [champ magnétique](../../../physique/electromag/champmagnetique/) autour d'un fil parcouru par un courant.

<div class="dyn-fig">
<div class="fig-titre">Compter les sources sans les voir</div>
<div class="ct-champ"></div>
<p class="dyn-cap">Une source, un puits et un tourbillon. Déplacez la boucle, ou les trois points&nbsp;: les deux totaux ne changent que lorsqu'un point entre ou sort.</p>
</div>

Le théorème des résidus réunit donc le théorème de Gauss, qui compte les charges, et celui d'Ampère, qui compte les courants. Un résidu réel est une source, un résidu imaginaire est un tourbillon. Et le théorème de Cauchy énonce une évidence&nbsp;: **sans source ni tourbillon à l'intérieur, tout ce qui entre ressort, et rien ne tourne**.

Cette idée de mesurer un intérieur depuis son bord ne se limite pas aux complexes. C'est le [théorème de Stokes](../../geometrie/formes/#stokes), et le compte-tours y réapparaît sous le nom de [forme fermée, mais pas exacte](../../geometrie/formes/#fermée-ne-veut-pas-dire-exacte).

## Refermer la route {#route}

Revenons à notre aire. L'intégrale suit une route infinie, qui n'entoure rien du tout. Pour utiliser le théorème, il faut une boucle. Fabriquons-la&nbsp;: au bout de la route, en $R$, faisons demi-tour par un immense demi-cercle, et revenons en $-R$.

Ce détour a un prix. Mais regardez-le quand $R$ grandit. Le demi-cercle a pour longueur $\pi R$. La fonction y est de taille $\frac1{R^2}$. Le détour coûte donc environ $\frac{\pi}{R}$, et finit par ne plus rien coûter.

<div class="dyn-fig">
<div class="fig-titre">Un détour gratuit</div>
<div class="ct-retour"></div>
<p class="dyn-cap">À gauche, la boucle&nbsp;: la route, puis le détour. À droite, la part de chacun selon la taille $R$. Leur somme ne connaît que deux valeurs.</p>
</div>

Tant que la boucle est trop petite pour entourer le volcan, la route et le détour se compensent exactement. À l'instant où elle passe au-dessus de lui, la somme saute à $\pi$, et n'en bouge plus. Ensuite, le détour s'efface, et la route hérite de tout&nbsp;:

<p>$$\int_{-\infty}^{\infty}\frac{\mathrm{d}x}{1+x^2} = 2\pi\mathrm{i}\times\frac{1}{2\mathrm{i}} = \pi$$</p>

Le cercle caché était là&nbsp;: c'est le petit tour que l'on fait autour du volcan.

On aurait pu se passer de tout cela, diront les esprits chagrins, puisque l'arc tangente fait l'affaire. Changez alors un seul détail&nbsp;: ajoutez une onde.

### De quel côté refermer&nbsp;?

<p>$$\int_{-\infty}^{\infty}\frac{\mathrm{e}^{\mathrm{i}kx}}{1+x^2}\,\mathrm{d}x$$</p>

Cette fois, plus de primitive. Mais le volcan est toujours là. Hors de la route, en $z=x+\mathrm{i}y$, l'onde devient

<p>$$\mathrm{e}^{\mathrm{i}kz} = \mathrm{e}^{\mathrm{i}kx}\;\mathrm{e}^{-ky}$$</p>

Elle oscille le long de la route, et change de taille quand on s'en écarte. Si $k$ est positif, elle s'éteint vers le haut et explose vers le bas. Il faut donc passer par le haut. Si $k$ est négatif, c'est l'inverse.

<div class="bloc bloc-prop">
<div class="bloc-titre">Refermer du côté où l'onde s'éteint</div>

Pour $\mathrm{e}^{\mathrm{i}kz}$, on referme **par le haut** si $k\gt 0$, **par le bas** si $k\lt 0$. Par le bas, la boucle tourne à l'envers, et le résultat change de signe.

</div>

Prenons $k\gt 0$. Le résidu en $\mathrm{i}$ est le même qu'avant, multiplié par la valeur de l'onde à cet endroit, $\mathrm{e}^{\mathrm{i}k\mathrm{i}}=\mathrm{e}^{-k}$. En traitant l'autre cas de la même façon, on trouve

<p>$$\int_{-\infty}^{\infty}\frac{\mathrm{e}^{\mathrm{i}kx}}{1+x^2}\,\mathrm{d}x = \pi\,\mathrm{e}^{-|k|}$$</p>

Deux lignes, sans une seule primitive. Remarquez comment le pôle a parlé&nbsp;: sa **distance à la route** est devenue la **vitesse de l'extinction**. La physique n'arrête pas de s'en servir. C'est ainsi que la masse d'une particule fixe la [portée de la force](../../../physique/tqc/gifted_amateur/tqc6/#yukawa-les-forces-comme-échange-de-particules) qu'elle transmet.

<div class="encadre anecdote">
<div class="encadre-titre">Une autre boîte à outils</div>

Richard Feynman raconte dans ses souvenirs qu'il n'a jamais appris l'intégration sur des contours. Au lycée, son professeur, las de l'entendre bavarder, lui avait donné un livre d'analyse à étudier au fond de la classe. Il y avait trouvé une autre ruse, qui consiste à dériver sous le signe intégral, et il s'en servait à tout propos. Quand ses camarades de Princeton séchaient sur une intégrale après avoir essayé les contours, ils venaient le voir, et sa méthode passait souvent. Il en tira une réputation de grand calculateur, pour la seule raison, dit-il, que sa boîte à outils n'était pas celle des autres. L'ironie est que les [propagateurs qui portent son nom](../../../physique/tqc/gifted_amateur/tqc6/#le-propagateur-de-feynman) sont aujourd'hui le terrain de jeu favori des contours.

</div>

<details class="encadre calcul">
<summary class="encadre-titre">Et si un pôle est posé sur la route&nbsp;?</summary>

Voici une intégrale célèbre, que l'on rencontre dès que de la lumière traverse une fente&nbsp;:

<p>$$\int_{-\infty}^{\infty}\frac{\sin x}{x}\,\mathrm{d}x$$</p>

Le sinus est la partie imaginaire de $\mathrm{e}^{\mathrm{i}x}$. Étudions donc $\frac{\mathrm{e}^{\mathrm{i}z}}{z}$, que l'on referme par le haut. Malheur&nbsp;: le pôle $z=0$ est en plein milieu de la route.

On le contourne par un minuscule demi-cercle, au-dessus. La boucle n'entoure alors plus rien, et son total est nul. Le petit demi-cercle, lui, est un demi-tour autour du pôle, dans le sens des aiguilles d'une montre. Le compte-tours y indique $-\mathrm{i}\pi$, la moitié d'un tour, à l'envers. Le reste de la route doit compenser&nbsp;: il vaut $+\mathrm{i}\pi$. On prend la partie imaginaire&nbsp;:

<p>$$\int_{-\infty}^{\infty}\frac{\sin x}{x}\,\mathrm{d}x = \pi$$</p>

Un pôle sur la route compte donc **pour moitié**. Les physiciens préfèrent souvent ne pas toucher à la route, et déplacer le pôle d'un cheveu. C'est le fameux $\mathrm{i}\varepsilon$, et il revient au même. Pour $\varepsilon$ positif et minuscule,

<p>$$\frac{1}{x-\mathrm{i}\varepsilon} \;\to\; \frac1x\;+\;\mathrm{i}\pi\,\delta(x)$$</p>

La première partie est la route amputée du voisinage immédiat de $0$, pris symétriquement. La seconde est le demi-tour.

</details>

## Un pôle, ça s'écoute {#resonance}

Donnons une pichenette à un verre en cristal. Il chante, puis se tait. Sa paroi obéit à l'équation la plus banale de la physique, celle d'un ressort amorti&nbsp;:

<p>$$x''+\gamma\,x'+\omega_0^2\,x = \delta(t)$$</p>

À droite, $\delta(t)$ est le coup bref, donné à l'instant zéro. La réponse $x(t)$ s'appelle la [fonction de Green](../../algebre/green/#green) du verre. Cherchons la réponse comme une somme de notes pures $\mathrm{e}^{-\mathrm{i}\omega t}$. Un coup bref les contient toutes, [à parts égales](../../../physique/tqc/gifted_amateur/tqc6/#passer-aux-ondes-diviser-au-lieu-de-résoudre). Pour chaque note, dériver revient à multiplier par $-\mathrm{i}\omega$, et l'équation se résout par une simple division&nbsp;:

<p>$$X(\omega) = \frac{1}{\omega_0^2-\mathrm{i}\gamma\omega-\omega^2}$$</p>

Il reste à rejouer toutes ces notes ensemble. C'est une intégrale sur une route, l'axe des fréquences réelles&nbsp;:

<p>$$x(t) = \int_{-\infty}^{\infty}\frac{\mathrm{d}\omega}{2\pi}\;\mathrm{e}^{-\mathrm{i}\omega t}\,X(\omega)$$</p>

Cherchons les volcans. Le dénominateur s'annule en deux points, $\omega=\pm\omega\_1-\mathrm{i}\frac{\gamma}{2}$, avec $\omega\_1=\sqrt{\omega\_0^2-\gamma^2/4}$. **Les deux sont sous la route.** Voyons ce que cela entraîne.

**Avant le coup**, $t$ est négatif. L'onde $\mathrm{e}^{-\mathrm{i}\omega t}$ s'éteint vers le haut. On referme par le haut, où il n'y a aucun volcan. Le résultat est exactement zéro&nbsp;: le verre se tait tant qu'on ne l'a pas touché. **Après le coup**, on referme par le bas, on entoure les deux volcans, et leurs deux notes se combinent en une seule&nbsp;:

<p>$$x(t) = \frac{1}{\omega_1}\;\mathrm{e}^{-\gamma t/2}\,\sin(\omega_1t)$$</p>

<details class="encadre calcul">
<summary class="encadre-titre">Le calcul des deux résidus</summary>

Notons $\omega\_\pm=\pm\omega\_1-\mathrm{i}\frac\gamma2$ les deux pôles. Le dénominateur se factorise, et $X(\omega)=-\frac{1}{(\omega-\omega\_+)(\omega-\omega\_-)}$. On retire un facteur, puis l'autre. Comme $\omega\_+-\omega\_-=2\omega\_1$, les résidus de $\mathrm{e}^{-\mathrm{i}\omega t}X(\omega)$ sont

<p>$$-\frac{\mathrm{e}^{-\mathrm{i}\omega_+t}}{2\omega_1}\quad\text{en }\omega_+,\qquad +\frac{\mathrm{e}^{-\mathrm{i}\omega_-t}}{2\omega_1}\quad\text{en }\omega_-$$</p>

On referme par le bas, donc on tourne à l'envers&nbsp;: le facteur est $-2\pi\mathrm{i}$, et le $\frac1{2\pi}$ de l'intégrale en laisse $-\mathrm{i}$.

<p>$$\begin{aligned}x(t) &= \frac{\mathrm{i}}{2\omega_1}\left(\mathrm{e}^{-\mathrm{i}\omega_+t}-\mathrm{e}^{-\mathrm{i}\omega_-t}\right)\\ &= \frac{\mathrm{i}}{2\omega_1}\,\mathrm{e}^{-\gamma t/2}\left(\mathrm{e}^{-\mathrm{i}\omega_1t}-\mathrm{e}^{\mathrm{i}\omega_1t}\right)\end{aligned}$$</p>

La dernière parenthèse vaut $-2\mathrm{i}\sin(\omega\_1t)$, d'où le résultat.

</details>

Chaque pôle est donc un son. Déplacez-le, et écoutez.

<div class="dyn-fig">
<div class="fig-titre">L'instrument à un pôle</div>
<div class="ct-pole"></div>
<p class="dyn-cap">En haut, le plan des fréquences&nbsp;: déplacez le pôle de droite, son jumeau suit. En bas à gauche, la résonance que l'on mesure sur la route. En bas à droite, la réponse à une pichenette.</p>
</div>

<div class="bloc bloc-prop">
<div class="bloc-titre">Lire un pôle</div>

Sa position **le long** de la route est la hauteur de la note. Sa **profondeur** $\frac\gamma2$ sous la route est la vitesse à laquelle la note s'éteint, et c'est aussi la demi-largeur de la résonance.

</div>

Un pôle tout près de la route, c'est du cristal&nbsp;: une note très pure, qui dure. Un pôle profond, c'est du bois&nbsp;: un «&nbsp;toc&nbsp;», qui contient un peu toutes les notes. On ne peut pas avoir un son à la fois bref et pur, puisque les deux se lisent sur la même distance.

<div class="encadre anecdote">
<div class="encadre-titre">Chronométrer l'inchronométrable</div>

Le boson Z, qui transmet l'interaction faible, vit environ $3\times10^{-25}$ seconde. Aucune horloge n'approche, même de loin, une durée pareille. Elle a pourtant été mesurée avec une précision de l'ordre du millième, au CERN, dans les années 1990. On a fait varier lentement l'énergie des collisions, et tracé la résonance. Sa largeur donne la profondeur du pôle, et la profondeur donne la durée de vie. Mieux&nbsp;: plus une particule a de façons de mourir, plus elle meurt vite, et plus le pic est large. En mesurant cette largeur, on a pu compter les familles de neutrinos légers, que personne n'avait vus sortir&nbsp;: il y en a trois, et pas une de plus.

</div>

### La causalité se lit sur une carte

Relisez le calcul&nbsp;: nous n'avons **jamais imposé** que l'effet suive la cause. C'est la place des pôles qui l'a décidé. Un pôle au-dessus de la route, et le verre aurait vibré avant la pichenette. Un système physique n'a donc pas le droit d'avoir des pôles n'importe où&nbsp;: *ne pas répondre avant d'être touché* et *n'avoir aucun pôle dans la moitié supérieure du plan* sont une seule et même chose. La théorie quantique des champs en fait [son pain quotidien](../../../physique/tqc/gifted_amateur/tqc6/#les-pôles-encodent-la-causalité).

<details class="encadre calcul">
<summary class="encadre-titre">Pourquoi un verre coloré dévie la lumière</summary>

Soit $\chi(\omega)$ la réponse d'un matériau à la lumière de fréquence $\omega$. Sa partie imaginaire dit ce qu'il **absorbe**. Sa partie réelle dit de combien il **ralentit** l'onde, donc la dévie. Ce sont deux mesures bien différentes. Et pourtant…

La causalité interdit tout pôle au-dessus de la route. Choisissons une fréquence réelle $\omega$, et considérons $\frac{\chi(z)}{z-\omega}$, refermée par le haut. L'unique pôle est sur la route, en $\omega$, et compte pour moitié, comme pour le sinus plus haut&nbsp;:

<p>$$\chi(\omega) = \frac{1}{\mathrm{i}\pi}\int_{-\infty}^{\infty}\frac{\chi(\omega')}{\omega'-\omega}\,\mathrm{d}\omega'$$</p>

Le $\mathrm{i}$ du dénominateur échange les rôles. La partie réelle, à gauche, ne dépend que de la partie imaginaire, à droite&nbsp;:

<p>$$\operatorname{Re}\chi(\omega) = \frac1\pi\int_{-\infty}^{\infty}\frac{\operatorname{Im}\chi(\omega')}{\omega'-\omega}\,\mathrm{d}\omega'$$</p>

Ce sont les **relations de Kramers et Kronig** (1926-1927). Mesurez l'absorption à toutes les fréquences, et vous connaissez la déviation, sans la mesurer. Un verre qui absorbe une couleur dévie forcément les autres. Si le prisme étale l'arc-en-ciel, c'est qu'il absorbe quelque part, ici dans l'ultraviolet. Et tout cela vient d'une seule exigence&nbsp;: que l'effet ne précède pas la cause.

</details>

## Tourner la route {#tourner}

Un contour peut servir même quand il n'y a **aucun** pôle. Voici l'intégrale que rencontre Fresnel quand il étudie la lumière au bord d'une ombre&nbsp;:

<p>$$\int_{-\infty}^{\infty}\mathrm{e}^{\mathrm{i}x^2}\,\mathrm{d}x$$</p>

Elle a l'air désespérée. La fonction est de taille $1$ partout, elle ne s'éteint jamais, et oscille de plus en plus vite. Suivons la promenade. Chaque pas a la même longueur, et sa direction est l'angle $x^2$. On tourne donc de plus en plus serré, dans un sens puis dans l'autre, et l'on s'enroule autour de deux points&nbsp;: c'est la **spirale de Cornu**. L'intégrale existe bien, c'est la flèche qui joint les deux yeux. Mais comment la calculer&nbsp;?

Quittons la route, non plus pour la refermer, mais pour la **faire pivoter** autour de $0$. Entre l'ancienne route et la nouvelle, pas un seul clou&nbsp;: l'élastique glisse sans changer le résultat. Sur une route inclinée d'un angle $\varphi$, on a $z=r\\,\mathrm{e}^{\mathrm{i}\varphi}$, et

<p>$$\mathrm{e}^{\mathrm{i}z^2} = \mathrm{e}^{\mathrm{i}r^2\cos2\varphi}\;\mathrm{e}^{-r^2\sin2\varphi}$$</p>

L'oscillation se calme, et une extinction apparaît. À $45°$, $\cos2\varphi$ s'annule&nbsp;: l'oscillation a disparu, et il reste la plus sage des fonctions, la courbe en cloche $\mathrm{e}^{-r^2}$.

<div class="dyn-fig">
<div class="fig-titre">Dérouler la spirale</div>
<div class="ct-tourner"></div>
<p class="dyn-cap">À gauche, le plan&nbsp;: en bleu les vallées, où la fonction s'éteint&nbsp;; en rose les hauteurs, où elle explose. À droite, la promenade. En bas, ce que l'on rencontre le long de la route.</p>
</div>

La spirale se déroule, et devient un segment. Les deux bouts, eux, n'ont pas bougé. L'aire de la cloche vaut $\sqrt\pi$, et chaque pas a tourné de $45°$&nbsp;:

<p>$$\int_{-\infty}^{\infty}\mathrm{e}^{\mathrm{i}x^2}\,\mathrm{d}x = \sqrt{\pi}\;\mathrm{e}^{\mathrm{i}\pi/4}$$</p>

Ce tour est l'un des plus utiles de la physique théorique. Il donne la lumière au bord d'une ombre, sujet du mémoire de [Fresnel](../../../physique/meca/action/#fresnel-et-la-phase). Il dompte la [somme sur tous les chemins](../../../physique/meca/action/#feynman) de Feynman, où chaque histoire tourne comme une aiguille. Et quand on l'applique au temps lui-même, il s'appelle la rotation de Wick&nbsp;: [le temps devient imaginaire](../../../physique/tqc/gifted_amateur/tqc9/), et la mécanique quantique se change en physique statistique.

<div class="encadre anecdote">
<div class="encadre-titre">La spirale sur l'autoroute</div>

Vous avez déjà roulé sur cette courbe. Sur la spirale de Cornu, la direction est l'angle $x^2$&nbsp;: elle change donc de plus en plus vite, à un rythme proportionnel à la distance parcourue. C'est exactement ce que fait une voiture dont on tourne le volant **régulièrement**. Si une ligne droite débouchait d'un coup sur un arc de cercle, il faudrait braquer instantanément, et les passagers seraient jetés sur le côté. Les ingénieurs glissent donc entre les deux un morceau de spirale, qu'ils appellent une clothoïde. On la retrouve sur les voies ferrées, et dans les boucles des montagnes russes. Euler la connaissait déjà, à propos d'un ressort que l'on plie, et il avait trouvé la valeur de l'intégrale en 1781, en passant par les imaginaires.

</div>

## Ce qui porte un avion {#aile}

Terminons par un calcul qui pèse plusieurs centaines de tonnes. L'air glisse autour d'une aile, et sa vitesse varie d'un point à l'autre. Là où il va vite, la pression est basse. Pour connaître la force, il faudrait additionner les pressions sur toute la surface, avec sa forme compliquée, son bord arrondi, sa pointe à l'arrière…

Dans une tranche du plan, l'air qui s'écoule sans source ni tourbillon est exactement le champ $\vec{F}$ de tout à l'heure. Sa vitesse $(v\_x,v\_y)$ est donc portée par une fonction holomorphe, $w=v\_x-\mathrm{i}v\_y$, tout autour de l'aile. Et la somme des pressions se ramène à une intégrale de contour.

<div class="bloc bloc-theo">
<div class="bloc-titre">Formule de Blasius</div>

Par mètre d'aile, dans un air de masse volumique $\rho$, la force $(F\_x,F\_y)$ est donnée par

<p>$$F_x-\mathrm{i}F_y = \frac{\mathrm{i}\rho}{2}\oint w^2\,\mathrm{d}z$$</p>

</div>

<details class="encadre calcul">
<summary class="encadre-titre">D'où vient-elle&nbsp;?</summary>

D'après Bernoulli, la pression est $p=\text{cste}-\frac12\rho\\,|w|^2$. La constante presse également de partout, et ne donne rien.

Sur un petit pas $\mathrm{d}z$ du contour de l'aile, la pression pousse vers l'intérieur, perpendiculairement au pas. Un quart de tour vers la gauche, c'est un facteur $\mathrm{i}$&nbsp;: la force est donc $\mathrm{d}F\_x+\mathrm{i}\\,\mathrm{d}F\_y=\mathrm{i}p\\,\mathrm{d}z$. Prenons le conjugué, avec la valeur de $p$&nbsp;:

<p>$$\mathrm{d}F_x-\mathrm{i}\,\mathrm{d}F_y = \frac{\mathrm{i}\rho}{2}\,w\,\bar{w}\,\mathrm{d}\bar{z}$$</p>

L'air ne traverse pas l'aile, il glisse le long. Sa vitesse $\bar{w}=v\_x+\mathrm{i}v\_y$ et le pas $\mathrm{d}z$ ont donc la même direction. Alors $w\\,\mathrm{d}z$ est un nombre réel, égal à son conjugué $\bar{w}\\,\mathrm{d}\bar{z}$. On remplace, et il vient $w^2\\,\mathrm{d}z$.

</details>

C'est maintenant que la magie opère. L'intégrale se calcule sur la peau de l'aile, mais le contour est un élastique, et **dehors, il n'y a aucun clou**. Gonflons-le. Éloignons-le de l'aile, jusqu'à l'horizon.

<div class="dyn-fig">
<div class="fig-titre">Peser un avion de loin</div>
<div class="ct-aile"></div>
<p class="dyn-cap">L'air arrive de la gauche. La force est calculée le long de la boucle rose, et d'elle seule. Gonflez-la autant que vous voulez.</p>
</div>

De très loin, l'aile n'est plus qu'un point. On ne voit plus ni sa pointe ni son arrondi. Il reste le vent, de vitesse $U$, et un air qui, dans l'ensemble, a un peu tourné autour de l'obstacle&nbsp;:

<p>$$w \approx U+\frac{\mathrm{i}\,\Gamma}{2\pi z}+\dots$$</p>

$\Gamma$ est la **circulation**, comptée ici dans le sens des aiguilles d'une montre. Les termes suivants, en $\frac1{z^2}$ et au-delà, portent tous les détails de la forme. Élevons au carré, et cherchons la seule puissance qui survive, $\frac1z$. Elle vient du double produit&nbsp;: $\frac{\mathrm{i}\\,U\Gamma}{\pi z}$. Un tour la multiplie par $2\pi\mathrm{i}$, et l'intégrale vaut $-2U\Gamma$. D'où $F\_x-\mathrm{i}F\_y=-\mathrm{i}\rho U\Gamma$&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">Théorème de Kutta-Joukowski</div>

<p>$$F_y = \rho\,U\,\Gamma,\qquad F_x = 0$$</p>

</div>

Toute la complexité de la forme s'est évaporée. La portance ne retient de l'aile qu'un seul nombre, la circulation. C'est un résidu.

La seconde égalité dérange&nbsp;: aucune résistance à l'avancement&nbsp;? C'est le **paradoxe de d'Alembert**. Il rappelle que nous avons supposé un air sans viscosité. Le vrai frotte un peu contre la paroi, et cela suffit à freiner l'avion. Cela suffit aussi à fixer $\Gamma$&nbsp;: l'air visqueux refuse de contourner la pointe arrière, et la circulation s'ajuste pour qu'il la quitte en douceur. C'est la condition que respecte l'animation. Inclinez l'aile, et $\Gamma$ grandit. Dans la réalité, au-delà d'une quinzaine de degrés, l'air décroche, et notre belle théorie avec lui.

<div class="encadre anecdote">
<div class="encadre-titre">Un cercle déguisé en aile</div>

En Allemagne, Martin Kutta s'intéresse dès 1902 aux planeurs d'Otto Lilienthal. À Moscou, Nikolaï Joukowski trouve la même loi en 1906. Il remarque aussi que la fonction $z+\frac1z$, appliquée à un cercle bien choisi, le transforme en profil d'aile, avec sa pointe. Or une fonction holomorphe transporte les écoulements avec elle. Il suffit donc de connaître l'air autour d'un cercle, ce qui est facile, pour le connaître autour d'une aile. L'animation ci-dessus ne fait rien d'autre&nbsp;: derrière l'aile, il y a un cercle.

</div>

## Deux derniers tours {#tours}

<details class="encadre calcul">
<summary class="encadre-titre">Additionner une infinité de termes d'un coup</summary>

Que vaut $1+\frac14+\frac19+\frac1{16}+\dots$&nbsp;? Fabriquons une fonction qui ait un pôle sur chaque entier. $\pi\cot(\pi z)=\pi\\,\frac{\cos\pi z}{\sin\pi z}$ convient&nbsp;: le sinus s'annule en chaque entier, et le résidu y vaut partout $1$. Divisons-la par $z^2$. Le résidu en $n$ devient $\frac1{n^2}$&nbsp;: **les termes de la somme sont devenus des clous**.

Entourons-les tous par un carré immense. La cotangente y reste bornée, $\frac1{z^2}$ y est minuscule, et le tour coûte zéro. La somme de tous les résidus est donc nulle, y compris celui du seul intrus, en $z=0$. Comme $\pi\cot(\pi z)=\frac1z-\frac{\pi^2}3z-\dots$, il vaut $-\frac{\pi^2}3$. Les entiers positifs et négatifs comptent autant&nbsp;:

<p>$$2\sum_{n=1}^{\infty}\frac{1}{n^2}-\frac{\pi^2}{3} = 0 \quad\Longrightarrow\quad \sum_{n=1}^{\infty}\frac1{n^2} = \frac{\pi^2}{6}$$</p>

Le $\pi$ sans cercle d'Euler avait, lui aussi, son cercle. Avec $\frac1{z^4}$, on obtient $\frac{\pi^4}{90}$, le nombre qui fixe la puissance totale rayonnée par [un corps chaud](../../../physique/phistat/planck/). Cette somme est une valeur de la [fonction de Riemann](../../arithmetique/riemann/#fonction).

</details>

<details class="encadre calcul">
<summary class="encadre-titre">Compter des racines sans les chercher</summary>

Promenons $z$ sur une boucle, et regardons $f(z)$ se promener dans un autre plan. Le compte-tours fonctionne aussi pour lui&nbsp;: $\frac{\mathrm{d}f}{f}=\frac{f\'(z)}{f(z)}\\,\mathrm{d}z$. Or $\frac{f\'}{f}$ a un pôle de résidu $1$ à chaque racine de $f$. Donc

<p>$$\begin{aligned}&\text{nombre de racines entourées}\\ &\quad= \frac{1}{2\pi\mathrm{i}}\oint\frac{f'(z)}{f(z)}\,\mathrm{d}z\\ &\quad= \text{nombre de tours de } f(z) \text{ autour de } 0\end{aligned}$$</p>

(en supposant que $f$ n'explose pas dans la boucle, et en comptant deux fois une racine double).

Prenons un polynôme de degré $n$, et une boucle gigantesque. Là-bas, seul $z^n$ compte, et il fait $n$ tours quand $z$ en fait un. Le polynôme a donc $n$ racines&nbsp;: c'est le [théorème de d'Alembert-Gauss](../../algebre/equations/#le-théorème-fondamental-de-lalgèbre), en deux phrases. C'est aussi de cette façon que l'on certifie n'avoir oublié aucun des [zéros de Riemann](../../arithmetique/riemann/#zeros)&nbsp;: on fait le tour de la région, et l'on compte.

</details>

## À retenir

1. Intégrer le long d'un chemin, c'est transformer chaque pas par $f$, et mettre les nouveaux pas bout à bout.
2. $\oint\frac{\mathrm{d}z}{z}$ compte les tours. C'est la seule puissance dont la boucle ne se referme pas.
3. Un contour est un élastique, et les pôles sont des clous. Chaque clou entouré rapporte $2\pi\mathrm{i}$ fois son résidu.
4. Une intégrale sur la droite réelle se referme par un grand détour, du côté où la fonction s'éteint.
5. Un pôle se lit&nbsp;: sa position est une fréquence, sa profondeur un amortissement. S'ils sont tous sous la route, l'effet suit la cause.
6. Sans pôle, on peut encore faire pivoter la route, et changer une oscillation en extinction.

<div class="encadre pieges">
<div class="encadre-titre">Pièges</div>

- **Le détour n'est pas toujours gratuit.** Il faut vérifier que la fonction décroît assez vite, du bon côté. Refermer du mauvais côté donne un résultat faux, sans prévenir.
- **Le sens compte.** Par le bas, on tourne dans le sens des aiguilles d'une montre, et il faut un signe moins.
- **Un pôle double peut avoir un résidu nul.** C'est le cas de $\frac1{z^2}$, qui explose pourtant plus fort que $\frac1z$.
- **Tout n'est pas un pôle.** $\sqrt z$ et $\ln z$ changent de valeur après un tour. Un contour n'a pas le droit de traverser leur rampe sans précaution.

</div>

## Exercices

<details class="exercice">
<summary class="exercice-titre">Quatre tours de piste</summary>
<p><b>1.</b> Calculer $\displaystyle\int_{-\infty}^{\infty}\frac{\mathrm{d}x}{x^2+a^2}$, avec $a\gt 0$. Que se passe-t-il quand les volcans se rapprochent de la route&nbsp;?</p>
<details class="solution">
<summary>Solution</summary>
<p>Le pôle du haut est $\mathrm{i}a$, et son résidu vaut $\frac1{2\mathrm{i}a}$ (on divise par la dérivée $2z$). L'intégrale vaut donc $\frac\pi a$. Quand $a$ tend vers $0$, elle explose&nbsp;: la route finit par passer sur un volcan. Multipliée par $\frac a\pi$, la bosse garde une aire égale à $1$ tout en devenant infiniment étroite. C'est une façon de fabriquer la fonction $\delta$ de Dirac.</p>
</details>
<p><b>2.</b> Sur une ellipse d'excentricité $e\lt 1$, la distance au Soleil fait intervenir $\frac1{1+e\cos\theta}$. Montrer que $\displaystyle\int_0^{2\pi}\frac{\mathrm{d}\theta}{1+e\cos\theta}=\frac{2\pi}{\sqrt{1-e^2}}$.</p>
<details class="solution">
<summary>Solution</summary>
<p>Un angle qui fait un tour, c'est un point qui parcourt le cercle unité. Posons $z=\mathrm{e}^{\mathrm{i}\theta}$&nbsp;: alors $\cos\theta=\frac12\left(z+\frac1z\right)$ et $\mathrm{d}\theta=\frac{\mathrm{d}z}{\mathrm{i}z}$. L'intégrale devient $\frac2{\mathrm{i}}\oint\frac{\mathrm{d}z}{ez^2+2z+e}$. Les deux pôles sont $\frac{-1\pm\sqrt{1-e^2}}{e}$. Leur produit vaut $1$, donc un seul est dans le cercle, celui du signe $+$. Son résidu est $\frac1{2ez+2}=\frac1{2\sqrt{1-e^2}}$, et il reste à multiplier par $2\pi\mathrm{i}\times\frac2{\mathrm{i}}=4\pi$.</p>
</details>
<p><b>3.</b> Calculer $\displaystyle\int_{-\infty}^{\infty}\frac{\mathrm{d}x}{(1+x^2)^2}$.</p>
<details class="solution">
<summary>Solution</summary>
<p>En $\mathrm{i}$, le pôle est double. On multiplie par $(z-\mathrm{i})^2$, ce qui laisse $\frac1{(z+\mathrm{i})^2}$, et l'on dérive&nbsp;: $-\frac2{(z+\mathrm{i})^3}$. En $z=\mathrm{i}$, $(2\mathrm{i})^3=-8\mathrm{i}$, et le résidu vaut $\frac1{4\mathrm{i}}$. L'intégrale vaut $2\pi\mathrm{i}\times\frac1{4\mathrm{i}}=\frac\pi2$.</p>
</details>
<p><b>4.</b> Un signal a pour réponse $X(\omega)=\frac{1}{\gamma-\mathrm{i}\omega}$. Où est son pôle&nbsp;? Retrouver $x(t)$ sans calcul, puis avec.</p>
<details class="solution">
<summary>Solution</summary>
<p>Le pôle est en $\omega=-\mathrm{i}\gamma$. Il est sous la route, donc rien ne se passe avant le coup. Il est à la verticale de $0$, donc il n'y a pas d'oscillation&nbsp;: c'est une extinction pure, au rythme $\gamma$. Le calcul&nbsp;: $X=\frac{\mathrm{i}}{\omega+\mathrm{i}\gamma}$, de résidu $\mathrm{i}\,\mathrm{e}^{-\gamma t}$ avec l'onde. On referme par le bas, et $x(t)=-\mathrm{i}\times\mathrm{i}\,\mathrm{e}^{-\gamma t}=\mathrm{e}^{-\gamma t}$ pour $t\gt 0$. C'est la décharge d'un condensateur.</p>
</details>
</details>

{{< script "js/dynsys.js" >}}
{{< script "js/tqc/commun.js" >}}
{{< script "js/complexes/contours.js" >}}
{{< script "js/complexes/contours3d.js" "module" >}}
