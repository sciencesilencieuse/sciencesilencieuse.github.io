+++
title = "TQC-20 : Yang–Mills, Weinberg–Salam"
date = 2026-08-02T10:00:00+01:00
weight = 21
hidden = true
csscommun = ["maths.css", "dyn.css", "tqc.css"]
+++

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../supraconducteurs/">‹ Partie 19</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../instantons/">Partie 21 ›</a>
</nav>

# Quand les messagers se parlent

<p class="tqc-source">Partie 20 des notes de lecture de <i>Quantum Field Theory for the Gifted Amateur</i>, de Thomas Lancaster et Stephen Blundell.</p>

Posez un livre devant vous. Basculez-le d'un quart de tour vers l'avant, puis tournez-le d'un quart de tour sur la table. Retenez sa position. Recommencez dans l'autre ordre. Le livre n'est pas dans la même position.

C'est tout. De ce fait que n'importe quel enfant peut constater, nous allons tirer que les quarks ne peuvent pas s'échapper des protons, que l'électron est lourd et le photon léger, et que presque toute votre masse n'est que de l'agitation en cage.

Le chemin&nbsp;:

1. des transformations dont l'**ordre** compte&nbsp;;
2. le principe de jauge, rejoué&nbsp;: les messagers portent une charge et se parlent&nbsp;;
3. la force qui **augmente** quand on s'éloigne&nbsp;;
4. l'Univers d'avant, sans masse, et le champ qui l'a figé&nbsp;: le modèle de **Weinberg–Salam**&nbsp;;
5. l'énigme du neutrino, et la question de la **masse**, avec une boîte et une lampe de poche.

## Théorie de jauge non abélienne

### L'ordre compte

<div id="animation-container" title="Cliquez pour relancer l'animation" style="width:100%;height:340px;background:#f7f9fc;border:1px solid #dfe5ee;border-radius:12px;overflow:hidden;cursor:pointer;margin:1em 0 .3em;"></div>
<p style="text-align:center;font-size:.85em;color:#5a6b80;margin-top:0;">La même lettre subit les deux mêmes quarts de tour, dans deux ordres différents. (Cliquez pour relancer.)</p>
<script type="module" src="/js/rotnonabel.js"></script>

Des transformations dont l'ordre n'importe pas forment un groupe **abélien** (de Niels Abel). C'est le cas des changements de phase de l'électrodynamique&nbsp;: tourner de 30 degrés puis de 50, ou l'inverse, c'est pareil. Les rotations de l'espace sont **non abéliennes**.

### Deux noms pour une même chose

Le proton et le neutron ont presque la même masse, et la force nucléaire ne fait pas de différence entre eux. En 1932, Heisenberg propose de les voir comme **deux états d'une même particule**, comme les deux orientations d'un spin. Pour les distinguer, il faut une sorte de boussole intérieure, qui dit&nbsp;: «&nbsp;cette direction-ci s'appelle proton&nbsp;». Tourner la boussole mélange les deux noms, mais ne change rien à la physique.

<p>$$\Psi = \begin{pmatrix}f\\g\end{pmatrix}\qquad\qquad\Psi\to U\Psi,\qquad U = {\mathrm{e}}^{{\mathrm{i}}\boldsymbol{\tau}\cdot\boldsymbol{\alpha}/2}$$</p>

Ce sont les rotations du spineur de la [partie&nbsp;14](../tqc13/), mais dans un espace **intérieur**&nbsp;: on écrit $\boldsymbol{\tau}$ les matrices de Pauli pour ne pas les confondre avec le spin. On appelle **isospin** la charge conservée correspondante.

En 1954, Chen Ning Yang et Robert Mills posent la question du physicien d'Andromède. Si l'orientation de la boussole est une convention, pourquoi faudrait-il que ce soit la même partout&nbsp;? **Chacun, en chaque point, doit pouvoir choisir ce qu'il appelle proton.**

On connaît la suite&nbsp;: il faut un champ qui dise de combien la convention tourne d'un point au voisin. Mais une rotation demande trois nombres (un axe et un angle), donc il faut **trois** champs, $\boldsymbol{W}\_\mu=(W^1\_\mu,W^2\_\mu,W^3\_\mu)$&nbsp;:

<div class="bloc bloc-def">
<div class="bloc-titre">dérivée covariante</div>

<p>$$D_\mu = \partial_\mu-\frac{{\mathrm{i}} g}2\,\boldsymbol{\tau}\cdot\boldsymbol{W}_\mu$$</p>

