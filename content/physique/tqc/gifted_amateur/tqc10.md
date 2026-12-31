+++
title = "TQC-10 : nœuds dans les champs"
date = 2026-07-28T10:00:00+01:00
weight = 11
hidden = true
csscommun = ["maths.css", "dyn.css", "tqc.css"]
+++

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../tqc9/">‹ Partie 9</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../superfluides/">Partie 11 ›</a>
</nav>

# Des nœuds que rien ne défait

<p class="tqc-source">Partie 10 des notes de lecture de <i>Quantum Field Theory for the Gifted Amateur</i>, de Thomas Lancaster et Stephen Blundell.</p>

Prenez une ceinture, faites-lui faire un tour sur elle-même, puis attachez la boucle. Vous pouvez la tirer, l'écraser, la secouer&nbsp;: la torsion reste. Aucune loi de conservation ne la protège, aucune colle ne la retient. Elle est simplement impossible à défaire sans ouvrir la boucle.

Un champ peut contenir de telles torsions. Elles ont une masse, une position, elles se déplacent, se heurtent et s'annihilent&nbsp;: ce sont des particules, faites uniquement de la **forme** du champ. Aucun diagramme de Feynman ne les verra jamais.

La science de ce qui survit aux déformations s'appelle la **topologie**. Elle ne mesure rien&nbsp;: elle **compte**. Et comme un compte est un nombre entier, elle est d'une robustesse à toute épreuve.

Le chemin&nbsp;:

1. compter des **tours**&nbsp;;
2. un électron influencé par un champ magnétique qu'il ne rencontre **jamais**&nbsp;;
3. le **kink**, une particule faite d'un désaccord&nbsp;;
4. le **vortex**, qui oblige le flux magnétique à être un nombre entier de quanta&nbsp;;
5. les **anyons**, ni bosons ni fermions, qui n'existent qu'en Flatland.

## Les objets topologiques

### Un cours éclair de topologie

Pour un topologue, tout est en pâte à modeler. Étirer, tordre, écraser&nbsp;: permis. Percer, couper, recoller&nbsp;: interdit. Une tasse et une bouée sont le même objet, puisque chacune a exactement un trou.

On fabrique des espaces en les multipliant&nbsp;: à chaque point du premier, on attache une copie du second. Une droite fois une droite donne un plan. Un cercle fois un cercle donne un **tore**, la surface d'une bouée.

<div class="schema">
<div class="tqc-fig" style="max-width:480px"><img src="/espacesproduits.png" alt="Une droite fois une droite donne le plan, un cercle fois un cercle donne le tore"></div>
<p class="schema-cap">On note $S^1$ le cercle, $S^2$ la sphère (sa surface seulement), $T^2$ le tore.</p>
</div>

Comment détecter un trou sans le voir&nbsp;? En y promenant un lasso. Sur un plan, toute boucle de corde peut se resserrer jusqu'à un point. Si un piquet est planté au milieu, la boucle qui l'entoure reste coincée. Celle qui fait deux tours est coincée autrement, et on ne passe pas de l'une à l'autre sans couper la corde.

<div class="bloc bloc-def">
<div class="bloc-titre">Nombre d'enroulement</div>

Le nombre de tours, compté avec son signe, qu'une boucle fait autour d'un trou. C'est un entier, qu'aucune déformation ne change.

</div>

<details class="encadre calcul">
<summary class="encadre-titre">Le vocabulaire des mathématiciens</summary>

Les différentes sortes de boucles d'un espace forment un groupe (on compose deux boucles en les parcourant à la suite), le **groupe fondamental** $\pi\_1$. Pour le plan, il est trivial. Pour le cercle, ou le plan percé d'un trou, $\pi\_1(S^1)=\mathbb{Z}$&nbsp;: un entier. Pour le tore, $\pi\_1(T^2)=\mathbb{Z}\times\mathbb{Z}$&nbsp;: une boucle peut passer par le trou, ou faire le tour du boudin, et il faut deux entiers.

</details>

### L'effet Aharonov–Bohm, un avant-goût

Reprenons les fentes d'Young avec des électrons. Derrière l'écran, entre les deux chemins, glissons un long solénoïde très fin. Le champ magnétique est enfermé à l'intérieur. À l'extérieur, là où passent les électrons, il est **rigoureusement nul**. Allumons le courant.

