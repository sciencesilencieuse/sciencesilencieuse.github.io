+++
title = "L'argument de l'Apocalypse"
date = 2026-12-31T12:00:00+01:00
weight = 6
csscommun = ["maths.css", "dyn.css", "tqc.css", "bayes.css"]
+++

# L'argument de l'Apocalypse

Peut-on annoncer la fin du monde avec une simple règle de trois&nbsp;? Des philosophes très sérieux le pensent. L'argument est court, il a l'air faux, et personne ne s'accorde sur l'endroit où il se trompe. Commençons par un cas où le même raisonnement marche très bien.

## Les chars allemands

Pendant la Seconde Guerre mondiale, les Alliés veulent savoir combien de chars l'Allemagne fabrique. Les espions en voient partout. Des statisticiens, eux, regardent les **numéros de série** des chars capturés.

<div class="dyn-fig">
<div class="fig-titre">Compter une armée sans la voir</div>
<div class="by-chars"></div>
<p class="dyn-cap">Chaque char est pris au hasard parmi ceux qui existent. Traits verts&nbsp;: les numéros relevés.</p>
</div>

Si vous capturez le numéro 60, l'usine en a produit au moins 60. Elle en a peut-être produit 10&nbsp;000, mais il serait alors étonnant de tomber sur un numéro si petit. **Un petit numéro plaide pour une petite série.**

La formule tient en une ligne&nbsp;: prenez le plus grand numéro, et ajoutez l'écart moyen entre deux numéros. Après la guerre, on a pu ouvrir les registres des usines.

<div class="tableau-large">

| Par mois | espions | statisticiens | registres |
|:--|:-:|:-:|:-:|
| juin 1940 | 1&nbsp;000 | 169 | 122 |
| juin 1941 | 1&nbsp;550 | 244 | 271 |
| août 1942 | 1&nbsp;550 | 327 | 342 |

</div>

## La maison numéro 7

Voici maintenant l'expérience de pensée du philosophe Nick Bostrom, à peine modifiée.

Un dieu bizarre bâtit une rue de cent maisons numérotées, puis lance une pièce. **Pile**, il crée dix habitants, aux numéros 1 à 10. **Face**, il en crée cent, un par maison. Vous prenez conscience dans l'une de ces maisons. On vous explique tout. Pile ou face&nbsp;? Une chance sur deux, sans doute.

Vous sortez, et vous regardez votre numéro. C'est le 7.

<div class="dyn-fig">
<div class="fig-titre">Dix mille univers</div>
<div class="by-maisons"></div>
<p class="dyn-cap">Créez quelques univers, puis dix mille. Comparez ensuite les deux façons de compter.</p>
</div>

Avec dix habitants, on a une chance sur dix d'être au numéro 7. Avec cent, une sur cent. Votre numéro est dix fois plus attendu dans le petit univers&nbsp;:

$$P(\text{pile}\mid 7) = \frac{\frac1{10}\times\frac12}{\frac1{10}\times\frac12 + \frac1{100}\times\frac12} = \frac{10}{11} \approx 91\\,\\%.$$

C'est le raisonnement des chars, mot pour mot. Mais le second bouton donne **une chance sur deux**. Gardez-le en tête.

## Et nous&nbsp;?

Depuis les débuts de notre espèce, il est né environ cent milliards d'humains. C'est le numéro de notre maison. Imaginons deux avenirs.

- **Fin proche.** L'humanité s'éteint d'ici quelques siècles. Elle aura compté en tout 200 milliards d'humains.
- **Galaxie.** Elle s'étend parmi les étoiles. Elle en comptera 200&nbsp;000 milliards.

Dans le premier cas, notre numéro est banal. Dans le second, nous serions parmi les tout premiers, dans le premier millième. Quelle coïncidence...

<div class="dyn-fig">
<div class="fig-titre">La fin du monde, chiffrée</div>
<div class="by-humanite"></div>
<p class="dyn-cap">Choisissez votre avis de départ. Même très optimiste, il ne résiste pas longtemps.</p>
</div>

