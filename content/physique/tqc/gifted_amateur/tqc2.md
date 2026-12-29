+++
title = "TQC-2 : champs classiques et relativité"
date = 2021-03-06T14:20:50+01:00
weight = 3
hidden = true
csscommun = ["maths.css", "dyn.css", "tqc.css"]
+++

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../espace-temps/">‹ Intermède</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../tqc3/">Partie 3 ›</a>
</nav>

# Des champs, la relativité et un scandale

<p class="tqc-source">Partie 2 des notes de lecture de <i>Quantum Field Theory for the Gifted Amateur</i>, de Thomas Lancaster et Stephen Blundell.</p>

Au printemps 1926, l'équation de Schrödinger triomphe&nbsp;: elle explique l'atome d'hydrogène, la chimie, la couleur des flammes. Elle a pourtant un défaut rédhibitoire. Elle traite le temps et l'espace comme deux étrangers, alors qu'Einstein a montré vingt ans plus tôt qu'ils ne font qu'un.

Il suffit, semble-t-il, de la réécrire en version relativiste. C'est ce que nous allons faire, et tout va mal tourner&nbsp;: des énergies négatives, puis des probabilités négatives. Ce désastre est l'une des plus belles choses qui soient arrivées à la physique, car il contenait une prédiction que personne n'osait lire, l'existence de l'**antimatière**.

Le chemin&nbsp;:

1. compléter la boîte à outils classique&nbsp;: le **hamiltonien** et un pont vers la mécanique quantique&nbsp;;
2. faire entrer la **relativité**&nbsp;: une particule libre est celle qui vieillit le plus vite possible&nbsp;;
3. construire des **champs** et leur densité lagrangienne&nbsp;;
4. écrire l'équation d'onde relativiste, constater le scandale, et le retourner&nbsp;;
5. dresser un petit catalogue de champs où l'on apprend à lire une **masse** et une **interaction** dans une formule.

## Théorie classique des champs

### Du lagrangien au hamiltonien

La [partie&nbsp;0](../tqc0/) a tout construit sur l'action. Où est passée l'énergie&nbsp;? Cherchons ce qui se conserve quand les lois ne changent pas avec le temps, c'est-à-dire quand $L(q,\dot q)$ ne contient pas $t$ explicitement. Le lagrangien varie parce que $q$ et $\dot q$ varient&nbsp;:

<p>$$\frac{{\mathrm{d}} L}{{\mathrm{d}} t} = \frac{\partial L}{\partial q}\,\dot q+\frac{\partial L}{\partial\dot q}\,\ddot q$$</p>

Appelons $p = \partial L/\partial\dot q$ l'**impulsion conjuguée**. L'équation d'Euler-Lagrange dit que $\partial L/\partial q = \dot p$. Le membre de droite est donc $\dot p\\,\dot q+p\\,\ddot q$, la dérivée du produit $p\\,\dot q$. D'où

<p>$$\frac{{\mathrm{d}}}{{\mathrm{d}} t}\big(p\,\dot q-L\big) = 0$$</p>

<div class="bloc bloc-def">
<div class="bloc-titre">Hamiltonien</div>

<p>$$H = p\,\dot q-L$$</p>

C'est la quantité conservée lorsque les lois ne dépendent pas du temps&nbsp;: l'**énergie**.

</div>

Pour $L = \frac12m\dot q^2-V$, on a $p=m\dot q$ et $H = \frac12m\dot q^2+V = T+V$, comme il se doit.

L'opération qui fait passer de $L$ à $H$ est géométrique. Fixons la position, notons $v=\dot q$ la vitesse, et augmentons-la par petits pas à partir de zéro. À position fixée, $L$ ne dépend plus que de $v$, et sa pente par rapport à $v$ est justement l'impulsion (par définition, $p=\partial L/\partial v$). Un pas ${\mathrm{d}} v$ augmente donc $L$ de $p\\,{\mathrm{d}} v$. Sur le graphique de $p$ en fonction de $v$, c'est l'aire d'une fine bande verticale, de hauteur $p$. Toutes ces bandes réunies remplissent l'aire **sous** la courbe&nbsp;: cette aire est $L$.

Traçons maintenant le rectangle de côtés $v$ et $p$. Il reste, **à gauche** de la courbe, une aire $pv-L$. C'est $H$, par définition.

<div class="dyn-fig">
<div class="fig-titre">Un rectangle, deux aires</div>
<div class="tq-legendre"></div>
<p class="dyn-cap">À chaque pas, le rectangle gagne une bande verticale d'aire $p\,{\mathrm{d}} v$, qui revient à $L$, et une bande horizontale d'aire $v\,{\mathrm{d}} p$, qui revient à $H$. Avec $p=mv$, la courbe est une droite, et les deux aires sont égales à $\frac12mv^2$.</p>
</div>

L'aire de gauche se remplit elle aussi, par bandes horizontales de longueur $v$ et d'épaisseur ${\mathrm{d}} p$. On lit ${\mathrm{d}} H=v\\,{\mathrm{d}} p$&nbsp;: la vitesse est la pente de $H$ par rapport à $p$, comme l'impulsion est la pente de $L$ par rapport à $v$. Passer de $L$ à $H$, c'est donc regarder la même courbe depuis l'axe des impulsions au lieu de l'axe des vitesses. Cette opération s'appelle la **transformation de Legendre**. Elle demande seulement que la courbe monte sans cesse, pour qu'à chaque $p$ corresponde une seule vitesse.

