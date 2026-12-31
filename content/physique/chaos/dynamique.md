+++
title = "Systèmes dynamiques"
date = 2026-12-03T10:00:00+01:00
weight = 1
csscommun = ["maths.css", "dyn.css", "tqc.css", "chaos.css"]
+++

<style>
@media (max-width: 480px)
{
    #body-inner .anchor { display: none; }
}
</style>

# Systèmes dynamiques

Comprendre un système qui évolue, c'est rarement en écrire la solution. C'est le plus souvent le **dessiner**&nbsp;: tracer la carte de tous ses comportements possibles, et y reconnaître quelques formes. Un creux où tout s'arrête, une boucle où tout recommence, un col où tout se décide.

## Un état, c'est un point

Une masse accrochée à un ressort oscille en étant freinée par un frottement. Pour prévoir la suite, savoir où elle est ne suffit pas&nbsp;: au même endroit, elle peut être immobile ou lancée à toute vitesse. Il faut deux nombres, la position $x$ et la vitesse $v$. Avec eux, tout l'avenir est fixé.

Ces deux nombres forment l'**état** du système. On peut donc le dessiner comme un point dans un plan, l'**espace des phases**. Quand la masse bouge, le point se promène.

<div class="dyn-fig">
<div class="fig-titre">Du mouvement au portrait</div>
<div class="dyn-trace"></div>
<p class="dyn-cap">Un mouvement est une courbe de l'espace des phases. Cliquez dans le plan de droite pour choisir un autre état de départ. Le curseur règle le frottement <i>γ</i>&nbsp;: sans frottement, la courbe se referme&nbsp;; avec un frottement faible, elle s'enroule vers l'origine&nbsp;; avec un frottement fort, elle y arrive sans tourner.</p>
</div>

Trois mouvements, trois formes&nbsp;: une boucle quand rien ne freine, une spirale quand le frottement est faible, un retour direct quand il est fort. On reconnaît le mouvement d'un coup d'œil, sans rien calculer.

<div class="bloc bloc-def">
<div class="bloc-titre">Système dynamique</div>

Un **système dynamique** est la donnée d'un espace des phases, l'ensemble des états possibles, et d'une loi qui donne en chaque état $X$ la vitesse à laquelle il change&nbsp;:

$$\dot X = F(X).$$

</div>

Une conséquence servira partout&nbsp;: **deux trajectoires ne se croisent jamais.** À un croisement, un même état aurait deux avenirs.

<details class="encadre calcul">
<summary class="encadre-titre">Du ressort au système d'équations</summary>

Avec une unité de temps choisie pour que la pulsation propre vaille $1$, l'équation du mouvement s'écrit $\ddot x + \gamma\dot x + x = 0$, où $\gamma$ mesure le frottement. En prenant la vitesse comme seconde inconnue, elle devient
$$\dot x = v,\qquad \dot v = -x - \gamma v.$$

Quand $F$ est de classe $\mathcal C^1$, le théorème de Cauchy-Lipschitz assure qu'il passe par chaque état une unique trajectoire. L'application $\varphi\_t$ qui envoie un état sur celui atteint au bout du temps $t$ est le **flot** du système.

Ici, $F$ ne dépend pas du temps. Un système soumis à une action qui en dépend, comme un oscillateur que l'on secoue, se ramène à ce cas en ajoutant la phase de l'action aux coordonnées de l'état.

</details>

## Le champ de vecteurs, ou la loi du mouvement dessinée

La loi attache une petite flèche à chaque état&nbsp;: elle dit où aller ensuite. Dessiner toutes les flèches, c'est dessiner la loi. **Résoudre l'équation, c'est suivre les flèches.**

Voici celles d'un pendule, repéré par son angle $\theta$ et sa vitesse de rotation $\omega$.

<div class="dyn-fig">
<div class="fig-titre">Le pendule amorti</div>
<div class="dyn-portrait" data-sys="pendule" data-simple></div>
<p class="dyn-cap">Cliquez pour lâcher une bille dans le champ de vecteurs. Abscisse&nbsp;: l'angle <i>θ</i> du pendule&nbsp;; ordonnée&nbsp;: sa vitesse angulaire <i>ω</i>. Le plan est périodique de période 2π en <i>θ</i>. Le curseur règle le frottement. ● puits &nbsp; ◆ col</p>
</div>

