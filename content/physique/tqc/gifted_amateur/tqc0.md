+++
title = "TQC-0 : moindre action"
date = 2021-03-06T14:20:50+01:00
weight = 1
hidden = true
csscommun = ["maths.css", "dyn.css", "tqc.css"]
+++

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../tqc1/">Partie 1 ›</a>
</nav>

# Le principe de moindre action

<p class="tqc-source">Partie 0 des notes de lecture de <i>Quantum Field Theory for the Gifted Amateur</i>, de Thomas Lancaster et Stephen Blundell.</p>

Lancez une balle vers le haut et rattrapez-la une seconde plus tard. Que s'est-il passé entre les deux&nbsp;?

Newton répond pas à pas&nbsp;: connaissant la position et la vitesse à un instant, la force donne la vitesse à l'instant suivant, qui donne la position suivante, et ainsi de suite. C'est une réponse de comptable. Il en existe une autre, presque choquante&nbsp;: parmi **toutes** les histoires qui mènent de la main à la main en une seconde, la balle suit celle qui rend un certain nombre stationnaire. Ce nombre s'appelle l'**action**.

La théorie quantique des champs (TQC) parle la langue de l'action, et cette partie explique pourquoi. La raison tient en une phrase&nbsp;: suivre une particule instant par instant est précisément ce que la mécanique quantique interdit, alors que comparer des histoires complètes est précisément ce qu'elle fait.

Le chemin comporte trois étapes&nbsp;:

1. **découvrir** la règle sur la balle, avec deux moyennes et une dérivée de lycée&nbsp;;
2. **comprendre** d'où elle vient, en pinçant une trajectoire en un seul point&nbsp;;
3. **justifier** la règle&nbsp;: chaque histoire possible est une petite flèche qui tourne, et presque toutes les flèches s'annulent.

## Lagrangien et principe de moindre action

### L'expérience de la balle

La balle part de la main à $t=0$ et y revient à $t=\tau$. Faisons semblant d'ignorer la loi de la chute des corps. Tout ce que nous savons est que la balle monte à une certaine hauteur $h$, puis redescend.

Cherchons la formule la plus simple qui raconte cela. La hauteur $x$ au-dessus de la main doit s'annuler deux fois, à $t=0$ et à $t=\tau$&nbsp;: il suffit de multiplier la fraction du temps déjà écoulée, $t/\tau$, par la fraction qui reste, $(\tau-t)/\tau$. La somme de ces deux fractions vaut toujours 1, et leur produit est donc le plus grand quand elles sont égales, à mi-vol. Il vaut alors $\frac12\times\frac12=\frac14$. Pour que le sommet soit à la hauteur $h$, on multiplie par $4h$&nbsp;:

<p>$$x(t) = 4h\;\underbrace{\frac{t}{\tau}}_{\text{écoulé}}\;\underbrace{\frac{\tau-t}{\tau}}_{\text{restant}} = 4h\,\frac{t\,(\tau-t)}{\tau^2}$$</p>

C'est une parabole, et à chaque valeur de $h$ correspond une histoire possible.

Laquelle est la vraie&nbsp;? Deux envies s'opposent. Monter haut donne beaucoup d'énergie potentielle, mais oblige à aller vite pour être de retour à l'heure, donc coûte de l'énergie cinétique. Calculons les deux énergies, moyennées sur toute la durée du vol.

- La hauteur moyenne d'une parabole vaut les deux tiers de son sommet. L'énergie potentielle moyenne est donc $\bar V = \frac23\\,mgh$&nbsp;: elle croît **comme** $h$.
- La vitesse est $v = 4h(\tau-2t)/\tau^2$, et la moyenne de son carré vaut $\frac{16h^2}{3\tau^2}$. L'énergie cinétique moyenne est donc $\bar T = \frac{8mh^2}{3\tau^2}$&nbsp;: elle croît **comme** $h^2$.

