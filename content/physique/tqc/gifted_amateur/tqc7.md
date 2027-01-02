+++
title = "TQC-7 : diagrammes de Feynman"
date = 2021-03-06T14:20:50+01:00
weight = 8
hidden = true
csscommun = ["maths.css", "dyn.css", "tqc.css"]
+++

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../tqc6/">‹ Partie 6</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../tqc8/">Partie 8 ›</a>
</nav>

# Dessiner pour calculer

<p class="tqc-source">Partie 7 des notes de lecture de <i>Quantum Field Theory for the Gifted Amateur</i>, de Thomas Lancaster et Stephen Blundell.</p>

En 1948, calculer une correction à la diffusion de deux électrons prenait des mois, avec des centaines de termes et autant d'occasions de se tromper. Un an plus tard, un étudiant y parvenait en une soirée. Entre les deux, Richard Feynman avait remplacé les formules par de petits dessins.

Ces dessins ont l'air de raconter une histoire&nbsp;: deux particules s'approchent, l'une lance quelque chose, l'autre l'attrape. C'est ce qui les rend si commodes, et un peu trompeurs. Car chaque trait et chaque point du dessin est en réalité un **facteur dans une intégrale**. Ce chapitre explique d'où viennent les dessins, comment les traduire, puis comment en tirer un nombre qu'un détecteur peut confirmer.

Le chemin&nbsp;:

1. décider **ce que l'on mesure**&nbsp;: avant et après, jamais pendant (la matrice $S$)&nbsp;;
2. développer en nombre de **collisions** (Dyson)&nbsp;;
3. transformer chaque terme en une liste de **câblages** (Wick)&nbsp;;
4. **dessiner** les câblages, et ne plus jamais refaire le calcul&nbsp;;
5. passer de l'amplitude au **nombre de clics** dans un détecteur, et retrouver la force de Yukawa au bout du chemin.

## La matrice S

### Ce qu'on mesure

Au CERN, deux protons arrivent de très loin, quelque chose se passe sur une distance d'un milliardième de micromètre, et des particules s'éloignent vers les détecteurs. On ne voit jamais la collision. On connaît ce qui est entré et ce qui est sorti, longtemps avant et longtemps après, quand les particules sont si éloignées qu'elles s'ignorent.

Toute la physique accessible tient donc dans un tableau&nbsp;: une ligne par sortie possible, une colonne par entrée possible, et dans chaque case une amplitude.

<div class="bloc bloc-def">
<div class="bloc-titre">Matrice S</div>

<p>$$S_{fi} = \langle f\vert \,\hat{S}\,\vert i\rangle$$</p>

L'opérateur $\hat{S}$ est l'évolution de $t=-\infty$ à $t=+\infty$. La probabilité de la transition est $|S\_{fi}|^2$.

</div>

$\hat{S}$ est **unitaire**&nbsp;: quelque chose sort toujours. La somme des probabilités de toutes les sorties est égale à 1.

### La représentation d'interaction

Séparons l'énergie en deux&nbsp;: ${\hat{H}=\hat{H}\_0+\hat{H}\'}$. La première partie, $\hat{H}\_0$, est celle du système laissé tranquille, et nous savons la résoudre exactement. La seconde, $\hat{H}\'$, est tout ce qui vient le déranger.

Prenons un exemple que nous garderons jusqu'à Wick&nbsp;: une balançoire, de masse 1 et de pulsation $\omega$, qu'une main pousse avec une force $f(t)$.

<p>$$\hat{H}_0 = \tfrac12\hat{p}^2+\tfrac12\omega^2\hat{x}^2$$</p>

<p>$$\hat{H}' = -f(t)\,\hat{x}$$</p>

$\hat{H}\_0$ est l'oscillateur de la [partie&nbsp;1](../tqc1/). $\hat{H}\'$ est l'énergie associée à la poussée, puisqu'une force $f$ dérive du potentiel $-fx$. Les deux effets se mélangent sans cesse, car la balançoire oscille d'elle-même pendant qu'elle répond à la main.

Dirac propose de les séparer en changeant de point de vue. Dessinons l'état de la balançoire comme un point, sa position en abscisse et sa vitesse en ordonnée. Sans la main, ce point décrit un cercle, à vitesse constante. Montons donc sur un manège qui tourne au même rythme. Vu du manège, la balançoire libre est immobile, et si le point bouge, la main est seule responsable.

<div class="dyn-fig">
<div class="fig-titre">Monter sur le manège</div>
<div class="tq-manege"></div>
<p class="dyn-cap">En rose, l'état de la balançoire. En ocre, la main, qui pousse depuis le sol. Au sol, la poussée va toujours dans la même direction, mais le point tourne sans arrêt. Sur le manège, le point ne bouge que si l'on pousse, mais c'est la main qui tourne. Les petites flèches gardent la trace de chaque poussée.</p>
</div>

Il n'y a qu'une main et qu'une poussée. Mais sa direction dépend de l'endroit d'où on la regarde&nbsp;: fixe depuis le sol, elle tourne quand on la voit du manège. La première description est $\hat{H}\'$, la seconde s'appelle $\hat{H}\_I(t)$. **$\hat{H}\_I$ n'est donc pas un troisième morceau de l'énergie&nbsp;: c'est $\hat{H}\'$, vu du manège.**

<div class="bloc bloc-def">
<div class="bloc-titre">Interaction vue du manège</div>

<p>$$\hat{H}_I(t) = {\mathrm{e}}^{{\mathrm{i}}\hat{H}_0t}\;\hat{H}'\;{\mathrm{e}}^{-{\mathrm{i}}\hat{H}_0t}$$</p>

</div>

La formule se lit de droite à gauche&nbsp;: descendre du manège, recevoir la poussée, remonter. Quant à $\hat{H}\_0$, il n'a pas disparu, c'est lui qui fait tourner le manège. Il ne reste donc que l'interaction pour faire bouger les états&nbsp;:

<p>$${\mathrm{i}}\,\frac{{\mathrm{d}}}{{\mathrm{d}} t}\vert \psi_I\rangle = \hat{H}_I(t)\,\vert \psi_I\rangle$$</p>

<details class="encadre calcul">
<summary class="encadre-titre">Pourquoi $\hat{H}_0$ s'efface de l'équation</summary>

L'état vu du manège est l'état ordinaire, dont on a défait la rotation libre&nbsp;: $\vert \psi\_I\rangle = {\mathrm{e}}^{{\mathrm{i}}\hat{H}\_0t}\\,\vert \psi\rangle$. Quand on dérive, l'exponentielle fait descendre un $-\hat{H}\_0$, et l'équation de Schrödinger apporte $\hat{H}\_0+\hat{H}\'$&nbsp;:

