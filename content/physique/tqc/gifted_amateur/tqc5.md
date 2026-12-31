+++
title = "TQC-5 : jauge et symétries discrètes"
date = 2021-03-06T14:20:50+01:00
weight = 6
hidden = true
csscommun = ["maths.css", "dyn.css", "tqc.css"]
+++

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../tqc4/">‹ Partie 4</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../tqc6/">Partie 6 ›</a>
</nav>

# La lumière, fille d'une exigence

<p class="tqc-source">Partie 5 des notes de lecture de <i>Quantum Field Theory for the Gifted Amateur</i>, de Thomas Lancaster et Stephen Blundell.</p>

Le 1<sup>er</sup> janvier 1960, tous les prix de France sont divisés par cent. Le nouveau franc remplace l'ancien, et personne n'est ni plus riche ni plus pauvre. L'unité de monnaie est une convention&nbsp;; la changer partout à la fois ne change rien.

Imaginons plus audacieux&nbsp;: chaque ville choisit sa propre monnaie, et en change quand bon lui semble. Est-ce le chaos&nbsp;? Pas forcément, si l'on affiche à chaque frontière un **taux de change**, et si ce taux s'ajuste dès qu'une ville change d'unité. Le commerce continue. Mais un nouvel objet est entré dans le monde&nbsp;: le tableau des taux de change, une valeur sur chaque route.

Remplacez la monnaie par la phase d'un champ, et le tableau des taux de change par... le champ électromagnétique. Ce n'est pas une métaphore, c'est la définition. Voici le chemin&nbsp;:

1. exiger que la phase puisse être choisie **librement en chaque point**, constater les dégâts, et les réparer&nbsp;;
2. découvrir que le champ réparateur obéit aux **équations de Maxwell**&nbsp;;
3. comprendre pourquoi le photon n'a ni masse, ni troisième polarisation&nbsp;;
4. passer aux symétries que l'on ne peut pas faire par petits pas&nbsp;: le **miroir**, l'échange matière-antimatière, le film à l'envers&nbsp;;
5. finir par une rotation de 360° qui ne ramène pas au point de départ.

## Champs de jauge et théorie de jauge

### Une redondance plus qu'une symétrie

Certaines grandeurs contiennent une part arbitraire&nbsp;:

- l'**altitude** ou le potentiel électrique&nbsp;: seules comptent les différences&nbsp;;
- la **phase** d'une fonction d'onde&nbsp;: $\psi$ et ${\mathrm{e}}^{{\mathrm{i}}\alpha}\psi$ décrivent le même état&nbsp;;
- le **potentiel vecteur**&nbsp;: $\boldsymbol{A}$ et $\boldsymbol{A}+\boldsymbol{\nabla}\chi$ donnent le même champ magnétique $\boldsymbol{B}=\boldsymbol{\nabla}\times\boldsymbol{A}$.

Faire tourner une boule lisse relie deux situations qui auraient pu être différentes. Changer l'origine des altitudes ne relie rien du tout&nbsp;: c'est la même situation, décrite autrement. On parle d'**invariance de jauge** pour ce genre de liberté dans la description. Et la surprise de ce chapitre est que les deux dernières lignes de la liste sont la même.

### Rendre la phase locale

Reprenons le champ complexe&nbsp;:

<p>$${\mathcal{L}} = (\partial^\mu\psi)^\dagger(\partial_\mu\psi)-m^2\psi^\dagger\psi$$</p>

Tourner la phase partout du même angle ne change rien&nbsp;: c'est une symétrie **globale**. Mais «&nbsp;partout&nbsp;» et «&nbsp;du même angle&nbsp;» sont des mots dérangeants pour un relativiste. Il faudrait que la galaxie d'Andromède soit informée de notre choix d'origine des angles. Soyons plus exigeants, et laissons chaque point choisir&nbsp;:

<p>$$\psi(x)\to{\mathrm{e}}^{{\mathrm{i}}\alpha(x)}\psi(x)$$</p>

Le terme de masse s'en moque, car il ne compare rien&nbsp;: au point $x$, $\psi^\dagger\psi$ est le même. La dérivée, elle, **compare deux points voisins**. Et comparer des angles mesurés à partir d'origines différentes n'a pas de sens. Le calcul le confirme, en laissant un déchet&nbsp;:

<p>$$\partial_\mu\psi\to{\mathrm{e}}^{{\mathrm{i}}\alpha}\big(\partial_\mu\psi+{\mathrm{i}}\,(\partial_\mu\alpha)\,\psi\big)$$</p>

Pour comparer correctement, il nous faut un taux de change. Introduisons un champ $A\_\mu(x)$, qui dit de combien l'origine des angles a tourné quand on fait un petit pas dans la direction $\mu$, et corrigeons la dérivée.

<div class="bloc bloc-def">
<div class="bloc-titre">Dérivée covariante</div>

<p>$$D_\mu = \partial_\mu+{\mathrm{i}} q\,A_\mu(x)$$</p>

</div>

Si les origines changent de $\alpha(x)$, le tableau des taux doit être mis à jour&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">Transformation de jauge</div>

<p>$$\psi\to{\mathrm{e}}^{{\mathrm{i}}\alpha(x)}\,\psi$$</p>

<p>$$A_\mu\to A_\mu-\frac1q\,\partial_\mu\alpha(x)$$</p>

Alors $D\_\mu\psi\to{\mathrm{e}}^{{\mathrm{i}}\alpha(x)}D\_\mu\psi$&nbsp;: la dérivée corrigée tourne comme $\psi$ lui-même.

