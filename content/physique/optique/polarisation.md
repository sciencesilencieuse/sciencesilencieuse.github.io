+++
title = "Polarisation"
date = 2026-12-30T12:00:00+01:00
weight = 3
csscommun = ["maths.css", "dyn.css"]
+++

<style>
#body-inner { counter-reset: sec; }
#body-inner h2 { counter-increment: sec; }
#body-inner h2:not(.sans)::before
{
    content: counter(sec);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 1.55em;
    height: 1.55em;
    margin-right: 0.55em;
    border-radius: 50%;
    background: #970E53;
    color: #fff;
    font-size: 0.62em;
    font-weight: 600;
    line-height: 1;
    vertical-align: 0.18em;
}
#body-inner h2, #body-inner h3, #lumiere-transverse { scroll-margin-top: 5rem; }
.dyn-btns button[aria-pressed="true"] { background: #E0ECF7; }
.tableau-large { overflow-x: auto; }
.tableau-large table { width: auto; min-width: 16rem; margin: 0 auto; }
#body-inner .po-photo img, #body-inner .po-photo video { display: block; width: 100%; height: auto; margin: 0 auto; border-radius: 10px; }
@media (max-width: 480px)
{
    #body-inner .anchor { display: none; }
    .bloc, .encadre { padding-left: 0.8em; padding-right: 0.8em; }
    .tableau-large table { font-size: 0.88em; }
    .tableau-large td, .tableau-large th { padding: 0.25em 0.3em; }
}
</style>

# Polarisation

Collez quelques morceaux de scotch transparent sur une vitre, placez-la entre deux polariseurs, et projetez le tout sur un écran. Des bleus, des roses et des ors apparaissent, alors que rien n'est coloré&nbsp;: ni le scotch, ni les polariseurs, ni la lampe.

<div class="schema po-photo"><img src="/scotch-ecran.jpg" alt="Disque de lumière projeté sur un écran : plages bleues et beiges, traversées de bandes magenta et de fils dorés." loading="lazy"><p class="schema-cap">Des scotchs superposés entre deux polariseurs, projetés sur un écran. Le montage est décrit <a href="#des-scotchs-qui-se-colorent">plus bas</a>, avec une version à manipuler.</p></div>

Tout vient d'un seul fait. La lumière est une onde dont le champ électrique vibre perpendiculairement à sa direction de propagation, et il reste donc un choix&nbsp;: vibrer verticalement, horizontalement, en biais, ou en tournant. Ce choix est la **polarisation**. L'œil ne la distingue presque pas, mais la matière, si&nbsp;: beaucoup de matériaux ne traitent pas de la même façon deux directions de vibration. On part de ce qui se passe dans un cristal, à l'échelle de l'électron, et tout le reste en découle.


## Dans le cristal, une direction est plus lente que l'autre

### Un électron sur des ressorts

Quand la lumière traverse un matériau transparent, son champ électrique secoue les électrons. Chacun est retenu à sa place par les liaisons avec les atomes voisins, un peu comme par des ressorts. Dans le verre, qui est désordonné, toutes les directions se valent en moyenne. Dans beaucoup de cristaux, les atomes ne sont pas disposés de la même façon dans toutes les directions, et l'électron se déplace plus facilement dans l'une que dans l'autre.

<div class="dyn-fig">
<div class="fig-titre">Un électron dans un cristal, vu dans l'axe du rayon lumineux</div>
<div class="po-ressorts"></div>
<p class="dyn-cap">En bleu, le champ de l'onde&nbsp;; en magenta, le nuage électronique. Un même champ déplace moins l'électron selon la liaison raide que selon la liaison souple.</p>
</div>

Deux directions se distinguent&nbsp;: la plus raide et la plus souple. Si le champ est selon l'une d'elles, l'électron le suit exactement. Sinon, il part de travers. Ces deux directions perpendiculaires sont les **axes propres** du cristal. Un champ quelconque est la somme de deux composantes, une selon chaque axe, et l'on peut suivre chacune séparément.

### Comment un plan d'atomes retarde la lumière

Un électron secoué rayonne à son tour. Un plan d'atomes traversé par l'onde émet donc une petite onde, de même fréquence, qui s'ajoute à celle qui l'a fait naître. On peut montrer que cette onde réémise est **en retard d'un quart de période** sur l'onde incidente. Ajouter à une oscillation une petite oscillation en retard d'un quart de période ne change presque pas son amplitude, mais la décale un peu&nbsp;:

<p>$$\cos\varphi + \beta\sin\varphi \approx \cos(\varphi - \beta) \qquad\text{pour } \beta \text{ petit.}$$</p>

Chaque plan ajoute ainsi son petit retard $\beta$, proportionnel à l'amplitude du mouvement des électrons. **Plus les électrons sont mobiles, plus l'onde prend du retard.** C'est tout ce que signifie «&nbsp;la lumière va moins vite dans la matière&nbsp;»&nbsp;: entre les atomes, elle va toujours à la vitesse $c$.

<div class="dyn-fig">
<div class="fig-titre">La même lumière, dans le même cristal, avec deux polarisations</div>
<div class="po-tranches"></div>
<p class="dyn-cap">Chaque trait vertical est un plan d'atomes, et les points sont ses électrons. En tirets gris, l'onde telle qu'elle serait sans le cristal. Le bouton montre l'onde réémise (en orangé), qui s'ajoute aux tirets gris pour donner la courbe colorée. Les retards sont très exagérés&nbsp;: dans un vrai cristal, il faut des milliers de plans.</p>
</div>

Selon l'axe souple, l'indice est grand et l'onde lente&nbsp;: c'est l'**axe lent**. Selon l'axe raide, c'est l'**axe rapide**.

<div class="bloc bloc-def">
<div class="bloc-titre">Biréfringence</div>

Un milieu est biréfringent s'il a deux indices $n\_{\mathrm{rapide}} < n\_{\mathrm{lent}}$ selon la direction du champ. Après une épaisseur $e$, la composante lente a pris sur la rapide un **retard**

<p>$$\Gamma = (n_{\mathrm{lent}} - n_{\mathrm{rapide}})\,e, \qquad\text{soit un déphasage}\qquad \delta = 2\pi\,\frac{\Gamma}{\lambda}.$$</p>

</div>

### Ce que ce retard provoque

Envoyons dans le cristal une lumière qui vibre à 45° des axes. À l'entrée, ses deux composantes sont égales et montent ensemble. Dans le cristal, l'une prend du retard. À la sortie, elles ne passent plus par leur maximum en même temps, et leur somme n'a plus de raison de rester sur la même droite.

<div class="dyn-fig">
<div class="fig-titre">Un cristal d'épaisseur réglable</div>
<div class="po-retard"></div>
<p class="dyn-cap">En bleu et en magenta, les deux composantes&nbsp;; en orangé, le champ total. En bas, le trajet de sa pointe, vu par quelqu'un qui reçoit la lumière. À la souris ou au doigt, on peut faire tout le tour de la figure&nbsp;; la flèche grise donne le sens de propagation. Un double-clic ramène la vue de départ.</p>
</div>

- **Un quart d'onde de retard** ($\Gamma = \lambda/4$)&nbsp;: quand une composante est maximale, l'autre est nulle. Le champ garde la même longueur et tourne. La polarisation est **circulaire**.
- **Une demi-onde** ($\Gamma = \lambda/2$)&nbsp;: une composante a changé de signe. La polarisation est de nouveau rectiligne, mais dans la direction **symétrique** par rapport aux axes.
- **Une onde entière**&nbsp;: tout se retrouve comme à l'entrée.
- **Entre les deux**, la pointe du champ décrit une **ellipse**.

Le cristal n'a rien absorbé et n'a rien coloré. Il a seulement changé la façon dont la lumière vibre, et l'œil ne voit rien. Il faudra un polariseur pour le révéler.


## Lames quart d'onde et demi-onde

Une **lame à retard** est une tranche de matériau biréfringent dont l'épaisseur est choisie pour donner un retard voulu.

<div class="bloc bloc-prop">
<div class="bloc-titre">Deux lames utiles</div>

- **Une lame demi-onde** transforme une polarisation rectiligne d'angle $\theta$ par rapport à un axe en une polarisation d'angle $-\theta$. Tourner la lame de 10° fait donc tourner la polarisation de 20°. Elle inverse aussi le sens d'une polarisation circulaire.
- **Une lame quart d'onde** transforme une polarisation rectiligne à 45° de ses axes en polarisation circulaire, et inversement.

</div>

<div class="dyn-fig">
<div class="fig-titre">Un polariseur et deux lames</div>
<div class="po-lames"></div>
<p class="dyn-cap">Sur chaque lame, l'axe rapide est la double flèche bleue, l'axe lent le tireté magenta. Les angles sont comptés depuis la verticale, vers la droite pour qui reçoit la lumière. On peut faire tout le tour de la figure à la souris ou au doigt&nbsp;; un double-clic ramène la vue de départ.</p>
</div>

À essayer&nbsp;:

- **Deux lames quart d'onde à 45°.** Leurs retards s'ajoutent&nbsp;: ensemble, elles font une demi-onde, et la polarisation ressort à 90°.
- **La seconde à 135°.** L'axe lent de l'une est l'axe rapide de l'autre, les retards se compensent, et la lumière ressort comme elle est entrée.
- **Une seule lame quart d'onde à 45° et un analyseur.** On peut tourner l'analyseur autant qu'on veut, il passe toujours 50&nbsp;%. À lui seul, un polariseur ne distingue pas une lumière circulaire d'une lumière naturelle. Avec une seconde lame quart d'onde, si&nbsp;: elle rend la lumière circulaire rectiligne, et l'analyseur peut alors l'éteindre.

### Comment on les fabrique

Pour du quartz, l'écart entre les deux indices est d'environ 0,009. Un quart d'onde dans le jaune ($\lambda = 589$&nbsp;nm) demande $\Gamma = 147$&nbsp;nm, donc une épaisseur de 16&nbsp;µm, trop fragile pour être taillée seule. On taille plutôt une lame plus épaisse, qui donne un nombre entier d'ondes plus un quart, ou l'on accole deux lames croisées dont les épaisseurs diffèrent de 16&nbsp;µm. Le mica se clive en feuillets assez minces pour servir directement. Les lames les plus courantes, celles des lunettes et des écrans, sont des **films de plastique étirés**&nbsp;: l'étirement aligne les longues molécules, et les électrons se déplacent mieux le long des chaînes qu'en travers. C'est aussi ce qui arrive au scotch et à la cellophane pendant leur fabrication.

Un retard $\Gamma$ donné ne fait un quart d'onde que pour une seule longueur d'onde. C'est un défaut pour un instrument, et c'est l'origine des couleurs du scotch.


## Le rayon qui n'obéit pas à la loi de Descartes

Posez un cristal de calcite sur une page&nbsp;: tout ce qui est écrit dessous est double. Rasmus Bartholin l'a décrit en 1669. En tournant le cristal, une des images reste en place, l'**image ordinaire**, et l'autre tourne autour d'elle&nbsp;: c'est l'**image extraordinaire**, formée par des rayons anormaux.

<div class="dyn-fig">
<div class="fig-titre">Une page sous un cristal de calcite</div>
<div class="po-calcite"></div>
<p class="dyn-cap">Faites glisser le cristal sur la page, et tournez-le par sa poignée blanche. Le polariseur tourne par les deux repères de son cercle magenta, qui donnent la direction transmise&nbsp;: chaque image s'éteint tour à tour, à 90° l'une de l'autre. Les deux images sont donc polarisées, perpendiculairement. Le décalage est à l'échelle de l'épaisseur du cristal.</p>
</div>

La surprise est que le rayon extraordinaire est dévié **même quand il arrive droit sur la face**. La loi de Descartes l'interdit, puisqu'elle donne un angle de réfraction nul pour une incidence nulle.

L'explication est dans la première animation de cette page. La calcite a une direction particulière, l'**axe optique**, et la mobilité des électrons n'est pas la même le long de cet axe et perpendiculairement à lui. Cette direction vient de la forme de ses ions.

Partons du sel de cuisine&nbsp;: un cube où alternent deux sortes d'ions. Remplaçons le sodium par du calcium $\mathrm{Ca^{2+}}$ et le chlore par des ions carbonate $\mathrm{CO\_3^{2-}}$. Un ion chlorure est une boule, mais un ion carbonate est **plat**&nbsp;: un atome de carbone au centre d'un triangle de trois oxygènes. Tous ces triangles sont parallèles, et le cube s'aplatit perpendiculairement à eux, le long d'une de ses grandes diagonales. Chacune de ses faces devient un losange&nbsp;: c'est la forme du cristal posé sur la page, et la diagonale écrasée est l'axe optique.

<div class="dyn-fig">
<div class="fig-titre">Des ions plats, tous parallèles</div>
<div class="po-ions"></div>
<p class="dyn-cap">Faites tourner le bloc à la souris ou au doigt&nbsp;; un double-clic ramène la vue de départ. Les distances et les angles sont ceux de la vraie calcite&nbsp;: une arête mesure 0,64&nbsp;nanomètre. Seule la taille des boules est réduite, pour que l'on voie à travers. Les deux flèches croisées sont les polarisations possibles d'un rayon qui vient vers nous, d'autant plus longues que les électrons y répondent bien (l'écart est très exagéré).</p>
</div>