Là où la flèche est nulle, rien ne bouge&nbsp;: c'est un **équilibre**. Le pendule en a deux sortes. En bas, il est tranquille. Tout en haut, la tête à l'envers, il pourrait tenir, mais le moindre souffle le fait tomber.

### Le relief caché sous le dessin

D'où viennent ces spirales et ces carrefours&nbsp;? D'un paysage. Donnons à chaque état une altitude&nbsp;: l'énergie du pendule.

<div class="dyn-fig">
<div class="fig-titre">Le paysage du pendule</div>
<div class="dy-relief"></div>
<p class="dyn-cap">La bille représente l'état du pendule, dessiné en haut à droite. Les lignes joignent les points de même altitude&nbsp;; en magenta, celle qui passe par les cols.</p>
</div>

Sans frottement, la bille garde son altitude&nbsp;: elle suit une ligne de niveau. Avec du frottement, elle descend peu à peu, et finit au fond d'un creux.

- Le creux est un **puits**&nbsp;: tous les états voisins y descendent.
- Le passage entre deux creux est un **col**. On y monte par deux côtés, on en redescend par les deux autres. C'est le pendule la tête en bas.
- L'inverse d'un puits, dont tous les voisins s'éloignent, est une **source**.

<details class="encadre calcul">
<summary class="encadre-titre">Les équations du pendule</summary>

Avec une unité de temps choisie pour que la pulsation des petites oscillations vaille $1$,
$$\dot\theta = \omega,\qquad \dot\omega = -\sin\theta - \gamma\\,\omega.$$

L'énergie $E = \tfrac12\omega^2 - \cos\theta$ varie alors selon ${\dot E = -\gamma\\,\omega^2}$. Elle est constante sans frottement (voir [Un mouvement, c'est un écoulement](../../meca/hamilton/#un-mouvement-cest-un-écoulement)), et ne peut que diminuer sinon.

</details>

## Près d'un équilibre&nbsp;: le zoo linéaire

Regardons un équilibre à la loupe. Vue d'assez près, une courbe ressemble à une droite&nbsp;; de même, vue d'assez près, une loi compliquée ressemble à une loi toute simple, où la vitesse est proportionnelle à l'écart. En dimension $2$, cette loi simple ne sait dessiner que quelques figures.

<div class="dyn-gal">
<figure><div class="dyn-portrait" data-sys="lineaire" data-mini data-tau="-3" data-det="2"></div><figcaption><b>nœud stable</b><br>valeurs propres réelles négatives</figcaption></figure>
<figure><div class="dyn-portrait" data-sys="lineaire" data-mini data-tau="3" data-det="2"></div><figcaption><b>nœud instable</b><br>valeurs propres réelles positives</figcaption></figure>
<figure><div class="dyn-portrait" data-sys="lineaire" data-mini data-tau="-1" data-det="2.5"></div><figcaption><b>foyer stable</b><br>complexes, partie réelle négative</figcaption></figure>
<figure><div class="dyn-portrait" data-sys="lineaire" data-mini data-tau="1" data-det="2.5"></div><figcaption><b>foyer instable</b><br>complexes, partie réelle positive</figcaption></figure>
<figure><div class="dyn-portrait" data-sys="lineaire" data-mini data-tau="0" data-det="-1.5"></div><figcaption><b>col</b><br>réelles de signes opposés</figcaption></figure>
<figure><div class="dyn-portrait" data-sys="lineaire" data-mini data-tau="0" data-det="2"></div><figcaption><b>centre</b><br>imaginaires pures</figcaption></figure>
</div>

Deux questions suffisent pour s'y retrouver. L'écart grandit-il ou diminue-t-il&nbsp;? Tourne-t-il en chemin&nbsp;? La figure suivante range toutes les réponses sur une carte&nbsp;: déplacez le point, le portrait suit.

<div class="dyn-fig">
<div class="fig-titre">Le plan trace-déterminant</div>
<div class="dyn-td"></div>
<p class="dyn-cap">La parabole Δ = τ²/4 sépare les nœuds (en dessous) des foyers (au-dessus). Le demi-axe vertical τ = 0 avec Δ > 0 porte les centres. Sous l'axe horizontal Δ = 0, ce sont des cols.</p>
</div>

<details class="encadre calcul">
<summary class="encadre-titre">Pourquoi ces figures et pas d'autres</summary>

Près d'un équilibre $X^\*$, la formule de Taylor donne, pour un petit écart $\xi$,
$$F(X^\* + \xi) = A\\,\xi + o(\xi),$$
où $A$ est la **matrice jacobienne** de $F$ en $X^\*$, celle des dérivées $\partial F\_i/\partial x\_j$. L'écart suit donc à peu près $\dot\xi = A\xi$.

Si $V$ est un vecteur propre de $A$, de valeur propre $\lambda$, alors $\mathrm e^{\lambda t}\\,V$ est solution&nbsp;: l'écart garde sa direction, diminue si $\lambda < 0$ et grandit si $\lambda > 0$. Si les valeurs propres sont complexes, $a \pm \mathrm i\\,b$, l'écart tourne à la pulsation $b$ et son amplitude est multipliée par $\mathrm e^{at}$.

En dimension $2$, les valeurs propres sont les racines de $\lambda^2 - \tau\lambda + \Delta$, où $\tau$ est la trace de $A$ et $\Delta$ son déterminant&nbsp;:

- si $\Delta < 0$, elles sont réelles et de signes opposés&nbsp;: c'est un col&nbsp;;
- si $\Delta > 0$, c'est un puits quand $\tau < 0$, une source quand $\tau > 0$&nbsp;;
- le signe de $\tau^2 - 4\Delta$ dit si les trajectoires arrivent droit (nœud) ou en tournant (foyer).

Pour le pendule, $\tau = -\gamma$ et $\Delta = \cos\theta$ à l'équilibre. En bas, $\Delta = 1$&nbsp;: un puits, en spirale si $\gamma < 2$. En haut, $\Delta = -1$&nbsp;: un col.

</details>

A-t-on le droit de négliger le reste&nbsp;? Oui, sauf quand l'écart ne grandit ni ne diminue.

<div class="bloc bloc-theo">
<div class="bloc-titre">Théorème de Hartman-Grobman</div>

Si aucune valeur propre de $A = \mathrm{D}F(X^\*)$ n'a une partie réelle nulle (l'équilibre est dit **hyperbolique**), le portrait de phase de $\dot X = F(X)$ au voisinage de $X^\*$ se déduit de celui du linéarisé $\dot\xi = A\xi$ par un homéomorphisme (une déformation continue et réversible) qui envoie trajectoires sur trajectoires.