Augmentons un peu $h$. Au début, monter est bon marché&nbsp;: $\bar V$ augmente plus vite que $\bar T$. Ensuite, c'est l'inverse. Il existe une seule hauteur où les deux énergies moyennes augmentent **exactement du même pas**&nbsp;:

<p>$$\frac{\mathrm d\bar T}{\mathrm dh} = \frac{\mathrm d\bar V}{\mathrm dh}
\quad\Longleftrightarrow\quad
\frac{16\,mh}{3\tau^2} = \frac{2\,mg}{3}$$</p>

c'est-à-dire

<p>$$h = \frac{g\tau^2}{8}$$</p>

Or c'est exactement la hauteur que donne la chute libre&nbsp;: la balle tombe de son sommet pendant $\tau/2$, donc de $\frac12 g\left(\frac{\tau}{2}\right)^2 = \frac{g\tau^2}{8}$. Nous n'avons utilisé aucune force, aucune accélération, seulement deux moyennes sur l'histoire entière. Pour $\tau = 1$&nbsp;s, on trouve 1,2&nbsp;m, ce que chacun peut vérifier avec une balle et un chronomètre.

La vraie trajectoire est donc celle pour laquelle $\bar T-\bar V$ ne varie pas quand on la modifie un peu. Reste à savoir si c'est un hasard dû aux paraboles, ou une loi.

<div class="dyn-fig">
<div class="fig-titre">Déformer une histoire</div>
<div class="tq-action"></div>
<p class="dyn-cap">Le temps court vers la droite, la hauteur est verticale&nbsp;; les deux extrémités sont fixées. Tirez sur la courbe avec la souris ou le doigt, puis laissez-la se détendre&nbsp;: à chaque pas, chaque point se déplace un peu dans le sens qui fait baisser $\bar T-\bar V$. Les flèches indiquent ce que chaque point «&nbsp;réclame&nbsp;»&nbsp;; quand elles ont toutes disparu, il reste la trajectoire de Newton (en pointillés). L'énergie est comptée en unités de $mg$ multiplié par la hauteur du cadre.</p>
</div>

### Un nombre pour toute une histoire

<div class="schema">
<div class="tqc-fig" style="max-width:380px"><img src="/tqctraj.png" alt="Plusieurs trajectoires voisines reliant A et B dans un diagramme espace-temps"></div>
<p class="schema-cap">On fixe deux évènements, A et B, et l'on compare toutes les histoires qui les relient en la même durée $\tau$.</p>
</div>

Pour une trajectoire $x(t)$ quelconque entre A et B, les deux énergies moyennes sont

<p>$$\begin{aligned}
\bar T[x] &amp;= \frac1\tau\int_0^\tau \tfrac12 m\,\dot x(t)^2\,{\mathrm{d}} t\\[1mm]
\bar V[x] &amp;= \frac1\tau\int_0^\tau V\big(x(t)\big)\,{\mathrm{d}} t
\end{aligned}$$</p>

<div class="bloc bloc-def">
<div class="bloc-titre">fonctionnelle</div>

Une **fonction** avale un nombre et rend un nombre. Une **fonctionnelle** avale une fonction entière et rend un nombre. On la note avec des crochets&nbsp;: $F\[f\]$.

</div>

$\bar T$ et $\bar V$ avalent la même trajectoire, mais n'y regardent pas la même chose. $\bar V$ ne voit que la **valeur** de $x$ à chaque instant&nbsp;; $\bar T$ ne voit que sa **pente**. Tout ce qui suit découle de cette différence.

### Pincer la trajectoire en un point

Comment varie un tel nombre quand on déforme un peu la trajectoire&nbsp;? Inutile d'examiner toutes les déformations&nbsp;: une déformation quelconque est une somme de petits pincements, chacun en un seul instant. Il suffit de savoir ce que coûte **un** pincement.

Découpons le temps en petits intervalles de durée $\epsilon$, et la trajectoire en segments. Soulevons un seul nœud, celui de l'instant $t$, d'une hauteur minuscule $\delta x$.

