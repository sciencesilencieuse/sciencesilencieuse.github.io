+++
title = "TQC-22 : les monopôles"
date = 2026-12-23T10:00:00+01:00
weight = 23
hidden = true
csscommun = ["maths.css", "dyn.css", "tqc.css"]
+++

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../instantons/">‹ Partie 21</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../hall/">Partie 23 ›</a>
</nav>

# Un pôle, un seul

<p class="tqc-source">Partie 22 des notes de lecture de <i>Quantum Field Theory for the Gifted Amateur</i>, de Thomas Lancaster et Stephen Blundell.</p>

Prenez un aimant droit. Un bout est le nord, l'autre le sud. Cassez-le en deux pour séparer les pôles&nbsp;: vous avez deux aimants, chacun avec son nord et son sud. Cassez encore. Encore. Descendez jusqu'à l'atome, jusqu'à l'électron&nbsp;: c'est toujours un petit aimant complet. Personne n'a jamais tenu un nord tout seul.

Voici maintenant un autre fait, qui n'a rien à voir. La charge du proton et celle de l'électron sont opposées, avec une précision d'au moins vingt chiffres. Pourtant, ces deux particules n'ont rien en commun. L'une est un sac de quarks, l'autre un point. Qui a réglé la balance&nbsp;?

En 1931, Paul Dirac relie les deux questions, par un argument de quelques lignes. **S'il existe un seul pôle isolé, un seul, n'importe où dans l'Univers, alors toutes les charges électriques sont obligées d'être des multiples entiers d'une même charge.** Nous allons le démontrer deux fois. Puis nous verrons que certains vides fabriquent des pôles, qu'ils le veuillent ou non. Et qu'un détecteur, une nuit de Saint-Valentin, en a peut-être vu passer un.

Le chemin&nbsp;:

1. une charge, un pôle, et un moment cinétique qui **sort de nulle part**&nbsp;;
2. la même conclusion en faisant le tour d'une sphère&nbsp;;
3. un **hérisson** que l'on ne peut pas peigner, et la grande famille des nœuds&nbsp;;
4. où sont-ils passés&nbsp;?

## Une charge et un pôle

### Une symétrie boiteuse

Dans le vide, sans aucune charge, les équations de Maxwell traitent les champs $\boldsymbol{E}$ et $\boldsymbol{B}$ presque à égalité. On peut même les échanger&nbsp;: $\boldsymbol{E}\to\boldsymbol{B}$, $\boldsymbol{B}\to-\boldsymbol{E}$, et rien ne change. La lumière ne sait pas lequel de ses deux champs est l'électrique.

Dès qu'il y a de la matière, l'égalité est rompue. Il y a des charges, d'où les lignes de $\boldsymbol{E}$ sortent. Il n'y a rien d'où les lignes de $\boldsymbol{B}$ sortiraient&nbsp;: elles se referment toujours. On l'écrit $\boldsymbol{\nabla}\cdot\boldsymbol{B}=0$. Est-ce une loi, ou un constat&nbsp;?

Imaginons donc un pôle isolé, au repos. Son champ part dans toutes les directions et s'étale sur des sphères de plus en plus grandes&nbsp;:

<div class="bloc bloc-def">
<div class="bloc-titre">Pôle magnétique</div>

<p>$$B(r) = \frac{g}{4\pi r^2}$$</p>

$g$ est la **charge magnétique**. C'est aussi le flux total qui sort du pôle, à travers n'importe quelle surface qui l'entoure.

</div>

### Une déviation qui ne dépend de rien

Lançons une particule de charge $q$ à côté du pôle, assez vite pour qu'elle soit à peine déviée. Elle passe à la distance $b$. La force magnétique $q\boldsymbol{v}\times\boldsymbol{B}$ est perpendiculaire à la vitesse et à la ligne qui joint au pôle. Elle ne pousse donc pas vers le pôle, ni à l'opposé&nbsp;: elle pousse **de côté**, hors du plan. La particule passait à gauche du pôle&nbsp;; elle repart en montant.

Calculons de combien. Plus elle va vite, plus la force est grande, mais moins elle dure. Les deux se compensent.

<details class="encadre calcul">
<summary class="encadre-titre">L'impulsion reçue</summary>

À l'instant où la particule est à l'abscisse $x$ sur sa ligne, la composante utile du champ est $B\\,b/r$, avec $r^2=b^2+x^2$. L'impulsion reçue est

