+++
title = "La métrique et les tenseurs"
date = 2026-12-31T00:00:00+01:00
weight = 2
csscommun = ["maths.css", "dyn.css", "tqc.css", "relat.css", "relatge.css"]
+++

<nav class="tqc-nav" aria-label="Navigation entre les pages">
<a class="tqc-prec" href="../equivalence/">‹ Principe d'équivalence</a>
<a class="tqc-som" href="../">Relativité générale</a>
<a class="tqc-suiv" href="../courbure/">Courbure ›</a>
</nav>

# La métrique et les tenseurs

Une carte n'est pas le territoire. Sur un planisphère, le Groenland paraît aussi grand que l'Afrique, et l'avion Paris-Tokyo semble faire un détour par le pôle. La carte n'est pas fausse pour autant, à condition d'être livrée avec une **règle de lecture**&nbsp;: à cet endroit, un centimètre vaut tant de kilomètres.

Cette règle de lecture s'appelle la métrique. C'est le personnage principal de la relativité générale. Les tenseurs, qui font si peur, ne sont que la façon propre d'écrire des phrases qui ne dépendent pas de la carte choisie.

<h2 id="changer-de-carte" class="rel-num">Changer de carte</h2>

En relativité restreinte, on pouvait choisir un bon quadrillage, bien droit, et s'y tenir. Sur une surface courbe, c'est impossible. Toutes les cartes sont tordues quelque part. Autant accepter n'importe quel quadrillage, et se demander ce qui **ne dépend pas** du choix.

Prenons une carte de randonnée. Vous marchez d'un point à un autre, et le terrain monte. Changeons la taille des cases.

<div class="dyn-fig">
<div class="fig-titre">Des cases plus grandes</div>
<div class="ge-carte"></div>
<p class="dyn-cap">La flèche rose est le déplacement. Les traits sont les lignes de niveau. Changez la taille des cases&nbsp;: tous les nombres changent, sauf un.</p>
</div>

Doublez le côté des cases. Le déplacement compte **deux fois moins** de cases. La pente, en mètres par case, est **deux fois plus** forte. Le dénivelé, produit des deux, n'a pas bougé. Il n'a aucune raison de bouger&nbsp;: la montagne se moque du quadrillage.

Il y a donc deux sortes de grandeurs, qui réagissent à l'opposé l'une de l'autre.

<div class="bloc bloc-def"><div class="bloc-titre">Vecteurs contravariants et covariants</div>


Un déplacement est **contravariant**&nbsp;: quand les cases grandissent, ses nombres rétrécissent. On met l'indice en haut, $V^\mu$.

Une pente est **covariante**&nbsp;: quand les cases grandissent, ses nombres grandissent aussi. On met l'indice en bas, $W\_\mu$.


</div>

Un indice en haut et le même en bas se compensent. On les multiplie, on additionne, et l'on obtient un nombre que tout le monde lit pareil. Einstein, las d'écrire partout le signe somme, a décidé de le supprimer&nbsp;: **un indice répété, une fois en haut et une fois en bas, signifie qu'on additionne**.

<p>$$\text{dénivelé}=\sum_\mu \frac{\partial h}{\partial x^\mu}\,\mathrm dx^\mu=\frac{\partial h}{\partial x^\mu}\,\mathrm dx^\mu$$</p>

Il disait en plaisantant que c'était sa grande contribution aux mathématiques.

<details class="encadre calcul">
<summary class="encadre-titre">Et avec un changement de coordonnées quelconque&nbsp;?</summary>


Passons des coordonnées $x$ aux coordonnées $y$. La règle de dérivation en chaîne donne tout de suite

<p>$$\mathrm dy^\mu=\frac{\partial y^\mu}{\partial x^\nu}\,\mathrm dx^\nu\qquad\qquad\frac{\partial h}{\partial y^\mu}=\frac{\partial x^\nu}{\partial y^\mu}\,\frac{\partial h}{\partial x^\nu}$$</p>

Les deux facteurs sont inverses l'un de l'autre. Tout ce qui se transforme comme à gauche est contravariant, comme à droite, covariant. Un **tenseur** a plusieurs indices, et chacun suit sa règle. S'il est nul dans une carte, il l'est donc dans toutes. C'est tout l'intérêt&nbsp;: une égalité entre tenseurs, vérifiée une fois, est vraie pour tout le monde.


</details>

<h2 id="des-axes-de-travers" class="rel-num">Des axes de travers</h2>

