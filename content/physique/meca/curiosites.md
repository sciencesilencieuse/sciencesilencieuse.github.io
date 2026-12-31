+++
title = "Curiosités en mécanique terrestre"
date = 2026-11-18T10:00:00+01:00
weight = 7
csscommun = ["maths.css", "dyn.css", "cellules.css", "coriolis.css"]
+++

# Curiosités en mécanique terrestre

Quelques questions simples en apparence sur la Terre, la Lune et les satellites, et des réponses qui surprennent. Combien de temps faut-il pour traverser la Terre en tombant&nbsp;? Pourquoi un satellite que l'on freine va-t-il plus vite&nbsp;? Pourquoi Saturne a-t-elle des anneaux plutôt qu'une lune de plus&nbsp;?


## Tunnels traversant la Terre

{{< youtube-plus id="QVibTnN4rpY" ratio="16x9" width="800" shadow=true rounded=true >}}

Creusons un tunnel qui traverse la Terre de part en part, en passant par le centre, et lâchons-y une bille. Creusons-en un second en biais, aux parois parfaitement lisses, et lâchons une autre bille au même instant. Lançons enfin une troisième bille à l'horizontale, assez vite pour qu'elle fasse le tour du globe au ras du sol. Laquelle arrive la première&nbsp;?

### Trois billes, un même rendez-vous

<div class="dyn-fig">
<div class="fig-titre">Trois trajets, un seul chronomètre</div>
<div class="cu3-tunnels"></div>
<p class="dyn-cap">Un quart de la Terre est retiré. En rose, la bille du tunnel central&nbsp;; en bleu, celle du tunnel en biais&nbsp;; en vert, celle qui tourne au ras du sol. On peut tourner la scène à la souris ou au doigt.</p>
</div>

Aucune. **Les trois billes finissent leur aller au même instant**, au bout de 42&nbsp;minutes, quelle que soit l'inclinaison du tunnel.

**Plus on descend, moins on pèse.** À l'intérieur d'une boule homogène, seule attire la matière située plus près du centre que soi. Au centre, on est tiré également de tous les côtés&nbsp;: on ne pèse plus rien. Entre les deux, la pesanteur diminue régulièrement, en proportion de la distance au centre. C'est exactement la loi d'un ressort&nbsp;: plus on s'écarte, plus on est rappelé. Et un ressort a une propriété bien connue&nbsp;: la durée d'une oscillation ne dépend pas de son ampleur.

**Un tunnel court est aussi moins raide.** Dans le tunnel en biais, la bille a moins de chemin à faire. Mais la pente y est plus douce, et dans la même proportion. Les deux effets se compensent.

**La troisième bille cache la première.** Affichez l'*ombre*&nbsp;: la bille du tunnel central reste toujours à la même hauteur que celle qui tourne. Une oscillation, c'est un mouvement circulaire vu par la tranche. La bille qui tombe passe donc au centre de la Terre à la vitesse d'un satellite rasant, 7,9&nbsp;km/s.

<details class="encadre">
<summary class="encadre-titre">Le calcul des 42 minutes</summary>

À la distance $r$ du centre, la masse qui attire croît comme $r^3$ et l'attraction décroît comme $1/r^2$, d'où ${g(r) = g\\,r/R}$. La bille du tunnel central oscille à la pulsation ${\omega = \sqrt{g/R}}$. Dans le tunnel en biais, seule compte la composante de la pesanteur le long du tunnel. Elle est proportionnelle à la distance au milieu du tunnel, avec le même coefficient $g/R$. La pulsation est donc la même.

La bille en orbite rasante a la vitesse $v$ telle que ${v^2/R = g}$&nbsp;: sa vitesse angulaire $v/R$ est encore $\omega$. Un aller dure

$$\frac{T}{2}=\pi\sqrt{\frac{R}{g}}\approx 42\text{ min}.$$

</details>

### Quarante-deux minutes, même pour une orange