(Les aires comptent $L$ et $H$ à partir de leur valeur à l'arrêt. Un potentiel $V$, qui ne dépend pas de la vitesse, abaisse simplement $L$ et relève $H$ de la même quantité.)

$L$ se nourrit de positions et de vitesses, $H$ de positions et d'impulsions. Modifions un peu $q$ et $p$. La vitesse change aussi, mais sa variation $\delta\dot q$ se compense entre $p\\,\dot q$ et $L$, et il reste $\delta H = \dot q\\,\delta p-\dot p\\,\delta q$. Les facteurs de $\delta p$ et de $\delta q$ sont les dérivées partielles de $H$&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">Équations de Hamilton</div>

<p>$$\dot q = \frac{\partial H}{\partial p},\qquad\dot p = -\frac{\partial H}{\partial q}$$</p>

</div>

<details class="encadre calcul">
<summary class="encadre-titre">Où est passée la variation de la vitesse&nbsp;?</summary>

Faisons varier séparément les deux morceaux de $H=p\\,\dot q-L$. Le produit donne

<p>$$\delta(p\,\dot q) = \dot q\,\delta p+p\,\delta\dot q$$</p>

et le lagrangien, qui dépend de $q$ et de $\dot q$,

<p>$$\delta L = \frac{\partial L}{\partial q}\,\delta q+\frac{\partial L}{\partial\dot q}\,\delta\dot q = \dot p\,\delta q+p\,\delta\dot q$$</p>

On a utilisé l'équation d'Euler-Lagrange pour le premier terme et la définition de $p$ pour le second. Le même $p\\,\delta\dot q$ figure dans les deux lignes&nbsp;: il disparaît dans la différence.

L'animation le montrait déjà. Quand le rectangle s'élargit, la bande gagnée, d'aire $p\\,\delta v$, est tout entière sous la courbe&nbsp;: elle revient à $L$. L'aire à gauche, $H$, ne reçoit que la bande horizontale $v\\,\delta p$.

</details>

Une grandeur quelconque $F(q,p)$ évolue alors selon

<p>$$\frac{{\mathrm{d}} F}{{\mathrm{d}} t} = \frac{\partial F}{\partial q}\frac{\partial H}{\partial p}-\frac{\partial F}{\partial p}\frac{\partial H}{\partial q}$$</p>

Cette combinaison antisymétrique revient si souvent qu'elle a un nom, le **crochet de Poisson** $\\{F,H\\}$.

<p>$$\frac{{\mathrm{d}} F}{{\mathrm{d}} t} = \{F,H\}$$</p>

Si $\\{F,H\\}=0$, $F$ se conserve. L'image est celle d'un promeneur&nbsp;: l'état du système glisse sur la surface où $H$ est constant&nbsp;; si $F$ est aussi conservé, il glisse sur l'intersection de deux surfaces.

<div class="schema">
<div class="tqc-fig" style="max-width:360px"><img src="/tqcpoisson.png" alt="Deux surfaces, H constant et F constant ; la trajectoire suit leur intersection"></div>
<p class="schema-cap">Quand $\{F,H\}=0$, la trajectoire reste à la fois sur la surface $H=$ constante et sur la surface $F=$ constante.</p>
</div>

La page [Bypass vers Hamilton](/physique/meca/hamilton/) développe cette géométrie. Ce qui nous intéresse ici est une ressemblance troublante. En mécanique quantique, la valeur moyenne d'un opérateur évolue selon

<p>$$\frac{{\mathrm{d}}\langle\hat{F}\rangle}{{\mathrm{d}} t} = \frac{1}{{\mathrm{i}}\hbar}\big\langle[\hat{F},\hat{H}]\big\rangle$$</p>

C'est la même phrase, dans une autre langue.

<div class="bloc bloc-prop">
<div class="bloc-titre">Le pont vers le quantique</div>

Pour quantifier une théorie classique, on remplace ses crochets de Poisson par des commutateurs&nbsp;:

<p>$$\{A,B\}\;\longrightarrow\;\frac{1}{{\mathrm{i}}\hbar}[\hat{A},\hat{B}]$$</p>

Ainsi $\\{q,p\\}=1$ devient $\[\hat{q},\hat{p}\]={\mathrm{i}}\hbar$.

</div>

<div class="encadre anecdote">
<div class="encadre-titre">Dirac et la bibliothèque fermée</div>

En septembre 1925, le jeune Paul Dirac lit les épreuves de l'article de Heisenberg, où des quantités refusent de commuter. Un dimanche d'octobre, pendant une longue promenade, il se souvient vaguement d'une construction de la mécanique classique, les crochets de Poisson, qui ressemblait à cela. Il rentre en hâte&nbsp;: aucun de ses livres n'en parle, et les bibliothèques sont fermées. «&nbsp;Je dus attendre impatiemment toute la nuit&nbsp;», racontera-t-il. Le lundi matin, à l'ouverture, il vérifia. La ressemblance était exacte.

</div>

### En relativité restreinte

Quelle est l'action d'une particule libre, si l'on prend la relativité au sérieux&nbsp;? L'action est un nombre attaché à une histoire. Tous les observateurs doivent s'accorder sur lui. Or, entre deux évènements, il existe une seule quantité sur laquelle tous s'accordent&nbsp;: la durée $\tau$ mesurée par une montre portée par la particule, son **temps propre** (l'[intermède](../espace-temps/#le-signe-moins) l'a construit avec un écho radar). L'action ne peut être que proportionnelle à cette durée.

Reste à trouver le coefficient. Une montre en mouvement retarde&nbsp;: ${\mathrm{d}}\tau = \sqrt{1-v^2/c^2}\\;{\mathrm{d}} t\approx\left(1-\frac{v^2}{2c^2}\right){\mathrm{d}} t$. Pour retrouver l'énergie cinétique $\frac12mv^2$ aux petites vitesses, il faut multiplier par $-mc^2$.

<div class="bloc bloc-theo">
<div class="bloc-titre">Action d'une particule libre</div>

<p>$$S = -mc^2\int{\mathrm{d}}\tau$$</p>

</div>

À cause du signe moins, une action minimale est un temps propre **maximal**. Livrée à elle-même, une particule choisit l'histoire qui la fait vieillir le plus. Et c'est la ligne droite, car tout détour oblige à se presser, et se presser ralentit la montre.

<div class="schema">
<div class="tqc-fig" style="max-width:170px"><img src="/tqclgchem.png" alt="Deux lignes d&#x27;univers entre A et B, l&#x27;une droite, l&#x27;autre sinueuse"></div>
<p class="schema-cap">Entre A et B, la ligne droite est le chemin où la montre avance le plus. Le voyageur du paradoxe des jumeaux, qui suit la courbe, revient plus jeune.</p>
</div>

La loi d'inertie de Galilée et le paradoxe des jumeaux sont donc le même énoncé.

<div class="encadre">
<div class="encadre-titre">Chaque particule est une horloge</div>

Mettons bout à bout deux choses que nous savons. Une histoire porte une flèche d'angle $S/\hbar$ ([partie&nbsp;0](../tqc0/)). L'action vaut $-mc^2\tau$. Donc la flèche d'une particule **tourne à un rythme constant dans son temps propre**, de $mc^2/h$ tours par seconde. Pour un électron, cela fait $1{,}2\times10^{20}$ tours par seconde. La masse d'une particule est la fréquence de son horloge interne&nbsp;: c'est l'idée d'où partit de Broglie en 1923. Cette lecture resservira tout au long de ces notes.

</div>

Le lagrangien est $L = -mc^2\sqrt{1-v^2/c^2}$. On en tire l'impulsion et l'énergie, avec $\gamma = 1/\sqrt{1-v^2/c^2}$&nbsp;:

<p>$$\boldsymbol{p} = \frac{\partial L}{\partial\boldsymbol{v}} = \gamma m\boldsymbol{v}$$</p>

<p>$$E = \boldsymbol{p}\cdot\boldsymbol{v}-L = \gamma mc^2$$</p>

et ces deux grandeurs vérifient $E^2 = \boldsymbol{p}^2c^2+m^2c^4$. Au repos, $E=mc^2$&nbsp;: la formule la plus célèbre de la physique est l'énergie de l'horloge immobile.

<div class="encadre">
<div class="encadre-titre">Unités naturelles</div>

Dès maintenant, on mesure les vitesses en fractions de $c$ et les actions en unités de $\hbar$&nbsp;: $\hbar=c=1$. Ce n'est pas une approximation, c'est un choix de règle graduée. Une masse, une énergie et l'inverse d'une longueur deviennent la même chose. Pour revenir à la vie ordinaire, une seule conversion suffit&nbsp;: $\hbar c\approx197$&nbsp;MeV·fm. Une particule de 200&nbsp;MeV correspond ainsi à une longueur d'environ 1&nbsp;fm, la taille d'un proton.

En électromagnétisme, on prend aussi $\epsilon\_0=\mu\_0=1$ (unités de Lorentz-Heaviside).

</div>

### Particule chargée dans un champ électromagnétique

Comment coupler une particule de charge $q$ à un champ électromagnétique&nbsp;? L'action doit rester un nombre indépendant de l'observateur, et s'accumuler le long de l'histoire. Si le champ est décrit par quatre nombres $A\_\mu = (V,-\boldsymbol{A})$, le plus simple est de les contracter avec le petit déplacement ${\mathrm{d}} x^\mu$&nbsp;:

<p>$$S = -m\int{\mathrm{d}}\tau-q\int A_\mu\,{\mathrm{d}} x^\mu$$</p>

Le champ règle l'horloge de la particule&nbsp;: en traversant une région où $A\_\mu$ n'est pas nul, sa flèche prend de l'avance ou du retard. (Cette phrase est le germe de la théorie de jauge, [partie&nbsp;5](../tqc5/).)

Le lagrangien se lit directement dans l'action. Rapportons tout au temps $t$ d'un observateur&nbsp;: $L$ est ce que l'action gagne par unité de temps, ${\mathrm{d}} S=L\\,{\mathrm{d}} t$. Pendant la durée ${\mathrm{d}} t$, la montre de la particule avance de ${\mathrm{d}} t/\gamma$, et la particule se déplace de $\boldsymbol{v}\\,{\mathrm{d}} t$. On obtient

<p>$$L = -\frac m\gamma-qV+q\boldsymbol{A}\cdot\boldsymbol{v}$$</p>

<details class="encadre calcul">
<summary class="encadre-titre">De l'action au lagrangien, terme à terme</summary>

Le premier terme vient de ${\mathrm{d}}\tau={\mathrm{d}} t/\gamma$&nbsp;: la montre en mouvement retarde, et $-m\\,{\mathrm{d}}\tau=-\frac m\gamma\\,{\mathrm{d}} t$.

Pour le second, le petit déplacement dans l'espace-temps est ${\mathrm{d}} x^\mu=({\mathrm{d}} t,\boldsymbol{v}\\,{\mathrm{d}} t)$. On le contracte avec $A\_\mu=(V,-\boldsymbol{A})$, case par case&nbsp;:

<p>$$-q\,A_\mu\,{\mathrm{d}} x^\mu = -q\left(V-\boldsymbol{A}\cdot\boldsymbol{v}\right){\mathrm{d}} t$$</p>

Vérifions sur ce que nous connaissons. Aux petites vitesses, $\frac1\gamma\approx1-\frac12v^2$, donc $L\approx\frac12mv^2-qV+q\boldsymbol{A}\cdot\boldsymbol{v}-m$. La constante $-m$ est sans effet. On reconnaît l'énergie cinétique moins l'énergie potentielle $qV$. Le terme $q\boldsymbol{A}\cdot\boldsymbol{v}$ est le compagnon que la relativité impose à $qV$&nbsp;: là où il y a un pas dans le temps, il y a aussi un pas dans l'espace.

</details>

En dérivant par rapport à $\boldsymbol{v}$, on trouve une impulsion inattendue&nbsp;:

<p>$$\boldsymbol{p} = \gamma m\boldsymbol{v}+q\boldsymbol{A}$$</p>

L'impulsion conjuguée n'est plus seulement «&nbsp;masse fois vitesse&nbsp;»&nbsp;; une part en est stockée dans le champ.

Où sont les champs électrique et magnétique dans cette histoire&nbsp;? Demandons-nous ce que la particule ressent. Pour choisir son histoire, elle compare des chemins voisins, qui ont le même départ et la même arrivée.

Supposons d'abord que $A\_\mu$ soit le même partout. Il sort alors de l'intégrale&nbsp;:

<p>$$\int A_\mu\,{\mathrm{d}} x^\mu = A_\mu\int{\mathrm{d}} x^\mu = A_\mu\,\Delta x^\mu$$</p>

Il ne reste à additionner que les petits déplacements. Mis bout à bout, ils donnent toujours le déplacement total $\Delta x^\mu$, du départ à l'arrivée, quels que soient les détours&nbsp;: un pas de trop vers la droite se rattrape par un pas vers la gauche. Tous les chemins reçoivent donc la même somme, et rien ne les départage&nbsp;: la particule ne sent rien. Ce qui agit sur elle, ce n'est donc pas $A\_\mu$, c'est la **différence entre deux chemins**.

Prenons les deux chemins les plus simples, autour d'un tout petit rectangle dont les côtés suivent deux directions $\mu$ et $\nu$ de l'espace-temps.

<div class="schema">
<svg viewBox="0 0 410 232" role="img" aria-label="Un petit rectangle et deux chemins entre deux coins opposés : à droite puis en haut, ou en haut puis à droite. Chaque côté porte la valeur du champ A à cet endroit." style="max-width:470px" font-size="17"><rect x="80" y="60" width="180" height="130" fill="#F1F5F9"/><line x1="80" y1="190" x2="260" y2="190" stroke="#0B4F7C" stroke-width="2.6"/><polygon points="178,190 164,196 164,184" fill="#0B4F7C"/><line x1="260" y1="190" x2="260" y2="60" stroke="#0B4F7C" stroke-width="2.6"/><polygon points="260,117 266,131 254,131" fill="#0B4F7C"/><line x1="80" y1="190" x2="80" y2="60" stroke="#970E53" stroke-width="2.6"/><polygon points="80,117 86,131 74,131" fill="#970E53"/><line x1="80" y1="60" x2="260" y2="60" stroke="#970E53" stroke-width="2.6"/><polygon points="178,60 164,66 164,54" fill="#970E53"/><circle cx="80" cy="190" r="5" fill="#334155"/><circle cx="260" cy="60" r="5" fill="#334155"/><text x="170" y="217" fill="#0B4F7C" text-anchor="middle">A<tspan dy="5" font-size="12">μ</tspan><tspan dy="-5">&#8203;</tspan></text><text x="276" y="131" fill="#0B4F7C" text-anchor="start">A<tspan dy="5" font-size="12">ν</tspan><tspan dy="-5">&#8203;</tspan> + ∂<tspan dy="5" font-size="12">μ</tspan><tspan dy="-5">&#8203;</tspan>A<tspan dy="5" font-size="12">ν</tspan><tspan dy="-5">&#8203;</tspan> dx<tspan dy="-7" font-size="12">μ</tspan><tspan dy="7">&#8203;</tspan></text><text x="64" y="131" fill="#970E53" text-anchor="end">A<tspan dy="5" font-size="12">ν</tspan><tspan dy="-5">&#8203;</tspan></text><text x="170" y="43" fill="#970E53" text-anchor="middle">A<tspan dy="5" font-size="12">μ</tspan><tspan dy="-5">&#8203;</tspan> + ∂<tspan dy="5" font-size="12">ν</tspan><tspan dy="-5">&#8203;</tspan>A<tspan dy="5" font-size="12">μ</tspan><tspan dy="-5">&#8203;</tspan> dx<tspan dy="-7" font-size="12">ν</tspan><tspan dy="7">&#8203;</tspan></text><text x="170" y="178" fill="#64748B" text-anchor="middle">dx<tspan dy="-7" font-size="12">μ</tspan><tspan dy="7">&#8203;</tspan></text><text x="94" y="131" fill="#64748B" text-anchor="start">dx<tspan dy="-7" font-size="12">ν</tspan><tspan dy="7">&#8203;</tspan></text><text x="70" y="212" fill="#334155" text-anchor="middle">départ</text><text x="272" y="52" fill="#334155" text-anchor="start">arrivée</text></svg>
<p class="schema-cap">Deux chemins entre les mêmes coins. Chaque côté rapporte sa longueur, multipliée par la valeur de $A$ qui y règne. Deux côtés opposés ne diffèrent que par la variation de $A$ de l'un à l'autre.</p>
</div>

Le chemin bleu moins le chemin rose, c'est un tour complet de la boucle. Les côtés opposés y sont parcourus en sens contraires, et leurs contributions se compensent presque. Les côtés verticaux laissent $+\partial\_\mu A\_\nu$, les côtés horizontaux laissent $-\partial\_\nu A\_\mu$, le tout multiplié par l'aire ${\mathrm{d}} x^\mu\\,{\mathrm{d}} x^\nu$ du rectangle. Voilà d'où vient la combinaison antisymétrique que l'on trouve dans tous les livres&nbsp;:

<div class="bloc bloc-def">
<div class="bloc-titre">Tenseur électromagnétique</div>

<p>$$F_{\mu\nu} = \partial_\mu A_\nu-\partial_\nu A_\mu$$</p>

<p>$$F_{\mu\nu} = \begin{pmatrix}
0&amp;E_1&amp;E_2&amp;E_3\\
-E_1&amp;0&amp;-B_3&amp;B_2\\
-E_2&amp;B_3&amp;0&amp;-B_1\\
-E_3&amp;-B_2&amp;B_1&amp;0
\end{pmatrix}$$</p>

</div>

Il y a six façons de choisir deux directions parmi quatre, donc six petits rectangles, et six nombres. Quand le rectangle a un côté dans le temps, le tour donne une composante du **champ électrique**. Quand il est tout entier dans l'espace, il donne, au signe près, une composante du **champ magnétique**. En traduisant les cases, on retrouve les formules habituelles&nbsp;:

<p>$$\boldsymbol{E} = -\boldsymbol{\nabla} V-\partial_t\boldsymbol{A},\qquad\boldsymbol{B} = \boldsymbol{\nabla}\times\boldsymbol{A}$$</p>

<details class="encadre calcul">
<summary class="encadre-titre">Est-ce bien le champ qui pousse les charges&nbsp;?</summary>

Vérifions-le avec le lagrangien. L'équation d'Euler-Lagrange dans la direction $x$ est

<p>$$\frac{{\mathrm{d}}}{{\mathrm{d}} t}\big(\gamma mv_x+qA_x\big) = -q\,\partial_xV+q\,\boldsymbol{v}\cdot\partial_x\boldsymbol{A}$$</p>

La particule se déplace, donc le $A\_x$ qu'elle rencontre change pour deux raisons&nbsp;: le champ varie avec le temps, et elle change d'endroit. Cela fait $\partial\_tA\_x+v\_x\\,\partial\_xA\_x+v\_y\\,\partial\_yA\_x+v\_z\\,\partial\_zA\_x$. Passons ces termes à droite. Ceux en $v\_x$ se compensent, et il reste

<p>$$\begin{aligned}
\frac{{\mathrm{d}}(\gamma mv_x)}{{\mathrm{d}} t} = {}&amp;q\,(-\partial_xV-\partial_tA_x)\\
&amp;+q\,v_y\,(\partial_xA_y-\partial_yA_x)\\
&amp;-q\,v_z\,(\partial_zA_x-\partial_xA_z)
\end{aligned}$$</p>

Les parenthèses sont $E\_x$, $B\_z$ et $B\_y$. Les différences croisées sont apparues d'elles-mêmes, comme autour du rectangle. En réunissant les trois directions,

<p>$$\frac{{\mathrm{d}}(\gamma m\boldsymbol{v})}{{\mathrm{d}} t} = q\left(\boldsymbol{E}+\boldsymbol{v}\times\boldsymbol{B}\right)$$</p>

C'est la **force de Lorentz**, celle que l'on mesure au laboratoire. $\boldsymbol{E}$ est la force sur une charge unité immobile, $\boldsymbol{B}$ ce qui s'y ajoute quand elle bouge.

</details>

Champ électrique et champ magnétique ne sont donc pas deux entités, mais six cases d'un même tableau. Un observateur en mouvement mélange les cases, comme une rotation mélange les composantes d'un vecteur&nbsp;: ce qui est purement électrique pour l'un est en partie magnétique pour l'autre.

### Champs classiques

Un champ est une machine qui, en chaque point de l'espace-temps, donne une valeur. Cette valeur peut être un nombre réel (une température&nbsp;: **champ scalaire**), un nombre complexe, un vecteur (le champ $A\_\mu$), un tableau...

Il est utile d'imaginer que ces valeurs vivent dans un espace supplémentaire, planté au-dessus de chaque point, comme des brins d'herbe sur une pelouse. Choisir un champ, c'est marquer une hauteur sur chaque brin.

<div class="schema">
<div class="tqc-fig" style="max-width:330px"><img src="/tqcfibre.png" alt="Une surface dont partent des fibres verticales, une par point"></div>
<p class="schema-cap">Au-dessus de chaque point de l'espace-temps (en vert), une fibre porte les valeurs possibles du champ&nbsp;; la croix marque la valeur choisie. L'ensemble s'appelle un <b>fibré</b>.</p>
</div>

Pour l'instant, l'image est un simple décor. Elle deviendra essentielle quand nous demanderons comment **comparer** les valeurs portées par deux brins différents.

### Densité lagrangienne et hamiltonienne

Le plus simple des champs est déjà connu&nbsp;: c'est la chaîne de masses et de ressorts de la [partie&nbsp;1](../tqc1/), vue de si loin que l'on ne distingue plus les masses. La position $q\_j$ de la masse $j$ devient la hauteur $\phi(x)$ d'une corde continue, et la différence entre voisines devient une pente&nbsp;:

<p>$$L = \int{\mathrm{d}} x\left[\tfrac12\rho\,(\partial_t\phi)^2-\tfrac12\mathcal T\,(\partial_x\phi)^2\right]$$</p>

Le lagrangien est une somme sur l'espace d'une densité ${\mathcal{L}}$, et l'action $S = \int{\mathrm{d}}^4x\\,{\mathcal{L}}$ traite enfin le temps et l'espace de la même manière. Tout ce que nous avons fait pour une particule se transpose, en chaque point.

<div class="bloc bloc-def">
<div class="bloc-titre">Moment conjugué et densité hamiltonienne</div>

<p>$$\pi(x) = \frac{\partial{\mathcal{L}}}{\partial\dot\phi}$$</p>

<p>$${\mathcal{H}} = \pi\dot\phi-{\mathcal{L}}$$</p>

</div>

<div class="bloc bloc-theo">
<div class="bloc-titre">Équations du champ</div>

<p>$$\partial_\mu\left(\frac{\partial{\mathcal{L}}}{\partial(\partial_\mu\phi)}\right) = \frac{\partial{\mathcal{L}}}{\partial\phi}$$</p>

</div>

### L'action de la lumière

Jusqu'ici, le champ $A\_\mu$ était donné d'avance, et la particule le subissait. Laissons-le maintenant vivre sa propre vie. Il lui faut une densité lagrangienne, et nous en savons déjà assez pour la deviner.

Elle doit être bâtie sur $F\_{\mu\nu}$, et non directement sur $A\_\mu$&nbsp;: c'est le tour des petites boucles qui agit sur les charges, le reste ne se voit pas. Elle doit aussi donner la même action à tous les observateurs. Or les cases de $F\_{\mu\nu}$ se mélangent quand on change d'observateur. Pour en tirer un nombre sur lequel tous s'accordent, il faut contracter ses deux indices, comme on a contracté $A\_\mu$ avec ${\mathrm{d}} x^\mu$. Avec un seul $F$, on additionnerait les cases de la diagonale, qui sont toutes nulles. Il en faut donc deux, contractés l'un avec l'autre&nbsp;: c'est $F\_{\mu\nu}F^{\mu\nu}$, la version à quatre dimensions du carré d'une longueur.

Pourquoi ne pas aller plus loin, jusqu'à la puissance quatre&nbsp;? Parce que dériver un carré donne une équation **linéaire**, comme $\frac12kx^2$ donne la force $-kx$. C'est ce que l'on observe&nbsp;: les champs s'additionnent, et deux faisceaux de lampe de poche se croisent sans se gêner.

<p>$${\mathcal{L}} = -\tfrac14F_{\mu\nu}F^{\mu\nu} = \tfrac12\left(\boldsymbol{E}^2-\boldsymbol{B}^2\right)$$</p>

C'est bien une énergie «&nbsp;cinétique&nbsp;» ($\boldsymbol{E}$ contient $\dot{\boldsymbol{A}}$) moins une énergie «&nbsp;potentielle&nbsp;» ($\boldsymbol{B}$ contient les pentes de $\boldsymbol{A}$ dans l'espace). Le facteur est $\frac14$ et non $\frac12$, car la somme compte chaque petit rectangle deux fois, avec $\mu\nu$ et avec $\nu\mu$. (Il existe un second carré invariant, $\boldsymbol{E}\cdot\boldsymbol{B}$. Son intégrale ne dépend que des bords, et il n'ajoute rien aux équations. Il attendra les [instantons](../instantons/).)

Reste à relier le champ aux charges. Ce terme-là, nous l'avons déjà&nbsp;: une particule apporte à l'action $-q\int(V-\boldsymbol{A}\cdot\boldsymbol{v})\\,{\mathrm{d}} t$. Pour un nuage de charges, on remplace $q$ par la charge $\rho\\,{\mathrm{d}}^3x$ de chaque petit volume, et on additionne. La charge en mouvement forme un courant $\boldsymbol{J}=\rho\boldsymbol{v}$, d'où la densité

<p>$$-\rho V+\boldsymbol{J}\cdot\boldsymbol{A} = -J^\mu A_\mu,\qquad J^\mu = (\rho,\boldsymbol{J})$$</p>

Il n'y a plus qu'à écrire les équations du champ, avec $A\_\nu$ dans le rôle de $\phi$. À droite, $\partial{\mathcal{L}}/\partial A\_\nu=-J^\nu$. À gauche, dériver le carré redonne $F$, et l'on trouve $\partial{\mathcal{L}}/\partial(\partial\_\mu A\_\nu)=-F^{\mu\nu}$. Donc

<p>$$\partial_\mu F^{\mu\nu} = J^\nu$$</p>

Il y a une équation pour chaque valeur de $\nu$. Le temps donne $\boldsymbol{\nabla}\cdot\boldsymbol{E}=\rho$, les trois directions de l'espace donnent $\boldsymbol{\nabla}\times\boldsymbol{B}=\boldsymbol{J}+\partial\_t\boldsymbol{E}$.

<details class="encadre calcul">
<summary class="encadre-titre">Le calcul, sans rien sauter</summary>

Où trouve-t-on $\partial\_\mu A\_\nu$ dans $F\_{\alpha\beta}F^{\alpha\beta}$&nbsp;? Dans la case $F\_{\mu\nu}$, avec un signe plus, et dans la case $F\_{\nu\mu}$, avec un signe moins. Chaque case est élevée au carré, sa dérivée apporte un facteur&nbsp;2&nbsp;:

<p>$$\frac{\partial(F_{\alpha\beta}F^{\alpha\beta})}{\partial(\partial_\mu A_\nu)} = 2F^{\mu\nu}-2F^{\nu\mu} = 4F^{\mu\nu}$$</p>

Le $\frac14$ est là pour absorber ce&nbsp;4.

Traduisons. Monter un indice d'espace change le signe, monter l'indice de temps ne change rien. Du tableau de $F\_{\mu\nu}$, on tire donc $F^{i0}=E\_i$, $F^{0i}=-E\_i$, et les cases magnétiques restent les mêmes. Pour $\nu=0$, on lit

<p>$$\partial_1E_1+\partial_2E_2+\partial_3E_3 = \rho$$</p>

Pour $\nu=1$, on lit

<p>$$-\partial_tE_1+\partial_2B_3-\partial_3B_2 = J_1$$</p>

qui est la première composante de $\boldsymbol{\nabla}\times\boldsymbol{B}-\partial\_t\boldsymbol{E}=\boldsymbol{J}$. Les deux autres s'obtiennent de la même manière.

</details>

Maxwell a écrit deux autres équations. Celles-là ne demandent aucune action&nbsp;: elles sont vraies pour **n'importe quel** $A\_\mu$, simplement parce que $\boldsymbol{E}$ et $\boldsymbol{B}$ sont faits de petites boucles. Prenons un petit cube. Le flux de $\boldsymbol{B}$ à travers une face est le tour de $\boldsymbol{A}$ le long de son bord. Additionnons les six faces.

<div class="schema">
<svg viewBox="0 0 245 215" role="img" aria-label="Un petit cube. On fait le tour de la face avant et de la face de droite ; leur arête commune est parcourue vers le haut puis vers le bas." style="max-width:260px"><polygon points="20,200 150,200 150,70 20,70" fill="#EAF1F8" stroke="#94A3B8" stroke-width="1.5"/><polygon points="150,200 225,150 225,20 150,70" fill="#F8EAF1" stroke="#94A3B8" stroke-width="1.5"/><polygon points="20,70 150,70 225,20 95,20" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.5"/><line x1="150" y1="200" x2="150" y2="70" stroke="#E0A21B" stroke-width="5" stroke-linecap="round"/><polygon points="39.5,180.5 130.5,180.5 130.5,89.5 39.5,89.5" fill="none" stroke="#0B4F7C" stroke-width="2.4"/><polygon points="92,180.5 80,185.5 80,175.5" fill="#0B4F7C"/><polygon points="130.5,128 135.5,140 125.5,140" fill="#0B4F7C"/><polygon points="78,89.5 90,84.5 90,94.5" fill="#0B4F7C"/><polygon points="39.5,142 34.5,130 44.5,130" fill="#0B4F7C"/><polygon points="161.25,173 213.75,138 213.75,47 161.25,82" fill="none" stroke="#970E53" stroke-width="2.4"/><polygon points="193.3,151.6 186.1,162.4 180.6,154.1" fill="#970E53"/><polygon points="213.8,85.5 218.8,97.5 208.8,97.5" fill="#970E53"/><polygon points="181.7,68.4 188.9,57.6 194.4,65.9" fill="#970E53"/><polygon points="161.2,134.5 156.2,122.5 166.2,122.5" fill="#970E53"/></svg>
<p class="schema-cap">On fait le tour de chaque face dans le même sens, vu de l'extérieur. L'arête commune, en jaune, est parcourue une fois vers le haut, une fois vers le bas.</p>
</div>

Chaque arête appartient à deux faces, qui la parcourent en sens contraires. Tout se compense, et le flux total est nul&nbsp;: $\boldsymbol{\nabla}\cdot\boldsymbol{B}=0$. Le même cube, avec un côté dans le temps, donne $\boldsymbol{\nabla}\times\boldsymbol{E}=-\partial\_t\boldsymbol{B}$, la loi de l'induction de Faraday.

<details class="encadre calcul">
<summary class="encadre-titre">La même chose avec des dérivées</summary>

Avec $\boldsymbol{B}=\boldsymbol{\nabla}\times\boldsymbol{A}$, la divergence s'écrit

<p>$$\begin{aligned}
\boldsymbol{\nabla}\cdot\boldsymbol{B} = {}&amp;\partial_x(\partial_yA_z-\partial_zA_y)\\
&amp;+\partial_y(\partial_zA_x-\partial_xA_z)\\
&amp;+\partial_z(\partial_xA_y-\partial_yA_x) = 0
\end{aligned}$$</p>

Chaque dérivée seconde y figure deux fois, avec des signes opposés, et l'ordre des dérivées ne compte pas.

Pour l'autre, prenons le rotationnel de $\boldsymbol{E}=-\boldsymbol{\nabla} V-\partial\_t\boldsymbol{A}$. Le rotationnel d'un gradient est nul, pour la même raison. Il reste

<p>$$\boldsymbol{\nabla}\times\boldsymbol{E} = -\partial_t(\boldsymbol{\nabla}\times\boldsymbol{A}) = -\partial_t\boldsymbol{B}$$</p>

</details>

<div class="bloc bloc-theo">
<div class="bloc-titre">Équations de Maxwell</div>

Deux viennent de l'action&nbsp;:

<p>$$\boldsymbol{\nabla}\cdot\boldsymbol{E} = \rho,\qquad\boldsymbol{\nabla}\times\boldsymbol{B} = \boldsymbol{J}+\partial_t\boldsymbol{E}$$</p>

Deux viennent de ce que $F$ est construit à partir de $A$&nbsp;:

<p>$$\boldsymbol{\nabla}\cdot\boldsymbol{B} = 0,\qquad\boldsymbol{\nabla}\times\boldsymbol{E} = -\partial_t\boldsymbol{B}$$</p>

</div>

Un cadeau pour finir. Dérivons encore une fois&nbsp;: $\partial\_\nu\partial\_\mu F^{\mu\nu}=0$, car échanger $\mu$ et $\nu$ change le signe de $F$ sans changer les deux dérivées. Donc $\partial\_\nu J^\nu=0$&nbsp;: **la charge se conserve**, et la théorie l'exige d'elle-même.

## Mécanique quantique relativiste, première tentative

### Équation de Klein-Gordon

Rappelons la recette de Schrödinger. Une particule d'énergie $E$ et d'impulsion $\boldsymbol{p}$ est une onde ${\mathrm{e}}^{-{\mathrm{i}}(Et-\boldsymbol{p}\cdot\boldsymbol{x})}$. Dériver cette onde par rapport au temps multiplie par $-{\mathrm{i}} E$, par rapport à l'espace, par ${\mathrm{i}}\boldsymbol{p}$. On traduit donc

<p>$$E\to{\mathrm{i}}\,\partial_t,\qquad\boldsymbol{p}\to-{\mathrm{i}}\boldsymbol{\nabla}$$</p>

et la relation $E=\boldsymbol{p}^2/2m$ devient l'équation de Schrödinger. Appliquons la même recette à la relation relativiste $E = \sqrt{\boldsymbol{p}^2+m^2}$&nbsp;:

<p>$${\mathrm{i}}\,\partial_t\phi = \sqrt{-\boldsymbol{\nabla}^2+m^2}\;\phi$$</p>

Que faire de la racine carrée d'une dérivée&nbsp;? On peut essayer de l'extraire pour de bon&nbsp;; Dirac y parviendra, et ce sera la [partie&nbsp;14](../tqc13/). Pour l'instant, esquivons, en partant du carré, $E^2=\boldsymbol{p}^2+m^2$.

<div class="bloc bloc-theo">
<div class="bloc-titre">Équation de Klein-Gordon</div>

<p>$$\left(\partial_t^2-\boldsymbol{\nabla}^2+m^2\right)\phi = 0$$</p>

ou, en notant $\partial^2 = \partial\_\mu\partial^\mu = \partial\_t^2-\boldsymbol{\nabla}^2$,

<p>$$\left(\partial^2+m^2\right)\phi = 0$$</p>

</div>

### À quoi ressemble une masse&nbsp;?

Oublions un instant la mécanique quantique, et lisons cette équation comme celle d'un objet. Sans le terme $m^2$, c'est la corde vibrante. Le terme $-m^2\phi$ est une force de rappel&nbsp;: **chaque point de la corde est en plus attaché au sol par un petit ressort.**

Alors, même si toute la corde est à plat et monte d'un seul bloc, sans aucune onde, elle ne reste pas là&nbsp;: elle oscille sur place, à la pulsation $m$. Une corde libre ne le ferait pas. Voilà ce qu'est la masse d'un champ&nbsp;: le rythme auquel il bat quand rien ne se propage. En unités ordinaires, $\hbar\omega=mc^2$. L'horloge de la section précédente est devenue visible.

<div class="dyn-fig">
<div class="fig-titre">Une corde attachée au sol</div>
<div class="tq-kg"></div>
<p class="dyn-cap">Un paquet d'ondes de l'équation de Klein-Gordon, calculé exactement. En dessous, la relation $\omega^2=k^2+m^2$, et le point où se trouve le paquet. Le trait vertical orange avance à la vitesse de la lumière. Avec $m=0$, le paquet le suit sans se déformer&nbsp;; avec une masse, il prend du retard et s'étale. Réglez $k=0$&nbsp;: le champ n'a plus nulle part où aller, il bat sur place.</p>
</div>

L'énergie minimale pour exciter le champ est donc $m$, et non zéro&nbsp;: on dit que le spectre a un **gap**. La vitesse du paquet est la pente de la courbe, ${\mathrm{d}}\omega/{\mathrm{d}} k = k/\omega$, toujours inférieure à&nbsp;1. On reconnaît $p/E$, la vitesse d'une particule relativiste.

<div class="encadre anecdote">
<div class="encadre-titre">L'équation aux nombreux pères</div>

Schrödinger la découvrit le premier, pendant les vacances de Noël 1925 à Arosa, avant son équation. Il calcula les niveaux de l'hydrogène, trouva une structure fine fausse (il ignorait, comme tout le monde, le rôle du spin de l'électron), et la rangea dans un tiroir pour n'en publier que la version approchée. En 1926, Klein, Gordon, Fock et plusieurs autres la retrouvèrent chacun de leur côté. Pauli l'appelait «&nbsp;l'équation aux nombreux pères&nbsp;».