<div class="schema">
<div class="sch-wrap"><div class="sch-fig" style="--w:440px"><svg viewBox="0 0 440 285" role="img" aria-label="Trois nœuds d'une trajectoire aux instants t moins epsilon, t et t plus epsilon. Le nœud central est soulevé de delta x : le segment de gauche devient plus raide, celui de droite moins raide."><defs><marker id="pi-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M1 1L9 5L1 9z" fill="#5B5B5E"/></marker><marker id="pi-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M1 1L9 5L1 9z" fill="#8A1C52"/></marker></defs><path d="M100 205L235 82L370 72L235 130Z" fill="#FBE3EE"/><path d="M40 252V14" stroke="#5B5B5E" stroke-width="2" fill="none" marker-end="url(#pi-g)"/><path d="M28 240H428" stroke="#5B5B5E" stroke-width="2" fill="none" marker-end="url(#pi-g)"/><path d="M100 205V246M235 130V246M370 72V246" stroke="#9CA3AF" stroke-width="1.5" stroke-dasharray="2 3" fill="none"/><path d="M104 254H231" stroke="#5B5B5E" stroke-width="1.5" fill="none" marker-start="url(#pi-g)" marker-end="url(#pi-g)"/><path d="M100 205L235 130L370 72" stroke="#8B8F96" stroke-width="2" stroke-dasharray="5 4" fill="none"/><path d="M100 205L235 82L370 72" stroke="#C22D74" stroke-width="2.5" fill="none"/><path d="M235 124V91" stroke="#8A1C52" stroke-width="2" fill="none" marker-end="url(#pi-r)"/><g fill="#2F72B4"><circle cx="100" cy="205" r="5.5"/><circle cx="235" cy="130" r="5.5"/><circle cx="370" cy="72" r="5.5"/></g><circle cx="235" cy="82" r="5.5" fill="#C22D74"/></svg><div class="sch-l" style="left:5.5%;top:7.0%;color:#475569">$x$</div><div class="sch-l" style="left:97.3%;top:90.5%;color:#475569">$t$</div><div class="sch-l" style="left:22.7%;top:94.7%;color:#475569">$t-\epsilon$</div><div class="sch-l" style="left:53.4%;top:94.7%;color:#475569">$t$</div><div class="sch-l" style="left:84.1%;top:94.7%;color:#475569">$t+\epsilon$</div><div class="sch-l" style="left:38.0%;top:94.7%;color:#475569">$\epsilon$</div><div class="sch-l s" style="left:55.5%;top:36.8%;color:#8A1C52">$\delta x$</div><div class="sch-l" style="left:25.0%;top:44.2%;color:#C22D74">$v_{\text{g}}+\delta x/\epsilon$</div><div class="sch-l" style="left:69.3%;top:17.5%;color:#C22D74">$v_{\text{d}}-\delta x/\epsilon$</div><div class="sch-l" style="left:42.7%;top:64.6%;color:#475569">$v_{\text{g}}$</div><div class="sch-l" style="left:72.7%;top:43.5%;color:#475569">$v_{\text{d}}$</div></div></div>
<p class="schema-cap">La pente d'un segment est sa vitesse. Soulever le nœud de l'instant $t$ redresse le segment de gauche et couche celui de droite, d'autant. En tirets, la trajectoire de départ, avec les vitesses $v_{\text{g}}$ à gauche et $v_{\text{d}}$ à droite&nbsp;; l'aire colorée vaut $\epsilon\,\delta x$.</p>
</div>

**La valeur change au nœud, et là seulement.** L'intégrale de $V$ varie de $\epsilon\\,V\'(x)\\,\delta x$&nbsp;: la durée du pincement, multipliée par la pente du potentiel.

