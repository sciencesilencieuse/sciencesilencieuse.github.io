+++
title = "TQC-18 : les électrons d'un métal"
date = 2021-03-06T14:20:50+01:00
weight = 19
hidden = true
csscommun = ["maths.css", "dyn.css", "tqc.css"]
+++

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../tqc16/">‹ Partie 17</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../supraconducteurs/">Partie 19 ›</a>
</nav>

# Un vide que l'on tient dans la main

<p class="tqc-source">Partie 18 des notes de lecture de <i>Quantum Field Theory for the Gifted Amateur</i>, de Thomas Lancaster et Stephen Blundell.</p>

Prenez une pièce de cuivre. Elle brille, elle est froide au toucher, elle conduit le courant. Dedans, il y a quatre-vingt-cinq mille milliards de milliards d'électrons libres par centimètre cube, tous identiques, tous en train de se repousser.

Pourquoi brille-t-elle&nbsp;? Pourquoi ne se défait-elle pas&nbsp;? Pourquoi un électron, au milieu de cette foule, se comporte-t-il comme s'il était seul&nbsp;?

Ce sont des questions de théorie des champs. Le vide, ici, est une mer pleine d'électrons&nbsp;; les antiparticules sont des places vides&nbsp;; et les paires qui masquent les charges, dans le vide de la [partie&nbsp;17](../tqc16/), masquent aussi celles du cuivre. **Toutes les idées de ces notes vont resservir, mais cette fois le vide se tient dans la main.**

Le chemin&nbsp;:

1. une seule règle d'interaction, et deux façons seulement de ne rien changer&nbsp;: **Hartree** et **Fock**&nbsp;;
2. pourquoi un métal tient ensemble, avec deux nombres&nbsp;;
3. une catastrophe&nbsp;: des électrons de masse nulle&nbsp;;
4. la réparation, qui donne en prime trois phénomènes&nbsp;: l'**écran**, les **rides** et le **chant** du métal&nbsp;;
5. pourquoi les métaux brillent.

## Le cadre&nbsp;: des électrons dans une boîte

### Une seule règle

Les énergies d'un métal sont de quelques électronvolts, cent mille fois moins que la masse de l'électron. Pas besoin de Dirac, ni même de photons&nbsp;: la force électrique y est pratiquement instantanée. Deux électrons d'impulsions $\boldsymbol{p}$ et $\boldsymbol{k}$ se rencontrent, échangent une impulsion $\boldsymbol{q}$, et repartent.

<div class="schema">
<div class="tqc-fig" style="max-width:300px"><img src="/vertcoulomb.png" alt="Deux électrons échangent une impulsion q"></div>
<p class="schema-cap">Toute l'interaction du métal est dans ce dessin.</p>
</div>

<p>$$\hat{H} = \sum_{\boldsymbol{p}}\frac{\boldsymbol{p}^2}{2m}{\hat{a}^\dagger}_{\boldsymbol{p}}{\hat{a}}_{\boldsymbol{p}}+\frac12\sum_{\boldsymbol{p}\boldsymbol{k}\boldsymbol{q}}\tilde V_{\boldsymbol{q}}\;{\hat{a}^\dagger}_{\boldsymbol{p}-\boldsymbol{q}}\,{\hat{a}^\dagger}_{\boldsymbol{k}+\boldsymbol{q}}\,{\hat{a}}_{\boldsymbol{k}}\,{\hat{a}}_{\boldsymbol{p}}$$</p>

Le nombre $\tilde V\_{\boldsymbol{q}}$ est la transformée de Fourier de la répulsion électrique. Nous l'avons déjà calculée&nbsp;: pour une force en $1/r^2$, c'est

<p>$$\tilde V_{\boldsymbol{q}} = \frac{e^2}{\epsilon_0\mathcal V\,\boldsymbol{q}^2}$$</p>

où $\mathcal V$ est le volume. Notez qu'elle devient infinie quand $\boldsymbol{q}\to0$. Cela dit simplement que la force électrique porte jusqu'à l'infini. Ce petit fait va causer tous nos ennuis.

<details class="encadre calcul">
<summary class="encadre-titre">Du potentiel ordinaire à la règle d'échange</summary>

On compte l'énergie de toutes les paires&nbsp;:

<p>$$\hat{V} = \frac12\int\!{\mathrm{d}}^3x\,{\mathrm{d}}^3y\;\hat{\psi}^\dagger(\boldsymbol{x})\hat{\psi}^\dagger(\boldsymbol{y})\,V(\boldsymbol{x}-\boldsymbol{y})\,\hat{\psi}(\boldsymbol{y})\hat{\psi}(\boldsymbol{x})$$</p>

Le facteur $\frac12$ évite de compter chaque paire deux fois. L'ordre (on détruit d'abord, on crée ensuite) évite qu'un électron se repousse lui-même.

En décomposant les champs en ondes, $\hat{\psi}(\boldsymbol{x})=\mathcal V^{-1/2}\sum\_{\boldsymbol{p}}{\hat{a}}\_{\boldsymbol{p}}{\mathrm{e}}^{{\mathrm{i}}\boldsymbol{p}\cdot\boldsymbol{x}}$, chaque intégrale d'espace impose la conservation de l'impulsion, et la règle apparaît.

</details>

### Le vide est plein

Le principe de Pauli interdit à deux électrons d'occuper le même état. Au repos, ils remplissent donc tous les états, un spin en haut et un spin en bas dans chacun, jusqu'à l'impulsion de Fermi $p\_F$. C'est la **mer de Fermi** de la [partie&nbsp;12](../tqc11/).

Dans toutes les parties précédentes, «&nbsp;le vide&nbsp;» $\vert 0\rangle$ était l'état sans particule. **Ici, $\vert 0\rangle$ est la mer pleine.** Bien des diagrammes qui étaient nuls ne le seront plus.

## Deux façons de ne rien changer

### L'argument

