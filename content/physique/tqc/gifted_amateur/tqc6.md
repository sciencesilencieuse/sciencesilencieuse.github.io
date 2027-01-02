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

Voilà pourquoi on la retrouve dans toute la physique. Elle reviendra sous ce visage d'inverse dans la [partie&nbsp;9](../tqc9/#larsenal-gaussien).

Encore un mot sur les poteaux&nbsp;: si on les déplace, la tente change. L'équation ne suffit donc pas à fixer $G$, il faut aussi dire ce qui se passe aux bords. Quand les bords sont très loin et que le milieu est le même partout, tout se simplifie&nbsp;: déplacer la source déplace la réponse d'autant, et $G$ ne dépend plus que de l'écart $x-x\'$.

<details class="encadre calcul">
<summary class="encadre-titre">Le produit de convolution</summary>

Dans ce cas, la formule de tout à l'heure devient

<p>$$\phi(x) = \int G(x-x')\,f(x')\,{\mathrm{d}} x'$$</p>

C'est le **produit de convolution** de $G$ et de $f$, que l'on note $\phi=G*f$. La recette se lit à voix haute&nbsp;: en chaque point $x\'$, posez une copie de $G$, dilatée en hauteur par la valeur $f(x\')$, puis additionnez toutes les copies. La source $f$ dit où et combien, $G$ dit quelle forme. C'est la symphonie du début, où chaque note traîne derrière elle une copie de l'écho de la salle.

Un coup unité ne pose qu'une seule copie&nbsp;: $G*\delta=G$. Le Dirac est le «&nbsp;1&nbsp;» de ce produit.

On retrouve la même opération dans la [multiplication des polynômes](../../../../maths/algebre/fft/), et même dans celle que l'on pose à l'école.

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

Ce ${\mathrm{i}}\varepsilon$ semble une ruse de comptable. Il porte en réalité un secret. Refaisons le chemin inverse, de l'énergie vers le temps&nbsp;:

<p>$$G^+(\tau) = \int\frac{{\mathrm{d}} E}{2\pi}\;{\mathrm{e}}^{-{\mathrm{i}} E\tau}\,G^+(E)$$</p>

L'intégrale court le long de l'axe réel. On peut la refermer par un grand demi-cercle dans le plan complexe, à condition que l'exponentielle y soit minuscule&nbsp;: ce détour ne coûte alors rien. Et une boucle fermée ne compte que les pôles qu'elle entoure.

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
<div class="tqc-fig" style="max-width:520px"><img src="/decomprop.png" alt="Le propagateur exact est la somme de propagations libres entrecoupées de zéro, un, deux chocs"></div>
<p class="schema-cap">Chaque terme est un dessin. Une ligne est un vol libre $G_0$, une boule est un choc $V$. Voici, sans le dire, les premiers <b>diagrammes de Feynman</b>.</p>
</div>

Si l'obstacle est faible, chaque choc supplémentaire multiplie par un petit nombre. Deux ou trois termes suffisent alors pour une excellente approximation&nbsp;: c'est la **théorie des perturbations**.

Et si l'on veut les garder tous&nbsp;? D'un terme au suivant, on multiplie toujours par la même chose, $G\_0V$. C'est une série géométrique, comme $1+x+x^2+\dots=\frac1{1-x}$. On peut donc la sommer d'un coup&nbsp;:

<p>$$G = \frac{1}{1-G_0V}\,G_0 = \frac{1}{G_0^{-1}-V}$$</p>

<div class="schema">
<div class="tqc-fig" style="max-width:560px"><img src="/formuledyson.png" alt="La série de Dyson écrite avec des dessins et sommée comme une série géométrique"></div>
<p class="schema-cap">La même somme, en images. Une infinité de chocs ne fait finalement que <b>déplacer le pôle</b>.</p>
</div>

