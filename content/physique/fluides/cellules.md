+++
title = "Cellules atmosphériques"
date = 2026-12-31T12:00:00+01:00
weight = 3
csscommun = ["maths.css", "dyn.css", "cellules.css"]
+++

# Les cellules atmosphériques, ou pourquoi le Sahara est à 30° de l'équateur

Vue de loin, la Terre porte des rayures. Une ceinture de forêts et d'orages suit l'équateur, deux ceintures de déserts l'encadrent vers 30° de latitude, puis viennent les régions tempérées et leurs dépressions. Ces rayures sont la trace au sol de grandes boucles d'air, les **cellules atmosphériques**, trois dans chaque hémisphère.

Pourquoi trois, et pourquoi 30°&nbsp;? Il suffit presque de comparer trois vitesses&nbsp;: celle du sol à l'équateur, celle que l'air peut gagner en glissant de l'équateur vers le pôle, et celle du vent dans les tempêtes. Comme ces vitesses se calculent pour n'importe quelle planète, on pourra à la fin en fabriquer une et prévoir ses vents.

<div class="dyn-fig">
<div class="fig-titre">La Terre et ses six cellules</div>
<div class="ca-terre"></div>
<p class="dyn-cap">L'épaisseur de l'atmosphère est très exagérée&nbsp;: à cette échelle, elle serait plus fine que le trait. En corail, les cellules où l'air chaud monte&nbsp;; en azur, celle qui tourne à l'envers. Les traits blancs sont les vents au sol.</p>
</div>


## Le moteur&nbsp;: une colonne d'air chaud est plus haute

L'équateur reçoit plus de soleil que les pôles. Son air est plus chaud, donc dilaté&nbsp;: une même masse d'air y occupe une colonne plus haute. À pression donnée, on se trouve donc plus haut à l'équateur qu'au pôle. En altitude, les surfaces de même pression dessinent une **pente**, et l'air y glisse vers le pôle comme une bille sur un toboggan.

Ce départ allège la colonne chaude&nbsp;: au sol, la pression baisse à l'équateur et monte au pôle, et l'air revient par le bas. La boucle est fermée.

<div class="dyn-fig">
<div class="fig-titre">Le toboggan</div>
<div class="ca-colonnes"></div>
<p class="dyn-cap">Coupe de l'équateur au pôle, sur une planète qui ne tournerait pas. Les lignes blanches relient les points de même pression. Hauteur de la couche&nbsp;: 15&nbsp;km.</p>
</div>

Le dénivelé se calcule de tête. À pression donnée, le volume d'un gaz est proportionnel à sa température absolue. Pour une couche de hauteur ${H \approx 15}$&nbsp;km, de température moyenne ${T\_0 \approx 300}$&nbsp;K, un écart $\Delta T$ donne

$$\Delta z = H\\,\frac{\Delta T}{T\_0}.$$

Avec 40&nbsp;°C d'écart, le toboggan descend de 2&nbsp;km. Sans frottement, l'énergie perdue en descendant devient de la vitesse, ${\frac12 v^2 = g\\,\Delta z}$, soit 200&nbsp;m/s en bas de la pente.

Si l'atmosphère ne transportait pas de chaleur, l'écart entre l'équateur et le pôle serait bien plus grand, de l'ordre de 100&nbsp;°C. Le toboggan que le Soleil cherche à construire donne alors la **vitesse de glissade**

<div class="encadre">

$$v\_\text{g} = \sqrt{2 g H\\,\frac{\Delta T}{T\_0}} \approx 310\ \mathrm{m/s}.$$

</div>

Sur une planète immobile, l'histoire s'arrêterait là&nbsp;: une seule grande boucle par hémisphère, de l'équateur au pôle. C'est ce qu'imaginait Hadley en 1735. La rotation l'interdit.


## Le frein&nbsp;: l'air qui se rapproche de l'axe tourne trop vite

