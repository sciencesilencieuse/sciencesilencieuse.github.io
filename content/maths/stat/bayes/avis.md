+++
title = "Changer d'avis"
date = 2026-12-31T12:00:00+01:00
weight = 1
csscommun = ["maths.css", "dyn.css", "tqc.css", "bayes.css"]
+++

# Changer d'avis

Un indice arrive. Faut-il changer d'avis, et surtout, **de combien**&nbsp;? Toute cette page tient dans cette question.

## Le poulet de Russell

Chaque matin, un seau s'approche. Chaque matin, il est plein de grain. Le poulet n'a jamais étudié les probabilités, mais il apprend vite&nbsp;: seau égale repas.

<div class="dyn-fig">
<div class="fig-titre">Un poulet de plus en plus confiant</div>
<div class="by-poulet"></div>
<p class="dyn-cap">Après n repas en n jours, une règle due à Laplace donne la probabilité (n + 1)/(n + 2) d'être nourri le lendemain.</p>
</div>

L'histoire est du philosophe Bertrand Russell. Elle oppose deux façons de raisonner.

- **Déduire**, c'est aller de la règle au cas. Tous les poulets de cette ferme finissent à la casserole, celui-ci est un poulet de cette ferme... La conclusion est certaine.
- **Induire**, c'est aller des cas à la règle. J'ai été nourri cent fois, donc on me nourrit toujours. La conclusion est un **pari**.

L'induction peut se tromper. Mais nous n'avons rien d'autre pour connaître le monde. Le médecin voit une fièvre et cherche la maladie. Le juge voit une empreinte et cherche le coupable. Le physicien voit tomber une pomme et cherche la loi. Tous remontent de l'effet à la cause.

<div class="encadre anecdote">
<div class="encadre-titre">Le Soleil se lèvera-t-il demain&nbsp;?</div>

Laplace a appliqué sa règle au lever du Soleil. En comptant cinq mille ans d'aurores, il trouve qu'il y a 1&nbsp;826&nbsp;214 à parier contre 1 que le Soleil se lèvera demain. On s'en est beaucoup moqué. On oublie souvent la phrase suivante&nbsp;: il précise que celui qui connaît la mécanique du ciel a bien plus de raisons d'y croire. Le poulet, lui, ne savait rien du fermier.

</div>

## Deviner une boîte sans l'ouvrir

Une induction n'est pas une preuve, mais elle n'est pas non plus un caprice. Certains paris sont meilleurs que d'autres, et cela se calcule. Voici une boîte fermée. On en tire une boule, on la regarde, on la remet, et on recommence.

<div class="dyn-fig">
<div class="fig-titre">Cinq contenus possibles, un seul vrai</div>
<div class="by-boite"></div>
<p class="dyn-cap">Chaque colonne est une hypothèse sur le contenu. Sa hauteur est sa plausibilité, d'après les boules déjà tirées.</p>
</div>

La recette est toujours la même. Chaque hypothèse **prédit** la boule suivante, plus ou moins bien. Quand la boule sort, celles qui l'avaient bien prédite grandissent, les autres rétrécissent. Une hypothèse qui jugeait la boule impossible tombe à zéro, et n'en revient jamais.

## Steve, bibliothécaire ou agriculteur&nbsp;?

<div class="by-carton">

Steve est timide et serviable, mais les gens ne l'intéressent guère. Il est doux, ordonné, et se passionne pour les détails.

</div>

Steve est américain. Est-il plutôt bibliothécaire ou agriculteur&nbsp;?

<img class="by-photo" src="/bayes/steve.jpg" alt="Un bibliothécaire les bras chargés de livres, un agriculteur devant son tracteur">

Les psychologues Daniel Kahneman et Amos Tversky ont posé la question à des salles entières. Presque tout le monde répond «&nbsp;bibliothécaire&nbsp;». Presque personne ne demande **combien il y a de bibliothécaires**. Or il y a, aux États-Unis, au moins vingt fois plus d'agriculteurs.

