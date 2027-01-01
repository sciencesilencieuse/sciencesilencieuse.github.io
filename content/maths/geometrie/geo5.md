+++
title = "Poursuites"
date = 2021-03-06T14:20:50+01:00
weight = 5
chapter = false
hidden = false
csscommun = ["maths.css", "dyn.css", "tqc.css"]
+++

# Poursuites

Un chien court après un lièvre, un faucon fond sur un étourneau, un missile vise un avion. À chaque instant, le poursuivant doit répondre à une seule question&nbsp;: **dans quelle direction aller maintenant&nbsp;?**

Une règle minuscule, répétée sans cesse, suffit à tracer des courbes magnifiques. Et quand des milliers d'individus la suivent tous ensemble, elle fait danser le ciel.

<div class="tqc-carte">

- [Achille et la tortue](#paradoxe-dachille-et-de-la-tortue)&nbsp;: peut-on seulement rattraper quelqu'un&nbsp;?
- [Courbe de poursuite](#courbe-de-poursuite)&nbsp;: viser sa cible.
- [Interception](#interception)&nbsp;: viser l'endroit où elle sera.
- [Manœuvre d'évitement](#manœuvre-dévitement-de-lenola-gay)&nbsp;: fuir ce qui va plus vite que soi.
- [Poursuite cyclique](#poursuite-cyclique)&nbsp;: chacun court après son voisin.
- [Murmurations](#murmurations)&nbsp;: chacun suit ses voisins, et personne ne commande.

</div>

{{%notice type="note" round="true"%}}
Les cinq premières sections sont *très* inspirées du livre *Chases and Escapes: The Mathematics of Pursuit and Evasion* de Paul Nahin.
{{%/notice%}}

## Paradoxe d'Achille et de la tortue

Dans *La Physique*, Aristote rapporte les célèbres paradoxes de Zénon d'Élée, dont celui d'Achille et de la tortue&nbsp;:

> Celui qui court le plus lentement ne sera jamais rattrapé par le plus rapide. Car le poursuivant doit d'abord atteindre le point d'où est parti le poursuivi, si bien que le plus lent doit toujours avoir une longueur d'avance.

Le temps qu'Achille arrive là où était la tortue, elle a un peu avancé. Le temps qu'il comble ce petit retard, elle a encore avancé. Et ainsi de suite, **une infinité de fois**. Comment pourrait-il en venir à bout&nbsp;?

<div class="dyn-fig">
<div class="fig-titre">Une course, deux façons de la raconter</div>
<div class="pu-zenon"></div>
<p class="dyn-cap">La flèche est Achille. Chaque trait marque un endroit où était la tortue. En bas, les durées des étapes, mises bout à bout&nbsp;: elles ne dépassent jamais la ligne verte.</p>
</div>

Le tour de passe-passe est dans le récit. Zénon consacre autant de temps à raconter chaque étape, alors qu'elles durent de moins en moins. Il s'approche, encore et encore, et l'image est toujours la même. Achille, lui, ne zoome pas&nbsp;: il passe.

**Une infinité d'étapes peut tenir dans une durée finie**, si elles raccourcissent assez vite. L'idée paraît simple aujourd'hui, mais il a fallu plus de deux mille ans pour la rendre rigoureuse.

<details class="encadre calcul">
<summary class="encadre-titre">La somme des étapes</summary>

Supposons qu'Achille aille deux fois plus vite que la tortue, et qu'il lui faille un temps $T$ pour combler l'avance de départ. Pendant ce temps, elle avance de la moitié de cette distance, qu'il parcourt en $T/2$, et ainsi de suite. Il la rattrape donc au bout de

$$T+\frac{T}{2}+\frac{T}{4}+\frac{T}{8}+\cdots = \sum\_{n=0}^{\infty}\frac{T}{2^n} = 2T.$$

Plus généralement, si la vitesse de la tortue est $r$ fois celle d'Achille, avec ${0 < r < 1}$, c'est une série géométrique de raison $r$&nbsp;:

$$T\left(1 + r + r^2 + r^3 + \cdots\right) = \frac{T}{1-r}.$$

Une telle série converge dès que la raison est dans $]-1\\,;1[$. Si la tortue va aussi vite qu'Achille, $r = 1$&nbsp;: toutes les étapes ont la même durée, et Zénon a raison.

</details>

## Courbe de poursuite

On peut donc rattraper la tortue. Mais comment programmer Achille&nbsp;? Deux stratégies viennent à l'esprit&nbsp;:

- **la plus simple**&nbsp;: à chaque instant, aller droit vers la cible&nbsp;;
- **la plus rapide**&nbsp;: calculer où la cible sera, et aller droit vers ce point.

Avec la première, la cible bouge et la direction change sans cesse. Le chemin se courbe&nbsp;: c'est une **courbe de poursuite**.

<div class="dyn-fig">
<div class="fig-titre">Vu du ciel, vu par la vitre</div>
<div class="pu-chasse"></div>
<p class="dyn-cap">L'avion prune, parti de plus haut, chasse l'avion bleu, qui vole tout droit. Les avions sont agrandis. En filigrane, les positions passées du chasseur, telles que le mitrailleur les a vues.</p>
</div>

Regardez surtout par la vitre. Quand le chasseur **vise la cible**, le mitrailleur le voit glisser vers l'arrière en grossissant&nbsp;: il finit toujours dans la queue de l'avion. Quand il **vise le point de rencontre**, le mitrailleur le voit grossir sans bouger.

Tournez aussi la vue extérieure pour regarder les lignes de visée par la tranche&nbsp;: elles s'alignent. Même lancée en plein ciel, **la poursuite reste dans un plan**, celui qui contient le chasseur et la route de sa cible. Rien ne l'en fait jamais sortir. On peut donc tout calculer sur une feuille.

C'est une vieille règle de marin. Un autre bateau dont la direction change passera devant ou derrière. **Un bateau qui grossit toujours dans la même direction va vous heurter.**

<details class="encadre anecdote">
<summary class="encadre-titre">Le manuel du mitrailleur</summary>

En mai 1944, l'armée de l'air américaine explique la courbe de poursuite aux mitrailleurs de ses bombardiers, dessins à l'appui. Cliquez sur une page pour l'agrandir.

<div class="tqc-duo">
<div>
<a href="/images/poursuites/manuel-s5.jpg" data-featherlight="image"><img src="/images/poursuites/manuel-s5.jpg" alt="Page S-5 du manuel : la courbe suivie par le chasseur, et ce que voit le mitrailleur" width="1175" height="1560" loading="lazy" style="display:block;width:100%;height:auto;margin:0"></a>
<p class="tqc-sous">ce que fait le chasseur, puis ce que voit le mitrailleur</p>
</div>
<div>
<a href="/images/poursuites/manuel-s6.jpg" data-featherlight="image"><img src="/images/poursuites/manuel-s6.jpg" alt="Page S-6 du manuel : quatre attaques, de côté, par l'avant, par l'arrière et par le dessus" width="1175" height="1560" loading="lazy" style="display:block;width:100%;height:auto;margin:0"></a>
<p class="tqc-sous">de côté, de face, par l'arrière ou par le dessus&nbsp;: toujours la même courbe</p>
</div>
<div>
<a href="/images/poursuites/manuel-s7.jpg" data-featherlight="image"><img src="/images/poursuites/manuel-s7.jpg" alt="Page S-7 du manuel : le mitrailleur à sa fenêtre" width="1175" height="1560" loading="lazy" style="display:block;width:100%;height:auto;margin:0"></a>
<p class="tqc-sous">«&nbsp;n'oubliez pas que vous bougez, vous aussi&nbsp;»</p>
</div>
<div>
<a href="/images/poursuites/manuel-s8.jpg" data-featherlight="image"><img src="/images/poursuites/manuel-s8.jpg" alt="Page S-8 du manuel : le livreur de journaux à vélo" width="1175" height="1560" loading="lazy" style="display:block;width:100%;height:auto;margin:0"></a>
<p class="tqc-sous">la leçon du livreur de journaux&nbsp;: depuis un vélo en marche, il faut viser avant le perron</p>
</div>
</div>

</details>

<details class="encadre anecdote">
<summary class="encadre-titre">Bouguer, les pirates et les faucons</summary>

Pierre Bouguer étudie le premier les courbes de poursuite, en 1732, à propos d'un navire qui en chasse un autre. L'hydrographe cherche la route du poursuivant s'il pointe à chaque instant son étrave vers sa proie.

La nature n'est pas toujours aussi directe. D'après les mesures de Vance Tucker (2000), les faucons pèlerins fondent sur leur proie en spirale plutôt qu'en ligne droite. L'explication proposée&nbsp;: l'œil du faucon voit le plus nettement sur le côté, à environ $40°$ de l'axe du bec. Tourner la tête freinerait la chute&nbsp;; pour garder la proie bien en vue sans la tourner, il suit une spirale.

La libellule, elle, a choisi la seconde stratégie. Elle manœuvre pour que l'image de sa proie bouge le moins possible sur sa rétine, et vole presque droit vers le point de rencontre. Certaines études lui prêtent jusqu'à $97\ \\%$ de captures réussies.

</details>

<details class="encadre calcul">
<summary class="encadre-titre">L'équation de la courbe</summary>

La cible part de $(x\_0\\,;0)$ et monte à la vitesse $V\_{\text{cible}}$. Le chasseur part de l'origine, à la vitesse $V\_{\text{chasseur}}$.

<div class="schema"><div class="sch-wrap"><div class="sch-fig" style="--w:330px"><svg viewBox="0 0 330 290" role="img" aria-label="Courbe de poursuite : la tangente au chasseur en (x ; y) passe par la cible en (x0 ; Vt)"><path d="M30 262 H318" stroke="#64748B" stroke-width="1.6"/><path d="M40 275 V12" stroke="#64748B" stroke-width="1.6"/><path d="M240 262 V14" stroke="#0B4F7C" stroke-width="2.4"/><path d="M40 262 C95 256 130 226 152 203 C196 156 232 104 240 28" fill="none" stroke="#970E53" stroke-width="2.6"/><path d="M152 203 L240 109" stroke="#970E53" stroke-width="1.5" stroke-dasharray="5 4"/><path d="M152 203 H240" stroke="#94A3B8" stroke-width="1.4" stroke-dasharray="3 3"/><circle cx="152" cy="203" r="5.5" fill="#970E53"/><circle cx="240" cy="109" r="5.5" fill="#0B4F7C"/><circle cx="240" cy="262" r="4" fill="#0B4F7C"/><circle cx="40" cy="262" r="4" fill="#970E53"/></svg>
<span class="sch-l" style="left:38%;top:66%">$(x\,;y)$</span><span class="sch-l s" style="left:75.5%;top:37.5%">$V_{\text{cible}}\,t$</span><span class="sch-l" style="left:59.5%;top:74.5%">$x_0-x$</span><span class="sch-l s" style="left:75%;top:54%">$V_{\text{cible}}\,t-y$</span><span class="sch-l" style="left:72.7%;top:95.5%">$x_0$</span><span class="sch-l" style="left:8%;top:95.5%">$O$</span></div></div></div>

La tangente à la courbe passe par la cible. Sa pente est donc
$$p(x)=\frac{\mathrm dy}{\mathrm dx}=\frac{V\_{\text{cible}}\\,t-y}{x\_0-x}.$$

En un temps $t$, le chasseur a parcouru l'arc compris entre $0$ et $x$&nbsp;:
$$V\_{\text{chasseur}}\\,t = \int\_0^x \sqrt{1+p(u)^2}\\,\mathrm du.$$

On tire $t$ de ces deux relations, et on égale&nbsp;:
$$\frac{1}{V\_{\text{chasseur}}}\int\_0^x\sqrt{1+p(u)^2}\\,\mathrm du = \frac{y+(x\_0-x)\\,p(x)}{V\_{\text{cible}}}.$$

On dérive par rapport à $x$. Avec ${n = V\_{\text{cible}}/V\_{\text{chasseur}}}$, il reste ${n\sqrt{1+p^2} = (x\_0-x)\\,p'(x)}$, qui s'intègre en
$$p(x)=\frac{1}{2}\left[\left(1-\frac{x}{x\_0}\right)^{-n}-\left(1-\frac{x}{x\_0}\right)^{n}\right],$$
puis en
$$y(x)=\frac{n\\,x\_0}{1-n^2} + \frac{x\_0-x}{2}\left[\frac{(1-x/x\_0)^n}{1+n}-\frac{(1-x/x\_0)^{-n}}{1-n}\right].$$

Si $n<1$, la cible est rattrapée en ${x = x\_0}$, après avoir parcouru ${\dfrac{n}{1-n^2}\\,x\_0}$. Le chasseur a parcouru $1/n$ fois plus, soit ${\dfrac{x\_0}{1-n^2}}$.

</details>

C'est finalement bien plus simple à programmer qu'à calculer. Et si la cible se met à zigzaguer, aucune formule ne tient plus, alors que le programme ne change pas d'une ligne.

## Interception

Cessons de poursuivre bêtement, et allons droit au point de rencontre. Où peut-il être&nbsp;?

Le chasseur part de $A$, la cible de $B$. Ils se retrouvent en $I$ s'ils y arrivent **en même temps**. Si la cible va deux fois moins vite, $I$ doit être deux fois plus près de $B$ que de $A$. Les points qui ont cette propriété ne sont pas éparpillés au hasard&nbsp;: ils dessinent un cercle.

<div class="dyn-fig">
<div class="fig-titre">Le cercle des rendez-vous</div>
<div class="pu-apollo"></div>
<p class="dyn-cap">Déplacez le chasseur, la cible, ou la pointe de la flèche bleue. Le chasseur n'a qu'à viser l'endroit où la route de la cible coupe le cercle.</p>
</div>

<div class="bloc bloc-theo">
<div class="bloc-titre">Cercle d'Apollonius</div>

Soit $n$ un nombre positif différent de $1$. Les points $I$ tels que ${BI = n\times AI}$ forment un cercle, centré sur la droite $(AB)$. Si $n = 1$, ils forment la médiatrice de $[AB]$.

</div>

Quand la cible est plus lente, le cercle l'entoure&nbsp;: elle ne peut pas s'échapper. Quand elle est plus rapide, c'est le chasseur qui est entouré, et tout dépend de la route de la cible. Si elle passe assez près, il a même **deux** rendez-vous possibles, un à l'aller et un au retour du cercle. Un chasseur lent mais bien placé peut donc attraper plus rapide que lui&nbsp;: c'est tout l'art du gardien de but.

<details class="encadre calcul">
<summary class="encadre-titre">Le centre, le rayon et l'angle limite</summary>

Les deux trajets durent le même temps, donc ${\dfrac{BI}{AI}=\dfrac{v\_{\text{cible}}}{v\_{\text{chasseur}}}=n}$. Avec ${A(m\\,;0)}$, ${B(p\\,;0)}$ et ${p>m}$, le point ${I(x\\,;y)}$ vérifie
$$\frac{\sqrt{(x-p)^2+y^2}}{\sqrt{(x-m)^2+y^2}}=n.$$

On élève au carré et on regroupe&nbsp;:
$$\left[x-\frac{n^2 m-p}{n^2-1}\right]^2 + y^2 = \left[\frac{n(p-m)}{1-n^2}\right]^2.$$

C'est un cercle de centre $C$, d'abscisse ${\dfrac{n^2m-p}{n^2-1}}$, et de rayon ${\dfrac{n(p-m)}{|1-n^2|}}$.

Si $n>1$, la route limite est tangente au cercle. Dans le triangle $CIB$, rectangle en $I$,
$$\sin\theta = \frac{CI}{CB} = \frac{\dfrac{n(p-m)}{n^2-1}}{p-\dfrac{n^2m-p}{n^2-1}}=\frac{1}{n}.$$

<div class="tqc-fig" style="max-width:400px"><img src="/apollonius2.png" alt="La route limite de la cible est tangente au cercle d'Apollonius"></div>

L'interception est possible si la route de la cible s'écarte de la direction $(BA)$ d'un angle inférieur à ${\theta = \arcsin(v\_{\text{chasseur}}/v\_{\text{cible}})}$.

</details>

## Manœuvre d'évitement de l'Enola Gay

Le 6 août 1945, l'Enola Gay largue sur Hiroshima la bombe qui détruira la ville. Son équipage a environ 43 secondes avant l'explosion. La bombe, une fois lâchée, continue d'avancer sous l'avion. Aller tout droit, c'est donc rester au-dessus d'elle.

Il faut tourner. Mais de combien&nbsp;? Trop peu, et l'on ne s'éloigne guère. Trop, et l'on perd du temps à virer, pour repartir de travers.

<div class="dyn-fig">
<div class="fig-titre">S'éloigner le plus possible en 43 secondes</div>
<div class="pu-virage"></div>
<p class="dyn-cap">Vue du dessus. Le point ocre est la bombe, puis le cercle est l'onde de choc au sol et à l'altitude de l'avion. Cherchez le cap qui éloigne le plus.</p>
</div>

La réponse est géométrique&nbsp;: il faut quitter le virage **quand le point visé est exactement dans le dos**. La trajectoire de sortie est alors la tangente au cercle menée depuis ce point. Le calcul donne environ $152°$. Un demi-tour complet serait presque aussi bon&nbsp;: près du maximum, quelques degrés ne changent presque rien.

<details class="encadre anecdote">
<summary class="encadre-titre">Le conseil d'Oppenheimer</summary>

Paul Tibbets, le pilote, a raconté dans un entretien avec Studs Terkel avoir demandé conseil à Robert Oppenheimer. La réponse fut celle d'un géomètre&nbsp;: partir selon la tangente à l'onde de choc. Dans cet entretien, Tibbets parle d'un virage de $159°$&nbsp;; la plupart des récits retiennent $155°$.

</details>

<details class="encadre calcul">
<summary class="encadre-titre">Le calcul du virage</summary>

**La chute.** Le B-29 vole à $\pu{528 km/h}$ par rapport au sol. L'explosion a lieu après une chute de $\pu{29700 ft}$, soit $\pu{9,053 km}$. En chute libre, ${h=\frac{1}{2}gt^2}$, d'où ${t=\sqrt{2h/g}\approx\pu{43 s}}$, en accord avec la valeur admise.

<div class="tqc-fig" style="max-width:420px"><img src="/enola1.png" alt="Largage de la bombe : chute de 9,053 km, distance horizontale de 5,6 km"></div>

Sans frottement, la bombe avancerait de $\pu{6,3 km}$. Le pilote parle plutôt de $\pu{3,5 mi}$, soit $\pu{5,6 km}$&nbsp;: vu sa forme, il est logique que l'air la freine davantage horizontalement.

**Le rayon.** L'avion vire à pleine vitesse, $\pu{350 mph}$ par rapport à l'air ($\pu{563 km/h}$), ailes inclinées de ${\alpha = 60^\circ}$.

<div class="tqc-fig" style="max-width:380px"><img src="/enola3.png" alt="Les forces sur l'avion incliné de 60 degrés : poids et portance"></div>

La portance $\vec L$ est perpendiculaire aux ailes. Sa composante verticale compense le poids, ${L\cos\alpha = mg}$, et sa composante horizontale fait tourner l'avion, ${L\sin\alpha = ma}$. Donc
$$a = g\tan\alpha = \sqrt3\\,g,\qquad R =\frac{v^2}{g \tan\alpha} \approx \pu{1,4 km}.$$

La masse a disparu&nbsp;: à vitesse et inclinaison égales, un petit coucou et un gros-porteur font le même virage. À bord, on se sent deux fois plus lourd, car ${L = mg/\cos 60^\circ = 2mg}$.

**L'angle.** Les droites $(HA)$ et $(HB)$ sont tangentes au cercle.

<div class="tqc-fig" style="max-width:480px"><img src="/enola2.png" alt="Le virage de A à B, vu du dessus, et le point d'impact H"></div>

Les triangles $HAC$ et $HBC$ sont donc égaux, et l'avion tourne de $2\beta$, avec
$$\beta = \arctan\frac{AH}{R}=\arctan\frac{5{,}6}{1{,}4}\approx 76^\circ,\qquad 2\beta\approx152^\circ.$$

**Le temps.** L'arc mesure ${\frac{2\beta}{360}\times 2\pi R \approx \pu{3,7 km}}$. À $\pu{545 km/h}$ (une moyenne entre la vitesse par rapport au sol et la vitesse par rapport à l'air), il demande $\pu{24 s}$. Il en reste $19$ pour filer tout droit. À l'explosion, l'avion est à ${d = 5{,}6+545\times 19/3600 \approx \pu{8,5 km}}$ du point visé. L'animation, qui suit la trajectoire exacte, trouve $\pu{8,3 km}$.

**L'onde de choc.** Supposons qu'elle avance à ${v\_c = \pu{1300 km/h}}$, un peu plus vite que le son. Le bombardier, à la vitesse $v\_b$, est à la hauteur ${h\approx\pu{9,1 km}}$ au-dessus de l'explosion. D'après Pythagore, l'onde le rattrape après un temps $t\_i$ tel que
$$(v\_c\\,t\_i)^2 = (d+v\_b\\,t\_i)^2+h^2.$$

La solution positive est ${t\_i\approx\pu{52 s}}$, à $\pu{18,7 km}$ de l'explosion, soit $\pu{11,6 mi}$. Le pilote parle de $\pu{45 s}$ et de $\pu{11,5 mi}$. Le délai est un peu surestimé, mais l'accord n'est pas mauvais.

</details>

## Poursuite cyclique

Et si tout le monde poursuivait tout le monde&nbsp;? Posons une tortue à chaque sommet d'un polygone régulier. Au départ, chacune se dirige vers sa voisine, et ne la quitte plus des yeux.

<div class="dyn-fig">
<div class="fig-titre">Chacune après sa voisine</div>
<div class="pu-tortues"></div>
<p class="dyn-cap">De temps en temps, on relie les tortues par un trait&nbsp;: le polygone tourne et rétrécit, sans jamais changer de forme.</p>
</div>

Aucune n'a de raison d'aller plus vite ou plus loin que les autres. La figure reste donc un polygone régulier, de plus en plus petit, et toutes se rejoignent au centre. Chacune dessine une **spirale logarithmique**, celle de la coquille du nautile.

Avec quatre tortues, une surprise&nbsp;: chacune parcourt **exactement le côté du carré**. Nul besoin de calcul. Une tortue avance vers sa voisine, mais sa voisine se déplace à angle droit&nbsp;: elle ne fuit pas, elle ne s'approche pas. La distance à combler est la même que si elle était restée sur place.

Plus étrange encore, les tortues tournent autour du centre **une infinité de fois**, sur un chemin de longueur finie, en un temps fini. Zénon aurait adoré.

En assemblant six poursuites à trois tortues, on obtient un hexagone qui vous rappelle peut-être quelque chose&nbsp;: c'est le logo de ce site, en haut à gauche.

<details class="encadre anecdote">
<summary class="encadre-titre">Trois chiens, quatre souris, quelques scarabées</summary>

Édouard Lucas pose le problème en 1877, avec trois chiens. L'inventeur des tours de Hanoï reçoit une réponse d'Henri Brocard la même année, dans la même revue. Depuis, l'énigme a changé d'animaux au gré des auteurs&nbsp;: on la connaît aujourd'hui sous le nom de problème des souris, ou des scarabées.

</details>

<details class="encadre calcul">
<summary class="encadre-titre">La spirale et sa longueur</summary>

Repérons une tortue par ses coordonnées polaires $(r\\,;\theta)$ autour du centre, avec $\theta = 0$ au départ.

<div class="tqc-fig" style="max-width:360px"><img src="/schematortue.png" alt="La vitesse d'une tortue, décomposée vers le centre et perpendiculairement"></div>

Sa vitesse $v$, dirigée vers sa voisine, se décompose en
$$v\_r = \frac{\mathrm dr}{\mathrm dt} = -v\sin\frac{\pi}{n},\qquad v\_\theta = r\frac{\mathrm d\theta}{\mathrm dt} = v\cos\frac{\pi}{n}.$$

En divisant la première relation par la seconde,
$$\frac{\mathrm dr}{r} = - \tan\left(\frac{\pi}{n}\right)\mathrm d\theta,$$
ce qui s'intègre en une spirale logarithmique&nbsp;:
$$r(\theta) = r(0)\\,\mathrm e^{-\theta\tan(\pi/n)}.$$

La distance au centre diminue à vitesse constante. Le trajet a donc pour durée $T$ et pour longueur $L$
$$T = \frac{r(0)}{v \sin(\pi/n)},\qquad L = vT = \frac{r(0)}{ \sin(\pi/n)}.$$

Le côté du polygone vaut ${a = 2\\,r(0)\sin(\pi/n)}$, d'où ${L = \dfrac{a}{2\sin^2(\pi/n)}}$. Pour un carré, ${\sin^2(\pi/4) = 1/2}$ et ${L = a}$.

</details>

## Murmurations

Un soir d'hiver, des milliers d'étourneaux tournent au-dessus des arbres où ils vont dormir. Le nuage s'étire, se plie, se noircit, se retourne d'un seul coup. On dirait un seul animal.

On appelle ce ballet une **murmuration**, du latin *murmurare*&nbsp;: c'est le bruissement de milliers d'ailes. Les Anglais emploient le mot pour les étourneaux depuis le XV<sup>e</sup> siècle.

**Qui dirige la danse&nbsp;?** Dans cette vidéo, Mehdi Moussaïd (Fouloscopie) répond cinq fois à la question, du plus simple au plus profond, à propos des bancs de poissons. Cette section suit le même chemin, avec des oiseaux que vous pourrez dérégler.

{{< youtube-plus id="Ch7VxxTBe1c" ratio="16x9" width="800" shadow=true rounded=true >}}

### La nouvelle court plus vite que les oiseaux

Première idée&nbsp;: il y a un chef. Mais comment se ferait-il entendre de tous au même instant&nbsp;? En 1931, après des années d'observation, le naturaliste Edmund Selous ne voit qu'une explication, et publie *La Transmission de pensée (ou quoi d'autre&nbsp;?) chez les oiseaux*.

Les caméras ont tranché. Le virage n'est pas simultané&nbsp;: c'est une **vague**, trop rapide pour nos yeux. Un oiseau tourne, ses voisins l'imitent, puis les voisins de ses voisins.

<div class="dyn-fig">
<div class="fig-titre">Un virage de proche en proche, trois fois ralenti</div>
<div class="mu-onde"></div>
<p class="dyn-cap">Touchez un oiseau pour le faire tourner. En prune, ceux qui virent&nbsp;; en pointillé, la distance qu'un messager ailé aurait parcourue.</p>
</div>

Aucun oiseau ne transporte la nouvelle, et pourtant elle voyage, comme la *ola* dans un stade. Elle va bien plus vite que les oiseaux eux-mêmes&nbsp;: dans de vraies volées d'étourneaux, on a mesuré entre $20$ et $40\ \mathrm{m/s}$.

<details class="encadre anecdote">
<summary class="encadre-titre">L'effet Trafalgar et les danseuses de cabaret</summary>

Les biologistes parlent d'**effet Trafalgar**. Lors de la bataille de 1805, les frégates de Nelson surveillaient la flotte ennemie bien au-delà de l'horizon de l'amiral. Chacune répétait avec ses pavillons le signal de la précédente, et le message arrivait bien avant le plus rapide des navires.

En 1984, Wayne Potts filme des volées de bécasseaux et trouve une vague trois fois plus rapide que ne le permettraient les réflexes de chacun. Son explication&nbsp;: les oiseaux la voient venir, et se préparent. C'est ainsi que les danseuses d'une revue lèvent la jambe en cascade, sans attendre que leur voisine ait fini. Il baptise cette idée l'**hypothèse de la ligne de danseuses**.

</details>

### Trois règles, et personne aux commandes

Reste à savoir ce que fait *un* oiseau. En 1982, dans une revue japonaise de science de la pêche, Ichiro Aoki propose trois réflexes, selon la distance du voisin&nbsp;:

- **trop près**, je m'écarte, pour éviter la collision&nbsp;;
- **à bonne distance**, je prends la même direction que lui&nbsp;;
- **trop loin**, je me rapproche, pour ne pas rester seul.

Autour de chaque oiseau, cela dessine trois sphères emboîtées, comme des poupées russes. Il leur manque un cône&nbsp;: l'**angle mort**, derrière la tête.

<div class="dyn-fig">
<div class="fig-titre">Les trois sphères</div>
<div class="mu-zones"></div>
<p class="dyn-cap">Attrapez un voisin et faites-le changer de sphère&nbsp;: la flèche ocre montre où l'oiseau noir veut aller. Ailleurs, le même geste fait tourner la scène.</p>
</div>

C'est exactement ce que l'on fait dans une foule, ou sur l'autoroute&nbsp;: garder ses distances, suivre le mouvement, ne pas se laisser distancer. Aucune de ces règles ne parle de la nuée. Aucun oiseau ne sait qu'elle existe.

<details class="encadre anecdote">
<summary class="encadre-titre">De la pêche au cinéma</summary>

Aoki teste son idée sur un banc de huit poissons, calculé pas à pas et tracé à la machine. Presque personne ne le lit.

Cinq ans plus tard, l'informaticien Craig Reynolds cherche à animer des oiseaux sans les dessiner un par un. Il retrouve les trois mêmes règles sans connaître Aoki, et baptise ses créatures des ***boids***. Hollywood s'en empare&nbsp;: les chauves-souris et les pingouins de *Batman, le défi* (1992), puis les troupeaux de *Jurassic Park*. Reynolds reçoit un Oscar technique en 1998.

Pendant près de vingt ans, biologistes et informaticiens travaillent ainsi sur le même modèle sans le savoir. Iain Couzin les réunit en 2002.

</details>

### Le laboratoire

Donnons ces règles à cent oiseaux, et voyons. Il n'y a que quelques boutons à tourner&nbsp;:

- **la couche d'alignement**&nbsp;: à quel point on copie la direction des autres&nbsp;;
- **la couche d'attraction**&nbsp;: jusqu'où l'on cherche de la compagnie&nbsp;;
- **l'erreur**&nbsp;: un oiseau n'est pas une machine, il vise toujours un peu à côté&nbsp;;
- **le champ de vision**&nbsp;: plus il est étroit, plus l'angle mort est grand.

<div class="dyn-fig">
<div class="fig-titre">Cent oiseaux, trois règles</div>
<div class="mu-labo"></div>
<p class="dyn-cap">Faites tourner la scène. La couleur d'un oiseau dit sa direction, et les points gris sont immobiles. Sur la carte, déplacez le point blanc pour changer l'épaisseur des deux couches.</p>
</div>

Les mêmes oiseaux, les mêmes règles, et des ballets qui n'ont rien à voir&nbsp;:

<div class="tableau-large">

| ce que l'on voit | le réglage | dans la nature |
|:--|:--|:--|
| **l'essaim** | on reste ensemble, sans s'aligner | les moucherons autour d'une lampe |
| **le tourbillon** | on s'aligne un peu, on s'attire beaucoup | les bancs de barracudas ou de carangues |
| **le vol changeant** | on s'aligne, mais on regarde surtout devant soi | les étourneaux au crépuscule |
| **le vol parallèle** | on s'aligne beaucoup | les oiseaux en migration |
| **l'éclatement** | on ne regarde pas assez loin | la volée se disperse |

</div>

Le **tourbillon** est le plus surprenant. Personne n'a décidé de tourner en rond, et pourtant la nuée devient un anneau, creux au milieu. Chacun suit celui de devant et se sent attiré vers l'intérieur&nbsp;: à force de tourner un peu, la file se referme. L'axe et le sens, eux, sont tirés au sort&nbsp;: dans l'espace, rien ne distingue le haut du bas pour ces oiseaux-là. La caméra pivote pour vous montrer l'anneau de trois quarts.

Le **vol changeant** réserve une autre surprise. Rétrécissez le champ de vision&nbsp;: ceux de devant ne voient plus ceux de derrière, et ne les attendent plus. La nuée s'étire en ruban, et se met à serpenter.

Entre deux régions de la carte, pas de transition douce&nbsp;: un petit tour de bouton, et **toute la nuée change de nature**. Voilà comment des milliers d'animaux passent d'une figure à l'autre sans se concerter. Il suffit que chacun modifie un peu sa façon d'écouter.

Lâchez enfin un prédateur sur un vol parallèle. La nuée s'ouvre autour de lui et laisse un trou, que les biologistes nomment *vacuole*. Il passe&nbsp;: elle se referme. Cette parade n'est écrite nulle part dans les règles.

<details class="encadre anecdote">
<summary class="encadre-titre">Le manège mortel des fourmis</summary>

En 1921, le naturaliste William Beebe décrit, en Guyane britannique, une colonne de fourmis légionnaires qui tourne en rond dans la jungle. Le cercle mesure environ $370$ mètres de tour, et chaque fourmi met deux heures et demie à le boucler.

Ces fourmis sont presque aveugles et suivent l'odeur laissée par la précédente. Si la tête de la colonne croise sa propre piste, la boucle se ferme, et plus rien ne leur dit d'en sortir. Beaucoup meurent d'épuisement. Une bonne règle locale ne donne pas toujours un bon résultat.

</details>

<details class="encadre calcul">
<summary class="encadre-titre">Les équations de la nuée</summary>

L'oiseau $i$ est en $\vec c\_i$ et vole à vitesse constante dans la direction du vecteur unitaire $\vec v\_i$. Notons $\vec u\_{ij}$ le vecteur unitaire qui va de $i$ vers $j$, et $d\_{ij}$ leur distance. La direction souhaitée est la somme de trois termes&nbsp;:

$$\vec d\_i = -\\,4\sum\_{\text{répulsion}}\left(1 - \frac{d\_{ij}}{r\_r}\right)\vec u\_{ij}\\;+\\;\Big\langle \vec v\_j\Big\rangle\_{\text{alignement}}\\;+\\;\Big\langle \vec u\_{ij}\Big\rangle\_{\text{attraction}},$$

où $\langle\cdot\rangle$ désigne la somme ramenée à la longueur $1$. On dévie un peu cette direction au hasard&nbsp;: c'est l'**erreur**. L'oiseau pivote ensuite vers elle, d'au plus $40°$ par unité de temps, pendant laquelle il avance de $3$ unités de longueur.

L'unité de longueur est le rayon de répulsion ${r\_r = 1}$. Les voisins situés dans l'angle mort sont ignorés.

Deux nombres résument l'état de la nuée, de $N$ oiseaux et de centre $\vec c$&nbsp;:
$$P = \frac1N\left\|\sum\_i \vec v\_i\right\|,\qquad M = \frac1N\left\|\sum\_i \frac{\vec c\_i - \vec c}{\\|\vec c\_i - \vec c\\|}\wedge\vec v\_i\right\|.$$

L'**alignement** $P$ vaut $1$ si tous volent dans la même direction. La **rotation** $M$ vaut $1$ si tous tournent autour du centre. Essaim&nbsp;: les deux sont faibles. Tourbillon&nbsp;: seul $M$ est grand. Vol parallèle&nbsp;: $P$ est grand.

C'est le modèle publié en 2002 par Couzin et ses collègues, dans l'espace comme chez eux. Une seule différence notable&nbsp;: dans leur version, un voisin trop proche fait oublier tous les autres. Ici, la répulsion grandit peu à peu, et le vol est plus lisse. La carte des comportements a été calculée avec le programme de l'animation&nbsp;: six tirages pour chacun des $88$ réglages, avec une erreur de $3°$ et un champ de vision de $270°$.

</details>

### Une mémoire que personne ne possède

Épaississons lentement la couche d'alignement, puis revenons en arrière, tout aussi lentement. On s'attend à revoir le même film à l'envers.

<div class="dyn-fig">
<div class="fig-titre">L'aller n'est pas le retour</div>
<div class="mu-memoire"></div>
<p class="dyn-cap">En trait large, la moyenne de 24 voyages. En trait fin, celui qui se déroule sous vos yeux, et qui peut s'en écarter.</p>
</div>

À l'aller, l'essaim devient tourbillon, puis le tourbillon s'ouvre en vol parallèle. Au retour, les oiseaux **restent alignés** presque jusqu'au bout, et le tourbillon ne revient pas.

Pour un même réglage, la nuée peut donc être dans deux états. Lequel&nbsp;? Cela dépend de son passé. Pourtant, aucun oiseau ne se souvient de rien&nbsp;: **la mémoire est dans la forme du groupe**, pas dans les têtes. Une fois tous alignés, ils se maintiennent alignés les uns les autres.

Un aimant fait de même&nbsp;: il garde son aimantation une fois retiré du champ qui l'a créée. Les physiciens parlent d'**hystérésis**. Gardez cet aimant en tête, il va resservir.

### Sept voisins, pas un de plus

Les trois sphères font une prédiction&nbsp;: dans une nuée serrée, un oiseau a beaucoup de voisins dans ses sphères&nbsp;; dans une nuée étirée, presque aucun. Est-ce vrai&nbsp;?

En 2008, une équipe de Rome photographie des étourneaux sous plusieurs angles et reconstruit la position de chaque oiseau dans l'espace. Verdict&nbsp;: serrée ou étirée, peu importe. Chaque étourneau tient compte de **ses six ou sept plus proches voisins**, où qu'ils soient. Il ne mesure pas une distance, il compte des têtes.

<div class="dyn-fig">
<div class="fig-titre">Écouter un cercle, ou compter jusqu'à sept</div>
<div class="mu-sept"></div>
<p class="dyn-cap">Ici, tout est à plat, pour que l'on voie bien les traits&nbsp;: ils relient chaque oiseau à ceux qu'il écoute. Étirez la volée, puis laissez-la voler.</p>
</div>

Étirez la volée. Avec les cercles, les liens cassent et les oiseaux ne s'entendent plus. Avec les sept voisins, le filet s'étire sans se rompre, et la volée peut se resserrer. Pour une proie dont la survie dépend du groupe, c'est un avantage précieux. D'après les simulations de l'équipe romaine, une volée qui suit cette règle résiste bien mieux à l'attaque d'un prédateur.

Et pourquoi sept&nbsp;? Écouter plus de monde rend le groupe plus sûr de lui, mais demande plus d'attention. En 2013, une équipe a calculé le meilleur compromis à partir des positions de vrais étourneaux&nbsp;: **six ou sept voisins**.

<details class="encadre">
<summary class="encadre-titre">Et ce que l'oiseau voit vraiment&nbsp;?</summary>

Un animal ne trace pas de cercles et ne compte pas jusqu'à sept. Il **voit**. En 2015, Iain Couzin et ses collègues reconstituent ce que chaque poisson d'un banc a sur la rétine, voisins cachés compris. C'est ce réseau de regards qui prédit le mieux la propagation d'une fuite. Les cercles et les sept voisins en sont de bonnes approximations.

Autre surprise&nbsp;: les plus influents ne sont pas au centre du banc, mais au bord, surtout à l'avant. Ils ont moins de voisins à suivre, donc plus de liberté pour donner l'alerte. Et ce sont eux qui voient arriver le danger.

</details>

### Un aimant qui vole

En 1995, le physicien Tamás Vicsek simplifie encore. Plus de répulsion, plus d'attraction. Une seule règle&nbsp;: **prendre la direction moyenne de ses voisins, à une erreur près**.

Il reconnaît alors un vieux problème. Dans un morceau de fer, chaque atome est une minuscule boussole qui s'aligne sur ses voisines, tandis que la chaleur les secoue. À froid, toutes s'accordent&nbsp;: c'est un aimant. Au-delà de $770\ °\mathrm C$ environ, l'accord s'effondre. L'erreur des oiseaux joue le rôle de la **température**.

<div class="dyn-fig">
<div class="fig-titre">Chauffer une volée</div>
<div class="mu-aimant"></div>
<p class="dyn-cap">Quatre cents flèches dans un carré sans bord&nbsp;: qui sort d'un côté rentre de l'autre. Sur la courbe, l'ordre moyen pour chaque erreur, et en prune ce que fait cette volée-ci.</p>
</div>

À gauche de la courbe, un vol bien rangé. À droite, des moucherons. Entre les deux, une zone étroite où des groupes naissent, hésitent et se défont. C'est là que la volée est la plus **nerveuse**&nbsp;: un rien la fait basculer.

Or les vrais étourneaux semblent vivre près de cette zone. En 2010, l'équipe romaine, avec Giorgio Parisi, mesure jusqu'où s'étend l'influence d'un oiseau qui change un peu d'allure. Dans une petite volée, sur une petite distance&nbsp;; dans une volée dix fois plus grande, dix fois plus loin. Aussi vaste que soit la nuée, **un bout ressent ce que fait l'autre**.

Trop d'ordre, et le groupe est sourd à l'alerte d'un seul. Trop de désordre, et l'alerte se perd. Au bord du désordre, elle traverse tout le monde. Edmund Selous n'avait pas la bonne explication, mais il avait vu juste&nbsp;: tout se passe comme si la nuée partageait une même pensée.

<details class="encadre anecdote">
<summary class="encadre-titre">Un prix Nobel, des étourneaux et des criquets</summary>

Giorgio Parisi reçoit le prix Nobel de physique en 2021, pour ses travaux sur les systèmes désordonnés. Il raconte ses étourneaux dans un petit livre au titre choisi&nbsp;: *Comme un vol d'étourneaux*.

Le modèle de Vicsek vaut aussi pour ce qui marche. En 2006, une équipe place des criquets dans une arène en forme d'anneau. Peu nombreux, ils errent chacun de leur côté. À partir d'une trentaine, ils se mettent presque aussitôt à défiler tous dans le même sens. Au-delà d'une certaine densité, une promenade devient une invasion.

</details>

<details class="encadre calcul">
<summary class="encadre-titre">Le modèle de Vicsek</summary>

À chaque pas de temps, la direction $\theta\_i$ de la particule $i$ devient la direction moyenne des particules situées à moins de $r$ d'elle, elle comprise, plus une erreur&nbsp;:
$$\theta\_i(t+1) = \big\langle\theta\_j(t)\big\rangle\_{d\_{ij}<r} + \eta\\,\xi\_i,\qquad \xi\_i\in[-\pi\\,;\pi]\ \text{au hasard},$$
puis elle avance d'une longueur fixe dans cette direction. Le nombre $\eta$, entre $0$ et $1$, est l'erreur de la figure. L'ordre est le nombre $P$ du laboratoire.

Le mouvement n'est pas un détail. En dimension 2, un théorème de Mermin et Wagner interdit à des boussoles immobiles, qui peuvent pointer dans toutes les directions, de s'aligner sur de grandes distances dès qu'il y a de l'agitation. En volant, les particules changent de voisines et transportent leur direction au loin. L'ordre devient possible&nbsp;: **elles s'accordent parce qu'elles bougent**.

Vicsek pensait que l'ordre disparaissait de façon continue. On sait depuis que, dans de très grands systèmes, le passage est brutal&nbsp;: des bandes serrées de particules alignées traversent alors un fond désordonné.

</details>

### La nuée au crépuscule

Rassemblons tout. Chaque oiseau écoute ses sept plus proches voisins, s'en écarte, s'aligne, s'en rapproche. Il évite de trop s'éloigner des arbres où il va dormir. Et un faucon rôde.

<div class="dyn-fig">
<div class="fig-titre">Une murmuration</div>
<div class="mu-ciel"></div>
<p class="dyn-cap">Lâchez le faucon et guettez les plis qu'il laisse derrière lui. Montez ensuite à bord d'un oiseau, puis baissez le nombre de voisins écoutés, jusqu'à un seul.</p>
</div>

Le nuage semble s'assombrir par endroits. Rien n'a changé de couleur&nbsp;: les oiseaux sont plus serrés sur la ligne du regard, ou présentent leurs ailes de face en virant.

### Mais pourquoi danser&nbsp;?

On a longtemps pensé que les étourneaux se donnaient rendez-vous pour se tenir chaud la nuit. En 2017, une étude britannique réunit plus de trois mille observations envoyées par des amateurs. La température n'explique pas la taille des murmurations. Les prédateurs, si&nbsp;: un rapace était présent près d'une fois sur trois, et les ballets étaient alors plus grands et plus longs. En moyenne, le spectacle dure $26$ minutes.

Dans la foule, chaque oiseau a moins de chances d'être celui qu'on attrape, et le faucon peine à suivre une seule proie dans ce tourbillon. **La danse est un bouclier.**

Et voilà peut-être la plus belle des poursuites de cette page. Un chasseur solitaire connaît la courbe de poursuite et le point de rencontre. En face, des milliers de proies n'appliquent que trois règles, et n'en savent rien.

## À retenir

1. **Une infinité d'étapes peut durer un temps fini**&nbsp;: c'est ainsi qu'Achille rattrape la tortue.
2. **Viser la cible courbe la trajectoire**&nbsp;; viser le point de rencontre va plus vite. Vu de la cible, le chasseur grossit alors sans bouger.
3. **Les points de rencontre possibles forment un cercle**, celui d'Apollonius.
4. **Une nuée n'a pas de chef**&nbsp;: s'écarter, s'aligner, se rapprocher suffit. Le reste naît tout seul.
5. **Un petit changement de réglage change tout le groupe**&nbsp;: essaim, tourbillon ou vol parallèle.
6. **Au bord du désordre, l'information traverse toute la nuée**&nbsp;: c'est là que volent les étourneaux.

## Pour aller plus loin

Livres&nbsp;: Paul Nahin, *Chases and Escapes: The Mathematics of Pursuit and Evasion* (Princeton University Press)&nbsp;; Giorgio Parisi, *Comme un vol d'étourneaux* (Flammarion).

**Les règles.** I. Aoki, « A simulation study on the schooling mechanism in fish », *Nippon Suisan Gakkaishi* 48 (1982)&nbsp;; C. Reynolds, [« Flocks, herds and schools: a distributed behavioral model »](https://www.cs.princeton.edu/courses/archive/spr01/cs598b/papers/reynolds87.pdf), *SIGGRAPH* (1987)&nbsp;; I. Couzin et al., [« Collective memory and spatial sorting in animal groups »](https://www.cs.princeton.edu/courses/archive/fall24/cos597C/bib/couzinKJRF.pdf), *Journal of Theoretical Biology* 218 (2002), d'où viennent la carte et l'hystérésis.

**Les étourneaux.** M. Ballerini et al., « Interaction ruling animal collective behavior depends on topological rather than metric distance », *PNAS* 105 (2008)&nbsp;; A. Cavagna et al., « Scale-free correlations in starling flocks », *PNAS* 107 (2010)&nbsp;; G. Young et al., [« Starling flock networks manage uncertainty in consensus at low cost »](https://pmc.ncbi.nlm.nih.gov/articles/PMC3561045/), *PLOS Computational Biology* 9 (2013)&nbsp;; A. Attanasi et al., [« Information transfer and behavioural inertia in starling flocks »](https://pmc.ncbi.nlm.nih.gov/articles/PMC4173114/), *Nature Physics* 10 (2014)&nbsp;; A. Goodenough et al., [« Birds of a feather flock together »](https://pmc.ncbi.nlm.nih.gov/articles/PMC5476259/), *PLOS ONE* 12 (2017).

**L'onde, les regards et l'aimant.** W. Potts, [« The chorus-line hypothesis of manoeuvre coordination in avian flocks »](https://www.nature.com/articles/309344a0), *Nature* 309 (1984)&nbsp;; S. Rosenthal et al., « Revealing the hidden networks of interaction in mobile animal groups », *PNAS* 112 (2015)&nbsp;; T. Vicsek et al., « Novel type of phase transition in a system of self-driven particles », *Physical Review Letters* 75 (1995)&nbsp;; J. Buhl et al., « From disorder to order in marching locusts », *Science* 312 (2006).

D'autres nuées à dérégler&nbsp;: [Flock'n Roll](https://www.complexity-explorables.org/explorables/flockn-roll/) (en anglais), le simulateur de la vidéo.

{{< script "js/dynsys.js" >}}
{{< script "js/tqc/commun.js" >}}
{{< script "js/poursuites/poursuites.js" >}}
{{< script "js/poursuites/moteur.js" >}}
{{< script "js/poursuites/murmurations.js" >}}
<script type="module" src="/js/poursuites/chasse3d.js"></script>
<script type="module" src="/js/poursuites/murmurations3d.js"></script>
