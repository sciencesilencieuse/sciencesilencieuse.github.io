+++
title = "TQC-4 : quantifier un champ"
date = 2021-03-06T14:20:50+01:00
weight = 5
hidden = true
csscommun = ["maths.css", "dyn.css", "tqc.css"]
+++

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../tqc3/">‹ Partie 3</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../tqc5/">Partie 5 ›</a>
</nav>

# Un champ devient des particules

<p class="tqc-source">Partie 4 des notes de lecture de <i>Quantum Field Theory for the Gifted Amateur</i>, de Thomas Lancaster et Stephen Blundell.</p>

Deux électrons, l'un fabriqué au Big Bang, l'autre hier dans un accélérateur, sont rigoureusement identiques. Pas «&nbsp;très ressemblants&nbsp;»&nbsp;: identiques. Aucune usine n'y parviendrait. Comment la nature fait-elle&nbsp;?

La réponse tient en une phrase, et ce chapitre va la construire. Il n'y a pas deux électrons fabriqués selon le même plan, il y a **un seul champ**, et les électrons en sont les notes. Deux *la* joués sur la même corde ne se ressemblent pas&nbsp;: ils sont la même vibration.

Le chemin est une recette, suivie de quatre exemples. Chacun naît d'un manque du précédent&nbsp;:

