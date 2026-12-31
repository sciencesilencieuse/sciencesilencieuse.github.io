+++
title = "TQC, intermède : l'espace-temps"
date = 2026-12-23T10:00:00+01:00
weight = 2
hidden = true
csscommun = ["maths.css", "dyn.css", "tqc.css"]
+++

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../tqc1/">‹ Partie 1</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../tqc2/">Partie 2 ›</a>
</nav>

# Une géométrie avec un signe moins

<p class="tqc-source">Un intermède entre les parties 1 et 2, pour qui n'a jamais fait de relativité, ou l'a apprise comme une liste de formules bizarres. Si l'espace-temps vous est familier, passez directement à la <a href="../tqc2/">partie&nbsp;2</a>.</p>

La suite de ces notes se passe dans l'espace-temps. On y lira sans cesse des expressions comme $E^2-\boldsymbol{p}^2=m^2$ ou $\partial\_\mu\phi\\,\partial^\mu\phi$, avec un signe moins qui a l'air d'une convention. Ce n'en est pas une. Ce signe moins est toute la relativité.

Nous allons le fabriquer avec trois objets&nbsp;: une lampe, deux montres et une règle de trois. Il n'y aura ni train, ni règle qui rétrécit, ni formule tombée du ciel. En échange, je vous demande de prendre au sérieux une seule idée&nbsp;: **le temps est ce que mesure une montre**.

Le chemin&nbsp;:

1. un **écho radar** donne le signe moins, en deux lignes&nbsp;;
2. changer d'observateur, c'est **écraser** une carte sans changer ses aires&nbsp;;
3. dans cette géométrie, la ligne droite est le chemin **le plus long**&nbsp;;
4. la **masse** est la longueur d'une flèche, et cela se voit au CERN&nbsp;;
5. les **indices** $\mu$ et $\nu$ ne sont que la comptabilité du signe moins.

## Un radar et deux montres

### Des particules qui devraient être mortes

Les rayons cosmiques fabriquent en haute altitude des particules instables, les **muons**. Un muon vit en moyenne 2,2&nbsp;microsecondes. Même à la vitesse de la lumière, cela ne le mène qu'à 660&nbsp;mètres.

En 1963, David Frisch et James Smith publient un comptage. Au sommet du mont Washington, à 1900&nbsp;mètres, ils voient passer 563&nbsp;muons par heure. La descente jusqu'à la mer dure 6,4&nbsp;microsecondes, soit trois vies moyennes. En bas, il devrait en rester 27. Ils en comptent **412**.

Ces muons ont survécu comme si la descente n'avait duré que 0,7&nbsp;microseconde. Leur horloge interne et celle des physiciens ne sont pas d'accord sur la durée du même trajet. Aucune n'est en panne. Il faut donc comprendre ce que chacune mesure.

### Une carte

Un **évènement** est un endroit et un instant&nbsp;: une étincelle, un claquement de doigts. Dessinons une carte où chaque évènement est un point. L'espace est à l'horizontale, le temps monte. Un objet immobile trace une ligne verticale, car il vieillit sur place. Un objet qui se déplace trace une ligne penchée. On l'appelle sa **ligne d'univers**.

Choisissons bien les unités. Si le temps se compte en heures, comptons les distances en **heures-lumière**, le trajet de la lumière en une heure. La lumière avance alors d'une case quand elle monte d'une case&nbsp;: elle trace toujours une ligne à 45°. Et une vitesse devient un simple nombre, une fraction de celle de la lumière. C'est cela, écrire $c=1$.

### Ce que l'on suppose

<div class="bloc bloc-def">
<div class="bloc-titre">Les deux règles du jeu</div>

1. **Personne n'est spécial.** Deux observateurs qui s'éloignent l'un de l'autre sans accélérer ont exactement les mêmes lois.
2. **La lumière a la même vitesse pour tous**, quelle que soit la vitesse de la lampe.

</div>

La première règle est de Galilée. La seconde est un fait d'expérience, vérifié avec une précision vertigineuse. Séparément, elles sont raisonnables. Ensemble, elles vont obliger les montres à se contredire.

### Mesurer avec un écho

Comment Alice peut-elle attribuer une date et une distance à un évènement lointain, sans quitter sa chaise&nbsp;? Avec un radar. Elle envoie un éclair quand sa montre indique $t\_1$. Il rebondit sur l'évènement et revient quand elle indique $t\_2$. La lumière a fait l'aller à la même vitesse que le retour. L'évènement s'est donc produit au milieu, et la distance est la moitié de la durée&nbsp;:

<p>$$t=\frac{t_1+t_2}2,\qquad x=\frac{t_2-t_1}2$$</p>

Retournons ces deux égalités, elles vont servir&nbsp;: $t\_1=t-x$ et $t\_2=t+x$.

### Un seul nombre

Bob passe devant Alice, à vitesse constante. À cet instant, ils mettent tous les deux leur montre à zéro. Une heure plus tard, Alice envoie un éclair. Bob, qui s'éloigne, le reçoit plus tard. Disons, quand **sa** montre indique 2&nbsp;heures.

Si Alice avait attendu deux heures avant d'envoyer l'éclair, tout le dessin aurait été deux fois plus grand, et Bob l'aurait reçu à 4&nbsp;heures. Il y a donc un facteur constant entre l'heure d'envoi et l'heure de réception. Notons-le $k$. Ici, $k=2$.