Une patineuse qui ramène les bras tourne plus vite. Un anneau d'air qui quitte l'équateur vers le pôle se rapproche de l'axe de la Terre et fait de même. À la latitude $\varphi$, sa distance à l'axe est $a\cos\varphi$, où $a$ est le rayon de la planète. Son moment cinétique se conserve, donc la durée de son tour est multipliée par $\cos^2\varphi$&nbsp;: **l'anneau fait le tour de l'axe en 24&nbsp;h à l'équateur, en 18&nbsp;h à 30° et en 6&nbsp;h à 60°**. Le sol, lui, met toujours 24&nbsp;h. Vu du sol, cet air est donc un vent d'ouest de plus en plus violent.

<div class="dyn-fig">
<div class="fig-titre">L'anneau qui se resserre</div>
<div class="ca-anneau"></div>
<p class="dyn-cap">Le méridien rose est lié au sol, la grosse bille est liée à l'air. Rayon de la planète&nbsp;: celui de la Terre.</p>
</div>

<div class="bloc bloc-prop">
<div class="bloc-titre">Vent d'un anneau parti de l'équateur</div>

Si $\Omega$ est la vitesse angulaire de la planète, l'air parti au repos de l'équateur souffle à la latitude $\varphi$, par rapport au sol, à la vitesse

$$u = \Omega a\\,\frac{\sin^2\varphi}{\cos\varphi}.$$

</div>

<details class="encadre">
<summary class="encadre-titre">D'où vient cette formule</summary>

À l'équateur, l'air immobile par rapport au sol tourne à la vitesse $\Omega a$, à la distance $a$ de l'axe&nbsp;: son moment cinétique par kilogramme vaut $\Omega a^2$. À la latitude $\varphi$, il vaut $(\Omega a\cos\varphi + u)\\,a\cos\varphi$. L'égalité des deux donne

$$u = \frac{\Omega a}{\cos\varphi} - \Omega a\cos\varphi = \Omega a\\,\frac{1 - \cos^2\varphi}{\cos\varphi}.$$

</details>

La vitesse du sol à l'équateur, ${v\_\text{rot} = \Omega a}$, vaut 463&nbsp;m/s sur Terre. Le vent prévu est de 134&nbsp;m/s à 30° et dépasse 1&nbsp;000&nbsp;m/s à 67°. Il deviendrait infini au pôle. Rien ne peut fournir une telle énergie&nbsp;: la boucle doit s'arrêter avant.


## Le bord de la cellule&nbsp;: le toboggan n'est plus assez haut

La force de Coriolis dévie l'air mais ne lui donne aucune énergie, car elle est perpendiculaire à la vitesse. Celle du vent d'ouest vient donc du toboggan. Pour souffler à la vitesse $u$, l'air doit être descendu d'au moins ${u^2/(2g)}$. On compare alors deux pentes&nbsp;:

- la **pente exigée** par la rotation, ${\dfrac{u^2}{2g} = \dfrac{v\_\text{rot}^2}{2g}\\,\dfrac{\sin^4\varphi}{\cos^2\varphi}}$, presque plate près de l'équateur, puis vertigineuse&nbsp;;
- la **pente entretenue** par le Soleil, ${H\\,\dfrac{\Delta T}{T\_0}\sin^2\varphi = \dfrac{v\_\text{g}^2}{2g}\\,\sin^2\varphi}$, qui descend régulièrement jusqu'au pôle.

La cellule s'étend tant que la seconde suffit à payer la première. Elle s'arrête là où les deux courbes se croisent.

<div class="dyn-fig">
<div class="fig-titre">Là où les pentes se croisent</div>
<div class="ca-budget"></div>
<p class="dyn-cap">Hauteur d'une surface de même pression en altitude, de l'équateur au pôle. Dans la cellule, l'air impose la pente bleue&nbsp;: elle est presque plate, et c'est pourquoi il fait à peu près la même température partout sous les tropiques.</p>
</div>