Voyons-le sur le cas le plus simple&nbsp;: une seule note $E\_0$, et un obstacle qui vaut partout le même nombre $v$. Le propagateur libre est $G\_0=1/(E-E\_0)$, et la série s'écrit

<p>$$\begin{aligned}G &= \frac{1}{E-E_0}+\frac{v}{(E-E_0)^2}+\frac{v^2}{(E-E_0)^3}+\dots\\[4pt] &= \frac{1}{E-E_0-v}\end{aligned}$$</p>

Comparez bien les deux lignes. En haut, chaque terme s'emballe en $E\_0$, l'ancienne note, et de plus en plus violemment. En bas, la somme s'emballe en $E\_0+v$, la nouvelle note, et il ne se passe plus rien en $E\_0$. Aucun terme, pris seul, ne sait que la note a changé. **Il faut une infinité de chocs pour déplacer un pôle.**

Retenez cette observation. Traverser un milieu où l'on se cogne sans arrêt ne change pas la nature de la particule, mais sa note. Et la note d'une particule au repos, $E=mc^2$, c'est sa masse. La [partie&nbsp;12](../tqc11/) en fera la **renormalisation**.

## Propagateurs et champs

### L'amplitude élémentaire

Pour un champ, on ne suit plus une particule&nbsp;: on en **crée** une au point $y$, on tente de la **détruire** au point $x$.

<p>$$D(x-y) = \langle 0\vert \hat{\phi}(x)\,\hat{\phi}(y)\vert 0\rangle$$</p>

Remplaçons chaque champ par ses modes. Parmi les quatre produits, un seul survit, ${\hat{a}}\_{\boldsymbol{p}}{\hat{a}^\dagger}\_{\boldsymbol{q}}$&nbsp;: créer d'abord, détruire ensuite. Il donne

<p>$$D(x-y) = \int\!\frac{{\mathrm{d}}^3p}{(2\pi)^3\,2E_{\boldsymbol{p}}}\;{\mathrm{e}}^{-{\mathrm{i}} p\cdot(x-y)}$$</p>

Notez d'où vient ce résultat&nbsp;: du commutateur $\[{\hat{a}},{\hat{a}^\dagger}\]$. **Si créer et détruire commutaient, rien ne se propagerait jamais.**

### Causalité

Regardons $D$ pour deux points hors d'atteinte, à un même instant, séparés de $r$. On trouve $D\sim{\mathrm{e}}^{-mr}$. Petit, mais pas nul. Notre vieille inquiétude de la [partie&nbsp;3](../tqc3/) est revenue&nbsp;: le champ franchit-il le cône de lumière&nbsp;?

Demandons-nous ce qui serait vraiment scandaleux. Que deux mesures éloignées soient **corrélées** n'a rien de choquant&nbsp;: deux gants séparés le sont aussi. Ce qui ruinerait la relativité, c'est que faire quelque chose en $y$ **change** ce que l'on peut observer en $x$. Une mesure en $y$ ignore une mesure en $x$ si, et seulement si, leur ordre n'importe pas. La bonne question porte donc sur le commutateur&nbsp;:

<p>$$[\hat{\phi}(x),\hat{\phi}(y)] = D(x-y)-D(y-x)$$</p>

Deux termes. Aller de $y$ à $x$, moins aller de $x$ à $y$. Si les deux points sont séparés d'un intervalle de genre espace, un observateur bien choisi les voit simultanés, et une simple rotation d'un demi-tour échange $x$ et $y$. Les deux termes sont donc égaux, et leur différence est nulle.

<div class="bloc bloc-theo">
<div class="bloc-titre">Micro-causalité</div>

<p>$$[\hat{\phi}(x),\hat{\phi}(y)] = 0\quad\text{hors du cône de lumière}$$</p>

</div>

À l'intérieur du cône, l'argument tombe&nbsp;: aucune rotation n'échange le passé et le futur. Le commutateur n'y est pas nul, et c'est heureux, sinon rien n'agirait sur rien.