Il y a autant de champs que de rotations indépendantes&nbsp;: 3 pour ce groupe, appelé $SU(2)$&nbsp;; 8 pour les rotations entre les trois «&nbsp;couleurs&nbsp;» des quarks, $SU(3)$. Ce sont les huit gluons.

</div>

### Faire le tour d'un carré

En électromagnétisme, le champ $F\_{\mu\nu}$ mesure ce qui reste quand on transporte une phase autour d'un petit carré et qu'on revient au départ. Faisons la même chose ici.

Avancer le long de $\mu$ puis de $\nu$, ou l'inverse&nbsp;: la différence est le commutateur $\[D\_\mu,D\_\nu\]$. En électromagnétisme, il ne contient que des dérivées de $A$. Mais ici, les rotations rencontrées sur les côtés du carré **ne commutent pas**. Même avec un champ parfaitement uniforme, le tour du carré laisse un résidu&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">tenseur de Yang–Mills</div>

<p>$$\boldsymbol{G}_{\mu\nu} = \partial_\mu\boldsymbol{W}_\nu-\partial_\nu\boldsymbol{W}_\mu+g\,\boldsymbol{W}_\mu\times\boldsymbol{W}_\nu$$</p>

<p>$${\mathcal{L}} = \bar\Psi({\mathrm{i}}\gamma^\mu D_\mu-m)\Psi-\frac14\boldsymbol{G}_{\mu\nu}\cdot\boldsymbol{G}^{\mu\nu}$$</p>

</div>

Le livre qui ne revient pas à sa place, c'est ce produit vectoriel.

<details class="encadre calcul">
<summary class="encadre-titre">Le commutateur, et la transformation du champ</summary>

<p>$$[D_\mu,D_\nu] = -\frac{{\mathrm{i}} g}2\,\boldsymbol{\tau}\cdot(\partial_\mu\boldsymbol{W}_\nu-\partial_\nu\boldsymbol{W}_\mu)-\frac{g^2}4\,[\boldsymbol{\tau}\cdot\boldsymbol{W}_\mu,\boldsymbol{\tau}\cdot\boldsymbol{W}_\nu]$$</p>

L'identité de Pauli, $(\boldsymbol{\tau}\cdot\boldsymbol{a})(\boldsymbol{\tau}\cdot\boldsymbol{b})=\boldsymbol{a}\cdot\boldsymbol{b}+{\mathrm{i}}\boldsymbol{\tau}\cdot(\boldsymbol{a}\times\boldsymbol{b})$, donne $\[\boldsymbol{\tau}\cdot\boldsymbol{W}\_\mu,\boldsymbol{\tau}\cdot\boldsymbol{W}\_\nu\]=2{\mathrm{i}}\\,\boldsymbol{\tau}\cdot(\boldsymbol{W}\_\mu\times\boldsymbol{W}\_\nu)$. Donc $\[D\_\mu,D\_\nu\]=-\frac{{\mathrm{i}} g}2\boldsymbol{\tau}\cdot\boldsymbol{G}\_{\mu\nu}$.

Pour que $D\_\mu\Psi$ se transforme comme $\Psi$, le champ doit se transformer, pour une petite rotation $\boldsymbol{\alpha}(x)$, selon

<p>$$\boldsymbol{W}_\mu\to\boldsymbol{W}_\mu+\frac1g\partial_\mu\boldsymbol{\alpha}-\boldsymbol{\alpha}\times\boldsymbol{W}_\mu$$</p>

Le deuxième terme est celui de l'électromagnétisme. Le troisième dit simplement que $\boldsymbol{W}$, lui aussi, **tourne** avec la boussole&nbsp;: il est lui-même porteur d'isospin.

</details>

### Les messagers se parlent

Regardez $\boldsymbol{G}\cdot\boldsymbol{G}$. Il contient des produits de trois et de quatre champs $\boldsymbol{W}$. En langage de diagrammes&nbsp;: des vertex sans aucune matière.

<div class="schema">
<div class="tqc-fig" style="max-width:380px"><img src="/autointbos.png" alt="Vertex à trois et à quatre bosons de jauge"></div>
<p class="schema-cap">Les messagers interagissent entre eux.</p>
</div>

Le photon transporte la force entre les charges, mais n'est pas chargé&nbsp;: deux rayons de lumière se croisent sans se voir. Le gluon transporte la force entre les couleurs, **et il est coloré**. Un rayon de gluons émet des gluons, qui émettent des gluons. Dans un monde de Yang–Mills, le mot «&nbsp;vide&nbsp;» et le mot «&nbsp;simple&nbsp;» ne vont plus ensemble.

