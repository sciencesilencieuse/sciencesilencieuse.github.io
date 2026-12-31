+++
title = "Des jeux sans joueurs"
date = 2026-12-31T12:00:00+01:00
weight = 4
csscommun = ["maths.css", "dyn.css", "tqc.css", "jeux.css"]
+++

# Des jeux sans joueurs

La théorie des jeux suppose des joueurs parfaitement rationnels. Les humains la déçoivent souvent. Les lézards, les figuiers et les bactéries, eux, la suivent à la lettre.

C'est moins étrange qu'il n'y paraît. Un animal ne calcule rien&nbsp;: il est né avec sa stratégie. Celles qui rapportent laissent plus de descendants, les autres disparaissent. **La sélection naturelle remplace le raisonnement**, et le gain se compte en petits. Richard Dawkins a fait connaître cette idée en 1976 dans *Le Gène égoïste*. Son titre est une image&nbsp;: un gène ne veut rien. Mais ceux qui sont encore là aujourd'hui sont ceux dont les effets les ont aidés à se copier, *comme si* ils l'avaient voulu.

## Faucons et colombes

Pourquoi les cerfs qui se battent ne se tuent-ils presque jamais&nbsp;? On répondait autrefois&nbsp;: pour le bien de l'espèce. John Maynard Smith et George Price ont trouvé mieux en 1973.

Deux animaux veulent le même butin, qui vaut $50$. Le **faucon** se bat jusqu'au bout&nbsp;; s'il perd, il est blessé, ce qui coûte $100$. La **colombe** parade, et s'enfuit si l'autre attaque. Deux colombes se menacent longtemps, et y perdent $10$ chacune.

<div class="dyn-fig">
<div class="fig-titre">Un ciel partagé</div>
<div class="je-faucons"></div>
<p class="dyn-cap">À droite, le gain moyen de chaque type selon la part de faucons. L'équilibre est au croisement des deux droites. La ligne grise est le gain moyen de tous.</p>
</div>

Dans un monde de colombes, un faucon est roi&nbsp;: il prend tout sans se battre, et ses descendants se multiplient. Mais dans un monde de faucons, chacun finit blessé, et une colombe qui s'enfuit s'en sort mieux. **Chaque type réussit quand il est rare.** La population se fixe à 7 faucons pour 5 colombes.

Regardez maintenant le gain moyen. À l'équilibre, il vaut $6{,}25$. Dans un monde de colombes, il serait de $15$. Tout le monde vivrait mieux sans faucons, faucons compris. Mais ce paradis est à la merci du premier tricheur. L'évolution ne cherche pas le bien de l'espèce&nbsp;: elle va là où plus personne ne peut faire mieux seul.

<div class="bloc bloc-def">
<div class="bloc-titre">Stratégie évolutivement stable</div>

Une stratégie est **évolutivement stable** si, une fois adoptée par toute la population, aucune stratégie rare ne peut s'y répandre. C'est un équilibre de Nash qui résiste en plus aux envahisseurs.

</div>

Un équilibre à 7 contre 5 peut se lire de deux façons&nbsp;: 7 individus sur 12 sont toujours faucons, ou bien chacun joue le faucon 7 fois sur 12, au hasard. C'est la [stratégie mixte](../attaque/#quand-il-ny-a-pas-de-point-col-les-stratégies-mixtes) de von Neumann, trouvée sans aucun mathématicien.

<div class="encadre anecdote">
<div class="encadre-titre">George Price, qui prit son équation au sérieux</div>

Chimiste, journaliste, puis employé d'IBM, George Price débarque à Londres en 1967 et se met à la biologie, seul, en bibliothèque. Il en tire une équation si générale et si simple qu'il n'arrive pas à croire qu'elle soit neuve. Elle décrit toute évolution, et montre à quelles conditions l'altruisme peut naître du calcul des gènes. Cette idée le bouleverse. Il se convertit, et décide de prouver qu'on peut donner sans calcul&nbsp;: il offre son argent, puis son logement, à des sans-abri. Il finit à la rue, et met fin à ses jours en janvier 1975. À son enterrement, parmi quelques sans-abri, il y a deux des plus grands biologistes du siècle&nbsp;: John Maynard Smith et William Hamilton.

</div>

## Autant de mâles que de femelles

Un seul mâle peut féconder de nombreuses femelles. Une espèce raisonnable en ferait donc très peu. Or presque partout, il naît autant de mâles que de femelles, même chez les éléphants de mer. Dawkins cite une étude où 4&nbsp;% des mâles avaient obtenu 88&nbsp;% des accouplements observés. Les autres mâles mangent, et ne servent à rien. Quel gâchis&nbsp;!

