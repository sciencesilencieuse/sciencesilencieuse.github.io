+++
title = "Température et pression"
date = 2021-03-06T14:20:50+01:00
weight = 1
csscommun = ["maths.css", "dyn.css", "tqc.css", "relatge.css"]
+++

<nav class="tqc-nav" aria-label="Navigation entre les pages">
<a class="tqc-som" href="../">Thermo et φ stat</a>
<a class="tqc-suiv" href="../boltzmann/">Le facteur de Boltzmann ›</a>
<a class="tqc-suiv" href="../planck/">La loi de Planck ›</a>
</nav>

# Température, chaleur, pression

L'air de cette pièce vous semble immobile. Ses molécules filent pourtant à 500&nbsp;mètres par seconde, plus vite qu'un avion de ligne. Chacune en heurte une autre plusieurs milliards de fois par seconde, et votre peau en reçoit trois cent mille milliards de milliards par seconde sur chaque centimètre carré.

Vous ne sentez rien de tout cela. Vous sentez une **température** et une **pression**. Cette page raconte comment deux nombres si calmes sortent d'un tel vacarme. Il suffit de partir d'un choc entre deux billes.

{{< youtube-plus id="JbVNRi2R2kY" ratio="16x9" width="800" shadow="true" rounded="true" >}}

## Deux billes qui se heurtent

Une bille légère et rapide arrive sur une bille lourde et lente. Le choc est élastique&nbsp;: rien ne se perd en déformation ni en bruit. Où vont-elles repartir, et avec quelle énergie&nbsp;?

<div class="dyn-fig">
<div class="fig-titre">Qui donne, qui reçoit&nbsp;?</div>
<div class="ps-choc"></div>
<p class="dyn-cap">La rouge arrive avec une énergie de 3, la bleue de 1. Changez le décalage entre les deux trajectoires, puis tirez mille chocs au hasard.</p>
</div>

Tout dépend de l'endroit exact du contact. De plein fouet ou en frôlant, la même paire de billes repart dans des directions opposées. Et l'énergie peut passer dans les deux sens. Une lente peut **ralentir encore** en poussant une rapide.

Mais faites la somme sur mille chocs. Les directions, qui brouillaient chaque cas particulier, s'annulent entre elles. Il reste une tendance, toujours la même&nbsp;: **en moyenne, la plus riche donne à la plus pauvre**.

<details class="encadre calcul">
<summary class="encadre-titre">Les calculs de la vidéo&nbsp;: l'écart se resserre à chaque choc</summary>

Un choc élastique conserve la quantité de mouvement et l'énergie cinétique&nbsp;:

<p>$$m_1\vec v_1^{\,*}+m_2\vec v_2^{\,*}=m_1\vec v_1+m_2\vec v_2$$</p>

<p>$$\tfrac12m_1v_1^{*2}+\tfrac12m_2v_2^{*2}=\tfrac12m_1v_1^2+\tfrac12m_2v_2^2$$</p>

Vues depuis leur centre de masse, les deux billes repartent simplement dans une nouvelle direction, sans changer de vitesse. Si l'on ne sait rien de cette direction, il faut faire la moyenne sur toutes. Les produits scalaires comme $\vec v\_1\cdot\vec v\_2$ sont aussi souvent positifs que négatifs. Ils disparaissent, et il reste

<p>$$\langle E_2^*\rangle-\langle E_1^*\rangle=a\,\big(\langle E_2\rangle-\langle E_1\rangle\big)$$</p>

<p>$$a=\left(\frac{m_1-m_2}{m_1+m_2}\right)^2$$</p>

Le nombre $a$ est toujours plus petit que 1. L'écart est donc multiplié par $a$ à chaque choc&nbsp;: il fond de façon exponentielle. Avec des masses égales, $a=0$, et un seul choc suffit en moyenne. Avec des masses très différentes, $a$ est proche de 1, et l'égalisation traîne. Une mouche met du temps à arrêter un train.

En toute rigueur, les chocs de face sont plus fréquents que les rattrapages, et il faut suivre tout l'éventail des vitesses. Ce bilan complet, mené par Maxwell puis Boltzmann, conduit au même équilibre.

</details>

## Le grand partage

Remplaçons les deux billes par deux foules. À gauche, un gaz de billes légères, très agitées. À droite, des billes lourdes et paresseuses. Retirons la cloison.

