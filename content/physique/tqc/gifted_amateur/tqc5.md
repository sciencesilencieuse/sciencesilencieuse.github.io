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

Pour le groupe de Lorentz, qui ajoute aux rotations les changements de vitesse, il y a deux questions à poser. L'espace est-il en miroir&nbsp;? Le temps est-il à l'envers&nbsp;? Pour le temps non plus, on ne peut pas passer progressivement de non à oui&nbsp;: en se retournant peu à peu, l'axe du temps devrait traverser le cône de lumière. Deux questions, deux réponses possibles à chacune, donc quatre îles. Celle qui contient «&nbsp;ne rien faire&nbsp;» s'appelle la composante **propre orthochrone**&nbsp;; on atteint les trois autres par $P$, $T$ et $PT$.

<div class="schema">
<svg viewBox="0 0 520 404" role="img" aria-label="Quatre îles séparées par la mer, rangées selon que le temps est à l'endroit ou à l'envers et que l'espace est à l'endroit ou en miroir. Depuis le point 1, on ne rejoint les points P, T et PT que par un saut." style="max-width:560px" font-size="16"><rect x="30" y="32" width="488" height="370" rx="16" fill="#E9F2FA"/><path d="M255.3 122.0C254.4 138.1 254.5 157.2 246.5 168.8C238.5 180.3 225.4 186.2 207.1 191.2C188.8 196.1 156.9 199.7 136.5 198.5C116.1 197.3 96.5 192.2 84.7 183.8C73.0 175.4 69.2 162.5 66.2 147.9C63.3 133.3 64.2 111.2 66.9 96.3C69.7 81.4 70.9 66.2 82.6 58.4C94.4 50.5 116.9 49.9 137.5 49.2C158.1 48.5 187.1 50.3 206.2 54.2C225.3 58.0 243.9 61.0 252.1 72.3C260.2 83.6 256.2 105.9 255.3 122.0Z" fill="#fff" stroke="#fff" stroke-width="12" stroke-linejoin="round" opacity=".75"/><path d="M255.3 122.0C254.4 138.1 254.5 157.2 246.5 168.8C238.5 180.3 225.4 186.2 207.1 191.2C188.8 196.1 156.9 199.7 136.5 198.5C116.1 197.3 96.5 192.2 84.7 183.8C73.0 175.4 69.2 162.5 66.2 147.9C63.3 133.3 64.2 111.2 66.9 96.3C69.7 81.4 70.9 66.2 82.6 58.4C94.4 50.5 116.9 49.9 137.5 49.2C158.1 48.5 187.1 50.3 206.2 54.2C225.3 58.0 243.9 61.0 252.1 72.3C260.2 83.6 256.2 105.9 255.3 122.0Z" fill="#006C65" fill-opacity=".16" stroke="#006C65" stroke-width="1.8"/><path d="M491.1 122.0C492.2 137.9 495.9 160.3 487.6 171.5C479.4 182.6 460.6 184.1 441.4 188.8C422.2 193.4 391.4 201.1 372.2 199.5C353.0 198.0 338.3 187.7 326.2 179.2C314.1 170.7 305.9 163.1 299.7 148.6C293.6 134.2 285.3 106.6 289.5 92.5C293.7 78.3 311.1 71.6 324.9 63.7C338.8 55.8 352.6 47.1 372.3 45.1C392.1 43.2 425.6 46.8 443.7 51.9C461.9 57.1 473.5 64.2 481.4 75.8C489.3 87.5 490.1 106.1 491.1 122.0Z" fill="#fff" stroke="#fff" stroke-width="12" stroke-linejoin="round" opacity=".75"/><path d="M491.1 122.0C492.2 137.9 495.9 160.3 487.6 171.5C479.4 182.6 460.6 184.1 441.4 188.8C422.2 193.4 391.4 201.1 372.2 199.5C353.0 198.0 338.3 187.7 326.2 179.2C314.1 170.7 305.9 163.1 299.7 148.6C293.6 134.2 285.3 106.6 289.5 92.5C293.7 78.3 311.1 71.6 324.9 63.7C338.8 55.8 352.6 47.1 372.3 45.1C392.1 43.2 425.6 46.8 443.7 51.9C461.9 57.1 473.5 64.2 481.4 75.8C489.3 87.5 490.1 106.1 491.1 122.0Z" fill="#B8680A" fill-opacity=".16" stroke="#B8680A" stroke-width="1.8"/><path d="M260.7 310.0C260.4 326.2 257.4 345.8 248.9 358.0C240.5 370.3 229.0 378.0 210.1 383.4C191.2 388.7 156.5 391.8 135.5 390.0C114.4 388.3 97.1 381.3 83.6 372.8C70.1 364.3 57.3 354.0 54.5 339.2C51.7 324.5 61.4 299.2 66.7 284.2C72.0 269.3 74.9 258.6 86.4 249.5C97.8 240.5 115.0 231.9 135.5 229.9C155.9 228.0 189.8 232.9 209.1 238.1C228.3 243.2 242.3 248.9 250.9 260.9C259.5 272.9 261.1 293.8 260.7 310.0Z" fill="#fff" stroke="#fff" stroke-width="12" stroke-linejoin="round" opacity=".75"/><path d="M260.7 310.0C260.4 326.2 257.4 345.8 248.9 358.0C240.5 370.3 229.0 378.0 210.1 383.4C191.2 388.7 156.5 391.8 135.5 390.0C114.4 388.3 97.1 381.3 83.6 372.8C70.1 364.3 57.3 354.0 54.5 339.2C51.7 324.5 61.4 299.2 66.7 284.2C72.0 269.3 74.9 258.6 86.4 249.5C97.8 240.5 115.0 231.9 135.5 229.9C155.9 228.0 189.8 232.9 209.1 238.1C228.3 243.2 242.3 248.9 250.9 260.9C259.5 272.9 261.1 293.8 260.7 310.0Z" fill="#B8680A" fill-opacity=".16" stroke="#B8680A" stroke-width="1.8"/><path d="M494.6 310.0C494.8 325.7 492.1 345.5 483.9 357.5C475.7 369.5 463.5 378.1 445.2 382.1C426.8 386.1 393.5 384.2 373.8 381.6C354.1 379.0 339.6 374.0 326.9 366.6C314.3 359.2 302.6 351.0 298.0 337.1C293.4 323.2 295.9 298.4 299.4 283.3C302.9 268.2 306.7 255.1 318.9 246.6C331.0 238.2 351.2 234.0 372.2 232.6C393.2 231.3 426.3 233.5 444.7 238.5C463.1 243.6 474.4 251.2 482.7 263.2C491.0 275.1 494.4 294.3 494.6 310.0Z" fill="#fff" stroke="#fff" stroke-width="12" stroke-linejoin="round" opacity=".75"/><path d="M494.6 310.0C494.8 325.7 492.1 345.5 483.9 357.5C475.7 369.5 463.5 378.1 445.2 382.1C426.8 386.1 393.5 384.2 373.8 381.6C354.1 379.0 339.6 374.0 326.9 366.6C314.3 359.2 302.6 351.0 298.0 337.1C293.4 323.2 295.9 298.4 299.4 283.3C302.9 268.2 306.7 255.1 318.9 246.6C331.0 238.2 351.2 234.0 372.2 232.6C393.2 231.3 426.3 233.5 444.7 238.5C463.1 243.6 474.4 251.2 482.7 263.2C491.0 275.1 494.4 294.3 494.6 310.0Z" fill="#B8680A" fill-opacity=".16" stroke="#B8680A" stroke-width="1.8"/><path d="M234.3 143.0C234.8 151.1 233.6 161.6 228.6 167.8C223.5 174.1 215.7 178.0 204.0 180.5C192.4 182.9 171.3 183.6 158.6 182.6C145.8 181.6 135.7 178.4 127.4 174.2C119.1 170.1 111.8 165.5 108.6 157.9C105.5 150.2 105.6 135.9 108.6 128.1C111.5 120.3 118.0 115.1 126.3 111.0C134.7 106.9 145.8 104.0 158.5 103.3C171.3 102.6 191.9 104.0 203.0 106.7C214.2 109.4 220.3 113.5 225.5 119.5C230.7 125.6 233.8 134.9 234.3 143.0Z" fill="#006C65" fill-opacity=".2"/><path d="M459.2 143.0C459.3 151.3 456.9 162.1 450.6 168.1C444.4 174.1 434.8 176.5 421.8 179.1C408.8 181.8 386.4 185.1 372.7 184.3C359.0 183.4 348.2 178.6 339.3 174.2C330.4 169.8 322.2 165.3 319.4 157.7C316.5 150.2 319.5 136.8 322.5 129.0C325.4 121.1 328.5 114.5 337.1 110.4C345.6 106.3 359.3 105.3 373.7 104.4C388.1 103.6 410.5 103.0 423.2 105.3C436.0 107.6 444.1 111.8 450.1 118.1C456.0 124.4 459.1 134.7 459.2 143.0Z" fill="#B8680A" fill-opacity=".2"/><text x="158" y="22" text-anchor="middle" fill="#64748B">espace à l'endroit</text><text x="394" y="22" text-anchor="middle" fill="#64748B">espace en miroir</text><text transform="translate(18 122) rotate(-90)" text-anchor="middle" fill="#64748B">temps à l'endroit</text><text transform="translate(18 310) rotate(-90)" text-anchor="middle" fill="#64748B">temps à l'envers</text><text x="158" y="76" text-anchor="middle" fill="#006C65" font-weight="600" font-size="15">propre orthochrone</text><text x="158" y="95" text-anchor="middle" fill="#64748B" font-size="14">dét. +1</text><text x="394" y="86" text-anchor="middle" fill="#64748B" font-size="14">dét. −1</text><text x="158" y="346" text-anchor="middle" fill="#64748B" font-size="14">dét. −1</text><text x="394" y="346" text-anchor="middle" fill="#64748B" font-size="14">dét. +1</text><text x="166" y="134" text-anchor="middle" fill="#006C65">rotations</text><text x="402" y="137" text-anchor="middle" fill="#B8680A">rotations</text><text x="402" y="155" text-anchor="middle" fill="#B8680A">impropres</text><path d="M216 160C190 186 140 142 80 152" fill="none" stroke="#006C65" stroke-width="2.4"/><circle cx="80" cy="152" r="3.6" fill="#006C65"/><line x1="226.0" y1="160.0" x2="316.0" y2="160.0" stroke="#970E53" stroke-width="2.2" stroke-dasharray="6 5"/><polygon points="327.0,160.0 316.0,165.0 316.0,155.0" fill="#970E53"/><line x1="216.0" y1="170.0" x2="216.0" y2="254.0" stroke="#970E53" stroke-width="2.2" stroke-dasharray="6 5"/><polygon points="216.0,265.0 211.0,254.0 221.0,254.0" fill="#970E53"/><line x1="223.2" y1="166.9" x2="321.5" y2="260.2" stroke="#970E53" stroke-width="2.2" stroke-dasharray="6 5"/><polygon points="329.5,267.8 318.1,263.9 324.9,256.6" fill="#970E53"/><circle cx="216" cy="160" r="5.5" fill="#006C65"/><circle cx="336" cy="160" r="5.5" fill="#B8680A"/><circle cx="216" cy="274" r="5.5" fill="#B8680A"/><circle cx="336" cy="274" r="5.5" fill="#B8680A"/><text x="222" y="148" text-anchor="middle" fill="#006C65" font-family="'STIX Two Text','Latin Modern Roman','Cambria Math',Cambria,'Times New Roman',serif" font-size="21">1</text><text x="341" y="149" text-anchor="middle" fill="#B8680A" font-family="'STIX Two Text','Latin Modern Roman','Cambria Math',Cambria,'Times New Roman',serif" font-size="21" font-style="italic">P</text><text x="200" y="280" text-anchor="end" fill="#B8680A" font-family="'STIX Two Text','Latin Modern Roman','Cambria Math',Cambria,'Times New Roman',serif" font-size="21" font-style="italic">T</text><text x="350" y="280" text-anchor="start" fill="#B8680A" font-family="'STIX Two Text','Latin Modern Roman','Cambria Math',Cambria,'Times New Roman',serif" font-size="21" font-style="italic">PT</text></svg>
<p class="schema-cap">Dans une île, on va partout à petits pas (trait plein). D'une île à l'autre, il faut sauter&nbsp;: les flèches montrent les trois sauts, $P$, $T$ et $PT$. Les taches foncées sont les rotations, propres et impropres.</p>
</div>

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