En égalant les deux pentes, presque tout se simplifie&nbsp;: ${\tan\varphi = v\_\text{g}/v\_\text{rot}}$. Ce premier calcul oublie que la cellule, en transportant la chaleur, refroidit l'équateur et abaisse le sommet du toboggan. Held et Hou en ont tenu compte en 1980. Aux petites latitudes, leur bilan ajoute un facteur ${\sqrt{5/6} \approx 0{,}91}$, et la formule ainsi corrigée suit leur calcul complet à un peu plus d'un degré près à toutes les latitudes.

<div class="bloc bloc-theo">
<div class="bloc-titre">Largeur de la cellule de Hadley</div>

La cellule de Hadley s'arrête à la latitude $\varphi\_\text{H}$ telle que

$$\tan\varphi\_\text{H} \approx 0{,}91\\,\frac{v\_\text{g}}{v\_\text{rot}}.$$

Pour la Terre, ${\tan\varphi\_\text{H} \approx 0{,}91 \times \dfrac{313}{463} \approx 0{,}62}$, soit ${\varphi\_\text{H} \approx 32°}$.

</div>

Tout tient dans une comparaison de vitesses. Si le sol tourne lentement devant la glissade, la cellule atteint presque le pôle&nbsp;: c'est le cas de Vénus et de Titan. S'il tourne vite, elle reste collée à l'équateur.