À l'instant où il reçoit l'éclair, Bob en renvoie un vers Alice. Quand le reçoit-elle&nbsp;? Voici le moment décisif. **Bob voit Alice s'éloigner exactement comme Alice voit Bob s'éloigner.** Personne n'est spécial, donc le facteur est le même. L'éclair parti à 2&nbsp;heures de la montre de Bob arrive à $2\times2=4$&nbsp;heures de la montre d'Alice.

Alice fait ses comptes. Envoi à 1&nbsp;heure, retour à 4&nbsp;heures. Bob a donc reçu l'éclair à la date $\frac{1+4}2=2{,}5$, à la distance $\frac{4-1}2=1{,}5$. Il s'éloigne à la vitesse $1{,}5/2{,}5=0{,}6$. Tout cela est banal.

Sauf que la montre de Bob, elle, indiquait **2&nbsp;heures**. Pas 2,5.

<div class="dyn-fig">
<div class="fig-titre">Un écho</div>
<div class="tq-radar"></div>
<p class="dyn-cap">Alice est en bleu, Bob en rose. Les petits traits sont les heures de chaque montre. Alice envoie un éclair à 1&nbsp;h, Bob le renvoie aussitôt. Changez la vitesse de Bob, et comparez l'heure de sa montre avec la date que lui attribue Alice.</p>
</div>

### Le signe moins

Où est passée la demi-heure&nbsp;? Regardons les trois nombres&nbsp;: envoi à 1, réception à 2, retour à 4. Celui du milieu est la **moyenne géométrique** des deux autres. C'est toujours vrai&nbsp;: si l'envoi a lieu à $t\_1$, Bob reçoit à $\tau=k\\,t\_1$, et le retour est à $t\_2=k\\,\tau$. Donc $\tau^2=t\_1t\_2$, et $k$ a disparu. Remplaçons $t\_1$ par $t-x$ et $t\_2$ par $t+x$&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">L'intervalle</div>

Entre deux évènements séparés de $t$ dans le temps et de $x$ dans l'espace, une montre qui va de l'un à l'autre sans accélérer mesure la durée $\tau$ telle que

<p>$$\tau^2 = (t-x)(t+x) = t^2-x^2$$</p>

</div>

Voilà le signe moins. Vérifions&nbsp;: $2{,}5^2-1{,}5^2=6{,}25-2{,}25=4=2^2$.

Regardez bien ce que dit cette formule. Alice utilise son $t$ et son $x$. Un autre observateur, Carl, qui passe à une autre vitesse, attribuera aux mêmes évènements un autre $t$ et un autre $x$. Mais ce qu'indique la montre de Bob est un fait&nbsp;: on peut la photographier. Alice et Carl trouvent donc le même $\tau$. **La date et la distance sont des opinions. La combinaison $t^2-x^2$ est un fait.**

La durée $\tau$ s'appelle le **temps propre**. Comme $x=vt$, on peut aussi l'écrire $\tau=t\sqrt{1-v^2}$. Le rapport $t/\tau=1/\sqrt{1-v^2}$ revient si souvent qu'il a un nom, $\gamma$. Pour Bob, $\gamma=1{,}25$. Pour les muons du mont Washington, il vaut environ 9, et leur descente n'a duré, pour eux, que 0,7&nbsp;microseconde. Ils ne sont pas morts parce qu'ils n'en ont pas eu le temps.

<details class="encadre calcul">
<summary class="encadre-titre">Et les deux autres directions de l'espace&nbsp;?</summary>

Une longueur perpendiculaire au mouvement ne change pas. Imaginons deux anneaux identiques qui foncent l'un vers l'autre, face à face, sur le même axe. Si le mouvement rétrécissait les anneaux, celui de gauche verrait l'autre plus petit, et l'autre passerait à l'intérieur de lui. Mais celui de droite dirait le contraire. Or on peut mettre un peu de peinture sur les anneaux et regarder, après, lequel a frotté dedans&nbsp;: les deux ne peuvent pas avoir raison. Donc aucun ne rétrécit.

Il ne se passe rien de spécial dans ces directions, et comme l'espace n'en préfère aucune, elles entrent dans la formule comme $x$&nbsp;:

<p>$$\tau^2=t^2-x^2-y^2-z^2 = t^2-\boldsymbol{x}^2$$</p>

</details>

<div class="encadre anecdote">
<div class="encadre-titre">Un homme de radar</div>

Cette façon de faire de la relativité, avec des échos et un facteur $k$, a été popularisée par Hermann Bondi dans les années 1960. Le radar lui était familier. Autrichien réfugié en Angleterre, interné au début de la guerre comme «&nbsp;étranger ennemi&nbsp;», il fut ensuite recruté par la Marine britannique pour y travailler, justement, sur le radar. Il y partageait ses soirées avec Fred Hoyle et Thomas Gold, à discuter de l'Univers.

</div>

## Changer d'observateur, c'est écraser la carte

### Une ligne de calcul

