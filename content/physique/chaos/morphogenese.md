+++
title = "Morphogenèse"
date = 2026-12-03T12:00:00+01:00
weight = 4
csscommun = ["maths.css", "dyn.css", "tqc.css", "chaos.css"]
+++

<style>
.tableau-large table
{
    width: auto;
    min-width: 22rem;
    margin: 0 auto;
}
@media (max-width: 480px)
{
    #body-inner .anchor { display: none; }
}
</style>

# Morphogenèse

Un œuf fécondé est une petite boule, la même de tous les côtés. Quelques mois plus tard, c'est un guépard, avec un avant, un arrière, des taches sur le dos et des anneaux au bout de la queue. Personne ne tenait le pinceau.

**Comment une forme peut-elle naître de quelque chose d'uniforme&nbsp;?** C'est la question de la **morphogenèse**, du grec *morphê*, la forme, et *genesis*, la naissance.

La réponse de cette page tient en deux idées. La première&nbsp;: une cellule peut deviner où elle est **à l'odeur**. La seconde, plus étonnante&nbsp;: un tissu uniforme peut se couvrir de motifs **tout seul**.

## Savoir où l'on est

Presque toutes nos cellules contiennent le même livre de recettes, l'ADN. Une cellule de peau et une cellule de cœur n'en lisent simplement pas les mêmes pages. Pour ouvrir le livre à la bonne page, une cellule doit donc savoir où elle se trouve.

Elle n'a ni yeux ni boussole. Mais elle peut sentir. Dans une maison, l'odeur du pain guide jusqu'à la cuisine&nbsp;: forte, on est tout près&nbsp;; faible, on est loin. Une cellule fait de même avec une substance fabriquée à un bout de l'embryon.

<div class="bloc bloc-def">
<div class="bloc-titre">Morphogène</div>

Un **morphogène** est une substance dont la quantité varie d'un endroit à l'autre, et à laquelle les cellules réagissent différemment selon la quantité qu'elles perçoivent.

</div>

### Se répandre au hasard

Comment l'odeur voyage-t-elle&nbsp;? Personne ne la transporte. Chaque molécule est bousculée de tous côtés par l'eau qui l'entoure, et avance comme un marcheur ivre.

<div class="dyn-fig">
<div class="fig-titre">Des marches au hasard qui s'étalent</div>
<div class="mo-diffusion"></div>
<p class="dyn-cap">Mille cinq cents molécules partent du même point. En haut, quelques-unes d'entre elles&nbsp;; en bas, leur nombre à chaque endroit. En magenta, la courbe prévue par le calcul.</p>
</div>

Aucune molécule ne sait où elle va, et pourtant la foule s'étale avec une régularité parfaite. S'il y a plus de monde à gauche qu'à droite, il en passe davantage vers la droite que vers la gauche, et l'écart se comble. **La diffusion rabote les bosses et comble les creux.**

Elle est aussi très lente dès que la distance grandit. Un marcheur ivre revient sans cesse sur ses pas&nbsp;: pour aller deux fois plus loin, il lui faut quatre fois plus de temps.

<div class="tableau-large">

| distance | temps de diffusion |
|:--|:--|
| $100\ \mu\mathrm{m}$ (quelques cellules) | environ $17$ minutes |
| $1\ \mathrm{mm}$ | environ $28$ heures |
| $1\ \mathrm{cm}$ | environ $116$ jours |

</div>

Voilà pourquoi les grands choix se font quand l'embryon est minuscule.

<details class="encadre calcul">
<summary class="encadre-titre">L'équation de diffusion</summary>

Après $n$ pas de longueur $a$, les déplacements se compensent en partie&nbsp;: ce sont leurs carrés qui s'ajoutent, et l'on s'est éloigné d'environ $a\sqrt n$.

Le flux de molécules va des régions riches vers les régions pauvres, en proportion de la pente de la concentration $c$&nbsp;: c'est la **loi de Fick**, ${j = -D\\,\partial\_x c}$. Comme les molécules ne disparaissent pas,
$$\frac{\partial c}{\partial t} = D\\,\frac{\partial^2 c}{\partial x^2}.$$

