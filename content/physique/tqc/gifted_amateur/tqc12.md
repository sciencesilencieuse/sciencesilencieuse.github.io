+++
title = "TQC-13 : phénomènes critiques"
date = 2026-07-28T14:00:00+01:00
weight = 14
hidden = true
csscommun = ["maths.css", "dyn.css", "dyn-libre.css", "tqc.css"]
+++

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../tqc11/">‹ Partie 12</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../tqc13/">Partie 14 ›</a>
</nav>

# Un même nombre pour le fer et le gaz

<p class="tqc-source">Partie 13 des notes de lecture de <i>Quantum Field Theory for the Gifted Amateur</i>, de Thomas Lancaster et Stephen Blundell.</p>

Chauffez un barreau de fer. À 770&nbsp;°C, d'un coup, il cesse d'être un aimant. Juste avant, son aimantation s'effondre en suivant une certaine courbe.

Prenez maintenant une bouteille de gaz carbonique à moitié pleine de liquide, et réchauffez-la. À 31&nbsp;°C, d'un coup, la surface entre le liquide et le gaz disparaît&nbsp;: il n'y a plus qu'un seul fluide. Juste avant, la différence de densité entre les deux s'effondre en suivant une certaine courbe.

**C'est la même courbe.** Pas une courbe qui lui ressemble&nbsp;: le même exposant, 0,326, au millième près. D'un côté des électrons dans un cristal, de l'autre des molécules qui se cognent. Qu'ont-ils en commun&nbsp;?

À peu près rien. Et c'est justement la réponse. Vus d'assez loin, ils ont tout oublié d'eux-mêmes, sauf deux choses&nbsp;: le nombre de dimensions de l'espace, et une symétrie. La machine de la [partie&nbsp;12](../tqc11/) va nous le montrer, et nous donner le nombre.

Le chemin&nbsp;:

1. ce que l'on mesure près d'un **point critique**, et ce que l'on voit&nbsp;;
2. une chaîne d'aimants où la machine tourne **exactement**, en deux lignes&nbsp;;
3. ce que prédit la théorie qui ignore les fluctuations, et pourquoi elle se trompe&nbsp;;
4. le calcul de Wilson et Fisher, qui passe par un espace à **3,99 dimensions**&nbsp;;
5. l'universalité.

## Le ferromagnétisme, un tutoriel de renormalisation

### Une expérience de paillasse

Un aimant est une foule de petites flèches (les spins des électrons) qui aiment s'aligner avec leurs voisines. La chaleur les agite. Au-dessus de la **température de Curie** $T\_c$, l'agitation gagne. En dessous, l'entente l'emporte. C'est juste à la frontière que les choses étranges arrivent.

- Le fer devient incroyablement **influençable**&nbsp;: un champ minuscule suffit à l'aimanter.
- Il engloutit de la chaleur presque sans s'échauffer.
- On y trouve des régions alignées de **toutes les tailles**, de quelques atomes jusqu'à l'échantillon entier.

Ce dernier point se voit à l'œil nu dans la bouteille de gaz carbonique. Tout près du point critique, le fluide transparent devient soudain laiteux. Des gouttelettes de toutes tailles se forment et se défont, et celles qui ont la taille d'une longueur d'onde diffusent la lumière. On appelle cela l'**opalescence critique**.

<div class="bloc bloc-def">
<div class="bloc-titre">longueur de corrélation</div>

$\xi$ est la distance jusqu'à laquelle les flèches se tiennent au courant les unes des autres. Au point critique, $\xi\to\infty$.

</div>

<div class="dyn-fig">
<div class="fig-titre">Reculer d'un pas, puis d'un autre</div>
<div class="tq-ising"></div>
<p class="dyn-cap">Un même plan d'aimants (blanc&nbsp;: vers le haut, bleu&nbsp;: vers le bas), vu de trois distances. À chaque recul, on remplace quatre flèches par une seule. Un peu trop chaud, le recul révèle un gris uniforme. Un peu trop froid, une seule couleur. Exactement à $T_c$, les trois images se ressemblent&nbsp;: impossible de dire à quelle distance on est.</p>
</div>