<div class="dyn-fig">
<div class="fig-titre">Où est Steve&nbsp;?</div>
<div class="by-steve"></div>
<p class="dyn-cap">Suivez les quatre boutons dans l'ordre. Les deux pourcentages sont des estimations&nbsp;: réglez-les à votre goût.</p>
</div>

Supposons que le portrait convienne à 40&nbsp;% des bibliothécaires et à 5&nbsp;% des agriculteurs. Il va huit fois mieux aux premiers&nbsp;! Pourtant, il reste 4 bibliothécaires et 10 agriculteurs. Steve cultive sans doute la terre.

Le portrait n'était pas inutile. Il a fait passer Steve de 5&nbsp;% à 29&nbsp;%. Mais il partait de loin. **Un indice ne donne pas une probabilité&nbsp;: il en déplace une.**

<div class="encadre anecdote">
<div class="encadre-titre">Les machines aussi</div>

En 2023, ChatGPT 3.5 répondait «&nbsp;bibliothécaire&nbsp;», avec quatre arguments tirés du portrait et pas un mot sur le nombre d'agriculteurs. Il avait appris à parler en nous lisant, et nos travers étaient compris dans le lot. Ses successeurs connaissent l'exercice.

</div>

## Le carré des possibles

Rangeons tous les cas possibles dans un carré. À gauche, ceux où l'hypothèse $H$ est vraie&nbsp;; à droite, ceux où elle est fausse. En couleur vive, les cas où l'indice $I$ se produit. Recevoir l'indice, c'est **jeter tout le reste**.

<div class="dyn-fig">
<div class="fig-titre">Apprendre, c'est jeter</div>
<div class="by-carre"></div>
<p class="dyn-cap">La largeur est l'avis de départ. Les hauteurs disent si l'indice était attendu, d'abord si H est vraie, puis si elle est fausse.</p>
</div>

Après l'indice, la probabilité de $H$ est la part de prune dans ce qui reste. Il suffit d'écrire les aires&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">Théorème de Bayes</div>

