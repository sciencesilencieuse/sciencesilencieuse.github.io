+++
title = "Énergie cinétique et travail"
date = 2026-11-18T10:00:00+01:00
weight = 1
csscommun = ["maths.css", "dyn.css", "meca.css", "cellules.css", "coriolis.css"]
+++

# Énergie cinétique et travail

D'où vient l'idée qu'un corps en mouvement porte une «&nbsp;énergie&nbsp;»&nbsp;? Pourquoi celle-ci croît-elle comme le **carré** de sa vitesse&nbsp;? Et que devient-elle quand tout s'arrête&nbsp;? Cette page suit ces questions dans l'ordre où l'histoire les a posées.


## La naissance de l'énergie cinétique et du travail

{{< youtube-plus id="ivc3-Tt56Uo" ratio="16x9" width="800" shadow=true rounded=true >}}

### Deux boules, deux comptes

Au XVII<sup>e</sup>&nbsp;siècle, on cherche ce qui se conserve quand des corps se heurtent. Descartes propose de multiplier la masse par la vitesse&nbsp;: c'est la **quantité de mouvement**, $p = mv$. On lui donne aujourd'hui un signe, selon que le corps va vers la droite ou vers la gauche. Alors le compte tombe toujours juste.

Mais le savant néerlandais Huygens n'est pas satisfait. Lançons deux boules identiques l'une contre l'autre, à la même vitesse. Leurs quantités de mouvement s'annulent. Le total est nul, alors que tout bouge&nbsp;!

<div class="dyn-fig">
<div class="fig-titre">Un choc, deux façons de compter</div>
<div class="en-chocs"></div>
<p class="dyn-cap">La boule rose a une masse de 1&nbsp;kg et arrive à 2&nbsp;m/s. Les flèches du milieu, mises bout à bout, donnent la quantité de mouvement totale.</p>
</div>

Huygens ajoute donc un second compte, où l'on multiplie la masse par le **carré** de la vitesse. Un carré n'a pas de sens gauche ou droite&nbsp;: rien ne s'annule, et le total est positif dès que quelque chose bouge. Ce compte-là traduit l'idée que l'on se fait d'une énergie de mouvement. Si les boules rebondissent parfaitement, il se conserve lui aussi.

Et si elles se collent&nbsp;? La quantité de mouvement totale ne change toujours pas. L'énergie de mouvement, elle, baisse. Elle n'a pas disparu&nbsp;: la pâte a chauffé.

### L'expérience de Galilée

Bien avant qu'on parle d'énergie, Galilée remarque qu'une hauteur de chute et une vitesse sont liées d'une façon très particulière. Un feuillet de ses notes de travail, le **folio 116v** (vers 1608), consigne une expérience que l'historien Stillman Drake a reconstituée dans les années 1970. Une bille est lâchée d'une hauteur $h$ sur un plan incliné posé sur une table. En bas, un déflecteur la renvoie à l'horizontale&nbsp;; elle roule jusqu'au bord de la table, puis tombe au sol.

L'astuce tient à la chute finale. Sa durée ne dépend que de la hauteur de la table, la même à chaque lancer. La distance $d$ parcourue horizontalement pendant la chute est donc proportionnelle à la vitesse de la bille au bord de la table&nbsp;: mesurer $d$, c'est mesurer cette vitesse.

<div class="tableau-large">
<table class="tab-recap">
<tr><th>Hauteur de lâcher $h$</th><th>Portée $d$</th><th>$d/\sqrt{h}$</th></tr>
<tr><td>300</td><td>800</td><td>46,2</td></tr>
<tr><td>600</td><td>1172</td><td>47,8</td></tr>
<tr><td>800</td><td>1328</td><td>47,0</td></tr>
<tr><td>828</td><td>1340</td><td>46,6</td></tr>
<tr><td>1000</td><td>1500</td><td>47,4</td></tr>
</table>
</div>
<p class="legende" style="text-align:center;font-size:0.9em;color:#64748b;"><i>Les mesures du folio 116v, en </i>punti<i> (un </i>punto<i> vaut environ 0,94 mm&nbsp;; la table mesure 828 </i>punti<i>, soit 78 cm).</i></p>

Le rapport $d/\sqrt{h}$ est presque constant&nbsp;: la vitesse acquise est proportionnelle à la **racine carrée de la hauteur**. Autrement dit, la hauteur de chute est proportionnelle au carré de la vitesse, $h\propto v^2$. Le $v^2$ de Huygens réapparaît là où on ne l'attendait pas.

