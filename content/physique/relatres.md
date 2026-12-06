+++
title = "Relativité restreinte"
date = 2021-03-06T14:20:50+01:00
weight = 3
chapter = false
csscommun = ["maths.css", "dyn.css"]
+++

# Relativité restreinte

Vidéos et simulation pour aborder la relativité restreinte par la géométrie de l'espace-temps.

## Vision géométrique

Série de vidéos sur la relativité restreinte avec un angle plutôt géométrique.

*Source : le génial petit livre* Very special relativity – An illustrated guide *de Sander Bais.*

{{< youtube-plus id="jSy3EsPW1IY" ratio="16x9" width="800" shadow="true" rounded="true" >}}

{{< youtube-plus id="tlsvgfi3Gf4" ratio="16x9" width="800" shadow="true" rounded="true" >}}

{{< youtube-plus id="-PW_jxLDIP4" ratio="16x9" width="800" shadow="true" rounded="true" >}}

{{< youtube-plus id="HfRGuGCkkHk" ratio="16x9" width="800" shadow="true" rounded="true" >}}

{{< youtube-plus id="omKgmrTK66s" ratio="16x9" width="800" shadow="true" rounded="true" >}}

{{< youtube-plus id="Re5ntKoVDjU" ratio="16x9" width="800" shadow="true" rounded="true" >}}

<br>

### Diagrammes d'espace-« temps propre »

**FloatHeadPhysics** communique bien dans la vidéo suivante la joie de la découverte d'un modèle explicatif simple. Ici, elle vient de ce merveilleux petit livre illustré&nbsp;: [*Relativity visualized* de Lewis Carroll Epstein](https://archive.org/details/L.EpsteinRelativityVisualizedelemTxt1994Insight/mode/2up?view=theater).

{{< youtube-plus id="TJmgKdc7H34" ratio="16x9" width="800" shadow="true" rounded="true" >}}

<div class="encadre">
<div class="encadre-titre">Limites des diagrammes d'Epstein</div>

Les diagrammes utilisant le temps propre permettent de bonnes intuitions, mais ils ne peuvent pas se substituer aux diagrammes de Minkowski comme outil de travail.

Ce ne sont même pas vraiment des diagrammes d'espace-temps, puisque le temps propre n'est pas une coordonnée globale&nbsp;: il dépend du référentiel.

Mathématiquement, $\tau=\int \sqrt{g_{\mu\nu}\\,dx^\mu dx^\nu}$ (avec une signature $(+,-,-,-)$), et l'on ne peut donc pas écrire $d\tau = f_\mu(x)\\,dx^\mu$. Cela signifie que $\tau$ n'est pas une différentielle exacte, et par suite qu'une intégrale du temps propre dépend du chemin choisi.

Résultat, la notion d'événement perd son sens&nbsp;: dans un diagramme de Minkowski, chaque point est un événement unique $(t,x)$, ce qu'on attend d'une description de l'espace-temps, alors que ce n'est plus le cas dans les diagrammes d'Epstein. Les retrouvailles des jumeaux de Langevin ont lieu en deux points distincts, par exemple.

</div>

<br>

## Masse du photon

{{< youtube-plus id="wiBsfvW5AWY" ratio="16x9" width="800" shadow="true" rounded="true" >}}


<br>

## Paradoxe des jumeaux

{{< youtube-plus id="wmuh2K08jwY" ratio="16x9" width="800" shadow="true" rounded="true" >}}

<br>

### Un demi-tour progressif d'Alice

Dans la version la plus simple, Alice fait demi-tour instantanément&nbsp;: sa vitesse change de signe d'un coup, et l'âge de Bob *pour Alice* fait un saut. La simulation suivante adoucit ce demi-tour&nbsp;: la vitesse d'Alice varie de façon continue, de $+v_0$ à $-v_0$, sur une durée réglable. Bob reste immobile, son temps $t$ va de 0 à 10, et l'on prend $c=1$.

<div class="dyn-fig">
<div class="fig-titre">Les âges des jumeaux pendant le demi-tour d'Alice</div>
<div class="jm-fig"></div>
<p class="dyn-cap">À gauche, le diagramme d'espace-temps (le temps monte, l'espace est à l'horizontale)&nbsp;: la ligne d'univers de Bob est verticale, celle d'Alice part, fait demi-tour et revient. Les points roses sont les anniversaires de Bob (un par unité de temps), les points bleus ceux d'Alice (un par unité de temps propre). Faites glisser verticalement dans le diagramme, ou utilisez le curseur, pour changer le temps de Bob. À droite, l'âge d'Alice selon Bob (haut) et l'âge de Bob selon Alice (bas)&nbsp;; la diagonale en pointillés correspond à deux âges égaux.</p>
</div>

### Lecture de la simulation

- **Alice vue par Bob.** La droite de simultanéité de Bob est horizontale (en rose, pointillés)&nbsp;: elle coupe la ligne d'univers d'Alice au point où Alice a l'âge propre
  $$\tau(t)=\int_0^t\sqrt{1-v(t')^2}\\,dt'.$$
  C'est le graphe du haut. Comme $\sqrt{1-v^2}\le 1$, Alice vieillit moins vite que Bob et revient plus jeune.
- **Bob vu par Alice.** La droite de simultanéité d'Alice (en bleu, pointillés) passe par Alice et vérifie $t'-t=v\\,(x'-x)$. Elle coupe la ligne d'univers de Bob ($x'=0$) à l'instant
  $$t_{\text{Bob}}=t-v\\,x.$$
  C'est le graphe du bas. À l'aller, $v>0$ et $x>0$&nbsp;: la droite monte vers la droite et Bob paraît plus jeune qu'il ne l'est pour lui-même. Au retour, $v<0$ et la droite descend vers la droite.
- **Les signaux lumineux** (en ambre) relient les deux jumeaux à 45°&nbsp;: ils indiquent à quel âge de l'autre arrive la lumière reçue à l'instant courant. Ce n'est pas la même chose que l'âge de l'autre «&nbsp;maintenant&nbsp;», qui dépend du référentiel.

Pendant le demi-tour, la droite de simultanéité d'Alice pivote, et l'âge de Bob pour Alice avance vite. Sa dérivée vaut

$$\frac{d t_{\text{Bob}}}{dt}=1-v^2-x\\,\frac{dv}{dt}.$$

Pendant le demi-tour, $dv/dt<0$&nbsp;: le terme $-x\\,dv/dt$ est positif, et d'autant plus grand que Alice est loin de Bob et que le demi-tour est bref. Avec le bouton «&nbsp;Demi-tour brutal&nbsp;», cette avance devient un saut, de $2v_0\\,x_{\max}$ où $x_{\max}$ est la distance au moment du demi-tour. Bob n'a pourtant rien vécu de particulier à ce moment-là&nbsp;: c'est la définition du «&nbsp;maintenant&nbsp;» d'Alice qui a pivoté.

<br>

## Champ magnétique

Il n'y a pas de champ magnétique, seulement un champ électrique et du mouvement. En cela, le champ magnétique est l'illustration la plus spectaculaire de la relativité restreinte puisque le moindre aimant est une manifestation de la théorie d'Einstein&nbsp;!

{{< youtube-plus id="YQYytiD4MO0" ratio="16x9" width="800" shadow="true" rounded="true" >}}

<script src="/js/dynsys.js"></script>
<script src="/js/jumeaux.js"></script>