La dérivée seconde est négative au sommet d'une bosse, qui baisse, et positive au fond d'un creux, qui monte. Pour $N$ molécules lâchées en un point, la solution est une courbe en cloche,
$$c(x, t) = \frac{N}{\sqrt{4\pi Dt}}\\,\mathrm e^{-x^2/(4Dt)},$$
de largeur $\sqrt{2Dt}$. Le tableau prend ${D = 5\ \mu\mathrm m^2/\mathrm s}$, une valeur courante pour une protéine dans un tissu.

</details>

### Un drapeau dans l'embryon

Une odeur qui se répand sans jamais disparaître finit par être la même partout, et ne renseigne plus personne. Il faut donc aussi qu'elle s'efface. Entre la source qui en ajoute et l'usure qui en retire, un équilibre s'installe&nbsp;: beaucoup près de la source, presque rien au loin.

<div class="dyn-fig">
<div class="fig-titre">Un drapeau tricolore</div>
<div class="mo-gradient"></div>
<p class="dyn-cap">La source est à gauche. Chaque case du bas est une cellule&nbsp;: bleue si elle sent beaucoup, blanche si elle sent un peu, rouge si elle ne sent presque rien.</p>
</div>

Les cellules n'ont que deux seuils à connaître, et l'embryon se partage en trois régions. C'est le **modèle du drapeau français**, imaginé par Lewis Wolpert dans les années 1960. La mouche du vinaigre s'en sert vraiment&nbsp;: une protéine, Bicoid, est fabriquée à l'avant de l'œuf, et sa quantité dit aux cellules où faire la tête.

Changez la taille de l'embryon. Les bandes gardent leur largeur, donc le drapeau perd ses proportions. Les vrais embryons, eux, s'adaptent bien mieux&nbsp;: l'odeur seule n'explique pas tout.

Il reste surtout un mystère. Qui a posé la source au bon endroit&nbsp;? Chez la mouche, c'est la mère. La question est seulement repoussée d'une génération.

<details class="encadre calcul">
<summary class="encadre-titre">La portée d'un morphogène</summary>

Si chaque molécule disparaît au bout d'une durée moyenne $\tau$, la concentration vérifie
$$\frac{\partial c}{\partial t} = D\\,\frac{\partial^2 c}{\partial x^2} - \frac c\tau.$$

À l'équilibre, ${D\\,c'' = c/\tau}$. Loin des bords, la solution qui reste bornée est
$$c(x) = c\_0\\,\mathrm e^{-x/\lambda},\qquad \lambda = \sqrt{D\tau}.$$

La longueur $\lambda$ est à peu près la distance qu'une molécule parcourt pendant sa vie. Pour Bicoid, elle vaut environ $100\ \mu\mathrm m$, dans un œuf long de $500\ \mu\mathrm m$. Dans la figure, le bout droit est fermé, et le profil exact est $c\_0\cosh\big((L - x)/\lambda\big)/\cosh(L/\lambda)$.

</details>

## Un motif à partir de rien&nbsp;: l'idée de Turing

En 1952, Alan Turing, l'un des pères de l'informatique, publie une idée qui semble absurde. La diffusion efface les différences&nbsp;; il affirme qu'elle peut aussi en **créer**. Il suffit de deux substances au lieu d'une.

Imaginons une prairie sèche, qui couve partout de la même façon. Le feu attise le feu, mais il attire aussi des pompiers.

<div class="dyn-fig">
<div class="fig-titre">Le feu et les pompiers</div>
<div class="mp-feu"></div>
<p class="dyn-cap">Au-dessus du sol, les flammes&nbsp;; au-dessous, l'eau apportée par les pompiers. Touchez la prairie pour y jeter une étincelle, et réglez la vitesse des pompiers.</p>
</div>

