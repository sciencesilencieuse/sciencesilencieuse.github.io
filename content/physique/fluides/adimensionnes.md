+++
title = "Nombres sans dimension"
date = 2026-12-09T12:00:00+01:00
weight = 1
csscommun = ["maths.css", "dyn.css"]
+++

<style>
.bloc-def > .bloc-titre::before { content: "Définition ("; }
.bloc-prop > .bloc-titre::before { content: "Propriété ("; }
.bloc-theo > .bloc-titre::before { content: "Théorème ("; }
.bloc-titre::after { content: ")"; }
.bloc-sans-genre > .bloc-titre::before, .bloc-sans-genre > .bloc-titre::after { content: ""; }
.tableau-large
{
    overflow-x: auto;
}
.tableau-large table
{
    width: auto;
    min-width: 22rem;
    margin: 0 auto;
}
.tableau-large td, .tableau-large th
{
    padding: 0.25em 0.6em;
}
mjx-container[display="true"]
{
    max-width: 100%;
    overflow-x: auto;
    overflow-y: hidden;
}
@media (max-width: 480px)
{
    #body-inner .anchor { display: none; }
}
</style>

# Les nombres sans dimension de la mécanique des fluides

Une goutte de pluie, une rivière, le sillage d'un pétrolier et la fumée qui monte d'une bougie obéissent aux mêmes équations, celles de Navier et Stokes. Ce qui fait la différence entre ces écoulements est le **poids relatif** des termes de ces équations&nbsp;: inertie, viscosité, pesanteur, tension superficielle, compressibilité, diffusion... Chacun de ces rapports est mesuré par un nombre sans dimension. Quand ce nombre franchit un certain seuil, l'écoulement change de nature&nbsp;: il passe d'un **régime** à un autre.

Cette page commence par écrire ces équations et par montrer comment la concurrence entre leurs termes fait apparaître les nombres sans dimension. Elle présente ensuite huit de ces nombres. Pour chacun, elle précise ce qu'il compare, quels termes des équations deviennent négligeables quand il est petit ou grand, les régimes qu'il sépare, avec des exemples de la vie courante, et propose une simulation dans laquelle un curseur fait varier le nombre et passer d'un régime à l'autre.

## Pourquoi des nombres sans dimension

### Un exemple&nbsp;: la traînée d'une sphère

Une sphère de diamètre $D$ avance à la vitesse $U$ dans un fluide de masse volumique $\rho$ et de viscosité cinématique $\nu$ (on la définit plus bas&nbsp;; elle se mesure en $\mathrm{m^2\cdot s^{-1}}$). Le fluide exerce sur elle une force de traînée $F$. On cherche comment $F$ dépend de $\rho$, $U$, $D$ et $\nu$.

Il y a cinq grandeurs, qui s'expriment avec trois unités (kilogramme, mètre, seconde). On peut former avec elles deux combinaisons sans unité, et pas davantage de combinaisons indépendantes&nbsp;:

$$\frac{F}{\rho\\,U^2 D^2} \qquad\text{et}\qquad \frac{U D}{\nu}.$$

Une loi physique ne peut pas dépendre du choix des unités. Elle s'écrit donc comme une relation entre ces deux nombres&nbsp;:

$$F = \rho\\,U^2 D^2\\, f\left(\frac{U D}{\nu}\right),$$

où $f$ est une fonction d'une seule variable. Au lieu d'une fonction de quatre variables, il suffit de mesurer une fonction d'une variable, une fois pour toutes, pour toutes les sphères et tous les fluides. Ce raisonnement se généralise.

<div class="bloc bloc-theo">
<div class="bloc-titre">Vaschy-Buckingham, énoncé informel</div>

Si une loi physique relie $n$ grandeurs qui s'expriment à l'aide de $k$ unités indépendantes, elle peut se réécrire comme une relation entre $n - k$ nombres sans dimension formés à partir de ces grandeurs.

</div>

### La similitude

Deux écoulements de formes semblables, qui ont les mêmes valeurs de tous les nombres sans dimension pertinents, sont identiques à un changement d'échelle près. C'est ce qui permet d'étudier un avion en soufflerie sur une maquette, ou un navire dans un bassin d'essais. Ce n'est pas toujours possible&nbsp;: pour une maquette de navire, on ne peut pas reproduire à la fois le nombre de Froude et le nombre de Reynolds du navire réel, et l'on choisit le premier, en corrigeant les mesures pour le second.

### Rapports de forces, rapports de temps

Chaque nombre sans dimension se lit de deux façons&nbsp;:

- comme le **rapport de deux forces** (ou de deux pressions), par exemple l'inertie du fluide et le frottement visqueux&nbsp;;
- comme le **rapport de deux temps**, par exemple le temps que met la viscosité à lisser un tourbillon et le temps que met l'écoulement à l'emporter.

Lorsque le nombre est très grand ou très petit devant 1, l'un des deux effets est négligeable, les équations se simplifient et l'écoulement prend un comportement typique. La transition entre les deux régimes se produit pour une valeur qui dépend de la géométrie&nbsp;: 1, 47, 1&nbsp;708 ou 2&nbsp;000 selon les cas. Ces valeurs sont des ordres de grandeur&nbsp;: les nombres eux-mêmes ne sont définis qu'au choix près de la longueur et de la vitesse caractéristiques.

Les huit nombres de cette page opposent l'inertie du fluide à la viscosité (Reynolds), aux variations de l'écoulement dans le temps (Strouhal), à la pesanteur (Froude), à la compressibilité (Mach) et à la tension superficielle (Weber), puis la pesanteur à la tension superficielle (Bond), le transport par l'écoulement à la diffusion (Péclet), et la poussée d'Archimède aux effets qui la freinent (Rayleigh).

## Les équations et la concurrence de leurs termes

### Les équations du mouvement

Un fluide est décrit par son champ de vitesse $\vec v(\vec r, t)$, son champ de pression $p(\vec r, t)$ et sa masse volumique $\rho$. Pour un fluide «&nbsp;newtonien&nbsp;» comme l'eau, l'air ou une huile, trois lois de conservation les relient.

**La conservation de la masse** s'écrit

$$\frac{\partial \rho}{\partial t} + \mathrm{div}(\rho\\,\vec v) = 0.$$

Pour un fluide incompressible ($\rho$ constante), elle se réduit à $\mathrm{div}\\,\vec v = 0$&nbsp;: autant de fluide entre qu'il en sort de tout petit volume.

**L'équation de Navier-Stokes** est la deuxième loi de Newton appliquée à une particule de fluide, c'est-à-dire à un petit volume que l'on suit dans son mouvement. Par unité de volume&nbsp;:

$$\begin{aligned}&\rho\left(\frac{\partial \vec v}{\partial t} + (\vec v\cdot\vec\nabla)\\,\vec v\right)\\\\ &\qquad= -\vec\nabla p + \eta\\,\Delta \vec v + \rho\\,\vec g.\end{aligned}$$

On y distingue cinq termes.

1. Le **terme instationnaire** $\rho\\,\partial\vec v/\partial t$&nbsp;: la vitesse change au cours du temps en un point fixe.
2. Le **terme convectif** $\rho\\,(\vec v\cdot\vec\nabla)\\,\vec v$&nbsp;: la particule change de vitesse parce qu'elle se déplace vers une région où la vitesse est différente, comme l'eau qui accélère en entrant dans un rétrécissement. En coordonnées cartésiennes, sa composante selon $x$ est $\rho\left(v\_x\\,\partial v\_x/\partial x + v\_y\\,\partial v\_x/\partial y + v\_z\\,\partial v\_x/\partial z\right)$. La somme des termes 1 et 2 est la masse volumique multipliée par l'accélération de la particule&nbsp;: c'est l'**inertie**.
3. Les **forces de pression** $-\vec\nabla p$, qui poussent le fluide des hautes vers les basses pressions.
4. Les **forces de viscosité** $\eta\\,\Delta\vec v$, où $\Delta$ est le laplacien ($\Delta\vec v = \partial^2\vec v/\partial x^2 + \partial^2\vec v/\partial y^2 + \partial^2\vec v/\partial z^2$ en cartésiennes). Elles freinent une couche de fluide plus rapide que ses voisines et accélèrent une couche plus lente.
5. Le **poids** $\rho\\,\vec g$.

**Le transport d'une grandeur** comme la température ou la concentration $c$ d'une substance dissoute s'écrit

$$\frac{\partial c}{\partial t} + \vec v\cdot\vec\nabla c = D\\,\Delta c.$$

Le membre de gauche est la variation de $c$ en suivant le fluide&nbsp;: c'est l'**advection**, le transport par l'écoulement. Le membre de droite est la **diffusion** par l'agitation moléculaire (loi de Fick pour la matière, de Fourier pour la chaleur), de coefficient $D$.