Sur une planète deux fois plus grande, faite de la même matière, le tunnel est deux fois plus long. Mais la pesanteur est deux fois plus forte, et la durée ne change pas. **Elle ne dépend que de la masse volumique, pas de la taille.** Une bille lâchée dans une boule de la densité de la Terre mettrait 42&nbsp;minutes à la traverser, que cette boule ait la taille d'une planète ou celle d'une orange. Dans une boule d'eau, ce serait 99&nbsp;minutes, grande ou petite.

Retenons cette idée&nbsp;: en matière de gravitation, c'est souvent la masse volumique qui décide. Elle va revenir deux fois sur cette page.

<div class="encadre">
<div class="encadre-titre">Et dans la vraie Terre&nbsp;?</div>

La Terre n'est pas homogène&nbsp;: son noyau de fer est plus de deux fois plus dense que la moyenne, si bien que la pesanteur augmente même un peu quand on descend dans le manteau. En 2015, Alexander Klotz a refait le calcul avec un modèle réaliste de l'intérieur du globe&nbsp;: la traversée par le centre dure environ 38&nbsp;minutes au lieu de 42. Les tunnels en biais ne sont plus alors exactement synchrones.

</div>


## Freiner un satellite le fait accélérer

À 400&nbsp;km d'altitude, il reste un peu d'air. Très peu, mais assez pour freiner un satellite, jour après jour. Que devient sa vitesse&nbsp;? **Elle augmente.**

<div class="dyn-fig">
<div class="fig-titre">Deux jumeaux, dont un que l'air freine</div>
<div class="cu3-frein"></div>
<p class="dyn-cap">Les deux satellites partent ensemble. Le blanc ne rencontre pas d'air&nbsp;; le rose est freiné. Le frottement est très exagéré&nbsp;: une vraie descente prend des milliers de tours.</p>
</div>

### Une descente qui paie double

Un satellite est un objet qui tombe sans arrêt, mais assez vite pour manquer la Terre. S'il perd un peu de vitesse, il la manque d'un peu moins&nbsp;: il descend. Et en descendant, il prend de la vitesse, comme n'importe quel objet qui tombe.

Reste à savoir qui gagne, du frottement ou de la descente. La réponse est étonnamment simple. La trajectoire s'incline juste assez pour que le poids tire le satellite vers l'avant **deux fois plus fort que l'air ne le retient**. Bilan&nbsp;: tout se passe comme si l'air poussait le satellite avec la force même dont il le freine.

Pourquoi deux fois&nbsp;? Plus près de la Terre, la gravité est plus forte, et il faut tourner plus vite pour ne pas tomber. Chaque orbite a sa vitesse, et les orbites basses sont les plus rapides&nbsp;: 7,67&nbsp;km/s à 400&nbsp;km, 7,79&nbsp;km/s à 200&nbsp;km. En passant de l'une à l'autre, le satellite perd de la hauteur. La moitié de l'énergie ainsi libérée part en chaleur dans l'air. L'autre moitié lui revient en vitesse.

<div class="dyn-fig">
<div class="fig-titre">Où passe l'énergie de la chute</div>
<div class="cu-bilan"></div>
<p class="dyn-cap">Énergies pour un kilogramme de satellite parti de 400&nbsp;km d'altitude.</p>
</div>

La Station spatiale internationale perd ainsi de l'ordre de 2&nbsp;km par mois. À chaque fois, elle y gagne environ 1&nbsp;m/s. Pour la remonter, il faut allumer des moteurs qui poussent vers l'avant, et elle se retrouve plus haut, donc… **plus lente**.

<details class="encadre">
<summary class="encadre-titre">Le calcul&nbsp;: d'où vient le facteur 2</summary>

Sur une orbite circulaire de rayon $r$ autour d'une masse $M$, l'attraction fournit l'accélération $v^2/r$, d'où ${v^2 = GM/r}$. Pour un kilogramme, l'énergie cinétique est ${E\_\text{c} = GM/2r}$ et l'énergie potentielle ${E\_\text{p} = -GM/r = -2E\_\text{c}}$. L'énergie totale vaut donc