<div class="dyn-fig">
<div class="fig-titre">Le sexe rare vaut de l'or</div>
<div class="je-sexe"></div>
<p class="dyn-cap">Carrés bleus&nbsp;: mâles. Ronds orange&nbsp;: femelles. Un gène, transmis avec de petites variations, règle la part de fils dans chaque portée.</p>
</div>

L'explication, due à Ronald Fisher, tient en une phrase&nbsp;: **chaque petit a exactement un père et une mère.** Les mâles, pris tous ensemble, ont donc autant de petits que les femelles prises toutes ensemble. S'ils sont dix fois moins nombreux, chacun en a dix fois plus. Avoir un fils devient une excellente affaire, et les parents de fils se répandent, jusqu'à ce que l'avantage disparaisse. À égalité.

Essayez «&nbsp;Un mâle sur dix prend tout&nbsp;». Rien ne change&nbsp;! Un fils est alors un billet de loterie&nbsp;: il perd souvent, mais il gagne gros. En moyenne, il vaut toujours une fille.

<div class="encadre">
<div class="encadre-titre">L'exception des figuiers</div>

William Hamilton a cherché où le raisonnement de Fisher échoue. Dans une figue, une guêpe minuscule pond, puis meurt. Ses fils n'ont pas d'ailes&nbsp;: ils s'accouplent sur place, avec leurs sœurs. Les frères ne se disputent alors qu'entre eux, et quelques-uns suffisent. Le calcul donne, pour $n$ mères dans la même figue, une part de mâles de
$$\frac{n-1}{2n}.$$
Avec une seule mère, presque aucun fils. Avec beaucoup de mères, on retrouve la moitié. Les guêpes suivent la tendance&nbsp;: elles font plus de fils quand elles sont plus nombreuses à pondre.

</div>

## Pierre, feuille, lézard

Dans les collines de Californie vit un petit lézard dont les mâles ont la gorge de trois couleurs.

- Les **orange** sont costauds et tiennent de grands territoires avec plusieurs femelles. Ils écrasent les bleus.
- Les **bleus** gardent une seule femelle, de très près. Aucun jaune ne peut les tromper.
- Les **jaunes** ressemblent à des femelles, et se glissent chez les orange, trop occupés pour s'en apercevoir.

L'orange bat le bleu, qui bat le jaune, qui bat l'orange. Barry Sinervo et Curtis Lively ont vu les trois couleurs dominer tour à tour, au fil des années.

<div class="dyn-fig">
<div class="fig-titre">Une ronde sans vainqueur</div>
<div class="je-lezards"></div>
<p class="dyn-cap">Chaque case affronte une autre case au hasard, et le vainqueur prend la place. Comparez les deux réglages.</p>
</div>

Quand chacun n'affronte que ses voisins, les couleurs se poursuivent en vagues, et toutes survivent. Quand tout le monde est mélangé, les cycles s'amplifient, et deux couleurs disparaissent en quelques dizaines de générations. **La diversité tient à la distance.**

<div class="encadre anecdote">
<div class="encadre-titre">Des bactéries en boîte</div>

En 2002, l'équipe de Benjamin Kerr l'a vérifié avec trois souches de bactéries. La première fabrique un poison, la deuxième y est sensible mais grandit vite, la troisième y résiste sans en fabriquer. Encore pierre-feuille-ciseaux. Étalées sur une boîte de Petri, les trois souches cohabitent. Dans un flacon que l'on agite, une seule reste.

</div>

## La famille

Une abeille pique, et meurt. Une marmotte crie pour alerter les autres, et se fait repérer. Comment un gène qui nuit à son porteur peut-il se répandre&nbsp;? En aidant **ses propres copies**, logées dans d'autres corps.

<div class="bloc bloc-theo">
<div class="bloc-titre">Règle de Hamilton</div>

Un gène d'entraide se répand quand
$$r\\,b > c,$$
où $c$ est le coût pour celui qui aide, $b$ le bénéfice pour celui qui est aidé, et $r$ leur parenté, c'est-à-dire la part de gènes reçus en commun&nbsp;: $1$ pour un vrai jumeau, $\frac12$ pour un frère, $\frac18$ pour un cousin.

</div>

<div class="dyn-fig">
<div class="fig-titre">Jusqu'où aider&nbsp;?</div>
<div class="je-parente"></div>
<p class="dyn-cap">En vert, les porteurs du gène d'entraide. Choisissez qui l'on aide, puis cherchez le bénéfice à partir duquel le gène se répand.</p>
</div>

