+++
title = "TQC-6 : propagateurs et forces"
date = 2021-03-06T14:20:50+01:00
weight = 7
hidden = true
csscommun = ["maths.css", "dyn.css", "tqc.css"]
+++

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../tqc5/">‹ Partie 5</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../tqc7/">Partie 7 ›</a>
</nav>

# Frapper ici, écouter là

<p class="tqc-source">Partie 6 des notes de lecture de <i>Quantum Field Theory for the Gifted Amateur</i>, de Thomas Lancaster et Stephen Blundell.</p>

Dans une salle de concert vide, claquez des mains une seule fois et enregistrez ce que vous entendez au dixième rang. Cet unique «&nbsp;clac&nbsp;», avec son écho, contient tout. Il permet de calculer à l'avance comment sonnera, depuis ce fauteuil, n'importe quelle symphonie&nbsp;: une symphonie n'est qu'une suite de clacs plus ou moins forts, et les échos s'additionnent.

Ce chapitre applique cette idée à l'espace-temps. On frappe le vide en un point $y$, et l'on écoute en un point $x$. La réponse s'appelle le **propagateur**. Il contient la masse des particules, le sens du temps, la raison d'être des antiparticules, et la loi des forces.

Le chemin&nbsp;:

1. la **fonction de Green**, ou l'art de tout déduire d'un seul coup&nbsp;;
2. en mécanique quantique, le propagateur&nbsp;: ses **pôles** sont les énergies du système, et un minuscule ${\mathrm{i}}\varepsilon$ y cache la flèche du temps&nbsp;;
3. pour un champ, une crise de **causalité**, résolue par les antiparticules&nbsp;;
4. la récompense&nbsp;: le **potentiel de Yukawa**, c'est-à-dire ce qu'est une force.

## Fonction de Green et propagateur

### Un coup, puis tous les autres

Tendez une corde à linge entre deux poteaux, et accrochez-y un seul petit poids, à l'endroit $x\'$. Quelle forme prend-elle&nbsp;? Partout ailleurs qu'en $x\'$, rien ne la tire vers le bas&nbsp;: elle est donc droite. Deux segments, une pointe sous le poids, c'est une tente à l'envers. Sa profondeur se règle toute seule&nbsp;: la corde se creuse jusqu'à ce que ses deux brins, en tirant de biais, portent juste le poids. Un poids deux fois plus lourd creuse deux fois plus.

Accrochez un second poids ailleurs. Inutile de tout recommencer&nbsp;: en chaque point, la corde descend de la somme des deux tentes. Et pour toute une lessive, d'une somme de tentes.

<div class="dyn-fig">
<div class="fig-titre">Une lessive de tentes</div>
<div class="tq-tentes"></div>
<p class="dyn-cap">En ocre, la tente que ferait chaque poids s'il était seul. En bleu, la corde&nbsp;: la somme des tentes. Faites glisser les poids. Augmentez ensuite leur nombre, à poids total constant&nbsp;: une somme de lignes brisées devient une courbe lisse, la parabole des câbles de pont suspendu.</p>
</div>

La tente d'un poids **unité** accroché en $x\'$ est la fonction de Green de la corde. On la note $G(x,x\')$. Elle a deux arguments parce qu'elle relie deux endroits&nbsp;: $x\'$, où l'on agit, et $x$, où l'on regarde. Elle répond à une seule question&nbsp;: **si je pousse d'une unité là-bas, de combien cela bouge-t-il ici&nbsp;?**

<details class="encadre calcul">
<summary class="encadre-titre">La tente, calculée</summary>

La corde a une longueur 1 et une tension $T$. Sous le poids unité, elle descend de $h$. Le brin de gauche a la pente $h/x\'$, celui de droite $h/(1-x\')$. Pour de petites pentes, chaque brin tire vers le haut avec la force $T\times$ pente, et les deux ensemble portent le poids&nbsp;:

<p>$$T\,\frac{h}{x'}+T\,\frac{h}{1-x'} = 1$$</p>