$$\textcolor{#970E53}{P(H\mid I)} = \frac{P(I\mid H)\times P(H)}{P(I)}$$

$P(H)$ est la probabilité **a priori**, celle d'avant l'indice. $P(H\mid I)$, «&nbsp;probabilité de $H$ sachant $I$&nbsp;», est la probabilité **a posteriori**.

</div>

Au dénominateur, $P(I)$ est l'aire vive totale, la somme des deux rectangles&nbsp;:

$$P(I) = P(I\mid H)\\,P(H) + P(I\mid \overline H)\\,P(\overline H).$$

Pour Steve&nbsp;:

$$\frac{0{,}40\times\frac1{21}}{0{,}40\times\frac1{21} + 0{,}05\times\frac{20}{21}} = \frac{0{,}4}{0{,}4 + 1} \approx 29\\,\\%.$$

<details class="encadre calcul">
<summary class="encadre-titre">Une preuve en une ligne, et une en dessins</summary>

L'aire prune vive se calcule de deux façons. C'est une part de la bande prune, ${P(I\mid H)\times P(H)}$. C'est aussi une part de l'aire vive, ${P(H\mid I)\times P(I)}$. Les deux sont égales&nbsp;: on divise par $P(I)$, et c'est fini.

<img class="by-photo etroite" src="/preuvebayes.png" alt="Preuve visuelle du théorème de Bayes : des rapports d'aires entre deux formes A et B">

</details>

<div class="encadre pieges">
<div class="encadre-titre">P(I | H) n'est pas P(H | I)</div>

Presque tous les poulets sont des animaux, mais peu d'animaux sont des poulets. Dit ainsi, c'est évident. Pourtant, «&nbsp;le portrait va bien aux bibliothécaires&nbsp;» se transforme sans bruit en «&nbsp;Steve est sans doute bibliothécaire&nbsp;». Cette confusion se paie cher à l'hôpital et au tribunal, comme on le verra dans [Diagnostiquer](../diagnostic/).

</div>

## Bayes et cote

Il existe une version encore plus simple, celle des parieurs. La **cote** compare les chances pour aux chances contre. Une probabilité de 50&nbsp;% est une cote de 1 contre 1. Une probabilité de 5&nbsp;% est une cote de 5 contre 95, soit 1 contre 19.

<div class="bloc bloc-prop">
<div class="bloc-titre">Bayes, version parieur</div>

$$\text{cote après} = \frac{P(I\mid H)}{P(I\mid \overline H)}\times \text{cote avant}$$

La fraction est le **facteur de Bayes**&nbsp;: combien de fois l'indice est plus attendu si $H$ est vraie que si elle est fausse.

</div>

Pour Steve, la cote était de 1 contre 20. Le portrait la multiplie par 8. Elle devient 8 contre 20, et ${8/(8 + 20) \approx 29\\,\\%}$. Pour arriver à une chance sur deux, il faudrait un portrait vingt fois plus adapté aux bibliothécaires. **Un indice doit d'abord rattraper le déséquilibre du départ.**

- Un facteur de 1 n'apprend rien. «&nbsp;Vous traversez parfois des moments de doute&nbsp;», dit l'horoscope&nbsp;: c'est vrai pour tous les signes.
- Un facteur inférieur à 1 fait baisser la croyance.
- Un facteur immense emporte presque tout. Entendre une sonate jouée sans faute suffit pour savoir que Zoé joue du piano.

## Un indice, puis un autre

L'a posteriori d'aujourd'hui est l'a priori de demain. Chaque nouvel indice multiplie la cote à son tour. Voici un dé, tiré d'un sac où la moitié des dés sont pipés et donnent 6 une fois sur deux.

<div class="dyn-fig">
<div class="fig-titre">Ce dé est-il pipé&nbsp;?</div>
<div class="by-de"></div>
<p class="dyn-cap">Avant d'appuyer sur «&nbsp;Révéler&nbsp;», décidez à partir de quelle probabilité vous oseriez accuser quelqu'un.</p>
</div>

La courbe hésite, se trompe parfois, puis se décide. Rien n'oblige à fixer d'avance le nombre de lancers&nbsp;: on s'arrête quand on en sait assez.

<div class="encadre pieges">
<div class="encadre-titre">Zéro et cent pour cent</div>

Une personne est sûre à 100&nbsp;% que la Terre est plate. Combien de preuves faudra-t-il pour la convaincre&nbsp;? Aucune quantité ne suffira. Dans le carré, la partie bleue a une largeur nulle, et multiplier zéro ne donne jamais que zéro. **Pour pouvoir apprendre, il faut garder un doute, même minuscule.**

Le statisticien Dennis Lindley appelait cela la règle de Cromwell. En 1650, avant une bataille, Oliver Cromwell suppliait l'Église d'Écosse d'envisager qu'elle puisse se tromper. Elle n'envisagea rien, et perdit la bataille.

</div>

## Le pasteur qui n'a rien publié

Thomas Bayes était un pasteur anglais, amateur de mathématiques. On ne sait presque rien de lui, et le portrait que l'on montre partout n'est sans doute pas le sien. Il meurt en 1761 sans avoir publié son théorème. Son ami Richard Price trouve le manuscrit dans ses papiers et le fait paraître en 1763. Dix ans plus tard, Laplace redécouvre l'idée seul, lui donne sa forme moderne, et s'en sert pour tout&nbsp;: les planètes, les naissances, les tribunaux.

La suite est dans [Le robot de Jaynes](../jaynes/)&nbsp;: et si cette formule n'était pas un théorème sur le hasard, mais la logique elle-même&nbsp;?

## Sources

> Kahneman, D. *Système 1, système 2. Les deux vitesses de la pensée*, Flammarion (2012).<br>
 Laplace, P.-S. *Essai philosophique sur les probabilités* (1814).<br>
 Russell, B. *Problèmes de philosophie* (1912), chapitre 6.<br>
 L'idée du carré vient des vidéos de 3Blue1Brown.

{{< script "js/dynsys.js" >}}
{{< script "js/tqc/commun.js" >}}
{{< script "js/bayes/outils.js" >}}
{{< script "js/bayes/avis.js" >}}
