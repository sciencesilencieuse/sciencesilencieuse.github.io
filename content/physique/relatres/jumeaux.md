+++
title = "Le paradoxe des jumeaux"
date = 2026-12-31T00:00:00+01:00
weight = 4
csscommun = ["maths.css", "dyn.css", "tqc.css", "relat.css"]
+++

<nav class="tqc-nav" aria-label="Navigation entre les pages">
<a class="tqc-prec" href="../masse-photon/">‹ Masse du photon</a>
<a class="tqc-som" href="../">Relativité restreinte</a>
<a class="tqc-suiv" href="../champ-magnetique/">Champ magnétique ›</a>
</nav>

# Le paradoxe des jumeaux

Bob et Alice ont 20 ans, au jour près. Alice part dans une fusée à 3/5 de la vitesse de la lumière, fait demi-tour, et revient. Sur Terre, 10 ans ont passé&nbsp;: Bob a 30 ans. Alice en a **28**.

Ce n'est pas encore le paradoxe. Le voici&nbsp;: pour Alice, c'est Bob qui s'est éloigné puis rapproché. Le mouvement est relatif, non&nbsp;? Alors c'est Bob qui devrait être le plus jeune. Ils ne peuvent pas avoir raison tous les deux, puisqu'à la fin ils se retrouvent face à face et qu'il suffit de regarder.

{{< youtube-plus id="wmuh2K08jwY" ratio="16x9" width="800" shadow="true" rounded="true" >}}

<h2 id="trouver-le-bon-damier" class="rel-num">Trouver le bon damier</h2>

Pour trancher, il faut savoir comment Alice découpe l'espace et le temps. Couvrons l'espace-temps de Bob d'un damier&nbsp;: l'espace à l'horizontale, le temps vers le haut, une case d'une heure sur une heure-lumière. La lumière suit les diagonales. À quoi ressemble le damier d'Alice&nbsp;?

<div class="dyn-fig">
<div class="fig-titre">Trois gestes pour passer de Bob à Alice</div>
<div class="ju-damier"></div>
<p class="dyn-cap">Prenez les boutons dans l'ordre et surveillez les nombres. En ocre, la lumière. En tirets roses, la diagonale des cases d'Alice&nbsp;: les deux doivent coïncider.</p>
</div>

**Pencher le temps.** Alice avance, son axe du temps penche. C'est la relativité de Galilée. L'aire des cases est conservée, tout le monde s'accorde sur l'heure, mais la lumière irait à 1,6 $c$ pour elle. L'expérience dit non.

**Pencher aussi l'espace.** Pour que la lumière reste sur la diagonale des cases, il faut pencher l'autre axe d'autant. La lumière va à $c$ pour les deux. Mais regardez la dernière ligne&nbsp;: à 5 h chez Bob, Alice en est aussi à 5 h, alors qu'à 5 h chez Alice, Bob n'en est qu'à 3,2 h. Bob serait un observateur privilégié. Et les cases ont rétréci.

**Étirer.** Reste à agrandir toutes les cases d'un même facteur, pour que chacun voie chez l'autre exactement la même chose. À 5 h chez l'un, l'autre en est à 4 h, dans les deux sens. L'aire est alors revenue à 1.

<div class="bloc bloc-theo">
<div class="bloc-titre">Les transformations de Lorentz</div>

<p>$$x=\gamma\,(x'+vt')\qquad t=\gamma\,\Bigl(t'+\frac{v}{c^2}x'\Bigr)\qquad \gamma=\frac1{\sqrt{1-v^2/c^2}}$$</p>

Les cases s'étirent le long d'une diagonale et s'écrasent le long de l'autre. **Leur aire ne change pas.**

</div>

<details class="encadre calcul">
<summary class="encadre-titre">Pourquoi l'aire doit être conservée</summary>

