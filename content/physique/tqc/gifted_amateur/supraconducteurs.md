+++
title = "TQC-19 : les supraconducteurs"
date = 2026-12-23T10:00:00+01:00
weight = 20
hidden = true
csscommun = ["maths.css", "dyn.css", "tqc.css"]
+++

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../tqc18/">‹ Partie 18</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../tqc17/">Partie 20 ›</a>
</nav>

# Quand la lumière devient lourde

<p class="tqc-source">Partie 19 des notes de lecture de <i>Quantum Field Theory for the Gifted Amateur</i>, de Thomas Lancaster et Stephen Blundell.</p>

Leyde, 8 avril 1911. Heike Kamerlingh Onnes est le seul homme au monde à posséder de l'hélium liquide. Il y plonge un fil de mercure et mesure sa résistance. À 4,3 kelvins, elle est petite. À 4,2, il n'y en a plus. Pas «&nbsp;très peu&nbsp;»&nbsp;: dans un anneau de plomb, un courant lancé au milieu des années 1950 a tourné plus de deux ans sans pile, jusqu'à ce qu'une grève des camionneurs interrompe la livraison d'hélium.

Il a fallu quarante-six ans pour comprendre. Einstein, Bohr, Heisenberg, Landau et Feynman s'y sont cassé les dents. C'est que la réponse demandait plusieurs miracles à la fois&nbsp;: que des électrons s'attirent, que des fermions se comportent en bosons, et que **la lumière devienne lourde**.

Ce dernier miracle n'est pas une façon de parler. Dans un morceau de plomb froid, le photon a une masse, au sens exact de la [partie&nbsp;4](../tqc4/). Il l'acquiert par le mécanisme de Higgs, inventé là, dans un métal, avant que l'on songe à l'appliquer à l'Univers.

Le chemin&nbsp;:

1. comment deux électrons peuvent **s'attirer**&nbsp;;
2. pourquoi, dans un métal, la plus petite attraction suffit&nbsp;;
3. une foule de petites flèches, et le théorème de **Pythagore**&nbsp;;
4. une seule phase pour tout le morceau, et le photon qui l'**avale**&nbsp;;
5. voir la phase à l'œil nu&nbsp;: l'effet **Josephson**&nbsp;;
6. un dictionnaire entre un morceau de plomb et l'Univers.

## Une attraction entre électrons

### Le problème

La [partie&nbsp;11](../superfluides/) semble donner la recette&nbsp;: prenez un fluide chargé, condensez-le, et il coulera sans frottement. Mais les électrons sont des fermions. Ils refusent de partager un état. Pour les condenser, il faudrait d'abord les marier deux par deux&nbsp;: une paire de fermions est un boson.

Se marier, pour deux charges de même signe&nbsp;? L'écran de la [partie&nbsp;18](../tqc18/) a déjà fait la moitié du travail&nbsp;: à plus d'un atome de distance, deux électrons d'un métal ne se repoussent presque plus. Il suffirait donc d'une attraction minuscule. D'où peut-elle venir&nbsp;?

### Le matelas

À la [partie&nbsp;6](../tqc6/), deux billes posées sur un matelas s'attiraient, parce que chacune creusait un puits où l'autre tombait. Le matelas, ici, c'est le réseau des ions du métal.

Un électron passe. Les ions, positifs, sont attirés vers son passage. Mais ils sont des milliers de fois plus lourds que lui&nbsp;: le temps qu'ils bougent, l'électron est déjà loin, à des centaines d'atomes de là. Il laisse derrière lui un sillage où les charges positives sont un peu plus serrées. Un second électron, qui passe plus tard, est attiré par ce sillage. **Les deux électrons s'attirent sans jamais se rencontrer**&nbsp;: même endroit, mais pas au même moment. C'est ainsi que l'attraction échappe à la répulsion, qui, elle, est instantanée.

<div class="dyn-fig">
<div class="fig-titre">Un électron en attire un autre</div>
<div class="tq-sillage"></div>
<p class="dyn-cap">Un premier électron traverse le réseau. Les ions se rapprochent de son passage, mais avec retard. En bas, la charge positive accumulée le long de la ligne&nbsp;: elle culmine bien derrière lui, et c'est là que le second électron s'installe. Alourdissez les ions&nbsp;: le sillage se creuse plus loin encore.</p>
</div>

En langage de champs, ils échangent un **phonon**, le quantum de vibration du réseau de la [partie&nbsp;1](../tqc1/).

<div class="encadre">
<div class="encadre-titre">Comment on a su que le réseau était coupable</div>