Bien avant Hamilton, le biologiste J.&nbsp;B.&nbsp;S. Haldane aurait résumé l'affaire dans un pub&nbsp;: il donnerait sa vie pour sauver deux frères, ou huit cousins.

L'animal, là non plus, ne calcule pas. Il suit une règle grossière, comme «&nbsp;nourris ce qui crie dans ton nid&nbsp;». Le coucou l'a bien compris.

<div class="encadre anecdote">
<div class="encadre-titre">La barbe verte</div>

Dawkins imagine un gène qui ferait trois choses à la fois&nbsp;: donner une barbe verte, faire reconnaître les barbes vertes, et pousser à les aider. Il se répandrait sans aucune parenté&nbsp;! C'était une pure fantaisie. En 1998, Laurent Keller et Kenneth Ross découvrent une barbe verte bien réelle chez des fourmis de feu, en version sinistre&nbsp;: les ouvrières porteuses d'un certain gène reconnaissent à l'odeur les reines qui ne l'ont pas, et les tuent.

</div>

## Gaspiller pour être cru

Une gazelle voit un lion. Au lieu de fuir, elle bondit sur place, très haut. C'est absurde, sauf si le message est&nbsp;: «&nbsp;regarde ce que je peux me permettre, poursuis plutôt une autre.&nbsp;» Amotz Zahavi propose en 1975 que les signaux honnêtes **doivent** coûter cher. La queue du paon est crédible parce qu'elle est ruineuse&nbsp;: un paon malade ne pourrait pas la porter.

Dawkins, comme beaucoup, n'y croyait pas du tout dans la première édition de son livre. Alan Grafen a mis l'idée en équations en 1990, et la deuxième édition lui a donné raison. C'est un cousin de l'art du bluff&nbsp;: un signal que tout le monde peut imiter ne vaut rien.

<div class="encadre anecdote">
<div class="encadre-titre">La vie ou le dîner</div>

Pourquoi le lapin court-il plus vite que le renard&nbsp;? Parce que le lapin court pour sa vie, et le renard seulement pour son dîner. Un renard qui perd la course peut encore avoir des petits. Un lapin qui la perd n'en aura plus. La sélection est donc plus sévère d'un côté que de l'autre. Dawkins et John Krebs, qui racontent cela en 1979, reprennent une fable d'Ésope. C'est un jeu d'attaque et de défense où l'enjeu n'est pas le même pour les deux.

</div>

## Et nous&nbsp;?

Le dernier chapitre du *Gène égoïste* propose une idée en passant. D'autres choses que les gènes se copient, varient et rivalisent&nbsp;: des airs de musique, des recettes, des croyances. Dawkins invente un mot pour elles&nbsp;: le **mème**. Le mot a eu le succès que l'on sait. L'idée, elle, a été reprise autrement, avec des équations et des expériences, et elle mène [à la dernière page](../culture/).

## À retenir

1. Il n'y a pas besoin de joueurs intelligents&nbsp;: la sélection trouve les équilibres toute seule.
2. L'évolution ne vise pas le bien de l'espèce. À l'équilibre, tout le monde peut être perdant.
3. Être rare est souvent un avantage. C'est ce qui maintient les deux sexes à égalité et les trois lézards en vie.
4. Un gène peut se répandre en sacrifiant son porteur, s'il aide assez de ses copies.

<div class="tqc-nav"><a href="../cooperation/">← Naissance de la coopération</a><a class="tqc-som" href="../">Théorie des jeux</a><a href="../culture/">La culture entre en jeu →</a></div>

## Sources

> Dawkins, R. *Le Gène égoïste*, Odile Jacob, d'après la deuxième édition anglaise (1989). Les nombres des faucons et des colombes en viennent.<br>
 Maynard Smith, J. et Price, G. «&nbsp;The logic of animal conflict&nbsp;», *Nature* 246, 15-18 (1973).<br>
 Hamilton, W. «&nbsp;Extraordinary sex ratios&nbsp;», *Science* 156, 477-488 (1967).<br>
 Sinervo, B. et Lively, C. «&nbsp;The rock-paper-scissors game and the evolution of alternative male strategies&nbsp;», *Nature* 380, 240-243 (1996).<br>
 Kerr, B. et coll. «&nbsp;Local dispersal promotes biodiversity in a real-life game of rock-paper-scissors&nbsp;», *Nature* 418, 171-174 (2002).<br>
 Harman, O. *The Price of Altruism*, Norton (2010), la vie de George Price.

{{< script "js/dynsys.js" >}}
{{< script "js/tqc/commun.js" >}}
{{< script "js/jeux/outils.js" >}}
{{< script "js/jeux/evolution.js" >}}
