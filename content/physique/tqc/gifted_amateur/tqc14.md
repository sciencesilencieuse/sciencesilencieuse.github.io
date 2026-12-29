+++
title = "TQC-15 : électrodynamique quantique"
date = 2026-07-30T10:00:00+01:00
weight = 16
hidden = true
csscommun = ["maths.css", "dyn.css", "tqc.css"]
+++

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../tqc13/">‹ Partie 14</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../tqc15/">Partie 16 ›</a>
</nav>

# La lumière n'était pas invitée

<p class="tqc-source">Partie 15 des notes de lecture de <i>Quantum Field Theory for the Gifted Amateur</i>, de Thomas Lancaster et Stephen Blundell.</p>

Pourquoi ne passez-vous pas à travers votre chaise&nbsp;? Les atomes sont presque vides. Si les électrons n'étaient que de petites charges, rien n'empêcherait ceux de la chaise et les vôtres de s'empiler tous au même endroit.

La réponse habituelle est le principe d'exclusion de Pauli&nbsp;: deux électrons ne peuvent pas occuper le même état. Mais ce n'est pas une réponse, c'est une règle. D'où vient-elle&nbsp;? De loin&nbsp;: si elle n'existait pas, **l'univers entier s'effondrerait** en une cascade sans fin d'antimatière.

Nous allons le démontrer en comptant des signes moins. Puis nous demanderons à l'électron une politesse, celle de ne pas tenir compte des conventions de chacun. Pour nous l'accorder, il devra inventer la lumière.

Le chemin&nbsp;:

1. le champ de Dirac, et le **signe** qui sauve le monde&nbsp;;
2. comment un électron se propage&nbsp;: en clignotant&nbsp;;
3. une exigence de symétrie, et un invité surprise&nbsp;: l'**électrodynamique quantique**&nbsp;;
4. un premier calcul complet&nbsp;: de la matière détruite, une autre matière créée.

## Le champ de Dirac quantique

### Du nombre à l'opérateur

La recette est rodée. On cherche le lagrangien qui redonne l'équation de Dirac&nbsp;:

<div class="bloc bloc-def">
<div class="bloc-titre">lagrangien de Dirac</div>

<p>$${\mathcal{L}} = \bar\psi\,({\mathrm{i}}\gamma^\mu\partial_\mu-m)\,\psi\qquad\qquad\bar\psi = \psi^\dagger\gamma^0$$</p>

</div>

(Il suffit de dire que ${\mathcal{L}}$ ne doit pas changer quand on varie $\bar\psi$, qui n'y est jamais dérivé&nbsp;: la parenthèse doit s'annuler.) Son énergie est ${\mathcal{H}}=\psi^\dagger\\,{\mathrm{i}}\partial\_t\psi$.

Puis on développe le champ sur les ondes planes, et les coefficients deviennent des opérateurs. Comme pour le champ complexe de la [partie&nbsp;4](../tqc4/), $\hat{\psi}$ **détruit** une particule ou **crée** une antiparticule&nbsp;:

<p>$$\hat{\psi}(x) = \int\!\frac{{\mathrm{d}}^3p}{(2\pi)^{3/2}\sqrt{2E}}\sum_s\left(u^s(p)\,{\hat{a}}_{s\boldsymbol{p}}\,{\mathrm{e}}^{-{\mathrm{i}} p\cdot x}+v^s(p)\,\hat{b}^\dagger_{s\boldsymbol{p}}\,{\mathrm{e}}^{+{\mathrm{i}} p\cdot x}\right)$$</p>

### Deux signes moins

Calculons l'énergie totale. L'opérateur ${\mathrm{i}}\partial\_t$ fait sortir $+E$ de l'exponentielle ${\mathrm{e}}^{-{\mathrm{i}} Et}$, et $-E$ de l'autre. C'est notre **premier signe moins**&nbsp;:

<p>$$\hat{H} = \int\!{\mathrm{d}}^3p\sum_sE\left({\hat{a}^\dagger}{\hat{a}}-\hat{b}\,\hat{b}^\dagger\right)$$</p>

Il faut maintenant remettre $\hat{b}\hat{b}^\dagger$ dans le bon ordre, création à gauche, pour pouvoir compter les particules. Que se passe-t-il si l'on utilise les règles habituelles, celles des bosons&nbsp;? $\hat{b}\hat{b}^\dagger=\hat{b}^\dagger\hat{b}+1$, et