</div>

<details class="encadre calcul">
<summary class="encadre-titre">Le vérifier en une ligne</summary>

<p>$$\begin{aligned}
D_\mu\psi&amp;\to{\mathrm{e}}^{{\mathrm{i}}\alpha}\big(\partial_\mu\psi+{\mathrm{i}}(\partial_\mu\alpha)\psi\big)\\
&amp;\quad+{\mathrm{i}} q\Big(A_\mu-\frac1q\partial_\mu\alpha\Big){\mathrm{e}}^{{\mathrm{i}}\alpha}\psi\\
&amp;= {\mathrm{e}}^{{\mathrm{i}}\alpha}\big(\partial_\mu\psi+{\mathrm{i}} qA_\mu\psi\big)
\end{aligned}$$</p>

Le déchet produit par la dérivée est exactement absorbé par le changement de $A\_\mu$.

</details>

Il suffit donc de remplacer $\partial$ par $D$ dans le lagrangien pour le rendre insensible au choix de chacun&nbsp;:

<p>$${\mathcal{L}} = (D^\mu\psi)^\dagger(D_\mu\psi)-m^2\psi^\dagger\psi$$</p>

Le premier terme dit d'où vient l'énergie&nbsp;: **tout désaccord entre deux points voisins se paie**. Mais on ne juge du désaccord qu'après conversion par $A$.

<div class="dyn-fig">
<div class="fig-titre">Chacun choisit son origine</div>
<div class="tq-jauge"></div>
<p class="dyn-cap">Chaque flèche est la phase du champ en un point. Quand deux voisines sont en désaccord, leur lien devient rose et s'épaissit&nbsp;: c'est là qu'est l'énergie. Brouillez les flèches&nbsp;: sans $A$, tout devient rose. Laissez maintenant $A$ s'ajuster&nbsp;: aucune flèche ne bouge, mais les pastilles violettes, les taux de change des liens, se remplissent, et le rose s'efface. Brouillez encore&nbsp;: les pastilles suivent, et l'énergie ne bouge plus. À la loupe&nbsp;: la première flèche en bleu, la seconde en gris, puis convertie par $A$ en violet, et le désaccord qui reste en rose. Touchez un lien pour le mettre à la loupe, une flèche pour la tourner.</p>
</div>

### Théorie de jauge la plus simple&nbsp;: l'électromagnétisme

Notre champ réparateur n'est pour l'instant qu'un tableau de correction. Peut-il vivre sa propre vie&nbsp;? Il lui faut un terme dans le lagrangien, avec des dérivées de $A\_\mu$, et ce terme doit lui aussi être indifférent aux choix de chacun.

Retournons aux villes et à leurs monnaies. Les taux eux-mêmes sont arbitraires. Mais prenez 100 pièces, faites le tour de quatre villes en les changeant à chaque frontière, et revenez chez vous. S'il vous en reste 105, vous avez découvert quelque chose que **personne ne peut nier**, quelle que soit la monnaie de chacun. Les financiers appellent cela un arbitrage, les géomètres une **courbure**.

Refaisons ce voyage avec un angle. Une flèche part d'une ville, et chaque route la tourne du taux qui y est affiché. Une ville change son origine&nbsp;? Les deux routes qui la touchent ajustent leur taux, et l'une gagne exactement ce que l'autre perd. La voyageuse emprunte les deux&nbsp;: au bout du tour, elle ne s'est aperçue de rien.

<div class="dyn-fig">
<div class="fig-titre">Le tour des quatre villes</div>
<div class="tq-tour"></div>
<p class="dyn-cap">La flèche part en bleu et revient en rose. Chaque pastille violette dit de combien sa route la fait tourner. À droite, les quatre rotations sont mises bout à bout. La case est d'autant plus jaune que le tour fait tourner la flèche. Tournez une ville avec le doigt, ou brouillez tout&nbsp;: les arcs violets changent, l'écart entre le départ et le retour ne change pas. Essayez maintenant de vider les quatre pastilles, à la main ou avec le bouton. Puis recommencez avec un tour qui ne tourne rien (0°).</p>
</div>

Voilà ce que $A$ sait faire, et ce qu'il ne sait pas faire. Si la flèche revient comme elle était partie, on peut choisir les origines pour que toutes les pastilles se vident. $A$ n'était qu'un déguisement, et l'on pouvait s'en passer. Mais si elle revient tournée de 60°, on ne peut que chasser ces 60° d'une route à l'autre. Ils ne sortent jamais du circuit.

Le champ $\psi$ s'en aperçoit. Pour que rien ne coûte d'énergie, chaque flèche devrait être d'accord avec sa voisine. De proche en proche, la première devrait alors être d'accord avec elle-même tournée de 60°. C'est impossible&nbsp;: **il reste un désaccord que personne ne peut effacer**, quelles que soient les origines. Cette rotation-là n'est plus une convention. C'est quelque chose qui existe.

Donnons-lui son nom, en faisant le tour d'un tout petit carré. Avancer selon $\nu$ puis $\mu$, et comparer avec $\mu$ puis $\nu$, c'est calculer un commutateur&nbsp;:

<p>$$[D_\mu,D_\nu]\,\psi = {\mathrm{i}} q\,\big(\partial_\mu A_\nu-\partial_\nu A_\mu\big)\,\psi$$</p>