Si les pompiers sont lents, l'étincelle s'éteint et tout redevient uniforme. S'ils sont rapides, ils font bien plus que contenir le feu. Appelés par un foyer, ils débordent sur les côtés et mouillent l'herbe alentour. Le feu ne peut reprendre que plus loin, là où ils sont trop peu nombreux. Un deuxième foyer s'y installe, avec ses propres pompiers, et ainsi de suite.

**Une aide qui reste sur place, un frein qui voyage loin&nbsp;: cela suffit à faire naître un motif régulier.** Et personne n'a décidé de l'emplacement des foyers.

<div class="schema"><div class="sch-wrap"><div class="sch-fig" style="--w:360px"><svg viewBox="0 0 360 230" role="img" aria-label="Schéma d'un système activateur-inhibiteur : l'activateur s'auto-active et active l'inhibiteur, qui l'inhibe ; l'inhibiteur diffuse plus loin"><defs><marker id="ai" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#64748B"/></marker></defs><circle cx="100" cy="112" r="30" fill="#F6DCE8" stroke="#970E53" stroke-width="2.4"/><circle cx="260" cy="112" r="30" fill="#DCE8F4" stroke="#0B4F7C" stroke-width="2.4"/><defs><marker id="moa" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#006C65"/></marker></defs><path d="M88 86 C64 30 136 30 109 81" fill="none" stroke="#006C65" stroke-width="2.4" marker-end="url(#moa)"/><defs><marker id="mob" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#006C65"/></marker></defs><line x1="133" y1="100" x2="220.3" y2="100" stroke="#006C65" stroke-width="2.4" marker-end="url(#mob)"/><line x1="227" y1="126" x2="136" y2="126" stroke="#B3261E" stroke-width="2.4"/><line x1="136" y1="117" x2="136" y2="135" stroke="#B3261E" stroke-width="2.8"/><defs><marker id="moc" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#475569"/></marker></defs><line x1="82" y1="188" x2="112.4" y2="188" stroke="#475569" stroke-width="2" marker-end="url(#moc)"/><defs><marker id="moc2" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#475569"/></marker></defs><line x1="118" y1="188" x2="87.6" y2="188" stroke="#475569" stroke-width="2" marker-end="url(#moc2)"/><defs><marker id="mod" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#475569"/></marker></defs><line x1="204" y1="188" x2="310.4" y2="188" stroke="#475569" stroke-width="2" marker-end="url(#mod)"/><defs><marker id="mod2" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#475569"/></marker></defs><line x1="316" y1="188" x2="209.6" y2="188" stroke="#475569" stroke-width="2" marker-end="url(#mod2)"/></svg><span class="sch-l" style="left:27.78%;top:48.70%;color:#970E53">$u$</span><span class="sch-l" style="left:72.22%;top:48.70%;color:#0B4F7C">$v$</span><span class="sch-l" style="left:27.78%;top:10.43%;color:#006C65;font-size:.85em">active sa propre production</span><span class="sch-l" style="left:50.00%;top:35.65%;color:#006C65;font-size:.85em">active</span><span class="sch-l" style="left:50.00%;top:64.35%;color:#B3261E;font-size:.85em">inhibe</span><span class="sch-l" style="left:27.78%;top:68.26%;color:#970E53">activateur</span><span class="sch-l" style="left:72.22%;top:68.26%;color:#0B4F7C">inhibiteur</span><span class="sch-l" style="left:27.78%;top:90.43%;color:#64748B;font-size:.85em">diffuse peu</span><span class="sch-l" style="left:72.22%;top:90.43%;color:#64748B;font-size:.85em">diffuse beaucoup</span></div></div><p class="schema-cap">Le principe de l'activateur-inhibiteur : activation locale, inhibition à longue portée.</p></div>

Les biologistes parlent d'**activateur** pour le feu, et d'**inhibiteur** pour les pompiers.

### Le concours des ondulations

Pourquoi les foyers sont-ils espacés ainsi, et pas deux fois plus serrés&nbsp;? Au départ, un tissu n'est jamais parfaitement uniforme. Il contient d'infimes ondulations de toutes les tailles, et elles entrent en compétition.