<p>$$\hat{H} = \int\!{\mathrm{d}}^3p\sum_sE\,(n_{\text{particules}}-n_{\text{antiparticules}})$$</p>

Lisez bien. Chaque antiparticule créée **fait baisser** l'énergie. Le vide pourrait donc en créer une, et gagner de l'énergie. Puis une autre. Puis des milliards, sans jamais toucher le fond. Il n'y aurait ni atomes, ni étoiles, ni lecteurs.

Il faut un **second signe moins**. Il n'y a qu'un moyen de l'obtenir&nbsp;: que l'échange de deux opérateurs change le signe.

<div class="bloc bloc-theo">
<div class="bloc-titre">anticommutation</div>

<p>$$\hat{b}\,\hat{b}^\dagger+\hat{b}^\dagger\,\hat{b} = 1\qquad\qquad\hat{b}^\dagger\hat{b}^\dagger+\hat{b}^\dagger\hat{b}^\dagger = 0$$</p>

(et de même pour ${\hat{a}}$), d'où

<p>$$\hat{H} = \int\!{\mathrm{d}}^3p\sum_sE\,(n_{\text{particules}}+n_{\text{antiparticules}})$$</p>

</div>

Le monde est sauvé. Et regardez la seconde relation&nbsp;: $2\\,\hat{b}^\dagger\hat{b}^\dagger=0$. **Créer deux fois la même particule donne zéro.** C'est le principe de Pauli. La solidité de votre chaise est le prix de la stabilité du vide.

<div class="dyn-fig">
<div class="fig-titre">Deux façons de remplir un univers</div>
<div class="tq-signe"></div>
<p class="dyn-cap">À chaque clic, on ajoute une paire dans l'état de plus basse énergie disponible. Avec les règles des fermions, chaque état n'accepte qu'une particule, et l'énergie monte. Avec celles des bosons, l'énergie descend sans fin. Essayez de trouver le fond.</p>
</div>

<div class="encadre anecdote">
<div class="encadre-titre">La plainte d'Ehrenfest</div>

En 1931, Paul Ehrenfest remet une médaille à Pauli et lui fait un reproche. Pourquoi une pierre est-elle si grosse, pourquoi les atomes prennent-ils tant de place&nbsp;? À cause de votre principe&nbsp;! Si vous vouliez bien l'assouplir un peu, lui dit-il en substance, vous régleriez d'un coup les embouteillages dans nos rues.

</div>

<div class="encadre">
<div class="encadre-titre">Spin et statistique</div>

Ce que nous venons de voir est un cas particulier d'un théorème, démontré par Pauli en 1940&nbsp;: spin entier, boson&nbsp;; spin demi-entier, fermion. Feynman regrettait de ne pas pouvoir l'expliquer simplement à des débutants, et concluait que cela voulait dire que nous ne l'avions pas vraiment compris. Un indice, tout de même&nbsp;: échanger deux objets reliés à leur entourage par des rubans introduit une torsion d'un tour. Et nous savons ce qu'un tour fait à un spineur.

</div>

<details class="encadre calcul">
<summary class="encadre-titre">Les étapes du calcul de l'énergie</summary>

On remplace $\hat{\psi}$ et $\hat{\psi}^\dagger$ dans $\int{\mathrm{d}}^3x\\,\hat{\psi}^\dagger\\,{\mathrm{i}}\partial\_t\hat{\psi}$. L'intégrale sur $\boldsymbol{x}$ impose que les impulsions soient égales (pour ${\hat{a}^\dagger}{\hat{a}}$ et $\hat{b}\hat{b}^\dagger$) ou opposées (pour ${\hat{a}^\dagger}\hat{b}^\dagger$ et $\hat{b}{\hat{a}}$).

Les relations de la [partie&nbsp;14](../tqc13/) font le reste. $u^{r\dagger}u^s=v^{r\dagger}v^s=2E\delta^{rs}$ simplifie le $1/2E$ de la normalisation. Et $u^\dagger(E,-\boldsymbol{p})\\,v(E,\boldsymbol{p})=0$ élimine les termes croisés.

La constante $-1$ qui reste après la remise en ordre donne une énergie du vide infinie et **négative**, à l'opposé de celle des bosons. Comme d'habitude, on compte les énergies à partir du vide.

</details>

### La charge

Multiplions $\psi$ par une phase ${\mathrm{e}}^{{\mathrm{i}}\alpha}$, la même partout. Rien ne change dans ${\mathcal{L}}$. D'après Noether, un courant est conservé&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">courant de Dirac</div>