<details class="encadre calcul">
<summary class="encadre-titre">La même chose en additionnant les quatre routes</summary>

Prenons un carré de côtés $a$ (selon $x$) et $b$ (selon $y$), dont le premier coin est en $(x,y)$. Une flèche transportée sans rien lui faire vérifie $D\_\mu\psi=0$, donc $\partial\_\mu\psi=-{\mathrm{i}} qA\_\mu\psi$&nbsp;: un pas ${\mathrm{d}}x^\mu$ la tourne de $-qA\_\mu\\,{\mathrm{d}}x^\mu$. On fait le tour, et les deux dernières routes sont parcourues à l'envers&nbsp;:

<p>$$\begin{aligned}
\text{rotation}=-q\big[&amp;A_x(y)\,a+A_y(x+a)\,b\\
&amp;-A_x(y+b)\,a-A_y(x)\,b\big]
\end{aligned}$$</p>

Les routes opposées se compensent presque. Il ne reste que ce dont $A\_y$ a changé d'un côté à l'autre, $a\\,\partial\_xA\_y$, et ce dont $A\_x$ a changé de bas en haut, $b\\,\partial\_yA\_x$&nbsp;:

<p>$$\text{rotation}=-q\,\big(\partial_xA_y-\partial_yA_x\big)\,ab$$</p>

C'est la parenthèse du commutateur, multipliée par l'aire du carré. Un taux $A$ uniforme ne fait donc rien tourner&nbsp;: seules comptent ses variations.

</details>

<div class="bloc bloc-theo">
<div class="bloc-titre">La courbure est le champ électromagnétique</div>

<p>$$F_{\mu\nu} = \partial_\mu A_\nu-\partial_\nu A_\mu$$</p>

<p>$$[D_\mu,D_\nu] = {\mathrm{i}} q\,F_{\mu\nu}$$</p>

</div>

C'est le tenseur de la [partie&nbsp;2](../tqc2/). Un champ magnétique est une phase qui ne revient pas à sa valeur de départ quand on fait un petit tour dans l'espace&nbsp;; un champ électrique, quand on fait un petit tour dans un plan contenant le temps.

Pour le lagrangien, il faut un nombre invariant par changement de référentiel&nbsp;: le plus simple est le carré de cette courbure, $-\frac14F\_{\mu\nu}F^{\mu\nu}$. Voilà pour la lumière seule.

Il reste à la relier aux charges. Ce terme-là, nous l'avons construit à la [partie&nbsp;2](../tqc2/)&nbsp;: des charges de densité $\rho$, qui forment un courant $\boldsymbol{J}=\rho\boldsymbol{v}$, apportent $-\rho V+\boldsymbol{J}\cdot\boldsymbol{A}$, c'est-à-dire $-J^\mu A\_\mu$ avec $J^\mu=(\rho,\boldsymbol{J})$. En tout&nbsp;:

<p>$${\mathcal{L}} = -\tfrac14F_{\mu\nu}F^{\mu\nu}-J^\mu A_\mu$$</p>

Mais dans ce second terme, $A\_\mu$ apparaît tout nu, et non plus à travers $F\_{\mu\nu}$. Ne dépend-il pas des choix de chacun&nbsp;? Suivons une charge. Tout au long de sa trajectoire, ce terme additionne les taux des routes qu'elle emprunte. Quand une ville change son origine, la route qui y arrive gagne ce que perd celle qui en part, et la somme ne bouge pas. Seuls les bouts du voyage pourraient trahir le changement. Or le voyage d'une charge n'a pas de bout, puisqu'elle ne peut ni naître ni disparaître. Ce terme est donc permis **parce que la charge se conserve**.

<details class="encadre calcul">
<summary class="encadre-titre">Le même argument en deux lignes</summary>

Remplaçons $A\_\mu$ par $A\_\mu-\frac1q\\,\partial\_\mu\alpha$. Le lagrangien gagne

<p>$$\frac1q\,J^\mu\partial_\mu\alpha = \frac1q\,\partial_\mu\big(\alpha J^\mu\big)-\frac1q\,\alpha\,\partial_\mu J^\mu$$</p>

Le premier morceau est une divergence&nbsp;: une fois additionné sur tout l'espace-temps, il ne dépend que des bords, et ne change pas les équations. Le second est nul si $\partial\_\mu J^\mu=0$, la conservation de la charge ([partie&nbsp;3](../tqc3/)).

</details>

Les équations du mouvement de ce lagrangien sont celles de Maxwell ([partie&nbsp;2](../tqc2/)). Récapitulons ce qui vient de se passer. Nous n'avons fait aucune expérience d'électricité. Nous avons demandé que chacun puisse choisir l'origine de ses angles. **La lumière est ce qu'il a fallu inventer pour que ce soit possible.**

<div class="encadre">
<div class="encadre-titre">Pourquoi le photon n'a pas de masse</div>

Un terme de masse s'écrirait $\frac12M^2A\_\mu A^\mu$. Quand chacun change son origine, $A\_\mu$ change, et ce terme aussi. Il dépendrait donc de la monnaie de chaque ville. Il est interdit.

La masse nulle du photon n'est pas un heureux hasard que l'on aurait mesuré, elle est exigée. (Les mesures la trouvent, en effet, plus petite que $10^{-18}$&nbsp;eV.)

</div>

<details class="encadre calcul">
<summary class="encadre-titre">Pourquoi le carré de F, et pas autre chose&nbsp;?</summary>