L'air qui redescend au bord de la cellule a perdu son eau dans les orages de l'équateur, et la descente le comprime et le réchauffe. Il arrive au sol chaud et sec&nbsp;: voilà le Sahara, le Kalahari et les déserts d'Australie. Le Sahara n'a pourtant [pas toujours été un désert](#et-quand-le-sahara-était-vert).

### Que valent ces 32°&nbsp;?

Yohai Kaspi et Adam Showman ont fait tourner une Terre numérique plus ou moins vite, avec un modèle complet d'atmosphère. Leurs résultats permettent de juger la formule.

<div class="dyn-fig">
<div class="fig-titre">La formule face aux simulations</div>
<div class="ca-compare"></div>
<p class="dyn-cap">Latitude du bord de la cellule de Hadley, pour une planète qui ne diffère de la Terre que par la durée du jour. Points lus sur la figure&nbsp;6a de Kaspi et Showman (2015).</p>
</div>

L'ordre de grandeur et le sens de variation sont bons, mais les simulations varient moins vite. La cellule réelle est plus étroite que prévu quand la planète tourne lentement, et environ deux fois plus large quand elle tourne très vite. Le vent réel est aussi bien plus faible que celui de l'anneau, environ 40&nbsp;m/s en moyenne dans le courant-jet subtropical au lieu de 150. Dans les deux cas, le modèle ignore la même chose&nbsp;: les tourbillons des latitudes moyennes, qui prennent de l'élan à l'air tropical.


### Et quand le Sahara était vert&nbsp;?

Il y a 10&nbsp;000&nbsp;ans, le Sahara portait des lacs, des savanes et des hippopotames. Le lac Tchad couvrait 360&nbsp;000&nbsp;km², la surface de l'Allemagne. Pourtant, la région était à la même latitude. La formule serait-elle fausse&nbsp;?

Non, car rien de ce qu'elle contient n'a bougé. La Terre tournait à la même vitesse, et le Soleil donnait sur une année entière la même chaleur, à 0,2&nbsp;% près à cette latitude. Le bord de la cellule reste donc à sa place. Ce qui a changé, c'est **le partage entre l'été et l'hiver**.

L'orbite de la Terre n'est pas centrée sur le Soleil. Aujourd'hui, nous passons au plus près de lui en janvier, pendant l'hiver du Nord. Mais l'axe de la Terre tourne lentement, comme celui d'une toupie, et ce rendez-vous se décale&nbsp;: il y a 10&nbsp;000&nbsp;ans, il tombait en juillet.

<div class="dyn-fig">
<div class="fig-titre">Un été plus près du Soleil</div>
<div class="ca-sahara"></div>
<p class="dyn-cap">Le trait doré montre où la Terre passe au plus près du Soleil. Le décalage de l'orbite est grossi 14&nbsp;fois. L'orbite et le Soleil d'été sont calculés, les dates de la période humide viennent des sédiments.</p>
</div>

Huit pour cent de Soleil en plus, l'été, suffisent à renforcer la **mousson**. Une terre chauffe plus vite que l'océan. L'air monte donc au-dessus du continent, et l'air humide de l'Atlantique vient le remplacer. Aujourd'hui, ces pluies s'arrêtent au Sahel. Avec un été plus ardent, elles entraient jusqu'au cœur du Sahara. Les plantes et les lacs renforçaient ensuite l'effet&nbsp;: un sol plus sombre absorbe mieux le Soleil, et il rend de l'eau à l'air. Puis l'été a faibli, et le désert est revenu il y a environ 5&nbsp;000&nbsp;ans.

Il faut donc lire la formule avec prudence. Elle dit où l'air sec redescend **en moyenne sur l'année**, c'est-à-dire où un désert est possible. Elle ne dit pas qu'il n'y pleut jamais. La Floride et le sud de la Chine sont presque à la latitude du Sahara, et la pluie d'été y suffit à faire pousser des forêts.

Cette explication n'est pas complète&nbsp;: la plupart des simulations du climat font bien avancer la mousson, mais pas aussi loin au nord que les traces retrouvées sur le terrain.


## Plus loin que 30°&nbsp;: les dépressions prennent le relais

Au-delà de la cellule de Hadley, la pente existe toujours, mais l'air ne peut plus la descendre tout droit. La force de Coriolis le dévie jusqu'à ce qu'il longe la pente au lieu de la descendre, comme un cycliste sur un anneau de vitesse incliné. Le vent souffle vers l'est, et la chaleur reste d'un côté, le froid de l'autre.

Cet équilibre est instable. L'air froid, lourd, est posé contre l'air chaud, léger, et la moindre ondulation permet au premier de se glisser sous le second. Elle grossit en quelques jours&nbsp;: c'est une **dépression**, avec son front chaud et son front froid. Les dépressions transportent la chaleur vers le pôle par brassage, là où les cellules ne le peuvent plus.

Leur taille se devine. Un déséquilibre se propage dans l'atmosphère par des ondes qui filent à environ ${c = 100}$&nbsp;m/s. La rotation les arrête au bout d'un temps ${1/f \approx 10^4}$&nbsp;s, soit trois heures, où ${f = 2\Omega\sin\varphi}$ est le paramètre de Coriolis. La distance parcourue est

$$L\_\text{D} = \frac{c}{f} \approx 1\\,000\ \mathrm{km},$$

et c'est bien le rayon d'une dépression sur une carte météo. Sur une planète qui tourne quatre fois plus vite, les dépressions sont quatre fois plus petites.


## Combien de bandes&nbsp;?

### L'air est rappelé vers sa latitude

Au pôle, le sol pivote sur lui-même en un tour par jour&nbsp;; à l'équateur, il ne pivote pas du tout. Une masse d'air qui monte vers le nord arrive donc au-dessus d'un sol qui pivote plus vite que celui qu'elle a quitté. Par rapport à lui, elle se met à tourner en sens inverse, et sa trajectoire se courbe vers le sud. Lorsqu'elle dépasse sa latitude de départ, l'effet s'inverse. Elle serpente vers l'est, comme si elle était attachée à sa latitude par un ressort.

<div class="dyn-fig">
<div class="fig-titre">Une latitude élastique</div>
<div class="ca-rossby"></div>
<p class="dyn-cap">Masse d'air lancée à 60° de la direction de l'est, au voisinage de la latitude 45° nord. Sa vitesse est constante, seule sa direction change. La flèche ronde montre sa rotation propre par rapport au sol. Largeur de la carte&nbsp;: 11&nbsp;000&nbsp;km.</p>
</div>

Le ressort est réglé par $\beta$, la quantité dont $f$ augmente par mètre parcouru vers le nord. Une masse d'air de vitesse $U$ déplacée de $y$ tourne à la vitesse angulaire $\beta y$. Elle fait demi-tour quand cette rotation devient comparable à ${U/y}$, c'est-à-dire à la distance

$$L = \sqrt{\frac{U}{\beta}}, \qquad \beta = \frac{2\Omega\cos\varphi}{a}.$$

C'est l'**échelle de Rhines**. Pour ${U = 10}$&nbsp;m/s et la latitude de 45°, ${L \approx 800}$&nbsp;km. Une ondulation complète couvre une longueur $2\pi L$, et une bande en occupe la moitié, soit ${\pi L \approx 2\\,500}$&nbsp;km. Entre 30° et le pôle, il reste 6&nbsp;700&nbsp;km&nbsp;: il y a la place pour deux ou trois bandes. La Terre en a deux.

### Du désordre aux rayures

Les tourbillons fusionnent et grossissent, mais ils ne peuvent pas s'étendre vers le nord ou le sud au-delà de cette échelle. Ils s'étirent alors dans la seule direction libre, d'est en ouest, et le désordre s'organise en bandes de vent. La simulation suivante ne contient rien d'autre&nbsp;: un fluide plan que l'on agite au hasard, à petite échelle, et une force de Coriolis qui augmente vers le nord.

<div class="dyn-fig">
<div class="fig-titre">Des rayures nées du hasard</div>
<div class="ca-bandes"></div>
<p class="dyn-cap">En corail, le vent souffle vers l'est&nbsp;; en azur, vers l'ouest. Laisser tourner une quinzaine de secondes, puis comparer avec une rotation nulle, qui donne de gros tourbillons. Les unités sont arbitraires. La formule prévoit le nombre de jets à un facteur deux près, plutôt par excès.</p>
</div>


## La cellule de Ferrel tourne à l'envers

Entre 30° et 60°, l'air monte du côté froid et descend du côté chaud. Aucun moteur thermique ne tourne ainsi. Cette cellule est entraînée par les dépressions, qui lui fournissent l'énergie, comme un compresseur force un réfrigérateur à transporter la chaleur à contresens.

<div class="dyn-fig">
<div class="fig-titre">Une cellule entraînée</div>
<div class="ca3-ferrel"></div>
<p class="dyn-cap">Tranche d'atmosphère entre 15° et 75° de latitude nord, regardée vers l'ouest&nbsp;: les vents d'ouest viennent vers nous. L'épaisseur de l'air est très exagérée. On peut tourner la scène à la souris ou au doigt.</p>
</div>

Le vent d'ouest au sol est d'ailleurs obligatoire. Sous les tropiques, l'air qui revient vers l'équateur s'éloigne de l'axe et prend du retard sur le sol&nbsp;: ce sont les **alizés**, qui soufflent vers l'ouest et freinent la rotation de la Terre. S'ils étaient seuls, le jour s'allongerait sans cesse. Il faut donc, ailleurs, des vents d'ouest qui rendent à la Terre ce que les alizés lui prennent. Ce sont ceux de nos latitudes.

Plus près du pôle, l'air froid descend, s'étale au sol et remonte vers 60°. Cette **cellule polaire**, petite et faible, tourne dans le sens normal. Les cellules alternent ainsi&nbsp;: une directe, une inverse, une directe.

<div class="encadre pieges">

**Une image trompeuse.** On compare souvent la cellule de Ferrel à une roue dentée coincée entre deux autres, que ses voisines feraient tourner. L'air n'a pas de dents. Sans les dépressions, il n'y aurait pas de cellule de Ferrel, même avec une cellule de Hadley vigoureuse à côté.

</div>


## Fabriquer une planète

Rassemblons les trois vitesses.

<div class="tableau-large">

| Vitesse | Expression | Sur Terre | Ce qu'elle décide |
|:--|:-:|:-:|:--|
| rotation du sol à l'équateur | ${v\_\text{rot} = \Omega a}$ | 463&nbsp;m/s | elle s'oppose aux deux autres |
| glissade | ${v\_\text{g} = \sqrt{2gH\\,\Delta T/T\_0}}$ | 313&nbsp;m/s | la largeur de la cellule de Hadley, par ${v\_\text{g}/v\_\text{rot}}$ |
| vent des dépressions | $U$ | 10&nbsp;m/s | le nombre de bandes, par ${\sqrt{v\_\text{rot}/U}}$ |

</div>

Deux conséquences sont moins évidentes.

- **Le rayon et la durée du jour jouent le même rôle.** Seul leur rapport compte&nbsp;: une planète deux fois plus grande a les mêmes cellules, en degrés, qu'une planète qui tourne deux fois plus vite.
- **La pesanteur se compense.** Une pesanteur plus forte accélère la glissade mais tasse l'atmosphère, et le produit $gH$ ne dépend que de la température et du gaz. Avec ${gH \approx 1{,}7\\,RT\_0/M}$, où $M$ est la masse molaire et $R$ la constante des gaz parfaits, on obtient ${v\_\text{g} \approx \sqrt{3{,}4\\,R\\,\Delta T/M}}$. Un gaz léger glisse donc plus vite qu'un gaz lourd.

<div class="dyn-fig">
<div class="fig-titre">Le laboratoire de planètes</div>
<div class="ca-labo"></div>
<p class="dyn-cap">L'écart Δ<i>T</i> est celui qui existerait si l'air ne transportait pas de chaleur&nbsp;; hors de la Terre, sa valeur et celle de <i>U</i> sont des estimations grossières. La taille du globe à l'écran ne change pas avec le rayon.</p>
</div>

Quelques expériences à tenter&nbsp;:

1. **Ralentir la Terre.** À partir de quelle durée du jour ne reste-t-il qu'une seule cellule par hémisphère&nbsp;? Dans les simulations publiées, les latitudes moyennes disparaissent au-delà d'une dizaine de jours.
2. **Remonter le temps.** Peu après la formation de la Lune, le jour durait sans doute quelques heures. Où auraient été les déserts&nbsp;?
3. **Changer le gaz.** Remplacer l'air par de l'hydrogène (2&nbsp;g/mol) sans toucher au reste. Pourquoi la cellule de Hadley s'élargit-elle&nbsp;?
4. **Passer de la Terre à Jupiter** en augmentant d'abord le rayon, puis la vitesse de rotation.

### Et les vraies planètes&nbsp;?

<div class="tableau-large">

| | Modèle | Observations |
|:--|:--|:--|
| Terre | bord à 32°, 3 cellules par hémisphère | bord vers 30°, 3 cellules |
| Vénus | une cellule jusqu'au pôle | une cellule presque globale |
| Titan | bord à 79°, une cellule | une cellule presque globale |
| Mars | bord à 37°, 2 cellules | cellule de Hadley et zone de dépressions, comme sur Terre |
| Jupiter | 11 bandes par hémisphère | une trentaine de jets alternés d'un pôle à l'autre |

</div>

Sur Jupiter, le modèle prévoit à peu près le nombre de rayures, mais il ne faut pas lui demander davantage. La planète est chauffée presque autant par l'intérieur que par le Soleil et n'a pas de sol, si bien que sa cellule de Hadley large d'un degré n'a guère de sens&nbsp;: le grand jet équatorial observé est bien plus large.


## Ce que le modèle laisse de côté

- **Les saisons.** L'air monte là où il fait le plus chaud, et cette ceinture suit le Soleil d'un hémisphère à l'autre. Aux solstices, une grande cellule traverse l'équateur et l'autre s'efface presque. Les moussons accompagnent ce balancement, et c'est l'une d'elles qui a [verdi le Sahara](#et-quand-le-sahara-était-vert).
- **L'eau.** La vapeur qui se condense chauffe l'air et concentre la montée dans des orages étroits, où l'air s'élève en moins d'une heure. La descente est au contraire lente et étalée. L'air n'y descend qu'au rythme où il se refroidit en rayonnant, d'environ 1,5&nbsp;°C par jour, soit quelques centaines de mètres par jour&nbsp;: il lui faut près d'un mois pour rejoindre le sol.
- **Les continents**, qui découpent les ceintures. Les déserts bordent surtout l'ouest des continents.
- **Les planètes qui montrent toujours la même face à leur étoile**, fréquentes autour des étoiles peu lumineuses. L'air y circule du côté jour vers le côté nuit, et un jet vers l'est s'installe souvent à l'équateur.
- **L'effet en retour des tourbillons** sur la cellule de Hadley. On sait traiter le cas où ils sont négligeables et celui où ils dominent. La Terre est entre les deux, et ce cas n'a pas encore de théorie complète.


## Un peu d'histoire

En 1686, Edmond Halley attribue les alizés à l'air chaud qui monte sous les tropiques. En 1735, George Hadley, avocat et amateur de météorologie, comprend que la rotation de la Terre explique leur direction, et imagine une boucle unique entre l'équateur et le pôle. En 1856, l'Américain William Ferrel ajoute une cellule aux latitudes moyennes. Il faut attendre le milieu du XX<sup>e</sup> siècle et les ballons-sondes pour comprendre qu'elle est entraînée par les dépressions. Peter Rhines explique en 1975 pourquoi la turbulence d'une planète en rotation s'arrange en bandes, et Isaac Held et Arthur Hou calculent en 1980 la largeur de la cellule de Hadley.


## Sources

> Showman, A. P., Wordsworth, R. D., Merlis, T. M. et Kaspi, Y. «&nbsp;Atmospheric Circulation of Terrestrial Exoplanets&nbsp;», dans *Comparative Climatology of Terrestrial Planets*, University of Arizona Press (2013). [🌐](https://arxiv.org/abs/1306.2418)<br>
 Kaspi, Y. et Showman, A. P. «&nbsp;Atmospheric dynamics of terrestrial exoplanets over a wide range of orbital and atmospheric parameters&nbsp;», *The Astrophysical Journal* 804, 60 (2015). [🌐](https://arxiv.org/abs/1407.6349)<br>
 Held, I. M. et Hou, A. Y. «&nbsp;Nonlinear axially symmetric circulations in a nearly inviscid atmosphere&nbsp;», *Journal of the Atmospheric Sciences* 37, 515-533 (1980).<br>
 Rhines, P. B. «&nbsp;Waves and turbulence on a beta-plane&nbsp;», *Journal of Fluid Mechanics* 69, 417-443 (1975).<br>
 Berger, A. «&nbsp;Long-term variations of daily insolation and Quaternary climatic changes&nbsp;», *Journal of the Atmospheric Sciences* 35, 2362-2367 (1978).<br>
 Armitage, S. J. *et al.* «&nbsp;West African monsoon dynamics inferred from abrupt fluctuations of Lake Mega-Chad&nbsp;», *PNAS* 112 (2015). [🌐](https://pmc.ncbi.nlm.nih.gov/articles/PMC4507243)<br>
 deMenocal, P. B. et Tierney, J. E. «&nbsp;Green Sahara: African Humid Periods Paced by Earth's Orbital Changes&nbsp;», *Nature Education* (2012). [🌐](https://www.nature.com/scitable/knowledge/library/green-sahara-african-humid-periods-paced-by-82884405/)<br>
 Vallis, G. K. *Atmospheric and Oceanic Fluid Dynamics*, 2<sup>e</sup> édition, Cambridge University Press (2017).

<script src="/js/dynsys.js"></script>
<script src="/js/tqc/commun.js"></script>
<script src="/js/cellules-bandes.js"></script>
<script src="/js/cellules.js"></script>
{{< script "js/cellules3d.js" "module" >}}