<div class="encadre anecdote">
<div class="encadre-titre">La question de Pauli</div>

Février 1954, Princeton. Yang commence son séminaire. Pauli est au premier rang. «&nbsp;Quelle est la masse de ce champ&nbsp;?&nbsp;» Yang répond que la question est compliquée, qu'ils n'ont pas de conclusion. Pauli&nbsp;: ce n'est pas une excuse suffisante. Yang, décontenancé, s'assied. Oppenheimer doit l'inviter à reprendre. Pauli avait découvert les mêmes équations quelques mois plus tôt, et les avait rangées dans un tiroir, justement à cause de cette question&nbsp;: des messagers sans masse, on les aurait vus. Il avait raison de poser la question. Il fallut dix ans pour trouver la réponse.

</div>

### L'élastique qui ne casse pas

À la [partie&nbsp;17](../tqc16/), le vide masquait la charge électrique. Ici, il y a deux effets contraires. Les paires de quarks masquent la couleur, comme les électrons. Mais les gluons, colorés eux-mêmes, **répandent** la couleur autour d'eux. Lequel l'emporte&nbsp;?

<div class="bloc bloc-theo">
<div class="bloc-titre">liberté asymptotique</div>

Pour la force forte, avec $n$ espèces de quarks,

<p>$$\frac{{\mathrm{d}}\alpha_s}{{\mathrm{d}}\ln\mu} = -\frac{\alpha_s^2}{2\pi}\left(11-\frac23n\right)$$</p>

</div>

Onze pour les gluons, deux tiers pour chaque espèce de quark. Il en existe six&nbsp;: les gluons gagnent largement. **De près, la force s'évanouit. De loin, elle grandit.**

<div class="dyn-fig">
<div class="fig-titre">Onze contre deux tiers</div>
<div class="tq-couleur"></div>
<p class="dyn-cap">La force $\alpha_s$ selon l'énergie. Ajoutez des espèces de quarks&nbsp;: il en faudrait dix-sept pour renverser la tendance. Ou supprimez les gluons.</p>
</div>

<div class="encadre">
<div class="encadre-titre">D'où vient ce onze&nbsp;?</div>

D'une image d'aimants. Dans un vide relativiste, masquer la charge électrique et repousser le champ magnétique vont ensemble. Or une particule chargée réagit au champ magnétique de deux façons. Elle tourne en rond, et s'y oppose&nbsp;: cela compte pour $-\frac13$. Et si elle a un spin, elle s'aligne, et le renforce&nbsp;: cela compte pour $(2\times\text{spin})^2$. Pour un quark&nbsp;: $1-\frac13=\frac23$, avec un signe contraire parce que c'est un fermion. Pour un gluon de spin 1&nbsp;: $4-\frac13=\frac{11}3$, et il y a trois couleurs. Total&nbsp;: $11-\frac23n$. Le gluon gagne parce que son spin est deux fois plus grand.

</div>

Quand on écarte deux quarks, les lignes de champ, qui s'attirent entre elles, se serrent en une corde. L'énergie augmente en proportion de la longueur&nbsp;: environ un milliard d'électronvolts par femtomètre, soit une tension de seize **tonnes**. Bien avant qu'on ait libéré un quark, il y a dans la corde assez d'énergie pour créer une paire. La corde casse, et chaque bout porte un nouveau quark.

<div class="dyn-fig">
<div class="fig-titre">Essayer d'isoler un quark</div>
<div class="tq-corde"></div>
<p class="dyn-cap">Tirez. L'énergie monte tout droit. Puis la corde casse, et vous voilà avec deux paires. On n'a jamais vu un quark seul.</p>
</div>

### La masse, première leçon

Reste la question de Pauli. Les messagers de la force faible doivent être lourds, puisqu'elle est de courte portée. Or un terme de masse pour $\boldsymbol{W}$ n'est pas permis par la symétrie.

Nous connaissons l'issue depuis la [partie&nbsp;9](../tqc9/)&nbsp;: si le vide n'est pas symétrique, le messager absorbe le mode de Goldstone et devient massif. Rejouons-la avec trois messagers.

Imaginez que l'espace soit rempli d'un champ à trois composantes, une flèche $\boldsymbol{\Phi}$, qui a choisi une direction. Trois rotations sont possibles. Deux d'entre elles **renversent** la flèche&nbsp;: cela coûte de l'énergie, et les messagers correspondants deviennent lourds. La troisième tourne **autour** de la flèche, et ne la change pas. Son messager reste sans masse.

<p>$$3\text{ messagers légers}\;\longrightarrow\;2\text{ lourds}+1\text{ léger}$$</p>

