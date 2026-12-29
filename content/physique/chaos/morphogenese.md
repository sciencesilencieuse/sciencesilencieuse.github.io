+++
title = "Morphogenèse"
date = 2026-12-03T12:00:00+01:00
weight = 2
csscommun = ["maths.css", "dyn.css"]
+++

<style>
.bloc-def > .bloc-titre::before { content: "Définition ("; }
.bloc-prop > .bloc-titre::before { content: "Propriété ("; }
.bloc-theo > .bloc-titre::before { content: "Théorème ("; }
.bloc-titre::after { content: ")"; }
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
mjx-container[display="true"] { max-width: 100%; overflow-x: auto; overflow-y: hidden; }
@media (max-width: 480px)
{
    #body-inner .anchor { display: none; }
}
</style>

# Morphogenèse

Un œuf fécondé est une cellule à peu près sphérique, sans haut ni bas, sans devant ni derrière. Quelques jours plus tard, c'est un embryon doté d'une tête, d'une queue, d'un dos et d'un ventre. Quelques semaines plus tard, un zèbre dont le pelage porte des rayures. La **morphogenèse** (du grec *morphê*, la forme, et *genesis*, la naissance) étudie la façon dont les formes du vivant se mettent en place.

**Comment une structure peut-elle apparaître à partir de quelque chose d'uniforme&nbsp;?** 

## Des cellules identiques qui font des choses différentes

Presque toutes les cellules d'un animal contiennent le même ADN, le même «&nbsp;livre de recettes&nbsp;» qui décrit comment fabriquer les molécules dont l'organisme a besoin. Pourtant une cellule de la peau et une cellule du cœur sont très différentes&nbsp;: chacune utilise une partie du livre, et pas les mêmes pages. Pour lire les bonnes pages, une cellule doit en quelque sorte «&nbsp;savoir&nbsp;» où elle se trouve dans l'embryon, dans la future tête ou dans la future queue. Lewis Wolpert a appelé cela l'**information de position**.

Une cellule n'a ni yeux ni boussole. Une solution simple&nbsp;: elle sent son environnement chimique. Une substance fabriquée à un endroit, qui se répand ensuite dans le tissu, est abondante près de sa source et rare loin d'elle. En mesurant sa **concentration** (la quantité de molécules par unité de volume), une cellule en déduit sa distance à la source.

<div class="bloc bloc-def">
<div class="bloc-titre">Morphogène</div>

Un **morphogène** (de *morphê* et *genos*, «&nbsp;qui engendre la forme&nbsp;») est une substance dont la concentration varie dans l'espace et dont chaque valeur déclenche une réponse différente des cellules.

</div>

Deux questions en découlent, qui structurent la suite. D'abord, comment une concentration variable s'établit-elle et se maintient-elle dans un tissu&nbsp;? Ensuite, si le tissu est parfaitement uniforme, d'où vient la première inégalité&nbsp;?

## La diffusion&nbsp;: comment une substance se répand

Une molécule en solution est bousculée en permanence par les molécules d'eau qui l'entourent. Elle change de direction au hasard, sans but, ce qu'on appelle une **marche aléatoire**. Aucune force ne la pousse d'un côté plutôt que de l'autre, et pourtant un grand nombre de molécules lâchées au même endroit finissent par s'étaler. La figure en montre quelques-unes (en haut) et l'histogramme de toutes (en bas).

<div class="dyn-fig">
<div class="fig-titre">Des marches au hasard qui s'étalent</div>
<div class="mo-diffusion"></div>
<p class="dyn-cap">1&nbsp;500 molécules partent du même point et font chacune une marche aléatoire. Les barres comptent les molécules par intervalle de position&nbsp;; la courbe magenta est la loi théorique (une gaussienne). Le curseur règle le coefficient de diffusion <i>D</i>.</p>
</div>