**Les conditions aux limites** complètent ces équations. Le long d'une paroi solide, le fluide adhère&nbsp;: il a la vitesse de la paroi. À la surface d'un liquide, la tension superficielle $\gamma$ crée un saut de pression entre l'intérieur et l'extérieur (loi de Laplace)&nbsp;:

$$p\_{\text{int}} - p\_{\text{ext}} = \gamma\left(\frac{1}{R\_1} + \frac{1}{R\_2}\right),$$

où $R\_1$ et $R\_2$ sont les rayons de courbure principaux de la surface en ce point (pour une sphère de rayon $R$, $R\_1 = R\_2 = R$).

Enfin, un fluide compressible voit sa masse volumique varier avec la pression, selon $\mathrm dp = c^2\\,\mathrm d\rho$, où $c$ est la vitesse du son.

### Comparer les termes

Supposons que la vitesse soit de l'ordre de $U$, qu'elle varie sur des distances de l'ordre de $L$ et, si l'écoulement est périodique, avec une fréquence $f$. Chaque dérivée par rapport à l'espace divise alors par $L$, chaque dérivée par rapport au temps multiplie par $f$. Les termes de l'équation de Navier-Stokes, divisés par $\rho$, ont pour ordres de grandeur&nbsp;:

<div class="tableau-large">

| Terme | Ordre de grandeur |
|:--|:-:|
| instationnaire $\partial\vec v/\partial t$ | $f\\,U$ |
| convectif $(\vec v\cdot\vec\nabla)\\,\vec v$ | $U^2/L$ |
| visqueux $\nu\\,\Delta\vec v$ | $\nu\\,U/L^2$ |
| poids $\vec g$ | $g$ |

</div>

Le rapport de deux de ces termes est un nombre sans dimension&nbsp;:

- convectif / visqueux&nbsp;: $\dfrac{U^2/L}{\nu U/L^2} = \dfrac{U L}{\nu} = \mathrm{Re}$, le nombre de **Reynolds**&nbsp;;
- instationnaire / convectif&nbsp;: $\dfrac{f U}{U^2/L} = \dfrac{f L}{U} = \mathrm{St}$, le nombre de **Strouhal**&nbsp;;
- convectif / poids&nbsp;: $\dfrac{U^2}{g L} = \mathrm{Fr}^2$, le carré du nombre de **Froude**.

Les autres équations en donnent d'autres&nbsp;: le rapport de l'advection à la diffusion dans l'équation de transport est le nombre de **Péclet** $\mathrm{Pe} = U L/D$&nbsp;; le saut de pression de Laplace, $\gamma/L$, comparé aux pressions dues à l'inertie, $\rho U^2$, donne le nombre de **Weber**, et comparé aux pressions dues au poids, $\rho g L$, le nombre de **Bond**&nbsp;; les variations relatives de masse volumique font apparaître le nombre de **Mach**. Le nombre de **Rayleigh** combine plusieurs de ces rapports (voir sa section).

### Adimensionner les équations

On peut rendre cette comparaison systématique. Écrivons chaque grandeur comme le produit de son échelle et d'une grandeur sans dimension, notée avec une étoile, qui reste de l'ordre de 1&nbsp;:

$$\begin{gathered}\vec r = L\\,\vec r^{\\,\star}, \qquad \vec v = U\\,\vec v^{\\,\star},\\\\ t = \frac{t^\star}{f}, \qquad p = \rho\\,U^2 p^\star.\end{gathered}$$

En reportant dans l'équation de Navier-Stokes (fluide incompressible) et en divisant par $\rho U^2/L$, on obtient

$$\begin{aligned}&\mathrm{St}\\,\frac{\partial \vec v^{\\,\star}}{\partial t^\star} + (\vec v^{\\,\star}\cdot\vec\nabla^\star)\\,\vec v^{\\,\star}\\\\ &\qquad= -\vec\nabla^\star p^\star + \frac{1}{\mathrm{Re}}\\,\Delta^\star \vec v^{\\,\star}\\\\ &\qquad\quad + \frac{1}{\mathrm{Fr}^2}\\,\vec e\_g,\end{aligned}$$

où $\vec e\_g$ est le vecteur unitaire dirigé vers le bas et où $\vec\nabla^\star$ et $\Delta^\star$ dérivent par rapport à $\vec r^{\\,\star}$. De même, l'équation de transport et la loi de Laplace deviennent

$$\mathrm{St}\\,\frac{\partial c}{\partial t^\star} + \vec v^{\\,\star}\cdot\vec\nabla^\star c = \frac{1}{\mathrm{Pe}}\\,\Delta^\star c,$$

$$p^\star\_{\text{int}} - p^\star\_{\text{ext}} = \frac{1}{\mathrm{We}}\left(\frac{1}{R\_1^\star} + \frac{1}{R\_2^\star}\right).$$

Toutes les grandeurs étoilées et leurs dérivées sont de l'ordre de 1&nbsp;: le poids de chaque terme est donc porté par le nombre sans dimension qui le précède. Si ce nombre est très petit, le terme est négligeable et l'équation se simplifie&nbsp;; s'il est très grand, ce sont les autres termes qui deviennent négligeables devant lui. Les sections suivantes détaillent, pour chaque nombre, l'équation simplifiée de chaque régime.

Deux précautions accompagnent ce raisonnement.

- Les échelles doivent être adaptées au régime étudié. Quand la viscosité domine, par exemple, les pressions ne sont pas de l'ordre de $\rho U^2$ mais de $\eta U/L$, et c'est avec cette échelle qu'il faut adimensionner.
- Négliger un terme est légitime presque partout, mais peut échouer localement. Si le terme négligé est celui qui contient les dérivées d'ordre le plus élevé, comme la viscosité à grand Reynolds ou la diffusion à grand Péclet, l'équation simplifiée ne permet plus de satisfaire toutes les conditions aux limites. Il apparaît alors des **couches minces** où les gradients deviennent assez forts pour que le terme négligé reprenne sa place. On parle de perturbation singulière.

## Reynolds&nbsp;: inertie contre viscosité

<div class="bloc bloc-def">
<div class="bloc-titre">nombre de Reynolds</div>

$$\mathrm{Re} = \frac{\rho\\, U L}{\eta} = \frac{U L}{\nu},$$

où $U$ est une vitesse caractéristique de l'écoulement, $L$ une longueur caractéristique (le diamètre d'un obstacle, d'un tuyau), $\rho$ la masse volumique du fluide, $\eta$ sa viscosité dynamique (en $\mathrm{Pa\cdot s}$) et $\nu = \eta/\rho$ sa viscosité cinématique (en $\mathrm{m^2\cdot s^{-1}}$)&nbsp;: environ $10^{-6}$ pour l'eau, $1{,}5\times 10^{-5}$ pour l'air, $10^{-2}$ pour le miel.

</div>

**Ce qu'il compare.** L'inertie est la tendance du fluide à poursuivre son mouvement. Dans un écoulement de vitesse $U$ qui change sur une distance $L$, elle correspond à une force par unité de volume de l'ordre de $\rho U^2/L$. Le frottement visqueux entre couches de fluide de vitesses différentes est de l'ordre de $\eta U/L^2$. Leur rapport est $\mathrm{Re}$.

On peut aussi comparer deux temps. La viscosité diffuse la quantité de mouvement&nbsp;: une différence de vitesse s'étale par frottement sur une distance $L$ en un temps de l'ordre de $L^2/\nu$. Pendant ce temps, l'écoulement parcourt la distance $L$ en $L/U$. Le rapport de ces deux temps est encore $\mathrm{Re}$. À grand Reynolds, la viscosité n'a pas le temps d'amortir les perturbations, qui sont emportées et amplifiées&nbsp;: tourbillons, sillages, turbulence. À petit Reynolds, toute perturbation est amortie sur place, et l'écoulement est lisse, régulier, réversible.

**Dans les équations.** $\mathrm{Re}$ est le rapport du terme convectif au terme visqueux de l'équation de Navier-Stokes.

- Si $\mathrm{Re} \ll 1$, on néglige l'inertie (termes instationnaire et convectif). Les forces de pression équilibrent alors les forces de viscosité, et l'on obtient l'**équation de Stokes**&nbsp;:

$$\vec 0 = -\vec\nabla p + \eta\\,\Delta\vec v, \qquad \mathrm{div}\\,\vec v = 0.$$

  Elle est linéaire et ne contient pas le temps&nbsp;: l'écoulement à chaque instant est fixé par la position et la vitesse des parois à cet instant, et si l'on renverse le mouvement des parois, $\vec v$ change simplement de signe. C'est cette réversibilité qui rend l'écoulement rampant symétrique entre l'avant et l'arrière d'un cylindre, et qui empêche un nageur microscopique d'avancer par un mouvement de va-et-vient.
