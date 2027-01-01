+++
title = "TQC-8 : la fonction qui sait tout"
date = 2021-03-06T14:20:50+01:00
weight = 9
hidden = true
csscommun = ["maths.css", "dyn.css", "tqc.css"]
+++

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../tqc7/">‹ Partie 7</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../tqc9/">Partie 9 ›</a>
</nav>

# Chatouiller le vide

<p class="tqc-source">Partie 8 des notes de lecture de <i>Quantum Field Theory for the Gifted Amateur</i>, de Thomas Lancaster et Stephen Blundell.</p>

Comment connaître l'intérieur d'une boîte que l'on ne peut pas ouvrir&nbsp;? On la secoue, et l'on écoute. Ce chapitre fait de ce geste d'enfant une méthode universelle. On branche une petite perturbation sur un système, on regarde comment il répond, on débranche. Un seul objet mathématique, noté $Z$, suffit pour prédire toutes les réponses possibles.

L'idée vient de la physique statistique, l'étude des aimants et des gaz. Elle s'applique mot pour mot au vide quantique. Au passage, nous allons rembourser deux dettes de la [partie&nbsp;7](../tqc7/)&nbsp;: nous avions jeté les diagrammes du vide et les diagrammes en plusieurs morceaux, en promettant une justification.

Le chemin&nbsp;:

1. un **aimant**, pour apprendre le geste&nbsp;: brancher, dériver, débrancher&nbsp;;
2. la **réponse** d'un système raconte ses fluctuations spontanées&nbsp;;
3. le même geste appliqué au vide, la **fonctionnelle génératrice** $Z\[J\]$&nbsp;;
4. pourquoi les morceaux séparés **disparaissent** des calculs&nbsp;;
5. la force de Yukawa une troisième fois, avec deux clous plantés dans le vide.

## Détour par la physique statistique

### Une somme qui contient tout

Prenons un système à la température $T$. Il peut se trouver dans différents états $\alpha$, d'énergies $E\_\alpha$. [Boltzmann](../../../phistat/boltzmann/) nous dit avec quelle probabilité&nbsp;:

<p>$$p_\alpha = \frac{{\mathrm{e}}^{-\beta E_\alpha}}{Z},\qquad \beta = \frac{1}{k_BT}$$</p>

Un état d'énergie élevée est rare, et l'est d'autant plus qu'il fait froid. Le nombre $Z$ est là pour que la somme des probabilités soit égale à 1&nbsp;:

<div class="bloc bloc-def">
<div class="bloc-titre">Fonction de partition</div>

<p>$$Z = \sum_\alpha{\mathrm{e}}^{-\beta E_\alpha} = \mathrm{Tr}\;{\mathrm{e}}^{-\beta\hat{H}}$$</p>

</div>

Une simple constante de normalisation, dirait-on. Et pourtant, elle sait tout. Demandez-lui l'énergie moyenne&nbsp;: il suffit de dériver, $\langle E\rangle=-\partial\ln Z/\partial\beta$. Demandez-lui n'importe quoi d'autre, elle répondra, à condition de savoir poser la question.

### La manivelle&nbsp;: les sources

Prenons un aimant à une dimension&nbsp;: une rangée de sites, chacun portant un spin, vers le haut ou vers le bas. À chaque site $i$, on associe l'opérateur $\hat{\phi}\_i$ qui mesure le spin. C'est un champ, sur un espace en pointillés.

<div class="schema">
<div class="tqc-fig" style="max-width:520px"><img src="/modeleaimant.png" alt="Une rangée de spins numérotés, pointant vers le haut ou vers le bas"></div>
<p class="schema-cap">Notre aimant. Le numéro $i$ du site joue le rôle de la position $x$.</p>
</div>

Quelle est la valeur moyenne du spin numéro 7&nbsp;? Voici comment la demander à $Z$. Approchons un minuscule électroaimant du site 7, et de lui seul. L'énergie change d'une quantité proportionnelle à $\hat{\phi}\_7$, réglée par un bouton $J\_7$. Avec un bouton par site,

<p>$$Z(J) = \mathrm{Tr}\;\exp\Big(-\beta\hat{H}+\sum_kJ_k\hat{\phi}_k\Big)$$</p>

Dérivons par rapport à $J\_7$&nbsp;: l'exponentielle laisse tomber un $\hat{\phi}\_7$. Éteignons ensuite toutes les sources, et divisons par $Z$&nbsp;: c'est exactement la moyenne cherchée.