Chaque molécule fait ce qu'elle veut, et pourtant l'ensemble suit une loi précise. La répartition est une courbe en cloche, la **gaussienne**, dont la largeur croît comme la racine du temps (quadrupler le temps double la largeur). Cette racine vient de l'indépendance des pas&nbsp;: les déplacements successifs, tantôt dans un sens, tantôt dans l'autre, se compensent en partie, et ce ne sont pas eux qui s'additionnent mais leurs carrés, en moyenne. Après $n$ pas de longueur $a$, le carré moyen du déplacement vaut $n a^2$, et le déplacement typique $a\sqrt n$. Comme le nombre de pas est proportionnel au temps, la largeur croît comme $\sqrt t$. Le **coefficient de diffusion** $D$ mesure la vitesse d'étalement&nbsp;; il s'exprime en $\mathrm{m}^2/\mathrm{s}$, ou plus commodément en $\mu\mathrm{m}^2/\mathrm{s}$ dans un tissu.

Pour décrire non plus des molécules isolées mais leur concentration $c(x, t)$, on compte les molécules qui traversent une position $x$. Chacune a autant de chances d'aller à gauche qu'à droite, mais s'il y en a davantage à gauche, il en passe davantage de gauche à droite que l'inverse. Le flux net va donc des régions riches vers les régions pauvres, et il est proportionnel à la pente du profil&nbsp;: c'est la **loi de Fick**, $j = -D\\,\partial c/\partial x$. Enfin, les molécules ne disparaissent pas&nbsp;: la quantité contenue dans une petite tranche $[x, x + \mathrm dx]$ varie de ce qui entre moins ce qui sort, soit $\partial c/\partial t = -\partial j/\partial x$.

<div class="bloc bloc-prop">
<div class="bloc-titre">Équation de diffusion</div>

La loi de Fick et la conservation du nombre de molécules donnent l'**équation de diffusion**

$$\frac{\partial c}{\partial t} = D\\,\frac{\partial^2 c}{\partial x^2}.$$

Si $N$ molécules sont lâchées en $x = 0$ à l'instant $0$, sa solution est, à l'instant $t$,

$$c(x, t) = \frac{N}{\sqrt{4\pi Dt}}\\,\mathrm e^{-x^2/(4Dt)},$$

une gaussienne de variance $2Dt$, donc d'écart type $\sqrt{2Dt}$.

</div>

L'équation se lit ainsi. La dérivée seconde $\partial^2 c/\partial x^2$ mesure la courbure du profil de concentration&nbsp;: elle est négative au sommet d'un pic et positive au fond d'un creux. Un pic voit donc sa concentration baisser, un creux la voit monter. **La diffusion nivelle les différences.**

Les distances comptent beaucoup, car le temps qu'il faut pour traverser une longueur $L$ croît comme $L^2$&nbsp;: l'écart type $\sqrt{2Dt}$ atteint $L$ au bout du temps $L^2/(2D)$. Pour une protéine qui diffuse avec $D = 5\ \mu\mathrm{m}^2/\mathrm{s}$&nbsp;:

<div class="tableau-large">

| distance | temps de diffusion |
|:--|:--|
| $100\ \mu\mathrm{m}$ (quelques cellules) | environ $17$ minutes |
| $1\ \mathrm{mm}$ | environ $28$ heures |
| $1\ \mathrm{cm}$ | environ $116$ jours |

</div>

La diffusion convient donc à des tissus minuscules et pas à des organismes entiers. Un motif de morphogène ne peut s'installer par diffusion que sur de petites distances, ce qui correspond à la taille des embryons au début du développement (environ $0{,}5\ \mathrm{mm}$ pour la drosophile).

## Une source et une destruction&nbsp;: le gradient

Si une source produit des molécules en un point et que rien ne les détruit, la diffusion finit par tout égaliser&nbsp;: le profil devient plat. Pour qu'un gradient subsiste, il faut que les molécules disparaissent. On suppose qu'elles sont dégradées (détruites ou capturées) au hasard, avec une probabilité $\mathrm dt/\tau$ pendant chaque petite durée $\mathrm dt$&nbsp;: $\tau$ est leur **durée de vie** moyenne. Pendant $\mathrm dt$, la concentration perd donc $c\\,\mathrm dt/\tau$, ce qui ajoute un terme $-c/\tau$ à l'équation de diffusion. Le profil résulte alors d'un équilibre&nbsp;: la diffusion étale, la dégradation efface.