Les électrons sont plus mobiles dans le plan des ions. Le champ de la lumière décale les électrons de chaque oxygène, qui devient un petit dipôle et agit sur ses deux voisins. Si le champ est dans le plan du triangle, les trois oxygènes se renforcent en moyenne. S'il lui est perpendiculaire, les trois dipôles sont côte à côte et se contrarient. William Lawrence Bragg a retrouvé ainsi les deux indices de la calcite en 1924, à partir de la position des atomes et de la réponse de chacun.

- **Si le champ est perpendiculaire à l'axe optique**, l'électron suit le champ. L'onde a le même indice $n\_o = 1{,}658$ dans toutes les directions, comme dans du verre. C'est le rayon ordinaire.
- **Si le champ est en biais par rapport à l'axe**, l'électron oscille **de travers**. Or un électron ne rayonne pas le long de sa propre direction d'oscillation, et il rayonne au maximum perpendiculairement à elle. L'énergie part donc un peu de côté.

Huygens avait trouvé en 1690 la construction géométrique qui rend compte de ce rayon&nbsp;: chaque point de la face émet une ondelette, et la nouvelle onde est la surface tangente à toutes les ondelettes. Pour le rayon extraordinaire, les ondelettes ne sont pas des sphères mais des **ellipsoïdes**, car la vitesse dépend de la direction.

<div class="dyn-fig">
<div class="fig-titre">Les ondelettes de Huygens dans la calcite</div>
<div class="po-huygens"></div>
<p class="dyn-cap">À gauche, des ondelettes circulaires&nbsp;: leur tangente commune avance tout droit. À droite, des ellipses inclinées&nbsp;: leur tangente commune reste parallèle à la face, mais elle les touche <b>sur le côté</b>, et le rayon joint le centre de l'ondelette à ce point de contact. Les angles sont ceux de la vraie calcite.</p>
</div>

Les fronts d'onde restent donc parallèles à la face, et ils obéissent à la loi de Descartes. C'est le rayon, le trajet de l'énergie, qui ne leur est plus perpendiculaire. Dans un morceau de calcite naturel, l'axe optique est à environ 45° de la normale à la face, et l'écart vaut un peu plus de 6°&nbsp;: les deux images sont séparées d'environ un dixième de l'épaisseur du cristal.

Quand l'axe optique est dans la face, il n'y a plus de déviation, seulement deux vitesses différentes&nbsp;: c'est ainsi que l'on taille une lame à retard. **Rayon extraordinaire et lame quart d'onde sont le même phénomène, vu sous deux angles.**

<div class="encadre" id="lumiere-transverse">
<div class="encadre-titre">Deux lumières incapables de s'éteindre</div>

Comment a-t-on su que la lumière vibre perpendiculairement à son trajet&nbsp;? Grâce à ces deux images. En 1816, Augustin Fresnel et François Arago placent un cristal de calcite devant un point lumineux. Ils obtiennent deux sources jumelles, dont les lumières se croisent un peu plus loin. Elles devraient former des franges, brillantes là où les deux vibrations s'ajoutent, sombres là où elles s'opposent. Or ils n'en voient pas «&nbsp;la plus légère trace, même avec une loupe&nbsp;».

