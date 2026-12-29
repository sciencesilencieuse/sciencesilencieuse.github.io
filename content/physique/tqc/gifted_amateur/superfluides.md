+++
title = "TQC-11 : les superfluides"
date = 2026-12-23T10:00:00+01:00
weight = 12
hidden = true
csscommun = ["maths.css", "dyn.css", "tqc.css"]
+++

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../tqc10/">‹ Partie 10</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../tqc11/">Partie 12 ›</a>
</nav>

# Le liquide qui ne sait pas s'arrêter

<p class="tqc-source">Partie 11 des notes de lecture de <i>Quantum Field Theory for the Gifted Amateur</i>, de Thomas Lancaster et Stephen Blundell.</p>

Pompez sur un bain d'hélium liquide pour le refroidir. Il bout, furieusement, de partout. La température descend&nbsp;: 2,4 kelvins, 2,3, 2,2... À 2,17, d'un coup, plus une bulle. Le liquide est devenu lisse comme un miroir.

Ce calme cache un monstre. Ce liquide traverse sans peine des fentes si fines que rien d'autre n'y passe. Versé dans un bécher, il en sort tout seul&nbsp;: il grimpe le long de la paroi, passe par-dessus le bord et goutte en dessous, jusqu'à la dernière goutte. Lancé dans un anneau, il tourne encore des heures plus tard, sans ralentir de façon mesurable.

Que lui est-il arrivé&nbsp;? Rien, du point de vue du chimiste&nbsp;: ce sont toujours les mêmes atomes. Mais le vide de ce liquide a changé de forme, et cette forme est celle du chapeau de la [partie&nbsp;9](../tqc9/). **Tout ce que nous avons appris sur les symétries brisées et sur les nœuds, un seau d'hélium le montre à l'œil nu.**

Le chemin&nbsp;:

1. des milliards de milliards d'atomes décrits par **une seule flèche** en chaque point&nbsp;;
2. pourquoi il ne freine pas&nbsp;: une droite, une courbe, et rien d'autre&nbsp;;
3. d'où vient cette courbe&nbsp;: il faut que les atomes se **repoussent**&nbsp;;
4. pourquoi il refuse de tourner, sauf par **tourbillons entiers**&nbsp;;
5. pourquoi un courant peut durer toujours.

## Un seul champ pour tous

### Quand les ondes se touchent

Un atome est une onde, et plus il est lent, plus cette onde est longue. À température ordinaire, elle est bien plus petite qu'un atome, et chacun mène sa vie. Refroidissons. Les ondes s'allongent. Il vient un moment où chacune atteint sa voisine&nbsp;: on ne peut plus dire quel atome est où.

Pour l'hélium liquide, ce moment se calcule avec trois nombres&nbsp;: la masse de l'atome, l'écart entre deux atomes et la constante de Planck. On trouve environ 3&nbsp;kelvins. L'expérience dit 2,17. Pour un calcul qui ignore toutes les forces, c'est remarquable.

Que font alors les atomes&nbsp;? L'atome d'hélium&nbsp;4 est un **boson** (deux protons, deux neutrons, deux électrons&nbsp;: six fermions, un nombre pair). Or, à la [partie&nbsp;1](../tqc1/), nous avons vu que les bosons aiment la compagnie&nbsp;: plus un état est occupé, plus il attire. Une part immense des atomes tombe dans le **même** état. C'est la condensation de Bose–Einstein.

<details class="encadre calcul">
<summary class="encadre-titre">Les trois kelvins</summary>

Une agitation thermique $k\_BT$ correspond à une longueur d'onde $\lambda=h/\sqrt{2\pi mk\_BT}$. Le calcul d'Einstein, en 1925, montre que la condensation commence quand un cube de côté $\lambda$ contient 2,6 atomes&nbsp;:

<p>$$k_BT_c = \frac{2\pi\hbar^2}{m}\left(\frac{n}{2{,}612}\right)^{2/3}$$</p>

Avec $m=6{,}65\cdot10^{-27}$&nbsp;kg et $n=2{,}18\cdot10^{28}$ atomes par mètre cube, $T\_c=3{,}1$&nbsp;K.