Un messager léger, et deux lourds et chargés. Cela ressemble furieusement au photon et à la radioactivité. C'est presque la bonne théorie.

<details class="encadre calcul">
<summary class="encadre-titre">Les comptes sont justes</summary>

Avant&nbsp;: trois champs scalaires et trois messagers sans masse à deux polarisations, soit $3+6=9$. La flèche s'écrit $\boldsymbol{\Phi}=(0,0,\Phi\_0+\chi)$ dans une jauge bien choisie, et

<p>$$\frac12(D_\mu\boldsymbol{\Phi})^2 = \frac12(\partial_\mu\chi)^2+\frac{g^2\Phi_0^2}2\left[(W^1_\mu)^2+(W^2_\mu)^2\right]+\dots$$</p>

Après&nbsp;: un scalaire $\chi$, deux messagers de masse $g\Phi\_0$ à trois polarisations, un messager sans masse à deux&nbsp;: $1+6+2=9$.

</details>

## Le modèle de Weinberg–Salam

### Le problème

Trois faits, apparemment sans rapport&nbsp;:

- l'interaction faible ne touche que les électrons **gauches**&nbsp;;
- l'électron a une masse&nbsp;;
- le photon n'en a pas.

Les deux premiers se contredisent. À la [partie&nbsp;14](../tqc13/), nous avons vu que la masse est ce qui change un électron gauche en électron droit. Si une symétrie fait tourner les électrons gauches avec les neutrinos, et laisse les droits tranquilles, alors gauche et droit ne sont pas de même nature. Un terme qui change l'un en l'autre est interdit. **La symétrie de l'interaction faible interdit à l'électron d'avoir une masse.**

Et pourtant, nous connaissons un endroit où une symétrie semble interdire une masse, et où la masse est là quand même&nbsp;: un morceau de plomb froid, à la [partie&nbsp;19](../supraconducteurs/). Le photon y est lourd parce que le métal s'est choisi un angle.

La réponse de Steven Weinberg et d'Abdus Salam tient en une phrase&nbsp;: la symétrie est exacte, mais le vide ne l'est pas.

### L'Univers d'avant

Remontons à un millième de milliardième de seconde après le Big Bang. Rien n'a de masse. L'électron gauche et le neutrino sont deux orientations d'une même boussole&nbsp;; l'électron droit est tout seul&nbsp;:

<p>$$L = \begin{pmatrix}\nu\\e_L\end{pmatrix}\qquad\qquad R = e_R$$</p>

Deux symétries locales agissent. Les rotations de la boussole, avec trois messagers $\boldsymbol{W}\_\mu$ et une intensité $g$. Et un changement de phase, avec un messager $B\_\mu$ et une intensité $g\'$. La charge de cette seconde symétrie s'appelle l'hypercharge, $Y$. Ce n'est **pas** la charge électrique, qui n'existe pas encore.

<div class="tableau-large">

| | neutrino | $e\_L$ | $e\_R$ |
|---|---|---|---|
| position de la boussole $I\_3$ | $+\frac12$ | $-\frac12$ | $0$ |
| hypercharge $Y$ | $-1$ | $-1$ | $-2$ |
| $I\_3+\frac12Y$ | $0$ | $-1$ | $-1$ |

</div>

Regardez la dernière ligne. C'est la charge électrique. Mais pourquoi cette combinaison-là&nbsp;? Patience.

### Le champ qui remplit tout

Ajoutons un champ scalaire, celui de Higgs, porteur lui aussi des deux charges ($I=\frac12$, $Y=1$), avec un potentiel en forme de chapeau.

<div class="schema">
<div class="tqc-fig" style="max-width:480px"><img src="/chapeauhiggs.png" alt="Potentiel du champ de Higgs en forme de chapeau mexicain, en perspective et vu de dessus"></div>
<p class="schema-cap">La bille ne peut pas rester au sommet.</p>
</div>

En se refroidissant, l'Univers tombe dans la rigole. Le champ prend une valeur, partout, qu'on peut écrire

<p>$$\phi = \begin{pmatrix}0\\v\end{pmatrix}\qquad\qquad v\approx174\text{ GeV}$$</p>

Le vide n'est plus vide de tout. Il a une direction.

<div class="bloc bloc-theo">
<div class="bloc-titre">ce qui survit</div>

Le vide $\begin{pmatrix}0\\\\v\end{pmatrix}$ change sous toutes les transformations, **sauf une** combinaison&nbsp;: tourner autour de l'axe 3, en compensant par une phase. Son générateur est

