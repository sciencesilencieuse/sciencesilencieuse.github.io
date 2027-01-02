+++
title = "Fonctions de Green"
date = 2027-01-01T12:00:00+01:00
weight = 5
csscommun = ["maths.css", "dyn.css", "tqc.css"]
+++

# Fonctions de Green

Le 24 avril 2013, des acousticiens passent un peu plus d'une heure dans Notre-Dame de Paris avec des haut-parleurs et des micros. Ils en rapportent quelques secondes de son&nbsp;: ce que l'on entendrait, d'un endroit donné, si un ballon éclatait dans la nef. Un «&nbsp;pan&nbsp;», et sa longue traîne. Six ans plus tard, la charpente brûle. L'acoustique d'avant l'incendie, elle, est sauvée&nbsp;: avec ces quelques secondes, un ordinateur peut faire chanter dans la cathédrale disparue n'importe quel chœur, enregistré n'importe où.

Comment un seul «&nbsp;pan&nbsp;» peut-il contenir toutes les musiques&nbsp;?

La réponse tient en une phrase&nbsp;: **une musique est une suite de petits coups, et chaque coup traîne derrière lui le même écho.** Cette page prend cette phrase au sérieux. Nous apprendrons d'abord à additionner des échos&nbsp;: c'est le **produit de convolution**. Puis nous chercherons l'écho lui-même, c'est-à-dire la réponse d'un système à un coup unique&nbsp;: c'est sa **fonction de Green**. La même idée fera vibrer une corde, plier un plongeoir, refroidir la Terre et gronder le tonnerre.

## Additionner des traînes&nbsp;: la convolution {#convolution}

### Un comprimé après l'autre

Vous avalez un comprimé. Le médicament passe dans le sang, puis le corps l'élimine&nbsp;: au bout de quelques heures il en reste la moitié, puis le quart, et ainsi de suite. Notons $G(t)$ la fraction encore présente quand le comprimé a l'âge $t$. Avant la prise, bien sûr, $G=0$.

Vous en prenez un deuxième à midi, un troisième le soir. Combien de médicament avez-vous dans le sang à l'instant $t$&nbsp;? Chaque comprimé suit sa propre traîne, sans savoir qu'il y en a d'autres. Celui qui a été avalé à l'instant $t\_1$, avec la dose $f\_1$, a maintenant l'âge $t-t\_1$&nbsp;: il en reste $f\_1\\,G(t-t\_1)$. On additionne&nbsp;:

<p>$$x(t) = f_1\,G(t-t_1)+f_2\,G(t-t_2)+\dots$$</p>

Arrêtez-vous sur cette soustraction, $t-t\_1$. C'est un **âge**&nbsp;: maintenant, moins l'instant de la prise. Toute la convolution est dans ce signe moins.

Remplaçons maintenant les comprimés par une perfusion, qui coule avec le débit $f$. Rien ne change vraiment&nbsp;: pendant le petit intervalle $\mathrm{d}t\'$, il entre la dose $f(t\')\\,\mathrm{d}t\'$. C'est un minuscule comprimé, qui laisse une minuscule traîne. La somme devient une intégrale.

<div class="dyn-fig">
<div class="fig-titre">Chaque coup laisse sa traîne</div>
<div class="gr-coups"></div>
<p class="dyn-cap">En haut, les coups (en rose). En bas, la traîne de chacun (en ocre) et leur somme (en bleu). Faites glisser les coups. Augmentez ensuite leur nombre, à dose totale constante&nbsp;: les marches s'effacent, et la somme devient une courbe lisse.</p>
</div>

<div class="bloc bloc-def">
<div class="bloc-titre">Produit de convolution</div>