<div class="dyn-fig">
<div class="fig-titre">Deux gaz font connaissance</div>
<div class="ps-melange"></div>
<p class="dyn-cap">La couleur donne l'énergie&nbsp;: bleu pour peu, rouge pour beaucoup. Une fois le mélange fait, comparez l'énergie de l'instant et la moyenne dans le temps.</p>
</div>

À chaque instant, c'est la pagaille. Certaines billes sont presque arrêtées, d'autres foncent. Une même bille passe sans cesse de la richesse à la misère. C'est un chamboule-tout à énergie, et il ne s'arrête jamais.

Passez maintenant à la moyenne dans le temps. Les couleurs se fondent en une seule. Sur la durée, **toutes les billes ont la même énergie**, les lourdes comme les légères. Chacune donne autant qu'elle reçoit.

Remarquez ce qui ne s'égalise pas&nbsp;: les vitesses. À énergie égale, une bille lourde va moins vite. Dans l'air qui vous entoure, une molécule d'hydrogène file à 1900&nbsp;m/s, une molécule d'azote à 510, un atome de xénon à 240. Ils ont pourtant tous la même énergie moyenne.

<div class="bloc bloc-theo">
<div class="bloc-titre">Équipartition de l'énergie</div>

À l'équilibre, l'énergie se répartit également, en moyenne, entre toutes les façons de bouger.

</div>

Pourquoi «&nbsp;les façons de bouger&nbsp;» plutôt que «&nbsp;les particules&nbsp;»&nbsp;? Parce que le hasard des chocs ne fait pas de différence entre une bille qui avance vers la droite et une autre qui monte. Pour une bille, il y a trois directions, donc trois réservoirs à remplir&nbsp;: $\frac12mv\_x^2$, $\frac12mv\_y^2$ et $\frac12mv\_z^2$. On les appelle des **degrés de liberté**.

## Ce que mesure un thermomètre

Deux corps en contact échangent de l'énergie jusqu'à ce que quelque chose devienne égal des deux côtés. Ce quelque chose, nous venons de le trouver&nbsp;: c'est l'énergie moyenne par degré de liberté. Or nous avions déjà un mot pour ce qui devient égal quand on attend assez longtemps. Ce mot, c'est **température**.

Un thermomètre n'est donc rien d'autre qu'un petit corps que l'on laisse participer au partage, puis que l'on regarde.

<div class="bloc bloc-def">
<div class="bloc-titre">Température</div>

L'énergie cinétique moyenne par degré de liberté vaut, par définition,

<p>$$\langle E_c\rangle=\tfrac12\,k_BT$$</p>

La constante de Boltzmann, $k\_B=1{,}38\times10^{-23}$&nbsp;J/K, ne fait que traduire des degrés en joules.

</div>

Ce n'est pas une façon de parler. Depuis 2019, le kelvin est officiellement défini ainsi&nbsp;: on a **fixé** la valeur de $k\_B$, une fois pour toutes, et la température est devenue une énergie exprimée dans une vieille unité.

Le zéro absolu se comprend alors tout seul. Ce n'est pas un froid particulièrement mordant, c'est le silence. On ne peut pas bouger moins que pas du tout. Vers le haut, en revanche, rien n'arrête l'échelle.

<div class="dyn-fig">
<div class="fig-titre">De presque rien à presque tout</div>
<div class="ps-echelle"></div>
<p class="dyn-cap">Chaque graduation multiplie la température par dix. L'électronvolt est l'énergie des électrons dans la matière&nbsp;: casser une liaison chimique en coûte quelques-uns.</p>
</div>

Nous vivons dans une bande minuscule de cette échelle, celle où $k\_BT$ est assez petit pour que les molécules tiennent, et assez grand pour qu'elles bougent.

<div class="encadre anecdote">
<div class="encadre-titre">Le thermomètre à l'envers de Monsieur Celsius</div>

En 1742, l'astronome suédois Anders Celsius propose une échelle divisée en cent degrés. L'eau y bout à **0** et gèle à **100**. L'idée n'est pas si absurde&nbsp;: à Uppsala, elle évite les nombres négatifs tout l'hiver. Celsius meurt en 1744, et l'échelle est retournée presque aussitôt. Par qui&nbsp;? On cite souvent le botaniste Linné, pour ses serres, mais aussi le Lyonnais Jean-Pierre Christin, qui avait proposé l'échelle actuelle dès 1743. Aucun des deux ne pouvait savoir que son zéro tombait 273 degrés trop haut.