</details>

### Une flèche en chaque point

Si tant d'atomes partagent la même onde, inutile de les suivre un par un. Il suffit de cette onde. En chaque point du liquide, elle est une flèche, avec une longueur et un angle.

<div class="bloc bloc-def">
<div class="bloc-titre">Champ du superfluide</div>

<p>$$\phi(\boldsymbol{x}) = \sqrt{n(\boldsymbol{x})}\;{\mathrm{e}}^{{\mathrm{i}}\theta(\boldsymbol{x})}$$</p>

$n$ est la densité du condensat, $\theta$ sa **phase**.

</div>

D'ordinaire, une onde quantique ne donne que des probabilités. Ici, elle est portée par $10^{22}$ atomes à la fois, et la probabilité devient de la matière. C'est ce qui était arrivé à la lumière avec les **états cohérents**&nbsp;: tellement de photons dans le même état que le champ quantique redevient un champ ordinaire, que l'on peut mesurer. Un superfluide est à la matière ce que le laser est à la lumière.

### Quelle symétrie est brisée&nbsp;?

Quel angle $\theta$ le liquide choisit-il&nbsp;? Aucun n'est meilleur qu'un autre. Faire tourner toutes les flèches du même angle ne change rien&nbsp;: c'est la symétrie qui, d'après Noether, conserve le **nombre d'atomes**. Écrivons l'énergie la plus simple qui la respecte&nbsp;:

<p>$$U = -\mu\,|\phi|^2+\frac g2\,|\phi|^4$$</p>

Le premier terme dit qu'un atome gagne de l'énergie $\mu$ à entrer dans le liquide. Le second, que deux atomes au même endroit se repoussent, avec une force $g$. Vous reconnaissez le chapeau.

<div class="schema">
<div class="tqc-fig" style="max-width:520px"><img src="/symbris.png" alt="Potentiel en forme de fond de bouteille, et vue de dessus avec le cercle des minima"></div>
<p class="schema-cap">Le même dessin qu'à la <a href="../tqc9/">partie&nbsp;9</a>. Le rayon du creux donne la densité, $n=\mu/g$. L'angle est libre, et le liquide en choisit un.</p>
</div>

**Un liquide superfluide est un liquide qui s'est mis d'accord sur un angle.**

<div class="encadre">
<div class="encadre-titre">Et le nombre d'atomes, alors&nbsp;?</div>

Si la symétrie qui conserve les atomes est brisée, est-ce que des atomes disparaissent&nbsp;? Non. Découpez par la pensée un petit cube dans le liquide. Des atomes y entrent et en sortent sans cesse&nbsp;: leur nombre dans le cube est flou. C'est le prix d'un angle net, exactement comme une position nette coûte une impulsion floue. Dans la bouteille entière, le compte y est.

</div>

### L'angle qui coule

Un angle, cela paraît abstrait. Voici ce qu'il fait. Une onde d'impulsion $\boldsymbol{p}$ a pour phase $\boldsymbol{p}\cdot\boldsymbol{x}/\hbar$&nbsp;: son angle augmente régulièrement quand on avance, d'autant plus vite que l'impulsion est grande. Lisons cette phrase à l'envers. **Là où l'angle varie, le liquide coule.**

<div class="bloc bloc-theo">
<div class="bloc-titre">Vitesse d'un superfluide</div>

<p>$$\boldsymbol{v} = \frac\hbar m\,\boldsymbol{\nabla}\theta$$</p>

</div>

Si toutes les flèches sont parallèles, le liquide est au repos. Si elles tournent peu à peu le long d'un tuyau, il coule. Pour de l'hélium, dix tours de flèche par millimètre donnent une vitesse d'un millimètre par seconde. Tout le reste de cette partie sort de cette petite formule.

## Pourquoi il ne freine pas

### Qu'est-ce que freiner&nbsp;?

Une rivière ralentit contre ses rives. Où va son énergie&nbsp;? Dans de petites agitations&nbsp;: remous, sons, chaleur. Freiner, c'est toujours **créer des excitations**. Un liquide qui ne pourrait pas en créer ne pourrait pas freiner.