<p>$$\Delta p=\int q\,v\,\frac{g\,b}{4\pi r^3}\,{\mathrm{d}} t = \frac{qg\,b}{4\pi}\int_{-\infty}^{\infty}\frac{{\mathrm{d}} x}{(b^2+x^2)^{3/2}} = \frac{qg}{2\pi b}$$</p>

La vitesse a disparu, parce que $v\\,{\mathrm{d}} t={\mathrm{d}} x$. L'intégrale vaut $2/b^2$.

</details>

L'impulsion reçue est $qg/2\pi b$. Multiplions par le bras de levier $b$ pour obtenir le changement de moment cinétique&nbsp;:

<p>$$\Delta L = \frac{qg}{2\pi}$$</p>

Relisez. **La vitesse, la distance, la masse&nbsp;: tout a disparu.** Une particule qui passe à un kilomètre du pôle reçoit le même moment cinétique que celle qui le frôle.

### Où était-il caché&nbsp;?

Le moment cinétique se conserve. Si la particule en a gagné, quelqu'un en a perdu. Le pôle&nbsp;? Il est resté immobile. Il ne reste qu'un suspect&nbsp;: le **champ**.

Une charge et un pôle posés côte à côte, sans bouger, ont un champ $\boldsymbol{E}$ et un champ $\boldsymbol{B}$ qui se croisent. Et des champs croisés transportent de l'impulsion&nbsp;: c'est ainsi que la lumière pousse. Ici, cette impulsion tourne en rond autour de la ligne qui joint les deux objets. Tout est immobile, et pourtant il y a là une toupie.

<div class="bloc bloc-theo">
<div class="bloc-titre">La toupie immobile</div>

Une charge $q$ et un pôle $g$ au repos ont ensemble un moment cinétique

<p>$$L=\frac{qg}{4\pi}$$</p>

dirigé de la charge vers le pôle, **quelle que soit la distance** qui les sépare.

</div>

Tout est clair. Avant le passage, la toupie pointait vers l'avant, puisque le pôle était devant. Après, elle pointe vers l'arrière. Elle s'est retournée&nbsp;: le changement est $2\times qg/4\pi$, celui que nous venons de calculer.

<div class="dyn-fig">
<div class="fig-titre">Une charge tourne autour d'un pôle</div>
<div class="tq-cone"></div>
<p class="dyn-cap">Le pôle est au centre, la charge arrive de la gauche. Sa vitesse ne change jamais, seulement sa direction. Sa trajectoire s'enroule sur un <b>cône</b> parfait, puis s'en va. Faites glisser l'image pour tourner autour, et augmentez la charge du pôle.</p>
</div>

<div class="encadre anecdote">
<div class="encadre-titre">Des rayons aspirés</div>

En 1896, à Christiania, Kristian Birkeland approche un fort aimant d'un tube où circulent des rayons cathodiques. Les rayons, au lieu d'être simplement déviés, sont aspirés vers le pôle et s'y concentrent. Birkeland pense aux aurores boréales. Henri Poincaré, à Paris, prend sa plume&nbsp;: il remplace l'aimant par un pôle unique, résout le problème exactement, et trouve le cône. On ne sait pas encore ce que sont les rayons cathodiques. L'électron sera découvert l'année suivante.

</div>

### Le coup de Dirac, en une ligne

Nous avons un moment cinétique. Or la mécanique quantique ne permet pas n'importe quel moment cinétique. À la [partie&nbsp;14](../tqc13/), nous avons vu pourquoi&nbsp;: un objet que l'on fait tourner doit revenir à lui-même au bout d'un tour, ou de deux. Un moment cinétique est toujours un multiple entier de $\hbar/2$. Donc $qg/4\pi=n\hbar/2$&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">Condition de Dirac</div>

<p>$$q\,g = n\,h\qquad n=0,\,\pm1,\,\pm2,\dots$$</p>

</div>

Supposons qu'il existe un pôle de charge $g$, quelque part. Alors **toute** charge électrique $q$ est un multiple entier de $h/g$. L'électron, le proton, votre stylo. Pas parce que les particules se sont concertées, mais parce qu'une toupie ne peut pas tourner n'importe comment. La balance n'a pas été réglée&nbsp;: elle n'a que des crans.