<p>$$(f*G)(t) = \int \underbrace{f(t')\,\mathrm{d}t'}_{\small\text{le coup donné en } t'}\;\;\underbrace{G(t-t')}_{\small\text{ce qu'il en reste}}$$</p>

</div>

La source $f$ dit **où et combien**. La réponse $G$ dit **quelle forme**. La recette se lit à voix haute&nbsp;: à chaque instant $t\'$, posez une copie de $G$, multipliez sa hauteur par $f(t\')$, puis additionnez toutes les copies.

Choisissez la «&nbsp;cloche&nbsp;» dans la figure. Une cloche frappée oscille en s'éteignant, et la somme des traînes peut alors monter ou s'annuler, selon le moment des coups. Nous y reviendrons avec une balançoire.

### La même somme, vue de l'arrivée

Jusqu'ici, nous avons suivi chaque comprimé vers son avenir. Changeons de place. Nous sommes l'infirmier qui fait la prise de sang, à l'instant $t$. Nous nous retournons, et nous regardons **vers le passé**. À chaque instant passé $t\'$, deux questions&nbsp;: combien est entré à ce moment-là&nbsp;? et combien en reste-t-il&nbsp;? Ce qui vient d'entrer compte presque entièrement. Ce qui date d'hier ne compte presque plus.

Le poids $G(t-t\')$, vu comme une fonction de $t\'$, est donc la courbe $G$ **à l'envers**&nbsp;: haute juste avant maintenant, elle s'affaisse quand on remonte le temps. Voilà le fameux retournement qui rend la convolution si mystérieuse dans les livres. Il n'a rien d'une astuce. C'est ce que l'on voit quand on regarde derrière soi.

Et quand l'heure tourne, ce regard avance avec nous. Il glisse le long de la source comme une fenêtre.

<div class="dyn-fig">
<div class="fig-titre">La fenêtre qui glisse</div>
<div class="gr-glisse"></div>
<p class="dyn-cap">En haut, la source (en rose), et la fenêtre (en ocre)&nbsp;: la réponse $G$, retournée vers le passé. Là où les deux se recouvrent, on multiplie. L'aire pleine est la valeur de la somme à cet instant, reportée en bleu. Faites glisser l'instant, ou laissez-le courir.</p>
</div>

Essayez la fenêtre «&nbsp;moyenne&nbsp;». À chaque instant, elle pèse également tout le passé récent et oublie le reste&nbsp;: c'est la moyenne glissante des courbes de température ou d'épidémie. Elle arrondit les angles et gomme les détails plus courts qu'elle. Essayez aussi l'«&nbsp;écho&nbsp;»&nbsp;: la source se répète, plus faible, un peu plus tard. Moyenner, retarder, résonner, oublier&nbsp;: c'est à chaque fois la même opération, et seule la fenêtre change.

Les deux lectures donnent évidemment le même nombre. La première suit un coup et distribue ses effets. La seconde choisit un effet et rassemble ses causes. Il est bon de savoir passer de l'une à l'autre.

### Un pinceau

Rien n'obligeait $t$ à être un temps. Photographiez une étoile avec un objectif mal réglé. Ce point de lumière devient une tache. Une deuxième étoile donne la même tache, ailleurs. L'image entière est la somme de toutes ces taches, une par point de la scène&nbsp;: **un flou est une convolution.**

C'est exactement ce que fait un pinceau. La main dit où passer, le pinceau dit quelle forme déposer.

<div class="dyn-fig">
<div class="fig-titre">Le pinceau</div>
<div class="gr-pinceau"></div>
<p class="dyn-cap">À gauche, la scène, faite de points. Dessinez-y à la souris ou au doigt. À droite, ce que donne l'appareil photo&nbsp;: chaque point y est remplacé par la tache choisie.</p>
</div>

Un disque, c'est un mauvais réglage&nbsp;: la tache a la forme du diaphragme, et un diaphragme découpé en cœur donne des lumières en cœur. Un trait, c'est un appareil qui a bougé. Deux points, c'est le reflet dans un double vitrage. Pour connaître le défaut d'un appareil, il suffit donc de lui montrer **un seul point**.

Sur un écran, la photo est un tableau de nombres, et la tache un tableau plus petit. La page [Images et matrices](../../../info/algorithmique/images/#convolution) fait ce calcul case par case, puis ose des taches que la lumière ne permet pas, avec des nombres négatifs. Elles ne floutent plus&nbsp;: elles accentuent les détails, ou ne gardent que les contours.

<div class="encadre anecdote">
<div class="encadre-titre">Hubble et ses étoiles à halo</div>

En 1990, le télescope spatial Hubble envoie ses premières images, et elles sont floues. Le miroir a été poli avec beaucoup de soin, mais selon une forme très légèrement fausse. Plus de 80&nbsp;% de la lumière d'une étoile s'étale dans un halo. Or une étoile est un point&nbsp;: son image montre la tache elle-même. Connaissant la tache, les astronomes ont entrepris de la retirer par le calcul, de «&nbsp;dé-convoluer&nbsp;» les images, en attendant la réparation de décembre 1993. Plus bas, nous verrons pourquoi [ce n'est pas si simple](#fourier).

</div>

### Ce que l'on sait dès qu'on la reconnaît

<div class="bloc bloc-prop">
<div class="bloc-titre">Règles de la convolution</div>

- L'ordre ne compte pas&nbsp;: $f\*G=G\*f$.
- On peut regrouper&nbsp;: $(f\*G)\*H=f\*(G\*H)$. Deux flous successifs n'en font qu'un.
- L'aire de $f\*G$ est le produit des deux aires.
- Dériver l'une ou l'autre, c'est dériver le tout&nbsp;: $(f\*G)\'=f\'\*G=f\*G\'$.

</div>

La première règle surprend, puisque $f$ et $G$ jouaient des rôles si différents. Repérez chaque coup non plus par son heure $t\'$, mais par son âge $s=t-t\'$. Alors $t\'=t-s$, et la somme $\int f(t\')\\,G(t-t\')\\,\mathrm{d}t\'$ devient $\int G(s)\\,f(t-s)\\,\mathrm{d}s$. Ce sont les mêmes termes, comptés dans l'autre sens. Peindre un cœur avec un pinceau rond, ou un rond avec un pinceau en cœur, laisse la même tache.

<details class="encadre">
<summary class="encadre-titre">Des dés, des chiffres et des polynômes</summary>

Lancez deux dés. Comment obtenir un total de $7$&nbsp;? Le premier donne $j$, et il faut que le second donne $7-j$&nbsp;:

<p>$$P(7) = \sum_j p(j)\;q(7-j)$$</p>

On reconnaît la soustraction&nbsp;: la loi d'une somme est la convolution des lois. Le second dé «&nbsp;floute&nbsp;» le résultat du premier. Ajoutez un troisième dé, un quatrième&nbsp;: à force de flous successifs, toutes les lois finissent par prendre la même forme, celle d'une [cloche](../../proba/lois/#loi-normale).

Même calcul pour $12\times 13$. Le chiffre des dizaines rassemble tous les produits dont les rangs s'additionnent pour faire $1$&nbsp;: $1\times3+2\times1=5$. Multiplier deux nombres, ou [deux polynômes](../fft/), c'est convoluer leurs chiffres, puis s'occuper des retenues.

</details>

Pour qu'un système réponde par une convolution, deux conditions suffisent. Il doit être **linéaire**&nbsp;: les effets s'ajoutent, et un coup double fait un effet double. Et il doit être **le même partout**&nbsp;: le coup de demain aura la même traîne que le coup d'aujourd'hui. Nous verrons ce qui se passe quand la seconde condition tombe. Quand c'est la première, tout est perdu. C'est le cas de l'alcool&nbsp;: le foie en élimine à peu près la même quantité par heure, quelle que soit la quantité présente. Deux verres ne font pas deux fois la traîne d'un verre, et il serait faux d'additionner.

## Le coup parfait {#dirac}

Nous parlons de «&nbsp;coup&nbsp;» depuis le début. Mais qu'est-ce qu'un coup&nbsp;? Accrochez une masse à un ressort, et poussez-la. Une poussée longue et douce ne fait pas la même chose qu'un coup de marteau. Gardons pourtant la même **quantité de poussée**, c'est-à-dire la même aire $\int F\\,\mathrm{d}t$, et donnons-la de plus en plus vite.

<div class="dyn-fig">
<div class="fig-titre">De la poussée au coup de marteau</div>
<div class="gr-dirac"></div>
<p class="dyn-cap">En rose, la force, d'aire toujours égale à $1$. En bleu, le mouvement de la masse. En pointillé, sa limite. Le temps est compté en périodes du ressort.</p>
</div>

En dessous d'un dixième de période, la courbe ne bouge presque plus. Que le marteau frappe pendant un centième ou un millième de période, le ressort n'y voit aucune différence&nbsp;: il n'a pas eu le temps de bouger. La forme du coup ne compte pas, sa force maximale non plus. **Seule compte l'aire.** On a donc le droit d'inventer un coup idéal, d'aire $1$ et de durée nulle. C'est la **fonction delta de Dirac**, $\delta(t)$, que l'on dessine comme une flèche.

Aucune fonction ordinaire ne fait cela. Mais nous n'avons pas besoin de connaître sa hauteur. Il suffit de savoir ce qu'elle fait quand on la glisse dans une somme&nbsp;: elle est nulle partout, sauf en un instant, et là elle compte pour $1$. Elle ne retient donc qu'une valeur.

<div class="bloc bloc-def">
<div class="bloc-titre">Delta de Dirac</div>

Pour toute fonction $f$ continue,

<p>$$\int f(t')\;\delta(t-t')\,\mathrm{d}t' = f(t)$$</p>

</div>

Relisez cette formule avec les yeux de la section précédente. Elle dit deux choses. La première&nbsp;: $f\*\delta=f$. Peindre avec un pinceau infiniment fin reproduit le dessin, et $\delta$ est le «&nbsp;$1$&nbsp;» de la convolution. La seconde est la clé de toute la page&nbsp;: n'importe quelle source $f$ est une rangée de coups $\delta(t-t\')$, chacun avec sa force $f(t\')\\,\mathrm{d}t\'$. **Qui sait répondre à un coup sait répondre à tout.**

<div class="encadre anecdote">
<div class="encadre-titre">Faut-il comprendre la digestion pour dîner&nbsp;?</div>

Ce coup idéal porte le nom de Paul Dirac, qui s'en sert à la fin des années 1920 pour la mécanique quantique. Il avait pourtant déjà servi trente ans plus tôt. Oliver Heaviside, télégraphiste autodidacte, envoie des impulsions dans des câbles, et manie tranquillement une fonction «&nbsp;tout entière concentrée en $t=0$, de total $1$&nbsp;». Les mathématiciens de Cambridge s'étranglent devant ses calculs sans démonstration. Il répond en demandant s'il doit refuser son dîner parce qu'il ne comprend pas entièrement la digestion. La démonstration viendra vers 1950, avec les distributions de Laurent Schwartz.

</div>

## La fonction de Green {#green}

Un physicien a rarement la réponse sous la main. Il a une **équation**. La masse $m$ au bout de son ressort, par exemple, obéit à

<p>$$m\,\ddot{x}+2m\gamma\,\dot{x}+m\omega_0^2\,x = f(t)$$</p>

À droite, ce que l'on impose&nbsp;: la force. À gauche, tout ce que le système fait de sa position $x$. Écrivons cela en abrégé $\hat{L}x=f$. L'**opérateur** $\hat{L}$ est une machine qui, à partir du mouvement, retrouve la force qu'il a fallu exercer. Nous voulons faire le chemin inverse, de la force vers le mouvement. Commençons par la plus simple des forces.

<div class="bloc bloc-def">
<div class="bloc-titre">Fonction de Green</div>

La fonction de Green de $\hat{L}$ est la réponse à un coup unité&nbsp;:

<p>$$\hat{L}\,G = \delta$$</p>

La réponse à une source quelconque est alors la somme des réponses à tous ses coups. Si le système est le même partout,

<p>$$\hat{L}\,x = f \quad\Longrightarrow\quad x = f*G$$</p>

</div>

On résout une seule fois, pour un seul coup, et l'on est quitte avec toutes les sources possibles.

### Frapper, puis lâcher {#saut}

Comment trouver $G$&nbsp;? L'équation avec $\delta$ a l'air plus effrayante que l'autre. Elle est en fait beaucoup plus simple, car **il n'y a presque jamais de force**. Avant le coup, rien. Après le coup, rien non plus&nbsp;: le système est libre, et l'on connaît ses mouvements libres. Il reste à savoir ce qui se passe à l'instant du coup.

Pour le comprimé, c'est immédiat. La quantité $x$ passe d'un coup de $0$ à $1$, puis s'élimine&nbsp;: $G=\mathrm{e}^{-t/\tau}$, où la durée $\tau$ mesure la lenteur de l'élimination.

Pour la masse, un coup de marteau ne la téléporte pas. Il lui donne de la **vitesse**. Pendant le choc, si bref, ni le ressort ni le frottement n'ont le temps d'agir&nbsp;: toute la poussée $\int F\\,\mathrm{d}t=1$ passe dans la quantité de mouvement $m\dot{x}$. La vitesse saute donc de $0$ à $1/m$. Ensuite la masse oscille librement, à sa pulsation $\omega=\sqrt{\omega\_0^2-\gamma^2}$, en s'amortissant. Le seul mouvement libre qui parte de $0$ avec la vitesse $1/m$ est

<p>$$G(t) = \frac{1}{m\omega}\,\mathrm{e}^{-\gamma t}\sin\omega t\qquad (t\gt 0)$$</p>

Nous n'avons résolu aucune équation compliquée. Nous avons frappé, puis lâché.

<div class="schema">
<div class="sch-wrap">
<div class="sch-fig" style="--w:212px">
<p style="margin:0 0 .4em;text-align:center"><b>Le comprimé</b></p>
<div style="position:relative"><svg viewBox="0 0 212 150" role="img" aria-label="La réponse est nulle, saute à un, puis décroît." style="display:block;width:100%;height:auto"><polyline points="8.0,112.0 202.5,112.0" fill="none" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><polygon points="206.0,112.0 197.2,115.6 197.2,108.4" fill="#94A3B8"/><polyline points="12.0,112.0 56.0,112.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polyline points="56.0,112.0 56.0,36.0" fill="none" stroke="#970E53" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="5 4"/><polyline points="56.0,36.0 57.6,38.5 59.2,40.9 60.8,43.2 62.4,45.5 64.0,47.7 65.6,49.8 67.2,51.8 68.8,53.8 70.4,55.7 72.0,57.5 73.6,59.3 75.2,61.1 76.8,62.7 78.4,64.3 80.0,65.9 81.6,67.4 83.2,68.9 84.8,70.3 86.4,71.7 88.0,73.0 89.6,74.3 91.2,75.5 92.8,76.7 94.4,77.9 96.0,79.0 97.6,80.1 99.2,81.1 100.8,82.1 102.4,83.1 104.0,84.0 105.6,85.0 107.2,85.8 108.8,86.7 110.4,87.5 112.0,88.3 113.6,89.1 115.2,89.9 116.8,90.6 118.4,91.3 120.0,92.0 121.6,92.6 123.2,93.3 124.8,93.9 126.4,94.5 128.0,95.0 129.6,95.6 131.2,96.1 132.8,96.7 134.4,97.2 136.0,97.6 137.6,98.1 139.2,98.6 140.8,99.0 142.4,99.4 144.0,99.8 145.6,100.2 147.2,100.6 148.8,101.0 150.4,101.4 152.0,101.7 153.6,102.1 155.2,102.4 156.8,102.7 158.4,103.0 160.0,103.3 161.6,103.6 163.2,103.9 164.8,104.1 166.4,104.4 168.0,104.6 169.6,104.9 171.2,105.1 172.8,105.3 174.4,105.6 176.0,105.8 177.6,106.0 179.2,106.2 180.8,106.4 182.4,106.5 184.0,106.7 185.6,106.9 187.2,107.1 188.8,107.2 190.4,107.4 192.0,107.5 193.6,107.7 195.2,107.8 196.8,108.0 198.4,108.1 200.0,108.2" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polyline points="56.0,146.0 56.0,121.2" fill="none" stroke="#970E53" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><polygon points="56.0,117.0 60.3,127.5 51.7,127.5" fill="#970E53"/></svg><span class="sch-l s" style="left:30.2%;top:17.3%;color:#970E53">saut de $1$</span><span class="sch-l e" style="left:94.3%;top:85.3%;color:#475569">$t$</span></div>
<p style="margin:.3em 0 0;text-align:center">$\dot{x}+\frac{x}{\tau}=\delta$</p>
</div>
<div class="sch-fig" style="--w:212px">
<p style="margin:0 0 .4em;text-align:center"><b>Le ressort</b></p>
<div style="position:relative"><svg viewBox="0 0 212 150" role="img" aria-label="La réponse part de zéro avec une pente brusque, puis oscille en s’amortissant." style="display:block;width:100%;height:auto"><polyline points="8.0,76.0 202.5,76.0" fill="none" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><polygon points="206.0,76.0 197.2,79.6 197.2,72.4" fill="#94A3B8"/><polyline points="12.0,76.0 40.0,76.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polyline points="40.0,76.0 41.0,72.0 42.0,68.2 43.0,64.5 44.0,60.9 45.0,57.5 46.0,54.3 47.0,51.3 48.0,48.5 49.0,46.0 50.0,43.6 51.0,41.5 52.0,39.7 53.0,38.1 54.0,36.8 55.0,35.8 56.0,35.0 57.0,34.4 58.0,34.2 59.0,34.1 60.0,34.4 61.0,34.9 62.0,35.6 63.0,36.5 64.0,37.7 65.0,39.0 66.0,40.6 67.0,42.3 68.0,44.2 69.0,46.2 70.0,48.4 71.0,50.7 72.0,53.1 73.0,55.6 74.0,58.1 75.0,60.7 76.0,63.3 77.0,66.0 78.0,68.6 79.0,71.2 80.0,73.8 81.0,76.4 82.0,78.9 83.0,81.3 84.0,83.7 85.0,85.9 86.0,88.1 87.0,90.1 88.0,92.0 89.0,93.7 90.0,95.3 91.0,96.8 92.0,98.1 93.0,99.2 94.0,100.2 95.0,101.0 96.0,101.7 97.0,102.1 98.0,102.4 99.0,102.6 100.0,102.6 101.0,102.4 102.0,102.1 103.0,101.6 104.0,101.0 105.0,100.2 106.0,99.3 107.0,98.3 108.0,97.2 109.0,96.0 110.0,94.7 111.0,93.3 112.0,91.8 113.0,90.3 114.0,88.7 115.0,87.1 116.0,85.5 117.0,83.8 118.0,82.1 119.0,80.4 120.0,78.8 121.0,77.1 122.0,75.5 123.0,73.9 124.0,72.4 125.0,70.9 126.0,69.5 127.0,68.1 128.0,66.9 129.0,65.7 130.0,64.6 131.0,63.6 132.0,62.7 133.0,61.9 134.0,61.1 135.0,60.5 136.0,60.0 137.0,59.6 138.0,59.4 139.0,59.2 140.0,59.1 141.0,59.1 142.0,59.3 143.0,59.5 144.0,59.8 145.0,60.2 146.0,60.7 147.0,61.3 148.0,61.9 149.0,62.6 150.0,63.4 151.0,64.3 152.0,65.2 153.0,66.1 154.0,67.1 155.0,68.1 156.0,69.1 157.0,70.2 158.0,71.2 159.0,72.3 160.0,73.4 161.0,74.4 162.0,75.5 163.0,76.5 164.0,77.5 165.0,78.5 166.0,79.4 167.0,80.3 168.0,81.1 169.0,81.9 170.0,82.7 171.0,83.4 172.0,84.0 173.0,84.6 174.0,85.1 175.0,85.5 176.0,85.9 177.0,86.2 178.0,86.4 179.0,86.6 180.0,86.7 181.0,86.7 182.0,86.7 183.0,86.6 184.0,86.5 185.0,86.3 186.0,86.0 187.0,85.7 188.0,85.3 189.0,84.9 190.0,84.4 191.0,83.9 192.0,83.4 193.0,82.8 194.0,82.2 195.0,81.6 196.0,80.9 197.0,80.3 198.0,79.6 199.0,78.9 200.0,78.2" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polyline points="40.0,76.0 61.0,-8.0" fill="none" stroke="#970E53" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="5 4"/><polyline points="40.0,114.0 40.0,85.2" fill="none" stroke="#970E53" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><polygon points="40.0,81.0 44.3,91.5 35.7,91.5" fill="#970E53"/></svg><span class="sch-l s" style="left:33.0%;top:10.7%;color:#970E53">pente $\frac1m$</span><span class="sch-l e" style="left:94.3%;top:61.3%;color:#475569">$t$</span></div>
<p style="margin:.3em 0 0;text-align:center">$m\ddot{x}+\dots=\delta$</p>
</div>
<div class="sch-fig" style="--w:212px">
<p style="margin:0 0 .4em;text-align:center"><b>La corde</b></p>
<div style="position:relative"><svg viewBox="0 0 212 150" role="img" aria-label="Une corde en forme de tente renversée, avec une cassure sous le poids." style="display:block;width:100%;height:auto"><rect x="8" y="30" width="8" height="92" rx="2" fill="#94A3B8"/><rect x="196" y="30" width="8" height="92" rx="2" fill="#94A3B8"/><polyline points="16.0,40.0 196.0,40.0" fill="none" stroke="#94A3B8" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="5 5"/><polyline points="82.0,102.0 122.9,140.4" fill="none" stroke="#970E53" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="5 4"/><polyline points="16.0,40.0 82.0,102.0 196.0,40.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polyline points="82.0,52.0 82.0,91.8" fill="none" stroke="#970E53" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><polygon points="82.0,96.0 77.7,85.5 86.3,85.5" fill="#970E53"/></svg><span class="sch-l s" style="left:58.5%;top:76.0%;color:#970E53">cassure</span><span class="sch-l" style="left:38.7%;top:17.3%;color:#475569">$x'$</span></div>
<p style="margin:.3em 0 0;text-align:center">$-T\,u''=\delta$</p>
</div>
</div>
<p class="schema-cap">Trois coups, en rose. L'équation d'ordre un fait sauter la valeur. Les deux équations d'ordre deux ne font sauter que la pente.</p>
</div>

La règle est générale. Un $\delta$ est la dérivée d'une marche&nbsp;: versez d'un coup un litre d'eau dans une bassine, le niveau saute, et le débit est un pic. C'est donc la dérivée **la plus haute** de l'équation qui doit fabriquer le pic, et c'est celle d'en dessous qui saute. Avec une équation d'ordre un, $G$ saute. Avec une équation d'ordre deux, $G$ est continue et c'est sa pente qui saute.

<div class="encadre anecdote">
<div class="encadre-titre">Le livre introuvable</div>

George Green tient le moulin à vent de son père, près de Nottingham, et n'est guère allé à l'école. En 1828, il publie par souscription un *Essai* sur l'électricité et le magnétisme, où se trouve l'idée de cette page. Personne ne le remarque. Il meurt en 1841. Un étudiant de Cambridge, William Thomson, le futur lord Kelvin, tombe un jour sur une note de bas de page qui cite l'*Essai*. Il le cherche longtemps en vain. En janvier 1845, juste avant de partir pour Paris, il en parle à son répétiteur, Hopkins… qui en avait des exemplaires sur ses étagères. À Paris, Thomson montre le texte à Liouville et à Sturm. Ce dernier, dit-on, y découvre avec émoi ses propres résultats, publiés avant lui par un meunier.

</div>

### La balançoire {#balancoire}

Poussez une balançoire une fois&nbsp;: elle oscille en s'amortissant. C'est $G$. Poussez-la encore, et encore, à intervalles réguliers. Le mouvement est la somme des traînes de toutes vos poussées, décalées les unes par rapport aux autres. Tout dépend donc de ce décalage.

<div class="dyn-fig">
<div class="fig-titre">Huit poussées</div>
<div class="gr-balancoire"></div>
<p class="dyn-cap">Chaque ligne ocre est la réponse à une seule poussée. En bleu, leur somme. Réglez l'intervalle entre les poussées, compté en périodes de la balançoire, et comparez les bosses d'une ligne à l'autre.</p>
</div>

À une poussée par période, toutes les bosses s'alignent, et la somme grimpe. À une poussée toutes les demi-périodes, chaque réponse contredit la précédente, et il ne se passe presque rien. Poussez enfin une fois sur deux&nbsp;: les bosses s'alignent encore, et cela marche aussi. La **résonance** n'est pas une propriété mystérieuse de la balançoire. C'est une addition où tous les termes ont le même signe.

Un immeuble pendant un tremblement de terre ne fait rien d'autre. Le sol lui donne une suite de coups désordonnés, chacun laisse sa traîne, et les ingénieurs calculent la somme. Ils l'appellent l'intégrale de Duhamel. C'est une convolution.

## Le tableau de toutes les réponses {#matrice}

Enfilons trois perles, régulièrement espacées, sur un fil tendu entre deux poteaux, et appuyons dessus avec trois forces $f\_1,f\_2,f\_3$. De combien descend chacune&nbsp;?

Une perle qui descend de $u\_2$ est retenue par ses deux voisines. Le fil de gauche tire d'autant plus fort que la différence $u\_2-u\_1$ est grande, celui de droite de même avec $u\_2-u\_3$. En choisissant bien les unités, l'équilibre s'écrit $2u\_2-u\_1-u\_3=f\_2$. Et de même pour les deux autres, qui ont un poteau immobile pour voisin&nbsp;:

<p>$$\underbrace{\begin{pmatrix}2&-1&0\\-1&2&-1\\0&-1&2\end{pmatrix}}_{\small L}\begin{pmatrix}u_1\\u_2\\u_3\end{pmatrix} = \begin{pmatrix}f_1\\f_2\\f_3\end{pmatrix}$$</p>

Pour trouver $u$, on inverse la matrice&nbsp;:

<p>$$L^{-1} = \frac14\begin{pmatrix}3&2&1\\2&4&2\\1&2&3\end{pmatrix}$$</p>

Regardez maintenant les colonnes. La première, $(3,2,1)$, est la réponse à $f=(1,0,0)$&nbsp;: un poids unité sur la première perle, rien ailleurs. La deuxième est la réponse à un poids sur la deuxième perle. Dessinons-les.

<div class="schema">
<div class="sch-wrap">
<div class="sch-fig" style="--w:212px">
<p style="margin:0 0 .4em;text-align:center"><b>Colonne 1</b></p>
<div style="position:relative"><svg viewBox="0 0 212 146" role="img" aria-label="Trois perles sur un fil ; la perle 1 porte le poids." style="display:block;width:100%;height:auto"><radialGradient id="pe0" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#7FB2DA"/><stop offset=".55" stop-color="#004D80"/><stop offset="1" stop-color="#004D80"/></radialGradient><radialGradient id="pp0" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#E39ABB"/><stop offset=".55" stop-color="#970E53"/><stop offset="1" stop-color="#970E53"/></radialGradient><rect x="8" y="24" width="8" height="74" rx="2" fill="#94A3B8"/><rect x="196" y="24" width="8" height="74" rx="2" fill="#94A3B8"/><polyline points="16.0,34.0 196.0,34.0" fill="none" stroke="#94A3B8" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="5 5"/><polyline points="16.0,34.0 61.0,85.0 106.0,68.0 151.0,51.0 196.0,34.0" fill="none" stroke="#004D80" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="61.0" cy="85.0" r="10" fill="url(#pp0)"/><circle cx="106.0" cy="68.0" r="8" fill="url(#pe0)"/><circle cx="151.0" cy="51.0" r="8" fill="url(#pe0)"/><polyline points="61.0,4.0 61.0,25.8" fill="none" stroke="#970E53" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><polygon points="61.0,30.0 56.7,19.5 65.3,19.5" fill="#970E53"/></svg><span class="sch-l" style="left:28.8%;top:76.0%;color:#970E53">$\frac{3}{4}$</span><span class="sch-l" style="left:50.0%;top:61.0%;color:#004D80">$\frac{2}{4}$</span><span class="sch-l" style="left:71.2%;top:49.3%;color:#004D80">$\frac{1}{4}$</span></div>
</div>
<div class="sch-fig" style="--w:212px">
<p style="margin:0 0 .4em;text-align:center"><b>Colonne 2</b></p>
<div style="position:relative"><svg viewBox="0 0 212 146" role="img" aria-label="Trois perles sur un fil ; la perle 2 porte le poids." style="display:block;width:100%;height:auto"><radialGradient id="pe1" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#7FB2DA"/><stop offset=".55" stop-color="#004D80"/><stop offset="1" stop-color="#004D80"/></radialGradient><radialGradient id="pp1" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#E39ABB"/><stop offset=".55" stop-color="#970E53"/><stop offset="1" stop-color="#970E53"/></radialGradient><rect x="8" y="24" width="8" height="74" rx="2" fill="#94A3B8"/><rect x="196" y="24" width="8" height="74" rx="2" fill="#94A3B8"/><polyline points="16.0,34.0 196.0,34.0" fill="none" stroke="#94A3B8" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="5 5"/><polyline points="16.0,34.0 61.0,68.0 106.0,102.0 151.0,68.0 196.0,34.0" fill="none" stroke="#004D80" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="61.0" cy="68.0" r="8" fill="url(#pe1)"/><circle cx="106.0" cy="102.0" r="10" fill="url(#pp1)"/><circle cx="151.0" cy="68.0" r="8" fill="url(#pe1)"/><polyline points="106.0,4.0 106.0,25.8" fill="none" stroke="#970E53" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><polygon points="106.0,30.0 101.7,19.5 110.3,19.5" fill="#970E53"/></svg><span class="sch-l" style="left:28.8%;top:61.0%;color:#004D80">$\frac{2}{4}$</span><span class="sch-l" style="left:50.0%;top:87.7%;color:#970E53">$1$</span><span class="sch-l" style="left:71.2%;top:61.0%;color:#004D80">$\frac{2}{4}$</span></div>
</div>
<div class="sch-fig" style="--w:212px">
<p style="margin:0 0 .4em;text-align:center"><b>Colonne 3</b></p>
<div style="position:relative"><svg viewBox="0 0 212 146" role="img" aria-label="Trois perles sur un fil ; la perle 3 porte le poids." style="display:block;width:100%;height:auto"><radialGradient id="pe2" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#7FB2DA"/><stop offset=".55" stop-color="#004D80"/><stop offset="1" stop-color="#004D80"/></radialGradient><radialGradient id="pp2" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#E39ABB"/><stop offset=".55" stop-color="#970E53"/><stop offset="1" stop-color="#970E53"/></radialGradient><rect x="8" y="24" width="8" height="74" rx="2" fill="#94A3B8"/><rect x="196" y="24" width="8" height="74" rx="2" fill="#94A3B8"/><polyline points="16.0,34.0 196.0,34.0" fill="none" stroke="#94A3B8" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="5 5"/><polyline points="16.0,34.0 61.0,51.0 106.0,68.0 151.0,85.0 196.0,34.0" fill="none" stroke="#004D80" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="61.0" cy="51.0" r="8" fill="url(#pe2)"/><circle cx="106.0" cy="68.0" r="8" fill="url(#pe2)"/><circle cx="151.0" cy="85.0" r="10" fill="url(#pp2)"/><polyline points="151.0,4.0 151.0,25.8" fill="none" stroke="#970E53" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><polygon points="151.0,30.0 146.7,19.5 155.3,19.5" fill="#970E53"/></svg><span class="sch-l" style="left:28.8%;top:49.3%;color:#004D80">$\frac{1}{4}$</span><span class="sch-l" style="left:50.0%;top:61.0%;color:#004D80">$\frac{2}{4}$</span><span class="sch-l" style="left:71.2%;top:76.0%;color:#970E53">$\frac{3}{4}$</span></div>
</div>
</div>
<p class="schema-cap">Les trois colonnes de $L^{-1}$. La perle rose porte un poids unité, les deux autres suivent. Chaque colonne dessine une tente.</p>
</div>

Chaque colonne est la réponse à un coup. **La matrice inverse est le tableau de toutes les fonctions de Green.** Et l'équation $\hat{L}G=\delta$ se lit tout simplement $L\\,L^{-1}=1$&nbsp;: la matrice identité, avec ses $1$ sur la diagonale et des $0$ partout ailleurs, est un $\delta$ pour perles.

Mettez mille perles, puis une infinité. Le tableau devient une fonction de deux variables, $G(x,x\')$&nbsp;: la ligne $x$ dit où l'on regarde, la colonne $x\'$ dit où l'on appuie. Entre deux poteaux distants de $1$, avec une tension $T$, les colonnes sont des tentes&nbsp;:

<p>$$G(x,x') = \frac1T\begin{cases} x\,(1-x') & \text{si } x\le x'\\ x'\,(1-x) & \text{si } x\ge x'\end{cases}$$</p>

La [partie sur les propagateurs](../../../physique/tqc/gifted_amateur/tqc6/#un-coup-puis-tous-les-autres) montre comment trouver cette formule en équilibrant les forces, et permet de suspendre toute une lessive à la corde.

Vous voyez aussi ce que devient la convolution. Près d'un poteau, la tente est de travers&nbsp;; au milieu, elle est symétrique. Le système n'est **pas le même partout**, et une copie décalée ne suffit plus. Il faut garder les deux variables, et la formule générale&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">La réponse à une source quelconque</div>

<p>$$u(x) = \int G(x,x')\,f(x')\,\mathrm{d}x'$$</p>

Si rien ne distingue un endroit d'un autre, $G$ ne dépend que de l'écart $x-x\'$, et c'est une convolution.

</div>

### Échanger le poids et la règle {#reciprocite}

Le tableau des perles cache une surprise&nbsp;: il est symétrique. Un poids sur la première perle fait descendre la troisième de $\frac14$. Un poids sur la troisième fait descendre la première de $\frac14$. Sur une corde, cela se devine. Sur un plongeoir, beaucoup moins&nbsp;: un bout est encastré, l'autre est libre, et rien ne se ressemble.

<div class="dyn-fig">
<div class="fig-titre">Le plongeoir</div>
<div class="gr-plongeoir"></div>
<p class="dyn-cap">Le poids (en rose) fait plier la planche. La règle (en vert) mesure de combien elle descend à un autre endroit. Placez-les où vous voulez, puis échangez-les. La planche change complètement de forme, mais pas la mesure.</p>
</div>

<div class="bloc bloc-theo">
<div class="bloc-titre">Réciprocité de Maxwell-Betti</div>

<p>$$G(x,x') = G(x',x)$$</p>

Appuyer ici et mesurer là, ou l'inverse, donne le même résultat.

</div>

<details class="encadre calcul">
<summary class="encadre-titre">Pourquoi&nbsp;? Une histoire d'énergie</summary>

Posons lentement un poids unité en $a$, puis un autre en $b$, et comptons le travail fourni.

Le premier poids enfonce la planche de $G(a,a)$. Comme elle résiste de plus en plus, la force moyenne est la moitié du poids, et le travail vaut $\frac12G(a,a)$. Le second enfonce la planche en $b$, pour un travail $\frac12G(b,b)$. Mais pendant ce temps, le premier poids, déjà en place, descend encore de $G(a,b)$, et travaille d'autant. Total&nbsp;:

<p>$$\tfrac12G(a,a)+\tfrac12G(b,b)+G(a,b)$$</p>

Recommençons en posant d'abord $b$, puis $a$. Le même raisonnement donne

<p>$$\tfrac12G(b,b)+\tfrac12G(a,a)+G(b,a)$$</p>

À la fin, la planche a la même forme dans les deux cas. Elle contient la même énergie élastique, donc les deux totaux sont égaux. Il reste $G(a,b)=G(b,a)$.

</details>

Cette symétrie rend des services. Pour savoir comment le milieu d'un pont réagit à un camion, à tous les endroits où il peut se trouver, on n'a pas besoin de promener le camion avec le capteur&nbsp;: il suffit de charger une fois le milieu, et de relever la forme du pont. En acoustique aussi&nbsp;: dans une pièce au repos, si vous entendez quelqu'un, il vous entend, même derrière un angle, même avec dix échos.

## Quand il y a un bord&nbsp;: les fantômes {#images}

Un poteau, un mur, une plaque de métal&nbsp;: un bord change la réponse. Faut-il tout recommencer&nbsp;? Regardez une bosse arriver au bout d'une corde attachée à un mur. Elle revient, à l'envers. Comme si elle avait croisé, pile au mur, une autre bosse venue de derrière.

Prenons ce «&nbsp;comme si&nbsp;» au sérieux. Supprimons le mur, prolongeons la corde de l'autre côté, et donnons là-bas, en même temps que le vrai coup, un coup opposé, à la même distance. Par symétrie, les deux ondes s'annulent toujours à l'emplacement du mur. La corde y reste immobile&nbsp;: elle **est** attachée. De notre côté, tout se passe exactement comme avec un mur.

<div class="dyn-fig">
<div class="fig-titre">La bosse et son fantôme</div>
<div class="gr-fantome"></div>
<p class="dyn-cap">À gauche du mur, la vraie corde (en bleu). À droite, le monde fantôme. En ocre, l'onde du vrai coup et celle du coup fantôme, chacune sans se soucier du mur. La corde est leur somme. Déplacez le coup, ou libérez le bout de la corde&nbsp;: le fantôme n'est alors plus renversé.</p>
</div>

<div class="bloc bloc-prop">
<div class="bloc-titre">Méthode des images</div>

Devant un bord plan, la fonction de Green est celle de l'espace sans bord, plus celle d'une source fantôme, symétrique de la vraie. On choisit le signe du fantôme pour que la condition au bord soit respectée.

</div>

Une charge électrique devant une plaque de métal voit ainsi son reflet, de charge opposée, et elle est attirée par lui. Votre voix contre une falaise vous revient comme si un jumeau, derrière la paroi, avait crié au même moment. Entre deux murs parallèles, les fantômes ont eux-mêmes des fantômes, comme dans deux miroirs face à face&nbsp;: c'est la réverbération, et la longue traîne de Notre-Dame n'est pas autre chose, avec beaucoup de murs.

## La goutte qui s'étale {#chaleur}

Déposez une goutte d'encre dans une eau parfaitement immobile. Chaque molécule d'encre est bousculée au hasard, un pas à gauche, un pas à droite. Où est-elle après $n$ pas&nbsp;? Sa position est une somme de $n$ tirages indépendants. Nous avons vu que la loi d'une somme est une convolution, et qu'à force de convolutions on obtient toujours une cloche. La réponse à une goutte unité est donc une **gaussienne**, et il ne reste qu'à trouver sa largeur.

Les hasards se compensent en partie. C'est le carré de l'écart, en moyenne, qui s'accumule&nbsp;: après $n$ pas de longueur $a$, il vaut $na^2$. Il est proportionnel au temps, et on l'écrit $2Dt$, où $D$ est le coefficient de diffusion.

<div class="bloc bloc-theo">
<div class="bloc-titre">Réponse de la diffusion à une dimension</div>

<p>$$G(x,t) = \frac{1}{\sqrt{4\pi Dt}}\;\mathrm{e}^{-x^2/4Dt}$$</p>

C'est la réponse, à l'instant $t$, à une goutte unité déposée en $x=0$ à l'instant $0$.

</div>

La chaleur se propage de la même façon, et obéit à la même équation, $\partial\_tu-D\\,\partial\_x^2u=f$. Connaissant la réponse à une goutte, nous les connaissons toutes. Une répartition quelconque est une rangée de gouttes, chacune s'étale de son côté, et l'on additionne.

<div class="dyn-fig">
<div class="fig-titre">Diffuser, c'est flouter</div>
<div class="gr-chaleur"></div>
<p class="dyn-cap">En rose, la chaleur au départ. En ocre, les gouttes qui la composent, et ce que chacune devient. En bleu, leur somme. Le temps passe, et le pinceau s'élargit.</p>
</div>

**Le temps qui passe est un flou qui grandit.** Les détails fins s'effacent les premiers. Et la largeur croît comme $\sqrt{t}$&nbsp;: aller dix fois plus loin demande cent fois plus de temps. Une molécule de sucre parcourt une cellule en moins d'une seconde. Pour traverser à elle seule les cinq centimètres de votre tasse, il lui faudrait environ un mois. D'où l'invention de la petite cuillère, et celle de la circulation du sang.

On voit aussi pourquoi il est si difficile de remonter le temps. Retrouver la répartition d'hier, c'est dé-flouter, et les détails ont disparu.

<div class="encadre anecdote">
<div class="encadre-titre">L'âge de la Terre, au pinceau</div>

En 1862, William Thomson suppose que la Terre est née chaude partout, et qu'elle refroidit depuis par sa surface. C'est un bord net entre le chaud et le froid, que le temps floute. Plus le flou est large, plus la température augmente doucement quand on descend dans une mine. Il mesure la pente, en déduit l'âge, et trouve une centaine de millions d'années (le calcul est en [exercice](#exercices)). Les géologues, qui en réclamaient bien davantage, sont consternés. En 1895, son ancien assistant John Perry montre où est la faille&nbsp;: si l'intérieur de la Terre se déforme lentement et brasse sa chaleur, ce n'est plus la même fonction de Green, et l'âge peut être de plusieurs milliards d'années. Il avait raison, et on ne l'a guère écouté.

</div>

## Un robinet dans l'espace {#coulomb}

Ouvrons maintenant un robinet de chaleur, au milieu de l'espace, et laissons-le couler jusqu'à ce que plus rien ne change. Il débite une unité par seconde. Cette chaleur ne se perd pas en route&nbsp;: à travers chaque sphère de rayon $r$ centrée sur le robinet, il passe une unité par seconde, répartie sur la surface $4\pi r^2$. Le courant vaut donc $\frac{1}{4\pi r^2}$. C'est lui qui fixe la pente de la réponse $G$, et en additionnant ces pentes depuis l'infini,

<p>$$G(r) = \int_r^\infty\frac{\mathrm{d}s}{4\pi s^2} = \frac{1}{4\pi r}$$</p>

C'est la fonction de Green de l'opérateur $-\boldsymbol{\nabla}^2$, et vous la connaissez depuis le lycée. Changez le nom de ce qui coule, et vous changez de chapitre de physique.

<div class="tableau-large">

| ce qui «&nbsp;coule&nbsp;» | la source | la réponse |
|:--|:--|:--|
| champ électrique | charge $q/\varepsilon\_0$ | potentiel $\frac{q}{4\pi\varepsilon\_0r}$ |
| pesanteur | masse $-4\pi\mathcal{G}M$ | potentiel $-\frac{\mathcal{G}M}{r}$ |
| chaleur | puissance $P/\lambda$ | température $\frac{P}{4\pi\lambda r}$ |
| courant dans le sol | intensité $I/\sigma$ | potentiel $\frac{I}{4\pi\sigma r}$ |

</div>

Le potentiel d'une étoile, d'une planète patatoïde ou d'une molécule est à chaque fois la même convolution, celle de la matière avec $\frac1{4\pi r}$. La [partie sur les propagateurs](../../../physique/tqc/gifted_amateur/tqc6/#où-se-cache-g-dans-la-loi-de-coulomb) s'arrête plus longuement sur ce cas, avec une figure où l'on voit chaque trajet porter sa valeur de $G$.

## Le clac et le tonnerre {#ondes}

Claquez des mains en plein air. À une distance $r$, on n'entend rien, puis un «&nbsp;clac&nbsp;» à l'instant $r/c$, puis plus rien. Le son est une coquille sphérique qui grandit, et qui passe une seule fois. En s'étalant, elle faiblit comme $\frac1{r}$&nbsp;:

<p>$$G(r,t) = \frac{1}{4\pi r}\;\delta\!\left(t-\frac rc\right)$$</p>

C'est le potentiel de Coulomb, livré avec le retard du voyage. La réponse à une source quelconque devient facile à lire. Pour savoir ce que l'on perçoit ici et maintenant, on additionne toutes les sources, chacune **telle qu'elle était au moment où son signal est parti**&nbsp;:

<p>$$u(\boldsymbol{r},t) = \int\frac{1}{4\pi\vert\boldsymbol{r}-\boldsymbol{r}'\vert}\;f\!\left(\boldsymbol{r}',\,t-\frac{\vert\boldsymbol{r}-\boldsymbol{r}'\vert}{c}\right)\mathrm{d}^3r'$$</p>

Vous faites cette opération en levant les yeux, la nuit. La Lune est celle d'il y a une seconde, telle étoile celle d'il y a mille ans. Le ciel est une convolution.

Mais alors, pourquoi le tonnerre **gronde**-t-il&nbsp;? L'éclair, lui, est un clac&nbsp;: tout le canal explose presque en même temps. Seulement ce canal mesure des kilomètres. C'est une longue rangée de claquements simultanés, et nous ne sommes pas à la même distance de tous.

<div class="dyn-fig">
<div class="fig-titre">Dérouler un éclair</div>
<div class="gr-eclair"></div>
<p class="dyn-cap">Chaque morceau de l'éclair émet au même instant la même coquille. En bas, ce que reçoit le micro. Déplacez-le, et comparez les deux éclairs.</p>
</div>

Le premier bruit vient du point le plus proche, le dernier du point le plus éloigné. Si l'éclair se présente de face, tout arrive presque ensemble, et cela claque. S'il est vu en enfilade, le même bruit est distribué sur dix ou vingt secondes, et cela roule. Le grondement du tonnerre est la forme de l'éclair, lue par l'oreille.

### Un monde plat serait un monde bavard

Poussons l'idée jusqu'au bout. Prenons un éclair parfaitement droit et infiniment long. Après le premier bruit, il y a toujours un morceau plus lointain dont le son est encore en route. Le silence ne revient jamais tout à fait.

Or, vu de dessus, un fil infini est un point. Ce que nous venons de décrire est donc la réponse à un coup **dans un monde à deux dimensions**. Et un mur entier qui claque d'un coup nous donne, de même, un monde à une dimension.

<div class="schema">
<div class="sch-wrap">
<div class="sch-fig" style="--w:212px">
<p style="margin:0 0 .4em;text-align:center"><b>Un point</b></p>
<div style="position:relative"><svg viewBox="0 0 212 128" role="img" aria-label="Ce que l’on entend au cours du temps." style="display:block;width:100%;height:auto"><polyline points="8.0,100.0 202.5,100.0" fill="none" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><polygon points="206.0,100.0 197.2,103.6 197.2,96.4" fill="#94A3B8"/><polyline points="12.0,100.0 70.0,100.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polyline points="70.0,100.0 70.0,27.6" fill="none" stroke="#004D80" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><polygon points="70.0,22.0 75.8,36.0 64.2,36.0" fill="#004D80"/><polyline points="70.0,100.0 190.0,100.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="sch-l" style="left:33.0%;top:90.6%;color:#475569">$r/c$</span><span class="sch-l e" style="left:95.3%;top:90.6%;color:#475569">$t$</span></div>
<p style="margin:.3em 0 0;text-align:center">trois dimensions</p>
</div>
<div class="sch-fig" style="--w:212px">
<p style="margin:0 0 .4em;text-align:center"><b>Un fil</b></p>
<div style="position:relative"><svg viewBox="0 0 212 128" role="img" aria-label="Ce que l’on entend au cours du temps." style="display:block;width:100%;height:auto"><polyline points="8.0,100.0 202.5,100.0" fill="none" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><polygon points="206.0,100.0 197.2,103.6 197.2,96.4" fill="#94A3B8"/><polyline points="12.0,100.0 70.0,100.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><polygon points="70.0,100.0 70.0,22.0 70.5,22.0 71.0,22.0 71.6,22.0 72.4,22.0 73.5,22.0 75.0,32.4 77.0,43.3 80.0,53.0 84.0,60.8 89.0,66.9 95.0,71.7 102.0,75.5 110.0,78.6 120.0,81.3 132.0,83.7 146.0,85.8 162.0,87.5 180.0,89.0 196.0,90.1 196.0,100.0" fill="#004D80" fill-opacity=".1"/><polyline points="70.0,100.0 70.0,22.0 70.5,22.0 71.0,22.0 71.6,22.0 72.4,22.0 73.5,22.0 75.0,32.4 77.0,43.3 80.0,53.0 84.0,60.8 89.0,66.9 95.0,71.7 102.0,75.5 110.0,78.6 120.0,81.3 132.0,83.7 146.0,85.8 162.0,87.5 180.0,89.0 196.0,90.1" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="sch-l" style="left:33.0%;top:90.6%;color:#475569">$r/c$</span><span class="sch-l e" style="left:95.3%;top:90.6%;color:#475569">$t$</span></div>
<p style="margin:.3em 0 0;text-align:center">deux dimensions</p>
</div>
<div class="sch-fig" style="--w:212px">
<p style="margin:0 0 .4em;text-align:center"><b>Un mur</b></p>
<div style="position:relative"><svg viewBox="0 0 212 128" role="img" aria-label="Ce que l’on entend au cours du temps." style="display:block;width:100%;height:auto"><polyline points="8.0,100.0 202.5,100.0" fill="none" stroke="#94A3B8" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><polygon points="206.0,100.0 197.2,103.6 197.2,96.4" fill="#94A3B8"/><rect x="70" y="62" width="126" height="38" fill="#004D80" fill-opacity=".1"/><polyline points="12.0,100.0 70.0,100.0 70.0,62.0 196.0,62.0" fill="none" stroke="#004D80" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="sch-l" style="left:33.0%;top:90.6%;color:#475569">$r/c$</span><span class="sch-l e" style="left:95.3%;top:90.6%;color:#475569">$t$</span></div>
<p style="margin:.3em 0 0;text-align:center">une dimension</p>
</div>
</div>
<p class="schema-cap">Ce que l'on reçoit, à la distance $r$, après un coup donné à l'instant $0$. Un point qui claque s'entend une seule fois. Un fil laisse une traîne. Après le mur, le niveau ne redescend plus.</p>
</div>

<details class="encadre calcul">
<summary class="encadre-titre">Le calcul pour le fil</summary>

Le fil passe à la distance $r$. Un morceau situé à la hauteur $z$ est à la distance $\rho=\sqrt{r^2+z^2}$, et on l'entend à l'instant $t=\rho/c$. À l'instant $t$, on entend donc les deux morceaux de hauteurs $\pm z$, avec $z=\sqrt{c^2t^2-r^2}$.

Combien de fil entend-on pendant $\mathrm{d}t$&nbsp;? En dérivant $z^2=c^2t^2-r^2$, on trouve $z\\,\mathrm{d}z=c^2t\\,\mathrm{d}t$, soit une longueur $\mathrm{d}z=\frac{c^2t}{z}\\,\mathrm{d}t$ de chaque côté. Chaque morceau compte pour $\frac1{4\pi\rho}=\frac{1}{4\pi ct}$. Au total

<p>$$\begin{aligned}G_2(r,t) &= 2\times\frac{1}{4\pi ct}\times\frac{c^2t}{z}\\ &= \frac{c}{2\pi\sqrt{c^2t^2-r^2}}\qquad (ct\gt r)\end{aligned}$$</p>

Au premier instant, $z=0$, et le son arrive d'un seul coup d'un long morceau de fil&nbsp;: c'est le claquement. Ensuite, la traîne décroît comme $\frac1{t}$.

</details>

Dans un monde plat, chaque syllabe traînerait derrière elle un murmure sans fin, qui couvrirait la suivante. Notre espace à trois dimensions a cette politesse&nbsp;: les signaux y passent, puis se taisent. C'est le **principe de Huygens**, et c'est grâce à lui que l'on peut parler, écouter de la musique et voir des images nettes.

## Convoluer devient multiplier {#fourier}

Faites chanter dans la cathédrale une seule note, bien tenue. Qu'entend-on, au bout d'un moment&nbsp;? La même note. Les échos la rendent plus forte ou plus faible, ils la décalent, mais aucun ne change sa hauteur. Vérifions-le. La note est $\mathrm{e}^{-\mathrm{i}\omega t}$, et l'on additionne ses copies, chacune avec son âge $s$&nbsp;:

<p>$$\int G(s)\,\mathrm{e}^{-\mathrm{i}\omega(t-s)}\,\mathrm{d}s = \mathrm{e}^{-\mathrm{i}\omega t}\;\underbrace{\int G(s)\,\mathrm{e}^{\mathrm{i}\omega s}\,\mathrm{d}s}_{\small\widehat{G}(\omega)}$$</p>

La convolution, cette somme compliquée, se réduit pour une note pure à une multiplication par un nombre. Ce nombre, $\widehat{G}(\omega)$, est la **transformée de Fourier** de $G$. Une musique étant une superposition de notes, chacune reçoit son propre facteur&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">Théorème de convolution</div>

<p>$$\widehat{f*G}(\omega) = \widehat{f}(\omega)\;\widehat{G}(\omega)$$</p>

</div>

C'est un égaliseur de chaîne hi-fi, avec un curseur par fréquence. Le coup $\delta$ contient toutes les notes à parts égales, $\widehat{\delta}=1$, et c'est pour cela qu'il révèle tous les curseurs à la fois. La page sur la [FFT](../fft/#fourier-convolution-et-filtrage) montre ce théorème à l'œuvre sur un son bruité.

L'équation, elle aussi, devient enfantine. Dériver $\mathrm{e}^{-\mathrm{i}\omega t}$, c'est la multiplier par $-\mathrm{i}\omega$. L'opérateur $\hat{L}$ n'est plus qu'un nombre $L(\omega)$, et $\hat{L}G=\delta$ s'écrit $L(\omega)\\,\widehat{G}(\omega)=1$. Pour la masse au bout du ressort,

<p>$$\widehat{G}(\omega) = \frac{1}{L(\omega)} = \frac{1}{m\left(\omega_0^2-\omega^2-2\mathrm{i}\gamma\,\omega\right)}$$</p>

Le dénominateur est minuscule quand $\omega$ approche $\omega\_0$&nbsp;: nous retrouvons la balançoire. Une équation différentielle est devenue une division, et les points où l'on divise par zéro sont les **notes propres** du système. Ils se trouvent dans le plan complexe, et la page sur les [intégrales de contour](../../complexes/contours/#resonance) explique comment leur seule position redonne $G(t)$, oscillation, amortissement et causalité compris.

### Défaire un flou

Si flouter, c'est multiplier, dé-flouter, c'est diviser&nbsp;: $\widehat{f}=\widehat{x}/\widehat{G}$. Voilà comment on répare les images de Hubble. Et voilà pourquoi c'est difficile. Un flou écrase les détails fins&nbsp;: pour eux, $\widehat{G}$ est presque nul. Diviser par presque rien, c'est amplifier énormément, et avec l'image on amplifie le moindre grain de bruit. Ce que le flou a multiplié par zéro est perdu pour de bon.

C'est aussi, à l'inverse, la bonne façon de mesurer une cathédrale. Un ballon qui éclate est trop faible dans les graves, et l'explosion n'est jamais deux fois la même. Les acousticiens de 2013 ont plutôt fait jouer à leurs haut-parleurs un long son glissant, du grave à l'aigu, qui passe par toutes les notes l'une après l'autre. Puis ils ont **divisé** ce qu'ils avaient enregistré par ce qu'ils avaient joué. Le «&nbsp;pan&nbsp;» de Notre-Dame n'a jamais retenti. C'est un quotient.

## Et avant le coup&nbsp;? {#avant}

Un détail a pu vous échapper. Nous avons toujours posé $G=0$ avant le coup. L'équation ne le demande pas. Elle admet d'autres réponses, puisque l'on peut toujours ajouter à $G$ un mouvement libre, qui ne nécessite aucune force. Il existe même une solution absurde, immobile **après** le coup, et qui s'agitait avant, comme si la cloche vibrait en prévision du marteau.

La fonction de Green n'est donc complète qu'avec ses conditions&nbsp;: ce qui se passe aux bords, et ce qui se passait avant. Imposer le silence avant le coup donne la réponse **retardée**, celle de la vie courante. L'autre est dite **avancée**. En physique quantique relativiste, il en faut une troisième, qui mélange les deux, et dont sortent les antiparticules. Là-bas, on frappe le vide en un point et l'on écoute en un autre. La réponse s'appelle un **propagateur**, et c'est le sujet de la page [Frapper ici, écouter là](../../../physique/tqc/gifted_amateur/tqc6/).

## À retenir

1. Convoluer, c'est poser une copie de $G$ à chaque coup de la source, puis tout additionner. L'argument $t-t\'$ est l'âge du coup.
2. La même somme se lit depuis l'arrivée&nbsp;: une fenêtre, $G$ retournée, glisse sur la source.
3. $\delta$ est un coup d'aire $1$ et de durée nulle. Toute source est une rangée de $\delta$.
4. La fonction de Green est la réponse à un coup&nbsp;: $\hat{L}G=\delta$. On frappe, puis on lâche.
5. C'est l'inverse de $\hat{L}$, colonne par colonne. Elle est souvent symétrique&nbsp;: on peut échanger la source et l'oreille.
6. Un bord plan se remplace par une source fantôme.
7. Pour une note pure, convoluer, c'est multiplier. D'où $\widehat{G}=\frac1L$.

<div class="encadre pieges">
<div class="encadre-titre">Pièges</div>

- **Tout n'est pas linéaire.** Si un coup double ne fait pas un effet double, il n'y a pas de fonction de Green.
- **Tout n'est pas une convolution.** Près d'un bord, $G$ dépend de l'endroit, et pas seulement de l'écart.
- **L'équation ne suffit pas.** Il faut aussi les conditions au bord et avant le coup.
- **$\delta$ a une dimension.** Son aire vaut $1$&nbsp;: $\delta(t)$ se compte donc en $\mathrm{s}^{-1}$, et $\delta(x)$ en $\mathrm{m}^{-1}$.
- **Convoluer n'est pas multiplier.** C'est leurs transformées de Fourier que l'on multiplie.

</div>

## Exercices {#exercices}

<details class="exercice">
<summary class="exercice-titre">Gammes de convolution</summary>
<p><b>1.</b> Un créneau vaut $1$ entre $0$ et $a$, et $0$ ailleurs. Quelle est sa convolution avec lui-même&nbsp;? Et avec un créneau plus large, de largeur $b$&nbsp;?</p>
<details class="solution">
<summary>Solution</summary>
<p>La fenêtre est un créneau qui glisse sur un autre créneau. Le résultat est la largeur de leur recouvrement. Elle croît régulièrement de $0$ à $a$, puis décroît de même&nbsp;: c'est un <b>triangle</b>, de base $2a$ et de hauteur $a$. Son aire vaut $a^2$, le produit des deux aires. Avec un créneau plus large, le petit reste un moment entièrement à l'intérieur&nbsp;: un plateau de hauteur $a$ apparaît, et l'on obtient un trapèze. C'est aussi pourquoi la somme de deux dés a une loi en triangle.</p>
</details>
<p><b>2.</b> Un médicament s'élimine de moitié en une durée $T$, et l'on prend la dose $D$ à chaque intervalle $T$. Vers quelles quantités tend-on, juste après et juste avant chaque prise&nbsp;? Comment atteindre ce régime dès la première prise&nbsp;?</p>
<details class="solution">
<summary>Solution</summary>
<p>Juste après une prise, les traînes ajoutent $D+\frac D2+\frac D4+\dots=2D$. Juste avant, il en manque une&nbsp;: $D$. La quantité oscille donc entre $D$ et $2D$. Pour y être tout de suite, il suffit de commencer par une dose double. C'est ce que dit la notice quand elle prescrit deux comprimés la première fois.</p>
</details>
<p><b>3.</b> On allume un appareil à l'instant $0$&nbsp;: la source est une marche, nulle avant et égale à $1$ après. Quelle est la réponse, en fonction de $G$&nbsp;? En déduire une façon de mesurer $G$ sans jamais donner de coup.</p>
<details class="solution">
<summary>Solution</summary>
<p>Tous les coups donnés entre $0$ et $t$ comptent également&nbsp;: la réponse est $R(t)=\int_0^tG(s)\,\mathrm{d}s$. En dérivant, $G=R'$. Il suffit donc d'allumer, d'enregistrer, et de dériver. Par exemple, avec $G=\mathrm{e}^{-t/\tau}$, on trouve $R=\tau\left(1-\mathrm{e}^{-t/\tau}\right)$, la charge d'un condensateur ou la montée en température d'une plaque.</p>
</details>
</details>

<details class="exercice">
<summary class="exercice-titre">Des perles au pont suspendu</summary>
<p><b>1.</b> Avec le tableau des trois perles, trouver la forme du fil quand chaque perle porte un poids unité. Vérifier avec l'équation d'équilibre de la perle du milieu.</p>
<details class="solution">
<summary>Solution</summary>
<p>On additionne les trois colonnes&nbsp;: ${u=\left(\frac32,\,2,\,\frac32\right)}$. Pour la perle du milieu, ${2\times2-\frac32-\frac32=1}$. C'est bien le poids qu'elle porte.</p>
</details>
<p><b>2.</b> Passer à la corde continue. Elle a une longueur $1$, une tension $T$, et porte un poids uniforme $p$ par unité de longueur. Calculer sa forme avec la fonction de Green.</p>
<details class="solution">
<summary>Solution</summary>
<p>On additionne les tentes, en coupant l'intégrale en $x$&nbsp;:</p>
<p>$$\begin{aligned}u(x) &= \frac pT\,(1-x)\int_0^xx'\,\mathrm{d}x'\\ &\quad+\frac pT\,x\int_x^1(1-x')\,\mathrm{d}x'\\ &= \frac pT\left[\frac{(1-x)x^2}2+\frac{x(1-x)^2}2\right]\\ &= \frac{p}{2T}\,x(1-x)\end{aligned}$$</p>
<p>C'est une parabole, la forme des câbles d'un pont suspendu. Une somme de lignes brisées est devenue lisse.</p>
</details>
</details>

<details class="exercice">
<summary class="exercice-titre">L'âge de la Terre selon Kelvin</summary>
<p>La Terre est née à la température $T_0$, et sa surface est maintenue à $0$ depuis un temps $t$. On la traite comme un demi-espace, $x\gt 0$, où la chaleur diffuse avec le coefficient $D$.</p>
<p><b>1.</b> Comment respecter la condition $u=0$ en surface, avec la méthode des images&nbsp;?</p>
<details class="solution">
<summary>Solution</summary>
<p>On supprime la surface, et l'on remplit l'autre moitié de l'espace avec la température opposée, $-T_0$. Chaque goutte chaude a en face d'elle une goutte froide. Par symétrie, la température reste nulle en $x=0$.</p>
</details>
<p><b>2.</b> Montrer que la température augmente, près de la surface, de $g=\dfrac{T_0}{\sqrt{\pi Dt}}$ par mètre.</p>
<details class="solution">
<summary>Solution</summary>
<p>La température est $u=u_0*G$, où $u_0$ est une marche de $-T_0$ à $T_0$. On peut faire porter la dérivée sur la marche&nbsp;: $u'=u_0'*G$. Or la dérivée d'une marche de hauteur $2T_0$ est $2T_0\,\delta$. Donc $u'=2T_0\,G$, et en $x=0$,</p>
<p>$$g = 2T_0\,G(0,t) = \frac{2T_0}{\sqrt{4\pi Dt}} = \frac{T_0}{\sqrt{\pi Dt}}$$</p>
<p>La pente en surface est la hauteur de la cloche.</p>
</details>
<p><b>3.</b> Kelvin prend $T_0=3900\ \mathrm{K}$ et $D=1{,}2\times10^{-6}\ \mathrm{m^2/s}$. Dans les mines, on gagne environ $1\ \mathrm{K}$ tous les $27\ \mathrm{m}$. Quel âge trouve-t-il&nbsp;? Où est l'erreur&nbsp;?</p>
<details class="solution">
<summary>Solution</summary>
<p>On retourne la formule&nbsp;: $t=\dfrac{T_0^2}{\pi Dg^2}$. Avec $g=\frac1{27}=0{,}037\ \mathrm{K/m}$, on obtient $t\approx2{,}9\times10^{15}\ \mathrm{s}$, soit une petite centaine de millions d'années, au lieu de $4{,}5$ milliards.</p>
<p>Le calcul est juste, mais pas l'équation. À l'échelle des millions d'années, le manteau se déforme et transporte la chaleur vers le haut bien mieux que la diffusion. La pente reste donc forte longtemps après la naissance de la Terre. La radioactivité, souvent invoquée, apporte aussi de la chaleur, mais elle n'aurait pas suffi à elle seule à corriger l'estimation.</p>
</details>
</details>

<details class="exercice">
<summary class="exercice-titre">Coulomb dans un monde plat</summary>
<p><b>1.</b> Refaire le raisonnement du robinet dans un plan, puis sur une droite. Que devient le potentiel en $\frac1{4\pi r}$&nbsp;?</p>
<details class="solution">
<summary>Solution</summary>
<p>Dans un plan, l'unité qui sort chaque seconde se répartit sur un cercle de longueur $2\pi r$. La pente vaut $-\frac1{2\pi r}$, et $G=-\frac{1}{2\pi}\ln r$, à une constante près. C'est le potentiel d'un fil chargé infiniment long. Sur une droite, l'unité part pour moitié de chaque côté et ne se dilue pas&nbsp;: la pente est constante, et $G=-\frac{\vert x\vert}2$. C'est la tente, et c'est aussi le potentiel d'un plan chargé.</p>
</details>
<p><b>2.</b> Pourrait-on s'échapper d'une planète dans un monde plat&nbsp;?</p>
<details class="solution">
<summary>Solution</summary>
<p>Non. Le logarithme grandit sans limite&nbsp;: il faudrait une énergie infinie pour s'éloigner à l'infini. Dans l'espace, $\frac1r$ tend vers $0$, et il existe une vitesse de libération. C'est une question de place&nbsp;: la gravité n'a pas assez d'espace pour se diluer.</p>
</details>
</details>

<details class="exercice">
<summary class="exercice-titre">Effacer un écho</summary>
<p>Un micro placé devant un mur enregistre chaque son, puis son écho après un temps $T$, atténué d'un facteur $a\lt 1$.</p>
<p><b>1.</b> Écrire $G$, puis $\widehat{G}(\omega)$. Pour quelles notes l'écho renforce-t-il le son&nbsp;? Pour lesquelles l'affaiblit-il&nbsp;?</p>
<details class="solution">
<summary>Solution</summary>
<p>$G(t)=\delta(t)+a\,\delta(t-T)$, et $\widehat{G}(\omega)=1+a\,\mathrm{e}^{\mathrm{i}\omega T}$. Si $T$ contient un nombre entier de périodes, l'écho arrive en phase, et le facteur vaut $1+a$. S'il y a une demi-période de trop, il vaut $1-a$. Le spectre se couvre de dents régulières&nbsp;: les musiciens appellent cela un filtre en peigne.</p>
</details>
<p><b>2.</b> Trouver le filtre $H$ qui efface l'écho, c'est-à-dire $H*G=\delta$. L'interpréter.</p>
<details class="solution">
<summary>Solution</summary>
<p>Il faut diviser&nbsp;: $\widehat{H}=\dfrac{1}{1+a\,\mathrm{e}^{\mathrm{i}\omega T}}=1-a\,\mathrm{e}^{\mathrm{i}\omega T}+a^2\,\mathrm{e}^{2\mathrm{i}\omega T}-\dots$ Dans le temps,</p>
<p>$$H(t) = \delta(t)-a\,\delta(t-T)+a^2\,\delta(t-2T)-\dots$$</p>
<p>On retranche une copie retardée, ce qui efface l'écho. Mais cette copie contenait elle-même un écho, que l'on a retranché à tort. On le rajoute, et ainsi de suite. Si $a$ approche $1$, certaines notes ont été presque annulées par le mur, et la série converge très mal&nbsp;: c'est la difficulté des images de Hubble. En théorie des champs, cette même série, où chaque correction se corrige à son tour, s'appelle l'<a href="../../../physique/tqc/gifted_amateur/tqc6/#théorie-des-perturbations-et-équation-de-dyson">équation de Dyson</a>.</p>
</details>
</details>

{{< script "js/dynsys.js" >}}
{{< script "js/tqc/commun.js" >}}
{{< script "js/algebre/green.js" >}}