Quand les axes sont perpendiculaires et bien gradués, on ne voit pas la différence entre indice du haut et indice du bas. Penchons-les.

<div class="dyn-fig">
<div class="fig-titre">Deux façons de lire une flèche</div>
<div class="ge-obliques"></div>
<p class="dyn-cap">La flèche rose ne change pas. En bleu, on l'atteint en suivant les axes. En ocre, on projette à angle droit. Déplacez-la à la souris, changez l'angle.</p>
</div>

Pour lire une flèche dans des axes penchés, on peut avancer **parallèlement** aux axes, et ce sont les nombres du haut. On peut aussi laisser tomber des **perpendiculaires**, et ce sont les nombres du bas. À 90°, les deux lectures coïncident. Sinon, aucune des deux ne donne la longueur par Pythagore. Mais leur mélange le fait toujours&nbsp;: $L^2=V^1V\_1+V^2V\_2$.

Pour passer d'une lecture à l'autre, il suffit de connaître les vecteurs de base, leurs longueurs et leur angle. Ces renseignements tiennent dans un petit tableau.

<div class="bloc bloc-def"><div class="bloc-titre">Métrique</div>


La métrique $g\_{\mu\nu}$ est le tableau des produits scalaires des vecteurs de base, $g\_{\mu\nu}=\mathbf e\_\mu\cdot\mathbf e\_\nu$. Elle abaisse les indices, $V\_\mu=g\_{\mu\nu}V^\nu$, et donne la longueur d'un petit pas&nbsp;:

<p>$$\mathrm ds^2=g_{\mu\nu}\,\mathrm dx^\mu\,\mathrm dx^\nu$$</p>


</div>

C'est Pythagore, rendu utilisable dans n'importe quel quadrillage.

<h2 id="une-regle-en-chaque-point" class="rel-num">Une règle en chaque point</h2>

Sur une surface courbe, la règle change d'un endroit à l'autre. Le planisphère le montre très bien. En allant vers les pôles, il étire les distances d'est en ouest. Un degré de longitude vaut 111 km à l'équateur, 79 km à Bordeaux et rien du tout au pôle.

<div class="dyn-fig">
<div class="fig-titre">Un trait droit n'est pas un chemin court</div>
<div class="ge-planisphere"></div>
<p class="dyn-cap">Chaque tache est, en vrai, un rond de même taille. Leur déformation, c'est la métrique. Les deux villes sont sur le même parallèle&nbsp;: comparez le trait droit de la carte et le grand cercle, en tournant le globe.</p>
</div>

Les taches **sont** la métrique. Elles disent, en chaque point, comment traduire la carte en kilomètres. Avec la latitude $\lambda$ et la longitude $\varphi$, sur une boule de rayon $R$&nbsp;:

<p>$$\mathrm ds^2=R^2\,\mathrm d\lambda^2+R^2\cos^2\!\lambda\;\mathrm d\varphi^2$$</p>

Un habitant très plat, qui ne saurait rien de la troisième dimension, pourrait tout reconstituer avec ce tableau&nbsp;: les distances, les angles, les aires, les plus courts chemins. La métrique contient **toute** la géométrie.

<div class="encadre pieges">
<div class="encadre-titre">Une règle qui varie ne prouve pas que c'est courbe</div>


En coordonnées polaires, sur une feuille parfaitement plate, $\mathrm ds^2=\mathrm dr^2+r^2\\,\mathrm d\theta^2$. La règle dépend aussi de l'endroit, et pourtant rien n'est courbe. Seul le quadrillage l'est. Comment faire la différence&nbsp;? C'est tout le sujet de la page sur la [courbure](../courbure/).


</div>

<h2 id="un-signe-moins" class="rel-num">Un signe moins, et le temps entre</h2>

Pour passer à l'espace-temps, un seul changement suffit. Sans gravité, la règle devient

<p>$$\mathrm ds^2=c^2\mathrm d\tau^2=c^2\mathrm dt^2-\mathrm dx^2-\mathrm dy^2-\mathrm dz^2$$</p>