<p>$$\begin{aligned}
{\mathrm{i}}\,\frac{{\mathrm{d}}}{{\mathrm{d}} t}\vert \psi_I\rangle &amp;= {\mathrm{e}}^{{\mathrm{i}}\hat{H}_0t}\left(-\hat{H}_0+\hat{H}_0+\hat{H}'\right)\vert \psi\rangle\\
&amp;= {\mathrm{e}}^{{\mathrm{i}}\hat{H}_0t}\,\hat{H}'\,\vert \psi\rangle
\end{aligned}$$</p>

La rotation du manège compense exactement l'évolution libre. Il reste à réécrire $\vert \psi\rangle$ comme ${\mathrm{e}}^{-{\mathrm{i}}\hat{H}\_0t}\\,\vert \psi\_I\rangle$, et $\hat{H}\_I(t)$ apparaît.

</details>

À la [partie&nbsp;3](../tqc3/), nous avions hésité entre faire tourner les états ou les opérateurs. Le manège est un partage entre les deux&nbsp;:

<div class="tableau-large">

| Point de vue | Ce qui fait évoluer les états | Ce qui fait évoluer les opérateurs |
|:--|:--|:--|
| Schrödinger | tout, ${\hat{H}\_0+\hat{H}\'}$ | rien, ils sont fixes |
| Heisenberg | rien, ils sont fixes | tout, ${\hat{H}\_0+\hat{H}\'}$ |
| Interaction | l'interaction seule, par $\hat{H}\_I$ | la partie libre $\hat{H}\_0$ seule |

</div>

Reste à écrire $\hat{H}\_I$ en pratique. Il suffit de faire monter sur le manège les opérateurs dont $\hat{H}\'$ est fabriqué. Pour la balançoire, il n'y en a qu'un, $\hat{x}$. Il contient ${\hat{a}}$ et ${\hat{a}^\dagger}$, qui tournent en sens opposés&nbsp;:

<p>$$\hat{x}_I(t) = \frac{1}{\sqrt{2\omega}}\left({\hat{a}}\,{\mathrm{e}}^{-{\mathrm{i}}\omega t}+{\hat{a}^\dagger}\,{\mathrm{e}}^{{\mathrm{i}}\omega t}\right)$$</p>

C'est la position d'une balançoire que personne ne pousse. D'où ${\hat{H}\_I(t)=-f(t)\\,\hat{x}\_I(t)}$.

Et les champs&nbsp;? **Ils jouent le rôle de $\hat{x}$.** Un champ quantique est une collection de balançoires, une par onde, et l'interaction est fabriquée avec lui. Dans la théorie $\phi^4$, par exemple, $\hat{H}\'$ additionne $\frac{\lambda}{4!}\hat{\phi}^4$ sur tout l'espace. Faire monter $\hat{\phi}$ sur le manège, c'est faire tourner chaque ${\hat{a}}\_{\boldsymbol{p}}$ à son rythme $E\_{\boldsymbol{p}}$. On retrouve mot pour mot le champ libre de la [partie&nbsp;4](../tqc4/#la-décomposition-en-modes).

<div class="tableau-large">

| | La balançoire | Le champ $\phi$ |
|:--|:--|:--|
| $\hat{H}\_0$, la partie libre | ${\omega\\,{\hat{a}^\dagger}{\hat{a}}}$ | ${\int\\!{\mathrm{d}}^3p\\;E\_{\boldsymbol{p}}\\,{\hat{a}^\dagger}\_{\boldsymbol{p}}{\hat{a}}\_{\boldsymbol{p}}}$ |
| $\hat{H}\'$, l'interaction | ${-f(t)\\,\hat{x}}$ | ${\int\\!{\mathrm{d}}^3x\\;\frac{\lambda}{4!}\\,\hat{\phi}^4}$ |
| $\hat{H}\_I(t)$, la même, vue du manège | ${-f(t)\\,\hat{x}\_I(t)}$ | ${\int\\!{\mathrm{d}}^3x\\;\frac{\lambda}{4!}\\,\hat{\phi}\_I^{\\,4}}$ |

</div>

<p class="tqc-sous">Les énergies de point zéro sont omises&nbsp;: elles ne changent rien ici.</p>

L'avantage est immense. Le vrai champ, celui qui subit l'interaction, serait inextricable. Le champ du manège ignore qu'elle existe. Tout ce que nous savons des champs libres, modes, commutateurs, propagateurs, reste donc valable. Dans la suite, tous les champs sont ceux du manège, et l'on n'écrit plus leur indice $I$.

### La série de Dyson

Résolvons cette équation par petits pas. À chaque instant, l'état est multiplié par ${1-{\mathrm{i}}\hat{H}\_I(t)\\,{\mathrm{d}} t}$. Le $1$ dit qu'il ne se passe rien, le second terme que l'interaction agit une fois. Pour la balançoire, c'est une poussée&nbsp;; pour des particules, une collision.

Avec trois instants seulement, du plus ancien (1) au plus récent (3), on multiplie trois parenthèses. Développer, c'est choisir dans chacune «&nbsp;rien&nbsp;» ou «&nbsp;une collision&nbsp;»&nbsp;:

<p>$$\begin{aligned}
&amp;(1-{\mathrm{i}}\hat{H}_3{\mathrm{d}} t)(1-{\mathrm{i}}\hat{H}_2{\mathrm{d}} t)(1-{\mathrm{i}}\hat{H}_1{\mathrm{d}} t)\\
&amp;= 1-{\mathrm{i}}\,(\hat{H}_1+\hat{H}_2+\hat{H}_3)\,{\mathrm{d}} t\\
&amp;\;+(-{\mathrm{i}})^2(\hat{H}_2\hat{H}_1+\hat{H}_3\hat{H}_1+\hat{H}_3\hat{H}_2)\,{\mathrm{d}} t^2\\
&amp;\;+\dots
\end{aligned}$$</p>

Aucune collision, puis une seule, à l'une des trois dates, puis deux, à deux dates différentes. Avec une infinité d'instants, les sommes deviennent des intégrales, et l'on obtient la somme de toutes les histoires possibles&nbsp;:

<p>$$\begin{aligned}\hat{U} = 1&amp;-{\mathrm{i}}\!\int\!{\mathrm{d}} t_1\,\hat{H}_I(t_1)\\ &amp;+(-{\mathrm{i}})^2\!\iint\limits_{t_1&gt;t_2}\!{\mathrm{d}} t_1{\mathrm{d}} t_2\,\hat{H}_I(t_1)\hat{H}_I(t_2)+\dots\end{aligned}$$</p>

L'ordre est important&nbsp;: la collision la plus ancienne agit la première, donc s'écrit à droite. La contrainte $t\_1\gt t\_2$ est encombrante. On s'en libère en remarquant qu'elle découpe un carré en deux moitiés. Si l'on convient, avec le symbole $T$, de toujours ranger les opérateurs dans l'ordre des dates, les deux moitiés donnent la même chose. On intègre sur tout le carré, et l'on divise par deux.

<div class="schema">
<div class="sch-wrap">
<div class="sch-fig" style="--w:344px">
<div style="position:relative"><svg viewBox="0 0 344 310" role="img" aria-label="Le carré des temps, partagé en deux triangles par la diagonale. Un point et son symétrique." style="display:block;width:100%;height:auto"><polygon points="56,284 56,44 296,44" fill="#004D80" fill-opacity=".13"/><polygon points="56,284 296,284 296,44" fill="#006C65" fill-opacity=".13"/><polyline points="56.0,284.0 56.0,18.2" fill="none" stroke="#94A3B8" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><polygon points="56.0,14.0 60.3,24.5 51.7,24.5" fill="#94A3B8"/><polyline points="56.0,284.0 321.8,284.0" fill="none" stroke="#94A3B8" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><polygon points="326.0,284.0 315.5,288.3 315.5,279.7" fill="#94A3B8"/><polyline points="56.0,44.0 296.0,44.0 296.0,284.0" fill="none" stroke="#94A3B8" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><polyline points="56.0,284.0 296.0,44.0" fill="none" stroke="#475569" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="6 5"/><polyline points="155.0,185.0 126.5,156.5" fill="none" stroke="#C2700A" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="124.0,154.0 132.7,157.6 127.6,162.7" fill="#C2700A"/><polyline points="155.0,185.0 183.5,213.5" fill="none" stroke="#C2700A" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="186.0,216.0 177.3,212.4 182.4,207.3" fill="#C2700A"/><circle cx="118" cy="148" r="4.5" fill="#fff" stroke="#004D80" stroke-width="2"/><circle cx="192" cy="222" r="4.5" fill="#fff" stroke="#006C65" stroke-width="2"/></svg><span class="sch-l e" style="left:13.4%;top:6.5%;color:#475569">$t_2$</span><span class="sch-l" style="left:93.6%;top:97.1%;color:#475569">$t_1$</span><span class="sch-l e" style="left:14.0%;top:15.5%;color:#475569">fin</span><span class="sch-l e" style="left:14.0%;top:89.7%;color:#475569">début</span><span class="sch-l e" style="left:86.6%;top:97.1%;color:#475569">fin</span><span class="sch-l s" style="left:16.3%;top:97.1%;color:#475569">début</span><span class="sch-l" style="left:37.8%;top:21.3%;color:#004D80">$t_2\gt t_1$</span><span class="sch-l" style="left:37.8%;top:30.3%;color:#004D80">$\hat{H}(t_2)\hat{H}(t_1)$</span><span class="sch-l" style="left:68.0%;top:77.4%;color:#006C65">$t_1\gt t_2$</span><span class="sch-l" style="left:68.0%;top:85.8%;color:#006C65">$\hat{H}(t_1)\hat{H}(t_2)$</span><span class="sch-l e" style="left:31.4%;top:49.0%;color:#004D80">$(a,b)$</span><span class="sch-l s" style="left:58.4%;top:67.7%;color:#006C65">$(b,a)$</span></div>
</div>
</div>
<p class="schema-cap">À chaque point $(a,b)$ du triangle bleu correspond un point $(b,a)$ du triangle vert, où les deux mêmes collisions ont simplement échangé leurs noms. Les deux triangles pèsent donc autant.</p>
</div>

À l'ordre $n$, les dates $t\_1,\dots,t\_n$ remplissent un cube de dimension $n$. Les $n!$ façons de les ranger le découpent en autant de morceaux de même volume, des **simplexes**&nbsp;: deux triangles dans le carré, six tétraèdres dans le cube. Un seul respecte l'ordre imposé, mais grâce à $T$, tous donnent la même contribution. On intègre donc sur tout le cube, et l'on divise par $n!$.

Or une somme dont les termes portent des $1/n!$, c'est la série de l'exponentielle. La ressemblance n'a rien de fortuit&nbsp;: l'exponentielle ordinaire se construit elle aussi étape après étape, chacune après la précédente, et ses factorielles comptent les mêmes morceaux. La page [Simplexes et flèche du temps](/maths/geometrie/simplexes/) montre le découpage en images, puis suit ce fil [des intérêts composés jusqu'à Dyson](/maths/geometrie/simplexes/#flèche-du-temps--dyson-et-wick).

<div class="bloc bloc-theo">
<div class="bloc-titre">Série de Dyson</div>

<p>$$\hat{S} = T\exp\left(-{\mathrm{i}}\int\!{\mathrm{d}}^4x\;\hat{{\mathcal{H}}}_I(x)\right)$$</p>

</div>

La lettre a changé, car $\hat{H}\_I$ est une énergie totale, et ${\mathcal{H}}\_I$ l'énergie par unité de volume&nbsp;: ${\hat{H}\_I(t)=\int{\mathrm{d}}^3x\\;\hat{{\mathcal{H}}}\_I(\boldsymbol{x},t)}$. L'intégrale sur les dates et celle sur l'espace se rejoignent dans ${\mathrm{d}}^4x$&nbsp;: une collision peut avoir lieu n'importe où, n'importe quand.

La série est relativiste, malgré le $T$&nbsp;: quand l'ordre des dates dépend de l'observateur, les opérateurs commutent, et l'ordre ne compte plus ([partie&nbsp;6](../tqc6/)).

Mettons la série au travail sur la balançoire, d'abord au repos, dans l'état $\vert 0\rangle$. Quelle est l'amplitude pour qu'elle ait gagné un quantum&nbsp;? Une seule poussée suffit. Dans $\hat{x}\_I(t)$, seul le terme en ${\hat{a}^\dagger}$ fait passer de $\vert 0\rangle$ à $\vert 1\rangle$, et il apporte sa phase&nbsp;:

<p>$$\langle 1\vert \hat{S}\vert 0\rangle \simeq \frac{{\mathrm{i}}}{\sqrt{2\omega}}\int\!{\mathrm{d}} t\;f(t)\,{\mathrm{e}}^{{\mathrm{i}}\omega t}$$</p>

On additionne des flèches qui tournent. C'est exactement la chaîne ocre de l'animation. Si l'on pousse en rythme, les flèches s'alignent et la balançoire s'envole&nbsp;; à contretemps, la chaîne se referme et tout est à refaire. Le premier terme de Dyson contient déjà la résonance.

Et l'amplitude pour qu'elle finisse au repos, malgré deux poussées&nbsp;? Il faut que la seconde défasse ce que la première a fait&nbsp;:

<p>$$(-{\mathrm{i}})^2\!\iint\limits_{t_1&gt;t_2}\!{\mathrm{d}} t_1{\mathrm{d}} t_2\,f(t_1)\,f(t_2)\,\underbrace{\frac{{\mathrm{e}}^{-{\mathrm{i}}\omega(t_1-t_2)}}{2\omega}}_{\langle 0\vert \hat{x}_I(t_1)\,\hat{x}_I(t_2)\vert 0\rangle}$$</p>

À la date $t\_2$, la main crée un quantum. Il vit jusqu'à $t\_1$, et sa phase tourne pendant ce temps. À la date $t\_1$, la main le reprend. Deux points, et un trait qui les relie&nbsp;: **c'est déjà un diagramme de Feynman**, et le trait est un propagateur.

<details class="encadre calcul">
<summary class="encadre-titre">Le compte des probabilités est-il bon&nbsp;?</summary>

Appelons $A$ l'amplitude du premier ordre. La balançoire a donc la probabilité $|A|^2$ d'avoir gagné un quantum. Cette probabilité doit être prise quelque part.

Regardons la partie réelle du second terme. Échanger les noms de $t\_1$ et $t\_2$ conjugue la phase, donc la partie réelle est la même sur les deux triangles. Elle vaut la moitié de l'intégrale sur le carré entier, qui est un produit&nbsp;:

<p>$$-\frac12\times\frac1{2\omega}\left|\int\!{\mathrm{d}} t\,f(t)\,{\mathrm{e}}^{{\mathrm{i}}\omega t}\right|^2 = -\frac{|A|^2}2$$</p>

L'amplitude de rester au repos est donc $1-\frac12|A|^2$, à une petite partie imaginaire près, et sa probabilité $1-|A|^2$. Ce que gagne une issue, l'autre le perd. Le terme à deux collisions était indispensable pour que $\hat{S}$ soit unitaire.

</details>

<div class="encadre anecdote">
<div class="encadre-titre">Dans un autocar, quelque part au Nebraska</div>

En 1948, deux théories rivales donnent les mêmes résultats en électrodynamique. Celle de Julian Schwinger est une cathédrale de calculs&nbsp;; celle de Feynman, une collection de dessins que presque personne ne comprend. Freeman Dyson, 24&nbsp;ans, a passé l'été avec l'un, puis avec l'autre. En septembre, dans un autocar Greyhound qui traverse le Nebraska de nuit, tout se met en place&nbsp;: les deux théories n'en font qu'une, et c'est la série ci-dessus qui les relie. Dyson n'a jamais passé de doctorat.

</div>

<div class="encadre">
<div class="encadre-titre">Une série qui diverge et qui marche</div>

Dyson remarqua plus tard que sa série ne converge pas. En électrodynamique, les termes diminuent d'abord d'un facteur 137 à chaque ordre, puis, vers le 137<sup>e</sup>, commencent à regrossir. On s'arrête donc bien avant. Les cinq premiers ordres suffisent pour prédire le magnétisme de l'électron avec douze chiffres exacts.

</div>

### Le théorème de Wick

Revenons aux champs, et regardons de quoi est fait un terme de la série. En $\phi^4$, chaque collision apporte un facteur $\hat{{\mathcal{H}}}\_I=\frac{\lambda}{4!}\hat{\phi}\hat{\phi}\hat{\phi}\hat{\phi}$, quatre champs pris au même point. Le terme à deux collisions en contient donc huit&nbsp;:

<p>$$\frac{(-{\mathrm{i}})^2}{2!}\left(\frac{\lambda}{4!}\right)^2\!\iint\!{\mathrm{d}}^4x\,{\mathrm{d}}^4y\;T\,\hat{\phi}(x)^4\,\hat{\phi}(y)^4$$</p>

Tout le reste n'est que nombres. Et ces champs sont libres, puisque nous sommes sur le manège. Chaque terme est ainsi un **produit de champs libres**, coincé entre une entrée et une sortie. Il s'agit d'évaluer des choses comme

<p>$$\langle 0\vert T\,\hat{\phi}_1\hat{\phi}_2\hat{\phi}_3\hat{\phi}_4\vert 0\rangle$$</p>

où $\hat{\phi}\_k$ est le champ au point $x\_k$. Chaque champ crée ou détruit une particule, comme chaque $\hat{x}\_I$ ajoutait ou retirait un quantum à la balançoire. Pour que l'on parte du vide et qu'on y revienne, **toute particule créée en un point doit être détruite en un autre**. Les champs vont donc par paires.

Que vaut une paire&nbsp;? Il y a deux façons utiles de ranger un même produit. La série de Dyson impose l'ordre des dates, $T$. Mais le vide, lui, a une préférence pour l'[ordre normal](../tqc4/#lordre-normal), $N$, avec les créations à gauche et les annihilations à droite. Car une annihilation qui touche le vide à droite donne zéro, une création qui le touche à gauche aussi&nbsp;: **entre deux vides, un produit normal vaut zéro**. D'où l'idée d'écrire ce que l'on a, $T$, comme ce qui ne compte pas, $N$, plus un écart&nbsp;:

<p>$$T\,\hat{\phi}(x)\,\hat{\phi}(y) = N\big[\hat{\phi}(x)\,\hat{\phi}(y)\big]+\text{écart}$$</p>

Tout ce que le vide retient est dans l'écart. C'est lui que l'on appelle une **contraction**, et que l'on note par un crochet&nbsp;:

<div class="schema">
<div class="tqc-fig" style="max-width:365px"><img src="/wick-def-contraction.svg" alt="Contraction de deux champs : produit chronologique moins produit normal"></div>
<p class="schema-cap">C'est l'écart entre le produit rangé par dates et le produit rangé «&nbsp;créations à gauche&nbsp;».</p>
</div>

Calculons-le sur la balançoire, avec $t\_1\gt t\_2$. Le produit ${\hat{x}\_I(t\_1)\\,\hat{x}\_I(t\_2)}$ contient quatre termes, et trois sont déjà bien rangés&nbsp;: ${\hat{a}}{\hat{a}}$, ${\hat{a}^\dagger}{\hat{a}^\dagger}$ et ${\hat{a}^\dagger}{\hat{a}}$. Le quatrième est à l'envers. Le ranger laisse un reste, ${\hat{a}}{\hat{a}^\dagger}={\hat{a}^\dagger}{\hat{a}}+1$, et ce $1$ porte la phase ${\mathrm{e}}^{-{\mathrm{i}}\omega(t\_1-t\_2)}/2\omega$. C'est le trait que nous venions de trouver.

Remarquez que ce reste est un **nombre**, et non un opérateur. Il en va de même pour les champs, puisque leurs commutateurs sont aussi des nombres. Or un nombre est égal à sa propre moyenne. Prenons donc la moyenne dans le vide des deux côtés de l'égalité&nbsp;: le produit normal disparaît, et il reste

<p>$$\text{écart} = \langle 0\vert T\,\hat{\phi}(x)\,\hat{\phi}(y)\vert 0\rangle$$</p>

C'est mot pour mot la définition du [propagateur de Feynman](../tqc6/#le-propagateur-de-feynman)&nbsp;: une particule créée en un point, détruite en l'autre, quel que soit celui qui vient en premier.

<div class="schema">
<div class="tqc-fig" style="max-width:183px"><img src="/wick-theo-contraction.svg" alt="La contraction de deux champs vaut le propagateur de Feynman"></div>
</div>

<div class="bloc bloc-theo">
<div class="bloc-titre">Théorème de Wick</div>

La valeur moyenne dans le vide d'un produit chronologique de champs libres est la somme, sur **toutes les façons de grouper les champs par paires**, des produits de propagateurs.

</div>

Avec quatre champs, il y a trois façons de faire&nbsp;:

<div class="schema">
<div class="tqc-fig" style="max-width:512px"><img src="/wick-quatre-champs-vide.svg" alt="Les trois appariements de quatre champs"></div>
</div>

<p>$$\begin{aligned}
&amp;\Delta(x_1,x_2)\,\Delta(x_3,x_4)\\
&amp;+\Delta(x_1,x_3)\,\Delta(x_2,x_4)\\
&amp;+\Delta(x_1,x_4)\,\Delta(x_2,x_3)
\end{aligned}$$</p>

<div class="dyn-fig">
<div class="fig-titre">Toutes les façons de câbler</div>
<div class="tq-wick"></div>
<p class="dyn-cap">Chaque point est un champ, chaque lien un propagateur $\Delta$. Le programme parcourt tous les câblages. Avec 4 champs, il y en a 3&nbsp;; avec 6, déjà 15&nbsp;; avec 10, il y en a 945. En regroupant les points par quatre, chacun devient un vertex de la théorie $\phi^4$, et des diagrammes apparaissent.</p>
</div>

<details class="encadre calcul">
<summary class="encadre-titre">D'où vient ce théorème&nbsp;?</summary>

Refaisons d'abord avec des champs le calcul de la balançoire. Séparons chaque champ en sa partie annihilation $\hat{\phi}\_{\mathrm{a}}$ et sa partie création $\hat{\phi}\_{\mathrm{c}}$. Prenons deux champs, le premier étant le plus récent. Parmi les quatre produits, un seul n'est pas déjà rangé «&nbsp;créations à gauche&nbsp;»&nbsp;: $\hat{\phi}\_{\mathrm{a}}(x)\hat{\phi}\_{\mathrm{c}}(y)$. Le ranger coûte un commutateur, qui est un simple nombre, $D(x-y)$. Dans l'autre ordre des dates, on trouve $D(y-x)$. Les deux ensemble forment $\Delta(x-y)$. Donc

<p>$$T\,\hat{\phi}(x)\hat{\phi}(y) = N[\hat{\phi}(x)\hat{\phi}(y)]+\Delta(x-y)$$</p>

Pour davantage de champs, on range de proche en proche&nbsp;; chaque fois qu'une annihilation doit passer par-dessus une création, elle laisse derrière elle un $\Delta$. On obtient toutes les contractions possibles, partielles ou complètes. Pour quatre champs&nbsp;:

<div class="schema">
<div class="tqc-fig" style="max-width:429px"><img src="/wick-quatre-champs.svg" alt="Développement complet de Wick pour quatre champs"></div>
</div>

Dans le vide, tout produit normal restant donne zéro. Seuls survivent les câblages complets. Pour des fermions, il faut ajouter un signe moins chaque fois que deux fils se croisent.

</details>

## Les diagrammes de Feynman

### Lire un dessin avant de savoir le calculer

Le temps monte le long de la page. Une ligne est un propagateur. Sa flèche suit la **charge**&nbsp;: elle monte pour une particule, descend pour une antiparticule.

<div class="schema">
<div class="sch-wrap">
<div class="sch-fig" style="--w:344px">
<div style="position:relative"><svg viewBox="0 0 344 178" role="img" aria-label="Trois lignes : la flèche monte pour une particule, descend pour une antiparticule ; un messager n’en a pas." style="display:block;width:100%;height:auto"><polyline points="14.0,150.0 14.0,38.2" fill="none" stroke="#94A3B8" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><polygon points="14.0,34.0 18.3,44.5 9.7,44.5" fill="#94A3B8"/><polyline points="70.0,146.0 70.0,38.0" fill="none" stroke="#004D80" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><polygon points="70.0,82.8 75.0,95.1 65.0,95.1" fill="#004D80"/><polyline points="185.0,38.0 185.0,146.0" fill="none" stroke="#970E53" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><polygon points="185.0,101.2 180.0,88.9 190.0,88.9" fill="#970E53"/><polyline points="296.0,146.0 296.0,38.0" fill="none" stroke="#C2700A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="sch-l" style="left:4.1%;top:11.2%;color:#475569">$t$</span><span class="sch-l" style="left:20.3%;top:11.2%;color:#004D80"><b>particule</b></span><span class="sch-l" style="left:20.3%;top:93.3%;color:#475569">monte</span><span class="sch-l" style="left:53.8%;top:11.2%;color:#970E53"><b>antiparticule</b></span><span class="sch-l" style="left:53.8%;top:93.3%;color:#475569">descend</span><span class="sch-l" style="left:86.0%;top:11.2%;color:#8A4B00"><b>messager</b></span><span class="sch-l" style="left:86.0%;top:93.3%;color:#475569">sans flèche</span></div>
</div>
</div>
<p class="schema-cap">Le code de toute la page. Un messager neutre n'a pas de charge, donc pas de flèche.</p>
</div>

Une même ligne peut donc être les deux, tour à tour. Voici celle d'une particule qui rencontre deux fois quelque chose, en $A$ et en $B$. Rien n'oblige $A$ à venir avant $B$.

<div class="dyn-fig">
<div class="fig-titre">Un seul dessin, deux histoires</div>
<div class="tq-deuxvertex"></div>
<p class="dyn-cap">Le temps va vers le haut, la barre est le «&nbsp;présent&nbsp;». Déplacez $A$ et $B$. En ocre, ce que la particule rencontre à chaque vertex.</p>
</div>

Quand $B$ précède $A$, c'est le zigzag de la [partie&nbsp;2](../tqc2/). La particule qui sort n'est pas «&nbsp;la même&nbsp;» que celle qui est entrée&nbsp;; mais comme elles sont identiques, la question n'a pas de sens. Dans un diagramme, on ne choisit d'ailleurs pas entre les deux histoires. L'intégrale sur les dates de $A$ et de $B$ les parcourt toutes, et le propagateur de Feynman sait ranger chacune dans le bon ordre ([partie&nbsp;6](../tqc6/)). Un seul dessin les contient toutes les deux.

### Le bestiaire des interactions

Une interaction est un produit de champs pris au même point. Chaque champ est une patte, et le point est un **vertex**. Pour lire un lagrangien, il suffit de compter les pattes.

- **Une source** $J\phi$&nbsp;: une patte.
- **La théorie** $\phi^4$, avec ${\mathcal{H}}\_I = \frac{\lambda}{4!}\phi^4$&nbsp;: quatre pattes identiques.
- **Le type Yukawa**, ${\mathcal{H}}\_I = g\\,\psi^\dagger\psi\\,\phi$&nbsp;: une particule arrive, une repart, et un quantum du champ $\phi$ est émis ou absorbé. L'électrodynamique a la même silhouette, avec un photon.
- **L'interaction de Coulomb** non relativiste&nbsp;: quatre pattes encore, mais en deux points distincts, reliés au même instant.

<div class="schema">
<div class="sch-wrap">
<div class="sch-fig" style="--w:136px">
<p style="margin:0 0 .4em;text-align:center"><b>Source</b></p>
<div style="position:relative"><svg viewBox="0 0 146 120" role="img" aria-label="Une source d’où sort une ligne." style="display:block;width:100%;height:auto"><radialGradient id="be-j" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#CBD5E1"/><stop offset=".55" stop-color="#475569"/><stop offset="1" stop-color="#475569"/></radialGradient><polyline points="44.0,60.0 140.0,60.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="36.0" cy="60.0" r="19" fill="url(#be-j)"/></svg><span class="sch-l" style="left:24.7%;top:50.0%"><span style="color:#fff">$J$</span></span><span class="sch-l" style="left:68.5%;top:36.7%;color:#004D80">$\phi$</span></div>
<p style="margin:.3em 0 0;text-align:center">une patte</p>
</div>
<div class="sch-fig" style="--w:126px">
<p style="margin:0 0 .4em;text-align:center"><b>Théorie</b> $\phi^4$</p>
<div style="position:relative"><svg viewBox="0 0 136 120" role="img" aria-label="Quatre lignes qui se rejoignent en un point." style="display:block;width:100%;height:auto"><polyline points="68.0,60.0 28.0,20.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polyline points="68.0,60.0 28.0,100.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polyline points="68.0,60.0 108.0,20.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polyline points="68.0,60.0 108.0,100.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="68.0" cy="60.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/></svg><span class="sch-l" style="left:10.3%;top:15.0%;color:#004D80">$\phi$</span><span class="sch-l" style="left:10.3%;top:85.0%;color:#004D80">$\phi$</span><span class="sch-l" style="left:89.7%;top:15.0%;color:#004D80">$\phi$</span><span class="sch-l" style="left:89.7%;top:85.0%;color:#004D80">$\phi$</span></div>
<p style="margin:.3em 0 0;text-align:center">quatre pattes</p>
</div>
<div class="sch-fig" style="--w:136px">
<p style="margin:0 0 .4em;text-align:center"><b>Yukawa</b></p>
<div style="position:relative"><svg viewBox="0 0 146 120" role="img" aria-label="Une particule arrive, une repart, et un messager est émis ou absorbé." style="display:block;width:100%;height:auto"><polyline points="40.0,106.0 76.0,60.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="64.1,75.2 60.5,87.9 52.6,81.7" fill="#004D80"/><polyline points="76.0,60.0 40.0,14.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="51.9,29.2 63.4,35.7 55.5,41.9" fill="#004D80"/><polyline points="76.0,60.0 138.0,60.0" fill="none" stroke="#C2700A" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="76.0" cy="60.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/></svg><span class="sch-l" style="left:16.4%;top:86.7%;color:#004D80">$\psi$</span><span class="sch-l" style="left:15.1%;top:13.3%;color:#004D80">$\psi^\dagger$</span><span class="sch-l" style="left:76.7%;top:36.7%;color:#8A4B00">$\phi$</span></div>
<p style="margin:.3em 0 0;text-align:center">trois pattes</p>
</div>
<div class="sch-fig" style="--w:186px">
<p style="margin:0 0 .4em;text-align:center"><b>Coulomb</b></p>
<div style="position:relative"><svg viewBox="0 0 200 120" role="img" aria-label="Deux particules éloignées, reliées au même instant par une ligne ondulée." style="display:block;width:100%;height:auto"><polyline points="24.0,106.0 58.0,60.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="46.9,75.1 43.6,87.9 35.5,81.9" fill="#004D80"/><polyline points="58.0,60.0 24.0,14.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="35.1,29.1 46.5,35.9 38.4,41.9" fill="#004D80"/><polyline points="182.0,106.0 152.0,60.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="161.7,74.8 172.6,82.3 164.1,87.9" fill="#004D80"/><polyline points="152.0,60.0 182.0,14.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="172.3,28.8 169.9,41.9 161.4,36.3" fill="#004D80"/><polyline points="58.0,60.0 59.2,62.2 60.4,64.2 61.5,65.9 62.7,67.1 63.9,67.8 65.0,68.0 66.2,67.5 67.4,66.5 68.6,65.0 69.8,63.1 70.9,60.9 72.1,58.7 73.3,56.7 74.5,54.8 75.6,53.3 76.8,52.4 78.0,52.0 79.2,52.2 80.3,53.0 81.5,54.3 82.7,56.1 83.8,58.1 85.0,60.3 86.2,62.5 87.4,64.4 88.5,66.1 89.7,67.3 90.9,67.9 92.1,67.9 93.2,67.4 94.4,66.3 95.6,64.7 96.8,62.8 98.0,60.6 99.1,58.4 100.3,56.4 101.5,54.6 102.7,53.2 103.8,52.3 105.0,52.0 106.2,52.3 107.3,53.2 108.5,54.6 109.7,56.4 110.9,58.4 112.0,60.6 113.2,62.8 114.4,64.7 115.6,66.3 116.8,67.4 117.9,67.9 119.1,67.9 120.3,67.3 121.5,66.1 122.6,64.4 123.8,62.5 125.0,60.3 126.2,58.1 127.3,56.1 128.5,54.3 129.7,53.0 130.8,52.2 132.0,52.0 133.2,52.4 134.4,53.3 135.6,54.8 136.7,56.7 137.9,58.7 139.1,60.9 140.2,63.1 141.4,65.0 142.6,66.5 143.8,67.5 144.9,68.0 146.1,67.8 147.3,67.1 148.5,65.9 149.7,64.2 150.8,62.2 152.0,60.0" fill="none" stroke="#C2700A" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="58.0" cy="60.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/><circle cx="152.0" cy="60.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/></svg><span class="sch-l" style="left:21.0%;top:50.0%;color:#475569">$\boldsymbol{x}$</span><span class="sch-l" style="left:84.0%;top:50.0%;color:#475569">$\boldsymbol{y}$</span><span class="sch-l" style="left:52.5%;top:70.0%;color:#8A4B00">$V(\boldsymbol{x}-\boldsymbol{y})$</span></div>
<p style="margin:.3em 0 0;text-align:center">deux points distincts</p>
</div>
</div>
<p class="schema-cap">Le bestiaire. Chaque patte est un champ, le point est l'endroit où ils se rencontrent. Le temps monte, et la ligne de Coulomb, horizontale, est instantanée.</p>
</div>

L'intégrale $\int{\mathrm{d}}^4x$ de Dyson ajoute&nbsp;: la rencontre peut avoir lieu **n'importe où, n'importe quand**. On additionne toutes les possibilités.

### $\phi^4$&nbsp;: un premier exemple complet

#### Choisir l'élément de matrice

Une particule entre avec l'impulsion $p$, une particule sort avec l'impulsion $q$. Que vaut $\langle q\vert \hat{S}\vert p\rangle$&nbsp;? Pour alléger la suite, on choisit des états normalisés de façon relativiste&nbsp;:

<p>$$\vert p\rangle = (2\pi)^{3/2}\sqrt{2E_{\boldsymbol{p}}}\;{\hat{a}^\dagger}_{\boldsymbol{p}}\vert 0\rangle$$</p>

#### Moudre avec Wick

Au premier ordre, il y a un vertex en $z$, avec ses quatre pattes, une particule qui entre et une qui sort. Il faut câbler ces six objets deux par deux. Il y a $5\times3\times1=15$ façons, et elles se rangent en deux familles.

**Famille A**&nbsp;: l'entrée est reliée directement à la sortie, et les quatre pattes entre elles. Trois façons.

<div class="schema">
<div class="tqc-fig" style="max-width:265px"><img src="/wick19-familleA.svg" alt="Exemple de contraction de la famille A"></div>
</div>

**Famille B**&nbsp;: l'entrée est reliée à une patte, la sortie à une autre, les deux dernières ensemble. $4\times3=12$ façons.

<div class="schema">
<div class="tqc-fig" style="max-width:267px"><img src="/wick19-familleB.svg" alt="Exemple de contraction de la famille B"></div>
</div>

Il ne reste qu'à savoir ce que vaut chaque fil. Entre deux champs, c'est $\Delta$. Entre un champ et une particule qui entre, c'est l'onde plane ${\mathrm{e}}^{-{\mathrm{i}} p\cdot z}$&nbsp;; avec une particule qui sort, ${\mathrm{e}}^{+{\mathrm{i}} q\cdot z}$.

<details class="encadre calcul">
<summary class="encadre-titre">Les quatre sortes de fils</summary>

Champ avec champ&nbsp;:

<div class="schema">
<div class="tqc-fig" style="max-width:298px"><img src="/wick19-phiphi.svg" alt="Contraction de deux champs"></div>
</div>

Champ avec état initial&nbsp;:

<div class="schema">
<div class="tqc-fig" style="max-width:240px"><img src="/wick19-phi-adag.svg" alt="Contraction d&#x27;un champ et d&#x27;une particule entrante"></div>
</div>

Champ avec état final&nbsp;:

<div class="schema">
<div class="tqc-fig" style="max-width:260px"><img src="/wick19-aq-phi.svg" alt="Contraction d&#x27;un champ et d&#x27;une particule sortante"></div>
</div>

État initial avec état final, rien ne s'est passé&nbsp;:

<div class="schema">
<div class="tqc-fig" style="max-width:158px"><img src="/wick19-aa.svg" alt="Contraction d&#x27;une particule entrante et sortante"></div>
</div>

Pour la deuxième, il suffit de remplacer $\hat{\phi}(z)$ par ses modes&nbsp;: seul ${\hat{a}}\_{\boldsymbol{q}}{\hat{a}^\dagger}\_{\boldsymbol{p}}$ survit, et donne $\delta^{(3)}(\boldsymbol{q}-\boldsymbol{p})$. Les facteurs $(2\pi)^{3/2}\sqrt{2E}$ qui apparaissent au dénominateur sont exactement ceux que l'on a mis dans la définition de $\vert p\rangle$. Ils ont été choisis pour disparaître.

</details>

#### Dessiner

Posons un point en $z$, tirons-en quatre pattes, et relions-les.

<div class="schema">
<div class="sch-wrap">
<div class="sch-fig" style="--w:230px">
<p style="margin:0 0 .4em;text-align:center"><b>Famille A</b></p>
<div style="position:relative"><svg viewBox="0 0 230 230" role="img" aria-label="Une ligne droite, et un huit séparé à côté." style="display:block;width:100%;height:auto"><polyline points="70.0,210.0 70.0,20.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M160.0 115.0C107.9 37.7 212.1 37.7 160.0 115.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round"/><path d="M160.0 115.0C212.1 192.3 107.9 192.3 160.0 115.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round"/><circle cx="160.0" cy="115.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/></svg><span class="sch-l" style="left:15.7%;top:50.0%;color:#004D80"><span style="position:relative;display:inline-block;padding-top:.62em"><span style="position:absolute;left:14%;right:16%;top:0;height:.42em;border:1.5px solid;border-bottom:0"></span>$\hat{a}_{\boldsymbol{q}}\,\hat{a}^\dagger_{\boldsymbol{p}}$</span></span><span class="sch-l" style="left:69.6%;top:15.7%;color:#006C65"><span style="position:relative;display:inline-block;padding-top:.62em"><span style="position:absolute;left:14%;right:16%;top:0;height:.42em;border:1.5px solid;border-bottom:0"></span>$\hat{\phi}\,\hat{\phi}$</span></span><span class="sch-l" style="left:69.6%;top:86.5%;color:#006C65"><span style="position:relative;display:inline-block;padding-top:.62em"><span style="position:absolute;left:14%;right:16%;top:0;height:.42em;border:1.5px solid;border-bottom:0"></span>$\hat{\phi}\,\hat{\phi}$</span></span><span class="sch-l s" style="left:76.5%;top:50.0%;color:#475569">$z$</span></div>
<p style="margin:.3em 0 0;text-align:center">3 câblages</p>
</div>
<div class="sch-fig" style="--w:230px">
<p style="margin:0 0 .4em;text-align:center"><b>Famille B</b></p>
<div style="position:relative"><svg viewBox="0 0 230 230" role="img" aria-label="Une ligne qui porte une boucle." style="display:block;width:100%;height:auto"><polyline points="80.0,210.0 80.0,20.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M80.0 115.0C184.0 44.9 184.0 185.1 80.0 115.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round"/><circle cx="80.0" cy="115.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/></svg><span class="sch-l" style="left:19.1%;top:20.9%;color:#004D80"><span style="position:relative;display:inline-block;padding-top:.62em"><span style="position:absolute;left:14%;right:16%;top:0;height:.42em;border:1.5px solid;border-bottom:0"></span>$\hat{a}_{\boldsymbol{q}}\,\hat{\phi}$</span></span><span class="sch-l" style="left:19.1%;top:77.4%;color:#004D80"><span style="position:relative;display:inline-block;padding-top:.62em"><span style="position:absolute;left:14%;right:16%;top:0;height:.42em;border:1.5px solid;border-bottom:0"></span>$\hat{\phi}\,\hat{a}^\dagger_{\boldsymbol{p}}$</span></span><span class="sch-l" style="left:82.6%;top:48.7%;color:#006C65"><span style="position:relative;display:inline-block;padding-top:.62em"><span style="position:absolute;left:14%;right:16%;top:0;height:.42em;border:1.5px solid;border-bottom:0"></span>$\hat{\phi}\,\hat{\phi}$</span></span><span class="sch-l" style="left:27.8%;top:50.9%;color:#475569">$z$</span></div>
<p style="margin:.3em 0 0;text-align:center">12 câblages</p>
</div>
</div>
<p class="schema-cap">En bleu, la particule&nbsp;; en vert, les pattes nouées entre elles. Dans la famille A, la particule passe tout droit pendant qu'à côté le vide s'agite tout seul. Dans la famille B, elle rencontre l'agitation du vide, et repart.</p>
</div>

Voilà&nbsp;: **les diagrammes de Feynman sont les câblages de Wick**. Rien de plus, rien de moins.

La famille B vaut

<p>$$\frac{-{\mathrm{i}}\lambda}{2}\,(2\pi)^4\delta^{(4)}(q-p)\int\!\frac{{\mathrm{d}}^4k}{(2\pi)^4}\,\frac{{\mathrm{i}}}{k^2-m^2+{\mathrm{i}}\varepsilon}$$</p>

Le facteur $\frac12$ est $12/4!$. Le $\delta$ dit que l'impulsion est conservée. Quant à l'intégrale, elle additionne toutes les impulsions $k$ qui peuvent circuler dans la boucle, et elle est **infinie**. Rangeons ce problème dans un tiroir&nbsp;; nous l'ouvrirons à la [partie&nbsp;12](../tqc11/).

### Anatomie d'un diagramme

<div class="schema">
<div class="sch-wrap">
<div class="sch-fig" style="--w:356px">
<div style="position:relative"><svg viewBox="0 0 356 250" role="img" aria-label="À gauche, un diagramme avec deux lignes externes et trois lignes internes. À droite, un huit isolé : un diagramme du vide." style="display:block;width:100%;height:auto"><polyline points="150.0,230.0 150.0,172.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polyline points="150.0,88.0 150.0,30.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polyline points="150.0,172.0 150.0,88.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M150.0 172.0C94.1 155.2 94.1 104.8 150.0 88.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round"/><path d="M150.0 172.0C205.9 155.2 205.9 104.8 150.0 88.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round"/><circle cx="150.0" cy="172.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/><circle cx="150.0" cy="88.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/><path d="M306.0 112.0C266.4 53.3 345.6 53.3 306.0 112.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round"/><path d="M306.0 112.0C345.6 170.7 266.4 170.7 306.0 112.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round"/><circle cx="306.0" cy="112.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/><polyline points="118.0,38.0 143.0,46.0" fill="none" stroke="#94A3B8" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><polyline points="118.0,222.0 143.0,212.0" fill="none" stroke="#94A3B8" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><polyline points="84.0,130.0 106.0,130.0" fill="none" stroke="#94A3B8" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><polyline points="216.0,64.0 158.0,85.0" fill="none" stroke="#94A3B8" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/><polyline points="262.0,66.0 299.0,106.0" fill="none" stroke="#94A3B8" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="sch-l e" style="left:32.0%;top:12.0%;color:#004D80">ligne externe,</span><span class="sch-l e" style="left:32.0%;top:19.2%;color:#004D80">sortante</span><span class="sch-l e" style="left:32.0%;top:85.6%;color:#004D80">ligne externe,</span><span class="sch-l e" style="left:32.0%;top:92.8%;color:#004D80">entrante</span><span class="sch-l e" style="left:22.5%;top:48.4%;color:#006C65">lignes</span><span class="sch-l e" style="left:22.5%;top:55.6%;color:#006C65">internes</span><span class="sch-l" style="left:67.4%;top:23.2%;color:#475569">vertex</span><span class="sch-l" style="left:86.0%;top:74.4%;color:#006C65">diagramme</span><span class="sch-l" style="left:86.0%;top:81.6%;color:#006C65">du vide</span></div>
</div>
</div>
</div>

- Les **lignes externes** sont les particules réelles qui entrent et sortent.
- Les **lignes internes** relient deux vertex. Ce sont les particules virtuelles.
- Un **diagramme du vide** ne touche à rien. Il ne fait que multiplier toutes les amplitudes par un même nombre, et l'on peut l'oublier.
- Un diagramme **connexe** est d'un seul tenant. Deux morceaux séparés racontent deux histoires indépendantes.

### Les règles du jeu

Maintenant que nous savons d'où viennent les dessins, inversons le travail&nbsp;: on dessine d'abord, on traduit ensuite.

<div class="bloc bloc-theo">
<div class="bloc-titre">Règles de Feynman de la théorie $\phi^4$</div>

- chaque vertex&nbsp;: $-{\mathrm{i}}\lambda$&nbsp;;
- chaque ligne interne d'impulsion $q$&nbsp;: $\dfrac{{\mathrm{i}}}{q^2-m^2+{\mathrm{i}}\varepsilon}$&nbsp;;
- l'impulsion est conservée à chaque vertex&nbsp;;
- on intègre sur chaque impulsion restée libre, avec $\displaystyle\int\\!\frac{{\mathrm{d}}^4k}{(2\pi)^4}$&nbsp;;
- chaque ligne externe&nbsp;: 1&nbsp;;
- on divise par le facteur de symétrie $D$&nbsp;;
- on multiplie le tout par $(2\pi)^4\delta^{(4)}(\text{sorties}-\text{entrées})$.

</div>

Pourquoi l'impulsion est-elle conservée à chaque vertex&nbsp;? Parce que le vertex peut être n'importe où. Additionner des ondes ${\mathrm{e}}^{{\mathrm{i}}(\dots)\cdot x}$ sur tout l'espace donne zéro, sauf si le total des impulsions est nul. C'est encore Noether&nbsp;: pas d'endroit privilégié, donc impulsion conservée.

<div class="bloc bloc-ex">
<div class="bloc-titre">La boucle triple</div>

Au deuxième ordre, le théorème de Wick produit toute une galerie&nbsp;:

<div class="schema">
<div class="sch-wrap">
<div class="sch-fig" style="--w:300px">
<p style="margin:0 0 .4em;text-align:center"><b>D'un seul tenant</b></p>
<div style="position:relative"><svg viewBox="0 0 300 170" role="img" aria-label="Trois diagrammes d’un seul tenant. Le troisième, deux vertex reliés par trois lignes, est encadré." style="display:block;width:100%;height:auto"><rect x="196" y="6" width="98" height="158" rx="18" fill="#C2700A" fill-opacity=".08" stroke="#C2700A" stroke-width="1.6"/><polyline points="64.0,160.0 64.0,112.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polyline points="64.0,112.0 64.0,58.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polyline points="64.0,58.0 64.0,10.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M64.0 58.0C2.7 99.4 2.7 16.6 64.0 58.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round"/><path d="M64.0 112.0C2.7 153.4 2.7 70.6 64.0 112.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round"/><circle cx="64.0" cy="58.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/><circle cx="64.0" cy="112.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/><polyline points="176.0,160.0 176.0,10.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M176.0 85.0C167.6 105.0 142.4 105.0 134.0 85.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round"/><path d="M176.0 85.0C167.6 65.0 142.4 65.0 134.0 85.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round"/><path d="M134.0 85.0C88.7 120.4 88.7 49.6 134.0 85.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round"/><circle cx="176.0" cy="85.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/><circle cx="134.0" cy="85.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/><polyline points="245.0,156.0 245.0,118.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polyline points="245.0,52.0 245.0,14.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polyline points="245.0,118.0 245.0,52.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M245.0 118.0C202.4 104.8 202.4 65.2 245.0 52.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round"/><path d="M245.0 118.0C287.6 104.8 287.6 65.2 245.0 52.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round"/><circle cx="245.0" cy="118.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/><circle cx="245.0" cy="52.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/></svg></div>
</div>
<div class="sch-fig" style="--w:426px">
<p style="margin:0 0 .4em;text-align:center"><b>Avec un morceau de vide à part</b></p>
<div style="position:relative"><svg viewBox="0 0 426 170" role="img" aria-label="Quatre diagrammes dont un morceau de vide est séparé de la particule." style="display:block;width:100%;height:auto"><polyline points="50.0,160.0 50.0,10.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M50.0 85.0C-3.3 121.0 -3.3 49.0 50.0 85.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round"/><circle cx="50.0" cy="85.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/><path d="M80.0 85.0C47.6 37.0 112.4 37.0 80.0 85.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round"/><path d="M80.0 85.0C112.4 133.0 47.6 133.0 80.0 85.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round"/><circle cx="80.0" cy="85.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/><polyline points="150.0,160.0 150.0,10.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M182.0 48.0C154.1 6.7 209.9 6.7 182.0 48.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round"/><path d="M182.0 48.0C209.9 89.3 154.1 89.3 182.0 48.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round"/><circle cx="182.0" cy="48.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/><path d="M182.0 122.0C154.1 80.7 209.9 80.7 182.0 122.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round"/><path d="M182.0 122.0C209.9 163.3 154.1 163.3 182.0 122.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round"/><circle cx="182.0" cy="122.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/><polyline points="248.0,160.0 248.0,10.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M284.0 64.0C301.3 72.4 301.3 97.6 284.0 106.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round"/><path d="M284.0 64.0C266.7 72.4 266.7 97.6 284.0 106.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round"/><path d="M284.0 64.0C251.6 16.0 316.4 16.0 284.0 64.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round"/><path d="M284.0 106.0C316.4 154.0 251.6 154.0 284.0 106.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round"/><circle cx="284.0" cy="64.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/><circle cx="284.0" cy="106.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/><polyline points="346.0,160.0 346.0,10.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M392.0 46.0C423.9 61.6 423.9 108.4 392.0 124.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round"/><path d="M392.0 46.0C402.6 61.6 402.6 108.4 392.0 124.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round"/><path d="M392.0 46.0C381.4 61.6 381.4 108.4 392.0 124.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round"/><path d="M392.0 46.0C360.1 61.6 360.1 108.4 392.0 124.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round"/><circle cx="392.0" cy="46.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/><circle cx="392.0" cy="124.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/></svg></div>
</div>
</div>
<p class="schema-cap">Les sept dessins possibles avec deux vertex, une entrée et une sortie. Essayez d'en trouver un huitième&nbsp;: chaque vertex doit avoir exactement quatre pattes, et aucune ne doit rester en l'air.</p>
</div>

Prenons celui qui est encadré, deux vertex reliés par trois lignes (on l'appelle *sunset*, le coucher de soleil).

<div class="schema">
<div class="sch-wrap">
<div class="sch-fig" style="--w:270px">
<div style="position:relative"><svg viewBox="0 0 270 240" role="img" aria-label="Le diagramme à trois lignes internes, avec les impulsions qui les parcourent." style="display:block;width:100%;height:auto"><polyline points="140.0,232.0 140.0,170.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polyline points="140.0,70.0 140.0,8.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polyline points="140.0,170.0 140.0,70.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M140.0 170.0C70.8 150.0 70.8 90.0 140.0 70.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round"/><path d="M140.0 170.0C209.2 150.0 209.2 90.0 140.0 70.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round"/><circle cx="140.0" cy="170.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/><circle cx="140.0" cy="70.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/><polyline points="154.0,226.0 154.0,197.5" fill="none" stroke="#475569" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="154.0,194.0 157.6,202.8 150.4,202.8" fill="#475569"/><polyline points="154.0,46.0 154.0,17.5" fill="none" stroke="#475569" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="154.0,14.0 157.6,22.8 150.4,22.8" fill="#475569"/><polyline points="151.0,134.0 151.0,109.5" fill="none" stroke="#475569" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="151.0,106.0 154.6,114.8 147.4,114.8" fill="#475569"/><polyline points="206.0,134.0 206.0,109.5" fill="none" stroke="#475569" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="206.0,106.0 209.6,114.8 202.4,114.8" fill="#475569"/><polyline points="74.0,134.0 74.0,109.5" fill="none" stroke="#475569" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="74.0,106.0 77.6,114.8 70.4,114.8" fill="#475569"/></svg><span class="sch-l s" style="left:60.7%;top:88.3%;color:#475569">$p$</span><span class="sch-l s" style="left:60.7%;top:12.5%;color:#475569">$q$</span><span class="sch-l s" style="left:58.1%;top:50.0%;color:#475569">$k_2$</span><span class="sch-l s" style="left:79.3%;top:50.0%;color:#475569">$k_3$</span><span class="sch-l e" style="left:24.4%;top:50.0%;color:#475569">$q-k_2-k_3$</span></div>
</div>
</div>
</div>

L'impulsion $q$ se partage entre les trois lignes. Deux sont libres, la troisième est imposée. On lit&nbsp;:

<p>$$\frac{(-{\mathrm{i}}\lambda)^2}{6}\!\iint\!\frac{{\mathrm{d}}^4k_2\,{\mathrm{d}}^4k_3}{(2\pi)^8}\,\Delta(k_2)\,\Delta(k_3)\,\Delta(q-k_2-k_3)$$</p>

à multiplier par $(2\pi)^4\delta^{(4)}(q-p)$. Aucun calcul n'a été nécessaire pour l'écrire.

</div>

<details class="encadre calcul">
<summary class="encadre-titre">Le même diagramme, sans les règles</summary>

<div class="schema">
<div class="tqc-fig" style="max-width:725px"><img src="/wicksaturne.svg" alt="Les contractions donnant le diagramme sunset"></div>
</div>

<div class="schema">
<div class="sch-wrap">
<div class="sch-fig" style="--w:150px">
<div style="position:relative"><svg viewBox="0 0 150 200" role="img" aria-label="Le même diagramme, avec les vertex w en bas et y en haut." style="display:block;width:100%;height:auto"><polyline points="75.0,192.0 75.0,140.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polyline points="75.0,60.0 75.0,8.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polyline points="75.0,140.0 75.0,60.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M75.0 140.0C21.8 124.0 21.8 76.0 75.0 60.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round"/><path d="M75.0 140.0C128.2 124.0 128.2 76.0 75.0 60.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round"/><circle cx="75.0" cy="140.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/><circle cx="75.0" cy="60.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/></svg><span class="sch-l s" style="left:60.7%;top:73.5%;color:#475569">$w$</span><span class="sch-l s" style="left:60.7%;top:26.0%;color:#475569">$y$</span></div>
</div>
</div>
</div>

Une patte de $w$ reçoit la particule, une patte de $y$ la laisse partir, les trois autres sont nouées deux à deux. En positions&nbsp;:

<p>$$-\frac{\lambda^2}{6}\iint{\mathrm{d}}^4y\,{\mathrm{d}}^4w\;{\mathrm{e}}^{{\mathrm{i}} q\cdot y}\,\Delta(y-w)^3\,{\mathrm{e}}^{-{\mathrm{i}} p\cdot w}$$</p>

Remplaçons chaque $\Delta$ par son intégrale sur les impulsions. L'intégrale sur $y$ donne $\delta^{(4)}(k\_1+k\_2+k\_3-q)$, celle sur $w$ donne la conservation globale. On retrouve l'expression ci-dessus.

</details>

### Les facteurs de symétrie

D'où sort ce 6&nbsp;? Le $4!$ de $\frac\lambda{4!}$ et le $n!$ de Dyson ont été prévus pour compenser le nombre de câblages qui donnent le même dessin. Ils le compensent **presque** toujours. Quand un dessin a des parties interchangeables, on a trop divisé, et il reste un facteur $1/D$, où $D$ est le nombre de façons d'échanger des morceaux sans changer le dessin.

- Une boucle qui revient sur le même vertex&nbsp;: on peut la retourner, $D=2$.
- Deux vertex reliés par $n$ lignes&nbsp;: on peut les permuter, $D=n!$.

<div class="dyn-fig">
<div class="fig-titre">Mêmes morceaux, même dessin</div>
<div class="tq-symetrie"></div>
<p class="dyn-cap">Choisissez un diagramme, devinez son facteur $D$, puis faites compter. Les couleurs ne servent qu'à suivre les morceaux&nbsp;: sans elles, toutes les dispositions seraient indiscernables. Les lignes externes, en gris, ne bougent pas.</p>
</div>

<details class="encadre calcul">
<summary class="encadre-titre">Vérifier le 6 en comptant</summary>

Deux vertex interchangeables&nbsp;: 2 façons de choisir celui qui reçoit la particule. Puis 4 pattes pour l'entrée, 4 pour la sortie, et $3!=6$ façons de nouer les trois pattes restantes. Total&nbsp;: $2\times4\times4\times6=192$. À diviser par $2!\\,(4!)^2=1152$. Il reste $192/1152=1/6$.

</details>

<div class="exercice">
<div class="exercice-titre">Traduire trois dessins</div>

<div class="schema">
<div class="sch-wrap">
<div class="sch-fig" style="--w:150px">
<p style="margin:0 0 .4em;text-align:center">(a)</p>
<div style="position:relative"><svg viewBox="0 0 150 210" role="img" aria-label="Une boucle sur la ligne." style="display:block;width:100%;height:auto"><polyline points="40.0,200.0 40.0,10.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M40.0 105.0C128.0 45.7 128.0 164.3 40.0 105.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round"/><circle cx="40.0" cy="105.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/><polyline points="52.0,191.0 52.0,164.5" fill="none" stroke="#475569" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="52.0,161.0 55.6,169.8 48.4,169.8" fill="#475569"/><polyline points="52.0,49.0 52.0,22.5" fill="none" stroke="#475569" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="52.0,19.0 55.6,27.8 48.4,27.8" fill="#475569"/><path d="M113 119q9 -14 0 -28" fill="none" stroke="#475569" stroke-width="1.8"/><polygon points="109.9,85.5 116.8,91.9 110.3,94.9" fill="#475569"/></svg><span class="sch-l s" style="left:40.0%;top:83.8%;color:#475569">$p$</span><span class="sch-l s" style="left:40.0%;top:16.2%;color:#475569">$q$</span><span class="sch-l s" style="left:81.3%;top:50.0%;color:#475569">$k$</span></div>
</div>
<div class="sch-fig" style="--w:220px">
<p style="margin:0 0 .4em;text-align:center">(b)</p>
<div style="position:relative"><svg viewBox="0 0 220 210" role="img" aria-label="Une boucle sur la ligne et un huit à part." style="display:block;width:100%;height:auto"><polyline points="40.0,200.0 40.0,10.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M40.0 105.0C120.0 51.1 120.0 158.9 40.0 105.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round"/><circle cx="40.0" cy="105.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/><polyline points="52.0,191.0 52.0,164.5" fill="none" stroke="#475569" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="52.0,161.0 55.6,169.8 48.4,169.8" fill="#475569"/><polyline points="52.0,49.0 52.0,22.5" fill="none" stroke="#475569" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="52.0,19.0 55.6,27.8 48.4,27.8" fill="#475569"/><path d="M107 119q9 -14 0 -28" fill="none" stroke="#475569" stroke-width="1.8"/><polygon points="103.9,85.5 110.8,91.9 104.3,94.9" fill="#475569"/><path d="M168.0 105.0C119.4 33.0 216.6 33.0 168.0 105.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round"/><path d="M168.0 105.0C216.6 177.0 119.4 177.0 168.0 105.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round"/><circle cx="168.0" cy="105.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/><polyline points="192.0,86.0 188.5,63.5" fill="none" stroke="#475569" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="188.0,60.0 192.9,68.1 185.8,69.2" fill="#475569"/><polyline points="188.0,150.0 191.5,127.5" fill="none" stroke="#475569" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="192.0,124.0 194.2,133.2 187.1,132.1" fill="#475569"/></svg><span class="sch-l s" style="left:27.3%;top:83.8%;color:#475569">$p$</span><span class="sch-l s" style="left:27.3%;top:16.2%;color:#475569">$q$</span><span class="sch-l s" style="left:52.3%;top:50.0%;color:#475569">$k_1$</span><span class="sch-l s" style="left:89.5%;top:33.3%;color:#475569">$k_3$</span><span class="sch-l s" style="left:89.5%;top:67.6%;color:#475569">$k_2$</span></div>
</div>
<div class="sch-fig" style="--w:150px">
<p style="margin:0 0 .4em;text-align:center">(c)</p>
<div style="position:relative"><svg viewBox="0 0 150 210" role="img" aria-label="Deux boucles sur la même ligne." style="display:block;width:100%;height:auto"><polyline points="44.0,200.0 44.0,142.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polyline points="44.0,142.0 44.0,68.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polyline points="44.0,68.0 44.0,10.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M44.0 142.0C121.3 89.9 121.3 194.1 44.0 142.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round"/><path d="M44.0 68.0C121.3 15.9 121.3 120.1 44.0 68.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round"/><circle cx="44.0" cy="142.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/><circle cx="44.0" cy="68.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/><polyline points="28.0,191.0 28.0,164.5" fill="none" stroke="#475569" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="28.0,161.0 31.6,169.8 24.4,169.8" fill="#475569"/><polyline points="28.0,49.0 28.0,22.5" fill="none" stroke="#475569" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="28.0,19.0 31.6,27.8 24.4,27.8" fill="#475569"/><polyline points="28.0,120.0 28.0,93.5" fill="none" stroke="#475569" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="28.0,90.0 31.6,98.8 24.4,98.8" fill="#475569"/><path d="M109 156q9 -14 0 -28" fill="none" stroke="#475569" stroke-width="1.8"/><polygon points="105.9,122.5 112.8,128.9 106.3,131.9" fill="#475569"/><path d="M109 82q9 -14 0 -28" fill="none" stroke="#475569" stroke-width="1.8"/><polygon points="105.9,48.5 112.8,54.9 106.3,57.9" fill="#475569"/></svg><span class="sch-l e" style="left:13.3%;top:83.8%;color:#475569">$p$</span><span class="sch-l e" style="left:13.3%;top:16.2%;color:#475569">$q$</span><span class="sch-l e" style="left:13.3%;top:50.0%;color:#475569">$p$</span><span class="sch-l s" style="left:78.7%;top:67.6%;color:#475569">$k_1$</span><span class="sch-l s" style="left:78.7%;top:32.4%;color:#475569">$k_2$</span></div>
</div>
</div>
</div>

Écrire l'amplitude des trois diagrammes ci-dessus (sans le $\delta$ global).

</div>

<details class="solution">
<summary>Réponse</summary>

Posons $\Delta(k)={\mathrm{i}}/(k^2-m^2+{\mathrm{i}}\varepsilon)$ et $B = \displaystyle\int\\!\frac{{\mathrm{d}}^4k}{(2\pi)^4}\Delta(k)$.

(a) $\\;\dfrac{-{\mathrm{i}}\lambda}{2}\\,B$

(b) Le même, multiplié par le «&nbsp;huit&nbsp;» du vide, $\dfrac{-{\mathrm{i}}\lambda}{8}\\,B^2$ (et par le volume de l'espace-temps, car le huit peut être n'importe où). Le vide se factorise.

(c) $\\;\dfrac{(-{\mathrm{i}}\lambda)^2}{4}\\,B\\,\Delta(p)\\,B$. Entre les deux boucles, la ligne porte l'impulsion $p$.

</details>

### Première diffusion&nbsp;: deux particules entrent, deux sortent

Commençons sans aucun vertex&nbsp;: elles passent sans se voir. Puis ajoutons-en un, et un deuxième.

<div class="schema">
<div class="sch-wrap">
<div class="sch-fig" style="--w:210px">
<p style="margin:0 0 .4em;text-align:center"><b>Aucun vertex</b></p>
<div style="position:relative"><svg viewBox="0 0 210 200" role="img" aria-label="Deux particules passent sans se voir, tout droit ou en se croisant." style="display:block;width:100%;height:auto"><polyline points="24.0,186.0 24.0,14.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polyline points="60.0,186.0 60.0,14.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polyline points="184.0,186.0 104.0,14.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M134 122L154 79" stroke="#fff" stroke-width="12"/><polyline points="104.0,186.0 184.0,14.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="sch-l" style="left:39.0%;top:50.0%;color:#475569">ou</span></div>
<p style="margin:.3em 0 0;text-align:center">elles s'ignorent</p>
</div>
<div class="sch-fig" style="--w:160px">
<p style="margin:0 0 .4em;text-align:center"><b>Un vertex</b></p>
<div style="position:relative"><svg viewBox="0 0 160 200" role="img" aria-label="Quatre lignes qui se croisent en un vertex." style="display:block;width:100%;height:auto"><polyline points="36.0,186.0 124.0,14.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polyline points="124.0,186.0 36.0,14.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="80.0" cy="100.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/></svg><span class="sch-l" style="left:11.2%;top:89.0%;color:#475569">$p_1$</span><span class="sch-l" style="left:88.8%;top:89.0%;color:#475569">$p_2$</span><span class="sch-l" style="left:11.2%;top:11.0%;color:#475569">$q_1$</span><span class="sch-l" style="left:88.8%;top:11.0%;color:#475569">$q_2$</span></div>
<p style="margin:.3em 0 0;text-align:center">$-{\mathrm{i}}\lambda$</p>
</div>
<div class="sch-fig" style="--w:200px">
<p style="margin:0 0 .4em;text-align:center"><b>Deux vertex</b></p>
<div style="position:relative"><svg viewBox="0 0 200 200" role="img" aria-label="Deux vertex reliés par deux lignes." style="display:block;width:100%;height:auto"><polyline points="64.0,14.0 110.0,60.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polyline points="64.0,186.0 110.0,140.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polyline points="156.0,14.0 110.0,60.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polyline points="156.0,186.0 110.0,140.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M110.0 140.0C78.1 124.0 78.1 76.0 110.0 60.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round"/><path d="M110.0 140.0C141.9 124.0 141.9 76.0 110.0 60.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round"/><circle cx="110.0" cy="140.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/><circle cx="110.0" cy="60.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/><polyline points="146.0,116.0 146.0,87.5" fill="none" stroke="#475569" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="146.0,84.0 149.6,92.8 142.4,92.8" fill="#475569"/><polyline points="74.0,116.0 74.0,87.5" fill="none" stroke="#475569" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="74.0,84.0 77.6,92.8 70.4,92.8" fill="#475569"/></svg><span class="sch-l" style="left:24.0%;top:89.0%;color:#475569">$p_1$</span><span class="sch-l" style="left:86.0%;top:89.0%;color:#475569">$p_2$</span><span class="sch-l" style="left:24.0%;top:11.0%;color:#475569">$q_1$</span><span class="sch-l" style="left:86.0%;top:11.0%;color:#475569">$q_2$</span><span class="sch-l s" style="left:77.0%;top:50.0%;color:#475569">$k$</span><span class="sch-l e" style="left:33.5%;top:46.0%;color:#475569">$p_1+p_2$</span><span class="sch-l e" style="left:33.5%;top:55.5%;color:#475569">$-\,k$</span></div>
<p style="margin:.3em 0 0;text-align:center">une boucle, une intégrale</p>
</div>
</div>
<p class="schema-cap">Chaque vertex de plus multiplie par $\lambda$. Si l'interaction est faible, chaque colonne n'est qu'une petite retouche de la précédente.</p>
</div>

Avec un vertex, le dessin le plus simple qui soit, et l'amplitude la plus simple qui soit, $-{\mathrm{i}}\lambda$. Elle ne dépend d'aucun angle&nbsp;: la diffusion est la même dans toutes les directions.

Avec deux vertex, une boucle apparaît, donc une intégrale, $\dfrac{(-{\mathrm{i}}\lambda)^2}{2}\displaystyle\int\\!\frac{{\mathrm{d}}^4k}{(2\pi)^4}\\,\Delta(k)\\,\Delta(p\_1+p\_2-k)$, et de nouveau un infini.

Un diagramme sans boucle s'appelle un **arbre**. Les arbres donnent la physique classique&nbsp;; chaque boucle apporte une correction quantique, plus petite, et plus difficile.

<div class="schema">
<div class="sch-wrap">
<div class="sch-fig" style="--w:340px">
<div style="position:relative"><svg viewBox="0 0 340 356" role="img" aria-label="Organigramme : du lagrangien aux amplitudes, par Dyson et Wick. Un raccourci mène directement du lagrangien aux règles de Feynman." style="display:block;width:100%;height:auto"><rect x="40" y="6" width="220" height="38" rx="11" fill="#475569" fill-opacity=".09" stroke="#475569" stroke-width="1.5"/><rect x="1" y="76" width="146" height="66" rx="11" fill="#004D80" fill-opacity=".09" stroke="#004D80" stroke-width="1.5"/><rect x="153" y="76" width="146" height="66" rx="11" fill="#C2700A" fill-opacity=".09" stroke="#C2700A" stroke-width="1.5"/><rect x="40" y="174" width="220" height="50" rx="11" fill="#006C65" fill-opacity=".09" stroke="#006C65" stroke-width="1.5"/><rect x="40" y="256" width="220" height="36" rx="11" fill="#970E53" fill-opacity=".09" stroke="#970E53" stroke-width="1.5"/><rect x="40" y="314" width="220" height="36" rx="11" fill="#475569" fill-opacity=".09" stroke="#475569" stroke-width="1.5"/><polyline points="90.0,46.0 77.0,70.3" fill="none" stroke="#94A3B8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><polygon points="75.0,74.0 76.2,62.7 83.8,66.8" fill="#94A3B8"/><polyline points="210.0,46.0 223.0,70.3" fill="none" stroke="#94A3B8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><polygon points="225.0,74.0 216.2,66.8 223.8,62.7" fill="#94A3B8"/><polyline points="75.0,144.0 101.9,169.1" fill="none" stroke="#94A3B8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><polygon points="105.0,172.0 94.4,168.0 100.3,161.7" fill="#94A3B8"/><polyline points="225.0,144.0 198.1,169.1" fill="none" stroke="#94A3B8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><polygon points="195.0,172.0 199.7,161.7 205.6,168.0" fill="#94A3B8"/><polyline points="150.0,226.0 150.0,249.8" fill="none" stroke="#94A3B8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><polygon points="150.0,254.0 145.7,243.5 154.3,243.5" fill="#94A3B8"/><polyline points="150.0,294.0 150.0,307.8" fill="none" stroke="#94A3B8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><polygon points="150.0,312.0 145.7,301.5 154.3,301.5" fill="#94A3B8"/><path d="M262 25H300Q318 25 318 43V256Q318 274 300 274H272" fill="none" stroke="#970E53" stroke-width="2.2" stroke-dasharray="6 5"/><polygon points="261.5,274.0 272.9,269.3 272.9,278.7" fill="#970E53"/></svg><span class="sch-l" style="left:44.1%;top:7.0%;color:#334155"><b>Lagrangien</b></span><span class="sch-l" style="left:22.1%;top:25.8%;color:#004D80">partie libre</span><span class="sch-l" style="left:22.1%;top:31.2%;color:#334155">les modes,</span><span class="sch-l" style="left:22.1%;top:36.0%;color:#334155">le propagateur $\Delta$</span><span class="sch-l" style="left:66.2%;top:25.8%;color:#8A4B00">interaction</span><span class="sch-l" style="left:66.2%;top:33.1%;color:#334155">$\hat{S}=T\,{\mathrm{e}}^{-{\mathrm{i}}\int\!\hat{{\mathcal{H}}}_I}$</span><span class="sch-l" style="left:44.1%;top:53.4%;color:#006C65"><b>Wick</b></span><span class="sch-l" style="left:44.1%;top:58.7%;color:#334155">relier les champs par paires</span><span class="sch-l" style="left:44.1%;top:77.0%;color:#970E53"><b>Règles de Feynman</b></span><span class="sch-l" style="left:44.1%;top:93.3%;color:#334155">Amplitudes</span></div>
</div>
</div>
<p class="schema-cap">Tout le chemin parcouru. Une fois les règles établies, on prend le raccourci en pointillés&nbsp;: elles se lisent directement sur le lagrangien.</p>
</div>

<div class="encadre anecdote">
<div class="encadre-titre">Pocono, 1948&nbsp;: le désastre</div>

Quand Feynman présente ses dessins à l'élite de la physique, au printemps 1948, c'est un échec complet. Teller invoque le principe d'exclusion, Dirac demande si c'est unitaire («&nbsp;est-ce que quoi&nbsp;?&nbsp;»), et Bohr se lève pour expliquer à ce jeune homme que la mécanique quantique a justement aboli les trajectoires. Un an plus tard, à un congrès, quelqu'un annonce un résultat obtenu en six mois de calculs. Feynman le vérifie dans la nuit, et y ajoute un cas que l'auteur n'avait pas su traiter. «&nbsp;C'est à ce moment-là, dira-t-il, que j'ai su que j'avais quelque chose.&nbsp;»

</div>

## Théorie de la diffusion

### La théorie $\psi^\dagger\psi\phi$, doublure de l'électrodynamique

$\phi^4$ n'a qu'une sorte de particules. Prenons une théorie avec deux personnages, comme l'électrodynamique, mais sans les complications du spin&nbsp;:

<p>$$\begin{aligned}
{\mathcal{L}} &amp;= \partial^\mu\psi^\dagger\partial_\mu\psi-m^2\psi^\dagger\psi\\
&amp;\quad+\tfrac12(\partial_\mu\phi)^2-\tfrac12\mu^2\phi^2-g\,\psi^\dagger\psi\,\phi
\end{aligned}$$</p>

- Les **psions** (champ complexe $\psi$, masse $m$) jouent le rôle des électrons. Ils ont des antiparticules, les antipsions.
- Les **phions** (champ réel $\phi$, masse $\mu$) jouent le rôle des photons.

<div class="schema">
<div class="sch-wrap">
<div class="sch-fig" style="--w:210px">
<div style="position:relative"><svg viewBox="0 0 210 170" role="img" aria-label="Le vertex à trois pattes : psion entrant, psion sortant, phion." style="display:block;width:100%;height:auto"><polyline points="34.0,156.0 84.0,85.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="64.0,113.4 61.1,126.3 52.9,120.5" fill="#004D80"/><polyline points="84.0,85.0 34.0,14.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="52.5,40.2 63.6,47.3 55.4,53.1" fill="#004D80"/><polyline points="84.0,85.0 190.0,85.0" fill="none" stroke="#C2700A" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="84.0" cy="85.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/></svg><span class="sch-l s" style="left:37.1%;top:82.4%;color:#004D80">$\hat{\psi}(x)$</span><span class="sch-l s" style="left:37.1%;top:17.6%;color:#004D80">$\hat{\psi}^\dagger(x)$</span><span class="sch-l" style="left:71.4%;top:40.0%;color:#8A4B00">$\hat{\phi}(x)$</span><span class="sch-l" style="left:30.5%;top:50.6%;color:#475569">$x$</span></div>
</div>
</div>
</div>

Le champ $\hat{\psi}$ détruit un psion ou crée un antipsion&nbsp;; $\hat{\psi}^\dagger$ fait l'inverse. Les trois pattes du vertex sont toutes différentes, donc aucun morceau n'est interchangeable&nbsp;: **tous les facteurs de symétrie valent 1**.

<div class="bloc bloc-theo">
<div class="bloc-titre">Règles de Feynman de la théorie $\psi^\dagger\psi\phi$</div>

- chaque vertex&nbsp;: $-{\mathrm{i}} g$&nbsp;;
- ligne interne de phion&nbsp;: $\dfrac{{\mathrm{i}}}{q^2-\mu^2+{\mathrm{i}}\varepsilon}$&nbsp;; de psion&nbsp;: $\dfrac{{\mathrm{i}}}{q^2-m^2+{\mathrm{i}}\varepsilon}$&nbsp;;
- conservation à chaque vertex, intégration sur les impulsions libres, lignes externes&nbsp;: 1.

</div>

<details class="encadre calcul">
<summary class="encadre-titre">Le dictionnaire complet des contractions</summary>

La règle&nbsp;: une contraction est non nulle si l'un détruit ce que l'autre a créé. Une exponentielle ${\mathrm{e}}^{-{\mathrm{i}} p\cdot x}$ signale ce qui entre, ${\mathrm{e}}^{+{\mathrm{i}} p\cdot x}$ ce qui sort.

Lignes internes&nbsp;:

<div class="schema">
<div class="tqc-fig" style="max-width:302px"><img src="/wickprop1.svg" alt="Propagateur du psion"></div>
</div>

<div class="schema">
<div class="tqc-fig" style="max-width:284px"><img src="/wickprop2.svg" alt="Propagateur du phion"></div>
</div>

Psion entrant, psion sortant&nbsp;:

<div class="schema">
<div class="tqc-fig" style="max-width:227px"><img src="/wickpsion1.svg" alt="Psion entrant"></div>
</div>

<div class="schema">
<div class="tqc-fig" style="max-width:243px"><img src="/wickpsion2.svg" alt="Psion sortant"></div>
</div>

Antipsion entrant, antipsion sortant&nbsp;:

<div class="schema">
<div class="tqc-fig" style="max-width:233px"><img src="/wickantipsion1.svg" alt="Antipsion entrant"></div>
</div>

<div class="schema">
<div class="tqc-fig" style="max-width:226px"><img src="/wickantipsion2.svg" alt="Antipsion sortant"></div>
</div>

Phion entrant, phion sortant&nbsp;:

<div class="schema">
<div class="tqc-fig" style="max-width:221px"><img src="/wickphion1.svg" alt="Phion entrant"></div>
</div>

<div class="schema">
<div class="tqc-fig" style="max-width:228px"><img src="/wickphion2.svg" alt="Phion sortant"></div>
</div>

</details>

### Premières récoltes&nbsp;: le têtard et l'huître

Un psion seul entre, un psion seul sort. Avec un seul vertex, la patte de phion ne sait pas où aller&nbsp;: l'amplitude est nulle. Avec deux vertex, deux dessins d'un seul tenant sont possibles.

**Le têtard.** Le phion émis va se perdre dans une boucle de psion.

<div class="schema">
<div class="tqc-fig" style="max-width:364px"><img src="/wicktetard.svg" alt="Contractions du têtard"></div>
</div>

<div class="schema">
<div class="sch-wrap">
<div class="sch-fig" style="--w:300px">
<div style="position:relative"><svg viewBox="0 0 300 210" role="img" aria-label="Le têtard : un phion part se perdre dans une boucle de psion." style="display:block;width:100%;height:auto"><polyline points="60.0,200.0 60.0,105.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="60.0,143.6 65.0,155.8 55.0,155.8" fill="#004D80"/><polyline points="60.0,105.0 60.0,10.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="60.0,45.7 65.0,58.0 55.0,58.0" fill="#004D80"/><polyline points="60.0,105.0 150.0,105.0" fill="none" stroke="#C2700A" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="190" cy="105" r="40" fill="none" stroke="#004D80" stroke-width="2.8"/><polygon points="230.0,98.0 235.0,110.2 225.0,110.2" fill="#004D80"/><circle cx="60.0" cy="105.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/><circle cx="150.0" cy="105.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/></svg><span class="sch-l s" style="left:24.7%;top:80.0%;color:#004D80"><span style="position:relative;display:inline-block;padding-top:.62em"><span style="position:absolute;left:14%;right:16%;top:0;height:.42em;border:1.5px solid;border-bottom:0"></span>$\hat{\psi}\,\hat{a}^\dagger$</span></span><span class="sch-l s" style="left:24.7%;top:20.0%;color:#004D80"><span style="position:relative;display:inline-block;padding-top:.62em"><span style="position:absolute;left:14%;right:16%;top:0;height:.42em;border:1.5px solid;border-bottom:0"></span>$\hat{a}\,\hat{\psi}^\dagger$</span></span><span class="sch-l" style="left:35.0%;top:39.0%;color:#8A4B00"><span style="position:relative;display:inline-block;padding-top:.62em"><span style="position:absolute;left:14%;right:16%;top:0;height:.42em;border:1.5px solid;border-bottom:0"></span>$\hat{\phi}\,\hat{\phi}$</span></span><span class="sch-l s" style="left:80.7%;top:50.0%;color:#004D80"><span style="position:relative;display:inline-block;padding-top:.62em"><span style="position:absolute;left:14%;right:16%;top:0;height:.42em;border:1.5px solid;border-bottom:0"></span>$\hat{\psi}\,\hat{\psi}^\dagger$</span></span><span class="sch-l" style="left:15.3%;top:50.0%;color:#475569">$y$</span><span class="sch-l" style="left:55.0%;top:50.0%;color:#475569">$w$</span></div>
</div>
</div>
</div>

La boucle mesure la densité de psions dans le vide, que l'on a décidé de compter pour zéro. Le têtard ne contribue donc pas ici. Dans un métal, où l'état de base est rempli d'électrons, il est bien vivant.

**L'huître.** Le psion émet un phion, puis le rattrape lui-même.

<div class="schema">
<div class="tqc-fig" style="max-width:371px"><img src="/wickhuitre.svg" alt="Contractions de l&#x27;huître"></div>
</div>

<div class="schema">
<div class="sch-wrap">
<div class="sch-fig" style="--w:210px">
<div style="position:relative"><svg viewBox="0 0 210 230" role="img" aria-label="L’huître : un psion émet un phion et le rattrape." style="display:block;width:100%;height:auto"><polyline points="90.0,220.0 90.0,160.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="90.0,181.8 95.0,194.1 85.0,194.1" fill="#004D80"/><polyline points="90.0,70.0 90.0,10.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="90.0,30.0 95.0,42.2 85.0,42.2" fill="#004D80"/><polyline points="90.0,160.0 90.0,70.0" fill="none" stroke="#C2700A" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M90.0 160.0C148.5 142.0 148.5 88.0 90.0 70.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round"/><polygon points="133.9,108.0 138.9,120.2 128.9,120.2" fill="#004D80"/><circle cx="90.0" cy="160.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/><circle cx="90.0" cy="70.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/></svg><span class="sch-l s" style="left:49.5%;top:83.5%;color:#004D80"><span style="position:relative;display:inline-block;padding-top:.62em"><span style="position:absolute;left:14%;right:16%;top:0;height:.42em;border:1.5px solid;border-bottom:0"></span>$\hat{\psi}\,\hat{a}^\dagger$</span></span><span class="sch-l s" style="left:49.5%;top:16.5%;color:#004D80"><span style="position:relative;display:inline-block;padding-top:.62em"><span style="position:absolute;left:14%;right:16%;top:0;height:.42em;border:1.5px solid;border-bottom:0"></span>$\hat{a}\,\hat{\psi}^\dagger$</span></span><span class="sch-l" style="left:29.5%;top:49.1%;color:#8A4B00"><span style="position:relative;display:inline-block;padding-top:.62em"><span style="position:absolute;left:14%;right:16%;top:0;height:.42em;border:1.5px solid;border-bottom:0"></span>$\hat{\phi}\,\hat{\phi}$</span></span><span class="sch-l s" style="left:69.5%;top:49.1%;color:#004D80"><span style="position:relative;display:inline-block;padding-top:.62em"><span style="position:absolute;left:14%;right:16%;top:0;height:.42em;border:1.5px solid;border-bottom:0"></span>$\hat{\psi}\,\hat{\psi}^\dagger$</span></span><span class="sch-l" style="left:35.2%;top:71.3%;color:#475569">$w$</span><span class="sch-l" style="left:35.2%;top:29.6%;color:#475569">$y$</span></div>
</div>
</div>
</div>

<p>$$(-{\mathrm{i}} g)^2\int\!\frac{{\mathrm{d}}^4k}{(2\pi)^4}\,\frac{{\mathrm{i}}}{k^2-\mu^2+{\mathrm{i}}\varepsilon}\,\frac{{\mathrm{i}}}{(p-k)^2-m^2+{\mathrm{i}}\varepsilon}$$</p>

C'est la **self-énergie**&nbsp;: une particule n'est jamais seule, elle est toujours accompagnée de ce qu'elle émet et réabsorbe. Un psion «&nbsp;nu&nbsp;» n'existe pas.

Les autres câblages sont en deux morceaux, avec un bout de vide à part, que l'on ignore.

<div class="schema">
<div class="sch-wrap">
<div class="sch-fig" style="--w:270px">
<div style="position:relative"><svg viewBox="0 0 270 170" role="img" aria-label="Deux boucles reliées par un phion, à côté d’une ligne droite." style="display:block;width:100%;height:auto"><circle cx="46" cy="85" r="26" fill="none" stroke="#004D80" stroke-width="2.8"/><polygon points="20.0,92.0 15.0,79.8 25.0,79.8" fill="#004D80"/><polyline points="72.0,85.0 120.0,85.0" fill="none" stroke="#C2700A" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="146" cy="85" r="26" fill="none" stroke="#004D80" stroke-width="2.8"/><polygon points="172.0,78.0 177.0,90.2 167.0,90.2" fill="#004D80"/><circle cx="72.0" cy="85.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/><circle cx="120.0" cy="85.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/><polyline points="206.0,160.0 206.0,10.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="206.0,78.0 211.0,90.2 201.0,90.2" fill="#004D80"/></svg><span class="sch-l" style="left:17.0%;top:22.4%;color:#004D80"><span style="position:relative;display:inline-block;padding-top:.62em"><span style="position:absolute;left:14%;right:16%;top:0;height:.42em;border:1.5px solid;border-bottom:0"></span>$\hat{\psi}\,\hat{\psi}^\dagger$</span></span><span class="sch-l" style="left:54.1%;top:22.4%;color:#004D80"><span style="position:relative;display:inline-block;padding-top:.62em"><span style="position:absolute;left:14%;right:16%;top:0;height:.42em;border:1.5px solid;border-bottom:0"></span>$\hat{\psi}\,\hat{\psi}^\dagger$</span></span><span class="sch-l" style="left:35.6%;top:36.5%;color:#8A4B00"><span style="position:relative;display:inline-block;padding-top:.62em"><span style="position:absolute;left:14%;right:16%;top:0;height:.42em;border:1.5px solid;border-bottom:0"></span>$\hat{\phi}\,\hat{\phi}$</span></span><span class="sch-l s" style="left:80.7%;top:50.0%;color:#004D80"><span style="position:relative;display:inline-block;padding-top:.62em"><span style="position:absolute;left:14%;right:16%;top:0;height:.42em;border:1.5px solid;border-bottom:0"></span>$\hat{a}\,\hat{a}^\dagger$</span></span></div>
</div>
<div class="sch-fig" style="--w:270px">
<div style="position:relative"><svg viewBox="0 0 270 170" role="img" aria-label="Une boucle traversée par un phion, à côté d’une ligne droite." style="display:block;width:100%;height:auto"><circle cx="106" cy="85" r="46" fill="none" stroke="#004D80" stroke-width="2.8"/><polygon points="152.0,78.0 157.0,90.2 147.0,90.2" fill="#004D80"/><polygon points="60.0,92.0 55.0,79.8 65.0,79.8" fill="#004D80"/><polyline points="106.0,131.0 106.0,39.0" fill="none" stroke="#C2700A" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="106.0" cy="131.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/><circle cx="106.0" cy="39.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/><polyline points="206.0,160.0 206.0,10.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="206.0,78.0 211.0,90.2 201.0,90.2" fill="#004D80"/></svg><span class="sch-l" style="left:11.1%;top:50.0%;color:#004D80"><span style="position:relative;display:inline-block;padding-top:.62em"><span style="position:absolute;left:14%;right:16%;top:0;height:.42em;border:1.5px solid;border-bottom:0"></span>$\hat{\psi}\,\hat{\psi}^\dagger$</span></span><span class="sch-l" style="left:64.4%;top:29.4%;color:#004D80"><span style="position:relative;display:inline-block;padding-top:.62em"><span style="position:absolute;left:14%;right:16%;top:0;height:.42em;border:1.5px solid;border-bottom:0"></span>$\hat{\psi}\,\hat{\psi}^\dagger$</span></span><span class="sch-l" style="left:46.7%;top:52.9%;color:#8A4B00"><span style="position:relative;display:inline-block;padding-top:.62em"><span style="position:absolute;left:14%;right:16%;top:0;height:.42em;border:1.5px solid;border-bottom:0"></span>$\hat{\phi}\,\hat{\phi}$</span></span><span class="sch-l s" style="left:80.7%;top:50.0%;color:#004D80"><span style="position:relative;display:inline-block;padding-top:.62em"><span style="position:absolute;left:14%;right:16%;top:0;height:.42em;border:1.5px solid;border-bottom:0"></span>$\hat{a}\,\hat{a}^\dagger$</span></span></div>
</div>
</div>
<p class="schema-cap">Dans les deux cas, le psion passe tout droit, et le vide bavarde seul.</p>
</div>

<div class="encadre anecdote">
<div class="encadre-titre">Le têtard et son concurrent</div>

Le nom «&nbsp;têtard&nbsp;» (*tadpole*) est dû à Sidney Coleman. La revue *Physical Review* jugea le mot indigne d'une publication savante et lui demanda d'en trouver un autre. Coleman proposa «&nbsp;spermion&nbsp;». La revue accepta «&nbsp;têtard&nbsp;».

</div>

### La grammaire des processus&nbsp;: les canaux $t$, $u$, $s$

Lançons maintenant deux particules l'une contre l'autre.

<div class="schema">
<div class="sch-wrap">
<div class="sch-fig" style="--w:340px">
<div style="position:relative"><svg viewBox="0 0 340 170" role="img" aria-label="Deux particules arrivent face à face et repartent dans deux directions opposées, avec un angle thêta." style="display:block;width:100%;height:auto"><radialGradient id="ex-b" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#9CC7E6"/><stop offset=".55" stop-color="#004D80"/><stop offset="1" stop-color="#004D80"/></radialGradient><radialGradient id="ex-f"><stop offset="0" stop-color="#C2700A" stop-opacity=".55"/><stop offset="1" stop-color="#C2700A" stop-opacity="0"/></radialGradient><polyline points="170.0,92.0 334.0,92.0" fill="none" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="5 5"/><polyline points="48.0,92.0 127.1,92.0" fill="none" stroke="#004D80" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><polygon points="132.0,92.0 119.8,97.0 119.8,87.0" fill="#004D80"/><polyline points="292.0,92.0 212.9,92.0" fill="none" stroke="#004D80" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><polygon points="208.0,92.0 220.2,87.0 220.2,97.0" fill="#004D80"/><polyline points="198.8,74.0 249.0,42.7" fill="none" stroke="#004D80" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><polygon points="253.1,40.1 245.4,50.8 240.0,42.3" fill="#004D80"/><circle cx="265.0" cy="32.6" r="10" fill="url(#ex-b)"/><polyline points="141.2,110.0 91.0,141.3" fill="none" stroke="#004D80" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><polygon points="86.9,143.9 94.6,133.2 100.0,141.7" fill="#004D80"/><circle cx="75.0" cy="151.4" r="10" fill="url(#ex-b)"/><circle cx="170" cy="92" r="34" fill="url(#ex-f)"/><circle cx="34.0" cy="92.0" r="10" fill="url(#ex-b)"/><circle cx="306.0" cy="92.0" r="10" fill="url(#ex-b)"/><path d="M234.0 92A64 64 0 0 0 224.3 58.1" fill="none" stroke="#475569" stroke-width="1.6"/></svg><span class="sch-l" style="left:50.0%;top:54.1%;color:#334155"><b>?</b></span><span class="sch-l" style="left:72.9%;top:41.2%;color:#475569">$\theta$</span><span class="sch-l" style="left:10.0%;top:68.2%;color:#004D80">entrée</span><span class="sch-l" style="left:90.0%;top:68.2%;color:#004D80">entrée</span><span class="sch-l e" style="left:72.6%;top:15.7%;color:#004D80">sortie</span><span class="sch-l s" style="left:27.4%;top:92.6%;color:#004D80">sortie</span></div>
</div>
</div>
<p class="schema-cap">Ce que voit le laboratoire, de dessus. Au centre, une région minuscule où l'on ne distingue rien. Les canaux disent ce qui a pu s'y passer.</p>
</div>

**Le canal $t$.** Chaque psion passe par son vertex, et ils échangent un phion.

<div class="schema">
<div class="tqc-fig" style="max-width:413px"><img src="/wickcanalt.svg" alt="Contractions du canal t"></div>
</div>

<div class="schema">
<div class="sch-wrap">
<div class="sch-fig" style="--w:340px">
<div style="position:relative"><svg viewBox="0 0 340 258" role="img" aria-label="Canal t : deux psions échangent un phion." style="display:block;width:100%;height:auto"><polyline points="54.0,215.0 110.0,125.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="85.7,164.1 83.5,177.1 74.9,171.8" fill="#004D80"/><polyline points="110.0,125.0 54.0,35.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="78.3,74.1 89.1,81.8 80.5,87.1" fill="#004D80"/><polyline points="286.0,215.0 230.0,125.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="254.3,164.1 265.1,171.8 256.5,177.1" fill="#004D80"/><polyline points="230.0,125.0 286.0,35.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="261.7,74.1 259.5,87.1 250.9,81.8" fill="#004D80"/><polyline points="110.0,125.0 230.0,125.0" fill="none" stroke="#C2700A" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="110.0" cy="125.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/><circle cx="230.0" cy="125.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/></svg><span class="sch-l" style="left:15.9%;top:92.6%;color:#004D80"><span style="position:relative;display:inline-block;padding-top:.62em"><span style="position:absolute;left:14%;right:16%;top:0;height:.42em;border:1.5px solid;border-bottom:0"></span>$\hat{\psi}(y)\,\hat{a}^\dagger_{\boldsymbol{p}}$</span></span><span class="sch-l" style="left:84.1%;top:92.6%;color:#004D80"><span style="position:relative;display:inline-block;padding-top:.62em"><span style="position:absolute;left:14%;right:16%;top:0;height:.42em;border:1.5px solid;border-bottom:0"></span>$\hat{\psi}(w)\,\hat{a}^\dagger_{\boldsymbol{k}}$</span></span><span class="sch-l" style="left:15.9%;top:5.4%;color:#004D80"><span style="position:relative;display:inline-block;padding-top:.62em"><span style="position:absolute;left:14%;right:16%;top:0;height:.42em;border:1.5px solid;border-bottom:0"></span>$\hat{a}_{\boldsymbol{p'}}\,\hat{\psi}^\dagger(y)$</span></span><span class="sch-l" style="left:84.1%;top:5.4%;color:#004D80"><span style="position:relative;display:inline-block;padding-top:.62em"><span style="position:absolute;left:14%;right:16%;top:0;height:.42em;border:1.5px solid;border-bottom:0"></span>$\hat{a}_{\boldsymbol{k'}}\,\hat{\psi}^\dagger(w)$</span></span><span class="sch-l" style="left:50.0%;top:40.3%;color:#8A4B00"><span style="position:relative;display:inline-block;padding-top:.62em"><span style="position:absolute;left:14%;right:16%;top:0;height:.42em;border:1.5px solid;border-bottom:0"></span>$\hat{\phi}(y)\,\hat{\phi}(w)$</span></span><span class="sch-l" style="left:27.6%;top:48.4%;color:#475569">$y$</span><span class="sch-l" style="left:72.4%;top:48.4%;color:#475569">$w$</span></div>
</div>
</div>
</div>

**Le canal $u$.** Le même échange, mais les sorties sont permutées. Comme les deux psions sont identiques, personne ne peut dire lequel est lequel&nbsp;: les chemins sont indiscernables, donc **les amplitudes s'ajoutent**.

<div class="schema">
<div class="tqc-fig" style="max-width:399px"><img src="/wickcanalu.svg" alt="Contractions du canal u"></div>
</div>

<div class="schema">
<div class="sch-wrap">
<div class="sch-fig" style="--w:340px">
<div style="position:relative"><svg viewBox="0 0 340 258" role="img" aria-label="Canal u : même échange, avec les sorties croisées." style="display:block;width:100%;height:auto"><polyline points="62.0,215.0 118.0,150.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="94.6,177.2 90.4,189.8 82.8,183.2" fill="#004D80"/><polyline points="278.0,215.0 222.0,150.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="245.4,177.2 257.2,183.2 249.6,189.8" fill="#004D80"/><polyline points="222.0,150.0 54.0,35.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="95.3,63.2 108.2,66.0 102.5,74.3" fill="#004D80"/><path d="M154 125.4L186 103.5" stroke="#fff" stroke-width="11"/><polyline points="118.0,150.0 286.0,35.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="244.7,63.2 237.5,74.3 231.8,66.0" fill="#004D80"/><polyline points="118.0,150.0 222.0,150.0" fill="none" stroke="#C2700A" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="118.0" cy="150.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/><circle cx="222.0" cy="150.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/></svg><span class="sch-l" style="left:18.2%;top:92.6%;color:#004D80"><span style="position:relative;display:inline-block;padding-top:.62em"><span style="position:absolute;left:14%;right:16%;top:0;height:.42em;border:1.5px solid;border-bottom:0"></span>$\hat{\psi}(y)\,\hat{a}^\dagger_{\boldsymbol{p}}$</span></span><span class="sch-l" style="left:81.8%;top:92.6%;color:#004D80"><span style="position:relative;display:inline-block;padding-top:.62em"><span style="position:absolute;left:14%;right:16%;top:0;height:.42em;border:1.5px solid;border-bottom:0"></span>$\hat{\psi}(w)\,\hat{a}^\dagger_{\boldsymbol{k}}$</span></span><span class="sch-l" style="left:15.9%;top:5.4%;color:#004D80"><span style="position:relative;display:inline-block;padding-top:.62em"><span style="position:absolute;left:14%;right:16%;top:0;height:.42em;border:1.5px solid;border-bottom:0"></span>$\hat{a}_{\boldsymbol{p'}}\,\hat{\psi}^\dagger(w)$</span></span><span class="sch-l" style="left:84.1%;top:5.4%;color:#004D80"><span style="position:relative;display:inline-block;padding-top:.62em"><span style="position:absolute;left:14%;right:16%;top:0;height:.42em;border:1.5px solid;border-bottom:0"></span>$\hat{a}_{\boldsymbol{k'}}\,\hat{\psi}^\dagger(y)$</span></span><span class="sch-l" style="left:50.0%;top:66.7%;color:#8A4B00"><span style="position:relative;display:inline-block;padding-top:.62em"><span style="position:absolute;left:14%;right:16%;top:0;height:.42em;border:1.5px solid;border-bottom:0"></span>$\hat{\phi}(y)\,\hat{\phi}(w)$</span></span><span class="sch-l" style="left:30.0%;top:57.4%;color:#475569">$y$</span><span class="sch-l" style="left:70.0%;top:57.4%;color:#475569">$w$</span></div>
</div>
</div>
</div>

**Le canal $s$.** Un psion et un antipsion peuvent faire mieux&nbsp;: s'annihiler. Ils ne sont plus qu'un phion, qui redonne naissance à une paire.

<div class="schema">
<div class="tqc-fig" style="max-width:417px"><img src="/wickcanals.svg" alt="Contractions du canal s"></div>
</div>

<div class="schema">
<div class="sch-wrap">
<div class="sch-fig" style="--w:340px">
<div style="position:relative"><svg viewBox="0 0 340 258" role="img" aria-label="Canal s : un psion et un antipsion s’annihilent en un phion, qui redonne une paire." style="display:block;width:100%;height:auto"><polyline points="70.0,215.0 170.0,168.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="126.3,188.5 117.4,198.3 113.1,189.2" fill="#004D80"/><polyline points="170.0,168.0 270.0,215.0" fill="none" stroke="#970E53" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="226.3,194.5 213.1,193.8 217.4,184.7" fill="#970E53"/><polyline points="170.0,82.0 70.0,35.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="113.7,55.5 126.9,56.2 122.6,65.3" fill="#004D80"/><polyline points="270.0,35.0 170.0,82.0" fill="none" stroke="#970E53" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="213.7,61.5 222.6,51.7 226.9,60.8" fill="#970E53"/><polyline points="170.0,168.0 170.0,82.0" fill="none" stroke="#C2700A" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="170.0" cy="82.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/><circle cx="170.0" cy="168.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/></svg><span class="sch-l" style="left:20.6%;top:92.6%;color:#004D80"><span style="position:relative;display:inline-block;padding-top:.62em"><span style="position:absolute;left:14%;right:16%;top:0;height:.42em;border:1.5px solid;border-bottom:0"></span>$\hat{\psi}(w)\,\hat{a}^\dagger_{\boldsymbol{p}}$</span></span><span class="sch-l" style="left:79.4%;top:92.6%;color:#970E53"><span style="position:relative;display:inline-block;padding-top:.62em"><span style="position:absolute;left:14%;right:16%;top:0;height:.42em;border:1.5px solid;border-bottom:0"></span>$\hat{\psi}^\dagger(w)\,\hat{b}^\dagger_{\boldsymbol{k}}$</span></span><span class="sch-l" style="left:20.6%;top:5.4%;color:#004D80"><span style="position:relative;display:inline-block;padding-top:.62em"><span style="position:absolute;left:14%;right:16%;top:0;height:.42em;border:1.5px solid;border-bottom:0"></span>$\hat{a}_{\boldsymbol{p'}}\,\hat{\psi}^\dagger(y)$</span></span><span class="sch-l" style="left:79.4%;top:5.4%;color:#970E53"><span style="position:relative;display:inline-block;padding-top:.62em"><span style="position:absolute;left:14%;right:16%;top:0;height:.42em;border:1.5px solid;border-bottom:0"></span>$\hat{b}_{\boldsymbol{k}'}\,\hat{\psi}(y)$</span></span><span class="sch-l s" style="left:53.5%;top:47.3%;color:#8A4B00"><span style="position:relative;display:inline-block;padding-top:.62em"><span style="position:absolute;left:14%;right:16%;top:0;height:.42em;border:1.5px solid;border-bottom:0"></span>$\hat{\phi}(y)\,\hat{\phi}(w)$</span></span><span class="sch-l" style="left:50.0%;top:24.0%;color:#475569">$y$</span><span class="sch-l" style="left:50.0%;top:73.6%;color:#475569">$w$</span></div>
</div>
</div>
</div>

Tournez la feuille du canal $t$ d'un quart de tour&nbsp;: vous obtenez le canal $s$. C'est le même dessin, lu dans une autre direction du temps.

<div class="dyn-fig">
<div class="fig-titre">Un dessin, trois lectures</div>
<div class="tq-canaux"></div>
<p class="dyn-cap">Le temps monte toujours, seule la feuille tourne. Un trait dont la flèche se met à descendre devient celui d'une antiparticule, et change de couleur. Entre $t$ et $s$, aucune ligne n'a été coupée ni recollée&nbsp;; pour $u$, on a échangé les deux sorties.</p>
</div>

Dans les trois cas, l'impulsion du phion est entièrement fixée. Il n'y a rien à intégrer, et l'amplitude est simplement

<p>$$(-{\mathrm{i}} g)^2\;\frac{{\mathrm{i}}}{q^2-\mu^2+{\mathrm{i}}\varepsilon}$$</p>

<div class="schema">
<div class="sch-wrap">
<div class="sch-fig" style="--w:200px">
<p style="margin:0 0 .4em;text-align:center"><b>Canal $t$</b></p>
<div style="position:relative"><svg viewBox="0 0 200 200" role="img" aria-label="Canal t avec ses impulsions." style="display:block;width:100%;height:auto"><polyline points="22.0,180.0 62.0,100.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="47.1,129.7 46.2,142.9 37.1,138.4" fill="#004D80"/><polyline points="62.0,100.0 22.0,20.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="36.9,49.7 46.9,58.4 37.8,62.9" fill="#004D80"/><polyline points="178.0,180.0 138.0,100.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="152.9,129.7 162.9,138.4 153.8,142.9" fill="#004D80"/><polyline points="138.0,100.0 178.0,20.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="163.1,49.7 162.2,62.9 153.1,58.4" fill="#004D80"/><polyline points="62.0,100.0 138.0,100.0" fill="none" stroke="#C2700A" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="62.0" cy="100.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/><circle cx="138.0" cy="100.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/><polyline points="42.1,162.1 59.0,128.4" fill="none" stroke="#475569" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><polygon points="60.5,125.3 59.9,134.7 53.4,131.5" fill="#475569"/><polyline points="59.7,73.1 42.9,39.5" fill="none" stroke="#475569" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><polygon points="41.3,36.3 48.5,42.5 42.0,45.8" fill="#475569"/><polyline points="157.9,162.1 141.0,128.4" fill="none" stroke="#475569" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><polygon points="139.5,125.3 146.6,131.5 140.1,134.7" fill="#475569"/><polyline points="140.3,73.1 157.1,39.5" fill="none" stroke="#475569" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><polygon points="158.7,36.3 158.0,45.8 151.5,42.5" fill="#475569"/><polyline points="118.0,112.0 85.5,112.0" fill="none" stroke="#C2700A" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><polygon points="82.0,112.0 90.8,108.4 90.8,115.6" fill="#C2700A"/></svg><span class="sch-l" style="left:32.0%;top:76.0%;color:#475569">$p$</span><span class="sch-l" style="left:68.0%;top:76.0%;color:#475569">$k$</span><span class="sch-l" style="left:32.0%;top:25.0%;color:#475569">$p'$</span><span class="sch-l" style="left:68.0%;top:25.0%;color:#475569">$k'$</span><span class="sch-l" style="left:50.0%;top:64.0%;color:#8A4B00">$q$</span></div>
<p style="margin:.3em 0 0;text-align:center">$q=p'-p$</p>
</div>
<div class="sch-fig" style="--w:200px">
<p style="margin:0 0 .4em;text-align:center"><b>Canal $u$</b></p>
<div style="position:relative"><svg viewBox="0 0 200 200" role="img" aria-label="Canal u avec ses impulsions." style="display:block;width:100%;height:auto"><polyline points="26.0,184.0 62.0,124.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="49.4,145.0 47.4,158.1 38.8,152.9" fill="#004D80"/><polyline points="174.0,184.0 138.0,124.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="150.6,145.0 161.2,152.9 152.6,158.1" fill="#004D80"/><polyline points="138.0,124.0 22.0,20.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="42.3,38.2 54.8,42.6 48.1,50.1" fill="#004D80"/><path d="M88 100.7L112 79.2" stroke="#fff" stroke-width="10"/><polyline points="62.0,124.0 178.0,20.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="157.7,38.2 151.9,50.1 145.2,42.6" fill="#004D80"/><polyline points="62.0,124.0 138.0,124.0" fill="none" stroke="#C2700A" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="62.0" cy="124.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/><circle cx="138.0" cy="124.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/><polyline points="44.7,172.3 59.4,147.7" fill="none" stroke="#475569" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><polygon points="61.2,144.7 59.8,154.1 53.6,150.4" fill="#475569"/><polyline points="155.3,172.3 140.6,147.7" fill="none" stroke="#475569" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><polygon points="138.8,144.7 146.4,150.4 140.2,154.1" fill="#475569"/><polyline points="54.0,62.0 30.6,40.4" fill="none" stroke="#475569" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><polygon points="28.0,38.0 36.9,41.3 32.0,46.6" fill="#475569"/><polyline points="146.0,62.0 169.4,40.4" fill="none" stroke="#475569" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><polygon points="172.0,38.0 168.0,46.6 163.1,41.3" fill="#475569"/><polyline points="82.0,136.0 114.5,136.0" fill="none" stroke="#C2700A" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><polygon points="118.0,136.0 109.2,139.6 109.2,132.4" fill="#C2700A"/></svg><span class="sch-l" style="left:33.0%;top:83.0%;color:#475569">$p$</span><span class="sch-l" style="left:67.0%;top:83.0%;color:#475569">$k$</span><span class="sch-l" style="left:15.0%;top:29.0%;color:#475569">$p'$</span><span class="sch-l" style="left:85.0%;top:29.0%;color:#475569">$k'$</span><span class="sch-l" style="left:50.0%;top:76.0%;color:#8A4B00">$q$</span></div>
<p style="margin:.3em 0 0;text-align:center">$q=p'-k$</p>
</div>
<div class="sch-fig" style="--w:200px">
<p style="margin:0 0 .4em;text-align:center"><b>Canal $s$</b></p>
<div style="position:relative"><svg viewBox="0 0 200 200" role="img" aria-label="Canal s avec ses impulsions." style="display:block;width:100%;height:auto"><polyline points="20.0,184.0 100.0,138.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="70.1,155.2 62.0,165.7 56.9,156.9" fill="#004D80"/><polyline points="100.0,138.0 180.0,184.0" fill="none" stroke="#970E53" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="150.1,166.8 136.9,165.1 142.0,156.3" fill="#970E53"/><polyline points="100.0,62.0 20.0,16.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="49.9,33.2 63.1,34.9 58.0,43.7" fill="#004D80"/><polyline points="180.0,16.0 100.0,62.0" fill="none" stroke="#970E53" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="129.9,44.8 138.0,34.3 143.1,43.1" fill="#970E53"/><polyline points="100.0,138.0 100.0,62.0" fill="none" stroke="#C2700A" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="100.0" cy="62.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/><circle cx="100.0" cy="138.0" r="5" fill="#334155" stroke="#fff" stroke-width="1.4"/><polyline points="37.4,162.5 71.2,143.0" fill="none" stroke="#475569" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><polygon points="74.2,141.3 68.4,148.8 64.8,142.5" fill="#475569"/><polyline points="162.6,162.5 128.8,143.0" fill="none" stroke="#475569" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><polygon points="125.8,141.3 135.2,142.5 131.6,148.8" fill="#475569"/><polyline points="72.6,57.8 38.8,38.4" fill="none" stroke="#475569" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><polygon points="35.8,36.6 45.2,37.9 41.6,44.1" fill="#475569"/><polyline points="127.4,57.8 161.2,38.4" fill="none" stroke="#475569" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><polygon points="164.2,36.6 158.4,44.1 154.8,37.9" fill="#475569"/><polyline points="112.0,118.0 112.0,85.5" fill="none" stroke="#C2700A" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><polygon points="112.0,82.0 115.6,90.8 108.4,90.8" fill="#C2700A"/></svg><span class="sch-l" style="left:22.0%;top:74.0%;color:#475569">$p$</span><span class="sch-l" style="left:78.0%;top:74.0%;color:#475569">$k$</span><span class="sch-l" style="left:22.0%;top:27.0%;color:#475569">$p'$</span><span class="sch-l" style="left:78.0%;top:27.0%;color:#475569">$k'$</span><span class="sch-l" style="left:63.0%;top:50.0%;color:#8A4B00">$q$</span></div>
<p style="margin:.3em 0 0;text-align:center">$q=p+k$</p>
</div>
</div>
<p class="schema-cap">Les petites flèches grises sont les impulsions. Elles vont toujours vers le futur. Celles des traits suivent la charge, et descendent donc pour un antipsion, en rose. L'impulsion $q$ du phion se lit à un vertex&nbsp;: ce qui arrive est égal à ce qui repart.</p>
</div>

<div class="bloc bloc-def">
<div class="bloc-titre">Variables de Mandelstam</div>

<p>$$t = (p'-p)^2,\qquad u = (p'-k)^2,\qquad s = (p+k)^2$$</p>

$t$ et $u$ mesurent l'impulsion transférée, $s$ le carré de l'énergie totale disponible. Pour quatre particules de masse $m$, $s+t+u=4m^2$.

</div>

<div class="bloc bloc-prop">
<div class="bloc-titre">Qui s'ajoute à qui</div>

- psion + psion&nbsp;: $t+u$&nbsp;;
- psion + antipsion&nbsp;: $t+s$.

</div>

Dans le canal $s$, quelque chose de spectaculaire se produit quand l'énergie de la collision atteint tout juste la masse $\mu$ du phion&nbsp;: le dénominateur s'annule, et l'amplitude s'emballe. C'est une **résonance**. En balayant l'énergie d'un accélérateur et en guettant le pic, on découvre une particule et on lit sa masse. Le $Z$ fut pesé ainsi, à un quarante-millième près.

### De l'amplitude au nombre mesuré

#### L'amplitude utile

Toutes nos amplitudes traînent un $(2\pi)^4\delta^{(4)}$, et $\hat{S}$ contient un terme «&nbsp;rien ne se passe&nbsp;». Mettons-les de côté.

<div class="bloc bloc-def">
<div class="bloc-titre">Amplitude invariante</div>

<p>$$\langle f\vert \,\hat{S}-1\,\vert i\rangle = {\mathrm{i}}{\mathcal{M}}\;(2\pi)^4\,\delta^{(4)}\Big(\sum p_{\mathrm{f}}-\sum p_{\mathrm{i}}\Big)$$</p>

${\mathrm{i}}{\mathcal{M}}$ est la somme des diagrammes **connexes** et **amputés**.

</div>

«&nbsp;Amputés&nbsp;»&nbsp;: on coupe les huîtres qui poussent sur les lignes externes. Elles ne disent rien de la collision, seulement de ce qu'est une particule bien habillée. La [partie&nbsp;12](../tqc11/) s'en occupe.

#### La section efficace

Lancez des grains de sable sur une cible cachée derrière un rideau. En comptant les rebonds, vous en déduisez la surface de la cible. En physique des particules, la «&nbsp;surface&nbsp;» est celle qu'il **faudrait** à une cible opaque pour dévier autant de projectiles.

<div class="bloc bloc-def">
<div class="bloc-titre">Section efficace</div>

<p>$$\text{évènements par seconde} = \sigma\times\text{luminosité}$$</p>

$\dfrac{{\mathrm{d}}\sigma}{{\mathrm{d}}\Omega}$ est la part envoyée dans chaque direction.

</div>

<div class="schema">
<div class="sch-wrap">
<div class="sch-fig" style="--w:340px">
<div style="position:relative"><svg viewBox="0 0 340 230" role="img" aria-label="Un faisceau arrive sur une cible. Un détecteur, placé dans la direction thêta, ne couvre qu’une petite partie des directions de sortie." style="display:block;width:100%;height:auto"><radialGradient id="de-c" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#8FD3CC"/><stop offset=".55" stop-color="#006C65"/><stop offset="1" stop-color="#006C65"/></radialGradient><polyline points="115.5,99.2 96.8,52.8" fill="none" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><polyline points="144.1,97.7 157.9,49.6" fill="none" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><polyline points="146.1,147.5 215.0,184.1" fill="none" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><polyline points="139.5,154.1 176.1,223.0" fill="none" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><polyline points="128.7,155.7 112.5,231.9" fill="none" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><polygon points="132.0,140.0 264.8,70.3 246.4,43.0" fill="#475569" fill-opacity=".18"/><polyline points="270.3,72.2 246.7,37.2" fill="none" stroke="#475569" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><polyline points="132.0,140.0 330.0,140.0" fill="none" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="5 5"/><polyline points="132.0,140.0 242.9,65.2" fill="none" stroke="#475569" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><polygon points="246.4,62.8 240.1,72.3 235.3,65.1" fill="#475569"/><polyline points="14.0,118.0 91.8,118.0" fill="none" stroke="#004D80" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><polygon points="96.0,118.0 85.5,122.3 85.5,113.7" fill="#004D80"/><polyline points="14.0,140.0 103.8,140.0" fill="none" stroke="#004D80" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><polygon points="108.0,140.0 97.5,144.3 97.5,135.7" fill="#004D80"/><polyline points="14.0,162.0 91.8,162.0" fill="none" stroke="#004D80" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><polygon points="96.0,162.0 85.5,166.3 85.5,157.7" fill="#004D80"/><path d="M190.0 140A58 58 0 0 0 180.1 107.6" fill="none" stroke="#475569" stroke-width="1.6"/><circle cx="132.0" cy="140.0" r="9" fill="url(#de-c)"/></svg><span class="sch-l s" style="left:4.1%;top:41.7%;color:#004D80">faisceau</span><span class="sch-l s" style="left:4.1%;top:80.0%;color:#004D80">luminosité $L$</span><span class="sch-l" style="left:39.4%;top:49.1%;color:#006C65">cible</span><span class="sch-l" style="left:60.6%;top:53.0%;color:#475569">$\theta$</span><span class="sch-l" style="left:73.5%;top:7.8%;color:#475569">détecteur, qui couvre $\mathrm{d}\Omega$</span><span class="sch-l e" style="left:97.6%;top:68.7%;color:#475569">tout droit</span></div>
</div>
</div>
<p class="schema-cap">Le détecteur ne compte que ce qui part vers lui&nbsp;: $\frac{\mathrm{d}\sigma}{\mathrm{d}\Omega}\,\mathrm{d}\Omega\times L$ clics par seconde. En l'installant tour à tour dans toutes les directions, on retrouve le total, $\sigma\times L$.</p>
</div>

L'unité est le **barn**, $10^{-28}$&nbsp;m², la surface d'un gros noyau. (Des physiciens du projet Manhattan trouvaient cette cible «&nbsp;aussi grosse qu'une grange&nbsp;», *barn* en anglais.)

Le passage de ${\mathcal{M}}$ à $\sigma$ est une comptabilité&nbsp;: on multiplie la probabilité $|{\mathcal{M}}|^2$ par le nombre d'états finals possibles, et l'on divise par le flux incident. Pour deux particules de même masse, dans le référentiel du centre de masse&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">Section efficace différentielle</div>

<p>$$\frac{{\mathrm{d}}\sigma}{{\mathrm{d}}\Omega} = \frac{|{\mathcal{M}}|^2}{64\pi^2\,E_{\mathrm{CM}}^2}$$</p>

</div>

<div class="dyn-fig">
<div class="fig-titre">Du dessin au détecteur</div>
<div class="tq-diffusion"></div>
<p class="dyn-cap">La répartition des angles de sortie, calculée à partir des canaux choisis. Un messager léger ($\mu$ petit) dévie surtout vers l'avant&nbsp;; un messager lourd diffuse dans toutes les directions, comme $\phi^4$. Avec deux psions identiques, la figure devient symétrique. Avec un psion et un antipsion, donnez au phion une masse supérieure à $2m$ et cherchez l'énergie de la résonance.</p>
</div>

#### Born redonne Yukawa

Dernière étape, et la plus satisfaisante. Prenons deux psions discernables et lents. Seul le canal $t$ contribue. À basse vitesse, on échange de l'impulsion mais presque pas d'énergie, donc $t\approx-|\boldsymbol{q}|^2$, et

<p>$${\mathrm{i}}{\mathcal{M}} = \frac{{\mathrm{i}} g^2}{|\boldsymbol{q}|^2+\mu^2}$$</p>

Or la mécanique quantique ordinaire a sa propre réponse à la même question. Une onde plane qui rencontre un potentiel faible $V(\boldsymbol{r})$ repart avec l'amplitude

<p>$$-{\mathrm{i}}\,\tilde V(\boldsymbol{q}) = -{\mathrm{i}}\int{\mathrm{d}}^3r\;{\mathrm{e}}^{-{\mathrm{i}}\boldsymbol{q}\cdot\boldsymbol{r}}\,V(\boldsymbol{r})$$</p>

C'est l'**approximation de Born**&nbsp;: la figure de diffusion est la transformée de Fourier de l'obstacle, exactement comme en optique. Les deux descriptions parlent du même phénomène, elles doivent s'accorder&nbsp;:

<p>$$\tilde V(\boldsymbol{q}) = -\frac{g^2}{|\boldsymbol{q}|^2+\mu^2}$$</p>

Nous avons déjà calculé la transformée inverse à la [partie&nbsp;6](../tqc6/)&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">La force retrouvée</div>

<p>$$V(r) = -\frac{g^2}{4\pi}\,\frac{{\mathrm{e}}^{-\mu r}}{r}$$</p>

</div>

La force de Yukawa, avec son signe et sa portée. La première fois, nous l'avions obtenue en posant des billes sur un matelas. Cette fois, elle sort d'un diagramme de Feynman. **Ce que nous appelons une force est l'ombre, à basse vitesse, d'un échange de quanta.**

(Une précision de comptable&nbsp;: les états relativistes portent des facteurs $\sqrt{2m}$ que la mécanique quantique ordinaire ignore. Ils se rangent dans la définition de $g$. La forme du potentiel et son signe n'en dépendent pas.)

## À retenir

1. On ne mesure que l'avant et l'après&nbsp;: c'est la matrice $S$.
2. Dyson&nbsp;: $\hat{S}=T\exp(-{\mathrm{i}}\int\hat{{\mathcal{H}}}\_I)$, une somme sur le nombre de collisions.
3. Wick&nbsp;: chaque terme est une somme sur les façons de relier les champs deux à deux par des propagateurs.
4. Un diagramme de Feynman est un de ces câblages. Ses règles se lisent sur le lagrangien.
5. La section efficace est proportionnelle à $|{\mathcal{M}}|^2$, où ${\mathrm{i}}{\mathcal{M}}$ est la somme des diagrammes connexes et amputés.
6. À basse vitesse, l'échange d'un quantum de masse $\mu$ est le potentiel de Yukawa, de portée $1/\mu$.

<div class="encadre pieges">
<div class="encadre-titre">Pièges</div>

- Un diagramme n'est pas une photographie. C'est un terme d'une somme, et seule la somme a un sens physique.
- ${\mathcal{H}}\_I=-{\mathcal{L}}\_I$&nbsp;: le signe change en passant du lagrangien au vertex.
- Les flèches suivent la charge, pas l'impulsion. Un antipsion va dans le sens opposé à sa flèche.
- Les lignes externes ne portent pas de propagateur.
- On additionne les amplitudes **avant** d'élever au carré.
- Oublier un facteur de symétrie ne se voit pas sur un diagramme seul, mais fausse toute somme.

</div>

**Et maintenant&nbsp;?** Notre machine fonctionne, et elle repose sur des opérateurs qui créent et détruisent. Feynman n'en utilisait pas&nbsp;: il additionnait des histoires. La [partie&nbsp;8](../tqc8/) commence ce second chemin avec une idée venue de la physique statistique, un objet unique dont on tire toutes les réponses en le chatouillant.

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../tqc6/">‹ Partie 6</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../tqc8/">Partie 8 ›</a>
</nav>

<script src="/js/legendes.js"></script>
<script src="/js/dynsys.js"></script>
<script src="/js/tqc/commun.js"></script>
<script src="/js/tqc/tqc7.js"></script>