Prenez du mercure, et remplacez ses atomes par d'autres atomes de mercure, un peu plus lourds (un autre isotope). Pour les électrons, rien ne change&nbsp;: même charge, même chimie. En 1950, deux équipes américaines font l'expérience&nbsp;: la température de transition baisse, comme l'inverse de la racine carrée de la masse des atomes. Un phénomène électrique qui dépend du poids des noyaux&nbsp;? C'est que les noyaux bougent.

</div>

## Pourquoi une attraction minuscule suffit

### Dans le vide, elle ne suffit pas

Prenez deux particules, dans le vide, avec une attraction très faible. Forment-elles un couple&nbsp;? Non. Pour se lier, elles doivent rester proches, donc être confinées, donc s'agiter (Heisenberg), et l'agitation coûte plus que l'attraction ne rapporte. Il faut un seuil.

En 1956, Leon Cooper pose la même question à deux électrons posés **sur une mer de Fermi pleine**. Et la réponse change du tout au tout&nbsp;: il n'y a plus de seuil. Aussi faible que soit l'attraction, ils se lient.

### Une affaire de places

Pour profiter d'une attraction, deux électrons doivent pouvoir se renvoyer l'un l'autre d'un état à un autre, le plus souvent possible&nbsp;: $(\boldsymbol{p}\_1,\boldsymbol{p}\_2)\to(\boldsymbol{p}\_1\',\boldsymbol{p}\_2\')$. Chaque état accessible fait gagner un peu d'énergie. Il faut donc **compter les états accessibles**.

Les états sous la surface sont pris. Ceux bien au-dessus coûtent trop cher. Il reste une fine pelure autour de la sphère de Fermi. Les deux électrons doivent y être avant, et y être encore après. Et leur impulsion totale $\boldsymbol{P}$ ne change pas.

Voici le point. Si $\boldsymbol{P}=0$, les deux impulsions sont opposées, $\boldsymbol{p}$ et $-\boldsymbol{p}$. Déplacez $\boldsymbol{p}$ **n'importe où** sur la sphère&nbsp;: $-\boldsymbol{p}$ est aussi sur la sphère. Toute la pelure est accessible&nbsp;! Mais si $\boldsymbol{P}$ n'est pas nul, il faut que $\boldsymbol{p}$ et $\boldsymbol{P}-\boldsymbol{p}$ soient tous les deux dans la pelure, donc se trouver à l'intersection de deux pelures décalées&nbsp;: un mince anneau. Presque plus de places, presque plus de gain.

<div class="dyn-fig">
<div class="fig-titre">Compter les places</div>
<div class="tq-pelure"></div>
<p class="dyn-cap">Les deux pelures doivent contenir chacune un électron de la paire. En rose, les états où c'est possible. À impulsion totale nulle, toute la pelure est rose. Décalez à peine&nbsp;: il ne reste qu'un mince anneau.</p>
</div>

**Les électrons se marient donc avec leur opposé**, $\boldsymbol{p}$ avec $-\boldsymbol{p}$. Et ils prennent des spins contraires, ce qui les autorise à se trouver au même endroit.

<div class="bloc bloc-theo">
<div class="bloc-titre">Paire de Cooper</div>

Au-dessus d'une mer de Fermi, une attraction aussi faible que l'on veut lie une paire, avec l'énergie

<p>$$W\approx2\,\omega_D\,{\mathrm{e}}^{-2/\lambda}$$</p>

$\omega\_D$ est la plus grande fréquence de vibration du réseau, $\lambda$ l'intensité de l'attraction (sans unité).

</div>

<details class="encadre calcul">
<summary class="encadre-titre">Pourquoi il y a toujours une solution</summary>

Soit $\xi$ l'énergie d'un électron au-dessus de la surface de Fermi. Une paire $(\boldsymbol{p},-\boldsymbol{p})$ coûte $2\xi$. L'attraction $V$ relie toutes ces paires entre elles, et l'on cherche un état d'énergie $-W$. L'équation de Schrödinger devient une condition&nbsp;:

<p>$$1 = V\sum_{\boldsymbol{p}}\frac{1}{2\xi_{\boldsymbol{p}}+W}$$</p>

Près de la surface de Fermi, les états sont régulièrement répartis en énergie&nbsp;: $g\_0$ par unité d'énergie (et par spin). La somme devient

<p>$$1 = Vg_0\int_0^{\omega_D}\!\frac{{\mathrm{d}}\xi}{2\xi+W} = \frac\lambda2\,\ln\frac{2\omega_D+W}{W}\qquad(\lambda = g_0V)$$</p>

Le logarithme devient aussi grand que l'on veut quand $W\to0$. Donc, même si $\lambda$ est minuscule, il existe un $W$ qui convient.

Dans le vide, à trois dimensions, les états se raréfient près de l'énergie nulle, comme $\sqrt\xi$. L'intégrale reste finie, et il y a un seuil. **La mer de Fermi fait vivre les électrons comme s'ils étaient dans un monde à deux dimensions**, où le moindre creux suffit à piéger.

</details>

Arrêtez-vous sur cette formule. Pour $\lambda$ petit, ${\mathrm{e}}^{-2/\lambda}$ est plus petit que toutes les puissances de $\lambda$. Essayez de la développer en $\lambda+\lambda^2+\dots$&nbsp;: tous les coefficients sont nuls. **Aucun diagramme de Feynman, aucune somme finie de diagrammes, ne donnera jamais une paire de Cooper.** Vous avez vu la même chose avec le kink de la [partie&nbsp;10](../tqc10/). Feynman lui-même a passé des années sur ce problème avec ses diagrammes. Il était l'homme le mieux armé du monde, avec la seule arme qui ne pouvait pas marcher.

## Une foule de flèches

### Une place, deux états

Pourquoi s'arrêter à deux électrons&nbsp;? Tous ceux de la pelure veulent se marier, et en même temps. Mais alors la mer de Fermi elle-même se réorganise, et le calcul de Cooper, qui la supposait figée, ne vaut plus. John Bardeen, Leon Cooper et Robert Schrieffer trouvent la solution en 1957. Philip Anderson en a donné l'année suivante une image que voici.

Pour chaque impulsion $\boldsymbol{p}$, il y a une «&nbsp;place de couple&nbsp;»&nbsp;: l'électron $\boldsymbol{p}$ avec un spin en haut, l'électron $-\boldsymbol{p}$ avec un spin en bas. Cette place est soit occupée, soit vide. Deux états&nbsp;: c'est donc comme un **spin**, une petite flèche. Vers le haut si le couple est là, vers le bas s'il n'y est pas. Et la mécanique quantique autorise toutes les directions intermédiaires&nbsp;: une flèche horizontale est une place à la fois occupée et vide.

Dans un métal ordinaire, toutes les flèches sont vers le haut sous la surface de Fermi, vers le bas au-dessus. Le basculement est brutal.

Que fait l'attraction&nbsp;? Elle fait passer les couples d'une place à une autre&nbsp;: elle vide l'une et remplit l'autre. En langage de flèches, elle récompense les composantes **horizontales**, quand elles pointent dans la même direction. C'est la définition d'un aimant.

- Chaque flèche sent un champ vertical, de force $\xi$&nbsp;: son énergie, comptée depuis la surface de Fermi.
- Chaque flèche sent un champ horizontal, de force $\Delta$, créé par **toutes les autres**.

Elle s'aligne sur la somme des deux. Et la longueur de cette somme est l'hypoténuse d'un triangle rectangle.

<div class="bloc bloc-theo">
<div class="bloc-titre">Énergie d'un électron dans un supraconducteur</div>

<p>$$E = \sqrt{\xi^2+\Delta^2}$$</p>

</div>

C'est le prix à payer pour casser un couple et mettre un électron tout seul à cet endroit. Même à la surface de Fermi, où $\xi=0$, il vaut au moins $\Delta$. Il y a un **gap**, une énergie minimale en dessous de laquelle il ne se passe rien.

<div class="dyn-fig">
<div class="fig-titre">La foule qui s'oriente elle-même</div>
<div class="tq-fleches"></div>
<p class="dyn-cap">En haut, les flèches, de part et d'autre de la surface de Fermi. En bas, l'énergie d'un électron isolé. Le champ horizontal est calculé à partir des flèches elles-mêmes, jusqu'à l'accord parfait. Réchauffez&nbsp;: l'agitation désaligne les flèches, donc affaiblit le champ, donc désaligne davantage, et tout s'effondre à une température précise.</p>
</div>

Tout se tient par les cheveux&nbsp;: les flèches s'inclinent à cause du champ, et le champ n'existe que parce que les flèches s'inclinent. Écrire cet accord donne la valeur de $\Delta$.

<div class="bloc bloc-theo">
<div class="bloc-titre">Le gap de BCS</div>

<p>$$\Delta\approx2\,\omega_D\,{\mathrm{e}}^{-1/\lambda}\qquad\qquad2\Delta = 3{,}53\;k_BT_c$$</p>

</div>

Comparez avec un couple seul&nbsp;: l'exposant était $-2/\lambda$, il est maintenant $-1/\lambda$. Pour $\lambda=0{,}2$, la foule fait cent cinquante fois mieux qu'un couple isolé. **Chacun s'aligne parce que les autres le sont.**

Et le second résultat est un cadeau. Le métal, son réseau, la force de l'attraction&nbsp;: tout a disparu du rapport $2\Delta/k\_BT\_c$. Il devrait être le même partout. On mesure 3,4 pour l'aluminium, 3,5 pour l'étain. Le plomb, avec 4,3, a une attraction trop forte pour l'approximation.

<details class="encadre calcul">
<summary class="encadre-titre">L'équation d'accord, et une rotation</summary>

La flèche fait avec la verticale un angle dont le sinus est $\Delta/E$. Le champ horizontal est la somme des composantes horizontales, multipliée par l'attraction&nbsp;:

<p>$$\Delta = V\sum_{\boldsymbol{p}}\frac{\Delta}{2E_{\boldsymbol{p}}}\quad\Longrightarrow\quad1 = \lambda\int_0^{\omega_D}\!\frac{{\mathrm{d}}\xi}{\sqrt{\xi^2+\Delta^2}} = \lambda\,\operatorname{argsh}\frac{\omega_D}\Delta$$</p>

d'où $\Delta=\omega\_D/\operatorname{sh}(1/\lambda)\approx2\omega\_D{\mathrm{e}}^{-1/\lambda}$. À la température $T$, chaque flèche est affaiblie d'un facteur $\operatorname{th}(E/2k\_BT)$. Le gap s'annule à $k\_BT\_c=1{,}13\\,\omega\_D\\,{\mathrm{e}}^{-1/\lambda}$, et le rapport des deux ne contient plus que des nombres purs.

**Avec des opérateurs.** On cherche des particules qui mélangent «&nbsp;ajouter un électron&nbsp;» et «&nbsp;en retirer un&nbsp;»&nbsp;:

<p>$$\hat{\gamma}_{\boldsymbol{p}} = \cos\chi\;{\hat{c}}_{\boldsymbol{p}\uparrow}-\sin\chi\;{\hat{c}^\dagger}_{-\boldsymbol{p}\downarrow}$$</p>

Pour que $\hat{\gamma}$ reste un fermion, il faut cette fois $\cos^2\chi+\sin^2\chi=1$&nbsp;: une vraie rotation, un cercle. Avec les bosons de la [partie&nbsp;11](../superfluides/), c'était une hyperbole, et $E=\sqrt{A^2-B^2}$. Ici, $E=\sqrt{\xi^2+\Delta^2}$. Un signe sépare les bosons des fermions, et ce signe change un son en une masse.

</details>

<div class="encadre anecdote">
<div class="encadre-titre">Le partenaire à l'autre bout de la salle</div>

Une paire de Cooper n'est pas une petite molécule. Dans l'aluminium, elle mesure plus d'un micromètre, des milliers d'atomes. Entre les deux partenaires, il y a des millions d'autres paires. Schrieffer comparait cela à ces danses des années 1960 où chacun danse avec un partenaire à l'autre bout de la piste, avec cent autres couples entre eux. Personne ne se touche, et pourtant nul ne bouscule personne&nbsp;: il faudrait déranger toute la salle.

</div>

### Une ressemblance troublante

Relisez la formule de l'énergie, puis celle d'Einstein&nbsp;:

<p>$$E = \sqrt{\xi^2+\Delta^2}\qquad\qquad E = \sqrt{p^2+m^2}$$</p>

C'est la même. Près de la surface de Fermi, $\xi$ est proportionnel à l'impulsion comptée depuis la surface. **Le gap est une masse.**

La ressemblance va plus loin. À la [partie&nbsp;14](../tqc13/), un électron massif n'était ni gauche ni droit&nbsp;: la masse le faisait sans cesse passer de l'un à l'autre. Dans un supraconducteur, une excitation n'est ni un électron ni un trou&nbsp;: le gap la fait sans cesse passer de l'un à l'autre, en lui faisant prendre ou rendre une paire au condensat.

Yoichiro Nambu a été le premier à prendre cette ressemblance au sérieux, vers 1960. Et si la masse des particules était un gap&nbsp;? Et si le vide de l'Univers était une sorte de supraconducteur&nbsp;? Gardons la question. La partie suivante y répond.

## Le photon avale la phase

### Une seule phase

Nos flèches sont inclinées. Mais dans quelle direction horizontale&nbsp;? Le nord, l'est&nbsp;? Peu importe, pourvu que ce soit la même pour toutes. Un angle $\theta$, libre, commun à tout le morceau de métal&nbsp;: c'est encore le chapeau, et le même champ que pour l'hélium,

<p>$$\phi(\boldsymbol{x}) = \sqrt{n_s}\;{\mathrm{e}}^{{\mathrm{i}}\theta(\boldsymbol{x})}$$</p>

où $n\_s$ est la densité des paires. À une différence près. **Ce fluide est chargé**&nbsp;: chaque paire porte la charge $q=-2e$.

Dans l'hélium, la phase pouvait onduler d'un point à l'autre, et cela donnait un son&nbsp;: le mode de Goldstone. Ici, la [partie&nbsp;5](../tqc5/) nous prévient&nbsp;: la phase d'un champ chargé n'est qu'une convention, chaque point est libre de choisir la sienne, et le potentiel $\boldsymbol{A}$ compense. Rien d'observable ne dépend de $\theta$ seul, ni de $\boldsymbol{A}$ seul. Seule compte la combinaison

<p>$$\boldsymbol{C} = \boldsymbol{A}-\frac\hbar q\,\boldsymbol{\nabla}\theta$$</p>

C'est celle de la [partie&nbsp;9](../tqc9/). Le son de l'hélium a disparu&nbsp;: il est devenu un morceau du champ électromagnétique.

### Le courant sans pile

Que vaut le courant&nbsp;? Une vitesse est la variation de la phase, corrigée par le potentiel. En multipliant par la charge et la densité&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">Équation de London</div>

<p>$$\boldsymbol{j} = -\frac{ne^2}{m}\;\boldsymbol{C}$$</p>

où $n$ est la densité d'électrons.

</div>

Dans un fil de cuivre, le courant est proportionnel au champ électrique&nbsp;: il faut pousser sans cesse. Ici, il est proportionnel au **potentiel** lui-même. Il n'y a rien à entretenir.

<details class="encadre calcul">
<summary class="encadre-titre">Des paires aux électrons</summary>

Pour des paires de masse $m^\*=2m$ et de charge $q$, la vitesse est $\boldsymbol{v}=\frac1{m^\*}(\hbar\boldsymbol{\nabla}\theta-q\boldsymbol{A})=-\frac q{m^\*}\boldsymbol{C}$, donc $\boldsymbol{j}=qn\_s\boldsymbol{v}=-\frac{q^2n\_s}{m^\*}\boldsymbol{C}$. Avec $q^2=4e^2$, $n\_s=n/2$ et $m^\*=2m$, les facteurs 2 se compensent tous&nbsp;: il reste $ne^2/m$.

</details>

### L'aimant repoussé

Portons ce courant dans les équations de Maxwell. À l'équilibre, le champ magnétique obéit à

<p>$$\nabla^2\boldsymbol{B} = \frac{1}{\lambda_L^2}\,\boldsymbol{B}\qquad\qquad\frac1{\lambda_L^2} = \frac{\mu_0ne^2}m$$</p>

<div class="bloc bloc-theo">
<div class="bloc-titre">Effet Meissner</div>

À l'intérieur d'un supraconducteur, le champ magnétique s'éteint comme

<p>$$B(x) = B_0\,{\mathrm{e}}^{-x/\lambda_L}$$</p>

avec $\lambda\_L$ de l'ordre de quelques dizaines de nanomètres.

</div>

L'aimant n'entre pas. Il n'entre pas parce que son champ a une **portée**. Et à la [partie&nbsp;6](../tqc6/), nous avons appris à lire une portée&nbsp;: c'est l'inverse d'une masse. Une force portée par une particule sans masse va à l'infini&nbsp;; par une particule de masse $M$, elle s'éteint sur la distance $1/M$.

**Dans un supraconducteur, le photon est lourd.** Et combien pèse-t-il&nbsp;? Regardez bien&nbsp;: $\frac{\mu\_0ne^2}m$, c'est $\omega\_p^2/c^2$, avec la fréquence de plasma de la [partie&nbsp;18](../tqc18/).

<div class="bloc bloc-theo">
<div class="bloc-titre">La masse du photon</div>

<p>$$M_\gamma c^2 = \hbar\,\omega_p$$</p>

</div>

Pour l'aluminium, 15 électronvolts. La boucle est magnifique. À la [partie&nbsp;4](../tqc4/), un photon massif avait **trois** façons de vibrer, au lieu de deux pour la lumière ordinaire&nbsp;: la troisième dans le sens de sa marche. D'où vient-elle&nbsp;? C'est le son de l'hélium, avalé. Et nous la connaissions déjà sous un autre nom&nbsp;: c'est le plasmon.

<div class="encadre">
<div class="encadre-titre">Un métal ordinaire ne le fait-il pas déjà&nbsp;?</div>

Un morceau de cuivre a la même fréquence de plasma, et il renvoie la lumière. Est-ce que le photon n'y est pas déjà lourd&nbsp;? Pour ce qui vibre vite, si. Mais posez un aimant contre du cuivre, et attendez&nbsp;: le champ le traverse tranquillement. Les courants qui le repoussaient se sont usés, parce que dans une mer de Fermi il y a toujours des excitations à bas prix. Dans un supraconducteur, le gap les interdit. **Le métal repousse ce qui bouge. Le supraconducteur repousse même ce qui ne bouge pas.** C'est la seule différence, et c'est toute la différence.

</div>

### Repousser n'est pas figer

On pourrait croire que tout cela n'est qu'une conséquence de la résistance nulle. Il y a une expérience pour trancher, et Walther Meissner et Robert Ochsenfeld l'ont faite à Berlin en 1933.

Prenez un métal imaginaire, un conducteur parfait, sans aucune résistance et sans rien de plus. Le moindre changement de champ y crée des courants qui s'y opposent, pour toujours. Il ne repousse pas le champ&nbsp;: il le **fige**. Posez l'aimant quand il est chaud, refroidissez&nbsp;: le champ, déjà dedans, y reste.

Un vrai supraconducteur, lui, le **chasse** au moment où il refroidit. Peu importe l'histoire, l'état final est le même. Ce n'est pas un conducteur parfait, c'est un nouvel état de la matière, avec son propre vide.

<div class="dyn-fig">
<div class="fig-titre">Chasser ou figer</div>
<div class="tq-meissner"></div>
<p class="dyn-cap">Un cylindre vu en coupe, et les lignes du champ magnétique. Chauffez, appliquez un champ, refroidissez, coupez le champ&nbsp;: essayez tous les ordres, avec les deux matériaux. Pour le conducteur parfait, le résultat dépend de l'histoire. Pour le supraconducteur, jamais.</p>
</div>

Un aimant posé au-dessus d'un supraconducteur a donc ses lignes de champ écrasées sous lui, comme un coussin. Il flotte.

<div class="encadre anecdote">
<div class="encadre-titre">Le premier à le dire</div>

Fin 1962, Philip Anderson explique dans un article que, dans un supraconducteur, le photon et le mode sans masse de Goldstone «&nbsp;semblent capables de s'annuler l'un l'autre&nbsp;» pour ne laisser que des particules massives. Il suggère que cela pourrait intéresser les physiciens des particules, qui se plaignaient justement d'avoir trop de particules sans masse. Presque aucun ne le lit. Deux ans plus tard, Brout, Englert et Higgs, puis Guralnik, Hagen et Kibble, écrivent la version relativiste. Dans les couloirs des laboratoires de matière condensée, on parle encore du mécanisme d'Anderson–Higgs.

</div>

## Voir la phase

### Faire un tour

Si le métal a la forme d'un anneau, la phase doit se raccorder après un tour. Nous avons fait ce calcul à la [partie&nbsp;10](../tqc10/)&nbsp;: le flux magnétique dans le trou est un multiple entier de $h/q$. En 1961, deux équipes, à Stanford et à Munich, le mesurent dans de minuscules tubes d'étain et de plomb. Les entiers sont là. Et le quantum est $h/2e$, pas $h/e$&nbsp;: **la nature écrit elle-même que les électrons vont par deux.**

C'est aussi pourquoi le courant de l'anneau de plomb ne s'use pas. Pour perdre un quantum, un tourbillon de flux doit traverser tout le fil. À basse température, il faudrait l'attendre bien plus longtemps que l'âge de l'Univers.

### Deux phases face à face

Un angle seul ne se voit pas. Mais **deux**&nbsp;? Séparez deux supraconducteurs par une couche isolante de quelques atomes. Les paires peuvent la traverser par effet tunnel. Les deux phases, $\theta\_1$ et $\theta\_2$, peuvent se comparer.

En 1962, Brian Josephson, étudiant à Cambridge, vingt-deux ans, calcule ce qui passe. Notons $\delta=\theta\_2-\theta\_1$ l'écart entre les deux phases et $U$ la tension entre les deux côtés.

<div class="bloc bloc-theo">
<div class="bloc-titre">Effet Josephson</div>

<p>$$I = I_c\,\sin\delta\qquad\qquad\frac{{\mathrm{d}}\delta}{{\mathrm{d}} t} = \frac{2e}{\hbar}\,U$$</p>

</div>

Lisez la première équation&nbsp;: un courant traverse un isolant, **sans aucune tension**, simplement parce que deux angles ne sont pas les mêmes. Lisez la seconde&nbsp;: si vous imposez une tension constante, l'angle tourne régulièrement, et le courant **alterne**. Une pile, posée sur un sandwich de métal, donne un courant qui oscille près de cinq cents millions de fois par seconde pour chaque microvolt.

<div class="dyn-fig">
<div class="fig-titre">Un pendule fait d'angles</div>
<div class="tq-josephson"></div>
<p class="dyn-cap">L'écart de phase se comporte comme l'angle d'un pendule, et le courant que l'on impose comme une torsion. Tant que la torsion est faible, le pendule penche et s'immobilise&nbsp;: du courant passe, sans tension. Au-delà d'un seuil, il se met à tourner&nbsp;: une tension apparaît, et elle oscille.</p>
</div>

<details class="encadre calcul">
<summary class="encadre-titre">Deux équations en quatre lignes</summary>

De chaque côté, l'onde des paires a son énergie ($\pm eU$, puisqu'une paire qui traverse échange $2eU$), et une petite fuite $K$ vers l'autre côté&nbsp;:

<p>$${\mathrm{i}}\hbar\,\dot\phi_1 = eU\,\phi_1+K\,\phi_2\qquad{\mathrm{i}}\hbar\,\dot\phi_2 = -eU\,\phi_2+K\,\phi_1$$</p>

Écrivons $\phi\_k=\sqrt{n\_k}\\,{\mathrm{e}}^{{\mathrm{i}}\theta\_k}$. La partie imaginaire de la première équation donne $\dot n\_1=\frac{2K}\hbar\sqrt{n\_1n\_2}\\,\sin\delta$&nbsp;: c'est le courant. La différence des parties réelles, pour $n\_1=n\_2$, donne $\dot\delta=2eU/\hbar$. (Le signe de $I$ dépend du sens dans lequel on compte le courant.)

</details>

La fréquence est $2eU/h$&nbsp;: aucun détail du métal, de l'isolant, de la forme n'y entre. Deux constantes de la nature, et c'est tout. Aussi fait-on le chemin à l'envers&nbsp;: on mesure une fréquence, ce que l'on sait faire mieux que tout, et l'on en déduit une tension. **Le volt de tous les laboratoires du monde est fabriqué ainsi.** Et deux de ces jonctions dans un petit anneau forment le détecteur magnétique le plus sensible qui soit&nbsp;: on s'en sert pour écouter le champ magnétique du cerveau.

