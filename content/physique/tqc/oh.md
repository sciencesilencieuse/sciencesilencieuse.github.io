+++
title = "Oscillateur harmonique"
date = 2021-03-06T14:20:50+01:00
weight = 1
hidden = false
csscommun = ["maths.css", "dyn.css", "dyn-libre.css"]
+++

<style>
.bloc-def > .bloc-titre::before { content: "Définition ("; }
.bloc-prop > .bloc-titre::before { content: "Propriété ("; }
.bloc-theo > .bloc-titre::before { content: "Théorème ("; }
.bloc-titre::after { content: ")"; }
.bloc-sans-genre > .bloc-titre::before, .bloc-sans-genre > .bloc-titre::after, .bloc-preuve > .bloc-titre::after, .bloc-ex > .bloc-titre::after { content: ""; }
mjx-container[display="true"]
{
    max-width: 100%;
    overflow-x: auto;
    overflow-y: hidden;
}
.oh-bande
{
    font-size: 0.85em;
    color: #64748B;
    text-align: center;
    margin: 0.7em 0 0.25em;
}
.dyn-btns button[aria-pressed="true"]
{
    background: #004D80;
    color: #fff;
}
table
{
    width: auto;
    margin: 0 auto;
}
@media (max-width: 480px)
{
    #body-inner .anchor { display: none; }
    .bloc, .encadre { padding-left: 0.8em; padding-right: 0.8em; }
}
</style>


# Quantification de l'oscillateur harmonique

## Point de départ

<div class="bloc bloc-def">
<div class="bloc-titre">variables réduites</div>

On pose, pour travailler avec des grandeurs sans dimension&nbsp;:

<p>$$\hat X = \sqrt{\frac{m\omega}{\hbar}}\,\hat{x}$$</p>

<p>$$\hat P = \frac{\hat{p}}{\sqrt{m\hbar\omega}}$$</p>

<p>$$[\hat X,\hat P] = \mathrm{i}$$</p>

</div>

Dans ces variables, le hamiltonien s'écrit&nbsp;:

<div class="bloc bloc-prop">
<div class="bloc-titre">hamiltonien</div>
<p>$$\hat H = \frac{\hbar\omega}{2}\left(\hat X^2+\hat P^2\right)$$</p>
</div>

Les opérateurs d'échelle sont&nbsp;:

<div class="bloc bloc-def">
<div class="bloc-titre">opérateurs d'échelle</div>
<p>$$\hat a = \frac{\hat X+\mathrm{i}\hat P}{\sqrt 2}$$</p>

<p>$$\hat a^\dagger = \frac{\hat X-\mathrm{i}\hat P}{\sqrt 2}$$</p>

<p>$$[\hat a,\hat a^\dagger] = 1$$</p>

</div>

Action sur le hamiltonien&nbsp;:

<div class="bloc bloc-prop">
<div class="bloc-titre">opérateur nombre</div>
En posant $\hat N = \hat a^\dagger \hat a$&nbsp;:

<p>$$\hat H = \hbar\omega\left(\hat N+\frac12\right)$$</p>

<p>$$[\hat N,\hat a^\dagger] = +\,\hat a^\dagger \qquad [\hat N,\hat a] = -\,\hat a$$</p>
</div>


Ces trois dernières relations vont être **redémontrées** à partir de la seule géométrie du plan de phase. Nous établirons que l'équidistance des niveaux est un fait topologique, que $\\hat a$ et $\\hat a^\\dagger$ sont les objets qui le rendent lisible, et que $n$ est un nombre de tours.

<div class="encadre">
<div class="encadre-titre">Convention de notation</div>

Pour s'y repérer dans le va-et-vient entre classique et quantique, les **opérateurs** quantiques ($\\hat X$, $\\hat P$, $\\hat a$, $\\hat a^\\dagger$, $\\hat N$, $\\hat H$) seront systématiquement coiffés d'un chapeau et les **fonctions classiques sur le plan de phase** ($X$, $P$, et les combinaisons que nous en formerons) seront laissées nues. Ainsi $X$ est un nombre réel qui repère un point du plan, tandis que $\\hat X$ est l'opérateur qui lui correspond. Le chapeau marque donc exactement l'endroit où l'on quantifie.

</div>


## Le flot classique est une rotation rigide

Les équations de Hamilton $\\dot x = p/m$ et $\\dot p = -m\\omega^2 x$, traduites dans les variables réduites classiques, donnent&nbsp;:

<div class="bloc bloc-prop">
<div class="bloc-titre">équations du mouvement</div>

<p>$$\begin{cases}
\dot X = \omega P\\
\dot P = -\,\omega X
\end{cases}$$</p>

C'est le système d'une rotation uniforme du plan $(X,P)$ à la vitesse angulaire $\\omega$, dans le sens horaire.

</div>

<div class="schema"><div class="sch-wrap"><div class="sch-fig" style="--w:260px"><svg viewBox="20 6 240 218" role="img" aria-label="Deux orbites circulaires de rayons différents : pendant la même durée, les deux points balayent le même angle."><defs><marker id="oh-a1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M2 1L8 5L2 9" fill="none" stroke="#970E53" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></marker><marker id="oh-a2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M2 1L8 5L2 9" fill="none" stroke="#004D80" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></marker></defs><line x1="25" y1="115" x2="232" y2="115" stroke="#94A3B8" stroke-width="0.8"/><line x1="115" y1="12" x2="115" y2="218" stroke="#94A3B8" stroke-width="0.8"/><circle cx="115" cy="115" r="45" fill="none" stroke="#94A3B8" stroke-width="0.8" stroke-dasharray="3 3"/><circle cx="115" cy="115" r="78" fill="none" stroke="#94A3B8" stroke-width="0.8" stroke-dasharray="3 3"/><line x1="115" y1="115" x2="140.8" y2="151.9" stroke="#970E53" stroke-width="0.9" stroke-dasharray="3 3"/><path d="M160 115 A45 45 0 0 1 140.8 151.9" fill="none" stroke="#970E53" stroke-width="2.4" marker-end="url(#oh-a1)"/><circle cx="160" cy="115" r="3.2" fill="#970E53"/><line x1="115" y1="115" x2="159.7" y2="178.9" stroke="#004D80" stroke-width="0.9" stroke-dasharray="3 3"/><path d="M193 115 A78 78 0 0 1 159.7 178.9" fill="none" stroke="#004D80" stroke-width="2.4" marker-end="url(#oh-a2)"/><circle cx="193" cy="115" r="3.2" fill="#004D80"/><line x1="115" y1="115" x2="196" y2="115" stroke="#64748B" stroke-width="0.9" stroke-dasharray="3 3"/></svg><span class="sch-l s" style="left:90.00%;top:50.00%;color:#334155">$X$</span><span class="sch-l s" style="left:42.08%;top:4.59%;color:#334155">$P$</span><span class="sch-l" style="left:48.33%;top:55.50%;color:#64748B;font-size:0.85em">$\omega t$</span></div></div><p class="schema-cap">Pendant la même durée, deux points situés sur des orbites de rayons différents balayent le même angle $\omega t$&nbsp;: le plan tourne d'un bloc, dans le sens horaire, et la vitesse angulaire ne dépend pas du rayon.</p></div>

Deux propriétés de ce flot, toutes deux indispensables à la suite.