</div>

### Le scandale

La solution ${\mathrm{e}}^{-{\mathrm{i}}(Et-\boldsymbol{p}\cdot\boldsymbol{x})}$ convient à condition que $E^2=\boldsymbol{p}^2+m^2$, donc

<p>$$E = \pm\sqrt{\boldsymbol{p}^2+m^2}$$</p>

Nous avons élevé au carré, et le carré a oublié le signe. À côté des énergies positives, l'équation admet des énergies **négatives**, sans limite vers le bas. Peut-on simplement les ignorer&nbsp;?

En physique classique, oui. L'énergie y varie continûment. Pour descendre de $+m$ à $-m$, il faudrait passer par toutes les valeurs intermédiaires, et aucune n'est permise. Une particule qui part du bon côté y reste.

En mécanique quantique, non. L'énergie peut y changer d'un coup&nbsp;: dans un atome, un électron tombe d'un niveau à un autre en émettant de la lumière, sans jamais avoir une énergie intermédiaire. Un intervalle interdit ne protège donc de rien. Seule au monde, la particule garderait son énergie, faute de pouvoir la céder. Mais dès qu'elle interagit, avec la lumière par exemple, elle peut lui abandonner une énergie d'au moins $2m$ et se retrouver du côté négatif. Là, il existe toujours un niveau plus bas&nbsp;: elle tomberait sans fin, en rayonnant une énergie infinie. Aucune matière ne serait stable.