<p>$$Q = I_3+\frac Y2$$</p>

</div>

(Vérifiez&nbsp;: la composante du bas a $I\_3=-\frac12$ et $Y=1$, donc $Q=0$.) Voilà pourquoi cette combinaison. **La charge électrique est ce dont le vide est dépourvu.** Son messager est le seul qui ne s'aperçoit pas que le vide est plein, le seul qui reste sans masse. C'est le photon.

### La masse de l'électron

Le terme interdit devient possible si le Higgs y participe, car il porte exactement la différence de charges entre la gauche et la droite&nbsp;:

<p>$${\mathcal{L}} = -G_e\left(\bar L\,\phi\,R+\bar R\,\phi^\dagger L\right)$$</p>

Remplaçons $\phi$ par sa valeur dans le vide. Il reste $-G\_ev\\,(\bar e\_Le\_R+\bar e\_Re\_L)$, qui est un terme de masse.

<div class="bloc bloc-theo">
<div class="bloc-titre">masse des fermions</div>

<p>$$m_e = G_e\,v$$</p>

Le neutrino, qui n'a pas de partenaire droit, reste sans masse.

</div>

<div class="schema">
<div class="tqc-fig" style="max-width:240px"><img src="/couplagefermionhiggs.png" alt="L&#x27;électron alterne entre gauche et droite en rebondissant sur le champ de Higgs du vide"></div>
<p class="schema-cap">Le zigzag de la <a href="../tqc13/">partie&nbsp;14</a>, enfin expliqué&nbsp;: à chaque virage, l'électron rencontre le champ de Higgs.</p>
</div>

Il y a là une prédiction. Les vibrations du champ, qui sont la particule de Higgs, se couplent à chaque particule **en proportion de sa masse**. On l'a vérifié depuis, du muon au quark top, sur trois ordres de grandeur. Et le quark top, avec ses 173&nbsp;GeV, a un couplage $G=0{,}99$. C'est la seule masse «&nbsp;naturelle&nbsp;» de la liste. Pourquoi celle de l'électron est trois cent mille fois plus petite, personne ne le sait.

<div class="encadre">
<div class="encadre-titre">Ce n'est pas de la mélasse</div>

On compare souvent le champ de Higgs à une mélasse qui freine les particules. L'image est trompeuse&nbsp;: une mélasse arrête ce qui bouge, alors qu'un électron lancé dans le vide continue tout droit, éternellement. Le champ ne freine pas. Il oblige à zigzaguer. La mélasse désigne une direction, «&nbsp;immobile&nbsp;». Le champ de Higgs, lui, est le même pour tous les observateurs.

</div>

### Les trois messagers lourds et le léger

Trois rotations déplacent le vide&nbsp;: trois messagers absorbent trois modes de Goldstone. Deux sont $W^1$ et $W^2$, qui se combinent en $W^+$ et $W^-$. Le troisième est un **mélange** de $W^3$ et de $B$, puisque le vide sent les deux. L'énergie que coûte ce mélange est proportionnelle à