**Isochronisme.** La vitesse angulaire ne dépend d'aucune des deux coordonnées&nbsp;: le plan tourne d'un bloc. C'est propre aux hamiltoniens quadratiques&nbsp;; dans un potentiel anharmonique, chaque orbite aurait sa période.

**Fermeture.** Au bout de $T = 2\\pi/\\omega$, la rotation vaut $2\\pi$&nbsp;: le flot est **l'identité**, chaque point du plan est revenu exactement à sa place.


## Les modes propres de la rotation

Le système est couplé&nbsp;: $\\dot X$ fait intervenir $P$, et réciproquement. On cherche donc des combinaisons linéaires $f = uX+vP$, à coefficients complexes, dont l'évolution ne fasse intervenir qu'elles-mêmes&nbsp;:

<p>$$\dot f = \lambda f$$</p>

### Découpler, c'est diagonaliser

Les fonctions linéaires forment un espace vectoriel $\\mathcal L$ de dimension $2$, de base $(X,P)$&nbsp;: une telle fonction est décrite par son couple de coefficients $(u,v)$.

L'opération $\\mathcal D : f \\mapsto \\dot f$ est linéaire et envoie $\\mathcal L$ dans $\\mathcal L$&nbsp;; c'est donc un endomorphisme. Explicitement&nbsp;:

<p>$$\begin{aligned} \dot f &amp;= u\,(\omega P) + v\,(-\omega X) \\ &amp;= (-\omega v)\,X + (\omega u)\,P \end{aligned}$$</p>

soit, dans la base $(X,P)$&nbsp;:

<p>$$\mathcal D = \omega\begin{pmatrix} 0 & -1\\ 1 & 0\end{pmatrix}$$</p>

La condition de découplage $\\dot f = \\lambda f$ s'écrit alors $\\mathcal D f = \\lambda f$.

<div class="bloc bloc-prop">
<div class="bloc-titre">découplage</div>

Une combinaison découplée est un **vecteur propre** de $\\mathcal D$, et $\\lambda$ est sa valeur propre. Découpler un système différentiel linéaire et diagonaliser sa matrice sont la même opération&nbsp;: les termes hors diagonale sont exactement ceux qui font intervenir une coordonnée dans l'équation d'une autre.

</div>


<div class="bloc bloc-preuve">
<div class="bloc-titre">Calcul des modes propres</div>

L'identification des coefficients de $X$ et de $P$ dans $\\mathcal D f = \\lambda f$ donne&nbsp;:

<p>$$-\,\omega v = \lambda u \qquad\text{et}\qquad \omega u = \lambda v$$</p>

d'où $\\lambda^2 = -\\omega^2$, soit $\\lambda = \\mp\\,\\mathrm{i}\\omega$. Pour $\\lambda = -\\mathrm{i}\\omega$, la première équation donne $v = \\mathrm{i}u$, donc $f \\propto X + \\mathrm{i}P$. Pour $\\lambda = +\\mathrm{i}\\omega$, elle donne $v = -\\mathrm{i}u$, donc $f \\propto X - \\mathrm{i}P$.

</div>


<div class="bloc bloc-theo">
<div class="bloc-titre">modes propres de la rotation</div>

Les seules fonctions linéaires dont l'évolution est une multiplication par un nombre sont, à un facteur près, $X+\\mathrm{i}P$ et $X-\\mathrm{i}P$&nbsp;:

<p>$$(X+\mathrm{i}P)(t) = \mathrm{e}^{-\mathrm{i}\omega t}\,(X+\mathrm{i}P)(0)$$</p>

<p>$$(X-\mathrm{i}P)(t) = \mathrm{e}^{+\mathrm{i}\omega t}\,(X-\mathrm{i}P)(0)$$</p>

</div>

<div class="encadre">
<div class="encadre-titre">Pourquoi a-t-il fallu passer aux complexes&nbsp;?</div>

Une rotation du plan réel ne laisse aucune direction réelle invariante&nbsp;; c'est à peu près sa définition. Le polynôme caractéristique $\\lambda^2+\\omega^2$ n'a pas de racine réelle, et $\\mathcal D$ n'est pas diagonalisable sur $\\mathbb R$. Les deux directions propres n'existent qu'après complexification&nbsp;: c'est de là que viennent les nombres complexes dans un problème qui n'en contenait aucun.

</div>

### Ce que la valeur propre contrôle

L'équation découplée s'intègre en $f(t) = \\mathrm{e}^{\\lambda t}f(0)$, mais la nature du mouvement dépend entièrement de $\\lambda$.

<div class="schema"><div class="sch-wrap"><div class="sch-card" style="--w:125px"><p class="sch-h" style="color:#970E53"><b>$\lambda$ réel</b></p><div class="sch-fig" style="--w:125px"><svg viewBox="14 18 112 104" role="img" aria-label="Valeurs successives de f dans le plan complexe, pour une valeur propre réel."><line x1="18" y1="70" x2="122" y2="70" stroke="#94A3B8" stroke-width="0.7"/><line x1="70" y1="22" x2="70" y2="118" stroke="#94A3B8" stroke-width="0.7"/><line x1="70" y1="70" x2="114" y2="70" stroke="#970E53" stroke-width="1" opacity="0.45"/><circle cx="114.0" cy="70.0" r="4.6" fill="#970E53"/><circle cx="101.7" cy="70.0" r="3.4" fill="#970E53"/><circle cx="92.8" cy="70.0" r="3.4" fill="#970E53"/><circle cx="86.4" cy="70.0" r="3.4" fill="#970E53"/><circle cx="81.8" cy="70.0" r="3.4" fill="#970E53"/><circle cx="78.5" cy="70.0" r="3.4" fill="#970E53"/></svg></div><p class="sch-n">le module varie, aucune rotation</p></div><div class="sch-card" style="--w:125px"><p class="sch-h" style="color:#004D80"><b>$\lambda$ imaginaire pur</b></p><div class="sch-fig" style="--w:125px"><svg viewBox="14 18 112 104" role="img" aria-label="Valeurs successives de f dans le plan complexe, pour une valeur propre imaginaire pur."><line x1="18" y1="70" x2="122" y2="70" stroke="#94A3B8" stroke-width="0.7"/><line x1="70" y1="22" x2="70" y2="118" stroke="#94A3B8" stroke-width="0.7"/><circle cx="70" cy="70" r="42" fill="none" stroke="#94A3B8" stroke-width="0.8" stroke-dasharray="4 3"/><circle cx="112.0" cy="70.0" r="4.6" fill="#004D80"/><circle cx="99.7" cy="40.3" r="3.4" fill="#004D80"/><circle cx="70.0" cy="28.0" r="3.4" fill="#004D80"/><circle cx="40.3" cy="40.3" r="3.4" fill="#004D80"/><circle cx="28.0" cy="70.0" r="3.4" fill="#004D80"/><circle cx="40.3" cy="99.7" r="3.4" fill="#004D80"/><circle cx="70.0" cy="112.0" r="3.4" fill="#004D80"/><circle cx="99.7" cy="99.7" r="3.4" fill="#004D80"/></svg></div><p class="sch-n">module figé, rotation uniforme</p></div><div class="sch-card" style="--w:125px"><p class="sch-h" style="color:#006C65"><b>$\lambda$ complexe</b></p><div class="sch-fig" style="--w:125px"><svg viewBox="14 18 112 104" role="img" aria-label="Valeurs successives de f dans le plan complexe, pour une valeur propre complexe."><line x1="18" y1="70" x2="122" y2="70" stroke="#94A3B8" stroke-width="0.7"/><line x1="70" y1="22" x2="70" y2="118" stroke="#94A3B8" stroke-width="0.7"/><polyline points="116.0,70.0 115.3,66.4 114.3,63.0 113.0,59.7 111.6,56.5 109.9,53.5 108.0,50.7 105.9,48.0 103.6,45.6 101.2,43.4 98.6,41.4 96.0,39.6 93.2,38.1 90.4,36.8 87.5,35.7 84.5,34.9 81.6,34.3 78.6,34.0 75.7,33.9 72.8,34.0 70.0,34.4 67.2,34.9 64.6,35.7 62.0,36.7 59.5,37.8 57.2,39.1 55.0,40.6 53.0,42.2 51.1,44.0 49.4,45.9 47.8,47.8 46.5,49.9 45.3,52.0 44.3,54.2 43.5,56.5 42.8,58.7 42.4,61.0 42.1,63.3 42.0,65.6 42.1,67.8 42.4,70.0 42.8,72.1 43.4,74.2 44.2,76.2 45.1,78.1 46.1,79.9 47.2,81.6 48.5,83.2 49.9,84.6 51.3,86.0 52.8,87.2 54.4,88.2 56.1,89.1 57.8,89.9 59.5,90.6 61.3,91.0 63.1,91.4 64.8,91.6 66.6,91.6 68.3,91.6 70.0,91.4 71.7,91.0 73.3,90.6 74.8,90.0 76.3,89.3 77.7,88.5 79.0,87.6 80.2,86.7 81.3,85.6 82.4,84.5 83.3,83.3" fill="none" stroke="#006C65" stroke-width="1" opacity="0.45"/><circle cx="116.0" cy="70.0" r="4.6" fill="#006C65"/><circle cx="98.6" cy="41.4" r="3.4" fill="#006C65"/><circle cx="70.0" cy="34.4" r="3.4" fill="#006C65"/><circle cx="47.8" cy="47.8" r="3.4" fill="#006C65"/><circle cx="42.4" cy="70.0" r="3.4" fill="#006C65"/><circle cx="52.8" cy="87.2" r="3.4" fill="#006C65"/><circle cx="70.0" cy="91.4" r="3.4" fill="#006C65"/><circle cx="83.3" cy="83.3" r="3.4" fill="#006C65"/></svg></div><p class="sch-n">les deux à la fois&nbsp;: une spirale</p></div></div><p class="schema-cap">Les valeurs de $f$ à instants réguliers, dans le plan complexe, selon la nature de la valeur propre $\lambda$. Le gros point marque l'instant initial.</p></div>