Un signe global ne se voit pas. Pour le voir, il faut comparer un neutron qui a tourné à un neutron qui n'a pas tourné, et le plus simple est que ce soit **le même**. L'expérience a été faite en 1975. Une lame de cristal de silicium offre au neutron deux chemins, qu'il prend tous les deux à la fois. Sur l'un, un petit aimant fait tourner son spin. Une dernière lame réunit les deux moitiés et envoie le neutron vers l'un ou l'autre de deux détecteurs, selon que ses deux moitiés s'ajoutent ou se contrarient. Les neutrons passent un par un, à des centaines de mètres les uns des autres&nbsp;: chacun n'interfère qu'avec lui-même.

<div class="dyn-fig">
<div class="fig-titre">Un tour, et le neutron change de sortie</div>
<div class="tq-neutrons"></div>
<p class="dyn-cap">Les petites flèches le long des chemins sont le spin. Dans le cercle, les flèches des deux moitiés à leurs retrouvailles&nbsp;: la bleue a tourné du demi-angle $\theta/2$. La rose est leur moyenne&nbsp;: plus elle est longue, plus le neutron a de chances de sortir en haut. La courbe rose donne cette part selon $\theta$. En tirets, ce qu'on verrait si un tour ramenait tout à l'identique.</p>
</div>

Regardez ce qui se passe à 360°. Le spin est revenu exactement dans sa position de départ, et rien, sur le chemin du haut, ne trahit qu'il a tourné. Pourtant tous les neutrons sortent maintenant de l'autre côté&nbsp;: les deux moitiés sont opposées, $+1$ et $-1$. Il faut un second tour pour que tout rentre dans l'ordre. Dans la vraie expérience, le basculement est moins complet, mais la période est bien de deux tours. **Ce signe est dans la nature, pas dans nos mathématiques.**

Pour voir d'où sortent ces deux matrices par rotation et ce demi-angle, et pourquoi un tour ne se défait pas alors que deux se défont, allez voir la page sur les groupes&nbsp;: [Rotations, spineurs et SU(2)](../../../../maths/algebre/groupes/#rotations-spineurs-et-su2).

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
