+++
title = "La courbure"
date = 2026-12-31T00:00:00+01:00
weight = 3
csscommun = ["maths.css", "dyn.css", "tqc.css", "relat.css", "relatge.css"]
+++

<nav class="tqc-nav" aria-label="Navigation entre les pages">
<a class="tqc-prec" href="../metrique/">‹ Métrique et tenseurs</a>
<a class="tqc-som" href="../">Relativité générale</a>
<a class="tqc-suiv" href="../einstein/">Équation d'Einstein ›</a>
</nav>

# La courbure

Une fourmi vit sur une surface. Elle ne peut ni s'en décoller ni la voir de loin. Peut-elle savoir si son monde est plat&nbsp;? Oui, et de plusieurs façons. C'est notre situation&nbsp;: nous ne sortirons jamais de l'espace-temps pour le regarder de l'extérieur. Il faut donc apprendre à **sentir la courbure de l'intérieur**.

<h2 id="la-feuille-roulee" class="rel-num">Une feuille roulée reste plate</h2>

Commençons par un piège. Roulez une feuille en cylindre. Elle paraît courbe. Mais la fourmi, elle, n'a rien remarqué&nbsp;: aucune distance n'a changé, les triangles dessinés avant de rouler font toujours 180°. Ce qui a changé, c'est la façon dont la feuille est posée **dans notre espace**. La fourmi s'en moque, et la relativité aussi.

Essayez maintenant d'emballer un ballon avec la même feuille. Impossible sans la plisser ou la déchirer. Voilà la vraie courbure, celle qui se voit du dedans. Gauss l'a compris en 1827, et il en a été si content qu'il a appelé ce résultat son «&nbsp;théorème remarquable&nbsp;».

<h2 id="un-triangle-et-une-fleche" class="rel-num">Un triangle et une flèche</h2>

Partez du pôle Nord. Descendez jusqu'à l'équateur, suivez-le, puis remontez au pôle. Vous avez tracé trois lignes droites, et votre triangle a deux angles droits en bas, plus un angle en haut. **C'est trop.**

<div class="dyn-fig">
<div class="fig-titre">Un triangle trop ouvert</div>
<div class="ge-triangle"></div>
<p class="dyn-cap">La flèche est promenée sans jamais être tournée, comme l'axe d'un gyroscope. Comparez son orientation au départ et à l'arrivée. On tourne le globe à la souris ou au doigt.</p>
</div>

La flèche raconte la même histoire autrement. On l'a transportée le plus honnêtement du monde, sans jamais la pivoter. Et elle revient tournée, précisément de l'angle en trop dans le triangle. Sur une feuille plate, elle serait revenue intacte.

<div class="bloc bloc-def"><div class="bloc-titre">Courbure</div>


Un espace est courbe si une flèche transportée sans pivoter le long d'une boucle **ne revient pas comme elle est partie**.


</div>

<h2 id="le-cone" class="rel-num">Toute la courbure dans une pointe</h2>

Le cas le plus simple est un cône en papier. On enlève une part à un disque, et l'on recolle les bords.

<div class="dyn-fig">
<div class="fig-titre">Le gyroscope et la part manquante</div>
<div class="ge-gyro"></div>
<p class="dyn-cap">Une boucle qui contourne la pointe fait tourner la flèche. Une boucle à côté ne fait rien. Avec une part négative, on ajoute du papier&nbsp;: le cône devient une selle, que l'on peut faire tourner.</p>
</div>

Partout ailleurs qu'à la pointe, le papier est plat. C'est du papier&nbsp;! La courbure est donc **concentrée en un point**. La flèche tourne exactement de l'angle de la part enlevée, quelle que soit la boucle, pourvu qu'elle fasse le tour. Si l'on ajoute du papier au lieu d'en enlever, elle tourne dans l'autre sens. On dit alors que la courbure est négative.

<div class="encadre anecdote">
<div class="encadre-titre">Des mondes à deux dimensions</div>


Dans un univers qui n'aurait que deux dimensions d'espace, une masse ferait exactement cela&nbsp;: elle transformerait l'espace autour d'elle en cône. Il n'y aurait ni pesanteur ni marées, mais deux rayons de lumière passant de part et d'autre finiraient par se croiser. Avec nos trois dimensions, le même effet serait produit par un fil infiniment mince et très lourd, une «&nbsp;corde cosmique&nbsp;». Personne n'en a encore observé.


</div>

Epstein utilise ce cône avec bonheur pour la lumière qui frôle le Soleil&nbsp;: c'est son [chapeau](../../relatres/temps-propre/#lespace-aussi-se-courbe). C'est une image commode, pas la forme exacte. Autour du Soleil, la courbure est étalée dans tout l'espace.

