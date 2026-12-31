+++
title = "Espace et temps propre"
date = 2026-12-31T00:00:00+01:00
weight = 2
csscommun = ["maths.css", "dyn.css", "tqc.css", "relat.css"]
+++

<nav class="tqc-nav" aria-label="Navigation entre les pages">
<a class="tqc-prec" href="../geometrie/">‹ Géométrie</a>
<a class="tqc-som" href="../">Relativité restreinte</a>
<a class="tqc-suiv" href="../masse-photon/">Masse du photon ›</a>
</nav>

# Espace et temps propre

Pourquoi ne peut-on pas aller plus vite que la lumière&nbsp;? On répond d'habitude par une formule où quelque chose devient infini. Lewis Carroll Epstein répond autrement&nbsp;: parce qu'on ne peut pas aller **moins** vite non plus. Il n'existe qu'une seule vitesse, et tout le monde l'a.

Cette phrase, et le dessin qui va avec, forment le cœur de [*Relativity Visualized*](https://archive.org/details/L.EpsteinRelativityVisualizedelemTxt1994Insight/mode/2up?view=theater), un merveilleux petit livre illustré. Epstein appelle cela un **mythe**, au bon sens du terme&nbsp;: une histoire fausse à la lettre, mais qui fait sentir juste. Nous allons d'abord en profiter sans retenue, puis regarder où elle casse.

**FloatHeadPhysics** communique très bien la joie de cette découverte&nbsp;:

{{< youtube-plus id="TJmgKdc7H34" ratio="16x9" width="800" shadow="true" rounded="true" >}}

<h2 id="une-seule-vitesse" class="rel-num">Une seule vitesse</h2>

Vous êtes assis. Vous ne bougez pas dans l'espace, mais vous vieillissez&nbsp;: vous avancez dans le temps. Disons que c'est à cela que passe toute votre vitesse.

Levez-vous et marchez. Votre vitesse totale ne change pas, seule sa **direction** change. Une petite part est détournée vers l'espace, et il en reste un peu moins pour le temps. Votre montre ralentit. Et si l'on détourne tout&nbsp;? On file dans l'espace à la vitesse maximale, et il ne reste rien pour vieillir. C'est ce que fait la lumière.

<div class="dyn-fig">
<div class="fig-titre">Le compteur cosmique</div>
<div class="ep-compteur"></div>
<p class="dyn-cap">Attrapez l'aiguille. Sa longueur est fixe&nbsp;: on ne peut que la pencher. À 0,1 c, l'horloge ne perd presque rien. C'est pour cela que personne n'avait rien remarqué avant Einstein.</p>
</div>

Aller plus vite que la lumière demanderait une aiguille plus longue. Mais une aiguille plus longue permettrait aussi, à l'arrêt, de faire passer le temps plus vite. Les deux impossibilités n'en font qu'une.

<h2 id="un-signe-moins-qui-change-de-cote" class="rel-num">Un signe moins qui change de côté</h2>

Ce compteur n'est pas sorti d'un chapeau. Nous avons vu, avec [les hyperboles](../geometrie/#les-rotations-hyperboliques), que la durée $\tau$ mesurée par un voyageur vérifie $c^2\tau^2=c^2t^2-x^2$, où $t$ et $x$ sont notre durée et notre distance. Faisons passer $x^2$ de l'autre côté&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">Le Pythagore d'Epstein</div>

<p>$$(ct)^2=x^2+(c\tau)^2$$</p>

Si l'on porte l'espace $x$ à l'horizontale et le **temps propre** $\tau$ à la verticale, la longueur du chemin est notre durée $t$.

</div>

Le signe moins a disparu, et avec lui la géométrie bizarre où la flèche la plus longue est la plus courte. On retrouve le bon vieux théorème de Pythagore, et une règle graduée suffit pour mesurer.

<div class="dyn-fig">
<div class="fig-titre">Un même départ, deux dessins</div>
<div class="ep-deux"></div>
<p class="dyn-cap">En vert, l'endroit où en sont tous les voyageurs au même instant de notre montre. À gauche, une droite. À droite, un arc de cercle&nbsp;: ils ont tous fait le même chemin. Les perles blanches sont les secondes du voyageur rose.</p>
</div>

Comparez les perles. À gauche, elles s'écartent quand la vitesse augmente, et il faut savoir qu'une graduation penchée ne vaut pas une graduation droite. À droite, on lit l'âge directement sur l'axe vertical.

<h2 id="ce-que-l-on-voit-d-un-coup-d-oeil" class="rel-num">Ce que l’on voit d’un coup d’œil</h2>

### Les longueurs raccourcissent parce qu'elles basculent

Une fusée au repos est posée à l'horizontale sur le dessin&nbsp;: elle s'étend dans l'espace, et elle monte dans le temps, perpendiculairement à elle-même. Quand sa vitesse penche, **la fusée penche avec elle**. Nous n'en voyons que l'ombre portée sur notre espace.

<div class="dyn-fig">
<div class="fig-titre">Une fusée et son ombre</div>
<div class="ep-regle"></div>
<p class="dyn-cap">La fusée garde toujours la même longueur, 4. C'est son ombre qui rétrécit. Regardez aussi les deux montres&nbsp;: elles ne sont plus à la même hauteur.</p>
</div>

Deux effets sortent d'un seul geste. La **contraction des longueurs** est la projection horizontale&nbsp;: $L\cos\theta=L/\gamma$, puisque $\sin\theta=v/c$. Et la projection verticale dit autre chose, que l'on oublie souvent&nbsp;: la queue de la fusée est plus haute que la tête. Pour nous, la montre de queue est **en avance** de $Lv/c^2$. C'est la relativité de la simultanéité, et sans elle la contraction serait incompréhensible.

Une règle qui raccourcit n'a donc rien subi. Personne ne l'a comprimée. Un tableau vu de biais paraît plus étroit, et le peintre n'y est pour rien.

### Chacun a raison

Si Alice trouve que Bob vieillit moins vite, Bob ne devrait-il pas trouver qu'Alice vieillit plus vite&nbsp;? Regardez les deux flèches. Elles ont la même longueur et font un angle. Chacun appelle «&nbsp;temps&nbsp;» **sa propre direction**, et regarde la hauteur atteinte par l'autre.

<div class="dyn-fig">
<div class="fig-titre">Tourner la page</div>
<div class="ep-symetrie"></div>
<p class="dyn-cap">Deux marcheurs partent du même point, à la même allure, dans deux directions. Chacun trouve que l'autre prend du retard dans sa direction à lui. Aucun des deux ne se trompe.</p>
</div>

### Le détour des jumeaux

Bob reste sur Terre, Alice voyage et revient. Tous deux ont la même vitesse, la seule qui existe. Au bout de 10 ans de Bob, leurs deux chemins ont donc **la même longueur**. Mais celui d'Alice fait un détour par l'espace, et il monte moins haut.

<div class="dyn-fig">
<div class="fig-titre">Deux chemins de même longueur</div>
<div class="ep-jumeaux"></div>
<p class="dyn-cap">À 0,6 c, Alice revient avec 2 ans de moins. Elle a dépensé en kilomètres ce que Bob a dépensé en années. Le trait vert est l'écart d'âge, lu avec une simple règle.</p>
</div>

La page sur [le paradoxe des jumeaux](../jumeaux/) raconte la même histoire avec les diagrammes de Minkowski, où l'on comprend mieux ce que pense Alice pendant le voyage.

<h2 id="pourquoi-une-pomme-tombe" class="rel-num">Pourquoi une pomme tombe</h2>

C'est la plus belle page du livre, et elle dépasse la relativité restreinte. Près du sol, le temps passe un peu moins vite qu'en altitude. L'effet est infime&nbsp;: de la tête aux pieds, un dix-millionième de milliardième. Epstein montre que **cela suffit à faire tomber les pommes**.

### Pourquoi un cône&nbsp;: deux fourmis font la course

Enroulons le diagramme, avec le temps qui tourne et l'espace le long de l'axe. On obtient un cylindre. Un objet immobile en fait le tour, sans fin, et chaque tour le vieillit d'autant.

Plaçons deux jumeaux immobiles, l'un au grenier, l'autre à la cave. Epstein les remplace par deux **fourmis**. Comme tout avance dans l'espace-temps à la même vitesse, elles marchent exactement au même pas. Sur un cylindre, elles restent côte à côte et vieillissent ensemble.

Or on veut que celle de la cave vieillisse moins vite. Impossible de la ralentir&nbsp;: tout le monde a la même vitesse. Il ne reste qu'une solution, **allonger sa piste**. Le bas du cylindre s'évase, et c'est un **cône**. Un stade d'athlétisme fait pareil&nbsp;: à vitesse égale, le coureur du couloir extérieur prend du retard dans le virage.

<div class="dyn-fig">
<div class="fig-titre">Même pas, pas le même âge</div>
<div class="ep-fourmis"></div>
<p class="dyn-cap">Un tour vaut un an. À droite, les deux pistes sont déroulées&nbsp;: les fourmis sont toujours au même niveau, car elles ont marché autant, mais les années de la cave sont plus longues à parcourir. Mettez le curseur sur «&nbsp;aucun&nbsp;» pour retrouver le cylindre.</p>
</div>

### Pourquoi on descend&nbsp;: une voiture qui roule droit

Posons maintenant sur le cône une petite voiture, volant bien droit. L'idée vient d'un [article de Rickard Jonsson](https://arxiv.org/abs/0708.2381), sur une surface cousine de celle d'Epstein. Les roues de gauche et les roues de droite sont nos deux fourmis&nbsp;: elles roulent autant les unes que les autres. Mais celles du bas ont une piste plus longue, donc elles prennent du retard sur le tour. **La voiture pivote vers le bas**, sans que personne ne touche au volant.

<div class="dyn-fig">
<div class="fig-titre">Volant droit, et pourtant elle descend</div>
<div class="ep-voiture"></div>
<p class="dyn-cap">En violet, la trace des roues du haut&nbsp;; en ocre, celle des roues du bas. Volant droit, les deux traces ont la même longueur. Pour rester à la même hauteur, il faut que les roues du bas roulent davantage, donc braquer.</p>
</div>

Essayez «&nbsp;Rester à la même hauteur&nbsp;»&nbsp;: il faut braquer vers le haut, tout le temps. C'est ce que fait la branche avec la pomme, et le sol avec nous. La force que nous sentons sous nos pieds ne nous empêche pas d'être tirés vers le bas. Elle nous **détourne de la ligne droite**.

### La pomme

Une pomme qu'on lâche fait ce que fait tout objet livré à lui-même. Elle va tout droit. Et sur le cône, aller tout droit, c'est tomber.

<div class="dyn-fig">
<div class="fig-titre">Aller tout droit, et tomber</div>
<div class="ep-cone"></div>
<p class="dyn-cap">À gauche, le cône est découpé et mis à plat&nbsp;: le chemin de la pomme (rouge) est une droite. Le point bleu reste accroché à la branche, et suit une ligne courbe. L'effet est énormément exagéré. Mettez le curseur sur «&nbsp;aucun&nbsp;»&nbsp;: la pomme ne tombe plus.</p>
</div>

Au départ, la pomme ne se déplace que dans le temps. Mais la direction «&nbsp;temps&nbsp;» tourne le long du cône, et sa vitesse, qui n'a pas changé, se retrouve peu à peu dirigée vers l'espace. La chute est d'autant plus rapide que le *temps* écoulé est long&nbsp;: c'est la loi de Galilée. Et la masse de la pomme n'intervient nulle part, puisqu'il ne s'agit que de suivre une surface.

<details class="encadre calcul">
<summary class="encadre-titre">Retrouver <i>½gt²</i> sur le dessin à plat</summary>

Au niveau de la branche, le temps court sur un arc de rayon $\rho$. La pomme part sur la tangente. Après un chemin $ct$, elle est à la distance $\sqrt{\rho^2+(ct)^2}$ du sommet du cône, soit une descente de

<p>$$d=\sqrt{\rho^2+c^2t^2}-\rho\approx\frac{c^2t^2}{2\rho}$$</p>

C'est $\frac12gt^2$ si $\rho=c^2/g$. Pour la Terre, $\rho$ vaut environ une année-lumière&nbsp;: le cône est presque un cylindre. Mais en une seconde, la pomme parcourt 300 000 km le long du temps, et cela suffit pour descendre de 4,9 mètres.

Un vrai cône correspond à une pesanteur uniforme. Autour de la Terre, elle faiblit avec l'altitude, et la surface s'évase plutôt comme le pavillon d'une trompette.

</details>

<h2 id="la-ou-le-dessin-casse" class="rel-num">Là où le dessin casse</h2>

Tant d'intuitions pour si peu d'encre&nbsp;: où est le piège&nbsp;? Les diagrammes d'Epstein ne peuvent pas remplacer ceux de Minkowski comme outil de travail. Ce ne sont même pas vraiment des diagrammes d'espace-temps. Voici trois endroits où ils cèdent.

### Un point n'est pas un évènement

Sur une carte de Minkowski, un point est un évènement, un endroit et un instant. Si deux lignes s'y croisent, il y a rencontre. Chez Epstein, la hauteur est l'âge de *chacun*. Deux lignes peuvent se croiser sans que personne ne se rencontre, et une vraie rencontre se dessine en **deux points**.

<div class="dyn-fig">
<div class="fig-titre">Se croiser sans se rencontrer</div>
<div class="ep-croisement"></div>
<p class="dyn-cap">Avancez étape par étape. Chez Epstein, Bob franchit d'abord le point de croisement, seul&nbsp;; Alice n'arrive devant lui qu'ensuite.</p>
</div>

C'était déjà vrai des retrouvailles des jumeaux, plus haut&nbsp;: un seul point à gauche, deux points distants de 2 ans à droite.

### On ne peut pas dessiner la causalité

Puisqu'un point n'est pas un évènement, il n'y a ni cône de lumière, ni avant, ni ailleurs. Deux évènements séparés par un intervalle de type espace n'ont même pas de place sur la page&nbsp;: aucune montre ne va de l'un à l'autre, donc il n'y a pas de temps propre à porter sur l'axe. Toute la discussion [«&nbsp;Qui peut causer quoi&nbsp;? »](../geometrie/#ce-que-protege-la-limite) est impossible ici.

### Tourner la page ne marche qu'à deux

Nous avons tourné la page pour passer d'Alice à Bob. Est-ce une vraie transformation, comme celle de Lorentz&nbsp;? Essayons avec deux fusées qui partent en sens contraires, et demandons la vitesse de l'une vue de l'autre.

<div class="dyn-fig">
<div class="fig-titre">Un observateur de trop</div>
<div class="ep-trois"></div>
<p class="dyn-cap">Poussez les deux vitesses au-delà de 0,71 c&nbsp;: l'angle dépasse 90° et le dessin prédit une absurdité. La composition des vitesses, elle, tient toujours.</p>
</div>

La page est donc toujours celle de **quelqu'un**. Chaque flèche dit correctement ce que cet observateur pense d'un voyageur. Mais les flèches de deux voyageurs ne se comparent pas entre elles.

<div class="encadre pieges">
<div class="encadre-titre">La raison de fond</div>

Une coordonnée doit avoir une valeur en chaque évènement, quel que soit le chemin qui y mène. Le temps propre n'en est pas une&nbsp;: il se mesure **le long d'une ligne d'univers**,

<p>$$\tau=\frac1c\int\sqrt{g_{\mu\nu}\,\mathrm dx^\mu\,\mathrm dx^\nu}\qquad\text{avec la signature }(+,-,-,-)$$</p>

et l'on ne peut pas écrire $\mathrm d\tau=f\_\mu(x)\\,\mathrm dx^\mu$. Autrement dit, $\mathrm d\tau$ n'est pas une différentielle exacte, et $\tau$ dépend du chemin suivi. Les jumeaux en sont la preuve vivante&nbsp;: même départ, même arrivée, deux âges.

</div>

<div class="tableau-large">

| | Minkowski | Epstein |
|---|---|---|
| axe vertical | le temps de l'observateur | l'âge de chaque voyageur |
| longueur d'un trait sur la feuille | trompeuse | notre durée |
| un point | un évènement | un lieu et un âge |
| lumière | à 45° | à l'horizontale |
| changer d'observateur | tous les évènements glissent sur des hyperboles | refaire le dessin |
| à utiliser pour | raisonner, calculer, comparer | sentir, et mesurer un âge |

</div>

Un bon mythe ne prétend pas être vrai. Epstein cite l'argument des premiers coperniciens&nbsp;: supposez seulement que la Terre bouge, et tout devient plus simple à calculer et à comprendre. Prenez ses dessins de la même façon. Ils donnent l'intuition, et Minkowski garde le dernier mot.

## À retenir

1. Tout avance à la même vitesse dans l'espace et le temps propre. **Aller vite dans l'espace, c'est vieillir moins vite.**
2. Ce n'est que $c^2\tau^2=c^2t^2-x^2$, écrit sans signe moins.
3. Contraction des longueurs et décalage des montres sont les deux ombres d'une même règle penchée.
4. Un temps qui ralentit vers le bas suffit à faire tomber les objets.
5. Mais un point du dessin n'est pas un évènement&nbsp;: pas de rencontres, pas de causalité, et **un seul observateur par page**.

<script src="/js/dynsys.js"></script>
<script src="/js/tqc/commun.js"></script>
<script src="/js/relat/outils.js"></script>
<script src="/js/relat/temps-propre.js"></script>