- Les ondulations **très serrées** perdent&nbsp;: la diffusion les rabote aussitôt.
- Les ondulations **très larges** perdent aussi&nbsp;: les pompiers ont le temps de couvrir tout le terrain, et le feu ne trouve aucun refuge.
- Entre les deux, une taille gagne, et le motif a cette taille.

<div class="dyn-fig">
<div class="fig-titre">Un motif qui naît du bruit</div>
<div class="mo-turing"></div>
<p class="dyn-cap">À gauche, la vitesse à laquelle chaque ondulation grandit, des plus larges aux plus serrées&nbsp;; au-dessus de zéro, elle gagne. À droite, ce qui se passe&nbsp;: le temps descend, et la couleur montre l'activateur.</p>
</div>

Agrandissez le domaine&nbsp;: les motifs ne grossissent pas, il y en a davantage. Relancez&nbsp;: ils reviennent avec le même espacement, mais pas aux mêmes places. **La taille est dans la recette, la position est laissée au hasard.** C'est pourquoi deux zèbres n'ont jamais les mêmes rayures.

<details class="encadre calcul">
<summary class="encadre-titre">Le calcul de Turing</summary>

Notons $u$ et $v$ les concentrations de l'activateur et de l'inhibiteur. Chacune évolue sous l'effet de la diffusion et d'une réaction qui dépend des deux concentrations&nbsp;:

$$\begin{aligned}\frac{\partial u}{\partial t} &= D\_u\\,\frac{\partial^2 u}{\partial x^2} + f(u, v),\\\\ \frac{\partial v}{\partial t} &= D\_v\\,\frac{\partial^2 v}{\partial x^2} + g(u, v).\end{aligned}$$

On commence par un état uniforme $(u^\*, v^\*)$ où la réaction s'équilibre ($f = g = 0$), et on suppose qu'il est stable en l'absence de diffusion&nbsp;: un petit écart uniforme s'efface. On cherche alors si une petite modulation de l'espace, de longueur d'onde $2\pi/k$, s'efface aussi&nbsp;:

$$\begin{aligned}u &= u^\* + \varepsilon\_u(t)\cos(kx),\\\\ v &= v^\* + \varepsilon\_v(t)\cos(kx).\end{aligned}$$