Si $\\lambda$ est **réel**, $\\mathrm{e}^{\\lambda t}$ est un réel positif&nbsp;: il ne touche pas à l'argument de $f$, seulement à son module. Aucune rotation.

Si $\\lambda = \\mathrm{i}\\mu$ est **imaginaire pur**, $\\left|\\mathrm{e}^{\\mathrm{i}\\mu t}\\right| = 1$&nbsp;: le module est figé, seul l'argument avance, à vitesse constante.

Si $\\lambda$ est **quelconque**, les deux effets se composent en une spirale.

Le découplage ne suffit donc pas à produire une rotation. Ici, c'est l'énergie qui l'impose&nbsp;:

<div class="bloc bloc-prop">
<div class="bloc-titre">conservation de l'énergie</div>

Le long du mouvement,

<p>$$\begin{aligned} &amp;\frac{\mathrm{d}}{\mathrm{d}t}\left(X^2+P^2\right) \\ &amp;\quad= 2X\dot X + 2P\dot P \\ &amp;\quad= 2\omega XP - 2\omega PX = 0 \end{aligned}$$</p>

Si $\\lambda$ avait une partie réelle, $|f|$ croîtrait ou décroîtrait exponentiellement, donc $X^2+P^2$ aussi. **La conservation de l'énergie interdit à $\\lambda$ d'avoir une partie réelle.**

</div>


Algébriquement, $\\mathcal D$ est réelle et antisymétrique, ce qui force ses valeurs propres à être imaginaires pures. L'antisymétrie est la forme matricielle de la conservation de l'énergie.

Les fonctions $X+\\mathrm{i}P$ et $X-\\mathrm{i}P$, dont les quantifications sont $\\sqrt2\\,\\hat a$ et $\\sqrt2\\,\\hat a^\\dagger$, sont donc les **coordonnées normales de la rotation**, l'analogue des vecteurs de polarisation circulaire $\\mathbf e_x \\pm \\mathrm{i}\\,\\mathbf e_y$. Le facteur $1/\\sqrt2$ n'est qu'une normalisation, choisie pour que le commutateur vaille $1$.

<div class="encadre">
<div class="encadre-titre">Pourquoi X porte deux fréquences et non une</div>

En additionnant les deux modes propres, $X = \\tfrac12\\left[(X+\\mathrm{i}P)+(X-\\mathrm{i}P)\\right]$, donc

<p>$$\begin{aligned} X(t) = \tfrac12\Big[&amp;\mathrm{e}^{-\mathrm{i}\omega t}(X+\mathrm{i}P)(0) \\ &amp;+ \mathrm{e}^{+\mathrm{i}\omega t}(X-\mathrm{i}P)(0)\Big] \end{aligned}$$</p>

Exactement deux fréquences. Au plus deux, car $\\mathcal L$ est de dimension $2$ et $\\mathcal D$ n'y a que deux valeurs propres. Au moins deux, car $X$ est réelle&nbsp;: une fonction réelle est égale à sa conjuguée, donc elle ne peut contenir $\\mu$ sans contenir $-\\mu$. Aucune observable réelle non constante n'a de fréquence unique.

Le prix d'une fréquence unique est donc de renoncer à la réalité. C'est la raison de fond pour laquelle $\\hat a$ n'est pas hermitien, et pour laquelle il n'apparaît jamais seul dans une grandeur physique.

</div>

Visuellement&nbsp;: $\\mathrm{Re}\\left(X-\\mathrm{i}P\\right) = X$, donc la valeur de $X$ est l'ombre de celle de $X-\\mathrm{i}P$.