Le signe moins garantit que l'énergie $\frac12(\boldsymbol{E}^2+\boldsymbol{B}^2)$ est positive. Le $\frac14$ compense les doubles comptes de la somme sur $\mu$ et $\nu$. D'autres expressions sont invariantes, comme $(F\_{\mu\nu}F^{\mu\nu})^2$&nbsp;; la [partie&nbsp;12](../tqc11/) montrera que leurs effets s'effacent aux basses énergies. $F^2$ est le seul qui survive.

</details>

<div class="encadre anecdote">
<div class="encadre-titre">Des règles, des horloges et une bonne idée au mauvais endroit</div>

Le mot «&nbsp;jauge&nbsp;» vient des étalons de longueur. En 1918, Hermann Weyl propose que l'unité de **longueur** puisse être choisie librement en chaque point, et trouve l'électromagnétisme au bout du calcul. Einstein admire («&nbsp;un trait de génie de premier ordre&nbsp;») et démolit aussitôt&nbsp;: deux horloges identiques ayant suivi des chemins différents battraient à des rythmes différents, et les atomes n'auraient pas de raies nettes. En 1929, Weyl reprend son idée. Ce n'était pas la longueur qui pouvait varier d'un point à l'autre, mais la **phase** quantique. La mécanique quantique lui avait donné raison après coup.

</div>

### Un champ qui agit là où il n'est pas

Le potentiel $A\_\mu$ n'est-il qu'un intermédiaire de calcul&nbsp;? Prenons un long solénoïde, et regardons-le par le bout. Le champ magnétique y est enfermé. Dehors, $\boldsymbol{B}=0$, mais $\boldsymbol{A}\neq0$&nbsp;: un tour complet doit donner le flux enfermé, il faut donc bien des taux non nuls sur les routes qui l'entourent. Lançons des électrons, et séparons l'onde de chacun en deux&nbsp;: une moitié contourne le solénoïde d'un côté, l'autre moitié de l'autre. Rien ne traverse le champ.

Chaque moitié emporte pourtant sa flèche, et $\boldsymbol{A}$ la tourne en chemin. D'un côté, on avance avec $\boldsymbol{A}$&nbsp;; de l'autre, contre lui. Les deux flèches étaient parties d'accord, elles arrivent décalées. De combien&nbsp;? Aller par un chemin et revenir par l'autre, c'est faire le tour du solénoïde&nbsp;: un tour de change. L'écart est donc

<p>$$\Delta\varphi = q\oint\boldsymbol{A}\cdot{\mathrm{d}}\boldsymbol{x} = q\,\Phi$$</p>

où $\Phi$ est le flux enfermé. Quand on branche le solénoïde, les franges d'interférence **se déplacent**.

<div class="dyn-fig">
<div class="fig-titre">Contourner le champ sans le toucher</div>
<div class="tq-solenoide"></div>
<p class="dyn-cap">Le solénoïde est en jaune, le potentiel $\boldsymbol{A}$ en violet. On ne dessine que la rotation due à $\boldsymbol{A}$. Le cadran compare les deux flèches à l'arrivée, leur écart est en rose. L'écran est sombre là où tombent les électrons. Faites varier le flux&nbsp;: les franges glissent, et le point rose suit la frange centrale. Changez ensuite les origines pour repousser $\boldsymbol{A}$ d'un seul côté&nbsp;: les deux flèches tournent autrement, mais ni leur écart ni les franges ne bougent.</p>
</div>

L'expérience a été faite. C'est l'**effet Aharonov-Bohm** (1959), et il répond à la question. Ce qui est réel n'est pas tout à fait $\boldsymbol{B}$, nul partout où passent les électrons. Ce n'est pas tout à fait $\boldsymbol{A}$ non plus, puisqu'un changement d'origines suffit à le faire disparaître d'un chemin. C'est la phase accumulée **le long des boucles**. La [partie&nbsp;10](../tqc10/) y reviendra.

### Le couplage minimal

Développons le lagrangien complet, champ de matière et champ de jauge ensemble&nbsp;:

<p>$${\mathcal{L}} = (D^\mu\psi)^\dagger(D_\mu\psi)-m^2\psi^\dagger\psi-\tfrac14F_{\mu\nu}F^{\mu\nu}$$</p>

En dépliant $D=\partial+{\mathrm{i}} qA$, on retrouve les deux théories libres, plus des termes qui les lient&nbsp;:

<p>$${\mathcal{L}}_{\text{int}} = -q\,A_\mu\,j^\mu+q^2\,\psi^\dagger\psi\,A_\mu A^\mu$$</p>

avec $j^\mu = {\mathrm{i}}\left\[\psi^\dagger\partial^\mu\psi-(\partial^\mu\psi^\dagger)\psi\right\]$, notre vieux courant de Noether. Le premier terme est le $-J^\mu A\_\mu$ que nous avions ajouté à la main, avec $J^\mu=q\\,j^\mu$. Il est ici sorti tout seul de $D$. Le champ électromagnétique se couple à la charge conservée. La force de ce couplage, $q$, est la **charge électrique**.

<details class="encadre calcul">
<summary class="encadre-titre">Déplier le calcul</summary>

Seul le premier terme du lagrangien contient $D$. Dans $(D^\mu\psi)^\dagger$, la conjugaison change ${\mathrm{i}}$ en $-{\mathrm{i}}$, et laisse tranquilles $q$ et $A^\mu$, qui sont réels&nbsp;:

