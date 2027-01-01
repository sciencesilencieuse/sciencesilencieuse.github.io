+++
title = "Deux enfants, trois portes"
date = 2026-12-31T12:00:00+01:00
weight = 3
csscommun = ["maths.css", "dyn.css", "tqc.css", "bayes.css"]
+++

# Deux enfants, trois portes

Deux énigmes célèbres, une seule leçon&nbsp;: ce que l'on apprend compte, mais **la façon dont on l'apprend** compte autant.

## Le paradoxe des deux enfants

Un couple a deux enfants. On vous dit que l'un des deux, au moins, est une fille. Quelle est la probabilité que les deux soient des filles&nbsp;?

Un autre couple a deux enfants. En passant devant chez eux, vous apercevez une fille au jardin. Quelle est la probabilité que les deux soient des filles&nbsp;?

Répondez aux deux questions avant de continuer.

<div class="dyn-fig">
<div class="fig-titre">Quatre-vingt-seize familles</div>
<div class="by-enfants"></div>
<p class="dyn-cap">F&nbsp;: fille. G&nbsp;: garçon. Le carré vert marque l'enfant qui joue au jardin. Les familles encadrées de prune ont deux filles.</p>
</div>

**Au moins une fille.** Il y a quatre familles possibles, aussi fréquentes&nbsp;: FF, FG, GF et GG. L'information n'élimine que GG. Il en reste trois, et la réponse est **1/3**.

**Une fille au jardin.** Une famille FF montre toujours une fille. Une famille mixte n'en montre une qu'une fois sur deux. La moitié des familles mixtes disparaît donc, et la réponse est **1/2**.

Dans le second cas, un enfant a été **tiré au sort**, et c'est ce tirage qui change tout. L'autre enfant est alors un enfant ordinaire, fille une fois sur deux.

<details class="exercice">
<summary class="exercice-titre">Avec la formule</summary>

$H$&nbsp;: les deux enfants sont des filles. ${P(H) = 1/4}$.

*Au moins une fille.* Si $H$ est vraie, l'information est certaine&nbsp;: ${P(I\mid H) = 1}$. Trois familles sur quatre la vérifient&nbsp;: ${P(I) = 3/4}$. Donc
$$P(H\mid I) = \frac{1\times 1/4}{3/4} = \frac13.$$

*Une fille au jardin.* On a encore ${P(I\mid H) = 1}$. Mais l'enfant aperçu est quelconque&nbsp;: ${P(I) = 1/2}$. Donc
$$P(H\mid I) = \frac{1\times 1/4}{1/2} = \frac12.$$

*Avec les cotes.* Au départ, 1 contre 3. Dans le premier cas, l'indice est vrai 2 fois sur 3 quand $H$ est fausse, et le facteur vaut $3/2$&nbsp;: on arrive à 1 contre 2. Dans le second, il n'est vrai qu'une fois sur 3, et le facteur vaut 3&nbsp;: on arrive à 1 contre 1.

</details>

Voici le premier cas en Python. Saurez-vous le modifier pour obtenir le second&nbsp;?

{{< runpython lang="python" mode="toggle" default="code" height="360" width="800" >}}
from random import randint

aumoinsunefille = 0
deuxfilles = 0
n = 100000

for i in range(n):
    enfant1 = randint(0, 1)   # 1 : fille, 0 : garçon
    enfant2 = randint(0, 1)
    if enfant1 == 1 or enfant2 == 1:   # « or » n'exclut pas deux filles
        aumoinsunefille = aumoinsunefille + 1
        if enfant1 == enfant2:
            deuxfilles = deuxfilles + 1

P = deuxfilles / aumoinsunefille * 100
print("Probabilité que les deux enfants soient des filles :")
print(f"{P:.1f} %")
{{< /runpython >}}

<details class="exercice">
<summary class="exercice-titre">La fille au jardin</summary>

{{< runpython lang="python" mode="toggle" default="code" height="360" width="800" >}}
from random import randint

vufillejardin = 0
deuxfilles = 0
n = 100000
enfants = [None, None]

for i in range(n):
    enfants[0] = randint(0, 1)
    enfants[1] = randint(0, 1)
    if enfants[randint(0, 1)] == 1:   # l'enfant aperçu est tiré au sort
        vufillejardin += 1
        if enfants[0] == enfants[1]:
            deuxfilles += 1

P = deuxfilles / vufillejardin * 100
print("Probabilité que les deux enfants soient des filles :")
print(f"{P:.1f} %")
{{< /runpython >}}

</details>

## Problème de Monty Hall

Dans un jeu télévisé américain, vous êtes devant trois portes. Derrière l'une, une voiture. Derrière les deux autres, des chèvres. Vous choisissez une porte. Le présentateur, Monty Hall, sait où est la voiture. Il ouvre **une autre porte, avec une chèvre**, et vous propose de changer. Que faites-vous&nbsp;?