Plaçons-nous sur le liquide. Vu d'ici, c'est la rive qui défile, à la vitesse $v$. Ou un obstacle quelconque, lourd. Pour qu'il ralentisse, il doit donner au liquide une excitation, d'énergie $E$ et d'impulsion $p$. Mais les deux ne sont pas indépendantes&nbsp;: un objet lourd qui perd une impulsion $p$ (dans le sens de sa marche) perd l'énergie $vp$. Ni plus, ni moins.

<details class="encadre calcul">
<summary class="encadre-titre">Pourquoi vp&nbsp;?</summary>

L'énergie cinétique de l'obstacle est $\frac12Mv^2$, son impulsion $Mv$. Retirons $p$ à l'impulsion&nbsp;:

<p>$$\frac{(Mv)^2}{2M}-\frac{(Mv-p)^2}{2M} = vp-\frac{p^2}{2M}$$</p>

Pour un obstacle lourd, le dernier terme est négligeable. Si l'excitation part de travers, l'obstacle perd encore moins&nbsp;: $\boldsymbol{v}\cdot\boldsymbol{p}\leqslant vp$.

</details>

Il faut donc trouver une excitation telle que $E(p)=vp$, ou moins si elle part de travers. Dessinons. En abscisse, l'impulsion&nbsp;; en ordonnée, l'énergie. Ce que le liquide sait faire est une courbe. Ce que l'obstacle peut payer est une droite, de pente $v$. **Si la droite passe sous la courbe partout, l'obstacle n'a pas les moyens. Il ne peut rien créer. Il ne ralentit pas.**

<div class="bloc bloc-theo">
<div class="bloc-titre">Critère de Landau</div>

Un superfluide s'écoule sans frottement tant que sa vitesse est inférieure à

<p>$$v_c = \min_p\;\frac{E(p)}p$$</p>

C'est la pente de la droite la plus raide qui, partant de l'origine, ne traverse pas la courbe.

</div>

Une question de géométrie, donc. Essayons avec trois liquides.

- **Des atomes libres.** $E=p^2/2m$. Cette parabole part à plat&nbsp;: la moindre droite la coupe. $v\_c=0$, le moindre mouvement freine.
- **Un liquide où les seules excitations sont des sons.** $E=cp$. La courbe est elle-même une droite. $v\_c=c$&nbsp;: il faut dépasser la vitesse du son.
- **L'hélium.** Sa courbe commence comme un son, monte, puis redescend dans un creux. C'est le creux que la droite touche en premier.

<div class="dyn-fig">
<div class="fig-titre">Un obstacle a-t-il les moyens de freiner&nbsp;?</div>
<div class="tq-landau"></div>
<p class="dyn-cap">En haut, la courbe des excitations du liquide et la droite de l'obstacle, de pente $v$. En bas, l'obstacle qui avance. Augmentez sa vitesse&nbsp;: tant que la droite reste sous la courbe, il file sans rien perdre. Dès qu'elle la coupe, il sème des excitations et ralentit.</p>
</div>

Vous avez déjà vu cela. Un canard qui nage assez lentement ne fait pas de sillage. Un avion qui va plus vite que le son, une particule qui va plus vite que la lumière dans l'eau, laissent derrière eux un cône&nbsp;: c'est la même droite qui coupe la même sorte de courbe.

<div class="encadre anecdote">
<div class="encadre-titre">Une lettre au Kremlin</div>

Hiver 1937. À Moscou, Piotr Kapitsa découvre que l'hélium coule sans viscosité. À Cambridge, John Allen et Don Misener font la même observation, et les deux articles paraissent dans le même numéro de *Nature*, en janvier 1938. Kapitsa forge le mot «&nbsp;superfluide&nbsp;». En avril, son meilleur théoricien, Lev Landau, est arrêté pour avoir participé à un tract comparant Staline à Hitler. Kapitsa écrit au pouvoir&nbsp;: il vient de faire une grande découverte, et un seul homme en URSS est capable de l'expliquer. Landau sort de prison au bout d'un an, sous la responsabilité personnelle de Kapitsa. En 1941, il publie l'explication. Vous venez de la lire.