<div class="bloc bloc-theo">
<div class="bloc-titre">Brancher, dériver, débrancher</div>

<p>$$\langle\hat{\phi}_i\rangle = \frac{1}{Z}\left.\frac{\partial Z}{\partial J_i}\right|_{J=0}\qquad\langle\hat{\phi}_i\hat{\phi}_j\rangle = \frac{1}{Z}\left.\frac{\partial^2Z}{\partial J_i\,\partial J_j}\right|_{J=0}$$</p>

et ainsi de suite, un champ par dérivée.

</div>

(Si les $\hat{\phi}\_k$ ne commutent pas entre eux ou avec $\hat{H}$, il faut plus de soin dès la deuxième dérivée. Pour notre aimant, tout commute.)

### Ce que racontent les corrélations

La quantité $\langle\hat{\phi}\_i\hat{\phi}\_j\rangle$ répond à la question&nbsp;: si je sais que le spin $i$ est en haut, que puis-je parier sur le spin $j$&nbsp;? Pour des spins indépendants, rien. Pour des spins qui aiment s'aligner sur leurs voisins, beaucoup si $j$ est proche, et de moins en moins à mesure qu'on s'éloigne. La distance à laquelle l'information se perd est la **longueur de corrélation**.

Si l'aimant est ordonné, tous les spins sont plutôt vers le haut, et $\langle\hat{\phi}\_i\hat{\phi}\_j\rangle$ est grand sans qu'aucun ne «&nbsp;parle&nbsp;» à l'autre. Pour ne garder que l'information utile, on soustrait cette banalité.

<div class="bloc bloc-def">
<div class="bloc-titre">Corrélation connexe</div>

<p>$$G^c_{ij} = \langle\hat{\phi}_i\hat{\phi}_j\rangle-\langle\hat{\phi}_i\rangle\langle\hat{\phi}_j\rangle = \left.\frac{\partial^2\ln Z}{\partial J_i\,\partial J_j}\right|_{J=0}$$</p>

</div>

Le logarithme fait la soustraction tout seul. Et le mot «&nbsp;connexe&nbsp;» n'est pas là par hasard, comme on va le voir.

Lisez la dernière égalité autrement. $\partial\ln Z/\partial J\_j$ est la moyenne du spin $j$. La dériver par rapport à $J\_i$, c'est se demander de combien elle change quand on pousse le spin $i$. Donc&nbsp;:

<div class="encadre">
<div class="encadre-titre">Pousser, ou regarder&nbsp;?</div>

**La réponse d'un système à une poussée est égale à ses corrélations quand on le laisse tranquille.** Pour savoir comment le spin 12 réagira si l'on chatouille le spin 7, il est inutile de toucher à quoi que ce soit&nbsp;: il suffit de regarder les deux s'agiter ensemble.

</div>

<div class="dyn-fig">
<div class="fig-titre">Deux expériences, un seul résultat</div>
<div class="tq-aimant"></div>
<p class="dyn-cap">Une rangée de spins agités par la chaleur. En rose, on tient le spin central vers le haut avec une source, et l'on note la réponse moyenne des autres. En bleu, on ne touche à rien&nbsp;: on note simplement si chaque spin est d'accord avec celui du centre. Laissez les moyennes se construire, les deux courbes se rejoignent. En pointillés, la théorie.</p>
</div>

<div class="encadre anecdote">
<div class="encadre-titre">La thèse décevante d'Ernst Ising</div>

Ce modèle fut le sujet de thèse d'Ernst Ising, à Hambourg, en 1924. Il démontra qu'à une dimension, l'aimant ne s'ordonne jamais, sauf à température nulle, et en conclut, à tort, qu'il en irait de même à trois dimensions. Il quitta la recherche et devint enseignant. Chassé par les nazis, il survécut à la guerre au Luxembourg, puis émigra aux États-Unis. C'est là, un quart de siècle après sa thèse, qu'il apprit que le «&nbsp;modèle d'Ising&nbsp;» était devenu l'un des plus étudiés de toute la physique.

</div>

### La réponse ne précède jamais la cause

Et si l'on pousse à un instant donné&nbsp;? Prenons un oscillateur, poussé par une force $f(t)$&nbsp;: $\hat{H}\'=-f(t)\\,\hat{x}$. Au premier ordre de la série de Dyson, l'état a reçu un $+{\mathrm{i}}\int f\\,\hat{x}\\,{\mathrm{d}} t\'$. Calculons la moyenne de $\hat{x}(t)$&nbsp;: le terme $\hat{x}(t)\hat{x}(t\')$ vient du ket, le terme $-\hat{x}(t\')\hat{x}(t)$ vient du bra.

