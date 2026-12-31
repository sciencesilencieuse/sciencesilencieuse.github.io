+++
title = "Coriolis"
date = 2021-03-06T14:20:50+01:00
weight = 6
csscommun = ["maths.css", "dyn.css", "cellules.css", "coriolis.css"]
+++

# Coriolis

{{< youtube-plus id="i-EMZHPWGcg" ratio="16x9" width="800" shadow=true rounded=true >}}

Aller tout droit est ce qu'il y a de plus simple, sauf quand le sol tourne. Cette page reprend la vidéo pas à pas, avec des figures à manipuler. Elle part d'un palet sur une patinoire et finit parmi les astéroïdes de Jupiter, en passant par les anticyclones.


## Un palet sur une patinoire qui tourne

Si rien n'agit sur un mobile, ou si les actions se compensent, il avance tout droit à vitesse constante. C'est le **principe d'inertie**, et un palet qui glisse sur la glace en donne une bonne idée. Son mouvement est dit *inertiel*.

Mettons maintenant la patinoire en rotation. Pour quelqu'un qui regarde du dehors, rien ne change&nbsp;: la glace glisse sous le palet, qui continue tout droit. Mais que voit un observateur posé sur la glace, le point vert&nbsp;?

<div class="dyn-fig">
<div class="fig-titre">Le même palet, vu de deux endroits</div>
<div class="c3-manege"></div>
<p class="dyn-cap">En rose, la vitesse&nbsp;; en violet, la force de Coriolis&nbsp;; en doré, la force centrifuge. On peut faire tourner la scène à la souris ou au doigt.</p>
</div>

Vu du plateau, le palet ne va pas droit du tout. Avec un tour pendant la traversée, il croise même deux fois l'observateur vert, qui n'a pourtant pas bougé de sa place. Aucune ligne droite parcourue dans un seul sens ne passe deux fois par le même point.

L'observateur vert tient pourtant à la mécanique de Newton&nbsp;: si la trajectoire se courbe, c'est qu'une force agit. Il en invoque donc deux, les **forces d'inertie**&nbsp;: la <span class="co-cen">force centrifuge</span>, qui pousse vers l'extérieur, et la <span class="co-cor">force de Coriolis</span>, toujours perpendiculaire à la vitesse.


## D'où viennent ces deux forces

On les obtient en comparant l'accélération du palet dans les deux référentiels. Il suffit de savoir dériver un vecteur quand les axes tournent.

Soit $\vec\omega$ le **vecteur rotation** du référentiel tournant&nbsp;: il est porté par l'axe, et sa longueur est la vitesse angulaire. Un vecteur défini dans le référentiel tournant se dérive, par rapport au référentiel inertiel, avec un terme de plus&nbsp;:

$$\frac{\mathrm d}{\mathrm dt} \quad\text{devient}\quad \frac{\mathrm d}{\mathrm dt} + \vec\omega\\,\wedge$$

Ce terme fait exactement ce qu'on attend de lui. Prenons un vecteur $\vec u$ immobile sur le plateau. Pendant un temps $\mathrm dt$, le plateau tourne d'un petit angle, et l'extrémité de $\vec u$ avance de ${(\vec\omega\wedge\vec u)\\,\mathrm dt}$ le long d'un cercle centré sur l'axe. Le terme ${\vec\omega\wedge\vec u}$ fait donc tourner $\vec u$ autour de l'axe à la vitesse $\omega$.

<div class="dyn-fig">
<div class="fig-titre">Le produit vectoriel qui fait tourner</div>
<div class="c3-vecteur"></div>
<p class="dyn-cap">La flèche orange est perpendiculaire à la fois à l'axe et au vecteur&nbsp;: elle est tangente au cercle. En rose pâle, la position du vecteur un instant plus tard.</p>
</div>

En VPython, une seule ligne suffit ainsi à faire tourner une boule `M` autour d'un axe&nbsp;:

```python
M.pos = M.pos + cross(omega, M.pos)*dt
```