Il y a pire. Cherchons ce qui joue le rôle de la probabilité. Il faut une densité $\rho$ et un courant $\boldsymbol{j}$ qui vérifient la conservation $\partial\_t\rho+\boldsymbol{\nabla}\cdot\boldsymbol{j}=0$. L'équation de Klein-Gordon en fournit un seul candidat naturel&nbsp;:

<p>$$j^\mu = {\mathrm{i}}\left[\phi^*\partial^\mu\phi-\phi\,\partial^\mu\phi^*\right]$$</p>

<details class="encadre calcul">
<summary class="encadre-titre">D'où vient ce courant&nbsp;?</summary>

Multiplions l'équation de $\phi$ par $\phi^\*$, celle de $\phi^\*$ par $\phi$, et soustrayons. Les termes de masse disparaissent&nbsp;:

<p>$$\phi^*\partial^2\phi-\phi\,\partial^2\phi^* = 0$$</p>

Or c'est une dérivée totale, car les produits croisés $\partial\_\mu\phi^\*\partial^\mu\phi$ s'annulent deux à deux&nbsp;:

<p>$$\partial_\mu\left(\phi^*\partial^\mu\phi-\phi\,\partial^\mu\phi^*\right) = 0$$</p>

Le facteur ${\mathrm{i}}$ rend le courant réel.