<div class="schema">
<div class="tqc-fig" style="max-width:440px"><img src="/aharonovbohm.png" alt="Fentes d&#x27;Young avec un solénoïde placé entre les deux chemins"></div>
<p class="schema-cap">Les électrons contournent la zone magnétique sans jamais y entrer.</p>
</div>

Les franges se décalent.

Comment est-ce possible&nbsp;? À la [partie&nbsp;5](../tqc5/), nous avons vu que le potentiel $\boldsymbol{A}$ fait tourner la phase d'une particule chargée, de $\frac q\hbar\int\boldsymbol{A}\cdot{\mathrm{d}}\boldsymbol{r}$ le long d'un chemin. Autour du solénoïde, $\boldsymbol{B}$ est nul, mais $\boldsymbol{A}$ ne peut pas l'être&nbsp;: sa circulation sur une boucle est égale au flux enfermé. Pour un seul chemin, cette phase ne veut rien dire, puisqu'elle dépend de la jauge. Mais l'interférence compare deux chemins, et la **différence** de deux chemins est une boucle.

<div class="bloc bloc-theo">
<div class="bloc-titre">Effet Aharonov–Bohm</div>

<p>$$\Delta\delta = \frac q\hbar\oint\boldsymbol{A}\cdot{\mathrm{d}}\boldsymbol{r} = \frac{q\,\Phi}{\hbar}$$</p>

où $\Phi$ est le flux enfermé.

</div>

Déplacez le solénoïde, écartez les fentes, tordez les trajectoires&nbsp;: le décalage ne change pas, tant que le flux est entre les deux chemins. Il ne dépend d'aucune distance. Il **compte** si les chemins entourent quelque chose.

<div class="dyn-fig">
<div class="fig-titre">Le champ que l'on ne touche pas</div>
<div class="tq-ab filet"></div>
<p class="dyn-cap">En haut, les ondes issues des deux fentes, et le solénoïde entre les deux. En bas, la figure d'interférence. Augmentez le flux&nbsp;: les franges glissent sous une enveloppe immobile. Pour un nombre entier de quanta de flux, tout redevient comme si le solénoïde n'existait pas.</p>
</div>

<div class="encadre anecdote">
<div class="encadre-titre">«&nbsp;Il n'y a rien dans vos équations...&nbsp;»</div>

Yakir Aharonov et David Bohm publient leur prédiction en 1959, sans savoir que Werner Ehrenberg et Raymond Siday l'avaient déjà faite dix ans plus tôt, dans l'indifférence générale. Beaucoup de physiciens n'y crurent pas&nbsp;: un potentiel est un outil de calcul, il ne peut pas agir&nbsp;! La dispute dura vingt-sept ans. En 1986, Akira Tonomura, chez Hitachi, enferma le flux dans un minuscule anneau magnétique recouvert d'un supraconducteur, qui interdisait au moindre champ de s'échapper. Les franges étaient décalées.

</div>

### Les kinks

Un ruban traverse une vallée, puis une autre. Reprenons le potentiel de la [partie&nbsp;9](../tqc9/), à une dimension d'espace, avec deux vides, $\phi=+v$ et $\phi=-v$&nbsp;:

<p>$$U(\phi) = \frac\lambda4\,(v^2-\phi^2)^2$$</p>

<div class="schema">
<div class="tqc-fig" style="max-width:330px"><img src="/doublepuitskink1.png" alt="Potentiel à deux creux, en moins v et plus v"></div>
</div>

Le champ doit choisir. Mais rien ne l'oblige à faire partout le même choix&nbsp;! Imaginez que loin à gauche il ait choisi $-v$, et loin à droite $+v$. Entre les deux, il doit bien passer par-dessus la bosse.

<div class="schema">
<div class="tqc-fig" style="max-width:380px"><img src="/doublepuitskink2.png" alt="Profil du champ passant de moins v à plus v sur une largeur l"></div>
<p class="schema-cap">Le <b>kink</b>. À gauche un vide, à droite l'autre, et entre les deux une transition de largeur $l$.</p>
</div>

