+++
title = "TQC-12 : renormalisation"
date = 2026-07-28T14:00:00+01:00
weight = 13
hidden = true
csscommun = ["maths.css", "dyn.css", "tqc.css"]
+++

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../superfluides/">‹ Partie 11</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../tqc12/">Partie 13 ›</a>
</nav>

# L'art de changer d'échelle

<p class="tqc-source">Partie 12 des notes de lecture de <i>Quantum Field Theory for the Gifted Amateur</i>, de Thomas Lancaster et Stephen Blundell.</p>

Enfoncez une balle de ping-pong dans une piscine et lâchez-la. Elle ne contient que de l'air, sa masse est ridicule&nbsp;: 2,7&nbsp;grammes. La poussée d'Archimède devrait la projeter vers le haut à plus de onze fois l'accélération de la pesanteur. Elle n'en fait rien. Elle monte vite, mais raisonnablement, comme si elle était sept fois plus lourde.

C'est qu'elle ne peut pas avancer sans déplacer l'eau devant elle. L'objet qui accélère n'est pas «&nbsp;la balle&nbsp;», c'est «&nbsp;la balle et l'eau qu'elle entraîne&nbsp;». Un poisson physicien, qui n'aurait jamais vu de balle hors de l'eau, mesurerait la masse de l'ensemble et l'appellerait **la** masse de la balle.

Nous sommes ce poisson. Personne n'a jamais sorti un électron du vide quantique.

De cette remarque découle toute la partie. Elle résout un problème qui a failli tuer la théorie quantique des champs (toutes les boucles donnent des résultats **infinis**), et elle débouche sur une idée plus vaste que la physique des particules&nbsp;: les «&nbsp;constantes&nbsp;» de la nature dépendent de la distance à laquelle on regarde.

Le chemin&nbsp;:

1. les interactions **habillent** les particules&nbsp;;
2. d'où viennent les infinis, et pourquoi ils ne sont pas graves&nbsp;;
3. comment un habit se calcule&nbsp;: les diagrammes qu'on ne peut pas couper&nbsp;;
4. regarder de plus loin&nbsp;: le **groupe de renormalisation**, et trois surprises.

## Quasiparticules et surface de Fermi

### L'habillage, une idée classique

La mécanique des fluides donne le résultat exact&nbsp;: une sphère qui accélère entraîne avec elle la moitié de la masse d'eau qu'elle déplace.

<p>$$m^* = m + \tfrac12\rho V$$</p>

Une balle de ping-pong déplace 33&nbsp;g d'eau. Sa masse effective est donc de $2{,}7+16{,}7\approx19$&nbsp;g.

<div class="encadre anecdote">
<div class="encadre-titre">Une bulle n'accélère pas à l'infini</div>

Poussez le raisonnement jusqu'à une bulle. Sa masse propre est à peu près nulle, et la poussée d'Archimède ne l'est pas. Le quotient des deux donne une accélération énorme. La vraie réponse est $\rho Vg/(\frac12\rho V)=2g$. Presque toute la masse d'une bulle est dans l'eau **autour** d'elle.

</div>

Autre exemple&nbsp;: plongez une charge positive dans un métal. Les électrons accourent, l'entourent, et de loin sa charge paraît plus petite. Son habit la masque.

<div class="bloc bloc-def">
<div class="bloc-titre">Quasiparticule</div>

Une particule et le nuage de perturbations qu'elle entraîne. Elle se comporte comme une particule libre, mais avec une autre masse et une autre charge&nbsp;:

<p>$$\text{quasiparticule} = \text{particule nue} + \text{interactions}$$</p>

Passer des paramètres nus aux paramètres habillés s'appelle la **renormalisation**.

</div>

Remarquez qu'il n'a pas été question d'infini. On doit renormaliser dès qu'il y a des interactions, même si toutes les intégrales convergent.

### Combien reste-t-il de la particule nue&nbsp;?

Notre théorie est faite d'opérateurs ${\hat{a}^\dagger}\_{\boldsymbol{p}}$ qui créent des particules **nues**. Appliquons-en un au vide habité $\vert \Omega\rangle$. Il ne sait rien des nuages. Il jette une particule toute nue dans le bain, et le bain réagit&nbsp;: parfois elle s'habille proprement, parfois cela éclabousse et l'on obtient trois particules.

<p>$${\hat{a}^\dagger}_{\boldsymbol{p}}\vert \Omega\rangle = \sqrt{Z}\,\vert \boldsymbol{p}\rangle_{\text{habillée}} + \text{éclaboussures}$$</p>

<div class="bloc bloc-def">
<div class="bloc-titre">Poids de quasiparticule</div>

$Z$ est la probabilité d'obtenir une seule particule habillée. Sans interaction, $Z=1$. Si $Z=0$, la notion de particule n'a plus de sens.

</div>

Cela se voit sur le propagateur. Il répond à la question «&nbsp;quelle est l'amplitude pour qu'une particule créée ici soit retrouvée là-bas&nbsp;?&nbsp;». Pour cela, il faut réussir la création (amplitude $\sqrt Z$) **et** la destruction (encore $\sqrt Z$). Entre les deux, l'objet voyage avec sa vraie masse.

<div class="bloc bloc-theo">
<div class="bloc-titre">Propagateur habillé</div>

<p>$$\tilde G(p) = \frac{{\mathrm{i}} Z}{p^2-m_P^2+{\mathrm{i}}\Gamma} + \text{éclaboussures}$$</p>

</div>

Tout se lit d'un coup d'œil. **La position du pôle est la masse physique, son poids est $Z$, sa largeur $\Gamma$ dit à quelle vitesse la particule meurt.** Ce résultat ne suppose pas que l'interaction soit faible.

<div class="schema">
<div class="tqc-fig" style="max-width:420px"><img src="/fonctionspectrale.png" alt="Distribution des masses : un pic fin et un continuum pour une particule stable, un pic élargi pour une quasiparticule"></div>
<p class="schema-cap">Ce que l'on trouve quand on agite le vide, classé par masse. Une particule stable donne un pic infiniment fin. Les éclaboussures commencent à $4m_P^2$, puisqu'il faut de quoi fabriquer au moins deux particules. Si la particule peut mourir, le pic s'élargit.</p>
</div>