</div>

## D'où vient la courbe

### Deux directions dans le chapeau

Pourquoi les excitations d'un superfluide sont-elles des sons, et pas des atomes qui sautent&nbsp;? Regardons le chapeau. Autour du vide choisi, il y a deux directions&nbsp;: vers la paroi, on change la **longueur** de la flèche, donc la densité&nbsp;; le long du creux, on change son **angle**.

À la [partie&nbsp;9](../tqc9/), cela faisait deux particules&nbsp;: une lourde et une sans masse. Ici, il n'y en a qu'une. Regardez ce que font la densité et l'angle.

- Si l'angle varie d'un point à l'autre, le liquide coule, donc la **densité** change.
- Si la densité est trop forte quelque part, les atomes s'y repoussent, leur énergie est plus élevée. Or une énergie est une vitesse de rotation de la phase&nbsp;: l'**angle** change.

Chacun fait bouger l'autre. C'est exactement ce que font la position et l'impulsion d'un ressort. Les deux directions du chapeau ne sont pas deux oscillateurs, elles sont **les deux moitiés d'un seul**. Et cet oscillateur, une densité trop forte qui pousse le liquide voisin, nous l'appelons d'ordinaire un son.

<div class="bloc bloc-theo">
<div class="bloc-titre">Excitations de Bogolioubov</div>

<p>$$E(p) = \sqrt{\frac{p^2}{2m}\left(\frac{p^2}{2m}+2gn\right)}$$</p>

</div>

<details class="encadre calcul">
<summary class="encadre-titre">Les deux moitiés d'un ressort</summary>

Écrivons $\phi=\sqrt{n+\delta n}\\;{\mathrm{e}}^{{\mathrm{i}}\theta}$ dans l'équation de Schrödinger du champ, avec le potentiel ci-dessus, et ne gardons que le premier ordre (avec $\hbar=1$). La partie imaginaire donne la conservation des atomes, la partie réelle la rotation de la phase&nbsp;:

<p>$$\frac{\partial\,\delta n}{\partial t} = -\frac nm\,\nabla^2\theta\qquad\qquad\frac{\partial\theta}{\partial t} = -g\,\delta n+\frac{1}{4mn}\,\nabla^2\delta n$$</p>

Pour une onde d'impulsion $p$, $\nabla^2$ devient $-p^2$. En dérivant la première équation et en y portant la seconde&nbsp;:

<p>$$\omega^2 = \frac{np^2}m\left(g+\frac{p^2}{4mn}\right) = \frac{p^2}{2m}\left(\frac{p^2}{2m}+2gn\right)$$</p>

</details>

Lisons cette formule aux deux bouts.

- **Vu de loin** ($p$ petit), le terme $2gn$ l'emporte, et $E=cp$, avec $c=\sqrt{gn/m}$. C'est un son. C'est aussi le **mode de Goldstone** de la phase, sans masse, comme promis par le théorème.
- **Vu de près** ($p$ grand), $E\approx p^2/2m+gn$&nbsp;: un atome ordinaire, un peu gêné par ses voisins.

La même excitation est une onde collective quand on la regarde de loin, et un atome quand on la regarde de près. La frontière est une longueur, $\xi=\hbar/\sqrt{2mgn}$, la distance en dessous de laquelle le liquide oublie qu'il est un liquide.

Et maintenant la surprise. Faites $g=0$&nbsp;: plus de répulsion. La courbe redevient la parabole, et $v\_c$ tombe à zéro. **Un gaz parfaitement condensé, dont tous les atomes sont dans le même état, n'est pas superfluide.** Ce n'est pas l'ordre qui protège du frottement, c'est la répulsion&nbsp;: parce que chaque atome pousse ses voisins, on ne peut plus en déranger un seul. Il faut tous les déranger, et cela coûte.

<details class="encadre calcul">
<summary class="encadre-titre">La même chose avec des opérateurs, et une vieille connaissance</summary>