Peut-on l'effacer&nbsp;? Il faudrait faire basculer toute la moitié droite, une longueur infinie de champ, par-dessus la bosse. Impossible. **Tenez les deux bouts&nbsp;: quoi que vous fassiez au milieu, le champ devra traverser zéro quelque part.**

Quelle est sa largeur&nbsp;? C'est un bras de fer. Le terme $\frac12(\partial\_x\phi)^2$ déteste les pentes raides, et veut étaler le kink. Le terme $U$ déteste les valeurs intermédiaires, et veut le resserrer. Ils s'accordent sur $l\sim1/m$.

<details class="encadre calcul">
<summary class="encadre-titre">L'énergie du kink, sans résoudre l'équation</summary>

Au repos, l'équation du champ est $\phi\'\'={\mathrm{d}} U/{\mathrm{d}}\phi$. C'est l'équation de Newton d'une bille dans le potentiel **renversé** $-U$, où $x$ joue le rôle du temps. Le kink est la bille qui part du sommet $-v$ et arrive au sommet $+v$. Son «&nbsp;énergie&nbsp;» est nulle, donc $\frac12\phi\'^2=U$&nbsp;: les deux contributions sont égales en tout point. D'où

<p>$$E = \int2U\,{\mathrm{d}} x = \int_{-v}^{v}\!\sqrt{2U}\;{\mathrm{d}}\phi$$</p>

<p>$$\phantom{E} = \sqrt{\frac\lambda2}\int_{-v}^{v}\!(v^2-\phi^2)\,{\mathrm{d}}\phi = \frac{2\sqrt2}{3}\sqrt\lambda\,v^3$$</p>

Le profil est $\phi(x)=v\tanh\big(\sqrt{\lambda/2}\\;v\\,x\big)$.

</details>

<div class="bloc bloc-theo">
<div class="bloc-titre">Masse du kink</div>

<p>$$M = \frac{m^3}{3\lambda}$$</p>

où $m=\sqrt{2\lambda}\\,v$ est la masse des particules ordinaires.

</div>

Regardez où se trouve $\lambda$&nbsp;: au **dénominateur**. Plus l'interaction est faible, plus le kink est lourd. Un développement en puissances de $\lambda$, donc une somme de diagrammes de Feynman, ne produira jamais un $1/\lambda$. Voilà pourquoi ces objets étaient passés inaperçus.

Le kink a une énergie finie, il est localisé, on peut le mettre en mouvement, et il obéit à $E^2=p^2+M^2$. C'est une particule. Mais à la différence des autres, elle n'est pas une vibration du champ autour d'un vide&nbsp;: elle est la **frontière** entre deux vides.

Son seul ennemi est l'**antikink**, qui redescend de $+v$ à $-v$. Quand les deux sont présents, les deux bouts du champ sont dans le même vide, et l'on peut tout aplatir.

<div class="schema">
<div class="tqc-fig" style="max-width:380px"><img src="/kinkantikink.png" alt="Un kink suivi d&#x27;un antikink : le champ part de moins v et y revient"></div>
</div>

<div class="dyn-fig">
<div class="fig-titre">Lancer un kink contre un antikink</div>
<div class="tq-kink"></div>
<p class="dyn-cap">Le champ $\phi(x)$, calculé en temps réel. À faible vitesse, les deux s'attrapent, vibrent ensemble et finissent par s'annihiler en ondes. À grande vitesse, ils rebondissent. Autour de 0,2 fois la vitesse de la lumière, l'issue change plusieurs fois pour un écart minuscule&nbsp;: cherchez les fenêtres. Avec un kink seul, essayez de le détruire en le secouant.</p>
</div>

Ces objets existent. Dans un aimant, les régions «&nbsp;tout vers le haut&nbsp;» et «&nbsp;tout vers le bas&nbsp;» sont séparées par des **parois de domaine**, qui sont des kinks. On les voit au microscope, et on les a longtemps utilisées pour stocker l'information.

<div class="encadre anecdote">
<div class="encadre-titre">La vague de John Scott Russell</div>