<div class="schema"><div class="sch-wrap"><div class="sch-fig" style="--w:300px"><svg viewBox="86 18 224 210" role="img" aria-label="Huit instants régulièrement répartis sur le cercle des valeurs de X moins i P, et leur projection sur l'axe réel, entassée aux bords."><line x1="92" y1="100" x2="250" y2="100" stroke="#94A3B8" stroke-width="0.7"/><line x1="170" y1="24" x2="170" y2="178" stroke="#94A3B8" stroke-width="0.7"/><circle cx="170" cy="100" r="68" fill="none" stroke="#94A3B8" stroke-width="0.9" stroke-dasharray="4 3"/><line x1="238.0" y1="100.0" x2="238.0" y2="209" stroke="#94A3B8" stroke-width="0.6" stroke-dasharray="2 3"/><line x1="218.1" y1="51.9" x2="218.1" y2="209" stroke="#94A3B8" stroke-width="0.6" stroke-dasharray="2 3"/><line x1="170.0" y1="32.0" x2="170.0" y2="209" stroke="#94A3B8" stroke-width="0.6" stroke-dasharray="2 3"/><line x1="121.9" y1="51.9" x2="121.9" y2="209" stroke="#94A3B8" stroke-width="0.6" stroke-dasharray="2 3"/><line x1="102.0" y1="100.0" x2="102.0" y2="209" stroke="#94A3B8" stroke-width="0.6" stroke-dasharray="2 3"/><line x1="121.9" y1="148.1" x2="121.9" y2="209" stroke="#94A3B8" stroke-width="0.6" stroke-dasharray="2 3"/><line x1="170.0" y1="168.0" x2="170.0" y2="209" stroke="#94A3B8" stroke-width="0.6" stroke-dasharray="2 3"/><line x1="218.1" y1="148.1" x2="218.1" y2="209" stroke="#94A3B8" stroke-width="0.6" stroke-dasharray="2 3"/><circle cx="238.0" cy="100.0" r="5" fill="#004D80"/><circle cx="218.1" cy="51.9" r="3.5" fill="#004D80"/><circle cx="170.0" cy="32.0" r="3.5" fill="#004D80"/><circle cx="121.9" cy="51.9" r="3.5" fill="#004D80"/><circle cx="102.0" cy="100.0" r="3.5" fill="#004D80"/><circle cx="121.9" cy="148.1" r="3.5" fill="#004D80"/><circle cx="170.0" cy="168.0" r="3.5" fill="#004D80"/><circle cx="218.1" cy="148.1" r="3.5" fill="#004D80"/><line x1="102" y1="212" x2="238" y2="212" stroke="#334155" stroke-width="1.4"/><circle cx="238.0" cy="212" r="5" fill="#970E53"/><circle cx="218.1" cy="212" r="3.6" fill="#970E53"/><circle cx="170.0" cy="212" r="3.6" fill="#970E53"/><circle cx="121.9" cy="212" r="3.6" fill="#970E53"/><circle cx="102.0" cy="212" r="3.6" fill="#970E53"/><circle cx="121.9" cy="212" r="3.6" fill="#970E53"/><circle cx="170.0" cy="212" r="3.6" fill="#970E53"/><circle cx="218.1" cy="212" r="3.6" fill="#970E53"/></svg><span class="sch-l s" style="left:75.00%;top:39.05%;color:#64748B;font-size:0.8em">Re</span><span class="sch-l e" style="left:35.27%;top:4.76%;color:#64748B;font-size:0.8em">Im</span><span class="sch-l s" style="left:70.54%;top:32.38%;color:#334155;font-size:0.85em">$t=0$</span><span class="sch-l s" style="left:62.50%;top:10.48%;color:#004D80">$X-\mathrm{i}P$</span><span class="sch-l s" style="left:71.43%;top:92.38%;color:#970E53">$X$</span></div></div><p class="schema-cap">En bleu, la valeur de $X-\mathrm{i}P$ à huit instants également espacés&nbsp;: les points sont régulièrement répartis sur un cercle. En magenta, la valeur de $X$ aux mêmes instants, obtenue par projection sur l'axe réel&nbsp;: les points s'entassent aux bords. L'oscillation est l'ombre de la rotation.</p></div>


## Le poids, et pourquoi il est entier

<div class="bloc bloc-def">
<div class="bloc-titre">poids</div>

Une fonction $f$ non nulle sur le plan de phase a le **poids** $k$ si, le long du mouvement classique,

<p>$$f(t) = \mathrm{e}^{\mathrm{i}k\omega t}\,f(0)$$</p>

</div>

Le poids est le nombre de tours que fait la phase de $f$ pendant que le plan en fait un. Rien, pour l'instant, n'impose que ce nombre soit entier.

Les modes propres de la rotation donnent immédiatement&nbsp;:

<p>$$\begin{gathered} k\left(X-\mathrm{i}P\right) = +1 \\ k\left(X+\mathrm{i}P\right) = -1 \\ k(1) = 0 \end{gathered}$$</p>

<div class="bloc bloc-prop">
<div class="bloc-titre">additivité des poids</div>

Si $f$ a le poids $k_1$ et $g$ le poids $k_2$, alors $fg$ a le poids $k_1+k_2$.

</div>


<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>

$(fg)(t) = \\mathrm{e}^{\\mathrm{i}k_1\\omega t}f(0)\\cdot\\mathrm{e}^{\\mathrm{i}k_2\\omega t}g(0) = \\mathrm{e}^{\\mathrm{i}(k_1+k_2)\\omega t}(fg)(0)$.

</div>

En particulier $\\left(X-\\mathrm{i}P\\right)^n$ a le poids $n$&nbsp;: chaque facteur ajoute un tour.

<div class="bloc bloc-theo">
<div class="bloc-titre">quantification du poids</div>

Toute fonction de poids $k$ bien définie sur le plan de phase vérifie $k \\in \\mathbb Z$.

</div>


<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>

Prenons $t = T$. Le flot au temps $T$ est l'identité&nbsp;: chaque point du plan est revenu exactement à sa place. Or $f$ est une fonction du point&nbsp;; si le point n'a pas bougé, la valeur n'a pas changé. Donc, en tant que fonctions sur le plan, $f(T) = f(0)$.

La définition du poids donne par ailleurs $f(T) = \\mathrm{e}^{\\mathrm{i}k\\omega T}f(0) = \\mathrm{e}^{2\\pi\\mathrm{i}k}f(0)$.

Comme $f$ n'est pas identiquement nulle, $\\mathrm{e}^{2\\pi\\mathrm{i}k} = 1$, c'est-à-dire $k\\in\\mathbb Z$.

</div>

Cette démonstration n'utilise ni $\\hbar$, ni la mécanique quantique, ni même le hamiltonien sinon pour savoir que son flot est une rotation. Elle repose sur un seul fait&nbsp;: **une rotation de $2\\pi$ est l'identité**. C'est l'argument qui impose des indices entiers aux séries de Fourier, et qui quantifie le moment cinétique d'une particule sur un anneau.


<div class="encadre">
<div class="encadre-titre">Une remarque de vocabulaire</div>

Le verbe «&nbsp;quantifier&nbsp;» a deux sens&nbsp;: passer du classique au quantique, et obtenir un ensemble discret de valeurs. Nous venons d'obtenir le second sans faire le premier. Le caractère entier était déjà inscrit dans la forme du plan de phase classique.

</div>


## Le spectre

Il reste à transporter le poids côté quantique. Les opérateurs que nous manipulerons sont les quantifications de polynômes en $X$ et $P$, c'est-à-dire en $X+\\mathrm{i}P$ et $X-\\mathrm{i}P$&nbsp;: chaque monôme $(X-\\mathrm{i}P)^j\\,(X+\\mathrm{i}P)^l$ a le poids entier $j-l$.

<div class="bloc bloc-prop">
<div class="bloc-titre">traduction quantique du poids</div>

Un opérateur $\\hat O$ vérifie $\\hat O(t) = \\mathrm{e}^{\\mathrm{i}k\\omega t}\\hat O$ en représentation de Heisenberg si et seulement si

<p>$$\left[\hat H, \hat O\right] = k\,\hbar\omega\,\hat O$$</p>

c'est-à-dire

<p>$$[\hat N,\hat O] = k\,\hat O$$</p>