</details>

Pour une onde plane d'amplitude $N$, la densité vaut

<p>$$\rho = j^0 = 2|N|^2E$$</p>

Si $E$ est négative, la «&nbsp;probabilité&nbsp;» l'est aussi. Une chance sur moins trois de trouver la particule ici&nbsp;: la phrase n'a aucun sens. L'équation ne peut pas décrire la fonction d'onde d'**une** particule.

### L'interprétation de Feynman des énergies négatives

Reprenons calmement. Une onde d'énergie négative $-E$ s'écrit ${\mathrm{e}}^{+{\mathrm{i}} Et}$. Mais ${\mathrm{e}}^{+{\mathrm{i}} Et} = {\mathrm{e}}^{-{\mathrm{i}} E(-t)}$&nbsp;: c'est aussi une onde d'énergie **positive** parcourue à l'envers dans le temps. Feynman, suivant une idée de Stueckelberg, propose de prendre cette lecture au mot.

Que verrait-on, si une particule de charge $q$ remontait le temps&nbsp;? Regardons l'équation du mouvement d'une charge dans un champ&nbsp;:

<p>$$m\,\frac{{\mathrm{d}}^2x^\mu}{{\mathrm{d}}\tau^2} = q\,F^{\mu\nu}\,\frac{{\mathrm{d}} x_\nu}{{\mathrm{d}}\tau}$$</p>