La «&nbsp;distance&nbsp;» entre deux évènements est maintenant une durée&nbsp;: celle que mesure **la montre qui va de l'un à l'autre**. Le signe moins fait que le détour raccourcit au lieu d'allonger, et c'est lui qui rend plus jeune la jumelle voyageuse. Les pages sur la [géométrie de l'espace-temps](../../relatres/geometrie/) et [les jumeaux](../../relatres/jumeaux/) partent de là. Epstein, lui, [fait passer le signe moins de l'autre côté](../../relatres/temps-propre/#un-signe-moins-qui-change-de-cote).

Avec de la gravité, les nombres du tableau dépendent de l'endroit. Près de la Terre, un seul change vraiment&nbsp;:

<p>$$c^2\mathrm d\tau^2\approx\Big(1+\frac{2\Phi}{c^2}\Big)c^2\mathrm dt^2-\cdots\qquad\Phi=-\frac{GM}{r}$$</p>

Plus on descend, plus $\Phi$ est négatif, moins la montre avance. C'est le temps qui traîne à la cave, écrit dans la langue de la métrique. **Le potentiel de Newton n'était qu'un morceau de la règle de lecture.**

<h2 id="le-repere-tourne" class="rel-num">Quand le repère tourne sous la flèche</h2>

Dernière difficulté. On veut savoir si une flèche change d'un point à un autre. On compare ses coordonnées ici et là... et l'on se trompe, car le repère a pu tourner entre-temps.

<div class="dyn-fig">
<div class="fig-titre">Est-ce la flèche ou le repère&nbsp;?</div>
<div class="ge-reperes"></div>
<p class="dyn-cap">On se promène sur un cercle, avec un repère qui pointe toujours vers l'extérieur. Flèche constante&nbsp;: ses coordonnées varient. Coordonnées constantes&nbsp;: c'est la flèche qui tourne.</p>
</div>

Il faut donc corriger la dérivée ordinaire, en retirant ce qui vient du repère. La correction est notée $\Gamma$, et on appelle ses nombres les **symboles de Christoffel**.

<div class="bloc bloc-def"><div class="bloc-titre">Dérivée covariante</div>


<p>$$\nabla_\mu V^\nu=\underbrace{\partial_\mu V^\nu}_{\text{les coordonnées changent}}+\underbrace{\Gamma^\nu_{\ \mu\sigma}V^\sigma}_{\text{le repère tourne}}$$</p>


</div>

Si la flèche est transportée sans jamais être tournée, cette dérivée est nulle. C'est ce que fait un **gyroscope**&nbsp;: on le promène, et son axe garde sa direction, quoi que fasse le quadrillage.

<details class="encadre calcul">
<summary class="encadre-titre">D'où viennent les symboles de Christoffel&nbsp;?</summary>


De la métrique, et d'elle seule. En tout point, on peut choisir un petit repère bien droit, celui de la cabine en chute libre. Dans ce repère la règle est constante au premier ordre, donc sa dérivée covariante est nulle. Un tenseur nul dans un repère l'est dans tous, d'où $\nabla\_\sigma g\_{\mu\nu}=0$ partout. Il ne reste qu'à résoudre&nbsp;:

<p>$$\Gamma^\lambda_{\ \mu\nu}=\frac12\,g^{\lambda\sigma}\big(\partial_\mu g_{\nu\sigma}+\partial_\nu g_{\mu\sigma}-\partial_\sigma g_{\mu\nu}\big)$$</p>

Les $\Gamma$ ne forment pas un tenseur. On peut toujours les annuler en un point. C'est exactement le principe d'équivalence&nbsp;: ils représentent la pesanteur, et la chute libre l'efface.


</details>

Retenez surtout l'enchaînement. **La métrique dit comment mesurer. Sa première dérivée est la pesanteur, qu'un bon choix de repère efface. Sa dérivée seconde est la courbure, et elle, rien ne l'efface.**

## À retenir

1. Une carte tordue reste utilisable si l'on connaît sa règle de lecture&nbsp;: **c'est la métrique**.
2. Indice en haut&nbsp;: les nombres rétrécissent quand les cases grandissent. Indice en bas&nbsp;: c'est l'inverse. Ensemble, ils se compensent.
3. Une égalité entre tenseurs est vraie dans toutes les cartes à la fois.
4. En relativité, la règle mesure des durées, et la gravité s'y lit d'abord dans la case du temps.
5. Pour comparer deux flèches éloignées, il faut retirer la rotation du repère. C'est la dérivée covariante.

La version détaillée, avec les calculs, est dans [mes notes, partie 1 (PDF)](http://cordier-phychi.toile-libre.org/phy/Relativite_files/Partie%201.pdf).

<script src="/js/dynsys.js"></script>
<script src="/js/tqc/commun.js"></script>
<script src="/js/relat/outils.js"></script>
<script src="/js/relatge/outils.js"></script>
<script src="/js/relatge/metrique.js"></script>
<script type="module" src="/js/relatge/espace.js"></script>