<div class="encadre anecdote">
<div class="encadre-titre">L'étudiant et le double prix Nobel</div>

John Bardeen, le B de BCS, déjà prix Nobel pour le transistor, est certain que Josephson se trompe&nbsp;: des paires ne peuvent pas traverser un isolant. En septembre 1962, à Londres, un congrès organise le face-à-face. L'homme le plus respecté du domaine contre un étudiant de vingt-deux ans, et chacun campe sur sa position. Quelques mois plus tard, l'expérience tranche&nbsp;: l'étudiant avait raison. Il aura le prix Nobel à trente-trois ans. Quant à Bardeen, il venait de se tromper, mais il reçut lui aussi, en 1972, un second prix Nobel de physique, pour la théorie BCS. Il est le seul à en avoir deux.

</div>

## Un dictionnaire

### Le boson de Higgs du plomb

Il reste une direction du chapeau dont nous n'avons rien dit&nbsp;: vers la paroi. Peut-on faire osciller non l'angle, mais la **longueur** du champ, c'est-à-dire le gap lui-même&nbsp;? Oui. Cette vibration a une énergie minimale, $2\Delta$. C'est exactement ce qu'est, dans l'Univers, le boson de Higgs. On l'a vue pour la première fois en 1980, dans un cristal de séléniure de niobium éclairé par un laser. Trente-deux ans avant le CERN, avec un appareil qui tient sur une table.