<div class="dyn-fig">
<div class="fig-titre">Un gradient de morphogène et le drapeau français</div>
<div class="mo-gradient"></div>
<p class="dyn-cap">Une source (orange) maintient la concentration à gauche. La courbe bleue est la concentration à l'instant indiqué, les pointillés magenta sa valeur d'équilibre. Chaque case de la rangée est une cellule, colorée selon la concentration qu'elle mesure&nbsp;: bleu au-dessus de 50&nbsp;% de la concentration à la source, blanc entre 20 et 50&nbsp;%, rouge en dessous. Changez la diffusion, la durée de vie ou la taille.</p>
</div>

<div class="bloc bloc-prop">
<div class="bloc-titre">Gradient stationnaire</div>

Avec une source qui impose $c = c\_0$ en $x = 0$, la concentration vérifie

$$\frac{\partial c}{\partial t} = D\\,\frac{\partial^2 c}{\partial x^2} - \frac{c}{\tau}.$$

Quand $t$ est grand, le profil ne change plus et vérifie $D\\,c'' = c/\tau$, dont les solutions sont les combinaisons de $\mathrm e^{-x/\lambda}$ et de $\mathrm e^{x/\lambda}$. Dans un tissu long devant $\lambda$, la concentration reste bornée, ce qui élimine la seconde&nbsp;: le profil est une exponentielle décroissante,

$$c(x) = c\_0\\,\mathrm e^{-x/\lambda},\qquad \lambda = \sqrt{D\tau}.$$

</div>

La **longueur de décroissance** $\lambda$ a une lecture simple&nbsp;: c'est, à un facteur près, la distance que parcourt une molécule par diffusion pendant sa durée de vie, puisque $\lambda = \sqrt{D\tau}$ et que la largeur d'une gaussienne au bout du temps $\tau$ est $\sqrt{2D\tau}$. Dans la figure, le tissu a une longueur finie et son extrémité droite ne laisse rien sortir&nbsp;: le profil d'équilibre est alors $c\_0\cosh\big((L - x)/\lambda\big)/\cosh(L/\lambda)$, qui se confond avec l'exponentielle tant que $L$ est grand devant $\lambda$. Une substance qui diffuse bien et qui vit longtemps porte loin&nbsp;; une substance qui diffuse mal ou qui est détruite vite ne porte pas.

Reste la lecture par les cellules. Chacune compare la concentration locale à des **seuils** et réagit en conséquence. Avec deux seuils, un embryon se divise en trois zones, comme les trois bandes d'un drapeau. C'est le **modèle du drapeau français** de Wolpert&nbsp;: la zone bleue est celle où la concentration dépasse le premier seuil, la zone blanche celle où elle est comprise entre les deux, la zone rouge celle où elle est inférieure au second.

Le modèle décrit des embryons réels. Chez la drosophile, la protéine Bicoid est produite à l'avant de l'œuf, long d'environ $0{,}5\ \mathrm{mm}$, et forme un gradient de longueur de décroissance voisine de $100\ \mu\mathrm{m}$&nbsp;: sa concentration devient faible au-delà de la moitié de l'œuf. Les cellules y lisent leur position et mettent en route des gènes différents selon la concentration.

Le modèle a aussi une limite, que la figure met en évidence. Faites varier la taille de l'embryon&nbsp;: les largeurs absolues des zones ne changent presque pas, puisqu'elles ne dépendent que de $D$ et de $\tau$ tant que l'embryon est long devant $\lambda$, mais leurs proportions changent. Or les embryons réels, même quand leur taille varie un peu, gardent des proportions presque identiques. Le gradient seul n'explique pas cette adaptation à l'échelle.

Enfin, ce mécanisme a besoin d'une source déjà placée au bon endroit. Chez la drosophile, c'est la mère qui dépose les ARN messagers de Bicoid à l'avant de l'œuf&nbsp;: l'asymétrie est héritée, et la question de son origine est seulement reportée à la génération précédente.