Les trois images disent déjà tout. **Un point critique est un point fixe du groupe de renormalisation**&nbsp;: un système qui se ressemble à toutes les échelles. Et reculer éloigne du point critique, si peu qu'on en soit écarté.

### Des lois de puissance

Quand un phénomène n'a pas de taille caractéristique, la seule loi possible est une puissance. Une exponentielle ${\mathrm{e}}^{-r/\xi}$ contient une longueur, une puissance $r^{-a}$ n'en contient pas.

On mesure l'écart au point critique par la **température réduite** $t=(T-T\_c)/T\_c$, et l'on trouve en effet des puissances partout&nbsp;:

<div class="tableau-large">

| Ce que l'on mesure | Loi | Fer, gaz... |
|---|---|---|
| Aimantation sans champ | $M\sim(-t)^\beta$ | $\beta\approx0{,}326$ |
| Influençabilité (susceptibilité) | $\chi\sim\vert t\vert^{-\gamma}$ | $\gamma\approx1{,}237$ |
| Capacité thermique | $C\sim\vert t\vert^{-\alpha}$ | $\alpha\approx0{,}110$ |
| Longueur de corrélation | $\xi\sim\vert t\vert^{-\nu}$ | $\nu\approx0{,}630$ |
| Aimantation à $T\_c$ dans un champ $B$ | $M\sim B^{1/\delta}$ | $\delta\approx4{,}79$ |
| Corrélation à la distance $r$, à $T\_c$ | $G\sim1/r^{d-2+\eta}$ | $\eta\approx0{,}036$ |

</div>

Ce sont les **exposants critiques**. D'où sortent des nombres pareils&nbsp;?

### Six nombres qui n'en font que deux

Avant tout calcul, voyons ce que le recul impose. Reculons d'un facteur $b$. Le système paraît plus éloigné du point critique&nbsp;: la température réduite devient $t\'=b^{y\_t}t$, et le champ magnétique apparent $h\'=b^{y\_h}h$. (Pourquoi une puissance de $b$&nbsp;? Parce que reculer de 2 puis de 3 doit revenir à reculer de 6.)

Les longueurs, elles, sont divisées par $b$&nbsp;:

<p>$$\xi(t) = b\,\xi(b^{y_t}t)$$</p>

Cette égalité est vraie pour **tous** les $b$. Choisissons donc celui qui nous arrange, celui qui amène $b^{y\_t}t$ à la valeur 1, soit $b=t^{-1/y\_t}$. Il vient

<p>$$\xi(t) = t^{-1/y_t}\,\xi(1)$$</p>

et $\xi(1)$ est un simple nombre. **On vient de démontrer la loi de puissance**, et de trouver son exposant&nbsp;: $\nu=1/y\_t$. En une ligne, en reculant juste assez.

Le même tour, appliqué à l'énergie, donne tous les autres.

<div class="bloc bloc-theo">
<div class="bloc-titre">les relations de Widom</div>

<p>$$\begin{aligned}\nu&amp;=\frac1{y_t} &amp; \alpha&amp;=2-\frac d{y_t} &amp; \beta&amp;=\frac{d-y_h}{y_t}\\\gamma&amp;=\frac{2y_h-d}{y_t} &amp; \delta&amp;=\frac{y_h}{d-y_h} &amp; \eta&amp;=d+2-2y_h\end{aligned}$$</p>

</div>

<details class="encadre calcul">
<summary class="encadre-titre">D'où viennent les cinq autres</summary>

L'énergie libre par unité de volume $f$ est une densité. En reculant, un volume $b^d$ devient un volume 1&nbsp;: $f(t,h)=b^{-d}f(b^{y\_t}t,b^{y\_h}h)$.

**Sans champ**, on choisit $b=|t|^{-1/y\_t}$&nbsp;: $f=|t|^{d/y\_t}\\,\Phi\big(h/|t|^{y\_h/y\_t}\big)$, où $\Phi$ est une fonction qu'on n'a pas besoin de connaître. Chaque dérivée par rapport à $h$ fait sortir un facteur $|t|^{-y\_h/y\_t}$.