Refaisons l'expérience. Lâchez la bille de différentes hauteurs et comparez vos points aux mesures de Galilée. Cochez ensuite «&nbsp;abscisse en $\sqrt{h}$&nbsp;»&nbsp;: les points s'alignent sur une droite. Changez enfin l'inclinaison sans toucher à la hauteur&nbsp;: la descente est plus ou moins longue, mais la bille arrive en bas avec la même vitesse, et tombe au même endroit.

<div class="anim" data-anim="galilee"></div>
{{< script "js/galilee.js" >}}

<div class="encadre">
<div class="encadre-titre">Une bille qui roule</div>

Une bille qui glisserait sans frottement arriverait en bas avec la vitesse $v=\sqrt{2gh}$. Celle de Galilée roule&nbsp;: elle consacre une partie de son énergie à tourner sur elle-même (deux septièmes pour une sphère pleine), et n'atteint que $v=\sqrt{10gh/7}$. Le facteur est le même pour toutes les hauteurs, et ne change donc rien à la proportionnalité à $\sqrt{h}$. L'animation en tient compte&nbsp;: sa courbe théorique, $d=2\sqrt{5hH/7}$ où $H$ est la hauteur de la table, suit les mesures de Galilée à environ 5&nbsp;% près.

</div>


### Quatre boîtes à un mètre, ou une boîte à quatre mètres

Leibniz fait le rapprochement. Hisser quatre boîtes d'un kilogramme à un mètre, ou une seule de ces boîtes à quatre mètres, c'est le même effort&nbsp;: dans les deux cas, on monte quatre fois une boîte d'un mètre. Laissons maintenant tout retomber.

<div class="dyn-fig">
<div class="fig-titre">Même effort, même énergie à l'arrivée</div>
<div class="en-boites"></div>
<p class="dyn-cap">Chute ralentie. Un pavé vaut l'énergie d'une boîte tombée d'un mètre.</p>
</div>

La boîte tombée de quatre mètres n'arrive que **deux fois** plus vite. Si l'énergie était proportionnelle à la vitesse, on en aurait perdu la moitié en route. Avec le carré, tout s'équilibre&nbsp;: $2^2 = 4$.

Leibniz en tire une idée neuve. L'énergie ne se crée pas pendant la chute, elle **change de forme**. Elle était rangée dans la hauteur, elle passe dans le mouvement. La forme rangée s'appelle aujourd'hui énergie potentielle de pesanteur, $E\_\text{pp} = mgh$, et la somme $E\_\text{c} + E\_\text{pp}$ reste constante tant que rien ne frotte.

### Pousser longtemps, ou pousser loin

Pendant cinquante ans, on se dispute&nbsp;: la vraie mesure du mouvement est-elle $mv$, avec Descartes, ou $mv^2$, avec Leibniz&nbsp;? Voici une question pour départager les deux camps. On pousse avec la même force un chariot léger et un chariot quatre fois plus lourd. Lequel sera le plus difficile à arrêter&nbsp;?

<div class="dyn-fig">
<div class="fig-titre">Deux chariots, une même poussée</div>
<div class="en-chariots"></div>
<p class="dyn-cap">La flèche dorée est la poussée, de 1&nbsp;newton. La bande colorée montre la distance sur laquelle elle s'exerce.</p>
</div>

Tout dépend de la façon de pousser. Sur la **même distance**, le chariot lourd avance lentement, et on le pousse plus longtemps. Les deux reçoivent la même énergie. Pendant la **même durée**, le léger file, et on le pousse sur un plus long chemin. Les deux reçoivent la même quantité de mouvement.

Les deux camps avaient raison. **Une force qui dure donne de la quantité de mouvement, une force qui se déplace donne de l'énergie.** Le temps pour l'une, l'espace pour l'autre&nbsp;: quand Einstein liera l'espace et le temps, ces deux grandeurs n'en feront plus qu'une, l'énergie-impulsion.

<div class="encadre">
<div class="encadre-titre">De la glaise pour trancher</div>

Vers 1720, le Néerlandais Willem 's&nbsp;Gravesande lâche des boules de laiton dans de la glaise molle. Une boule deux fois plus rapide n'y creuse pas un trou deux fois plus profond, mais **quatre fois**. Émilie du Châtelet reprend l'argument en faveur de Leibniz. Le facteur $\tfrac12$ vient plus tard&nbsp;: c'est Gaspard Coriolis, [celui de la force](../coriolis/), qui l'impose en 1829, en donnant au passage son nom au travail.