<details class="encadre calcul">
<summary class="encadre-titre">Pourquoi cette forme est exacte</summary>

On insère entre les deux champs de $G=\langle \Omega\vert  T\hat{\phi}(x)\hat{\phi}^\dagger(y)\vert \Omega\rangle$ la somme de tous les états possibles du système réel. Chacun a une masse invariante $M$ bien définie, et l'invariance de Lorentz l'oblige à se propager comme une particule libre de cette masse. Le propagateur est donc une superposition de propagateurs libres&nbsp;:

<p>$$G(x,y) = \int_0^\infty\frac{{\mathrm{d}} M^2}{2\pi}\,\rho(M^2)\,\Delta(x,y;M^2)$$</p>

$\rho(M^2)$ s'appelle la **fonction spectrale**. L'état à une particule a une masse précise, et donne un pic. Les états à plusieurs particules ont des masses quelconques au-dessus du seuil, et donnent un fond continu, sans pôle.

Pour mériter le nom de particule, il faut vivre plus longtemps qu'on ne vibre&nbsp;: $E\gt \Gamma$. La durée de vie est $1/2\Gamma$, le facteur 2 venant du passage de l'amplitude à la probabilité.

</details>

### Un métal&nbsp;: dix puissance vingt-trois particules, et presque rien

Dans un métal, chaque électron en repousse $10^{23}$ autres. C'est effrayant. Et pourtant on calcule les propriétés du cuivre comme si les électrons s'ignoraient. Pourquoi&nbsp;?

Commençons sans interactions. Le principe de Pauli interdit de mettre deux électrons dans le même état&nbsp;: ils s'empilent, jusqu'à l'impulsion de Fermi $p\_F$. En dessous, tout est plein. Au-dessus, tout est vide. La surface de la **mer de Fermi** est parfaitement lisse.

Allumons les interactions. Des électrons sont projetés au-dessus de la surface, des trous s'ouvrent en dessous. La marche va-t-elle fondre&nbsp;? Non&nbsp;:

<div class="schema">
<div class="tqc-fig" style="max-width:400px"><img src="/distributionimpulsion.png" alt="Nombre d&#x27;occupation en fonction de l&#x27;impulsion : une marche parfaite pour le gaz, une marche rabotée mais toujours verticale avec interactions"></div>
<p class="schema-cap">La marche est rabotée, mais elle reste <b>verticale</b>.</p>
</div>

<div class="bloc bloc-theo">
<div class="bloc-titre">Le saut de la surface de Fermi</div>

La hauteur de la marche est exactement le poids de quasiparticule $Z$.

</div>

L'idée est simple. Juste sous $p\_F$, la quasiparticule est présente, et elle ressemble à un électron nu avec la probabilité $Z$. Juste au-dessus, elle est absente. Tout le reste, les éclaboussures, varie en douceur. En passant $p\_F$, on perd donc $Z$ d'un coup. Et cela se mesure&nbsp;: en faisant rebondir des rayons X sur les électrons, on trouve la marche, et sa hauteur.

<details class="encadre calcul">
<summary class="encadre-titre">Le propagateur d'un métal</summary>

Dans un métal, le «&nbsp;vide&nbsp;» $\vert \Omega\rangle$ est une mer pleine. On peut donc y faire deux choses&nbsp;: ajouter un électron au-dessus de $p\_F$, ou creuser un **trou** en dessous. Avec $E$ compté depuis la surface,

<p>$$\tilde G_0(\boldsymbol{p},\omega) = \frac{{\mathrm{i}}\,\theta(|\boldsymbol{p}|-p_F)}{\omega-E_{\boldsymbol{p}}+{\mathrm{i}}\epsilon} + \frac{{\mathrm{i}}\,\theta(p_F-|\boldsymbol{p}|)}{\omega-E_{\boldsymbol{p}}-{\mathrm{i}}\epsilon}$$</p>

Les signes opposés de ${\mathrm{i}}\epsilon$ disent que les deux histoires se lisent dans des sens opposés du temps&nbsp;: l'électron est ajouté puis retiré, le trou est retiré puis rebouché.