</div>


<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>

En représentation de Heisenberg, $\\hat O(t) = \\mathrm{e}^{\\mathrm{i}\\hat Ht/\\hbar}\\,\\hat O\\,\\mathrm{e}^{-\\mathrm{i}\\hat Ht/\\hbar}$. Chaque exponentielle se dérive en faisant descendre $\\pm\\,\\mathrm{i}\\hat H/\\hbar$&nbsp;:

<p>$$\frac{\mathrm{d}\hat O}{\mathrm{d}t} = \frac{\mathrm{i}}{\hbar}\,\mathrm{e}^{\mathrm{i}\hat Ht/\hbar}\,\big[\hat H,\hat O\big]\,\mathrm{e}^{-\mathrm{i}\hat Ht/\hbar}$$</p>

En $t=0$ les exponentielles valent l'identité&nbsp;: $\\left.\\dot{\\hat O}\\right|_0 = \\frac{\\mathrm{i}}{\\hbar}\\left[\\hat H,\\hat O\\right]$.

L'autre écriture, $\\hat O(t) = \\mathrm{e}^{\\mathrm{i}k\\omega t}\\hat O$, donne $\\left.\\dot{\\hat O}\\right|_0 = \\mathrm{i}k\\omega\\,\\hat O$.

L'identification fournit $\\left[\\hat H,\\hat O\\right] = k\\hbar\\omega\\,\\hat O$. Réciproquement, cette relation fait de $\\hat O(t)$ la solution de $\\dot{\\hat O} = \\mathrm{i}k\\omega\\hat O$ avec $\\hat O(0)=\\hat O$, solution unique et égale à $\\mathrm{e}^{\\mathrm{i}k\\omega t}\\hat O$.

Enfin $\\frac12$ commute avec tout, donc $\\left[\\hat H,\\hat O\\right] = \\hbar\\omega\\left[\\hat N,\\hat O\\right]$, d'où $\\left[\\hat N,\\hat O\\right] = k\\hat O$.

</div>

Pour $\\hat O = \\hat a^\\dagger$ on retrouve $[\\hat N,\\hat a^\\dagger] = +\\hat a^\\dagger$, donc $k=+1$&nbsp;; pour $\\hat O = \\hat a$, $k=-1$. **Les commutateurs de départ ne sont rien d'autre que l'énoncé des poids.**

<div class="bloc bloc-prop">
<div class="bloc-titre">règle de sélection</div>

Si $\\hat N|\\nu\\rangle = \\nu|\\nu\\rangle$ et si $\\hat O$ a le poids $k$, alors $\\hat O|\\nu\\rangle$ est nul ou vecteur propre de $\\hat N$ pour la valeur propre $\\nu+k$.

</div>


<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>

$\\hat N\\hat O = \\hat O\\hat N + [\\hat N,\\hat O] = \\hat O\\hat N + k\\hat O$, donc

<p>$$\hat N\left(\hat O|\nu\rangle\right) = (\nu+k)\left(\hat O|\nu\rangle\right)$$</p>

</div>

Les poids étant entiers, les valeurs propres de $\\hat N$ ne peuvent se relier que par des sauts entiers. Reste à savoir lesquelles sont atteintes.

<div class="bloc bloc-theo">
<div class="bloc-titre">spectre de $\hat N$</div>

Le spectre de $\\hat N$ est $\\mathbb N$&nbsp;: les valeurs propres de $\\hat N$ sont exactement les entiers naturels.


</div>


<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>

Soit $|\\nu\\rangle$ un vecteur propre normé de $\\hat N$. Alors

<p>$$\left\lVert \hat a|\nu\rangle\right\rVert^2 = \langle\nu|\hat a^\dagger\hat a|\nu\rangle = \nu$$</p>

et

<p>$$\left\lVert \hat a^\dagger|\nu\rangle\right\rVert^2 = \langle\nu|\hat a\hat a^\dagger|\nu\rangle = \nu+1$$</p>

la seconde égalité utilisant $\\hat a\\hat a^\\dagger = \\hat N + 1$. La première impose déjà $\\nu \\geqslant 0$.

Si $\\nu > 0$, alors $\\hat a|\\nu\\rangle \\neq 0$, et c'est par la règle de sélection ($k=-1$) un vecteur propre pour $\\nu-1$. On peut donc descendre tant que la valeur propre reste strictement positive.

Supposons $\\nu \\notin \\mathbb N$. Aucune des valeurs $\\nu, \\nu-1, \\nu-2, \\dots$ n'est nulle, la descente ne s'arrête jamais et atteint des valeurs propres négatives&nbsp;: contradiction. Donc $\\nu \\in \\mathbb N$.

En descendant $\\nu$ fois on obtient un vecteur propre pour la valeur $0$, et la seconde égalité montre que $\\hat a^\\dagger$ ne l'annule jamais&nbsp;: toutes les valeurs entières sont atteintes.

</div>

Avec $\\hat H = \\hbar\\omega\\left(\\hat N+\\frac12\\right)$&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">niveaux d'énergie</div>

<p>$$E_n = \hbar\omega\left(n+\frac12\right), \qquad n\in\mathbb N$$</p>

</div>

L'écart vaut $\\hbar\\omega$ parce que $\\omega$ est la vitesse de rotation du plan de phase, que $\\hbar$ convertit une fréquence en énergie, et que le seul nombre autorisé entre les deux est un entier.


## L'horloge interne

$|n\\rangle$ est un état propre de $\\hat H$. En reportant $|\\psi(t)\\rangle = c(t)|n\\rangle$ dans $\\mathrm{i}\\hbar\\,\\partial_t|\\psi\\rangle = \\hat H|\\psi\\rangle$, il vient $\\mathrm{i}\\hbar\\,\\dot c = E_n c$, donc $c(t) = \\mathrm{e}^{-\\mathrm{i}E_nt/\\hbar}$. La phase de l'état tourne donc à la vitesse $E_n/\\hbar = \\left(n+\\frac12\\right)\\omega$.

Le plan de phase, lui, tourne à $\\omega$ pour tous les états sans exception.

| rotation | vitesse | dépend de $n$&nbsp;? |
|:---:|:---:|:---:|
| le plan de phase | $\\omega$ | non, isochronisme |
| la phase de l'état | $\\left(n+\\frac12\\right)\\omega$ | oui, linéairement |


<div class="bloc bloc-prop">
<div class="bloc-titre">horloge interne</div>

Pendant que le plan de phase fait un tour, la phase de $|n\\rangle$ en fait $n+\\frac12$. $\\hat a^\\dagger$ n'accélère pas le plan&nbsp;: il ajoute **un tour d'horloge par tour de plan**.

</div>


Le $\\frac12$ vient de l'ordre des facteurs, qui n'existe pas côté classique&nbsp;:

<p>$$\begin{aligned} \tfrac12\left(\hat X^2+\hat P^2\right) &amp;= \tfrac12\left(\hat a^\dagger \hat a + \hat a\hat a^\dagger\right) \\ &amp;= \hat a^\dagger \hat a + \tfrac12\,[\hat a,\hat a^\dagger] \end{aligned}$$</p>

C'est la moitié du commutateur canonique. Identique pour tous les niveaux, il ne participe à aucun écart.


## La représentation de Bargmann