**La pente change des deux côtés, en sens contraires.** Le segment de gauche devient plus raide&nbsp;: sa vitesse augmente de $\delta x/\epsilon$. Le segment de droite devient moins raide&nbsp;: sa vitesse diminue de $\delta x/\epsilon$. Quand la vitesse varie de $\delta v$, l'énergie cinétique varie de $mv\\,\delta v$. L'intégrale de $T$ varie donc de

<p>$$\begin{aligned}
&amp;\epsilon\, m v_{\text{g}}\,\frac{\delta x}{\epsilon} - \epsilon\, m v_{\text{d}}\,\frac{\delta x}{\epsilon}\\
&amp;\qquad = -\,m\,(v_{\text{d}}-v_{\text{g}})\,\delta x\\
&amp;\qquad = -\,\epsilon\, m\ddot x\,\delta x
\end{aligned}$$</p>

puisque la différence entre la vitesse après et la vitesse avant est l'accélération multipliée par $\epsilon$.

C'est tout. Le **signe moins** vient de ce que les deux segments bougent en sens contraires&nbsp;; la **dérivée supplémentaire** (l'accélération au lieu de la vitesse) vient de ce qu'il ne reste que la différence entre deux voisins. Si la vitesse est la même des deux côtés, ce que l'on gagne à gauche est perdu à droite.

<div class="bloc bloc-theo">
<div class="bloc-titre">coût d'un pincement</div>

Pincer la trajectoire à l'instant $t$ fait varier l'intégrale de $T$ de $-m\ddot x$ et l'intégrale de $V$ de $V\'(x)$, par unité d'aire $\epsilon\\,\delta x$ du pincement.

</div>

Newton affirme que $m\ddot x = -V\'(x)$. Autrement dit&nbsp;: **pour la vraie trajectoire, et pour elle seule, un pincement où que ce soit fait varier les deux intégrales de la même quantité.** Leur différence ne bouge pas. Ce que nous avions trouvé avec la balle n'était pas un hasard&nbsp;; c'est la deuxième loi de Newton, lue de la première à la dernière seconde au lieu de l'être instant par instant.

### L'action

La différence $T-V$ mérite un nom, et son intégrale aussi.

<div class="bloc bloc-def">
<div class="bloc-titre">lagrangien et action</div>

<p>$$L = T-V$$</p>

<p>$$S[x] = \int_0^\tau L\big(x,\dot x\big)\,{\mathrm{d}} t$$</p>

</div>

<div class="bloc bloc-theo">
<div class="bloc-titre">principe de moindre action</div>

Entre deux évènements fixés, la trajectoire réalisée rend l'action **stationnaire**&nbsp;: au premier ordre, aucune petite déformation ne change $S$.

<p>$$\delta S = 0$$</p>

</div>

«&nbsp;Stationnaire&nbsp;» s'entend comme pour une fonction en son minimum, en son maximum ou en un col&nbsp;: à cet endroit, le terrain est plat.

<div class="encadre anecdote">
<div class="encadre-titre">Un professeur qui voyait qu'un élève s'ennuyait</div>

Au lycée, Richard Feynman finissait ses exercices trop vite. Son professeur de physique, Abram Bader, le retint un jour après le cours&nbsp;: «&nbsp;Tu as l'air de t'ennuyer&nbsp;; je vais te raconter quelque chose d'intéressant.&nbsp;» Il lui parla de la balle, de la différence des deux énergies et de l'histoire qui la rend minimale. Feynman raconta plus tard que cette conversation l'avait fasciné pour toujours. Il en fit sa thèse, puis une nouvelle formulation de la mécanique quantique&nbsp;: celle que nous allons rencontrer à la fin de cette partie.

</div>

### Les équations d'Euler-Lagrange

L'argument du pincement ne dépend pas de la forme particulière de $T$ et de $V$. Prenons un lagrangien quelconque $L(x,\dot x)$. Un pincement le modifie de deux façons&nbsp;:

- par la valeur, au nœud&nbsp;: contribution $\dfrac{\partial L}{\partial x}$&nbsp;;
- par les deux pentes, qui varient en sens contraires&nbsp;: il reste la différence de $\dfrac{\partial L}{\partial\dot x}$ entre l'intervalle de gauche et celui de droite, soit $-\dfrac{{\mathrm{d}}}{{\mathrm{d}} t}\dfrac{\partial L}{\partial\dot x}$.

La trajectoire est la bonne si la somme est nulle à chaque instant.

<div class="bloc bloc-theo">
<div class="bloc-titre">équations d'Euler-Lagrange</div>

<p>$$\frac{\partial L}{\partial x}-\frac{{\mathrm{d}}}{{\mathrm{d}} t}\frac{\partial L}{\partial\dot x} = 0$$</p>

</div>

Avec $L = \frac12m\dot x^2-V(x)$, on relit $-V\'(x)-m\ddot x=0$, c'est-à-dire Newton. La quantité $\partial L/\partial\dot x$, ici $m\dot x$, est l'impulsion. L'équation dit que l'impulsion change au rythme $\partial L/\partial x$. Notons dès maintenant une conséquence qui deviendra immense dans la partie&nbsp;3&nbsp;: **si $L$ ne dépend pas de $x$, l'impulsion se conserve**.

<details class="encadre calcul">
<summary class="encadre-titre">La même chose avec un pic de Dirac&nbsp;: la dérivée fonctionnelle</summary>

La TQC utilise sans cesse la version continue de l'argument. Le pincement de hauteur $\delta x$ et de largeur $\epsilon$ devient un pic infiniment fin d'aire donnée, un $\delta$ de Dirac. On définit

<p>$$\frac{\delta F[f]}{\delta f(x)} = \lim_{\varepsilon\to0}\frac{F[f+\varepsilon\,\delta_x]-F[f]}{\varepsilon}$$</p>

où $\delta\_x(y) = \delta(y-x)$. C'est la variation de $F$ par unité d'aire du pincement placé en $x$.

**Si l'intégrande dépend de la valeur**, $F\[f\]=\int g\big(f(y)\big){\mathrm{d}} y$, le développement au premier ordre donne

<p>$$\begin{aligned}
\frac{\delta F}{\delta f(x)} &amp;= \int \delta(y-x)\,g'\big(f(y)\big)\,{\mathrm{d}} y\\
&amp;= g'\big(f(x)\big)
\end{aligned}$$</p>

**S'il dépend de la pente**, $F\[f\]=\int g\big(f\'(y)\big){\mathrm{d}} y$, c'est la dérivée du pic qui intervient, et une intégration par parties la déplace&nbsp;:

<p>$$\begin{aligned}
\frac{\delta F}{\delta f(x)} &amp;= \int \delta'(y-x)\,g'\big(f'(y)\big)\,{\mathrm{d}} y\\
&amp;= -\frac{{\mathrm{d}}}{{\mathrm{d}} x}\,g'\big(f'(x)\big)
\end{aligned}$$</p>

Le terme de bord est nul tant que l'on pince à l'intérieur de l'intervalle. L'intégration par parties est la version continue de «&nbsp;ce que l'on gagne à gauche est perdu à droite&nbsp;».

En ajoutant les deux morceaux, on retrouve

<p>$$\frac{\delta S}{\delta x(t)} = \frac{\partial L}{\partial x}-\frac{{\mathrm{d}}}{{\mathrm{d}} t}\frac{\partial L}{\partial\dot x}$$</p>