Le palet a la position $\vec r$ et la vitesse ${\vec v = \mathrm d\vec r/\mathrm dt}$ dans le référentiel tournant. Son accélération dans le référentiel inertiel s'obtient en appliquant deux fois la règle&nbsp;:

$$\vec a = \left(\frac{\mathrm d}{\mathrm dt} + \vec\omega\\,\wedge\right)^{2}\vec r = \frac{\mathrm d^2\vec r}{\mathrm dt^2} + \frac{\mathrm d}{\mathrm dt}(\vec\omega\wedge\vec r) + \vec\omega\wedge\frac{\mathrm d\vec r}{\mathrm dt} + \vec\omega\wedge(\vec\omega\wedge\vec r).$$

Si $\vec\omega$ est constant, les deux termes du milieu sont égaux. Voilà d'où vient le fameux facteur 2&nbsp;:

$$\vec a = \frac{\mathrm d^2\vec r}{\mathrm dt^2} + {\color{#7A4FC0}2\\,\vec\omega\wedge\vec v} + {\color{#8A6700}\vec\omega\wedge(\vec\omega\wedge\vec r)}.$$

Newton affirme que ${m\vec a = \sum\vec F}$ dans le référentiel inertiel. On isole l'accélération vue par l'observateur tournant, et les deux termes en trop passent du côté des forces&nbsp;:

$$m\\,\frac{\mathrm d^2\vec r}{\mathrm dt^2} = \sum\vec F + {\color{#7A4FC0}\vec F\_\text{ic}} + {\color{#8A6700}\vec F\_\text{ie}}.$$

<div class="bloc bloc-def">
<div class="bloc-titre">Force de Coriolis et force centrifuge</div>

Dans un référentiel qui tourne à la vitesse angulaire constante $\vec\omega$, un mobile de masse $m$, de position $\vec r$ et de vitesse $\vec v$ subit en plus des forces habituelles

$${\color{#7A4FC0}\vec F\_\text{ic} = -2m\\,\vec\omega\wedge\vec v} \qquad\text{et}\qquad {\color{#8A6700}\vec F\_\text{ie} = -m\\,\vec\omega\wedge(\vec\omega\wedge\vec r)}.$$

</div>

La force centrifuge agit même sur un objet immobile. Elle s'éloigne de l'axe et vaut ${m\omega^2 d}$ à la distance $d$. La force de Coriolis n'agit que sur ce qui bouge. Perpendiculaire à la vitesse, elle ne fournit aucune énergie&nbsp;: elle dévie sans accélérer ni freiner.


## Et sur la Terre&nbsp;?

La Terre aussi est un référentiel tournant. Imaginons-la gelée, lisse comme une patinoire, et lançons-y le palet.

### Tout droit sur une sphère

Sur une sphère, aller tout droit revient à suivre un **grand cercle**, de même rayon et de même centre que la sphère. L'équateur en est un, mais pas les autres parallèles. Si on vise plein est depuis La Rochelle, à 46° de latitude, la cible au bout de la ligne de visée n'est donc pas à 46°&nbsp;: elle est plus au sud. La route coupe le sud de l'Inde, puis celui de l'Australie.

Rétablissons la rotation. Le palet suit toujours un grand cercle, mais la Terre tourne sous lui, et sa trace sur le sol est tout autre.

<div class="dyn-fig">
<div class="fig-titre">Un palet lancé de La Rochelle</div>
<div class="c3-globe"></div>
<p class="dyn-cap">En blanc, le parallèle de départ. En orange, la route inertielle. En rose, la trace laissée sur le sol. Vu de l'espace, le palet file à la vitesse du sol à l'équateur, 1&nbsp;670&nbsp;km/h&nbsp;: il revient à son point de départ en 24&nbsp;heures.</p>
</div>

Dans les quatre directions, le palet est **dévié vers sa droite dans l'hémisphère Nord et vers sa gauche dans l'hémisphère Sud**. Quand on vise le nord ou le sud, la vitesse est dirigée le long d'un méridien pour l'observateur terrestre. Dans l'espace, la rotation du sol lui ajoute une composante vers l'est&nbsp;: le grand cercle suivi est donc incliné.

L'observateur terrestre explique l'écart entre la trace et le grand cercle par les forces d'inertie. Mais il reste un intrus. Sur cette sphère parfaite, un palet simplement *posé* se mettrait en route vers l'équateur, et un palet lancé vers l'ouest à moins de 160&nbsp;m/s serait dévié du mauvais côté. C'est l'effet de la force centrifuge, et on ne l'observe pas.

### Mais la Terre n'est pas une sphère

La force centrifuge s'éloigne de l'axe, pas du centre. Sur une sphère, elle garde donc une composante tangente au sol, dirigée vers l'équateur, que rien ne compense. À 46° de latitude, elle vaut 17&nbsp;mm/s²&nbsp;: c'est peu, mais assez pour déplacer un palet posé de 110&nbsp;km en une heure.

Lors de la formation de la Terre, cette force a poussé la matière elle-même vers l'équateur. Le sol s'est incliné, jusqu'à ce que sa réaction, qui lui est perpendiculaire, compense exactement la poussée.

<div class="dyn-fig">
<div class="fig-titre">Aplatir la Terre pour retenir le palet</div>
<div class="co-aplati"></div>
<p class="dyn-cap">L'aplatissement et la force centrifuge sont très exagérés. En réalité, le rayon de la Terre ne dépasse à l'équateur celui des pôles que de 21&nbsp;km sur 6&nbsp;378.</p>
</div>

On appelle **poids** la somme de la gravitation et de la force centrifuge, ${m\vec g = \vec F\_\text{grav} + \vec F\_\text{ie}}$. La Terre a pris la forme qui rend ce poids partout perpendiculaire au sol&nbsp;: c'est la définition même de la verticale. Un objet posé reste donc immobile, même sans frottement.

<div class="encadre">

Pour un palet qui glisse sur la vraie Terre, la force centrifuge est déjà compensée.<br>**Il ne reste que la force de Coriolis.**

</div>

### Une retouche de la force centrifuge

On peut comprendre la force de Coriolis sans calcul&nbsp;: c'est la part de la force centrifuge que la forme de la Terre n'a pas prévue. Le sol compense la force centrifuge d'un palet immobile. Si le palet bouge, il ne tourne plus tout à fait comme la Terre, et la compensation n'est plus exacte.

<div class="dyn-fig">
<div class="fig-titre">Quatre directions, une seule déviation</div>
<div class="c3-axe"></div>
<p class="dyn-cap">En gris et en doré sombre, l'axe et la force centrifuge d'un palet immobile. En blanc et en doré vif, ceux du palet en mouvement. En violet, la part non compensée, le long du sol. La vitesse est très exagérée.</p>
</div>

- **Vers l'est**, le palet équivaut à un palet immobile sur une Terre qui tournerait plus vite. La force centrifuge en excès l'entraîne vers le sud.
- **Vers l'ouest**, c'est l'inverse&nbsp;: la force centrifuge manque, et le palet part vers le nord.
- **Vers le nord**, la rotation du palet autour du centre s'ajoute à celle de la Terre, et l'axe de la rotation totale penche vers l'ouest. La force centrifuge gagne une composante vers l'est.
- **Vers le sud**, l'axe penche vers l'est, et la composante est dirigée vers l'ouest.

Dans tous les cas, dans l'hémisphère Nord, la déviation est à droite.

<details class="encadre">
<summary class="encadre-titre">En chiffres&nbsp;: l'axe penché n'explique que la moitié de la déviation</summary>

Vers l'est, à la distance $d$ de l'axe, la force centrifuge par kilogramme passe de $\Omega^2 d$ à ${(\Omega d + v)^2/d = \Omega^2 d + 2\Omega v + v^2/d}$. Le terme en trop est bien celui de Coriolis, $2\Omega v$, dont la part le long du sol est ${2\Omega v\sin\varphi}$. Le dernier terme est négligeable tant que $v$ est petit devant la vitesse du sol.

Vers le nord, l'axe penché donne le bon sens, mais seulement la moitié de la valeur, ${\Omega v\sin\varphi}$. L'autre moitié vient de ce que l'axe penché n'est pas fixe&nbsp;: attaché au palet, il est lui-même entraîné par la rotation de la Terre.

</details>

<div class="bloc bloc-prop">
<div class="bloc-titre">Paramètre de Coriolis</div>

À la latitude $\varphi$, un mobile qui se déplace le long du sol à la vitesse $v$ subit une force horizontale de Coriolis

$$F = m f v \qquad\text{avec}\qquad f = 2\\,\Omega\_\text{T}\sin\varphi,$$

où ${\Omega\_\text{T} = 7{,}3\cdot10^{-5}}$&nbsp;rad/s est la vitesse angulaire de la Terre. Aux latitudes moyennes, ${f \approx 10^{-4}\ \mathrm{s^{-1}}}$. À l'équateur, $f$ est nul.

</div>

Seul avec cette force, un palet lancé à 10&nbsp;m/s sous nos latitudes tourne en rond&nbsp;: il décrit un cercle de rayon ${v/f \approx 95}$&nbsp;km en 17&nbsp;heures environ. Les bouées dérivantes tracent bel et bien de telles boucles dans l'océan, après un coup de vent.

**Et le lavabo&nbsp;?** L'eau qui s'y vide avance à 10&nbsp;cm/s et met quelques secondes à atteindre la bonde. En si peu de temps, la force de Coriolis change sa vitesse de moins d'un millième. Le sens du tourbillon dépend de la forme de la cuve et des remous laissés par le remplissage, pas de l'hémisphère.


## Coriolis et la météo

Sur notre Terre aplatie, une masse d'air ne ressent donc que les forces de pression, la force de Coriolis et les frottements.

### Dévaler une pente sans la descendre

Commençons par un palet qui dévale un cône dans un référentiel tournant. Le poids l'entraîne vers le bas. Dès qu'il prend de la vitesse, la force de Coriolis le dévie, et il finit par remonter. Il redescend, repart, et festonne ainsi **le long d'une ligne de niveau, à altitude moyenne constante**.

<div class="dyn-fig">
<div class="fig-titre">Le cône qui tourne</div>
<div class="c3-cone"></div>
<p class="dyn-cap">En rose, la vitesse&nbsp;; en doré, le poids le long de la pente&nbsp;; en violet, la force de Coriolis. La force centrifuge est supposée compensée, comme sur la Terre. Pente&nbsp;: 1 au réglage de départ.</p>
</div>

Pour une masse d'air, la pression joue le rôle de l'altitude&nbsp;: l'air est poussé des hautes vers les basses pressions comme le palet vers le bas de la pente. Chacune de ses innombrables particules oscille à sa façon, et ces oscillations se moyennent à zéro. Il ne reste qu'une rotation d'ensemble le long des **isobares**, les lignes d'égale pression. On parle de **vent géostrophique**.

- Autour d'une haute pression, un **anticyclone**, l'air tourne dans le sens des aiguilles d'une montre dans l'hémisphère Nord.
- Autour d'une basse pression, une **dépression**, il tourne dans l'autre sens&nbsp;: on a retourné le cône.
- Dans l'hémisphère Sud, tout est inversé.

Au ras du sol, le frottement freine l'air. La force de Coriolis, plus faible, ne retient plus tout à fait la pression, et la masse d'air descend peu à peu la pente. La trajectoire devient une spirale&nbsp;: l'air sort des anticyclones et entre dans les dépressions.

### La vitesse du vent, lue sur une carte

<div class="dyn-fig">
<div class="fig-titre">Une carte à régler</div>
<div class="co-carte"></div>
<p class="dyn-cap">Carte imaginaire de 3&nbsp;200&nbsp;km de large. Les lignes sombres sont les isobares, tracées tous les 4&nbsp;hPa&nbsp;; la couleur donne la force du vent. Toucher la carte pour déplacer le point.</p>
</div>

Quand Coriolis équilibre la pression, la vitesse du vent se calcule en une ligne. Pour une masse $m$ d'air de volume $V$ et de masse volumique $\rho$,

$$-2m\\,\vec\Omega\_\text{T}\wedge\vec v \approx V\\,\vec\nabla P, \qquad\text{d'où}\qquad v \approx \frac{1}{2\\,\Omega\_\text{T}\\,\rho\sin\varphi}\\,\frac{\Delta P}{\Delta x}.$$

<div class="bloc bloc-ex">
<div class="bloc-titre">Un vent de surface</div>

Sur la carte de la vidéo, au bord d'une dépression à 46° de latitude, la pression varie de 8&nbsp;hPa, soit 800&nbsp;Pa, sur 320&nbsp;km&nbsp;:

$$v \approx \frac{1}{2\times7{,}3\cdot10^{-5}\times1{,}3\times\sin46°}\times\frac{800}{320\cdot10^{3}} \approx 18\ \mathrm{m/s}.$$

C'est un vent de 65&nbsp;km/h, proche de celui que la carte indique.

</div>

En altitude, vers 5,5&nbsp;km, les frottements ne comptent presque plus et le vent suit fidèlement les lignes. Les cartes n'y montrent plus des isobares, mais des **isohypses**&nbsp;: l'altitude à laquelle on trouve une pression donnée, ici 500&nbsp;hPa. La force de pression s'y lit alors comme une vraie pente. En effet, la pression diminue avec l'altitude selon ${\mathrm dP/\mathrm dz = -\rho g}$, donc

$$\frac{F\_P}{m} = \frac1\rho\left|\frac{\mathrm dP}{\mathrm dx}\right| = g\\,\frac{\Delta z}{\Delta x},$$

c'est-à-dire la pesanteur multipliée par la pente. Le cône n'était pas qu'une image. La masse volumique a disparu, et le vent s'écrit

$$v \approx \frac{g}{2\\,\Omega\_\text{T}\sin\varphi}\\,\frac{\Delta z}{\Delta x}.$$

<div class="bloc bloc-ex">
<div class="bloc-titre">Un vent d'altitude</div>

Le même jour, la surface où règnent 500&nbsp;hPa descend de 100&nbsp;m sur 350&nbsp;km&nbsp;:

$$v \approx \frac{9{,}8}{2\times7{,}3\cdot10^{-5}\times\sin46°}\times\frac{100}{350\cdot10^{3}} \approx 27\ \mathrm{m/s}.$$

Une pente de 30&nbsp;centimètres par kilomètre suffit à entretenir un vent de près de 100&nbsp;km/h.

</div>

Cette formule suppose des lignes presque droites. Près du cœur d'une dépression, où elles sont très courbées, le vent réel est plus faible.

### Les bandes de vents dominants

Le même raisonnement s'applique à la planète entière. L'air chaud de l'équateur et l'air froid des pôles entretiennent en altitude une pente permanente. L'air voudrait la descendre vers les pôles, mais la force de Coriolis le dévie vers l'est. Au sol, elle dévie vers l'ouest l'air qui revient vers l'équateur&nbsp;: ce sont les **alizés**. Plus loin soufflent les vents d'ouest de nos régions. La Terre se partage ainsi en bandes de vents dominants.

Pourquoi trois par hémisphère, pourquoi les déserts à 30° de latitude, et pourquoi Jupiter en porte-t-elle bien davantage&nbsp;? C'est l'objet de la page **[Cellules atmosphériques](/physique/fluides/cellules/)**, où l'on peut aussi fabriquer sa planète et prévoir ses vents.


## Des points de Lagrange aux troyens

Changeons d'échelle. Deux astres, un gros et un petit, tournent l'un autour de l'autre. Plaçons-nous dans le référentiel qui tourne avec eux&nbsp;: ils y sont immobiles. Un satellite y subit leurs deux attractions et la force centrifuge, que l'on peut résumer par un seul relief, le **potentiel**. Comme sur le cône, le satellite est poussé vers le bas des pentes.

Ce relief possède cinq points plats, où un satellite resterait en équilibre&nbsp;: les **points de Lagrange**. Lâchons-y des satellites.

<div class="dyn-fig">
<div class="fig-titre">Le relief et ses cinq points d'équilibre</div>
<div class="c3-relief"></div>
<p class="dyn-cap">Relief du potentiel dans le référentiel tournant&nbsp;; les hauteurs sont déformées pour rendre les sommets visibles. Le rapport est celui des masses des deux astres. Vingt-quatre satellites sont lâchés sans vitesse, tout près du point choisi.</p>
</div>

**L1, L2 et L3 sont des cols**, stables dans une direction et instables dans l'autre. Un satellite posé là finit par être expulsé s'il ne réagit pas. Au point L2 du Soleil et de la Terre, où travaille le télescope James-Webb, le moindre écart est multiplié par 2,7 tous les 23&nbsp;jours. Il faut donc corriger la trajectoire régulièrement.

**L4 et L5 sont des sommets.** Ils ont l'air encore plus instables, et ils le seraient sans la force de Coriolis&nbsp;: le bouton «&nbsp;Sans Coriolis&nbsp;» le montre. Mais ces sommets ressemblent à notre cône. Dès qu'un satellite commence à descendre, il est dévié, et il se met à tourner autour du sommet **comme le vent autour d'un anticyclone**.

<div class="bloc bloc-theo">
<div class="bloc-titre">Stabilité de L4 et L5</div>

La force de Coriolis retient les satellites qui s'écartent peu de L4 ou L5 si le gros astre est assez lourd&nbsp;:

$$M\_\text{gros} > 25\\,M\_\text{petit}.$$

La valeur exacte est ${\dfrac{25+\sqrt{621}}{2} \approx 24{,}96}$.

</div>

Le Soleil pèse 1&nbsp;047 fois Jupiter, et la Terre 81 fois la Lune&nbsp;: la condition est remplie. Pluton ne pèse que 8 fois Charon&nbsp;: elle ne l'est pas. Et plus on approche du seuil, plus la zone tranquille rétrécit. Avec les masses de la Terre et de la Lune, une partie des satellites de la figure s'échappe déjà.

<div class="dyn-fig">
<div class="fig-titre">Les troyens</div>
<div class="co-troyens"></div>
<p class="dyn-cap">Deux nuages de 80 satellites partent au repos dans le référentiel tournant. Le halo doré marque les sommets du potentiel. Les deux courbes suivent un satellite de chaque nuage. La durée de balancement affichée vaut pour de petits écarts.</p>
</div>

Vus des étoiles, ces satellites partagent simplement l'orbite du petit astre, les uns en avance de 60°, les autres en retard d'autant. On les appelle des **troyens**. Ceux de Jupiter se balancent lentement autour de L4 et L5, en 12&nbsp;tours de la planète environ, soit près de 150&nbsp;ans.

Dans le système solaire, le couple Soleil-Jupiter détient la grande majorité des troyens recensés, plus de dix mille. Les premiers ont reçu des noms de héros de la guerre de Troie&nbsp;: les Grecs autour de L4, les Troyens autour de L5, à deux espions près, Hector et Patrocle, baptisés avant que la règle ne soit fixée.

Le palet de la patinoire, l'air d'un anticyclone et ces astéroïdes obéissent à la même force, qui n'en est pas une.

<script src="/js/dynsys.js"></script>
<script src="/js/tqc/commun.js"></script>
<script src="/js/coriolis.js"></script>
{{< script "js/coriolis3d.js" "module" >}}