Renversons le sens de l'horloge, $\tau\to-\tau$. Le membre de gauche, avec deux dérivées, ne change pas&nbsp;; celui de droite, avec une seule, change de signe. C'est exactement comme si l'on avait changé $q$ en $-q$. **Une charge qui remonte le temps est, pour nous qui le descendons, une charge opposée qui avance normalement.**

La comptabilité confirme cette lecture. Recevoir une particule d'énergie $-E$ et de charge $e$ appauvrit le système de $E$ et l'enrichit de $e$. Émettre une particule d'énergie $+E$ et de charge $-e$ fait exactement la même chose.

<div class="schema">
<div class="tqc-fig" style="max-width:560px"><img src="/tqcantipart.png" alt="Recevoir une particule d&#x27;énergie négative équivaut à émettre une antiparticule d&#x27;énergie positive"></div>
<p class="schema-cap">En haut, recevoir ou émettre une particule ordinaire. En bas, recevoir une énergie négative (à gauche) a les mêmes conséquences qu'émettre une antiparticule d'énergie positive et de charge opposée (à droite).</p>
</div>

<div class="bloc bloc-theo">
<div class="bloc-titre">Lecture d'une solution</div>

Dans une solution de l'équation de Klein-Gordon, pour une énergie $E\gt 0$&nbsp;:

- ${\mathrm{e}}^{-{\mathrm{i}}(Et-\boldsymbol{p}\cdot\boldsymbol{x})}$ correspond à une **particule qui entre**&nbsp;;
- ${\mathrm{e}}^{+{\mathrm{i}}(Et-\boldsymbol{p}\cdot\boldsymbol{x})}$ correspond à une **antiparticule qui sort**.

</div>

L'image qui en résulte est saisissante. Une seule ligne qui zigzague dans l'espace-temps est vue, tranche de temps après tranche de temps, comme une histoire à plusieurs personnages.

<div class="dyn-fig">
<div class="fig-titre">Une seule ligne, trois particules</div>
<div class="tq-zigzag"></div>
<p class="dyn-cap">Le temps va vers le haut. La barre horizontale est le «&nbsp;présent&nbsp;». Une seule ligne d'univers fait demi-tour deux fois&nbsp;; l'observateur, lui, voit une particule seule, puis la naissance d'une paire, puis l'annihilation de l'antiparticule avec la première particule. La charge totale ne change jamais.</p>
</div>

La densité $\rho$ retrouve elle aussi un sens. Revenons à ce que nous savions d'elle&nbsp;: elle se conserve, et pour une onde plane elle vaut $2|N|^2E$, donc elle a le signe de $E$. Ce signe interdisait d'y voir une probabilité. Or nous venons d'apprendre à le lire&nbsp;: les solutions d'énergie négative décrivent des antiparticules, de charge opposée. **Le signe de $\rho$ distingue donc les deux charges**&nbsp;: positif pour une particule, négatif pour une antiparticule.

Une quantité qui se conserve, et que particules et antiparticules portent avec des signes contraires, c'est exactement ce que l'on demande à une densité de **charge**. Il suffit de multiplier $\rho$ par $q$, la charge d'une particule ($-1$ pour l'électron de l'animation). La densité $\rho$ ne dit donc pas combien il y a de particules, mais combien il y a de particules **moins** combien il y a d'antiparticules. La naissance d'une paire n'y change rien. La [partie&nbsp;3](../tqc3/) confirmera cette lecture par un tout autre chemin, celui des symétries.

Mais voyez ce qu'il a fallu abandonner. Le nombre de particules n'est plus fixé&nbsp;: des paires naissent et meurent. Aucune fonction d'onde «&nbsp;d'une particule&nbsp;» ne peut raconter cela. Il faut un langage où l'on crée et détruit&nbsp;: celui de la [partie&nbsp;1](../tqc1/).

<div class="encadre anecdote">
<div class="encadre-titre">«&nbsp;C'est toujours le même électron&nbsp;!&nbsp;»</div>

À l'automne 1940, John Wheeler téléphone à son étudiant Feynman&nbsp;: «&nbsp;Feynman, je sais pourquoi tous les électrons ont la même charge et la même masse. — Pourquoi&nbsp;? — Parce que c'est toujours le même électron&nbsp;!&nbsp;» Une seule ligne d'univers, immense, tricotant l'espace-temps d'avant en arrière&nbsp;; chaque passage vers le futur serait un électron, chaque retour, un positron. Mais alors, objecta Feynman, où sont les positrons, aussi nombreux que les électrons&nbsp;? «&nbsp;Cachés dans les protons, peut-être&nbsp;», hasarda Wheeler. Feynman ne crut pas à l'électron unique, mais il garda l'idée du positron qui remonte le temps. Il l'avoua en recevant le prix Nobel&nbsp;: «&nbsp;Celle-là, je la lui ai volée.&nbsp;»

</div>

## Quelques lagrangiens de champs classiques

Une théorie des champs tient dans son lagrangien. Apprenons à lire les plus simples, comme on apprend à lire une partition. Les mêmes signes reviendront jusqu'à la dernière page.

### Champ scalaire sans masse

<p>$${\mathcal{L}} = \tfrac12(\partial_\mu\phi)^2 = \tfrac12\dot\phi^2-\tfrac12(\boldsymbol{\nabla}\phi)^2$$</p>

C'est la corde libre. Équation&nbsp;: $\partial^2\phi=0$. Les ondes vérifient $E=|\boldsymbol{p}|$&nbsp;: elles vont toutes à la vitesse de la lumière, et il n'y a pas d'énergie minimale.

L'équation est **linéaire**&nbsp;: la somme de deux solutions est une solution. Deux paquets d'ondes lancés l'un contre l'autre se traversent sans se voir. Des particules décrites par une équation linéaire n'interagissent pas.

### Champ scalaire avec masse

<p>$${\mathcal{L}} = \tfrac12(\partial_\mu\phi)^2-\tfrac12m^2\phi^2$$</p>

On a ajouté les ressorts au sol&nbsp;: un coût à être non nul, au carré. L'équation du champ est celle de Klein-Gordon. **Dans un lagrangien, une masse est le coefficient d'un terme quadratique.**