Comme l'état d'impulsion nulle contient un nombre $N$ énorme d'atomes, y ajouter ou en retirer un ne change rien&nbsp;: on peut remplacer ${\hat{a}}\_0$ et ${\hat{a}^\dagger}\_0$ par le nombre $\sqrt N$. Il reste, pour chaque paire d'impulsions opposées,

<p>$$\hat{H} = \sum_{\boldsymbol{p}}\left[A\,{\hat{a}^\dagger}_{\boldsymbol{p}}{\hat{a}}_{\boldsymbol{p}}+\frac B2\left({\hat{a}^\dagger}_{\boldsymbol{p}}{\hat{a}^\dagger}_{-\boldsymbol{p}}+{\hat{a}}_{\boldsymbol{p}}{\hat{a}}_{-\boldsymbol{p}}\right)\right]$$</p>

avec $A=\frac{p^2}{2m}+gn$ et $B=gn$. Le terme $B$ sort deux atomes du condensat, ou les y remet. Pour s'en débarrasser, on cherche de nouvelles particules, mélanges de créations et d'annihilations&nbsp;:

<p>$$\hat{\alpha}_{\boldsymbol{p}} = \cosh\chi\;{\hat{a}}_{\boldsymbol{p}}+\sinh\chi\;{\hat{a}^\dagger}_{-\boldsymbol{p}}$$</p>

Pourquoi un cosinus **hyperbolique**&nbsp;? Pour que $\hat{\alpha}$ soit encore un boson, il faut $\[\hat{\alpha},\hat{\alpha}^\dagger\]=1$, c'est-à-dire $\cosh^2\chi-\sinh^2\chi=1$. C'est la géométrie des changements de référentiel d'Einstein&nbsp;! Et comme une énergie et une impulsion ont pour invariant $\sqrt{E^2-p^2}$, le couple $(A,B)$ a pour invariant

<p>$$E = \sqrt{A^2-B^2} = \sqrt{\left(\tfrac{p^2}{2m}+gn\right)^2-(gn)^2}$$</p>

ce qui redonne la formule. Gardez ce calcul en mémoire&nbsp;: à la [partie&nbsp;19](../supraconducteurs/), nous ferons le même avec des fermions. Le signe moins deviendra un signe plus, l'hyperbole un cercle, et il en sortira une masse.

</details>

### L'hélium, et son creux

La formule de Bogolioubov suppose des atomes qui se repoussent faiblement. On l'a vérifiée point par point sur des gaz de rubidium ultra-froids, au début des années 2000. L'hélium, lui, est un liquide serré, et sa courbe a un creux que Landau a deviné avant qu'on ne le mesure. Les excitations du fond de ce creux ont reçu le joli nom de **rotons**.

Pourquoi un creux&nbsp;? Feynman a donné l'argument. La longueur d'onde y est égale à la distance entre deux atomes voisins. Or, dans un liquide serré, les atomes sont déjà rangés à peu près avec cet écart. Une onde de densité qui a justement ce pas ne demande presque aucun effort.

<details class="encadre calcul">
<summary class="encadre-titre">Les nombres de l'hélium</summary>

Le creux est à $p\_0/\hbar=1{,}92\cdot10^{10}$&nbsp;m⁻¹, avec une énergie $\Delta/k\_B=8{,}65$&nbsp;K. D'où

<p>$$v_c\approx\frac{\Delta}{p_0} = 59\text{ m/s}$$</p>

alors que le son s'y propage à 238&nbsp;m/s. On a pu vérifier cette vitesse dans les années 1970, en tirant de minuscules ions à travers le liquide. Mais pour un écoulement ordinaire, dans un tube, le frottement réapparaît bien plus tôt, à quelques centimètres par seconde, voire moins. Une autre sorte d'excitation, beaucoup moins chère, nous a échappé. C'est l'objet de la suite.

</details>

## Pourquoi il refuse de tourner

### Le seau de Newton, revisité

Posez un seau d'eau sur un tourne-disque. L'eau finit par tourner avec le seau. Faites-le avec un superfluide, très lentement. Le seau tourne. Le liquide, non. Il reste immobile par rapport aux étoiles.