$$E = E\_\text{c} + E\_\text{p} = -E\_\text{c}.$$

Si le frottement emporte 1&nbsp;joule, $E$ diminue de 1&nbsp;joule, donc $E\_\text{c}$ **augmente** de 1&nbsp;joule, et $E\_\text{p}$ diminue de 2&nbsp;joules.

En divisant par le temps, puis par la vitesse, on passe des énergies aux forces&nbsp;: si le frottement vaut $f$, le poids tire vers l'avant avec $2f$, et la résultante est $f$ vers l'avant. Le raisonnement suppose que l'orbite reste presque circulaire, donc que le frottement est faible.

</details>

### Rattraper un satellite

Une capsule suit une station sur la même orbite, 10&nbsp;km derrière elle. Le pilote veut la rejoindre. Il vise la station et allume ses moteurs&nbsp;: que se passe-t-il&nbsp;?

<div class="dyn-fig">
<div class="fig-titre">Pour rattraper, il faut freiner</div>
<div class="cu-rattrape"></div>
<p class="dyn-cap">Vue depuis la station, qui reste au centre du repère. La Terre est en bas, les deux engins avancent vers la droite à 7,7&nbsp;km/s. Un tour de la Terre dure 92&nbsp;minutes.</p>
</div>

Poussée vers l'avant, la capsule s'approche d'abord, puis elle **monte**. Plus haut, on tourne moins vite&nbsp;: elle prend du retard et finit plus loin qu'au départ. Il faut faire le contraire&nbsp;: freiner, descendre sur une orbite plus basse et plus rapide, et doubler par-dessous. Une pichenette de 0,6&nbsp;m/s vers l'arrière suffit ici pour que la capsule arrive sur la station au bout d'un tour.

En juin 1965, l'équipage de Gemini&nbsp;4 en a fait l'expérience. James McDivitt a voulu rejoindre l'étage de sa fusée en pointant sa capsule vers lui et en poussant. Il l'a vu s'éloigner, a gaspillé son carburant et a dû renoncer.


## Forces de marée

### Pourquoi deux bourrelets

La Lune attire la mer. On comprend qu'elle la soulève du côté où elle se trouve. Mais pourquoi un second bourrelet, **du côté opposé**&nbsp;?

La Terre n'est tenue par rien&nbsp;: elle tombe vers la Lune, tout entière. Si toutes ses parties tombaient de la même façon, on ne remarquerait rien. Or le côté proche de la Lune est un peu plus attiré que le centre&nbsp;: il tombe un peu plus vite, et prend de l'avance. Le côté opposé est un peu moins attiré&nbsp;: il reste en arrière. Vue de son centre, la Terre est donc étirée **des deux côtés**.

<div class="dyn-fig">
<div class="fig-titre">Retirer ce qui est commun</div>
<div class="cu-bourrelets"></div>
<p class="dyn-cap">Les flèches montrent l'attraction de la Lune en différents points de la Terre. Le curseur leur retire peu à peu l'attraction subie par le centre. La Lune est dessinée beaucoup trop près.</p>
</div>

La force de marée est cette différence, et rien d'autre. Elle est minuscule&nbsp;: un dix-millionième de notre poids. Elle suffit pourtant à soulever l'océan, car elle s'exerce sur des milliers de kilomètres d'eau à la fois.

### La Lune, le Soleil et le mois

Le Soleil soulève lui aussi deux bourrelets, plus petits. Quand les trois astres sont alignés, à la nouvelle lune et à la pleine lune, les bourrelets s'ajoutent&nbsp;: ce sont les vives-eaux. Aux quartiers, ils se contrarient&nbsp;: ce sont les mortes-eaux.

<div class="dyn-fig">
<div class="fig-titre">Les marées au fil de la Lune</div>
<div class="cu3-marees"></div>
<p class="dyn-cap">Rien n'est à l'échelle&nbsp;: les bourrelets, de quelques décimètres, sont grossis plus d'un million de fois. Le point rouge est un port, que la rotation de la Terre fait passer d'un bourrelet à l'autre.</p>
</div>