On peut partir d'une confiance de 99&nbsp;% dans l'avenir. Après le calcul, il reste 91&nbsp;% pour l'apocalypse.

## Où est l'erreur&nbsp;?

Le calcul est juste. Bayes ne dit rien des hypothèses qu'on lui confie. Tout repose sur une phrase innocente&nbsp;: «&nbsp;je suis un humain **tiré au hasard** parmi tous ceux qui existeront&nbsp;». Bostrom l'appelle SSA, pour *self-sampling assumption*. Elle semble évidente dans d'autres cas. Si 90 personnes sur 100 vivent dans une maison bleue, et que vous n'avez pas vu la vôtre, vous pariez bien sur le bleu.

Mais on peut répondre autrement. Un univers de cent habitants m'offrait dix fois plus d'occasions d'exister. Le simple fait d'**être là** plaide donc pour l'univers peuplé, d'un facteur dix. Puis mon numéro plaide pour le petit univers, d'un facteur dix aussi. Les deux se compensent, et l'on n'a rien appris. C'est l'hypothèse SIA, pour *self-indication assumption*.

Sommes-nous sauvés&nbsp;? Pas tout à fait. Avec SIA, un philosophe dans son fauteuil peut «&nbsp;prouver&nbsp;» que l'Univers est immensément peuplé, sans regarder par la fenêtre. On échange une absurdité contre une autre.

C'est encore la question des [trois portes](../paradoxes/#la-question-à-se-poser)&nbsp;: comment l'information m'est-elle parvenue&nbsp;? Pour les chars, on connaît le tirage, car on les a capturés. Pour nous, **qui a tiré, et dans quelle urne&nbsp;?**

<div class="encadre anecdote">
<div class="encadre-titre">Le touriste et le mur de Berlin</div>

En 1969, l'astrophysicien Richard Gott visite le mur de Berlin, bâti huit ans plus tôt. Il se dit que sa visite n'a rien de spécial&nbsp;: elle tombe au hasard dans la vie du mur. Il y a donc une chance sur deux qu'elle tombe dans la moitié centrale. Dans ce cas, il reste au mur entre un tiers et trois fois son âge, soit entre 2 ans et 8 mois et 24 ans. Le mur tombe vingt ans plus tard, en 1989. Gott publie alors sa méthode dans *Nature*, et l'applique à l'humanité.

Le physicien Carlton Caves lui a répondu avec 24 chiens. Il a fait enregistrer devant notaire l'âge des chiens de ses collègues, puis a proposé un pari sur les six qui avaient plus de dix ans. La règle de Gott donne à chacun une chance sur deux de doubler son âge. Mille dollars que non, pour chaque chien&nbsp;! Gott a décliné. Quand on sait ce qu'est un chien, il faut s'en servir&nbsp;: c'est cela, un a priori.

</div>

<img class="by-photo" src="/bayes/maison9.jpg" alt="Un personnage en costume de clown devant la maison numéro 9 d'une longue rue">

Avec des raisonnements du même genre, Bostrom défend aussi l'idée que nous vivons peut-être dans une simulation. À vous de fixer l'a priori.

## Sources

> Ruggles, R. et Brodie, H. «&nbsp;An empirical approach to economic intelligence in World War II&nbsp;», *Journal of the American Statistical Association* 42, 72-91 (1947).<br>
 Bostrom, N. *Anthropic Bias: Observation Selection Effects in Science and Philosophy*, Routledge (2002).<br>
 Gott, J. R. «&nbsp;Implications of the Copernican principle for our future prospects&nbsp;», *Nature* 363, 315-319 (1993).<br>
 Caves, C. M. «&nbsp;[Predicting future duration from present age: a critical assessment](https://arxiv.org/abs/astro-ph/0001414)&nbsp;», *Contemporary Physics* 41, 143-153 (2000).

{{< script "js/dynsys.js" >}}
{{< script "js/tqc/commun.js" >}}
{{< script "js/bayes/outils.js" >}}
{{< script "js/bayes/apocalypse.js" >}}