Le cosinus est choisi parce que la diffusion le conserve&nbsp;: ${\partial^2\cos(kx)/\partial x^2 = -k^2\cos(kx)}$. Pour un mode de nombre d'onde $k$, la diffusion revient donc à une dégradation de taux $D k^2$, d'autant plus rapide que la longueur d'onde est courte. Tant que les amplitudes sont petites, on remplace la réaction par sa partie linéaire, comme on le fait près d'un équilibre (voir [Systèmes dynamiques](../dynamique/#près-dun-équilibre-le-zoo-linéaire))&nbsp;; le vecteur $(\varepsilon\_u, \varepsilon\_v)$ suit alors un système linéaire de matrice

$$M(k) = \begin{pmatrix} f\_u - D\_u k^2 & f\_v\\\\ g\_u & g\_v - D\_v k^2\end{pmatrix},$$

où $f\_u$, $f\_v$, $g\_u$, $g\_v$ sont les dérivées partielles de $f$ et $g$ en $(u^\*, v^\*)$. Les amplitudes évoluent comme $\mathrm e^{\sigma t}$, où le **taux de croissance** $\sigma(k)$ est la plus grande partie réelle des valeurs propres de $M(k)$. Si $\sigma(k) > 0$ pour un $k$, la modulation de cette longueur d'onde grandit, et le mode $k^\*$ de plus grand taux $\sigma$ domine.

<div class="bloc bloc-theo">
<div class="bloc-titre">Instabilité de Turing</div>

Posons $d = D\_v/D\_u$. L'état uniforme est stable sans diffusion si $f\_u + g\_v < 0$ et ${\Delta = f\_u g\_v - f\_v g\_u > 0}$. Il devient instable avec la diffusion, pour une plage de nombres d'onde $k$, si

$$\begin{aligned}&d\\,f\_u + g\_v > 0\quad\text{et}\\\\ &(d\\,f\_u + g\_v)^2 > 4d\\,\Delta.\end{aligned}$$

</div>

Ces conditions se lisent sur $M(k)$. Sa trace, $f\_u + g\_v - (D\_u + D\_v)k^2$, reste négative pour tout $k$&nbsp;: l'instabilité ne peut venir que d'une valeur propre réelle qui devient positive, c'est-à-dire d'un déterminant négatif. Or $\det M(k) = D\_u D\_v k^4 - (D\_v f\_u + D\_u g\_v)k^2 + \Delta$ est un trinôme en $k^2$, positif en $k = 0$&nbsp;; il devient négatif pour certains $k$ si son minimum est atteint pour $k^2 > 0$ (première condition) et s'il est négatif (seconde condition, sur le discriminant).

Avec un activateur ($f\_u > 0$) et un inhibiteur ($g\_v < 0$), la première condition demande ${d > 1}$&nbsp;: l'inhibiteur doit diffuser plus vite que l'activateur. La seconde demande en général un rapport nettement plus grand&nbsp;: environ $8$ pour le modèle suivant. La figure ci-dessus applique ce calcul à un modèle d'activateur-inhibiteur classique, celui de Gierer et Meinhardt&nbsp;:

$$\begin{aligned}\frac{\partial u}{\partial t} &= \frac{\partial^2 u}{\partial x^2} + \gamma\Big(a - u + \frac{u^2}{v}\Big),\\\\ \frac{\partial v}{\partial t} &= d\\,\frac{\partial^2 v}{\partial x^2} + \gamma\\,(u^2 - v),\end{aligned}$$

avec $a = 0{,}1$ et $\gamma = 4$. L'activateur a une production de base $a$, se dégrade (terme $-u$) et s'auto-entretient (terme $u^2$), d'autant moins que l'inhibiteur est abondant (division par $v$). L'inhibiteur est produit par l'activateur (terme $u^2$) et se dégrade (terme $-v$). Le paramètre $\gamma$ règle la vitesse des réactions par rapport à celle de la diffusion. L'état uniforme est $u^\* = 1 + a$ et $v^\* = (u^\*)^2$.

</details>

## Taches, rayures, labyrinthes

Sur une surface, la même idée a plus de liberté. Voici une réaction chimique imaginaire, celle de Gray et Scott&nbsp;: une substance se multiplie en dévorant une nourriture que l'on renouvelle sans cesse. Là où elle prospère, elle affame ses voisines. La faim joue le rôle des pompiers.

<div class="dyn-fig">
<div class="fig-titre">Une réaction, cinq pelages</div>
<div class="mo-gs filet"></div>
<p class="dyn-cap">Touchez la grille pour y semer un peu de substance. Les deux curseurs règlent l'arrivée de nourriture et la vitesse à laquelle la substance disparaît.</p>
</div>

Points, rayures, labyrinthes&nbsp;: une seule recette, deux nombres à régler. Quand on les change peu à peu, le dessin bascule d'un type à l'autre. Ce sont des [bifurcations](../dynamique/#quand-un-paramètre-bouge-les-bifurcations).

<details class="encadre calcul">
<summary class="encadre-titre">Les équations de Gray et Scott</summary>

La nourriture $U$ arrive au taux $f$. La substance $V$ se multiplie par la réaction ${U + 2V \to 3V}$ et disparaît au taux ${f + k}$&nbsp;:
$$\begin{aligned}\frac{\partial u}{\partial t} &= D\_u\\,\nabla^2 u - uv^2 + f\\,(1 - u),\\\\ \frac{\partial v}{\partial t} &= D\_v\\,\nabla^2 v + uv^2 - (f + k)\\,v.\end{aligned}$$

Un amas de $V$ consomme $U$ autour de lui. Comme $U$ diffuse deux fois plus vite que $V$, le manque s'étend plus loin que l'amas&nbsp;: c'est bien une activation locale et une inhibition à distance.

</details>

## Pourquoi le guépard a la queue annelée

La recette fixe la taille des taches. Que se passe-t-il là où le corps est plus étroit qu'une tache&nbsp;?

<div class="dyn-fig">
<div class="fig-titre">Un corps, une queue, une seule recette</div>
<div class="mp-corps"></div>
<p class="dyn-cap">Le motif naît partout du même hasard et des mêmes réactions. Changez les deux épaisseurs pendant qu'il se forme, et tournez le corps pour voir l'autre côté.</p>
</div>

Sur le corps, il y a de la place dans tous les sens, et les taches se rangent comme elles peuvent. Sur la queue, une tache n'a pas la place d'exister. Elle fait le tour et se referme sur elle-même&nbsp;: c'est un anneau. **La queue ne suit pas une autre règle&nbsp;; elle est seulement trop mince.**

On peut en tirer une prédiction, due au mathématicien James Murray&nbsp;: un animal tacheté peut avoir la queue rayée, mais un animal rayé ne devrait pas avoir la queue tachetée. Essayez de fabriquer le contraire avec les curseurs&nbsp;: il faut une queue plus épaisse que le corps. Le guépard, le léopard et la genette sont d'accord.

## Le poisson qui recompte ses rayures

Comment savoir si un animal emploie vraiment cette recette&nbsp;? En le regardant grandir. Un dessin imprimé s'étire avec son support. Un motif de Turing, lui, tient à sa taille&nbsp;: s'il a plus de place, il doit ajouter des rayures.

<div class="dyn-fig">
<div class="fig-titre">Deux façons de grandir</div>
<div class="mp-poisson"></div>
<p class="dyn-cap">Les deux poissons partent du même dessin et grandissent à la même vitesse. À gauche, les rayures s'élargissent&nbsp;; à droite, chacune finit par se partager.</p>
</div>

En 1995, Shigeru Kondo et Rihito Asai ont suivi un jeune poisson-ange pendant des mois. Quand il a doublé de taille, de nouvelles rayures sont apparues entre les anciennes, et l'écart est resté le même. Le dessin de sa peau n'est pas imprimé&nbsp;: il est **vivant**, et se refait en permanence.

## Deux idées qui s'entraident

<div class="tableau-large">

| | l'odeur (gradient) | le feu et les pompiers (Turing) |
|:--|:--|:--|
| au départ | une source déjà en place | presque rien, un peu de hasard |
| ce qui est fixé | la position | l'espacement |
| ce qui ne l'est pas | l'origine de la source | la position |
| si le tissu grandit | les proportions changent | le nombre de motifs augmente |

</div>

Un embryon se sert des deux. L'odeur dit «&nbsp;ici, une main, le pouce de ce côté&nbsp;»&nbsp;; un mécanisme de Turing répartit les doigts à intervalles réguliers. Chez la souris, en déréglant certains gènes, on obtient une patte à plus de dix doigts, plus fins et plus serrés, comme si la longueur d'onde avait changé.

Il faut rester prudent. Dans un vrai tissu, il y a beaucoup plus de deux substances, les cellules se déplacent, elles tirent et elles poussent. Chez certains poissons, ce sont les cellules colorées elles-mêmes qui jouent les pompiers, et non des molécules. Mais le principe demeure&nbsp;: une aide de près, un frein de loin.

## Pour aller plus loin

### Les motifs comme bifurcations

L'instabilité de Turing est une bifurcation de l'état uniforme dans un système étendu dans l'espace. Le vocabulaire de la page <a href="../dynamique/">Systèmes dynamiques</a> (stabilité, valeurs propres, bifurcation) s'y applique tel quel.

Pour en savoir plus&nbsp;: le billet [M is for Morphogenesis](https://www.maths.ox.ac.uk/outreach/oxford-mathematics-alphabet/m-morphogenesis) (Oxford Mathematics, en anglais).

Articles&nbsp;: A. M. Turing, [« The chemical basis of morphogenesis »](https://doi.org/10.1098/rstb.1952.0012), *Philosophical Transactions of the Royal Society B* 237 (641), 37-72 (1952), l'article fondateur&nbsp;; A. Gierer et H. Meinhardt, [« A theory of biological pattern formation »](https://bio.mpg.de/255219/gierer-and-meinhardt-1972), *Kybernetik* 12, 30-39 (1972), qui introduit l'activation locale et l'inhibition à longue portée&nbsp;; J. Boissonade, É. Dulos et P. De Kepper, [« Des structures de Turing à la chimiomécanique »](https://new.societechimiquedefrance.fr/wp-content/uploads/2019/12/2009-336-dec-p.17-boissonade.pdf), *L'Actualité Chimique* 336, 17 sqq. (décembre 2009), en français, sur la mise en évidence expérimentale de ces structures.

### La croissance 

Pour en savoir plus&nbsp;: l'article [How the zebra got its stripes, with Alan Turing](https://www.ted.com/ideas/how-the-zebra-got-its-stripes-with-alan-turing/) (TED Ideas, en anglais), qui raconte notamment que les rayures du poisson-ange gardent le même espacement et deviennent plus nombreuses à mesure que le poisson grandit&nbsp;; et un [article de Knowable Magazine (2024)](https://knowablemagazine.org/content/article/living-world/2024/animal-patterns-spots-stripes-explained-turing-mechanism) sur les taches et les rayures des animaux et le mécanisme de Turing (en anglais).

Articles&nbsp;: M. J. Painter, P. K. Maini et H. G. Othmer, [« Stripe formation in juvenile *Pomacanthus* explained by a generalized Turing mechanism with chemotaxis »](https://pmc.ncbi.nlm.nih.gov/articles/PMC21897), *PNAS* 96 (10), 5549-5554 (1999) (accès libre sur PubMed Central), un modèle de Turing généralisé qui intègre la croissance et le déplacement des cellules&nbsp;; J. B. A. Green et J. Sharpe, [« Positional information and reaction-diffusion: two big ideas in developmental biology combine »](https://doi.org/10.1242/dev.114991), *Development* 142 (7), 1203-1211 (2015) (accès libre, licence CC BY), sur l'articulation entre gradients de morphogène et mécanismes de Turing.

### Les ondes et les spirales

Les mêmes équations, avec d'autres réactions, donnent des ondes chimiques et des spirales, comme dans la réaction de Belousov-Jabotinsky ou dans le cœur.

Pour en savoir plus&nbsp;: l'article avec vidéo [Mesmerizing Patterns in Chemical Waves](https://physics.aps.org/articles/v12/148) (APS Physics, en anglais), qui compare les ondes chimiques de la réaction de Belousov-Zhabotinsky aux ondes électriques du cœur&nbsp;; et une [vidéo accélérée de la réaction](https://sites.ac-nancy-metz.fr/physique/SiteAcademiqueOld/ancien_site/video/video2.htm) (académie de Nancy-Metz, en français).

Articles&nbsp;: A. Zhabotinsky, [« Belousov-Zhabotinsky reaction »](https://doi.org/10.4249/scholarpedia.1435), *Scholarpedia* 2(9), 1435 (2007), par l'un des deux noms attachés à la réaction&nbsp;; V. S. Zykov, [« Spiral wave initiation in excitable media »](https://pmc.ncbi.nlm.nih.gov/articles/PMC6232601), *Philosophical Transactions of the Royal Society A* 376, 20170379 (2018) (accès libre sur PubMed Central)&nbsp;; E. Meron, [« Pattern formation in excitable media »](https://doi.org/10.1016/0370-1573(92)90098-K), *Physics Reports* 218 (1), 1-66 (1992).

{{< script "js/dynsys.js" >}}
{{< script "js/tqc/commun.js" >}}
{{< script "js/morpho.js" >}}
{{< script "js/chaos/morphogenese.js" >}}
{{< script "js/chaos/morpho3d.js" "module" >}}