<div class="encadre">
<div class="encadre-titre">La raison d'être des antiparticules</div>

Refaisons ce raisonnement pour un champ complexe. Le premier terme est l'amplitude d'une **particule** allant de $y$ à $x$. Le second, celle d'une **antiparticule** allant de $x$ à $y$. Chacune, seule, viole la causalité. Ensemble, elles s'annulent, à condition d'avoir exactement la même masse.

Sans antiparticules, on pourrait envoyer des messages dans le passé. L'antimatière est le prix de la causalité. (C'est le sujet d'une merveilleuse conférence de Feynman, [*The reason for antiparticles*](https://scispace.com/pdf/elementary-particles-and-the-laws-of-physics-the-reason-for-qvzqjmen7f.pdf).)

</div>

### Le propagateur de Feynman

Nous voulons un seul objet qui raconte les deux histoires. Quand $x$ est après $y$, une particule créée en $y$ meurt en $x$. Quand $y$ est après $x$, une antiparticule créée en $x$ meurt en $y$. Dans les deux cas, une charge $+1$ quitte $y$ et arrive en $x$&nbsp;: perdre $-1$ ici ou gagner $+1$ là, c'est la même chose.

<div class="bloc bloc-def">
<div class="bloc-titre">Propagateur de Feynman</div>

<p>$$\Delta(x-y) = \langle 0\vert T\,\hat{\psi}(x)\,\hat{\psi}^\dagger(y)\vert 0\rangle$$</p>

Le symbole $T$ range les opérateurs par ordre chronologique, le plus ancien à droite&nbsp;:

<p>$$\Delta = \theta(x^0-y^0)\,D(x-y)+\theta(y^0-x^0)\,D(y-x)$$</p>

</div>

Quel que soit l'ordre des dates, on crée d'abord, on détruit ensuite.

<div class="schema">
<div class="tqc-fig" style="max-width:600px"><img src="/propfeynman.png" alt="Une particule allant de y à x plus une antiparticule allant de x à y donnent un seul propagateur"></div>
<p class="schema-cap">Deux histoires, un seul propagateur. Sur le dessin, la flèche suit la <b>charge</b>, pas le mouvement&nbsp;: elle remonte le temps pour une antiparticule.</p>
</div>

Une objection se présente. Hors du cône, l'ordre des dates dépend de l'observateur&nbsp;! Le symbole $T$ n'est-il pas mal défini&nbsp;? Il le serait, si les deux ordres donnaient des résultats différents. Mais c'est justement là que le commutateur est nul. Tout se tient.

### Anatomie du propagateur

En espace des impulsions, on obtient la formule la plus utile du livre. Sa recette tient en une ligne&nbsp;: c'est $1/L(k)$, avec l'opérateur de Klein-Gordon.

<div class="bloc bloc-theo">
<div class="bloc-titre">Propagateur de Feynman</div>

<p>$$\Delta(p) = \frac{{\mathrm{i}}}{p^2-m^2+{\mathrm{i}}\varepsilon}$$</p>

<p>$$\Delta(x-y) = \int\!\frac{{\mathrm{d}}^4p}{(2\pi)^4}\;\Delta(p)\;{\mathrm{e}}^{-{\mathrm{i}} p\cdot(x-y)}$$</p>

</div>

Les pôles sont en $p^0=\pm E\_{\boldsymbol{p}}$&nbsp;: la note du champ est sa masse. Le ${\mathrm{i}}\varepsilon$ les déplace de façon **panachée**&nbsp;: celui d'énergie positive descend, celui d'énergie négative monte.

<div class="schema">
<div class="tqc-fig" style="max-width:500px"><img src="/contourfeynman.png" alt="Dans le plan complexe de l&#x27;énergie, un pôle sous l&#x27;axe à droite et un pôle au-dessus à gauche, avec les deux contours possibles"></div>
<p class="schema-cap">Pour $x$ après $y$, on referme en bas et l'on attrape $+E_{\boldsymbol{p}}$, une particule vers le futur. Pour $x$ avant $y$, on referme en haut et l'on attrape $-E_{\boldsymbol{p}}$, une antiparticule.</p>
</div>