</div>

Le centre est justement le cas interdit&nbsp;: à la frontière entre la spirale qui rentre et celle qui sort, un rien fait pencher la balance.

## Séparatrices et bassins d'attraction

Quand il pleut sur une montagne, chaque goutte rejoint une vallée. De même, tous les états qui finissent dans un même puits forment son **bassin d'attraction**. Un pendule lancé depuis un point d'une couleur s'arrêtera dans le creux de cette couleur, après plus ou moins de tours.

<div class="dyn-fig">
<div class="fig-titre">Bassins d'attraction du pendule</div>
<div class="dyn-portrait" data-sys="pendule" data-bassins data-sep></div>
<p class="dyn-cap">Chaque couleur est le bassin d'un puits. En pointillés bleus&nbsp;: les courbes stables des cols (trajectoires qui y arrivent)&nbsp;; en trait plein magenta&nbsp;: leurs courbes instables (trajectoires qui en partent). Diminuez le frottement&nbsp;: les bassins s'enroulent de plus en plus finement.</p>
</div>

Les lignes de partage des eaux s'appellent les **séparatrices**. Elles mènent aux cols&nbsp;: un état posé exactement dessus n'arrive dans aucun creux. De part et d'autre, deux états aussi proches que l'on veut ont des destins différents.

Quand le frottement est faible, les bassins deviennent de fines bandes enroulées. Prévoir où le pendule s'arrêtera exige alors de connaître son départ très précisément. C'est un avant-goût du chaos.

## Le cycle limite et la section de Poincaré

Un cœur, une horloge, une corde de violon frottée par l'archet&nbsp;: certains systèmes ne s'arrêtent jamais. Ils ont aussi leur rythme à eux, qui ne dépend pas de la façon dont on les a lancés.

La recette est simple&nbsp;: **pousser quand le mouvement est petit, freiner quand il est grand.** Entre les deux, une boucle attire tout le monde, de l'intérieur comme de l'extérieur. C'est le **cycle limite**.