## Faire naître un motif à partir de rien&nbsp;: l'idée de Turing

Considérons un tissu parfaitement uniforme, sans source et sans aucune direction privilégiée. La diffusion seule ne peut rien y faire&nbsp;: elle efface les différences. En 1952, le mathématicien Alan Turing a montré qu'il n'en est plus ainsi quand plusieurs substances **réagissent** les unes sur les autres tout en diffusant à des vitesses différentes.

Une image aide. Imaginons un feu de prairie. Le feu se propage (c'est un **activateur**&nbsp;: là où il y a du feu, il y en a de plus en plus), et il attire des pompiers (un **inhibiteur**, qui éteint le feu). Si les pompiers se déplacent beaucoup plus vite que le feu, ils sont déjà en place autour de chaque foyer et empêchent le feu de se propager au-delà d'une certaine distance. Le résultat n'est ni un incendie général ni une prairie intacte&nbsp;: ce sont des foyers séparés par une distance caractéristique. La règle est&nbsp;: **activation à courte portée, inhibition à longue portée.**

<div class="schema"><div class="sch-wrap"><div class="sch-fig" style="--w:360px"><svg viewBox="0 0 360 230" role="img" aria-label="Schéma d'un système activateur-inhibiteur : l'activateur s'auto-active et active l'inhibiteur, qui l'inhibe ; l'inhibiteur diffuse plus loin"><defs><marker id="ai" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#64748B"/></marker></defs><circle cx="100" cy="112" r="30" fill="#F6DCE8" stroke="#970E53" stroke-width="2.4"/><circle cx="260" cy="112" r="30" fill="#DCE8F4" stroke="#0B4F7C" stroke-width="2.4"/><defs><marker id="moa" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#006C65"/></marker></defs><path d="M88 86 C64 30 136 30 109 81" fill="none" stroke="#006C65" stroke-width="2.4" marker-end="url(#moa)"/><defs><marker id="mob" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#006C65"/></marker></defs><line x1="133" y1="100" x2="220.3" y2="100" stroke="#006C65" stroke-width="2.4" marker-end="url(#mob)"/><line x1="227" y1="126" x2="136" y2="126" stroke="#B3261E" stroke-width="2.4"/><line x1="136" y1="117" x2="136" y2="135" stroke="#B3261E" stroke-width="2.8"/><defs><marker id="moc" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#475569"/></marker></defs><line x1="82" y1="188" x2="112.4" y2="188" stroke="#475569" stroke-width="2" marker-end="url(#moc)"/><defs><marker id="moc2" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#475569"/></marker></defs><line x1="118" y1="188" x2="87.6" y2="188" stroke="#475569" stroke-width="2" marker-end="url(#moc2)"/><defs><marker id="mod" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#475569"/></marker></defs><line x1="204" y1="188" x2="310.4" y2="188" stroke="#475569" stroke-width="2" marker-end="url(#mod)"/><defs><marker id="mod2" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#475569"/></marker></defs><line x1="316" y1="188" x2="209.6" y2="188" stroke="#475569" stroke-width="2" marker-end="url(#mod2)"/></svg><span class="sch-l" style="left:27.78%;top:48.70%;color:#970E53">$u$</span><span class="sch-l" style="left:72.22%;top:48.70%;color:#0B4F7C">$v$</span><span class="sch-l" style="left:27.78%;top:10.43%;color:#006C65;font-size:.85em">active sa propre production</span><span class="sch-l" style="left:50.00%;top:35.65%;color:#006C65;font-size:.85em">active</span><span class="sch-l" style="left:50.00%;top:64.35%;color:#B3261E;font-size:.85em">inhibe</span><span class="sch-l" style="left:27.78%;top:68.26%;color:#970E53">activateur</span><span class="sch-l" style="left:72.22%;top:68.26%;color:#0B4F7C">inhibiteur</span><span class="sch-l" style="left:27.78%;top:90.43%;color:#64748B;font-size:.85em">diffuse peu</span><span class="sch-l" style="left:72.22%;top:90.43%;color:#64748B;font-size:.85em">diffuse beaucoup</span></div></div><p class="schema-cap">Le principe de l'activateur-inhibiteur : activation locale, inhibition à longue portée.</p></div>

Dans le schéma, l'activateur $u$ s'auto-entretient et provoque la production de l'inhibiteur $v$, qui le freine. Il faut de plus que l'inhibiteur diffuse plus loin que l'activateur. Un excès local d'activateur s'amplifie sur place, et l'inhibiteur qu'il fabrique va freiner les régions voisines&nbsp;: les pics se forment, et ils s'écartent les uns des autres. Chaque substance, seule, verrait ses inégalités nivelées par la diffusion&nbsp;; c'est la différence de leurs vitesses de diffusion qui laisse l'activateur gagner sur place et perdre à distance.

## Réaction et diffusion&nbsp;: le calcul

Notons $u$ et $v$ les concentrations de l'activateur et de l'inhibiteur. Chacune évolue sous l'effet de la diffusion et d'une réaction qui dépend des deux concentrations&nbsp;:

$$\begin{aligned}\frac{\partial u}{\partial t} &= D\_u\\,\frac{\partial^2 u}{\partial x^2} + f(u, v),\\\\ \frac{\partial v}{\partial t} &= D\_v\\,\frac{\partial^2 v}{\partial x^2} + g(u, v).\end{aligned}$$

On commence par un état uniforme $(u^\*, v^\*)$ où la réaction s'équilibre ($f = g = 0$), et on suppose qu'il est stable en l'absence de diffusion&nbsp;: un petit écart uniforme s'efface. On cherche alors si une petite modulation de l'espace, de longueur d'onde $2\pi/k$, s'efface aussi&nbsp;:

$$\begin{aligned}u &= u^\* + \varepsilon\_u(t)\cos(kx),\\\\ v &= v^\* + \varepsilon\_v(t)\cos(kx).\end{aligned}$$

Le cosinus est choisi parce que la diffusion le conserve&nbsp;: $\partial^2\cos(kx)/\partial x^2 = -k^2\cos(kx)$. Pour un mode de nombre d'onde $k$, la diffusion revient donc à une dégradation de taux $D k^2$, d'autant plus rapide que la longueur d'onde est courte. Tant que les amplitudes sont petites, on remplace la réaction par sa partie linéaire, comme on le fait près d'un équilibre (voir [Systèmes dynamiques](../dynamique/#près-dun-équilibre-le-zoo-linéaire))&nbsp;; le vecteur $(\varepsilon\_u, \varepsilon\_v)$ suit alors un système linéaire de matrice

$$M(k) = \begin{pmatrix} f\_u - D\_u k^2 & f\_v\\\\ g\_u & g\_v - D\_v k^2\end{pmatrix},$$

où $f\_u$, $f\_v$, $g\_u$, $g\_v$ sont les dérivées partielles de $f$ et $g$ en $(u^\*, v^\*)$. Les amplitudes évoluent comme $\mathrm e^{\sigma t}$, où le **taux de croissance** $\sigma(k)$ est la plus grande partie réelle des valeurs propres de $M(k)$. Si $\sigma(k) > 0$ pour un $k$, la modulation de cette longueur d'onde grandit, et le mode $k^\*$ de plus grand taux $\sigma$ domine.

<div class="bloc bloc-theo">
<div class="bloc-titre">Instabilité de Turing</div>

Posons $d = D\_v/D\_u$. L'état uniforme est stable sans diffusion si $f\_u + g\_v < 0$ et $\Delta = f\_u g\_v - f\_v g\_u > 0$. Il devient instable avec la diffusion, pour une plage de nombres d'onde $k$, si

$$\begin{aligned}&d\\,f\_u + g\_v > 0\quad\text{et}\\\\ &(d\\,f\_u + g\_v)^2 > 4d\\,\Delta.\end{aligned}$$

</div>

Ces conditions se lisent sur $M(k)$. Sa trace, $f\_u + g\_v - (D\_u + D\_v)k^2$, reste négative pour tout $k$&nbsp;: l'instabilité ne peut venir que d'une valeur propre réelle qui devient positive, c'est-à-dire d'un déterminant négatif. Or $\det M(k) = D\_u D\_v k^4 - (D\_v f\_u + D\_u g\_v)k^2 + \Delta$ est un trinôme en $k^2$, positif en $k = 0$&nbsp;; il devient négatif pour certains $k$ si son minimum est atteint pour $k^2 > 0$ (première condition) et s'il est négatif (seconde condition, sur le discriminant).

Avec un activateur ($f\_u > 0$) et un inhibiteur ($g\_v < 0$), la première condition demande $d > 1$&nbsp;: l'inhibiteur doit diffuser plus vite que l'activateur. La seconde demande en général un rapport nettement plus grand&nbsp;: environ $8$ pour le modèle suivant. La figure ci-dessous applique ce calcul à un modèle d'activateur-inhibiteur classique, celui de Gierer et Meinhardt&nbsp;:

$$\begin{aligned}\frac{\partial u}{\partial t} &= \frac{\partial^2 u}{\partial x^2} + \gamma\Big(a - u + \frac{u^2}{v}\Big),\\\\ \frac{\partial v}{\partial t} &= d\\,\frac{\partial^2 v}{\partial x^2} + \gamma\\,(u^2 - v),\end{aligned}$$

avec $a = 0{,}1$ et $\gamma = 4$. L'activateur a une production de base $a$, se dégrade (terme $-u$) et s'auto-entretient (terme $u^2$), d'autant moins que l'inhibiteur est abondant (division par $v$). L'inhibiteur est produit par l'activateur (terme $u^2$) et se dégrade (terme $-v$). Le paramètre $\gamma$ règle la vitesse des réactions par rapport à celle de la diffusion. L'état uniforme est $u^\* = 1 + a$ et $v^\* = (u^\*)^2$.

<div class="dyn-fig">
<div class="fig-titre">Un motif qui naît du bruit</div>
<div class="mo-turing"></div>
<p class="dyn-cap">À gauche, le taux de croissance <i>σ</i> en fonction du nombre d'onde <i>k</i>. Les modes <i>k</i> compatibles avec le domaine (périodique, de longueur <i>L</i>) sont les points&nbsp;: pleins quand ils croissent, creux quand ils s'éteignent. À droite, la simulation&nbsp;: l'espace est horizontal, le temps descend, la couleur indique la concentration de l'activateur. Au départ, l'état est uniforme à un bruit près.</p>
</div>

La figure montre trois choses.

<ul>
<li>Le rapport $d$ doit dépasser un <b>seuil</b>, d'environ $8{,}2$&nbsp;: en dessous, la courbe $\sigma(k)$ reste négative et rien ne se passe, l'état uniforme est stable.</li>
<li>Au-dessus du seuil, le motif a une <b>longueur d'onde propre</b>, $2\pi/k^\*$, qui ne dépend que des réactions et des diffusions. Augmentez la taille du domaine&nbsp;: le nombre de motifs augmente, leur taille ne change pas.</li>
<li>La position des motifs n'est pas imposée par une source&nbsp;: elle dépend du bruit initial. Relancez la simulation, vous obtiendrez le même type de motif, mais pas au même endroit.</li>
</ul>

## Taches, rayures, labyrinthes

En deux dimensions, la même idée donne des motifs plus variés. La figure suivante simule un système de réaction chimique, dit de Gray et Scott. Une espèce $U$ est approvisionnée à un taux $f$&nbsp;; une autre, $V$, se multiplie aux dépens de $U$ (réaction $U + 2V \to 3V$) et disparaît à un taux $f + k$. Les deux espèces diffusent, $V$ moitié moins vite que $U$. Ici, $V$ joue le rôle de l'activateur, puisqu'elle se multiplie d'autant plus qu'elle est abondante. Le rôle de l'inhibiteur est tenu par le manque de $U$&nbsp;: un pic de $V$ consomme $U$ autour de lui, et comme $U$ diffuse plus vite, ce manque s'étend plus loin que le pic&nbsp;:

$$\begin{aligned}\frac{\partial u}{\partial t} &= D\_u\\,\nabla^2 u - uv^2 + f\\,(1 - u),\\\\ \frac{\partial v}{\partial t} &= D\_v\\,\nabla^2 v + uv^2 - (f + k)\\,v.\end{aligned}$$

<div class="dyn-fig">
<div class="fig-titre">Réaction-diffusion en deux dimensions</div>
<div class="mo-gs filet"></div>
<p class="dyn-cap">La couleur donne la concentration de <i>V</i> (blanc&nbsp;: nulle, bleu puis magenta&nbsp;: de plus en plus forte). Les boutons règlent les deux paramètres <i>f</i> et <i>k</i> sur des valeurs qui donnent chacune un type de motif&nbsp;; les curseurs permettent d'explorer les valeurs voisines. Cliquez dans la grille pour y déposer de la substance <i>V</i>.</p>
</div>

Seuls deux nombres ($f$ et $k$) distinguent les points, les rayures, les vers ou les labyrinthes. Le type de motif change quand ces paramètres franchissent certaines valeurs&nbsp;: c'est une succession de bifurcations, au sens de la page [Systèmes dynamiques](../dynamique/#quand-un-paramètre-bouge-les-bifurcations).

Des motifs de Turing ont été observés dans une réaction chimique en gel, en 1990, puis dans des tissus vivants&nbsp;: les rayures qui se déplacent sur la peau d'un poisson-ange, l'espacement des follicules pileux, la formation des doigts de la souris. Il faut toutefois rester prudent. Dans la plupart des cas biologiques, plus de deux molécules interviennent, les cellules se déplacent et se déforment, et les forces mécaniques jouent leur rôle&nbsp;; le mécanisme d'activation locale et d'inhibition à longue portée y est plus souvent un principe organisateur qu'un modèle à deux équations.

La géométrie compte aussi. La longueur d'onde propre est fixée, donc une région étroite ne peut porter qu'une seule rangée de motifs&nbsp;: des rayures. Une grande région peut porter des taches. Cela prédit qu'un animal peut avoir un corps tacheté et une queue rayée, comme le guépard, mais pas l'inverse, ce qui s'accorde avec les pelages observés (c'est un argument de J. D. Murray).

## Deux idées pour une question

Gradient de morphogène et instabilité de Turing répondent à la même question par deux mécanismes différents.

<div class="tableau-large">

| | gradient de morphogène | instabilité de Turing |
|:--|:--|:--|
| point de départ | une source déjà placée (asymétrie préexistante) | un tissu uniforme, avec un peu de bruit |
| échelle des motifs | longueur de décroissance $\lambda = \sqrt{D\tau}$ | longueur d'onde propre $2\pi/k^\*$ |
| position des motifs | fixée par la source | non imposée, dépend du bruit |
| si le domaine grandit | les proportions changent | le nombre de motifs augmente |

</div>

Dans un embryon réel, les deux se combinent. Une asymétrie grossière (un gradient) fixe l'orientation, et des mécanismes de type Turing affinent le détail, par exemple en espaçant des doigts ou des plumes régulièrement. Les modèles mathématiques disent ce qui est *possible* et donnent des critères précis&nbsp;; l'expérience dit lequel de ces mécanismes est à l'œuvre dans un tissu donné.

## Pour aller plus loin

### Les motifs comme bifurcations

L'instabilité de Turing est une bifurcation de l'état uniforme dans un système étendu dans l'espace. Le vocabulaire de la page <a href="../dynamique/">Systèmes dynamiques</a> (stabilité, valeurs propres, bifurcation) s'y applique tel quel.

Pour en savoir plus&nbsp;: le billet [M is for Morphogenesis](https://www.maths.ox.ac.uk/outreach/oxford-mathematics-alphabet/m-morphogenesis) (Oxford Mathematics, en anglais).

Articles&nbsp;: A. M. Turing, [« The chemical basis of morphogenesis »](https://doi.org/10.1098/rstb.1952.0012), *Philosophical Transactions of the Royal Society B* 237 (641), 37-72 (1952), l'article fondateur&nbsp;; A. Gierer et H. Meinhardt, [« A theory of biological pattern formation »](https://bio.mpg.de/255219/gierer-and-meinhardt-1972), *Kybernetik* 12, 30-39 (1972), qui introduit l'activation locale et l'inhibition à longue portée&nbsp;; J. Boissonade, É. Dulos et P. De Kepper, [« Des structures de Turing à la chimiomécanique »](https://new.societechimiquedefrance.fr/wp-content/uploads/2019/12/2009-336-dec-p.17-boissonade.pdf), *L'Actualité Chimique* 336, 17 sqq. (décembre 2009), en français, sur la mise en évidence expérimentale de ces structures.

### La croissance 

Ici le tissu est de taille fixe. Dans un embryon, il croît, ce qui modifie en continu les longueurs d'onde disponibles et peut transformer des taches en rayures.

Pour en savoir plus&nbsp;: l'article [How the zebra got its stripes, with Alan Turing](https://www.ted.com/ideas/how-the-zebra-got-its-stripes-with-alan-turing/) (TED Ideas, en anglais), qui raconte notamment que les rayures du poisson-ange gardent le même espacement et deviennent plus nombreuses à mesure que le poisson grandit&nbsp;; et un [article de Knowable Magazine (2024)](https://knowablemagazine.org/content/article/living-world/2024/animal-patterns-spots-stripes-explained-turing-mechanism) sur les taches et les rayures des animaux et le mécanisme de Turing (en anglais).

Articles&nbsp;: M. J. Painter, P. K. Maini et H. G. Othmer, [« Stripe formation in juvenile *Pomacanthus* explained by a generalized Turing mechanism with chemotaxis »](https://pmc.ncbi.nlm.nih.gov/articles/PMC21897), *PNAS* 96 (10), 5549-5554 (1999) (accès libre sur PubMed Central), un modèle de Turing généralisé qui intègre la croissance et le déplacement des cellules&nbsp;; J. B. A. Green et J. Sharpe, [« Positional information and reaction-diffusion: two big ideas in developmental biology combine »](https://doi.org/10.1242/dev.114991), *Development* 142 (7), 1203-1211 (2015) (accès libre, licence CC BY), sur l'articulation entre gradients de morphogène et mécanismes de Turing.

### Les ondes et les spirales

Les mêmes équations, avec d'autres réactions, donnent des ondes chimiques et des spirales, comme dans la réaction de Belousov-Jabotinsky ou dans le cœur.

Pour en savoir plus&nbsp;: l'article avec vidéo [Mesmerizing Patterns in Chemical Waves](https://physics.aps.org/articles/v12/148) (APS Physics, en anglais), qui compare les ondes chimiques de la réaction de Belousov-Zhabotinsky aux ondes électriques du cœur&nbsp;; et une [vidéo accélérée de la réaction](https://sites.ac-nancy-metz.fr/physique/SiteAcademiqueOld/ancien_site/video/video2.htm) (académie de Nancy-Metz, en français).

Articles&nbsp;: A. Zhabotinsky, [« Belousov-Zhabotinsky reaction »](https://doi.org/10.4249/scholarpedia.1435), *Scholarpedia* 2(9), 1435 (2007), par l'un des deux noms attachés à la réaction&nbsp;; V. S. Zykov, [« Spiral wave initiation in excitable media »](https://pmc.ncbi.nlm.nih.gov/articles/PMC6232601), *Philosophical Transactions of the Royal Society A* 376, 20170379 (2018) (accès libre sur PubMed Central)&nbsp;; E. Meron, [« Pattern formation in excitable media »](https://doi.org/10.1016/0370-1573(92)90098-K), *Physics Reports* 218 (1), 1-66 (1992).



<script src="/js/dynsys.js"></script>
<script src="/js/morpho.js"></script>