C'est un modèle idéal, celui d'un océan profond sans continents. Les vraies marées sont des ondes qui se réfléchissent sur les côtes et s'amplifient dans certaines baies. D'où les 13&nbsp;mètres du Mont-Saint-Michel, et le jour ou deux de retard des grandes marées sur la pleine lune.

### Le match de la Lune et du Soleil

Le Soleil nous attire 180&nbsp;fois plus fort que la Lune. Pourtant, c'est la Lune qui l'emporte pour les marées. De combien&nbsp;? La réponse tient en une ligne, plutôt «&nbsp;amusante&nbsp;»&nbsp;: **le rapport des marées est le rapport des masses volumiques**.

$$\frac{F\_\text{marée,Lune}}{F\_\text{marée,Soleil}}\approx\frac{\rho\_\text{Lune}}{\rho\_\text{Soleil}}$$

Tout vient d'une coïncidence. Vus de la Terre, la Lune et le Soleil ont la même taille apparente, un demi-degré&nbsp;: c'est pour cela que les éclipses de Soleil sont parfois tout juste totales, parfois annulaires. Éloignons donc une boule en la grossissant, pour qu'elle garde toujours la même taille apparente.

<div class="dyn-fig">
<div class="fig-titre">Même taille dans le ciel, même marée</div>
<div class="cu-cone"></div>
<p class="dyn-cap">Une boule placée 389 fois plus loin que la Lune, et 389 fois plus grande, aurait à peu près la taille du Soleil. Les valeurs sont comparées à celles de la Lune.</p>
</div>

À une distance double, la boule est deux fois plus large, donc huit fois plus lourde. Mais la force de marée diminue comme le cube de la distance&nbsp;: elle est divisée par huit. Tout se compense, et il ne reste que la matière dont la boule est faite. Le Soleil, avec ses ${1{,}4\ \mathrm{g/cm^3}}$ contre ${3{,}3\ \mathrm{g/cm^3}}$ pour la Lune, produit environ 42&nbsp;% (comme par hasard) de la marée lunaire. Le calcul exact donne 46&nbsp;%, car les deux tailles apparentes ne sont pas tout à fait égales.

<details class="encadre">
<summary class="encadre-titre">Le même raisonnement en formules</summary>

L'attraction d'un astre de masse $M$ à la distance $d$ varie comme $M/d^2$. La marée est la différence d'attraction d'un bout à l'autre de la Terre&nbsp;: elle varie comme $M/d^3$. Et si les deux astres ont le même diamètre apparent, leurs distances sont dans le rapport de leurs rayons (Thalès)&nbsp;:

$$\frac{d\_\text{Lune}}{d\_\text{Soleil}}\approx\frac{r\_\text{Lune}}{r\_\text{Soleil}}$$

On peut donc remplacer les distances par les rayons&nbsp;:

$$\frac{F\_\text{marée,Lune}}{F\_\text{marée,Soleil}} =\frac{M\_\text{Lune}/d\_\text{Lune}^3}{M\_\text{Soleil}/d\_\text{Soleil}^3}\approx \frac{M\_\text{Lune}/r\_\text{Lune}^3}{M\_\text{Soleil}/r\_\text{Soleil}^3}=\frac{\rho\_\text{Lune}}{\rho\_\text{Soleil}}$$

</details>

### La Lune s'éloigne, Phobos tombe

La Terre tourne sur elle-même bien plus vite que la Lune ne tourne autour d'elle. En tournant, elle entraîne ses bourrelets, qui se retrouvent un peu **en avance** sur la Lune. Le bourrelet le plus proche tire alors la Lune vers l'avant.

<div class="dyn-fig">
<div class="fig-titre">Le bourrelet qui tire, ou qui retient</div>
<div class="cu-lune"></div>
<p class="dyn-cap">Vue du dessus du pôle Nord. Le décalage du bourrelet et la dérive de l'orbite sont très exagérés.</p>
</div>