- $C$ est la dérivée seconde par rapport à $t$&nbsp;: exposant $d/y\_t-2=-\alpha$.
- $M$ est la dérivée première par rapport à $h$&nbsp;: exposant $(d-y\_h)/y\_t=\beta$.
- $\chi$ est la dérivée seconde par rapport à $h$&nbsp;: exposant $(d-2y\_h)/y\_t=-\gamma$.

**À $T\_c$**, on choisit plutôt $b=h^{-1/y\_h}$&nbsp;: $f=h^{d/y\_h}f(0,1)$, et $M\sim h^{d/y\_h-1}$, donc $1/\delta=(d-y\_h)/y\_h$.

**Pour $\eta$**, on utilise le lien entre influençabilité et corrélations&nbsp;: $\chi=\int{\mathrm{d}}^dr\\,G(r)$. Plus les flèches se tiennent au courant de loin, plus elles répondent en bloc. Avec $G\sim r^{-(d-2+\eta)}$ jusqu'à la distance $\xi$, on obtient $\chi\sim\xi^{2-\eta}$, donc $\gamma=\nu(2-\eta)$.

</details>

Deux nombres pour six exposants&nbsp;: il y a donc quatre relations que l'on peut vérifier **sans aucune théorie**, par exemple

<p>$$\alpha+2\beta+\gamma = 2\qquad\gamma = \beta(\delta-1)$$</p>

<p>$$\gamma = \nu(2-\eta)\qquad\nu d = 2-\alpha$$</p>

Prenez le tableau et essayez&nbsp;: $0{,}110+0{,}652+1{,}237=1{,}999$.

Il ne reste plus qu'à trouver $y\_t$ et $y\_h$.

### Une chaîne d'aimants, exactement

Faisons d'abord tourner la machine sur le cas le plus simple&nbsp;: une file de flèches $s\_i=\pm1$. Deux voisines alignées ont un poids ${\mathrm{e}}^K$, deux voisines opposées ${\mathrm{e}}^{-K}$, où $K=J/k\_BT$ mesure la force de l'entente comparée à l'agitation.

Reculons d'un facteur 2&nbsp;: effaçons une flèche sur deux, en faisant la somme sur ses deux valeurs. Une petite astuce rend le calcul immédiat. Comme $s\_1s\_2$ ne vaut que $\pm1$,

<p>$${\mathrm{e}}^{Ks_1s_2}\;\propto\;1+v\,s_1s_2\qquad\text{avec}\quad v = \tanh K$$</p>

Prenons trois flèches de suite, et sommons sur celle du milieu&nbsp;:

<p>$$\sum_{s=\pm1}(1+v\,s_1s)(1+v\,s\,s_2) = 2\,(1+v^2s_1s_2)$$</p>