La raison est dans la petite formule $\boldsymbol{v}=\frac\hbar m\boldsymbol{\nabla}\theta$. Suivons un cercle dans le liquide et additionnons la vitesse le long du chemin. Cela revient à additionner les variations de l'angle. Or, quand on a fait le tour, la flèche doit être revenue à son point de départ. Elle a pu tourner sur elle-même zéro fois, une fois, deux fois. **Jamais une demi-fois.**

<div class="bloc bloc-theo">
<div class="bloc-titre">Quantification de la circulation</div>

<p>$$\oint\boldsymbol{v}\cdot{\mathrm{d}}\boldsymbol{l} = n\,\frac hm\qquad n\in\mathbb Z$$</p>

Pour l'hélium, $h/m=10^{-7}$&nbsp;m²/s.

</div>

Un nombre entier, encore, et pour la même raison qu'à la [partie&nbsp;10](../tqc10/)&nbsp;: on compte des tours. Entre «&nbsp;ne pas tourner&nbsp;» et «&nbsp;tourner d'un quantum&nbsp;», il n'y a rien. Tant que le seau est trop lent, la meilleure réponse est zéro.

### Les tourbillons

Que se passe-t-il si l'on insiste&nbsp;? Si $n=1$ sur un grand cercle, alors, en resserrant le cercle, on trouve encore 1, et encore 1. Au centre, la flèche devrait pointer partout à la fois. Le liquide n'a qu'une issue&nbsp;: s'effacer. Au cœur du tourbillon, il n'y a plus de superfluide. C'est le **vortex** de la [partie&nbsp;10](../tqc10/), et celui-ci mouille.

<div class="bloc bloc-theo">
<div class="bloc-titre">Un tourbillon</div>

<p>$$v(r) = \frac{\hbar}{m\,r}$$</p>

Son cœur a la largeur d'un atome. Sa longueur est celle du seau.

</div>

<div class="schema">
<div class="tqc-fig" style="max-width:420px"><img src="/vortexenroulements.png" alt="Quatre champs de flèches d&#x27;enroulement 1, 1, moins 1 et 2"></div>
<p class="schema-cap">Les nœuds de la <a href="../tqc10/">partie&nbsp;10</a>. Les flèches donnent maintenant l'angle de l'hélium. Un superfluide préfère toujours deux tourbillons simples (a) à un tourbillon double (d).</p>
</div>

À la [partie&nbsp;10](../tqc10/), nous avions buté sur un problème&nbsp;: l'énergie d'un tel vortex grandit sans limite avec la taille du système, comme un logarithme. Un champ de jauge venait le sauver. L'hélium n'a pas de charge, donc pas de champ de jauge. Rien ne vient le sauver, sauf... le bord du seau. L'énergie est grande mais finie, et il faut que la rotation la paie.

<details class="encadre calcul">
<summary class="encadre-titre">Le prix d'un tourbillon</summary>

Par unité de longueur, l'énergie cinétique d'un tourbillon de $n$ quanta au centre d'un seau de rayon $R$ est

<p>$$\int_a^R\frac{\rho v^2}2\,2\pi r\,{\mathrm{d}} r = \pi\rho\left(\frac{n\hbar}m\right)^2\ln\frac Ra$$</p>

où $a$ est la taille du cœur. Le carré de $n$ explique pourquoi un tourbillon double se sépare en deux simples&nbsp;: $2^2\gt 1^2+1^2$.

Dans un seau qui tourne à la vitesse angulaire $\Omega$, un moment cinétique $L$ fait gagner l'énergie $\Omega L$, avec ici $L=\rho\pi R^2\hbar/m$ pour $n=1$. Le premier tourbillon devient avantageux à

<p>$$\Omega_c = \frac{\hbar}{mR^2}\ln\frac Ra$$</p>

Pour un seau d'un centimètre de rayon, $\Omega\_c=3\cdot10^{-3}$&nbsp;rad/s&nbsp;: un tour toutes les 36&nbsp;minutes. (En pratique, des tourbillons restent souvent accrochés aux aspérités du seau, et il faut beaucoup de soin pour voir un liquide vraiment immobile.)

</details>