C'est le paradoxe du satellite, à l'envers. **Tirée vers l'avant, la Lune monte et ralentit.** Elle s'éloigne de 3,8&nbsp;cm par an. En échange, elle freine la Terre&nbsp;: les jours s'allongent d'environ 2&nbsp;millièmes de seconde par siècle. Des coraux fossiles, qui portent des stries de croissance quotidiennes, montrent qu'une année comptait près de 400&nbsp;jours il y a 380&nbsp;millions d'années.

Phobos, la grosse lune de Mars, vit l'histoire inverse. Elle fait le tour de Mars en 7&nbsp;h&nbsp;39, plus vite que Mars ne tourne sur elle-même. Le bourrelet est **en retard** sur elle et la retient. Freinée, elle descend et accélère, de près de 2&nbsp;mètres par siècle. Elle ne s'écrasera sans doute jamais d'un seul bloc. Voici pourquoi.


## La limite de Roche

Une lune aussi subit des marées, celles de sa planète. Elles l'étirent, tandis que sa propre gravité la maintient en boule. Tant que la lune est loin, sa gravité gagne largement. Mais les marées grandissent très vite quand on s'approche. À une certaine distance, elles l'emportent, et **la lune se défait**.

<div class="dyn-fig">
<div class="fig-titre">Une lune de gravats trop près de sa planète</div>
<div class="cu3-roche"></div>
<p class="dyn-cap">La lune est un tas de 180&nbsp;blocs qui ne tiennent ensemble que par leur gravité. Le cercle doré marque la limite de Roche. Tous les mouvements sont calculés, chocs compris.</p>
</div>

Regardons comment elle se défait. Les blocs les plus proches de la planète sont sur une orbite plus basse, donc plus rapide&nbsp;: ils partent devant. Les plus éloignés traînent derrière. La lune s'étire en un ruban, et le ruban finit par faire le tour. **C'est un anneau.**

### Une affaire de densité, encore

Où se trouve cette limite&nbsp;? Imaginons que l'on étale la masse de la planète dans une grande boule, qui s'étendrait jusqu'à la lune. Plus la lune est loin, plus cette boule est diluée. La lune tient bon si elle est **nettement plus dense que cette planète diluée**. Pour un corps sans aucune rigidité, il faut qu'elle le soit environ 14&nbsp;fois plus.

Ni la taille de la lune, ni sa masse n'interviennent. Une grosse lune a plus de gravité, mais elle offre aussi plus de prise aux marées. Édouard Roche a trouvé cette limite en 1848&nbsp;:

<div class="bloc bloc-prop">
<div class="bloc-titre">Limite de Roche</div>

Autour d'une planète de rayon $R$, une lune fluide se disloque en deçà de la distance

$$d \approx 2{,}44\\,R\left(\frac{\rho\_\text{planète}}{\rho\_\text{lune}}\right)^{1/3},$$

mesurée depuis le centre de la planète.

</div>

À densités égales, la limite est à 2,44&nbsp;rayons. Un tas de gravats, dont les blocs se calent les uns contre les autres, résiste un peu mieux&nbsp;: celui de la figure ne se disloque que vers 2,1&nbsp;rayons.

- **Les anneaux de Saturne.** Pour de la glace autour de Saturne, la limite est à 2,2&nbsp;rayons. Les grands anneaux s'arrêtent à 2,27&nbsp;rayons. Au-delà, on trouve des lunes.
- **Phobos.** Elle est à 2,8&nbsp;rayons de Mars, alors que la limite est à 3,1&nbsp;: elle l'a déjà franchie. Elle tient par la cohésion de sa roche. Dans 30 à 50&nbsp;millions d'années, elle pourrait céder, et donner un anneau à Mars.
- **La comète Shoemaker-Levy&nbsp;9.** Passée trop près de Jupiter en 1992, elle s'est brisée en une vingtaine de morceaux, tombés l'un après l'autre sur la planète deux ans plus tard.