Posons côte à côte les deux histoires. La seconde sera celle de la prochaine partie.

<div class="tableau-large">

| Dans un morceau de plomb | Dans l'Univers |
|---|---|
| le champ des paires de Cooper | le champ de Higgs |
| la mer de Fermi se réorganise à 7,2 K | le vide se réorganise à $10^{15}$ K |
| le photon devient lourd | le $W$ et le $Z$ deviennent lourds |
| le magnétisme s'éteint en quelques dizaines de nanomètres | la force faible s'éteint en quelques milliardièmes de nanomètre |
| le gap $\Delta$, qui mêle électrons et trous | la masse, qui mêle gauche et droite |
| la vibration du gap, à $2\Delta$ | le boson de Higgs, à 125 GeV |
| les tourbillons de flux | peut-être des cordes cosmiques |

</div>

Les deux colonnes ne se ressemblent pas&nbsp;: **elles obéissent aux mêmes équations**, au changement de décor près. Une seule ligne manque. Dans le plomb, nous savons de quoi le champ est fait&nbsp;: de paires d'électrons. Celui de l'Univers est-il fait de quelque chose&nbsp;? Personne ne le sait.

<div class="encadre">
<div class="encadre-titre">Et les supraconducteurs «&nbsp;à haute température&nbsp;»&nbsp;?</div>

