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

Cette phrase, et le dessin qui va avec, forment le cœur de [*Relativity Visualized*](https://archive.org/details/L.EpsteinRelativityVisualizedelemTxt1994Insight/mode/2up?view=theater), un merveilleux petit livre illustré. Epstein appelle cela un **mythe**, au bon sens du terme&nbsp;: une histoire fausse à la lettre, mais qui fait sentir juste. Nous allons d'abord en profiter sans retenue, de la fusée jusqu'au trou noir, puis regarder où elle casse.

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

Mais d'abord, pourquoi le temps traînerait-il à la cave&nbsp;? Voici deux réponses. La première est celle d'Epstein, la seconde vient d'Einstein.

### Parce que la lumière tombe

La lumière porte de l'énergie, donc elle [pèse](../masse-photon/#peser-de-l-energie), donc elle tombe. Prenons un faisceau bien large et regardons-le se courber vers le bas. Son bord inférieur est à l'intérieur du virage&nbsp;: **il a moins de chemin à faire**. Pourtant les deux bords arrivent ensemble. Une colonne de soldats qui tourne fait de même&nbsp;: ceux de l'intérieur piétinent.

<div class="dyn-fig">
<div class="fig-titre">Le bas du faisceau traîne</div>
<div class="ep-lumiere"></div>
<p class="dyn-cap">Les traits dorés sont les fronts de l'onde, toujours perpendiculaires au chemin. Vue d'ici, la lumière du bas va moins vite que celle du haut. Sur l'horloge de la cave, le secteur coloré montre son retard.</p>
</div>

Catastrophe&nbsp;: la lumière irait donc moins vite à la cave&nbsp;? Toute la relativité repose sur l'idée que chacun mesure la même vitesse *c*. Einstein s'en sort par une pirouette. Si la lumière traîne, et que l'habitant de la cave ne remarque rien, c'est que **sa montre traîne d'autant**. Et avec elle son cœur, ses pensées, tout. Ce n'est pas la lumière qui ralentit, c'est le temps.

<details class="encadre calcul">
<summary class="encadre-titre">De combien&nbsp;? Les deux triangles d'Epstein</summary>

Un faisceau de hauteur $h$ part à l'horizontale. En haut, une durée $T$ s'écoule. En bas, il ne s'écoule que $T-\Delta T$. Cherchons $\Delta T/T$.

<div class="schema"><div class="sch-wrap"><div class="sch-card" style="--w:350px"><p class="sch-h"><b>Le front penche</b></p><div class="sch-fig" style="--w:350px"><svg viewBox="0 0 370 176" role="img" aria-label="Le bord du haut du faisceau a pris de l'avance sur le bord du bas : le front est penché, et dessine un triangle rectangle de côtés h et c fois delta T."><path d="M36 40L320 40L286 140L36 140Z" fill="#E0A21B" fill-opacity="0.13"/><path d="M320 40L286 140L320 140Z" fill="#006C65" fill-opacity="0.2"/><line x1="83.3" y1="40" x2="77.7" y2="140" stroke="#E0A21B" stroke-width="1.1"/><line x1="130.7" y1="40" x2="119.3" y2="140" stroke="#E0A21B" stroke-width="1.1"/><line x1="178.0" y1="40" x2="161.0" y2="140" stroke="#E0A21B" stroke-width="1.1"/><line x1="225.3" y1="40" x2="202.7" y2="140" stroke="#E0A21B" stroke-width="1.1"/><line x1="272.7" y1="40" x2="244.3" y2="140" stroke="#E0A21B" stroke-width="1.1"/><line x1="36.0" y1="40" x2="36.0" y2="140" stroke="#E0A21B" stroke-width="4"/><line x1="36" y1="40" x2="309.0" y2="40.0" stroke="#6B4FA0" stroke-width="3"/><path d="M320 40L309.0 45.0L309.0 35.0Z" fill="#6B4FA0"/><line x1="36" y1="140" x2="275.0" y2="140.0" stroke="#B8680A" stroke-width="3"/><path d="M286 140L275.0 144.9L275.0 135.1Z" fill="#B8680A"/><line x1="320.0" y1="40" x2="320.0" y2="140" stroke="#006C65" stroke-width="1.6" stroke-dasharray="5 4"/><line x1="286.0" y1="140" x2="320.0" y2="140" stroke="#006C65" stroke-width="3"/><line x1="320.0" y1="40" x2="286.0" y2="140" stroke="#E0A21B" stroke-width="4"/><path d="M320 82A42 42 0 0 1 306.5 79.8" fill="none" stroke="#006C65" stroke-width="1.6"/></svg><span class="sch-l" style="left:48.1%;top:12.5%;color:#6B4FA0">$cT$</span><span class="sch-l" style="left:40.5%;top:90.9%;color:#B8680A">$c\,(T-\Delta T)$</span><span class="sch-l" style="left:82.4%;top:90.9%;color:#006C65">$c\,\Delta T$</span><span class="sch-l s" style="left:89.2%;top:51.1%;color:#006C65">$h$</span><span class="sch-l" style="left:83.6%;top:58.5%;color:#006C65">$\theta$</span></div><p class="sch-n">le haut a pris une avance $c\,\Delta T$</p></div><div class="sch-card" style="--w:275px"><p class="sch-h"><b>La vitesse penche</b></p><div class="sch-fig" style="--w:275px"><svg viewBox="0 0 290 176" role="img" aria-label="La vitesse du faisceau, penchée du même angle : un triangle rectangle de côtés c et g fois T."><path d="M30 50L230 50L230 118Z" fill="#006C65" fill-opacity="0.2"/><line x1="30.0" y1="50" x2="230.0" y2="50" stroke="#006C65" stroke-width="1.6" stroke-dasharray="5 4"/><line x1="230" y1="50" x2="230.0" y2="107.0" stroke="#B3261E" stroke-width="3"/><path d="M230 118L225.1 107.0L234.9 107.0Z" fill="#B3261E"/><line x1="30" y1="50" x2="217.7" y2="113.8" stroke="#E0A21B" stroke-width="4"/><path d="M230 118L215.8 119.4L219.6 108.3Z" fill="#E0A21B"/><path d="M86 50A56 56 0 0 1 83.0 68.0" fill="none" stroke="#006C65" stroke-width="1.6"/></svg><span class="sch-l" style="left:44.8%;top:18.2%;color:#006C65">$c$</span><span class="sch-l s" style="left:82.8%;top:47.7%;color:#B3261E">$gT$</span><span class="sch-l" style="left:33.8%;top:34.7%;color:#006C65">$\theta$</span></div><p class="sch-n">elle a pris une vitesse de chute $gT$</p></div></div><p class="schema-cap">Deux triangles rectangles avec le même angle $\theta$. Le second est le premier, tourné d'un quart de tour et agrandi. Les angles sont énormément exagérés.</p></div>

**Le front.** Le bord du haut a parcouru $cT$, celui du bas $c\\,(T-\Delta T)$. Le haut a donc une avance $c\\,\Delta T$, et le front penche.

**La vitesse.** La lumière tombe comme une pomme. Après la durée $T$, elle a pris vers le bas la vitesse $gT$, en plus de sa vitesse $c$ vers l'avant.

Or une onde avance toujours perpendiculairement à son front. Si le front penche d'un angle $\theta$, la vitesse penche du même angle. Les deux triangles sont **semblables**, et leurs côtés sont proportionnels&nbsp;:

<p>$$\frac{c\,\Delta T}{h}=\frac{gT}{c}\qquad\text{donc}\qquad\frac{\Delta T}{T}=\frac{gh}{c^2}$$</p>

La durée $T$ a disparu&nbsp;: le retard s'accumule toujours au même rythme. Et c'est exactement le résultat que donnera la fusée, un peu plus bas, avec un tout autre raisonnement. Ici la lumière traverse à l'horizontale, là-bas elle descend.

</details>

### Parce que le plancher vient à la rencontre des éclairs

On peut se demander si ce n'est pas un simple tour de passe-passe. La fusée d'Einstein montre que non. Dans une fusée qui accélère, on est plaqué au sol, et rien ne distingue cette poussée [du poids](../jumeaux/#de-l-acceleration-a-la-gravite). Ce qui arrive entre son plafond et son plancher doit donc arriver aussi entre un grenier et une cave.

Au plafond, une lampe lance un éclair par seconde. Pendant qu'un éclair descend, la fusée prend de la vitesse. Le plancher fonce à sa rencontre, un peu plus vite que la lampe ne le faisait au départ de l'éclair.

<div class="dyn-fig">
<div class="fig-titre">Un éclair par seconde, vraiment&nbsp;?</div>
<div class="ep-fusee"></div>
<p class="dyn-cap">Chaque trait doré relie le départ d'un éclair à son arrivée. Aucun ne se perd, mais ils arrivent plus serrés au plancher. Ramenez l'accélération à zéro&nbsp;: les traits deviennent parallèles.</p>
</div>

Est-ce une illusion, comme la sirène qui monte dans les aigus quand l'ambulance approche&nbsp;? Non, car ici la lampe **ne se rapproche pas**&nbsp;: pour les passagers, le plafond reste toujours à la même distance. Les éclairs ne peuvent ni s'accumuler en route, ni se perdre. Si le plafond en a lancé cent et que le plancher les a tous reçus, c'est cent éclairs des deux côtés. Mais cent secondes ont passé en haut, et moins de cent en bas. **Les deux montres ne battent pas au même rythme.**

<details class="encadre calcul">
<summary class="encadre-titre">De combien&nbsp;? Trois lignes de calcul</summary>

Entre un plafond et un plancher distants de $h$, la lumière met environ $h/c$. Pendant ce temps, le plancher gagne la vitesse $gh/c$. Les éclairs se resserrent donc dans la proportion

<p>$$\frac{\Delta T}{T}\approx\frac{v}{c}=\frac{gh}{c^2}$$</p>

C'est bien ce que donnaient les deux triangles d'Epstein. Pour dix mètres, c'est $10^{-15}$, soit une seconde en trente millions d'années. Cela se mesure&nbsp;: Pound et Rebka l'ont fait dès 1960, avec des rayons gamma, dans une tour de 22,5 mètres à Harvard. Des horloges atomiques ont ensuite vu l'écart entre deux étagères séparées de 33 centimètres.

</details>

Le bas traîne, voilà le fait. Reste à le dessiner.

### Pourquoi un cône&nbsp;: deux fourmis font la course

Enroulons le diagramme, avec le temps qui tourne et l'espace le long de l'axe. On obtient un cylindre. Un objet immobile en fait le tour, sans fin, et chaque tour le vieillit d'autant.

Plaçons deux jumeaux immobiles, l'un au grenier, l'autre à la cave. Epstein les remplace par deux **fourmis**. Comme tout avance dans l'espace-temps à la même vitesse, elles marchent exactement au même pas. Sur un cylindre, elles restent côte à côte et vieillissent ensemble.

Or on veut que celle de la cave vieillisse moins vite. Impossible de la ralentir&nbsp;: tout le monde a la même vitesse. Il ne reste qu'une solution, **allonger sa piste**. Le bas du cylindre s'évase, et c'est un **cône**. Un stade d'athlétisme fait pareil&nbsp;: à vitesse égale, le coureur du couloir extérieur prend du retard dans le virage.

<div class="dyn-fig">
<div class="fig-titre">Même pas, pas le même âge</div>
<div class="ep-fourmis"></div>
<p class="dyn-cap">Un tour vaut un an. À droite, les deux pistes sont déroulées&nbsp;: les fourmis sont toujours au même niveau, car elles ont marché autant, mais les années de la cave sont plus longues à parcourir. Mettez le curseur sur «&nbsp;aucun&nbsp;» pour retrouver le cylindre, et tournez-le à votre guise.</p>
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

### C'est le sol qui monte

Regardez encore le dessin déroulé. Qui va tout droit&nbsp;? La pomme. Qui suit une courbe&nbsp;? La branche, et le sol. Si l'on prend ce dessin au mot, la pomme n'accélère pas du tout. **C'est le sol qui accélère vers le haut**, et qui vient la cueillir.

<div class="dyn-fig">
<div class="fig-titre">Qui accélère&nbsp;?</div>
<div class="ep-sol"></div>
<p class="dyn-cap">Deux dessins de la même chute. À notre habitude, on redresse le sol, et c'est la pomme qui se courbe. Déroulez le cône&nbsp;: la pomme se redresse, et c'est le sol qui se courbe.</p>
</div>

Epstein le résume ainsi&nbsp;: «&nbsp;les choses ne tombent pas, c'est le plancher qui monte&nbsp;». Ce n'est pas qu'une façon de parler, car un instrument tranche entre les deux dessins. L'accéléromètre d'un téléphone posé sur la table indique 9,8 m/s² **vers le haut**. Lâchez le téléphone&nbsp;: pendant la chute, il indique zéro. Du coup, il n'y a plus de mystère à ce que le marteau et la plume tombent ensemble. Ils ne font rien, ni l'un ni l'autre, et c'est le même sol qui les rejoint.

Une objection vient aussitôt&nbsp;: si le sol monte à Paris et en Nouvelle-Zélande, la Terre devrait gonfler. Dans un espace-temps plat, oui. Sur le cône, non. Rappelez-vous la voiture qui braque sans cesse vers le haut et **garde pourtant la même hauteur**. Accélérer sans jamais aller nulle part, voilà ce que la courbure permet, et ce que chacun de nous fait en ce moment sur sa chaise. La même objection, dessinée [aux deux antipodes à la fois](../../relatge/equivalence/#le-sol-qui-monte).

<h2 id="vers-la-relativite-generale" class="rel-num">Vers la relativité générale</h2>

Epstein ne s'arrête pas à la pomme. Les trois derniers chapitres de son livre poussent la même image jusqu'aux trous noirs. Il suffit de changer la forme de la surface, et d'y tracer des lignes droites. Les pages de [relativité générale](../../relatge/) reprennent ces idées une à une, en commençant par le [principe d'équivalence](../../relatge/equivalence/).

### Un puits à travers la Terre

Creusons un puits qui traverse la Terre par son centre. À quoi ressemble la surface d'espace-temps le long de ce puits&nbsp;? Très loin, le temps passe normalement, et c'est un cylindre. Près du sol, la pesanteur est forte, et la surface s'évase. Au centre, on ne pèse plus rien, car la Terre tire de tous les côtés à la fois. La surface cesse donc de s'évaser. C'est là qu'elle est la plus large, et que **le temps est le plus lent**. À l'intérieur de la Terre, on obtient un morceau de sphère.

<div class="dyn-fig">
<div class="fig-titre">Des billes dans le puits</div>
<div class="ep-puits"></div>
<p class="dyn-cap">En haut, la Terre et son puits. En bas, la surface d'espace-temps, avec le temps qui tourne. La bille bleue reste au centre, les deux autres partent en même temps. Augmentez l'élan de la bille rouge jusqu'à la faire sortir, puis s'échapper.</p>
</div>

Sur une sphère, aller tout droit, c'est suivre un **grand cercle**. Une bille lancée depuis le centre s'en écarte, puis y revient, sans que rien ne la rappelle. Tous les grands cercles ont la même longueur, donc toutes les billes reviennent en même temps, au bout de 42 minutes si la Terre est homogène. C'est la régularité du pendule, lue sur un globe.

Le même dessin réserve une surprise. La bille bleue n'a pas bougé, la rouge a voyagé, et elles se retrouvent aux antipodes de la sphère. Elles ont donc fait le même demi-tour, **et elles ont le même âge**. Avec la gravité, le jumeau voyageur ne rentre pas toujours plus jeune.

<div class="encadre pieges">
<div class="encadre-titre">Ce n'est pas la pesanteur qui ralentit le temps</div>

Au centre de la Terre, la pesanteur est nulle, et pourtant le temps y est plus lent qu'au sol. Ce qui compte n'est pas la force que l'on ressent, mais la **profondeur** où l'on se trouve. La pesanteur, elle, se lit sur la *pente* de la surface. Depuis la formation de la Terre, son centre a pris ainsi environ deux ans et demi de retard sur sa surface.

</div>

### L'espace aussi se courbe

Jusqu'ici, seul le temps était en cause. Pendant plusieurs années, Einstein n'a pas vu plus loin. Mais une masse déforme aussi l'espace, et cela n'a rien à voir avec le temps. Faites le tour du Soleil avec un mètre ruban, puis mesurez le diamètre en passant par le centre&nbsp;: **le diamètre est trop long** pour ce tour. Pour la Terre, l'excès est de 3 millimètres.

Un cercle au diamètre trop long, cela se fabrique avec du papier. On découpe une part dans un disque, on recolle les bords, et l'on obtient un chapeau pointu. Epstein le pose sur une feuille, met le Soleil au sommet, et fait passer un rayon de lumière.

<div class="dyn-fig">
<div class="fig-titre">Le chapeau du Soleil</div>
<div class="ep-bosse"></div>
<p class="dyn-cap">À plat, le rayon traverse le papier en ligne droite. Ouvrez la bosse, puis recollez ses bords&nbsp;: le rayon ressort dans une autre direction. En pointillé, le trajet sans le Soleil. L'effet est énormément exagéré.</p>
</div>

Cette déviation s'ajoute à celle de la lumière qui tombe, dont nous sommes partis. Pour un rayon qui frôle le Soleil, le temps ralenti donne 0,87 seconde d'arc, la bosse de l'espace en donne autant, et le total est de 1,75. Ce **facteur deux** a départagé Newton et Einstein pendant [l'éclipse de 1919](../../relatge/tests/#la-lumiere-devie-deux-fois-plus).

Pourquoi la pomme ne sent-elle pas cette bosse&nbsp;? Parce qu'elle ne bouge presque pas dans l'espace. Il faut parcourir une bosse pour s'apercevoir qu'elle existe. La pomme voyage dans le temps, et seul le temps la fait tomber. La lumière voyage dans l'espace, et subit les deux.

<div class="encadre pieges">
<div class="encadre-titre">Le piège du trampoline</div>

On montre souvent la gravité comme une toile tendue où une boule creuse un trou, et où les billes roulent vers le fond. Epstein demande d'oublier cette image. D'abord, elle explique la gravité... par la gravité, car c'est elle qui fait rouler les billes vers le bas. Ensuite, elle oublie le temps, qui est la cause principale. Enfin, la bosse n'a ni haut ni bas&nbsp;: tracez le rayon sur la face intérieure du cône, il sera dévié du même côté. Seules comptent les distances mesurées **dans** la surface.

</div>

### L'ellipse qui ne se referme pas

Ce que la bosse fait à la lumière, elle le fait aussi aux planètes. Dessinez une ellipse sur le papier plat, retirez une part, recollez&nbsp;: l'ellipse ne se referme plus.

<div class="dyn-fig">
<div class="fig-titre">L'orbite de Mercure</div>
<div class="ep-mercure"></div>
<p class="dyn-cap">Les ronds violets marquent le point de l'orbite le plus éloigné du Soleil. À chaque tour, il se décale un peu, dans le sens du mouvement. Le tour en cours est tracé en foncé.</p>
</div>

Mercure est la planète la plus proche du Soleil, et la plus concernée. Une fois retirée l'influence des autres planètes, il lui restait une avance inexpliquée de 43 secondes d'arc par siècle. On avait même cherché une planète cachée pour en rendre compte, et on l'avait baptisée Vulcain. La relativité générale retrouve ce nombre. Le chapeau de papier n'en explique toutefois qu'une partie, et le reste vient du temps. Le compte exact est sur la page des [trois tests](../../relatge/tests/#l-ellipse-qui-tourne).

### Le bord du temps

Ajoutons encore de la masse. Le temps ralentit de plus en plus, et la surface s'évase de plus en plus. Jusqu'où&nbsp;? À la limite, sa largeur devient **infinie**&nbsp;: il faudrait marcher sans fin pour vieillir d'une seconde. Le temps s'est arrêté, la lumière aussi. C'est l'horizon d'un **trou noir**. Lâchons-y un voyageur, et regardons sa montre et la nôtre.

<div class="dyn-fig">
<div class="fig-titre">Tomber sans fin, en un rien de temps</div>
<div class="ep-horizon"></div>
<p class="dyn-cap">Sur la surface, la longueur du chemin est notre temps, et l'angle dont il tourne est le sien. Le dessin n'en montre que le début. Sur le graphique, la même chute, lue à chacune des deux montres.</p>
</div>

Vous vous souvenez des deux règles du jeu&nbsp;: la longueur du chemin est *notre* durée, et l'angle dont il tourne est *son* âge. Ici, le chemin est infiniment long, mais il ne fait qu'un nombre fini de tours. Pour nous, le voyageur n'en finit pas de tomber. Pour lui, l'horizon arrive **en un temps fini**, et il le traverse. La surface d'Epstein, elle, s'arrête au bord. Elle ne dit rien de ce qu'il trouve derrière. Pour passer, il faut une autre image, celle de [la rivière](../../relatge/trous-noirs/#la-riviere).

On comprend au passage pourquoi une chute, même interminable, ne dépasse jamais la vitesse de la lumière. Tomber n'ajoute pas de vitesse, cela **change sa direction**. Le voyageur avançait tout entier dans le temps, le voilà qui avance de plus en plus dans l'espace. Au mieux, il n'avance plus que là.

Quand Epstein écrivait, il prévenait que l'existence des trous noirs restait une question ouverte. Elle ne l'est plus guère. On a enregistré en 2015 les [ondes gravitationnelles](../../relatge/ondes/) de deux trous noirs qui fusionnent, et publié en 2019 l'image de l'ombre de celui de la galaxie M87.

Son livre finit en jeu de couture. Les bords déchirés, on peut les coudre entre eux, et l'on obtient un «&nbsp;trou de ver&nbsp;» ou un [pont vers un autre univers](../../relatge/derriere-horizon/#un-pont-qui-se-referme). On peut aussi refermer l'espace sur lui-même, comme un beignet ou un ballon. Rien n'y oblige, prévient-il&nbsp;: pour courber l'Univers, il faut de la masse, et c'est au ciel de répondre.

<h2 id="la-ou-le-dessin-casse" class="rel-num">Là où le dessin casse</h2>

Tant d'intuitions pour si peu d'encre&nbsp;: où est le piège&nbsp;? Pour le trouver, il suffit d'**essayer de s'en servir**. Prenons des exercices de première semaine, ceux qu'un diagramme de Minkowski règle en traçant une droite, et posons-les à Epstein.

### Un point n'est pas un évènement

Sur une carte de Minkowski, un point est un évènement, un endroit et un instant. Si deux lignes s'y croisent, il y a rencontre. Chez Epstein, la hauteur est l'âge de *chacun*. Deux lignes peuvent se croiser sans que personne ne se rencontre, et une vraie rencontre se dessine en **deux points**.

<div class="dyn-fig">
<div class="fig-titre">Se croiser sans se rencontrer</div>
<div class="ep-croisement"></div>
<p class="dyn-cap">Avancez étape par étape. Chez Epstein, Bob franchit d'abord le point de croisement, seul&nbsp;; Alice n'arrive devant lui qu'ensuite.</p>
</div>

C'était déjà vrai des retrouvailles des jumeaux, plus haut&nbsp;: un seul point à gauche, deux points distants de 2 ans à droite.

Tous les ennuis qui suivent viennent de là.

### Premier problème&nbsp;: quand Alice reçoit-elle le message&nbsp;?

Alice quitte la Terre à 0,6 c. Deux ans plus tard, la Terre lui envoie un message radio. Qu'indique la montre d'Alice quand elle le reçoit&nbsp;?

Chez Minkowski, on trace une droite à 45° et on regarde où elle coupe la ligne d'Alice. Chez Epstein, la lumière ne vieillit pas, donc le message est une ligne horizontale. Elle aussi coupe la ligne d'Alice. **C'est la mauvaise réponse.**

<div class="dyn-fig">
<div class="fig-titre">Le message et la voyageuse</div>
<div class="ep-message"></div>
<p class="dyn-cap">Avancez étape par étape. La croix rouge marque la réponse qu'on lirait sur le dessin d'Epstein, les ronds verts la vraie.</p>
</div>

Le dessin contient pourtant la solution, mais bien cachée. Tous les chemins ont la même longueur, à condition de compter depuis le même départ&nbsp;: 2 ans d'attente sur Terre, puis le trajet du message, doivent égaler la flèche d'Alice. Il faut donc chercher la distance $x$ telle que $2+x=x/0{,}6$. On trouve $x=3$, une flèche de longueur 5, et 4 ans à la montre d'Alice. Mais c'est l'équation qui a travaillé. **Le dessin, lui, montrait du doigt le mauvais endroit.**

Compliquons à peine&nbsp;: Alice répond aussitôt, et l'on demande quand la Terre reçoit sa réponse. Chez Minkowski, une seconde droite à 45° donne 8 ans. Chez Epstein, la réponse repart à l'horizontale depuis la hauteur 4 et touche l'axe de la Terre à la hauteur 4. La Terre, à cet instant, est à la hauteur 8.

### Deuxième problème&nbsp;: où placer un éclair&nbsp;?

Deux éclairs frappent les deux bouts d'un quai. Sont-ils simultanés pour les voyageurs d'un train&nbsp;? C'est l'exercice le plus célèbre de la relativité. Chez Minkowski, on place deux points, on trace la ligne de présent du train, et l'on regarde.

Chez Epstein, on est bloqué avant d'avoir commencé. La hauteur est un âge, et un éclair n'a pas d'âge. Il faut demander à quelqu'un qui se trouvait là. Mais à qui&nbsp;?

<div class="dyn-fig">
<div class="fig-titre">Un éclair, et tous ses témoins</div>
<div class="ep-temoins"></div>
<p class="dyn-cap">Tous les témoins ont mis leur montre à zéro à notre instant 0, et tous assistent à l'éclair, sur place. Chez Minkowski, il occupe un point. Chez Epstein, il peut être n'importe où sur une verticale.</p>
</div>

Plus haut, la fusée penchée nous montrait pourtant très bien des montres décalées. C'est qu'elle les transportait&nbsp;: chaque point du dessin appartenait à un voyageur. Un éclair n'appartient à personne.

La causalité disparaît du même coup. Pour savoir si un évènement a pu en provoquer un autre, on regarde chez Minkowski s'il est dans son cône de lumière. Ici, il n'y a ni cône de lumière, ni avant, ni ailleurs. Toute la discussion [«&nbsp;Qui peut causer quoi&nbsp;? »](../geometrie/#ce-que-protege-la-limite) est impossible.

### Troisième problème&nbsp;: à quelle vitesse se fuient-elles&nbsp;?

Deux fusées partent en sens contraires, chacune à 0,6 c. Quelle est la vitesse de l'une vue de l'autre&nbsp;? Nous avions tourné la page pour passer d'Alice à Bob. Faisons pareil&nbsp;: mettons une fusée à la verticale, et lisons l'inclinaison de l'autre. Le dessin répond 0,96 c. La bonne réponse est 0,88 c.

<div class="dyn-fig">
<div class="fig-titre">Un observateur de trop</div>
<div class="ep-trois"></div>
<p class="dyn-cap">Poussez les deux vitesses au-delà de 0,71 c&nbsp;: l'angle dépasse 90° et le dessin prédit une absurdité. La composition des vitesses, elle, tient toujours.</p>
</div>

La page est donc toujours celle de **quelqu'un**. Chaque flèche dit correctement ce que cet observateur pense d'un voyageur. Mais les flèches de deux voyageurs ne se comparent pas entre elles.

<div class="encadre pieges">
<div class="encadre-titre">La raison de fond</div>

Une coordonnée doit avoir une valeur en chaque évènement, quel que soit le chemin qui y mène. Le temps propre n'en est pas une&nbsp;: il se mesure **le long d'une ligne d'univers**.

<p>$$\tau=\frac1c\int\sqrt{g_{\mu\nu}\,\mathrm dx^\mu\,\mathrm dx^\nu}$$</p>

La signature est ici ${(+,-,-,-)}$. Dire que $\tau$ serait une coordonnée, c'est dire qu'il existerait une fonction $\tau(x)$ des coordonnées ${x^\mu=(ct,x,y,z)}$. Sa variation lors d'un petit pas serait alors

<p>$$\mathrm d\tau=f_\mu(x)\,\mathrm dx^\mu\qquad\text{avec}\qquad f_\mu=\frac{\partial\tau}{\partial x^\mu}$$</p>

Une expression $f\_\mu(x)\\,\mathrm dx^\mu$ qui est ainsi la variation d'une fonction s'appelle une **différentielle exacte**. Quand on l'additionne le long d'un chemin, on trouve la valeur de la fonction à l'arrivée, moins sa valeur au départ. Le chemin ne compte pas. C'est le cas de l'altitude en montagne&nbsp;: tous les sentiers entre deux refuges donnent le même dénivelé. Ce n'est pas le cas de la distance parcourue.

Le temps propre ressemble à la distance parcourue. **$\mathrm d\tau$ n'est pas une différentielle exacte**, et il échoue même avant ce critère, car il ne peut pas s'écrire $f\_\mu(x)\\,\mathrm dx^\mu$, quelles que soient les fonctions $f\_\mu$. Cette écriture est en effet **linéaire** en $\mathrm dx^\mu$. Faites un petit pas vers la droite, $(\mathrm dt,\mathrm dx)$, puis un petit pas de retour, $(\mathrm dt,-\mathrm dx)$. Les deux termes en $\mathrm dx$ s'annuleraient, et l'on aurait vieilli exactement autant que quelqu'un resté sur place. Or le vrai temps propre contient un carré et une racine, et le signe de $\mathrm dx$ n'y compte pas&nbsp;:

<p>$$\underbrace{2\sqrt{\mathrm dt^2-\mathrm dx^2/c^2}}_{\text{l'aller-retour}}\;<\;\underbrace{2\,\mathrm dt}_{\text{sur place}}$$</p>

C'est le paradoxe des jumeaux, réduit à deux pas. Même départ, même arrivée, deux âges&nbsp;: la notation $\mathrm d\tau$ est donc trompeuse, car aucune fonction $\tau(x)$ ne se cache derrière. L'âge dépend du chemin, et il ne peut pas servir d'axe commun à tout le monde.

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
4. Un temps qui ralentit vers le bas suffit à faire tomber les objets. Ou plutôt&nbsp;: la pomme va tout droit, et **c'est le sol qui accélère**.
5. Si le temps traîne à la cave, c'est que la lumière y traîne aussi, alors que chacun mesure la même vitesse *c*.
6. Une masse courbe aussi l'espace. La lumière y est sensible, la pomme non.
7. Mais un point du dessin n'est pas un évènement. Dès qu'un problème demande **où et quand** deux choses se rencontrent, il faut revenir à Minkowski.

<script src="/js/dynsys.js"></script>
<script src="/js/tqc/commun.js"></script>
<script src="/js/relat/outils.js"></script>
<script src="/js/relatge/outils.js"></script>
<script src="/js/relat/temps-propre.js"></script>
<script type="module" src="/js/relat/temps-propre3d.js"></script>