Faisons tourner le seau de plus en plus vite. Un premier tourbillon entre par le bord et s'installe au centre. Puis un deuxième, un troisième. Ils tournent tous dans le même sens, donc ils se repoussent, et ils se rangent en triangles, comme des oranges sur un étal.

<div class="dyn-fig">
<div class="fig-titre">Un liquide qui tourne par paquets</div>
<div class="tq-seau"></div>
<p class="dyn-cap">Vu de dessus, un seau de superfluide d'un dixième de millimètre de rayon. Les couleurs sont l'angle $\theta$&nbsp;; chaque point blanc est un tourbillon. La courbe donne la vitesse moyenne du liquide à chaque distance du centre&nbsp;; en pointillés, celle d'un liquide ordinaire. Plus il y a de tourbillons, mieux elle suit les pointillés, sauf dans la bande vide près du bord.</p>
</div>

Voyez ce que fait la courbe. Aucun morceau de ce liquide ne tourne sur lui-même. Mais, avec assez de tourbillons, l'ensemble **imite** un liquide qui tourne. Un tour par seconde suffit pour en avoir plus de dix mille par centimètre carré. Le monde lisse que nous connaissons est peut-être toujours ainsi&nbsp;: une foule d'entiers, vue de loin.

<div class="encadre anecdote">
<div class="encadre-titre">Une remarque dans la salle</div>

Florence, 1949, un congrès de physique statistique. Un orateur vient de finir. Lars Onsager, norvégien, réputé incompréhensible, prend la parole pour un commentaire de quelques lignes&nbsp;: au fait, dans l'hélium, les tourbillons sont quantifiés, et le quantum de circulation est $h/m$. Personne ne relève. Six ans plus tard, Feynman retrouve l'idée tout seul et en tire toutes les conséquences. En 1961, Joe Vinen mesure le quantum avec un fil tendu dans l'hélium, dont le tourbillon fait tourner la vibration. En 1979, à Berkeley, on photographie enfin les petits points, un par un. En 2000, à Paris, l'équipe de Jean Dalibard les fait naître dans un gaz, en le remuant avec un laser en guise de petite cuillère.

</div>

<div class="encadre">
<div class="encadre-titre">Les étoiles qui trébuchent</div>

Une étoile à neutrons est un noyau d'atome de vingt kilomètres de diamètre. À l'intérieur, les neutrons sont superfluides, et l'étoile tourne sur elle-même plusieurs fois par seconde&nbsp;: elle est criblée de tourbillons. Son rythme, que l'on capte par radio, ralentit doucement. Mais de temps en temps, il **accélère** d'un coup, d'un millionième. L'explication la plus répandue&nbsp;: les tourbillons s'accrochent à la croûte, le liquide garde sa rotation pendant que la croûte ralentit, puis des milliers de milliards d'entre eux se décrochent ensemble. Une étoile qui trébuche sur des nombres entiers.

</div>

## Pourquoi le courant dure toujours

Il reste une énigme. Le critère de Landau dit qu'un obstacle ne peut pas créer de sons. Mais un écoulement qui ne ralentit pas pendant des heures, malgré les chocs, les poussières, la chaleur&nbsp;? Il y a une raison plus profonde, et vous la connaissez déjà.

Remplissons un anneau. Le long de l'anneau, la flèche fait, disons, cinq tours&nbsp;: le liquide circule. Peut-il ralentir **un peu**&nbsp;? Non. Il lui faudrait cinq tours moins un peu, et la flèche ne se raccorderait plus. Il ne peut passer que de cinq à quatre. Et pour effacer un tour, il n'y a pas de demi-mesure&nbsp;: il faut couper la flèche quelque part, c'est-à-dire faire traverser tout l'anneau par un tourbillon, du trou vers l'extérieur ou de l'extérieur vers le trou. **Le courant est un nœud.** Il dure pour la même raison que la torsion d'une ceinture bouclée.