</div>

Sources&nbsp;:

> Bevilacqua, F. (2003). “An Historico-Critical Account of Potential Energy: Is It an Energy of Form or an Energy of Position?”. The Physics Teacher. 41 (8): 466–472<br>
> Karam, R. (2019). “Understanding energy as a subtle concept: A model for teaching and learning energy”. American Journal of Physics. 87 (7): 495–501

## Pourquoi une énergie cinétique en $v^2$&nbsp;?

{{< youtube-plus id="3a2qOozWpr0" ratio="16x9" width="800" shadow=true rounded=true >}}

Voici trois réponses. La première vient d'un voyage en train, la deuxième d'une rangée de ressorts, la troisième d'un simple dessin.

### Deux boules de pâte dans un train

Lançons une boule de pâte à modeler contre un mur. Elle s'écrase et s'arrête&nbsp;: toute son énergie devient de la chaleur. Mesurer l'échauffement, c'est mesurer l'énergie qu'elle avait. Appelons «&nbsp;une part&nbsp;» l'énergie d'une boule à la vitesse $v$.

Deux boules lancées l'une contre l'autre, chacune à la vitesse $v$, s'arrêtent net. Chacune sert de mur à l'autre, et la pâte reçoit deux parts de chaleur. Faisons l'expérience dans un train qui roule lui-même à la vitesse $v$, et regardons-la depuis le quai.

<div class="dyn-fig">
<div class="fig-titre">Le même choc, deux spectateurs</div>
<div class="en-train"></div>
<p class="dyn-cap">Vu du quai, une boule est immobile et l'autre va deux fois plus vite.</p>
</div>

**Un thermomètre indique la même température, qu'on le lise du train ou du quai.** Les deux spectateurs doivent donc compter la même chaleur&nbsp;: deux parts. Mais du quai, la pâte écrasée avance encore, avec le train. Cela fait deux boules à la vitesse $v$, donc deux parts de plus. Avant le choc, une seule boule bougeait, à la vitesse $2v$. C'est elle qui a tout payé&nbsp;: **quatre parts**.

Doubler la vitesse quadruple l'énergie. Le carré ne vient pas d'une propriété de la pâte. Il vient de ce que les lois de la physique sont les mêmes dans le train et sur le quai.

### La preuve de Bernoulli en animation