Un point du plan de phase est un couple de réels, donc un nombre complexe. Sa coordonnée naturelle est

<p>$$\alpha = \frac{X+\mathrm{i}P}{\sqrt2}, \qquad \bar\alpha = \frac{X-\mathrm{i}P}{\sqrt2}$$</p>

<div class="bloc bloc-prop">
<div class="bloc-titre">coordonnée complexe</div>

$\\hat a$ est la quantification de la **coordonnée complexe du plan de phase**, et $\\hat a^\\dagger$ celle de sa conjuguée.

</div>

Les définitions de départ ne font donc que nommer la coordonnée du plan et sa conjuguée. Le module $|\\alpha|$ est le rayon de l'orbite, l'argument la position sur l'orbite, et le mouvement classique s'écrit $\\alpha(t)=\\mathrm{e}^{-\\mathrm{i}\\omega t}\\alpha(0)$.

Notons $z$ la coordonnée de poids $+1$, c'est-à-dire $z = \\bar\\alpha \\propto X-\\mathrm{i}P$. La fonction $z^n$ a le poids $n$, et son argument fait $n$ tours quand $z$ parcourt un cercle, puisque $\\arg\\left(z^n\\right)=n\\arg z$. Étiquetons donc la base de Fock par les monômes&nbsp;:

<p>$$|n\rangle \longleftrightarrow \frac{z^n}{\sqrt{n!}}$$</p>

Ce n'est qu'un changement de nom, sans aucune hypothèse. Voyons ce que deviennent les opérateurs.

<div class="bloc bloc-prop">
<div class="bloc-titre">représentation de Bargmann</div>

<p>$$\begin{gathered} \hat a^\dagger = \times\,z \qquad \hat a = \frac{\partial}{\partial z} \\ \hat N = z\,\frac{\partial}{\partial z} \end{gathered}$$</p>

</div>


<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>

De $\\hat a^\\dagger|n\\rangle = \\sqrt{n+1}\\,|n+1\\rangle$&nbsp;:

<p>$$\begin{aligned} \frac{z^n}{\sqrt{n!}} &amp;\longmapsto \sqrt{n+1}\,\frac{z^{n+1}}{\sqrt{(n+1)!}} \\ &amp;= \frac{z^{n+1}}{\sqrt{n!}} = z\cdot\frac{z^n}{\sqrt{n!}} \end{aligned}$$</p>

De $\\hat a|n\\rangle = \\sqrt{n}\\,|n-1\\rangle$&nbsp;:

<p>$$\begin{aligned} \frac{z^n}{\sqrt{n!}} &amp;\longmapsto \sqrt{n}\,\frac{z^{n-1}}{\sqrt{(n-1)!}} \\ &amp;= \frac{n\,z^{n-1}}{\sqrt{n!}} = \frac{\partial}{\partial z}\frac{z^n}{\sqrt{n!}} \end{aligned}$$</p>

Enfin $\\hat N = \\hat a^\\dagger\\hat a = z\\,\\partial_z$.

</div>

<div class="encadre">
<div class="encadre-titre">Le commutateur canonique est la règle de Leibniz</div>

Dériver un produit $zf$ fait tomber exactement un facteur $z$&nbsp;: $\\partial_z(zf) = f + z\\,\\partial_z f$, c'est-à-dire $\\left[\\partial_z, \\times z\\right] = \\mathrm{id}$. La relation $[\\hat a,\\hat a^\\dagger]=1$ n'est rien d'autre que cette formule de dérivation du lycée.

</div>

Un état quelconque $|\\psi\\rangle = \\sum_n c_n|n\\rangle$ devient $f(z) = \\sum_n c_n z^n/\\sqrt{n!}$&nbsp;: le développement sur les niveaux d'énergie **est** le développement en série entière, et $c_n$ est à la fois l'amplitude de trouver $n$ quanta et, au facteur $1/\\sqrt{n!}$ près, le $n$-ième coefficient de Taylor de $f$.

$\\hat N = z\\partial_z$ est l'opérateur d'Euler&nbsp;: il rend le degré. Degré, enroulement, poids, nombre de quanta&nbsp;: un seul entier, quatre noms.

### Le plancher est topologique

Les fonctions ainsi obtenues ne comportent que des puissances positives ou nulles de $z$. Ce n'est pas une restriction arbitraire&nbsp;: un terme en $z^{-1}$ exploserait à l'origine, qui est un point parfaitement ordinaire du plan de phase.

<div class="bloc bloc-prop">
<div class="bloc-titre">plancher</div>

L'enroulement d'un état est son degré, donc positif ou nul&nbsp;: **aucun état ne peut avoir un poids négatif.**

</div>

C'est ce qui rend la dérivée obligatoire. Une opération qui baisse le poids d'une unité en préservant la régularité devrait envoyer la constante sur un objet régulier de poids $-1$&nbsp;; il n'en existe pas, donc elle annule la constante. La division par $z$ ne l'annule pas, elle fabrique le pôle interdit&nbsp;; la dérivation l'annule d'office, $\\partial_z 1 = 0$.

Le plancher obtenu plus haut par la positivité de $\\hat N$ reçoit ainsi une seconde lecture&nbsp;: on ne descend pas en dessous de zéro tour parce qu'il n'existe pas de motif régulier faisant un nombre négatif de tours.

Corollaire&nbsp;: $\\hat a$ et $\\hat a^\\dagger$ ne peuvent pas être unitaires, même après normalisation. $\\hat a$ annule le vide, il n'est donc pas injectif&nbsp;; $\\hat a^\\dagger$ n'atteint jamais le vide, il n'est donc pas surjectif. Sur une échelle infinie dans les deux sens, un décalage d'un cran serait unitaire&nbsp;: c'est le plancher qui l'en empêche.

<div class="dyn-fig">
<div class="fig-titre">Un motif qui fait $n$ tours</div>
<div class="oh-enroul"></div>
<p class="dyn-cap">Le disque représente la fonction $z^n$ sur le plan de phase&nbsp;: la teinte donne son argument, l'intensité son module, éventuellement pondéré par la gaussienne du vide $\mathrm{e}^{-|z|^2/2}$. Le plan tourne d'un bloc, dans le sens horaire. Sous le petit anneau fixe, la teinte fait $n$ tours pendant que le plan en fait un&nbsp;: c'est l'enroulement. Le cercle pointillé est l'orbite classique de même énergie, de rayon $\sqrt{2n+1}$. Le demi-tour supplémentaire de l'horloge, commun à tous les niveaux, n'est pas représenté.</p>
</div>


## Le rayon de l'orbite

Comparons enfin le niveau $n$ à l'orbite classique de même énergie.

<div class="bloc bloc-prop">
<div class="bloc-titre">action d'une période</div>

Pour l'oscillateur harmonique, $\\displaystyle\\oint p\\,\\mathrm{d}x = E\\,T$.

</div>


<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>

Avec $x(t) = A\\cos\\omega t$, $p = m\\dot x = -m\\omega A\\sin\\omega t$ et $E = \\frac12 m\\omega^2A^2$&nbsp;:

<p>$$\begin{aligned} \oint p\,\mathrm{d}x &amp;= \int_0^T p\,\dot x\,\mathrm{d}t \\ &amp;= \int_0^T m\omega^2A^2\sin^2(\omega t)\,\mathrm{d}t \\ &amp;= m\omega^2A^2\,\frac{T}{2} = E\,T \end{aligned}$$</p>