</div>

<div class="encadre pieges">
<div class="encadre-titre">Chaud ne veut pas dire brûlant</div>

À 400&nbsp;km d'altitude, là où tourne la Station spatiale, l'air est souvent à plus de 700&nbsp;°C. Un astronaute sans protection y perdrait pourtant sa chaleur&nbsp;: les molécules sont très rapides, mais si rares qu'elles n'apportent presque rien. De même, les étincelles d'un cierge magique dépassent 1000&nbsp;°C et ne vous brûlent pas. La température dit combien d'énergie a **chaque** réservoir. Elle ne dit pas combien il y a de réservoirs.

</div>

La définition par l'agitation a un défaut&nbsp;: elle suppose que l'on sait ce qu'est une particule qui bouge. Il en existe une plus profonde, qui convient aussi à la lumière ou aux trous noirs. Elle regarde [le prix d'un joule en entropie](../entropie/#la-température-ou-le-prix-dun-joule), et redonne celle-ci dans le cas d'un gaz.

## Le bruit du monde

L'équipartition ne fait aucune exception pour les gros. Un grain de pollen, une bille de plomb, un piston de fonte, plongés dans un gaz, sont de gigantesques particules. Ils reçoivent eux aussi $\frac12k\_BT$ par degré de liberté.

<div class="dyn-fig">
<div class="fig-titre">Un géant dans la foule</div>
<div class="ps-brown"></div>
<p class="dyn-cap">Laissez tourner&nbsp;: les deux barres finissent par se rejoindre. Le bouton cache les petites billes, comme au microscope de Brown.</p>
</div>

Seulement, à énergie égale, le géant est lent. Un grain d'un micron tremble à 2&nbsp;millimètres par seconde. Un piston d'un kilogramme, à moins d'un dixième de **nanomètre** par seconde. Voilà pourquoi la vaisselle reste tranquille dans le placard.

La température est donc l'intensité d'un **bruit**, et ce bruit est partout. Il fait trembler les miroirs suspendus des détecteurs d'ondes gravitationnelles. Il fait grésiller les amplificateurs&nbsp;: en 1928, John Johnson mesure la tension qui s'agite toute seule aux bornes d'une simple résistance, et Harry Nyquist montre qu'elle ne dépend que de $k\_BT$. On peut mesurer la constante de Boltzmann en écoutant un fil.

<div class="encadre anecdote">
<div class="encadre-titre">Le tremblement qui prouva les atomes</div>

En 1827, le botaniste Robert Brown observe au microscope de minuscules grains échappés du pollen. Ils s'agitent sans fin. Sont-ils vivants&nbsp;? Il recommence avec de la poussière de verre, de roche, et même un fragment du Sphinx. Tout s'agite. Le mystère dure près de quatre-vingts ans.

En 1905, Einstein comprend que ces grains sont des thermomètres&nbsp;: ils rendent visible l'agitation des molécules invisibles. Il calcule de combien ils doivent s'éloigner de leur point de départ. À Paris, Jean Perrin fait les mesures. Elles tombent juste, et donnent le nombre de molécules dans un gramme d'hydrogène. Après lui, presque plus personne ne doute des atomes.

</div>

## Combien de réservoirs&nbsp;?

Versons la même quantité d'énergie dans différents corps. Tous ne se réchauffent pas autant. Pourquoi&nbsp;?

Parce que l'énergie doit se partager. Imaginez des vases reliés par le fond, un par degré de liberté. L'eau versée monte au même niveau partout, et ce niveau est la température. **Plus il y a de vases, moins le niveau monte.**

<div class="dyn-fig">
<div class="fig-titre">À chaque mouvement son vase</div>
<div class="ps-modes"></div>
<p class="dyn-cap">Le vase vif est celui du mouvement montré. Versez la même énergie dans un atome seul, une molécule à deux atomes, puis un solide.</p>
</div>

Un atome seul ne sait qu'avancer&nbsp;: trois vases. Une molécule à deux atomes avance et tourne sur elle-même&nbsp;: cinq vases. Si elle vibre, c'est deux de plus, car une vibration range son énergie à deux endroits, dans la vitesse et dans le ressort tendu. Dans un solide, plus question de voyager. Chaque atome vibre autour de sa place dans trois directions&nbsp;: six vases.

<div class="bloc bloc-def">
<div class="bloc-titre">Capacité thermique</div>

C'est l'énergie à fournir pour élever la température d'un degré. Chaque réservoir demande $\frac12k\_B$ par particule, soit $\frac12R$ par mole, avec $R=N\_Ak\_B=8{,}31$&nbsp;J/K.

Un gaz d'atomes seuls a donc pour capacité, à volume constant,

<p>$$C_V=\tfrac32\,R$$</p>

</div>

Mesurer une capacité thermique, c'est **compter les façons de bouger** d'une molécule que l'on ne voit pas. Avec une casserole et un thermomètre, on regarde à l'intérieur.

<div class="tableau-large">
<table class="tab-recap">
<tr><th></th><th>Capacité (J/K par mole)</th><th>Réservoirs mesurés</th><th>Réservoirs attendus</th></tr>
<tr><td class="g">hélium, argon</td><td>12,5</td><td>3,0</td><td>3</td></tr>
<tr><td class="g">azote, oxygène (l'air)</td><td>20,8</td><td>5,0</td><td>5, ou 7 si elle vibre</td></tr>
<tr><td class="g">cuivre</td><td>24,4</td><td>5,9</td><td>6</td></tr>
<tr><td class="g">plomb</td><td>26,6</td><td>6,4</td><td>6</td></tr>
<tr><td class="g">diamant</td><td>6,1</td><td><b>1,5</b></td><td>6</td></tr>
</table>
</div>

Le compte est bon, et même spectaculaire pour l'hélium. Mais deux lignes grincent. Pourquoi les molécules de l'air ne vibrent-elles pas&nbsp;? Et où sont passés les réservoirs du diamant&nbsp;? Gardez ces deux questions. Elles ont empoisonné Maxwell, et leur réponse ouvre la physique quantique. Nous y viendrons [à la page suivante](../boltzmann/#des-marches-trop-hautes).

<div class="encadre anecdote">
<div class="encadre-titre">Deux jeunes gens et une règle trop simple</div>

En 1819, Pierre Louis Dulong et Alexis Petit mesurent treize solides, presque tous des métaux, et remarquent que leurs atomes ont tous «&nbsp;exactement la même capacité pour la chaleur&nbsp;». Une règle aussi simple permet de corriger plusieurs masses atomiques, à une époque où l'on ignore s'il y a vraiment des atomes. Petit meurt de la tuberculose l'année suivante, à 29&nbsp;ans. Dulong, lui, avait déjà laissé un œil et des doigts dans la découverte du trichlorure d'azote, un explosif redoutable. Des historiens ont noté depuis que leurs mesures s'accordaient un peu **trop** bien. Six vases par atome&nbsp;: la règle a attendu Boltzmann pour être expliquée.

</div>

### La part de la colle

Dans un liquide, les molécules s'attirent. L'énergie que l'on apporte ne sert plus seulement à les agiter, elle sert aussi à les **écarter**. C'est un réservoir de plus&nbsp;: l'énergie potentielle.

<div class="dyn-fig">
<div class="fig-titre">S'agiter, c'est aussi s'éloigner</div>
<div class="ps-puits"></div>
<p class="dyn-cap">L'attraction entre deux atomes dessine un puits. Au fond, l'énergie se partage moitié-moitié. Montez vers le bord&nbsp;: la part de l'éloignement l'emporte.</p>
</div>

Voilà pourquoi la même molécule d'eau demande trois fois plus d'énergie dans le liquide que dans la vapeur pour se réchauffer d'un degré. L'eau liquide est une championne. C'est elle qui adoucit le climat des côtes et qui rend les bouillottes efficaces.

Le dessin explique autre chose, sans rien ajouter. Le puits n'est pas symétrique&nbsp;: raide du côté où les atomes se touchent, en pente douce de l'autre. Plus on s'agite, plus on passe de temps au loin. **Les corps se dilatent parce que le puits penche.** Et si l'énergie dépasse le bord, les atomes se quittent. C'est l'histoire que raconte la page sur les [transitions de phase](../chgt/).

## La pression, une averse sans fin

Une goutte de pluie sur un parapluie fait un petit choc. Une averse fait une poussée continue. La pression d'un gaz est une averse de molécules, si serrée que l'on n'entend plus les gouttes.

La température s'intéressait à l'énergie de **chaque** particule. La pression compte l'effet de **toutes** celles qui arrivent sur une paroi.

### Un sixième vers chaque mur

Combien en arrive-t-il&nbsp;? Simplifions sans honte. Toutes les billes vont à la même vitesse $v$, et seulement dans six directions&nbsp;: droite, gauche, avant, arrière, haut, bas. Un sixième d'entre elles file donc vers le mur rouge. Pendant une courte durée $\mathrm dt$, seules celles qui sont à moins de $v\\,\mathrm dt$ ont le temps de l'atteindre.

<div class="dyn-fig">
<div class="fig-titre">Qui va toucher le mur&nbsp;?</div>
<div class="ps-sixieme"></div>
<p class="dyn-cap">En vert, la tranche d'où l'on peut atteindre le mur à temps. En rose, les billes qui vont dans la bonne direction. Tournez la boîte pour mieux voir.</p>
</div>

Chaque bille arrive avec la quantité de mouvement $mv$ et repart avec l'opposée. Le mur encaisse $2mv$ à chaque fois. Il ne reste qu'à multiplier&nbsp;: le nombre de chocs, par l'effet d'un choc.

<p>$$F=\underbrace{\frac16\,\frac NV\,S\,v\,\mathrm dt}_{\text{nombre de chocs}}\times\underbrace{\frac{2mv}{\mathrm dt}}_{\text{effet d'un choc}}$$</p>

La vitesse apparaît **deux fois**. Des billes plus rapides frappent plus fort, et elles frappent aussi plus souvent. C'est de là que vient le carré, et donc l'énergie cinétique.

<p>$$P=\frac FS=\frac23\,\frac NV\,\langle E_c\rangle$$</p>

Or l'énergie moyenne d'une bille, avec ses trois directions, vaut $\frac32k\_BT$. Les fractions se simplifient.

<div class="bloc bloc-theo">
<div class="bloc-titre">Loi des gaz parfaits</div>

<p>$$PV=Nk_BT=nRT$$</p>

$N$ est le nombre de particules, $n$ le nombre de moles.

</div>

<details class="encadre calcul">
<summary class="encadre-titre">Un sixième, vraiment&nbsp;?</summary>

Les vraies molécules vont dans tous les sens, avec toutes sortes de vitesses. Refaisons le compte sans tricher. Parmi les molécules dont la vitesse vers le mur vaut $v\_x$, celles qui l'atteignent pendant $\mathrm dt$ occupent le volume $S\\,v\_x\\,\mathrm dt$, et chacune donne $2mv\_x$. La moitié des molécules s'éloigne du mur et ne compte pas. La pression est donc

<p>$$P=\frac12\,\frac NV\,\langle 2m\,v_x^2\rangle=\frac NV\,m\langle v_x^2\rangle$$</p>

Aucune direction n'est privilégiée, donc $\langle v\_x^2\rangle=\frac13\langle v^2\rangle$, et l'on retrouve $P=\frac23\frac NV\langle E\_c\rangle$. Le modèle aux six directions se trompe sur le nombre de chocs et sur l'effet moyen de chacun, mais les deux erreurs se compensent exactement.

</details>

Regardez ce qui **manque** dans cette loi&nbsp;: la masse des molécules, leur taille, leur nature. Une molécule lourde frappe plus fort, mais plus rarement, et la compensation est parfaite. À température donnée, chaque molécule pousse autant que n'importe quelle autre. Voilà pourquoi deux ballons identiques, l'un d'hélium, l'autre d'air, contiennent le même nombre de molécules. Avogadro l'avait deviné dès 1811.

### Porté par les chocs

Posons un piston sur le gaz et chargeons-le. Rien ne le retient, que la grêle des billes par en dessous.

<div class="dyn-fig">
<div class="fig-titre">Un piston sur une averse</div>
<div class="ps-piston"></div>
<p class="dyn-cap">Doublez le nombre de billes, ou la température, ou les poids, et regardez où le piston s'arrête. Il tremble&nbsp;: lui aussi reçoit sa part d'agitation.</p>
</div>

Avec cent soixante billes, le piston tremble. Dans un vrai gaz, une paroi d'un centimètre carré reçoit tant de chocs que leur compte, en une milliseconde, ne varie pas d'un dix-milliardième. **La pression paraît lisse parce que les molécules sont innombrables.**

Et elle est énorme. L'atmosphère appuie sur chaque centimètre carré de votre peau comme une masse d'un kilogramme. Vous ne vous écroulez pas, parce que l'intérieur de votre corps pousse autant vers l'extérieur.

<div class="encadre anecdote">
<div class="encadre-titre">«&nbsp;Rien que des absurdités&nbsp;»</div>

Daniel Bernoulli avait tout compris dès 1738&nbsp;: dans son *Hydrodynamique*, un piston chargé d'un poids repose sur des billes en mouvement. Personne ne le suit, car on croit alors que la chaleur est un fluide.

En 1845, John James Waterston, un ingénieur écossais qui enseigne en Inde, envoie à la Royal Society un long article. Tout y est, la température comme énergie des molécules et le partage entre les légères et les lourdes. L'un des rapporteurs n'y voit «&nbsp;rien que des absurdités&nbsp;». Waterston n'a pas gardé de copie, et la société ne rend pas les manuscrits. Il disparaît en 1883, sans avoir été reconnu. Lord Rayleigh retrouve l'article dans les archives et le fait imprimer en 1892. Il y ajoute un conseil aux jeunes auteurs&nbsp;: mieux vaut se faire connaître par des travaux modestes avant d'envoyer une grande idée.

</div>

Cette averse de billes sert ailleurs sur ce site. Elle pousse les [fusées](../../fluides/tuyeres/#un-gaz-des-billes-qui-se-cognent), fixe la distance entre deux chocs dans un [éclair](../../electromag/arcs/#le-libre-parcours-moyen), et donne du fil à retordre au [démon de Maxwell](../landauer/#le-démon-de-maxwell), qui voudrait trier les billes une à une.

## À retenir

1. Dans un choc, tout est possible. Sur des milliards de chocs, **la plus riche donne à la plus pauvre**.
2. L'énergie finit partagée également entre toutes les façons de bouger. La température est cette part, à un facteur près.
3. Un grain de pollen et une molécule ont la même énergie moyenne. Seule la vitesse change.
4. La capacité thermique **compte les réservoirs**&nbsp;: trois pour un atome libre, six pour un atome dans un solide.
5. La pression est une averse. La vitesse y compte deux fois, par la force et par la fréquence des chocs.
6. Il reste une énigme&nbsp;: certains réservoirs refusent de se remplir.

Une question, pour finir. Si les molécules de l'air sont si agitées, pourquoi ne partent-elles pas dans l'espace&nbsp;? Et si elles sont pesantes, pourquoi ne tombent-elles pas à nos pieds&nbsp;? La réponse est la formule la plus utile de toute la physique statistique, [le facteur de Boltzmann](../boltzmann/).

## Pour aller plus loin

> Feynman, R. *Le cours de physique*, mécanique, chapitre 39 (chocs, pression et température). [🌐](https://www.feynmanlectures.caltech.edu/I_39.html)<br>
Perrin, J. *Les Atomes* (1913).<br>
Perrin, J. *Mouvement brownien et réalité moléculaire* (1909), traduction anglaise de F. Soddy. [🌐](https://web.lemoyne.edu/GIUNTA/perrin.html)<br>
Royal Society. «&nbsp;Every cloud&nbsp;» (2023), sur l'article de Waterston. [🌐](https://royalsociety.org/blog/2023/03/every-cloud)<br>
MacTutor. «&nbsp;Errors of the Royal Society&nbsp;». [🌐](https://mathshistory.st-andrews.ac.uk/Extras/Royal_Society_errors/)<br>
Piazza, R. «&nbsp;The strange case of Dr. Petit and Mr. Dulong&nbsp;» (2018). [🌐](https://arxiv.org/abs/1807.02270)<br>
Université d'Uppsala. «&nbsp;History of the Celsius temperature scale&nbsp;». [🌐](https://www.astro.uu.se/history/celsius_scale.html)

<div class="tqc-nav"><a class="tqc-som" href="../">Thermo et φ stat</a><a href="../boltzmann/">Le facteur de Boltzmann →</a></div>

{{< script "js/dynsys.js" >}}
{{< script "js/tqc/commun.js" >}}
{{< script "js/relat/outils.js" >}}
{{< script "js/relatge/outils.js" >}}
{{< script "js/phistat/outils.js" >}}
{{< script "js/phistat/temperature.js" >}}
{{< script "js/phistat/temperature3d.js" "module" >}}