En août 1834, près d'Édimbourg, un ingénieur observe une péniche tirée par des chevaux. Elle s'arrête net. La vague accumulée à la proue, elle, continue, «&nbsp;une grande élévation solitaire, un amas d'eau arrondi, lisse et bien défini&nbsp;», qui file sur le canal sans changer de forme. Il saute à cheval et la suit sur plus de deux kilomètres. Personne ne voulut croire à cette «&nbsp;onde de translation&nbsp;». C'est l'ancêtre des solitons, la grande famille dont les kinks font partie, et qui transporte aujourd'hui des signaux dans les fibres optiques.

</div>

### La charge topologique

Donnons à cette stabilité la forme d'une charge.

<div class="bloc bloc-def">
<div class="bloc-titre">Charge topologique</div>

<p>$$Q = \frac{1}{2v}\int_{-\infty}^{\infty}\frac{\partial\phi}{\partial x}\,{\mathrm{d}} x = \frac{\phi(+\infty)-\phi(-\infty)}{2v}$$</p>

</div>

$Q=+1$ pour un kink, $-1$ pour un antikink, 0 pour les particules ordinaires. Elle ne dépend que des **bords**&nbsp;: on peut faire n'importe quoi au milieu.

Elle est conservée, et pourtant aucune symétrie n'est en jeu. Noether n'y est pour rien. Son courant est $J^\mu=\frac1{2v}\epsilon^{\mu\nu}\partial\_\nu\phi$, et $\partial\_\mu J^\mu=0$ automatiquement, puisque $\epsilon^{\mu\nu}$ change de signe quand on échange les indices, et pas $\partial\_\mu\partial\_\nu$. **Ce n'est pas une loi de la physique, c'est une impossibilité de faire autrement.**

Remarquez aussi l'absente&nbsp;: la métrique $g\_{\mu\nu}$. Elle dit ce que mesurent les règles et les horloges. Un compte n'en a pas besoin.

### Les vortex

Passons à deux dimensions d'espace, avec un champ complexe et le chapeau de la [partie&nbsp;9](../tqc9/). Les vides forment maintenant un **cercle**. Et l'horizon du plan, vu de très loin, est aussi un cercle. En faisant le tour de l'horizon, quel vide rencontre-t-on&nbsp;? Un cercle s'enroule sur un cercle&nbsp;: la réponse est un nombre de tours.

<div class="bloc bloc-def">
<div class="bloc-titre">Vortex</div>

<p>$$\phi\;\to\;v\,{\mathrm{e}}^{{\mathrm{i}} n\theta}\quad\text{loin du centre}$$</p>

$n$ est le nombre d'enroulement, $\theta$ l'angle dans le plan.

</div>

<div class="schema">
<div class="tqc-fig" style="max-width:420px"><img src="/vortexenroulements.png" alt="Quatre champs de flèches d&#x27;enroulement 1, 1, moins 1 et 2"></div>
<p class="schema-cap">Suivez un cercle autour du centre, et comptez les tours de la flèche. (a) Le hérisson, $n=1$. (b) Le tourbillon&nbsp;: les mêmes flèches, tournées d'un quart de tour, donc encore $n=1$. (c) La selle&nbsp;: la flèche tourne à l'envers, $n=-1$. (d) Deux tours, $n=2$.</p>
</div>

Que se passe-t-il au centre&nbsp;? La flèche ne peut pas y pointer dans toutes les directions à la fois. La seule issue est que le champ s'y annule&nbsp;: au cœur du vortex, la symétrie est restaurée.

Il y a un problème de budget. Même très loin, la flèche continue de tourner, donc le champ a un gradient, $|\boldsymbol{\nabla}\phi|=nv/r$. L'énergie totale contient

<p>$$\int\frac{n^2v^2}{r^2}\;2\pi r\,{\mathrm{d}} r\;\sim\;\int\frac{{\mathrm{d}} r}{r}$$</p>

qui croît sans limite, comme un logarithme. Un vortex seul coûte une énergie infinie.

<div class="dyn-fig">
<div class="fig-titre">Tourner autour d'un cœur</div>
<div class="tq-vortex"></div>
<p class="dyn-cap">Le champ, en flèches et en couleurs. Déplacez les vortex&nbsp;: loin d'une paire $(+1,-1)$, le champ est tranquille, car les tours se compensent, et l'énergie est finie. Rapprochez-les&nbsp;: ils s'annihilent. Avec deux vortex de même signe, l'enroulement total vaut 2, et rien ne peut l'effacer. La boucle en pointillés compte les tours de ce qu'elle entoure.</p>
</div>