Notons $\mathcal T(v)$ le facteur par lequel l'aire d'une case est multipliée quand on passe à un observateur de vitesse $v$. Aller puis revenir ne change rien&nbsp;: $\mathcal T(v)\\,\mathcal T(-v)=1$. Et aucune direction de l'espace n'est spéciale&nbsp;: $\mathcal T(v)=\mathcal T(-v)$. Donc $\mathcal T(v)=1$.

Les deux axes penchés donnent l'aire $1-v^2/c^2$. Il faut la ramener à 1, donc étirer chaque côté de $\gamma=1/\sqrt{1-v^2/c^2}$. Le facteur $\gamma$ ne vient de nulle part ailleurs.

</details>

Voilà le paradoxe bien installé. La situation est **parfaitement symétrique**&nbsp;: à 3/5 de $c$, chacun trouve que l'autre vieillit 4 ans quand il en vieillit 5. Et les deux ont raison.

<h2 id="ce-qui-se-passe-au-demi-tour" class="rel-num">Ce qui se passe au demi-tour</h2>

Suivons Alice. Elle voyage 4 ans à l'aller. Que fait Bob **maintenant**, juste avant le demi-tour&nbsp;? Il faut suivre *sa* ligne d'espace, celle qui penche. Elle coupe la vie de Bob à 3,2 ans. Pour elle, Bob vieillit bien moins vite.

Puis elle fait demi-tour, et tout son damier bascule de l'autre côté.

<div class="dyn-fig">
<div class="fig-titre">Le «&nbsp;maintenant&nbsp;» d'Alice</div>
<div class="ju-demi-tour"></div>
<p class="dyn-cap">La ligne en tirets relie Alice à ce qui est simultané pour elle. Au demi-tour, elle balaie d'un coup la zone ocre de la vie de Bob. Choisissez «&nbsp;Celui de Bob&nbsp;»&nbsp;: sa ligne reste horizontale, et rien ne saute.</p>
</div>

Faisons les comptes d'Alice&nbsp;: 3,2 ans à l'aller, 3,2 ans au retour, et **3,6 ans pendant le demi-tour**. Total&nbsp;: 10 ans. Elle s'attend donc à retrouver un Bob de 30 ans, et c'est ce qui arrive. Bob, lui, compte 4 + 4 = 8 ans pour Alice. **Tout le monde est d'accord.**

Il n'est rien arrivé à Bob pendant ces 3,6 ans, qu'il a vécus un jour après l'autre. C'est le découpage d'Alice qui a tourné. Plus elle est loin, plus une petite rotation balaie de temps.

<div class="bloc bloc-prop">
<div class="bloc-titre">La fin du paradoxe</div>

Les deux voyages ne sont pas symétriques. **Alice a accéléré, Bob non.** Et cela n'est pas relatif&nbsp;: les yeux fermés, Alice l'a senti dans son dos. Elle a utilisé deux damiers, et Bob un seul.

</div>

<h2 id="et-si-on-changeait-de-point-de-vue" class="rel-num">Et si l’on changeait de point de vue&nbsp;?</h2>

On peut encore douter. N'avons-nous pas favorisé Bob en dessinant sa carte&nbsp;? Demandons à quelqu'un d'autre de la dessiner.

<div class="dyn-fig">
<div class="fig-titre">La même histoire, dessinée par n'importe qui</div>
<div class="ju-recentre"></div>
<p class="dyn-cap">Chaque perle est un anniversaire. Les lignes se tordent, mais on compte toujours 10 ans et 8 ans. Et Bob reste le seul à aller tout droit.</p>
</div>

«&nbsp;Alice à l'aller&nbsp;» est le cas le plus parlant. Sur cette carte, elle est d'abord immobile, et c'est Bob qui s'enfuit. Mais pour le rejoindre, elle doit filer à 0,88 $c$, et ce rattrapage lui coûte plus qu'elle n'avait gagné.

Il existe donc une façon de dire les choses qui ne dépend de personne&nbsp;:

<div class="encadre">
<div class="encadre-titre">Le plus long chemin</div>