<details class="encadre calcul">
<summary class="encadre-titre">Vérifier en faisant l'intégrale sur l'énergie</summary>

Avec $t=x^0-y^0\gt 0$, on referme par en bas, dans le sens horaire. Le dénominateur se factorise en $(p^0-E\_{\boldsymbol{p}})(p^0+E\_{\boldsymbol{p}})$, et le pôle $p^0=E\_{\boldsymbol{p}}$ donne

<p>$$\int\!\frac{{\mathrm{d}} p^0}{2\pi}\,\frac{{\mathrm{i}}\,{\mathrm{e}}^{-{\mathrm{i}} p^0t}}{(p^0)^2-E_{\boldsymbol{p}}^2+{\mathrm{i}}\varepsilon} = \frac{-2\pi{\mathrm{i}}}{2\pi}\cdot\frac{{\mathrm{i}}\,{\mathrm{e}}^{-{\mathrm{i}} E_{\boldsymbol{p}}t}}{2E_{\boldsymbol{p}}} = \frac{{\mathrm{e}}^{-{\mathrm{i}} E_{\boldsymbol{p}}t}}{2E_{\boldsymbol{p}}}$$</p>

Il reste l'intégrale sur $\boldsymbol{p}$, et l'on reconnaît $D(x-y)$, y compris le fameux facteur $1/2E\_{\boldsymbol{p}}$. Pour $t\lt 0$, on referme par en haut, on attrape l'autre pôle, et l'on trouve $D(y-x)$.

</details>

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

Sur les angles, l'intégrale de ${\mathrm{e}}^{{\mathrm{i}}\boldsymbol{q}\cdot\boldsymbol{r}}$ donne $4\pi\sin(qr)/qr$. D'où

<p>$$\int\!\frac{{\mathrm{d}}^3q}{(2\pi)^3}\,\frac{{\mathrm{e}}^{{\mathrm{i}}\boldsymbol{q}\cdot\boldsymbol{r}}}{\boldsymbol{q}^2+m^2} = \frac{1}{4\pi^2r}\;\text{Im}\int_{-\infty}^{\infty}\frac{q\,{\mathrm{e}}^{{\mathrm{i}} qr}}{q^2+m^2}\,{\mathrm{d}} q$$</p>

On referme par en haut. Le pôle est en $q={\mathrm{i}} m$, son résidu vaut $\frac12{\mathrm{e}}^{-mr}$, l'intégrale vaut ${\mathrm{i}}\pi\\,{\mathrm{e}}^{-mr}$. Il reste ${\mathrm{e}}^{-mr}/4\pi r$.

On peut aussi se contenter de vérifier&nbsp;: pour $r\neq0$, $-\frac1r(r\phi)\'\'+m^2\phi=0$ est bien satisfaite, et tout près de l'origine, on retrouve $1/4\pi r$, la réponse à un coup.

</details>

Une seconde bille, posée à la distance $r$ dans le creux de la première, y gagne de l'énergie&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">Potentiel de Yukawa</div>

<p>$$V(r) = -\frac{g^2}{4\pi}\,\frac{{\mathrm{e}}^{-mr}}{r}$$</p>

</div>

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
<div class="tqc-fig" style="max-width:330px"><img src="/intyuk.png" alt="Deux particules échangent un quantum et repartent déviées"></div>
<p class="schema-cap">La version en mouvement&nbsp;: deux particules s'échangent un quantum du champ, et repartent déviées. La ligne en tirets porte un facteur $\Delta(p)$. Pour des sources lourdes, qui n'échangent pas d'énergie, il se réduit à $-{\mathrm{i}}/(\boldsymbol{q}^2+m^2)$.</p>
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
