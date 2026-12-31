+++
title = "Les trois tests"
date = 2026-12-31T00:00:00+01:00
weight = 5
csscommun = ["maths.css", "dyn.css", "tqc.css", "relat.css", "relatge.css"]
+++

<nav class="tqc-nav" aria-label="Navigation entre les pages">
<a class="tqc-prec" href="../einstein/">‹ Équation d'Einstein</a>
<a class="tqc-som" href="../">Relativité générale</a>
<a class="tqc-suiv" href="../trous-noirs/">L'horizon ›</a>
</nav>

# Les trois tests

Une théorie peut être magnifique et fausse. En 1915, Einstein propose trois rendez-vous pour juger la sienne&nbsp;: l'orbite de Mercure, la lumière des étoiles près du Soleil, et la fréquence de la lumière qui grimpe. Tous les trois se jouent autour d'une boule de matière, et il faut d'abord savoir ce que l'espace et le temps y deviennent.

<h2 id="montres-et-metres" class="rel-num">Des montres et des mètres autour d'une étoile</h2>

Fin 1915, Karl Schwarzschild est au front russe. Il lit l'article d'Einstein, et lui envoie quelques semaines plus tard la première solution exacte de son équation. Elle décrit le vide autour d'un astre rond, et ne dépend que d'une longueur, le **rayon de Schwarzschild**&nbsp;:

<p>$$R_S=\frac{2GM}{c^2}$$</p>

Pour le Soleil, 3 kilomètres. Pour la Terre, 9 millimètres. Tant que l'astre est bien plus gros que cela, les effets sont minuscules. Imaginons donc un astre extrêmement compact, et posons des montres autour.

<div class="dyn-fig">
<div class="fig-titre">Des montres et un ruban</div>
<div class="ge-regles"></div>
<p class="dyn-cap">Chaque montre est immobile, tenue par une fusée. Sous elles, des mètres tous identiques, mis bout à bout vers l'astre. La position, elle, est repérée par le tour de l'astre divisé par 2π.</p>
</div>

Deux choses arrivent en approchant. **Les montres ralentissent.** Et **il faut de plus en plus de mètres** pour avancer un peu. L'espace est plus profond qu'il n'en a l'air. Le même facteur gouverne les deux&nbsp;:

<div class="bloc bloc-theo"><div class="bloc-titre">Métrique de Schwarzschild</div>


<p>$$c^2\mathrm d\tau^2=\underbrace{\big(1-\tfrac{R_S}{r}\big)c^2\mathrm dt^2}_{\text{temps ralenti}}-\underbrace{\frac{\mathrm dr^2}{1-R_S/r}}_{\text{espace étiré}}-r^2\mathrm d\Omega^2$$</p>

$t$ est l'heure des montres très lointaines, et $2\pi r$ le tour que l'on mesurerait au ruban.


</div>