- Si $\mathrm{Re} \gg 1$, on néglige la viscosité et l'on obtient l'**équation d'Euler**, celle d'un fluide parfait&nbsp;:

$$\rho\left(\frac{\partial \vec v}{\partial t} + (\vec v\cdot\vec\nabla)\\,\vec v\right) = -\vec\nabla p + \rho\\,\vec g.$$

  Le terme négligé est celui qui contient les dérivées secondes, et l'équation d'Euler ne permet plus d'imposer que le fluide adhère à la paroi. La viscosité garde donc un rôle dans une **couche limite** collée à la paroi, où la vitesse passe de 0 à $U$. Son épaisseur $\delta$ est celle pour laquelle les deux termes redeviennent comparables&nbsp;: $U^2/L \sim \nu U/\delta^2$, soit $\delta \sim L/\sqrt{\mathrm{Re}}$. C'est dans cette couche que naissent les tourbillons, et c'est son décollement qui forme le sillage.

<div class="tableau-large">

| Situation | $L$ | $U$ | $\mathrm{Re}$ |
|:--|:-:|:-:|:-:|
| bactérie qui nage dans l'eau | 1&nbsp;µm | 30&nbsp;µm/s | $3\times 10^{-5}$ |
| gouttelette de brouillard qui tombe dans l'air | 10&nbsp;µm | 3&nbsp;mm/s | $2\times 10^{-3}$ |
| bille d'acier qui tombe dans du miel | 5&nbsp;mm | 1&nbsp;cm/s | $5\times 10^{-3}$ |
| sang dans l'aorte | 2,5&nbsp;cm | 30&nbsp;cm/s | $2\times 10^{3}$ |
| poisson rouge | 5&nbsp;cm | 10&nbsp;cm/s | $5\times 10^{3}$ |
| nageur | 2&nbsp;m | 1&nbsp;m/s | $2\times 10^{6}$ |
| voiture sur l'autoroute | 4&nbsp;m | 30&nbsp;m/s | $8\times 10^{6}$ |

</div>

**À très petit Reynolds**, l'inertie ne compte plus. Une bactérie qui cesse de nager s'arrête sur une distance inférieure à un dixième de nanomètre. Le mouvement devient réversible&nbsp;: un nageur qui ouvrirait et refermerait des bras rigides, comme une coquille Saint-Jacques, reviendrait exactement à son point de départ. Les micro-organismes nagent donc autrement, en faisant tourner un flagelle en tire-bouchon ou en battant des cils de façon non symétrique (Purcell, «&nbsp;La vie à bas Reynolds&nbsp;», 1977).

**Dans un tuyau**, l'écoulement est laminaire, en couches parallèles, en dessous de $\mathrm{Re} \approx 2\\,000$ (avec $L$ le diamètre)&nbsp;; au-delà, il devient turbulent. Osborne Reynolds l'a montré en 1883 en injectant un filet d'encre dans une conduite d'eau&nbsp;: le filet reste rectiligne ou se disperse brusquement.

**Autour d'un cylindre**, l'écoulement passe par une suite de régimes que montre la simulation ci-dessous.

- Pour $\mathrm{Re} \lesssim 5$, l'écoulement contourne le cylindre et se referme derrière lui.
- Entre 5 et 47 environ, il **décolle** de la paroi&nbsp;: deux tourbillons immobiles se forment derrière le cylindre.
- Au-delà de 47, ces tourbillons se détachent alternativement de chaque côté et forment une **allée de von Kármán**. Leur fréquence $f$ est donnée par le nombre de Strouhal (section suivante)&nbsp;: $\mathrm{St} = f D / U \approx 0{,}2$. C'est l'origine du sifflement des fils électriques dans le vent&nbsp;: pour un fil de 5&nbsp;mm dans un vent de 10&nbsp;m/s, $f \approx 0{,}2 \times 10 / 0{,}005 = 400\ \mathrm{Hz}$. Si cette fréquence coïncide avec une fréquence propre de la structure, celle-ci entre en résonance&nbsp;; c'est pourquoi on enroule des ailettes hélicoïdales autour des grandes cheminées métalliques, pour désorganiser le détachement.
- Vers $\mathrm{Re} \approx 190$, le sillage devient tridimensionnel, puis turbulent. Vers $\mathrm{Re} \approx 3\times 10^5$, la couche de fluide qui longe la paroi devient elle-même turbulente, décolle plus tard, et la traînée chute brutalement (la «&nbsp;crise de traînée&nbsp;»). Les alvéoles d'une balle de golf déclenchent cette transition à plus faible vitesse, ce qui lui permet d'aller plus loin.

<div class="dyn-fig">
<div class="fig-titre">Écoulement autour d'un cylindre</div>
<div class="ad-re"></div>
<p class="dyn-cap">Le fluide arrive par la gauche. Les points sont des traceurs injectés en continu par un peigne à gauche, comme de la fumée dans une soufflerie&nbsp;; la couleur de fond indique le sens de rotation local du fluide (rouge&nbsp;: rotation dans le sens des aiguilles d'une montre, bleu&nbsp;: dans l'autre sens). Après un changement de Re, l'écoulement met quelques secondes à s'adapter. Simulation par la méthode de Boltzmann sur réseau.</p>
</div>

## Strouhal&nbsp;: instationnarité contre transport

<div class="bloc bloc-def">
<div class="bloc-titre">nombre de Strouhal</div>

$$\mathrm{St} = \frac{f L}{U},$$