1. le [champ réel](#champ-scalaire-réel-le-laboratoire) nous sert de laboratoire. Il donne des particules, mais sans charge&nbsp;;
2. le [champ complexe](#champ-scalaire-complexe-pour-avoir-une-charge) a une phase, donc une charge, donc des **antiparticules**&nbsp;;
3. le [champ à plusieurs composantes](#champ-à-plusieurs-composantes-généraliser-la-charge) généralise la charge&nbsp;: c'est l'**isospin**&nbsp;;
4. le [champ vectoriel](#champ-vectoriel-massif-quand-les-composantes-vivent-dans-minkowski) a des composantes qui pointent dans l'espace-temps&nbsp;: ce sont les **polarisations**.

## La recette de la quantification canonique des champs

<div class="bloc bloc-prop">
<div class="bloc-titre">Cinq étapes</div>

1. **Écrire** la densité lagrangienne classique. C'est la seule étape qui demande de l'imagination.
2. **Calculer** le moment conjugué $\pi=\partial{\mathcal{L}}/\partial\dot\phi$, puis le hamiltonien.
3. **Promouvoir** le champ et son moment en opérateurs, et leur imposer des commutateurs. La mécanique quantique entre ici, et nulle part ailleurs.
4. **Décomposer** en modes, c'est-à-dire en oscillateurs indépendants, avec leurs échelles ${\hat{a}}$ et ${\hat{a}^\dagger}$.
5. **Ranger** les opérateurs dans le bon ordre pour fixer le zéro de l'énergie.

</div>

Nous avons déjà suivi cette recette sans le dire, avec la chaîne de ressorts de la [partie&nbsp;1](../tqc1/). Il ne reste qu'à rapprocher les masses jusqu'à ne plus les voir.

La quatrième étape n'est pas toujours possible. Elle réussit tant que le lagrangien est **quadratique**. Les termes d'interaction mélangent les modes&nbsp;; il faudra alors ruser.

<div class="encadre">
<div class="encadre-titre">Pourquoi partir du lagrangien, si l'énergie est le hamiltonien&nbsp;?</div>

Parce que les symétries s'y lisent à l'œil nu. Dans $\frac12(\partial\_\mu\phi)^2-\frac12m^2\phi^2$, tout est contracté&nbsp;: l'invariance relativiste est évidente. Le hamiltonien, lui, est l'énergie, une seule des quatre composantes d'un quadrivecteur. Il a choisi un temps, donc un observateur.

Le lagrangien dit **quelle** théorie on étudie, le hamiltonien dit **comment** elle évolue.

</div>

## Champ scalaire réel&nbsp;: le laboratoire

### Du lagrangien au hamiltonien

<p>$${\mathcal{L}} = \tfrac12(\partial_\mu\phi)^2-\tfrac12m^2\phi^2$$</p>

Le moment conjugué est $\pi=\dot\phi$, et le hamiltonien

<p>$${\mathcal{H}} = \tfrac12\pi^2+\tfrac12(\boldsymbol{\nabla}\phi)^2+\tfrac12m^2\phi^2$$</p>

Trois termes, trois façons de dépenser de l'énergie&nbsp;: **bouger** (la corde monte ou descend), **se tordre** (deux points voisins ne sont pas à la même hauteur), et simplement **exister** (la corde n'est pas à zéro). Ce dernier coût, c'est la masse.

### Le passage au quantique

En mécanique quantique, $\[\hat{x},\hat{p}\]={\mathrm{i}}$, et deux particules différentes s'ignorent. Un champ est une collection de degrés de liberté, un par point de l'espace. On impose donc, à un même instant&nbsp;:

<div class="bloc bloc-def">
<div class="bloc-titre">Commutateurs à temps égaux</div>

<p>$$\big[\hat{\phi}(t,\boldsymbol{x}),\hat{\pi}(t,\boldsymbol{y})\big] = {\mathrm{i}}\,\delta^{(3)}(\boldsymbol{x}-\boldsymbol{y})$$</p>

<p>$$\big[\hat{\phi},\hat{\phi}\big] = \big[\hat{\pi},\hat{\pi}\big] = 0$$</p>

</div>

Le $\delta$ dit&nbsp;: chaque point de l'espace est un petit oscillateur quantique, et des points différents sont des oscillateurs différents. Leur couplage ne vient pas de là, il vient du terme $(\boldsymbol{\nabla}\phi)^2$.

### La décomposition en modes

Tous ces oscillateurs couplés forment un écheveau. Nous connaissons le remède depuis la [partie&nbsp;1](../tqc1/)&nbsp;: ne plus regarder les points, mais les **ondes**. Pour la chaîne, on avait trouvé (section [N oscillateurs couplés](../tqc1/#n-oscillateurs-couplés))

<p>$$\hat{x}_j = \sum_k\sqrt{\frac{\hbar}{2m\omega_kN}}\left({\hat{a}}_k{\mathrm{e}}^{{\mathrm{i}} kja}+{\hat{a}^\dagger}_k{\mathrm{e}}^{-{\mathrm{i}} kja}\right)$$</p>

Passons au continu. Le numéro $j$ devient la position $\boldsymbol{x}$, la somme devient une intégrale, et la fréquence devient $E\_{\boldsymbol{p}} = \sqrt{\boldsymbol{p}^2+m^2}$. Dans la représentation d'Heisenberg, ${\hat{a}}\_{\boldsymbol{p}}$ tourne au rythme ${\mathrm{e}}^{-{\mathrm{i}} E\_{\boldsymbol{p}}t}$&nbsp;: enlever une particule d'énergie $E$, c'est retirer cette phase à l'état. Le temps et l'espace se rejoignent alors dans $p\cdot x = E\_{\boldsymbol{p}}t-\boldsymbol{p}\cdot\boldsymbol{x}$.

<div class="bloc bloc-theo">
<div class="bloc-titre">Champ scalaire réel</div>

<p>$$\hat{\phi}(x) = \int\!\frac{{\mathrm{d}}^3p}{(2\pi)^{3/2}\sqrt{2E_{\boldsymbol{p}}}}\left({\hat{a}}_{\boldsymbol{p}}\,{\mathrm{e}}^{-{\mathrm{i}} p\cdot x}+{\hat{a}^\dagger}_{\boldsymbol{p}}\,{\mathrm{e}}^{{\mathrm{i}} p\cdot x}\right)$$</p>

<p>$$[{\hat{a}}_{\boldsymbol{p}},{\hat{a}^\dagger}_{\boldsymbol{q}}] = \delta^{(3)}(\boldsymbol{p}-\boldsymbol{q})$$</p>

</div>

Cette formule est le cœur du chapitre. Prenons le temps de la lire.

- Le champ est une somme d'ondes, une par impulsion possible.
- Chaque onde vient en deux morceaux&nbsp;: l'un **détruit** une particule, l'autre en **crée** une.
- Le facteur $1/\sqrt{2E}$ est l'amplitude naturelle d'un oscillateur de fréquence $E$, celle-là même de la [partie&nbsp;1](../tqc1/). Un ressort raide bouge peu.

<details class="encadre calcul">
<summary class="encadre-titre">Vérifier que tout s'emboîte</summary>

Dérivons par rapport au temps pour obtenir $\hat{\pi}$. Un facteur $\mp{\mathrm{i}} E$ descend des exponentielles&nbsp;:

<p>$$\hat{\pi}(x) = \int\!\frac{{\mathrm{d}}^3p}{(2\pi)^{3/2}\sqrt{2E_{\boldsymbol{p}}}}(-{\mathrm{i}} E_{\boldsymbol{p}})\left({\hat{a}}_{\boldsymbol{p}}{\mathrm{e}}^{-{\mathrm{i}} p\cdot x}-{\hat{a}^\dagger}_{\boldsymbol{p}}{\mathrm{e}}^{{\mathrm{i}} p\cdot x}\right)$$</p>

Dans le commutateur de $\hat{\phi}$ et $\hat{\pi}$, le facteur $1/\sqrt{2E}$ de l'un rencontre $E/\sqrt{2E}$ de l'autre&nbsp;: il reste $\frac12$, sans énergie. Les deux termes croisés donnent chacun la même intégrale,

<p>$$\big[\hat{\phi}(\boldsymbol{x}),\hat{\pi}(\boldsymbol{y})\big] = \frac{{\mathrm{i}}}{2}\int\!\frac{{\mathrm{d}}^3p}{(2\pi)^3}\left({\mathrm{e}}^{{\mathrm{i}}\boldsymbol{p}\cdot(\boldsymbol{x}-\boldsymbol{y})}+{\mathrm{e}}^{-{\mathrm{i}}\boldsymbol{p}\cdot(\boldsymbol{x}-\boldsymbol{y})}\right)$$</p>

et chacune vaut $\delta^{(3)}(\boldsymbol{x}-\boldsymbol{y})$. On retrouve ${\mathrm{i}}\\,\delta^{(3)}(\boldsymbol{x}-\boldsymbol{y})$. Le facteur $1/\sqrt{2E}$ est exactement celui qu'il fallait.

</details>

<div class="encadre">
<div class="encadre-titre">La couche de masse</div>

Les quadri-impulsions permises vérifient $p^2=m^2$. Dans l'espace $(E,\boldsymbol{p})$, elles dessinent un hyperboloïde, la **couche de masse** (*mass shell*). C'est la «&nbsp;sphère&nbsp;» de Minkowski&nbsp;: l'ensemble des points à la distance $m$ de l'origine. Un changement de référentiel fait glisser les points le long de cette surface.

<div class="schema">
<div class="tqc-fig" style="max-width:330px"><img src="/massshell.png" alt="Hyperboloïde à deux nappes dans un double cône"></div>
<p class="schema-cap">Les particules de masse $m$ vivent sur la surface orange&nbsp;; celles de masse nulle sur le cône vert.</p>
</div>

Compter équitablement les états sur cette surface, de la même façon pour tous les observateurs, demande la mesure $\dfrac{{\mathrm{d}}^3p}{(2\pi)^3\\,2E\_{\boldsymbol{p}}}$. Voilà l'autre origine des facteurs $2E$ qui traîneront partout.

</div>

### Une énergie du vide infinie

Remplaçons $\hat{\phi}$ et $\hat{\pi}$ dans le hamiltonien. Les termes qui créeraient ou détruiraient deux particules à la fois arrivent avec le coefficient $-E^2+\boldsymbol{p}^2+m^2$, qui est nul&nbsp;: la relation d'Einstein veille à ce que rien n'apparaisse tout seul. Il reste

<p>$$\hat{H} = \int\!{\mathrm{d}}^3p\;\frac{E_{\boldsymbol{p}}}2\left({\hat{a}}_{\boldsymbol{p}}{\hat{a}^\dagger}_{\boldsymbol{p}}+{\hat{a}^\dagger}_{\boldsymbol{p}}{\hat{a}}_{\boldsymbol{p}}\right)$$</p>

ce qui vaut, en remettant le premier produit dans l'autre ordre,

<p>$$\hat{H} = \int\!{\mathrm{d}}^3p\;E_{\boldsymbol{p}}\left({\hat{a}^\dagger}_{\boldsymbol{p}}{\hat{a}}_{\boldsymbol{p}}+\tfrac12\delta^{(3)}(0)\right)$$</p>

Le premier terme est merveilleux&nbsp;: une énergie $E\_{\boldsymbol{p}}$ par particule présente. Le second est embarrassant. C'est le demi-quantum de chaque oscillateur, et il y a une infinité d'oscillateurs. **Le vide a une énergie infinie.**

Deux infinis se cachent là. L'un vient de ce que l'espace est infini ($\delta^{(3)}(0)$ est son volume, à un facteur près)&nbsp;; il disparaît si l'on parle d'énergie par mètre cube. L'autre est plus sérieux&nbsp;: on additionne des ondes de plus en plus courtes, sans jamais s'arrêter. C'est notre première **divergence ultraviolette**.

<div class="dyn-fig">
<div class="fig-titre">Le vide n'est pas plat</div>
<div class="tq-vide"></div>
<p class="dyn-cap">Une réalisation possible du champ dans son état de plus basse énergie. Chaque mode tremble avec l'amplitude minimale que lui autorise la mécanique quantique, $1/\sqrt{2\omega}$. Ajoutez des ondes de plus en plus courtes&nbsp;: l'agitation augmente sans limite. En choisissant «&nbsp;Vide + une onde&nbsp;», on superpose un état cohérent, l'équivalent quantique d'une onde classique.</p>
</div>

Faut-il s'en alarmer&nbsp;? On ne mesure que des différences d'énergie&nbsp;: la hauteur d'une montagne se compte depuis la mer, pas depuis le centre de la Terre.

<div class="encadre anecdote">
<div class="encadre-titre">La force du vide</div>

En 1947, Hendrik Casimir se promène avec Niels Bohr et lui parle d'un calcul compliqué sur l'attraction entre atomes. Bohr marmonne que cela doit avoir un rapport avec l'énergie du point zéro. Casimir reprend tout de ce point de vue, et trouve que deux plaques métalliques, dans le vide, s'attirent&nbsp;: entre elles, les ondes trop longues ne tiennent pas, le vide y est donc un peu plus «&nbsp;vide&nbsp;» qu'au-dehors. À un micromètre de distance, la pression est d'un millième de pascal. L'infini est resté le même, la **différence** a été mesurée.

</div>

La gravitation, elle, se soucie de l'énergie totale, et non des différences. Si l'on arrête la somme à l'échelle de Planck, on prévoit pour le vide une densité d'énergie qui dépasse la valeur observée d'environ 120 ordres de grandeur. C'est le **problème de la constante cosmologique**, et personne ne sait le résoudre.

### L'ordre normal

Pour tous les calculs qui suivent, on décide une fois pour toutes que le vide est au niveau zéro.

<div class="bloc bloc-def">
<div class="bloc-titre">Ordre normal</div>

Dans un produit, écrire tous les opérateurs de création à gauche, ceux d'annihilation à droite&nbsp;:

<p>$$N[{\hat{a}}\,{\hat{a}^\dagger}] = {\hat{a}^\dagger}\,{\hat{a}}$$</p>

Pour des fermions, chaque échange apporte un signe moins&nbsp;: $N\[{\hat{c}}\\,{\hat{c}^\dagger}\]=-{\hat{c}^\dagger}\\,{\hat{c}}$.

</div>

Dans cet ordre, tout produit agissant sur le vide commence par tenter de détruire quelque chose là où il n'y a rien, et donne zéro. D'où

<p>$$N[\hat{H}] = \int\!{\mathrm{d}}^3p\;E_{\boldsymbol{p}}\,\hat{n}_{\boldsymbol{p}}$$</p>

avec $\hat{n}\_{\boldsymbol{p}}={\hat{a}^\dagger}\_{\boldsymbol{p}}{\hat{a}}\_{\boldsymbol{p}}$, qui compte les particules d'impulsion $\boldsymbol{p}$. Relisez cette équation. Nous sommes partis d'une corde élastique relativiste. Nous arrivons à une assemblée de particules indépendantes, chacune d'énergie $\sqrt{\boldsymbol{p}^2+m^2}$, toutes identiques, et des bosons. **Personne n'a mis de particules dans la recette.**

### Ce que raconte la décomposition en modes

Que fait $\hat{\phi}(x)$ quand il agit sur le vide&nbsp;? Seuls les ${\hat{a}^\dagger}$ survivent&nbsp;:

<p>$$\hat{\phi}(x)\vert 0\rangle = \int\!\frac{{\mathrm{d}}^3p}{(2\pi)^{3/2}\sqrt{2E_{\boldsymbol{p}}}}\;{\mathrm{e}}^{{\mathrm{i}} p\cdot x}\,\vert \boldsymbol{p}\rangle$$</p>

C'est une superposition de toutes les impulsions&nbsp;: **le champ crée une particule au point $x$**. Et l'amplitude d'y trouver l'impulsion $\boldsymbol{p}$ est l'onde plane ${\mathrm{e}}^{{\mathrm{i}} p\cdot x}$. La fonction d'onde des débutants n'a pas disparu&nbsp;; elle est devenue une question que l'on pose au champ.

Comparons enfin avec la règle de Feynman de la [partie&nbsp;2](../tqc2/). Le terme en ${\mathrm{e}}^{-{\mathrm{i}} p\cdot x}$ détruit une particule qui entre&nbsp;; le terme en ${\mathrm{e}}^{+{\mathrm{i}} p\cdot x}$ devrait créer une **antiparticule** qui sort. Or ici, il crée... la même particule. C'est inévitable&nbsp;: $\hat{\phi}$ est réel, ses deux moitiés sont conjuguées l'une de l'autre. Dans cette théorie, chaque particule est sa propre antiparticule.

Pour les distinguer, il faut que quelque chose les oppose. Il nous manque une **charge**.

## Champ scalaire complexe&nbsp;: pour avoir une charge

### Deux composantes, une phase

Prenons deux champs réels de **même masse**, et réunissons-les&nbsp;:

<p>$$\psi = \frac{\phi_1+{\mathrm{i}}\phi_2}{\sqrt2}$$</p>

<p>$${\mathcal{L}} = \partial^\mu\psi^\dagger\partial_\mu\psi-m^2\psi^\dagger\psi$$</p>

Rien de nouveau dans le contenu, mais une symétrie devenue visible&nbsp;: tourner la phase de $\psi$ ne change rien.

Chacun des deux champs réels garde ses propres opérateurs, $\hat{a}\_1$ pour l'un, $\hat{a}\_2$ pour l'autre. Pour une impulsion donnée, et en sous-entendant l'intégrale et ses facteurs,

<p>$$\hat{\phi}_j\to\hat{a}_j\,{\mathrm{e}}^{-{\mathrm{i}} p\cdot x}+\hat{a}_j^\dagger\,{\mathrm{e}}^{{\mathrm{i}} p\cdot x}\qquad(j=1,2)$$</p>

Ajoutons au premier champ ${\mathrm{i}}$ fois le second, et regroupons ce qui accompagne chaque onde&nbsp;:

<p>$$\hat{\psi}\to\underbrace{\frac{\hat{a}_1+{\mathrm{i}}\hat{a}_2}{\sqrt2}}_{\hat{a}}\;{\mathrm{e}}^{-{\mathrm{i}} p\cdot x}+\underbrace{\frac{\hat{a}_1^\dagger+{\mathrm{i}}\hat{a}_2^\dagger}{\sqrt2}}_{\hat{b}^\dagger}\;{\mathrm{e}}^{{\mathrm{i}} p\cdot x}$$</p>

Le premier groupe détruit une particule, le second en crée une. Dans un champ réel, ils seraient conjugués l'un de l'autre. Ici, non&nbsp;: conjuguer le premier changerait aussi ${\mathrm{i}}$ en $-{\mathrm{i}}$. Il faut donc deux noms, $\hat{a}$ et $\hat{b}^\dagger$, pour deux espèces de particules indépendantes. (Ils commutent en effet&nbsp;: l'un des champs apporte $1$ à leur commutateur, l'autre ${\mathrm{i}}^2=-1$.) Deux champs réels au départ, deux espèces à l'arrivée&nbsp;: le compte est bon.

<div class="bloc bloc-theo">
<div class="bloc-titre">Champ scalaire complexe</div>

<p>$$\hat{\psi}(x) = \int\!\frac{{\mathrm{d}}^3p}{(2\pi)^{3/2}\sqrt{2E_{\boldsymbol{p}}}}\left({\hat{a}}_{\boldsymbol{p}}\,{\mathrm{e}}^{-{\mathrm{i}} p\cdot x}+\hat{b}^\dagger_{\boldsymbol{p}}\,{\mathrm{e}}^{{\mathrm{i}} p\cdot x}\right)$$</p>

<p>$$N[\hat{H}] = \int\!{\mathrm{d}}^3p\;E_{\boldsymbol{p}}\left(\hat{n}^{(a)}_{\boldsymbol{p}}+\hat{n}^{(b)}_{\boldsymbol{p}}\right)$$</p>

</div>

Deux espèces de particules, exactement de même masse. Le hamiltonien ne voit aucune différence entre elles. Qui la voit&nbsp;?

### La charge de Noether, ou pourquoi les antiparticules existent

La phase est une symétrie&nbsp;; Noether nous doit une charge. On peut deviner sa forme presque sans calcul.

Souvenons-nous de la [partie&nbsp;3](../tqc3/)&nbsp;: l'impulsion est ce qui déplace, l'énergie ce qui fait passer le temps. De même, la charge est **ce qui fait tourner la phase**. Quand on tourne la phase d'un angle $\alpha$, un état de charge $q$ tourne de $q\alpha$&nbsp;: deux fois plus de charge, deux fois plus de rotation. Prenons alors un opérateur qui retire une unité de charge. Il part d'un état qui a tourné de $q\alpha$, et arrive à un état qui n'a tourné que de $(q-1)\alpha$. Il y a un décalage de $\alpha$ entre les deux, toujours le même, quel que soit $q$. C'est l'opérateur qui le porte&nbsp;: il est multiplié par ${\mathrm{e}}^{{\mathrm{i}}\alpha}$. Pour un opérateur qui ajoute une unité, le décalage est dans l'autre sens, et le facteur est ${\mathrm{e}}^{-{\mathrm{i}}\alpha}$.

**Le facteur que prend un opérateur dit donc de combien il change la charge.** Or $\hat{\psi}$ devient ${\mathrm{e}}^{{\mathrm{i}}\alpha}\hat{\psi}$, **tout entier**. Ses deux moitiés prennent le même facteur&nbsp;: toutes les deux retirent une unité de charge.

Pour $\hat{a}$, rien d'étonnant&nbsp;: il détruit une particule, de charge $+1$. Mais $\hat{b}^\dagger$ retire lui aussi une unité, alors qu'il **crée** quelque chose. Ce qu'il crée porte donc la charge $-1$. Voilà l'antiparticule&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">Charge conservée</div>

<p>$$\hat{Q} = \int\!{\mathrm{d}}^3p\left(\hat{n}^{(a)}_{\boldsymbol{p}}-\hat{n}^{(b)}_{\boldsymbol{p}}\right)$$</p>

</div>

<details class="encadre calcul">
<summary class="encadre-titre">Du courant à la charge</summary>

Vérifions-le sur le courant de Noether, trouvé à la [partie&nbsp;3](../tqc3/). La charge est sa composante temporelle, additionnée sur tout l'espace&nbsp;:

<p>$$\hat{Q} = \int\!{\mathrm{d}}^3x\;{\mathrm{i}}\left[(\partial_t\hat{\psi}^\dagger)\,\hat{\psi}-\hat{\psi}^\dagger\,\partial_t\hat{\psi}\right]$$</p>

Il nous faut les dérivées. Dériver par rapport au temps multiplie la moitié ${\mathrm{e}}^{-{\mathrm{i}} p\cdot x}$ par $-{\mathrm{i}} E$, et l'autre par $+{\mathrm{i}} E$. Pour un mode, en sous-entendant les ondes planes et le facteur $1/\sqrt{2E}$, on a donc

<p>$$\begin{aligned}\hat{\psi}&amp;\to\hat{a}+\hat{b}^\dagger,&amp;\partial_t\hat{\psi}&amp;\to-{\mathrm{i}} E\,(\hat{a}-\hat{b}^\dagger)\\ \hat{\psi}^\dagger&amp;\to\hat{a}^\dagger+\hat{b},&amp;\partial_t\hat{\psi}^\dagger&amp;\to{\mathrm{i}} E\,(\hat{a}^\dagger-\hat{b})\end{aligned}$$</p>

Comme pour l'énergie, l'intégrale sur l'espace ne marie que des modes de même énergie. Le crochet, avec son facteur ${\mathrm{i}}$, devient

<p>$$-E\left[(\hat{a}^\dagger-\hat{b})(\hat{a}+\hat{b}^\dagger)+(\hat{a}^\dagger+\hat{b})(\hat{a}-\hat{b}^\dagger)\right]$$</p>

Développons. Les termes $\hat{a}^\dagger\hat{b}^\dagger$ et $\hat{b}\hat{a}$ apparaissent deux fois, avec des signes opposés, et s'en vont. C'est heureux&nbsp;: ils oscillent dans le temps, et la charge n'aurait pas été constante. Il reste

<p>$$-2E\left(\hat{a}^\dagger\hat{a}-\hat{b}\,\hat{b}^\dagger\right)$$</p>

Le $2E$ est compensé par les deux facteurs $1/\sqrt{2E}$. Le signe moins global est affaire de convention, puisqu'un courant conservé le reste quand on le change de signe&nbsp;: retirons-le. Enfin, l'ordre normal remplace $\hat{b}\\,\hat{b}^\dagger$ par $\hat{b}^\dagger\hat{b}$, et le vide n'a pas de charge. On reconnaît $\hat{n}^{(a)}-\hat{n}^{(b)}$.

Pourquoi un signe moins ici, alors que les énergies s'ajoutent&nbsp;? La charge ne contient qu'**une** dérivée par rapport au temps. Elle voit dans quel sens tourne chaque moitié du champ. L'énergie contient le produit de deux dérivées, et ce signe disparaît.

</details>

Ce qui se conserve n'est ni le nombre de particules, ni celui des antiparticules&nbsp;: c'est leur **différence**. On peut donc créer une particule, à condition de créer une antiparticule en même temps.

Pourrait-on se passer de $\hat{b}^\dagger$, et n'écrire le champ qu'avec les $\hat{a}$&nbsp;? Deux choses casseraient. L'équation de Klein-Gordon est du second ordre en temps&nbsp;: comme pour une bille, on doit pouvoir choisir au départ la position **et** la vitesse. Si toutes les ondes tournaient dans le même sens, le champ imposerait sa propre vitesse, et la moitié des mouvements disparaîtrait. Surtout, deux points éloignés cesseraient de s'ignorer&nbsp;: ce que l'on fait ici changerait aussitôt ce que l'on trouve là-bas. L'antiparticule efface exactement cette influence interdite, à condition d'avoir la même masse que la particule.

Ce dernier point est affirmé, pas encore démontré. Il nous manque un outil, l'amplitude pour aller d'un point à un autre. Nous la calculerons à la [partie&nbsp;6](../tqc6/), et la compensation se fera sous nos yeux. Gardons déjà la conclusion&nbsp;: **relativité plus mécanique quantique plus charge, l'antimatière n'est pas une option.**

<div class="encadre anecdote">
<div class="encadre-titre">Une trace qui tourne du mauvais côté</div>

En août 1932, Carl Anderson photographie, dans une chambre à brouillard soumise à un champ magnétique, la trace d'une particule légère qui tourne du mauvais côté. Était-ce un électron allant vers le bas, ou un électron positif allant vers le haut&nbsp;? Il avait eu l'idée de placer une plaque de plomb au milieu&nbsp;: la particule ralentissait en la traversant, ce qui donnait son sens. Elle montait. Le positron était né, et Anderson ne connaissait guère la théorie qui l'avait prédit. La trace avait déjà été vue ailleurs, dit-on, et prise pour un électron revenant vers la source.

</div>

### Limite non relativiste&nbsp;: le prix de la covariance

Où se cache, dans tout cela, la bonne vieille équation de Schrödinger&nbsp;? Regardons une particule lente. Sa phase tourne au rythme de son énergie,

<p>$$E = \sqrt{m^2+\boldsymbol{p}^2} \approx m+\frac{\boldsymbol{p}^2}{2m}$$</p>

Le premier morceau est énorme, et ne dépend pas du mouvement. C'est une horloge interne, qui bat à une vitesse folle sans rien nous apprendre. Toute la mécanique des débutants tient dans le petit reste. Mettons donc l'horloge de côté&nbsp;:

<p>$$\psi(\boldsymbol{x},t) = \frac{1}{\sqrt{2m}}\,{\mathrm{e}}^{-{\mathrm{i}} mt}\,\Psi(\boldsymbol{x},t)$$</p>

Tout ce qui tourne vite est dans l'exponentielle. $\Psi$ ne garde que l'évolution lente.

<div class="dyn-fig">
<div class="fig-titre">Mettre l'horloge de côté</div>
<div class="tq-horloge"></div>
<p class="dyn-cap">À gauche, l'énergie selon l'impulsion&nbsp;: la relativité donne une hyperbole (en bleu), Schrödinger une parabole (en rose). Le trait gris est l'horloge $m$, le trait bleu ce qui reste quand on l'enlève. À droite, la phase de $\psi$, qui s'affole, et celle de $\Psi$, qui se promène. Tant que l'impulsion est petite, l'aiguille rose suit la bleue. Augmentez-la, et Schrödinger prend de l'avance.</p>
</div>

Reportons cette forme dans l'équation de Klein-Gordon. L'horloge emporte avec elle le terme de masse, et il reste, sans aucune approximation,

<p>$${\mathrm{i}}\,\partial_t\Psi = -\frac{1}{2m}\boldsymbol{\nabla}^2\Psi+\frac{1}{2m}\,\partial_t^2\Psi$$</p>

<details class="encadre calcul">
<summary class="encadre-titre">Le calcul, et la taille du dernier terme</summary>

Quand on dérive $\psi$ par rapport au temps, la dérivée agit sur l'exponentielle, qui donne $-{\mathrm{i}} m$, et sur $\Psi$&nbsp;:

<p>$$\partial_t\psi = \frac{{\mathrm{e}}^{-{\mathrm{i}} mt}}{\sqrt{2m}}\,\big(\partial_t-{\mathrm{i}} m\big)\Psi$$</p>

Dériver une seconde fois, c'est appliquer la même parenthèse encore une fois. On la développe comme un carré ordinaire&nbsp;:

<p>$$\big(\partial_t-{\mathrm{i}} m\big)^2\Psi = \partial_t^2\Psi-2{\mathrm{i}} m\,\partial_t\Psi-m^2\Psi$$</p>

L'équation de Klein-Gordon s'écrit $\partial\_t^2\psi=\boldsymbol{\nabla}^2\psi-m^2\psi$. Le facteur ${\mathrm{e}}^{-{\mathrm{i}} mt}/\sqrt{2m}$ est commun à tous les termes, et se simplifie&nbsp;:

<p>$$\partial_t^2\Psi-2{\mathrm{i}} m\,\partial_t\Psi-m^2\Psi = \boldsymbol{\nabla}^2\Psi-m^2\Psi$$</p>

Le terme $-m^2\Psi$ est présent des deux côtés&nbsp;: il s'en va. C'est pour cela que l'on a choisi cette horloge, et pas une autre. Il ne reste qu'à isoler $\partial\_t\Psi$ et à diviser par $2m$ pour trouver l'équation annoncée.

Pesons maintenant le dernier terme. Débarrassée de son horloge, une particule d'énergie cinétique $T$ tourne au rythme $T$, et chaque dérivée par rapport au temps apporte un facteur $T$. Le membre de gauche est donc de l'ordre de $T$, et le terme de trop, de l'ordre de $T^2/2m$. Leur rapport vaut $T/2m$. Pour l'électron de l'atome d'hydrogène, $T$ vaut 13,6&nbsp;eV et $m$ vaut 511&nbsp;000&nbsp;eV&nbsp;: le terme négligé est environ 75&nbsp;000&nbsp;fois plus petit que les autres.

Quant au facteur $1/\sqrt{2m}$, il ne joue aucun rôle ici, puisqu'il se simplifie. Il servira à alléger le lagrangien.

</details>

Pour une particule lente, le dernier terme est minuscule. Rayons-le&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">Équation de Schrödinger</div>

<p>$${\mathrm{i}}\,\partial_t\Psi = -\frac{1}{2m}\boldsymbol{\nabla}^2\Psi$$</p>

</div>

La voilà. Elle était un postulat, tombé du ciel en 1926. Elle est maintenant **ce qui reste de la relativité quand on va trop lentement pour la remarquer**.

Qu'avons-nous rayé, au juste&nbsp;? Une dérivée seconde, celle qui traitait le temps comme l'espace. Avec elle est partie la moitié des solutions, celles qui tournent dans l'autre sens&nbsp;: les antiparticules. Pour elles, notre horloge est réglée à l'envers. La retirer ne les ralentit pas, elle les fait tourner deux fois plus vite, et le terme rayé n'a plus rien de petit. En écrivant ${\mathrm{e}}^{-{\mathrm{i}} mt}$ plutôt que ${\mathrm{e}}^{+{\mathrm{i}} mt}$, nous avons choisi la matière.

Le même traitement appliqué au lagrangien, avec une interaction de contact $\lambda(\psi^\dagger\psi)^2$, donne le point de départ d'une grande partie de la matière condensée&nbsp;:

<p>$${\mathcal{L}} = {\mathrm{i}}\Psi^\dagger\partial_t\Psi-\frac1{2m}\boldsymbol{\nabla}\Psi^\dagger\!\cdot\boldsymbol{\nabla}\Psi-\frac g2(\Psi^\dagger\Psi)^2$$</p>

avec $g=\lambda/2m^2$.

<details class="encadre calcul">
<summary class="encadre-titre">La recette appliquée à ce lagrangien</summary>

**Étape 2.** Le moment conjugué de $\Psi$ est ${\mathrm{i}}\Psi^\dagger$, et celui de $\Psi^\dagger$ est nul. Les deux champs ne sont plus indépendants&nbsp;: $\Psi^\dagger$ **est** le moment de $\Psi$. L'espace des phases a été divisé par deux, avec le départ des antiparticules.

**Étape 3.** Le commutateur canonique devient la relation familière de la seconde quantification&nbsp;:

<p>$$\big[\hat{\Psi}(t,\boldsymbol{x}),\hat{\Psi}^\dagger(t,\boldsymbol{y})\big] = \delta^{(3)}(\boldsymbol{x}-\boldsymbol{y})$$</p>

**Étape 4.** Une seule moitié suffit dans la décomposition, et le facteur $1/\sqrt{2E}$, qui était là pour la relativité, a disparu&nbsp;:

<p>$$\hat{\Psi}(x) = \int\!\frac{{\mathrm{d}}^3p}{(2\pi)^{3/2}}\;{\hat{a}}_{\boldsymbol{p}}\,{\mathrm{e}}^{-{\mathrm{i}} p\cdot x}$$</p>

**Étape 5.** Avec un potentiel extérieur $V(\boldsymbol{x})$ de transformée de Fourier $\tilde V$, on retrouve le hamiltonien de la [partie&nbsp;1](../tqc1/#seconde-quantification)&nbsp;:

<p>$$\hat{H} = \int\!{\mathrm{d}}^3p\,\frac{\boldsymbol{p}^2}{2m}{\hat{a}^\dagger}_{\boldsymbol{p}}{\hat{a}}_{\boldsymbol{p}}+\iint\!{\mathrm{d}}^3p\,{\mathrm{d}}^3q\;\tilde V(\boldsymbol{p}-\boldsymbol{q})\,{\hat{a}^\dagger}_{\boldsymbol{p}}{\hat{a}}_{\boldsymbol{q}}$$</p>

Le potentiel change une impulsion en une autre&nbsp;: la seconde partie n'est pas diagonale.

</details>

### La relation nombre-phase

Un nombre complexe a un module et une phase. Écrivons

<p>$$\Psi = \sqrt{\rho}\;{\mathrm{e}}^{{\mathrm{i}}\theta}$$</p>

où $\rho=\Psi^\dagger\Psi$ est la densité de particules. Dans le lagrangien, le terme ${\mathrm{i}}\Psi^\dagger\partial\_t\Psi$ devient $-\rho\\,\partial\_t\theta$, à une dérivée totale près. Le moment conjugué de $\theta$ se lit immédiatement&nbsp;: c'est $-\rho$. **La phase et le nombre de particules sont conjugués**, comme la position et l'impulsion.

<div class="bloc bloc-theo">
<div class="bloc-titre">Relation nombre-phase</div>

<p>$$[\hat{N},\hat{\theta}] = {\mathrm{i}}$$</p>

</div>

Donc plus on sait combien il y a de particules, moins on connaît la phase, et inversement.

<div class="dyn-fig">
<div class="fig-titre">Compter ou se synchroniser</div>
<div class="tq-nombre"></div>
<p class="dyn-cap">À gauche, les probabilités de trouver $N$ particules. À droite, la probabilité de chaque phase, dessinée autour d'un cadran. Avec un nombre exact de particules, toutes les phases se valent. Acceptez une incertitude sur $N$, et une direction se dessine.</p>
</div>

La conséquence est à l'échelle humaine. Un laser, un supraconducteur ou un condensat ont une phase bien définie, donc un nombre de quanta mal défini. En échange de cette ignorance, ils se comportent comme une seule grande onde.

Et cette onde peut couler. Pensons à l'onde plane ${\mathrm{e}}^{{\mathrm{i}}\boldsymbol{p}\cdot\boldsymbol{x}}$. Quand on avance le long d'elle, sa phase tourne, comme un tire-bouchon. Plus les spires sont serrées, plus l'impulsion est grande. La variation de la phase d'un point au suivant, $\boldsymbol{\nabla}\theta$, **est** donc l'impulsion de chaque particule, et $\boldsymbol{\nabla}\theta/m$ sa vitesse. Le courant est la densité multipliée par cette vitesse&nbsp;:

<p>$$\boldsymbol{J} = \rho\,\frac{\boldsymbol{\nabla}\theta}{m}$$</p>

Si la phase est la même partout, tout est au repos. Si elle s'enroule d'un endroit à l'autre, la matière coule. Et cet enroulement n'a pas besoin d'être entretenu. Dans un fil ordinaire, chaque électron perd son élan de choc en choc, et il faut une pile pour le relancer sans cesse. Ici, toutes les particules suivent le même enroulement, et aucune ne peut guère ralentir seule. Le courant continue de lui-même, sans que rien ne pousse. C'est le secret des superfluides ([partie&nbsp;11](../superfluides/)) et des supraconducteurs ([partie&nbsp;19](../supraconducteurs/)).

## Champ à plusieurs composantes&nbsp;: généraliser la charge

### Symétries internes et isospin

Deux composantes et une rotation ont donné une charge. Et trois composantes&nbsp;?

<div class="encadre anecdote">
<div class="encadre-titre">Heisenberg et le nucléon à deux visages</div>

En 1932, quelques mois après la découverte du neutron, Heisenberg remarque que sa masse n'excède celle du proton que d'un millième, et que les forces nucléaires les traitent de la même manière. Et s'il s'agissait d'une seule particule, le nucléon, avec un curseur interne réglé sur «&nbsp;proton&nbsp;» ou «&nbsp;neutron&nbsp;»&nbsp;? Le curseur se manipule comme un spin ½, sans qu'aucune toupie tourne nulle part. Wigner baptisera cette grandeur l'**isospin**.

</div>

Rangeons trois champs réels de même masse dans une colonne $\boldsymbol{\Phi}=(\phi\_1,\phi\_2,\phi\_3)$&nbsp;:

<p>$${\mathcal{L}} = \tfrac12\,\partial^\mu\boldsymbol{\Phi}\cdot\partial_\mu\boldsymbol{\Phi}-\tfrac12m^2\,\boldsymbol{\Phi}\cdot\boldsymbol{\Phi}$$</p>

Cette flèche $\boldsymbol{\Phi}$ ne pointe nulle part dans la pièce où vous êtes. Elle vit dans un espace interne, où le produit scalaire est l'ordinaire $\phi\_1^2+\phi\_2^2+\phi\_3^2$. Tourner la flèche ne change pas le lagrangien, et change une espèce de particule en une autre.

La quantification est celle du champ réel, trois fois&nbsp;:

<p>$$\hat{H} = \int\!{\mathrm{d}}^3p\;E_{\boldsymbol{p}}\sum_{\alpha=1}^3{\hat{a}^\dagger}_{\boldsymbol{p}\alpha}{\hat{a}}_{\boldsymbol{p}\alpha}$$</p>

### Les trois charges sont l'isospin

Une rotation dans un espace à trois dimensions a trois axes&nbsp;: Noether nous donne **trois** charges. Le calcul est celui du moment cinétique, avec $\boldsymbol{\Phi}$ à la place de la position&nbsp;:

<p>$$\boldsymbol{Q} = \int\!{\mathrm{d}}^3x\;\boldsymbol{\Phi}\times\partial_t\boldsymbol{\Phi}$$</p>

<p>$$\hat{Q}^a = -{\mathrm{i}}\int\!{\mathrm{d}}^3p\;\varepsilon^{abc}\,{\hat{a}^\dagger}_{\boldsymbol{p}b}\,{\hat{a}}_{\boldsymbol{p}c}$$</p>

Ces opérateurs détruisent une espèce et en créent une autre&nbsp;: ils **tournent le curseur**. Ils obéissent aux commutateurs du moment cinétique, d'où le «&nbsp;spin&nbsp;» d'isospin.

L'exemple existe&nbsp;: les trois pions $\pi^+$, $\pi^0$, $\pi^-$, de masses 139,6, 135,0 et 139,6&nbsp;MeV. L'écart de 3&nbsp;% mesure l'imperfection de la symétrie.

## Champ vectoriel massif&nbsp;: quand les composantes vivent dans Minkowski

### L'équation de Proca et le compte des polarisations

Donnons maintenant à notre champ quatre composantes $A^\mu$ qui pointent dans l'espace-temps, le vrai. Prenons le lagrangien de l'électromagnétisme et ajoutons une masse&nbsp;:

<p>$${\mathcal{L}} = -\tfrac14F_{\mu\nu}F^{\mu\nu}+\tfrac12m^2A_\mu A^\mu$$</p>

<div class="bloc bloc-theo">
<div class="bloc-titre">Équation de Proca</div>

<p>$$\partial_\mu F^{\mu\nu}+m^2A^\nu = 0$$</p>

</div>

Dérivons-la encore une fois. Comme $F$ est antisymétrique, $\partial\_\nu\partial\_\mu F^{\mu\nu}=0$, et il reste $m^2\\,\partial\_\nu A^\nu=0$. Puisque $m\neq0$&nbsp;:

<p id="ancrelorenz">$$\partial_\mu A^\mu = 0$$</p>

Cette condition enlève une composante sur quatre. Une particule vectorielle massive a **trois polarisations**, ce qui est exactement le nombre d'orientations d'un spin&nbsp;1. (La même équation reviendra en électromagnétisme sous le nom de jauge de Lorenz. Là-bas, ce sera un choix de notre part&nbsp;; ici, c'est l'équation du mouvement qui l'impose.)

### Les vecteurs de polarisation

Dans la décomposition en modes, chaque particule porte maintenant une petite flèche $\epsilon\_\lambda^\mu(p)$, avec $\lambda=1,2,3$&nbsp;:

<p>$$\hat{A}^\mu = \int\!\frac{{\mathrm{d}}^3p}{(2\pi)^{3/2}\sqrt{2E_{\boldsymbol{p}}}}\sum_{\lambda=1}^3\left(\epsilon^\mu_\lambda\,{\hat{a}}_{\boldsymbol{p}\lambda}{\mathrm{e}}^{-{\mathrm{i}} p\cdot x}+\text{h.c.}\right)$$</p>

(«&nbsp;h.c.&nbsp;» désigne le conjugué hermitien du terme précédent.) La condition ci-dessus devient $p\_\mu\epsilon^\mu\_\lambda=0$&nbsp;: la flèche est perpendiculaire à l'impulsion, au sens de Minkowski.

Pour une particule au repos, $p=(m,\boldsymbol{0})$, c'est simple. Les flèches n'ont pas de composante temporelle, et les trois directions de l'espace conviennent, à égalité. Lançons maintenant la particule le long de $z$. Les deux flèches transverses $\epsilon\_1$ et $\epsilon\_2$ ne remarquent rien. La troisième, celle qui pointe dans le sens du mouvement, est transformée&nbsp;:

<p>$$\epsilon_3 = \frac1m\big(|\boldsymbol{p}|,\,0,\,0,\,E_{\boldsymbol{p}}\big)$$</p>

<div class="dyn-fig">
<div class="fig-titre">Une polarisation qui s'emballe</div>
<div class="tq-polar"></div>
<p class="dyn-cap">L'impulsion $p/m$ (en bleu) et la polarisation longitudinale $\epsilon_3$ (en rose) dans le plan $(z,t)$. Elles restent perpendiculaires au sens de Minkowski, c'est-à-dire symétriques par rapport au cône de lumière. Quand la vitesse augmente, elles s'allongent sans limite et finissent par se confondre. Les deux autres polarisations ne bougent pas.</p>
</div>

Quand la particule file à la vitesse de la lumière, ou quand sa masse tend vers zéro, $\epsilon\_3$ devient infinie et se colle à $p$. Le passage à la masse nulle n'est donc pas une limite tranquille. Et de fait, le photon n'a que **deux** polarisations. Où est passée la troisième&nbsp;? La [partie suivante](../tqc5/) montre pourquoi elle n'a pas le droit d'exister, et la [partie&nbsp;20](../tqc17/) comment les bosons $W$ et $Z$ s'en procurent une.

## À retenir

1. La recette&nbsp;: lagrangien, moment conjugué, commutateurs, modes, ordre normal.
2. Un champ libre est une collection d'oscillateurs, un par impulsion. Ses excitations sont des particules, forcément identiques puisque ce sont les notes d'un même instrument.
3. Un champ réel a des particules qui sont leurs propres antiparticules. Un champ complexe a une phase, donc une charge, donc des antiparticules distinctes.
4. Le nombre de particules et la phase sont conjugués&nbsp;: $\[\hat{N},\hat{\theta}\]={\mathrm{i}}$.
5. Une symétrie interne à trois axes donne trois charges, l'isospin.
6. Un champ vectoriel massif a trois polarisations, dont une longitudinale qui devient singulière quand la masse s'annule.

<div class="encadre pieges">
<div class="encadre-titre">Pièges</div>

- $\hat{\phi}(x)$ n'est pas une fonction d'onde. C'est un opérateur, qui crée et détruit.
- Aucune particule n'a d'énergie négative. Le signe opposé dans ${\mathrm{e}}^{+{\mathrm{i}} p\cdot x}$ est celui d'une phase, pas d'une énergie.
- L'ordre normal n'est pas une astuce&nbsp;: c'est le choix du niveau zéro, légitime tant que la gravitation n'est pas de la partie.
- Les indices internes de $\boldsymbol{\Phi}$ ne sont pas des indices d'espace-temps&nbsp;: pas de métrique, pas de signe moins.
- Les cinq étapes ne marchent directement que pour un lagrangien quadratique.

</div>

**Et maintenant&nbsp;?** Nous avons fait tourner la phase d'un champ complexe partout à la fois, du même angle. Mais de quel droit l'Univers entier devrait-il s'accorder sur l'origine des angles&nbsp;? La [partie&nbsp;5](../tqc5/) laisse chaque point libre de choisir la sienne, et la lumière apparaît.

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../tqc3/">‹ Partie 3</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../tqc5/">Partie 5 ›</a>
</nav>

<script src="/js/legendes.js"></script>
<script src="/js/dynsys.js"></script>
<script src="/js/tqc/commun.js"></script>
<script src="/js/tqc/tqc4.js"></script>