Entre deux évènements, la ligne **droite** est celle qui dure le plus longtemps. Tout détour fait gagner de la jeunesse. C'est l'inverse de la géométrie ordinaire, où la ligne droite est la plus courte&nbsp;: c'est le [signe moins](../geometrie/#les-rotations-hyperboliques) de l'espace-temps.

</div>

<h2 id="se-regarder-vieillir" class="rel-num">Se regarder vieillir</h2>

«&nbsp;Maintenant, au loin&nbsp;» est une affaire de découpage. Personne ne *voit* cela. Que voient vraiment les jumeaux&nbsp;? Donnons-leur une lampe, et un éclair à chaque anniversaire.

<div class="dyn-fig">
<div class="fig-titre">Un éclair par an</div>
<div class="ju-signaux"></div>
<p class="dyn-cap">À 0,6 c, les éclairs arrivent deux fois moins souvent quand on s'éloigne, deux fois plus souvent quand on se rapproche. C'est l'effet Doppler.</p>
</div>

Aucun saut, cette fois, et aucune discussion possible&nbsp;: on compte. Alice reçoit 2 éclairs pendant 4 ans, puis 8 pendant 4 ans. Total 10. Bob en reçoit 4, puis 4. Total 8.

L'asymétrie saute aux yeux. Quand Alice fait demi-tour, elle voit **tout de suite** les éclairs se resserrer. Bob, lui, doit attendre que la nouvelle lui parvienne. Il voit Alice s'éloigner pendant 8 ans, et revenir en 2 ans seulement.

<h2 id="un-demi-tour-progressif" class="rel-num">Un demi-tour progressif</h2>

Un demi-tour instantané aplatirait Alice. La simulation suivante l'adoucit&nbsp;: sa vitesse varie de façon continue, de $+v\_0$ à $-v\_0$, sur une durée réglable. Bob reste immobile, son temps $t$ va de 0 à 10, et l'on prend $c=1$.

<div class="dyn-fig">
<div class="fig-titre">Les âges des jumeaux pendant le demi-tour d'Alice</div>
<div class="jm-fig"></div>
<p class="dyn-cap">À gauche, le diagramme d'espace-temps. À droite, l'âge d'Alice selon Bob (haut) et l'âge de Bob selon Alice (bas)&nbsp;; la diagonale en pointillés marque l'égalité des âges. Faites glisser verticalement dans le diagramme ou horizontalement dans un graphe, ou utilisez le premier curseur, pour changer le temps de Bob. Les nombres en ambre sont l'âge de l'émetteur au départ de chaque signal. L'échelle du diagramme s'adapte à l'amplitude du voyage d'Alice.</p>
</div>

Le saut est devenu une pente raide. L'essentiel n'a pas changé&nbsp;: pendant qu'Alice tourne, le temps de Bob défile pour elle.

<details class="encadre calcul">
<summary class="encadre-titre">Lecture de la simulation</summary>

**Alice vue par Bob.** La droite de simultanéité de Bob est horizontale (en rose, pointillés). Elle coupe la ligne d'univers d'Alice au point où Alice a l'âge propre