<h2 id="un-chapeau-sur-une-boule" class="rel-num">Un chapeau sur une boule</h2>

Et quand la courbure est étalée, comme sur une boule&nbsp;? On se ramène au cas précédent. Le long d'un parallèle, posons un chapeau pointu qui touche la boule tout autour. La fourmi qui suit la ligne de contact ne sait pas si elle est sur la boule ou sur le chapeau. La flèche tourne donc de la même façon sur les deux.

<div class="dyn-fig">
<div class="fig-titre">La boule remplacée par un chapeau</div>
<div class="ge-chapeau"></div>
<p class="dyn-cap">Mettez le chapeau à plat, et lisez l'angle manquant. Il est proportionnel à l'aire de la calotte entourée. La boule se tourne à la souris ou au doigt.</p>
</div>

L'angle dont tourne la flèche est proportionnel à **l'aire entourée**. Le coefficient de proportionnalité, c'est la courbure.

<p>$$\delta\theta=K\,\delta A$$</p>

Sur une boule de rayon $R$, elle vaut $K=1/R^2$. Petite boule, grande courbure. Une boule énorme paraît plate, et l'on comprend que des gens aient pu s'y tromper.

<h2 id="en-dimension-quatre" class="rel-num">Avec plus de dimensions</h2>

Sur une surface, un seul nombre suffit en chaque point. Avec trois ou quatre dimensions, il faut préciser davantage. Dans **quel plan** fait-on la boucle&nbsp;? **Quelle flèche** promène-t-on&nbsp;? Et **dans quelle direction** bascule-t-elle&nbsp;? Cela fait quatre indices, deux pour la boucle, un pour la flèche, un pour son changement.

<div class="bloc bloc-def"><div class="bloc-titre">Tenseur de Riemann</div>


Pour une petite boucle de côtés $\mathrm da$ et $\mathrm db$, au signe près qui dépend du sens de parcours,

<p>$$\delta V^\mu=R^\mu_{\ \nu\rho\sigma}\,V^\nu\,\mathrm da^\rho\,\mathrm db^\sigma$$</p>


</div>

Quatre indices qui prennent quatre valeurs, cela ferait 256 nombres. Les symétries en éliminent presque tous. Il en reste 20 dans l'espace-temps, 6 dans l'espace ordinaire, et **un seul sur une surface**, celui de Gauss.

<details class="encadre calcul">
<summary class="encadre-titre">Comment on le calcule</summary>


Parcourir une boucle, c'est avancer d'un côté puis de l'autre, et comparer avec l'ordre inverse. Le tenseur de Riemann mesure donc la différence entre ces deux ordres&nbsp;:

<p>$$(\nabla_\rho\nabla_\sigma-\nabla_\sigma\nabla_\rho)V^\mu=R^\mu_{\ \nu\rho\sigma}V^\nu$$</p>

En développant, on trouve

<p>$$R^\mu_{\ \nu\rho\sigma}=\partial_\rho\Gamma^\mu_{\ \sigma\nu}-\partial_\sigma\Gamma^\mu_{\ \rho\nu}+\Gamma^\mu_{\ \rho\lambda}\Gamma^\lambda_{\ \sigma\nu}-\Gamma^\mu_{\ \sigma\lambda}\Gamma^\lambda_{\ \rho\nu}$$</p>

Les $\Gamma$ contiennent des dérivées premières de la métrique, donc la courbure contient ses dérivées **secondes**. S'il est nul partout, il existe une carte où la règle est la même partout, et l'espace était plat depuis le début.


</details>

On peut résumer ce tableau en faisant des moyennes. Le **tenseur de Ricci** $R\_{\mu\nu}=R^\lambda\_{\ \mu\lambda\nu}$ additionne les courbures de tous les plans qui contiennent une direction donnée. La **courbure scalaire** $R=g^{\mu\nu}R\_{\mu\nu}$ fait encore la somme, et ne laisse qu'un nombre. Nous verrons sur la page suivante ce que Ricci mesure vraiment&nbsp;: un **volume** qui change.

<h2 id="aller-tout-droit" class="rel-num">Aller tout droit sur du courbe</h2>

