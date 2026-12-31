+++
title = "L'horizon"
date = 2026-12-31T00:00:00+01:00
weight = 6
csscommun = ["maths.css", "dyn.css", "tqc.css", "relat.css", "relatge.css"]
+++

<nav class="tqc-nav" aria-label="Navigation entre les pages">
<a class="tqc-prec" href="../tests/">‹ Les trois tests</a>
<a class="tqc-som" href="../">Relativité générale</a>
<a class="tqc-suiv" href="../derriere-horizon/">Derrière l'horizon ›</a>
</nav>

# L'horizon

Dans la [solution de Schwarzschild](../tests/#montres-et-metres), quelque chose va mal à la distance $R\_S$. Les montres s'arrêtent, les mètres s'accumulent sans fin. Pendant quarante ans, les meilleurs physiciens ont cru que l'espace s'arrêtait là, ou que la formule était absurde. Ils se trompaient. À cet endroit, il n'y a rien. Mais **on n'en revient pas**.

Pour comprendre ce qu'est un horizon, inutile de commencer par un trou noir. Une fusée suffit.

<h2 id="un-horizon-dans-le-vide" class="rel-num">Un horizon dans l'espace vide</h2>

Alice est dans une fusée qui accélère sans arrêt, loin de tout. Elle lâche un caillou par le hublot. Le caillou porte une petite lampe qui clignote régulièrement.

<div class="dyn-fig">
<div class="fig-titre">Le caillou et la fusée</div>
<div class="ge-rindler"></div>
<p class="dyn-cap">Le temps monte. La lumière suit les diagonales. Regardez quels éclairs rattrapent la fusée.</p>
</div>

La fusée va de plus en plus vite, et s'approche de la vitesse de la lumière sans l'atteindre. Les premiers éclairs la rattrapent, avec de plus en plus de retard. Puis vient un éclair qui la poursuit **pour toujours**. Tous les suivants sont perdus.

La diagonale rouge est un **horizon**. Ce qui se passe derrière n'atteindra jamais Alice, tant qu'elle continue d'accélérer. Remarquez les trois ingrédients d'un trou noir&nbsp;:

- Alice voit le caillou ralentir, rougir et s'éteindre. Elle ne le voit jamais traverser.
- Le caillou, lui, **ne remarque rien**. Il traverse la diagonale à un instant ordinaire de sa montre.
- Pourtant l'espace-temps est parfaitement plat, partout. Il n'y a ni masse, ni trou, ni courbure.

<div class="encadre anecdote">
<div class="encadre-titre">Un horizon à une année-lumière</div>


Pour une fusée qui accélère à 1 g, l'horizon se trouve à la distance $c^2/g$ derrière elle, un peu moins d'une année-lumière. Sur [le cône d'Epstein](../../relatres/temps-propre/#la-pomme), c'est exactement la distance entre la pomme et la pointe. **La pointe du cône était donc un horizon**, et nous ne l'avions pas remarqué.


</div>

Un horizon n'est donc pas un objet. C'est une frontière entre ce qui peut me rejoindre et ce qui ne le peut pas. Il a besoin d'un observateur qui accélère, et près d'une masse, celui qui veut rester sur place doit justement [accélérer sans cesse](../equivalence/#le-sol-qui-monte).

<h2 id="la-riviere" class="rel-num">La rivière</h2>

Voici sans doute la meilleure image d'un trou noir. Allvar Gullstrand et Paul Painlevé en ont écrit la formule vers 1921.

L'espace est une rivière, et il coule vers le centre. Loin de l'astre, le courant est imperceptible. Plus près, il accélère. Sa vitesse est celle qu'aurait un caillou lâché de très loin&nbsp;:

<p>$$v(r)=\sqrt{\frac{2GM}{r}}=c\,\sqrt{\frac{R_S}{r}}$$</p>

Dans la rivière, personne ne dépasse la vitesse de la lumière **par rapport à l'eau**. Mais rien n'interdit au courant de l'atteindre.

<div class="dyn-fig">
<div class="fig-titre">Un éclair dans le courant</div>
<div class="ge-riviere"></div>
<p class="dyn-cap">L'éclair part du point ocre, dans toutes les directions. Placez ce point dehors, sur l'horizon, puis dedans.</p>
</div>

Loin du trou, l'éclair s'étale presque en rond. Plus près, il est emporté, mais une partie remonte le courant. À la distance $R\_S$, le courant va exactement à la vitesse de la lumière. L'éclair qui nage vers l'extérieur fait du **sur-place**. Plus bas, même lui recule.

Toute la scène devient simple. L'horizon n'est pas une paroi, c'est l'endroit où le courant égale la vitesse du meilleur nageur. Celui qui se laisse porter ne sent rien en le passant. Et rester immobile en dessous demanderait de nager plus vite que la lumière.

<details class="encadre calcul">
<summary class="encadre-titre">D'où sort cette rivière&nbsp;?</summary>


De la métrique de Schwarzschild, en changeant d'horloge. Au lieu de l'heure des montres lointaines, prenons celle des voyageurs qui tombent depuis l'infini sans vitesse. Avec leur temps $T$, on obtient

<p>$$c^2\mathrm d\tau^2=c^2\mathrm dT^2-\big(\mathrm dr+v(r)\,\mathrm dT\big)^2-r^2\,\mathrm d\Omega^2$$</p>

C'est la règle de la relativité restreinte, dans un fluide qui s'écoule à la vitesse $v$. L'espace, à $T$ fixé, est parfaitement plat. Et à la distance $R\_S$, plus rien n'explose&nbsp;: l'ennui venait des coordonnées, comme au pôle Nord où toutes les longitudes se rejoignent sans que la Terre y soit abîmée.


</details>

<h2 id="les-cones-basculent" class="rel-num">Les cônes basculent</h2>

Un physicien dessine la même chose avec des [cônes de lumière](../../relatres/geometrie/). Un cône contient tout l'avenir possible d'un voyageur, puisqu'il ne peut pas dépasser la lumière.

<div class="dyn-fig">
<div class="fig-titre">Le même cône, sur deux cartes</div>
<div class="ge-cones"></div>
<p class="dyn-cap">D'abord la carte de Schwarzschild, puis celle d'Eddington et Finkelstein. Les bords des cônes suivent les trajets de la lumière. Le trait en zigzag est le centre du trou.</p>
</div>

Sur la carte de gauche, les cônes se referment en approchant de l'horizon. On croirait que rien ne peut le franchir. C'est la carte qui est mauvaise&nbsp;: l'heure des montres lointaines n'y a plus de sens. Sur la carte de droite, réglée sur la lumière qui tombe, **les cônes penchent**, tranquillement, et l'horizon n'a rien de spécial.

Sauf ceci. À l'horizon, le bord extérieur du cône est vertical. En dessous, le cône tout entier regarde vers le centre. Diminuer $r$ n'est plus un déplacement que l'on pourrait refuser. **C'est ce qui vous arrive, comme demain vous arrive.** Dans le trou noir, le centre n'est pas un lieu. C'est un moment, et il est dans votre avenir.

<div class="bloc bloc-prop"><div class="bloc-titre">Trou noir</div>


Un trou noir est une région dont **aucun signal**, même lumineux, ne peut sortir. Son bord est l'horizon. Pour un trou noir qui ne tourne pas, son rayon est $R\_S=2GM/c^2$.


</div>

<h2 id="ce-que-voit-chacun" class="rel-num">Ce que voit chacun</h2>

**Bob reste loin.** Il voit Alice tomber de plus en plus lentement, rougir, pâlir, et se figer au bord de l'horizon. En un clin d'œil, elle devient trop rouge et trop faible pour être vue. Il ne la voit jamais passer.

**Alice tombe.** À sa montre, tout va vite. Elle traverse l'horizon sans rien remarquer si le trou noir est gros. La lumière des étoiles continue de lui parvenir. Elle peut voir Bob, mais plus lui répondre. Epstein a trouvé une image étonnante de ces [deux durées pour une même chute](../../relatres/temps-propre/#le-bord-du-temps).

Peut-elle au moins se débattre et retarder l'échéance&nbsp;? Entre l'horizon et le centre, la durée maximale à sa montre est fixée&nbsp;:

<div class="tableau-large">


| | masse (soleils) | rayon | temps restant, au mieux |
|---|---|---|---|
| Soleil comprimé | 1 | 3 km | 15 microsecondes |
| Sagittarius A*, centre de notre galaxie | 4,3 millions | 13 millions de km | 1 minute |
| M87* | 6,5 milliards | 19 milliards de km | 28 heures |


</div>

Un coup de moteur bref et bien dosé peut la rapprocher de ce maximum, mais jamais le dépasser. S'obstiner à fuir, en revanche, **raccourcit** ce qui lui reste. Le chemin le plus long à la montre est [celui qui ne braque pas](../courbure/#aller-tout-droit), et plus elle se débat, plus elle s'en écarte.

<div class="encadre pieges">
<div class="encadre-titre">Un trou noir n'aspire pas</div>


Vu de loin, il attire comme n'importe quelle étoile de même masse. Si le Soleil devenait un trou noir cette nuit, la Terre continuerait sur la même orbite. Il ferait seulement très froid.


</div>

Ce qui la tue, ce sont les [marées](../equivalence/#ce-que-la-chute-n-efface-pas). Près d'un petit trou noir, l'écart de gravité entre la tête et les pieds l'étire bien avant l'horizon. Près d'un très gros, elle passe l'horizon sans la moindre gêne, et le sort l'attend plus loin. Que trouve-t-elle [derrière](../derriere-horizon/)&nbsp;?

## À retenir

1. Un horizon sépare ce qui peut me rejoindre de ce qui ne le peut pas. Une simple fusée en a un.
2. Un trou noir est une rivière d'espace. **À l'horizon, le courant va à la vitesse de la lumière.**
3. À l'horizon il n'y a rien à voir ni à sentir. L'arrêt du temps est un défaut de la carte de Schwarzschild.
4. En dessous, tous les cônes de lumière pointent vers le centre. Le centre n'est pas un lieu, c'est l'avenir.
5. De loin, on ne voit jamais personne entrer. En tombant, on entre en un temps fini.

La version détaillée, avec les calculs, est dans [mes notes, partie 4 (PDF)](http://cordier-phychi.toile-libre.org/phy/Relativite_files/Partie%204.pdf).

<script src="/js/dynsys.js"></script>
<script src="/js/tqc/commun.js"></script>
<script src="/js/relat/outils.js"></script>
<script src="/js/relatge/outils.js"></script>
<script src="/js/relatge/trous-noirs.js"></script>