Prenons un évènement quelconque, disons plus loin que Bob (de l'autre côté, le raisonnement est le même). Alice le repère par ses deux heures de radar, $t\_1$ et $t\_2$. Que dira Bob, avec son propre radar&nbsp;?

L'éclair qu'Alice envoie à $t\_1$ passe devant Bob, à l'heure $t\_1\'=k\\,t\_1$ de sa montre. Pour Bob, c'est comme si l'éclair partait de lui. Au retour, il repasse devant Bob à une heure $t\_2\'$, puis arrive chez Alice à $k\\,t\_2\'=t\_2$. Donc

<div class="bloc bloc-theo">
<div class="bloc-titre">Changement d'observateur</div>

<p>$$t_1'=k\,t_1,\qquad t_2'=\frac{t_2}k$$</p>

L'une des heures de radar est multipliée par $k$, l'autre est divisée par $k$.

</div>

C'est tout. Les fameuses **transformations de Lorentz** sont là, en entier. Et l'on voit tout de suite pourquoi $t\_1t\_2$ ne change pas.

Que devient la carte&nbsp;? Regardons d'abord où se cachent $t\_1$ et $t\_2$. L'évènement E est le point où se croisent deux éclairs, celui qui part d'Alice à $t\_1$ et celui qui lui revient à $t\_2$. Traçons aussi les deux éclairs qui passent par O, l'instant de la rencontre&nbsp;: ce sont les deux diagonales de la carte. Comme la lumière va toujours à 45°, ces quatre traits sont parallèles ou perpendiculaires entre eux. Ils dessinent un rectangle, dont O et E sont deux coins opposés.

<div class="schema">
<svg viewBox="0 0 470 312" role="img" aria-label="Le même évènement E sur la carte d'Alice et sur celle de Bob. Le rectangle posé sur les diagonales change de forme, pas d'aire." style="max-width:560px" font-size="17"><polygon points="75,282 189.0,168.0 170.0,149.0 56.0,263.0" fill="#006C65" fill-opacity=".18"/><line x1="75" y1="282" x2="200.4" y2="156.6" stroke="#E0A21B" stroke-width="2.4"/><line x1="75" y1="282" x2="18.0" y2="225.0" stroke="#E0A21B" stroke-width="2.4"/><line x1="75" y1="282" x2="75" y2="35.0" stroke="#0B4F7C" stroke-width="3"/><line x1="75" y1="282" x2="179.9" y2="107.2" stroke="#970E53" stroke-width="2.2"/><line x1="56.0" y1="263.0" x2="170.0" y2="149.0" stroke="#E0A21B" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="170.0" y1="149.0" x2="75" y2="54" stroke="#E0A21B" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="189.0" y1="168.0" x2="170.0" y2="149.0" stroke="#E0A21B" stroke-width="1.8" stroke-dasharray="6 4"/><circle cx="75" cy="244" r="4.5" fill="#0B4F7C"/><text x="66" y="240" text-anchor="end" fill="#0B4F7C"><tspan font-style="italic">t</tspan><tspan font-size="12" dy="4">1</tspan></text><circle cx="75" cy="54" r="4.5" fill="#0B4F7C"/><text x="66" y="56" text-anchor="end" fill="#0B4F7C"><tspan font-style="italic">t</tspan><tspan font-size="12" dy="4">2</tspan></text><circle cx="75" cy="282" r="4.5" fill="#334155"/><text x="75" y="302" text-anchor="middle" fill="#334155">O</text><circle cx="170.0" cy="149.0" r="6" fill="#006C65"/><text x="181.0" y="146.0" text-anchor="start" fill="#006C65"><tspan font-weight="bold">E</tspan></text><text x="183.9" y="100.2" text-anchor="middle" fill="#970E53">Bob</text><text x="75" y="28.0" text-anchor="middle" fill="#0B4F7C">Alice</text><polygon points="355,282 412.0,225.0 374.0,187.0 317.0,244.0" fill="#006C65" fill-opacity=".18"/><line x1="355" y1="282" x2="434.8" y2="202.2" stroke="#E0A21B" stroke-width="2.4"/><line x1="355" y1="282" x2="298.0" y2="225.0" stroke="#E0A21B" stroke-width="2.4"/><line x1="355" y1="282" x2="355" y2="107.2" stroke="#970E53" stroke-width="3"/><line x1="355" y1="282" x2="272.9" y2="145.2" stroke="#0B4F7C" stroke-width="2.2"/><line x1="317.0" y1="244.0" x2="374.0" y2="187.0" stroke="#E0A21B" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="374.0" y1="187.0" x2="355" y2="168" stroke="#E0A21B" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="412.0" y1="225.0" x2="374.0" y2="187.0" stroke="#E0A21B" stroke-width="1.8" stroke-dasharray="6 4"/><circle cx="355" cy="206" r="4.5" fill="#970E53"/><text x="346" y="202" text-anchor="end" fill="#970E53"><tspan font-style="italic">t</tspan><tspan font-size="12" dy="4">1</tspan><tspan dy="-4">′</tspan></text><circle cx="355" cy="168" r="4.5" fill="#970E53"/><text x="346" y="170" text-anchor="end" fill="#970E53"><tspan font-style="italic">t</tspan><tspan font-size="12" dy="4">2</tspan><tspan dy="-4">′</tspan></text><circle cx="355" cy="282" r="4.5" fill="#334155"/><text x="355" y="302" text-anchor="middle" fill="#334155">O</text><circle cx="374.0" cy="187.0" r="6" fill="#006C65"/><text x="385.0" y="184.0" text-anchor="start" fill="#006C65"><tspan font-weight="bold">E</tspan></text><text x="355" y="100.2" text-anchor="middle" fill="#970E53">Bob</text><text x="268.9" y="138.2" text-anchor="middle" fill="#0B4F7C">Alice</text><text x="327.0" y="275.0" text-anchor="end" fill="#334155">× <tspan font-style="italic">k</tspan></text><text x="393.5" y="267.5" text-anchor="start" fill="#334155">÷ <tspan font-style="italic">k</tspan></text></svg>
<p class="schema-cap">Le même évènement E sur les deux cartes, ici avec $k=2$. En jaune, la lumière. Chacun dessine sa propre ligne à la verticale. Un côté du rectangle a doublé, l'autre a diminué de moitié.</p>
</div>

Les côtés de ce rectangle mesurent $t\_1$ et $t\_2$, à un même facteur près. En effet, le côté de gauche est celui d'un carré posé sur la pointe, dont la diagonale va de O à $t\_1$ sur la ligne d'Alice&nbsp;: il est long de $t\_1/\sqrt2$. De même, avec un carré qui monte jusqu'à $t\_2$, le côté de droite est long de $t\_2/\sqrt2$. On peut donc placer E sans parler de date ni de distance&nbsp;: partir de O, avancer de $t\_2/\sqrt2$ le long d'une diagonale, puis de $t\_1/\sqrt2$ le long de l'autre.

Bob dessine sa carte avec les mêmes règles. Pour lui aussi la lumière va à 45°, donc les diagonales sont les mêmes. Seules ses heures de radar diffèrent&nbsp;: il avance de $t\_2/k$ là où Alice avançait de $t\_2$, et de $k\\,t\_1$ là où elle avançait de $t\_1$. Et le facteur $k$ est le même pour tous les évènements. Passer de la carte d'Alice à celle de Bob, c'est donc **étirer toute la carte $k$ fois le long d'une diagonale, et la comprimer $k$ fois le long de l'autre**.

Vérifions sur Bob lui-même. Il reçoit l'éclair au point $t\_1=1$, $t\_2=4$ de la carte d'Alice, sur une ligne penchée. Sur la sienne, ce point devient $t\_1\'=2$, $t\_2\'=2$. Les deux heures sont égales, la distance est nulle&nbsp;: la ligne de Bob s'est redressée, comme il se doit pour quelqu'un qui se croit immobile.

Un carreau du quadrillage d'Alice devient un losange allongé, mais **son aire ne change pas**&nbsp;: ce qu'elle gagne dans un sens, elle le perd dans l'autre. Le rectangle de E garde donc la sienne, qui vaut

<p>$$\frac{t_1}{\sqrt2}\times\frac{t_2}{\sqrt2}=\tfrac12\,t_1t_2=\tfrac12\,(t^2-x^2)$$</p>

Voilà ce qu'est $t^2-x^2$ sur la carte&nbsp;: deux fois l'aire de ce rectangle.

<div class="dyn-fig">
<div class="fig-titre">Écraser la carte</div>
<div class="tq-ecrase filet"></div>
<p class="dyn-cap">Tous les évènements glissent sur des hyperboles, et les deux diagonales de la lumière ne bougent pas. En bleu, les axes d'Alice vus par l'autre observateur. Le rectangle coloré change de forme, jamais d'aire. Faites glisser l'évènement E, et cherchez où un changement d'observateur peut inverser l'ordre de O et de E.</p>
</div>

<details class="encadre calcul">
<summary class="encadre-titre">Retrouver les formules des livres</summary>

On revient à $t\'=\frac12(t\_1\'+t\_2\')$, avec $t\_1=t-x$ et $t\_2=t+x$&nbsp;:

<p>$$t'=\tfrac12\left(k+\tfrac1k\right)t-\tfrac12\left(k-\tfrac1k\right)x$$</p>

Reste à remplacer $k$ par la vitesse $v$ de Bob. Reprenons pour cela l'éclair de tout à l'heure&nbsp;: Alice l'envoie à $t\_1=1$, il atteint Bob quand la montre de celui-ci indique $\tau=k$, et il revient chez Alice à $t\_2=k^2$. Pour Alice, l'éclair a donc touché Bob à la date $t$, moyenne des deux heures, et à la distance $x$, moitié de l'aller-retour&nbsp;:

<p>$$t=\frac{k^2+1}2,\qquad x=\frac{k^2-1}2$$</p>

Bob a croisé Alice à l'heure zéro. Sa vitesse est la distance parcourue divisée par la durée du trajet, et les deux moitiés se simplifient&nbsp;:

<p>$$v=\frac xt=\frac{k^2-1}{k^2+1}$$</p>

Avec $k=2$, on retrouve bien $v=\frac35$. Et comme $\gamma$ est le rapport $t/\tau$, il suffit de diviser $t$ et $x=vt$ par $\tau=k$ pour voir apparaître les deux coefficients de la formule&nbsp;:

<p>$$\gamma=\frac t\tau=\tfrac12\left(k+\tfrac1k\right),\qquad \gamma v=\frac x\tau=\tfrac12\left(k-\tfrac1k\right)$$</p>

La première formule devient donc $t\'=\gamma\\,(t-vx)$. Le même calcul avec $x\'=\frac12(t\_2\'-t\_1\')$ donne la seconde&nbsp;:

<p>$$t'=\gamma\,(t-vx),\qquad x'=\gamma\,(x-vt)$$</p>

</details>

Comparez avec une vieille connaissance&nbsp;:

<div class="tableau-large">

| | tourner une feuille | changer de vitesse |
|---|---|---|
| ce qui ne change pas | $x^2+y^2$ | $t^2-x^2$ |
| les points glissent sur | des cercles | des hyperboles |
| directions fixes | aucune | les deux rayons de lumière |
| ce qui se mélange | gauche-droite et haut-bas | ici-là-bas et avant-après |

</div>

Quand vous tournez la tête, la largeur d'une table devient en partie de la profondeur. Personne ne crie au paradoxe. Quand vous changez de vitesse, un peu de distance devient de la durée. C'est la même chose, avec un signe moins.

### Les vitesses ne s'ajoutent pas

Bob s'éloigne d'Alice, Carl s'éloigne de Bob dans la même direction. Un éclair d'Alice est retardé par un facteur $k$ jusqu'à Bob, puis par un facteur $k\'$ de Bob à Carl. En tout, $kk\'$. **Ce ne sont pas les vitesses qui s'ajoutent, ce sont les facteurs $k$ qui se multiplient.**

<div class="exercice">
<div class="exercice-titre">Bob va à 0,6 par rapport à Alice, et Carl à 0,6 par rapport à Bob. À quelle vitesse Carl s'éloigne-t-il d'Alice&nbsp;?</div>

<details class="solution">
<summary>Réponse</summary>

Pas à 1,2. Pour chacun $k=2$, donc en tout $k=4$. Et $v=\frac{k^2-1}{k^2+1}=\frac{15}{17}\approx0{,}88$. On peut multiplier par 2 autant de fois que l'on veut&nbsp;: $v$ s'approche de 1 et n'y arrive jamais.

</details>

</div>

La vitesse est donc un mauvais compteur&nbsp;: elle sature. Dans le grand collisionneur du CERN, un proton perd la course contre la lumière de 3&nbsp;mètres par seconde seulement, l'allure d'un joggeur. En doublant son énergie, on ne gagnerait que 2&nbsp;mètres par seconde. Mais $k$, lui, doublerait.

### Avant, après, ailleurs

Le signe moins a une conséquence que Pythagore n'aurait jamais imaginée&nbsp;: $t^2-x^2$ peut être positif, nul ou négatif. Il y a donc trois sortes de séparations entre deux évènements O et E.

- **Positif**&nbsp;: une montre peut aller de O à E. Tous les observateurs s'accordent sur l'ordre&nbsp;: O est *avant* E.
- **Nul**&nbsp;: seule la lumière peut faire le trajet. Ces évènements dessinent, à deux dimensions d'espace, un cône&nbsp;: le **cône de lumière**.
- **Négatif**&nbsp;: il faudrait aller plus vite que la lumière. Certains observateurs voient O avant E, d'autres E avant O, d'autres encore les voient en même temps. E n'est ni avant, ni après. Il est **ailleurs**.

Reprenez l'animation, et placez E à droite de la diagonale. En changeant de vitesse, vous le faites passer sous l'horizontale&nbsp;: l'ordre s'inverse.

<div class="bloc bloc-prop">
<div class="bloc-titre">Causalité</div>

Rien de ce qui se passe en O ne peut influencer un évènement situé ailleurs.

</div>

Ce n'est pas une interdiction arbitraire. Si O pouvait être la cause de E, certains observateurs verraient l'effet précéder la cause&nbsp;: la vitre se briserait avant le lancer de la pierre. La vitesse de la lumière n'est donc pas un record à battre. C'est la frontière au-delà de laquelle les mots «&nbsp;avant&nbsp;» et «&nbsp;après&nbsp;» perdent leur sens.

Gardez cela en réserve. À la [partie&nbsp;3](../tqc3/), la mécanique quantique va franchir cette frontière, un tout petit peu. Il faudra une nouvelle sorte de matière pour réparer les dégâts.

## Le plus long chemin

### Un triangle où le détour raccourcit

Alice reste chez elle pendant 10&nbsp;ans. Bob part à la vitesse $0{,}6$, fait demi-tour au bout de 5&nbsp;ans et rentre à la même vitesse. Son point le plus lointain est à 3&nbsp;années-lumière. Combien de temps s'est-il écoulé pour lui&nbsp;?

À l'aller, $\tau^2=5^2-3^2=4^2$. Donc 4&nbsp;ans. Au retour, 4&nbsp;ans encore. Bob a vieilli de **8&nbsp;ans**, Alice de **10**. Nous retrouvons le vieux triangle 3-4-5, mais à l'envers&nbsp;: le côté penché, le plus long sur le papier, est plus court que le côté vertical.

Sur une feuille ordinaire, la ligne droite est le chemin le plus court et tout détour rallonge. Ici, avec le signe moins, **tout détour raccourcit**. Entre deux évènements, la ligne droite est le chemin où l'on vieillit **le plus**.

Alors où est le «&nbsp;paradoxe des jumeaux&nbsp;»&nbsp;? On objecte que, vu par Bob, c'est Alice qui bouge. Mais la situation n'est pas symétrique&nbsp;: la ligne d'Alice est droite, celle de Bob a un coude. Il l'a senti passer, ce coude&nbsp;: son café s'est renversé. Personne ne trouve paradoxal que deux routes entre Paris et Lyon n'aient pas la même longueur, ni que les compteurs des deux voitures diffèrent à l'arrivée. **Une montre est un compteur kilométrique pour l'espace-temps.**

<div class="dyn-fig">
<div class="fig-titre">Deux histoires entre deux rendez-vous</div>
<div class="tq-detour"></div>
<p class="dyn-cap">Faites glisser la ligne du voyageur. Chaque perle est une année de sa montre. La pente est limitée par la lumière. Pouvez-vous le faire vieillir de plus de dix ans&nbsp;? Et de presque zéro&nbsp;?</p>
</div>

Essayez le bouton «&nbsp;En zigzag&nbsp;». Le voyageur ne quitte presque pas la ligne d'Alice, et pourtant il ne vieillit presque pas. Si l'on zigzaguait à la vitesse de la lumière, la durée serait nulle. Aucune carte ordinaire ne prépare à cela&nbsp;: sur le papier, les deux chemins se touchent.

<div class="encadre">
<div class="encadre-titre">L'expérience a été faite</div>

En 1977, au CERN, on a fait tourner des muons dans un anneau de 14&nbsp;mètres de diamètre, avec $\gamma=29{,}3$. Ces muons partaient, faisaient le tour et revenaient au même endroit, des centaines de fois&nbsp;: de vrais jumeaux voyageurs. Au repos, un muon vit 2,2&nbsp;microsecondes. Ceux-là ont vécu 64,4&nbsp;microsecondes en moyenne, soit 29,3&nbsp;fois plus. L'accord avec $\sqrt{t^2-x^2}$ est de l'ordre du millième.

</div>

<div class="exercice">
<div class="exercice-titre">Quand Alice et Bob s'éloignent simplement l'un de l'autre, qui a la montre la plus lente&nbsp;?</div>

<details class="solution">
<summary>Réponse</summary>

Chacun trouve que c'est l'autre, et ils ont tous les deux raison. Alice dit&nbsp;: «&nbsp;au moment où la montre de Bob indique 2&nbsp;h, la mienne indique 2,5&nbsp;h&nbsp;». Bob dit&nbsp;: «&nbsp;au moment où la mienne indique 2&nbsp;h, celle d'Alice indique 1,6&nbsp;h&nbsp;». Il n'y a pas de contradiction, parce que «&nbsp;au moment où&nbsp;» ne désigne pas les mêmes évènements pour les deux. Pour comparer deux montres sans discussion, il faut les réunir. Il faut donc que quelqu'un fasse demi-tour, et c'est lui qui aura vieilli le moins.

</details>

</div>

<div class="encadre anecdote">
<div class="encadre-titre">Le chien paresseux</div>

Cette géométrie est l'œuvre d'Hermann Minkowski, mathématicien, qui avait eu Einstein parmi ses étudiants à Zurich. Il en gardait le souvenir d'un «&nbsp;chien paresseux&nbsp;», qui ne s'intéressait pas aux mathématiques. En 1908, à Cologne, il annonce aux savants allemands que l'espace seul et le temps seul ne sont plus que des ombres&nbsp;: seule leur union a une réalité. Einstein trouve d'abord que c'est de l'«&nbsp;érudition superflue&nbsp;». Quelques années plus tard, il bâtira dessus toute la relativité générale. Minkowski n'en saura rien&nbsp;: il meurt en janvier 1909, à 44&nbsp;ans, d'une appendicite.

</div>

## La masse est une longueur

### Une flèche le long de l'histoire

Il nous faut maintenant l'énergie et l'impulsion. Chez Newton, l'impulsion est $m\\,{\mathrm{d}}\boldsymbol{x}/{\mathrm{d}} t$&nbsp;: le déplacement divisé par la durée. Mais quelle durée&nbsp;? Celle d'Alice n'est pas celle de Carl. La seule qui mette tout le monde d'accord est celle de la montre que porte la particule. Et le déplacement, sur notre carte, a une composante de temps en plus. Prenons donc le petit déplacement complet $({\mathrm{d}} t,{\mathrm{d}}\boldsymbol{x})$, et divisons-le par ${\mathrm{d}}\tau$&nbsp;:

<div class="bloc bloc-def">
<div class="bloc-titre">Énergie-impulsion</div>

<p>$$(E,\boldsymbol{p}) = m\left(\frac{{\mathrm{d}} t}{{\mathrm{d}}\tau},\frac{{\mathrm{d}}\boldsymbol{x}}{{\mathrm{d}}\tau}\right) = (\gamma m,\ \gamma m\boldsymbol{v})$$</p>

</div>

C'est une flèche posée le long de la ligne d'univers. Quand on change d'observateur, elle s'écrase comme le reste de la carte. Pourquoi appeler «&nbsp;énergie&nbsp;» sa composante de temps&nbsp;? Regardons-la à petite vitesse&nbsp;:

<p>$$\gamma m = \frac m{\sqrt{1-v^2}}\approx m+\tfrac12mv^2$$</p>

Nous reconnaissons l'énergie cinétique de Newton, posée sur une énergie que l'objet possède même immobile. En remettant les unités, c'est $mc^2$.

Et la longueur de cette flèche&nbsp;? Le déplacement $({\mathrm{d}} t,{\mathrm{d}}\boldsymbol{x})$ a pour longueur ${\mathrm{d}}\tau$. Divisé par ${\mathrm{d}}\tau$, cela fait 1. Multiplié par $m$, cela fait $m$&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">Couche de masse</div>

<p>$$E^2-\boldsymbol{p}^2=m^2$$</p>

La masse est la longueur de la flèche énergie-impulsion. Tous les observateurs trouvent la même.

</div>

Pour la lumière, aucune montre ne peut l'accompagner, et ${\mathrm{d}}\tau=0$. Mais la relation garde un sens&nbsp;: une flèche de longueur nulle qui n'est pas nulle, $E=|\boldsymbol{p}|$. **Une particule sans masse va à la vitesse de la lumière, et rien d'autre ne le peut.**

<details class="encadre calcul">
<summary class="encadre-titre">Pourquoi l'énergie et l'impulsion vont ensemble</summary>

Supposons que, dans tout choc, Alice voie la somme des impulsions se conserver. Elle dessine la flèche totale avant et la flèche totale après. Leur différence est une flèche $(\Delta E,0)$, sans composante d'espace. Carl, qui va à une autre vitesse, écrase cette flèche, et lui trouve une composante d'espace $-\gamma v\\,\Delta E$. Mais les lois sont les mêmes pour lui&nbsp;: l'impulsion doit se conserver aussi. Donc $\Delta E=0$.

Si l'impulsion se conserve pour tous, l'énergie n'a pas le choix. La [partie&nbsp;3](../tqc3/) dira pourquoi l'impulsion se conserve.

</details>

### Les masses ne s'ajoutent pas

Mettons bout à bout deux flèches, pour obtenir celle de l'ensemble. Sur une feuille ordinaire, la longueur de la somme est plus petite que la somme des longueurs. Ici, vous devinez&nbsp;: elle est **plus grande**.

Le cas extrême est le plus beau. Prenons deux éclairs, chacun sans masse, qui partent dos à dos. Leurs impulsions se compensent, leurs énergies s'ajoutent. L'ensemble a une énergie $2E$ et une impulsion nulle&nbsp;: il a une masse, $2E$. **Deux choses qui ne pèsent rien, ensemble, pèsent.**

<div class="dyn-fig">
<div class="fig-titre">Ajouter deux flèches</div>
<div class="tq-masse"></div>
<p class="dyn-cap">L'impulsion est à l'horizontale, l'énergie monte. On met les deux flèches bout à bout. La hauteur à laquelle l'hyperbole coupe l'axe vertical est la masse de l'ensemble. Faites aller les deux éclairs dans le même sens, puis en sens contraires.</p>
</div>

Ce n'est pas un jeu d'écriture.

- Une boîte aux parois réfléchissantes remplie de lumière est plus lourde que la même boîte vide. Une tasse de thé chaud pèse un milliardième de gramme de plus que la même tasse froide.
- Un proton contient trois quarks, dont les masses n'expliquent qu'un centième de la sienne. Presque tout le reste est du mouvement et du champ enfermés. Votre poids, à 99&nbsp;%, est de l'agitation.
- En 2012, au CERN, on a mesuré des paires d'éclairs, ajouté leurs flèches et calculé la longueur de la somme. Elle tombait trop souvent sur la même valeur, 125&nbsp;GeV. Personne n'a vu le Higgs. On a vu **la longueur d'une flèche** ([partie&nbsp;20](../tqc17/)).

## Les indices, sans peur

### Une comptabilité

Écrire $t^2-x^2-y^2-z^2$ à chaque ligne est pénible, et l'on oublie les signes. On a donc inventé une notation qui s'en souvient à notre place. Une flèche de l'espace-temps se note avec un indice en haut, $x^\mu$, où $\mu$ vaut 0 pour le temps, puis 1, 2, 3 pour l'espace. On en fait une deuxième version, avec l'indice en bas, où les composantes d'espace ont changé de signe&nbsp;:

<div class="bloc bloc-def">
<div class="bloc-titre">Haut et bas</div>

<p>$$x^\mu=(t,\ \boldsymbol{x}),\qquad x_\mu=(t,-\boldsymbol{x})$$</p>

Un indice qui apparaît deux fois, une fois en haut et une fois en bas, est sommé&nbsp;:

<p>$$x_\mu x^\mu = t^2-\boldsymbol{x}^2$$</p>

</div>

Le tableau qui change les signes, avec $1,-1,-1,-1$ sur sa diagonale, s'appelle la **métrique**. On le note $\eta\_{\mu\nu}$, ou $g\_{\mu\nu}$, et $x\_\mu=\eta\_{\mu\nu}x^\nu$.

Tout l'intérêt tient dans une règle de lecture&nbsp;: **un indice en haut et le même en bas se dévorent. Une expression où il ne reste aucun indice a la même valeur pour tous les observateurs.** Il suffit de regarder une formule pour savoir si elle respecte la relativité. $p\_\mu p^\mu=m^2$&nbsp;: oui. $p^0=m$&nbsp;: non, il reste un indice, et la formule n'est vraie que pour l'observateur qui voit la particule immobile.

### Une onde est un compte

Voici la première récompense. Une onde a une phase&nbsp;: elle compte les crêtes qui sont passées. Si Alice en a compté douze entre deux évènements, Carl en a compté douze aussi. **Un compte ne dépend pas de la vitesse de celui qui compte.** La phase est donc un nombre sans indice. Or celle d'une onde plane, avec une pulsation et un vecteur d'onde, est $\omega t-\boldsymbol{k}\cdot\boldsymbol{x}$. Pour qu'elle soit la même pour tous, $(\omega,\boldsymbol{k})$ doit être une flèche de l'espace-temps, exactement comme $(t,\boldsymbol{x})$&nbsp;:

<p>$$\omega t-\boldsymbol{k}\cdot\boldsymbol{x} = k_\mu x^\mu$$</p>

Nous connaissons déjà une flèche de ce genre, $(E,\boldsymbol{p})$. Planck avait trouvé $E=\hbar\omega$. La géométrie impose alors la suite&nbsp;: $\boldsymbol{p}=\hbar\boldsymbol{k}$. C'est ainsi que Louis de Broglie, en 1923, a deviné que la matière était une onde.

### La dérivée a l'indice en bas

Quand on se déplace un peu, un champ $\phi$ change de ${\mathrm{d}}\phi=\partial\_t\phi\\,{\mathrm{d}} t+\boldsymbol{\nabla}\phi\cdot{\mathrm{d}}\boldsymbol{x}$. Il n'y a **aucun signe moins**&nbsp;: on additionne simplement les changements. Comme ${\mathrm{d}}\phi$ ne dépend de personne, et que ${\mathrm{d}} x^\mu$ a son indice en haut, la dérivée porte naturellement le sien en bas&nbsp;:

<p>$$\partial_\mu=(\partial_t,\ \boldsymbol{\nabla}),\qquad\partial^\mu=(\partial_t,-\boldsymbol{\nabla})$$</p>

Et maintenant, quel est le nombre le plus simple que l'on puisse fabriquer avec les variations d'un champ, et qui soit le même pour tous&nbsp;?

<p>$$\partial_\mu\phi\,\partial^\mu\phi = (\partial_t\phi)^2-(\boldsymbol{\nabla}\phi)^2$$</p>

Regardez-le bien. Vous l'avez déjà rencontré. C'est, à un facteur près, la densité lagrangienne de la corde de guitare de la [partie&nbsp;0](../tqc0/)&nbsp;: l'énergie cinétique moins l'énergie de tension. Le signe moins de «&nbsp;$T-V$&nbsp;» et celui de l'espace-temps sont ici **le même signe**. Nous n'aurons pas à inventer la physique relativiste des champs. Elle était dans la corde.

## À retenir

1. Le temps propre est ce que mesure une montre. Un écho radar suffit à montrer que $\tau^2=t^2-x^2$, et tous les observateurs s'accordent sur ce nombre.
2. Changer d'observateur étire la carte le long d'un rayon de lumière et la comprime le long de l'autre. Les aires ne changent pas.
3. Si $t^2-x^2$ est négatif, l'ordre des évènements dépend de l'observateur. Aucun ne peut donc être la cause de l'autre.
4. La ligne droite est le chemin où l'on vieillit le plus.
5. L'énergie et l'impulsion forment une flèche, de longueur $m$. Les flèches s'ajoutent, les masses non.
6. Une expression où tous les indices sont dévorés est la même pour tous.

<div class="encadre pieges">
<div class="encadre-titre">Pièges</div>

- Une montre en mouvement ne se détraque pas. Elle mesure exactement la longueur de son chemin, et ce chemin est plus court.
- «&nbsp;La masse augmente avec la vitesse&nbsp;» est une vieille façon de parler. Ici, $m$ est la longueur de la flèche et ne change jamais. C'est l'énergie qui augmente.
- La lumière n'a pas de point de vue. On ne peut pas «&nbsp;se mettre à la place d'un photon&nbsp;»&nbsp;: aucune montre ne l'accompagne.
- Beaucoup de livres de relativité générale choisissent les signes opposés, $-t^2+\boldsymbol{x}^2$. La physique est la même, mais ne mélangez pas les deux dans un même calcul.
- $\boldsymbol{p}$ a pour composantes $p^1,p^2,p^3$, avec l'indice **en haut**. Donc $p\_1=-p^1$.

</div>

Pour voir ces idées en mouvement, les pages sur la [relativité restreinte](/physique/relatres/) proposent des vidéos et des animations, dont une simulation des [jumeaux](/physique/relatres/jumeaux/) où le demi-tour est progressif.

**Et maintenant&nbsp;?** Nous avons une balle qui suit la meilleure histoire, des ressorts dont les échelons sont des particules, et une géométrie. Que se passe-t-il si l'on exige que l'onde d'une particule respecte cette géométrie&nbsp;? On écrit $E^2=\boldsymbol{p}^2+m^2$. On prend la racine carrée. Une racine carrée a deux signes, et c'est là que tout s'effondre. C'est la [partie&nbsp;2](../tqc2/).

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../tqc1/">‹ Partie 1</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../tqc2/">Partie 2 ›</a>
</nav>

<script src="/js/legendes.js"></script>
<script src="/js/dynsys.js"></script>
<script src="/js/tqc/commun.js"></script>
<script src="/js/tqc/espace-temps.js"></script>
