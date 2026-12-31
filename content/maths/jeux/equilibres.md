+++
title = "Équilibres et dilemmes"
date = 2026-12-31T10:00:00+01:00
weight = 2
csscommun = ["maths.css", "dyn.css", "tqc.css", "jeux.css"]
+++

# Équilibres et dilemmes

Fermer une rue pour fluidifier la circulation. Couper une ficelle pour faire monter un poids. Être raisonnable, tous ensemble, et tout perdre. Dès que les intérêts des joueurs ne sont plus exactement opposés, la logique produit des situations absurdes. Cette page en fait le tour.

## Suivre les flèches

Deux joueurs choisissent en même temps. Chaque case du tableau donne deux gains, celui de Bleu puis celui de Rouge. Traçons une flèche chaque fois qu'un joueur, **seul**, aurait envie de changer d'avis&nbsp;: Bleu monte ou descend, Rouge va à gauche ou à droite.

<div class="dyn-fig">
<div class="fig-titre">Où la bille s'arrête-t-elle&nbsp;?</div>
<div class="je-fleches"></div>
<p class="dyn-cap">Cliquez sur une case pour y poser la bille. Une case verte est un équilibre&nbsp;: aucune flèche n'en part.</p>
</div>

<div class="bloc bloc-def">
<div class="bloc-titre">Équilibre de Nash</div>

Un **équilibre de Nash** est un choix de stratégies où aucun joueur ne gagne à changer d'avis **seul**.

</div>

Le mot «&nbsp;équilibre&nbsp;» ne veut pas dire «&nbsp;bonne solution&nbsp;». Une bille s'arrête au fond d'un trou, pas au plus bel endroit du paysage. Le dilemme du prisonnier le montre cruellement.

## Le dilemme du prisonnier

Coopérer rapporte $3$ à chacun. Mais si l'autre coopère, le trahir rapporte $5$. Et s'il trahit, mieux vaut trahir aussi&nbsp;: $1$ au lieu de $0$. Trahir est donc meilleur **dans tous les cas**. Chacun raisonne parfaitement, et tous deux finissent avec $1$.

Il n'y a ici ni bêtise, ni malentendu, ni méchanceté. C'est ce qui rend ce jeu si important&nbsp;: la surpêche, la course aux armements, le dopage dans le sport ou les réunions où tout le monde finit par crier ont la même structure.

<div class="encadre anecdote">
<div class="encadre-titre">Les cobayes n'avaient pas lu la théorie</div>

En janvier 1950, Merrill Flood et Melvin Dresher, de la RAND Corporation, veulent mettre à l'épreuve la toute nouvelle idée de Nash. Ils font jouer cent fois de suite deux de leurs collègues, un économiste et un mathématicien, qui notent leurs pensées au fil des coups. La théorie prévoit la trahison perpétuelle. Les deux hommes coopèrent ensemble dans soixante manches sur cent, en pestant l'un contre l'autre. Nash répond que l'expérience est mal posée&nbsp;: cent manches de suite ne sont pas cent jeux, mais un seul, bien plus long. Il a raison, et c'est [une autre histoire](../cooperation/). L'habillage avec les deux prisonniers vient ensuite, d'Albert Tucker, qui devait parler à des psychologues.

</div>

<div class="encadre anecdote">
<div class="encadre-titre">«&nbsp;Je vais tout voler&nbsp;»</div>

*Golden Balls* est un jeu télévisé britannique qui se termine par un dilemme. Chacun choisit en secret «&nbsp;partager&nbsp;» ou «&nbsp;voler&nbsp;». Deux partages, et on divise la cagnotte. Un seul vol, et le voleur prend tout. Deux vols, et personne n'a rien.

D'habitude, chacun jure qu'il partagera, et personne n'y croit. Un jour, avec 13&nbsp;600 livres en jeu, Nick annonce à Ibrahim&nbsp;: «&nbsp;Je vais voler. Choisissez de partager, et je vous donnerai la moitié après l'émission.&nbsp;» Ibrahim s'étrangle, discute, supplie. Mais face à un voleur déclaré, voler ne rapporte plus rien du tout. Il choisit donc de partager. On ouvre les boules&nbsp;: Nick a choisi de partager, lui aussi. En promettant le pire, il avait rendu la confiance inutile.

</div>

## Un raccourci qui ralentit tout le monde

Des voitures vont d'une ville à une autre. Deux routes sont possibles. Chacune comporte un tronçon large, toujours parcouru en $45$ minutes, et un tronçon étroit, où la durée grandit avec le trafic&nbsp;: une minute pour cent voitures. Avec $4000$ voitures, elles se répartissent en deux moitiés, et chacun met $20 + 45 = 65$ minutes.