<p>$$v^2\,(g\,W^3_\mu-g'B_\mu)^2$$</p>

Dans le plan $(W^3,B)$, c'est une **vallée**. Une direction monte&nbsp;: c'est le $Z$. La direction perpendiculaire est plate&nbsp;: c'est le photon.

<div class="schema">
<div class="tqc-fig" style="max-width:460px"><img src="/angleweinberg.png" alt="L&#x27;angle de Weinberg : triangle des couplages et rotation entre W3 et B"></div>
<p class="schema-cap">L'angle de Weinberg est celui dont il faut tourner pour s'aligner sur la vallée (le sens de l'axe $B$ est une affaire de convention).</p>
</div>

<div class="bloc bloc-theo">
<div class="bloc-titre">masses des messagers</div>

<p>$$\tan\theta_W = \frac{g'}g\quad M_W = \frac{gv}{\sqrt2}\quad M_Z = \frac{M_W}{\cos\theta_W}\quad M_\gamma = 0$$</p>

et la charge électrique n'est plus une constante première&nbsp;:

<p>$$e = g\sin\theta_W$$</p>

</div>

<div class="dyn-fig">
<div class="fig-titre">La direction qui ne coûte rien</div>
<div class="tq-vallee filet"></div>
<p class="dyn-cap">Le plan des champs $W^3$ et $B$&nbsp;; plus c'est foncé, plus c'est coûteux. Faites varier le rapport des deux forces&nbsp;: la vallée tourne, et la masse du $W$ avec elle. Cherchez l'angle qui donne la valeur mesurée, 80,4 GeV.</p>
</div>

<details class="encadre calcul">
<summary class="encadre-titre">D'où viennent ces masses</summary>

Dans $(D\_\mu\phi)^\dagger(D^\mu\phi)$, on remplace $\phi$ par $(0,v)$. Il ne reste que la seconde colonne des matrices&nbsp;:

<p>$$D_\mu\phi\to-\frac{{\mathrm{i}} v}2\begin{pmatrix}g\,(W^1_\mu-{\mathrm{i}} W^2_\mu)\\-g\,W^3_\mu+g'B_\mu\end{pmatrix}$$</p>

Le carré donne $\frac{v^2}4\left\[g^2(W^1)^2+g^2(W^2)^2+(gW^3-g\'B)^2\right\]$. Un terme de masse s'écrit $\frac12M^2(\text{champ})^2$&nbsp;: on lit $M\_W^2=\frac12g^2v^2$. Avec $Z=\cos\theta\_W\\,W^3-\sin\theta\_W\\,B$, le dernier terme vaut $\frac{v^2}4(g^2+g\'^2)Z^2$, donc $M\_Z=M\_W/\cos\theta\_W$. La combinaison $A=\sin\theta\_W\\,W^3+\cos\theta\_W\\,B$ n'apparaît pas.

</details>

La force faible n'est donc pas faible. Son intensité $g$ est même deux fois plus grande que $e$. Mais ses messagers sont si lourds que sa portée est des centaines de fois plus petite qu'un proton. Aux énergies de la vie courante, on ne la voit que de très loin.

<div class="schema">
<div class="tqc-fig" style="max-width:420px"><img src="/vertexelectrofaibles.png" alt="Les vertex de l&#x27;interaction électrofaible : photon, Z et W"></div>
<p class="schema-cap">Le $W$ fait ce que personne d'autre ne fait&nbsp;: il change un électron en neutrino.</p>
</div>

Et la gauche et la droite&nbsp;? $W$ ne touche que $e\_L$. Le $Z$ touche les deux, mais pas de la même façon. Le photon est le seul impartial.

<div class="encadre anecdote">
<div class="encadre-titre">Une Camaro rouge</div>

Weinberg a raconté que l'idée lui était venue à l'automne 1967, au volant de sa Camaro rouge, en allant à son bureau du MIT. Il avait depuis deux ans la bonne théorie, mais il l'appliquait au mauvais problème, celui de la force forte. L'article fait trois pages. Pendant quatre ans, presque personne ne le cite. En 1971, un étudiant néerlandais de vingt-quatre ans, Gerard 't Hooft, démontre que la théorie est renormalisable. L'article deviendra l'un des plus cités de l'histoire de la physique.

</div>

### Le verdict

L'angle $\theta\_W$ avait été mesuré dès les années 1970, dans des collisions de neutrinos. La valeur de $v$ est connue par la durée de vie du muon. On pouvait donc **prédire** les masses, à une époque où aucune machine ne pouvait produire de telles particules. On en construisit une exprès.

<div class="tableau-large">

| | prédiction | mesure |
|---|---|---|
| masse du $W$ | environ 80 GeV | 80,4 GeV (1983) |
| masse du $Z$ | environ 91 GeV | 91,19 GeV (1983) |
| masse du photon | 0 | 0 |
| une particule de Higgs | existe | 125 GeV (2012) |
| masse du neutrino | 0 | **pas zéro** |

</div>

<div class="encadre anecdote">
<div class="encadre-titre">Un mouchoir au CERN</div>

Le 4 juillet 2012, l'amphithéâtre du CERN est plein&nbsp;; des étudiants ont dormi devant la porte. Quand la courbe apparaît à l'écran, avec sa petite bosse à 125 GeV, les caméras montrent un homme de 83 ans qui retire ses lunettes et sort son mouchoir. Peter Higgs avait écrit deux courts articles en 1964. François Englert et Robert Brout, à Bruxelles, avaient eu la même idée quelques semaines plus tôt. Higgs n'avait jamais pensé voir cela de son vivant.

</div>

### Le neutrino dérange

Il reste une ligne fausse dans le tableau. Son histoire commence dans une mine d'or du Dakota du Sud, à 1500 mètres sous terre, avec six cents tonnes de produit de nettoyage. De temps en temps, un neutrino venu du Soleil y change un atome de chlore en argon. Ray Davis sait compter ces atomes&nbsp;: une quinzaine par mois, dans une cuve grande comme une piscine. Il en trouve trois fois trop peu. Pendant trente ans, on soupçonne Davis de mal compter, ou le Soleil de mal brûler.

Ni l'un ni l'autre. Il existe trois sortes de neutrinos, et Davis ne pouvait en voir qu'une. **En chemin, les neutrinos changent de sorte.**

Or cela prouve qu'ils ont une masse. Une particule sans masse va à la vitesse de la lumière&nbsp;; pour elle, le temps ne passe pas. Rien ne peut lui arriver en route. Si le neutrino change, c'est qu'il a une montre, et s'il a une montre, il a une masse.

La sorte qui est produite (électronique) n'est pas un état de masse définie, mais un mélange. Chaque composante bat à son propre rythme. Elles se déphasent, et le mélange change de nature&nbsp;: ce sont des battements, comme entre deux cordes presque accordées.

<div class="bloc bloc-theo">
<div class="bloc-titre">oscillation des neutrinos</div>

Après une distance $L$, un neutrino d'énergie $E$ a changé de sorte avec la probabilité

<p>$$P = \sin^2(2\theta)\;\sin^2\left(\frac{\Delta m^2\,L}{4E}\right)$$</p>

où $\theta$ est l'angle de mélange et $\Delta m^2$ la différence des carrés des masses.

</div>

<div class="dyn-fig">
<div class="fig-titre">Des neutrinos à travers la Terre</div>
<div class="tq-neutrino"></div>
<p class="dyn-cap">Des neutrinos naissent dans l'atmosphère, tout autour de la Terre, et arrivent dans un détecteur. Ceux qui viennent d'en haut ont fait quinze kilomètres, ceux d'en bas en ont fait treize mille. Réglez l'écart de masses&nbsp;: le déficit n'apparaît que d'un côté. C'est ce qu'a vu Super-Kamiokande en 1998.</p>
</div>

<details class="encadre calcul">
<summary class="encadre-titre">La formule, et une idée pour expliquer des masses si petites</summary>

Écrivons $\nu\_e=\cos\theta\\,\nu\_1+\sin\theta\\,\nu\_2$. Chaque état de masse évolue avec sa phase ${\mathrm{e}}^{-{\mathrm{i}} E\_it}$, et pour un neutrino très rapide $E\_i\approx p+m\_i^2/2p$. L'écart de phase après un trajet $L$ est $\Delta m^2L/2E$. En projetant sur $\nu\_\mu=-\sin\theta\\,\nu\_1+\cos\theta\\,\nu\_2$ et en prenant le carré, on trouve la formule.

On ne mesure que des différences de carrés&nbsp;: $7{,}5\cdot10^{-5}$ et $2{,}5\cdot10^{-3}$&nbsp;eV². Les masses elles-mêmes sont inférieures au demi-électronvolt, un million de fois moins que l'électron.

**La balançoire.** Pourquoi si peu&nbsp;? Ajoutons un neutrino droit. Il n'a aucune charge, donc rien ne lui interdit d'avoir, tout seul, une masse $M$ énorme (il est alors sa propre antiparticule). Avec le couplage ordinaire au Higgs, $m$, qui relie gauche et droite, les masses observées sont les valeurs propres de

<p>$$\begin{pmatrix}0&amp;m\\m&amp;M\end{pmatrix}\qquad\text{soit environ }M\text{ et }\frac{m^2}M$$</p>

Plus l'un est lourd, plus l'autre est léger. Avec $m\approx100$&nbsp;GeV, il faudrait $M\approx10^{14}$&nbsp;GeV. La masse du neutrino serait le murmure d'une physique mille milliards de fois plus énergique que nos machines. C'est une hypothèse, que l'on cherche à tester en guettant une radioactivité bêta double sans neutrinos ([partie&nbsp;24](../majorana/)).

</details>

### Et votre masse à vous&nbsp;?

On lit souvent que le Higgs «&nbsp;donne leur masse aux choses&nbsp;». Faisons les comptes. Un proton est fait de deux quarks $u$ (2,2&nbsp;MeV) et d'un quark $d$ (4,7&nbsp;MeV). Total&nbsp;: 9&nbsp;MeV. Un proton pèse 938&nbsp;MeV. **Le Higgs explique un pour cent de votre poids.**

D'où viennent les quatre-vingt-dix-neuf autres&nbsp;? D'une expérience de pensée qu'Einstein aurait aimée. Prenez une boîte dont les parois sont des miroirs parfaits, et enfermez-y de la lumière. La lumière n'a pas de masse. Poussez la boîte.

Pendant que vous poussez, la paroi arrière avance à la rencontre de la lumière&nbsp;: elle la renvoie plus bleue, donc avec plus d'impulsion. La paroi avant recule devant elle&nbsp;: elle la renvoie plus rouge. Les deux pressions ne s'équilibrent plus. **La lumière résiste.** Pour savoir de combien, prenons deux paquets de même énergie $\frac E2$, à l'instant où ils se croisent au milieu de la boîte. Vus de la route, l'effet Doppler multiplie l'énergie de celui qui va vers l'avant par $1+v$, l'autre par $1-v$ (avec $c=1$, et $v$ petit). L'impulsion totale vaut

<p>$$\frac E2(1+v)-\frac E2(1-v) = E\,v$$</p>

C'est l'impulsion d'une masse $m=E$. Autrement dit, $m=E/c^2$. (Entre deux croisements, les paquets voyagent un moment dans le même sens&nbsp;; ce sont alors les parois, qui viennent de reculer, qui portent la différence. Le total, lui, ne change pas.)

<div class="dyn-fig">
<div class="fig-titre">Peser la lumière</div>
<div class="tq-boite"></div>
<p class="dyn-cap">Une boîte à miroirs contenant de la lumière. Mettez-la en mouvement&nbsp;: la lumière qui va vers l'avant bleuit, l'autre rougit, et une impulsion apparaît, celle d'une masse. Les deux barres se lisent à l'instant du croisement. À grande vitesse, le compte reste exact, avec le facteur $\gamma$ de la relativité.</p>
</div>

Le proton **est** cette boîte. Les quarks y sont presque sans masse, les gluons tout à fait. La corde qui les retient les empêche de sortir, et ils filent en tous sens, presque à la vitesse de la lumière. Un quark enfermé dans un femtomètre a, d'après Heisenberg, une énergie d'environ 200&nbsp;MeV. Trois quarks, plus la corde&nbsp;: nous y sommes.

**Vous êtes fait, pour l'essentiel, d'énergie en cage.**

Le pour cent restant n'est pas inutile pour autant. C'est la masse de l'électron qui fixe la taille des atomes. Sans elle, pas d'atomes, pas de chimie, et personne pour se demander combien il pèse.

## À retenir

1. Quand l'ordre des transformations compte, le champ de jauge porte lui-même la charge, et interagit avec lui-même.
2. Le tour d'un petit carré donne $\boldsymbol{G}\_{\mu\nu}$, avec son produit vectoriel.
3. La force forte faiblit de près et grandit de loin&nbsp;: $11-\frac23n$. Un quark ne sort jamais seul.
4. La symétrie faible interdit les masses. Le vide, qui n'est pas symétrique, les autorise.
5. La charge électrique est la seule que le vide ne porte pas. Le photon est donc le seul messager resté léger.
6. $m\_e=G\_ev$, $M\_W=gv/\sqrt2$, $M\_Z=M\_W/\cos\theta\_W$.
7. Si le neutrino change en route, c'est qu'il a une masse.
8. 99 % de la masse de la matière est de l'énergie confinée.

<div class="encadre pieges">
<div class="encadre-titre">Pièges</div>

- L'hypercharge n'est pas la charge électrique, et le $U(1)$ de départ n'est pas celui de l'électromagnétisme.
- Le nombre de messagers est celui des rotations indépendantes, pas celui des particules qu'elles mélangent.
- Le terme $g\boldsymbol{W}\times\boldsymbol{W}$ existe même sans matière. Un champ de Yang–Mills n'est jamais libre.
- La valeur de $v$ dépend des conventions&nbsp;: 174&nbsp;GeV ici, 246&nbsp;GeV dans beaucoup de livres, qui séparent un facteur $\sqrt2$.
- Les oscillations donnent des différences de masses, pas les masses.
- Le Higgs ne donne pas «&nbsp;la masse&nbsp;» en général&nbsp;: il donne celle des particules élémentaires.

</div>

**Et maintenant&nbsp;?** Notre masse, notre chimie, nos étoiles tiennent à un champ posé au fond d'un creux. Est-ce le creux le plus profond&nbsp;? Et s'il y en avait un autre, derrière une montagne&nbsp;? Un noyau d'uranium sait passer sous une montagne. La [partie&nbsp;21](../instantons/) montre par où il passe, et ce qui arriverait si le vide en faisait autant.

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../supraconducteurs/">‹ Partie 19</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../instantons/">Partie 21 ›</a>
</nav>

<script src="/js/legendes.js"></script>
<script src="/js/dynsys.js"></script>
<script src="/js/tqc/commun.js"></script>
<script src="/js/tqc/tqc17.js"></script>