La somme des deux fractions vaut $h/x\'(1-x\')$, d'où la profondeur ${h=x\'(1-x\')/T}$. Il reste à tracer les deux segments&nbsp;:

<p>$$G(x,x') = \frac1T\begin{cases} x\,(1-x') & \text{si } x\le x'\\ x'\,(1-x) & \text{si } x\ge x'\end{cases}$$</p>

Échangez $x$ et $x\'$&nbsp;: la formule ne change pas. Un poids accroché au quart de la corde fait descendre le milieu exactement autant que le même poids, accroché au milieu, fait descendre le quart. Frapper ici et écouter là, ou l'inverse, c'est pareil.

</details>

Rien de tout cela n'est propre aux cordes. Il suffit que les effets s'ajoutent, c'est-à-dire que l'équation soit **linéaire**. Écrivons-la $\hat{L}\\,\phi=f$. La source $f$ est ce que l'on impose (les poids), la réponse $\phi$ est ce que l'on obtient (le creux). L'opérateur $\hat{L}$ remonte de l'une à l'autre&nbsp;: il dit quels poids il faut pour obtenir une forme donnée. Pour la corde, $\hat{L}=-T\\,{\mathrm{d}}^2/{\mathrm{d}} x^2$, car c'est en se courbant qu'elle porte. Le coup unité, tout entier concentré en $x\'$, s'écrit $\delta(x-x\')$.

<div class="bloc bloc-def">
<div class="bloc-titre">Fonction de Green</div>

C'est la réponse à un coup unité donné en $x\'$&nbsp;:

<p>$$\hat{L}\;G(x,x') = \delta(x-x')$$</p>

</div>

Une source quelconque est une rangée de coups. Le petit morceau situé en $x\'$ donne un coup de force $f(x\')\\,{\mathrm{d}} x\'$, qui produit en $x$ la réponse $G(x,x\')$ multipliée par cette force. On additionne&nbsp;:

<p>$$\phi(x) = \int \underbrace{G(x,x')}_{\small\text{effet d'un coup unité}}\;\;\underbrace{f(x')\,{\mathrm{d}} x'}_{\small\text{force du coup}}$$</p>

Il y a une seconde façon de voir $G$, et c'est elle qui explique son importance. Découpez la corde en cent points. La source et la réponse deviennent deux colonnes de cent nombres, et $\hat{L}$ un tableau, une matrice. Résoudre ${L\phi=f}$, c'est alors calculer ${\phi=L^{-1}f}$. Or la colonne $j$ de $L^{-1}$ est justement la réponse à un poids unité posé au point $j$, et à rien d'autre. C'est une tente&nbsp;! Le tableau de toutes les tentes, $G\_{ij}$, **est** la matrice inverse, et l'équation $\hat{L}G=\delta$ n'est rien d'autre que $LL^{-1}=1$.

<div class="bloc bloc-prop">
<div class="bloc-titre">L'inverse d'un opérateur</div>

La fonction de Green est l'inverse de $\hat{L}$. La connaître, c'est avoir résolu l'équation une fois pour toutes, pour toutes les sources à la fois.

</div>

Voilà pourquoi on la retrouve dans toute la physique. La page de mathématiques sur les [fonctions de Green](../../../../maths/algebre/green/) en donne une collection, du plongeoir au tonnerre, avec des exercices. Ici, nous la retrouverons sous ce visage d'inverse dans la [partie&nbsp;9](../tqc9/#larsenal-gaussien).

Encore un mot sur les poteaux&nbsp;: si on les déplace, la tente change. L'équation ne suffit donc pas à fixer $G$, il faut aussi dire ce qui se passe aux bords. Quand les bords sont très loin et que le milieu est le même partout, tout se simplifie&nbsp;: déplacer la source déplace la réponse d'autant, et $G$ ne dépend plus que de l'écart $x-x\'$.

<details class="encadre calcul">
<summary class="encadre-titre">Le produit de convolution</summary>

Dans ce cas, la formule de tout à l'heure devient

<p>$$\phi(x) = \int G(x-x')\,f(x')\,{\mathrm{d}} x'$$</p>

C'est le **produit de convolution** de $G$ et de $f$, que l'on note $\phi=G\*f$&nbsp;: en chaque point $x\'$, posez une copie de $G$, dilatée en hauteur par la valeur $f(x\')$, puis additionnez toutes les copies. C'est la symphonie du début, où chaque note traîne derrière elle une copie de l'écho de la salle. Un coup unité ne pose qu'une seule copie&nbsp;: $G\*\delta=G$.

Pour voir cette opération à l'œuvre, avec des comprimés, des photos floues et des balançoires, faites un détour par la page de mathématiques sur la [convolution](../../../../maths/algebre/green/#convolution).

</details>

Jusqu'ici, la corde avait eu le temps de s'immobiliser. Frappons-la plutôt, et regardons la réponse voyager. Chaque argument de $G$ désigne désormais un lieu **et** un instant&nbsp;: un coup donné là-bas, à ce moment-là, quel effet a-t-il ici et maintenant&nbsp;?

<div class="dyn-fig">
<div class="fig-titre">La réponse à un coup, et à tous les autres</div>
<div class="tq-green"></div>
<p class="dyn-cap">Une corde attachée au sol (l'équation de Klein-Gordon). Touchez-la pour la frapper en un point&nbsp;: la forme qui s'en va est la fonction de Green. Frappez ailleurs&nbsp;: les réponses s'ajoutent sans se gêner. Si vous donnez beaucoup de coups, l'échelle se resserre&nbsp;: le trait gris rappelle la hauteur d'un seul. Avec «&nbsp;main qui tremble&nbsp;», la vue s'élargit. La source est alors une suite de petits coups, et l'onde est leur somme. À chaque changement de masse, tout repart du repos. Les repères ocre avancent à la vitesse de la lumière, et la zone bleue s'étend avec le front de l'onde.</p>
</div>

Jouez maintenant avec la masse. Frappée une fois, la corde massive garde un sillage derrière le front&nbsp;: chaque morceau, rappelé vers le sol, continue d'osciller après le passage du choc.

Passez ensuite à la main qui tremble, toujours au même rythme $\omega=1$, et comparez les départs. Sans masse, le front avance aussi vite que la lumière (il part juste un peu après, le temps que la main prenne son élan). À $m=0{,}6$, il se laisse distancer. À $m=0{,}9$, il avance deux fois moins vite que la lumière. À $m=1$, il est à l'arrêt&nbsp;: la main pousse en cadence une corde qui ne se vide pas, et l'amplitude monte beaucoup (l'échelle se resserre, et seul un léger frottement la limite). À $m=1{,}5$, plus rien ne part&nbsp;: la corde remue sous la main, et le reste ne bouge pas.

Pourquoi&nbsp;? Une onde de pulsation $\omega$ et de nombre d'onde $k$ doit vérifier $\omega^2=k^2+m^2$. La main impose $\omega$, la masse prend sa part, et $k$ se contente du reste. Or le front avance à la vitesse ${\mathrm{d}}\omega/{\mathrm{d}} k=k/\omega$, c'est-à-dire

<p>$$v = \frac{k}{\omega} = \sqrt{1-\frac{m^2}{\omega^2}}$$</p>

Cette formule est une vieille connaissance. Avec $E=\hbar\omega$ et $p=\hbar k$, c'est $v=p/E$, la vitesse d'une particule relativiste de masse $m$ et d'énergie $E$. Tout ce que l'on vient de voir s'y lit&nbsp;: à énergie fixée, une particule plus lourde va moins vite. Quand toute l'énergie passe dans la masse, elle est au repos. Et si l'énergie est plus petite que la masse, $k^2$ serait négatif&nbsp;: il n'y a pas de quoi fabriquer la particule, donc rien ne part. **La corde connaît déjà $E=mc^2$.**

Un détail vous a peut-être intrigué&nbsp;: à $m=0{,}6$, les crêtes avancent plus vite que le front, et même plus vite que la lumière, à la vitesse $\omega/k$. Suivez-en une&nbsp;: elle naît sous la main, rattrape le front, et s'y éteint. Elle ne dépasse jamais l'onde qui la porte, et ne peut prévenir personne en avance. Seul le front apporte du nouveau, et lui reste derrière la lumière.

Gardez aussi cette dernière image, celle d'un champ massif qui reste blotti contre sa source. C'est elle qui donnera [plus loin](#yukawa-les-forces-comme-échange-de-particules) une force à courte portée.

### Où se cache $G$ dans la loi de Coulomb

Vous utilisez une fonction de Green depuis le lycée. Une charge $q$ placée en $\boldsymbol{r}\'$ crée en $\boldsymbol{r}$ un potentiel que l'on écrit d'ordinaire d'un seul bloc, $V=q/4\pi\epsilon\_0\vert\boldsymbol{r}-\boldsymbol{r}\'\vert$. Séparons ce qui parle de la charge de ce qui parle du trajet&nbsp;:

<p>$$V(\boldsymbol{r}) = \underbrace{\frac{1}{4\pi\,\vert\boldsymbol{r}-\boldsymbol{r}'\vert}}_{\small G(\boldsymbol{r},\,\boldsymbol{r}')}\;\times\underbrace{\frac{q}{\epsilon_0}}_{\small\text{source}}$$</p>

Le second facteur ne sait pas où vous êtes. Le premier ne sait pas combien vaut la charge&nbsp;: il dit seulement à quel point une source unité, placée là-bas, se fait sentir ici. C'est lui, $G$. Avec plusieurs charges, on prend la même fonction $G$ pour chaque trajet, on multiplie par la charge qui est au bout, et l'on additionne.

<div class="dyn-fig">
<div class="fig-titre">Un trajet, une charge</div>
<div class="tq-coulomb"></div>
<p class="dyn-cap">Chaque trait porte la valeur de $G$ pour son trajet&nbsp;: plus il est court, plus $G$ est grand. Les barres montrent les produits $qG$, puis leur somme, le potentiel en $M$. Changez la charge $q_1$&nbsp;: aucun $G$ ne bouge. Faites glisser $M$&nbsp;: tous les $G$ changent, et aucune charge. (Ici, $G$ est compté en unités de $1/4\pi$, et $\epsilon_0=1$.)</p>
</div>

Si la charge est étalée, le petit volume situé en $\boldsymbol{r}\'$ contient la charge $\rho(\boldsymbol{r}\')\\,{\mathrm{d}}^3r\'$, et la somme devient une intégrale.

<div class="bloc bloc-ex">
<div class="bloc-titre">Coulomb, version Green</div>

<p>$$V(\boldsymbol{r}) = \int \underbrace{\frac{1}{4\pi\,\vert\boldsymbol{r}-\boldsymbol{r}'\vert}}_{\small G(\boldsymbol{r},\,\boldsymbol{r}')}\;\underbrace{\frac{\rho(\boldsymbol{r}')}{\epsilon_0}}_{\small f(\boldsymbol{r}')}\;{\mathrm{d}}^3r'$$</p>

C'est mot pour mot $\phi=\int Gf$, pour l'équation de l'électrostatique $-\boldsymbol{\nabla}^2V=\rho/\epsilon\_0$.

</div>

Reste à comprendre d'où sort ce $1/4\pi r$. On cherche la réponse à un coup unité, donc la solution de $-\boldsymbol{\nabla}^2G=\delta(\boldsymbol{r})$. Cette équation raconte un écoulement. Voyez $G$ comme un relief, et imaginez de l'eau qui le dévale d'autant plus vite que la pente est raide. Le gradient pointe vers le haut de la pente&nbsp;; le courant, qui descend, est donc $\boldsymbol{g}=-\boldsymbol{\nabla}G$ (le champ électrique descend de même le potentiel, $\boldsymbol{E}=-\boldsymbol{\nabla}V$). La divergence de $\boldsymbol{g}$ compte l'eau qui apparaît en chaque point, et c'est justement $-\boldsymbol{\nabla}^2G$. Notre équation s'écrit donc

<p>$$\boldsymbol{\nabla}\cdot\boldsymbol{g} = \delta(\boldsymbol{r})$$</p>

Elle dit qu'il n'apparaît d'eau nulle part, sauf au point frappé. Il y a là un robinet, qui débite un litre par seconde&nbsp;: «&nbsp;un&nbsp;», parce que le coup est unité.

Suivons cette eau. Elle ne se perd pas en route&nbsp;: à travers n'importe quelle sphère centrée sur le robinet, il passe un litre par seconde. Elle n'a pas de direction préférée&nbsp;: ce litre se répartit également sur toute la sphère, de surface $4\pi r^2$. Chaque unité de surface en reçoit donc $1/4\pi r^2$. Voilà le courant $g$, c'est-à-dire la pente de $G$. Pour connaître la hauteur à la distance $r$, il suffit d'additionner toutes les descentes, de $r$ jusqu'à l'infini, où le relief est à zéro&nbsp;:

<p>$$G(r) = \int_r^\infty \frac{{\mathrm{d}} s}{4\pi s^2} = \frac{1}{4\pi r}$$</p>

Le $4\pi$ de Coulomb est la surface d'une sphère, et son $1/r$ vient d'un litre d'eau qui s'étale.

Comparez maintenant avec la corde. Son opérateur était $-{\mathrm{d}}^2/{\mathrm{d}} x^2$, à la tension près&nbsp;; celui-ci est $-\boldsymbol{\nabla}^2$. C'est le même, en trois dimensions au lieu d'une&nbsp;! Sur une ligne, l'eau du robinet n'a pas la place de s'étaler&nbsp;: le courant reste le même tout du long, la pente aussi, et cela donne les pans droits de la tente. Dans l'espace, elle se dilue sur des sphères de plus en plus grandes, et cela donne $1/r$. **La tente et le potentiel de Coulomb sont la même réponse au même coup, dans deux espaces différents.**

<div class="encadre anecdote">
<div class="encadre-titre">Le meunier de Nottingham</div>

George Green n'est allé à l'école qu'un an environ. Il travaille au moulin à vent de son père, près de Nottingham, et apprend les mathématiques presque seul. En 1828, il publie par souscription un *Essai* sur l'électricité et le magnétisme. Il y invente le mot «&nbsp;potentiel&nbsp;»&nbsp;: la somme des masses, chacune divisée par sa distance. C'est exactement ce que fait la figure ci-dessus. Cinquante et une personnes ont souscrit, pour la plupart des membres de la bibliothèque de la ville, et presque aucune n'a dû en comprendre un mot. Green meurt en 1841, sans que l'on ait mesuré ce qu'il avait trouvé. Quatre ans plus tard, le jeune William Thomson, futur lord Kelvin, met enfin la main sur l'*Essai*, le montre à Liouville et à Sturm à Paris, et le fait réimprimer.

</div>

### Passer aux ondes&nbsp;: diviser au lieu de résoudre

Comment trouver $G$&nbsp;? Oublions un instant le coup, et prenons pour source une onde, ${\mathrm{e}}^{{\mathrm{i}} kx}$. Elle a une propriété merveilleuse&nbsp;: la dériver, c'est la multiplier par un nombre, ${\mathrm{i}} k$. Si les coefficients de $\hat{L}$ sont constants, l'opérateur tout entier ne fait donc que la multiplier par un nombre, que l'on note $L(k)$. Pour la corde attachée au sol et immobile, par exemple,

<p>$$\left(-\frac{{\mathrm{d}}^2}{{\mathrm{d}} x^2}+m^2\right){\mathrm{e}}^{{\mathrm{i}} kx} = \underbrace{\left(k^2+m^2\right)}_{\small L(k)}\,{\mathrm{e}}^{{\mathrm{i}} kx}$$</p>

La réponse à une onde est alors immédiate&nbsp;: c'est la même onde, divisée par $L(k)$. Appliquez-lui $\hat{L}$, le facteur se simplifie et vous retrouvez la source.

Revenons au coup. Il suffit de l'écrire comme une somme d'ondes, et c'est possible&nbsp;: ajoutez toutes les ondes, avec le même poids. En $x=0$, elles valent toutes 1 et se renforcent&nbsp;; partout ailleurs, elles sont en désordre et se compensent. Il ne reste qu'un pic. Chaque onde du coup reçoit ensuite sa propre réponse, et l'on additionne, puisque l'équation est linéaire&nbsp;:

<p>$$\begin{aligned}\text{le coup :}\quad \delta(x) &= \int\frac{{\mathrm{d}} k}{2\pi}\;1\cdot{\mathrm{e}}^{{\mathrm{i}} kx}\\[4pt] \text{la réponse :}\quad G(x) &= \int\frac{{\mathrm{d}} k}{2\pi}\;\frac{1}{L(k)}\,{\mathrm{e}}^{{\mathrm{i}} kx}\end{aligned}$$</p>

Dans le coup, chaque onde avait le poids 1. Dans la réponse, l'onde $k$ a le poids $1/L(k)$. Ce poids, que l'on note $G(k)$, contient autant d'information que $G(x)$.

<div class="bloc bloc-theo">
<div class="bloc-titre">En espace de Fourier</div>

<p>$$G(k) = \frac1{L(k)}$$</p>

</div>

<details class="encadre calcul">
<summary class="encadre-titre">La même chose, dans la langue de Fourier</summary>

Le poids de l'onde $k$ dans une fonction $f$ s'appelle sa **transformée de Fourier**, $f(k)=\int f(x)\\,{\mathrm{e}}^{-{\mathrm{i}} kx}\\,{\mathrm{d}} x$. Trois règles suffisent.

*Dériver devient multiplier par ${\mathrm{i}} k$.* C'est la propriété merveilleuse. L'opérateur $\hat{L}$ devient donc le nombre $L(k)$.

*La transformée d'un Dirac vaut 1.* Le pic ne retient que la valeur de l'onde en ${x=0}$&nbsp;:

<p>$$\int \delta(x)\,{\mathrm{e}}^{-{\mathrm{i}} kx}\,{\mathrm{d}} x = {\mathrm{e}}^{0} = 1$$</p>

L'équation $\hat{L}G=\delta$ devient ainsi ${L(k)\\,G(k)=1}$.

*La transformée d'un produit de convolution est le produit des transformées.* Il suffit de couper l'onde en deux, ${\mathrm{e}}^{-{\mathrm{i}} kx}={\mathrm{e}}^{-{\mathrm{i}} k(x-x\')}\\,{\mathrm{e}}^{-{\mathrm{i}} kx\'}$, et de donner à chaque fonction sa part&nbsp;:

<p>$$\begin{aligned}(G*f)(k) &= \iint G(x-x')\,f(x')\,{\mathrm{e}}^{-{\mathrm{i}} kx}\,{\mathrm{d}} x\,{\mathrm{d}} x'\\ &=\! \underbrace{\int G(y)\,{\mathrm{e}}^{-{\mathrm{i}} ky}\,{\mathrm{d}} y}_{\small G(k)}\underbrace{\int\! f(x')\,{\mathrm{e}}^{-{\mathrm{i}} kx'}\,{\mathrm{d}} x'}_{\small f(k)}\end{aligned}$$</p>

avec $y=x-x\'$. La réponse à une source quelconque, $\phi=G*f$, s'écrit donc

<p>$$\phi(k) = G(k)\,f(k) = \frac{f(k)}{L(k)}$$</p>

D'un côté, une somme de copies décalées. De l'autre, une simple division, onde par onde. C'est le [théorème de convolution](../../../../maths/algebre/fft/#fourier-convolution-et-filtrage), celui qui sert aussi à filtrer les sons.

</details>

Résoudre une équation différentielle est devenu diviser. Reste une question d'enfant&nbsp;: que se passe-t-il si $L(k)=0$&nbsp;? Cela veut dire que l'onde ${\mathrm{e}}^{{\mathrm{i}} kx}$ vérifie l'équation **sans source**&nbsp;: c'est un mode propre, une note que le système joue tout seul. Pousser un système sur sa propre note le fait répondre infiniment fort.

<div class="bloc bloc-prop">
<div class="bloc-titre">Les pôles sont les notes</div>

Les pôles de la fonction de Green sont les modes propres du système.

</div>

Voilà pourquoi les physiciens frappent les choses&nbsp;: pour en connaître les notes, il suffit de regarder où la réponse s'emballe.

### Le propagateur quantique

Une particule est en $x\'$ à l'instant $t\'$. Quelle est l'amplitude de la trouver en $x$ à l'instant $t$&nbsp;?

<div class="bloc bloc-def">
<div class="bloc-titre">Propagateur retardé</div>

<p>$$G^+(x,t;x',t') = -{\mathrm{i}}\,\theta(t-t')\,\langle x\vert {\mathrm{e}}^{-{\mathrm{i}}\hat{H}(t-t')}\vert x'\rangle$$</p>

</div>

Cette définition n'est que la question, mise en formule. L'état $\vert x\'\rangle$ est une particule placée en $x\'$. L'opérateur ${\mathrm{e}}^{-{\mathrm{i}}\hat{H}(t-t\')}$ la laisse évoluer pendant la durée écoulée, et $\langle x\vert$ demande l'amplitude de la trouver en $x$. La fonction $\theta$ vaut 0 avant $t\'$ et 1 après&nbsp;: rien ne sort avant d'être entré. Quant au $-{\mathrm{i}}$, il va se justifier tout seul.

Est-ce bien une fonction de Green&nbsp;? Il faudrait pour cela que $G^+$ soit la réponse à un coup unité. Cherchons donc l'équation qu'il vérifie. Notons $K$ l'amplitude seule, sans $\theta$ ni $-{\mathrm{i}}$. Si l'on fixe le départ et que l'on fait varier $x$ et $t$, $K(x,t)$ est tout simplement une fonction d'onde&nbsp;: celle d'une particule qui, à l'instant $t\'$, était concentrée en $x\'$. Elle obéit à l'équation de Schrödinger, comme toutes les autres, et l'on connaît son point de départ&nbsp;:

<p>$${\mathrm{i}}\,\partial_t K = \hat{H}K \qquad\quad K(x,t') = \langle x\vert x'\rangle = \delta(x-x')$$</p>

Après $t\'$, l'opérateur ${\mathrm{i}}\\,\partial\_t-\hat{H}$ appliqué à $G^+$ donne donc zéro. Avant $t\'$ aussi, puisque $G^+$ y est nul. Tout se joue à l'instant $t\'$, où $G^+$ passe d'un coup de rien à un pic en $x\'$.

Quelle est la dérivée d'une marche&nbsp;? Versez d'un coup un litre d'eau dans une bassine. Le niveau fait une marche. Le débit, qui est la dérivée du niveau, est nul tout le temps, sauf pendant un instant très bref où il est énorme, et au total il est passé un litre. C'est un pic d'aire 1&nbsp;: la dérivée de $\theta(t-t\')$ est $\delta(t-t\')$.

Il ne reste qu'à dériver le produit ${G^+=-{\mathrm{i}}\\,\theta K}$, en notant que ${\mathrm{i}}\times(-{\mathrm{i}})=1$&nbsp;:

<p>$$\begin{aligned}{\mathrm{i}}\,\partial_t G^+ &= \delta(t-t')\,K + \theta\,\partial_t K\\ &= \delta(t-t')\,\delta(x-x') + \hat{H}G^+\end{aligned}$$</p>

Dans le premier terme, le pic ne retient que la valeur de $K$ à l'instant $t\'$, c'est-à-dire ${\delta(x-x\')}$. Dans le second, l'équation de Schrödinger remplace $\partial\_t K$ par $-{\mathrm{i}}\hat{H}K$, et l'on reconnaît $\hat{H}G^+$. Faisons-le passer à gauche&nbsp;:

<p>$$\left({\mathrm{i}}\,\partial_t-\hat{H}\right)G^+ = \delta(t-t')\,\delta(x-x')$$</p>

À droite, voilà le coup unité&nbsp;: à l'instant $t\'$, on dépose une particule en $x\'$. Le reste du temps, on ne touche à rien, et l'onde suit Schrödinger. Le $-{\mathrm{i}}$ de la définition ne servait qu'à cela&nbsp;: compenser le ${\mathrm{i}}$ de l'équation, pour que le coup vaille exactement 1.

Le propagateur est donc **la fonction de Green de l'équation de Schrödinger**. Il connaît toute la dynamique&nbsp;: si l'on sait où va chaque point, on sait où va n'importe quelle fonction d'onde.

Pour aller de $x\'$ à $x$, la particule passe forcément quelque part à mi-parcours. Où&nbsp;? On additionne toutes les possibilités&nbsp;:

<p>$$G^+(x,x') = {\mathrm{i}}\int{\mathrm{d}} x''\,G^+(x,x'')\,G^+(x'',x')$$</p>

On retrouve les deux règles de la [partie&nbsp;0](../tqc0/). Des étapes **successives**&nbsp;: on multiplie. Des chemins **indiscernables**&nbsp;: on additionne. C'est aussi le principe de Huygens, où chaque point atteint devient une nouvelle source.

### Représentation spectrale

Le propagateur dit tout de l'évolution, mais l'exponentielle ${\mathrm{e}}^{-{\mathrm{i}}\hat{H}\tau}$, avec $\tau=t-t\'$, reste bien abstraite. Il existe pourtant des états sur lesquels elle est toute simple&nbsp;: ceux dont l'énergie est bien définie, $\hat{H}\vert n\rangle=E\_n\vert n\rangle$. Sur eux, $\hat{H}$ n'est qu'un nombre. Chacun se contente de tourner à son propre rythme, ${\mathrm{e}}^{-{\mathrm{i}}E\_n\tau}$. Ce sont les notes du système.

Pensez à une corde de guitare. La pincer en un point, c'est lancer toutes ses notes à la fois, chacune plus ou moins fort selon l'endroit. Ensuite, chaque note vit sa vie sans s'occuper des autres. Faisons de même avec notre particule. L'état de départ $\vert x\'\rangle$ est un accord, $\sum\_n\vert n\rangle\langle n\vert x\'\rangle$. On fait tourner chaque note, puis on écoute le tout en $x$&nbsp;:

<p>$$\langle x\vert{\mathrm{e}}^{-{\mathrm{i}}\hat{H}\tau}\vert x'\rangle = \sum_n\underbrace{\langle x\vert n\rangle}_{\small \phi_n(x)}\;{\mathrm{e}}^{-{\mathrm{i}} E_n\tau}\;\underbrace{\langle n\vert x'\rangle}_{\small \phi_n^*(x')}$$</p>

Chaque terme se lit de droite à gauche, comme une petite histoire&nbsp;: $\phi\_n^\*(x\')$ dit avec quelle force le départ en $x\'$ lance la note $n$, l'exponentielle la fait tourner pendant la durée $\tau$, et $\phi\_n(x)$ dit avec quelle force on l'entend en $x$. Si la fonction d'onde $\phi\_n$ s'annule en $x\'$, la note reste muette, comme lorsqu'on pince une corde sur l'un de ses nœuds. Avec le $-{\mathrm{i}}\\,\theta$ de la définition&nbsp;:

<p>$$G^+(\tau) = -{\mathrm{i}}\,\theta(\tau)\sum_n\phi_n(x)\,\phi_n^*(x')\,{\mathrm{e}}^{-{\mathrm{i}} E_n\tau}$$</p>

Voilà un son, mélange de toutes les notes. Comment retrouver celles qui le composent&nbsp;? Par une transformée de Fourier. Pour savoir si la note $E$ est présente, on multiplie le signal par ${\mathrm{e}}^{{\mathrm{i}}E\tau}$, qui tourne en sens inverse, et l'on additionne sur toute la durée. Chaque terme devient ${\mathrm{e}}^{{\mathrm{i}}(E-E\_n)\tau}$. Si $E$ diffère de $E\_n$, il continue de tourner&nbsp;: il pointe tantôt d'un côté, tantôt de l'autre, et la somme reste modeste. Si $E=E\_n$, les deux rotations se compensent exactement, et le terme ne bouge plus. Toutes les contributions s'ajoutent alors dans le même sens, sans fin. **La réponse s'emballe quand on tombe juste sur une note.**

Il reste à calculer cette somme, et il y a un petit souci&nbsp;: comme l'oscillation ne s'arrête jamais, l'intégrale de ${\mathrm{e}}^{{\mathrm{i}}(E-E\_n)\tau}$ hésite indéfiniment, sans se fixer sur une valeur. Faisons comme avec une vraie cloche, qui finit par se taire&nbsp;: ajoutons un amortissement minuscule ${\mathrm{e}}^{-\varepsilon\tau}$, que l'on oubliera à la fin. L'exponentielle s'éteint à l'infini, et il ne reste que la borne $\tau=0$&nbsp;:

<p>$$\begin{aligned}\int_0^\infty{\mathrm{e}}^{{\mathrm{i}}(E-E_n)\tau-\varepsilon\tau}\,{\mathrm{d}}\tau &= \frac{-1}{{\mathrm{i}}(E-E_n)-\varepsilon}\\[4pt] &= \frac{{\mathrm{i}}}{E-E_n+{\mathrm{i}}\varepsilon}\end{aligned}$$</p>

Le $-{\mathrm{i}}$ de la définition efface le ${\mathrm{i}}$ du numérateur, et l'on obtient

<div class="bloc bloc-theo">
<div class="bloc-titre">Le propagateur connaît le spectre</div>

<p>$$G^+(E) = \sum_n\frac{\phi_n(x)\,\phi_n^*(x')}{E-E_n+{\mathrm{i}}\varepsilon}$$</p>

</div>

On retrouve la division de tout à l'heure. L'opérateur de l'équation de Schrödinger, ${{\mathrm{i}}\\,\partial\_t-\hat{H}}$, vaut $E-E\_n$ sur la note $n$ quand on l'excite au rythme $E$, et la réponse est son inverse. On résume parfois toute la formule par ${G=1/(E-\hat{H})}$.

Imaginez maintenant que vous tourniez lentement le bouton $E$ en observant la réponse. Elle s'envole à chaque niveau d'énergie&nbsp;: les **pôles** sont les $E\_n$. Et le numérateur, que l'on appelle le **résidu**, donne la force de chaque envolée&nbsp;: $\phi\_n(x)\\,\phi\_n^\*(x\')$. En déplaçant $x$ et $x\'$, on dessine donc les fonctions d'onde elles-mêmes. Mesurer comment un système répond, c'est mesurer son spectre.

### Les pôles encodent la causalité

Ce ${\mathrm{i}}\varepsilon$ semble une ruse de comptable. Il porte en réalité un secret. Comparez en effet $G^+(\tau)$ et $G^+(E)$. Le premier contient la marche $\theta(\tau)$, qui impose le silence avant le coup. Dans le second, plus de $\theta$ nulle part. Où la causalité est-elle passée&nbsp;?

Pour le savoir, refaisons le chemin inverse. Nous avions décomposé le son en notes&nbsp;; rejouons maintenant toutes les notes ensemble pour reconstituer le son. Chaque note $E$ est une onde ${\mathrm{e}}^{-{\mathrm{i}}E\tau}$, et $G^+(E)$ dit avec quel poids la jouer. Il suffit d'additionner&nbsp;: c'est la transformée de Fourier inverse,

<p>$$G^+(\tau) = \int\frac{{\mathrm{d}} E}{2\pi}\;{\mathrm{e}}^{-{\mathrm{i}} E\tau}\,G^+(E)$$</p>

Si tout va bien, cette somme d'ondes, qui durent pourtant depuis toujours, doit donner exactement zéro avant le coup.

L'intégrale court le long de l'axe réel. On peut la refermer par un grand demi-cercle dans le plan complexe, à condition que l'exponentielle y soit minuscule&nbsp;: ce détour ne coûte alors rien. Et une boucle fermée ne compte que les pôles qu'elle entoure. Si ce tour de magie vous est inconnu, la page sur les [intégrales de contour](../../../../maths/complexes/contours/) le construit depuis zéro, et c'est le bon moment pour y faire un détour.

De quel côté refermer&nbsp;? Pour une énergie complexe $E=a+{\mathrm{i}}b$, l'exponentielle ${\mathrm{e}}^{-{\mathrm{i}}E\tau}$ a pour taille ${\mathrm{e}}^{b\tau}$. C'est donc le signe de $\tau$ qui décide&nbsp;:

- Pour $\tau\lt 0$, elle s'éteint **vers le haut** ($b\gt 0$). On referme par en haut, et l'on n'attrape rien. Le résultat est nul.
- Pour $\tau\gt 0$, elle s'éteint **vers le bas** ($b\lt 0$). On referme par en bas, et l'on attrape tous les pôles $E\_n-{\mathrm{i}}\varepsilon$.

<div class="schema">
<div class="sch-wrap">
<div class="sch-fig" style="--w:300px">
<p style="margin:0 0 .4em;text-align:center"><b>Avant le coup</b>, $\tau\lt 0$</p>
<div style="position:relative"><svg viewBox="0 0 300 272" role="img" aria-label="Avant le coup : la boucle se referme par en haut et n'entoure aucun pôle." style="display:block;width:100%;height:auto"><linearGradient id="pole-av" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#970E53" stop-opacity="0"/><stop offset=".35" stop-color="#970E53" stop-opacity=".09"/><stop offset="1" stop-color="#970E53" stop-opacity=".42"/></linearGradient><rect x="14" y="136" width="256" height="110" rx="12" fill="url(#pole-av)"/><path d="M250 136 A108 108 0 0 0 34 136 Z" fill="#004D80" fill-opacity=".07"/><path d="M142 264V225M142 203V85M142 63V14M8 136H284" stroke="#94A3B8" stroke-width="1.4" fill="none"/><polygon points="142.0,6.5 146.0,16.1 138.0,16.1" fill="#94A3B8"/><polygon points="292.5,136.0 282.9,140.0 282.9,132.0" fill="#94A3B8"/><path d="M34 136H250A108 108 0 0 0 34 136" stroke="#004D80" stroke-width="2.8" fill="none" stroke-linejoin="round"/><polygon points="132.0,136.0 118.0,141.8 118.0,130.2" fill="#004D80"/><polygon points="219.6,60.5 233.0,67.5 224.2,74.9" fill="#004D80"/><polygon points="54.1,72.7 58.7,58.3 67.5,65.7" fill="#004D80"/><circle cx="84" cy="155" r="5.5" fill="#fff" stroke="#C2700A" stroke-width="1.8"/><circle cx="178" cy="155" r="5.5" fill="#fff" stroke="#C2700A" stroke-width="1.8"/><circle cx="218" cy="155" r="5.5" fill="#fff" stroke="#C2700A" stroke-width="1.8"/></svg><span class="sch-l s" style="left:50.3%;top:5.1%;color:#475569">$\mathrm{Im}\,E$</span><span class="sch-l e" style="left:99.3%;top:55.5%;color:#475569">$\mathrm{Re}\,E$</span><span class="sch-l" style="left:47.3%;top:27.2%;color:#004D80">elle s'éteint</span><span class="sch-l" style="left:47.3%;top:78.7%;color:#970E53">l'exponentielle explose</span><span class="sch-l" style="left:61.3%;top:66.2%;color:#8A4B00">$E_n-\mathrm{i}\varepsilon$</span></div>
</div>
<div class="sch-fig" style="--w:300px">
<p style="margin:0 0 .4em;text-align:center"><b>Après le coup</b>, $\tau\gt 0$</p>
<div style="position:relative"><svg viewBox="0 0 300 272" role="img" aria-label="Après le coup : la boucle se referme par en bas et entoure les trois pôles." style="display:block;width:100%;height:auto"><radialGradient id="pole-b" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFE3A8"/><stop offset=".5" stop-color="#E8A13A"/><stop offset="1" stop-color="#C2700A"/></radialGradient><linearGradient id="pole-ap" x1="0" x2="0" y1="1" y2="0"><stop offset="0" stop-color="#970E53" stop-opacity="0"/><stop offset=".35" stop-color="#970E53" stop-opacity=".09"/><stop offset="1" stop-color="#970E53" stop-opacity=".42"/></linearGradient><rect x="14" y="26" width="256" height="110" rx="12" fill="url(#pole-ap)"/><path d="M250 136 A108 108 0 0 1 34 136 Z" fill="#004D80" fill-opacity=".07"/><path d="M142 264V223M142 201V69M142 47V14M8 136H284" stroke="#94A3B8" stroke-width="1.4" fill="none"/><polygon points="142.0,6.5 146.0,16.1 138.0,16.1" fill="#94A3B8"/><polygon points="292.5,136.0 282.9,140.0 282.9,132.0" fill="#94A3B8"/><path d="M34 136H250A108 108 0 0 1 34 136" stroke="#004D80" stroke-width="2.8" fill="none" stroke-linejoin="round"/><polygon points="132.0,136.0 118.0,141.8 118.0,130.2" fill="#004D80"/><polygon points="219.6,211.5 224.2,197.1 233.0,204.5" fill="#004D80"/><polygon points="54.1,199.3 67.5,206.3 58.7,213.7" fill="#004D80"/><path d="M89.5 145.5A11 11 0 1 1 75.0 148.7" stroke="#C2700A" stroke-width="1.5" fill="none"/><polygon points="77.6,145.0 75.7,153.3 70.4,149.6" fill="#C2700A"/><circle cx="84" cy="155" r="5.5" fill="url(#pole-b)"/><path d="M183.5 145.5A11 11 0 1 1 169.0 148.7" stroke="#C2700A" stroke-width="1.5" fill="none"/><polygon points="171.6,145.0 169.7,153.3 164.4,149.6" fill="#C2700A"/><circle cx="178" cy="155" r="5.5" fill="url(#pole-b)"/><path d="M223.5 145.5A11 11 0 1 1 209.0 148.7" stroke="#C2700A" stroke-width="1.5" fill="none"/><polygon points="211.6,145.0 209.7,153.3 204.4,149.6" fill="#C2700A"/><circle cx="218" cy="155" r="5.5" fill="url(#pole-b)"/></svg><span class="sch-l s" style="left:50.3%;top:5.1%;color:#475569">$\mathrm{Im}\,E$</span><span class="sch-l e" style="left:99.3%;top:55.5%;color:#475569">$\mathrm{Re}\,E$</span><span class="sch-l" style="left:47.3%;top:77.9%;color:#004D80">elle s'éteint</span><span class="sch-l" style="left:47.3%;top:21.3%;color:#970E53">l'exponentielle explose</span><span class="sch-l" style="left:61.3%;top:66.2%;color:#8A4B00">$E_n-\mathrm{i}\varepsilon$</span></div>
</div>
</div>
<div class="sch-fig" style="--w:640px;margin-top:.9em"><svg viewBox="0 0 640 118" role="img" aria-label="La réponse au cours du temps : nulle avant le coup, puis mélange de trois notes."><path d="M14 62H626" stroke="#94A3B8" stroke-width="1.4"/><polygon points="634.5,62.0 624.9,66.0 624.9,58.0" fill="#94A3B8"/><polyline points="14,62 320,62 320.0,98.0 321.5,97.6 323.0,96.6 324.5,94.8 326.0,92.4 327.5,89.5 329.0,86.0 330.5,82.1 332.0,77.9 333.5,73.5 335.0,68.9 336.5,64.3 338.0,59.9 339.5,55.6 341.0,51.7 342.5,48.1 344.0,44.9 345.5,42.3 347.0,40.2 348.5,38.6 350.0,37.7 351.5,37.3 353.0,37.5 354.5,38.1 356.0,39.3 357.5,40.9 359.0,42.8 360.5,45.0 362.0,47.4 363.5,49.9 365.0,52.4 366.5,54.9 368.0,57.3 369.5,59.5 371.0,61.5 372.5,63.2 374.0,64.6 375.5,65.7 377.0,66.5 378.5,66.9 380.0,67.0 381.5,66.9 383.0,66.5 384.5,65.9 386.0,65.1 387.5,64.2 389.0,63.2 390.5,62.2 392.0,61.2 393.5,60.3 395.0,59.6 396.5,58.9 398.0,58.4 399.5,58.1 401.0,58.0 402.5,58.1 404.0,58.4 405.5,58.8 407.0,59.5 408.5,60.2 410.0,61.0 411.5,61.9 413.0,62.9 414.5,63.9 416.0,64.8 417.5,65.7 419.0,66.6 420.5,67.3 422.0,68.0 423.5,68.5 425.0,68.9 426.5,69.3 428.0,69.5 429.5,69.7 431.0,69.7 432.5,69.8 434.0,69.8 435.5,69.8 437.0,69.8 438.5,69.8 440.0,69.9 441.5,69.9 443.0,70.1 444.5,70.3 446.0,70.5 447.5,70.7 449.0,70.9 450.5,71.1 452.0,71.2 453.5,71.3 455.0,71.2 456.5,71.0 458.0,70.5 459.5,69.9 461.0,69.0 462.5,67.9 464.0,66.4 465.5,64.8 467.0,62.8 468.5,60.6 470.0,58.2 471.5,55.6 473.0,52.9 474.5,50.1 476.0,47.2 477.5,44.5 479.0,41.8 480.5,39.4 482.0,37.2 483.5,35.3 485.0,33.9 486.5,32.9 488.0,32.4 489.5,32.5 491.0,33.1 492.5,34.4 494.0,36.2 495.5,38.5 497.0,41.4 498.5,44.8 500.0,48.6 501.5,52.7 503.0,57.1 504.5,61.6 506.0,66.2 507.5,70.8 509.0,75.2 510.5,79.3 512.0,83.2 513.5,86.5 515.0,89.4 516.5,91.7 518.0,93.4 519.5,94.4 521.0,94.7 522.5,94.3 524.0,93.3 525.5,91.6 527.0,89.4 528.5,86.6 530.0,83.4 531.5,79.9 533.0,76.1 534.5,72.2 536.0,68.2 537.5,64.2 539.0,60.5 540.5,57.0 542.0,53.8 543.5,51.0 545.0,48.7 546.5,46.9 548.0,45.6 549.5,44.9 551.0,44.7 552.5,45.1 554.0,46.0 555.5,47.3 557.0,48.9 558.5,50.9 560.0,53.2 561.5,55.5 563.0,58.0 564.5,60.4 566.0,62.7 567.5,64.8 569.0,66.7 570.5,68.3 572.0,69.5 573.5,70.4 575.0,70.8 576.5,70.8 578.0,70.4 579.5,69.6 581.0,68.4 582.5,66.9 584.0,65.1 585.5,63.2 587.0,61.0 588.5,58.8 590.0,56.6 591.5,54.5 593.0,52.4 594.5,50.6 596.0,49.0 597.5,47.6 599.0,46.6 600.5,45.9 602.0,45.6 603.5,45.6 605.0,46.0 606.5,46.7 608.0,47.7 609.5,48.9 611.0,50.5 612.5,52.2 614.0,54.0" fill="none" stroke="#004D80" stroke-width="2.6" stroke-linejoin="round"/><path d="M320 12V44" stroke="#970E53" stroke-width="3"/><polygon points="320.0,58.0 314.2,44.0 325.8,44.0" fill="#970E53"/></svg><span class="sch-l" style="left:23.4%;top:33.9%;color:#004D80">silence</span><span class="sch-l e" style="left:99.4%;top:69.5%;color:#475569">$\tau$</span><span class="sch-l e" style="left:48.1%;top:16.9%;color:#970E53">le coup</span><span class="sch-l" style="left:23.4%;top:74.6%;color:#475569">$\mathrm{Im}\,G^+(\tau)=0$</span><span class="sch-l" style="left:73.4%;top:6.8%;color:#004D80">une note par pôle</span></div>
<p class="schema-cap">En bleu, la boucle. En rose, le côté interdit, où l'exponentielle explose. Avant le coup, la boucle passe au-dessus des pôles et n'attrape rien&nbsp;; après, elle les entoure tous, et chacun donne sa note. L'écart $\varepsilon$ entre les pôles et l'axe est très exagéré.</p>
</div>

Rien avant le coup&nbsp;! La flèche du temps, que l'on avait mise à la main avec $\theta$, s'est cachée dans la **position infinitésimale des pôles**. Déplacez-les d'un cheveu au-dessus de l'axe, et l'effet précède la cause.

<div class="tableau-large">

| pôles | fonction de Green | propagation |
|:--|:--|:--|
| tous sous l'axe | retardée $G^+$ | vers le futur |
| tous au-dessus | avancée $G^-$ | vers le passé |
| panachés | Feynman $\Delta$ | les deux, selon le signe de l'énergie |

</div>

La troisième ligne est celle de la section suivante. Vous devinez peut-être déjà qui voyagera vers le passé.

### Théorie des perturbations et équation de Dyson

On ne sait presque jamais résoudre exactement l'équation de Schrödinger. En revanche, on sait souvent résoudre un problème voisin, plus simple&nbsp;: une particule libre, par exemple. Séparons donc le hamiltonien en deux, $\hat{H}=\hat{H}\_0+\hat{V}$. Le premier morceau est celui que l'on maîtrise, et l'on connaît son propagateur $G\_0$. Le second est l'obstacle. Comment en déduire le vrai propagateur, $G$&nbsp;?

Partons de l'équation de $G$, au rythme $E$. L'opérateur ${\mathrm{i}}\\,\partial\_t$ y devient le nombre $E$, et le coup unité devient 1&nbsp;:

<p>$$\left(E-\hat{H}_0-\hat{V}\right)G = 1$$</p>

Faisons passer l'obstacle à droite&nbsp;:

<p>$$\left(E-\hat{H}_0\right)G = 1+\hat{V}G$$</p>

Rien n'a changé, sauf le regard. À gauche, il n'y a plus que l'opérateur libre, celui que l'on sait traiter. À droite, tout se passe comme s'il y avait deux sources&nbsp;: le coup de départ, et l'obstacle, qui renvoie une onde dès que $G$ l'atteint. C'est ce que fait un rocher dans un étang&nbsp;: les vagues le frappent, et il devient à son tour le centre de nouvelles vagues. Or nous savons répondre à n'importe quelle source&nbsp;: il suffit de lui appliquer la fonction de Green, ici $G\_0$.

<div class="bloc bloc-theo">
<div class="bloc-titre">Équation de Dyson</div>

<p>$$G = G_0+G_0\,V\,G$$</p>

</div>

Dans cette écriture condensée, un produit cache une somme sur tous les lieux où l'obstacle peut agir. En toutes lettres&nbsp;:

<p>$$G(x,x') = G_0(x,x')+\int{\mathrm{d}} y\;G_0(x,y)\,V(y)\,G(y,x')$$</p>

Lisez-la de droite à gauche. Pour aller de $x\'$ à $x$, soit la particule ne rencontre rien, soit il y a un **dernier choc**. Il a lieu quelque part, en $y$. Avant lui, tout a pu arriver, d'où le $G$ complet. Après lui, plus rien n'arrive, d'où le $G\_0$. Comme on ignore où est $y$, on additionne.

Reste un ennui&nbsp;: le $G$ inconnu est aussi à droite. Mais cet ennui est une chance. Ce $G$ vaut lui-même $G\_0+G\_0VG$. Remplaçons-le, puis recommençons avec celui qui apparaît, encore et encore&nbsp;:

<p>$$\begin{aligned}G &= G_0+G_0V\left(G_0+G_0VG\right)\\ &= G_0+G_0VG_0+G_0VG_0VG_0+\dots\end{aligned}$$</p>

Il n'y a plus que des $G\_0$ et des $V$&nbsp;: tout est connu. Lisez cette formule à voix haute&nbsp;: la particule traverse sans rien rencontrer&nbsp;; **ou bien** elle vole, heurte l'obstacle une fois, vole&nbsp;; **ou bien** elle le heurte deux fois&nbsp;; et ainsi de suite. C'est une histoire par terme, et l'on additionne les histoires.

<div class="schema">
<div class="sch-wrap">
<div class="sch-fig" style="--w:150px">
<div style="position:relative"><svg viewBox="0 0 150 190" role="img" aria-label="Le propagateur complet, du départ à l’arrivée." style="display:block;width:100%;height:auto"><radialGradient id="dy-g" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#8FD3CC"/><stop offset=".55" stop-color="#006C65"/><stop offset="1" stop-color="#006C65"/></radialGradient><polyline points="70.0,172.0 84.0,121.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="79.6,137.2 81.2,150.3 71.5,147.7" fill="#006C65"/><polyline points="98.0,69.0 112.0,20.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="108.3,32.9 109.8,46.0 100.1,43.3" fill="#006C65"/><circle cx="91.0" cy="96.0" r="27" fill="url(#dy-g)"/></svg><span class="sch-l" style="left:38.0%;top:93.7%;color:#475569">$x'$</span><span class="sch-l" style="left:84.0%;top:8.9%;color:#475569">$x$</span><span class="sch-l" style="left:60.7%;top:50.5%"><span style="color:#fff">$G$</span></span></div>
<p style="margin:.2em 0 0;text-align:center">tout compris</p>
</div>
<div class="sch-fig" style="--w:150px">
<div style="position:relative"><svg viewBox="0 0 150 190" role="img" aria-label="Un vol libre direct." style="display:block;width:100%;height:auto"><polyline points="70.0,172.0 112.0,20.0" fill="none" stroke="#004D80" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><polygon points="95.0,81.7 96.6,94.8 86.8,92.1" fill="#004D80"/><circle cx="70.0" cy="172.0" r="4" fill="#475569"/><circle cx="112.0" cy="20.0" r="4" fill="#475569"/></svg><span class="sch-l" style="left:38.0%;top:93.7%;color:#475569">$x'$</span><span class="sch-l" style="left:84.0%;top:8.9%;color:#475569">$x$</span><span class="sch-l" style="left:9.3%;top:50.5%;color:#475569"><span style="font-size:1.3em">=</span></span><span class="sch-l" style="left:74.7%;top:52.6%;color:#004D80">$G_0$</span></div>
<p style="margin:.2em 0 0;text-align:center">aucun choc</p>
</div>
<div class="sch-fig" style="--w:150px">
<div style="position:relative"><svg viewBox="0 0 150 190" role="img" aria-label="Un vol, un choc, un vol. Des tracés pâles montrent d’autres lieux possibles pour le choc." style="display:block;width:100%;height:auto"><radialGradient id="dy-v1" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#E39BBE"/><stop offset=".55" stop-color="#970E53"/><stop offset="1" stop-color="#970E53"/></radialGradient><polyline points="70.0,172.0 128.0,120.0 112.0,20.0" fill="none" stroke="#004D80" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.16"/><circle cx="128" cy="120" r="6" fill="#970E53" fill-opacity=".16"/><polyline points="70.0,172.0 74.0,70.0 112.0,20.0" fill="none" stroke="#004D80" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.16"/><circle cx="74" cy="70" r="6" fill="#970E53" fill-opacity=".16"/><polyline points="70.0,172.0 108.0,138.0 112.0,20.0" fill="none" stroke="#004D80" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.16"/><circle cx="108" cy="138" r="6" fill="#970E53" fill-opacity=".16"/><polyline points="70.0,172.0 52.0,98.0" fill="none" stroke="#004D80" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><polygon points="58.4,124.5 66.2,135.2 56.4,137.6" fill="#004D80"/><polyline points="52.0,98.0 112.0,20.0" fill="none" stroke="#004D80" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><polygon points="89.3,49.6 85.8,62.3 77.8,56.2" fill="#004D80"/><circle cx="52.0" cy="98.0" r="13" fill="url(#dy-v1)"/><circle cx="70.0" cy="172.0" r="4" fill="#475569"/><circle cx="112.0" cy="20.0" r="4" fill="#475569"/></svg><span class="sch-l" style="left:38.0%;top:93.7%;color:#475569">$x'$</span><span class="sch-l" style="left:84.0%;top:8.9%;color:#475569">$x$</span><span class="sch-l" style="left:9.3%;top:50.5%;color:#475569"><span style="font-size:1.3em">+</span></span><span class="sch-l" style="left:34.7%;top:51.6%"><span style="color:#fff"><i>V</i></span></span></div>
<p style="margin:.2em 0 0;text-align:center">un choc</p>
</div>
<div class="sch-fig" style="--w:150px">
<div style="position:relative"><svg viewBox="0 0 150 190" role="img" aria-label="Un vol, un choc, un vol, un second choc, un vol." style="display:block;width:100%;height:auto"><radialGradient id="dy-v2" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#E39BBE"/><stop offset=".55" stop-color="#970E53"/><stop offset="1" stop-color="#970E53"/></radialGradient><polyline points="70.0,172.0 112.0,142.0 62.0,80.0 112.0,20.0" fill="none" stroke="#004D80" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.16"/><circle cx="112" cy="142" r="6" fill="#970E53" fill-opacity=".16"/><circle cx="62" cy="80" r="6" fill="#970E53" fill-opacity=".16"/><polyline points="70.0,172.0 80.0,106.0 128.0,58.0 112.0,20.0" fill="none" stroke="#004D80" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.16"/><circle cx="80" cy="106" r="6" fill="#970E53" fill-opacity=".16"/><circle cx="128" cy="58" r="6" fill="#970E53" fill-opacity=".16"/><polyline points="70.0,172.0 46.0,120.0" fill="none" stroke="#004D80" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><polygon points="55.1,139.6 64.8,148.7 55.6,152.9" fill="#004D80"/><polyline points="46.0,120.0 104.0,82.0" fill="none" stroke="#004D80" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><polygon points="83.8,95.3 76.3,106.2 70.7,97.8" fill="#004D80"/><polyline points="104.0,82.0 112.0,20.0" fill="none" stroke="#004D80" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><polygon points="108.9,44.1 112.3,56.9 102.3,55.6" fill="#004D80"/><circle cx="46.0" cy="120.0" r="13" fill="url(#dy-v2)"/><circle cx="104.0" cy="82.0" r="13" fill="url(#dy-v2)"/><circle cx="70.0" cy="172.0" r="4" fill="#475569"/><circle cx="112.0" cy="20.0" r="4" fill="#475569"/></svg><span class="sch-l" style="left:38.0%;top:93.7%;color:#475569">$x'$</span><span class="sch-l" style="left:84.0%;top:8.9%;color:#475569">$x$</span><span class="sch-l" style="left:9.3%;top:50.5%;color:#475569"><span style="font-size:1.3em">+</span></span><span class="sch-l" style="left:30.7%;top:63.2%"><span style="color:#fff"><i>V</i></span></span><span class="sch-l" style="left:69.3%;top:43.2%"><span style="color:#fff"><i>V</i></span></span><span class="sch-l" style="left:93.3%;top:58.9%;color:#475569"><span style="font-size:1.3em">+ …</span></span></div>
<p style="margin:.2em 0 0;text-align:center">deux chocs</p>
</div>
</div>
<p class="schema-cap">Chaque terme est un dessin, qui part de $x'$ en bas et arrive en $x$ en haut. Un trait est un vol libre $G_0$, une boule est un choc $V$. Les tracés pâles le rappellent&nbsp;: un choc peut avoir lieu n'importe où, et l'on additionne. Voici, sans le dire, les premiers <b>diagrammes de Feynman</b>.</p>
</div>

Si l'obstacle est faible, chaque choc supplémentaire multiplie par un petit nombre. Deux ou trois termes suffisent alors pour une excellente approximation&nbsp;: c'est la **théorie des perturbations**.

Et si l'on veut les garder tous&nbsp;? D'un terme au suivant, on multiplie toujours par la même chose, $G\_0V$. C'est une série géométrique, comme $1+x+x^2+\dots=\frac1{1-x}$. On peut donc la sommer d'un coup&nbsp;:

<p>$$G = \frac{1}{1-G_0V}\,G_0 = \frac{1}{G_0^{-1}-V}$$</p>

<div class="schema">
<div class="sch-wrap">
<div class="sch-fig" style="--w:336px">
<div style="position:relative"><svg viewBox="0 0 336 168" role="img" aria-label="G est la somme de un, une brique, deux briques, et ainsi de suite, appliquée à un vol libre." style="display:block;width:100%;height:auto"><radialGradient id="ge-g" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#8FD3CC"/><stop offset=".55" stop-color="#006C65"/><stop offset="1" stop-color="#006C65"/></radialGradient><radialGradient id="ge-v" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#E39BBE"/><stop offset=".55" stop-color="#970E53"/><stop offset="1" stop-color="#970E53"/></radialGradient><polyline points="26.0,150.0 26.0,100.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="26.0,120.5 31.0,132.8 21.0,132.8" fill="#006C65"/><polyline points="26.0,76.0 26.0,18.0" fill="none" stroke="#006C65" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="26.0,25.5 31.0,37.8 21.0,37.8" fill="#006C65"/><circle cx="26.0" cy="84.0" r="18" fill="url(#ge-g)"/><path d="M84 18Q71 84 84 150" fill="none" stroke="#475569" stroke-width="2"/><polyline points="146.0,106.0 146.0,72.0" fill="none" stroke="#004D80" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><polygon points="146.0,75.5 150.3,86.0 141.7,86.0" fill="#004D80"/><circle cx="146.0" cy="106.0" r="12" fill="url(#ge-v)"/><polyline points="200.0,130.0 200.0,96.0" fill="none" stroke="#004D80" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><polygon points="200.0,99.5 204.3,110.0 195.7,110.0" fill="#004D80"/><polyline points="200.0,84.0 200.0,50.0" fill="none" stroke="#004D80" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><polygon points="200.0,53.5 204.3,64.0 195.7,64.0" fill="#004D80"/><circle cx="200.0" cy="130.0" r="12" fill="url(#ge-v)"/><circle cx="200.0" cy="84.0" r="12" fill="url(#ge-v)"/><path d="M266 18Q279 84 266 150" fill="none" stroke="#475569" stroke-width="2"/><polyline points="296.0,130.0 296.0,38.0" fill="none" stroke="#004D80" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><polygon points="296.0,72.4 301.0,84.7 291.0,84.7" fill="#004D80"/></svg><span class="sch-l" style="left:7.7%;top:50.0%"><span style="color:#fff">$G$</span></span><span class="sch-l" style="left:17.3%;top:50.0%;color:#475569"><span style="font-size:1.3em">=</span></span><span class="sch-l" style="left:28.0%;top:50.0%;color:#475569"><span style="font-size:1.3em">1</span></span><span class="sch-l" style="left:35.1%;top:50.0%;color:#475569"><span style="font-size:1.3em">+</span></span><span class="sch-l" style="left:43.5%;top:63.1%"><span style="color:#fff"><i>V</i></span></span><span class="sch-l" style="left:51.5%;top:50.0%;color:#475569"><span style="font-size:1.3em">+</span></span><span class="sch-l" style="left:59.5%;top:77.4%"><span style="color:#fff"><i>V</i></span></span><span class="sch-l" style="left:59.5%;top:50.0%"><span style="color:#fff"><i>V</i></span></span><span class="sch-l" style="left:70.8%;top:50.0%;color:#475569"><span style="font-size:1.3em">+ …</span></span><span class="sch-l" style="left:94.9%;top:53.6%;color:#004D80">$G_0$</span></div>
</div>
<div class="sch-fig" style="--w:320px">
<div style="position:relative"><svg viewBox="0 0 320 168" role="img" aria-label="La somme vaut un sur un moins une brique, appliqué à un vol libre, soit un sur l’inverse du vol libre moins le choc." style="display:block;width:100%;height:auto"><radialGradient id="ge-w" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#E39BBE"/><stop offset=".55" stop-color="#970E53"/><stop offset="1" stop-color="#970E53"/></radialGradient><polyline points="28.0,66.0 112.0,66.0" fill="none" stroke="#475569" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><polyline points="92.0,134.0 92.0,100.0" fill="none" stroke="#004D80" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><polygon points="92.0,103.5 96.3,114.0 87.7,114.0" fill="#004D80"/><circle cx="92.0" cy="134.0" r="12" fill="url(#ge-w)"/><polyline points="136.0,126.0 136.0,38.0" fill="none" stroke="#004D80" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><polygon points="136.0,70.6 141.0,82.8 131.0,82.8" fill="#004D80"/><polyline points="184.0,66.0 304.0,66.0" fill="none" stroke="#475569" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><polyline points="206.0,150.0 206.0,82.0" fill="none" stroke="#004D80" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><polygon points="206.0,105.6 211.0,117.8 201.0,117.8" fill="#004D80"/><circle cx="284.0" cy="116.0" r="12" fill="url(#ge-w)"/></svg><span class="sch-l" style="left:3.1%;top:39.3%;color:#475569"><span style="font-size:1.3em">=</span></span><span class="sch-l" style="left:21.9%;top:27.4%;color:#475569"><span style="font-size:1.3em">1</span></span><span class="sch-l" style="left:14.4%;top:69.0%;color:#475569"><span style="font-size:1.3em">1</span></span><span class="sch-l" style="left:21.2%;top:69.0%;color:#475569"><span style="font-size:1.3em">−</span></span><span class="sch-l" style="left:28.8%;top:79.8%"><span style="color:#fff"><i>V</i></span></span><span class="sch-l" style="left:50.6%;top:39.3%;color:#475569"><span style="font-size:1.3em">=</span></span><span class="sch-l" style="left:76.2%;top:27.4%;color:#475569"><span style="font-size:1.3em">1</span></span><span class="sch-l" style="left:70.0%;top:50.0%;color:#475569"><small>−1</small></span><span class="sch-l" style="left:78.8%;top:69.0%;color:#475569"><span style="font-size:1.3em">−</span></span><span class="sch-l" style="left:88.8%;top:69.0%"><span style="color:#fff"><i>V</i></span></span></div>
</div>
</div>
<p class="schema-cap">La même somme, en images. Chaque terme ajoute au précédent une brique, toujours la même&nbsp;: un choc, puis un vol. À l'arrivée, il ne reste que deux objets, le vol libre et le choc.</p>
</div>

Voyons-le sur le cas le plus simple&nbsp;: une seule note $E\_0$, et un obstacle qui vaut partout le même nombre $v$. Le propagateur libre est $G\_0=1/(E-E\_0)$, et la série s'écrit

<p>$$\begin{aligned}G &= \frac{1}{E-E_0}+\frac{v}{(E-E_0)^2}+\frac{v^2}{(E-E_0)^3}+\dots\\[4pt] &= \frac{1}{E-E_0-v}\end{aligned}$$</p>

Comparez bien les deux lignes. En haut, chaque terme s'emballe en $E\_0$, l'ancienne note, et de plus en plus violemment. En bas, la somme s'emballe en $E\_0+v$, la nouvelle note, et il ne se passe plus rien en $E\_0$. Aucun terme, pris seul, ne sait que la note a changé. **Il faut une infinité de chocs pour déplacer un pôle.**

<div class="schema">
<div class="sch-wrap">
<div class="sch-fig" style="--w:560px">
<div style="position:relative"><svg viewBox="0 0 560 270" role="img" aria-label="Les sommes partielles s’envolent en E zéro. Plus elles ont de termes, plus le mur se rapproche de E zéro plus v, où s’envole la somme complète." style="display:block;width:100%;height:auto"><clipPath id="mur-c"><rect x="70" y="14" width="470" height="218"/></clipPath><polyline points="30.0,232.0 544.0,232.0" fill="none" stroke="#94A3B8" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><polygon points="553.5,232.0 543.9,236.0 543.9,228.0" fill="#94A3B8"/><polyline points="70.0,232.0 70.0,16.0" fill="none" stroke="#004D80" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="4 5"/><polyline points="220.0,232.0 220.0,16.0" fill="none" stroke="#970E53" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="4 5"/><g clip-path="url(#mur-c)"><polyline points="85.0,-33.0 86.5,-8.9 88.0,11.2 89.5,28.2 91.0,42.7 92.5,55.3 94.0,66.4 95.5,76.1 97.0,84.8 98.5,92.5 100.0,99.5 101.5,105.8 103.0,111.5 104.5,116.8 106.0,121.6 107.5,126.0 109.0,130.1 110.5,133.9 112.0,137.4 113.5,140.6 115.0,143.7 116.5,146.5 118.0,149.2 119.5,151.7 121.0,154.1 122.5,156.3 124.0,158.4 125.5,160.4 127.0,162.3 128.5,164.1 130.0,165.8 131.5,167.4 133.0,168.9 134.5,170.4 136.0,171.8 137.5,173.1 139.0,174.4 140.5,175.6 142.0,176.8 143.5,177.9 145.0,179.0 146.5,180.0 148.0,181.0 149.5,182.0 151.0,182.9 152.5,183.8 154.0,184.7 155.5,185.5 157.0,186.3 158.5,187.1 160.0,187.8 161.5,188.6 163.0,189.3 164.5,189.9 166.0,190.6 167.5,191.2 169.0,191.8 170.5,192.4 172.0,193.0 173.5,193.6 175.0,194.1 176.5,194.7 178.0,195.2 179.5,195.7 181.0,196.2 182.5,196.7 184.0,197.1 185.5,197.6 187.0,198.0 188.5,198.5 190.0,198.9 191.5,199.3 193.0,199.7 194.5,200.1 196.0,200.5 197.5,200.8 199.0,201.2 200.5,201.5 202.0,201.9 203.5,202.2 205.0,202.6 206.5,202.9 208.0,203.2 209.5,203.5 211.0,203.8 212.5,204.1 214.0,204.4 215.5,204.7 217.0,205.0 218.5,205.2 220.0,205.5 221.5,205.8 223.0,206.0 224.5,206.3 226.0,206.5 227.5,206.8 229.0,207.0 230.5,207.2 232.0,207.5 233.5,207.7 235.0,207.9 236.5,208.1 238.0,208.3 239.5,208.5 241.0,208.8 242.5,209.0 244.0,209.2 245.5,209.4 247.0,209.5 248.5,209.7 250.0,209.9 251.5,210.1 253.0,210.3 254.5,210.5 256.0,210.6 257.5,210.8 259.0,211.0 260.5,211.1 262.0,211.3 263.5,211.5 265.0,211.6 266.5,211.8 268.0,211.9 269.5,212.1 271.0,212.2 272.5,212.4 274.0,212.5 275.5,212.7 277.0,212.8 278.5,212.9 280.0,213.1 281.5,213.2 283.0,213.3 284.5,213.5 286.0,213.6 287.5,213.7 289.0,213.8 290.5,214.0 292.0,214.1 293.5,214.2 295.0,214.3 296.5,214.5 298.0,214.6 299.5,214.7 301.0,214.8 302.5,214.9 304.0,215.0 305.5,215.1 307.0,215.2 308.5,215.3 310.0,215.4 311.5,215.5 313.0,215.6 314.5,215.7 316.0,215.8 317.5,215.9 319.0,216.0 320.5,216.1 322.0,216.2 323.5,216.3 325.0,216.4 326.5,216.5 328.0,216.6 329.5,216.7 331.0,216.8 332.5,216.9 334.0,216.9 335.5,217.0 337.0,217.1 338.5,217.2 340.0,217.3 341.5,217.4 343.0,217.4 344.5,217.5 346.0,217.6 347.5,217.7 349.0,217.8 350.5,217.8 352.0,217.9 353.5,218.0 355.0,218.1 356.5,218.1 358.0,218.2 359.5,218.3 361.0,218.3 362.5,218.4 364.0,218.5 365.5,218.5 367.0,218.6 368.5,218.7 370.0,218.8 371.5,218.8 373.0,218.9 374.5,218.9 376.0,219.0 377.5,219.1 379.0,219.1 380.5,219.2 382.0,219.3 383.5,219.3 385.0,219.4 386.5,219.4 388.0,219.5 389.5,219.6 391.0,219.6 392.5,219.7 394.0,219.7 395.5,219.8 397.0,219.8 398.5,219.9 400.0,220.0 401.5,220.0 403.0,220.1 404.5,220.1 406.0,220.2 407.5,220.2 409.0,220.3 410.5,220.3 412.0,220.4 413.5,220.4 415.0,220.5 416.5,220.5 418.0,220.6 419.5,220.6 421.0,220.7 422.5,220.7 424.0,220.8 425.5,220.8 427.0,220.9 428.5,220.9 430.0,221.0 431.5,221.0 433.0,221.0 434.5,221.1 436.0,221.1 437.5,221.2 439.0,221.2 440.5,221.3 442.0,221.3 443.5,221.4 445.0,221.4 446.5,221.4 448.0,221.5 449.5,221.5 451.0,221.6 452.5,221.6 454.0,221.6 455.5,221.7 457.0,221.7 458.5,221.8 460.0,221.8 461.5,221.8 463.0,221.9 464.5,221.9 466.0,222.0 467.5,222.0 469.0,222.0 470.5,222.1 472.0,222.1 473.5,222.1 475.0,222.2 476.5,222.2 478.0,222.3 479.5,222.3 481.0,222.3 482.5,222.4 484.0,222.4 485.5,222.4 487.0,222.5 488.5,222.5 490.0,222.5 491.5,222.6 493.0,222.6 494.5,222.6 496.0,222.7 497.5,222.7 499.0,222.7 500.5,222.8 502.0,222.8 503.5,222.8 505.0,222.9 506.5,222.9 508.0,222.9 509.5,223.0 511.0,223.0 512.5,223.0 514.0,223.0 515.5,223.1 517.0,223.1 518.5,223.1 520.0,223.2 521.5,223.2 523.0,223.2 524.5,223.3 526.0,223.3 527.5,223.3 529.0,223.3 530.5,223.4 532.0,223.4 533.5,223.4 535.0,223.5 536.5,223.5 538.0,223.5 539.5,223.5 541.0,223.6 542.5,223.6 544.0,223.6 545.5,223.6 547.0,223.7 548.5,223.7 550.0,223.7" fill="none" stroke="#004D80" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="1"/></g><g clip-path="url(#mur-c)"><polyline points="121.0,-75.2 122.5,-60.0 124.0,-46.1 125.5,-33.2 127.0,-21.3 128.5,-10.2 130.0,0.1 131.5,9.7 133.0,18.7 134.5,27.1 136.0,34.9 137.5,42.2 139.0,49.2 140.5,55.7 142.0,61.8 143.5,67.5 145.0,73.0 146.5,78.2 148.0,83.0 149.5,87.7 151.0,92.0 152.5,96.2 154.0,100.2 155.5,103.9 157.0,107.5 158.5,111.0 160.0,114.2 161.5,117.3 163.0,120.3 164.5,123.2 166.0,125.9 167.5,128.5 169.0,131.0 170.5,133.4 172.0,135.7 173.5,137.9 175.0,140.1 176.5,142.1 178.0,144.1 179.5,146.0 181.0,147.8 182.5,149.6 184.0,151.3 185.5,152.9 187.0,154.5 188.5,156.0 190.0,157.5 191.5,158.9 193.0,160.3 194.5,161.6 196.0,162.9 197.5,164.1 199.0,165.4 200.5,166.5 202.0,167.7 203.5,168.8 205.0,169.8 206.5,170.9 208.0,171.9 209.5,172.9 211.0,173.8 212.5,174.7 214.0,175.6 215.5,176.5 217.0,177.4 218.5,178.2 220.0,179.0 221.5,179.8 223.0,180.5 224.5,181.3 226.0,182.0 227.5,182.7 229.0,183.4 230.5,184.1 232.0,184.7 233.5,185.4 235.0,186.0 236.5,186.6 238.0,187.2 239.5,187.8 241.0,188.4 242.5,188.9 244.0,189.5 245.5,190.0 247.0,190.5 248.5,191.0 250.0,191.5 251.5,192.0 253.0,192.5 254.5,192.9 256.0,193.4 257.5,193.8 259.0,194.3 260.5,194.7 262.0,195.1 263.5,195.5 265.0,195.9 266.5,196.3 268.0,196.7 269.5,197.1 271.0,197.5 272.5,197.8 274.0,198.2 275.5,198.5 277.0,198.9 278.5,199.2 280.0,199.6 281.5,199.9 283.0,200.2 284.5,200.5 286.0,200.8 287.5,201.1 289.0,201.4 290.5,201.7 292.0,202.0 293.5,202.3 295.0,202.6 296.5,202.8 298.0,203.1 299.5,203.4 301.0,203.6 302.5,203.9 304.0,204.1 305.5,204.4 307.0,204.6 308.5,204.9 310.0,205.1 311.5,205.3 313.0,205.5 314.5,205.8 316.0,206.0 317.5,206.2 319.0,206.4 320.5,206.6 322.0,206.8 323.5,207.0 325.0,207.2 326.5,207.4 328.0,207.6 329.5,207.8 331.0,208.0 332.5,208.2 334.0,208.4 335.5,208.6 337.0,208.7 338.5,208.9 340.0,209.1 341.5,209.3 343.0,209.4 344.5,209.6 346.0,209.8 347.5,209.9 349.0,210.1 350.5,210.3 352.0,210.4 353.5,210.6 355.0,210.7 356.5,210.9 358.0,211.0 359.5,211.2 361.0,211.3 362.5,211.4 364.0,211.6 365.5,211.7 367.0,211.9 368.5,212.0 370.0,212.1 371.5,212.3 373.0,212.4 374.5,212.5 376.0,212.6 377.5,212.8 379.0,212.9 380.5,213.0 382.0,213.1 383.5,213.3 385.0,213.4 386.5,213.5 388.0,213.6 389.5,213.7 391.0,213.8 392.5,213.9 394.0,214.1 395.5,214.2 397.0,214.3 398.5,214.4 400.0,214.5 401.5,214.6 403.0,214.7 404.5,214.8 406.0,214.9 407.5,215.0 409.0,215.1 410.5,215.2 412.0,215.3 413.5,215.4 415.0,215.5 416.5,215.6 418.0,215.7 419.5,215.7 421.0,215.8 422.5,215.9 424.0,216.0 425.5,216.1 427.0,216.2 428.5,216.3 430.0,216.4 431.5,216.4 433.0,216.5 434.5,216.6 436.0,216.7 437.5,216.8 439.0,216.8 440.5,216.9 442.0,217.0 443.5,217.1 445.0,217.2 446.5,217.2 448.0,217.3 449.5,217.4 451.0,217.5 452.5,217.5 454.0,217.6 455.5,217.7 457.0,217.7 458.5,217.8 460.0,217.9 461.5,218.0 463.0,218.0 464.5,218.1 466.0,218.2 467.5,218.2 469.0,218.3 470.5,218.4 472.0,218.4 473.5,218.5 475.0,218.6 476.5,218.6 478.0,218.7 479.5,218.7 481.0,218.8 482.5,218.9 484.0,218.9 485.5,219.0 487.0,219.0 488.5,219.1 490.0,219.2 491.5,219.2 493.0,219.3 494.5,219.3 496.0,219.4 497.5,219.4 499.0,219.5 500.5,219.5 502.0,219.6 503.5,219.7 505.0,219.7 506.5,219.8 508.0,219.8 509.5,219.9 511.0,219.9 512.5,220.0 514.0,220.0 515.5,220.1 517.0,220.1 518.5,220.2 520.0,220.2 521.5,220.3 523.0,220.3 524.5,220.4 526.0,220.4 527.5,220.5 529.0,220.5 530.5,220.6 532.0,220.6 533.5,220.6 535.0,220.7 536.5,220.7 538.0,220.8 539.5,220.8 541.0,220.9 542.5,220.9 544.0,221.0 545.5,221.0 547.0,221.0 548.5,221.1 550.0,221.1" fill="none" stroke="#004D80" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.8"/></g><g clip-path="url(#mur-c)"><polyline points="172.0,-72.5 173.5,-59.6 175.0,-47.6 176.5,-36.2 178.0,-25.5 179.5,-15.5 181.0,-6.0 182.5,3.0 184.0,11.5 185.5,19.5 187.0,27.0 188.5,34.2 190.0,41.0 191.5,47.5 193.0,53.6 194.5,59.4 196.0,65.0 197.5,70.2 199.0,75.2 200.5,80.0 202.0,84.6 203.5,88.9 205.0,93.1 206.5,97.1 208.0,100.9 209.5,104.5 211.0,108.0 212.5,111.3 214.0,114.5 215.5,117.5 217.0,120.5 218.5,123.3 220.0,126.0 221.5,128.6 223.0,131.1 224.5,133.5 226.0,135.8 227.5,138.0 229.0,140.2 230.5,142.2 232.0,144.2 233.5,146.1 235.0,148.0 236.5,149.8 238.0,151.5 239.5,153.2 241.0,154.8 242.5,156.3 244.0,157.8 245.5,159.3 247.0,160.7 248.5,162.1 250.0,163.4 251.5,164.7 253.0,165.9 254.5,167.1 256.0,168.3 257.5,169.4 259.0,170.5 260.5,171.6 262.0,172.6 263.5,173.6 265.0,174.6 266.5,175.5 268.0,176.5 269.5,177.4 271.0,178.2 272.5,179.1 274.0,179.9 275.5,180.7 277.0,181.5 278.5,182.3 280.0,183.0 281.5,183.7 283.0,184.4 284.5,185.1 286.0,185.8 287.5,186.4 289.0,187.1 290.5,187.7 292.0,188.3 293.5,188.9 295.0,189.5 296.5,190.0 298.0,190.6 299.5,191.1 301.0,191.7 302.5,192.2 304.0,192.7 305.5,193.2 307.0,193.6 308.5,194.1 310.0,194.6 311.5,195.0 313.0,195.5 314.5,195.9 316.0,196.3 317.5,196.7 319.0,197.1 320.5,197.5 322.0,197.9 323.5,198.3 325.0,198.7 326.5,199.0 328.0,199.4 329.5,199.8 331.0,200.1 332.5,200.4 334.0,200.8 335.5,201.1 337.0,201.4 338.5,201.7 340.0,202.0 341.5,202.3 343.0,202.6 344.5,202.9 346.0,203.2 347.5,203.5 349.0,203.8 350.5,204.0 352.0,204.3 353.5,204.6 355.0,204.8 356.5,205.1 358.0,205.3 359.5,205.6 361.0,205.8 362.5,206.0 364.0,206.3 365.5,206.5 367.0,206.7 368.5,206.9 370.0,207.2 371.5,207.4 373.0,207.6 374.5,207.8 376.0,208.0 377.5,208.2 379.0,208.4 380.5,208.6 382.0,208.8 383.5,209.0 385.0,209.1 386.5,209.3 388.0,209.5 389.5,209.7 391.0,209.9 392.5,210.0 394.0,210.2 395.5,210.4 397.0,210.5 398.5,210.7 400.0,210.9 401.5,211.0 403.0,211.2 404.5,211.3 406.0,211.5 407.5,211.6 409.0,211.8 410.5,211.9 412.0,212.1 413.5,212.2 415.0,212.3 416.5,212.5 418.0,212.6 419.5,212.8 421.0,212.9 422.5,213.0 424.0,213.1 425.5,213.3 427.0,213.4 428.5,213.5 430.0,213.6 431.5,213.8 433.0,213.9 434.5,214.0 436.0,214.1 437.5,214.2 439.0,214.3 440.5,214.5 442.0,214.6 443.5,214.7 445.0,214.8 446.5,214.9 448.0,215.0 449.5,215.1 451.0,215.2 452.5,215.3 454.0,215.4 455.5,215.5 457.0,215.6 458.5,215.7 460.0,215.8 461.5,215.9 463.0,216.0 464.5,216.1 466.0,216.2 467.5,216.3 469.0,216.4 470.5,216.4 472.0,216.5 473.5,216.6 475.0,216.7 476.5,216.8 478.0,216.9 479.5,217.0 481.0,217.0 482.5,217.1 484.0,217.2 485.5,217.3 487.0,217.4 488.5,217.4 490.0,217.5 491.5,217.6 493.0,217.7 494.5,217.7 496.0,217.8 497.5,217.9 499.0,218.0 500.5,218.0 502.0,218.1 503.5,218.2 505.0,218.2 506.5,218.3 508.0,218.4 509.5,218.5 511.0,218.5 512.5,218.6 514.0,218.7 515.5,218.7 517.0,218.8 518.5,218.9 520.0,218.9 521.5,219.0 523.0,219.0 524.5,219.1 526.0,219.2 527.5,219.2 529.0,219.3 530.5,219.3 532.0,219.4 533.5,219.5 535.0,219.5 536.5,219.6 538.0,219.6 539.5,219.7 541.0,219.7 542.5,219.8 544.0,219.9 545.5,219.9 547.0,220.0 548.5,220.0 550.0,220.1" fill="none" stroke="#004D80" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.62"/></g><g clip-path="url(#mur-c)"><polyline points="208.0,-82.2 209.5,-66.0 211.0,-50.9 212.5,-36.9 214.0,-23.9 215.5,-11.7 217.0,-0.4 218.5,10.1 220.0,20.0 221.5,29.2 223.0,37.9 224.5,46.0 226.0,53.6 227.5,60.7 229.0,67.4 230.5,73.8 232.0,79.7 233.5,85.3 235.0,90.6 236.5,95.6 238.0,100.4 239.5,104.8 241.0,109.1 242.5,113.1 244.0,116.9 245.5,120.5 247.0,123.9 248.5,127.2 250.0,130.3 251.5,133.3 253.0,136.1 254.5,138.8 256.0,141.3 257.5,143.8 259.0,146.1 260.5,148.4 262.0,150.5 263.5,152.5 265.0,154.5 266.5,156.4 268.0,158.2 269.5,159.9 271.0,161.6 272.5,163.1 274.0,164.7 275.5,166.1 277.0,167.6 278.5,168.9 280.0,170.2 281.5,171.5 283.0,172.7 284.5,173.9 286.0,175.0 287.5,176.1 289.0,177.2 290.5,178.2 292.0,179.2 293.5,180.1 295.0,181.1 296.5,182.0 298.0,182.8 299.5,183.7 301.0,184.5 302.5,185.3 304.0,186.0 305.5,186.8 307.0,187.5 308.5,188.2 310.0,188.9 311.5,189.5 313.0,190.2 314.5,190.8 316.0,191.4 317.5,192.0 319.0,192.5 320.5,193.1 322.0,193.6 323.5,194.2 325.0,194.7 326.5,195.2 328.0,195.7 329.5,196.2 331.0,196.6 332.5,197.1 334.0,197.5 335.5,197.9 337.0,198.4 338.5,198.8 340.0,199.2 341.5,199.6 343.0,200.0 344.5,200.3 346.0,200.7 347.5,201.1 349.0,201.4 350.5,201.7 352.0,202.1 353.5,202.4 355.0,202.7 356.5,203.0 358.0,203.4 359.5,203.7 361.0,203.9 362.5,204.2 364.0,204.5 365.5,204.8 367.0,205.1 368.5,205.3 370.0,205.6 371.5,205.9 373.0,206.1 374.5,206.4 376.0,206.6 377.5,206.8 379.0,207.1 380.5,207.3 382.0,207.5 383.5,207.8 385.0,208.0 386.5,208.2 388.0,208.4 389.5,208.6 391.0,208.8 392.5,209.0 394.0,209.2 395.5,209.4 397.0,209.6 398.5,209.8 400.0,210.0 401.5,210.1 403.0,210.3 404.5,210.5 406.0,210.7 407.5,210.8 409.0,211.0 410.5,211.2 412.0,211.3 413.5,211.5 415.0,211.6 416.5,211.8 418.0,211.9 419.5,212.1 421.0,212.2 422.5,212.4 424.0,212.5 425.5,212.7 427.0,212.8 428.5,213.0 430.0,213.1 431.5,213.2 433.0,213.4 434.5,213.5 436.0,213.6 437.5,213.7 439.0,213.9 440.5,214.0 442.0,214.1 443.5,214.2 445.0,214.3 446.5,214.5 448.0,214.6 449.5,214.7 451.0,214.8 452.5,214.9 454.0,215.0 455.5,215.1 457.0,215.2 458.5,215.3 460.0,215.4 461.5,215.5 463.0,215.6 464.5,215.7 466.0,215.8 467.5,215.9 469.0,216.0 470.5,216.1 472.0,216.2 473.5,216.3 475.0,216.4 476.5,216.5 478.0,216.6 479.5,216.7 481.0,216.8 482.5,216.9 484.0,216.9 485.5,217.0 487.0,217.1 488.5,217.2 490.0,217.3 491.5,217.4 493.0,217.4 494.5,217.5 496.0,217.6 497.5,217.7 499.0,217.8 500.5,217.8 502.0,217.9 503.5,218.0 505.0,218.1 506.5,218.1 508.0,218.2 509.5,218.3 511.0,218.3 512.5,218.4 514.0,218.5 515.5,218.6 517.0,218.6 518.5,218.7 520.0,218.8 521.5,218.8 523.0,218.9 524.5,218.9 526.0,219.0 527.5,219.1 529.0,219.1 530.5,219.2 532.0,219.3 533.5,219.3 535.0,219.4 536.5,219.4 538.0,219.5 539.5,219.6 541.0,219.6 542.5,219.7 544.0,219.7 545.5,219.8 547.0,219.8 548.5,219.9 550.0,220.0" fill="none" stroke="#004D80" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.46"/></g><g clip-path="url(#mur-c)"><polyline points="226.0,-76.8 227.5,-55.2 229.0,-35.8 230.5,-18.3 232.0,-2.6 233.5,11.7 235.0,24.7 236.5,36.5 238.0,47.2 239.5,57.0 241.0,66.0 242.5,74.2 244.0,81.8 245.5,88.8 247.0,95.2 248.5,101.2 250.0,106.7 251.5,111.8 253.0,116.5 254.5,121.0 256.0,125.1 257.5,129.0 259.0,132.6 260.5,136.0 262.0,139.2 263.5,142.2 265.0,145.0 266.5,147.7 268.0,150.2 269.5,152.5 271.0,154.8 272.5,156.9 274.0,158.9 275.5,160.8 277.0,162.7 278.5,164.4 280.0,166.1 281.5,167.6 283.0,169.1 284.5,170.6 286.0,171.9 287.5,173.3 289.0,174.5 290.5,175.7 292.0,176.9 293.5,178.0 295.0,179.1 296.5,180.1 298.0,181.1 299.5,182.1 301.0,183.0 302.5,183.9 304.0,184.7 305.5,185.5 307.0,186.3 308.5,187.1 310.0,187.9 311.5,188.6 313.0,189.3 314.5,190.0 316.0,190.6 317.5,191.2 319.0,191.9 320.5,192.5 322.0,193.0 323.5,193.6 325.0,194.2 326.5,194.7 328.0,195.2 329.5,195.7 331.0,196.2 332.5,196.7 334.0,197.1 335.5,197.6 337.0,198.0 338.5,198.5 340.0,198.9 341.5,199.3 343.0,199.7 344.5,200.1 346.0,200.5 347.5,200.8 349.0,201.2 350.5,201.5 352.0,201.9 353.5,202.2 355.0,202.6 356.5,202.9 358.0,203.2 359.5,203.5 361.0,203.8 362.5,204.1 364.0,204.4 365.5,204.7 367.0,205.0 368.5,205.2 370.0,205.5 371.5,205.8 373.0,206.0 374.5,206.3 376.0,206.5 377.5,206.8 379.0,207.0 380.5,207.2 382.0,207.5 383.5,207.7 385.0,207.9 386.5,208.1 388.0,208.3 389.5,208.5 391.0,208.8 392.5,209.0 394.0,209.2 395.5,209.4 397.0,209.5 398.5,209.7 400.0,209.9 401.5,210.1 403.0,210.3 404.5,210.5 406.0,210.6 407.5,210.8 409.0,211.0 410.5,211.1 412.0,211.3 413.5,211.5 415.0,211.6 416.5,211.8 418.0,211.9 419.5,212.1 421.0,212.2 422.5,212.4 424.0,212.5 425.5,212.7 427.0,212.8 428.5,212.9 430.0,213.1 431.5,213.2 433.0,213.3 434.5,213.5 436.0,213.6 437.5,213.7 439.0,213.8 440.5,214.0 442.0,214.1 443.5,214.2 445.0,214.3 446.5,214.5 448.0,214.6 449.5,214.7 451.0,214.8 452.5,214.9 454.0,215.0 455.5,215.1 457.0,215.2 458.5,215.3 460.0,215.4 461.5,215.5 463.0,215.6 464.5,215.7 466.0,215.8 467.5,215.9 469.0,216.0 470.5,216.1 472.0,216.2 473.5,216.3 475.0,216.4 476.5,216.5 478.0,216.6 479.5,216.7 481.0,216.8 482.5,216.9 484.0,216.9 485.5,217.0 487.0,217.1 488.5,217.2 490.0,217.3 491.5,217.4 493.0,217.4 494.5,217.5 496.0,217.6 497.5,217.7 499.0,217.8 500.5,217.8 502.0,217.9 503.5,218.0 505.0,218.1 506.5,218.1 508.0,218.2 509.5,218.3 511.0,218.3 512.5,218.4 514.0,218.5 515.5,218.5 517.0,218.6 518.5,218.7 520.0,218.8 521.5,218.8 523.0,218.9 524.5,218.9 526.0,219.0 527.5,219.1 529.0,219.1 530.5,219.2 532.0,219.3 533.5,219.3 535.0,219.4 536.5,219.4 538.0,219.5 539.5,219.6 541.0,219.6 542.5,219.7 544.0,219.7 545.5,219.8 547.0,219.8 548.5,219.9 550.0,220.0" fill="none" stroke="#004D80" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.34"/></g><g clip-path="url(#mur-c)"><polyline points="232.0,-99.2 233.5,-62.4 235.0,-33.0 236.5,-8.9 238.0,11.2 239.5,28.2 241.0,42.7 242.5,55.3 244.0,66.4 245.5,76.1 247.0,84.8 248.5,92.5 250.0,99.5 251.5,105.8 253.0,111.5 254.5,116.8 256.0,121.6 257.5,126.0 259.0,130.1 260.5,133.9 262.0,137.4 263.5,140.6 265.0,143.7 266.5,146.5 268.0,149.2 269.5,151.7 271.0,154.1 272.5,156.3 274.0,158.4 275.5,160.4 277.0,162.3 278.5,164.1 280.0,165.8 281.5,167.4 283.0,168.9 284.5,170.4 286.0,171.8 287.5,173.1 289.0,174.4 290.5,175.6 292.0,176.8 293.5,177.9 295.0,179.0 296.5,180.0 298.0,181.0 299.5,182.0 301.0,182.9 302.5,183.8 304.0,184.7 305.5,185.5 307.0,186.3 308.5,187.1 310.0,187.8 311.5,188.6 313.0,189.3 314.5,189.9 316.0,190.6 317.5,191.2 319.0,191.8 320.5,192.4 322.0,193.0 323.5,193.6 325.0,194.1 326.5,194.7 328.0,195.2 329.5,195.7 331.0,196.2 332.5,196.7 334.0,197.1 335.5,197.6 337.0,198.0 338.5,198.5 340.0,198.9 341.5,199.3 343.0,199.7 344.5,200.1 346.0,200.5 347.5,200.8 349.0,201.2 350.5,201.5 352.0,201.9 353.5,202.2 355.0,202.6 356.5,202.9 358.0,203.2 359.5,203.5 361.0,203.8 362.5,204.1 364.0,204.4 365.5,204.7 367.0,205.0 368.5,205.2 370.0,205.5 371.5,205.8 373.0,206.0 374.5,206.3 376.0,206.5 377.5,206.8 379.0,207.0 380.5,207.2 382.0,207.5 383.5,207.7 385.0,207.9 386.5,208.1 388.0,208.3 389.5,208.5 391.0,208.8 392.5,209.0 394.0,209.2 395.5,209.4 397.0,209.5 398.5,209.7 400.0,209.9 401.5,210.1 403.0,210.3 404.5,210.5 406.0,210.6 407.5,210.8 409.0,211.0 410.5,211.1 412.0,211.3 413.5,211.5 415.0,211.6 416.5,211.8 418.0,211.9 419.5,212.1 421.0,212.2 422.5,212.4 424.0,212.5 425.5,212.7 427.0,212.8 428.5,212.9 430.0,213.1 431.5,213.2 433.0,213.3 434.5,213.5 436.0,213.6 437.5,213.7 439.0,213.8 440.5,214.0 442.0,214.1 443.5,214.2 445.0,214.3 446.5,214.5 448.0,214.6 449.5,214.7 451.0,214.8 452.5,214.9 454.0,215.0 455.5,215.1 457.0,215.2 458.5,215.3 460.0,215.4 461.5,215.5 463.0,215.6 464.5,215.7 466.0,215.8 467.5,215.9 469.0,216.0 470.5,216.1 472.0,216.2 473.5,216.3 475.0,216.4 476.5,216.5 478.0,216.6 479.5,216.7 481.0,216.8 482.5,216.9 484.0,216.9 485.5,217.0 487.0,217.1 488.5,217.2 490.0,217.3 491.5,217.4 493.0,217.4 494.5,217.5 496.0,217.6 497.5,217.7 499.0,217.8 500.5,217.8 502.0,217.9 503.5,218.0 505.0,218.1 506.5,218.1 508.0,218.2 509.5,218.3 511.0,218.3 512.5,218.4 514.0,218.5 515.5,218.5 517.0,218.6 518.5,218.7 520.0,218.8 521.5,218.8 523.0,218.9 524.5,218.9 526.0,219.0 527.5,219.1 529.0,219.1 530.5,219.2 532.0,219.3 533.5,219.3 535.0,219.4 536.5,219.4 538.0,219.5 539.5,219.6 541.0,219.6 542.5,219.7 544.0,219.7 545.5,219.8 547.0,219.8 548.5,219.9 550.0,220.0" fill="none" stroke="#970E53" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M102 250H150" stroke="#970E53" stroke-width="2.4"/><polygon points="162.0,250.0 151.5,254.3 151.5,245.7" fill="#970E53"/><circle cx="220.0" cy="205.5" r="3.6" fill="#004D80"/><circle cx="220.0" cy="179.0" r="3.6" fill="#004D80"/><circle cx="220.0" cy="126.0" r="3.6" fill="#004D80"/></svg><span class="sch-l" style="left:12.5%;top:92.6%;color:#004D80">$E_0$</span><span class="sch-l" style="left:39.3%;top:92.6%;color:#970E53">$E_0+v$</span><span class="sch-l e" style="left:97.9%;top:92.6%;color:#475569">$E$</span><span class="sch-l s" style="left:55.9%;top:25.9%;color:#970E53">la somme complète</span><span class="sch-l e" style="left:37.5%;top:79.4%;color:#004D80">1 terme</span><span class="sch-l e" style="left:37.5%;top:66.7%;color:#004D80">2</span><span class="sch-l e" style="left:37.5%;top:47.0%;color:#004D80">4</span></div>
</div>
</div>
<p class="schema-cap">La réponse $G$ selon l'énergie $E$. En bleu, la somme arrêtée après 1, 2, 4, 8 et 16 termes. Toutes s'envolent en $E_0$, mais le mur avance à chaque choc ajouté. En rose, la somme complète&nbsp;: le mur est arrivé en $E_0+v$.</p>
</div>

Retenez cette observation. Traverser un milieu où l'on se cogne sans arrêt ne change pas la nature de la particule, mais sa note. Et la note d'une particule au repos, $E=mc^2$, c'est sa masse. La [partie&nbsp;12](../tqc11/) en fera la **renormalisation**.

## Propagateurs et champs

### L'amplitude élémentaire

Pour un champ, on ne suit plus une particule&nbsp;: on en **crée** une au point $y$, on tente de la **détruire** au point $x$.

<p>$$D(x-y) = \langle 0\vert \hat{\phi}(x)\,\hat{\phi}(y)\vert 0\rangle$$</p>

Lisons cette formule de droite à gauche. Le champ est une somme d'ondes, et chacune porte deux opérateurs, ${\hat{a}}$ qui détruit et ${\hat{a}^\dagger}$ qui crée. Devant le vide, ${\hat{a}}$ n'a rien à détruire et donne zéro. Seules les créations survivent, et nous avons déjà vu [ce qu'elles fabriquent](../tqc4/#ce-que-raconte-la-décomposition-en-modes)&nbsp;: une particule posée en $y$, mélange de toutes les impulsions.

<p>$$\hat{\phi}(y)\vert 0\rangle = \int\!\frac{{\mathrm{d}}^3q}{(2\pi)^{3/2}\sqrt{2E_{\boldsymbol{q}}}}\;{\mathrm{e}}^{{\mathrm{i}} q\cdot y}\;\hat{a}^\dagger_{\boldsymbol{q}}\vert 0\rangle$$</p>

À l'autre bout, il faut revenir au vide. C'est donc la moitié qui détruit qui travaille dans $\hat{\phi}(x)$, avec l'onde conjuguée&nbsp;:

<p>$$\langle 0\vert\hat{\phi}(x) = \int\!\frac{{\mathrm{d}}^3p}{(2\pi)^{3/2}\sqrt{2E_{\boldsymbol{p}}}}\;{\mathrm{e}}^{-{\mathrm{i}} p\cdot x}\;\langle 0\vert{\hat{a}}_{\boldsymbol{p}}$$</p>

Entre les deux, une seule question&nbsp;: si l'on crée l'impulsion $\boldsymbol{q}$, peut-on détruire l'impulsion $\boldsymbol{p}$&nbsp;? Oui, à condition que ce soit la même. Le commutateur le dit tout seul&nbsp;:

<p>$$\langle 0\vert{\hat{a}}_{\boldsymbol{p}}\,\hat{a}^\dagger_{\boldsymbol{q}}\vert 0\rangle = \langle 0\vert\underbrace{\hat{a}^\dagger_{\boldsymbol{q}}\,{\hat{a}}_{\boldsymbol{p}}}_{\text{donne }0}\vert 0\rangle+\delta^{(3)}(\boldsymbol{p}-\boldsymbol{q})$$</p>

Chaque onde partie de $y$ n'est donc reconnue en $x$ que par elle-même. Il reste une seule somme. Les deux exponentielles se combinent en ${\mathrm{e}}^{-{\mathrm{i}} p\cdot(x-y)}$, et les deux racines en $2E\_{\boldsymbol{p}}$&nbsp;:

<p>$$D(x-y) = \int\!\frac{{\mathrm{d}}^3p}{(2\pi)^3\,2E_{\boldsymbol{p}}}\;{\mathrm{e}}^{-{\mathrm{i}} p\cdot(x-y)}$$</p>

C'est la règle de Feynman, appliquée aux ondes. Toutes les impulsions tentent le voyage, chacune tourne de la phase $p\cdot(x-y)$ en chemin, et l'on additionne les flèches à l'arrivée.

Regardez aussi ce que la formule **ne contient pas**&nbsp;: un observateur. La phase $p\cdot(x-y)$ est un produit scalaire de Minkowski, et ${\mathrm{d}}^3p/2E\_{\boldsymbol{p}}$ est le [décompte équitable des impulsions](../tqc4/#la-décomposition-en-modes), le même pour tous. Deux observateurs en mouvement relatif donnent à $x$ et à $y$ des coordonnées différentes, mais ils trouvent le même nombre $D$. Gardons cela en réserve.

Notez enfin d'où vient ce résultat&nbsp;: du commutateur $\[{\hat{a}},{\hat{a}^\dagger}\]$. **Si créer et détruire commutaient, rien ne se propagerait jamais.**

### Causalité

Regardons $D$ pour deux points hors d'atteinte, à un même instant, séparés de $r$. Le temps écoulé est nul, et la phase se réduit à sa partie spatiale&nbsp;:

<p>$$D = \int\!\frac{{\mathrm{d}}^3p}{(2\pi)^3}\;\frac{{\mathrm{e}}^{{\mathrm{i}}\boldsymbol{p}\cdot\boldsymbol{r}}}{2\sqrt{\boldsymbol{p}^2+m^2}}$$</p>

Dès que $r$ est grand, la flèche ${\mathrm{e}}^{{\mathrm{i}}\boldsymbol{p}\cdot\boldsymbol{r}}$ fait un tour complet pour un minuscule changement de $\boldsymbol{p}$. Si toutes les ondes avaient le même poids, la compensation serait parfaite&nbsp;: une somme d'ondes à parts égales est un pic de Dirac, nul partout ailleurs qu'en $r=0$. Mais le poids $1/2E\_{\boldsymbol{p}}$ favorise un peu les petites impulsions, et la compensation laisse un reste. Ce poids ne change vraiment que lorsque $p$ varie d'une quantité de l'ordre de $m$. Tant que $r$ est plus petit que $1/m$, les flèches n'ont pas eu le temps de faire un tour sur cet intervalle, et le reste est notable. Au-delà, il s'effondre. La distance qui compte est donc $1/m$, la longueur de Compton.

Pour savoir comment il s'effondre, servons-nous d'une ruse des [intégrales de contour](../../../../maths/complexes/contours/#elastique)&nbsp;: la route de l'intégrale est un élastique, que l'on peut déplacer tant qu'il n'accroche rien. Prenons la composante de l'impulsion le long de $\boldsymbol{r}$, et soulevons sa route d'une hauteur $\kappa$ dans le plan complexe. Chaque onde y gagne un facteur d'extinction&nbsp;:

<p>$${\mathrm{e}}^{{\mathrm{i}}(p+{\mathrm{i}}\kappa)r} = {\mathrm{e}}^{-\kappa r}\;{\mathrm{e}}^{{\mathrm{i}} pr}$$</p>

Le total n'a pas changé, et pourtant le facteur ${\mathrm{e}}^{-\kappa r}$ est en évidence devant toutes les ondes. On a donc intérêt à monter le plus haut possible. Le premier obstacle se trouve là où le poids explose, c'est-à-dire où $\sqrt{p^2+m^2}=0$&nbsp;: à la hauteur $\kappa=m$. D'où, à un facteur près qui varie bien plus lentement,

<p>$$D\sim{\mathrm{e}}^{-mr}$$</p>

Petit, mais pas nul. Pour une particule de la masse de l'électron, à une distance d'un atome, cette exponentielle vaut déjà moins de $10^{-110}$. Peu importe&nbsp;: ce n'est pas zéro. Notre vieille inquiétude de la [partie&nbsp;3](../tqc3/) est revenue&nbsp;: le champ franchit-il le cône de lumière&nbsp;?

Demandons-nous ce qui serait vraiment scandaleux. Que deux mesures éloignées soient **corrélées** n'a rien de choquant&nbsp;: deux gants séparés le sont aussi. Ce qui ruinerait la relativité, c'est que faire quelque chose en $y$ **change** ce que l'on peut observer en $x$. Une mesure en $y$ ignore une mesure en $x$ si, et seulement si, leur ordre n'importe pas. La bonne question porte donc sur le commutateur&nbsp;:

<p>$$[\hat{\phi}(x),\hat{\phi}(y)] = D(x-y)-D(y-x)$$</p>

Deux termes. Aller de $y$ à $x$, moins aller de $x$ à $y$. Prenons deux points hors du cône l'un de l'autre, et comparons ces deux nombres.

Nous l'avons vu, $D$ ne dépend pas de l'observateur. Le commutateur non plus&nbsp;: c'est un nombre sur lequel tout le monde s'accorde. Nous pouvons donc le calculer chez qui nous voulons, et autant choisir celui pour qui c'est le plus facile. Or, pour deux points hors du cône, il existe toujours un observateur qui les voit au même instant. Chez lui, il n'y a plus ni avant ni après, seulement deux points de l'espace, séparés de $\boldsymbol{r}$. Aller de l'un à l'autre ou faire le chemin inverse, c'est changer $\boldsymbol{r}$ en $-\boldsymbol{r}$, et un demi-tour ramène l'un sur l'autre. La somme sur $\boldsymbol{p}$ n'y voit aucune différence, puisqu'elle contient autant d'ondes vers la gauche que vers la droite. Les deux termes sont égaux, et leur différence est nulle.

Elle est nulle chez lui, **donc elle l'est chez tous les autres**, y compris ceux qui voient $x$ avant $y$, et ceux qui voient $y$ avant $x$. Cet observateur n'a aucun privilège&nbsp;: il nous a seulement épargné un calcul.

<div class="bloc bloc-theo">
<div class="bloc-titre">Micro-causalité</div>

<p>$$[\hat{\phi}(x),\hat{\phi}(y)] = 0\quad\text{hors du cône de lumière}$$</p>

</div>

À l'intérieur du cône, l'argument tombe. Aucun observateur ne voit les deux points au même instant&nbsp;: tous s'accordent sur celui qui vient en premier, et aucune rotation n'échange le passé et le futur. Le commutateur n'y est pas nul, et c'est heureux, sinon rien n'agirait sur rien.

<div class="encadre">
<div class="encadre-titre">La raison d'être des antiparticules</div>

Refaisons ce raisonnement pour un champ complexe. Le premier terme est l'amplitude d'une **particule** allant de $y$ à $x$. Le second, celle d'une **antiparticule** allant de $x$ à $y$. Chacune, seule, viole la causalité. Ensemble, elles s'annulent, à condition d'avoir exactement la même masse.

Sans antiparticules, on pourrait envoyer des messages dans le passé. L'antimatière est le prix de la causalité. (C'est le sujet d'une merveilleuse conférence de Feynman, [*The reason for antiparticles*](https://scispace.com/pdf/elementary-particles-and-the-laws-of-physics-the-reason-for-qvzqjmen7f.pdf).)

</div>

### Le propagateur de Feynman

Dans une collision, le champ transporte quelque chose d'un point $y$ à un point $x$. Mais personne n'a noté l'heure de ces deux évènements. Il faut donc additionner toutes les possibilités, y compris celles où $x$ vient avant $y$. Nous voulons un seul objet qui raconte les deux histoires.

Prenons un champ chargé. L'opérateur $\hat{\psi}^\dagger$ crée une particule ou détruit une antiparticule&nbsp;; $\hat{\psi}$ fait l'inverse. Plaçons $\hat{\psi}^\dagger$ en $y$ et $\hat{\psi}$ en $x$.

- Si $y$ vient en premier, $\hat{\psi}^\dagger(y)$ agit sur le vide&nbsp;: il crée une **particule**, que $\hat{\psi}(x)$ détruit plus tard.
- Si $x$ vient en premier, c'est $\hat{\psi}(x)$ qui agit sur le vide&nbsp;: il crée une **antiparticule**, que $\hat{\psi}^\dagger(y)$ détruit plus tard.

Dans les deux cas, le bilan est le même&nbsp;: une charge $+1$ a quitté $y$ et se retrouve en $x$. Recevoir $+1$ ou se défaire de $-1$, pour un compte en banque comme pour un point de l'espace, c'est tout un.

<div class="bloc bloc-def">
<div class="bloc-titre">Propagateur de Feynman</div>

<p>$$\Delta(x-y) = \langle 0\vert T\,\hat{\psi}(x)\,\hat{\psi}^\dagger(y)\vert 0\rangle$$</p>

Le symbole $T$ range les opérateurs par ordre chronologique, le plus ancien à droite, là où il agit en premier. D'où deux cas, et deux termes&nbsp;:

<p>$$\begin{aligned}\Delta(x-y) ={}& \theta(x^0-y^0)\,D(x-y)\\ &+\theta(y^0-x^0)\,D(y-x)\end{aligned}$$</p>

</div>

Les deux marches $\theta$ servent d'aiguillage&nbsp;: l'une vaut 1 quand l'autre vaut 0, et un seul terme parle à la fois. Le premier est le voyage de la particule, de $y$ à $x$. Le second est celui de l'antiparticule, de $x$ à $y$. C'est la même fonction $D$ dans les deux cas, puisque les deux ont la même masse. Quel que soit l'ordre des dates, on crée d'abord, on détruit ensuite.

<div class="schema">
<div class="sch-wrap">
<div class="sch-fig" style="--w:212px">
<p style="margin:0 0 .4em;text-align:center"><b>Particule</b>, $x^0\gt y^0$</p>
<div style="position:relative"><svg viewBox="0 0 212 210" role="img" aria-label="Une particule est créée en y puis détruite en x, plus tard." style="display:block;width:100%;height:auto"><radialGradient id="pf-p" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#9CC7E6"/><stop offset=".55" stop-color="#004D80"/><stop offset="1" stop-color="#004D80"/></radialGradient><polyline points="30.0,188.0 30.0,16.0" fill="none" stroke="#94A3B8" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><polygon points="30.0,6.5 34.0,16.1 26.0,16.1" fill="#94A3B8"/><polyline points="22.0,180.0 198.0,180.0" fill="none" stroke="#94A3B8" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><polygon points="207.5,180.0 197.9,184.0 197.9,176.0" fill="#94A3B8"/><polyline points="30.0,142.0 72.0,142.0 72.0,180.0" fill="none" stroke="#94A3B8" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="3 4"/><polyline points="30.0,48.0 164.0,48.0 164.0,180.0" fill="none" stroke="#94A3B8" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="3 4"/><polyline points="72.0,142.0 164.0,48.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="104.5,108.8 99.5,121.1 92.3,114.0" fill="#004D80"/><circle cx="127.0" cy="86.0" r="10" fill="url(#pf-p)"/><circle cx="72.0" cy="142.0" r="4" fill="#475569"/><circle cx="164.0" cy="48.0" r="4" fill="#475569"/></svg><span class="sch-l" style="left:8.5%;top:7.6%;color:#475569">$t$</span><span class="sch-l" style="left:8.5%;top:67.6%;color:#475569">$y^0$</span><span class="sch-l" style="left:8.5%;top:22.9%;color:#475569">$x^0$</span><span class="sch-l" style="left:34.0%;top:93.3%;color:#475569">$y$</span><span class="sch-l" style="left:77.4%;top:93.3%;color:#475569">$x$</span><span class="sch-l" style="left:59.9%;top:41.0%"><b style="color:#fff">+</b></span><span class="sch-l s" style="left:38.2%;top:73.8%;color:#475569">créée</span><span class="sch-l" style="left:80.2%;top:15.2%;color:#475569">détruite</span></div>
</div>
<div class="sch-fig" style="--w:212px">
<p style="margin:0 0 .4em;text-align:center"><b>Antiparticule</b>, $y^0\gt x^0$</p>
<div style="position:relative"><svg viewBox="0 0 212 210" role="img" aria-label="Une antiparticule est créée en x puis détruite en y, plus tard. La flèche de la charge va de y à x." style="display:block;width:100%;height:auto"><radialGradient id="pf-a" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#E39BBE"/><stop offset=".55" stop-color="#970E53"/><stop offset="1" stop-color="#970E53"/></radialGradient><polyline points="30.0,188.0 30.0,16.0" fill="none" stroke="#94A3B8" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><polygon points="30.0,6.5 34.0,16.1 26.0,16.1" fill="#94A3B8"/><polyline points="22.0,180.0 198.0,180.0" fill="none" stroke="#94A3B8" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><polygon points="207.5,180.0 197.9,184.0 197.9,176.0" fill="#94A3B8"/><polyline points="30.0,48.0 72.0,48.0 72.0,180.0" fill="none" stroke="#94A3B8" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="3 4"/><polyline points="30.0,142.0 164.0,142.0 164.0,180.0" fill="none" stroke="#94A3B8" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="3 4"/><polyline points="72.0,48.0 164.0,142.0" fill="none" stroke="#970E53" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="99.0,75.6 86.8,70.3 94.0,63.3" fill="#970E53"/><circle cx="122.0" cy="99.0" r="10" fill="url(#pf-a)"/><polyline points="137.0,92.0 120.0,74.6" fill="none" stroke="#970E53" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="113.5,67.9 122.2,71.7 117.1,76.7" fill="#970E53"/><circle cx="72.0" cy="48.0" r="4" fill="#475569"/><circle cx="164.0" cy="142.0" r="4" fill="#475569"/></svg><span class="sch-l" style="left:8.5%;top:7.6%;color:#475569">$t$</span><span class="sch-l" style="left:8.5%;top:67.6%;color:#475569">$x^0$</span><span class="sch-l" style="left:8.5%;top:22.9%;color:#475569">$y^0$</span><span class="sch-l" style="left:34.0%;top:93.3%;color:#475569">$y$</span><span class="sch-l" style="left:77.4%;top:93.3%;color:#475569">$x$</span><span class="sch-l" style="left:57.5%;top:47.1%"><b style="color:#fff">−</b></span><span class="sch-l e" style="left:73.6%;top:73.8%;color:#475569">créée</span><span class="sch-l" style="left:34.0%;top:15.2%;color:#475569">détruite</span><span class="sch-l" style="left:-2.8%;top:45.2%;color:#475569"><span style="font-size:1.3em">+</span></span></div>
</div>
<div class="sch-fig" style="--w:150px">
<p style="margin:0 0 .4em;text-align:center"><b>Les deux à la fois</b></p>
<div style="position:relative"><svg viewBox="0 0 150 210" role="img" aria-label="Un seul trait fléché de y vers x." style="display:block;width:100%;height:auto"><polyline points="34.0,142.0 120.0,48.0" fill="none" stroke="#006C65" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><polygon points="88.2,82.7 82.4,98.7 72.8,90.0" fill="#006C65"/><circle cx="34.0" cy="142.0" r="4" fill="#475569"/><circle cx="120.0" cy="48.0" r="4" fill="#475569"/></svg><span class="sch-l" style="left:-4.0%;top:45.2%;color:#475569"><span style="font-size:1.3em">=</span></span><span class="sch-l" style="left:20.0%;top:76.2%;color:#475569">$y$</span><span class="sch-l" style="left:82.7%;top:15.2%;color:#475569">$x$</span><span class="sch-l" style="left:73.3%;top:58.1%;color:#006C65">$\Delta(x-y)$</span></div>
</div>
</div>
<p class="schema-cap">Deux histoires, un seul propagateur. Sur chaque trait, la flèche suit la <b>charge</b>, qui va toujours de $y$ à $x$. L'antiparticule, elle, monte comme tout le monde vers le futur (petite flèche)&nbsp;: comme sa charge est négative, la flèche du trait remonte le temps.</p>
</div>

Une objection se présente. Hors du cône, l'ordre des dates dépend de l'observateur&nbsp;! Là où l'un raconte le voyage d'une particule, un autre, qui le croise à grande vitesse, raconte celui d'une antiparticule. Le symbole $T$ n'est-il pas mal défini&nbsp;? Il le serait, si les deux récits donnaient des nombres différents. Mais leur différence est le commutateur, et c'est justement là qu'il est nul. Les deux observateurs se disputent sur l'histoire, jamais sur le résultat.

### Anatomie du propagateur

La définition de $\Delta$ est claire, mais malcommode, avec ses deux morceaux et ses marches. Nous avons mieux à faire&nbsp;: montrer que $\Delta$ est une fonction de Green, puis [diviser au lieu de résoudre](#passer-aux-ondes-diviser-au-lieu-de-résoudre). Nous obtiendrons la formule qui servira le plus dans toutes les pages à venir.

L'équation est ici celle de Klein-Gordon, et son opérateur est $\partial\_t^2-\boldsymbol{\nabla}^2+m^2$. Appliquons-le à $\Delta$, en faisant varier $x$. Quand $x$ est nettement après $y$, ou nettement avant, $\Delta$ se réduit à l'un des deux $D$, qui est une somme d'ondes libres. Chacune vérifie l'équation, et le résultat est zéro. Comme pour Schrödinger, tout se joue à l'instant où l'aiguillage bascule.

Que se passe-t-il à cet instant&nbsp;? La valeur de $\Delta$ ne saute pas&nbsp;: les deux $D$ y sont égaux, c'est la micro-causalité. En revanche, leurs phases tournent en sens opposés, l'une en ${\mathrm{e}}^{-{\mathrm{i}} Et}$, l'autre en ${\mathrm{e}}^{+{\mathrm{i}} Et}$. C'est donc la **vitesse** qui change d'un seul coup. Or changer brusquement la vitesse d'une corde sans la déplacer, c'est exactement ce que fait un marteau. Nous tenons notre coup, et un petit calcul donne sa force&nbsp;:

<p>$$\left(\partial_t^2-\boldsymbol{\nabla}^2+m^2\right)\Delta(x-y) = -{\mathrm{i}}\,\delta^{(4)}(x-y)$$</p>

<details class="encadre calcul">
<summary class="encadre-titre">Mesurer la force du coup</summary>

Notons $t=x^0-y^0$ et $\boldsymbol{r}=\boldsymbol{x}-\boldsymbol{y}$. Dériver $D(x-y)$ par rapport au temps fait descendre $-{\mathrm{i}} E\_{\boldsymbol{p}}$, qui simplifie le $1/2E\_{\boldsymbol{p}}$. En $t=0$, toutes les ondes se retrouvent à parts égales, et leur somme est un pic&nbsp;:

<p>$$\partial_tD(x-y) = \frac{-{\mathrm{i}}}{2}\int\!\frac{{\mathrm{d}}^3p}{(2\pi)^3}\;{\mathrm{e}}^{{\mathrm{i}}\boldsymbol{p}\cdot\boldsymbol{r}} = -\frac{{\mathrm{i}}}{2}\,\delta^{(3)}(\boldsymbol{r})$$</p>

Pour $D(y-x)$, la phase tourne dans l'autre sens, et l'on trouve $+\frac{{\mathrm{i}}}{2}\delta^{(3)}(\boldsymbol{r})$. En passant d'avant à après, la vitesse saute donc de

<p>$$-\frac{{\mathrm{i}}}{2}\,\delta^{(3)}(\boldsymbol{r})-\frac{{\mathrm{i}}}{2}\,\delta^{(3)}(\boldsymbol{r}) = -{\mathrm{i}}\,\delta^{(3)}(\boldsymbol{r})$$</p>

La dérivée d'une marche est un pic&nbsp;: la dérivée seconde de $\Delta$ contient $-{\mathrm{i}}\\,\delta(t)\\,\delta^{(3)}(\boldsymbol{r})$, et c'est le membre de droite annoncé.

</details>

Passons aux ondes. Sur ${\mathrm{e}}^{-{\mathrm{i}} p\cdot x}$, dériver deux fois par rapport au temps multiplie par $-(p^0)^2$, et $-\boldsymbol{\nabla}^2$ multiplie par $\boldsymbol{p}^2$. L'opérateur devient le nombre $-(p^0)^2+\boldsymbol{p}^2+m^2$, c'est-à-dire ${-(p^2-m^2)}$. Le coup, lui, a le poids $-{\mathrm{i}}$ sur toutes les ondes. Il ne reste qu'à diviser&nbsp;:

<p>$$-(p^2-m^2)\,\Delta(p) = -{\mathrm{i}}\quad\Longrightarrow\quad\Delta(p) = \frac{{\mathrm{i}}}{p^2-m^2}$$</p>

Presque. Cette division est impossible quand $p^2=m^2$, et il faut dire comment contourner l'obstacle. C'est le rôle du ${\mathrm{i}}\varepsilon$, que nous allons expliquer tout de suite.

<div class="bloc bloc-theo">
<div class="bloc-titre">Propagateur de Feynman en impulsion</div>

<p>$$\Delta(p) = \frac{{\mathrm{i}}}{p^2-m^2+{\mathrm{i}}\varepsilon}$$</p>

<p>$$\Delta(x-y) = \int\!\frac{{\mathrm{d}}^4p}{(2\pi)^4}\;\Delta(p)\;{\mathrm{e}}^{-{\mathrm{i}} p\cdot(x-y)}$$</p>

</div>

Comptez les intégrales&nbsp;: il y en a quatre, alors que $D$ n'en avait que trois. Dans $D$, l'énergie était imposée par l'impulsion, $p^0=E\_{\boldsymbol{p}}$. Ici, $p^0$ est une variable libre, qui prend toutes les valeurs. Et les marches $\theta$ ont disparu. Nous avons déjà vu ce tour de passe-passe avec le propagateur retardé&nbsp;: sa marche s'était cachée dans [la position des pôles](#les-pôles-encodent-la-causalité), et l'intégrale sur l'énergie la faisait réapparaître. C'est la même chose ici, avec $p^0$ dans le rôle de $E$. Une seule différence&nbsp;: il y a maintenant deux marches à cacher, donc deux sortes de pôles à placer.

À $\boldsymbol{p}$ fixé, le dénominateur vaut $(p^0)^2-E\_{\boldsymbol{p}}^2+{\mathrm{i}}\varepsilon$. Il s'annule en deux points, $p^0=\pm E\_{\boldsymbol{p}}$&nbsp;: la note du champ est sa masse. Le ${\mathrm{i}}\varepsilon$ les écarte de l'axe de façon **panachée**, l'énergie positive vers le bas, l'énergie négative vers le haut. Il le faut bien. Après $y$, on referme la boucle par en bas, et l'on veut y trouver la particule. Avant $y$, on la referme par en haut, et l'on veut y trouver l'antiparticule. Il faut donc un pôle de chaque côté. Si les deux étaient en bas, on retrouverait le propagateur retardé, muet avant le coup.

<div class="schema">
<div class="sch-wrap">
<div class="sch-fig" style="--w:300px">
<p style="margin:0 0 .4em;text-align:center"><b>Antiparticule</b>, $x^0\lt y^0$</p>
<div style="position:relative"><svg viewBox="0 0 300 272" role="img" aria-label="La boucle se referme par en haut et attrape le pôle d’énergie négative." style="display:block;width:100%;height:auto"><linearGradient id="fy-av" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#970E53" stop-opacity="0"/><stop offset=".35" stop-color="#970E53" stop-opacity=".09"/><stop offset="1" stop-color="#970E53" stop-opacity=".42"/></linearGradient><radialGradient id="fy-avb" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFE3A8"/><stop offset=".55" stop-color="#E8A13A"/><stop offset="1" stop-color="#E8A13A"/></radialGradient><rect x="14" y="136" width="256" height="110" rx="12" fill="url(#fy-av)"/><path d="M250 136A108 108 0 0 0 34 136Z" fill="#004D80" fill-opacity=".07"/><polyline points="142.0,264.0 142.0,227.0" fill="none" stroke="#94A3B8" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><polyline points="142.0,205.0 142.0,69.0" fill="none" stroke="#94A3B8" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><polyline points="142.0,47.0 142.0,14.0" fill="none" stroke="#94A3B8" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><polyline points="8.0,136.0 284.0,136.0" fill="none" stroke="#94A3B8" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><polygon points="142.0,6.5 146.0,16.1 138.0,16.1" fill="#94A3B8"/><polygon points="292.5,136.0 282.9,140.0 282.9,132.0" fill="#94A3B8"/><path d="M34 136H250A108 108 0 0 0 34 136" stroke="#004D80" stroke-width="2.8" fill="none" stroke-linejoin="round"/><polygon points="132.0,136.0 118.0,141.8 118.0,130.2" fill="#004D80"/><polygon points="219.6,60.5 233.0,67.5 224.2,74.9" fill="#004D80"/><polygon points="54.1,72.7 58.7,58.3 67.5,65.7" fill="#004D80"/><circle cx="194" cy="156" r="5.5" fill="#fff" stroke="#C2700A" stroke-width="1.8"/><path d="M95.5 125.5A11 11 0 1 0 81.0 122.3" stroke="#C2700A" stroke-width="1.5" fill="none"/><polygon points="83.6,126.0 76.4,121.4 81.7,117.7" fill="#C2700A"/><circle cx="90.0" cy="116.0" r="5.5" fill="url(#fy-avb)"/></svg><span class="sch-l s" style="left:50.3%;top:5.1%;color:#475569">$\mathrm{Im}\,p^0$</span><span class="sch-l e" style="left:99.3%;top:55.5%;color:#475569">$\mathrm{Re}\,p^0$</span><span class="sch-l" style="left:47.3%;top:21.3%;color:#004D80">elle s'éteint</span><span class="sch-l" style="left:47.3%;top:79.4%;color:#970E53">l'exponentielle explose</span><span class="sch-l" style="left:64.7%;top:66.5%;color:#8A4B00">$E_{\boldsymbol{p}}-\mathrm{i}\varepsilon$</span><span class="sch-l" style="left:32.0%;top:33.5%;color:#8A4B00">$-E_{\boldsymbol{p}}+\mathrm{i}\varepsilon$</span></div>
</div>
<div class="sch-fig" style="--w:300px">
<p style="margin:0 0 .4em;text-align:center"><b>Particule</b>, $x^0\gt y^0$</p>
<div style="position:relative"><svg viewBox="0 0 300 272" role="img" aria-label="La boucle se referme par en bas et attrape le pôle d’énergie positive." style="display:block;width:100%;height:auto"><linearGradient id="fy-ap" x1="0" x2="0" y1="1" y2="0"><stop offset="0" stop-color="#970E53" stop-opacity="0"/><stop offset=".35" stop-color="#970E53" stop-opacity=".09"/><stop offset="1" stop-color="#970E53" stop-opacity=".42"/></linearGradient><radialGradient id="fy-apb" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFE3A8"/><stop offset=".55" stop-color="#E8A13A"/><stop offset="1" stop-color="#E8A13A"/></radialGradient><rect x="14" y="26" width="256" height="110" rx="12" fill="url(#fy-ap)"/><path d="M250 136A108 108 0 0 1 34 136Z" fill="#004D80" fill-opacity=".07"/><polyline points="142.0,264.0 142.0,225.0" fill="none" stroke="#94A3B8" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><polyline points="142.0,203.0 142.0,67.0" fill="none" stroke="#94A3B8" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><polyline points="142.0,45.0 142.0,14.0" fill="none" stroke="#94A3B8" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><polyline points="8.0,136.0 284.0,136.0" fill="none" stroke="#94A3B8" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><polygon points="142.0,6.5 146.0,16.1 138.0,16.1" fill="#94A3B8"/><polygon points="292.5,136.0 282.9,140.0 282.9,132.0" fill="#94A3B8"/><path d="M34 136H250A108 108 0 0 1 34 136" stroke="#004D80" stroke-width="2.8" fill="none" stroke-linejoin="round"/><polygon points="132.0,136.0 118.0,141.8 118.0,130.2" fill="#004D80"/><polygon points="219.6,211.5 224.2,197.1 233.0,204.5" fill="#004D80"/><polygon points="54.1,199.3 67.5,206.3 58.7,213.7" fill="#004D80"/><path d="M199.5 146.5A11 11 0 1 1 185.0 149.7" stroke="#C2700A" stroke-width="1.5" fill="none"/><polygon points="187.6,146.0 185.7,154.3 180.4,150.6" fill="#C2700A"/><circle cx="194.0" cy="156.0" r="5.5" fill="url(#fy-apb)"/><circle cx="90" cy="116" r="5.5" fill="#fff" stroke="#C2700A" stroke-width="1.8"/></svg><span class="sch-l s" style="left:50.3%;top:5.1%;color:#475569">$\mathrm{Im}\,p^0$</span><span class="sch-l e" style="left:99.3%;top:44.5%;color:#475569">$\mathrm{Re}\,p^0$</span><span class="sch-l" style="left:47.3%;top:78.7%;color:#004D80">elle s'éteint</span><span class="sch-l" style="left:47.3%;top:20.6%;color:#970E53">l'exponentielle explose</span><span class="sch-l" style="left:64.7%;top:66.5%;color:#8A4B00">$E_{\boldsymbol{p}}-\mathrm{i}\varepsilon$</span><span class="sch-l" style="left:32.0%;top:33.5%;color:#8A4B00">$-E_{\boldsymbol{p}}+\mathrm{i}\varepsilon$</span></div>
</div>
</div>
<p class="schema-cap">Le même jeu que tout à l'heure, mais un pôle est passé au-dessus de l'axe. Pour $x$ avant $y$, on referme en haut et l'on attrape $-E_{\boldsymbol{p}}$, une antiparticule. Pour $x$ après $y$, on referme en bas et l'on attrape $+E_{\boldsymbol{p}}$, une particule. Il n'y a plus de silence&nbsp;: chaque côté a sa note.</p>
</div>

<details class="encadre calcul">
<summary class="encadre-titre">Vérifier en faisant l'intégrale sur l'énergie</summary>

Avec $t=x^0-y^0\gt 0$, on referme par en bas, dans le sens horaire. Le dénominateur se factorise en $(p^0-E\_{\boldsymbol{p}})(p^0+E\_{\boldsymbol{p}})$, et le pôle $p^0=E\_{\boldsymbol{p}}$ donne

<p>$$\begin{aligned}\int\!\frac{{\mathrm{d}} p^0}{2\pi}\,\frac{{\mathrm{i}}\,{\mathrm{e}}^{-{\mathrm{i}} p^0t}}{(p^0)^2-E_{\boldsymbol{p}}^2+{\mathrm{i}}\varepsilon} &= \frac{-2\pi{\mathrm{i}}}{2\pi}\cdot\frac{{\mathrm{i}}\,{\mathrm{e}}^{-{\mathrm{i}} E_{\boldsymbol{p}}t}}{2E_{\boldsymbol{p}}}\\[4pt] &= \frac{{\mathrm{e}}^{-{\mathrm{i}} E_{\boldsymbol{p}}t}}{2E_{\boldsymbol{p}}}\end{aligned}$$</p>

Il reste l'intégrale sur $\boldsymbol{p}$, et l'on reconnaît $D(x-y)$, y compris le fameux facteur $1/2E\_{\boldsymbol{p}}$. Pour $t\lt 0$, on referme par en haut, on attrape l'autre pôle, et l'on trouve $D(y-x)$.

</details>

Faut-il s'inquiéter de cette énergie négative&nbsp;? Regardez ce que le pôle du haut fabrique. Avec $p^0=-E\_{\boldsymbol{p}}$ et $t$ négatif, la phase vaut ${\mathrm{e}}^{-{\mathrm{i}}p^0t}={\mathrm{e}}^{-{\mathrm{i}}E\_{\boldsymbol{p}}|t|}$. C'est une honnête antiparticule, d'énergie **positive**, qui voyage pendant la durée $|t|$, de $x$ vers $y$. Les deux signes moins se compensent&nbsp;: une énergie négative qui remonte le temps est une énergie positive qui le descend.

La formule se lit alors d'un coup d'œil. Son dénominateur mesure de combien on s'écarte de la relation $p^2=m^2$, celle des vraies particules. Tout près, $\Delta$ est immense, et le champ transporte volontiers cette impulsion. Loin, il rechigne. Et comme $p^2$ et $m$ sont les mêmes pour tous, aucun observateur n'apparaît&nbsp;: les deux histoires, dont chacun discutait l'ordre, tiennent désormais dans une seule fraction.

<div class="encadre anecdote">
<div class="encadre-titre">Stückelberg, l'oublié de Genève</div>

Le propagateur qui panache passé et futur, l'antiparticule comme particule remontant le temps, et même les débuts de la renormalisation&nbsp;: Ernst Stückelberg avait tout cela au début des années 1940, à Genève. Il publiait en français, dans une revue suisse, avec des notations de son invention. On raconte qu'après une conférence de Feynman au CERN, voyant Stückelberg s'éloigner seul avec son chien, Feynman aurait dit&nbsp;: «&nbsp;C'est lui qui a fait le travail, et il s'en va seul vers le soleil couchant&nbsp;; et me voilà, moi, couvert de gloire.&nbsp;»

</div>

### Yukawa&nbsp;: les forces comme échange de particules

Récoltons. Posons une source immobile de «&nbsp;charge&nbsp;» $g$ sur notre champ, comme une bille sur un matelas. Rien ne bouge, donc plus de dérivée par rapport au temps&nbsp;:

<p>$$\left(-\boldsymbol{\nabla}^2+m^2\right)\phi = g\,\delta^{(3)}(\boldsymbol{r})$$</p>

La réponse s'obtient en divisant, $\phi(\boldsymbol{q})=g/(\boldsymbol{q}^2+m^2)$, puis en revenant à l'espace ordinaire.

<details class="encadre calcul">
<summary class="encadre-titre">Revenir à l'espace ordinaire</summary>

Il faut additionner les ondes ${\mathrm{e}}^{{\mathrm{i}}\boldsymbol{q}\cdot\boldsymbol{r}}$ sur tous les vecteurs $\boldsymbol{q}$. Le poids $1/(\boldsymbol{q}^2+m^2)$ ne dépend que de la longueur $q$. Commençons donc par les directions, à longueur fixée. Le tour complet autour de $\boldsymbol{r}$ compte pour $2\pi$, et il reste l'angle $\theta$ entre $\boldsymbol{q}$ et $\boldsymbol{r}$. Avec $u=\cos\theta$&nbsp;:

<p>$$2\pi\int_{-1}^{1}{\mathrm{e}}^{{\mathrm{i}} qru}\,{\mathrm{d}} u = 2\pi\,\frac{{\mathrm{e}}^{{\mathrm{i}} qr}-{\mathrm{e}}^{-{\mathrm{i}} qr}}{{\mathrm{i}} qr} = 4\pi\,\frac{\sin(qr)}{qr}$$</p>

Reste à additionner les longueurs, avec l'élément de volume $q^2\\,{\mathrm{d}} q$. Un $q$ se simplifie&nbsp;:

<p>$$\begin{aligned}\int\!\frac{{\mathrm{d}}^3q}{(2\pi)^3}\,\frac{{\mathrm{e}}^{{\mathrm{i}}\boldsymbol{q}\cdot\boldsymbol{r}}}{\boldsymbol{q}^2+m^2} &= \frac{1}{2\pi^2r}\int_0^{\infty}\frac{q\,\sin(qr)}{q^2+m^2}\,{\mathrm{d}} q\\[4pt] &= \frac{1}{4\pi^2r}\int_{-\infty}^{\infty}\frac{q\,\sin(qr)}{q^2+m^2}\,{\mathrm{d}} q\end{aligned}$$</p>

La seconde ligne vient de ce que la fonction est paire&nbsp;: changer $q$ en $-q$ change deux signes, celui de $q$ et celui du sinus. On peut donc parcourir toute la droite, et diviser par deux.

On aimerait maintenant refermer la route par un grand demi-cercle, mais le sinus s'y oppose&nbsp;: il mélange ${\mathrm{e}}^{{\mathrm{i}} qr}$, qui s'éteint vers le haut, et ${\mathrm{e}}^{-{\mathrm{i}} qr}$, qui y explose. Ne gardons que la bonne exponentielle, dont le sinus est la partie imaginaire&nbsp;:

<p>$$\int_{-\infty}^{\infty}\frac{q\,\sin(qr)}{q^2+m^2}\,{\mathrm{d}} q = \text{Im}\int_{-\infty}^{\infty}\frac{q\,{\mathrm{e}}^{{\mathrm{i}} qr}}{q^2+m^2}\,{\mathrm{d}} q$$</p>

Cette fois, on peut [refermer par en haut](../../../../maths/complexes/contours/#route). On y attrape le pôle $q={\mathrm{i}} m$, de résidu $\frac12{\mathrm{e}}^{-mr}$. L'intégrale vaut $2\pi{\mathrm{i}}$ fois ce résidu, soit ${\mathrm{i}}\pi\\,{\mathrm{e}}^{-mr}$, et sa partie imaginaire est $\pi\\,{\mathrm{e}}^{-mr}$. En multipliant par $1/4\pi^2r$, il reste

<p>$$\int\!\frac{{\mathrm{d}}^3q}{(2\pi)^3}\,\frac{{\mathrm{e}}^{{\mathrm{i}}\boldsymbol{q}\cdot\boldsymbol{r}}}{\boldsymbol{q}^2+m^2} = \frac{{\mathrm{e}}^{-mr}}{4\pi r}$$</p>

On peut aussi se contenter de vérifier&nbsp;: pour $r\neq0$, $-\frac1r(r\phi)\'\'+m^2\phi=0$ est bien satisfaite, et tout près de l'origine, on retrouve $1/4\pi r$, la réponse à un coup.

</details>

Nous connaissons la forme du creux&nbsp;: à la distance $r$ de la bille, le matelas est enfoncé de $\phi(r)=g\\,{\mathrm{e}}^{-mr}/4\pi r$. Où est la force&nbsp;? Posons une seconde bille, identique, à cette distance. Sur un matelas plat, elle ferait son propre creux, toujours le même, où qu'on la pose. Mais ici le matelas est déjà enfoncé, et elle descend de $\phi(r)$ **en plus**. Or un poids qui descend libère de l'énergie&nbsp;: son poids, multiplié par la hauteur perdue. La charge $g$ joue le rôle du poids, et l'énergie du couple est plus basse de $g\\,\phi(r)$ que si les deux billes étaient très loin l'une de l'autre.

<details class="encadre calcul">
<summary class="encadre-titre">Et la première bille&nbsp;? Et le matelas&nbsp;?</summary>

L'objection est juste. La première bille s'enfonce elle aussi, dans le creux de la seconde, et le matelas, plus étiré, réclame son dû. Faisons les comptes. Notons $J$ l'ensemble des sources, ici un pic de Dirac de poids $g$ sur chaque bille. L'énergie totale est celle du matelas, moins celle que libèrent les poids&nbsp;:

<p>$$E = \underbrace{\frac12\int\!\left[(\boldsymbol{\nabla}\phi)^2+m^2\phi^2\right]{\mathrm{d}}^3r}_{\text{matelas}}\;-\;\underbrace{\int\! J\,\phi\;{\mathrm{d}}^3r}_{\text{poids}}$$</p>

À l'équilibre, le champ vérifie $(-\boldsymbol{\nabla}^2+m^2)\\,\phi=J$. Multiplions par $\phi$ et intégrons, par parties pour le premier terme&nbsp;: le crochet a la même intégrale que $J\phi$. Le matelas garde donc exactement la moitié de ce que les poids ont libéré, comme un ressort au bout duquel on accroche une masse. Il reste

<p>$$E = -\frac12\int\! J\,\phi\;{\mathrm{d}}^3r$$</p>

Chaque bille est enfoncée de son propre creux, $\phi\_0$, et de celui de l'autre, $\phi(r)$. Les deux billes comptent autant, et le facteur 2 compense le $\frac12$&nbsp;:

<p>$$E = -\frac12\times2\,g\left[\phi_0+\phi(r)\right] = -g\,\phi_0-g\,\phi(r)$$</p>

Le premier terme ne dépend pas de la distance&nbsp;: il ne pousse ni ne tire. (Pour une bille ponctuelle, il est même infini, et c'est une autre histoire.) Le second est celui que nous cherchions. Ce que gagne la première bille paie tout juste l'étirement du matelas.

</details>

Cette énergie ne dépend que de la distance. C'est donc un potentiel, $V(r)=-g\\,\phi(r)$&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">Potentiel de Yukawa</div>

<p>$$V(r) = -\frac{g^2}{4\pi}\,\frac{{\mathrm{e}}^{-mr}}{r}$$</p>

</div>

Il est d'autant plus bas que les billes sont proches. Laissées libres, elles roulent l'une vers l'autre, sans se toucher et sans se connaître&nbsp;: chacune ne sent que la pente du matelas sous elle. Voilà ce qu'est une force.

<div class="dyn-fig">
<div class="fig-titre">Deux billes sur un matelas</div>
<div class="tq-yukawa"></div>
<p class="dyn-cap">La hauteur de la nappe est la valeur du champ, dans un plan qui passe par les deux sources. Chacune creuse le champ, et l'énergie est plus basse quand elles sont proches&nbsp;: elles s'attirent. Écartez-les, ou augmentez la masse du champ&nbsp;: le creux devient plus étroit, et la force s'éteint dès que l'écart dépasse $1/m$.</p>
</div>

Regardez ce que dit cette formule&nbsp;:

- **La portée est $1/m$**, soit $\hbar/mc$. La portée d'une force est l'inverse de la masse du champ qui la transmet.
- **Si $m=0$**, on retrouve $1/r$&nbsp;: la loi de Coulomb. Si l'électricité et la gravitation agissent à l'autre bout de l'Univers, c'est que leurs messagers n'ont pas de masse.
- Entre charges identiques, l'échange d'un scalaire est **attractif**. Pour un messager de spin&nbsp;1, comme le photon, il est répulsif&nbsp;; de spin&nbsp;2, comme le graviton, de nouveau attractif.

<div class="schema">
<div class="sch-wrap">
<div class="sch-fig" style="--w:340px">
<div style="position:relative"><svg viewBox="0 0 340 260" role="img" aria-label="Deux particules échangent un quantum du champ et repartent déviées l’une vers l’autre." style="display:block;width:100%;height:auto"><radialGradient id="yk-q" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFD9A0"/><stop offset=".55" stop-color="#C2700A"/><stop offset="1" stop-color="#C2700A"/></radialGradient><polyline points="26.0,240.0 26.0,22.0" fill="none" stroke="#94A3B8" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><polygon points="26.0,12.5 30.0,22.1 22.0,22.1" fill="#94A3B8"/><polyline points="112.0,246.0 112.0,136.0" fill="none" stroke="#004D80" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><polygon points="112.0,178.5 117.0,190.8 107.0,190.8" fill="#004D80"/><polyline points="112.0,136.0 146.0,16.0" fill="none" stroke="#004D80" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><polygon points="132.6,63.3 134.1,76.4 124.4,73.7" fill="#004D80"/><polyline points="250.0,246.0 250.0,118.0" fill="none" stroke="#004D80" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><polygon points="250.0,168.6 255.0,180.8 245.0,180.8" fill="#004D80"/><polyline points="250.0,118.0 216.0,16.0" fill="none" stroke="#004D80" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><polygon points="229.1,55.3 237.7,65.3 228.2,68.5" fill="#004D80"/><polyline points="112.0,136.0 250.0,118.0" fill="none" stroke="#C2700A" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="7 6"/><circle cx="181.0" cy="127.0" r="8" fill="url(#yk-q)"/><circle cx="112.0" cy="136.0" r="5" fill="#475569"/><circle cx="250.0" cy="118.0" r="5" fill="#475569"/></svg><span class="sch-l" style="left:3.8%;top:8.5%;color:#475569">$t$</span><span class="sch-l" style="left:28.5%;top:53.1%;color:#475569">$g$</span><span class="sch-l" style="left:77.9%;top:46.2%;color:#475569">$g$</span><span class="sch-l" style="left:53.2%;top:59.2%;color:#C2700A">$\Delta(p)$</span><span class="sch-l" style="left:53.2%;top:38.5%;color:#C2700A">un quantum</span></div>
</div>
</div>
<p class="schema-cap">La version en mouvement&nbsp;: deux particules s'échangent un quantum du champ, et repartent déviées l'une vers l'autre. Chaque bout de la ligne porte un facteur $g$, la ligne elle-même un facteur $\Delta(p)$. Pour des sources lourdes, qui n'échangent pas d'énergie, il se réduit à $-{\mathrm{i}}/(\boldsymbol{q}^2+m^2)$.</p>
</div>

<div class="encadre anecdote">
<div class="encadre-titre">Une masse lue dans une portée</div>

En 1935, à Osaka, Hideki Yukawa a 27&nbsp;ans et dort mal. La force nucléaire a une portée d'environ 1,4&nbsp;fm, au-delà de laquelle elle disparaît brutalement. Une nuit, il comprend&nbsp;: c'est la signature d'un messager massif. Il divise $\hbar c=197$&nbsp;MeV·fm par 1,4&nbsp;fm, et prédit une particule de 140&nbsp;MeV environ, trois cents fois l'électron. En 1937, on trouve dans les rayons cosmiques une particule de presque la bonne masse. Fausse piste&nbsp;: c'est le muon, qui se moque de la force nucléaire («&nbsp;Qui a commandé ça&nbsp;?&nbsp;», demanda Rabi). Le vrai messager, le pion, est découvert en 1947. Sa masse&nbsp;: 139,6&nbsp;MeV.

</div>

<div class="tableau-large">

| messager | masse | portée | force |
|:--|:--|:--|:--|
| photon | 0 | infinie | électromagnétique |
| pion | 140 MeV | 1,4 fm | nucléaire |
| $W$, $Z$ | 80 et 91 GeV | 0,002 fm | faible |
| gluon | 0 | confinée | forte |

</div>

L'interaction faible n'est donc pas faible en elle-même. Elle est **courte**. Quant à la dernière ligne, elle rappelle que notre raisonnement suppose un couplage modéré. Les gluons, qui interagissent entre eux, jouent un autre jeu ([partie&nbsp;20](../tqc17/)).

### Particules réelles, particules virtuelles

La ligne en tirets est-elle une particule&nbsp;? Soyons précis.

- Une **particule réelle** est une excitation du champ. Elle vérifie $p^2=m^2$, va aussi loin qu'elle veut et fait «&nbsp;clic&nbsp;» dans un détecteur.
- Une **particule virtuelle** est un morceau d'un calcul, une ligne interne. Son $p^2$ prend toutes les valeurs, on intègre dessus. Elle ne fait jamais «&nbsp;clic&nbsp;».

On lit partout que la particule virtuelle «&nbsp;emprunte de l'énergie au vide, à condition de la rendre assez vite&nbsp;». C'est une image, et elle trompe. À chaque nœud d'un diagramme, l'énergie est **exactement** conservée. Ce que la ligne interne ne respecte pas, c'est la relation $p^2=m^2$. On peut faire les comptes autrement, en découpant le processus en étapes datées&nbsp;; les intermédiaires ont alors la bonne masse, mais le bilan d'énergie de l'étape est faux, et la formule la pénalise d'autant. Deux comptabilités, un seul total. Dans aucune des deux n'apparaît à la fois une vraie particule et une vraie tricherie.

Plus $p^2$ s'éloigne de $m^2$, plus $\Delta(p)$ est petit&nbsp;: la nature tolère l'écart, et le fait payer.

## À retenir

1. La fonction de Green $G(x,x\')$ est l'effet en $x$ d'un coup unité donné en $x\'$. Toute autre réponse en est une somme&nbsp;: $G$ est l'inverse de l'opérateur.
2. En Fourier, $G=1/L(k)$. Ses **pôles** sont les notes du système, énergies ou masses.
3. Le ${\mathrm{i}}\varepsilon$ encode le sens du temps.
4. Dyson&nbsp;: le propagateur exact est la somme des vols libres entrecoupés de chocs. Sommée, la série déplace le pôle.
5. La causalité exige que les commutateurs s'annulent hors du cône, et cela impose les antiparticules.
6. $\Delta(p)={\mathrm{i}}/(p^2-m^2+{\mathrm{i}}\varepsilon)$&nbsp;: particules vers le futur, antiparticules vers le passé.
7. Une force est l'échange d'un quantum&nbsp;; sa portée est $1/m$.

<div class="encadre pieges">
<div class="encadre-titre">Pièges</div>

- $D(x-y)$ et $\Delta(x-y)$ sont deux objets différents. Le second est ordonné dans le temps, et c'est lui qui apparaît dans les diagrammes.
- Ce n'est pas l'amplitude qui s'annule hors du cône, c'est le commutateur. Une corrélation n'est pas un message.
- Une fonction de Green n'est pas unique&nbsp;: elle dépend des conditions aux limites. Le ${\mathrm{i}}\varepsilon$ les choisit.
- Les chocs de la série de Dyson ne sont pas des évènements que l'on pourrait filmer. Ce sont les termes d'une somme.
- «&nbsp;La portée est courte parce que l'énergie est empruntée&nbsp;» donne le bon ordre de grandeur, par un raisonnement faux.

</div>

**Et maintenant&nbsp;?** Nous avons l'amplitude d'un vol libre et l'idée qu'une interaction est une suite de vols et de chocs. Il manque une méthode pour n'oublier aucun terme et n'en compter aucun deux fois. La [partie&nbsp;7](../tqc7/) la donne, et elle tient dans un dessin.

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../tqc5/">‹ Partie 5</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../tqc7/">Partie 7 ›</a>
</nav>

<script src="/js/legendes.js"></script>
<script src="/js/dynsys.js"></script>
<script src="/js/tqc/commun.js"></script>
<script src="/js/tqc/tqc6.js"></script>
<script type="module" src="/js/tqc/tqc6-3d.js"></script>