La mairie construit alors un raccourci magnifique, parcouru en un instant.

<div class="dyn-fig">
<div class="fig-titre">Le paradoxe de Braess</div>
<div class="je-braess"></div>
<p class="dyn-cap">Ouvrez le raccourci et regardez les conducteurs changer de route un par un. En bas, la zone rouge marque les trafics pour lesquels il ralentit tout le monde.</p>
</div>

Chaque conducteur qui prend le raccourci gagne du temps. Mais il passe alors par **les deux** tronçons étroits, et y ralentit tous les autres. Quand tout le monde s'y met, le trajet dure $80$ minutes. Et personne ne peut plus revenir en arrière seul&nbsp;: les anciennes routes prendraient désormais $85$ minutes.

Remarquez la forme du graphique. Avec peu de voitures, le raccourci est utile. Avec énormément de voitures, plus personne ne l'emprunte. C'est entre les deux qu'il fait du mal.

<div class="encadre anecdote">
<div class="encadre-titre">Fermer des rues</div>

Dietrich Braess décrit son paradoxe en 1968. Peu après, à Stuttgart, de grands travaux au centre-ville aggravent les embouteillages, qui ne cèdent que lorsqu'on referme une portion de route neuve. En 1990, New York ferme la 42<sup>e</sup> rue pour le Jour de la Terre&nbsp;; on annonce le chaos, et la circulation s'améliore. Au début des années 2000, Séoul démolit une autoroute urbaine pour rendre une rivière aux promeneurs, et l'on roule mieux autour. Ces récits sont des observations, pas des expériences contrôlées&nbsp;: bien d'autres choses changent en même temps. Le théorème, lui, est certain.

</div>

La même absurdité se fabrique avec deux ressorts et un peu de ficelle, sans aucun conducteur égoïste.

<div class="dyn-fig">
<div class="fig-titre">Couper pour faire monter</div>
<div class="je-ressort"></div>
<p class="dyn-cap">Que va faire le poids si l'on coupe la ficelle rouge&nbsp;? Décidez-vous avant d'appuyer.</p>
</div>

La ficelle rouge est le raccourci. Elle oblige les deux ressorts à se suivre, et chacun porte tout le poids. Une fois coupée, ils travaillent côte à côte. Joel Cohen et Paul Horowitz ont publié ce montage en 1991.

<div class="bloc bloc-prop">
<div class="bloc-titre">Prix de l'anarchie</div>

C'est le rapport entre la durée moyenne quand chacun choisit pour soi et la durée moyenne si un chef d'orchestre répartissait tout le monde au mieux. Quand la durée de chaque tronçon grandit en ligne droite avec le trafic, il ne dépasse jamais $\frac{4}{3}$, quel que soit le réseau (Roughgarden et Tardos, 2002).

</div>

L'égoïsme coûte donc au pire un tiers de temps en plus. C'est beaucoup, ou étonnamment peu, selon l'humeur.

## Des glaciers sur la plage

Une plage, des baigneurs partout, deux marchands de glaces au même prix. Chacun va au plus proche. Bien répartis, au quart et aux trois quarts, les marchands servent tout le monde avec le moins de marche possible. Mais laissons-les déplacer leur parasol.

<div class="dyn-fig">
<div class="fig-titre">La course au centre</div>
<div class="je-plage"></div>
<p class="dyn-cap">La bande du bas montre qui va chez qui. À deux, tout finit au milieu. À quatre, on forme deux paires. À trois, il n'y a pas de repos.</p>
</div>

Celui de gauche se décale un peu vers la droite&nbsp;: il garde ses clients et en vole à l'autre. L'autre réplique. Ils finissent dos à dos au milieu de la plage. **Ils ne vendent pas une glace de plus, et les baigneurs marchent deux fois plus.**

Harold Hotelling a publié cette idée en 1929. Elle explique pourquoi les boulangeries concurrentes sont voisines, pourquoi les chaînes de télévision se ressemblent, et pourquoi deux grands partis courent tous deux après l'électeur du milieu.

## Deviner ce que les autres devinent

Mille personnes choisissent un nombre entre $0$ et $100$. Gagne celui qui est le plus près **des deux tiers de la moyenne**. Que répondez-vous&nbsp;?

<div class="dyn-fig">
<div class="fig-titre">Les deux tiers de la moyenne</div>
<div class="je-tiers"></div>
<p class="dyn-cap">Votre nombre est le point rose. Jouez une manche, puis plusieurs de suite&nbsp;: la foule apprend.</p>
</div>