Cherchons l'énergie que l'interaction ajoute à cette mer. Au premier ordre, c'est la valeur moyenne $\langle 0\vert \hat{V}\vert 0\rangle$. Il faut donc que, **après** l'interaction, la mer soit exactement la même qu'**avant**.

Deux électrons, d'impulsions $\boldsymbol{p}$ et $\boldsymbol{k}$, deviennent $\boldsymbol{p}-\boldsymbol{q}$ et $\boldsymbol{k}+\boldsymbol{q}$. À quelles conditions l'état final est-il le même que l'état initial&nbsp;? Il n'y en a que deux&nbsp;:

- **rien n'a été échangé**&nbsp;: $\boldsymbol{q}=0$&nbsp;;
- **ils ont échangé leurs rôles**&nbsp;: $\boldsymbol{p}-\boldsymbol{q}=\boldsymbol{k}$, donc $\boldsymbol{q}=\boldsymbol{p}-\boldsymbol{k}$.

C'est tout. Et comme les électrons sont des fermions, échanger leurs rôles coûte un **signe moins**. Le premier terme s'appelle Hartree, le second Fock.

<div class="schema">
<div class="tqc-fig" style="max-width:440px"><img src="/diaghartree.png" alt="Le diagramme de Hartree : deux boucles reliées par une interaction d&#x27;impulsion nulle"></div>
<p class="schema-cap">Hartree&nbsp;: chacun reprend sa place. On referme les pattes de chaque côté.</p>
</div>

<div class="schema">
<div class="tqc-fig" style="max-width:440px"><img src="/diagfock.png" alt="Le diagramme de Fock : les pattes se croisent, une seule boucle"></div>
<p class="schema-cap">Fock&nbsp;: chacun prend la place de l'autre. On surnomme ce diagramme «&nbsp;l'huître&nbsp;».</p>
</div>

<div class="bloc bloc-theo">
<div class="bloc-titre">Hartree et Fock</div>

<p>$$E_H = \frac12\tilde V_0\,N^2\qquad\qquad E_F = -\frac12\sum_{\boldsymbol{p},\boldsymbol{k}}\tilde V_{\boldsymbol{p}-\boldsymbol{k}}\,N_{\boldsymbol{p}}N_{\boldsymbol{k}}$$</p>

$N\_{\boldsymbol{p}}$ vaut 1 si l'état est occupé, 0 sinon. Le second terme ne concerne que les paires de **même spin**&nbsp;: sinon, on verrait la différence.

</div>

<details class="encadre calcul">
<summary class="encadre-titre">La même chose avec le théorème de Wick</summary>

La moyenne d'un produit de quatre opérateurs est la somme des façons de les apparier, avec un signe moins par croisement&nbsp;:

<div class="schema">
<div class="tqc-fig" style="max-width:460px"><img src="/wick18.svg" alt="Développement de Wick d&#x27;un produit de quatre opérateurs"></div>
<p class="schema-cap">Les trois derniers termes sont complètement appariés.</p>
</div>

Des trois termes complètement appariés, le premier contient $\langle{\hat{a}^\dagger}{\hat{a}^\dagger}\rangle\langle{\hat{a}}{\hat{a}}\rangle$. Il est nul si le nombre d'électrons est fixé, puisque ${\hat{a}^\dagger}{\hat{a}^\dagger}$ en ajoute deux. Les deux autres sont Hartree, avec un signe $+$, et Fock, avec un signe $-$.

</details>

<div class="encadre anecdote">
<div class="encadre-titre">Le terme que l'on jette</div>

«&nbsp;Il est nul si le nombre d'électrons est fixé.&nbsp;» En 1957, John Bardeen, Leon Cooper et Robert Schrieffer se demandent ce qui arrive s'il ne l'est pas&nbsp;: si le fondamental est une superposition d'états ayant plus ou moins de paires. Schrieffer écrit la fonction d'onde dans le métro de New York. Le terme que tout le monde jetait devient la vedette, et la supraconductivité, inexpliquée depuis quarante-six ans, s'éclaire. Moralité&nbsp;: relire de temps en temps ce que l'on jette.

</div>

### Hartree&nbsp;: la gelée

Le terme de Hartree est ce qu'aurait écrit un physicien de 1880&nbsp;: l'énergie d'un nuage de charge uniforme. Il est infini, puisque $\tilde V\_0$ l'est. Heureusement, un métal n'est pas chargé. Il contient aussi des noyaux.

Simplifions-les à l'extrême&nbsp;: étalons leur charge positive en une gelée uniforme. Ce modèle a reçu le nom savoureux de **jellium**. La gelée annule **exactement** le terme de Hartree. Bon débarras.

### Fock&nbsp;: le trou que chacun transporte

Reste l'échange, qui n'a aucun équivalent classique. Que veut dire son signe moins&nbsp;?

Deux électrons de même spin ne peuvent pas se trouver au même endroit&nbsp;: leur amplitude change de signe quand on les échange, donc elle s'annule quand ils coïncident. Autour de chaque électron, les autres électrons de même spin sont donc **plus rares**. Non parce qu'ils se repoussent, mais parce que ce sont des fermions. Chaque électron se promène avec un trou autour de lui.

<div class="bloc bloc-theo">
<div class="bloc-titre">Trou d'échange</div>

Autour d'un électron, la densité des électrons de même spin est multipliée par

<p>$$g(r) = 1-9\left(\frac{\sin x-x\cos x}{x^3}\right)^2\qquad x = p_Fr$$</p>

En tout, il manque dans ce trou exactement **un** électron.

</div>

<div class="dyn-fig">
<div class="fig-titre">Mille photos superposées</div>
<div class="tq-trou filet"></div>
<p class="dyn-cap">On photographie un gaz d'électrons sans aucune répulsion, et on superpose les clichés en centrant toujours sur un électron de spin «&nbsp;haut&nbsp;». Ceux de spin opposé (en ocre) sont partout. Ceux de même spin (en bleu) évitent le centre. Affichez les uns, les autres, ou les deux.</p>
</div>

