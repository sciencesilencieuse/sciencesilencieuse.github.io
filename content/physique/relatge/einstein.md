+++
title = "L'équation d'Einstein"
date = 2026-12-31T00:00:00+01:00
weight = 4
csscommun = ["maths.css", "dyn.css", "tqc.css", "relat.css", "relatge.css"]
+++

<nav class="tqc-nav" aria-label="Navigation entre les pages">
<a class="tqc-prec" href="../courbure/">‹ Courbure</a>
<a class="tqc-som" href="../">Relativité générale</a>
<a class="tqc-suiv" href="../tests/">Les trois tests ›</a>
</nav>

# L'équation d'Einstein

John Wheeler a résumé toute la théorie en une phrase devenue célèbre&nbsp;: l'espace-temps dit à la matière comment se mouvoir, la matière dit à l'espace-temps comment se courber. La première moitié est faite&nbsp;: la matière suit des [géodésiques](../courbure/#aller-tout-droit). Il reste la seconde. **Quelle matière produit quelle courbure&nbsp;?**

<h2 id="ce-que-newton-disait-deja" class="rel-num">Ce que Newton disait déjà</h2>

Chez Newton, la réponse tient en une ligne. Là où il y a de la matière, le potentiel se creuse&nbsp;:

<p>$$\nabla^2\Phi=4\pi G\rho$$</p>

À droite, la densité de matière. À gauche, des dérivées secondes du potentiel. Or le potentiel est un [morceau de la métrique](../metrique/#un-signe-moins), et les dérivées secondes de la métrique, c'est la courbure. Newton écrivait donc déjà, sans le savoir, **«&nbsp;courbure = matière&nbsp;»**. Il n'en voyait qu'une case.

Pour la compléter, il faut remplacer $\rho$ par quelque chose que tous les observateurs puissent accepter, et trouver la courbure qui lui correspond.

<h2 id="tout-ce-qui-pese" class="rel-num">Tout ce qui pèse</h2>

La densité de matière dépend de qui regarde. Une boîte de grains qui passe à toute vitesse est plus courte, et chaque grain a plus d'énergie. De plus, ses grains transportent alors de l'énergie et de la quantité de mouvement. On ne peut pas parler de l'une sans parler des autres. Il faut un tableau complet.

<div class="dyn-fig">
<div class="fig-titre">Une boîte et seize nombres</div>
<div class="ge-tenseur"></div>
<p class="dyn-cap">Cliquez sur une case. Le premier indice dit ce qui est transporté, le second dans quelle direction.</p>
</div>

<div class="bloc bloc-def"><div class="bloc-titre">Tenseur énergie-impulsion</div>


$T^{\mu\nu}$ est le courant, selon $\nu$, de la composante $\mu$ de l'impulsion. En haut à gauche, la **densité d'énergie**. Sur le bord, le courant d'énergie. Sur la diagonale, les **pressions**. Ailleurs, les cisaillements.


</div>

Première surprise&nbsp;: **tout pèse**. La matière bien sûr, mais aussi la lumière, la chaleur, un ressort comprimé, un champ électrique. La [masse du photon](../../relatres/masse-photon/#peser-de-l-energie) racontait déjà comment peser de l'énergie. Deuxième surprise&nbsp;: la pression pèse aussi. Dans une étoile qui s'effondre, la pression qui devrait la soutenir ajoute son propre poids, et finit par accélérer la chute.

<h2 id="une-boule-de-marc" class="rel-num">Une boule de marc de café</h2>

Voici l'équation d'Einstein, en français. L'image vient du mathématicien John Baez.

Prenez une petite boule de grains, du marc de café par exemple. Lâchez tous les grains ensemble, au repos les uns par rapport aux autres. Chacun tombe librement. Puis surveillez **le volume** de la boule.

<div class="dyn-fig">
<div class="fig-titre">Le volume dit tout</div>
<div class="ge-cafe"></div>
<p class="dyn-cap">À gauche, les grains. À droite, le volume de la boule. Regardez surtout comment la courbe démarre.</p>
</div>

Au-dessus de la Terre, dans le vide, les marées étirent la boule et la pincent. Mais les deux effets se compensent, et **le volume ne commence pas à changer**. Au milieu de la matière, la boule se contracte. Tout est là.

<div class="bloc bloc-theo"><div class="bloc-titre">Équation d'Einstein, version marc de café</div>


Une petite boule de grains au repos, en chute libre, voit son volume $V$ se contracter en proportion de la densité d'énergie et des pressions qu'elle contient&nbsp;:

<p>$$\frac{\ddot V}{V}=-4\pi G\,\Big(\rho+\frac{P_x+P_y+P_z}{c^2}\Big)$$</p>


</div>

Si l'on exige que cette phrase soit vraie pour des boules lancées à **toutes les vitesses**, on obtient les dix équations d'Einstein. Rien ne manque.

<details class="encadre calcul">
<summary class="encadre-titre">Retrouver la loi de Newton</summary>


Entourons la Terre d'une coquille de grains immobiles, juste au-dessus du sol, de rayon $r$. La boule qu'elle délimite contient toute la masse $M$. La phrase du marc de café, valable pour une petite boule homogène, donne en moyenne $\ddot V=-4\pi GM$. Or $V=\frac43\pi r^3$, donc au départ $\ddot V=4\pi r^2\\,\ddot r$. Il vient

<p>$$\ddot r=-\frac{GM}{r^2}$$</p>

Une pomme tombe. Et comme la coquille extérieure à la masse ne sait rien d'autre que $M$, on retrouve qu'une boule attire comme si toute sa masse était au centre.


</details>

Le volume de la boule, c'est justement ce que mesure le tenseur de Ricci. Dans le vide, l'équation se réduit donc à $R\_{\mu\nu}=0$. Cela ne veut **pas** dire que l'espace-temps vide est plat&nbsp;! Riemann a 20 nombres, Ricci n'en a que 10. Les dix autres restent libres dans le vide. Ils portent les marées, qui déforment sans changer le volume, et les [ondes gravitationnelles](../ondes/).

<h2 id="le-bord-d-un-bord" class="rel-num">Le bord d'un bord est vide</h2>

Reste à écrire la formule. À droite, on veut $T\_{\mu\nu}$. À gauche, une courbure à deux indices. Le premier candidat d'Einstein était Ricci, tout simplement, et il l'a publié. Cela ne marchait pas, car l'énergie et l'impulsion obéissent à une contrainte&nbsp;: **localement, elles se conservent**. Ce qui sort d'une boîte est ce qui manque dedans. Le côté gauche doit respecter la même contrainte, et le faire tout seul, quelle que soit la courbure.

Existe-t-il une courbure qui se conserve automatiquement&nbsp;? Wheeler en donne la raison la plus simple qui soit. Le bord d'une boule est une sphère, et une sphère n'a pas de bord. **Le bord d'un bord est vide.**

<div class="dyn-fig">
<div class="fig-titre">Un cube et ses flèches</div>
<div class="ge-bord"></div>
<p class="dyn-cap">Chaque face est entourée de flèches. Ajoutez les faces une à une&nbsp;: chaque arête finit par être parcourue deux fois, en sens contraires. Tournez le cube pour voir derrière.</p>
</div>

Sur chaque face du cube, on promène une flèche le long du bord, et elle revient tournée. Additionnons les six faces. Chaque arête a été suivie une fois dans un sens et une fois dans l'autre. Tout s'annule. La courbure **ne peut pas** faire autrement que d'obéir à une loi de conservation. Cette identité, celle de Bianchi, désigne une seule combinaison&nbsp;:

<div class="bloc bloc-theo"><div class="bloc-titre">Équation d'Einstein</div>


<p>$$\underbrace{R_{\mu\nu}-\tfrac12\,R\,g_{\mu\nu}}_{G_{\mu\nu},\ \text{la courbure}}=\frac{8\pi G}{c^4}\;\underbrace{T_{\mu\nu}}_{\text{la matière}}$$</p>


</div>

La conservation de l'énergie n'est donc pas une loi en plus. Elle est **câblée dans la géométrie**. L'électromagnétisme fonctionne de la même façon, et c'est encore le bord d'un bord qui impose la conservation de la charge.

<div class="encadre pieges">
<div class="encadre-titre">Conservée ici, mais pas partout</div>


La conservation est locale&nbsp;: boîte par boîte. Dans un univers en expansion, il n'existe pas de bonne façon d'additionner les énergies de boîtes éloignées. La lumière des galaxies lointaines nous arrive rougie, avec moins d'énergie qu'au départ, et cette énergie n'est allée **nulle part**.


</div>

<h2 id="une-raideur-immense" class="rel-num">Une raideur immense</h2>

Regardez le coefficient. En unités ordinaires, $8\pi G/c^4$ vaut $2\times10^{-43}$. L'espace-temps est donc prodigieusement **raide**&nbsp;: il faut une énergie colossale pour le plier un tout petit peu. La Terre entière n'allonge son propre rayon que d'un millimètre et demi. C'est pour cela que la géométrie d'Euclide suffit à l'architecte, et qu'il a fallu attendre un siècle pour voir passer une onde gravitationnelle.

L'équation a un autre caractère, plus gênant. La gravité transporte de l'énergie, et l'énergie pèse. **La gravité produit donc de la gravité.** Deux solutions ne s'additionnent pas pour en faire une troisième, et chaque solution exacte est une petite victoire. La première, trouvée en 1916 par Karl Schwarzschild, occupe les deux pages suivantes.

<h2 id="la-constante-cosmologique" class="rel-num">La constante qu'on ajoute et qu'on retire</h2>

En 1917, Einstein applique son équation à l'univers entier. Elle répond que l'univers ne peut pas rester immobile. Comme une pierre en l'air, il monte ou il redescend. À l'époque, personne n'imagine un ciel qui bouge. Einstein ajoute donc un terme, le seul que la conservation autorise encore&nbsp;: une **constante cosmologique** $\Lambda$, qui repousse.

<p>$$G_{\mu\nu}=\frac{8\pi G}{c^4}\,T_{\mu\nu}+\Lambda\,g_{\mu\nu}$$</p>

L'attraction de la matière d'un côté, la répulsion de l'autre, et l'univers tient en équilibre. Mais quel équilibre&nbsp;?

<div class="dyn-fig">
<div class="fig-titre">Une bille au sommet d'une colline</div>
<div class="ge-lambda"></div>
<p class="dyn-cap">Choisissez un tout petit écart de départ, dans un sens ou dans l'autre.</p>
</div>

Il est intenable. Le moindre souffle fait tout basculer. En 1929, Edwin Hubble montre que les galaxies s'éloignent. Einstein retire sa constante, qu'il aurait qualifiée de plus grande bêtise de sa vie.

Elle est revenue. En 1998, deux équipes qui observaient des étoiles explosées très lointaines ont constaté que l'expansion **accélère**. Le prix Nobel a suivi en 2011. Tout se passe comme si le vide lui-même contenait une énergie de densité constante, dont la pression est négative. Reprenez le marc de café&nbsp;: avec $P=-\rho c^2$, la parenthèse vaut $\rho-3\rho=-2\rho$. Le signe change, et **la boule gonfle**. On appelle cela l'énergie noire, et l'on n'en sait guère plus.

## À retenir

1. Newton disait déjà «&nbsp;courbure = matière&nbsp;», pour une seule case du tableau.
2. Tout pèse&nbsp;: l'énergie, la lumière, et même la pression.
3. Une boule de grains lâchée dans la matière **se contracte**. Dans le vide, elle se déforme sans changer de volume. C'est toute l'équation d'Einstein.
4. Le bord d'un bord est vide, donc la courbure se conserve, donc l'énergie aussi.
5. L'espace-temps est raide, et la gravité engendre la gravité.
6. La constante cosmologique, retirée par Einstein, décrit aujourd'hui l'accélération de l'expansion.

La version détaillée, avec les calculs, est dans [mes notes, partie 3 (PDF)](http://cordier-phychi.toile-libre.org/phy/Relativite_files/Partie%203.pdf). Le marc de café se trouve dans [*The Meaning of Einstein's Equation*](https://arxiv.org/abs/gr-qc/0103044), de John Baez et Emory Bunn.

<script src="/js/dynsys.js"></script>
<script src="/js/tqc/commun.js"></script>
<script src="/js/relat/outils.js"></script>
<script src="/js/relatge/outils.js"></script>
<script src="/js/relatge/einstein.js"></script>
<script type="module" src="/js/relatge/espace.js"></script>