Si chacun répond au hasard, la moyenne est $50$ et il faut dire $33$. Mais tout le monde peut se le dire&nbsp;: alors il faut $22$. Puis $15$, puis $10$... Au bout du raisonnement, il ne reste que $0$, seul équilibre. Et pourtant, **qui répond $0$ perd**&nbsp;: il a raison trop tôt. Le bon joueur n'est pas celui qui raisonne le plus loin, mais celui qui raisonne *un cran* de plus que les autres.

<div class="encadre anecdote">
<div class="encadre-titre">Le concours de beauté de Keynes</div>

En 1936, l'économiste John Maynard Keynes compare la Bourse à un concours de journal, où il faut désigner les plus jolis visages parmi cent photos. Le prix va à ceux dont le choix est le plus proche du choix moyen. Inutile donc de voter selon son goût, ni même selon ce que l'on croit être le goût des autres. Il faut deviner ce que les autres pensent que les autres penseront. Une bulle financière peut ainsi gonfler alors que tous savent que c'est une bulle.

En 2005, le journal danois *Politiken* a organisé le jeu des deux tiers&nbsp;: 19&nbsp;196 lecteurs ont joué, et la moyenne était de 33 environ. Il fallait donc répondre près de 22.

</div>

## Tomber d'accord sans se parler

Certains jeux ont plusieurs équilibres aussi bons les uns que les autres. Les mathématiques ne disent alors plus rien. Les humains, eux, s'en sortent très bien.

<div class="encadre anecdote">
<div class="encadre-titre">Rendez-vous à New York</div>

Vous devez retrouver quelqu'un demain à New York. Vous n'avez fixé ni l'heure, ni l'endroit, et vous ne pouvez pas le joindre. Où allez-vous&nbsp;? Dans les années 1950, Thomas Schelling pose la question à ses étudiants. La réponse la plus fréquente est midi, au bureau de renseignements de la gare de Grand Central. Rien dans les gains ne distingue ce point. Il se remarque, voilà tout, et chacun sait que l'autre le remarquera. On l'appelle un **point focal**. Une bonne part de la culture sert à en fabriquer&nbsp;: conduire à droite, se serrer la main, parler la même langue. [La dernière page](../culture/) y revient.

</div>

<div class="encadre anecdote">
<div class="encadre-titre">Le billet d'un dollar à plus d'un dollar</div>

Martin Shubik propose en 1971 un jeu de soirée redoutable. On met aux enchères un billet d'un dollar, avec une règle de plus&nbsp;: le deuxième paie aussi sa mise, sans rien recevoir. Les offres montent gaiement. Puis quelqu'un dit 99 cents. Celui qui avait offert 98 a le choix entre perdre 98 cents et offrir un dollar pour finir à zéro. Il offre un dollar. L'autre propose alors 1,01 dollar pour ne perdre qu'un cent, et plus rien ne les arrête. À chaque instant, continuer est raisonnable. C'est le portrait de bien des guerres, des procès et des grands chantiers.

</div>

## À retenir

1. Un équilibre de Nash est une situation dont personne ne veut sortir seul. Ce n'est pas forcément une bonne situation.
2. Dans le dilemme du prisonnier, deux raisonnements sans faute mènent au pire pour les deux.
3. Ajouter une possibilité peut nuire à tout le monde&nbsp;: c'est le paradoxe de Braess.
4. Être rationnel ne suffit pas&nbsp;: il faut savoir à quel point les autres le sont.

<div class="tqc-nav"><a href="../attaque/">← Attaque et défense</a><a class="tqc-som" href="../">Théorie des jeux</a><a href="../cooperation/">Naissance de la coopération →</a></div>

## Sources

> Braess, D. «&nbsp;Über ein Paradoxon aus der Verkehrsplanung&nbsp;», *Unternehmensforschung* 12, 258-268 (1968).<br>
 Cohen, J. E. et Horowitz, P. «&nbsp;Paradoxical behaviour of mechanical and electrical networks&nbsp;», *Nature* 352, 699-701 (1991).<br>
 Hotelling, H. «&nbsp;Stability in competition&nbsp;», *The Economic Journal* 39, 41-57 (1929).<br>
 Schelling, T. *The Strategy of Conflict*, Harvard University Press (1960).<br>
 Poundstone, W. *Prisoner's Dilemma*, Doubleday (1992), pour l'histoire de Flood et Dresher.

{{< script "js/dynsys.js" >}}
{{< script "js/tqc/commun.js" >}}
{{< script "js/jeux/outils.js" >}}
{{< script "js/jeux/equilibres.js" >}}