<details class="encadre calcul">
<summary class="encadre-titre">Derrick&nbsp;: pourquoi le kink n'a pas de cousins</summary>

Prenons un champ scalaire quelconque, en dimension $d$, et dilatons-le d'un facteur $s$. L'énergie de gradient est multipliée par $s^{d-2}$, l'énergie potentielle par $s^d$. À une dimension, l'une diminue quand l'autre augmente, donc il y a une taille d'équilibre. À deux dimensions ou plus, aucune des deux n'augmente quand on rétrécit l'objet&nbsp;: il s'effondre. Pour avoir des objets stables, il faut autre chose que des scalaires.

</details>

### Le vortex sauvé par la jauge

Le coût vient du gradient de la phase. Or nous connaissons un champ dont le métier est de compenser les gradients de phase&nbsp;: le champ de jauge. Remplaçons $\boldsymbol{\nabla}\phi$ par $\boldsymbol{\nabla}\phi-{\mathrm{i}} q\boldsymbol{A}\phi$. Il suffit que, loin du centre,

<p>$$\boldsymbol{A}\;\to\;\frac nq\,\boldsymbol{\nabla}\theta$$</p>

pour que le gradient soit exactement annulé, et l'énergie finie. Et cela ne coûte rien de plus, car un potentiel qui est un gradient est une jauge pure&nbsp;: son champ magnétique est nul.

Nul... loin du centre. Mais sa circulation sur un grand cercle ne l'est pas, et elle est égale au flux qui passe au milieu&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">Quantification du flux</div>

<p>$$\Phi = \oint\boldsymbol{A}\cdot{\mathrm{d}}\boldsymbol{l} = \frac nq\oint\boldsymbol{\nabla}\theta\cdot{\mathrm{d}}\boldsymbol{l} = \frac{2\pi n}{q}\quad\left(\text{soit }\frac{nh}{q}\right)$$</p>

</div>

Le flux magnétique ne peut traverser le système que par paquets entiers. Aucun aimant n'est quantifié, aucune équation ne contenait d'entier. L'entier vient de ce qu'**une flèche qui fait le tour doit revenir à son point de départ**.

On voit ces paquets. Dans certains supraconducteurs, un champ magnétique pénètre sous forme de filaments, chacun portant $h/2e\approx2{,}07\times10^{-15}$&nbsp;Wb. Le 2 vient de ce que les électrons vont par paires. En saupoudrant la surface de poudre de fer, on voit un réseau régulier de petits points&nbsp;: ce sont des nombres d'enroulement.

<div class="encadre anecdote">
<div class="encadre-titre">Le tiroir de Landau</div>

En 1953, Alexei Abrikosov montre à son maître Lev Landau qu'un supraconducteur peut être traversé par un réseau de vortex. Landau n'y croit pas, et le travail reste dans un tiroir. Il en sort quatre ans plus tard, quand un article de Feynman sur les vortex de l'hélium superfluide rend l'idée fréquentable. Prix Nobel... en 2003. Les aimants des appareils d'IRM fonctionnent grâce à ces vortex.

</div>

<div class="encadre">
<div class="encadre-titre">Une transition que personne n'attendait</div>

La [partie&nbsp;9](../tqc9/) affirme qu'aucun ordre n'est possible à deux dimensions. C'est vrai, et pourtant il se passe quelque chose. À basse température, les vortex sont liés en paires $(+1,-1)$, et le système est presque ordonné. Un vortex seul coûte une énergie $\pi v^2\ln(L/a)$, mais il a $(L/a)^2$ places possibles, donc une entropie $2k\_B\ln(L/a)$. Les deux grandissent de la même façon&nbsp;! Au-dessus d'une température précise, $k\_BT=\pi v^2/2$, l'entropie l'emporte, et les paires se brisent toutes ensemble. Berezinskii, Kosterlitz et Thouless ont découvert cette transition au début des années 1970. Nobel 2016.

</div>

## La théorie topologique des champs

### Les anyons de Wilczek