<p>$$\begin{aligned}
D_\mu\psi&amp;=\partial_\mu\psi+{\mathrm{i}} q\,A_\mu\psi\\
(D^\mu\psi)^\dagger&amp;=\partial^\mu\psi^\dagger-{\mathrm{i}} q\,A^\mu\psi^\dagger
\end{aligned}$$</p>

Multiplions la seconde ligne par la première. Deux termes fois deux termes, il en sort quatre&nbsp;:

<p>$$\begin{aligned}
(D^\mu\psi)^\dagger(D_\mu\psi)={}&amp;\partial^\mu\psi^\dagger\,\partial_\mu\psi\\
&amp;+{\mathrm{i}} q\,A_\mu\,(\partial^\mu\psi^\dagger)\,\psi\\
&amp;-{\mathrm{i}} q\,A_\mu\,\psi^\dagger\,\partial^\mu\psi\\
&amp;+q^2A_\mu A^\mu\,\psi^\dagger\psi
\end{aligned}$$</p>

(On a écrit $A^\mu\\,\partial\_\mu\psi=A\_\mu\\,\partial^\mu\psi$&nbsp;: dans une somme sur $\mu$, peu importe lequel des deux indices est en haut.)

La première ligne est celle du champ libre. Les deux suivantes contiennent $A$ une seule fois. Mettons-y $-qA\_\mu$ en facteur&nbsp;:

<p>$$-q\,A_\mu\;{\mathrm{i}}\left[\psi^\dagger\partial^\mu\psi-(\partial^\mu\psi^\dagger)\,\psi\right] = -q\,A_\mu\,j^\mu$$</p>

Le crochet est le courant de Noether de la [partie&nbsp;3](../tqc3/), au signe près, qui est affaire de convention. Ce signe-ci compte positivement les particules. Pour une onde plane $\psi={\mathrm{e}}^{-{\mathrm{i}} p\cdot x}$, chaque dérivée fait descendre un $p^\mu$, et $j^\mu=2p^\mu$&nbsp;: le courant suit l'impulsion.

La dernière ligne, en $q^2$, vient des deux $A$ multipliés l'un par l'autre. On ne peut pas s'en débarrasser. Quand chacun change son origine, chacune des quatre lignes change, puisqu'elles contiennent des dérivées ordinaires ou des $A$ tout nus. Seule leur somme est indifférente&nbsp;: ôtez-en une, et les écarts ne se compensent plus.

</details>

<div class="bloc bloc-prop">
<div class="bloc-titre">Principe de jauge</div>

Exiger une symétrie locale **impose** l'existence d'un champ de force, sa propre dynamique et la façon dont il agit sur la matière.

</div>

Les forces faible et forte seront construites de la même manière, avec des rotations plus riches qu'une phase ([partie&nbsp;20](../tqc17/)). Et la gravitation n'est pas loin&nbsp;: là aussi, on compare des flèches en des points différents, là aussi, ce qui compte est ce qui a tourné quand on revient au départ.

### Combien de polarisations&nbsp;?

$A^\mu$ a quatre composantes. Combien sont réelles&nbsp;? Utilisons notre liberté pour nous débarrasser du superflu.

Au départ, $\partial\_\mu A^\mu$ n'a aucune raison d'être nul. Appelons $f(x)$ sa valeur en chaque point, et changeons les origines d'un angle $\alpha(x)$. $A\_\mu$ perd $\frac1q\\,\partial\_\mu\alpha$, donc $\partial\_\mu A^\mu$ perd $\frac1q\\,\partial^2\alpha$. Pour tomber sur zéro, il suffit que

<p>$$\partial^2\alpha = q\,f(x)$$</p>

C'est l'équation d'une onde que l'on excite. Pensez à la surface d'un étang&nbsp;: $f$ dit où, quand et avec quelle force on frappe l'eau, et $\alpha$ est la hauteur de la surface. Frappez comme vous voulez, l'eau répondra toujours quelque chose. Il existe donc toujours un $\alpha$ qui convient, et l'on peut exiger $\partial\_\mu A^\mu=0$. C'est la **jauge de Lorenz**. Les équations de Maxwell sans charges, $\partial^2A^\nu-\partial^\nu(\partial\_\mu A^\mu)=0$, y perdent leur second terme. Il reste $\partial^2A^\nu=0$&nbsp;: quatre ondes se propageant à la vitesse de la lumière, liées par une condition. Restent **trois** composantes.

Et il y a encore du jeu. Rien n'oblige l'étang à être calme avant qu'on le frappe&nbsp;: on peut ajouter à $\alpha$ n'importe quelle onde libre $\chi$, avec $\partial^2\chi=0$, sans rien changer à $\partial\_\mu A^\mu$. Servons-nous-en pour annuler $A^0$. Il faut pour cela $\partial\_t\chi=q\\,A^0$, et c'est possible, car $A^0$ est lui-même une onde libre. La condition devient $\boldsymbol{\nabla}\cdot\boldsymbol{A}=0$, la **jauge de Coulomb**. Restent **deux** composantes.