Que veut dire «&nbsp;tout droit&nbsp;» pour la fourmi&nbsp;? Cela veut dire **sans tourner le volant**. Sa direction est à chaque instant celle qu'elle avait l'instant d'avant, transportée honnêtement. Une telle ligne s'appelle une **géodésique**. Sur un globe, ce sont les grands cercles. Epstein en donne une image parfaite avec [la voiture qui roule droit sur un cône](../../relatres/temps-propre/#pourquoi-on-descend-une-voiture-qui-roule-droit).

Dans l'espace-temps, une géodésique est la trajectoire de tout ce qui tombe librement. Newton disait qu'un corps livré à lui-même va tout droit. Einstein dit la même chose, et il ajoute que la pomme, la Lune et la Station spatiale **sont** des corps livrés à eux-mêmes.

<div class="bloc bloc-theo"><div class="bloc-titre">Géodésique</div>


<p>$$\frac{\mathrm d^2x^\lambda}{\mathrm d\tau^2}+\Gamma^\lambda_{\ \mu\nu}\,\frac{\mathrm dx^\mu}{\mathrm d\tau}\frac{\mathrm dx^\nu}{\mathrm d\tau}=0$$</p>

C'est aussi, entre deux évènements assez proches, le chemin **le plus long à la montre**&nbsp;: celui qui tombe vieillit le plus.


</div>

Pourquoi le plus long&nbsp;? À cause du signe moins. Le [paradoxe des jumeaux](../../relatres/jumeaux/) le disait déjà&nbsp;: celle qui ne fait pas de détour est celle qui vieillit le plus. Lancez une balle et rattrapez-la 2 secondes plus tard. Parmi tous les mouvements possibles, elle choisit celui qui la fait vieillir le plus. En montant, elle gagne du temps, car il passe plus vite là-haut. Mais si elle montait trop haut, elle devrait aller très vite, et y perdrait. Le meilleur compromis est la parabole.

<h2 id="deux-fourmis" class="rel-num">Deux fourmis parties côte à côte</h2>

Voici la dernière façon de sentir la courbure, et la plus importante pour la physique. Deux fourmis partent ensemble, bien parallèles, et chacune va tout droit.

<div class="dyn-fig">
<div class="fig-titre">Elles ne se sont rien dit</div>
<div class="ge-voisines"></div>
<p class="dyn-cap">Les deux fourmis avancent sans jamais tourner. Regardez l'évolution de leur distance. La surface se tourne à la souris ou au doigt.</p>
</div>

Sur la feuille, elles gardent leur distance. Sur la boule, elles se rapprochent, de plus en plus vite. Sur la selle, elles s'éloignent. Une fourmi qui ignorerait la courbure jurerait qu'une **force** agit entre elles.

C'est, trait pour trait, l'histoire des [billes dans la cabine en chute libre](../equivalence/#ce-que-la-chute-n-efface-pas). Celles des côtés se rapprochaient, celles du haut et du bas s'écartaient. Dans certains plans de l'espace-temps la courbure est donc positive, dans d'autres négative. **Les marées de Newton sont la courbure d'Einstein.**

<p>$$\underbrace{\frac{\mathrm D^2\xi^\mu}{\mathrm d\tau^2}}_{\text{accélération relative}}=\underbrace{R^\mu_{\ \nu\rho\sigma}}_{\text{courbure}}\;u^\nu u^\rho\,\underbrace{\xi^\sigma}_{\text{écart}}$$</p>

<div class="bloc bloc-ex"><div class="bloc-titre">Et si la surface a une symétrie&nbsp;?</div>


Un vase tourné par un potier est le même quand on le fait pivoter. Une fourmi qui y marche tout droit garde alors un nombre constant tout le long du chemin&nbsp;: c'est son moment cinétique. Chaque symétrie de la métrique donne ainsi une quantité conservée. Si la règle ne dépend pas du temps, c'est l'énergie. On s'en servira pour les [orbites](../tests/#l-ellipse-qui-tourne) sans résoudre l'équation des géodésiques.


</div>

## À retenir

1. La courbure se sent **de l'intérieur**. Une feuille roulée est plate, une boule ne l'est pas.
2. Une flèche promenée honnêtement le long d'une boucle revient tournée. L'angle est proportionnel à l'aire entourée.
3. En dimension quatre, il faut 20 nombres en chaque point pour tout dire. C'est le tenseur de Riemann.
4. Une géodésique va tout droit, sans tourner le volant. Tout ce qui tombe suit une géodésique.
5. Deux géodésiques voisines s'écartent ou se rapprochent&nbsp;: **c'est la courbure, et ce sont les marées**.

La version détaillée, avec les calculs, est dans [mes notes, partie 2 (PDF)](http://cordier-phychi.toile-libre.org/phy/Relativite_files/Partie%202.pdf).

<script src="/js/dynsys.js"></script>
<script src="/js/tqc/commun.js"></script>
<script src="/js/relat/outils.js"></script>
<script src="/js/relatge/outils.js"></script>
<script src="/js/relatge/courbure.js"></script>
<script type="module" src="/js/relatge/espace.js"></script>