<div class="bloc bloc-theo">
<div class="bloc-titre">Formule de Kubo</div>

<p>$$\delta\langle\hat{x}(t)\rangle = \int\chi(t-t')\,f(t')\,{\mathrm{d}} t'$$</p>

<p>$$\chi(t-t') = {\mathrm{i}}\,\theta(t-t')\,\big\langle[\hat{x}(t),\hat{x}(t')]\big\rangle$$</p>

</div>

La réponse est un **commutateur**, et seulement vers le futur. C'est exactement ce que nous disait la [partie&nbsp;6](../tqc6/)&nbsp;: deux grandeurs qui commutent ne s'influencent pas.

<div class="bloc bloc-ex">
<div class="bloc-titre">L'oscillateur se moque de la température</div>

Avec $\hat{x}(t)\propto{\hat{a}}\\,{\mathrm{e}}^{-{\mathrm{i}}\omega t}+{\hat{a}^\dagger}{\mathrm{e}}^{{\mathrm{i}}\omega t}$, on trouve

<p>$$\chi(t) = \theta(t)\,\frac{\sin\omega t}{m\omega}$$</p>

Trois surprises&nbsp;: $\hbar$ a disparu, c'est la réponse d'un ressort ordinaire&nbsp;; et l'état de l'oscillateur a disparu aussi. Qu'il soit gelé ou brûlant, il répond de la même façon. Seul un oscillateur harmonique a cette propriété.

</div>

<div class="dyn-fig">
<div class="fig-titre">Un coup sur un oscillateur, froid ou brûlant</div>
<div class="tq-reponse"></div>
<p class="dyn-cap">Chaque point est un oscillateur du même gaz, repéré par sa position et sa vitesse. Un coup de marteau pousse tous les points du même pas. Le nuage est minuscule ou immense selon la température, mais son centre, en rose, fait toujours le même cercle.</p>
</div>

<details class="encadre calcul">
<summary class="encadre-titre">Un pôle d'un genre nouveau&nbsp;: la diffusion</summary>

Versez une goutte d'encre dans l'eau. L'encre se conserve, $\partial\_tn+\boldsymbol{\nabla}\cdot\boldsymbol{j}=0$, et coule vers les zones claires, $\boldsymbol{j}=-D\\,\boldsymbol{\nabla} n$. D'où $\partial\_tn=D\\,\boldsymbol{\nabla}^2n$. En Fourier, la réponse à une goutte est

<p>$$G(\omega,\boldsymbol{q}) = \frac{1}{-{\mathrm{i}}\omega+D\boldsymbol{q}^2}$$</p>

Le pôle est en $\omega=-{\mathrm{i}} D\boldsymbol{q}^2$. Il n'est pas proche de l'axe réel, comme celui d'une particule, il est **sur l'axe imaginaire**&nbsp;: aucune oscillation, une pure décroissance ${\mathrm{e}}^{-D\boldsymbol{q}^2t}$. Il est du côté inférieur, donc tout se passe après la goutte, comme il se doit.

Une grande tache (petit $\boldsymbol{q}$) met très longtemps à s'effacer. Pourquoi&nbsp;? Parce que l'encre est conservée&nbsp;: pour lisser une tache, il faut transporter la matière d'un bout à l'autre. Voilà pourquoi, après un temps long, il ne reste d'un fluide compliqué que l'histoire de ses quantités conservées. C'est l'hydrodynamique.

</details>

### Le dictionnaire

Transportons tout cela dans le vide quantique. Le numéro du site devient un point de l'espace-temps, la liste des boutons $J\_i$ devient une fonction $J(x)$.

<div class="tableau-large">

| | aimant | champ |
|:--|:--|:--|
| source | $J\_i$ | $J(x)$ |
| fonction qui sait tout | $Z(J)$ | $Z\[J\]$ |
| corrélations | $\langle\hat{\phi}\_i\hat{\phi}\_j\rangle$ | $\langle \Omega\vert  T\hat{\phi}(x)\hat{\phi}(y)\vert \Omega\rangle$ |
| on extrait avec | $\partial/\partial J\_i$ | $\delta/\delta J(x)$ |
| système ordonné si | $\langle\hat{\phi}\_i\rangle\neq0$ | $\langle \Omega\vert \hat{\phi}(x)\vert \Omega\rangle\neq0$ |

</div>

La ressemblance n'est pas une coïncidence. Il y a derrière elle une identité profonde, que la [partie&nbsp;9](../tqc9/) révélera&nbsp;: la température est un temps imaginaire.

## La fonctionnelle génératrice

### $Z\[J\]$ pour les champs

Ajoutons une source au lagrangien&nbsp;:

<p>$${\mathcal{L}}\;\to\;{\mathcal{L}}+J(x)\,\phi(x)$$</p>

Le mot «&nbsp;source&nbsp;» est à prendre au sens propre. $\hat{\phi}$ crée des particules, donc $J$ en fabrique là où on l'allume. On part du vide, on agite $J$, et l'on demande l'amplitude pour qu'à la fin il ne reste **rien**.

<div class="bloc bloc-def">
<div class="bloc-titre">Fonctionnelle génératrice</div>

<p>$$Z[J] = \text{amplitude de rester dans le vide malgré }J$$</p>

</div>

Entre les deux, bien des choses ont pu se passer. La source a pu créer ici une particule, et la reprendre là. Le vide a pu aussi s'agiter tout seul, même sans source. Pour ne garder que l'effet de la source, on normalise&nbsp;:

<p>$$\mathcal{Z}[J] = \frac{Z[J]}{Z[0]} = \langle \Omega\vert \,T\exp\left({\mathrm{i}}\int{\mathrm{d}}^4x\,J(x)\,\hat{\phi}(x)\right)\vert \Omega\rangle$$</p>

Ici $\vert \Omega\rangle$ est le **vrai** vide, celui de la théorie avec ses interactions, et $\hat{\phi}$ le vrai champ.

### Extraire les réponses

Il faut dériver par rapport à une fonction. La **dérivée fonctionnelle** demande&nbsp;: «&nbsp;de combien change le résultat si je pince la source au point $x$&nbsp;?&nbsp;» Sa seule règle est la version continue de $\partial J\_j/\partial J\_i=\delta\_{ij}$&nbsp;:

<p>$$\frac{\delta J(y)}{\delta J(x)} = \delta^{(4)}(x-y)$$</p>

Chaque dérivée fait tomber un ${\mathrm{i}}\hat{\phi}$ de l'exponentielle. D'où&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">Fonctions de Green</div>

<p>$$\begin{aligned}
G^{(n)}(x_1,\dots,x_n) &amp;= \langle \Omega\vert  T\,\hat{\phi}(x_1)\cdots\hat{\phi}(x_n)\vert \Omega\rangle\\
&amp;= \frac{1}{{\mathrm{i}}^n}\left.\frac{\delta^n\mathcal{Z}[J]}{\delta J(x_1)\cdots\delta J(x_n)}\right|_{J=0}
\end{aligned}$$</p>

</div>

Pour une théorie libre, $G^{(2)}$ est le propagateur de Feynman $\Delta$. Avec des interactions, c'est le propagateur de la vraie particule, habillée de tout ce qu'elle émet et réabsorbe.

<div class="schema">
<div class="tqc-fig" style="max-width:170px"><img src="/fonctgen.png" alt="Organigramme : lagrangien, plus source, fonctionnelle génératrice, dérivées, fonctions de Green, prédictions"></div>
<p class="schema-cap">Le nouveau programme. Tout tient dans $Z[J]$.</p>
</div>

### Le pont de Gell-Mann–Low

Il y a un obstacle. Le vrai vide et le vrai champ sont inconnus&nbsp;: si nous les connaissions, la théorie serait résolue. Et le théorème de Wick ne s'applique qu'à des champs libres. Il faut un pont entre ce que l'on **veut** et ce que l'on **sait**.

<div class="bloc bloc-theo">
<div class="bloc-titre">Gell-Mann et Low, 1951</div>

<p>$$\langle \Omega\vert  T\,\hat{\phi}(x_1)\cdots\hat{\phi}(x_n)\vert \Omega\rangle = \frac{\langle 0\vert T\,\hat{\phi}_I(x_1)\cdots\hat{\phi}_I(x_n)\,\hat{S}\vert 0\rangle}{\langle 0\vert \hat{S}\vert 0\rangle}$$</p>

</div>

<div class="tableau-large">

| | à gauche | à droite |
|:--|:--|:--|
| vide | le vrai, $\vert \Omega\rangle$ | le vide libre, $\vert 0\rangle$ |
| champs | les vrais | libres |
| statut | exact, inconnu | calculable avec Wick |

</div>

L'idée de la démonstration est physique. Partons du vide libre, dans un passé très lointain, et allumons l'interaction très lentement, comme on tourne un variateur de lumière. Le vide s'habille peu à peu, et à l'instant où nous travaillons, il est devenu le vrai vide. Puis on l'éteint tout aussi lentement. En chemin, l'état a pris une phase, qui n'a rien à voir avec notre question. Le dénominateur est là pour l'enlever.

### Le dividende&nbsp;: seuls les connexes comptent

Regardons ce quotient avec des dessins. Au numérateur, tous les diagrammes, dont beaucoup sont accompagnés de bouts de vide qui flottent à côté. Au dénominateur, uniquement les bouts de vide.

Soit $V$ la valeur d'un diagramme du vide. Des morceaux séparés s'ignorent, donc leurs amplitudes se multiplient. Un diagramme peut être accompagné de zéro, un, deux, $n$ exemplaires de ce morceau. Comme les $n$ exemplaires sont interchangeables, on divise par $n!$. Le total est

<p>$$1+V+\frac{V^2}{2!}+\frac{V^3}{3!}+\dots = {\mathrm{e}}^V$$</p>

Une exponentielle, sans que personne ne l'ait demandée&nbsp;! La même au numérateur et au dénominateur&nbsp;: elle se simplifie **exactement**.

<div class="bloc bloc-theo">
<div class="bloc-titre">Amas liés</div>

<p>$$\sum\text{tous les diagrammes} = \exp\Big(\sum\text{connexes}\Big)$$</p>

</div>

La première dette est payée&nbsp;: les diagrammes du vide disparaissent. La seconde aussi&nbsp;: tout diagramme en plusieurs morceaux est un produit de diagrammes plus simples, déjà comptés. Toute l'information nouvelle est dans les connexes, c'est-à-dire dans $\ln Z$.

<div class="schema">
<div class="tqc-fig" style="max-width:480px"><img src="/illhaltere.png" alt="Quatre diagrammes : deux sources reliées, les mêmes avec une boucle, un huit isolé barré, un diagramme en deux morceaux barré"></div>
<p class="schema-cap">(a) L'<b>haltère</b>&nbsp;: la source crée une particule et la reprend. (b) Le même, avec une self-énergie. (c) Un diagramme du vide. (d) Deux morceaux. La normalisation efface (c) et (d).</p>
</div>

C'est la raison pour laquelle, en thermodynamique, on préfère l'énergie libre $-k\_BT\ln Z$ à $Z$. Pour deux litres d'eau qui s'ignorent, les probabilités se multiplient, mais les énergies s'ajoutent. **Le logarithme transforme les choses indépendantes en choses additives.**

## Deux clous dans le vide

Mettons la machine à l'épreuve. Plantons deux sources immobiles, en $\boldsymbol{x}\_1$ et $\boldsymbol{x}\_2$, dans le vide d'un champ de masse $m$ par ailleurs libre. Aucune particule ne vole, aucune ne diffuse. Une seule question&nbsp;: **combien cela coûte-t-il au vide&nbsp;?**

Un état d'énergie $E$ accumule en un temps $T$ la phase ${\mathrm{e}}^{-{\mathrm{i}} ET}$. Partant du vide et revenant au vide, on a donc

<p>$$\mathcal{Z}[J] = {\mathrm{e}}^{-{\mathrm{i}} ET}$$</p>

Mais nous venons d'apprendre que $\mathcal{Z}\[J\]$ est l'exponentielle des diagrammes connexes. Comme le champ est libre, il n'y en a qu'un, l'haltère. **L'énergie est donc l'haltère.**

<details class="encadre calcul">
<summary class="encadre-titre">Calculer l'haltère</summary>

Avec ${\mathcal{L}}\_I=gJ\phi$ et $J=\delta^{(3)}(\boldsymbol{x}-\boldsymbol{x}\_1)+\delta^{(3)}(\boldsymbol{x}-\boldsymbol{x}\_2)$, l'haltère vaut

<p>$$\frac{({\mathrm{i}} g)^2}{2}\iint{\mathrm{d}}^4x\,{\mathrm{d}}^4y\;J(x)\,\Delta(x-y)\,J(y)$$</p>

On garde les deux termes croisés, qui compensent le $\frac12$ (les autres sont l'énergie propre de chaque clou, qui ne dépend pas de leur distance). Les sources sont immobiles, donc aucune énergie n'est échangée, $p^0=0$, et le propagateur devient $-{\mathrm{i}}/(\boldsymbol{p}^2+m^2)$. L'intégrale sur le temps donne $T$&nbsp;:

<p>$$-{\mathrm{i}} ET = {\mathrm{i}} g^2\,T\int\!\frac{{\mathrm{d}}^3p}{(2\pi)^3}\,\frac{{\mathrm{e}}^{{\mathrm{i}}\boldsymbol{p}\cdot(\boldsymbol{x}_1-\boldsymbol{x}_2)}}{\boldsymbol{p}^2+m^2}$$</p>

L'intégrale est celle de la [partie&nbsp;6](../tqc6/).

</details>

<div class="bloc bloc-theo">
<div class="bloc-titre">L'énergie du vide entre deux clous</div>

<p>$$E = -\frac{g^2}{4\pi}\,\frac{{\mathrm{e}}^{-mr}}{r}$$</p>

</div>

Yukawa, pour la troisième fois&nbsp;! D'abord, c'était un creux dans un matelas. Ensuite, un échange de particules pendant une collision. Maintenant, c'est **l'énergie du vide** lui-même, modifiée par la présence des deux clous, et plus basse quand ils se rapprochent.

Trois récits, une seule formule. Ne cherchez pas lequel est le vrai&nbsp;: une bonne théorie se reconnaît à ce que l'on peut la raconter de plusieurs façons.

<div class="encadre anecdote">
<div class="encadre-titre">Schwinger et ses sources</div>

Les sources sont l'invention de Julian Schwinger, professeur à Harvard à 29&nbsp;ans, qui arrivait au tableau en Cadillac et sans notes, écrivait des deux mains, disait-on, et finissait ses équations en éteignant la lumière. Il n'aimait pas les diagrammes de Feynman. Il les comparait à l'informatique moderne&nbsp;: ils avaient, disait-il, «&nbsp;apporté le calcul aux masses&nbsp;». Ce n'était pas entièrement un compliment.

</div>

## À retenir

1. $Z$ n'est pas une simple normalisation&nbsp;: en y branchant des sources et en dérivant, on obtient toutes les moyennes et toutes les corrélations.
2. La réponse d'un système à une petite poussée est contenue dans ses fluctuations spontanées.
3. Kubo&nbsp;: la réponse est un commutateur, tourné vers le futur.
4. $Z\[J\]$ est l'amplitude «&nbsp;vide vers vide&nbsp;» en présence d'une source. Ses dérivées sont les fonctions de Green.
5. Gell-Mann–Low&nbsp;: l'exact est égal au calculable, divisé par $\langle 0\vert \hat{S}\vert 0\rangle$.
6. La somme de tous les diagrammes est l'exponentielle des diagrammes connexes. $\ln Z$ ne contient que l'essentiel.
7. Une force peut se lire comme une énergie du vide.

<div class="encadre pieges">
<div class="encadre-titre">Pièges</div>

- Deux vides&nbsp;: $\vert \Omega\rangle$, le vrai, et $\vert 0\rangle$, celui de la théorie libre. Deux champs aussi.
- Wick ne s'applique qu'aux champs libres. C'est la raison d'être du théorème de Gell-Mann–Low.
- ${\mathcal{L}}+J\phi$ signifie $\hat{H}-J\hat{\phi}$. Le signe change, comme toujours.
- $Z(J)$ se dérive par rapport à des nombres, $Z\[J\]$ par rapport à une fonction. Les crochets sont là pour le rappeler.
- Une source est un outil&nbsp;: on finit (presque) toujours par la débrancher.

</div>

**Et maintenant&nbsp;?** Nous savons ce que $Z\[J\]$ contient, mais nous l'avons calculé en passant par les opérateurs. Il existe une route directe, sans aucun opérateur&nbsp;: additionner toutes les histoires. C'est l'intégrale de chemin de Feynman, et la [partie&nbsp;9](../tqc9/) l'attend depuis la [partie&nbsp;0](../tqc0/).

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../tqc7/">‹ Partie 7</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../tqc9/">Partie 9 ›</a>
</nav>

<script src="/js/legendes.js"></script>
<script src="/js/dynsys.js"></script>
<script src="/js/tqc/commun.js"></script>
<script src="/js/tqc/tqc8.js"></script>