Pour une onde plane, $\boldsymbol{\nabla}\cdot\boldsymbol{A}=0$ s'écrit $\boldsymbol{p}\cdot\boldsymbol{\epsilon}=0$&nbsp;: la polarisation est perpendiculaire à la direction de propagation. La lumière est **transverse**, comme Fresnel l'avait [deviné avec des cristaux de calcite](../../../optique/polarisation/#lumiere-transverse).

La [partie&nbsp;4](../tqc4/) nous avait laissés sur une énigme&nbsp;: un champ vectoriel massif a trois polarisations, dont une qui explose quand la masse s'annule. Voici la réponse. Cette polarisation se colle à $p^\mu$&nbsp;; or ajouter à $A^\mu$ quelque chose de proportionnel à $p^\mu$ est un pur changement de jauge. **La polarisation manquante était un changement de monnaie.**

<div class="encadre anecdote">
<div class="encadre-titre">Lorenz sans t</div>

La jauge de Lorenz est due à Ludvig Lorenz, physicien danois, en 1867. Les transformations de Lorentz sont dues à Hendrik Lorentz, physicien néerlandais. La jauge de l'un a la bonne idée d'être invariante sous les transformations de l'autre, et presque tous les manuels du 20<sup>e</sup>&nbsp;siècle ont ajouté un «&nbsp;t&nbsp;» à la première.

</div>

### Quantification canonique du champ électromagnétique

Il n'y a plus rien à inventer. Les modes, chacun avec ses deux polarisations transverses&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">Le champ de photons</div>

<p>$$\hat{A}^\mu = \int\!\frac{{\mathrm{d}}^3p}{(2\pi)^{3/2}\sqrt{2E_{\boldsymbol{p}}}}\sum_{\lambda=1}^2\left(\epsilon^\mu_\lambda\,{\hat{a}}_{\boldsymbol{p}\lambda}{\mathrm{e}}^{-{\mathrm{i}} p\cdot x}+\text{h.c.}\right)$$</p>

<p>$$\hat{H} = \int\!{\mathrm{d}}^3p\;|\boldsymbol{p}|\sum_{\lambda=1}^2{\hat{a}^\dagger}_{\boldsymbol{p}\lambda}{\hat{a}}_{\boldsymbol{p}\lambda}$$</p>

</div>

Les excitations de ce champ sont les **photons**. Pour une propagation selon $z$, on peut prendre les polarisations rectilignes selon $x$ et $y$, ou les combiner en polarisations circulaires, $\frac{1}{\sqrt2}(\epsilon\_x\pm{\mathrm{i}}\epsilon\_y)$. Sous une rotation d'angle $\theta$ autour de $z$, celles-ci sont simplement multipliées par ${\mathrm{e}}^{\mp{\mathrm{i}}\theta}$&nbsp;: elles portent un moment cinétique $\pm1$. Le photon a un spin&nbsp;1, mais jamais de projection&nbsp;0.

## Symétries discrètes

Une rotation peut se faire degré par degré. On ne peut pas se transformer «&nbsp;un petit peu&nbsp;» en son image dans un miroir. Il existe donc des symétries sans petits pas, sans générateur, et sans courant de Noether. Il y en a trois.

### Conjugaison de charge

L'opérateur $C$ remplace chaque particule par son antiparticule&nbsp;:

<p>$$C\vert p\rangle = \vert \bar p\rangle$$</p>

Toutes les charges changent de signe. Pour notre champ complexe, $C$ échange ${\hat{a}}$ et $\hat{b}$, donc $\hat{\psi}$ et $\hat{\psi}^\dagger$.

Deux fois $C$, c'est ne rien faire&nbsp;: $C^2=1$. Seule une particule qui est sa propre antiparticule peut être un état propre, avec la valeur $+1$ ou $-1$. Pour le photon, c'est $-1$, car renverser toutes les charges renverse les champs électrique et magnétique. Trois photons donnent donc $(-1)^3=-1$. Le pion neutre, lui, a $C=+1$, et se désintègre en deux photons. **En trois&nbsp;? Jamais observé.** Une simple règle de signes interdit une désintégration.

### Parité

L'opérateur $P$ retourne les trois directions de l'espace, $\boldsymbol{x}\to-\boldsymbol{x}$. C'est un miroir suivi d'un demi-tour. Les vecteurs ordinaires (position, impulsion, champ électrique) changent de signe. Mais un moment cinétique $\boldsymbol{L}=\boldsymbol{r}\times\boldsymbol{p}$ contient deux vecteurs&nbsp;: les deux signes se compensent.

<div class="tableau-large">

| objet | exemple | sous $P$ |
|:--|:--|:--:|
| scalaire | masse, température | $+$ |
| pseudoscalaire | volume orienté $\boldsymbol{a}\cdot(\boldsymbol{b}\times\boldsymbol{c})$ | $-$ |
| vecteur | $\boldsymbol{x}$, $\boldsymbol{p}$, $\boldsymbol{E}$ | $-$ |
| pseudovecteur | $\boldsymbol{L}$, $\boldsymbol{B}$, spin | $+$ |

</div>

<div class="schema">
<div class="tqc-fig" style="max-width:420px"><img src="/tqcparite.png" alt="Effet d&#x27;un miroir puis d&#x27;un demi-tour sur un moment cinétique, un champ électrique et un champ magnétique"></div>
<p class="schema-cap">Un miroir, puis un demi-tour. Le moment cinétique $\boldsymbol{L}$ et le champ magnétique $\boldsymbol{B}$ retrouvent leur direction de départ, le champ électrique $\boldsymbol{E}$ est renversé.</p>
</div>

Pour un champ scalaire, $P$ renverse simplement les impulsions, $P^{-1}{\hat{a}}\_{\boldsymbol{p}}P={\hat{a}}\_{-\boldsymbol{p}}$. Mais le champ lui-même peut avoir une parité propre&nbsp;: le photon a $-1$, et le pion aussi.

La nature est-elle la même dans un miroir&nbsp;? Pendant des siècles, la question n'a même pas été posée.

<div class="encadre anecdote">
<div class="encadre-titre">Dieu est légèrement gaucher</div>

En 1956, Tsung-Dao Lee et Chen-Ning Yang s'aperçoivent que personne n'a jamais vérifié la symétrie du miroir pour l'interaction faible. Chien-Shiung Wu annule ses vacances et aligne par le froid des noyaux de cobalt&nbsp;60. S'ils respectaient le miroir, les électrons de leur désintégration partiraient autant vers le nord que vers le sud du spin. Ils partent surtout vers le sud. Pauli avait écrit qu'il ne croyait pas «&nbsp;que le Seigneur soit un faible gaucher&nbsp;», et qu'il était prêt à parier gros. Feynman, lui, avait vraiment parié, à cinquante contre un, et il paya ses cinquante dollars. Lee et Yang eurent le Nobel l'année suivante&nbsp;; Wu, non.

</div>

### Renversement du temps

L'opérateur $T$ passe le film à l'envers. Les positions ne changent pas, les impulsions et les spins sont renversés. Il y a une difficulté&nbsp;: que devient $\[\hat{x},\hat{p}\]={\mathrm{i}}$&nbsp;? Le membre de gauche change de signe. Il faut donc que le membre de droite change aussi, et la seule issue est que

<p>$$T^{-1}\,{\mathrm{i}}\,T = -{\mathrm{i}}$$</p>

$T$ n'est pas un opérateur comme les autres. Il est **antiunitaire**&nbsp;: il remplace tout nombre complexe par son conjugué. C'est logique, puisque la phase ${\mathrm{e}}^{-{\mathrm{i}} Et}$ d'un état est une horloge&nbsp;; passer le film à l'envers la fait tourner dans l'autre sens.

<details class="encadre calcul">
<summary class="encadre-titre">Un nombre impair d'électrons et le théorème de Kramers</summary>

Pour un spin, il faut renverser les trois composantes. La conjugaison complexe $K$ ne renverse que $\hat{S}\_y$, la seule à être représentée par une matrice imaginaire. On complète par un demi-tour autour de $y$&nbsp;:

<p>$$T = {\mathrm{e}}^{-{\mathrm{i}}\pi\hat{S}_y}\,K$$</p>

En appliquant $T$ deux fois, on fait un tour complet autour de $y$. D'où

<p>$$T^2 = {\mathrm{e}}^{-2{\mathrm{i}}\pi\hat{S}_y} = (-1)^{2S}$$</p>

Pour un nombre impair d'électrons, $T^2=-1$. Supposons que $\vert \psi\rangle$ et $T\vert \psi\rangle$ soient le même état, $T\vert \psi\rangle=\alpha\vert \psi\rangle$. Alors $T^2\vert \psi\rangle=\alpha^\*T\vert \psi\rangle=|\alpha|^2\vert \psi\rangle$, et l'on aurait $|\alpha|^2=-1$. Impossible.

Si le hamiltonien est invariant par $T$, chaque niveau d'énergie d'un système à nombre **impair** d'électrons est donc au moins double. C'est le **théorème de Kramers**. Aucun champ électrique, aussi tordu soit-il, ne peut séparer ces deux états. Un champ magnétique, qui brise $T$, le peut.

</details>

### Le théorème CPT

$P$ est violée par l'interaction faible, $C$ aussi. On crut un moment que leur produit $CP$ résistait&nbsp;: échanger matière et antimatière **et** regarder dans un miroir. En 1964, une poignée de désintégrations de kaons prouva le contraire. Et $T$ est violé lui aussi. Reste-t-il quelque chose&nbsp;?

<div class="bloc bloc-theo">
<div class="bloc-titre">Théorème CPT</div>

Toute théorie quantique des champs locale, invariante de Lorentz et de hamiltonien hermitien est invariante sous le produit $CPT$.

</div>

Passez le film à l'envers, dans un miroir, en remplaçant la matière par l'antimatière&nbsp;: ce que vous voyez est toujours un film possible. On reconnaît la vision de Feynman de la [partie&nbsp;2](../tqc2/), l'antiparticule comme particule renversée dans l'espace-temps. Conséquence vérifiable&nbsp;: particule et antiparticule ont exactement la même masse et la même durée de vie. Pour le proton et l'antiproton, l'égalité du rapport charge sur masse est vérifiée à une dizaine de chiffres.

### Combinaisons de transformations discrètes et continues

Les rotations forment un groupe d'un seul tenant&nbsp;: on passe de l'une à l'autre sans rupture. Ce sont les matrices $3\times3$ orthogonales de déterminant $+1$, le groupe $SO(3)$. La parité, $-1$ sur les trois axes, a pour déterminant $-1$. Aucun chemin continu ne mène de $+1$ à $-1$&nbsp;: les «&nbsp;rotations impropres&nbsp;» forment une île séparée.

Pour le groupe de Lorentz, $P$ et $T$ découpent quatre îles. Celle qui contient «&nbsp;ne rien faire&nbsp;» s'appelle la composante **propre orthochrone**&nbsp;; on atteint les trois autres par $P$, $T$ et $PT$.

Mais l'île des rotations réserve elle-même une surprise. Représentons une rotation par un point&nbsp;: la direction donne l'axe, la distance au centre donne l'angle, de $0$ à $\pi$. On obtient une boule pleine. Attention&nbsp;: tourner de $\pi$ autour d'un axe ou de $\pi$ autour de l'axe opposé, c'est la même chose. **Deux points opposés de la surface ne font qu'un.** Qui sort par le pôle Nord rentre par le pôle Sud.

Une rotation complète de 360° est un chemin du pôle Sud au pôle Nord, donc une boucle fermée. Peut-on la rétrécir jusqu'à un point&nbsp;? Non&nbsp;: si l'on déplace une extrémité, l'autre se déplace à l'opposé, et elles restent toujours aussi éloignées. Mais avec **deux** tours, on dispose de deux brins, et l'on peut les faire glisser jusqu'à ce que tout disparaisse.

<div class="schema">
<div class="tqc-fig" style="max-width:620px"><img src="/doublecover.png" alt="En haut, un lacet simple qui ne peut pas être contracté ; en bas, un lacet double que l&#x27;on contracte par étapes"></div>
<p class="schema-cap">En haut, un tour&nbsp;: on a beau déplacer la corde, elle va toujours d'un bord à l'autre. En bas, deux tours&nbsp;: les extrémités se rejoignent, les brins se détachent et s'évanouissent.</p>
</div>

La même chose en mouvement&nbsp;:

<div class="tqc-video"><iframe src="https://www.youtube.com/embed/JaIR-cWk_-o?si=zKfe0yRkB0Pw4xvv" title="La topologie des rotations (vidéo)" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>

<div class="encadre">
<div class="encadre-titre">L'assiette de Feynman</div>

Posez une assiette à plat sur la paume de votre main droite. Faites-la tourner d'un tour complet en la gardant horizontale&nbsp;: votre bras est tordu, coude en l'air. L'assiette est revenue, mais pas vous. Continuez dans le **même sens**, en passant cette fois la main au-dessus de l'épaule&nbsp;: après le second tour, le bras est détordu.

Un objet relié au reste du monde distingue un tour de deux tours. Voyez aussi la [ceinture de Dirac](https://www.math.utah.edu/~palais/Links/Movies/Belt.mov) et l'[assiette](https://www.math.utah.edu/~palais/Links/Movies/Plate.mov) en vidéo.

</div>


Le spineur est l'objet mathématique qui se souvient de ce nombre de tours. Il tourne avec des matrices $2\times2$ du groupe $SU(2)$&nbsp;:

<p>$$U(\boldsymbol{n},\theta) = \cos\frac\theta2-{\mathrm{i}}\,\boldsymbol{n}\cdot\boldsymbol{\sigma}\,\sin\frac\theta2$$</p>

<div class="bloc bloc-theo">
<div class="bloc-titre">Le double recouvrement</div>

<p>$$U(\boldsymbol{n},2\pi) = -1,\qquad U(\boldsymbol{n},4\pi) = +1$$</p>

À chaque rotation de $SO(3)$ correspondent deux matrices opposées de $SU(2)$&nbsp;: $SO(3) = SU(2)/\mathbb{Z}\_2$.

</div>

Un signe global ne se voit pas. Mais en séparant un faisceau de neutrons en deux, en ne faisant tourner le spin que d'un seul côté et en recombinant, on voit les interférences s'inverser après 360°, et revenir après 720°. L'expérience a été faite en 1975. Ce signe est dans la nature, pas dans nos mathématiques.

## À retenir

1. Exiger qu'une symétrie de phase soit **locale** oblige à introduire un champ $A\_\mu$, qui sert à comparer les phases en des points voisins.
2. Ce que le champ a de réel est sa **courbure** $F\_{\mu\nu}$, ce qui a tourné quand on fait un petit tour. Son carré donne les équations de Maxwell.
3. L'invariance de jauge interdit une masse au photon et ne lui laisse que deux polarisations, transverses.
4. $C$, $P$ et $T$ sont chacune violées quelque part. Leur produit $CPT$ ne l'est jamais.
5. Un spineur change de signe après un tour complet, car la boucle «&nbsp;un tour&nbsp;» ne peut pas se défaire dans l'espace des rotations.

<div class="encadre pieges">
<div class="encadre-titre">Pièges</div>

- L'invariance de jauge n'est pas une symétrie comme les autres&nbsp;: elle signale que l'on utilise plusieurs descriptions pour une même situation. C'est pourquoi on a le droit de «&nbsp;fixer la jauge&nbsp;».
- $\partial\_\mu A^\mu=0$ est un choix pour le photon, mais une équation du mouvement pour un champ vectoriel massif.
- La jauge de Coulomb est commode, mais elle choisit un référentiel.
- $T$ n'est pas unitaire. Il conjugue les nombres complexes.
- Parler de la valeur de $C$ d'un électron n'a pas de sens&nbsp;: $C$ en fait un positron.

</div>

**Et maintenant&nbsp;?** Nous savons construire des théories, mais aucun nombre n'est encore sorti de la machine. La [partie&nbsp;6](../tqc6/) fabrique l'outil qui manque, le **propagateur**&nbsp;: l'amplitude pour qu'une perturbation faite ici soit ressentie là. En prime, elle expliquera enfin ce qu'est une force.

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../tqc4/">‹ Partie 4</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../tqc6/">Partie 6 ›</a>
</nav>

<script src="/js/legendes.js"></script>
<script src="/js/dynsys.js"></script>
<script src="/js/tqc/commun.js"></script>
<script src="/js/tqc/tqc5.js"></script>