Si la lumière vibrait le long de son trajet, comme le son, les deux vibrations se feraient sur la même droite, et elles s'annuleraient par endroits. Mais deux vibrations perpendiculaires ne peuvent jamais s'annuler. D'après Pythagore, le carré de leur somme est la somme de leurs carrés, quel que soit le retard de l'une sur l'autre&nbsp;: l'éclairement est le même partout. Et comme il n'y a aucune frange, même pâle, il ne reste aucune part de vibration le long du trajet. **La lumière est entièrement transverse.**

La conclusion fait peur. À l'époque, on pense que la lumière est portée par un fluide très subtil, l'éther. Or un fluide ne transmet dans sa masse que des vibrations longitudinales&nbsp;: il faudrait un éther rigide comme un solide, que les planètes traversent pourtant sans ralentir. Arago racontera plus tard qu'il n'avait pas eu le courage de publier une telle idée. Fresnel la publie donc seul, en 1821.

L'éther a disparu depuis, la transversalité est restée. La théorie quantique des champs la retrouve par un tout autre chemin, sans cristal ni franges&nbsp;: le champ de la lumière y a quatre composantes, et une symétrie n'en laisse que deux, perpendiculaires au trajet ([Combien de polarisations&nbsp;?](../../tqc/gifted_amateur/tqc5/#combien-de-polarisations)).

</div>


## Fabriquer de la lumière polarisée

La lumière du Soleil ou d'une lampe est émise par un très grand nombre d'atomes indépendants&nbsp;: sa direction de vibration change au hasard, des milliards de fois par seconde. Un **polariseur** ne laisse passer qu'une direction. Il en existe plusieurs sortes, et elles exploitent toutes la même chose&nbsp;: des électrons qui ne peuvent pas répondre de la même façon dans toutes les directions.

### Une grille de fils

Prenons des fils métalliques parallèles, plus serrés que la longueur d'onde. Les électrons s'y déplacent librement dans la longueur, presque pas en largeur. Un champ parallèle aux fils les met en mouvement&nbsp;: ils réfléchissent l'onde et en absorbent une partie, comme un miroir. Un champ perpendiculaire aux fils n'y peut presque rien, et il passe.

<div class="dyn-fig">
<div class="fig-titre">Ce qui traverse une grille</div>
<div class="po-grille"></div>
<p class="dyn-cap">Les électrons (en magenta) courent le long des fils sous l'effet de la composante verticale du champ, qui est arrêtée. L'onde réfléchie n'est pas dessinée. On tourne la scène à la souris ou au doigt&nbsp;; un double-clic ramène la vue de départ.</p>
</div>

**La lumière transmise vibre donc perpendiculairement aux fils.** C'est le contraire de l'image souvent donnée, celle d'une corde qui oscille entre les barreaux d'une clôture&nbsp;: la corde passe entre les barreaux quand elle vibre le long d'eux, l'onde lumineuse quand elle vibre en travers.

Pour les micro-ondes, une grille de cuisine à barreaux parallèles suffit. Pour la lumière visible, il faut des fils espacés d'une centaine de nanomètres, que l'on sait graver depuis les années 2000.

### Un film étiré&nbsp;: le Polaroid

Edwin Land, étudiant de 19 ans, dépose en 1929 un brevet pour le premier polariseur en feuille, un plastique rempli de cristaux microscopiques alignés. La version qui s'est imposée, mise au point une dizaine d'années plus tard, est une grille à l'échelle des molécules. On chauffe un film d'alcool polyvinylique, on l'étire jusqu'à plusieurs fois sa longueur, ce qui aligne ses chaînes, puis on le trempe dans une solution d'iode. L'iode s'accroche en chaînes le long de celles du polymère, et des électrons peuvent s'y déplacer. **Les chaînes d'iode sont les fils**&nbsp;: le champ parallèle à l'étirement est absorbé, le champ perpendiculaire passe. Presque tous les polariseurs que l'on rencontre, lunettes, écrans, filtres photo, sont faits ainsi.

### Un prisme de calcite

Le rayon ordinaire et le rayon extraordinaire sont polarisés tous les deux. Il suffit de se débarrasser de l'un. William Nicol coupe en 1828 un cristal de calcite en biais et le recolle avec une résine d'indice 1,55 environ, compris entre les indices des deux rayons. L'ordinaire arrive de l'indice le plus grand vers un plus petit, sous un angle rasant&nbsp;: il est totalement réfléchi. L'extraordinaire traverse.

<div class="schema"><div class="sch-wrap"><div class="sch-fig" style="--w:420px"><svg viewBox="0 0 330 140" role="img" aria-label="Prisme de Nicol : deux morceaux de calcite collés. Le rayon ordinaire est réfléchi totalement par la colle, le rayon extraordinaire traverse."><polygon points="50,34 236,34 280,106 94,106" fill="#DDF0F6" stroke="#0E7490" stroke-width="1.6"/><line x1="236" y1="34" x2="94" y2="106" stroke="#B8680A" stroke-width="3"/><path d="M8 70H72" stroke="#64748B" stroke-width="2.6"/><path d="M72 70L159 73L318 73" fill="none" stroke="#970E53" stroke-width="2.4"/><path d="M72 70L148.500 78.400L174 34L190 8" fill="none" stroke="#0B4F7C" stroke-width="2.4"/><path d="M322 73l-10 -4.500v9z" fill="#970E53"/><path d="M193 3l-8.500 6.500 7.500 4.500z" fill="#0B4F7C"/><g stroke="#970E53" stroke-width="2"><path d="M292 66V80M302 66V80"/></g><g fill="#0B4F7C"><circle cx="157" cy="63.600" r="3"/><circle cx="166" cy="48" r="3"/></g></svg><span class="sch-l" style="left:88%;top:38%;color:#970E53">extraordinaire</span><span class="sch-l" style="left:70%;top:7%;color:#0B4F7C">ordinaire</span><span class="sch-l" style="left:27%;top:88%;color:#B8680A">résine</span></div></div><p class="schema-cap">Un prisme de Nicol. Les points indiquent un champ perpendiculaire à la figure, les traits un champ dans son plan.</p></div>

Les prismes de Glan, qui en descendent, sont toujours utilisés quand il faut une polarisation très pure ou que le faisceau est puissant&nbsp;: la lumière rejetée sort sur le côté, au lieu de chauffer un film.

### Le reflet

En 1808, Étienne-Louis Malus regarde à travers un cristal de calcite le reflet du soleil couchant sur les fenêtres du palais du Luxembourg. En tournant le cristal, il voit une des deux images s'affaiblir presque jusqu'à disparaître. Une simple réflexion sur du verre avait polarisé la lumière.

La lumière réfléchie est émise par les électrons du verre, que le rayon réfracté fait osciller. Un électron n'émet rien dans la direction de son oscillation. Si le rayon réfléchi doit partir exactement dans cette direction, il n'existe pas.

<div class="dyn-fig">
<div class="fig-titre">Réflexion sur le verre</div>
<div class="po-brewster"></div>
<p class="dyn-cap">En orangé, les électrons du verre, qui oscillent perpendiculairement au rayon réfracté. Autour du premier, l'anneau montre ce qu'il émet dans chaque direction&nbsp;: beaucoup sur les côtés, rien le long de son oscillation (en tirets). À l'angle de Brewster, le rayon réfléchi tombe dans ce creux et s'éteint, pour cette polarisation seulement. On tourne la scène à la souris ou au doigt.</p>
</div>

<div class="bloc bloc-prop">
<div class="bloc-titre">Angle de Brewster</div>

Le rayon réfléchi est entièrement polarisé, perpendiculairement au plan d'incidence, quand il est perpendiculaire au rayon réfracté. L'angle d'incidence vérifie alors

<p>$$\tan i_B = n.$$</p>

Cela donne 56° pour le verre et 53° pour l'eau.

</div>

En effet, si les deux rayons sont perpendiculaires, $r = 90° - i\_B$, et la loi de Descartes $\sin i\_B = n\sin r = n\cos i\_B$ donne le résultat. Le reflet d'une route mouillée ou d'un lac vibre donc surtout à l'**horizontale**.

### Une lumière circulaire

Il n'existe pas de grille en spirale simple&nbsp;: on met un polariseur rectiligne, puis une lame quart d'onde à 45°. **L'ordre compte.** Dans ce sens, l'ensemble fabrique de la lumière circulaire. Dans l'autre, il laisse passer une lumière circulaire d'un sens et arrête l'autre&nbsp;: la lame la rend rectiligne, et le polariseur trie.

La nature a trouvé une solution d'un seul bloc. La carapace de certains scarabées, comme *Chrysina gloriosa*, est faite de couches de fibres dont la direction tourne régulièrement, comme un escalier en colimaçon. Elle ne réfléchit que la lumière circulaire gauche&nbsp;: à travers un filtre circulaire droit, le scarabée vert brillant devient sombre.

<div class="tableau-large">

| Polariseur | Ce qui trie | Ce qui passe |
|:--|:--|:--|
| grille de fils | électrons libres le long des fils | champ perpendiculaire aux fils |
| film Polaroid | électrons mobiles le long des chaînes d'iode | champ perpendiculaire à l'étirement |
| prisme de calcite | deux indices, une réflexion totale | rayon extraordinaire |
| reflet à 56° | un électron n'émet pas le long de son oscillation | champ parallèle à la surface |
| polariseur circulaire | film Polaroid et lame quart d'onde | un seul sens de rotation |

</div>


## Trois polariseurs font mieux que deux

Un polariseur garde la composante du champ selon sa direction&nbsp;: si le champ fait un angle $\theta$ avec elle, l'amplitude est multipliée par $\cos\theta$, et l'intensité par $\cos^2\theta$. C'est la **loi de Malus**. Deux polariseurs croisés ne laissent donc rien passer.

Glissez maintenant un troisième polariseur **entre** les deux. On ajoute un filtre, et la lumière revient.

<div class="dyn-fig">
<div class="fig-titre">Trois polariseurs à la suite</div>
<div class="po-trois"></div>
<p class="dyn-cap">En bas, l'état de la lumière après chaque polariseur, en pourcentage de la lumière naturelle reçue.</p>
</div>

Un polariseur n'est pas un simple filtre qui retire de la lumière&nbsp;: il en **change la direction de vibration**. Après $P\_2$, la lumière vibre à 45°, et elle a de nouveau une composante selon $P\_3$. Il reste $\frac12\times\frac12\times\frac12 = 12{,}5$&nbsp;%.

Avec davantage de polariseurs intermédiaires, chacun tourné un peu plus que le précédent, la perte diminue. En partageant les 90° en dix étapes de 9°, il reste après le premier $(\cos^2 9°)^{10} \approx 78$&nbsp;% de la lumière. À la limite, la polarisation tourne de 90° sans aucune perte. Le même calcul, photon par photon, est au cœur des [expériences d'Alice et Bob](../../quantique/epr/).


## Des lunettes

### Contre les reflets

Les verres des lunettes de soleil polarisées sont des films Polaroid qui ne laissent passer que le champ **vertical**. Ils arrêtent la moitié de la lumière ambiante, mais la plus grande partie des reflets sur l'eau, la route ou un capot de voiture, qui vibrent à l'horizontale. On voit alors le fond du lac. Penchez la tête de 90°, et les reflets reviennent.

Ces lunettes jouent des tours. L'écran d'un téléphone émet une lumière polarisée&nbsp;: tournez-le devant vos lunettes, et sur certains modèles il devient noir. Les vitres trempées des voitures se couvrent de taches régulières, celles des contraintes figées pendant leur fabrication.

### Au cinéma en relief

Pour voir en relief, chaque œil doit recevoir sa propre image. Les deux images sont projetées sur le même écran, avec des polarisations différentes, et chaque verre ne laisse passer que la sienne. L'écran est métallisé, car un écran blanc ordinaire mélange les polarisations.

La première solution est de prendre deux directions perpendiculaires. Elle a un défaut&nbsp;: il faut garder la tête droite.

<div class="dyn-fig">
<div class="fig-titre">Pencher la tête au cinéma</div>
<div class="po-cinema"></div>
<p class="dyn-cap">Sur l'écran, les deux images sont superposées, avec un décalage qui dépend de la distance de l'objet. L'image fantôme qui apparaît quand on penche la tête vient de l'autre œil.</p>
</div>

La seconde solution, celle des lunettes RealD, est d'utiliser les deux **sens de rotation**. Une rotation vers la droite reste une rotation vers la droite, que l'on penche la tête ou non. Chaque verre est un polariseur circulaire monté à l'envers.

<div class="schema"><div class="sch-row wrap"><span>lumière de l'écran</span><span class="sch-arr">⟶</span><span class="sch-box g">lame quart d'onde</span><span class="sch-arr">⟶</span><span class="sch-box">film Polaroid</span><span class="sch-arr">⟶</span><span>œil</span></div><p class="schema-cap">Un verre de lunettes polarisées circulairement. La lame transforme les deux lumières circulaires en deux lumières rectilignes perpendiculaires, et le film en garde une. L'autre verre est identique, avec une lame tournée de 90°.</p></div>

L'image est projetée par un seul appareil, qui montre très vite et tour à tour les vues gauche et droite. Devant l'objectif, une cellule à cristaux liquides inverse le sens de rotation à chaque image. Gardez ces lunettes&nbsp;: ce sont deux polariseurs circulaires gratuits, et elles servent dans la suite.


## Des expériences étonnantes

### L'œil qui ne se voit pas dans le miroir

Mettez des lunettes de cinéma en relief circulaires, placez-vous devant un miroir, et **fermez un œil**. Vous vous attendez à voir votre œil ouvert. C'est l'inverse&nbsp;: devant l'œil ouvert, le verre est noir, et l'on voit très bien l'œil fermé.

<div class="dyn-fig">
<div class="fig-titre">Devant le miroir, un œil fermé</div>
<div class="po-miroir"></div>
<p class="dyn-cap">En haut, ce que voit l'œil ouvert. En bas, le trajet de la lumière qui sort de chaque verre, se réfléchit et revient vers l'œil ouvert. Les flèches tournantes sont vues par quelqu'un qui reçoit la lumière.</p>
</div>

Suivons la lumière qui éclaire l'œil ouvert et ressort par son verre. Elle traverse le film, puis la lame&nbsp;: elle sort circulaire, par exemple dans le sens horaire. **Le miroir ne change pas le sens dans lequel le champ tourne dans l'espace, mais il renvoie la lumière en arrière.** Pour qui la reçoit, elle tourne maintenant dans l'autre sens, comme une aiguille de montre vue de derrière le cadran. Elle se présente à son propre verre avec le mauvais sens de rotation, et elle est arrêtée. La lumière sortie de l'autre verre était antihoraire&nbsp;: elle revient horaire, et passe.

Avec des lunettes à polarisations rectilignes croisées, le miroir ne change rien à la direction de vibration, et le résultat s'inverse&nbsp;: l'œil ouvert se voit, et c'est le verre de l'œil fermé qui est noir. **Un miroir suffit donc à savoir quel genre de lunettes on a.**

La même expérience se fait avec une pièce de monnaie. Posez un verre dessus, dans le sens où on le porte, l'extérieur contre la pièce&nbsp;: le métal paraît presque noir. Retournez le verre&nbsp;: la pièce est claire.

### Des scotchs qui se colorent

Voici le montage de la photo du début de page.

<div class="schema"><div class="sch-fig" style="--w:760px"><svg viewBox="0 0 760 236" role="img" aria-label="Montage vu de côté : lanterne, condenseur, polariseur sur lequel sont collés les scotchs, lentille de projection, analyseur, écran."><line x1="10" y1="207" x2="640" y2="207" stroke="#94A3B8" stroke-width="3" stroke-linecap="round"/><path d="M92 100L176 74V126ZM176 74L268 80V120L176 126ZM268 80L404 97V103L268 120Z" fill="#FCE9A9" opacity="0.85"/><path d="M404 97L520 84V116L404 103ZM520 84L706 44V156L520 116Z" fill="#E9DDF2" opacity="0.8"/><rect x="22" y="62" width="84" height="76" rx="4" fill="#1F2937"/><path d="M34 56H94" stroke="#1F2937" stroke-width="7" stroke-dasharray="7 5"/><circle cx="84" cy="100" r="9" fill="#FFE27A" stroke="#F0B429" stroke-width="2"/><rect x="102" y="82" width="7" height="36" fill="#FCE9A9"/><path d="M40 138V206M88 138V206" stroke="#475569" stroke-width="3"/><path d="M176 140V196M176 180L163 206M176 180L189 206" fill="none" stroke="#475569" stroke-width="3" stroke-linecap="round"/><ellipse cx="176" cy="100" rx="11.9" ry="44" fill="#334155"/><ellipse cx="176" cy="100" rx="6.5" ry="24" fill="#FFF6D6"/><path d="M176 74Q188 100 176 126Q164 100 176 74Z" fill="#BFE0EE" stroke="#0E7490" stroke-width="1.4"/><path d="M262 140V196M262 180L249 206M262 180L275 206" fill="none" stroke="#475569" stroke-width="3" stroke-linecap="round"/><ellipse cx="262" cy="100" rx="11.9" ry="44" fill="#334155"/><ellipse cx="262" cy="100" rx="6.5" ry="24" fill="#FFF6D6"/><path d="M258 84V116M262 78V122M266 84V116" stroke="#0B4F7C" stroke-width="1.6"/><path d="M253 142L243 170" stroke="#CBD5E1" stroke-width="5" stroke-linecap="round"/><g transform="translate(284 100)"><ellipse rx="7.500" ry="26" fill="#EAF5FA" stroke="#0E7490" stroke-width="1.3"/><path d="M-5 -15L6 9M-6 12L6 -14M-7 -2L7 3" stroke="#C98F5A" stroke-width="4" opacity="0.8"/></g><path d="M404 136V196M404 180L391 206M404 180L417 206" fill="none" stroke="#475569" stroke-width="3" stroke-linecap="round"/><ellipse cx="404" cy="100" rx="10.8" ry="40" fill="#94A3B8"/><ellipse cx="404" cy="100" rx="3.8" ry="14" fill="#FFF6D6"/><path d="M404 84Q413 100 404 116Q395 100 404 84Z" fill="#BFE0EE" stroke="#0E7490" stroke-width="1.4"/><path d="M520 140V196M520 180L507 206M520 180L533 206" fill="none" stroke="#475569" stroke-width="3" stroke-linecap="round"/><ellipse cx="520" cy="100" rx="11.9" ry="44" fill="#334155"/><ellipse cx="520" cy="100" rx="6.5" ry="24" fill="#FFF6D6"/><path d="M514.500 92H525.500M513.600 100H526.400M514.500 108H525.500" stroke="#970E53" stroke-width="1.6"/><path d="M527 60L538 30" stroke="#C0392B" stroke-width="5" stroke-linecap="round"/><rect x="700" y="18" width="9" height="168" fill="#E2E8F0" stroke="#64748B" stroke-width="1.4"/><ellipse cx="700" cy="100" rx="13" ry="56" fill="#E7CDB0"/><clipPath id="po-ec"><ellipse cx="700" cy="100" rx="13" ry="56"/></clipPath><g clip-path="url(#po-ec)"><path d="M680 30H704L694 120L680 130Z" fill="#3E7CA8"/><path d="M702 60L716 128" stroke="#C23B86" stroke-width="5"/><path d="M684 90L716 70M690 40L700 150" stroke="#EADFA0" stroke-width="2"/></g><circle cx="64" cy="224" r="11" fill="#fff" stroke="#334155" stroke-width="1.6"/><text x="64" y="228.6" text-anchor="middle" font-size="13.5" font-weight="600" fill="#334155" font-family="Work Sans,Helvetica,Arial,sans-serif">1</text><circle cx="176" cy="224" r="11" fill="#fff" stroke="#334155" stroke-width="1.6"/><text x="176" y="228.6" text-anchor="middle" font-size="13.5" font-weight="600" fill="#334155" font-family="Work Sans,Helvetica,Arial,sans-serif">2</text><circle cx="270" cy="224" r="11" fill="#fff" stroke="#334155" stroke-width="1.6"/><text x="270" y="228.6" text-anchor="middle" font-size="13.5" font-weight="600" fill="#334155" font-family="Work Sans,Helvetica,Arial,sans-serif">3</text><circle cx="404" cy="224" r="11" fill="#fff" stroke="#334155" stroke-width="1.6"/><text x="404" y="228.6" text-anchor="middle" font-size="13.5" font-weight="600" fill="#334155" font-family="Work Sans,Helvetica,Arial,sans-serif">4</text><circle cx="520" cy="224" r="11" fill="#fff" stroke="#334155" stroke-width="1.6"/><text x="520" y="228.6" text-anchor="middle" font-size="13.5" font-weight="600" fill="#334155" font-family="Work Sans,Helvetica,Arial,sans-serif">5</text><circle cx="704" cy="204" r="11" fill="#fff" stroke="#334155" stroke-width="1.6"/><text x="704" y="208.6" text-anchor="middle" font-size="13.5" font-weight="600" fill="#334155" font-family="Work Sans,Helvetica,Arial,sans-serif">6</text></svg></div><p class="schema-cap">1.&nbsp;lanterne&nbsp;; 2.&nbsp;condenseur, qui concentre la lumière&nbsp;; 3.&nbsp;polariseur, suivi de la plaque où sont collés les scotchs&nbsp;; 4.&nbsp;lentille de projection, qui forme l'image des scotchs sur l'écran&nbsp;; 5.&nbsp;second polariseur, ou analyseur&nbsp;; 6.&nbsp;écran. Les deux polariseurs tournent grâce à un petit levier.</p></div>

<div class="schema po-photo" style="max-width: 34rem"><img src="/scotch-montage.jpg" alt="Le banc d'optique dans la pénombre : une lanterne, quatre supports alignés et, au fond, l'écran où apparaissent les couleurs." loading="lazy"><p class="schema-cap">Le montage réel.</p></div>

<div class="schema po-photo" style="max-width: 34rem"><video src="/scotch-film.mp4" poster="/scotch-film.jpg" width="960" height="720" controls loop muted playsinline preload="none" aria-label="Le disque projeté sur l'écran change de couleurs pendant qu'on tourne un polariseur."></video><p class="schema-cap">L'écran pendant qu'on tourne un polariseur (29 s, sans son). Les scotchs, eux, ne bougent pas.</p></div>

Sans vidéoprojecteur ni lanterne, un écran d'ordinateur blanc remplace la lampe et le premier polariseur, et des lunettes de soleil polarisées servent d'analyseur. Étirez du scotch transparent ou de la cellophane, superposez les couches dans des directions différentes, et regardez.

<div class="dyn-fig">
<div class="fig-titre">Coller des scotchs entre deux polariseurs</div>
<div class="po-scotch"></div>
<p class="dyn-cap">Les couleurs sont calculées, longueur d'onde par longueur d'onde. Touchez une bande pour la choisir, puis faites-la glisser, ou tournez-la par sa poignée blanche. Le petit cercle vise le point dont on lit le spectre.</p>
</div>

Une couche de scotch est une lame à retard. Son retard $\Gamma$, de l'ordre de quelques centaines de nanomètres, est à peu près le même pour toutes les couleurs, mais il ne représente pas la même fraction de leur longueur d'onde. Prenons deux couches de 330&nbsp;nm, soit 660&nbsp;nm de retard, entre deux polariseurs croisés. C'est une onde entière pour le rouge de 660&nbsp;nm&nbsp;: il sort comme il est entré, et l'analyseur l'arrête. C'est une onde et demie pour le bleu de 440&nbsp;nm&nbsp;: sa polarisation a tourné, et il passe. La zone paraît **bleue**, parce qu'on a retiré le rouge du blanc.

<div class="bloc bloc-prop">
<div class="bloc-titre">Une lame entre deux polariseurs</div>

Avec une lame de retard $\Gamma$ dont les axes sont à l'angle $\theta$ du polariseur, la part transmise de chaque longueur d'onde est

<p>$$T_{\text{croisés}} = \sin^2(2\theta)\,\sin^2\frac{\pi\,\Gamma}{\lambda}, \qquad T_{\text{parallèles}} = 1 - T_{\text{croisés}}.$$</p>

</div>

- **Tournez l'analyseur de 90°**&nbsp;: chaque couleur est remplacée par sa **complémentaire**, puisque la somme des deux est la lumière blanche.
- **Superposez deux bandes parallèles**&nbsp;: les retards s'ajoutent, et la couleur change. Croisez-les à 90°&nbsp;: ils se compensent.
- **Alignez une bande sur l'un des polariseurs**&nbsp;: elle devient invisible, car la lumière n'a qu'une composante.

**Dans le film de l'écran, la grande plage du haut passe par toutes les teintes**&nbsp;: magenta, violet, bleu, vert, jaune, orange, puis de nouveau magenta. Une lame seule en est incapable. La formule de l'encadré, étendue à toutes les directions de l'analyseur, ne donne que deux teintes complémentaires, plus ou moins pâles. Il faut au moins deux lames **dont les axes ne sont pas alignés**. La première donne à chaque couleur sa propre ellipse, et la seconde en change l'orientation, différemment pour chaque couleur. À la sortie, chaque couleur a donc sa direction préférée, et l'analyseur les sélectionne l'une après l'autre. Le bouton *Comme dans le film* le reproduit&nbsp;: en haut, deux couches de plus, tournées de 30°, et les teintes défilent. En bas, sans elles, la plage passe d'une couleur à sa complémentaire, et rien d'autre.

François Arago découvre ces couleurs en 1811, avec une lame de mica et la lumière du ciel. Leur explication par Fresnel, une dizaine d'années plus tard, imposera l'idée que la lumière est une [vibration transversale](#lumiere-transverse).

Avec des ciseaux et de la patience, on en fait des tableaux. Il suffit d'un écran, de lunettes de soleil polarisées et de ruban adhésif transparent. Le physicien Aaron Slepkov montre comment s'y prendre (4&nbsp;min, en anglais)&nbsp;:

{{< youtube-plus id="t3slsxLNCa4" ratio="16x9" width="800" shadow="true" rounded="true" >}}

Un autre de ses tableaux, inspiré de Kandinsky, est filmé dans [un article de la revue *Physics*](https://physics.aps.org/articles/v15/147). Quand il incline la feuille, les couleurs changent encore&nbsp;: la lumière traverse le ruban en biais, et le retard n'est plus le même.

### Un rapporteur qui raconte sa fabrication

Remplacez les scotchs par un objet en plastique transparent, un rapporteur, une règle ou un couvert jetable. Personne n'y a collé de lame à retard, et pourtant il se couvre de couleurs.

<div class="schema po-photo"><div style="position: relative"><img src="/rapporteur-polarise.jpg" alt="Un rapporteur en plastique tenu entre deux polariseurs croisés : fond noir, arc gris-bleu, franges jaunes, magenta et bleues autour du centre et un trait coloré entre les graduations 40 et 45." loading="lazy"><svg viewBox="0 0 1024 768" aria-hidden="true" style="position: absolute; inset: 0; width: 100%; height: 100%"><rect x="480" y="38" width="200" height="160" rx="12" fill="none" stroke="#fff" stroke-width="4"/></svg></div><p class="schema-cap">Un rapporteur entre deux polariseurs croisés. Le cadre blanc est agrandi ci-dessous.</p></div>

Le plastique est injecté fondu dans un moule froid. L'écoulement étire ses longues molécules, et le refroidissement les fige avant qu'elles aient pu se détendre. Il reste dans la matière des alignements et des tensions, donc de la biréfringence&nbsp;: **chaque point du rapporteur est une petite lame**, avec son retard et ses axes.

- **Les teintes mesurent le retard.** Quand il augmente, on passe du noir au gris, puis au blanc (vers 250&nbsp;nm), au jaune (400), au magenta (500) et au bleu (600). Les franges serrées autour du centre signalent donc une matière très contrainte, l'arc gris-bleu une matière plus tranquille.
- **Le noir a deux sens.** Le retard est nul, ou les axes sont alignés sur les polariseurs&nbsp;: c'est le facteur $\sin^2(2\theta)$ de l'encadré, nul à 0° et à 90°, maximal à 45°. Pour trancher, on tourne le rapporteur&nbsp;: les plages sombres du second genre se déplacent.

**Reste ce trait coloré, près de la graduation 45.** Il n'a rien à voir avec l'angle de 45° de la formule, car il reste à la même graduation quand on tourne le rapporteur. Il est donc inscrit dans la matière. Le rapporteur a un trou, et le plastique fondu a dû le contourner des deux côtés. Les deux courants, déjà refroidis en surface, se sont rejoints là, et se sont soudés sans bien se mélanger. C'est une **ligne de soudure**. On en voit une semblable sur un [rapporteur photographié à Cambridge](https://www.doitpoms.ac.uk/miclib/full_record.php?id=575).

<div class="schema"><div class="sch-wrap"><div class="sch-card" style="--w:300px"><p class="sch-h">la rencontre, agrandie</p><img src="/rapporteur-soudure.jpg" alt="Détail : du blanc au jaune, puis au magenta et au bleu, en quelques millimètres." loading="lazy" style="display: block; width: 100%; height: auto; margin: 0; border-radius: 8px"></div><div class="sch-card" style="--w:300px"><p class="sch-h">le trajet du plastique</p><svg viewBox="0 0 300 200" role="img" aria-label="Le plastique fondu entre près de l'extrémité 180, contourne le vide central par l'arc et par la base, et les deux courants se rejoignent vers 43 degrés."><defs><marker id="po-fl" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4.2" markerHeight="4.2" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#0B4F7C"/></marker></defs><path d="M30 150A120 120 0 0 1 270 150V178H30ZM62 150H238A88 88 0 0 0 62 150Z" fill="#DDEAF3" fill-rule="evenodd" stroke="#64748B" stroke-width="1.6" stroke-linejoin="round"/><path d="M254 146A104 104 0 0 0 84 69.600" fill="none" stroke="#0B4F7C" stroke-width="4" marker-end="url(#po-fl)"/><path d="M240 164H60Q46 164 46 148A104 104 0 0 1 64 90.500" fill="none" stroke="#0B4F7C" stroke-width="4" marker-end="url(#po-fl)"/><path d="M59 65L88 92.300" stroke="#970E53" stroke-width="4.500" stroke-linecap="round"/><circle cx="254" cy="163" r="7" fill="#B8680A"/><g font-family="Work Sans,Helvetica,Arial,sans-serif" font-size="13" fill="#64748B" text-anchor="middle"><text x="16" y="154">0</text><text x="150" y="22">90</text><text x="285" y="154">180</text><text x="42" y="56" fill="#970E53" font-weight="600">43</text></g></svg></div></div><p class="schema-cap">Dans le détail, on va du blanc au bleu en passant par le jaune et le magenta&nbsp;: le retard passe d'environ 250 à 600&nbsp;nm en quelques millimètres. Dans le schéma, les deux courants (en bleu) et leur soudure (en magenta). Le point d'entrée du plastique (en orangé) est supposé&nbsp;: il doit se trouver à peu près à l'opposé de la soudure.</p></div>

Une ligne de soudure est un point faible&nbsp;: si ce rapporteur casse un jour, ce sera sans doute là. Les fabricants cherchent donc ces lignes, et déplacent les points d'injection pour les éloigner des zones qui travaillent.

### Le sirop en enseigne de barbier

Remplissez un long tube transparent d'eau très sucrée ou de sirop de glucose. Dans le noir, éclairez-le par un bout avec une lampe blanche, à travers un polariseur, et regardez-le **de côté**. Des bandes de couleur obliques apparaissent dans le liquide. Tournez le polariseur&nbsp;: elles défilent le long du tube, comme sur l'enseigne d'un barbier. Grant Sanderson (3Blue1Brown) en a fait une belle énigme, à partir d'une expérience de Steve Mould.

{{< youtube-plus id="QCX62YJCmGk" ratio="16x9" width="800" shadow="true" rounded="true" >}}

**Le sucre fait tourner la polarisation.** La molécule de glucose n'est pas superposable à son image dans un miroir, comme une vis. Une vis reste une vis à droite quand on la retourne&nbsp;: même en désordre, les molécules distinguent donc les deux sens de rotation de la lumière, et l'une des deux polarisations circulaires va un peu moins vite que l'autre. Or une polarisation rectiligne est la somme de ces deux circulaires. Quand l'une prend du retard, leur somme reste rectiligne, mais sa direction tourne.

<div class="bloc bloc-prop">
<div class="bloc-titre">Loi de Biot</div>

Après une longueur $\ell$ dans une solution de concentration $c$, la polarisation a tourné de

<p>$$\alpha = [\alpha]\,\ell\,c.$$</p>

Pour le glucose et la lumière jaune, $[\alpha] = 52{,}7°$ par décimètre et par g/cm³, vers la droite pour qui reçoit la lumière.

</div>

Il n'y a ici aucun axe, contrairement au scotch&nbsp;: tourner le tube sur lui-même ne change rien. En revanche, **le bleu tourne environ deux fois plus que le rouge**. Les couleurs parties ensemble s'ouvrent en éventail.

<div class="dyn-fig">
<div class="fig-titre">La lumière tourne dans le sirop</div>
<div class="po-sucre"></div>
<p class="dyn-cap">Tournez autour du tube, à la souris, au doigt ou en changeant la hauteur de votre œil&nbsp;: les bandes défilent, comme quand on tourne le polariseur. Dessous, la direction de vibration du rouge, du vert et du bleu, vue par quelqu'un qui reçoit la lumière, à la distance indiquée. Les couleurs sont calculées, sans la teinte propre du sirop. La dispersion est celle du saccharose, très voisine.</p>
</div>

**Pourquoi voit-on des couleurs de côté, sans analyseur&nbsp;?** Le liquide diffuse un peu de lumière, et un électron n'émet rien dans la direction de son oscillation. Là où le rouge vibre vers vous, il ne vous envoie rien&nbsp;; là où il vibre en travers de votre regard, il est au plus fort. Votre position joue le rôle de l'analyseur&nbsp;: regardez le tube d'en haut plutôt que de côté, et chaque teinte est remplacée par sa complémentaire. Comme chaque couleur a sa direction, chaque endroit du tube a sa teinte.

**Pourquoi des bandes obliques&nbsp;?** À une distance donnée de l'entrée, le champ a la même direction en haut et en bas du tube, et l'on attendrait des bandes verticales. Mais le tube rempli se comporte comme une lentille&nbsp;: les rayons qui viennent à votre œil du haut et du bas n'ont pas traversé le liquide sous le même angle. Vous regardez donc le haut et le bas de deux directions un peu différentes, et la même teinte s'y trouve un peu plus loin ou un peu plus près.

### D'autres surprises, sans matériel ou presque

- **Le ciel bleu est polarisé**, surtout à 90° du Soleil. Tournez vos lunettes&nbsp;: il s'assombrit et s'éclaircit. L'air diffuse la lumière comme le verre la réfléchit, par des électrons qui n'émettent pas le long de leur oscillation (voir [le bleu du ciel](../../electromag/rayonnement/)).
- **L'arc-en-ciel aussi est polarisé**, et des lunettes peuvent en [effacer une partie](../arcs-en-ciel/#dans-le-ciel).
- **Votre œil voit un peu la polarisation.** Fixez une zone blanche d'un écran d'ordinateur en penchant la tête d'un côté puis de l'autre&nbsp;: beaucoup de gens distinguent au centre du regard un petit nœud papillon jaunâtre, qui tourne avec la tête. Ce sont les **houppes de Haidinger**, dues à des pigments orientés de la rétine. Les abeilles, elles, s'en servent pour s'orienter même quand le Soleil est caché.


## À quoi cela sert

### Dans l'industrie

**Les écrans à cristaux liquides.** Chaque point de l'écran est placé entre deux polariseurs croisés. Au repos, dans les cellules les plus simples, les molécules forment un escalier en quart de tour qui fait tourner la polarisation de 90°&nbsp;: la lumière passe. Une tension de quelques volts dresse les molécules le long du faisceau, la polarisation ne tourne plus, et le point est noir. Il y a donc une lame réglable derrière chaque pixel.

<div class="schema"><div class="sch-wrap"><div class="sch-card" style="--w:300px"><p class="sch-h">sans tension&nbsp;: la lumière passe</p><svg viewBox="0 0 280 122" role="img" aria-label="Sans tension, les molécules forment un escalier en quart de tour qui fait tourner la polarisation : la lumière traverse les deux polariseurs croisés."><path d="M4 62H38" stroke="#B8680A" stroke-width="7" opacity="0.45"/><path d="M38 62H230" stroke="#B8680A" stroke-width="5" opacity="0.45"/><path d="M230 62H270" stroke="#B8680A" stroke-width="5" opacity="0.45"/><ellipse cx="38" cy="62" rx="13" ry="40" fill="#0B4F7C" fill-opacity="0.12" stroke="#0B4F7C" stroke-width="1.6"/><path d="M32 34V90M38 26V98M44 34V90" stroke="#0B4F7C" stroke-width="1.5"/><rect x="72" y="20" width="4" height="84" fill="#0E7490"/><rect x="192" y="20" width="4" height="84" fill="#0E7490"/><ellipse cx="88.0" cy="62" rx="4.2" ry="18.0" fill="#7FB9A9" stroke="#006C65" stroke-width="1.2"/><ellipse cx="106.5" cy="62" rx="4.2" ry="18.2" fill="#7FB9A9" stroke="#006C65" stroke-width="1.2"/><ellipse cx="125.0" cy="62" rx="4.2" ry="16.7" fill="#7FB9A9" stroke="#006C65" stroke-width="1.2"/><ellipse cx="143.5" cy="62" rx="4.2" ry="13.5" fill="#7FB9A9" stroke="#006C65" stroke-width="1.2"/><ellipse cx="162.0" cy="62" rx="4.2" ry="9.0" fill="#7FB9A9" stroke="#006C65" stroke-width="1.2"/><ellipse cx="180.5" cy="62" rx="4.2" ry="3.6" fill="#7FB9A9" stroke="#006C65" stroke-width="1.2"/><ellipse cx="230" cy="62" rx="13" ry="40" fill="#970E53" fill-opacity="0.12" stroke="#970E53" stroke-width="1.6"/><path d="M220 42H240M217.5 55H242.5M217.5 69H242.5M220 82H240" stroke="#970E53" stroke-width="1.5"/></svg></div><div class="sch-card" style="--w:300px"><p class="sch-h">avec une tension&nbsp;: point noir</p><svg viewBox="0 0 280 122" role="img" aria-label="Avec une tension, les molécules se dressent le long du faisceau, la polarisation ne tourne plus : la lumière est arrêtée."><path d="M4 62H38" stroke="#B8680A" stroke-width="7" opacity="0.45"/><path d="M38 62H230" stroke="#B8680A" stroke-width="5" opacity="0.45"/><ellipse cx="38" cy="62" rx="13" ry="40" fill="#0B4F7C" fill-opacity="0.12" stroke="#0B4F7C" stroke-width="1.6"/><path d="M32 34V90M38 26V98M44 34V90" stroke="#0B4F7C" stroke-width="1.5"/><rect x="72" y="20" width="4" height="84" fill="#0E7490"/><rect x="192" y="20" width="4" height="84" fill="#0E7490"/><ellipse cx="88.0" cy="62" rx="8" ry="3.6" fill="#7FB9A9" stroke="#006C65" stroke-width="1.2"/><ellipse cx="106.5" cy="62" rx="8" ry="3.6" fill="#7FB9A9" stroke="#006C65" stroke-width="1.2"/><ellipse cx="125.0" cy="62" rx="8" ry="3.6" fill="#7FB9A9" stroke="#006C65" stroke-width="1.2"/><ellipse cx="143.5" cy="62" rx="8" ry="3.6" fill="#7FB9A9" stroke="#006C65" stroke-width="1.2"/><ellipse cx="162.0" cy="62" rx="8" ry="3.6" fill="#7FB9A9" stroke="#006C65" stroke-width="1.2"/><ellipse cx="180.5" cy="62" rx="8" ry="3.6" fill="#7FB9A9" stroke="#006C65" stroke-width="1.2"/><ellipse cx="230" cy="62" rx="13" ry="40" fill="#970E53" fill-opacity="0.12" stroke="#970E53" stroke-width="1.6"/><path d="M220 42H240M217.5 55H242.5M217.5 69H242.5M220 82H240" stroke="#970E53" stroke-width="1.5"/></svg></div></div><p class="schema-cap">Une cellule à cristaux liquides, entre un polariseur vertical (en bleu) et un polariseur horizontal (en magenta). En vert, les molécules.</p></div>

**Les écrans OLED** brillent d'eux-mêmes, mais leurs électrodes métalliques refléteraient la pièce comme un miroir. Un polariseur circulaire collé devant éteint ce reflet&nbsp;: c'est l'expérience de la pièce de monnaie, sur chaque téléphone.

**Voir les contraintes.** Un matériau transparent que l'on comprime ou que l'on étire devient biréfringent. Entre polariseurs croisés, une maquette en plastique d'une pièce mécanique dessine en couleurs la carte de ses contraintes&nbsp;: c'est la **photoélasticimétrie**, et l'expérience du [rapporteur](#un-rapporteur-qui-raconte-sa-fabrication). On contrôle de la même façon les verres trempés, les bouteilles et les lentilles moulées.

**Mesurer et transmettre.**

- **L'ellipsométrie** analyse la polarisation d'un reflet pour mesurer l'épaisseur d'une couche mince, à une fraction de nanomètre près. Elle est utilisée à toutes les étapes de la fabrication des puces.
- **La saccharimétrie** déduit la concentration d'un sirop de l'angle dont il [fait tourner la polarisation](#le-sirop-en-enseigne-de-barbier).
- **Les fibres optiques** à longue distance transportent deux signaux à la fois à la même longueur d'onde, un par polarisation.
- **Les isolateurs optiques** protègent les lasers de leurs propres reflets. Un champ magnétique y fait tourner la polarisation de 45° à l'aller, et encore de 45° dans le même sens au retour&nbsp;: la lumière qui revient est à 90°, et un polariseur l'arrête.
- **Les radars météorologiques** comparent les échos de deux polarisations. Une grosse goutte de pluie, aplatie par sa chute, renvoie mieux l'horizontale&nbsp;; un grêlon qui tournoie renvoie autant les deux.

### Au laboratoire

- **Reconnaître un cristal.** Les géologues identifient les minéraux d'une roche taillée en lame de 30&nbsp;µm à leurs couleurs entre polariseurs croisés. Les médecins distinguent de la même façon les cristaux de la goutte dans le liquide d'une articulation.
- **Cartographier les champs magnétiques de l'Univers.** Un gaz chaud plongé dans un champ magnétique émet une lumière polarisée. En 2021, la collaboration Event Horizon Telescope a publié l'image polarisée du trou noir M87\*, qui révèle un champ magnétique ordonné et intense tout près de son horizon.
- **Chercher des planètes.** La lumière directe d'une étoile n'est presque pas polarisée, celle que diffusent les poussières ou une planète l'est. En soustrayant deux images prises à travers des polariseurs croisés, on efface l'étoile, et le disque de poussières où naissent les planètes apparaît.
- **Remonter au début de l'Univers.** Le fond diffus cosmologique est légèrement polarisé. Certains motifs de cette polarisation seraient la trace d'ondes gravitationnelles primordiales. L'expérience BICEP2 a cru les voir en 2014&nbsp;; l'analyse menée avec le satellite Planck a montré en 2015 que des poussières de notre Galaxie pouvaient expliquer le signal. La recherche continue.
- **Étudier les molécules du vivant.** Une protéine en hélice n'absorbe pas autant les deux polarisations circulaires. Ce **dichroïsme circulaire** renseigne sur sa forme et permet de suivre son repliement.
- **Tester et utiliser la mécanique quantique.** La polarisation d'un photon est un système à deux états, facile à préparer avec des lames et à mesurer avec un polariseur. C'est avec elle qu'Alain Aspect a testé les inégalités de Bell en 1982, et que l'on échange des clés de [cryptographie quantique](../../quantique/).


<h2 class="sans" id="sources">Sources</h2>

> Feynman, R., Leighton, R. et Sands, M. *Le cours de physique de Feynman, Mécanique 1*, chapitres 31 (l'origine de l'indice de réfraction) et 33 (la polarisation).<br>
 Hecht, E. *Optique*, 4<sup>e</sup> édition, Pearson (2005), chapitre 8.<br>
 Huygens, C. *Traité de la lumière* (1690), chapitre V, «&nbsp;De l'étrange réfraction du cristal d'Islande&nbsp;».<br>
 Arago, F. et Fresnel, A. «&nbsp;Mémoire sur l'action que les rayons de lumière polarisés exercent les uns sur les autres&nbsp;» (1819). [🌐](https://fr.wikisource.org/wiki/M%C3%A9moires_scientifiques_(Arago)/M%C3%A9moire_sur_l%E2%80%99action_que_les_rayons_de_lumi%C3%A8re_polaris%C3%A9s_exercent_les_uns_sur_les_autres)<br>
 Whewell, W. *History of the Inductive Sciences*, 3<sup>e</sup> édition, volume 2 (1857), livre IX, pour le récit d'Arago. [🌐](https://archive.org/details/bub_gb_cBSrVEkaR8EC)<br>
 Sharma, V., Crne, M., Park, J. O. et Srinivasarao, M. «&nbsp;Structural Origin of Circularly Polarized Iridescence in Jeweled Beetles&nbsp;», *Science* 325, 449 (2009). [🌐](https://ui.adsabs.harvard.edu/abs/2009Sci...325..449S)<br>
 Bragg, W. L. «&nbsp;The refractive indices of calcite and aragonite&nbsp;», *Proceedings of the Royal Society A* 105, 370 (1924). [🌐](https://doi.org/10.1098/rspa.1924.0026)<br>
 Structure de la calcite&nbsp;: Crystallography Open Database, fiche 9017359. [🌐](https://qiserver.ugr.es/cod/9017359.html)<br>
 Événement M87\* en lumière polarisée&nbsp;: communiqué de l'ESO, mars 2021. [🌐](https://www.eso.org/public/news/eso2105/)<br>
 BICEP2/Keck et Planck, «&nbsp;Joint Analysis of BICEP2/Keck Array and Planck Data&nbsp;» (2015). [🌐](https://arxiv.org/abs/1502.00612)<br>
 L'invention du Polaroid&nbsp;: Harvard Business School, Baker Library. [🌐](https://www.library.hbs.edu/hc/polaroid/emergence-of-a-new-technology/invention-of-the-polarizer)<br>
 Slepkov, A. «&nbsp;Painting in polarization&nbsp;», *American Journal of Physics* 90, 617 (2022). [🌐](https://pubs.aip.org/aapt/ajp/article-abstract/90/8/617/2820216/Painting-in-polarization)<br>
 «&nbsp;Surprising Colors with Scotch Tape&nbsp;», *Physics* 15, 147 (2022). [🌐](https://physics.aps.org/articles/v15/147)<br>
 Biréfringence des films ménagers&nbsp;: [🌐](https://arxiv.org/abs/2206.06983)<br>
 Curran, J. A. Un rapporteur moulé et sa ligne de soudure, DoITPoMS, université de Cambridge. [🌐](https://www.doitpoms.ac.uk/miclib/full_record.php?id=575)<br>
 Sanderson, G. (3Blue1Brown). «&nbsp;The barber pole effect&nbsp;» (2023), et sa suite, «&nbsp;How wiggling charges give rise to light&nbsp;». [🌐](https://www.3blue1brown.com/lessons/barber-pole-1) [🌐](https://www.youtube.com/watch?v=aXRTczANuIs)

<script src="/js/dynsys.js"></script>
{{< script "js/optique/commun.js" >}}
{{< script "js/optique/polar-micro.js" >}}
{{< script "js/optique/polar-onde.js" >}}
{{< script "js/optique/polar-exp.js" >}}
{{< script "js/optique/polar3d.js" "module" >}}
{{< script "js/optique/polar-ions3d.js" "module" >}}
{{< script "js/legendes.js" >}}