Epstein sépare ces deux effets en deux surfaces&nbsp;: [le temps qui s'évase](../../relatres/temps-propre/#un-puits-à-travers-la-terre) et [le chapeau du Soleil](../../relatres/temps-propre/#lespace-aussi-se-courbe). La formule les réunit. Elle dit aussi que quelque chose d'étrange se produit en $r=R\_S$, et ce sera l'affaire de la [page suivante](../trous-noirs/).

<h2 id="l-ellipse-qui-tourne" class="rel-num">Mercure&nbsp;: l'ellipse qui tourne</h2>

Une planète tourne autour du Soleil. Oublions qu'elle tourne, et ne regardons que sa **distance**. Elle s'approche, s'éloigne, s'approche. C'est une bille qui va et vient dans un creux.

Ce creux vient de deux influences contraires. L'attraction tire vers le centre. L'élan de rotation repousse, comme sur un manège. Chez Newton, l'élan gagne toujours quand on s'approche&nbsp;: il y a un **mur** du côté du centre, et l'on ne peut pas tomber sur un point.

<div class="dyn-fig">
<div class="fig-titre">Un creux, un mur, et un sommet</div>
<div class="ge-orbites"></div>
<p class="dyn-cap">À gauche, la bille va et vient dans la courbe d'énergie. À droite, l'orbite qui correspond. Réduisez l'élan de rotation, et comparez Newton et Einstein.</p>
</div>

Einstein ajoute un petit terme, qui ne compte que tout près de l'astre&nbsp;:

<p>$$V(r)=-\frac{GM}{r}+\frac{L^2}{2r^2}-\underbrace{\frac{GM\,L^2}{c^2\,r^3}}_{\text{nouveau}}$$</p>

L'élan de rotation est une forme d'énergie, et l'énergie pèse. Ce terme change deux choses. D'abord, le mur devient une **colline**&nbsp;: avec trop peu d'élan, on passe par-dessus et l'on tombe. Ensuite, la forme du creux est légèrement modifiée. La bille met un peu plus de temps à faire l'aller-retour que la planète à faire un tour. L'orbite ne se referme donc plus, et l'ellipse tourne.

Pour Mercure, l'avance vaut 0,10 seconde d'arc par tour, soit **43 secondes d'arc par siècle**. C'est exactement ce que les astronomes cherchaient à expliquer depuis Le Verrier, en 1859. Einstein raconta que cette nuit-là, il en eut des palpitations.

<details class="encadre calcul">
<summary class="encadre-titre">Le calcul de l'avance</summary>


L'aller-retour de la bille dans son creux et le tour de la planète ont des pulsations voisines. Pour une orbite presque circulaire, la première se lit sur la dérivée seconde de $V$ au fond du creux, la seconde vaut $L/r^2$. On trouve

<p>$$\frac{\omega_r}{\omega_\varphi}=\sqrt{1-\frac{6GM}{c^2r}}\approx1-\frac{3GM}{c^2r}$$</p>

À chaque aller-retour, la planète tourne donc d'un peu plus qu'un tour. L'excès, pour une ellipse de demi-grand axe $a$ et d'excentricité $e$, est

<p>$$\delta=\frac{6\pi GM}{a(1-e^2)\,c^2}$$</p>

Avec $a=5{,}79\times10^{10}$ m et $e=0{,}206$, on obtient $5{,}0\times10^{-7}$ radian, soit 0,104 seconde d'arc. Mercure fait 415 tours par siècle&nbsp;: 43 secondes d'arc. La même formule montre que les orbites cessent d'être stables en dessous de $r=6GM/c^2=3R\_S$.


</details>

En 2020, l'instrument GRAVITY a vu la même rosace autour du trou noir de notre galaxie. L'étoile S2 frôle ce trou noir tous les seize ans, et son orbite tourne de 12 minutes d'arc à chaque passage. En image de papier, c'est [l'ellipse qui ne se referme pas](../../relatres/temps-propre/#lellipse-qui-ne-se-referme-pas).

<h2 id="la-lumiere-devie-deux-fois-plus" class="rel-num">La lumière dévie deux fois plus</h2>

Le [principe d'équivalence](../equivalence/#la-lumiere-tombe) suffit à dire que la lumière tombe. En 1911, Einstein en tire une déviation de 0,87 seconde d'arc pour une étoile vue au ras du Soleil. C'est aussi ce que donne la mécanique de Newton, si l'on traite la lumière comme une balle très rapide.

Mais il n'avait compté que le temps. En 1915, il comprend que l'espace aussi est courbe, et que cela compte autant. Le résultat **double**&nbsp;: 1,75 seconde d'arc. C'est l'épaisseur d'une pièce d'un euro vue à près de 300 mètres.

<div class="dyn-fig">
<div class="fig-titre">L'étoile déplacée</div>
<div class="ge-eclipse"></div>
<p class="dyn-cap">L'angle est énormément exagéré. Nous croyons que la lumière est venue tout droit&nbsp;: nous voyons donc l'étoile plus loin du Soleil qu'elle n'est.</p>
</div>

Une étoile à côté du Soleil, on ne la voit pas, sauf pendant une éclipse totale. Le 29 mai 1919, deux équipes britanniques photographient les étoiles autour du Soleil caché, Arthur Eddington à l'île de Príncipe, Andrew Crommelin à Sobral, au Brésil. Leurs plaques penchent nettement vers 1,75. Einstein devient célèbre en une journée. Les mesures étaient délicates, et elles ont été refaites bien des fois. Avec les ondes radio, l'accord atteint aujourd'hui un dix-millième.

<div class="encadre pieges">
<div class="encadre-titre">La lumière a-t-elle une masse, alors&nbsp;?</div>


Non. La masse du corps qui tombe n'intervient nulle part. La lumière va droit devant elle, dans un espace-temps qui ne l'est pas.


</div>

<h2 id="un-anneau-dans-le-ciel" class="rel-num">Un anneau dans le ciel</h2>

Si une masse plie la lumière, une galaxie entière peut servir de **loupe**. Derrière elle, une autre galaxie nous envoie sa lumière par plusieurs chemins à la fois.

<div class="dyn-fig">
<div class="fig-titre">Une galaxie derrière une autre</div>
<div class="ge-anneau"></div>
<p class="dyn-cap">Déplacez la galaxie bleue à la souris. Alignez-la parfaitement avec la jaune.</p>
</div>

Quand l'alignement est parfait, il n'y a aucune raison que la lumière passe à gauche plutôt qu'à droite. Elle passe **partout**, et l'on voit un anneau. Einstein avait fait le calcul en 1936 pour deux étoiles, en ajoutant qu'on n'aurait sans doute jamais la chance de l'observer. On connaît aujourd'hui des centaines d'arcs et d'anneaux. La taille de l'anneau donne la masse de la loupe, **y compris celle qu'on ne voit pas**. C'est l'un des meilleurs moyens de peser la matière noire.

<h2 id="la-lumiere-qui-grimpe" class="rel-num">La lumière qui grimpe</h2>

Troisième test. Si le temps passe [moins vite en bas](../equivalence/#le-temps-aussi), une lumière émise en bas arrive en haut avec une fréquence trop basse. Elle a rougi en grimpant. Dans l'autre sens, elle bleuit.

En 1960, Robert Pound et Glen Rebka le mesurent **dans une tour de l'université Harvard**, haute de 22,5 mètres. L'effet attendu vaut 2,5 millionièmes de milliardième. Il leur faut une horloge fabuleuse. Ils prennent des noyaux de fer 57, qui n'absorbent un rayon gamma que si sa fréquence est exactement la bonne.

En bas, le fer n'absorbe donc plus les rayons venus d'en haut&nbsp;: ils sont un peu trop bleus. L'astuce consiste à **compenser par du mouvement**. On fait reculer la source très lentement, et l'effet Doppler rougit les rayons juste ce qu'il faut.

<div class="dyn-fig">
<div class="fig-titre">Chercher l'équilibre</div>
<div class="ge-pound"></div>
<p class="dyn-cap">La source vibre sur un haut-parleur. On compte les rayons qui traversent le fer aux deux moments où elle va le plus vite. Réglez la vitesse ajoutée pour que les deux comptages soient égaux.</p>
</div>

La vitesse trouvée est de 0,74 millionième de mètre par seconde, à peu près celle d'un ongle qui pousserait de six centimètres par jour. L'accord avec Einstein était de 10 %, puis de 1 % quelques années plus tard. En 1976, une horloge atomique envoyée à 10 000 km d'altitude par une fusée l'a porté à un dix-millième.

<h2 id="trois-horloges" class="rel-num">Trois horloges autour du monde</h2>

En octobre 1971, Joseph Hafele et Richard Keating achètent des billets d'avion pour quatre horloges atomiques. Un tour du monde vers l'est, un tour du monde vers l'ouest, et une comparaison avec les horloges restées à Washington.

Deux effets s'opposent. En altitude, le temps passe **plus vite**. En mouvement, il passe **moins vite**. Mais en mouvement par rapport à quoi&nbsp;? Pas au sol, qui tourne. Vu des étoiles, l'avion qui va vers l'est ajoute sa vitesse à celle de la Terre. Celui qui va vers l'ouest la retranche&nbsp;: il vole moins vite que les gens restés au sol&nbsp;!

<div class="dyn-fig">
<div class="fig-titre">Vers l'est, vers l'ouest</div>
<div class="ge-avions"></div>
<p class="dyn-cap">Les deux avions font le tour de la Terre pendant qu'elle tourne. Les barres donnent leur retard ou leur avance, selon le calcul.</p>
</div>

<div class="tableau-large">


| en nanosecondes | vers l'est | vers l'ouest |
|---|---|---|
| altitude | +144 ± 14 | +179 ± 18 |
| vitesse | −184 ± 18 | +96 ± 10 |
| **total prévu** | **−40 ± 23** | **+275 ± 21** |
| **total mesuré** | **−59 ± 10** | **+273 ± 7** |


</div>

<div class="bloc bloc-ex"><div class="bloc-titre">Dans votre poche</div>


Les satellites GPS tournent à 20 000 km d'altitude. La gravité plus faible fait avancer leurs horloges de 45,7 microsecondes par jour, leur vitesse les retarde de 7,2. Il reste **38 microsecondes par jour**. C'est peu, mais la lumière parcourt 11 km pendant ce temps. Leurs horloges sont donc réglées exprès un peu trop lentes avant le lancement&nbsp;: 10,22999999543 MHz au lieu de 10,23. Sur le premier satellite équipé, en 1977, les ingénieurs avaient prévu un interrupteur, au cas où Einstein se serait trompé. Vingt jours plus tard, ils ont activé la correction.


</div>

## À retenir

1. Autour d'une masse, les montres ralentissent **et** l'espace s'allonge, du même facteur.
2. Près de l'astre, le mur de Newton devient une colline. Les ellipses tournent, et l'on peut tomber.
3. La lumière est déviée deux fois plus que chez Newton, moitié par le temps, moitié par l'espace.
4. Une galaxie peut servir de loupe, et la taille de l'anneau donne sa masse.
5. La lumière rougit en montant. On l'a mesuré dans une tour, en avion, et chaque GPS le vérifie.

La version détaillée, avec les calculs, est dans [mes notes sur les trois tests (PDF)](http://cordier-phychi.toile-libre.org/phy/Accueil_files/3tests.pdf).

<script src="/js/dynsys.js"></script>
<script src="/js/tqc/commun.js"></script>
<script src="/js/relat/outils.js"></script>
<script src="/js/relatge/outils.js"></script>
<script src="/js/relatge/tests.js"></script>