On apprend que toute particule est un boson ou un fermion&nbsp;: échanger deux particules identiques multiplie la fonction d'onde par $+1$ ou $-1$. L'argument habituel est que deux échanges ramènent à l'état de départ, donc que le carré du facteur vaut 1. Est-ce si sûr&nbsp;?

Échanger n'est pas permuter des étiquettes. C'est **déplacer** réellement deux objets l'un autour de l'autre. Deux échanges de suite, c'est faire faire à une particule un tour complet autour de l'autre. À trois dimensions, on peut soulever cette boucle par-dessus l'autre particule et la réduire à rien&nbsp;: le facteur vaut bien 1.

Mais dans un monde plat, il n'y a pas de par-dessus. La boucle est accrochée.

<div class="schema">
<div class="tqc-fig" style="max-width:440px"><img src="/echab.png" alt="Les différentes façons de déplacer deux particules : sans tour, avec un tour, échange simple, échange avec un tour supplémentaire"></div>
<p class="schema-cap">Type A&nbsp;: chacun revient chez soi, avec ou sans tour. Type B&nbsp;: ils échangent leurs places. En Flatland, le nombre de demi-tours ne s'efface pas.</p>
</div>

L'histoire de deux particules planes est caractérisée par l'angle total $\vartheta$ dont l'une a tourné autour de l'autre. En enchaînant deux mouvements, les angles s'ajoutent et les facteurs se multiplient. Une seule sorte de fonction fait cela&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">Statistique des anyons</div>

<p>$$W(\vartheta) = {\mathrm{e}}^{{\mathrm{i}}\eta\vartheta}$$</p>

Un échange ($\vartheta=\pi$) donne ${\mathrm{e}}^{{\mathrm{i}}\pi\eta}$&nbsp;: $+1$ pour un boson ($\eta$ pair), $-1$ pour un fermion ($\eta$ impair), et n'importe quelle phase pour toutes les autres valeurs de $\eta$.

</div>

Frank Wilczek les a baptisés **anyons**, de l'anglais *any*&nbsp;: n'importe lesquels.

<div class="dyn-fig">
<div class="fig-titre">L'échange laisse une trace</div>
<div class="tq-tresse"></div>
<p class="dyn-cap">Deux particules dans un plan, et leur histoire, le temps allant vers le haut. Le disque du haut est le plan à l'instant présent. Chaque échange tresse un peu plus les deux fils. À droite, la phase accumulée. Pour un boson ou un fermion, deux échanges ramènent la flèche au départ. Pour un anyon, elle se souvient de la tresse.</p>
</div>

### La théorie de Chern–Simons

Quel lagrangien peut produire de tels objets&nbsp;? Il doit ne rien savoir des distances, donc ne pas contenir la métrique. À deux dimensions d'espace et une de temps, avec un champ de jauge $a\_\mu$, il n'y a guère qu'un candidat&nbsp;:

<div class="bloc bloc-def">
<div class="bloc-titre">Lagrangien de Chern–Simons</div>

<p>$${\mathcal{L}} = -\frac\kappa2\,\epsilon^{\mu\nu\lambda}\,a_\mu\,\partial_\nu a_\lambda$$</p>

</div>

(Une précaution&nbsp;: $a\_\mu$ n'est pas le photon. C'est un champ collectif, fabriqué par la matière elle-même.)

Seule, cette théorie paraît morte. Ses équations sont $f\_{\mu\nu}=0$&nbsp;: pas d'ondes, pas de particules. Et comme rien n'y dépend de la métrique, son énergie est nulle. Mais couplons-la à des charges, avec $a\_\mu J^\mu$. L'équation du champ devient $J^\mu=\kappa\\,\epsilon^{\mu\nu\lambda}\partial\_\nu a\_\lambda$, dont la composante de temps relie la densité de charge au champ magnétique $b$&nbsp;:

<p>$$\rho = -\kappa\,b$$</p>

<div class="bloc bloc-theo">
<div class="bloc-titre">Le message de Chern–Simons</div>

**À chaque charge est attaché un flux.** Une particule de charge $q$ transporte partout avec elle un petit tube de flux $\Phi=-q/\kappa$.

</div>

<details class="encadre calcul">
<summary class="encadre-titre">Deux finesses&nbsp;: le bord, et l'énergie nulle</summary>