La lecture discrète est inspirée de Preetum Nakkiran, [*Geometric derivation of the Euler-Lagrange equation*](https://preetum.nakkiran.org/lagrange.html).

</details>

### Des particules aux champs

Un champ est une grandeur définie en tout point de l'espace et à tout instant&nbsp;: la température d'une pièce, la hauteur d'une corde, le champ électrique. Notons-le $\phi(t,x)$. Une «&nbsp;histoire&nbsp;» n'est plus une courbe, c'est une nappe tendue au-dessus de l'espace-temps.

Rien ne change dans le raisonnement. On découpe l'espace-temps en petites cases et l'on soulève la nappe en un seul point. La **valeur** change en ce point&nbsp;; les **pentes** changent de part et d'autre, mais cette fois dans chaque direction&nbsp;: avant et après dans le temps, à gauche et à droite dans l'espace. Chaque direction apporte donc son propre terme «&nbsp;moins une dérivée&nbsp;».

<div class="bloc bloc-def">
<div class="bloc-titre">densité lagrangienne</div>

Le lagrangien d'un champ est une somme sur tout l'espace&nbsp;: $L = \int{\mathrm{d}}^3x\\,{\mathcal{L}}$. La fonction ${\mathcal{L}}$ est la **densité lagrangienne**, et l'action devient une intégrale sur l'espace-temps&nbsp;:

<p>$$S = \int{\mathrm{d}}^4x\;{\mathcal{L}}(\phi,\partial_\mu\phi)$$</p>

</div>

<div class="bloc bloc-theo">
<div class="bloc-titre">équations d'Euler-Lagrange pour un champ</div>

<p>$$\frac{\partial{\mathcal{L}}}{\partial\phi}-\partial_\mu\left(\frac{\partial{\mathcal{L}}}{\partial(\partial_\mu\phi)}\right) = 0$$</p>

L'indice répété $\mu$ désigne une somme sur les quatre directions de l'espace-temps, une par façon d'avoir des voisins.

</div>

<div class="bloc bloc-ex">
<div class="bloc-titre">une corde qui vibre</div>

Une corde de masse linéique $\rho$ et de tension $\mathcal T$ a une hauteur $\phi(t,x)$. Son énergie cinétique par unité de longueur est $\frac12\rho(\partial\_t\phi)^2$. Son énergie potentielle vient de son allongement&nbsp;: un petit bout incliné est plus long que sa projection, de $\frac12(\partial\_x\phi)^2$ par unité de longueur. D'où

<p>$${\mathcal{L}} = \tfrac12\rho\,(\partial_t\phi)^2-\tfrac12\mathcal T\,(\partial_x\phi)^2$$</p>

Il n'y a pas de terme de valeur, et deux termes de pente. L'équation d'Euler-Lagrange donne $-\rho\\,\partial\_t^2\phi+\mathcal T\\,\partial\_x^2\phi = 0$&nbsp;: l'équation des ondes, de vitesse $\sqrt{\mathcal T/\rho}$. Deux carrés dans une densité lagrangienne, et une guitare sonne.

</div>

Voilà ce que gagne la physique des champs à parler d'action. Une théorie tout entière tient dans une seule fonction ${\mathcal{L}}$, un simple nombre en chaque point de l'espace-temps. Et comme un nombre ne dépend pas de l'observateur, il suffit de construire ${\mathcal{L}}$ avec des quantités invariantes pour que toutes les équations respectent d'office la relativité.

## Pourquoi ça marche&nbsp;: les chemins quantiques

Il reste un malaise. Comment la balle «&nbsp;sait&nbsp;»-elle quelle histoire choisir, elle qui devrait comparer des trajectoires qu'elle n'a pas suivies&nbsp;? En mécanique classique, la question n'a pas de réponse. En mécanique quantique, elle en a une&nbsp;: **elle les essaie toutes**.

### Une flèche par histoire

Entre A et B, une particule quantique n'a pas de trajectoire. La règle, énoncée par Feynman, est la suivante.

<div class="bloc bloc-prop">
<div class="bloc-titre">règle des chemins</div>

À chaque histoire possible, même la plus saugrenue, on associe une flèche de longueur fixe, tournée de l'angle $S/\hbar$, c'est-à-dire le nombre complexe ${\mathrm{e}}^{{\mathrm{i}} S/\hbar}$. On met toutes les flèches bout à bout. Le carré de la longueur de la flèche totale donne la probabilité d'aller de A à B.

</div>

Prenons un paquet d'histoires voisines les unes des autres. Si leurs actions diffèrent beaucoup à l'échelle de $\hbar$, les flèches pointent dans tous les sens, et leur somme tourne en rond&nbsp;: elle est presque nulle. Mais autour d'une histoire où l'action est **stationnaire**, les voisines ont, au premier ordre, la même action. Leurs flèches sont alignées et s'ajoutent.

<div class="schema">
<div class="tqc-fig" style="max-width:470px"><img src="/tqcchemsuiv.png" alt="Des chemins voisins du chemin classique interfèrent constructivement, les autres destructivement"></div>
<p class="schema-cap">Autour du chemin d'action stationnaire, les histoires voisines sont en phase&nbsp;; ailleurs, elles se détruisent.</p>
</div>

Le principe de moindre action n'est donc pas un ordre donné à la nature. C'est ce qui reste quand tout le reste s'est annulé. La balle ne choisit pas&nbsp;: elle explore tout, et seule la trajectoire de Newton survit au vacarme.

<div class="dyn-fig">
<div class="fig-titre">Additionner les histoires</div>
<div class="tq-fleches"></div>
<p class="dyn-cap">À gauche, la famille de paraboles de la balle, de hauteur $h$ variable. À droite, leurs flèches ${\mathrm{e}}^{{\mathrm{i}} S/\hbar}$ mises bout à bout, de la plus basse à la plus haute&nbsp;; la flèche noire est le total. Les paraboles colorées en rose, proches de la trajectoire classique, fournissent la portion rectiligne de la spirale&nbsp;; les bleues s'enroulent sur place. Diminuez $\hbar$&nbsp;: le paquet d'histoires qui comptent se resserre sur la trajectoire de Newton.</p>
</div>

### Combien de chemins comptent vraiment&nbsp;?

Pour la famille de paraboles, l'action vaut $S = \tau(\bar T-\bar V)$. Autour de la bonne hauteur $h\_0$, elle s'écrit exactement

<p>$$S(h) = S(h_0)+\frac{8m}{3\tau}\,(h-h_0)^2$$</p>

Les flèches restent à peu près alignées tant que le second terme ne dépasse pas $\hbar$, c'est-à-dire pour

<p>$$|h-h_0|\lesssim\sqrt{\frac{\hbar\tau}{m}}$$</p>

- Pour une balle de 100&nbsp;g pendant une seconde, cela fait $3\times10^{-17}$&nbsp;m, bien moins que la taille d'un noyau d'atome&nbsp;: la trajectoire est une ligne parfaite.
- Pour un électron, sur la même durée, cela fait 1&nbsp;cm&nbsp;: parler de sa trajectoire n'a plus de sens.

La constante $\hbar$ joue ainsi le rôle de la longueur d'onde en optique. Une lumière de très courte longueur d'onde voyage en rayons&nbsp;; la même lumière, face à un trou d'épingle, s'étale.

<div class="encadre">
<div class="encadre-titre">La mécanique est une optique (Hamilton, 1834)</div>

Cette comparaison n'est pas une image. En optique, Fermat avait énoncé dès 1662 qu'un rayon lumineux rend stationnaire le chemin optique $\int n\\,{\mathrm{d}}\ell$, où $n$ est l'indice du milieu. En mécanique, si l'on fixe l'énergie $E$ au lieu de la durée, l'orbite rend stationnaire $\int p\\,{\mathrm{d}}\ell$, avec $p = \sqrt{2m(E-V)}$ (principe de Maupertuis).

C'est le même énoncé, à condition de lire

<p>$$n(\boldsymbol{x}) = \sqrt{2m\big(E-V(\boldsymbol{x})\big)}$$</p>

Une particule dans un potentiel se comporte comme un rayon dans un verre d'indice variable. Hamilton le savait. Or l'optique des rayons n'est que l'approximation d'une optique ondulatoire. Il ne manquait qu'un pas&nbsp;: la mécanique des trajectoires devait, elle aussi, être l'approximation d'une mécanique ondulatoire. Rien ne l'exigeait en 1834, et il s'arrêta là. De Broglie fit le pas en 1923, et Schrödinger écrivit l'équation d'onde en 1926, en citant Hamilton.

L'histoire complète est racontée sur la page [Principe de moindre action](/physique/meca/action/).

</div>

<div class="encadre anecdote">
<div class="encadre-titre">Maupertuis, l'action et le docteur Akakia</div>

Pierre Louis de Maupertuis annonça en 1744 que la nature économise toujours son action, et y vit une preuve de l'existence de Dieu. Le mathématicien Samuel König lui contesta la priorité, au profit de Leibniz&nbsp;; l'Académie de Berlin, présidée par Maupertuis, condamna König. Voltaire, qui vivait alors chez Frédéric&nbsp;II, prit la défense du faible et publia la *Diatribe du docteur Akakia*, où le président de l'Académie propose de percer un trou jusqu'au centre de la Terre et de disséquer des géants pour étudier l'âme. Le roi fit brûler le pamphlet en place publique. L'Europe entière en riait déjà.

</div>

## À retenir

1. À durée et extrémités fixées, la trajectoire réelle est celle pour laquelle un pincement fait varier les intégrales de $T$ et de $V$ de la même quantité. Leur différence, l'action $S=\int(T-V)\\,{\mathrm{d}} t$, est stationnaire.
2. Un pincement change la valeur en un point et la pente des deux côtés, en sens contraires. De là viennent les deux termes des équations d'Euler-Lagrange, la dérivée et le signe moins compris.
3. Pour un champ, l'histoire est une nappe au-dessus de l'espace-temps, et l'on a une paire de voisins par direction. La théorie est contenue dans une seule fonction, ${\mathcal{L}}(\phi,\partial\_\mu\phi)$.
4. Chaque histoire porte une flèche ${\mathrm{e}}^{{\mathrm{i}} S/\hbar}$. Seules les histoires proches d'une action stationnaire ajoutent leurs flèches&nbsp;; les autres s'annulent.

<div class="encadre pieges">
<div class="encadre-titre">Pièges</div>

- «&nbsp;Moindre&nbsp;» action est un abus de langage&nbsp;: l'action est **stationnaire**, pas toujours minimale. Un ressort observé pendant plus d'une demi-période en donne un contre-exemple.
- $L = T-V$ n'est pas l'énergie. L'énergie est $H=T+V$, qui entre en scène dans la partie&nbsp;2.
- On compare des histoires de **même durée** et de mêmes extrémités. Le principe de Maupertuis, lui, fixe l'énergie et laisse la durée libre&nbsp;: les deux ne sont pas interchangeables.
- Si une extrémité est libre, le terme de bord ne disparaît plus. Le principe impose alors de lui-même une condition au bord, $\partial L/\partial\dot x=0$&nbsp;: l'extrémité libre d'une corde arrive horizontalement.
- Le pic de Dirac dans la dérivée fonctionnelle est une notation commode, pas une vraie fonction. Multiplier deux pics au même point n'a pas de sens, et c'est de là que viendront les infinis de la partie&nbsp;12.

</div>

**Et maintenant&nbsp;?** Nous avons la langue. Il manque le premier mot&nbsp;: une particule. La [partie&nbsp;1](../tqc1/) va la faire surgir de l'objet le plus banal de la physique, une masse au bout d'un ressort.

<nav class="tqc-nav" aria-label="Navigation entre les parties">
<a class="tqc-som" href="../">Sommaire</a>
<a class="tqc-suiv" href="../tqc1/">Partie 1 ›</a>
</nav>

<script src="/js/dynsys.js"></script>
<script src="/js/tqc/commun.js"></script>
<script src="/js/tqc/tqc0.js"></script>