<div class="schema">
<div class="tqc-fig" style="max-width:300px"><img src="/tqcdispmasse.png" alt="Énergie en fonction de l&#x27;impulsion, avec et sans masse"></div>
<p class="schema-cap">Avec une masse, l'énergie démarre à $m$ au lieu de zéro. Aux grandes impulsions, la masse se fait oublier.</p>
</div>

### Source externe

<p>$${\mathcal{L}} = \tfrac12(\partial_\mu\phi)^2-\tfrac12m^2\phi^2+J(x)\,\phi$$</p>

La fonction $J(x)$ est une main qui appuie sur la corde. L'équation devient $(\partial^2+m^2)\phi = J$. C'est ainsi que l'on crée des ondes, et nous en ferons un outil redoutable&nbsp;: pour interroger un champ, on le touche et l'on regarde comment il réagit ([partie&nbsp;8](../tqc8/)).

### La théorie $\phi^4$

<p>$${\mathcal{L}} = \tfrac12(\partial_\mu\phi)^2-\tfrac12m^2\phi^2-\frac{\lambda}{4!}\phi^4$$</p>

Les ressorts au sol ne sont plus parfaits&nbsp;: ils durcissent quand on les étire. L'équation

<p>$$(\partial^2+m^2)\,\phi = -\frac{\lambda}{3!}\,\phi^3$$</p>

n'est plus linéaire. Deux ondes qui se croisent se gênent&nbsp;: là où l'une est déjà passée, la corde est plus raide pour l'autre. **Une interaction est tout ce qui dépasse le carré.** Le prix est qu'on ne sait plus résoudre exactement&nbsp;; les [parties&nbsp;6](../tqc6/) et&nbsp;[7](../tqc7/) apprendront à le faire par approximations successives. Le $4!$ est une politesse, qui simplifiera les comptes.

### Deux champs scalaires

<p>$$\begin{aligned}
{\mathcal{L}} &amp;= \tfrac12(\partial_\mu\phi_1)^2+\tfrac12(\partial_\mu\phi_2)^2\\
&amp;\quad-\tfrac12m^2(\phi_1^2+\phi_2^2)-g\,(\phi_1^2+\phi_2^2)^2
\end{aligned}$$</p>

Deux cordes de même masse, qui interagissent. Remarquez que $\phi\_1$ et $\phi\_2$ n'apparaissent que par $\phi\_1^2+\phi\_2^2$, le carré d'une longueur. Dessinons un plan imaginaire, d'axes $\phi\_1$ et $\phi\_2$&nbsp;: on peut le faire tourner sans que rien ne change.

Cette rotation n'a pas lieu dans l'espace où nous vivons. Elle a lieu dans la fibre, dans l'espace des valeurs du champ. C'est une **symétrie interne**. La [partie&nbsp;3](../tqc3/) montrera qu'une telle symétrie impose l'existence d'une quantité conservée.

### Champ scalaire complexe

Puisque tout se passe dans un plan, autant utiliser un nombre complexe&nbsp;:

<p>$$\psi = \frac{\phi_1+{\mathrm{i}}\phi_2}{\sqrt2}$$</p>

<p>$${\mathcal{L}} = \partial^\mu\psi^\dagger\partial_\mu\psi-m^2\psi^\dagger\psi-g\,(\psi^\dagger\psi)^2$$</p>

<div class="schema">
<div class="tqc-fig" style="max-width:560px"><img src="/tqcargand.png" alt="Le champ complexe comme point du plan ; une phase le fait tourner"></div>
<p class="schema-cap">À gauche, les deux champs réels sont les coordonnées d'un champ complexe. À droite, multiplier $\psi$ par ${\mathrm{e}}^{{\mathrm{i}}\alpha}$ le fait tourner d'un angle $\alpha$.</p>
</div>

La rotation est devenue une multiplication par une phase, $\psi\to{\mathrm{e}}^{{\mathrm{i}}\alpha}\psi$. C'est le même objet sous deux noms&nbsp;: $SO(2)$ pour les rotations du plan, $U(1)$ pour les phases. Cette phase, qui semble bien anodine, va engendrer la charge électrique, puis l'électromagnétisme tout entier.

### Théorie $\psi^\dagger\psi\phi$

<p>$$\begin{aligned}
{\mathcal{L}} &amp;= \partial^\mu\psi^\dagger\partial_\mu\psi-m^2\psi^\dagger\psi\\
&amp;\quad+\tfrac12(\partial_\mu\phi)^2-\tfrac12\mu^2\phi^2-g\,\psi^\dagger\psi\,\phi
\end{aligned}$$</p>

Un champ complexe $\psi$ (particules et antiparticules de masse $m$) et un champ réel $\phi$ (masse $\mu$), couplés. Comparez le dernier terme avec $J\phi$&nbsp;: ici, c'est $\psi^\dagger\psi$, la présence de particules $\psi$, qui appuie sur la corde $\phi$. Une particule en remue une autre par l'intermédiaire d'un champ. C'est une maquette de l'électrodynamique, avec des électrons sans spin et une lumière simplifiée&nbsp;; elle nous servira de terrain d'entraînement dans la [partie&nbsp;7](../tqc7/).

## À retenir

1. $H=p\dot q-L$ est conservé quand les lois ne dépendent pas du temps. Remplacer les crochets de Poisson par des commutateurs fait passer du classique au quantique.
2. L'action d'une particule libre est $-m$ multiplié par son temps propre. La ligne droite est l'histoire où l'on vieillit le plus, et la masse est le rythme de l'horloge interne.
3. $E^2=\boldsymbol{p}^2+m^2$ donne l'équation de Klein-Gordon&nbsp;: une corde attachée au sol, dont la masse est la pulsation au repos.
4. Les énergies négatives sont des antiparticules. En contrepartie, le nombre de particules n'est plus fixe et la fonction d'onde d'une particule isolée perd son sens.
5. Dans un lagrangien, les dérivées au carré font se propager, le carré du champ donne une masse, tout ce qui dépasse le carré est une interaction.

<div class="encadre pieges">
<div class="encadre-titre">Pièges</div>

- L'équation de Klein-Gordon n'est pas fausse&nbsp;: elle décrit très bien le pion ou le Higgs. Ce qui est faux est de la lire comme l'équation de la fonction d'onde d'une seule particule.
- «&nbsp;Remonter le temps&nbsp;» est une façon de lire les solutions, pas un moyen d'envoyer un message dans le passé. Tout ce que mesure un observateur se déroule dans l'ordre habituel.
- Une antiparticule a une énergie **positive** et une masse positive. Seule sa charge est opposée.
- L'impulsion conjuguée $\boldsymbol{p}$ d'une charge dans un champ n'est pas $\gamma m\boldsymbol{v}$ mais $\gamma m\boldsymbol{v}+q\boldsymbol{A}$.
- La théorie $\phi^4$ a un potentiel $+\frac{\lambda}{4!}\phi^4$, donc un signe moins dans ${\mathcal{L}}$. Avec l'autre signe, le champ s'effondrerait vers des valeurs infinies.

</div>

**Et maintenant&nbsp;?** Nous avons remarqué au passage que certains lagrangiens ne changent pas quand on fait tourner les champs, ou quand on déplace l'origine du temps. La [partie&nbsp;3](../tqc3/) prend ces observations au sérieux et en tire le plus beau théorème de la physique&nbsp;: à chaque symétrie, une quantité qui se conserve.

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../espace-temps/">‹ Intermède</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../tqc3/">Partie 3 ›</a>
</nav>

<script src="/js/legendes.js"></script>
<script src="/js/dynsys.js"></script>
<script src="/js/tqc/commun.js"></script>
<script src="/js/tqc/tqc2.js"></script>