Pour l'étudier, inutile de suivre toute la courbe. On regarde la trajectoire une fois par tour, comme sous un flash, quand elle traverse une ligne fixée&nbsp;: la **section de Poincaré**. Le mouvement devient une suite de nombres.

<div class="dyn-fig">
<div class="fig-titre">Un cycle limite et son application de premier retour</div>
<div class="dyn-poincare"></div>
<p class="dyn-cap">À gauche, une trajectoire s'enroule vers le cycle (en vert), la section de Poincaré est le segment orange. À droite, l'application <i>P</i>&nbsp;: la trajectoire de gauche y devient un escalier («&nbsp;toile d'araignée&nbsp;») qui converge vers le point fixe. Cliquez à gauche pour changer de départ&nbsp;; faites varier <i>μ</i>.</p>
</div>

La boucle est devenue un simple point fixe. Si la courbe de droite y est peu inclinée, l'écart fond à chaque tour, et la boucle est stable. **Une dimension a disparu, et avec elle presque toute la difficulté.**

<div class="bloc bloc-def">
<div class="bloc-titre">Application de premier retour</div>

Soit $\Sigma$ une section transverse au flot. L'**application de premier retour** $P$ associe à un point de $\Sigma$ le point où la trajectoire qui en part recoupe $\Sigma$ pour la première fois. Les cycles correspondent aux points fixes de $P$. Près d'un point fixe $x^\*$, $P(x) \approx x^\* + P'(x^\*)\\,(x - x^\*)$&nbsp;: l'écart au point fixe est multiplié par $P'(x^\*)$ à chaque tour. Le cycle est donc attractif si $|P'(x^\*)| < 1$ et répulsif si $|P'(x^\*)| > 1$.

</div>

<details class="encadre calcul">
<summary class="encadre-titre">L'oscillateur de van der Pol</summary>

La figure montre l'équation que Balthasar van der Pol propose dans les années 1920 pour un circuit électrique&nbsp;:
$$\ddot x - \mu\\,(1 - x^2)\\,\dot x + x = 0,\qquad \mu > 0.$$

Tout se passe comme si le frottement valait $-\mu\\,(1 - x^2)$. Il est négatif quand $|x| < 1$ (le mouvement est amplifié), positif quand $|x| > 1$ (il est freiné).

Pourquoi une courbe fermée&nbsp;? Les trajectoires restent bornées, le seul équilibre les repousse, et dans le plan elles ne peuvent pas se croiser. Il ne leur reste qu'à s'enrouler vers une boucle.

</details>

## Quand un paramètre bouge&nbsp;: les bifurcations

Appuyez doucement sur une règle tenue debout&nbsp;: rien ne se passe. Appuyez un peu plus&nbsp;: d'un coup, elle plie, à gauche ou à droite. Un réglage a changé à peine, et le comportement a changé de nature. C'est une **bifurcation**.

Le plus simple est de l'observer sur une seule grandeur $x$. À gauche, la vitesse de $x$ dit s'il monte ou s'il descend. À droite, tous les équilibres sont tracés selon le réglage $r$&nbsp;: en bleu les stables, en magenta les instables.

<div class="dyn-fig">
<div class="fig-titre">Quatre bifurcations en dimension 1</div>
<div class="dyn-bif"></div>
<p class="dyn-cap">Choisissez une bifurcation, puis déplacez <i>r</i> ou balayez-le. La particule grise suit le flot&nbsp;: dans la bifurcation sous-critique, elle saute d'une branche à l'autre et ne revient pas au même endroit quand on repart en sens inverse (hystérésis).</p>
</div>

<ul>
<li><b>Nœud-col</b> ($\dot x = r - x^2$)&nbsp;: pour $r < 0$, il n'y a pas d'équilibre&nbsp;; en $r = 0$, deux équilibres naissent ensemble, puis s'écartent en $\pm\sqrt r$, l'un stable et l'autre instable. Parcourue dans l'autre sens, la bifurcation les fait se rencontrer et s'annihiler&nbsp;: le système n'a plus d'équilibre et s'échappe.</li>
<li><b>Transcritique</b> ($\dot x = rx - x^2$)&nbsp;: les deux équilibres $0$ et $r$ se croisent en $r = 0$ et échangent leur stabilité.</li>
<li><b>Fourche supercritique</b> ($\dot x = rx - x^3$)&nbsp;: l'équation ne change pas quand on remplace $x$ par $-x$. Pour $r < 0$, le seul équilibre, $0$, est stable. Pour $r > 0$, il devient instable et deux équilibres stables $\pm\sqrt r$ apparaissent. Le système doit choisir l'un d'eux alors que l'équation ne privilégie aucun côté&nbsp;: c'est une <b>brisure de symétrie</b>.</li>
<li><b>Fourche sous-critique</b> ($\dot x = rx + x^3 - x^5$)&nbsp;: l'équilibre central devient instable en absorbant deux équilibres instables, et l'état saute vers une branche éloignée. Les valeurs de $r$ où il saute à l'aller et au retour sont différentes&nbsp;: c'est l'hystérésis.</li>
</ul>

La règle qui plie est une fourche. Celle qui saute sans prévenir, et ne revient pas par le même chemin, est la plus redoutée des ingénieurs.

Avec deux grandeurs, une autre possibilité apparaît&nbsp;: l'équilibre se met à osciller. C'est la **bifurcation de Hopf**, qui fait naître une boucle à partir d'un point.

<div class="dyn-fig">
<div class="fig-titre">Bifurcation de Hopf&nbsp;: naissance d'un cycle</div>
<div class="dyn-portrait" data-sys="hopf"></div>
<p class="dyn-cap">Faites passer <i>μ</i> de valeurs négatives à des valeurs positives. L'équilibre est d'abord un puits (foyer stable). Quand <i>μ</i> devient positif, il devient une source, et une orbite fermée stable de rayon √<i>μ</i> apparaît autour de lui.</p>
</div>

<details class="encadre calcul">
<summary class="encadre-titre">Le calcul des bifurcations</summary>

En dimension $1$, avec $\dot x = f(x, r)$, un équilibre $x^\*$ est stable si $\partial\_x f(x^\*, r) < 0$, car le mouvement ramène vers lui des deux côtés. Il change de nature quand cette dérivée passe par zéro.

La bifurcation de Hopf de la figure est celle du système
$$\dot x = \mu x - y - x\\,(x^2 + y^2),\qquad \dot y = x + \mu y - y\\,(x^2 + y^2).$$
À l'origine, les valeurs propres sont $\mu \pm \mathrm i$&nbsp;: leur partie réelle change de signe en $\mu = 0$. En coordonnées polaires, $\dot r = \mu r - r^3$ et $\dot\theta = 1$. Pour $\mu > 0$, $r$ tend donc vers $\sqrt\mu$. L'oscillateur de van der Pol perd lui aussi sa stabilité en $\mu = 0$, où ses valeurs propres sont $\pm\mathrm i$.

</details>

## Et le chaos&nbsp;?

Sur une feuille, les trajectoires ne se croisent pas. Une courbe enfermée n'a donc guère le choix&nbsp;: elle s'arrête, ou elle tourne en rond.

<div class="bloc bloc-theo">
<div class="bloc-titre">Théorème de Poincaré-Bendixson</div>

Une trajectoire bornée d'un flot du plan tend vers un équilibre, vers un cycle, ou vers une courbe fermée formée d'équilibres et de trajectoires qui les relient.

</div>

Avec une troisième dimension, on peut passer par-dessus. Le mouvement gagne alors deux nouvelles façons de ne jamais se répéter.

<div class="dyn-fig">
<div class="fig-titre">Les quatre sortes d'attracteurs</div>
<div class="dy-quatre"></div>
<p class="dyn-cap">Un attracteur est une forme vers laquelle le mouvement se rabat. Choisissez-en une, et comparez avec la courbe du dessous.</p>
</div>

Le tore mélange deux rythmes sans rapport simple, comme deux métronomes mal accordés. C'est irrégulier, mais prévisible. L'attracteur étrange, lui, est le visage du **chaos**.

Deux pages racontent la suite&nbsp;:

- [La route vers le chaos](../route/)&nbsp;: comment une boucle se dédouble, encore et encore, jusqu'à ne plus se refermer&nbsp;;
- [Attracteurs étranges](../attracteurs/)&nbsp;: à quoi ressemble le chaos, et pourquoi il suffit d'étirer et de replier.

## Pour aller plus loin

### Mesurer le chaos 

L'exposant de Lyapunov et la dimension fractale d'un attracteur se calculent à partir d'une série temporelle, et permettent de reconnaître le chaos dans des données expérimentales.

Articles&nbsp;: A. Wolf, J. B. Swift, H. L. Swinney et J. A. Vastano, [« Determining Lyapunov exponents from a time series »](https://doi.org/10.1016/0167-2789(85)90011-9), *Physica D* 16 (3), 285-317 (1985), l'article de référence sur le calcul de l'exposant de Lyapunov à partir de données&nbsp;; É. Ghys, [« L'attracteur de Lorenz, paradigme du chaos »](https://seminaire-poincare.pages.math.cnrs.fr/ghys.pdf), *Séminaire Poincaré* XIV, 1-52 (2010), en français (accès libre).

### Le chaos hamiltonien

Sans dissipation, le chaos existe aussi, mais sous une autre forme, sans attracteur&nbsp;: tores brisés, résonances, théorème KAM.

Pour en savoir plus&nbsp;: un [article de Quanta Magazine (2023)](https://www.quantamagazine.org/new-math-shows-when-solar-systems-become-unstable-20230516/) sur l'instabilité à long terme des systèmes planétaires, qui met en scène les idées d'Arnold et de la théorie KAM (en anglais).

Articles&nbsp;: M. Hénon et C. Heiles, [« The applicability of the third integral of motion: some numerical experiments »](https://ui.adsabs.harvard.edu/abs/1964AJ.....69...73H/abstract), *The Astronomical Journal* 69, 73-79 (1964), l'étude numérique où l'on voit apparaître à la fois des orbites régulières et des orbites chaotiques&nbsp;; J. Laskar, [« Is the Solar System stable? »](https://arxiv.org/abs/1209.5996), *Progress in Mathematical Physics* 66, 239-270 (2013), texte d'une conférence au Séminaire Poincaré, une synthèse de trois siècles de travaux sur la stabilité du système solaire (accès libre sur arXiv).

### Au-delà des équations différentielles ordinaires 

Retards, réseaux de systèmes couplés, équations aux dérivées partielles (turbulence)&nbsp;: les mêmes images (bifurcations, cycles, attracteurs) s'y retrouvent.

Pour en savoir plus&nbsp;: la conférence TED de Steven Strogatz, [*The science of sync*](https://www.ted.com/talks/steven_strogatz_on_sync) (vidéo sous-titrée, sur les systèmes couplés qui se synchronisent)&nbsp;; sur la turbulence, l'article de Quanta Magazine [*The Trouble With Turbulence*](https://www.quantamagazine.org/the-trouble-with-turbulence-20190128/) et la vidéo [*What Is Turbulence?*](https://www.quantamagazine.org/videos/what-is-turbulence/) (en anglais).

Articles&nbsp;: A. Arenas, A. Díaz-Guilera, J. Kurths, Y. Moreno et C. Zhou, [« Synchronization in complex networks »](https://arxiv.org/abs/0805.2976), *Physics Reports* 469, 93-153 (2008) (accès libre sur arXiv)&nbsp;; H.-O. Walther, [« The impact on mathematics of the paper “Oscillation and Chaos in Physiological Control Systems” by Mackey and Glass in *Science*, 1977 »](https://arxiv.org/abs/2001.09010), arXiv (2020), sur les équations à retard et le chaos en physiologie (accès libre)&nbsp;; D. Ruelle et F. Takens, [« On the nature of turbulence »](https://www.numdam.org/item/RCP25_1971__12__A2_0/) (1971), exposé des Rencontres physiciens-mathématiciens de Strasbourg, tome 12, numérisé sur Numdam (accès libre, scan), qui fait de la turbulence une succession de bifurcations menant à un attracteur étrange.

## Sources

> Abraham, R. H. et Shaw, C. D. *Dynamics: The Geometry of Behavior*, parties 1 à 4, Aerial Press (1982-1988), réédité par Addison-Wesley (1992). Quatre volumes où chaque notion est introduite par un dessin avant de l'être par une équation.<br>
 Strogatz, S. H. *Nonlinear Dynamics and Chaos*, 2<sup>e</sup> édition, Westview Press (2014).

{{< script "js/dynsys.js" >}}
{{< script "js/tqc/commun.js" >}}
{{< script "js/dynsys2.js" >}}
{{< script "js/chaos/dynamique3d.js" "module" >}}