En 1986, à Zurich, Georg Bednorz et Alex Müller trouvent une céramique, donc un isolant raté, qui devient supraconductrice à 35&nbsp;K. On est monté depuis à plus de 130&nbsp;K à pression ordinaire. Il y a bien des paires, une phase, un effet Josephson. Mais ce qui colle les électrons ensemble n'est presque sûrement pas le réseau, et l'on se dispute encore pour savoir ce que c'est. Quant aux composés d'hydrogène qui supraconduisent vers 250&nbsp;K, près de la température d'un congélateur, ils suivent bien le mécanisme de cette page. Il faut seulement les comprimer à plus d'un million d'atmosphères.

</div>

## À retenir

1. Le réseau réagit avec retard&nbsp;: un électron laisse un sillage positif qui en attire un autre. C'est un échange de phonons.
2. Sur une mer de Fermi, la moindre attraction lie les électrons par paires $(\boldsymbol{p},-\boldsymbol{p})$, parce que ce sont les seules qui ont toute la surface à leur disposition.
3. L'énergie de liaison est en ${\mathrm{e}}^{-1/\lambda}$&nbsp;: hors de portée de toute somme finie de diagrammes.
4. $E=\sqrt{\xi^2+\Delta^2}$&nbsp;: le gap a la forme d'une masse.
5. Toutes les paires partagent une phase. Comme elles sont chargées, cette phase est avalée par le photon, qui devient massif&nbsp;: $M\_\gamma c^2=\hbar\omega\_p$.
6. Un photon massif a une portée finie&nbsp;: l'aimant est chassé.
7. Deux phases se comparent&nbsp;: $I=I\_c\sin\delta$, et la tension fait tourner $\delta$.