</div>

Divisons par $h$. Le même nombre se lit de trois façons.

**Une aire.** $\\oint p\\,\\mathrm{d}x$ est l'aire enfermée par l'orbite dans le plan $(x,p)$. Le quotient par $h$ compte donc les cellules d'aire $h$ contenues dans l'orbite.

**Un décompte de longueurs d'onde.** La longueur d'onde de de Broglie locale vaut $\\lambda(x) = h/|p(x)|$, donc

<p>$$\oint \frac{\mathrm{d}x}{\lambda(x)} = \frac{1}{h}\oint |p|\,\mathrm{d}x = \frac{1}{h}\oint p\,\mathrm{d}x$$</p>

C'est la même intégrale. Le trajet spatial aller-retour entre les points de rebroussement est exactement un tour dans le plan de phase&nbsp;: l'aller est la branche $p>0$, le retour la branche $p<0$. **L'aire dans l'espace des phases n'est pas l'analogue du décompte spatial, elle en est la valeur.**

<div class="schema"><div class="sch-wrap"><div class="sch-fig" style="--w:280px"><svg viewBox="74 12 216 216" role="img" aria-label="Un tour dans le plan de phase correspond à un aller-retour sur le segment spatial."><defs><marker id="oh-a6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M2 1L8 5L2 9" fill="none" stroke="#970E53" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></marker><marker id="oh-a7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M2 1L8 5L2 9" fill="none" stroke="#004D80" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></marker></defs><line x1="80" y1="80" x2="222" y2="80" stroke="#94A3B8" stroke-width="0.8"/><line x1="150" y1="18" x2="150" y2="142" stroke="#94A3B8" stroke-width="0.8"/><path d="M98 80 A52 52 0 0 1 202 80" fill="none" stroke="#970E53" stroke-width="2.2" marker-end="url(#oh-a6)"/><path d="M202 80 A52 52 0 0 1 98 80" fill="none" stroke="#004D80" stroke-width="2.2" marker-end="url(#oh-a7)"/><line x1="98" y1="80" x2="98" y2="196" stroke="#94A3B8" stroke-width="0.7" stroke-dasharray="3 3"/><line x1="202" y1="80" x2="202" y2="196" stroke="#94A3B8" stroke-width="0.7" stroke-dasharray="3 3"/><line x1="98" y1="196" x2="202" y2="196" stroke="#334155" stroke-width="1.4"/><polyline points="98.0,196.0 98.4,195.9 98.9,195.7 99.3,195.5 99.7,195.3 100.2,195.0 100.6,194.7 101.0,194.4 101.5,194.0 101.9,193.6 102.3,193.2 102.8,192.8 103.2,192.4 103.6,192.0 104.1,191.6 104.5,191.1 104.9,190.7 105.4,190.3 105.8,189.9 106.2,189.5 106.7,189.1 107.1,188.7 107.5,188.4 108.0,188.1 108.4,187.8 108.8,187.6 109.3,187.4 109.7,187.2 110.1,187.1 110.6,187.0 111.0,187.0 111.4,187.0 111.9,187.1 112.3,187.3 112.7,187.5 113.2,187.8 113.6,188.1 114.0,188.5 114.5,188.9 114.9,189.4 115.3,190.0 115.8,190.6 116.2,191.2 116.6,191.9 117.1,192.7 117.5,193.5 117.9,194.2 118.4,195.1 118.8,195.9 119.2,196.7 119.7,197.6 120.1,198.4 120.5,199.2 121.0,200.0 121.4,200.8 121.8,201.5 122.3,202.2 122.7,202.8 123.1,203.4 123.6,203.8 124.0,204.2 124.4,204.6 124.9,204.8 125.3,204.9 125.7,205.0 126.2,205.0 126.6,204.8 127.0,204.6 127.5,204.2 127.9,203.8 128.3,203.3 128.8,202.7 129.2,202.0 129.6,201.3 130.1,200.5 130.5,199.6 130.9,198.7 131.4,197.7 131.8,196.8 132.2,195.8 132.7,194.8 133.1,193.8 133.5,192.9 134.0,192.0 134.4,191.1 134.8,190.3 135.3,189.5 135.7,188.9 136.1,188.3 136.6,187.8 137.0,187.5 137.4,187.2 137.9,187.0 138.3,187.0 138.7,187.1 139.2,187.3 139.6,187.6 140.0,188.0 140.5,188.5 140.9,189.1 141.3,189.9 141.8,190.7 142.2,191.5 142.6,192.4 143.1,193.4 143.5,194.4 143.9,195.5 144.4,196.5 144.8,197.6 145.2,198.6 145.7,199.6 146.1,200.5 146.5,201.4 147.0,202.2 147.4,202.9 147.8,203.5 148.3,204.0 148.7,204.5 149.1,204.8 149.6,204.9 150.0,205.0 150.4,204.9 150.9,204.8 151.3,204.5 151.7,204.0 152.2,203.5 152.6,202.9 153.0,202.2 153.5,201.4 153.9,200.5 154.3,199.6 154.8,198.6 155.2,197.6 155.6,196.5 156.1,195.5 156.5,194.4 156.9,193.4 157.4,192.4 157.8,191.5 158.2,190.7 158.7,189.9 159.1,189.1 159.5,188.5 160.0,188.0 160.4,187.6 160.8,187.3 161.3,187.1 161.7,187.0 162.1,187.0 162.6,187.2 163.0,187.5 163.4,187.8 163.9,188.3 164.3,188.9 164.7,189.5 165.2,190.3 165.6,191.1 166.0,192.0 166.5,192.9 166.9,193.8 167.3,194.8 167.8,195.8 168.2,196.8 168.6,197.7 169.1,198.7 169.5,199.6 169.9,200.5 170.4,201.3 170.8,202.0 171.2,202.7 171.7,203.3 172.1,203.8 172.5,204.2 173.0,204.6 173.4,204.8 173.8,205.0 174.3,205.0 174.7,204.9 175.1,204.8 175.6,204.6 176.0,204.2 176.4,203.8 176.9,203.4 177.3,202.8 177.7,202.2 178.2,201.5 178.6,200.8 179.0,200.0 179.5,199.2 179.9,198.4 180.3,197.6 180.8,196.7 181.2,195.9 181.6,195.1 182.1,194.2 182.5,193.5 182.9,192.7 183.4,191.9 183.8,191.2 184.2,190.6 184.7,190.0 185.1,189.4 185.5,188.9 186.0,188.5 186.4,188.1 186.8,187.8 187.3,187.5 187.7,187.3 188.1,187.1 188.6,187.0 189.0,187.0 189.4,187.0 189.9,187.1 190.3,187.2 190.7,187.4 191.2,187.6 191.6,187.8 192.0,188.1 192.5,188.4 192.9,188.7 193.3,189.1 193.8,189.5 194.2,189.9 194.6,190.3 195.1,190.7 195.5,191.1 195.9,191.6 196.4,192.0 196.8,192.4 197.2,192.8 197.7,193.2 198.1,193.6 198.5,194.0 199.0,194.4 199.4,194.7 199.8,195.0 200.3,195.3 200.7,195.5 201.1,195.7 201.6,195.9 202.0,196.0" fill="none" stroke="#006C65" stroke-width="1.6"/></svg><span class="sch-l s" style="left:70.37%;top:31.48%;color:#334155">$x$</span><span class="sch-l s" style="left:37.96%;top:1.39%;color:#334155">$p$</span><span class="sch-l s" style="left:55.56%;top:10.19%;color:#970E53">aller, $p&gt;0$</span><span class="sch-l s" style="left:55.56%;top:53.70%;color:#004D80">retour, $p&lt;0$</span><span class="sch-l" style="left:11.11%;top:94.44%;color:#334155">$-A$</span><span class="sch-l" style="left:59.26%;top:94.44%;color:#334155">$+A$</span></div></div><p class="schema-cap">En haut, l'orbite dans le plan $(x,p)$&nbsp;; en bas, le trajet spatial entre les points de rebroussement $-A$ et $+A$. Un tour en haut est un aller-retour en bas. En vert, une onde dont la longueur d'onde locale vaut $h/|p|$&nbsp;: elle est plus courte au centre, où l'impulsion est la plus grande.</p></div>