<div class="encadre">
<div class="encadre-titre">Et la Station spatiale&nbsp;?</div>

Elle tourne à 1,06&nbsp;rayon terrestre, bien en dessous de la limite. Elle ne se disloque pas, et nous non plus&nbsp;: les boulons, l'acier et les os sont incomparablement plus solides que la gravité de si petits objets. La limite de Roche ne concerne que ce qui tient **par son propre poids**. Cela se produit pour des corps de plusieurs centaines de kilomètres, ou pour de simples tas de cailloux.

</div>


## Le pendule de Foucault

En 1851, Léon Foucault suspend sous la coupole du Panthéon une sphère de 28&nbsp;kg au bout d'un fil de 67&nbsp;m. Le pendule oscille dans un plan, et au fil des heures ce plan tourne lentement par rapport au sol. C'est en réalité le sol qui tourne sous le pendule&nbsp;: pour la première fois, on voit tourner la Terre sans regarder le ciel.

### Le sol est un manège, plus ou moins rapide

**Au pôle Nord**, tout est clair. Le plan d'oscillation garde sa direction par rapport aux étoiles, et le sol pivote sous lui comme un manège. Il fait un tour en un jour sidéral, 23&nbsp;h&nbsp;56.

**À l'équateur**, le sol ne pivote pas&nbsp;: il bascule vers l'avant, comme la nacelle d'une grande roue qui serait soudée à la roue. Rien ne tourne sous le pendule, et son plan ne bouge pas.

**À Paris**, le sol fait un peu des deux. Seule compte la part «&nbsp;manège&nbsp;», celle qui le fait pivoter autour de la verticale. Elle est plus lente que la rotation de la Terre, et le plan met environ 31&nbsp;h&nbsp;47 à faire un tour.

<div class="dyn-fig">
<div class="fig-titre">Le sol qui pivote sous le pendule</div>
<div class="cu3-foucault"></div>
<p class="dyn-cap">D'un côté, la rotation de la Terre, en blanc, et sa part verticale, en rose. De l'autre, le pendule et le sillon qu'il laisse dans le sable. Ses battements sont très ralentis par rapport au défilement des heures.</p>
</div>

La rotation de la Terre est décrite par un vecteur $\vec\Omega$, dirigé selon l'axe des pôles. À la latitude $\lambda$, sa composante verticale vaut ${\Omega\sin\lambda}$. Le plan d'oscillation fait donc un tour complet en

$$T=\frac{23\text{ h }56}{\sin\lambda}.$$

Dans l'hémisphère Sud, $\sin\lambda$ est négatif et le plan tourne dans l'autre sens. On retrouve le même facteur dans la [force de Coriolis](../coriolis/#une-retouche-de-la-force-centrifuge)&nbsp;: c'est elle qui, pour l'observateur au sol, dévie un peu la masse du pendule à chaque oscillation.

<div class="encadre">
<div class="encadre-titre">«&nbsp;Vous êtes invités à venir voir tourner la Terre&nbsp;»</div>

Foucault fait sa première expérience en janvier 1851, dans la cave de sa maison, avec un fil de 2&nbsp;m. Le 3&nbsp;février, il invite les savants parisiens par ce carton&nbsp;: «&nbsp;Vous êtes invités à venir voir tourner la Terre, dans la salle méridienne de l'Observatoire de Paris&nbsp;». Le pendule du Panthéon, présenté au public en mars, en est la version monumentale&nbsp;: avec son fil de 67&nbsp;m, il bat en 16&nbsp;secondes, et une pointe fixée sous la sphère trace un sillon dans un lit de sable qui se décale à chaque passage.

</div>

<script src="/js/dynsys.js"></script>
<script src="/js/tqc/commun.js"></script>
<script src="/js/meca/outils.js"></script>
<script src="/js/curiosites.js"></script>
{{< script "js/curiosites3d.js" "module" >}}