<p>$$J^\mu = \bar\psi\gamma^\mu\psi$$</p>

<p>$$Q = \int\!{\mathrm{d}}^3p\sum_s(n_{\text{particules}}-n_{\text{antiparticules}})$$</p>

</div>

Même calcul que pour l'énergie, mais sans le ${\mathrm{i}}\partial\_t$. Il n'y a donc qu'**un** signe moins, celui de l'échange. L'énergie additionne la matière et l'antimatière, la charge les soustrait.

### Un propagateur qui clignote

Le propagateur est l'inverse de l'opérateur qui gouverne le champ. Ici, l'opérateur est ${\not{p}}-m$. Pour l'inverser, on utilise la propriété de la barre oblique, ${\not{p}}{\not{p}}=p^2$&nbsp;:

<p>$$({\not{p}}-m)({\not{p}}+m) = p^2-m^2$$</p>

<div class="bloc bloc-theo">
<div class="bloc-titre">propagateur du fermion</div>

<p>$$\tilde G_0(p) = \frac{{\mathrm{i}}}{{\not{p}}-m+{\mathrm{i}}\epsilon} = \frac{{\mathrm{i}}\,({\not{p}}+m)}{p^2-m^2+{\mathrm{i}}\epsilon}$$</p>

</div>

Le dénominateur est celui de toutes les particules de masse $m$. Le numérateur est nouveau, et nous le connaissons&nbsp;: c'est la somme sur les deux états de spin, $\sum\_su^s\bar u^s$. **Se propager, c'est être créé dans un état quelconque, puis détruit dans le même.**

C'est une matrice $4\times4$, et elle raconte une histoire. Écrite par blocs, elle dit ce qui arrive selon que l'on part gauche ou droit, et que l'on arrive gauche ou droit&nbsp;:

<p>$$\frac{{\mathrm{i}}}{p^2-m^2}\begin{pmatrix}m&amp;E-\boldsymbol{\sigma}\cdot\boldsymbol{p}\\E+\boldsymbol{\sigma}\cdot\boldsymbol{p}&amp;m\end{pmatrix}$$</p>

<div class="schema">
<div class="tqc-fig" style="max-width:420px"><img src="/propfermions.png" alt="Les quatre blocs du propagateur comme sommes de zigzags entre gauche et droite"></div>
<p class="schema-cap">Chaque bloc est une somme de zigzags. Pour changer de camp, il faut un nombre impair de virages&nbsp;; pour y rester, un nombre pair. Chaque virage coûte un facteur $m$.</p>
</div>

Nous retrouvons l'électron de la [partie&nbsp;14](../tqc13/), qui clignote entre gauche et droite au rythme de sa masse.

### Les règles pour les fermions

<div class="schema">
<div class="tqc-fig" style="max-width:320px"><img src="/reglesfeynmanfermions.png" alt="Règles de Feynman pour les fermions : ligne interne et quatre sortes de pattes externes"></div>
<p class="schema-cap">La flèche suit la charge&nbsp;: elle va vers le haut (le futur) pour une particule, vers le bas pour une antiparticule.</p>
</div>

<div class="bloc bloc-def">
<div class="bloc-titre">règles de Feynman des fermions</div>

- Ligne interne&nbsp;: $\dfrac{{\mathrm{i}}({\not{p}}+m)}{p^2-m^2+{\mathrm{i}}\epsilon}$.
- Particule qui entre&nbsp;: $u$. Qui sort&nbsp;: $\bar u$.
- Antiparticule qui entre&nbsp;: $\bar v$. Qui sort&nbsp;: $v$.
- Une boucle de fermions apporte un facteur $-1$ et une trace.
- L'échange de deux fermions identiques change le signe.

</div>

On lit chaque ligne **à rebours de sa flèche**&nbsp;: une ligne $\bar u$, des matrices, une colonne $u$. Le résultat est un nombre.

<details class="encadre calcul">
<summary class="encadre-titre">Un essai&nbsp;: deux électrons échangent une particule scalaire</summary>

On reprend l'échange de Yukawa de la [partie&nbsp;6](../tqc6/), avec cette fois de vrais électrons.

<div class="schema">
<div class="tqc-fig" style="max-width:260px"><img src="/canaltfermions.png" alt="Échange d&#x27;une particule scalaire, canal t"></div>
</div>