Des électrons qui s'évitent se repoussent moins. **L'échange abaisse l'énergie**, voilà le signe moins. Et c'est, au passage, l'origine des aimants&nbsp;: des spins parallèles s'évitent mieux que des spins contraires.

<details class="encadre calcul">
<summary class="encadre-titre">La forme du trou</summary>

Avec $\rho$ la densité d'une espèce de spin, le théorème de Wick donne la probabilité de trouver deux électrons de même spin en $\boldsymbol{x}$ et $\boldsymbol{y}$&nbsp;: $\rho^2-\vert G(\boldsymbol{x}-\boldsymbol{y})\vert^2$, où $G$ est la transformée de Fourier d'une boule pleine&nbsp;:

<p>$$G(\boldsymbol{r}) = \int_{|\boldsymbol{p}|&lt;p_F}\frac{{\mathrm{d}}^3p}{(2\pi)^3}{\mathrm{e}}^{{\mathrm{i}}\boldsymbol{p}\cdot\boldsymbol{r}} = 3\rho\;\frac{\sin x-x\cos x}{x^3}$$</p>

Et l'intégrale de $\vert G\vert^2/\rho$ sur tout l'espace vaut $\frac1\rho\int\_{|\boldsymbol{p}|\lt p\_F}\frac{{\mathrm{d}}^3p}{(2\pi)^3}=1$&nbsp;: il manque exactement un électron.

</details>

## Pourquoi un métal tient

### Deux nombres

Mesurons l'espace dont dispose chaque électron par le rayon $r$ de sa petite boule, et comptons-le en rayons de Bohr $a\_0$&nbsp;: c'est le paramètre $r\_s=r/a\_0$. Dans les vrais métaux, il est compris entre 2 et 6.

Nous pouvons deviner toute la suite.

- **L'énergie cinétique.** Un électron confiné dans une taille $r$ a une impulsion de l'ordre de $1/r$, donc une énergie en $1/r^2$.
- **L'énergie d'échange.** Chaque électron est attiré par la gelée découverte dans son trou. Le trou a la taille $r$, donc cette énergie est en $-1/r$.

Il ne reste que deux nombres à calculer.

<div class="bloc bloc-theo">
<div class="bloc-titre">Énergie d'un métal de gelée</div>

Par électron, en rydbergs (1&nbsp;Ry = 13,6&nbsp;eV)&nbsp;:

<p>$$\frac EN = \frac{2{,}21}{r_s^2}-\frac{0{,}916}{r_s}$$</p>

</div>