Cette deuxième preuve est fabuleuse d'intuition géométrique. Elle fait apparaître l'[escargot de Pythagore](https://youtu.be/2Ea1hh81dds) (voir aussi la [page de géométrie](../../../maths/geometrie/geo1/#escargot-de-pythagore)).

L'argument de Johann Bernoulli repose sur des **ressorts identiques qui se bloquent** une fois comprimés. Un tel ressort, heurté de face par une bille animée d'une unité de vitesse, l'arrête et garde l'énergie qu'il a reçue&nbsp;: prenons-la pour unité d'énergie. Combien de ressorts faut-il pour arrêter une bille de $n$ unités de vitesse&nbsp;?

On pourrait croire qu'il en faut $n$, alignés les uns derrière les autres. Mais un ressort n'absorbe qu'**une** unité de vitesse dans son axe&nbsp;: une bille plus rapide le comprimerait au-delà de sa course. Bernoulli dispose donc ses ressorts en biais. Chacun, fixé à un support, porte à son extrémité une plaque parfaitement lisse. Décomposons la vitesse $v$ de la bille en deux composantes orthogonales&nbsp;:

- une composante $v\_\parallel=1$ perpendiculaire à la plaque, dans l'axe du ressort&nbsp;: en heurtant la plaque, la bille la fait reculer et comprime le ressort, qui absorbe peu à peu cette composante puis se bloque&nbsp;;
- une composante $v\_\perp=\sqrt{v^2-1}$ parallèle à la plaque&nbsp;: une surface lisse ne peut pousser que perpendiculairement à elle-même, elle ne touche donc pas à cette composante. La bille longe la plaque pendant la compression, puis la quitte tangentiellement avec cette seule vitesse.

À chaque ressort, le carré de la vitesse diminue donc exactement de $1$&nbsp;: $v^2$ passe de $n^2$ à $n^2-1$, puis $n^2-2$, et ainsi de suite jusqu'à $0$. Il faut $n^2$ ressorts pour arrêter la bille&nbsp;: son énergie vaut $n^2$ unités, elle est proportionnelle au carré de sa vitesse.

<div class="anim" data-anim="bernoulli"></div>
{{< script "js/bernoulli.js" >}}

Les vitesses successives, tracées depuis un même point (à droite), dessinent l'[escargot de Pythagore](../../../maths/geometrie/geo1/#escargot-de-pythagore) parcouru de l'extérieur vers l'intérieur. Chaque triangle rectangle a pour côtés $1$ (en rose, la part absorbée par un ressort) et $\sqrt{m-1}$ (la vitesse qui reste), et pour hypoténuse $\sqrt{m}$, la vitesse avant le choc.

<div class="encadre">
<div class="encadre-titre">Pourquoi un ressort en biais absorbe-t-il la même énergie&nbsp;?</div>

C'est le cœur de l'argument, et c'est un principe de relativité à la Galilée. Plaçons-nous dans un référentiel qui glisse le long de la plaque à la vitesse $v\_\perp$. Dans ce référentiel, la plaque défile parallèlement à elle-même, mais la bille arrive de face, avec une seule unité de vitesse&nbsp;: c'est exactement la situation de référence, et le ressort se bloque en ayant stocké une unité d'énergie. Les mouvements dans deux directions perpendiculaires s'ignorent l'un l'autre, et c'est ce qui permet de décomposer la vitesse.

</div>

### Une affaire de triangles

Troisième façon de voir&nbsp;: demandons-nous sur quelle distance il faut pousser. Une force constante augmente la vitesse régulièrement. Pour atteindre une vitesse double, il faut donc pousser **deux fois plus longtemps**. Mais on roule aussi **deux fois plus vite** en moyenne. La distance de poussée est multipliée par quatre.

<div class="dyn-fig">
<div class="fig-titre">Une distance qui se compte en triangles</div>
<div class="en-triangles"></div>
<p class="dyn-cap">La distance parcourue est l'aire sous la droite. Le rectangle en tirets serait la distance parcourue si l'on roulait dès le départ à la vitesse finale.</p>
</div>

Un triangle de côté $n$ contient toujours $n^2$ petits triangles&nbsp;: voilà le carré. Et ce triangle est la **moitié** du rectangle, car on part de zéro et la vitesse moyenne n'est que la moitié de la vitesse finale&nbsp;: voilà le $\tfrac12$.

C'est aussi vrai à l'envers, au freinage. Sur route sèche, il faut environ 14&nbsp;m pour arrêter une voiture lancée à 50&nbsp;km/h, une fois la pédale enfoncée. À 100&nbsp;km/h, il en faut 55.

<details class="encadre">
<summary class="encadre-titre">Le calcul</summary>

Avec les mots de la figure&nbsp;: une force $F$ donne l'accélération $F/m$. Pour atteindre la vitesse $v$, elle doit agir pendant ${t = mv/F}$, à la vitesse moyenne $v/2$, donc sur la distance ${d = mv^2/(2F)}$. L'énergie reçue est

$$F\\,d = \tfrac12\\,mv^2.$$

Si la force varie en route, on découpe le trajet en petits pas. Pendant chacun d'eux, ${F\\,\mathrm dx = m\\,\frac{\mathrm dv}{\mathrm dt}\\,\mathrm dx = mv\\,\mathrm dv}$. En ajoutant tous ces petits travaux entre $A$ et $B$, on obtient

$$W = \int\_{v\_A}^{v\_B} mv\\,\mathrm dv = \tfrac12\\,mv\_B^2 - \tfrac12\\,mv\_A^2.$$

La force n'intervient plus&nbsp;: seules comptent la vitesse de départ et celle d'arrivée.

</details>

Sources&nbsp;:

> Prentis, J. J. (2005). “Why is the energy of motion proportional to the square of the velocity?”. American Journal of Physics. 73 (8): 701–707<br>
> Maimon, R. (2011). “Why does kinetic energy increase quadratically, not linearly, with speed?”. Physics Stack Exchange. [🌐](https://physics.stackexchange.com/questions/535/why-does-kinetic-energy-increase-quadratically-not-linearly-with-speed/14752#14752)

## Le travail, ou comment payer en énergie

Pour changer l'énergie d'un corps, il faut une force **et** un déplacement. Leur produit s'appelle le travail. Encore faut-il que la force aide au déplacement.

### Seule compte la part utile

<div class="dyn-fig">
<div class="fig-titre">Une corde tirée de biais</div>
<div class="en-luge"></div>
<p class="dyn-cap">La luge avance de 3&nbsp;m vers la droite. La force vaut toujours 10&nbsp;newtons, mais sa direction change.</p>
</div>

Tirée dans le sens de la marche, la corde donne tout ce qu'elle peut&nbsp;: 30&nbsp;joules. En biais, une partie de l'effort soulève la luge au lieu de la faire avancer. À 90°, la force ne sert plus à rien pour la vitesse&nbsp;: elle **ne travaille pas**. Au-delà, elle retient la luge et lui prend de l'énergie.

C'est ce que résume le produit scalaire, qui ne garde que la part de la force dirigée le long du trajet&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">Théorème de l'énergie cinétique</div>

Le travail d'une force constante sur un trajet de $A$ à $B$ vaut

$$W = \vec F\cdot\overrightarrow{AB} = F \times AB \times \cos\alpha.$$

La variation d'énergie cinétique d'un corps est la somme des travaux de toutes les forces qu'il subit&nbsp;: ${\Delta E\_\text{c} = \sum W}$.

</div>

### Peu importe le chemin

Le poids tire vers le bas. Il ne travaille donc que sur la partie **verticale** du chemin. Quant au toboggan, il pousse toujours perpendiculairement à la piste&nbsp;: il ne travaille pas du tout. Conséquence&nbsp;: la forme de la piste ne compte pas.

<div class="dyn-fig">
<div class="fig-titre">Trois toboggans, une seule vitesse par étage</div>
<div class="en3-toboggans"></div>
<p class="dyn-cap">Une bille grossit quand elle franchit le plan bleu, et sa vitesse s'affiche. La dernière case donne la vitesse d'une chute verticale jusqu'à ce niveau.</p>
</div>

Les trois billes n'arrivent pas en même temps. Mais à chaque étage, elles ont **la même vitesse**, celle d'une chute toute droite. L'altitude suffit à la connaître. C'est ce qui permet de parler d'une énergie rangée dans la hauteur&nbsp;: elle dépend de l'endroit où l'on est, pas de la façon dont on y est venu.

Un ressort range l'énergie de la même manière. Plus on l'étire, plus il résiste&nbsp;: la force part de zéro et grandit régulièrement. On retrouve le triangle de tout à l'heure, avec son carré et sa moitié. Un ressort de raideur $k$ étiré d'une longueur $x$ contient ${\tfrac12 kx^2}$.

### Pourquoi se fatigue-t-on à ne rien faire&nbsp;?

Tenir un sac à bout de bras épuise. Pourtant le sac ne bouge pas, et la force ne travaille pas. Un crochet au mur le tiendrait des années sans rien dépenser. Que fait le muscle de plus que le crochet&nbsp;?

<div class="dyn-fig">
<div class="fig-titre">Un muscle qui rattrape sans cesse</div>
<div class="en-muscle"></div>
<p class="dyn-cap">En bleu et en rose, les filaments du muscle, très grossis et très ralentis. Le mouvement de la charge est exagéré.</p>
</div>

Il ne sait pas se bloquer. Ses filaments s'agrippent, lâchent, glissent un peu, puis se rattrapent par un petit saut. La charge redescend puis remonte sans arrêt, d'une distance infime. Au total, elle ne gagne rien. Mais chaque saut coûte de l'énergie, et le muscle ne sait pas la récupérer quand il cède du terrain, comme le ferait un ressort. **Tenir une charge, c'est la remonter sans cesse.**

<div class="encadre">
<div class="encadre-titre">Où l'énergie est-elle rangée&nbsp;?</div>

Dit-on qu'une boîte sur une étagère «&nbsp;contient&nbsp;» de l'énergie par simple convention&nbsp;? Einstein a montré que non. L'énergie rangée se pèse, selon ${E = mc^2}$. Porter une boîte de 1&nbsp;kg à 1&nbsp;m de haut alourdit l'ensemble Terre-boîte de $10^{-16}$&nbsp;kg, la masse d'une petite bactérie. De même, un ressort comprimé pèse plus lourd qu'un ressort détendu, et une pile AAA chargée pèse environ 0,1&nbsp;milliardième de gramme de plus qu'une pile vide.

</div>


## Où passe l'énergie quand tout s'arrête&nbsp;?

Une balle finit par ne plus rebondir. Un vélo ralentit quand on cesse de pédaler. L'énergie de mouvement a disparu, et cette fois elle n'est rangée nulle part. Où est-elle passée&nbsp;?

<div class="dyn-fig">
<div class="fig-titre">Les quatre visages d'une même énergie</div>
<div class="en-rebonds"></div>
<p class="dyn-cap">Au sol, la balle s'écrase comme un ressort, mais n'en rend qu'une partie. Le reste la réchauffe.</p>
</div>

Elle est devenue de la **chaleur**. Et la chaleur est encore de l'énergie cinétique&nbsp;! C'est celle des atomes, qui s'agitent dans tous les sens. La température mesure cette agitation. Voici ce qui se passe à cette échelle quand une boule freine dans un gaz.

<div class="dyn-fig">
<div class="fig-titre">Du mouvement d'ensemble à l'agitation</div>
<div class="en3-gaz"></div>
<p class="dyn-cap">Tous les chocs sont calculés, sans aucun frottement. Les particules rapides virent à l'orange. On peut tourner la boîte à la souris ou au doigt.</p>
</div>

À chaque choc, la boule cède un peu d'énergie à une particule. **Rien ne se perd, tout se disperse.** À la fin, la boule n'a guère plus d'énergie qu'une particule parmi d'autres, et le gaz est un peu plus chaud.

Passons le film à l'envers. Des centaines de particules se concertent pour frapper la boule du bon côté, au bon moment, et la relancer. Aucune loi du choc ne l'interdit. Mais il faudrait un miracle de coordination, et on ne le voit jamais. C'est ce que mesure l'entropie&nbsp;: l'énergie passe volontiers de l'ordre au désordre, et ne revient pas.

La quantité de chaleur peut être énorme. Une capsule de 5&nbsp;tonnes qui rentre dans l'atmosphère à 10&nbsp;km/s doit se défaire de 250&nbsp;milliards de joules. C'est plus de dix fois ce qu'un foyer français consomme en un an.


## Où va l'essence&nbsp;?

Une voiture roule à 120&nbsp;km/h sur une route plate. Sa vitesse est constante, donc son énergie cinétique aussi. Pourquoi faut-il alors laisser le moteur allumé&nbsp;? Parce qu'il doit rembourser, seconde après seconde, ce que l'air et les pneus emportent.

<div class="dyn-fig">
<div class="fig-titre">Le prix de la vitesse</div>
<div class="en-voiture"></div>
<p class="dyn-cap">Voiture d'une tonne, à la carrosserie plutôt bien profilée. La colonne bleue est l'air rencontré en un dixième de seconde.</p>
</div>

**L'air.** À 120&nbsp;km/h, la voiture rencontre 72&nbsp;kg d'air par seconde. Cet air était immobile, elle le met en mouvement&nbsp;: elle lui donne de l'énergie cinétique, à ses frais. Si tout l'air rencontré partait à la vitesse $v$ de la voiture, il recevrait, sur une distance $\Delta x$, l'énergie ${\tfrac12\\,(\rho S\\,\Delta x)\\,v^2}$, où $S$ est la surface de la voiture vue de face et $\rho$ la masse volumique de l'air. Une voiture bien dessinée n'en entraîne qu'une fraction $C\_x$, 30&nbsp;% ici. D'où la force

$$f = \tfrac12\\,\rho\\,S\\,C\_x\\,v^2.$$

Cette formule ressemble à celle de l'énergie cinétique parce que **c'est** une énergie cinétique, celle de l'air bousculé.

**Les pneus.** Le pneu s'écrase en touchant la route, puis reprend sa forme. Comme la balle, il ne rend pas tout ce qu'il a reçu, et il chauffe. Cette perte est presque la même pour chaque kilomètre, quelle que soit la vitesse.

La puissance est le travail fourni en une seconde&nbsp;: la force multipliée par la vitesse. Pour l'air, elle croît donc comme le **cube** de la vitesse. À 120&nbsp;km/h, l'air prend 12&nbsp;kW et les pneus 5. Le moteur doit fournir 17&nbsp;kW, soit 23&nbsp;chevaux.

Pour cela, il brûle 5,4&nbsp;litres aux 100&nbsp;km, qui libèrent environ 60&nbsp;kW. Seuls 28&nbsp;% de l'énergie de l'essence arrivent donc aux roues. Tout le reste part en chaleur, dans le radiateur et le pot d'échappement. Et l'énergie des roues finit, elle aussi, en chaleur, dans l'air et dans la gomme.

<script src="/js/dynsys.js"></script>
<script src="/js/tqc/commun.js"></script>
<script src="/js/meca/outils.js"></script>
<script src="/js/energie.js"></script>
{{< script "js/energie3d.js" "module" >}}