**Le bord.** Si l'on change de jauge, $a\_\mu\to a\_\mu+\partial\_\mu\chi$, le lagrangien change d'une dérivée totale, $\partial\_\mu(\chi\\,\epsilon^{\mu\nu\lambda}\partial\_\nu a\_\lambda)$. Dans un échantillon sans bord, elle s'intègre à zéro. S'il a un bord, il reste quelque chose, que l'invariance de jauge ne tolère pas&nbsp;: il doit donc y avoir, sur le bord, des particules dont le défaut compense exactement celui-là. Ce sont les **états de bord** de l'effet Hall quantique, qui transportent le courant sans aucune résistance.

**L'énergie nulle.** Elle ne signifie pas qu'il n'y a rien, mais que tous les états ont la même énergie. Leur nombre dépend de la topologie de la surface&nbsp;: un sur une sphère, davantage sur un tore. Une information stockée dans ces états ne peut être abîmée par aucune perturbation locale, d'où l'idée d'en faire des ordinateurs quantiques.

</details>

### La boucle bouclée

Rassemblons les morceaux. Une charge qui fait le tour d'un flux gagne la phase d'Aharonov–Bohm, ${\mathrm{e}}^{{\mathrm{i}} q\Phi}$. Mais ici, chaque particule **est** à la fois une charge et un flux. Faire tourner l'une autour de l'autre donne donc la phase ${\mathrm{e}}^{-{\mathrm{i}} q^2/\kappa}$. Un tour complet correspond à $\vartheta=2\pi$, d'où

<p>$$2\pi\eta = -\frac{q^2}\kappa\qquad\Longrightarrow\qquad\eta = -\frac{q^2}{2\pi\kappa}$$</p>

Un nombre quelconque. Les particules de Chern–Simons sont des anyons.

Est-ce un jeu de l'esprit&nbsp;? Un gaz d'électrons coincé à l'interface de deux semi-conducteurs, dans un champ magnétique intense et à très basse température, forme un liquide dont les excitations portent un tiers de la charge de l'électron. En 2020, deux expériences, l'une à Paris, l'autre dans l'Indiana, ont fait se croiser et s'entourer ces excitations. La phase mesurée pour un tour est $2\pi/3$. Ni bosons, ni fermions.

## À retenir

1. La topologie compte ce que les déformations ne peuvent pas changer.
2. Aharonov–Bohm&nbsp;: une phase dépend du flux entouré, même si l'on ne touche jamais au champ.
3. Un kink est la frontière entre deux vides. Sa masse est en $1/\lambda$, donc hors de portée de tout diagramme de Feynman.
4. La charge topologique est conservée sans symétrie, parce qu'elle ne dépend que des bords.
5. Un vortex a une énergie infinie, sauf si un champ de jauge compense sa rotation. Le flux est alors quantifié.
6. Dans un monde plat, un échange laisse une trace. Entre bosons et fermions, il y a les anyons.

<div class="encadre pieges">
<div class="encadre-titre">Pièges</div>

- La phase d'Aharonov–Bohm d'un seul chemin n'a pas de sens. Seule une boucle en a un.
- Le kink n'est pas stable parce que son énergie serait minimale&nbsp;: le vide en a moins. Il est stable parce qu'aucun chemin ne l'y conduit.
- La charge topologique n'est pas une charge de Noether.
- Un échange est un **demi**-tour. Un tour complet vaut deux échanges.
- $H=0$ ne veut pas dire «&nbsp;théorie vide&nbsp;».
- Les anyons ne sont pas des particules élémentaires, mais des excitations collectives de systèmes plats.

</div>

**Et maintenant&nbsp;?** Des angles qui s'accordent, des vortex qui comptent&nbsp;: tout cela n'est pas réservé aux tableaux noirs. Il existe un liquide dont chaque goutte est un seul champ quantique, et qui sort tout seul de son verre. C'est la [partie&nbsp;11](../superfluides/).

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../tqc9/">‹ Partie 9</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../superfluides/">Partie 11 ›</a>
</nav>

<script src="/js/legendes.js"></script>
<script src="/js/dynsys.js"></script>
<script src="/js/tqc/commun.js"></script>
<script src="/js/tqc/tqc10.js"></script>
<script type="module" src="/js/tqc/tqc10-3d.js"></script>