<div class="dyn-fig">
<div class="fig-titre">Garder ou changer&nbsp;?</div>
<div class="by-monty"></div>
<p class="dyn-cap">Jouez quelques parties, puis mille d'un coup. Essayez aussi avec dix portes, puis avec un Monty qui ouvre au hasard.</p>
</div>

En changeant, vous ne perdez que si votre premier choix était la voiture. Cela arrive une fois sur trois. Donc **changer gagne deux fois sur trois**.

Avec dix portes, l'intuition vient toute seule. Vous en choisissez une. Monty en ouvre huit, et évite soigneusement la sixième. Que cache la sixième, à votre avis&nbsp;?

Reste l'essentiel. Si Monty ouvre au hasard et tombe sur une chèvre, vous voyez **exactement la même scène**, et pourtant changer ne sert plus à rien&nbsp;! Un Monty qui sait trahit son secret en évitant une porte. Un Monty qui tombe juste par chance ne trahit rien.

<details class="exercice">
<summary class="exercice-titre">Avec un tableau</summary>

Vous avez choisi la porte 1, et Monty ouvre la porte 2.

<div class="tableau-large">

| La voiture est... | porte 1 | porte 2 | porte 3 |
|:--|:-:|:-:|:-:|
| *a priori* | 1/3 | 1/3 | 1/3 |
| Monty ouvre la 2 | 1 fois sur 2 | jamais | toujours |
| on multiplie | 1/6 | 0 | 1/3 |
| *a posteriori* | **1/3** | **0** | **2/3** |

</div>

La dernière ligne est la précédente, divisée par sa somme, 1/2. Si Monty ouvre au hasard, la deuxième ligne devient&nbsp;: 1 fois sur 2, jamais (il montrerait la voiture), 1 fois sur 2. Les portes 1 et 3 sont alors à égalité.

</details>

{{< youtube-plus id="J94PPS0qkAw" ratio="16x9" width="640" start="318" rounded=true >}}

<img class="by-photo etroite" src="/chevre.png" alt="Une chèvre, peut-être celle de la porte 2">

<div class="encadre anecdote">
<div class="encadre-titre">Dix mille lettres, un mathématicien et des pigeons</div>

En 1990, Marilyn vos Savant donne la bonne réponse dans un magazine américain. Elle reçoit environ dix mille lettres. Neuf sur dix lui expliquent qu'elle se trompe, parfois sur papier à en-tête d'une université. Même Paul Erdős, l'un des plus grands spécialistes des probabilités, n'y a pas cru avant d'avoir vu une simulation.

En 2010, deux chercheurs ont fait jouer des pigeons, avec du grain à la place de la voiture. Le premier jour, ils changent de porte 36&nbsp;% du temps. Un mois plus tard, 96&nbsp;%. Les étudiants soumis au même entraînement font moins bien. Les pigeons, eux, n'ont pas de théorie à défendre&nbsp;: ils comptent.

</div>

## La question à se poser

Dans les deux énigmes, on se trompe pour la même raison. On regarde ce qui est vrai («&nbsp;une fille&nbsp;», «&nbsp;une chèvre&nbsp;»), et l'on oublie de se demander&nbsp;: **aurais-je pu apprendre autre chose&nbsp;?** Le facteur de Bayes ne compare pas des faits. Il compare des façons de les recevoir.

La question sert tous les jours. On vous montre un client ravi&nbsp;: aurait-on montré un client déçu&nbsp;? Une étude trouve un effet&nbsp;: l'aurait-on publiée sans effet&nbsp;? Un ami vous raconte un rêve prémonitoire&nbsp;: vous aurait-il raconté les mille autres&nbsp;?

Le [paradoxe des corbeaux de Hempel](../../../../logique/paradoxes/hempel/) repose sur la même idée. Attraper un corbeau et constater qu'il est noir n'apprend pas la même chose qu'attraper un objet noir et constater que c'est un corbeau.

## Sources

> vos Savant, M. «&nbsp;Ask Marilyn&nbsp;», *Parade Magazine* (9 septembre 1990).<br>
 Herbranson, W. T. et Schroeder, J. «&nbsp;Are birds smarter than mathematicians? Pigeons perform optimally on a version of the Monty Hall Dilemma&nbsp;», *Journal of Comparative Psychology* 124, 1-13 (2010).<br>
 L'avis de Randall Munroe&nbsp;: [xkcd.com/1282](https://xkcd.com/1282/).

{{< script "js/dynsys.js" >}}
{{< script "js/tqc/commun.js" >}}
{{< script "js/bayes/outils.js" >}}
{{< script "js/bayes/paradoxes.js" >}}