<div class="encadre pieges">
<div class="encadre-titre">Pièges</div>

- Un supraconducteur n'est pas seulement un conducteur parfait&nbsp;: il chasse le champ, au lieu de le figer.
- Une paire de Cooper n'est pas un petit objet que l'on pourrait suivre. C'est une façon, pour toute la mer, de s'organiser.
- «&nbsp;La symétrie de jauge est brisée&nbsp;» est un raccourci. Une jauge est une convention, elle ne peut pas se briser. Ce qui est réel&nbsp;: le photon massif, le flux quantifié, l'effet Josephson.
- Dans les cas où $\xi$ et $p$ se ressemblent, n'oubliez pas que la «&nbsp;vitesse de la lumière&nbsp;» des électrons est ici leur vitesse à la surface de Fermi.
- La masse du photon ne dépend pas du gap (au zéro absolu, dans un métal pur). Le gap décide **si** le photon est lourd, la densité décide **combien**.

</div>

**Et maintenant&nbsp;?** Un seul angle, un seul photon, et déjà tout cela. Que se passe-t-il si, au lieu de choisir une phase en chaque point, chacun peut choisir ce qu'il appelle «&nbsp;électron&nbsp;» et ce qu'il appelle «&nbsp;neutrino&nbsp;»&nbsp;? Les rotations ne commutent plus, les messagers se mettent à parler entre eux. Et si le vide tout entier est un supraconducteur, l'un des plus grands mystères de la physique s'éclaire&nbsp;: d'où vient la masse. C'est la [partie&nbsp;20](../tqc17/).

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../tqc18/">‹ Partie 18</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../tqc17/">Partie 20 ›</a>
</nav>

<script src="/js/legendes.js"></script>
<script src="/js/dynsys.js"></script>
<script src="/js/tqc/commun.js"></script>
<script src="/js/tqc/supraconducteurs.js"></script>
<script type="module" src="/js/tqc/supraconducteurs3d.js"></script>