où $f$ est la fréquence d'un phénomène périodique, imposée de l'extérieur (battement d'une aile, d'un cœur, vibration d'une membrane) ou produite par l'écoulement lui-même (détachement de tourbillons). Pour une aile ou une nageoire qui bat, on prend pour $L$ l'amplitude crête à crête $A$ du bord de fuite&nbsp;: $\mathrm{St} = f A/U$.

</div>

**Ce qu'il compare.** Pendant une période $1/f$, le fluide parcourt la distance $U/f$. Le nombre de Strouhal compare la taille $L$ de l'objet à cette distance&nbsp;; c'est aussi le rapport du temps de passage du fluide, $L/U$, à la période. Derrière un cylindre qui lâche des tourbillons à $\mathrm{St} \approx 0{,}2$, deux tourbillons de la même rangée sont ainsi séparés d'environ cinq diamètres.

**Dans les équations.** $\mathrm{St}$ est le rapport du terme instationnaire $\partial\vec v/\partial t$, de l'ordre de $f U$, au terme convectif $(\vec v\cdot\vec\nabla)\\,\vec v$, de l'ordre de $U^2/L$.

- Si $\mathrm{St} \ll 1$, l'écoulement est **quasi stationnaire**&nbsp;: on néglige $\partial\vec v/\partial t$, et l'écoulement est à chaque instant celui, stationnaire, qui correspond aux conditions de cet instant. Une rivière dont le débit varie au fil de la journée ($L = 100$&nbsp;m, $U = 1$&nbsp;m/s, $f = 1/\text{jour}$, soit $\mathrm{St} \approx 10^{-3}$) passe ainsi par une suite d'états stationnaires.
- Si $\mathrm{St} \gg 1$, le fluide oscille sur place sans avoir le temps d'être transporté&nbsp;: on néglige le terme convectif, et l'équation de Navier-Stokes devient **linéaire**,

$$\rho\\,\frac{\partial \vec v}{\partial t} = -\vec\nabla p + \eta\\,\Delta\vec v.$$

  C'est le cas de l'air devant la membrane d'un haut-parleur ($f = 1$&nbsp;kHz, $L = 10$&nbsp;cm, vitesse d'oscillation de l'ordre du centimètre par seconde, soit $\mathrm{St} \sim 10^4$), et plus généralement de l'acoustique. La viscosité n'agit alors que dans une couche d'épaisseur $\sqrt{\nu/(\pi f)}$ le long des parois.
- Si $\mathrm{St}$ est de l'ordre de 1, oscillation et transport interagissent&nbsp;: c'est le domaine des sillages tourbillonnaires et du vol battu.

**Fréquence subie ou fréquence choisie.** Quand la fréquence est imposée, $\mathrm{St}$ est un paramètre de l'expérience. Quand elle est produite par l'écoulement, $\mathrm{St}$ est un résultat&nbsp;: derrière un cylindre, il reste voisin de 0,2 pour des Reynolds allant de quelques centaines à $2\times 10^5$. Cette constance a des usages pratiques. Les **débitmètres à vortex** placent un obstacle dans une conduite et mesurent la fréquence des tourbillons qu'il lâche&nbsp;: la vitesse s'en déduit par $U = f D/\mathrm{St}$. Les fils qui sifflent dans le vent, et les structures qui entrent en résonance avec leur sillage, relèvent du même calcul (voir la section sur le nombre de Reynolds).

**Le vol et la nage.** Une aile ou une nageoire qui bat dans un courant laisse derrière elle une rangée de tourbillons. À faible $\mathrm{St}$, ils sont disposés comme derrière un cylindre et le fluide est ralenti en moyenne&nbsp;: l'aile freine. Au-delà de $\mathrm{St} \approx 0{,}2$, les tourbillons changent de rangée, entraînent entre eux un jet dirigé vers l'arrière, et l'aile propulse. Le rendement de la propulsion est maximal pour $\mathrm{St}$ entre 0,2 et 0,4 environ. Une étude portant sur des dizaines d'espèces (oiseaux, chauves-souris, insectes, dauphins, requins, poissons) a montré que les animaux volent et nagent en croisière précisément dans cette plage (Taylor, Nudds et Thomas, 2003).

<div class="dyn-fig">
<div class="fig-titre">Une aile qui bat dans un courant</div>
<div class="ad-st"></div>
<p class="dyn-cap">Coupe d'une aile mince, ou d'une nageoire, qui monte et descend sans tourner dans un courant venant de la gauche&nbsp;; l'amplitude crête à crête vaut une demi-corde, et le curseur règle la fréquence du battement. Couleurs et traceurs comme pour le cylindre. La courbe à droite est le profil de la vitesse horizontale moyenne, trois cordes derrière l'aile&nbsp;: à gauche du pointillé, le fluide est ralenti (sillage&nbsp;: l'aile freine)&nbsp;; à droite, il est accéléré (jet&nbsp;: l'aile propulse). Re&nbsp;=&nbsp;150, simulation par la méthode de Boltzmann sur réseau dans le référentiel de l'aile.</p>
</div>

## Froude&nbsp;: inertie contre pesanteur

<div class="bloc bloc-def">
<div class="bloc-titre">nombre de Froude</div>

$$\mathrm{Fr} = \frac{U}{\sqrt{g L}},$$

où $g$ est l'accélération de la pesanteur. Pour un écoulement à surface libre (rivière, canal), $L$ est la profondeur $h$. Certains auteurs appellent nombre de Froude le carré de cette quantité.

</div>

**Ce qu'il compare.** Dans une eau de profondeur $h$, les vagues de grande longueur d'onde devant $h$ se propagent à la vitesse $c = \sqrt{g h}$, quelle que soit leur longueur d'onde. Le nombre de Froude $\mathrm{Fr} = U/c$ compare la vitesse du courant à celle des vagues. On peut aussi l'écrire $\mathrm{Fr}^2 = U^2/(g h)$&nbsp;: c'est le rapport (à un facteur 2 près) entre l'énergie cinétique d'un volume d'eau et son énergie potentielle de pesanteur.

- Si $\mathrm{Fr} < 1$, l'écoulement est **fluvial**&nbsp;: les vagues remontent le courant. Un obstacle situé en aval se fait «&nbsp;sentir&nbsp;» en amont, où le niveau s'ajuste.
- Si $\mathrm{Fr} > 1$, l'écoulement est **torrentiel**&nbsp;: toutes les vagues sont emportées vers l'aval, et l'eau en amont d'un obstacle ignore sa présence.

C'est la même situation que pour le son et le nombre de Mach, la vitesse des vagues jouant le rôle de celle du son.

**Dans les équations.** $\mathrm{Fr}^2$ est le rapport du terme convectif au poids. Pour une rivière peu profonde devant la longueur des vagues qui la parcourent, la pression est hydrostatique sur chaque verticale, et l'on peut moyenner l'équation de Navier-Stokes sur la profondeur. En négligeant les frottements, on obtient les **équations de Saint-Venant**, que résout la simulation plus bas. Pour un écoulement à une dimension, de profondeur $h(x,t)$ et de vitesse $u(x,t)$, au-dessus d'un fond de hauteur $z\_b(x)$&nbsp;:

$$\begin{aligned}\frac{\partial h}{\partial t} + \frac{\partial (h u)}{\partial x} &= 0,\\\\ \frac{\partial u}{\partial t} + u\\,\frac{\partial u}{\partial x} + g\\,\frac{\partial (h + z\_b)}{\partial x} &= 0.\end{aligned}$$

La première exprime la conservation de l'eau, la seconde la deuxième loi de Newton&nbsp;: une particule d'eau accélère vers les endroits où la surface $h + z\_b$ est plus basse. Adimensionnée avec la profondeur $h\_0$ et la vitesse $U$, la seconde équation devient

$$\begin{aligned}&\frac{\partial u^\star}{\partial t^\star} + u^\star\\,\frac{\partial u^\star}{\partial x^\star}\\\\ &\qquad + \frac{1}{\mathrm{Fr}^2}\\,\frac{\partial (h^\star + z\_b^\star)}{\partial x^\star} = 0.\end{aligned}$$

- Si $\mathrm{Fr} \ll 1$, le terme de pesanteur domine&nbsp;: $\partial(h + z\_b)/\partial x \approx 0$, la surface reste presque plane et horizontale, comme si un couvercle rigide la maintenait. C'est pourquoi la surface d'une rivière lente ne «&nbsp;voit&nbsp;» presque pas les bosses du fond.
- Si $\mathrm{Fr} \gg 1$, la pesanteur ne modifie presque pas la vitesse au passage d'un obstacle&nbsp;: la vitesse reste à peu près constante, donc la profondeur aussi, et la surface suit les reliefs du fond.

On montre que de petites perturbations se propagent le long de la rivière aux vitesses $u + \sqrt{g h}$ et $u - \sqrt{g h}$. En régime fluvial, la seconde est négative&nbsp;: une partie de l'information remonte le courant. En régime torrentiel, les deux sont positives.

**Au-dessus d'une bosse.** Considérons une rivière de débit $q = U h$ par unité de largeur, qui passe au-dessus d'une bosse du lit de hauteur $a$. En négligeant les frottements, la charge spécifique $E = h + U^2/(2g)$, c'est-à-dire l'énergie mécanique par unité de poids mesurée depuis le fond, diminue de $a$ au-dessus de la bosse (le théorème de Bernoulli conserve $E + a$ le long de la surface). Or, à débit fixé,

$$\begin{gathered}E = h + \frac{q^2}{2 g h^2},\\\\ \frac{\mathrm dE}{\mathrm dh} = 1 - \frac{q^2}{g h^3} = 1 - \mathrm{Fr}^2.\end{gathered}$$

En régime fluvial, $E$ croît avec $h$&nbsp;: pour diminuer $E$, la profondeur diminue, et elle diminue plus que la hauteur de la bosse. **La surface se creuse.** En régime torrentiel, $E$ décroît avec $h$&nbsp;: la profondeur augmente et **la surface se soulève**. Lorsque la bosse est trop haute, ou que $\mathrm{Fr}$ est proche de 1, aucune profondeur ne convient (la charge $E$ est minimale pour $\mathrm{Fr} = 1$)&nbsp;: l'écoulement doit changer de régime en franchissant la bosse. L'eau s'accumule en amont, passe par le régime critique au sommet, devient torrentielle en descendant, et revient au régime fluvial par un **ressaut hydraulique**, une marche d'eau turbulente.

<div class="tableau-large">

| Situation | $h$ ou $L$ | $U$ | $\mathrm{Fr}$ |
|:--|:-:|:-:|:-:|
| fleuve de plaine | 3&nbsp;m | 1&nbsp;m/s | 0,2 |
| torrent de montagne | 0,3&nbsp;m | 3&nbsp;m/s | 1,7 |
| eau qui s'étale au fond d'un évier, sous le robinet | 1&nbsp;mm | 0,5&nbsp;m/s | 5 |
| tsunami en plein océan | 4&nbsp;km | (vitesse des vagues&nbsp;: 200&nbsp;m/s) | — |

</div>

Le ressaut se voit tous les jours au fond d'un évier&nbsp;: autour du point d'impact du jet du robinet, l'eau s'étale en une couche mince et rapide (torrentielle), puis, sur un cercle, elle s'épaissit brusquement et ralentit&nbsp;: c'est un **ressaut circulaire**. Le mascaret, vague qui remonte certains estuaires à marée montante, est un ressaut mobile.

Pour un navire, on prend pour $L$ la longueur de la coque. Au-delà de $\mathrm{Fr} \approx 0{,}4$, la coque crée une vague de longueur comparable à la sienne, et le bateau doit «&nbsp;monter&nbsp;» sur sa propre vague d'étrave&nbsp;: la résistance à l'avancement augmente fortement. Pour une coque de 10&nbsp;m, cela donne $0{,}4\sqrt{9{,}8\times 10} \approx 4\ \mathrm{m/s}$, soit environ 8&nbsp;nœuds. Pour aller plus vite, il faut sortir de l'eau et glisser dessus (déjauger).

Le nombre de Froude s'applique aussi à la marche. Une jambe de longueur $L$ se comporte comme un pendule inversé, et le corps ne peut pas tourner au-dessus du pied à une vitesse $v$ telle que l'accélération centripète $v^2/L$ dépasse $g$. Hommes et animaux passent de la marche à la course vers $v^2/(g L) \approx 0{,}5$. Sur la Lune, où $g$ est six fois plus faible, cette transition se produit à plus basse vitesse, et les astronautes d'Apollo se déplaçaient en sautillant.

<div class="dyn-fig">
<div class="fig-titre">Une rivière au-dessus d'un seuil</div>
<div class="ad-fr"></div>
<p class="dyn-cap">Coupe verticale d'une rivière qui coule de gauche à droite (échelle verticale exagérée). La couleur de l'eau indique le régime local&nbsp;: bleu pour fluvial, orangé pour torrentiel. Des feuilles flottent à la surface, et un caillou tombe régulièrement près de l'entrée&nbsp;: ses vagues partent dans les deux sens en régime fluvial, uniquement vers l'aval en régime torrentiel. Le pointillé marque la profondeur imposée en amont. Simulation des équations de Saint-Venant.</p>
</div>

## Mach&nbsp;: inertie contre compressibilité

<div class="bloc bloc-def">
<div class="bloc-titre">nombre de Mach</div>

$$\mathrm{Ma} = \frac{U}{c},$$

où $c$ est la vitesse du son dans le fluide&nbsp;: 343&nbsp;m/s dans l'air à 20&nbsp;°C, environ 1&nbsp;500&nbsp;m/s dans l'eau.

</div>

**Ce qu'il compare.** Le son est une onde de pression. Le nombre de Mach compare la vitesse de l'écoulement à celle à laquelle les variations de pression se propagent, c'est-à-dire à la vitesse à laquelle le fluide «&nbsp;apprend&nbsp;» qu'un obstacle arrive.

Il mesure aussi la compressibilité. Un écoulement de vitesse $U$ crée des écarts de pression de l'ordre de $\Delta p \sim \rho U^2/2$ (théorème de Bernoulli). Ces écarts compriment le fluide de $\Delta\rho \sim \Delta p/c^2$, puisque $c^2 = \mathrm dp/\mathrm d\rho$. D'où

$$\frac{\Delta \rho}{\rho} \sim \frac{U^2}{2c^2} = \frac{\mathrm{Ma}^2}{2}.$$

Pour $\mathrm{Ma} < 0{,}3$, la masse volumique varie de moins de 5&nbsp;%, et l'on traite l'air comme un fluide **incompressible**&nbsp;: c'est le cas de presque tous les écoulements de la vie courante, y compris le vent autour d'une voiture.

**Dans les équations.** Le nombre de Mach intervient dans la conservation de la masse. Divisons-la par $\rho$ en suivant le fluide&nbsp;:

$$\frac{1}{\rho}\left(\frac{\partial \rho}{\partial t} + \vec v\cdot\vec\nabla\rho\right) + \mathrm{div}\\,\vec v = 0.$$

Le premier terme est de l'ordre de $(\Delta\rho/\rho)\\,U/L \sim \mathrm{Ma}^2\\,U/L$, le second de l'ordre de $U/L$.

- Si $\mathrm{Ma} \ll 1$, on néglige le premier&nbsp;: $\mathrm{div}\\,\vec v = 0$, l'écoulement est **incompressible**. La pression n'est plus alors qu'une inconnue qui s'ajuste instantanément dans tout le fluide pour maintenir cette condition&nbsp;: tout se passe comme si le son allait infiniment vite.
- Sinon, la masse volumique et la pression varient ensemble. Pour de petites perturbations d'un écoulement uniforme de vitesse $U$ selon $x$, écrites $\vec v = U\\,\vec e\_x + \vec\nabla\varphi$, on obtient à deux dimensions l'équation linéarisée

$$\left(1 - \mathrm{Ma}^2\right)\frac{\partial^2 \varphi}{\partial x^2} + \frac{\partial^2 \varphi}{\partial y^2} = 0.$$

  Pour $\mathrm{Ma} < 1$, c'est, à un étirement de $x$ près, l'équation de Laplace&nbsp;: une perturbation se fait sentir dans toutes les directions, y compris vers l'amont. Pour $\mathrm{Ma} > 1$, le coefficient de $\partial^2\varphi/\partial x^2$ change de signe et l'équation devient une équation d'ondes, où $x$ joue le rôle du temps. Ses solutions sont de la forme $F\left(x - \sqrt{\mathrm{Ma}^2 - 1}\\;y\right)$&nbsp;: la perturbation reste confinée le long de droites dont l'angle $\mu$ avec l'écoulement vérifie $\tan\mu = 1/\sqrt{\mathrm{Ma}^2 - 1}$, c'est-à-dire $\sin\mu = 1/\mathrm{Ma}$. Ce sont les lignes de Mach, et l'on retrouve le cône calculé plus bas. Le passage de $\mathrm{Ma} = 1$ change la nature même de l'équation.

- **Subsonique** ($\mathrm{Ma} < 0{,}8$ environ)&nbsp;: les perturbations de pression précèdent l'objet, et l'air s'écarte avant son arrivée.
- **Transsonique** ($0{,}8 < \mathrm{Ma} < 1{,}2$)&nbsp;: une partie de l'écoulement autour de l'objet devient supersonique, des ondes de choc apparaissent, la traînée augmente fortement (le «&nbsp;mur du son&nbsp;»).
- **Supersonique** ($\mathrm{Ma} > 1$)&nbsp;: l'air ne peut plus être prévenu&nbsp;; il subit des ondes de choc qui le compriment brusquement. Au-delà de $\mathrm{Ma} \approx 5$ (**hypersonique**), l'échauffement de l'air comprimé domine.

Pour un objet supersonique, les fronts d'onde émis s'appuient sur un cône. Pendant une durée $t$, l'objet parcourt $U t$ et le son qu'il a émis au départ s'étend sur une sphère de rayon $c t$&nbsp;; le demi-angle $\mu$ du cône vérifie donc

$$\sin \mu = \frac{c\\,t}{U\\,t} = \frac{1}{\mathrm{Ma}}.$$

Quand ce cône balaie le sol, on entend un **bang**, même longtemps après le franchissement du «&nbsp;mur du son&nbsp;»&nbsp;: le bang accompagne l'avion tant qu'il vole en supersonique.

<div class="tableau-large">

| Situation | $U$ | $\mathrm{Ma}$ |
|:--|:-:|:-:|
| voiture sur l'autoroute | 130&nbsp;km/h | 0,1 |
| TGV | 320&nbsp;km/h | 0,26 |
| avion de ligne (en altitude, où $c \approx 295$&nbsp;m/s) | 900&nbsp;km/h | 0,85 |
| bout d'un fouet qui claque | plus de 400&nbsp;m/s | plus de 1 |
| Concorde | 2&nbsp;150&nbsp;km/h | 2 |
| balle de fusil | 900&nbsp;m/s | 2,6 |
| capsule spatiale entrant dans l'atmosphère | 7&nbsp;km/s | 25 |

</div>

Le claquement d'un fouet est un petit bang&nbsp;: la boucle qui parcourt la lanière accélère à mesure que celle-ci s'amincit, jusqu'à dépasser la vitesse du son près du bout.

<div class="dyn-fig">
<div class="fig-titre">Fronts sonores d'un avion</div>
<div class="ad-ma"></div>
<p class="dyn-cap">L'avion émet un front d'onde à intervalles réguliers&nbsp;; chaque front s'étend à la vitesse du son autour du point où il a été émis. Le bandeau du bas enregistre l'arrivée des fronts chez l'observateur au sol, le présent étant à droite&nbsp;: les traits rapprochés traduisent un son plus aigu, les traits rouges un bang (plusieurs fronts reçus presque en même temps).</p>
</div>

## Weber&nbsp;: inertie contre tension superficielle

<div class="bloc bloc-def">
<div class="bloc-titre">nombre de Weber</div>

$$\mathrm{We} = \frac{\rho\\, U^2 L}{\gamma},$$

où $\gamma$ est la tension superficielle du liquide (en $\mathrm{N\cdot m^{-1}}$)&nbsp;: 0,072 pour l'eau, 0,022 pour l'éthanol, 0,49 pour le mercure. $L$ est la taille de la goutte ou du jet.

</div>

**Ce qu'il compare.** La tension superficielle est l'énergie qu'il faut fournir pour créer une unité d'aire de surface liquide. Elle tend à minimiser la surface, donc à donner des gouttes sphériques et à refermer les déchirures. Elle crée, dans une goutte de taille $L$, une surpression de l'ordre de $\gamma/L$ (la pression de Laplace). L'inertie d'un liquide qui arrive à la vitesse $U$ crée des pressions de l'ordre de $\rho U^2$. Leur rapport est $\mathrm{We}$. De façon équivalente, c'est le rapport entre l'énergie cinétique d'une goutte, de l'ordre de $\rho L^3 U^2$, et son énergie de surface, de l'ordre de $\gamma L^2$.

**Dans les équations.** La tension superficielle n'apparaît pas dans l'équation de Navier-Stokes, mais dans la condition aux limites à la surface du liquide. Adimensionnée avec $\rho U^2$, la loi de Laplace s'écrit

$$p^\star\_{\text{int}} - p^\star\_{\text{ext}} = \frac{1}{\mathrm{We}}\left(\frac{1}{R\_1^\star} + \frac{1}{R\_2^\star}\right).$$

- Si $\mathrm{We} \gg 1$, le saut de pression est négligeable&nbsp;: la surface se déforme au gré de l'écoulement, comme une frontière libre sans tension.
- Si $\mathrm{We} \ll 1$, les pressions dues à l'écoulement ne peuvent pas compenser une courbure inégale&nbsp;: la surface doit avoir presque la même courbure partout, et une goutte libre est une sphère.

- **À petit Weber**, la tension superficielle tient le liquide&nbsp;: les gouttes restent rondes, rebondissent les unes sur les autres, un robinet goutte.
- **À grand Weber**, l'inertie déforme et déchire le liquide&nbsp;: jets, éclaboussures, pulvérisation.

**Pourquoi un jet se coupe en gouttes.** Un cylindre de liquide de rayon $a$ n'a pas la plus petite surface possible pour son volume. Si son rayon se met à onduler avec une longueur d'onde supérieure à son périmètre $2\pi a$, sa surface diminue à volume constant&nbsp;: la tension superficielle amplifie l'ondulation au lieu de la corriger. C'est l'**instabilité de Rayleigh-Plateau**. L'ondulation qui croît le plus vite a une longueur d'onde d'environ $9a$, et elle coupe le jet en gouttes de rayon voisin de $1{,}9\\,a$. Le temps de croissance, de l'ordre de $\sqrt{\rho a^3/\gamma}$, ne dépend pas de la vitesse du jet&nbsp;: plus le jet va vite, plus il parcourt de distance avant de se rompre. Le nombre de Weber fixe ainsi la longueur intacte du jet, qui croît comme $\sqrt{\mathrm{We}}$ en diamètres.

La loi de Laplace permet de comprendre ce mécanisme. Pour un jet dont le rayon ondule selon $r(z) = a\left(1 + \varepsilon\cos kz\right)$, avec $\varepsilon \ll 1$, la courbure du cercle de section vaut environ $1/r$, et celle du profil, vue de côté, environ $-\\,\mathrm d^2 r/\mathrm dz^2$. Au premier ordre en $\varepsilon$,

$$\begin{aligned}&\frac{1}{R\_1} + \frac{1}{R\_2}\\\\ &\qquad\approx \frac{1}{a}\Big[1 + \varepsilon\left(k^2 a^2 - 1\right)\cos kz\Big].\end{aligned}$$

Si $k a < 1$, c'est-à-dire si la longueur d'onde $2\pi/k$ dépasse le périmètre $2\pi a$, le crochet est plus petit dans les renflements ($\cos kz = 1$) que dans les étranglements&nbsp;: la pression y est plus faible, le liquide est chassé des étranglements vers les renflements, et l'ondulation s'amplifie.

Les imprimantes à jet d'encre continu exploitent cette instabilité&nbsp;: une vibration imposée à la buse choisit la longueur d'onde, et le jet se fragmente en gouttes toutes identiques, plusieurs dizaines de milliers par seconde.

**Les gouttes de pluie** ne dépassent guère 5&nbsp;mm de diamètre. En tombant, elles subissent la pression de l'air, qui les aplatit (elles ont la forme d'un petit pain, pas d'une larme). Lorsque le nombre de Weber construit avec la masse volumique de l'air dépasse une dizaine, la goutte se creuse en un sac qui éclate en gouttelettes.

<div class="dyn-fig">
<div class="fig-titre">Un robinet qui goutte ou qui coule</div>
<div class="ad-we"></div>
<p class="dyn-cap">Robinet de 2&nbsp;mm de diamètre, eau, au ralenti&nbsp;; le cadre mesure 5&nbsp;cm de large. Le nombre de Weber est réglé par la vitesse de sortie de l'eau. Le jet est modélisé par l'instabilité de Rayleigh-Plateau, compte tenu de son accélération et de son amincissement sous l'effet de la pesanteur&nbsp;; la goutte pendante se détache quand son poids dépasse la force de tension superficielle (loi de Tate). La transition entre les deux régimes, placée ici vers We&nbsp;=&nbsp;3, dépend en réalité aussi du nombre de Bond.</p>
</div>

## Bond&nbsp;: pesanteur contre tension superficielle

<div class="bloc bloc-def">
<div class="bloc-titre">nombre de Bond et longueur capillaire</div>

$$\begin{gathered}\mathrm{Bo} = \frac{\rho\\, g L^2}{\gamma} = \left(\frac{L}{\ell\_c}\right)^2,\\\\ \ell\_c = \sqrt{\frac{\gamma}{\rho\\, g}}.\end{gathered}$$

La **longueur capillaire** $\ell\_c$ vaut 2,7&nbsp;mm pour l'eau, 1,9&nbsp;mm pour le mercure, 1,7&nbsp;mm pour l'éthanol. On appelle aussi $\mathrm{Bo}$ nombre d'Eötvös.

</div>

**Ce qu'il compare.** Dans une goutte de taille $L$, la pression hydrostatique varie de $\rho g L$ entre le haut et le bas, tandis que la tension superficielle crée une pression de l'ordre de $\gamma/L$. Leur rapport est $\mathrm{Bo}$. La pesanteur l'emporte pour les objets plus grands que $\ell\_c$, la tension superficielle pour les plus petits. Le nombre de Bond ne fait pas intervenir de vitesse&nbsp;: il décrit des liquides au repos. On remarque que $\mathrm{Bo} = \mathrm{We}/\mathrm{Fr}^2$.

**Dans les équations.** Pour un liquide au repos, l'équation de Navier-Stokes se réduit à $\vec\nabla p = \rho\\,\vec g$&nbsp;: la pression croît avec la profondeur $z$ comptée depuis le sommet de la goutte, $p = p\_0 + \rho g z$. À la surface, la loi de Laplace impose donc

$$\gamma\left(\frac{1}{R\_1} + \frac{1}{R\_2}\right) = \frac{2\gamma}{b} + \rho\\,g\\,z,$$

où $b$ est le rayon de courbure au sommet. Avec les longueurs mesurées en unités de $L$&nbsp;:

$$\frac{1}{R\_1^\star} + \frac{1}{R\_2^\star} = \frac{2}{b^\star} + \mathrm{Bo}\\;z^\star.$$

C'est l'équation de Young-Laplace, que résout la simulation plus bas.

- Si $\mathrm{Bo} \ll 1$, le dernier terme est négligeable&nbsp;: la courbure est la même partout, et la goutte est une calotte de sphère.
- Si $\mathrm{Bo} \gg 1$, le dernier terme impose une courbure faible presque partout&nbsp;: le dessus de la goutte est plat. La courbure ne redevient importante que sur une bande, au bord, de largeur $L/\sqrt{\mathrm{Bo}} = \ell\_c$&nbsp;: c'est encore une couche mince.

- **$\mathrm{Bo} \ll 1$**&nbsp;: les gouttes sont des calottes sphériques (rosée, gouttelettes sur une vitre)&nbsp;; un insecte peut marcher sur l'eau&nbsp;; l'eau monte dans un tube fin (loi de Jurin, hauteur $2\ell\_c^2\cos\theta/r$ pour un tube de rayon $r$&nbsp;: 1,5&nbsp;cm pour un tube de 1&nbsp;mm de rayon en verre propre).
- **$\mathrm{Bo} \gg 1$**&nbsp;: les gouttes s'aplatissent en **flaques**, dont l'épaisseur ne dépend plus du volume.

**L'épaisseur d'une flaque.** Isolons par la pensée le bord d'une grande flaque d'épaisseur $h$, posée sur un support où le liquide fait l'angle de contact $\theta$. La pression hydrostatique pousse le bord vers l'extérieur avec une force par unité de longueur de bord égale à $\int\_0^h \rho g z\\,\mathrm dz = \rho g h^2/2$. Les tensions de surface la retiennent&nbsp;: un bilan sur les trois interfaces (liquide-air, liquide-support, support-air), en utilisant la loi de Young qui définit $\theta$, donne une force nette $\gamma(1 - \cos\theta)$. L'égalité des deux donne

$$h = \ell\_c \sqrt{2(1 - \cos\theta)} = 2\\,\ell\_c \sin\frac{\theta}{2}.$$

Une flaque d'eau sur une surface où $\theta \approx 90°$ a donc une épaisseur de l'ordre de 4&nbsp;mm, quel que soit le volume renversé.

La longueur capillaire dépend de $g$. Sur la Lune, elle est $\sqrt 6 \approx 2{,}4$ fois plus grande&nbsp;; dans la Station spatiale internationale, où le liquide flotte en apesanteur, elle est infinie, et toute masse d'eau libre prend une forme sphérique.

<div class="dyn-fig">
<div class="fig-titre">Une goutte posée</div>
<div class="ad-bo"></div>
<p class="dyn-cap">Profil exact de la goutte (équation de Young-Laplace), comparé en pointillés à la calotte sphérique de même volume qu'elle formerait sans pesanteur. Le nombre de Bond est construit avec le rayon de la sphère de même volume. L'image est remise à l'échelle à chaque changement&nbsp;: la barre indique la longueur capillaire. Les boutons choisissent l'angle de contact, qui dépend du support.</p>
</div>

## Péclet&nbsp;: transport contre diffusion

<div class="bloc bloc-def">
<div class="bloc-titre">nombre de Péclet</div>

$$\mathrm{Pe} = \frac{U L}{D},$$

où $D$ est le coefficient de diffusion (en $\mathrm{m^2\cdot s^{-1}}$) de la grandeur transportée&nbsp;: environ $5\times 10^{-10}$ pour du sucre dans l'eau, $2\times 10^{-9}$ pour du dioxygène dans l'eau, $1{,}4\times 10^{-7}$ pour la chaleur dans l'eau (on parle alors de diffusivité thermique).

</div>

**Ce qu'il compare.** Une substance dissoute (sucre, colorant, polluant) ou la chaleur sont transportées de deux façons&nbsp;: emportées par l'écoulement (advection), ou étalées par l'agitation moléculaire (diffusion). La diffusion étale une tache sur une distance $L$ en un temps $L^2/D$&nbsp;; l'écoulement la déplace de $L$ en un temps $L/U$. Le rapport de ces deux temps est $\mathrm{Pe}$. Le nombre de Reynolds est le nombre de Péclet de la quantité de mouvement, dont la viscosité $\nu$ est le coefficient de diffusion.

**Dans les équations.** Adimensionnée avec $L$, $U$ et le temps de transport $L/U$, l'équation de transport s'écrit

$$\frac{\partial c}{\partial t^\star} + \vec v^{\\,\star}\cdot\vec\nabla^\star c = \frac{1}{\mathrm{Pe}}\\,\Delta^\star c.$$

- Si $\mathrm{Pe} \ll 1$, l'advection est négligeable devant la diffusion, et l'on obtient l'**équation de la diffusion** $\partial c/\partial t = D\\,\Delta c$ (avec pour échelle de temps $L^2/D$), ou, en régime permanent, l'équation de Laplace $\Delta c = 0$.
- Si $\mathrm{Pe} \gg 1$, on néglige la diffusion&nbsp;: $\partial c/\partial t + \vec v\cdot\vec\nabla c = 0$. La concentration de chaque particule de fluide se conserve le long de sa trajectoire. L'écoulement déforme une tache sans jamais la diluer, et, pour un fluide incompressible, sans changer son aire. Mais c'est une perturbation singulière&nbsp;: en étirant la tache, l'écoulement crée des gradients de plus en plus forts, et la diffusion reprend son rôle à une échelle d'autant plus fine que $\mathrm{Pe}$ est grand.

- **$\mathrm{Pe} \ll 1$**&nbsp;: la diffusion efface les détails plus vite que l'écoulement ne les crée.
- **$\mathrm{Pe} \gg 1$**&nbsp;: la substance suit l'écoulement, qui l'étire en filaments. La diffusion n'agit qu'à l'échelle de ces filaments.

**Pourquoi on remue son café.** Sans agitation, le sucre devrait diffuser sur quelques centimètres&nbsp;: avec $L = 3$&nbsp;cm, $L^2/D \approx 2\times 10^6$&nbsp;s, soit trois semaines. En tournant la cuillère à quelques centimètres par seconde, on atteint $\mathrm{Pe} \sim 10^6$. L'écoulement ne mélange pas par lui-même&nbsp;: il étire et replie les zones sucrées en filaments de plus en plus minces. Quand leur épaisseur $\ell$ est assez faible, le temps de diffusion $\ell^2/D$ devient court, et le mélange se fait en quelques secondes.

**En microfluidique**, dans des canaux de 100&nbsp;µm où les liquides circulent à 1&nbsp;mm/s, on a $\mathrm{Re} \approx 0{,}1$ mais $\mathrm{Pe} \approx 100$&nbsp;: pas de turbulence pour mélanger, et une diffusion trop lente. Deux liquides injectés côte à côte coulent ensemble sans se mêler. Pour les mélanger, on grave au fond des canaux des chevrons qui font tourner les liquides sur eux-mêmes et les étirent.

Le rapport $\mathrm{Pe}/\mathrm{Re} = \nu/D$ ne dépend que du fluide et de la substance&nbsp;: c'est le nombre de Schmidt (ou de Prandtl, $\nu/\kappa$, pour la chaleur). Pour un colorant dans l'eau, il vaut environ 1&nbsp;000&nbsp;: un colorant diffuse mille fois moins vite que la quantité de mouvement, ce qui explique que les filets d'encre de l'expérience de Reynolds restent si nets.

<div class="dyn-fig">
<div class="fig-titre">Une goutte de lait dans un café</div>
<div class="ad-pe"></div>
<p class="dyn-cap">Tasse vue de dessus. Le café tourne plus vite au centre qu'au bord (où il est freiné par la paroi), et ce cisaillement étire la goutte de lait. Le temps est compté en tours du centre de la tasse&nbsp;; une nouvelle goutte est versée régulièrement, d'autant plus souvent que le mélange est rapide. Le nombre de Péclet est construit avec la vitesse maximale et le rayon de la tasse. Advection et diffusion sont calculées exactement pour chaque harmonique angulaire.</p>
</div>

## Rayleigh&nbsp;: poussée d'Archimède contre dissipation

<div class="bloc bloc-def">
<div class="bloc-titre">nombre de Rayleigh</div>

$$\mathrm{Ra} = \frac{g\\,\beta\\,\Delta T\\, H^3}{\nu\\,\kappa},$$

pour une couche de fluide d'épaisseur $H$ chauffée par le bas, avec un écart de température $\Delta T$ entre le bas et le haut. $\beta$ est le coefficient de dilatation thermique du fluide ($2\times 10^{-4}\ \mathrm{K^{-1}}$ pour l'eau, $3{,}4\times 10^{-3}\ \mathrm{K^{-1}}$ pour l'air), $\nu$ sa viscosité cinématique et $\kappa$ sa diffusivité thermique.

</div>

**Ce qu'il compare.** Une couche de fluide chauffée par le bas a son fluide chaud, plus léger, sous le fluide froid, plus lourd. Une bulle de fluide chaud de taille $H$ subit une poussée d'Archimède et tend à monter. Deux effets s'y opposent&nbsp;: la viscosité freine son mouvement, et la diffusion thermique lui fait perdre son excès de chaleur, donc sa poussée. Freinée par la viscosité, la bulle monte à une vitesse de l'ordre de $U \sim g\beta\Delta T H^2/\nu$ et traverse la couche en un temps $H/U$. La chaleur diffuse sur la distance $H$ en un temps $H^2/\kappa$. Le rapport de ces deux temps est $\mathrm{Ra}$&nbsp;: si la bulle a perdu sa chaleur avant d'avoir pu monter, rien ne se passe.

**Dans les équations.** Dans l'approximation de Boussinesq, on ne tient compte de la variation de la masse volumique avec la température, $\rho = \rho\_0\left[1 - \beta\\,(T - T\_0)\right]$, que dans le poids, où elle crée la poussée d'Archimède. En incluant la partie constante du poids dans la pression, les équations de Navier-Stokes et de la chaleur s'écrivent

$$\begin{aligned}&\rho\_0\left(\frac{\partial \vec v}{\partial t} + (\vec v\cdot\vec\nabla)\\,\vec v\right)\\\\ &\qquad= -\vec\nabla p + \eta\\,\Delta\vec v\\\\ &\qquad\quad - \rho\_0\\,\beta\\,(T - T\_0)\\,\vec g,\\\\[6pt] &\frac{\partial T}{\partial t} + \vec v\cdot\vec\nabla T = \kappa\\,\Delta T.\end{aligned}$$

Mesurons les longueurs en unités de $H$, les temps en unités du temps de diffusion de la chaleur $H^2/\kappa$, les vitesses en unités de $\kappa/H$, et l'écart de température par $\theta = (T - T\_0)/\Delta T$. Il vient

$$\begin{aligned}&\frac{1}{\mathrm{Pr}}\left(\frac{\partial \vec v^{\\,\star}}{\partial t^\star} + (\vec v^{\\,\star}\cdot\vec\nabla^\star)\\,\vec v^{\\,\star}\right)\\\\ &\qquad= -\vec\nabla^\star p^\star + \Delta^\star\vec v^{\\,\star} + \mathrm{Ra}\\;\theta\\,\vec e\_z,\\\\[6pt] &\frac{\partial \theta}{\partial t^\star} + \vec v^{\\,\star}\cdot\vec\nabla^\star\theta = \Delta^\star\theta,\end{aligned}$$

où $\vec e\_z$ est dirigé vers le haut et $\mathrm{Pr} = \nu/\kappa$ est le nombre de Prandtl. Deux nombres suffisent donc à décrire le problème. Le fluide immobile, avec une température qui décroît linéairement de bas en haut, est une solution quel que soit $\mathrm{Ra}$&nbsp;; $\mathrm{Ra}$ mesure l'intensité de la poussée qui tend à le déstabiliser, face à la viscosité et à la diffusion thermique. Une analyse de stabilité de cette solution donne le seuil 1&nbsp;708. Quand $\mathrm{Pr} \gg 1$ (huiles, manteau terrestre), le membre de gauche de la première équation est négligeable&nbsp;: l'inertie ne joue aucun rôle, et la convection est un écoulement de Stokes entraîné par la poussée d'Archimède.

- **$\mathrm{Ra} < 1\\,708$** (entre deux plaques rigides)&nbsp;: le fluide reste immobile et la chaleur traverse la couche par **conduction**.
- **Au-delà**, le repos est instable et la **convection** s'installe en rouleaux réguliers, à peu près aussi larges que la couche est épaisse.
- **À grand Rayleigh**, les rouleaux se déforment, deviennent instationnaires et lâchent des panaches, puis la convection devient turbulente. Les seuils de ces transitions dépendent du fluide (par son nombre de Prandtl, défini ci-dessous) et de la géométrie. La simulation, plane, retarde ces transitions&nbsp;: dans une vraie couche d'air, en trois dimensions, les rouleaux se mettent à osciller bien plus tôt.

La valeur 1&nbsp;708 se calcule en cherchant à partir de quel $\mathrm{Ra}$ une petite perturbation en forme de rouleaux peut croître&nbsp;; elle vaut 1&nbsp;101 si le haut de la couche est une surface libre. Le rapport $\nu/\kappa$, qui ne dépend que du fluide, est le **nombre de Prandtl**&nbsp;: 0,7 pour l'air, 7 pour l'eau, des milliers pour les huiles.

**Exemples.** Pour 1&nbsp;cm d'eau dans une casserole avec 1&nbsp;°C d'écart, $\mathrm{Ra} \approx 1{,}5\times 10^4$&nbsp;: la convection démarre dès qu'on chauffe. Dans l'atmosphère, les courants ascendants qu'utilisent les planeurs et les oiseaux, et les cumulus qui les surmontent, sont des panaches de convection. Le manteau terrestre, malgré une viscosité de l'ordre de $10^{21}$&nbsp;Pa·s, a un nombre de Rayleigh de l'ordre de $10^7$&nbsp;: il convecte, très lentement (quelques centimètres par an), et cette convection entraîne la tectonique des plaques. La surface du Soleil est couverte de cellules de convection d'environ 1&nbsp;000&nbsp;km, la granulation.

Henri Bénard a observé en 1900 de très belles cellules hexagonales dans une fine couche d'huile chauffée par le bas. Dans ses expériences, à surface libre, le moteur principal était en fait la variation de la tension superficielle avec la température (effet Marangoni), comme Pearson l'a montré en 1958. La convection due à la poussée d'Archimède, analysée par Rayleigh en 1916, domine dans les couches plus épaisses.

<div class="dyn-fig">
<div class="fig-titre">Convection de Rayleigh-Bénard</div>
<div class="ad-ra"></div>
<p class="dyn-cap">Coupe d'une couche d'air (Pr&nbsp;=&nbsp;0,71) entre une plaque chaude en bas et une plaque froide en haut&nbsp;; la couleur indique la température, les points noirs suivent le fluide. Le nombre de Nusselt mesure l'efficacité du transport de chaleur&nbsp;: il vaut 1 pour la conduction seule. Simulation par la méthode de Boltzmann sur réseau, dans une boîte trois fois plus large que haute et périodique sur les côtés.</p>
</div>

## D'autres nombres sans dimension

<div class="tableau-large">

| Nombre | Définition | Il compare | Exemple |
|:--|:-:|:--|:--|
| Prandtl | $\nu / \kappa$ | diffusion de la quantité de mouvement et de la chaleur | air&nbsp;: 0,7&nbsp;; eau&nbsp;: 7 |
| Schmidt | $\nu / D$ | diffusion de la quantité de mouvement et de la matière | sel dans l'eau&nbsp;: 700 |
| capillaire | $\eta U / \gamma$ | viscosité et tension superficielle | étalement d'une goutte, enduction d'un film |
| Ohnesorge | $\eta / \sqrt{\rho \gamma L}$ | viscosité, inertie et tension superficielle | gouttes d'imprimante, de spray |
| Knudsen | $\lambda / L$ | libre parcours moyen des molécules et taille | haute atmosphère, microsystèmes&nbsp;: au-delà de 0,1, le fluide n'est plus continu |
| Richardson | $N^2 / (\mathrm dU/\mathrm dz)^2$ | stratification stable et cisaillement | sous 1/4, rouleaux de Kelvin-Helmholtz dans les nuages |
| Rossby | $U / (f L)$ | inertie et force de Coriolis | cyclone&nbsp;: 0,1&nbsp;; lavabo&nbsp;: plus de $10^3$ |
| Womersley | $L\sqrt{\omega/\nu}$ | pulsation d'un écoulement et diffusion visqueuse | aorte&nbsp;: 15&nbsp;; capillaires&nbsp;: très inférieur à 1 |

</div>

Dans ce tableau, $f$ désigne le paramètre de Coriolis $2\Omega\sin\varphi$ (environ $10^{-4}\ \mathrm{s^{-1}}$ sous nos latitudes), $\lambda$ le libre parcours moyen des molécules, $N$ la fréquence de flottabilité d'un fluide stratifié et $\omega$ la pulsation. Le nombre de Rossby explique que la force de Coriolis organise les cyclones mais ne choisit pas le sens de rotation de l'eau qui s'écoule d'un lavabo&nbsp;: voir la page [Coriolis](/physique/meca/coriolis/).

## Sources

> Guyon, É., Hulin, J.-P. et Petit, L. *Hydrodynamique physique*, 3<sup>e</sup> édition, EDP Sciences / CNRS Éditions (2012).<br>
 de Gennes, P.-G., Brochard-Wyart, F. et Quéré, D. *Gouttes, bulles, perles et ondes*, Belin (2002).<br>
 Purcell, E. M. «&nbsp;Life at low Reynolds number&nbsp;», *American Journal of Physics* 45 (1), 3-11 (1977). [🌐](https://doi.org/10.1119/1.10903)<br>
 Williamson, C. H. K. «&nbsp;Vortex dynamics in the cylinder wake&nbsp;», *Annual Review of Fluid Mechanics* 28, 477-539 (1996). [🌐](https://doi.org/10.1146/annurev.fl.28.010196.002401)<br>
 Taylor, G. K., Nudds, R. L. et Thomas, A. L. R. «&nbsp;Flying and swimming animals cruise at a Strouhal number tuned for high power efficiency&nbsp;», *Nature* 425, 707-711 (2003). [🌐](https://doi.org/10.1038/nature02000)<br>
 Eggers, J. et Villermaux, E. «&nbsp;Physics of liquid jets&nbsp;», *Reports on Progress in Physics* 71, 036601 (2008). [🌐](https://doi.org/10.1088/0034-4885/71/3/036601)<br>
 Alexander, R. McN. «&nbsp;Walking and running&nbsp;», *American Scientist* 72, 348-354 (1984).<br>
 Van Dyke, M. *An Album of Fluid Motion*, Parabolic Press (1982).

<script src="/js/dynsys.js"></script>
<script src="/js/adim.js"></script>