Le nombre d'électrons $n\_{\boldsymbol{p}}=\langle{\hat{a}^\dagger}\_{\boldsymbol{p}}{\hat{a}}\_{\boldsymbol{p}}\rangle$ est la limite de $-G(\boldsymbol{p},t)$ quand $t\to0$ par valeurs **négatives**&nbsp;: c'est ce qui place ${\hat{a}^\dagger}$ à gauche de ${\hat{a}}$. (Par valeurs positives, on compterait les places libres, $1-n\_{\boldsymbol{p}}$. Le signe moins vient de l'échange de deux fermions.) Avec le propagateur habillé, on obtient

<p>$$n_{\boldsymbol{p}} = Z\,\theta(p_F-|\boldsymbol{p}|) + \text{fond continu}$$</p>

</details>

### Le liquide de Fermi de Landau

Lev Landau a compris pourquoi les électrons d'un métal semblent s'ignorer. Il imagine que l'on tourne très lentement le bouton des interactions. Chaque niveau d'énergie se déforme. Mais **deux niveaux ne se croisent jamais**&nbsp;: ils se repoussent dès qu'ils sont couplés.

<div class="schema">
<div class="tqc-fig" style="max-width:360px"><img src="/repulsionniveaux.png" alt="Niveaux d&#x27;énergie qui se déforment sans se croiser quand on allume l&#x27;interaction"></div>
<p class="schema-cap">Chaque niveau garde son rang, donc son identité.</p>
</div>

<details class="encadre calcul">
<summary class="encadre-titre">La répulsion des niveaux</summary>

Deux niveaux de même énergie $E$, reliés par un petit couplage $\delta$&nbsp;:

<p>$$H = \begin{pmatrix}E&amp;\delta\\\delta&amp;E\end{pmatrix}\quad\text{a pour énergies}\quad E\pm\delta$$</p>

Au moment où ils allaient se toucher, ils s'écartent. La seule exception est $\delta=0$ exactement, ce qui demande une raison de symétrie. C'est ce qui arrive lors d'une transition de phase.

</details>

Tant qu'aucune transition n'a lieu, il y a donc une correspondance un pour un entre les états du gaz sans interactions et ceux du vrai métal. À chaque électron, une quasiparticule, de même charge et d'autre masse.

Encore faut-il qu'elle vive assez longtemps. Un électron d'énergie $E$ au-dessus de la surface peut en heurter un autre. Mais les deux doivent finir dans des places **libres**, donc au-dessus de la surface. Le partenaire doit alors être pris dans une mince tranche d'épaisseur $E$ juste sous la surface&nbsp;: premier facteur $E$. Et l'énergie à se partager est elle aussi au plus $E$&nbsp;: second facteur $E$.

<div class="bloc bloc-theo">
<div class="bloc-titre">Durée de vie près de la surface</div>

<p>$$\Gamma\propto E^2$$</p>

</div>

Un carré est bien plus petit que $E$ quand $E$ est petit. **Près de la surface, les électrons ne se heurtent presque plus, non parce que l'interaction est faible, mais parce qu'ils n'ont nulle part où aller.** C'est l'argument d'un métro bondé&nbsp;: personne ne peut se bousculer s'il n'y a pas de place où tomber.

<div class="encadre anecdote">
<div class="encadre-titre">Des électrons mille fois trop lourds</div>

En 1975, on mesure la masse des électrons de conduction d'un alliage de cérium et d'aluminium refroidi près du zéro absolu. On trouve plus de cent fois la masse habituelle, et dans d'autres composés, jusqu'à mille fois&nbsp;: presque la masse d'un proton. Ce sont bien des électrons, avec la bonne charge. Mais ils portent un très gros manteau.

</div>

<details class="encadre calcul">
<summary class="encadre-titre">Pour aller plus loin&nbsp;: les paramètres de Landau</summary>

Landau développe l'énergie en fonction des petits écarts d'occupation $\delta n\_{\boldsymbol{p}}$&nbsp;:

<p>$$E = E_g+\sum_{\boldsymbol{p}}(E_{\boldsymbol{p}}-\mu)\,\delta n_{\boldsymbol{p}}+\frac12\sum_{\boldsymbol{p}\boldsymbol{p}'}f_{\boldsymbol{p}\boldsymbol{p}'}\,\delta n_{\boldsymbol{p}}\,\delta n_{\boldsymbol{p}'}+\dots$$</p>

Toute la complexité du métal tient dans la fonction $f$, qui se résume elle-même à quelques nombres. L'un d'eux donne la masse effective, $m^\*=m(1+F\_1^s)$, un autre la réponse magnétique, en $1/(1+F\_0^a)$.

Attention, ce ne sont pas tout à fait les quasiparticules du début&nbsp;: ici, le fondamental en est **rempli**. Les deux notions se rejoignent pour les quelques excitations proches de la surface.

</details>

## Le problème (divergences) et sa solution (contretermes)

### Le problème

Il est temps d'ouvrir le tiroir. Reprenons la théorie $\phi^4$ et la rencontre de deux particules. Au deuxième ordre, il y a quatre diagrammes.

<div class="schema">
<div class="tqc-fig" style="max-width:460px"><img src="/quatrepattes.png" alt="Le vertex ponctuel et les trois diagrammes à une boucle"></div>
<p class="schema-cap">Le contact direct, et trois façons d'échanger une paire. On note $s$, $t$, $u$ les carrés d'impulsion transférée dans chaque cas.</p>
</div>

Dans la boucle, l'impulsion $q$ est libre&nbsp;: il faut sommer sur toutes ses valeurs. À grande impulsion, la somme contient quatre puissances de $q$ en haut (le volume ${\mathrm{d}}^4q$) et quatre en bas (deux propagateurs)&nbsp;:

<p>$$\int\frac{{\mathrm{d}}^4q}{q^4}\sim\int\frac{{\mathrm{d}} q}{q}$$</p>

**Chaque octave d'impulsion apporte la même contribution, et il y a une infinité d'octaves.** Le total est infini.

Arrêtons la somme à une grande impulsion $\Lambda$, le **cutoff**. Ce n'est pas absurde&nbsp;: cela revient à avouer que nous ignorons tout des distances plus petites que $1/\Lambda$. On trouve, avec une constante $a=1/32\pi^2$,

<p>$${\mathcal{M}} = -\lambda+a\lambda^2\left(\ln\frac{\Lambda^2}{s}+\ln\frac{\Lambda^2}{t}+\ln\frac{\Lambda^2}{u}\right)$$</p>

Le résultat dépend de $\Lambda$, que personne ne connaît. Et si $\Lambda\to\infty$, il explose. Que faire&nbsp;?

### Deux mesures valent mieux qu'une

Posons la question naïve&nbsp;: qu'est-ce que $\lambda$&nbsp;? Le nombre écrit dans le lagrangien. L'a-t-on mesuré&nbsp;? **Jamais.** Ce que l'on mesure, c'est le taux de collisions, donc ${\mathcal{M}}$, avec ses boucles et leurs infinis. Il n'y a pas d'expérience «&nbsp;sans les boucles&nbsp;».

Alors mesurons. Faisons une expérience, à une énergie choisie une fois pour toutes, repérée par $s\_0$, $t\_0$, $u\_0$. Appelons $-\lambda\_P$ le résultat&nbsp;: le couplage **physique**.

<p>$$-\lambda_P = -\lambda+a\lambda^2\left(\ln\frac{\Lambda^2}{s_0}+\ln\frac{\Lambda^2}{t_0}+\ln\frac{\Lambda^2}{u_0}\right)$$</p>

Et maintenant, prédisons une **autre** expérience, à une autre énergie. Soustrayons les deux lignes&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">Prédiction finie</div>

<p>$${\mathcal{M}} = -\lambda_P-a\lambda_P^2\left(\ln\frac s{s_0}+\ln\frac t{t_0}+\ln\frac u{u_0}\right)$$</p>

</div>

$\Lambda$ a disparu. Tranquillement, par une soustraction. (On a remplacé $\lambda^2$ par $\lambda\_P^2$ dans la correction, ce qui ne change rien à cet ordre.)

Pourquoi cela marche-t-il&nbsp;? Parce que le terme infini est **le même dans toutes les expériences**. Une ignorance qui affecte tout le monde de la même façon s'élimine en comparant. C'est ainsi que l'on mesure l'altitude d'un col sans connaître la distance au centre de la Terre.

<div class="encadre">
<div class="encadre-titre">Le bon énoncé</div>

La théorie ne sait pas prédire le résultat de la première mesure. Elle sait prédire **toutes les autres** à partir d'elle. Demander «&nbsp;combien vaut le couplage nu&nbsp;?&nbsp;» était une question sans expérience derrière elle. On a posé une question absurde, on a obtenu une réponse infinie.

</div>

### Un précédent sans aucune mécanique quantique

Croyez-vous que ce tour soit propre aux particules&nbsp;? Prenons un simple oscillateur, avec un ressort un peu trop raide&nbsp;:

<p>$$\ddot x+\omega_0^2x+\varepsilon x^3 = 0$$</p>

$\varepsilon$ est petit. Cherchons la solution comme une correction à $x\_0=\cos\omega\_0t$. Le terme $x\_0^3$ contient un morceau en $\cos\omega\_0t$, qui pousse l'oscillateur **exactement à sa résonance**. La correction grandit donc sans fin, comme $t\sin\omega\_0t$. Or le vrai mouvement est parfaitement sage et périodique&nbsp;!

L'erreur n'est pas dans $\varepsilon$. Elle est dans $\omega\_0$. Le ressort plus raide change la fréquence&nbsp;: la vraie est $\omega\approx\omega\_0+\frac{3\varepsilon}{8\omega\_0}$. En s'obstinant à décrire une horloge avec la fréquence d'une autre, on accumule un retard sans fin. Le remède consiste à tout écrire avec la fréquence **mesurée**.

<div class="dyn-fig">
<div class="fig-titre">Un infini fabriqué à la main</div>
<div class="tq-seculaire"></div>
<p class="dyn-cap">En gris, le vrai mouvement. En rose, la correction calculée avec la fréquence nue $\omega_0$&nbsp;: elle explose. En bleu, la même correction, au même ordre, calculée avec la fréquence physique $\omega$. Rien d'autre n'a changé.</p>
</div>

### Les contretermes

Il est commode d'organiser ce changement de paramètres une fois pour toutes. Notons avec un indice 0 ce qui est nu, et passons aux grandeurs mesurées. Trois choses changent&nbsp;: l'échelle du champ (puisque le champ nu ne crée une vraie particule qu'avec l'amplitude $\sqrt Z$, on pose $\phi\_0=\sqrt Z\\,\phi$), la masse et le couplage. On écrit chaque coefficient du lagrangien comme sa valeur physique plus un écart&nbsp;:

<p>$$Z = 1+\delta Z\qquad Zm_0^2 = m_P^2+\delta m^2\qquad Z^2\lambda_0 = \lambda_P+\delta\lambda$$</p>

<div class="bloc bloc-theo">
<div class="bloc-titre">Lagrangien renormalisé</div>

<p>$$\begin{aligned}{\mathcal{L}} =\;&amp;\tfrac12(\partial\phi)^2-\tfrac12m_P^2\phi^2-\tfrac{\lambda_P}{4!}\phi^4\\&amp;+\tfrac12\delta Z(\partial\phi)^2-\tfrac12\delta m^2\phi^2-\tfrac{\delta\lambda}{4!}\phi^4\end{aligned}$$</p>

La seconde ligne contient les **contretermes**.

</div>

**Rien n'a été ajouté.** Les deux lignes ensemble sont le lagrangien de départ, à la virgule près. On a seulement rangé d'un côté ce que l'on mesure, de l'autre ce que l'on ignore. Les contretermes donnent de nouveaux vertex, dont on ajuste la valeur, ordre par ordre, pour que la masse mesurée soit $m\_P$ et le couplage mesuré $\lambda\_P$.

<div class="schema">
<div class="tqc-fig" style="max-width:200px"><img src="/diagcontreterme.png" alt="Vertex de contreterme, un croisement entouré d&#x27;un cercle"></div>
<p class="schema-cap">Le contreterme du couplage. Il vaut ${\mathrm{i}} C^{(2)}=-6{\mathrm{i}} a\lambda^2\ln\Lambda$, juste ce qu'il faut pour effacer le $\ln\Lambda$ des trois boucles.</p>
</div>

### Trois suffisent-ils&nbsp;?

Et si l'ordre suivant réclamait un quatrième contreterme, puis un cinquième, sans fin&nbsp;? Il faudrait alors une infinité de mesures avant de prédire quoi que ce soit. Comptons.

Regardons d'abord un exemple, avec deux boucles&nbsp;:

<div class="schema">
<div class="tqc-fig" style="max-width:220px"><img src="/diagsaturne.png" alt="Diagramme en forme de Saturne : trois propagateurs entre deux vertex"></div>
</div>

Il y a huit puissances d'impulsion en haut, six en bas&nbsp;: il explose comme $\Lambda^2$. Développons-le en puissances de l'impulsion extérieure $p$&nbsp;:

<p>$$I(p) = \alpha+\beta p^2+\gamma p^4+\dots$$</p>

Chaque dérivée par rapport à $p$ ajoute une puissance de $q$ au **dénominateur**. Donc $\alpha$ diverge comme $\Lambda^2$, $\beta$ comme $\ln\Lambda$ seulement, et $\gamma$, comme tous les suivants, est fini. **L'infini ne contamine que les premiers coefficients.** Or $\alpha$ se comporte comme un terme de masse, et $\beta p^2$ comme un terme $(\partial\phi)^2$. Ils sont déjà dans la liste&nbsp;!

Pour un diagramme quelconque, le degré de divergence est $D=4L-2I$, avec $L$ boucles et $I$ lignes internes. Un peu de géométrie élimine tout ce qui est intérieur&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">Comptage des divergences</div>

Pour $\phi^4$ dans l'espace-temps à quatre dimensions, un diagramme à $B$ pattes externes a

<p>$$D = 4-B$$</p>

</div>

<details class="encadre calcul">
<summary class="encadre-titre">La preuve, en comptant des bouts de ligne</summary>

Il y a $V$ vertex. Chaque vertex émet quatre bouts de ligne, chaque patte externe en utilise un, chaque ligne interne deux&nbsp;: $4V=B+2I$.

Il y a $I$ impulsions internes. Chaque vertex impose une condition de conservation, sauf qu'une de ces conditions ne concerne que l'extérieur&nbsp;: $L=I-(V-1)$.

On remplace dans $D=4L-2I$&nbsp;: $D=2I-4V+4=(4V-B)-4V+4=4-B$.

</details>

Ni le nombre de boucles ni le nombre de vertex n'apparaît. Un diagramme à mille boucles n'est pas pire qu'un autre. Seuls divergent ceux qui ont deux pattes (masse et champ) ou quatre (couplage)&nbsp;: trois contretermes, à tous les ordres, pour toujours. **Trois mesures, et tout le reste est prédit.** On dit que la théorie est **renormalisable**.

### Quand cela échoue

Tout dépend de la dimension du couplage. Sans dimension, comme $\lambda$&nbsp;: renormalisable. Mais prenons la théorie de Fermi de la radioactivité, dont le couplage $G$ est l'inverse d'une masse au carré. Chaque puissance de $G$ doit être compensée par deux puissances d'impulsion&nbsp;:

<p>$${\mathcal{M}}\sim G+G^2\Lambda^2+G^3\Lambda^4+\dots$$</p>

Chaque ordre est pire que le précédent.

Longtemps, on a jeté de telles théories. Aujourd'hui, on y lit un message. Les corrections sont minuscules tant que l'énergie est bien inférieure à $G^{-1/2}$. La théorie est donc excellente, et elle annonce elle-même l'énergie où elle cessera de l'être. Pour la constante de Fermi, $G^{-1/2}\approx290$&nbsp;GeV. C'est bien vers là que l'on a découvert les particules qui manquaient, le W, le Z et le Higgs.

<div class="encadre">
<div class="encadre-titre">Des théories effectives</div>

Et si toutes nos théories étaient ainsi&nbsp;? Une théorie plus profonde produirait, à basse énergie, tous les termes imaginables. Mais ceux dont le couplage a une dimension négative seraient écrasés par les puissances de l'énergie. Il ne resterait à nos yeux que les termes renormalisables. La nature n'a pas choisi des théories renormalisables par élégance&nbsp;: ce sont les seules que l'on **voit** de loin.

</div>

<div class="encadre anecdote">
<div class="encadre-titre">Dirac contre tous</div>

Paul Dirac n'a jamais accepté la renormalisation. Négliger une quantité parce qu'elle est petite, disait-il, c'est de la mathématique raisonnable. La négliger parce qu'elle est infinie et qu'on n'en veut pas, non. Feynman, qui reçut le prix Nobel pour l'avoir mise au point, n'était guère plus tendre et parlait de tour de passe-passe. L'explication qui suit, celle de Wilson, a réconcilié presque tout le monde.

</div>

## La renormalisation en action&nbsp;: self-énergie et vertex

### Les diagrammes qu'on ne peut pas couper

Il faut maintenant calculer l'habit. Une particule traverse le bain, avec tout ce qui peut lui arriver en chemin&nbsp;: une infinité de diagrammes à deux pattes. Comment s'y retrouver&nbsp;? Avec des ciseaux.

<div class="bloc bloc-def">
<div class="bloc-titre">Diagramme 1PI</div>

Un diagramme est **une-particule-irréductible** (1PI) si aucun coup de ciseaux sur une seule ligne interne ne le sépare en deux.

</div>

<div class="schema">
<div class="tqc-fig" style="max-width:440px"><img src="/diag1pi.png" alt="Quatre diagrammes d&#x27;un seul tenant"></div>
<p class="schema-cap">Irréductibles&nbsp;: on ne peut pas les séparer d'un seul coup de ciseaux.</p>
</div>

<div class="schema">
<div class="tqc-fig" style="max-width:440px"><img src="/diagnon1pi.png" alt="Quatre diagrammes séparables"></div>
<p class="schema-cap">Réductibles&nbsp;: cherchez où couper.</p>
</div>

Les 1PI sont les perles. Un diagramme quelconque est un collier. Appelons $-{\mathrm{i}}\tilde\Sigma$ la somme de toutes les perles, sans leurs pattes&nbsp;: c'est la **self-énergie**.

<div class="schema">
<div class="tqc-fig" style="max-width:380px"><img src="/1piself.png" alt="La self-énergie, somme de tous les diagrammes 1PI"></div>
<p class="schema-cap">Les moignons roses rappellent où la perle s'attache. Ils ne comptent pas dans le calcul.</p>
</div>

La particule peut rencontrer zéro perle, ou une, ou deux... Et tout collier se découpe d'une seule façon. La somme est donc une série géométrique, celle que nous avons déjà rencontrée dans la [partie&nbsp;6](../tqc6/)&nbsp;:

<div class="schema">
<div class="tqc-fig" style="max-width:330px"><img src="/demdyson1pi.png" alt="Somme de zéro, un, deux blocs 1PI, écrite comme une fraction"></div>
</div>

<div class="bloc bloc-theo">
<div class="bloc-titre">Propagateur complet</div>

<p>$$\tilde G(p) = \frac{{\mathrm{i}}}{p^2-m^2-\tilde\Sigma(p)+{\mathrm{i}}\epsilon}$$</p>

</div>

La self-énergie s'est glissée au dénominateur, à côté de la masse. Comparons avec la forme exacte du début, et tout s'identifie. La **valeur** de $\tilde\Sigma$ déplace le pôle, donc la masse. Sa **pente** change le poids $Z$. Sa partie imaginaire donne la durée de vie.

<p>$$m_P^2 = m^2+\mathrm{Re}\,\tilde\Sigma(m_P^2)\qquad\qquad Z = \frac1{1-\dfrac{{\mathrm{d}}\tilde\Sigma}{{\mathrm{d}} p^2}}$$</p>

<details class="encadre calcul">
<summary class="encadre-titre">D'où vient Z</summary>

Près du pôle, $\tilde\Sigma(p^2)\simeq\tilde\Sigma(m\_P^2)+(p^2-m\_P^2)\\,\tilde\Sigma\'$. Le dénominateur devient

<p>$$p^2-\underbrace{\big(m^2+\tilde\Sigma(m_P^2)\big)}_{m_P^2}-(p^2-m_P^2)\,\tilde\Sigma' = (p^2-m_P^2)(1-\tilde\Sigma')$$</p>

d'où $\tilde G\simeq{\mathrm{i}} Z/(p^2-m\_P^2)$ avec $Z=1/(1-\tilde\Sigma\')$.

Si l'on travaille avec des contretermes, la masse est déjà la bonne dès le départ, et la condition devient $\mathrm{Re}\\,\tilde\Sigma(m\_P^2)=0$&nbsp;: la self-énergie n'a plus le droit de déplacer le pôle.

</details>

Savourez ce qui vient de se passer. Chaque diagramme, pris seul, a son pôle en $p^2=m^2$, la mauvaise masse. Mille diagrammes aussi. Aucune somme finie ne peut le déplacer d'un cheveu. Et pourtant, la somme **de tous** le déplace.

<div class="dyn-fig">
<div class="fig-titre">Déplacer un pôle</div>
<div class="tq-pole"></div>
<p class="dyn-cap">En rose, la somme des $N$ premiers colliers. En bleu, la somme complète. Augmentez $N$&nbsp;: loin du pôle, l'accord devient parfait. Mais la courbe rose reste obstinément accrochée à l'ancienne masse.</p>
</div>

### Le couplage habillé

Même traitement pour l'interaction. On prend tous les diagrammes à quatre pattes, et l'on retire l'habit des pattes, déjà compté dans $\tilde\Sigma$.

<div class="schema">
<div class="tqc-fig" style="max-width:440px"><img src="/vertexampute.png" alt="On ampute les quatre propagateurs habillés pour garder le cœur de l&#x27;interaction"></div>
<p class="schema-cap">On garde le cœur, la <b>fonction de vertex</b> $-{\mathrm{i}}\tilde\Gamma$.</p>
</div>

<div class="schema">
<div class="tqc-fig" style="max-width:460px"><img src="/vertexcontributions.png" alt="Les premières contributions à la fonction de vertex : contact et trois canaux"></div>
</div>

C'est un couplage effectif, celui que ressentent les particules réelles. Mais il y a une différence avec la masse. La masse a une définition sans ambiguïté&nbsp;: l'endroit du pôle. Le couplage, lui, est une **fonction** de l'énergie de la collision, sans aucun point remarquable. Pour en tirer un nombre, il faut décider où on le lit. C'est notre $(s\_0,t\_0,u\_0)$, le **point de renormalisation**.

<div class="schema">
<div class="tqc-fig" style="max-width:420px"><img src="/courberen.png" alt="Couplage mesuré en fonction de l&#x27;échelle, avec deux points de lecture"></div>
<p class="schema-cap">Deux physiciens, deux points de lecture, deux valeurs du couplage. Et une seule physique&nbsp;: la courbe.</p>
</div>

Arrêtons-nous là-dessus. Le couplage physique n'est pas un nombre. **Il dépend de l'énergie à laquelle on regarde.** Ce qui semblait un détail de méthode est la découverte principale de la partie.

## Le groupe de renormalisation

### La constante qui varie

Deux physiciens choisissent des échelles $\mu$ et $\mu\'$, et trouvent des couplages différents. Mais la même collision doit donner la même amplitude. En égalant leurs deux formules,

<p>$$\lambda_P(\mu') = \lambda_P(\mu)+6a\,\lambda_P^2\,\ln\frac{\mu'}\mu$$</p>

Pour deux échelles très voisines, c'est une équation différentielle&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">Équation de flot</div>

<p>$$\mu\,\frac{{\mathrm{d}}\lambda}{{\mathrm{d}}\mu} = \beta(\lambda)\qquad\text{ici}\quad\beta(\lambda) = \frac{3\lambda^2}{16\pi^2}$$</p>

(équation de Gell-Mann et Low).

</div>

Pourquoi un logarithme&nbsp;? Parce que changer d'échelle, c'est **multiplier** l'énergie, pas lui ajouter quelque chose. Passer de 1 à 10 GeV est le même geste que de passer de 10 à 100.

Et regardez ce que l'équation ne contient pas&nbsp;: $\mu$ seul. La vitesse du changement ne dépend que du couplage lui-même. Une théorie est donc comme un bouchon posé sur une rivière&nbsp;: **là où il est, il sait où il va**. La rivière s'appelle le **flot de renormalisation**.

Là où $\beta=0$, l'eau est immobile. Ce sont les **points fixes**&nbsp;: la théorie y est la même à toutes les échelles.

<div class="schema">
<div class="tqc-fig" style="max-width:440px"><img src="/gscale.png" alt="Quatre fonctions bêta et le sens du flot"></div>
<p class="schema-cap">Quatre rivières. En bas à gauche, un point fixe dont tout s'éloigne. En bas à droite, un point fixe vers lequel tout converge.</p>
</div>

<div class="dyn-fig">
<div class="fig-titre">Suivre la rivière</div>
<div class="tq-flot"></div>
<p class="dyn-cap">Le couplage dérive vers la droite quand $\beta&gt;0$, vers la gauche quand $\beta&lt;0$. Cliquez dans le cadre du haut pour y poser une nouvelle famille de couplages. En bas, leurs valeurs en fonction de l'échelle. Remarquez comme un point fixe attractif fait oublier d'où l'on vient.</p>
</div>

### La méthode de Wilson

Reste à comprendre **pourquoi** les couplages dépendent de l'échelle. Kenneth Wilson en donne la raison la plus simple du monde&nbsp;: regarder de plus loin, c'est faire la moyenne des détails.

Il ne cherche plus à cacher $\Lambda$. Il l'assume&nbsp;: c'est la finesse à laquelle on a décidé de regarder. Puis il recule d'un pas. Son zoom arrière se fait en trois temps.

**1. Flouter.** On sépare le champ en modes lents et modes rapides, ceux dont l'impulsion est entre $\Lambda/b$ et $\Lambda$. On fait la somme sur toutes les configurations des modes rapides.

<div class="schema">
<div class="tqc-fig" style="max-width:260px"><img src="/wilson1.png" alt="La bande des modes rapides, entre Lambda sur b et Lambda, est éliminée"></div>
</div>

**2. Réduire.** L'image floue est comparée à l'originale en la rapetissant d'un facteur $b$&nbsp;: les impulsions sont multipliées par $b$, et la coupure revient à $\Lambda$.

<div class="schema">
<div class="tqc-fig" style="max-width:300px"><img src="/wilson2.png" alt="La plage des modes lents est étirée pour retrouver la coupure Lambda"></div>
</div>

**3. Ajuster le contraste.** On multiplie le champ par un facteur, pour que son terme de gradient retrouve son $\frac12$.

Si le lagrangien obtenu a la même forme, avec d'autres coefficients, on a trouvé une règle $g\to g\'$. On recommence, encore et encore&nbsp;: c'est le flot.

<div class="encadre">
<div class="encadre-titre">Moyenner n'est pas jeter</div>

Le premier temps est le plus subtil. On ne se contente pas d'effacer les modes rapides. On **somme** sur eux, comme on calcule la probabilité d'un événement en sommant sur tout ce qu'on n'observe pas. Leur influence reste, cachée dans les nouveaux coefficients. De même, on n'a pas besoin de suivre les molécules de l'eau pour décrire une vague. Mais leur agitation est bien là, dans un coefficient appelé viscosité.

</div>

<div class="schema">
<div class="tqc-fig" style="max-width:460px"><img src="/signalrenorm.png" alt="Un signal, sa version lissée, et sa version lissée puis réduite"></div>
<p class="schema-cap">(a) Le champ d'origine. (b) Flouté. (c) Réduit. Il faut comparer (a) et (c), qui ont la même finesse. S'ils se ressemblent, le système est à un point fixe. Si (c) est plus lisse, il va vers l'ordre. S'il est plus haché, vers le désordre.</p>
</div>

Une remarque sur le nom. Ce n'est pas un groupe, parce qu'on ne peut pas revenir en arrière&nbsp;: d'une photo floue, on ne reconstruit pas la nette. Cette perte n'est pas un défaut. Si l'on oublie les détails, alors des systèmes très différents peuvent finir par se ressembler. Toute la [partie&nbsp;13](../tqc12/) est là.

<div class="encadre anecdote">
<div class="encadre-titre">Le professeur qui ne publiait rien</div>

Kenneth Wilson, à l'université Cornell, travaillait depuis des années sur des questions obscures et ne publiait presque rien, au point que ses collègues s'inquiétaient. En 1971, il fait paraître deux articles qui expliquent les transitions de phase. Il reçoit seul le prix Nobel, en 1982. Il passa ensuite une bonne partie de sa carrière à défendre le calcul par ordinateur et à réformer l'enseignement des sciences.

</div>

### Première surprise&nbsp;: la liberté asymptotique

En électrodynamique, $\beta\gt 0$. Une charge polarise le vide autour d'elle, et cet habit la masque. Plus on approche, plus on traverse le nuage, **plus la charge paraît grande**. C'est l'écrantage, celui du métal.

On croyait que c'était une loi générale. En 1973, David Gross, Frank Wilczek et David Politzer calculent la fonction $\beta$ de la force qui lie les quarks. Elle est **négative**. Plus on approche, plus la force faiblit. La raison, que nous verrons à la [partie&nbsp;20](../tqc17/), est que les gluons portent eux-mêmes la charge à laquelle ils sont sensibles&nbsp;: l'habit, au lieu de masquer, amplifie.

Les deux visages des quarks s'expliquent d'un coup. Frappés très fort, ils semblent presque libres. Mais si l'on essaie d'en écarter deux, la force ne lâche jamais prise, et l'on n'a jamais vu un quark seul.

### Deuxième surprise&nbsp;: la poussière arrête le courant

Prenez un cristal conducteur, et salissez-le. On s'attend à ce qu'il conduise de moins en moins bien. En 1958, Philip Anderson affirme qu'au-delà d'une certaine saleté, il ne conduit **plus du tout**&nbsp;: les ondes des électrons, diffusées de partout, interfèrent et se retrouvent piégées.

La question se prête au jeu des échelles. Soit $g$ la conductance d'un cube de côté $L$. Que devient-elle si l'on double $L$&nbsp;? Pour un bon métal, $g\propto L^{d-2}$&nbsp;: la conductance augmente avec la section $L^{d-1}$ et diminue avec la longueur $L$. Donc $\beta={\mathrm{d}}\ln g/{\mathrm{d}}\ln L\approx d-2$. Pour un isolant, $g\propto{\mathrm{e}}^{-L/\xi}$, et $\beta\approx\ln g$, très négatif. Entre les deux, on trace une courbe lisse&nbsp;:

<div class="schema">
<div class="tqc-fig" style="max-width:400px"><img src="/anderson.png" alt="Fonction bêta de la conductance en dimension 1, 2 et 3"></div>
</div>

En dimension 3, la courbe coupe l'axe&nbsp;: il y a un seuil, en deçà duquel tout devient isolant. En dimension 1 et 2, elle reste en dessous. **La moindre poussière finit par bloquer un fil ou une couche mince, s'ils sont assez grands.** Un énoncé profond, obtenu en reliant deux limites évidentes par un trait de crayon.

### Troisième surprise&nbsp;: des tourbillons qui se séparent

Terminons par nos vortex de la [partie&nbsp;10](../tqc10/). Sur un plan couvert de flèches, aucune aimantation n'est possible. Et pourtant, il y a une transition.

<div class="schema">
<div class="tqc-fig" style="max-width:360px"><img src="/vortexantivortex.png" alt="Un vortex et un antivortex"></div>
</div>

Si l'on note $J$ la raideur des flèches, un vortex isolé coûte l'énergie $\pi J\ln(L/a)$, où $a$ est la taille de son cœur. Mais il a $(L/a)^2$ places où se mettre, donc une entropie $2k\_B\ln(L/a)$. L'énergie libre est

<p>$$F = (\pi J-2k_BT)\,\ln\frac La$$</p>

**Le même logarithme des deux côtés**&nbsp;: la taille du système n'a aucune importance, seul compte le signe de la parenthèse. En dessous de $k\_BT=\pi J/2$, pas de vortex isolé. Au-dessus, ils prolifèrent.

Ce raisonnement ne tient pas compte des autres vortex, qui affaiblissent la raideur. Le groupe de renormalisation suit ensemble la température $K^{-1}=T/J$ et l'abondance $y$ des vortex&nbsp;:

<div class="schema">
<div class="tqc-fig" style="max-width:400px"><img src="/flowkt.png" alt="Diagramme de flot de Kosterlitz-Thouless"></div>
<p class="schema-cap">En bas à gauche, le flot s'arrête sur l'axe $y=0$&nbsp;: vus de loin, les vortex ont disparu. À droite, il s'échappe&nbsp;: les vortex sont partout.</p>
</div>

À froid, les vortex n'ont pas vraiment disparu. Ils vivent en couples $(+,-)$, et de loin leurs tourbillons s'annulent.

<div class="schema">
<div class="tqc-fig" style="max-width:440px"><img src="/dipolesvortex.png" alt="Paires de vortex et d&#x27;antivortex liées, et le champ de flèches autour de l&#x27;une d&#x27;elles"></div>
</div>

<div class="dyn-fig">
<div class="fig-titre">Chauffer un plan de flèches</div>
<div class="tq-xy"></div>
<p class="dyn-cap">Un vrai calcul statistique, sur un petit réseau. Points roses&nbsp;: vortex. Points verts&nbsp;: antivortex. À froid, quelques couples serrés naissent et meurent. Chauffez doucement au-delà de $k_BT\approx0{,}9\,J$&nbsp;: les couples se brisent. (L'argument simple donnait $1{,}57\,J$. L'affaiblissement de la raideur explique la différence.)</p>
</div>

<div class="encadre anecdote">
<div class="encadre-titre">Le découragement de Kosterlitz</div>

En 1971, Michael Kosterlitz est un jeune théoricien des particules, spécialiste d'alpinisme, sans poste stable. Un résultat qu'il s'apprêtait à publier vient d'être publié par d'autres. Dépité, il demande autour de lui s'il n'y a pas un problème différent à étudier. David Thouless lui parle de films d'hélium et de tourbillons. Quarante-cinq ans plus tard, quand le comité Nobel l'appelle, il est dans un parking souterrain, à Helsinki.

</div>

## À retenir

1. On ne mesure jamais une particule nue. La renormalisation est le passage aux grandeurs mesurées, infinis ou pas.
2. Le propagateur dit tout&nbsp;: pôle = masse, poids = $Z$, largeur = durée de vie.
3. Les infinis viennent des distances que nous ignorons. Ils sont les mêmes dans toutes les expériences, donc ils disparaissent quand on compare deux mesures.
4. Une théorie est renormalisable si un nombre fini de mesures suffit. Sinon, elle annonce l'énergie où elle doit être remplacée.
5. Seule la somme de tous les diagrammes déplace le pôle.
6. Les couplages dépendent de l'échelle. La fonction $\beta$ dit comment.
7. Regarder de loin, c'est moyenner les détails. On ne revient pas en arrière.

<div class="encadre pieges">
<div class="encadre-titre">Pièges</div>

- Les contretermes n'ajoutent rien au lagrangien. Ils sont un changement de variables.
- $Z$ est une probabilité, $\sqrt Z$ l'amplitude.
- $\tilde\Gamma$ (fonction de vertex) et $\Gamma$ (taux de mort) n'ont rien à voir.
- 1PI ne veut pas dire «&nbsp;connexe&nbsp;»&nbsp;: un collier est connexe, mais on peut le couper.
- $D\lt 0$ ne garantit pas la convergence si un sous-diagramme diverge. D'où le nom de degré «&nbsp;superficiel&nbsp;».
- Attention au sens du flot. En physique des particules, on monte en énergie. En matière condensée, on va vers les grandes distances. Les signes de $\beta$ s'inversent.
- La transition de Kosterlitz–Thouless ne brise aucune symétrie. Elle ne contredit pas la [partie&nbsp;9](../tqc9/).

</div>

**Et maintenant&nbsp;?** Nous avons une machine à regarder de loin. Il reste à la faire tourner sur un cas réel, jusqu'aux nombres. Dans la [partie&nbsp;13](../tqc12/), un barreau de fer, une bouteille de gaz et un mélange de liquides vont se révéler être le même objet.

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-prec" href="../superfluides/">‹ Partie 11</a>
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../tqc12/">Partie 13 ›</a>
</nav>

<script src="/js/legendes.js"></script>
<script src="/js/dynsys.js"></script>
<script src="/js/tqc/commun.js"></script>
<script src="/js/tqc/tqc11.js"></script>
