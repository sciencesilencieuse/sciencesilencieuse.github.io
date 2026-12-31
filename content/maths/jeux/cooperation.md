+++
title = "Naissance de la coopération"
date = 2026-12-31T11:00:00+01:00
weight = 3
csscommun = ["maths.css", "dyn.css", "tqc.css", "jeux.css"]
+++

# Naissance de la coopération

[Le dilemme du prisonnier](../equilibres/#le-dilemme-du-prisonnier) semble sans appel&nbsp;: la trahison gagne toujours. Pourtant, des chauves-souris se nourrissent entre elles, des soldats ennemis s'épargnent, et vous laissez des pourboires. Il doit manquer quelque chose au raisonnement. Il manque quatre choses&nbsp;: l'avenir, le pardon, les voisins et la punition.

On garde les mêmes gains&nbsp;: $3$ chacun si les deux coopèrent, $1$ chacun si les deux trahissent, $5$ pour le traître et $0$ pour sa victime.

## L'avenir

Jouons plusieurs tours contre le même adversaire. Après chaque tour, on se revoit avec une certaine probabilité. En face, il y a **donnant-donnant**&nbsp;: il coopère d'abord, puis il répète ce que vous venez de faire.

<div class="dyn-fig">
<div class="fig-titre">L'ombre du futur</div>
<div class="je-ombre"></div>
<p class="dyn-cap">Trois façons de jouer contre donnant-donnant, et ce qu'elles rapportent. Le point le plus gros est le meilleur choix. En bas, une partie tirée au sort&nbsp;: une case par rencontre.</p>
</div>

Si l'on ne se revoit presque jamais, trahir paie. Au-delà de deux chances sur trois de se revoir, le meilleur calcul d'un parfait égoïste est de **coopérer sans arrêt**. Personne n'est devenu gentil. L'avenir pèse simplement plus lourd que le présent.

C'est pourquoi l'on est mieux servi au café de son quartier qu'au restaurant d'une gare. Et c'est pourquoi la fin d'une relation est toujours dangereuse&nbsp;: au dernier tour, il n'y a plus d'avenir.

<div class="encadre anecdote">
<div class="encadre-titre">Vivre et laisser vivre</div>

Entre 1914 et 1918, sur les portions calmes du front, les mêmes unités restent face à face pendant des mois. Sans jamais se parler, elles cessent de se tuer. On ne tire pas aux heures de repas. L'artillerie bombarde chaque jour le même endroit, à la même heure, pour que l'ennemi sache où ne pas être. De temps en temps, un tireur d'élite troue une cible bien visible, pour rappeler qu'il pourrait faire autrement. C'est donnant-donnant, réinventé dans la boue. Les états-majors s'en inquiètent, et finissent par briser ces trêves en imposant des raids et en déplaçant les troupes&nbsp;: autrement dit, en supprimant l'avenir commun. Le sociologue Tony Ashworth a retrouvé ces arrangements dans les lettres et les journaux des soldats.

</div>

<div class="encadre anecdote">
<div class="encadre-titre">Des vampires bien élevés</div>

Un vampire qui rentre deux ou trois nuits de suite sans avoir trouvé de sang meurt de faim. Souvent, une compagne de gîte lui régurgite une partie de son repas. Gerald Wilkinson l'observe en 1984. En 2013, avec Gerald Carter, il mesure ce qui décide du don dans une colonie captive&nbsp;: **avoir reçu de l'autre par le passé compte 8,5 fois plus que d'être de sa famille.**

</div>

En 1980, Robert Axelrod a organisé un tournoi entre programmes pour savoir quelle stratégie réussit le mieux dans la durée. Donnant-donnant, le plus court de tous, l'a emporté. **Il ne bat pourtant jamais personne**&nbsp;: au mieux, il fait match nul. Ce tournoi se rejoue, avec neuf stratégies, sur [la page d'algorithmique](/info/algorithmique/explorer/#jouer-longtemps-le-dilemme-du-prisonnier-répété).

## Le pardon

Donnant-donnant a un défaut grave&nbsp;: il ne supporte pas les malentendus. Mettons deux joueurs identiques face à face, et ajoutons un peu de bruit. De temps en temps, une main tremble, un message se perd, et un coup est inversé.

<div class="dyn-fig">
<div class="fig-titre">Une vendetta née d'un malentendu</div>
<div class="je-bruit"></div>
<p class="dyn-cap">Un joueur par ligne. Vert&nbsp;: il coopère. Rouge&nbsp;: il trahit. Un point blanc marque une erreur. Comparez les quatre caractères.</p>
</div>

Une seule erreur, et deux donnant-donnant se vengent à tour de rôle, sans fin. Avec 1&nbsp;% d'erreurs ou 10&nbsp;%, peu importe&nbsp;: la moyenne tombe de $3$ à $2{,}25$ environ. Le rancunier fait pire encore.

Le remède est de pardonner, mais **au hasard**. Le généreux oublie une trahison sur trois. Assez pour éteindre les querelles, pas assez pour qu'il soit rentable de l'exploiter. Et si le pardon était régulier, un profiteur saurait quand en abuser. On retrouve [l'arme du hasard](../attaque/#le-hasard-est-une-arme).

«&nbsp;Gagne, reste&nbsp;» suit une règle encore plus simple&nbsp;: si le dernier tour a bien rapporté, recommencer&nbsp;; sinon, changer. Deux joueurs de ce type réparent une erreur en deux tours.

<div class="encadre">
<div class="encadre-titre">Un maître chanteur découvert en 2012</div>

On croyait tout savoir du dilemme répété. En 2012, l'informaticien William Press et le physicien Freeman Dyson, alors âgé de 88 ans, trouvent des stratégies qui permettent à un joueur de **fixer à lui seul** un rapport entre les deux scores. Le maître chanteur s'arrange pour que son surplus soit, par exemple, le triple du vôtre. Vous pouvez refuser, mais vous y perdrez aussi, et le mieux pour vous est de céder. Cette stratégie a pourtant un point faible&nbsp;: face à ses semblables, elle ne gagne rien. Dans une population qui évolue, les maîtres chanteurs sont remplacés par les généreux.

</div>

## Les voisins

Retirons maintenant toute intelligence. Pas de mémoire, pas de calcul, pas de vengeance. Des joueurs sont posés sur un damier&nbsp;: les uns coopèrent toujours, les autres trahissent toujours. Chacun joue avec ses huit voisins, puis imite celui qui a le mieux réussi autour de lui.

<div class="dyn-fig">
<div class="fig-titre">Un tapis persan né d'un seul traître</div>
<div class="je-voisins"></div>
<p class="dyn-cap">Bleu&nbsp;: coopère. Rouge&nbsp;: trahit. Vert et jaune&nbsp;: vient de changer, vers la coopération ou vers la trahison.</p>
</div>

Si tout le monde rencontrait tout le monde, la trahison emporterait tout. Sur le damier, elle n'y arrive pas. Les coopérateurs forment des îlots où ils se profitent les uns aux autres. Les traîtres, eux, finissent entourés de traîtres, et n'ont plus personne à voler. **Il suffit d'avoir des voisins pour que la coopération survive.**

Avec un gain de trahison entre $1{,}8$ et $2$, le motif change sans fin, et la part de coopérateurs oscille autour de 30&nbsp;%. Partez du hasard, ou d'un seul traître&nbsp;: vous arrivez presque au même nombre. Martin Nowak et Robert May ont publié ces images en 1992.

## La punition

Dernier jeu, à plusieurs. Quatre personnes reçoivent 20 jetons chacune. Chacune met ce qu'elle veut dans un pot commun. On multiplie le pot par $1{,}6$, puis on le partage en quatre parts égales, **quelle que soit la mise de chacun**. Si tous donnent tout, chacun repart avec 32 jetons. Mais un jeton donné ne vous en rend que $0{,}4$. Mieux vaut laisser donner les autres.

<div class="dyn-fig">
<div class="fig-titre">Le pot commun</div>
<div class="je-pot"></div>
<p class="dyn-cap">Regardez d'abord le pot se vider. Puis autorisez la punition&nbsp;: chacun peut payer un peu pour infliger une amende à un profiteur.</p>
</div>

Cette simulation imite, en simplifiant, une expérience célèbre d'Ernst Fehr et Simon Gächter, publiée en 2000. Au début, les gens donnent environ la moitié. Puis ils voient des profiteurs, se découragent, et la mise s'effondre. Ce ne sont pas des égoïstes&nbsp;: ce sont des **coopérateurs vexés**.

Quand la punition est permise, tout s'inverse. Même entre inconnus qui ne se reverront jamais, la mise moyenne remonte à 58&nbsp;% des jetons, et la menace finit par suffire. Or punir coûte cher et ne rapporte rien à celui qui punit. Un calculateur égoïste ne punirait jamais, et tout le monde le saurait. **C'est parce que nous sommes capables de colère, contre notre intérêt, que la coopération tient.**

D'où vient cette colère&nbsp;? Il faut quitter les joueurs qui réfléchissent, et passer à l'évolution.

## À retenir

1. Quand on se reverra probablement, coopérer devient un calcul égoïste.
2. Dans un monde où l'on se trompe parfois, il faut pardonner un peu, et de façon imprévisible.
3. Des coopérateurs groupés résistent à des traîtres isolés, sans aucune intelligence.
4. À plusieurs, la coopération s'use, sauf si certains acceptent de payer pour punir.

<div class="tqc-nav"><a href="../equilibres/">← Équilibres et dilemmes</a><a class="tqc-som" href="../">Théorie des jeux</a><a href="../evolution/">Des jeux sans joueurs →</a></div>

## Sources

> Axelrod, R. *The Evolution of Cooperation*, Basic Books (1984), traduit sous le titre *Comment réussir dans un monde d'égoïstes*.<br>
 Ashworth, T. *Trench Warfare 1914-1918: The Live and Let Live System*, Macmillan (1980).<br>
 Carter, G. et Wilkinson, G. «&nbsp;Food sharing in vampire bats&nbsp;», *Proceedings of the Royal Society B* 280 (2013).<br>
 Nowak, M. et May, R. «&nbsp;Evolutionary games and spatial chaos&nbsp;», *Nature* 359, 826-829 (1992).<br>
 Press, W. et Dyson, F. «&nbsp;Iterated Prisoner's Dilemma contains strategies that dominate any evolutionary opponent&nbsp;», *PNAS* 109, 10409-10413 (2012).<br>
 Fehr, E. et Gächter, S. «&nbsp;Cooperation and punishment in public goods experiments&nbsp;», *American Economic Review* 90, 980-994 (2000).

{{< script "js/dynsys.js" >}}
{{< script "js/tqc/commun.js" >}}
{{< script "js/jeux/outils.js" >}}
{{< script "js/jeux/cooperation.js" >}}