L'un pousse à s'étaler, l'autre à se serrer. L'équilibre est à $r\_s=4{,}8$, avec une énergie de $-1{,}3$&nbsp;eV par électron. Le sodium a $r\_s=3{,}9$, et il faut 1,1&nbsp;eV pour lui arracher un atome. Avec de la gelée&nbsp;! (L'accord est un peu chanceux&nbsp;; l'ordre de grandeur, lui, ne l'est pas.) **Ce qui tient votre fourchette en un seul morceau, c'est le principe de Pauli.**

<div class="dyn-fig">
<div class="fig-titre">Serrer ou étaler</div>
<div class="tq-cohesion"></div>
<p class="dyn-cap">L'énergie par électron selon l'espace dont il dispose. Cherchez l'équilibre, et comparez aux vrais métaux.</p>
</div>

<details class="encadre calcul">
<summary class="encadre-titre">Les deux nombres</summary>

**La cinétique.** Il y a $N=2\mathcal V\frac{4\pi p\_F^3/3}{(2\pi)^3}$ électrons, donc $p\_F=(3\pi^2n)^{1/3}$. La moyenne de $p^2$ dans une boule de rayon $p\_F$ vaut $\frac35p\_F^2$&nbsp;: l'énergie moyenne est $\frac35E\_F$. Avec $n=3/4\pi r^3$, on a $p\_F=(9\pi/4)^{1/3}/r$, et

<p>$$\frac35E_F = \frac35\left(\frac{9\pi}4\right)^{2/3}\frac{1\text{ Ry}}{r_s^2} = \frac{2{,}21}{r_s^2}\text{ Ry}$$</p>

**L'échange.** Un électron d'impulsion $\boldsymbol{p}$ échange son rôle avec chaque électron $\boldsymbol{k}$ de la mer&nbsp;:

<div class="schema">
<div class="tqc-fig" style="max-width:240px"><img src="/tqc18selffock.png" alt="L&#x27;électron p échange son rôle avec un électron k de la mer"></div>
</div>

Son énergie d'échange est donc une somme sur la mer&nbsp;:

<p>$$\tilde\Sigma_{\boldsymbol{p}} = -\int_{|\boldsymbol{k}|&lt;p_F}\!\frac{{\mathrm{d}}^3k}{(2\pi)^3}\,\frac{e^2}{\epsilon_0|\boldsymbol{p}-\boldsymbol{k}|^2} = -\frac{e^2}{4\pi\epsilon_0}\,\frac{p_F}\pi\,F\!\left(\frac p{p_F}\right)$$</p>

<p>$$F(x) = 1+\frac{1-x^2}{2x}\ln\left|\frac{1+x}{1-x}\right|$$</p>

En moyennant sur la mer (avec un facteur $\frac12$ pour ne pas compter les paires deux fois) et en utilisant $\int\_0^1x^2F(x)\\,{\mathrm{d}} x=\frac12$, on obtient $-\frac{3p\_F}{4\pi}\frac{e^2}{4\pi\epsilon\_0}=-\frac{0{,}916}{r\_s}$&nbsp;Ry.

</details>

<div class="encadre anecdote">
<div class="encadre-titre">L'énergie de stupidité</div>

Tout ce que cette formule oublie porte un nom élégant, l'**énergie de corrélation**. Il vient d'Eugene Wigner. Feynman trouvait plus honnête de l'appeler *stupidity energy*, l'énergie de stupidité&nbsp;: elle mesure ce que nous n'avons pas su calculer. En 1957, Murray Gell-Mann et Keith Brueckner en calculèrent le début, $0{,}0622\ln r\_s-0{,}094$, avec la méthode que nous allons voir. Quant à Wigner, il avait une sœur, Margit, qui épousa Dirac. Celui-ci la présentait aux visiteurs en disant&nbsp;: «&nbsp;voici la sœur de Wigner&nbsp;».

</div>

## La catastrophe

### Un électron parmi les autres

Passons du métal entier à **un** électron. Fermons cette fois une seule des deux pattes de l'interaction&nbsp;: il reste un électron qui entre et un électron qui sort, au milieu de la foule.

<div class="schema">
<div class="tqc-fig" style="max-width:460px"><img src="/tethuitre.png" alt="En refermant deux pattes, on obtient le têtard ou l&#x27;huître avec deux pattes externes"></div>
<p class="schema-cap">Le têtard (Hartree), annulé par la gelée, et l'huître ouverte (Fock).</p>
</div>

L'énergie de cet électron est celle qu'il aurait seul, plus sa part d'échange&nbsp;:

<p>$$E_{\boldsymbol{p}} = \frac{\boldsymbol{p}^2}{2m}-\frac{e^2}{4\pi\epsilon_0}\,\frac{p_F}\pi\,F\!\left(\frac{|\boldsymbol{p}|}{p_F}\right)$$</p>

La fonction $F$ descend de 2 à 0. Et regardez bien ce qu'elle fait en $x=1$&nbsp;:

<div class="schema">
<div class="tqc-fig" style="max-width:380px"><img src="/tqc18fonctionf.png" alt="La fonction F, avec une pente verticale en x = 1"></div>
<p class="schema-cap">La pente est <b>verticale</b> en $x=1$, exactement à la surface de Fermi.</p>
</div>

### Des électrons sans masse

Or l'inertie d'une particule se lit sur la pente de son énergie&nbsp;: sa vitesse est $\frac{{\mathrm{d}} E}{{\mathrm{d}} p}$, et sa **masse effective** est $m^\*=p\_F\big/\frac{{\mathrm{d}} E}{{\mathrm{d}} p}$. Pente infinie, vitesse infinie, masse nulle.

<div class="schema">
<div class="tqc-fig" style="max-width:400px"><img src="/tracep.png" alt="Énergie d&#x27;un électron selon Hartree-Fock, avec une cassure à l&#x27;impulsion de Fermi"></div>
<p class="schema-cap">En violet, Hartree-Fock. En bleu, l'électron libre.</p>
</div>

C'est faux. Dans le sodium, la masse effective mesurée est de 1,3 fois la masse de l'électron. Notre théorie donnait un beau résultat pour l'énergie totale, et une absurdité pour un seul électron.

<details class="encadre calcul">
<summary class="encadre-titre">La divergence</summary>

En dérivant $F$&nbsp;:

<p>$$F'(x) = \frac1x\left[1-\frac{1+x^2}{2x}\ln\left|\frac{1+x}{1-x}\right|\right]$$</p>

Au voisinage de $x=1$, le logarithme devient infini, donc $\frac m{m^\*}\to\infty$.

</details>

### Le diagnostic

D'où vient l'infini&nbsp;? De l'échange entre électrons d'impulsions **presque égales**, donc de $\boldsymbol{q}$ minuscule, donc de la portée infinie de la force électrique. L'électron, selon Hartree–Fock, sent la charge nue d'électrons situés à l'autre bout du métal.

Mais c'est absurde&nbsp;! Quand un électron passe, les autres **s'écartent**. À quelque distance, on ne voit plus sa charge, mais la sienne moins ce qui s'est écarté&nbsp;: rien. Hartree–Fock traite les autres électrons comme une foule figée. Il faut la laisser bouger.

<div class="bloc bloc-def">
<div class="bloc-titre">Électrons et trous</div>

Bouger, dans une mer pleine, c'est prendre un électron sous la surface et le porter au-dessus. Il reste une place vide, un **trou**, qui se comporte comme une particule de charge opposée. Déranger la mer, c'est créer des **paires électron–trou**.

</div>

<details class="encadre calcul">
<summary class="encadre-titre">Propagateur et règles du métal</summary>

Un électron au-dessus de la surface est ajouté puis retiré&nbsp;; en dessous, c'est l'inverse. D'où un propagateur qui change de ${\mathrm{i}}\epsilon$ à la surface&nbsp;:

<p>$$\tilde G_0(p) = \frac{\mathrm{i}}{E-E_{\boldsymbol{p}}+{\mathrm{i}}\delta_{\boldsymbol{p}}}\qquad\delta_{\boldsymbol{p}}=\begin{cases}+\epsilon&amp;|\boldsymbol{p}|&gt;p_F\\-\epsilon&amp;|\boldsymbol{p}|&lt;p_F\end{cases}$$</p>

Les règles&nbsp;: $-{\mathrm{i}}\tilde V\_{\boldsymbol{q}}$ pour chaque interaction, $-1$ pour chaque boucle fermée d'électrons, conservation de l'énergie et de l'impulsion, somme sur ce qui n'est pas fixé.

Une règle est propre à une force instantanée. Certaines lignes reviennent à leur point de départ sans que le temps ait passé&nbsp;:

<div class="schema">
<div class="tqc-fig" style="max-width:260px"><img src="/tqc18lignesinstant.png" alt="Une boucle fermée et un arc qui revient au même instant"></div>
<p class="schema-cap">Des lignes qui ne se propagent pas.</p>
</div>

Leur sens se fixe par un facteur ${\mathrm{e}}^{{\mathrm{i}} E0^+}$, qui oblige à [refermer le contour par le haut](../../../../maths/complexes/contours/#route). On n'y rencontre que les pôles des états **occupés**, et l'intégrale compte les électrons&nbsp;: elle vaut $-N\_{\boldsymbol{k}}$.

<div class="schema">
<div class="tqc-fig" style="max-width:340px"><img src="/contourfermi.png" alt="Contour d&#x27;intégration refermé par le haut, entourant les pôles des états occupés"></div>
<p class="schema-cap">Sous la surface de Fermi, les pôles sont au-dessus de l'axe.</p>
</div>

Le têtard et l'huître redonnent alors exactement Hartree et Fock. L'intérêt est ailleurs&nbsp;: la méthode dit **quoi ajouter**. Pour l'énergie du métal, les diagrammes sans patte externe&nbsp;:

<div class="schema">
<div class="tqc-fig" style="max-width:440px"><img src="/tqc18diagvide.png" alt="Les premiers diagrammes du vide"></div>
<p class="schema-cap">Les deux premiers sont Hartree et Fock.</p>
</div>

Et pour un électron, les diagrammes que l'on ne peut pas couper en deux, additionnés sans fin par l'équation de Dyson&nbsp;:

<div class="schema">
<div class="tqc-fig" style="max-width:460px"><img src="/tqc181pi.png" alt="Les premiers diagrammes de la self-énergie"></div>
</div>

<div class="schema">
<div class="tqc-fig" style="max-width:440px"><img src="/tqc18champmoyen.png" alt="La somme infinie des têtards et des huîtres"></div>
<p class="schema-cap">Hartree–Fock ne garde que ceux-ci.</p>
</div>

</details>

## La réparation

### Des bulles

Vous reconnaissez la situation. À la [partie&nbsp;17](../tqc16/), le photon créait en chemin une paire électron–positron, et le vide masquait la charge. Ici, l'interaction crée en chemin une paire électron–trou.

<div class="schema">
<div class="tqc-fig" style="max-width:380px"><img src="/tqc18polarisation.png" alt="L&#x27;interaction crée une paire électron-trou en chemin"></div>
<p class="schema-cap">Même dessin que pour le vide de l'électrodynamique.</p>
</div>

Mais regardez ce que cela donne pour l'énergie d'un électron, quand on n'ajoute qu'une bulle&nbsp;:

<div class="schema">
<div class="tqc-fig" style="max-width:200px"><img src="/tqc18pairbubble.png" alt="L&#x27;électron échange deux fois l&#x27;impulsion q avec une paire électron-trou"></div>
<p class="schema-cap">La même impulsion $\boldsymbol{q}$ passe deux fois&nbsp;: $1/\boldsymbol{q}^2$ devient $1/\boldsymbol{q}^4$.</p>
</div>

Un tel diagramme, à lui seul, est encore **plus** infini que l'huître. Mais on en connaît le remède&nbsp;: ne pas s'arrêter en chemin, et additionner toute la série.

<div class="schema">
<div class="tqc-fig" style="max-width:460px"><img src="/tqc18sommebulles.png" alt="La série géométrique des bulles"></div>
<p class="schema-cap">Une série géométrique, comme toujours.</p>
</div>

<div class="bloc bloc-theo">
<div class="bloc-titre">Potentiel effectif</div>

<p>$$\tilde V_{\text{eff}} = \frac{\tilde V_{\boldsymbol{q}}}{\tilde\epsilon(q)}\qquad\qquad\tilde\epsilon(q) = 1-\tilde V_{\boldsymbol{q}}\,\tilde\pi(q)$$</p>

</div>

$\tilde\pi$ est l'amplitude d'une bulle. $\tilde\epsilon$ est la bonne vieille **permittivité** des cours d'électricité&nbsp;: le facteur par lequel un milieu affaiblit les champs. Elle dépend de l'impulsion $\boldsymbol{q}$ et de l'énergie $\omega$, c'est-à-dire de la finesse et de la rapidité de ce que l'on regarde.

Additionner une infinité de termes infinis, et obtenir un résultat fini&nbsp;: cela s'appelle l'**approximation des phases aléatoires**, ou RPA.

<details class="encadre calcul">
<summary class="encadre-titre">L'amplitude d'une bulle</summary>

Pour créer une paire, il faut un état occupé $\boldsymbol{p}$ et un état vide $\boldsymbol{p}+\boldsymbol{q}$. La résonance a lieu quand l'énergie fournie $\omega$ est celle de la paire. Le calcul (deux propagateurs, une intégrale par les résidus) confirme cette lecture&nbsp;:

<p>$$\tilde\pi(\omega,\boldsymbol{q}) = 2\mathcal V\int\!\frac{{\mathrm{d}}^3p}{(2\pi)^3}\;\frac{N_{\boldsymbol{p}+\boldsymbol{q}}-N_{\boldsymbol{p}}}{E_{\boldsymbol{p}+\boldsymbol{q}}-E_{\boldsymbol{p}}-\omega}$$</p>

C'est la **fonction de Lindhard**. Pour $\omega=0$, l'intégrale redonne notre fonction $F$&nbsp;:

<p>$$\tilde\pi(0,\boldsymbol{q}) = -\frac{g}2\,F\!\left(\frac{|\boldsymbol{q}|}{2p_F}\right)$$</p>

où $g=\frac{3N}{2E\_F}$ est le nombre d'états par unité d'énergie à la surface.

La bulle simple n'est que la première d'une famille plus grande, que la RPA néglige&nbsp;:

<div class="schema">
<div class="tqc-fig" style="max-width:440px"><img src="/tqc18diagpi.png" alt="Diagrammes de polarisation d&#x27;ordre plus élevé"></div>
</div>

</details>

<div class="encadre anecdote">
<div class="encadre-titre">Des phases aléatoires, un physicien en exil</div>

Le nom vient de la première version du calcul, due à David Bohm et à son étudiant David Pines&nbsp;: une somme de phases ${\mathrm{e}}^{{\mathrm{i}}\boldsymbol{q}\cdot\boldsymbol{x}}$ sur des électrons placés au hasard, qui se compense. Nous n'en avons pas eu besoin, mais le nom est resté. À l'époque, Bohm refuse de répondre à la commission des activités antiaméricaines sur les opinions de ses collègues. Il est arrêté, jugé, acquitté, mais Princeton ne renouvelle pas son contrat. Il part enseigner au Brésil. Les articles fondateurs sur les plasmons paraissent pendant cet exil.

</div>

Interrogeons maintenant cette permittivité. Trois questions, trois phénomènes.

### Première question&nbsp;: une charge immobile

Posons une charge dans le métal, et attendons. Les électrons affluent autour d'elle. De combien&nbsp;?

Là où le potentiel électrique abaisse l'énergie de $U$, la mer se remplit d'autant pour garder partout le même niveau, comme de l'eau dans un creux. Chaque unité d'énergie contient $g/\mathcal V$ états par unité de volume. Il arrive donc $U\\,g/\mathcal V$ électrons par unité de volume, qui réduisent à leur tour le potentiel. L'équation de l'équilibre est

<p>$$\nabla^2U = q_{TF}^2\,U\qquad\qquad q_{TF}^2 = \frac{3ne^2}{2\epsilon_0E_F}$$</p>

<div class="bloc bloc-theo">
<div class="bloc-titre">Écran de Thomas–Fermi</div>

<p>$$V(r)\propto\frac{{\mathrm{e}}^{-q_{TF}\,r}}r$$</p>

</div>

C'est le potentiel de **Yukawa**, comme à la [partie&nbsp;6](../tqc6/). Dans un métal, la force électrique a une portée finie, comme si le photon avait une masse. Dans le cuivre, cette portée est d'un demi-angström&nbsp;: plus petite qu'un atome. **Deux électrons voisins se voient à peine.** Voilà pourquoi ils semblent s'ignorer.

<div class="schema">
<div class="tqc-fig" style="max-width:340px"><img src="/tqc18veffq.png" alt="Le potentiel effectif reste fini quand q tend vers zéro"></div>
<p class="schema-cap">Le potentiel effectif, selon $\boldsymbol{q}$. L'infini en zéro a disparu.</p>
</div>

<div class="encadre">
<div class="encadre-titre">Avant et après</div>

En termes de $\tilde\epsilon$, l'écran s'écrit $1+q\_{TF}^2/\boldsymbol{q}^2$, qui est **infini** pour $\boldsymbol{q}\to0$&nbsp;: un champ électrique uniforme ne pénètre pas dans un métal. C'est la cage de Faraday. Mais il faut avoir attendu d'abord ($\omega\to0$), et regardé de loin ensuite ($\boldsymbol{q}\to0$). Dans l'autre ordre, on décrit un champ qui change trop vite pour que les électrons suivent. Les deux limites ne donnent pas le même résultat, et c'est normal&nbsp;: ce ne sont pas les mêmes expériences.

</div>

### Deuxième question&nbsp;: et de plus près&nbsp;?

Les électrons sont des ondes. Pour entourer la charge parfaitement, il faudrait des ondes aussi courtes que l'on veut. Or, à la surface de Fermi, les ondes disponibles s'arrêtent **net**. Une onde de la mer peut passer d'un bout à l'autre de la sphère de Fermi, soit $\boldsymbol{q}=2p\_F$, mais pas davantage.

Quand on coupe net une gamme d'ondes, il reste des rides. (Les ingénieurs du son connaissent bien cela, les amateurs de photos trop compressées aussi.)

<div class="bloc bloc-theo">
<div class="bloc-titre">Oscillations de Friedel</div>

Loin de la charge, la densité d'électrons ondule&nbsp;:

<p>$$\delta n(r)\propto\frac{\cos(2p_F\,r)}{r^3}$$</p>

</div>

Pour le même calcul, l'écran de Thomas–Fermi s'éteint exponentiellement&nbsp;; les rides, bien plus lentement. De loin, il ne reste qu'elles.

<div class="dyn-fig">
<div class="fig-titre">Un caillou dans la mer de Fermi</div>
<div class="tq-friedel"></div>
<p class="dyn-cap">La densité d'électrons autour d'une charge, calculée avec la fonction de Lindhard. (Elle est multipliée par $r^3$, sinon les rides lointaines seraient invisibles.) Les rides se resserrent quand le métal est plus dense.</p>
</div>

<div class="schema">
<div class="tqc-fig" style="max-width:320px"><img src="/tqc18friedel.png" alt="Le potentiel effectif oscille en fonction de la distance"></div>
</div>

<div class="encadre anecdote">
<div class="encadre-titre">Voir la mer</div>

En 1993, dans un laboratoire d'IBM en Californie, Michael Crommie, Christopher Lutz et Donald Eigler déplacent un à un 48 atomes de fer sur une surface de cuivre, pour former un cercle de quatorze nanomètres. Puis ils regardent, avec la même pointe. À l'intérieur du cercle, il y a des vagues. Ce sont les ondes des électrons du cuivre, réfléchies par la clôture. L'image du «&nbsp;corral quantique&nbsp;» est l'une des plus célèbres de la physique.

</div>

Ces rides ont une conséquence dans votre vie. Deux couches magnétiques séparées par une mince couche de métal se parlent par leur intermédiaire. Selon l'épaisseur, une crête ou un creux, elles s'alignent ou s'opposent. C'est ce phénomène qui a conduit à la magnétorésistance géante, donc à la lecture des disques durs, et au prix Nobel d'Albert Fert et de Peter Grünberg en 2007.

### Troisième question&nbsp;: et si l'on secoue&nbsp;?

Déplaçons d'un coup **tous** les électrons d'une petite distance $x$. D'un côté, une couche de charge négative&nbsp;; de l'autre, la gelée découverte, positive. Entre les deux, un champ électrique $nex/\epsilon\_0$, qui ramène tout le monde&nbsp;:

<p>$$m\ddot x = -\frac{ne^2}{\epsilon_0}\,x$$</p>

C'est un ressort. La mer entière oscille.

<div class="bloc bloc-theo">
<div class="bloc-titre">Plasmon</div>

<p>$$\omega_p^2 = \frac{ne^2}{m\epsilon_0}\qquad\qquad\tilde\epsilon(\omega) = 1-\frac{\omega_p^2}{\omega^2}$$</p>

</div>

La permittivité s'**annule** à $\omega\_p$. Or $\tilde V\_{\text{eff}}=\tilde V/\tilde\epsilon$&nbsp;: une excitation infime produit une réponse infinie. C'est la signature d'une cloche. Et comme toute oscillation, celle-ci est quantifiée&nbsp;: son quantum est une particule, le **plasmon**.

<div class="dyn-fig">
<div class="fig-titre">Déplacer la mer</div>
<div class="tq-plasmon"></div>
<p class="dyn-cap">Les électrons (en bleu) s'agitent dans une gelée positive. Écartez la mer et lâchez&nbsp;: un champ électrique (en rose) la ramène. Aucun électron n'oscille vraiment&nbsp;; c'est l'ensemble qui chante, et la note ne dépend que de la densité.</p>
</div>

Le plasmon n'est fait d'aucun électron en particulier. Il a pourtant une énergie précise, que l'on mesure en lançant des électrons à travers une feuille d'aluminium&nbsp;: ils perdent 15&nbsp;eV, ou 30, ou 45. Jamais 20. Ils ont créé un, deux ou trois plasmons.

<details class="encadre calcul">
<summary class="encadre-titre">La même chose avec les bulles</summary>

Pour $\boldsymbol{q}$ petit et $\omega$ fixé, on développe la fonction de Lindhard en puissances de $\boldsymbol{q}\cdot\boldsymbol{v}\_{\boldsymbol{p}}/\omega$. Le premier ordre s'annule par symétrie. Le second donne, avec $\frac{{\mathrm{d}} N}{{\mathrm{d}} E}$ concentré à la surface de Fermi,

<p>$$\tilde\pi(\omega,\boldsymbol{q})\to\frac{N}{m}\,\frac{\boldsymbol{q}^2}{\omega^2}$$</p>

Le $\boldsymbol{q}^2$ compense celui de $\tilde V\_{\boldsymbol{q}}=e^2/\epsilon\_0\mathcal V\boldsymbol{q}^2$, et il reste $\tilde\epsilon=1-\frac{ne^2}{m\epsilon\_0\omega^2}$.

</details>

### Pourquoi les métaux brillent

Une onde lumineuse arrive. Si elle vibre plus lentement que $\omega\_p$, la mer a le temps de suivre et la repousse&nbsp;: $\tilde\epsilon$ est négatif, l'onde ne peut pas entrer. **Le métal est un miroir.** Si elle vibre plus vite, la mer n'a pas le temps de réagir, et la lumière passe.

<div class="dyn-fig">
<div class="fig-titre">De l'infrarouge aux rayons X</div>
<div class="tq-miroir"></div>
<p class="dyn-cap">Une onde arrive de la gauche sur un métal. Augmentez l'énergie de ses photons. En dessous de $\omega_p$, elle est renvoyée tout entière. Au-dessus, le métal devient transparent.</p>
</div>

La lumière visible va de 1,6 à 3,3&nbsp;eV, la plupart des métaux ont $\omega\_p$ entre 4 et 16&nbsp;eV. Voilà pourquoi la pièce de cuivre brille. Et l'on peut prédire que le sodium devient transparent dans l'ultraviolet&nbsp;: Robert Wood l'a constaté en 1933.

<div class="encadre anecdote">
<div class="encadre-titre">Marconi et l'autre mer</div>

Le 12 décembre 1901, à Terre-Neuve, Guglielmo Marconi affirme avoir entendu trois clics émis depuis la Cornouaille, de l'autre côté de l'océan. C'est impossible&nbsp;: les ondes vont en ligne droite, et la Terre est ronde. L'année suivante, Arthur Kennelly et Oliver Heaviside devinent qu'il y a dans le ciel une couche conductrice. L'air raréfié, là-haut, est ionisé par le Soleil. C'est un gaz d'électrons, avec sa pulsation $\omega\_p$. Comme il est cent millions de milliards de fois moins dense qu'un métal, il réfléchit les ondes radio au lieu de la lumière. Même formule, autre miroir.

</div>

<div class="encadre">
<div class="encadre-titre">Et l'or&nbsp;?</div>

Tous les métaux devraient être blancs comme l'argent. Le cuivre et l'or sont colorés parce qu'ils ont aussi des électrons plus profonds, que la lumière bleue suffit à réveiller&nbsp;: elle est absorbée, il manque du bleu dans le reflet. Pour l'or, c'est une affaire de **relativité**&nbsp;: près d'un noyau portant 79 charges, les électrons vont à plus de la moitié de la vitesse de la lumière, et leurs niveaux se décalent. Sans Einstein, l'or ressemblerait à l'argent.

</div>

### La masse, sauvée

Revenons à notre électron. Remplaçons, dans l'huître, l'interaction nue par l'interaction écrantée&nbsp;:

<div class="schema">
<div class="tqc-fig" style="max-width:440px"><img src="/tqc18oysterrpa.png" alt="L&#x27;huître corrigée par les bulles"></div>
<p class="schema-cap">L'huître, avec un électron dont les voisins ont le droit de bouger.</p>
</div>

La force n'a plus une portée infinie, la pente n'est plus verticale, et la masse effective est voisine de $m$. Le résultat du calcul, pour un métal dense, est

<p>$$\frac m{m^*} = 1-0{,}083\,r_s\,(\ln r_s+0{,}203)$$</p>

La quasiparticule de la [partie&nbsp;12](../tqc11/) est donc un électron entouré de son écran. Ce qui se déplace dans un fil de cuivre, ce ne sont pas des charges nues, mais de petits objets presque neutres, qui n'ont presque plus rien à se dire.

### La carte complète

Que peut-on exciter dans un métal&nbsp;? Des paires électron–trou, et des plasmons.

<div class="schema">
<div class="tqc-fig" style="max-width:400px"><img src="/tqc18spectre.png" alt="Spectre des excitations d&#x27;un métal : continuum de paires et branche des plasmons"></div>
<p class="schema-cap">En abscisse, l'impulsion&nbsp;; en ordonnée, l'énergie.</p>
</div>

La zone verte est large, pour une raison de géométrie. Avec une énergie minuscule, on peut prendre un électron juste sous la surface et le mettre juste au-dessus, **n'importe où** sur la sphère. L'impulsion fournie va donc de 0 (sur place) à $2p\_F$ (de l'autre côté).

<div class="schema">
<div class="tqc-fig" style="max-width:360px"><img src="/2pf.png" alt="Deux façons de sortir un électron de la sphère de Fermi"></div>
<p class="schema-cap">Du même côté, ou en traversant toute la sphère.</p>
</div>

Le plasmon vit au-dessus, seul, protégé&nbsp;: il a trop d'énergie pour une aussi petite impulsion, aucune paire ne lui correspond, il ne peut pas se défaire. Quand sa courbe rencontre la zone verte, il se dissout dans la mer.

## Deux prolongements

<details class="encadre calcul">
<summary class="encadre-titre">L'échange rend-il les métaux magnétiques&nbsp;?</summary>

Si tous les électrons ont le même spin, ils gagnent en échange, mais doivent monter plus haut en énergie cinétique, car il y a deux fois moins de places. La mer de Fermi devient $2^{1/3}$ fois plus large&nbsp;: l'énergie cinétique est multipliée par $2^{2/3}$, l'échange par $2^{1/3}$. Aligner les spins est avantageux si

<p>$$\frac{2{,}21}{r_s^2}\left(2^{2/3}-1\right)&lt;\frac{0{,}916}{r_s}\left(2^{1/3}-1\right)\quad\text{soit}\quad r_s&gt;5{,}45$$</p>

À faible densité, l'échange gagne, et le métal devient un aimant. (Hartree–Fock exagère&nbsp;: des calculs plus précis repoussent ce seuil bien plus loin. Mais le mécanisme est le bon, et c'est celui du fer.)

</details>

<details class="encadre calcul">
<summary class="encadre-titre">Un fil très fin&nbsp;: le retour de Dirac</summary>

Dans un fil si mince que les électrons n'ont qu'une direction, la surface de Fermi se réduit à deux points, $+p\_F$ et $-p\_F$. Près de chacun, l'énergie est une droite, $E=\pm v\_F\\,\delta p$. Il y a donc deux sortes d'électrons, ceux qui vont à droite et ceux qui vont à gauche&nbsp;:

<p>$$\left(\frac\partial{\partial t}\pm v_F\frac\partial{\partial x}\right)\psi_\pm = 0$$</p>

C'est l'équation de **Dirac** sans masse de la [partie&nbsp;14](../tqc13/), en une dimension, avec $v\_F$ à la place de la vitesse de la lumière. La même chose se produit, en deux dimensions, dans le graphène. Un trait de crayon sur une feuille contient des particules relativistes sans masse, trois cents fois plus lentes que la lumière.

</details>

## À retenir

1. Le vide d'un métal est une mer pleine. Ses antiparticules sont des trous.
2. L'interaction laisse la mer inchangée de deux façons&nbsp;: personne ne bouge (Hartree), ou deux électrons échangent leurs rôles (Fock, avec un signe moins).
3. L'échange, c'est le trou que chaque électron transporte autour de lui. C'est lui qui tient les métaux.
4. Hartree–Fock, où la foule est figée, donne une bonne énergie et une masse nulle, absurde.
5. En laissant la mer répondre, on obtient une série géométrique, donc une permittivité.
6. $\tilde\epsilon$ infini&nbsp;: l'écran. $\tilde\epsilon$ cassé en $2p\_F$&nbsp;: les rides. $\tilde\epsilon$ nul&nbsp;: le plasmon. $\tilde\epsilon$ négatif&nbsp;: le miroir.

<div class="encadre pieges">
<div class="encadre-titre">Pièges</div>

- Un trou a une énergie comptée à l'envers. Ce n'est pas un positron.
- Le trou d'échange existe même sans aucune répulsion. Il vient de la statistique, pas de la force.
- Le facteur $-1$ des boucles ne concerne que les boucles fermées&nbsp;: le têtard en a une, l'huître ouverte n'en a pas.
- Les limites $\omega\to0$ et $\boldsymbol{q}\to0$ ne commutent pas.
- La pente verticale de $F$ n'est pas une erreur de calcul. C'est la netteté de la surface de Fermi. L'écran la rend inoffensive pour la masse, mais elle réapparaît dans les rides de Friedel.
- Le «&nbsp;rayon&nbsp;» $r\_s$ est grand quand le métal est **peu** dense.

</div>

**Et maintenant&nbsp;?** Regardez encore la pièce de cuivre. Il a fallu, pour comprendre son reflet, des oscillateurs, un vide habité, des fermions, des diagrammes et une somme infinie. Refroidissons-la, ou plutôt prenons du plomb, car le cuivre s'y refuse. À 7&nbsp;kelvins, la mer d'électrons s'organise d'un seul coup, les aimants se mettent à flotter, et la lumière devient lourde. C'est la [partie&nbsp;19](../supraconducteurs/).

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../tqc16/">‹ Partie 17</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../supraconducteurs/">Partie 19 ›</a>
</nav>

<script src="/js/legendes.js"></script>
<script src="/js/dynsys.js"></script>
<script src="/js/tqc/commun.js"></script>
<script src="/js/tqc/tqc18.js"></script>