<div class="encadre">
<div class="encadre-titre">Fabriquer un fermion avec deux bosons</div>

Prenons $n=1$. La toupie vaut $\hbar/2$. Attachons une charge sans spin à un pôle sans spin&nbsp;: deux objets bien tranquilles, deux **bosons**. La paire a un spin un demi. Il lui faut deux tours pour revenir à elle-même, et si l'on échange deux de ces paires, un signe moins apparaît. C'est un **fermion**. Le demi-tour n'était dans aucun des deux morceaux. Il était dans le champ, entre les deux.

</div>

## Le tour de la sphère

### Une boucle a deux côtés

Voici la seconde démonstration. Elle ne parle ni de force, ni de toupie. Seulement de géométrie.

À la [partie&nbsp;10](../tqc10/), nous avons vu qu'une particule chargée qui fait le tour d'un flux $\Phi$ voit sa flèche tourner de l'angle $q\Phi/\hbar$. C'est l'effet Aharonov–Bohm. Le flux $\Phi$ est celui qui traverse une surface tendue sur la boucle, comme un film de savon. Et peu importe laquelle.

Plaçons un pôle au centre d'une sphère, et promenons l'électron le long d'un cercle, un parallèle. Quelle surface prendre&nbsp;? La calotte du dessus&nbsp;? Ou celle du dessous&nbsp;? Les deux ont la même boucle pour bord. Mais elles n'ont pas le même flux. À elles deux, elles couvrent la sphère, donc elles se partagent tout le flux $g$.

Or l'électron n'a fait qu'**un** tour, et sa flèche n'a qu'**un** angle. Les deux calculs doivent donner la même flèche. Ils ont le droit de différer, mais seulement d'un nombre entier de tours&nbsp;:

<p>$$\frac{q\,\Phi_{\text{haut}}}\hbar-\left(-\frac{q\,\Phi_{\text{bas}}}\hbar\right) = \frac{q\,g}\hbar = 2\pi n$$</p>