**Un décompte de tours.** Avec $\\oint p\\,\\mathrm{d}x = ET$&nbsp;:

<p>$$\frac{1}{h}\oint p\,\mathrm{d}x = \frac{ET}{h} = \frac{E/\hbar}{2\pi/T}$$</p>

soit le rapport de la vitesse de l'horloge interne à celle du plan.

<div class="bloc bloc-prop">
<div class="bloc-titre">trois décomptes</div>

Les trois décomptes coïncident et valent $\\dfrac{E_n}{\\hbar\\omega} = n+\\dfrac12$. Chaque niveau ajoute une cellule d'aire $h$ à l'orbite, une longueur d'onde de de Broglie au trajet spatial, et un tour d'horloge par tour de plan&nbsp;: trois énoncés d'un seul fait.

</div>

Reste à convertir en rayon. L'aire vaut $h\\left(n+\\frac12\\right)$&nbsp;; en variables réduites l'orbite est un cercle de rayon $R$, et $\\mathrm{d}x\\,\\mathrm{d}p = \\hbar\\,\\mathrm{d}X\\,\\mathrm{d}P$ donne une aire physique $\\hbar\\pi R^2$. D'où $\\pi R^2 = 2\\pi\\left(n+\\frac12\\right)$, soit

<p>$$R_n = \sqrt{2n+1}$$</p>

<div class="schema"><div class="sch-wrap"><div class="sch-fig" style="--w:250px"><svg viewBox="12 6 226 234" role="img" aria-label="Cercles concentriques de rayons racine de 2n plus 1, séparés par des anneaux de même aire."><path fill-rule="evenodd" fill="#F2B566" opacity="0.55" d="M40 125 a85 85 0 1 0 170 0 a85 85 0 1 0 -170 0 Z M59 125 a66 66 0 1 1 132 0 a66 66 0 1 1 -132 0 Z"/><line x1="15" y1="125" x2="235" y2="125" stroke="#94A3B8" stroke-width="0.7"/><line x1="125" y1="12" x2="125" y2="238" stroke="#94A3B8" stroke-width="0.7"/><circle cx="125" cy="125" r="38.0" fill="none" stroke="#004D80" stroke-width="1.1"/><circle cx="125" cy="125" r="65.8" fill="none" stroke="#004D80" stroke-width="1.1"/><circle cx="125" cy="125" r="85.0" fill="none" stroke="#004D80" stroke-width="1.1"/><circle cx="125" cy="125" r="100.5" fill="none" stroke="#004D80" stroke-width="1.1"/></svg><span class="sch-l" style="left:50.00%;top:34.62%;color:#004D80;font-size:0.8em;background:#fff;padding:1px 3px">0</span><span class="sch-l" style="left:50.00%;top:22.73%;color:#004D80;font-size:0.8em;background:#fff;padding:1px 3px">1</span><span class="sch-l" style="left:50.00%;top:14.54%;color:#004D80;font-size:0.8em;background:#fff;padding:1px 3px">2</span><span class="sch-l" style="left:50.00%;top:7.89%;color:#004D80;font-size:0.8em;background:#fff;padding:1px 3px">3</span><span class="sch-l" style="left:23.27%;top:70.21%;color:#9A5B05">$h$</span></div></div><p class="schema-cap">Les orbites des niveaux $n=0$ à $3$ (numérotées sur l'axe vertical), de rayons $\sqrt{2n+1}$. Chaque anneau compris entre deux orbites voisines a la même aire $h$ (l'anneau coloré en est un exemple)&nbsp;: c'est l'aire, et non le rayon ni la circonférence, qui augmente d'une quantité constante, si bien que les cercles se resserrent.</p></div>

Le rayon croît en $\\sqrt n$ et les cercles se resserrent&nbsp;: c'est l'**aire** qui est le compteur linéaire. La deuxième lecture le fait voir&nbsp;: quand l'orbite grandit, le trajet s'allonge mais l'impulsion augmente, donc la longueur d'onde raccourcit. Les deux effets se multiplient, et le décompte croît comme $R^2$.

Le vide enferme l'aire $h/2$, soit $R_0 = 1$. L'origine du plan, où le système serait au repos exact, est exclue par $\\hat N \\geqslant 0$, elle-même reflet de $\\Delta X\\,\\Delta P \\geqslant \\frac12$.


## Bilan

1. Le flot classique est une rotation rigide du plan de phase, à vitesse $\\omega$ indépendante de l'orbite, et qui vaut l'identité après un tour.
2. Diagonaliser ce flot sur les fonctions linéaires donne $X\\pm\\mathrm{i}P$&nbsp;: ce sont les fonctions classiques associées à $\\hat a$ et $\\hat a^\\dagger$, et aussi la coordonnée complexe du plan et sa conjuguée.
3. Le poids d'une fonction est le nombre de tours de sa phase par tour de plan. Les poids s'additionnent quand on multiplie.
4. Une rotation de $2\\pi$ étant l'identité, une fonction bien définie sur le plan revient sur elle-même&nbsp;: son poids est entier. C'est le seul argument non trivial, et il est topologique.
5. Un opérateur de poids $k$ décale la valeur propre de $\\hat N$ de $k$&nbsp;; la positivité de $\\hat N$ force le spectre à être $\\mathbb N$, donc $E_n = \\hbar\\omega\\left(n+\\frac12\\right)$.
6. L'état $|n\\rangle$ est le monôme $z^n$, d'enroulement $n$&nbsp;; $\\hat a^\\dagger$ multiplie par $z$, $\\hat a$ dérive, et le commutateur canonique est la règle de Leibniz.
7. Un enroulement négatif exigerait un pôle&nbsp;: le plancher est topologique autant qu'algébrique.
8. L'action $\\oint p\\,\\mathrm{d}x = ET$ compte simultanément les cellules d'aire $h$, les longueurs d'onde de de Broglie et les tours d'horloge&nbsp;; le rayon suit en $\\sqrt{2n+1}$.

L'énergie n'est pas la grandeur première. La grandeur première est un entier topologique&nbsp;; $\\omega$ vient de la géométrie du flot, $\\hbar$ de la conversion, et $E = \\hbar\\omega\\,n$ à un décalage près.
 


<script src="/js/legendes.js"></script>
<script src="/js/dynsys.js"></script>
<script src="/js/oh.js"></script>