<p>$${\mathrm{i}}{\mathcal{M}}_t = (-{\mathrm{i}} g)^2\;\bar u(p')u(p)\;\frac{{\mathrm{i}}}{(p'-p)^2-m_\phi^2}\;\bar u(k')u(k)$$</p>

<div class="schema">
<div class="tqc-fig" style="max-width:260px"><img src="/canalufermions.png" alt="Le même échange avec les particules sortantes croisées, canal u"></div>
</div>

Les électrons étant identiques, il y a un second diagramme, où les sorties sont échangées. Il se **retranche** du premier&nbsp;: c'est la première fois que la statistique de Fermi se voit dans un calcul de collision.

À faible vitesse, $\bar u^{s\'}(p\')u^s(p)\approx2m\\,\delta^{s\'s}$. L'échange d'une particule scalaire ne retourne pas le spin, et l'on retrouve le potentiel attractif de Yukawa.

</details>

### Le principe de jauge et la naissance de QED

Voici le moment le plus important de la partie. Nous l'avons déjà vécu à la [partie&nbsp;5](../tqc5/), avec un champ sans spin. Le revoici avec l'électron.

La phase de $\psi$ est une convention. Si tout le monde la change de la même quantité, rien ne se voit. Mais pourquoi faudrait-il que tout le monde se mette d'accord&nbsp;? Un physicien d'Andromède devrait pouvoir choisir sa convention sans me téléphoner. Exigeons donc que la phase puisse changer **d'un point à l'autre**&nbsp;: $\psi\to{\mathrm{e}}^{{\mathrm{i}}\alpha(x)}\psi$.

La masse $\bar\psi\psi$ n'y voit pas d'inconvénient. La dérivée, si&nbsp;:

<p>$$\partial_\mu({\mathrm{e}}^{{\mathrm{i}}\alpha}\psi) = {\mathrm{e}}^{{\mathrm{i}}\alpha}(\partial_\mu\psi+{\mathrm{i}}\,\psi\,\partial_\mu\alpha)$$</p>

Une dérivée compare deux points voisins. Si les conventions y sont différentes, elle mélange le vrai changement et le changement de convention. Pour comparer honnêtement, il faut savoir de combien la convention tourne d'un point à l'autre. Il faut un nouveau champ, dont c'est le métier&nbsp;:

<p>$$\partial_\mu\;\to\;D_\mu = \partial_\mu+{\mathrm{i}} qA_\mu\qquad\qquad A_\mu\to A_\mu-\frac1q\partial_\mu\alpha$$</p>

Remplaçons dans le lagrangien de Dirac, et regardons ce qui sort&nbsp;:

<p>$$\bar\psi({\mathrm{i}}\gamma^\mu D_\mu-m)\psi = \bar\psi({\mathrm{i}}{\not{\partial}}-m)\psi-q\,\bar\psi\gamma^\mu\psi\,A_\mu$$</p>

Un terme de plus, que personne n'avait demandé. Il relie le champ $A\_\mu$ au courant $q\bar\psi\gamma^\mu\psi$. Or $-J^\mu A\_\mu$, c'est exactement l'énergie d'un courant électrique dans un potentiel. **On a demandé à l'électron de respecter les conventions de chacun, et il a répondu par l'électromagnétisme.**

En ajoutant le terme de Maxwell, qui donne une vie propre à $A\_\mu$, on obtient&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">lagrangien de l'électrodynamique quantique</div>

<p>$${\mathcal{L}} = -\frac14F_{\mu\nu}F^{\mu\nu}+\bar\psi({\mathrm{i}}{\not{\partial}}-m)\psi-q\,\bar\psi\gamma^\mu\psi A_\mu$$</p>

</div>

Trois termes. La chimie, la lumière, l'électronique, la couleur du ciel et la dureté du diamant sont dedans.

<div class="schema">
<div class="tqc-fig" style="max-width:400px"><img src="/orgaqed.png" alt="Symétrie globale, charge conservée, symétrie locale et interactions forment une boucle"></div>
<p class="schema-cap">La boucle se referme. La symétrie <b>globale</b> donne une charge conservée. La symétrie <b>locale</b> réclame un champ. Et ce champ se branche justement sur le courant conservé.</p>
</div>

<details class="encadre calcul">
<summary class="encadre-titre">Pourquoi rien d'autre ne peut s'ajouter</summary>

On peut essayer d'inventer d'autres couplages entre $\psi$ et $A\_\mu$.

- $\bar\psi\psi A\_\mu A^\mu$&nbsp;: change quand on change de jauge. Interdit.
- $\bar\psi\gamma^\mu\gamma^5\psi A\_\mu$&nbsp;: distingue la droite de la gauche. L'électromagnétisme ne le fait pas. (L'interaction faible, si.)
- $\bar\psi\\,{\mathrm{i}}\[\gamma^\mu,\gamma^\nu\]\psi F\_{\mu\nu}$&nbsp;: celui-là respecte toutes les symétries&nbsp;! Mais son couplage a la dimension de l'inverse d'une masse, et la théorie ne serait pas renormalisable ([partie&nbsp;12](../tqc11/)).

Ce dernier terme modifierait directement l'aimantation de l'électron, avec un coefficient libre. Comme il est exclu, $g$ n'est pas un paramètre à ajuster&nbsp;: c'est une **prédiction**.

</details>

## Petit guide de l'électrodynamique quantique

### Le photon, porteur de deux nouvelles

Il nous manque le propagateur du photon. Partons de celui d'un champ vectoriel de masse $m$, celui de Proca ([partie&nbsp;4](../tqc4/))&nbsp;:

<p>$$\tilde D_{\mu\nu}(k) = \frac{{\mathrm{i}}\,(-g_{\mu\nu}+k_\mu k_\nu/m^2)}{k^2-m^2+{\mathrm{i}}\epsilon}$$</p>

et faisons tendre la masse vers zéro. Catastrophe&nbsp;: $k\_\mu k\_\nu/m^2$ explose. Contractons une dette, que nous rembourserons à la fin&nbsp;: ce terme n'a jamais aucun effet. Jetons-le.

<div class="bloc bloc-theo">
<div class="bloc-titre">propagateur du photon</div>

<p>$$\tilde D_{\mu\nu}(k) = \frac{-{\mathrm{i}} g_{\mu\nu}}{k^2+{\mathrm{i}}\epsilon}$$</p>

</div>

<details class="encadre calcul">
<summary class="encadre-titre">D'où vient le terme gênant</summary>

En impulsion, l'équation de Proca est $\big\[(m^2-k^2)g^{\mu\nu}+k^\mu k^\nu\big\]A\_\nu=0$. Le propagateur est l'inverse du crochet. On le cherche sous la forme $a\\,g\_{\mu\nu}+b\\,k\_\mu k\_\nu$, et l'on trouve $a=1/(m^2-k^2)$ et $b=-a/m^2$.

Il a fallu diviser par $m^2$. Sans masse, c'est impossible&nbsp;: le crochet appliqué à $k\_\nu$ donne zéro, donc il n'a pas d'inverse. Ce n'est pas un accident. Ajouter à $A\_\nu$ un terme proportionnel à $k\_\nu$ est un changement de jauge, qui ne change rien. L'équation ne peut donc pas déterminer $A\_\nu$. Pour avoir un propagateur, il faut choisir une jauge.

</details>

Un objet aussi simple contient-il vraiment l'électricité et la lumière&nbsp;? Faisons échanger un photon à deux courants, $J\_a$ et $J\_b$, et utilisons la conservation du courant, $k\_\mu J^\mu=0$.

<div class="schema">
<div class="tqc-fig" style="max-width:340px"><img src="/echphot.png" alt="Deux courants échangent un photon"></div>
</div>

Le résultat se sépare en deux&nbsp;:

<p>$${\mathrm{i}}\,\frac{J_a^0J_b^0}{|\boldsymbol{k}|^2}\;+\;{\mathrm{i}}\,\frac{J_a^1J_b^1+J_a^2J_b^2}{k^2}$$</p>

(le photon se propage selon l'axe 3). Le premier morceau est la transformée de Fourier de $1/4\pi r$&nbsp;: c'est la **force de Coulomb**. Le second a un pôle en $k^2=0$&nbsp;: c'est la **lumière**, avec ses deux polarisations perpendiculaires au mouvement. La foudre et l'arc-en-ciel tiennent dans $-{\mathrm{i}} g\_{\mu\nu}/k^2$.

<details class="encadre calcul">
<summary class="encadre-titre">La séparation</summary>

Avec $k=(k^0,0,0,k^3)$, la conservation donne $J^3=\frac{k^0}{k^3}J^0$. Alors

<p>$$J_a^0J_b^0-J_a^3J_b^3 = J_a^0J_b^0\left(1-\frac{(k^0)^2}{(k^3)^2}\right) = -J_a^0J_b^0\,\frac{k^2}{(k^3)^2}$$</p>

Le $k^2$ se simplifie avec celui du propagateur&nbsp;: plus de pôle, donc plus de particule qui voyage. La force de Coulomb semble instantanée, mais ce n'est qu'un effet de cette séparation, qui dépend de l'observateur. La somme, elle, respecte la relativité.

</details>

### Un seul vertex

Toute l'interaction tient dans un point où se rencontrent trois lignes&nbsp;: un électron qui entre, un électron qui sort, un photon.

<div class="schema">
<div class="tqc-fig" style="max-width:300px"><img src="/reglesqed.png" alt="Le vertex de QED, la ligne de photon et les photons externes"></div>
</div>

<div class="bloc bloc-def">
<div class="bloc-titre">règles de Feynman de QED</div>

- Vertex&nbsp;: $-{\mathrm{i}} q\gamma^\mu$.
- Photon interne&nbsp;: $\dfrac{-{\mathrm{i}} g\_{\mu\nu}}{k^2+{\mathrm{i}}\epsilon}$.
- Photon qui entre&nbsp;: $\epsilon\_\mu$&nbsp;; qui sort&nbsp;: $\epsilon^\*\_\mu$.
- Et les règles des fermions.

</div>

Faites-le tourner sur la page&nbsp;: un électron émet un photon, l'absorbe, rencontre un positron et s'annihile, un photon crée une paire. Un seul dessin, regardé sous différents angles.

Le vertex a une vertu cachée. Développons $\bar\psi\gamma^\mu\psi$ en parties gauche et droite&nbsp;:

<p>$$\bar\psi\gamma^\mu\psi = \psi_R^\dagger\sigma^\mu\psi_R+\psi_L^\dagger\bar\sigma^\mu\psi_L\qquad\qquad\bar\psi\psi = \psi_R^\dagger\psi_L+\psi_L^\dagger\psi_R$$</p>

Le courant ne mélange pas. La masse ne fait que mélanger. **Émettre ou absorber un photon ne change jamais la chiralité.** Nous allons en tirer un calcul presque sans calcul.

### Un premier processus&nbsp;: de l'électron au muon

Un électron et un positron se heurtent de plein fouet, à grande vitesse. Ils disparaissent. À leur place naissent un muon et un antimuon, deux cents fois plus lourds.

<div class="schema">
<div class="tqc-fig" style="max-width:460px"><img src="/diffeemumu.png" alt="Un électron et un positron entrent en collision et produisent une paire de muons avec un angle thêta"></div>
</div>

<div class="schema">
<div class="tqc-fig" style="max-width:200px"><img src="/eemumu.png" alt="Diagramme de Feynman : annihilation en un photon virtuel, puis création de la paire de muons"></div>
</div>

Dans quelle direction partent-ils&nbsp;? On peut le trouver avec un crayon et le demi-angle de la [partie&nbsp;14](../tqc13/).

**Les spins qui entrent.** L'électron a, disons, son spin dans le sens de sa marche. Le vertex exige que le positron soit de la même chiralité. Or pour une antiparticule, tout est inversé&nbsp;: son spin est à l'**opposé** de sa marche. Comme il arrive en face, les deux spins pointent dans la même direction. La paire possède un spin total de 1, aligné sur l'axe du faisceau.

**Les spins qui sortent.** Même raisonnement. Les deux muons partent dos à dos sur un axe incliné de $\theta$, avec leurs deux spins dans la même direction, le long de cet axe&nbsp;: soit dans le sens du muon négatif, soit à l'opposé.

**Le recouvrement.** Quelle est l'amplitude pour qu'un spin aligné sur un axe soit trouvé aligné sur un autre, incliné de $\theta$&nbsp;? C'est le demi-angle du spineur, $\cos\frac\theta2$. Il y a deux spins&nbsp;: $\cos^2\frac\theta2$. Dans l'autre cas, l'axe visé est à $\pi-\theta$&nbsp;: $\sin^2\frac\theta2$.

C'est fini. Il ne reste que les constantes&nbsp;: $2e^2$, où chaque vertex apporte $e$, et où les énergies se simplifient avec le propagateur.

<div class="bloc bloc-theo">
<div class="bloc-titre">annihilation en muons</div>

<p>$$|{\mathcal{M}}| = 2e^2\cos^2\frac\theta2 = e^2(1+\cos\theta)$$</p>

<p>$$\text{ou}\qquad|{\mathcal{M}}| = 2e^2\sin^2\frac\theta2 = e^2(1-\cos\theta)$$</p>

En faisant la moyenne sur les spins entrants et la somme sur les sortants,

<p>$$\frac14\sum|{\mathcal{M}}|^2 = e^4\,(1+\cos^2\theta)$$</p>

</div>

<div class="dyn-fig">
<div class="fig-titre">Un collisionneur de poche</div>
<div class="tq-mumu"></div>
<p class="dyn-cap">Chaque collision donne une paire de muons. L'histogramme des angles se remplit et rejoint la courbe théorique. En choisissant les spins du faisceau et ceux des muons, on voit les deux moitiés du résultat.</p>
</div>

Cette courbe a été mesurée dans tous les collisionneurs du monde. À haute énergie, elle se déforme légèrement et devient asymétrique&nbsp;: l'interférence d'un autre messager, le $Z^0$, qui, lui, distingue la gauche de la droite.

<details class="encadre calcul">
<summary class="encadre-titre">Le même résultat, avec les spineurs</summary>

Au facteur $\sqrt{2E}$ près, l'électron de spin vers $+z$ est la colonne $(0,0,1,0)$, et le positron qui arrive en face la colonne $(0,0,0,-1)$. Avec $\gamma^0\gamma^\mu=\begin{pmatrix}\bar\sigma^\mu&0\\\\0&\sigma^\mu\end{pmatrix}$,

<p>$$\bar v\gamma^\mu u = -2E\,(\sigma^\mu)_{21} = -2E\,(0,1,{\mathrm{i}},0)$$</p>

C'est un vecteur qui tourne autour de $z$&nbsp;: un spin 1 aligné sur l'axe. Pour les muons, on tourne ce vecteur de $\theta$ et on le conjugue&nbsp;: $-2E(0,\cos\theta,-{\mathrm{i}},-\sin\theta)$. Le produit des deux, avec la métrique, vaut $-4E^2(1+\cos\theta)$. Le propagateur apporte $1/q^2$ avec $q^2=(2E)^2$, et les énergies disparaissent.

</details>

<div class="encadre anecdote">
<div class="encadre-titre">La camionnette de Feynman</div>

En 1975, Richard Feynman s'achète une camionnette et la fait décorer de ses propres diagrammes. On raconte qu'un jour, quelqu'un l'arrêta pour lui demander pourquoi il y avait des diagrammes de Feynman sur sa voiture. «&nbsp;Parce que je suis Feynman&nbsp;!&nbsp;» La camionnette existe toujours. Sa plaque portait le mot QANTUM, faute de place pour le U.

</div>

### L'identité de Ward, ou la dette remboursée

Nous avons jeté $k\_\mu k\_\nu/m^2$. En avions-nous le droit&nbsp;? Dans un diagramme, le propagateur est branché sur deux courants. Le terme gênant apporte donc

<p>$$\frac{(k_\mu J_a^\mu)(k_\nu J_b^\nu)}{m^2}$$</p>

Or $k\_\mu J^\mu=0$ est la conservation de la charge, écrite en impulsion. Zéro divisé par $m^2$, aussi petite que soit $m$, c'est toujours zéro. La dette est remboursée.

<div class="bloc bloc-theo">
<div class="bloc-titre">identité de Ward</div>

Pour toute amplitude ${\mathcal{M}}^\mu$ dont une patte est un photon d'impulsion $k$, les autres particules externes étant réelles,

<p>$$k_\mu\,{\mathcal{M}}^\mu = 0$$</p>

</div>

<div class="schema">
<div class="tqc-fig" style="max-width:320px"><img src="/contrward.png" alt="Contraction d&#x27;une amplitude avec l&#x27;impulsion du photon : le résultat est nul"></div>
</div>

<details class="encadre calcul">
<summary class="encadre-titre">Vérification sur un vertex</summary>

Pour un électron qui passe de $p$ à $p\'=p+k$, l'amplitude est $\bar u(p\')\gamma^\mu u(p)$. Contractons&nbsp;:

<p>$$k_\mu\,\bar u(p')\gamma^\mu u(p) = \bar u(p')\,({\not{p}}'-{\not{p}})\,u(p)$$</p>

<p>$$= \bar u(p')\,(m-m)\,u(p) = 0$$</p>

On a utilisé l'équation de Dirac de chaque côté&nbsp;: ${\not{p}}u(p)=mu(p)$ et $\bar u(p\'){\not{p}}\'=m\bar u(p\')$.

</details>

Trois façons de dire la même chose&nbsp;: on peut choisir la jauge librement, la charge se conserve, et $k\_\mu{\mathcal{M}}^\mu=0$.

<div class="schema">
<div class="tqc-fig" style="max-width:420px"><img src="/equivward.png" alt="Invariance de jauge, conservation du courant et identité de Ward sont équivalentes"></div>
</div>

Prenez-le aussi à l'envers. Supposons qu'une source émette un photon, et que la charge ne soit pas conservée.

<div class="schema">
<div class="tqc-fig" style="max-width:70px"><img src="/demihaltere.png" alt="Une source émet un boson vectoriel"></div>
</div>

La probabilité contiendrait $|k\_\mu J^\mu|^2/m^2$, infinie quand la masse tend vers zéro. **Un messager sans masse ne peut s'accrocher qu'à quelque chose de conservé.** La lumière ne tolérerait pas que la charge disparaisse.

<details class="encadre calcul">
<summary class="encadre-titre">Sommer sur les polarisations, et choisir une jauge</summary>

Un boson de masse $m$ a trois polarisations, perpendiculaires à $k$. En les sommant,

<p>$$\sum_\lambda\epsilon_{\lambda\mu}\epsilon^*_{\lambda\nu} = -g_{\mu\nu}+\frac{k_\mu k_\nu}{m^2}$$</p>

(On vérifie&nbsp;: contracter avec $k^\mu$ donne 0 des deux côtés, et la trace vaut $-3$ des deux côtés.) C'est le numérateur du propagateur&nbsp;: là encore, se propager, c'est sommer sur les états possibles.

Pour un photon branché sur des courants conservés, on peut donc remplacer $\sum\epsilon\_\mu\epsilon^\*\_\nu$ par $-g\_{\mu\nu}$. Cette recette servira à la [partie&nbsp;16](../tqc15/).

Et puisque les termes en $k\_\mu k\_\nu$ ne comptent jamais, on peut en ajouter autant qu'on veut&nbsp;:

<p>$$\tilde D_{\mu\nu}(k) = \frac{-{\mathrm{i}}}{k^2+{\mathrm{i}}\epsilon}\left(g_{\mu\nu}-(1-\xi)\frac{k_\mu k_\nu}{k^2}\right)$$</p>

$\xi=1$ est la jauge de Feynman, $\xi=0$ celle de Landau. Si un résultat physique dépend de $\xi$, il y a une erreur quelque part. C'est un excellent détecteur de fautes.

</details>

## À retenir

1. L'antiparticule apporte un signe moins dans l'énergie. Seule l'anticommutation le compense. Le principe de Pauli en découle.
2. L'énergie additionne matière et antimatière, la charge les soustrait.
3. Un électron se propage en clignotant entre gauche et droite.
4. Exiger que chacun puisse choisir sa phase crée un champ, et ce champ est la lumière.
5. Un seul propagateur contient la force de Coulomb et les deux polarisations de la lumière.
6. Un photon ne change pas la chiralité. D'où $1+\cos^2\theta$, sans presque de calcul.
7. Liberté de jauge, conservation de la charge et identité de Ward sont une seule et même chose.

<div class="encadre pieges">
<div class="encadre-titre">Pièges</div>

- On lit une ligne de fermion à rebours de sa flèche. Sinon, le résultat n'est pas un nombre.
- $\bar\psi=\psi^\dagger\gamma^0$, et non $\psi^\dagger$.
- Un signe moins par boucle de fermions, et un entre deux diagrammes qui échangent des fermions identiques.
- «&nbsp;Positron gauche&nbsp;» peut désigner deux choses, selon que l'on parle de sa chiralité ou de son hélicité. Elles sont opposées. En cas de doute, dessinez les spins.
- Jeter $k\_\mu k\_\nu$ n'est permis que si le courant est conservé.
- Le propagateur du photon semble transporter quatre polarisations. Deux seulement sont de la lumière, les deux autres font la force de Coulomb.

</div>

**Et maintenant&nbsp;?** Nous avons une amplitude. Un détecteur, lui, compte des impacts. La [partie&nbsp;16](../tqc15/) relie les deux, avec trois expériences qui ont changé notre vision du monde&nbsp;: celle qui a révélé le noyau de l'atome, sa version relativiste, et celle qui a convaincu tout le monde que la lumière était faite de grains.

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../tqc13/">‹ Partie 14</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../tqc15/">Partie 16 ›</a>
</nav>

<script src="/js/legendes.js"></script>
<script src="/js/dynsys.js"></script>
<script src="/js/tqc/commun.js"></script>
<script src="/js/tqc/tqc14.js"></script>