<div class="dyn-fig">
<div class="fig-titre">Défaire un tour</div>
<div class="tq-anneau"></div>
<p class="dyn-cap">Un anneau de superfluide vu de dessus&nbsp;; la couleur est l'angle de la flèche. Suivez une couleur&nbsp;: elle revient autant de fois qu'il y a de tours. Prenez le tourbillon (le point blanc) et essayez de changer ce nombre. Tant qu'il n'a pas traversé l'anneau de part en part, rien n'est acquis.</p>
</div>

Voilà aussi pourquoi l'hélium freine plus tôt que ne le dit la courbe de Landau. L'excitation bon marché qui nous manquait, c'est le tourbillon. Quand l'écoulement est assez rapide, il s'en forme aux aspérités de la paroi, sous forme de petits anneaux, comme des ronds de fumée. Chacun qui traverse emporte un tour.

<div class="encadre">
<div class="encadre-titre">À quoi sert un liquide aussi étrange&nbsp;?</div>

À refroidir la plus grande machine du monde. Les aimants de l'accélérateur du CERN, vingt-sept kilomètres, baignent dans une centaine de tonnes d'hélium superfluide, à 1,9&nbsp;kelvin&nbsp;: plus froid que le ciel entre les galaxies. La superfluidité a une autre conséquence, celle qui a fait cesser les bulles au début de cette page. Le liquide transporte la chaleur si vite, par un courant interne, qu'aucun point ne peut devenir plus chaud qu'un autre. Pour faire une bulle, il faut un point chaud.

</div>

## À retenir

1. Quand les ondes des atomes se touchent, les bosons partagent le même état, et une seule flèche $\sqrt n\\,{\mathrm{e}}^{{\mathrm{i}}\theta}$ décrit tout le liquide.
2. Le liquide choisit un angle&nbsp;: c'est une brisure de symétrie. Là où l'angle varie, il coule, $\boldsymbol{v}=\frac\hbar m\boldsymbol{\nabla}\theta$.
3. Freiner, c'est créer des excitations. Si la droite $E=vp$ reste sous la courbe des excitations, c'est impossible.
4. C'est la répulsion entre atomes qui change la parabole en son. Sans elle, pas de superfluidité.
5. La densité et l'angle sont les deux moitiés d'un même ressort&nbsp;: un seul mode, le son, qui est le mode de Goldstone.
6. Après un tour complet, la flèche se raccorde. La circulation est donc un multiple entier de $h/m$.
7. Un courant permanent est un nœud. Pour l'user, il faut le faire traverser par des tourbillons.

<div class="encadre pieges">
<div class="encadre-titre">Pièges</div>

- Condensé et superfluide ne sont pas synonymes. Un gaz sans répulsion est condensé, pas superfluide. Dans l'hélium, à peine un dixième des atomes sont dans le condensat, et pourtant, près du zéro absolu, tout le liquide est superfluide.
- «&nbsp;Le liquide ne tourne pas&nbsp;» veut dire&nbsp;: aucun petit morceau ne tourne sur lui-même. L'ensemble, lui, peut faire le tour du seau.
- Le critère de Landau est nécessaire, pas suffisant&nbsp;: il faut compter **toutes** les excitations, tourbillons compris.
- La phase $\theta$ n'est pas mesurable. Ses variations le sont.
- L'hélium&nbsp;3, dont l'atome est un fermion, devient superfluide lui aussi, mais mille fois plus près du zéro. Il lui faut d'abord former des paires.

</div>

**Et maintenant&nbsp;?** Des fermions qui s'associent pour couler sans frottement&nbsp;: nous retrouverons cette idée dans un métal, à la [partie&nbsp;19](../supraconducteurs/), et elle fera un miracle. Mais avant, il faut ouvrir le tiroir où nous avons caché un problème embarrassant&nbsp;: dès qu'un diagramme contient une boucle, le résultat est infini. La [partie&nbsp;12](../tqc11/) l'ouvre, et y trouve l'une des idées les plus profondes de la physique.

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../tqc10/">‹ Partie 10</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../tqc11/">Partie 12 ›</a>
</nav>

<script src="/js/legendes.js"></script>
<script src="/js/dynsys.js"></script>
<script src="/js/tqc/commun.js"></script>
<script src="/js/tqc/superfluides.js"></script>