(Les termes contenant un seul $s$ s'annulent, et $s^2=1$.) Le résultat a **exactement la même forme**. Le flot complet tient en trois symboles&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">la chaîne d'Ising</div>

<p>$$v' = v^2$$</p>

</div>

Or $v=\tanh K$ est toujours plus petit que 1. Élevez au carré, encore et encore&nbsp;: $0{,}9\to0{,}81\to0{,}66\to0{,}43\to0{,}19\to0{,}03$. **À n'importe quelle température, vue d'assez loin, la chaîne est désordonnée.** Il n'y a pas de transition en une dimension.

C'est bien naturel. Dans une file, il suffit d'une seule brouille entre deux voisines pour que toute la suite bascule. Dans un plan, une région retournée doit payer tout le long de son contour.

<div class="encadre anecdote">
<div class="encadre-titre">Ernst Ising, célèbre sans le savoir</div>

En 1924, dans sa thèse, Ernst Ising montre que cette chaîne n'a pas de transition. Il en conclut, à tort, que le modèle n'explique pas les aimants, même à trois dimensions. Il quitte la recherche et devient professeur de lycée. Chassé par les nazis, il se réfugie au Luxembourg, où il survit comme berger et cheminot. Émigré aux États-Unis, il apprend en 1949 que «&nbsp;le modèle d'Ising&nbsp;» est devenu l'un des plus étudiés de la physique.

</div>

### Le modèle pour trois dimensions

À deux ou trois dimensions, effacer des flèches ne redonne plus la même forme. Changeons donc de langage. Remplaçons les flèches par leur moyenne sur de petits blocs&nbsp;: un champ $\phi(x)$, qui peut prendre toutes les valeurs. Quelle énergie lui donner&nbsp;? La plus simple qui respecte trois exigences.

- Retourner tout l'aimant ne change rien&nbsp;: seules les puissances **paires** sont permises.
- Deux blocs voisins qui diffèrent coûtent de l'énergie&nbsp;: un terme $(\nabla\phi)^2$.
- L'aimantation ne doit pas filer à l'infini&nbsp;: un terme $\phi^4$ positif.

<div class="bloc bloc-def">
<div class="bloc-titre">modèle de Landau–Ginzburg</div>

<p>$$S_E = \int{\mathrm{d}}^dx\left[\frac12(\nabla\phi)^2+\frac{m^2}2\phi^2+\frac\lambda{4!}\phi^4\right]$$</p>

avec $m^2=a(T-T\_c)$.

</div>

C'est la théorie $\phi^4$ en temps imaginaire, notre vieille connaissance. La température est cachée dans $m^2$. Remarquez que rien n'est singulier dans ce lagrangien. Toute l'étrangeté devra venir du comportement collectif.

### Ce que prédit la théorie sans fluctuations

Supposons le champ uniforme. Il ne reste qu'à trouver le creux de $V=\frac{m^2}2\phi^2+\frac\lambda{4!}\phi^4$. Pour $m^2\gt 0$, c'est $\phi=0$. Pour $m^2\lt 0$, ce sont deux creux,

<p>$$\phi = \pm\sqrt{\frac{-6m^2}\lambda}\;\propto\;(T_c-T)^{1/2}$$</p>

<details class="encadre calcul">
<summary class="encadre-titre">Les cinq autres exposants</summary>

**Avec un champ** $h$, l'équilibre est $m^2\phi+\lambda\phi^3/6=h$. Au-dessus de $T\_c$, $\phi$ est petit, donc $\chi=1/m^2\propto1/t$ et $\gamma=1$. À $T\_c$ exactement, $m^2=0$, donc $\phi\propto h^{1/3}$ et $\delta=3$.

**Pour les corrélations**, le propagateur $1/(p^2+m^2)$ donne une portée $\xi=1/m\propto t^{-1/2}$, donc $\nu=\frac12$. À $T\_c$, c'est $1/p^2$, dont la transformée de Fourier est $1/r^{d-2}$, donc $\eta=0$.

**Pour la chaleur**, l'énergie au creux est $-3m^4/2\lambda\propto-t^2$&nbsp;: la capacité thermique fait un saut mais ne diverge pas, $\alpha=0$.

</details>

<div class="tableau-large">

| | $\alpha$ | $\beta$ | $\gamma$ | $\delta$ | $\nu$ | $\eta$ |
|---|---|---|---|---|---|---|
| Sans fluctuations (champ moyen) | 0 | 0,5 | 1 | 3 | 0,5 | 0 |
| Mesuré | 0,110 | 0,326 | 1,237 | 4,79 | 0,630 | 0,036 |

</div>

Tout est faux. Et pourtant l'idée semblait raisonnable. En 1945, Edward Guggenheim avait superposé sur un même graphique les mesures faites sur huit fluides, du néon au méthane. Une seule courbe, et un exposant proche de $\frac13$, pas $\frac12$. L'énigme allait durer vingt-six ans.

<div class="encadre anecdote">
<div class="encadre-titre">La formule au tableau</div>

En 1944, Lars Onsager résout exactement le modèle d'Ising à deux dimensions, par un calcul que très peu de gens purent suivre. Quelques années plus tard, lors d'un congrès, il va au tableau et écrit la formule de l'aimantation, sans un mot sur la démonstration. On y lit $\beta=\frac18$. Ni $\frac12$, ni $\frac13$. Il ne publia jamais sa preuve, et il fallut quatre ans pour qu'un autre, Chen Ning Yang, en trouve une.

</div>

## Le calcul de Wilson et Fisher

### L'échauffement&nbsp;: sans interaction

Prenons d'abord $\lambda=0$. Les modes rapides et les modes lents s'ignorent&nbsp;: les éliminer ne change rien. Il ne reste que le changement d'échelle, donc des puissances de $b$.

Remplaçons $x$ par $bx\'$. Le volume apporte $b^d$, chaque gradient $b^{-1}$. Le champ doit être rééchelonné pour que $\frac12(\nabla\phi)^2$ garde son $\frac12$&nbsp;: il lui faut un facteur $b^{-(d-2)/2}$. Un terme qui contient $n$ champs voit alors son coefficient multiplié par $b^{y\_n}$, avec

<div class="bloc bloc-theo">
<div class="bloc-titre">comptage de puissances</div>

<p>$$y_n = d-n\,\frac{d-2}2$$</p>

</div>

Lisons cette formule comme un verdict. Si $y\_n\gt 0$, le terme **grandit** quand on recule&nbsp;: il est **pertinent**. Si $y\_n\lt 0$, il s'efface&nbsp;: **non pertinent**. S'il est nul, le terme est **marginal**, et il faut regarder de plus près.

<div class="tableau-large">

| Terme | $y\_n$ | À trois dimensions | À quatre |
|---|---|---|---|
| champ $h\phi$ | $(d+2)/2$ | $5/2$ | $3$ |
| masse $m^2\phi^2$ | $2$ | $2$ | $2$ |
| interaction $\lambda\phi^4$ | $4-d$ | $1$ | $0$, marginal |
| $\phi^6$ | $6-2d$ | $0$ | $-2$, s'efface |

</div>

Trois enseignements.

**Deux réglages.** La masse et le champ sont toujours pertinents. Pour rester au point critique, il faut les annuler tous les deux. C'est pour cela que l'expérimentateur doit ajuster deux boutons, température et champ (ou température et pression).

**La dimension 4 est une frontière.** Au-dessus, $\lambda$ s'efface tout seul, et la théorie sans fluctuations devient exacte. On peut vérifier qu'avec $y\_t=2$ et $y\_h=3$, les relations de Widom redonnent exactement 0, ½, 1, 3, ½, 0.

**En dessous, $\lambda$ grandit.** À trois dimensions, impossible de l'ignorer. Voilà pourquoi tout était faux.

<details class="encadre calcul">
<summary class="encadre-titre">Une vérification indépendante&nbsp;: le critère de Ginzburg</summary>

La théorie sans fluctuations est cohérente si les fluctuations sont petites devant $\phi^2$, dans un volume de taille $\xi$.

D'après la théorie elle-même, $\phi^2\sim t\sim\xi^{-2}$, et les fluctuations moyennées sur ce volume valent $\chi/\xi^d\sim\xi^{2-d}$. Le rapport est

<p>$$\frac{\langle\delta\phi^2\rangle}{\phi^2}\sim\xi^{4-d}$$</p>

Quand $\xi\to\infty$, il tend vers zéro si $d\gt 4$ et explose si $d\lt 4$. La même frontière, sans un seul diagramme.

Le même critère donne la largeur de la zone où les fluctuations comptent. Dans un supraconducteur ordinaire, elle est de l'ordre de $10^{-12}$&nbsp;K&nbsp;: personne ne la verra jamais, et la théorie simple y est parfaite. Dans d'autres, elle atteint plusieurs kelvins.

</details>

### Avec interaction&nbsp;: deux diagrammes

Allumons $\lambda$. Les modes rapides influencent maintenant les lents. À une boucle, il n'y a que deux diagrammes, et les impulsions qui y circulent sont celles que l'on élimine, entre $\Lambda/b$ et $\Lambda$.

<div class="schema">
<div class="tqc-fig" style="max-width:380px"><img src="/uneboucle.png" alt="Une boucle refermée sur un vertex, et une bulle entre deux vertex"></div>
<p class="schema-cap">À gauche, la correction de $m^2$. À droite, celle de $\lambda$.</p>
</div>

Ce sont les deux contretermes utiles de la partie&nbsp;12, vus autrement. Ce n'est pas un hasard&nbsp;: un couplage «&nbsp;pertinent&nbsp;» et un diagramme «&nbsp;divergent&nbsp;» sont une seule et même chose.

Reculons par petits pas, $b=1+{\mathrm{d}}\ell$. Avec $\Lambda=1$ et près de quatre dimensions, on obtient

<div class="bloc bloc-theo">
<div class="bloc-titre">équations de flot du ferromagnétique</div>

<p>$$\frac{{\mathrm{d}} m^2}{{\mathrm{d}}\ell} = 2m^2+\frac\lambda{16\pi^2}(1-m^2)$$</p>

<p>$$\frac{{\mathrm{d}}\lambda}{{\mathrm{d}}\ell} = (4-d)\lambda-\frac{3\lambda^2}{16\pi^2}$$</p>

</div>

Chaque morceau se lit. Le 2 et le $4-d$ sont le comptage de puissances. Le reste vient des boucles. Dans la seconde équation, deux forces s'opposent&nbsp;: la dimension fait **grandir** $\lambda$, les boucles le **freinent**, trois fois (une par canal).

<details class="encadre calcul">
<summary class="encadre-titre">Les deux boucles</summary>

Une couche mince d'impulsions, d'épaisseur ${\mathrm{d}}\ell$ autour de $|p|=1$, a un volume $\Omega\_d\\,{\mathrm{d}}\ell$, où $\Omega\_4=1/8\pi^2$ contient les $(2\pi)^{-d}$.

**La masse.** Un vertex, un propagateur, un facteur de symétrie $\frac12$&nbsp;:

<p>$$\delta m^2 = \frac\lambda2\,\frac{\Omega_d\,{\mathrm{d}}\ell}{1+m^2}\simeq\frac{\lambda\Omega_d}2(1-m^2)\,{\mathrm{d}}\ell$$</p>

**Le couplage.** Deux vertex, deux propagateurs, un facteur $\frac12$, et trois canaux&nbsp;:

<p>$$\delta\lambda = -\frac{3\lambda^2}2\,\Omega_d\,{\mathrm{d}}\ell$$</p>

Avec $\Omega\_4/2=1/16\pi^2$, on trouve les deux équations.

Notez que l'impulsion extérieure n'apparaît pas dans la première&nbsp;: la boucle est refermée sur un seul point. Elle ne peut donc pas modifier le terme de gradient, et $\eta$ reste nul à cet ordre.

</details>

### Un point fixe dans 3,99 dimensions

L'équilibre des deux forces est atteint pour

<p>$$\frac{\lambda^*}{16\pi^2} = \frac{4-d}3$$</p>

Et c'est là que Wilson et Fisher ont une idée qui semble folle. Le calcul à une boucle n'est fiable que si $\lambda^\*$ est petit, donc si $d$ est proche de 4. Alors plaçons-nous à $d=4-\varepsilon$, avec $\varepsilon$ minuscule&nbsp;! Dans les formules, $d$ n'est qu'un nombre, et rien n'interdit de lui donner la valeur 3,99.

<div class="encadre anecdote">
<div class="encadre-titre">Le titre le plus étrange de la physique</div>

En 1972, Kenneth Wilson et Michael Fisher publient leur calcul dans une revue très sérieuse, sous le titre «&nbsp;Critical exponents in 3.99 dimensions&nbsp;», les exposants critiques dans 3,99 dimensions. Personne n'a jamais visité un tel espace. Mais on peut y calculer, et c'est le plus court chemin entre un monde trop simple (quatre dimensions) et le nôtre.

</div>

<div class="bloc bloc-theo">
<div class="bloc-titre">point fixe de Wilson–Fisher</div>

<p>$$m^{2*} = -\frac\varepsilon6\qquad\qquad\lambda^* = \frac{16\pi^2}3\varepsilon$$</p>

</div>

Il y a donc deux points fixes, celui-ci et l'origine. Regardons comment l'eau coule autour.

<div class="schema">
<div class="tqc-fig" style="max-width:460px"><img src="/flotferro.png" alt="Diagramme de flot dans le plan de la masse au carré et du couplage"></div>
<p class="schema-cap">$W_1$ est la théorie libre. $W_2$, le point de Wilson–Fisher.</p>
</div>

<div class="dyn-fig">
<div class="fig-titre">Lâcher des bouchons</div>
<div class="tq-flotferro"></div>
<p class="dyn-cap">Cliquez pour lâcher un bouchon. À droite, il finit désordonné. À gauche, aimanté. La ligne ocre sépare les deux destins, et tout bouchon posé dessus glisse vers le point de Wilson–Fisher. Faites passer $\varepsilon$ par zéro&nbsp;: les deux points fixes se rencontrent et échangent leurs rôles.</p>
</div>

**L'origine repousse tout.** C'est la mort de la théorie sans fluctuations&nbsp;: la moindre interaction en éloigne.

**Le point de Wilson–Fisher est un col.** Une direction l'atteint, une autre en part. Celle qui en part est la température, le seul bouton à régler. Celle qui l'atteint est le couplage. Peu importe d'où l'on vient, on y arrive&nbsp;: voilà l'universalité.

**La frontière n'est pas $m^2=0$.** Elle penche vers la gauche. Un système dont le potentiel a deux creux ($m^2\lt 0$) peut très bien rester désordonné, si les fluctuations sont fortes. Elles empêchent l'ordre de s'installer, et abaissent la température critique. Cela se vérifie&nbsp;:

<div class="tableau-large">

| Modèle d'Ising, $k\_BT\_c/J$ | Sans fluctuations | Réalité |
|---|---|---|
| chaîne | 2 | 0 |
| carré | 4 | 2,269 |
| cube | 6 | 4,51 |

</div>

Moins il y a de dimensions, plus les fluctuations sont fortes. Dans la chaîne, elles gagnent toujours.

### La récolte

Près du col, un petit écart de température grandit comme $b^{y\_t}$. Il suffit de dériver la première équation par rapport à $m^2$, au point fixe&nbsp;:

<p>$$y_t = 2-\frac{\lambda^*}{16\pi^2} = 2-\frac\varepsilon3$$</p>

Le second nombre, $y\_h=(d+2)/2$, n'est pas corrigé à cet ordre. On remplace dans les relations de Widom, et l'on développe en $\varepsilon$&nbsp;:

<p>$$\begin{aligned}\alpha&amp;=\tfrac\varepsilon6 &amp; \beta&amp;=\tfrac12-\tfrac\varepsilon6 &amp; \gamma&amp;=1+\tfrac\varepsilon6\\\delta&amp;=3+\varepsilon &amp; \nu&amp;=\tfrac12+\tfrac\varepsilon{12} &amp; \eta&amp;=0\end{aligned}$$</p>

Et maintenant, le geste effronté. Nous avions promis que $\varepsilon$ serait minuscule. Notre monde a trois dimensions. Posons $\varepsilon=1$.

<div class="tableau-large">

| | $\alpha$ | $\beta$ | $\gamma$ | $\delta$ | $\nu$ | $\eta$ |
|---|---|---|---|---|---|---|
| Sans fluctuations | 0 | 0,5 | 1 | 3 | 0,5 | 0 |
| Une boucle | 0,167 | **0,333** | 1,167 | 4 | 0,583 | 0 |
| Deux boucles | 0,077 | 0,340 | 1,244 | 4,46 | 0,626 | 0,019 |
| Meilleures valeurs | 0,110 | 0,326 | 1,237 | 4,79 | 0,630 | 0,036 |

</div>

Deux petits diagrammes, et l'énigme de vingt-six ans est résolue&nbsp;: $\frac12-\frac16=\frac13$.

<div class="encadre">
<div class="encadre-titre">Est-ce honnête&nbsp;?</div>

C'est un pari. La série en $\varepsilon$ ne converge pas, et rien ne garantissait qu'elle marcherait pour $\varepsilon=1$. Mais on peut la poursuivre, avec les précautions nécessaires, et les valeurs se resserrent. Et l'on peut comparer à d'autres méthodes, simulations ou calculs directs à trois dimensions, qui donnent les mêmes nombres à la quatrième décimale. Le pari était bon.

</div>

## L'universalité

Relisons le calcul. Où est entrée la structure du fer&nbsp;? La force entre deux spins&nbsp;? La forme du cristal&nbsp;? **Nulle part.** Nous n'avons utilisé que deux informations&nbsp;: la dimension de l'espace, et le fait que retourner le champ ne change rien.

<div class="bloc bloc-theo">
<div class="bloc-titre">universalité</div>

Les exposants critiques ne dépendent que de la dimension de l'espace et de la symétrie du paramètre d'ordre.

</div>

Voilà donc le lien entre le fer et le gaz carbonique. Un spin vers le haut ou vers le bas, une goutte de liquide ou une bulle de gaz, une zone riche en méthanol ou riche en hexane dans un mélange qui se sépare&nbsp;: dans chaque cas, deux possibilités, et une symétrie entre les deux. Même dimension, même symétrie, mêmes nombres.

Tout le reste (les atomes, les forces, la chimie) est rangé dans les termes qui s'effacent quand on recule. Le point fixe est comme la mer&nbsp;: tous les fleuves y arrivent, et l'eau n'y garde pas le souvenir de sa source.

Cela explique, au passage, pourquoi la physique est **possible**. Si les détails microscopiques ne s'effaçaient jamais, il faudrait tout savoir des quarks pour décrire une casserole d'eau.

## À retenir

1. Au point critique, il n'y a plus de taille caractéristique&nbsp;: le système se ressemble à toutes les échelles.
2. Reculer juste assez pour amener $t$ à 1 suffit à démontrer les lois de puissance. Deux nombres, $y\_t$ et $y\_h$, donnent les six exposants.
3. Pour la chaîne, le flot est $v\'=v^2$&nbsp;: jamais d'ordre.
4. Un terme est pertinent s'il grandit quand on recule. $\lambda\phi^4$ l'est en dessous de quatre dimensions.
5. La dimension fait grandir $\lambda$, les boucles le freinent&nbsp;: l'équilibre est le point de Wilson–Fisher.
6. Les exposants sont des propriétés géométriques du flot. Ils ignorent la matière.

<div class="encadre pieges">
<div class="encadre-titre">Pièges</div>

- L'universalité concerne les exposants, pas les températures critiques, qui changent d'un matériau à l'autre.
- $m^2\lt 0$ ne suffit pas à garantir l'ordre. C'est le flot qui décide.
- Les relations entre exposants sont exactes, mais leurs développements en $\varepsilon$ sont tronqués&nbsp;: à une boucle, $\nu d=1{,}75$ et $2-\alpha=1{,}83$. L'écart est d'ordre $\varepsilon^2$.
- La relation $\nu d=2-\alpha$ est la seule qui contienne $d$. Elle échoue au-dessus de quatre dimensions.
- Dans la méthode de Wilson, les impulsions des boucles sont limitées à la couche que l'on élimine.
- Un facteur de symétrie oublié déplace le point fixe et fausse tout.

</div>

**Et maintenant&nbsp;?** Nos champs n'étaient jusqu'ici que des nombres, ou des flèches ordinaires. L'électron n'est ni l'un ni l'autre&nbsp;: il lui faut **deux** tours pour revenir à son point de départ. La [partie&nbsp;14](../tqc13/) raconte comment Dirac, en cherchant une racine carrée, est tombé sur le spin et sur l'antimatière.

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../tqc11/">‹ Partie 12</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../tqc13/">Partie 14 ›</a>
</nav>

<script src="/js/legendes.js"></script>
<script src="/js/dynsys.js"></script>
<script src="/js/tqc/commun.js"></script>
<script src="/js/tqc/tqc12.js"></script>