<p>$$\tau(t)=\int_0^t\sqrt{1-v(t')^2}\,dt'$$</p>

C'est le graphe du haut. Comme $\sqrt{1-v^2}\le 1$, Alice vieillit moins vite que Bob et revient plus jeune.

**Bob vu par Alice.** La droite de simultanéité d'Alice (en bleu, pointillés) passe par Alice et vérifie $t\'-t=v\\,(x\'-x)$. Elle coupe la ligne d'univers de Bob ($x\'=0$) à l'instant

<p>$$t_{\text{Bob}}=t-v\,x$$</p>

C'est le graphe du bas. À l'aller, $v>0$ et $x>0$&nbsp;: la droite monte vers la droite, et Bob paraît plus jeune qu'il ne l'est pour lui-même. Au retour, $v$ est négative et la droite descend vers la droite.

**Les signaux lumineux** (en ambre) relient les deux jumeaux à 45°. Ils indiquent à quel âge de l'autre est partie la lumière reçue à l'instant courant. Ce n'est pas la même chose que l'âge de l'autre «&nbsp;maintenant&nbsp;», qui dépend du référentiel.

**Le demi-tour.** La droite de simultanéité d'Alice pivote, et l'âge de Bob pour Alice avance vite&nbsp;:

<p>$$\frac{d t_{\text{Bob}}}{dt}=1-v^2-x\,\frac{dv}{dt}$$</p>

Pendant le demi-tour, $dv/dt$ est négatif&nbsp;: le terme $-x\\,dv/dt$ est positif, d'autant plus grand qu'Alice est loin de Bob et que le demi-tour est bref. Avec le bouton «&nbsp;Demi-tour brutal&nbsp;», cette avance devient un saut de $2v\_0\\,x\_{\max}$, où $x\_{\max}$ est la distance au moment du demi-tour.

</details>

<h2 id="de-l-acceleration-a-la-gravite" class="rel-num">De l’accélération à la gravité</h2>

Dans une fusée qui accélère, on est plaqué au sol. Les yeux fermés, impossible de distinguer cette poussée du poids. Einstein en fait un principe&nbsp;: accélération et gravité sont **équivalentes**. Or nous venons de voir que, pour Alice qui accélère, le temps de Bob, loin «&nbsp;au-dessus&nbsp;» d'elle, file plus vite. La même chose doit donc être vraie près d'une planète&nbsp;: **le temps passe plus vite en altitude**.

C'est mesuré tous les jours. Une horloge en orbite subit les deux effets&nbsp;: sa vitesse la retarde, son altitude l'avance.

<div class="dyn-fig">
<div class="fig-titre">Une horloge en orbite, comparée à une horloge au sol</div>
<div class="ju-gps"></div>
<p class="dyn-cap">Près du sol, la vitesse gagne&nbsp;: les astronautes de la station vieillissent un peu moins que nous. Au-dessus de 3 200 km, l'altitude l'emporte.</p>
</div>

Les satellites du GPS prennent 38 microsecondes d'avance par jour. À la vitesse de la lumière, cela fait 11 km. Pour l'éviter, on règle leurs horloges au sol un peu trop lentement&nbsp;: 10,229 999 995 43 MHz au lieu de 10,23. Une fois en orbite, elles battent juste.

<div class="encadre anecdote">
<div class="encadre-titre">Rajeunir près d'un trou noir</div>

Près d'un trou noir, l'effet n'a plus de limite. Celui du centre de notre galaxie a un horizon de 12,7 millions de kilomètres de rayon. Restez immobile un an à un million de kilomètres au-dessus&nbsp;: 3,7 ans passent au loin. Pour qu'il s'écoule **un siècle**, il faut descendre jusqu'à 1 300 km de l'horizon. Il faudrait de bons moteurs.

</div>

## À retenir

1. À vitesse constante, tout est symétrique&nbsp;: chacun trouve que l'autre vieillit moins vite.
2. Celle qui **accélère** change de damier. Son «&nbsp;maintenant&nbsp;» balaie 3,6 ans de la vie de Bob, et les comptes tombent juste&nbsp;: 10 et 8.
3. Vus de n'importe où, les âges sont les mêmes. Entre deux rendez-vous, **la ligne droite est la plus longue à vivre**.
4. Pour savoir ce que l'on *voit*, on compte les éclairs. Pas de saut, même résultat.
5. L'accélération mène à la gravité&nbsp;: le temps passe plus vite en altitude, et le GPS en tient compte.

Le même voyage se lit avec une simple règle graduée dans le [diagramme d'Epstein](../temps-propre/#ce-que-l-on-voit-d-un-coup-d-oeil).

<script src="/js/dynsys.js"></script>
<script src="/js/tqc/commun.js"></script>
<script src="/js/relat/outils.js"></script>
<script src="/js/relat/jumeaux.js"></script>
<script src="/js/jumeaux.js"></script>