(Le signe moins vient de ce que, vue du dessous, la boucle est parcourue dans l'autre sens.) C'est encore $qg=nh$.

<div class="dyn-fig">
<div class="fig-titre">Deux calculs, une seule flèche</div>
<div class="tq-boucle"></div>
<p class="dyn-cap">À gauche, un pôle au centre d'une sphère, et un électron qui fait le tour d'un parallèle. Chaque trait du champ a la couleur de la calotte qu'il perce. À droite, l'angle de sa flèche, calculé avec la calotte du haut, puis avec celle du bas. Changez le produit $qg/h$&nbsp;: les deux flèches ne sont d'accord que s'il est entier. Elles le sont alors pour tous les parallèles à la fois.</p>
</div>

### Il faut deux cartes

Un détail devrait vous inquiéter. À la [partie&nbsp;5](../tqc5/), le champ magnétique était $\boldsymbol{B}=\boldsymbol{\nabla}\times\boldsymbol{A}$, et un champ de cette forme n'a jamais de source. Comment un pôle peut-il exister dans un monde décrit par un potentiel&nbsp;?

Pensez à une carte de la Terre. Aucune carte plane ne montre toute la Terre sans la déchirer quelque part. Est-ce un défaut de la Terre&nbsp;? Non, un défaut des cartes. On en prend deux&nbsp;: une pour le nord, une pour le sud. Sur l'équateur, elles se recouvrent, et l'on sait passer de l'une à l'autre.

Pour le pôle, c'est pareil. Il n'existe pas un potentiel $\boldsymbol{A}$ valable partout autour de lui. Il en existe un au nord, un autre au sud. À l'équateur, ils diffèrent d'un changement de jauge, c'est-à-dire d'une rotation des flèches. En faisant le tour de l'équateur, cette rotation doit se raccorder, et l'on **compte** ses tours. Leur nombre est l'entier $n$ de Dirac.

Le voici donc une fois de plus. La charge électrique est entière pour la même raison que le flux d'un supraconducteur&nbsp;: une flèche qui fait le tour doit retomber sur elle-même.

<details class="encadre calcul">
<summary class="encadre-titre">La corde de Dirac</summary>

Dirac, lui, n'a utilisé qu'une carte. Il faut alors une déchirure&nbsp;: une ligne qui part du pôle et s'en va à l'infini, et par laquelle le flux $g$ arrive en cachette, comme dans un solénoïde infiniment fin. Le pôle est le bout de ce solénoïde. Pour que la supercherie soit parfaite, il faut que rien ne la révèle, même pas l'effet Aharonov–Bohm. L'angle $qg/\hbar$ doit donc être un nombre entier de tours. Déplacez la corde&nbsp;: elle est ailleurs, et rien n'a changé. C'est un pli de la carte, pas une montagne.

</details>

### Un géant

Quelle est la force d'un pôle&nbsp;? Au minimum, $g=h/e$, soit $4{,}1\cdot10^{-15}$&nbsp;weber. Cela paraît peu. Comparons ce qui est comparable&nbsp;: la force entre deux pôles, et la force entre deux électrons, à la même distance.

<details class="encadre calcul">
<summary class="encadre-titre">Le rapport des forces</summary>

L'intensité de la force électrique est $\alpha=e^2/4\pi\approx1/137$ (avec $\hbar=c=1$). Pour les pôles, c'est $\alpha\_m=g^2/4\pi$, avec $g=2\pi/e$&nbsp;:

<p>$$\alpha_m=\frac{(2\pi)^2}{4\pi e^2}=\frac{\pi}{4\pi\alpha}=\frac1{4\alpha}\approx34$$</p>

Le rapport est $\alpha\_m/\alpha=1/4\alpha^2\approx4700$.

</details>

Deux pôles s'attirent **quatre mille sept cents fois** plus fort que deux charges. C'est inévitable&nbsp;: le produit $eg$ est fixé, donc si l'un est petit, l'autre est grand. C'est aussi une mauvaise nouvelle. Un développement en puissances de 34 ne converge vers rien. Les diagrammes de Feynman, si efficaces pour l'électron, ne servent à rien pour les pôles.

<div class="encadre">
<div class="encadre-titre">Et si c'était nous, le nœud&nbsp;?</div>

Retournons l'argument. Pour quelqu'un qui aurait choisi les pôles comme particules ordinaires, les électrons seraient des géants inextricables. Dans certaines théories très symétriques, on a de bonnes raisons de penser que les deux descriptions sont **exactement** équivalentes&nbsp;: une particule simple dans l'une est un nœud dans l'autre. La question «&nbsp;qu'est-ce qui est élémentaire&nbsp;?&nbsp;» n'aurait alors pas de réponse. Elle dépendrait du dictionnaire.

</div>

## Le hérisson

### Un vide en forme de sphère

Le pôle de Dirac est possible. On a le droit de l'ajouter, ou non. En 1974, Gerard 't&nbsp;Hooft à Utrecht et Alexandre Poliakov à Moscou découvrent, chacun de son côté, que certaines théories n'ont pas ce choix.

Prenons un champ de Higgs qui soit une flèche ordinaire, à trois composantes. Dans le vide, sa longueur est fixée, $v$, et sa direction est libre. L'ensemble des vides est donc une **sphère**. Et l'horizon de notre espace, vu de très loin, est aussi une sphère. En regardant dans chaque direction du ciel, quel vide rencontre-t-on&nbsp;?

Si c'est partout le même, rien à dire. Mais on peut aussi choisir la réponse la plus naturelle&nbsp;: dans chaque direction, la flèche pointe **vers l'extérieur**. C'est un hérisson. Loin du centre, chaque morceau d'espace est un vide parfaitement convenable. Et l'ensemble est un nœud&nbsp;: aucune déformation ne peut coucher tous les piquants.

<div class="dyn-fig">
<div class="fig-titre">Peigner un hérisson</div>
<div class="tq-herisson"></div>
<p class="dyn-cap">Chaque flèche est le champ, dans une direction du ciel. Essayez de toutes les coiffer vers le haut. Elles cèdent presque toutes, mais il en reste toujours une qui résiste, et les voisines se tordent autour d'elle. Le compteur mesure combien de fois les flèches couvrent la sphère&nbsp;: il ne bouge pas. Faites glisser pour tourner.</p>
</div>

Au centre, la flèche ne sait plus où pointer. Il ne lui reste qu'à s'annuler&nbsp;: au cœur du hérisson, la symétrie est restaurée. C'est déjà arrivé au vortex.

### Il a un pôle, sans qu'on l'ait demandé

Comme le vortex, un hérisson seul coûterait une énergie infinie, parce que la flèche tourne encore très loin du centre. Et comme lui, il est sauvé par la jauge&nbsp;: les messagers compensent la rotation de la flèche d'un point à l'autre. Mais la compensation ne peut pas être parfaite, et ce qui reste est un champ magnétique.

Pourquoi&nbsp;? Une flèche que l'on promène sur une sphère sans la faire tourner revient tournée. C'est une propriété des surfaces courbes. Partez du pôle Nord avec une lance pointée devant vous. Descendez jusqu'à l'équateur. Marchez de côté, d'un quart de tour, sans pivoter&nbsp;: la lance pointe toujours vers le sud. Remontez à reculons. Vous revoilà au pôle, et votre lance a tourné de 90°, l'**angle solide** que vous avez entouré (un huitième de $4\pi$).

Le messager qui n'a pas de masse, le photon de cette théorie, est la rotation autour de la flèche. Son flux compte donc l'angle solide que les flèches balaient. Sur tout l'horizon, elles couvrent la sphère entière, une fois&nbsp;: $4\pi$.

<div class="bloc bloc-theo">
<div class="bloc-titre">Le pôle de 't Hooft et Poliakov</div>

Dans une théorie où le vide est une sphère, et où les messagers lourds ont la charge $e$, le hérisson est un pôle de charge

<p>$$g = \frac{4\pi}e\qquad\left(\text{soit }\frac{2h}e\right)$$</p>

et de masse $M\approx M\_W/\alpha$, plus de cent fois celle des messagers lourds.

</div>

Le pôle n'est plus une hypothèse. C'est un **objet**, avec un cœur, une taille et une masse calculables, fait des champs que l'on avait déjà. Et l'entier de Dirac est un nombre de fois où une sphère s'enroule sur une sphère.

<details class="encadre calcul">
<summary class="encadre-titre">La masse, sans résoudre d'équation</summary>

Loin du cœur, tout le champ magnétique est celui d'un pôle. Son énergie, au-delà d'un rayon $R$, est

<p>$$\int_R^\infty\frac{B^2}2\,4\pi r^2\,{\mathrm{d}} r = \frac{g^2}{8\pi R} = \frac{2\pi}{e^2R}$$</p>

Un pôle ponctuel aurait une énergie infinie. Mais le cœur a une taille&nbsp;: celle de la portée des messagers lourds, $R\sim1/M\_W$. On trouve $M\sim2\pi M\_W/e^2=M\_W/2\alpha$. Le cœur et la flèche ajoutent à peu près autant. Un calcul exact, dans le cas le plus favorable, donne $M\_W/\alpha$.

Le petit nombre est au dénominateur, comme pour le kink et pour l'instanton. Encore un objet que les diagrammes ne voient pas.

</details>

### La famille au complet

Posons côte à côte tous les nœuds que nous avons rencontrés. Pour chacun, il y a deux formes&nbsp;: celle de l'horizon, et celle de l'ensemble des vides. L'objet existe quand la première peut s'enrouler sur la seconde.

<div class="tableau-large">

| | il vit dans | son horizon | ses vides | on l'a vu |
|---|---|---|---|---|
| **kink** ([10](../tqc10/)) | une ligne | deux points | deux points | parois dans un aimant |
| **vortex** ([10](../tqc10/), [11](../superfluides/)) | un plan | un cercle | un cercle | hélium, supraconducteurs |
| **pôle** (ici) | l'espace | une sphère | une sphère | pas encore |
| **instanton** ([21](../instantons/)) | l'espace-temps | une sphère à trois dimensions | une sphère à trois dimensions | par ses effets |

</div>

Quatre objets, une seule idée, et une dimension de plus à chaque ligne.

<div class="exercice">
<div class="exercice-titre">Et le Higgs, le vrai&nbsp;?</div>

Le champ de Higgs de la [partie&nbsp;20](../tqc17/) a deux composantes complexes, donc quatre nombres réels, et une longueur fixée. Quelle est la forme de l'ensemble de ses vides&nbsp;? Y a-t-il un hérisson&nbsp;?

<details class="solution">
<summary>Réponse</summary>

Quatre nombres dont la somme des carrés est fixée&nbsp;: c'est une **sphère à trois dimensions**. L'horizon, lui, est une sphère ordinaire, à deux dimensions. Or un élastique posé sur un ballon peut toujours glisser et se resserrer en un point. De la même façon, une sphère ordinaire posée sur une sphère à trois dimensions peut toujours se resserrer. Pas d'enroulement, pas de nœud&nbsp;: la théorie de Weinberg et Salam n'**oblige** pas les pôles à exister.

</details>

</div>

## Où sont-ils&nbsp;?

### Un grain de pollen dans un point

La force électromagnétique et la force faible étaient une même chose dans l'Univers chaud. Beaucoup de physiciens pensent que la force forte les rejoint plus haut encore, vers $10^{16}$&nbsp;GeV. Dans toutes ces théories de **grande unification**, l'électromagnétisme sort d'une symétrie plus vaste, et dans toutes, sans exception, il y a des hérissons.

Leur masse serait d'environ $10^{17}$&nbsp;GeV, deux dixièmes de microgramme. C'est celle d'un gros grain de pollen. Le tout dans un cœur des millions de milliards de fois plus petit qu'un proton. Aucune machine n'en fabriquera. Il faudrait un accélérateur qui aille d'ici aux étoiles.

Mais le Big Bang, lui, avait les moyens.

<div class="encadre">
<div class="encadre-titre">Beaucoup trop</div>

Quand l'Univers s'est refroidi, le champ a dû choisir une direction. Mais deux régions trop éloignées pour que la lumière ait eu le temps d'aller de l'une à l'autre n'ont pas pu se concerter. Chacune a choisi au hasard. Et là où des choix différents se rencontrent, il reste des nœuds&nbsp;: à peu près un par région. En 1979, John Preskill, encore étudiant, fait le compte. Il devrait y avoir aujourd'hui autant de pôles que de protons, chacun cent millions de milliards de fois plus lourd. L'Univers se serait effondré sur lui-même depuis longtemps.

Cette catastrophe a rendu un fier service. En décembre 1979, Alan Guth cherche comment s'en débarrasser. Il imagine que l'Univers, coincé quelques instants dans un **faux vide** comme celui de la [partie&nbsp;21](../instantons/), se soit dilaté de façon vertigineuse. Les pôles sont toujours là, mais dispersés&nbsp;: peut-être un seul dans tout l'Univers visible. Il s'aperçoit dans la nuit que cela explique aussi pourquoi l'espace est si plat. C'est l'**inflation**.

</div>

### La nuit de la Saint-Valentin

Comment détecter un pôle qui passe&nbsp;? Avec ce que nous savons des supraconducteurs ([partie&nbsp;19](../supraconducteurs/)). Prenez un anneau de métal supraconducteur. Le flux qui le traverse ne peut pas changer&nbsp;: un courant naît, qui compense exactement toute perturbation.

Faites passer un aimant ordinaire à travers l'anneau. Le nord approche, le courant monte. Le sud suit, le courant redescend. À la fin, il ne reste rien.

Faites passer un pôle. Le nord approche, traverse... et rien ne suit. Le courant monte, et **reste**. Pour toujours. La hauteur de la marche ne dépend ni de la masse du pôle, ni de sa vitesse, ni du trajet. C'est exactement deux quanta de flux, puisque $g=h/e$ et que le quantum d'un supraconducteur est $h/2e$.

<div class="dyn-fig">
<div class="fig-titre">Un aimant, un pôle</div>
<div class="tq-saut"></div>
<p class="dyn-cap">Un objet traverse un anneau supraconducteur. À droite, le courant dans l'anneau, compté en quanta de flux. L'aimant laisse l'anneau comme il l'a trouvé. Le pôle y laisse sa signature. Changez la vitesse&nbsp;: la marche est plus ou moins raide, mais toujours de la même hauteur.</p>
</div>

<div class="encadre anecdote">
<div class="encadre-titre">Un seul clic</div>

Stanford, 1982. Blas Cabrera a construit un tel anneau, large de cinq centimètres, et l'a laissé tourner seul des mois durant. Le 14 février, jour de la Saint-Valentin, il n'y a personne au laboratoire. En revenant, il trouve sur le papier de l'enregistreur une marche, nette. Sa hauteur&nbsp;: huit quanta pour une bobine de quatre tours, donc deux par tour. Exactement un pôle de Dirac.

Il n'en a plus jamais vu. On a construit des anneaux bien plus grands, puis des détecteurs longs comme un terrain de football, sous une montagne d'Italie. Rien. Aujourd'hui, tout le monde pense à un accident de l'appareil. Personne ne sait lequel.

</div>

Il existe pourtant des pôles, mais pas dans le vide.

<div class="encadre">
<div class="encadre-titre">Des pôles dans un cristal</div>

Dans certains cristaux que l'on appelle **glaces de spin**, de minuscules aimants sont posés aux sommets de tétraèdres. Leur règle, à froid, est la suivante&nbsp;: dans chaque tétraèdre, deux aimants pointent vers l'intérieur, deux vers l'extérieur. Retournez un seul aimant. Un tétraèdre a maintenant trois entrants, et son voisin trois sortants. On a créé un nord et un sud. Retournez d'autres aimants, de proche en proche&nbsp;: les deux défauts s'éloignent l'un de l'autre, sans qu'il en coûte presque rien. Ils se promènent et s'attirent en $1/r^2$, comme de vrais pôles. On les a observés en 2009.

Ce ne sont pas ceux de Dirac&nbsp;: leur charge n'est pas quantifiée, et leurs lignes de champ reviennent en cachette par le chemin des aimants retournés. C'est une corde de Dirac, mais que l'on peut voir.

</div>

Où en sommes-nous&nbsp;? Un argument de géométrie explique un fait vérifié à vingt décimales, à condition qu'existe un objet que personne n'a trouvé. Dirac, en 1931, écrivait à peu près ceci&nbsp;: il serait surprenant que la nature n'en ait pas fait usage. Cinquante ans plus tard, il n'y croyait plus. D'autres continuent d'attendre, avec des anneaux froids. **Il suffirait d'un seul.**

## À retenir

1. Une charge et un pôle ont ensemble un moment cinétique $qg/4\pi$, indépendant de leur distance.
2. Comme un moment cinétique est un multiple de $\hbar/2$, on a $qg=nh$. Un seul pôle suffit pour que toutes les charges soient quantifiées.
3. Une boucle sur une sphère a deux côtés. Les deux calculs de la phase doivent s'accorder&nbsp;: c'est la même condition.
4. Autour d'un pôle, il faut deux cartes pour le potentiel. L'entier compte les tours de leur raccord.
5. Si la charge électrique est faible, la charge magnétique est forte&nbsp;: deux pôles s'attirent 4700 fois plus que deux électrons ne se repoussent.
6. Quand les vides forment une sphère, le champ peut faire le hérisson, et ce hérisson est un pôle, de masse $M\_W/\alpha$.
7. Kink, vortex, pôle, instanton&nbsp;: un horizon qui s'enroule sur l'ensemble des vides.
8. Un pôle qui traverse un anneau supraconducteur y laisse un courant définitif.

<div class="encadre pieges">
<div class="encadre-titre">Pièges</div>

- L'argument de Dirac n'affirme pas que les pôles existent. Il dit ce qui arriverait s'il y en avait un.
- La corde de Dirac n'est pas un objet. Un vrai solénoïde, si fin soit-il, a deux bouts.
- La charge des quarks est $\frac13$ de celle du proton. Un pôle de charge $h/e$ semble alors interdit&nbsp;: c'est que les pôles portent aussi un champ de couleur, et qu'il faut compter les deux phases ensemble.
- Le flux du hérisson est $2h/e$, le double du minimum&nbsp;: dans la même théorie, on a le droit d'ajouter des particules de charge $e/2$, et la condition de Dirac tient compte d'elles.
- La force d'un pôle sur une charge immobile est nulle. Seule une charge en mouvement le sent.

</div>

**Et maintenant&nbsp;?** Un seul pôle, et toutes les charges seraient des multiples entiers de la plus petite. Dans le vide, la plus petite que l'on ait vue circuler librement est celle de l'électron. Descendons maintenant dans un morceau de cristal, tout près du zéro absolu. Il n'y a là que des électrons, bien entiers. Et pourtant, on y mesure des charges d'**un tiers**. C'est la [partie&nbsp;23](../hall/).

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../instantons/">‹ Partie 21</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../hall/">Partie 23 ›</a>
</nav>

<script src="/js/legendes.js"></script>
<script src="/js/dynsys.js"></script>
<script src="/js/tqc/commun.js"></script>
<script type="module" src="/js/tqc/monopoles3d.js"></script>
