+++
title = "L'origine du moment d'une force"
date = 2026-12-01T10:00:00+01:00
weight = 2
csscommun = ["maths.css"]
+++

<style>
.bloc-def > .bloc-titre::before { content: "Définition ("; }
.bloc-prop > .bloc-titre::before { content: "Propriété ("; }
.bloc-theo > .bloc-titre::before { content: "Théorème ("; }
.bloc-titre::after { content: ")"; }
.tableau-large
{
    overflow-x: auto;
}
.tableau-large table
{
    width: auto;
    min-width: 34rem;
    margin: 0 auto;
}
@media (max-width: 480px)
{
    #body-inner .anchor { display: none; }
}
</style>

# L'origine du moment d'une force

Une porte, deux poussées de même intensité. La première, près des gonds, la fait à peine bouger. La seconde, à la poignée, la lance.

<div class="schema"><div class="sch-wrap" style="align-items:flex-start"><div class="sch-card" style="--w:240px"><p class="sch-h">Près des gonds</p><div class="sch-fig" style="--w:240px"><svg viewBox="0 0 240 140" role="img" aria-label="Une porte vue de dessus, poussée à une distance d du gond"><defs><marker id="pt0" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#64748B"/></marker></defs><line x1="24" y1="88" x2="216" y2="88" stroke="#94A3B8" stroke-width="7" stroke-linecap="round"/><circle cx="24" cy="88" r="5.5" fill="#475569" stroke="#fff" stroke-width="1.5"/><defs><marker id="cpf0" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#970E53"/></marker></defs><line x1="66" y1="82" x2="66" y2="32.7" stroke="#970E53" stroke-width="2.4" marker-end="url(#cpf0)"/><line x1="24" y1="114" x2="66" y2="114" stroke="#94A3B8" stroke-width="1.3"/><line x1="24" y1="109" x2="24" y2="119" stroke="#94A3B8" stroke-width="1.3"/><line x1="66" y1="109" x2="66" y2="119" stroke="#94A3B8" stroke-width="1.3"/></svg><span class="sch-l s" style="left:33.33%;top:21.43%;color:#970E53">$\vec F$</span><span class="sch-l" style="left:18.75%;top:92.86%;color:#64748B">$d$</span><span class="sch-l" style="left:10.00%;top:50.00%;color:#64748B">gond</span></div><p class="sch-n">la porte bouge à peine</p></div><div class="sch-card" style="--w:240px"><p class="sch-h">À la poignée</p><div class="sch-fig" style="--w:240px"><svg viewBox="0 0 240 140" role="img" aria-label="Une porte vue de dessus, poussée à une distance d du gond"><defs><marker id="pt1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#64748B"/></marker></defs><line x1="24" y1="88" x2="216" y2="88" stroke="#94A3B8" stroke-width="7" stroke-linecap="round"/><circle cx="24" cy="88" r="5.5" fill="#475569" stroke="#fff" stroke-width="1.5"/><defs><marker id="cpf1" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#970E53"/></marker></defs><line x1="206" y1="82" x2="206" y2="32.7" stroke="#970E53" stroke-width="2.4" marker-end="url(#cpf1)"/><line x1="24" y1="114" x2="206" y2="114" stroke="#94A3B8" stroke-width="1.3"/><line x1="24" y1="109" x2="24" y2="119" stroke="#94A3B8" stroke-width="1.3"/><line x1="206" y1="109" x2="206" y2="119" stroke="#94A3B8" stroke-width="1.3"/></svg><span class="sch-l s" style="left:91.67%;top:21.43%;color:#970E53">$\vec F$</span><span class="sch-l" style="left:47.92%;top:92.86%;color:#64748B">$d$</span><span class="sch-l" style="left:10.00%;top:50.00%;color:#64748B">gond</span></div><p class="sch-n">la porte tourne vite</p></div></div><p class="schema-cap">Deux poussées de même intensité sur une porte, à des distances $d$ différentes du gond.</p></div>

La somme des forces est la même dans les deux cas, et pour le mouvement d'ensemble, c'est tout ce qui compte&nbsp;: le théorème du centre d'inertie, $M\vec a\_G = \sum\vec F$, ne voit aucune différence. Il manque donc une grandeur qui dépende aussi du *point d'application*. Elle prend la forme d'un produit, le **moment d'une force** (les anglophones disent *torque*, et l'usage courant dit aussi «&nbsp;couple&nbsp;»&nbsp;; en français strict, un couple est autre chose, on le verra), avec une loi pour la rotation&nbsp;:

$$\mathcal M = J\\,\ddot\theta,\qquad\text{où } \mathcal M = rF \text{ et } J = \sum m r^2.$$

Cette loi est présentée comme une conséquence des lois de Newton. Elle l'est, mais la démonstration habituelle contient un pas que rien ne justifie («&nbsp;multiplions par $r$&nbsp;»), et une hypothèse sur les forces internes qu'elle n'énonce presque jamais.

## Une masse&nbsp;: un calcul qui ne prouve rien

Une masse $m$ est fixée au bout d'une tige sans masse, de longueur $r$, qui pivote autour d'un point $O$. On la pousse avec une force $F$ perpendiculaire à la tige. La tige fournit la force radiale qui garde la masse sur son cercle, et rien d'autre&nbsp;; reste la direction tangentielle.

<div class="schema"><div class="sch-wrap"><div class="sch-fig" style="--w:300px"><svg viewBox="0 0 300 150" role="img" aria-label="Une masse au bout d'une tige, poussée perpendiculairement à la tige"><defs><marker id="um" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#64748B"/></marker></defs><polygon points="34,62 25,78 43,78" fill="#CBD5E1" stroke="#475569" stroke-width="1.4"/><circle cx="34" cy="62" r="4" fill="#475569" stroke="#fff" stroke-width="1.2"/><line x1="34" y1="62" x2="236" y2="62" stroke="#475569" stroke-width="2.6"/><circle cx="236" cy="62" r="12" fill="#0B4F7C" stroke="#fff" stroke-width="1.6"/><defs><marker id="cpf" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#970E53"/></marker></defs><line x1="236" y1="48" x2="236" y2="12.7" stroke="#970E53" stroke-width="2.4" marker-end="url(#cpf)"/><defs><marker id="cpt" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#006C65"/></marker></defs><line x1="222" y1="62" x2="150.7" y2="62" stroke="#006C65" stroke-width="2.4" marker-end="url(#cpt)"/><line x1="34" y1="122" x2="236" y2="122" stroke="#94A3B8" stroke-width="1.3"/><line x1="34" y1="117" x2="34" y2="127" stroke="#94A3B8" stroke-width="1.3"/><line x1="236" y1="117" x2="236" y2="127" stroke="#94A3B8" stroke-width="1.3"/></svg><span class="sch-l s" style="left:82.67%;top:10.67%;color:#970E53">$\vec F$</span><span class="sch-l" style="left:60.67%;top:29.33%;color:#006C65">tige</span><span class="sch-l" style="left:11.33%;top:64.00%;color:#64748B">$O$</span><span class="sch-l" style="left:45.00%;top:93.33%;color:#64748B">$r$</span><span class="sch-l s" style="left:80.00%;top:57.33%;color:#0B4F7C">$m$</span></div></div><p class="schema-cap">Une masse au bout d'une tige sans masse, poussée perpendiculairement à la tige. La tige exerce sur elle une force radiale.</p></div>

Dans cette direction, le principe fondamental de la dynamique s'écrit $F = m\\,a\_{\mathrm t}$, et l'accélération tangentielle vaut $a\_{\mathrm t} = r\ddot\theta$, où $\ddot\theta$ est l'accélération angulaire. L'usage est alors de multiplier les deux membres par $r$&nbsp;:

$$rF = m r^2\\,\ddot\theta,$$

puis on baptise chaque morceau&nbsp;: $\mathcal M = rF$ est le moment de la force, $J = mr^2$ est le moment d'inertie, et $\mathcal M = J\ddot\theta$ est la loi de rotation.

Rien, dans ce calcul, n'oblige à multiplier par $r$. On pouvait écrire $F = (mr)\\,\ddot\theta$, avec un «&nbsp;moment&nbsp;» égal à $F$ et une «&nbsp;inertie&nbsp;» égale à $mr$, ou multiplier par $r^2$. Les trois écritures sont équivalentes. Pour une seule masse, la loi $F = ma$ décrit déjà tout, et la loi de rotation n'en est qu'une réécriture, sans contenu nouveau. Tout cela paraît ainsi bien arbitraire. Mais avec au moins deux masses (un objet dont les morceaux agissent les uns sur les autres) la recette consistant à multiplier par $r$ s'impose réellement.

## Deux masses&nbsp;: la généralisation naïve

Ajoutons donc une seconde masse. Deux masses $m\_1$ et $m\_2$ sont fixées sur la même tige, à des distances $r\_1 < r\_2$ du pivot, et la force $F$ pousse la seconde, perpendiculairement à la tige. Pour que l'ensemble tourne en restant aligné, la première masse doit accélérer elle aussi, donc la tige doit lui fournir une force tangentielle $T$. Par le principe des actions réciproques, la première masse exerce alors $-T$ sur la seconde.

<div class="schema"><div class="sch-wrap"><div class="sch-fig" style="--w:340px"><svg viewBox="0 0 340 215" role="img" aria-label="Deux masses alignées avec le pivot, avec des forces internes tangentielles T et moins T"><defs><marker id="nf" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#64748B"/></marker></defs><polygon points="30,112 21,128 39,128" fill="#CBD5E1" stroke="#475569" stroke-width="1.4"/><circle cx="30" cy="112" r="4" fill="#475569" stroke="#fff" stroke-width="1.2"/><line x1="30" y1="112" x2="304" y2="112" stroke="#475569" stroke-width="2.6"/><circle cx="150" cy="112" r="10" fill="#0B4F7C" stroke="#fff" stroke-width="1.6"/><circle cx="304" cy="112" r="12" fill="#0B4F7C" stroke="#fff" stroke-width="1.6"/><defs><marker id="cpf" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#970E53"/></marker></defs><line x1="304" y1="98" x2="304" y2="26.7" stroke="#970E53" stroke-width="2.4" marker-end="url(#cpf)"/><defs><marker id="cpt1" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#006C65"/></marker></defs><line x1="150" y1="100" x2="150" y2="68.7" stroke="#006C65" stroke-width="2.4" marker-end="url(#cpt1)"/><defs><marker id="cpt2" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#006C65"/></marker></defs><line x1="304" y1="126" x2="304" y2="157.3" stroke="#006C65" stroke-width="2.4" marker-end="url(#cpt2)"/><line x1="30" y1="178" x2="150" y2="178" stroke="#94A3B8" stroke-width="1.3"/><line x1="30" y1="173" x2="30" y2="183" stroke="#94A3B8" stroke-width="1.3"/><line x1="150" y1="173" x2="150" y2="183" stroke="#94A3B8" stroke-width="1.3"/><line x1="30" y1="206" x2="304" y2="206" stroke="#94A3B8" stroke-width="1.3"/><line x1="30" y1="201" x2="30" y2="211" stroke="#94A3B8" stroke-width="1.3"/><line x1="304" y1="201" x2="304" y2="211" stroke="#94A3B8" stroke-width="1.3"/></svg><span class="sch-l s" style="left:92.94%;top:13.02%;color:#970E53">$\vec F$</span><span class="sch-l s" style="left:48.24%;top:28.84%;color:#006C65">$\vec T$</span><span class="sch-l s" style="left:93.53%;top:74.42%;color:#006C65">$-\vec T$</span><span class="sch-l e" style="left:40.59%;top:62.33%;color:#0B4F7C">$m_1$</span><span class="sch-l e" style="left:85.29%;top:63.26%;color:#0B4F7C">$m_2$</span><span class="sch-l" style="left:26.47%;top:74.42%;color:#64748B">$r_1$</span><span class="sch-l" style="left:60.88%;top:87.44%;color:#64748B">$r_2$</span><span class="sch-l" style="left:8.82%;top:67.91%;color:#64748B">$O$</span></div></div><p class="schema-cap">Le modèle naïf&nbsp;: deux masses alignées avec le pivot. La force interne est tangentielle, donc perpendiculaire à la tige qui la transmet.</p></div>

Écrivons le principe fondamental de la dynamique dans la direction tangentielle pour chaque masse, avec $a\_i = r\_i\ddot\theta$&nbsp;:

$$\begin{aligned} m\_1 r\_1\\,\ddot\theta &= T,\\\\ m\_2 r\_2\\,\ddot\theta &= F - T. \end{aligned}$$

Comme pour le mouvement du centre d'inertie, la force interne $T$ disparaît quand on additionne&nbsp;:

$$F = (m\_1 r\_1 + m\_2 r\_2)\\,\ddot\theta.$$

Le «&nbsp;moment&nbsp;» serait ici $F$ tout court, et l'«&nbsp;inertie&nbsp;» serait $m\_1r\_1 + m\_2r\_2$. Rien ne ressemble à $rF$ ni à $\sum mr^2$, et multiplier par $r\_2$ «&nbsp;comme pour une masse&nbsp;» ne donne pas non plus la formule attendue.

Prenons un cas chiffré pour voir lequel des deux est dans le vrai&nbsp;: $m\_1 = m\_2 = m$, $r\_1 = r$, $r\_2 = 2r$.

<ul>
<li>Le calcul naïf donne $\ddot\theta = \dfrac{F}{3mr} \approx 0{,}33\,\dfrac{F}{mr}$.</li>
<li>Le bilan d'énergie, lui, ne fait intervenir aucune force interne&nbsp;: la puissance de $F$ est $F v_2 = 2rF\,\dot\theta$, l'énergie cinétique est $\frac12(mr^2 + 4mr^2)\dot\theta^2 = \frac52 mr^2\dot\theta^2$, et son égalité avec la puissance de $F$ donne $5mr^2\dot\theta\ddot\theta = 2rF\,\dot\theta$, soit $\ddot\theta = \dfrac{2F}{5mr} = 0{,}40\,\dfrac{F}{mr}$.</li>
</ul>

Les deux ne peuvent pas être justes, et c'est la seconde qui est confirmée par l'expérience. Le modèle de la tige alignée, avec une force interne purement tangentielle, contient donc une erreur. Elle apparaît aussi dans le bilan d'énergie du modèle&nbsp;: les deux forces internes $T$ et $-T$ travaillent chacune, et la somme de leurs puissances vaut $T v\_1 - T v\_2 = -T(r\_2 - r\_1)\dot\theta$, qui n'est pas nulle. La tige fournirait ou absorberait de l'énergie sans se déformer.

## Ce que Newton permet aux forces entre deux corps

Le défaut tient à la force $T$&nbsp;: elle est perpendiculaire à la tige qui la transmet. Deux corps qui interagissent à travers l'espace (la gravitation, la force électrique entre deux charges immobiles, la liaison entre deux atomes) ont une énergie d'interaction $U$ qui ne dépend que de leur distance $d = |\vec r\_2 - \vec r\_1|$&nbsp;: l'espace n'a pas de direction privilégiée, et tourner la paire ne change pas son énergie. La force sur la seconde masse est alors le gradient de cette énergie,

$$\vec f\_{1\to2} = -\vec\nabla\_2\\,U(d) = -U'(d)\\,\frac{\vec r\_2 - \vec r\_1}{d},$$

dirigée le long de la droite qui joint les deux masses. La force sur la première est l'opposée, parce que l'énergie ne change pas non plus quand on translate la paire. C'est le principe des actions réciproques (troisième loi de Newton), mais sous une forme plus riche que celle habituellement énoncée&nbsp;:

<div class="bloc bloc-prop">
<div class="bloc-titre">Actions réciproques, forme faible et forme forte</div>

Les forces $\vec f\_{1\to2}$ et $\vec f\_{2\to1}$ entre deux corps sont toujours opposées (**forme faible**).<br>
Pour les interactions dont l'énergie ne dépend que de la distance, elles sont de plus **portées par la droite qui joint les deux corps** (**forme forte**).

</div>

La forme faible suffit pour la translation&nbsp;: en sommant les équations de toutes les masses, les forces internes se détruisent et il reste $M\vec a\_G = \sum\vec F^{\mathrm{ext}}$. Pour la rotation, il faut la forme forte, et la figure montre pourquoi.

<div class="schema"><div class="sch-wrap" style="align-items:flex-start"><div class="sch-card" style="--w:200px"><p class="sch-h">Autorisé</p><div class="sch-fig" style="--w:200px"><svg viewBox="0 0 200 170" role="img" aria-label="Deux masses et la force entre elles"><defs><marker id="pr0" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#64748B"/></marker></defs><line x1="46" y1="112" x2="150" y2="60" stroke="#94A3B8" stroke-width="1.6" stroke-dasharray="5 4"/><circle cx="46" cy="112" r="9" fill="#0B4F7C" stroke="#fff" stroke-width="1.5"/><circle cx="150" cy="60" r="9" fill="#0B4F7C" stroke="#fff" stroke-width="1.5"/><defs><marker id="cpa" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#006C65"/></marker></defs><line x1="56.7" y1="106.6" x2="90.1" y2="90" stroke="#006C65" stroke-width="2.4" marker-end="url(#cpa)"/><defs><marker id="cpb" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#006C65"/></marker></defs><line x1="139.3" y1="65.4" x2="105.9" y2="82" stroke="#006C65" stroke-width="2.4" marker-end="url(#cpb)"/></svg><span class="sch-l" style="left:38.00%;top:67.06%;color:#006C65">$\vec f$</span><span class="sch-l" style="left:58.00%;top:27.06%;color:#006C65">$-\vec f$</span></div><p class="sch-n">forces opposées et portées par la même droite</p></div><div class="sch-card" style="--w:200px"><p class="sch-h">Interdit</p><div class="sch-fig" style="--w:200px"><svg viewBox="0 0 200 170" role="img" aria-label="Deux masses et la force entre elles"><defs><marker id="pr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#64748B"/></marker></defs><line x1="46" y1="112" x2="150" y2="60" stroke="#94A3B8" stroke-width="1.6" stroke-dasharray="5 4"/><circle cx="46" cy="112" r="9" fill="#0B4F7C" stroke="#fff" stroke-width="1.5"/><circle cx="150" cy="60" r="9" fill="#0B4F7C" stroke="#fff" stroke-width="1.5"/><defs><marker id="cpa" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#970E53"/></marker></defs><line x1="40.6" y1="101.3" x2="23.1" y2="66.1" stroke="#970E53" stroke-width="2.4" marker-end="url(#cpa)"/><defs><marker id="cpb" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#970E53"/></marker></defs><line x1="155.4" y1="70.7" x2="172.9" y2="105.9" stroke="#970E53" stroke-width="2.4" marker-end="url(#cpb)"/><defs><marker id="prk" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#970E53"/></marker></defs><path d="M76 100 A22 22 0 1 1 120 72" fill="none" stroke="#970E53" stroke-width="2" marker-end="url(#prk)"/></svg><span class="sch-l" style="left:3.03%;top:33.01%;color:#970E53">$\vec f$</span><span class="sch-l" style="left:96.97%;top:66.99%;color:#970E53">$-\vec f$</span></div><p class="sch-n">forces opposées mais décalées&nbsp;: un couple de forces, et l'objet se met à tourner tout seul</p></div></div><p class="schema-cap">Deux masses et la force qu'elles s'exercent. À gauche, les forces sont portées par la droite qui joint les masses. À droite, elles sont opposées mais décalées&nbsp;: leur somme est nulle, mais leur moment ne l'est pas.</p></div>

Deux forces opposées mais portées par deux droites distinctes forment un **couple de forces**, au sens strict de la terminologie française. Leur somme est nulle, mais leur moment ne l'est pas&nbsp;: un objet isolé, sans aucune force extérieure, se mettrait à tourner sur lui-même. C'est exactement ce que fait le modèle de la section précédente. Ses forces internes $T$ et $-T$, décalées de $r\_2 - r\_1$, forment un couple de forces, et la tige se comporterait comme un moteur qui n'a besoin de rien pour démarrer.

Les deux formes du principe des actions réciproques correspondent à deux symétries de l'espace, par le théorème de Noether (voir [Symétries et crochet de Poisson](../hamilton/#symétries-et-crochet-de-poisson))&nbsp;:

<table class="tbl">
<tr><th>symétrie de l'espace</th><th>grandeur conservée</th><th>actions réciproques</th></tr>
<tr><td>translation</td><td>quantité de mouvement</td><td>faible</td></tr>
<tr><td>rotation</td><td>moment cinétique</td><td>forte</td></tr>
</table>

<details class="encadre">
<summary class="encadre-titre">Les forces qui ne sont pas portées par la droite</summary>

Le frottement entre deux surfaces a une composante tangentielle, et une corde qui tire de biais aussi. Ces forces sont des sommes de très nombreuses forces microscopiques, chacune portée par la droite qui joint deux atomes, et elles respectent donc la forme forte à l'échelle fine. À l'échelle macroscopique, les deux forces d'un contact s'exercent au même point de l'espace, donc sur une même droite&nbsp;: la forme forte est automatique.

Les forces magnétiques entre charges en mouvement ne sont pas portées par la droite qui joint les charges. Dans ce cas, le moment cinétique et la quantité de mouvement des *corps* ne sont pas conservés à eux seuls&nbsp;: il faut leur ajouter ceux du champ électromagnétique, et la conservation est retrouvée pour l'ensemble.
</details>

## Une tige qui s'incline

Si une tige ne peut pousser que dans son axe, elle ne peut fournir une force tangentielle que si elle n'est plus alignée avec le rayon. C'est ce qui arrive dès que la force $F$ agit sur la seconde masse seule&nbsp;: elle prend de l'avance sur la première, la tige s'incline, et la force exercée sur chaque masse, toujours le long de la tige, acquiert une composante tangentielle.

Prenons une tige très raide, comparable à un ressort à raideur élevée, et une rotation d'ensemble de vitesse angulaire $\dot\theta$ et d'accélération angulaire $\ddot\theta$. Notons $T$ l'intensité de la force le long de la tige (la même aux deux bouts, par la forme forte), $\varphi\_1$ l'angle entre le rayon $OM\_1$ et la tige, et $\varphi\_2$ l'angle entre le rayon $OM\_2$ et la tige. 

<div class="schema"><div class="sch-wrap"><div class="sch-fig" style="--w:380px"><svg viewBox="0 0 380 214" role="img" aria-label="Deux masses reliées par une tige inclinée, avec les forces exercées par la tige, leurs projections orthogonales sur les directions tangentielles et les angles phi un et phi deux"><defs><marker id="in" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#64748B"/></marker></defs><polygon points="36,176 27,192 45,192" fill="#CBD5E1" stroke="#475569" stroke-width="1.4"/><circle cx="36" cy="176" r="4" fill="#475569" stroke="#fff" stroke-width="1.2"/><line x1="36" y1="176" x2="174" y2="176" stroke="#94A3B8" stroke-width="2.2"/><line x1="36" y1="176" x2="295" y2="80.7" stroke="#E2E8F0" stroke-width="1.4"/><line x1="174" y1="176" x2="236" y2="176" stroke="#94A3B8" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="295" y1="80.7" x2="338.2" y2="64.8" stroke="#94A3B8" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="295" y1="80.7" x2="331.2" y2="52.3" stroke="#94A3B8" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="174" y1="190" x2="174" y2="106" stroke="#E2E8F0" stroke-width="1.3"/><line x1="308.8" y1="118.2" x2="270.9" y2="15" stroke="#E2E8F0" stroke-width="1.3"/><line x1="174" y1="176" x2="295" y2="80.7" stroke="#94A3B8" stroke-width="2"/><path d="M204 176 A30 30 0 0 0 197.6 157.4" fill="none" stroke="#B8680A" stroke-width="1.6"/><path d="M326.9 69 A34 34 0 0 0 321.7 59.7" fill="none" stroke="#B8680A" stroke-width="1.6"/><line x1="214.9" y1="143.8" x2="174" y2="143.8" stroke="#006C65" stroke-width="1.5" stroke-dasharray="3 3"/><line x1="254.2" y1="112.9" x2="300.6" y2="95.8" stroke="#006C65" stroke-width="1.5" stroke-dasharray="3 3"/><defs><marker id="cpc1" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#006C65"/></marker></defs><line x1="174" y1="176" x2="174" y2="150" stroke="#006C65" stroke-width="2.2" stroke-dasharray="6 3" marker-end="url(#cpc1)"/><defs><marker id="cpc2" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#006C65"/></marker></defs><line x1="295" y1="80.7" x2="298.5" y2="90" stroke="#006C65" stroke-width="2.2" stroke-dasharray="6 3" marker-end="url(#cpc2)"/><defs><marker id="cpt1" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#006C65"/></marker></defs><line x1="174" y1="176" x2="208.3" y2="149" stroke="#006C65" stroke-width="3" marker-end="url(#cpt1)"/><defs><marker id="cpt2" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#006C65"/></marker></defs><line x1="295" y1="80.7" x2="260.8" y2="107.7" stroke="#006C65" stroke-width="3" marker-end="url(#cpt2)"/><circle cx="174" cy="176" r="7" fill="#0B4F7C" stroke="#fff" stroke-width="1.6"/><circle cx="295" cy="80.7" r="7" fill="#0B4F7C" stroke="#fff" stroke-width="1.6"/><defs><marker id="cpfx" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#970E53"/></marker></defs><line x1="292.3" y1="73.2" x2="276.5" y2="30.4" stroke="#970E53" stroke-width="3" marker-end="url(#cpfx)"/></svg><span class="sch-l" style="left:9.47%;top:98.13%;color:#64748B">$O$</span><span class="sch-l" style="left:45.79%;top:93.46%;color:#0B4F7C">$M_1$</span><span class="sch-l" style="left:83.95%;top:42.38%;color:#0B4F7C">$M_2$</span><span class="sch-l" style="left:76.21%;top:9.58%;color:#970E53">$\vec F$</span><span class="sch-l" style="left:58.56%;top:76.29%;color:#006C65">$\vec T$</span><span class="sch-l" style="left:62.48%;top:45.82%;color:#006C65">$-\vec T$</span><span class="sch-l" style="left:41.32%;top:71.92%;color:#006C65">$T_1$</span><span class="sch-l" style="left:83.84%;top:55.98%;color:#006C65">$T_2$</span><span class="sch-l" style="left:57.37%;top:88.79%;color:#B8680A">$\varphi_1$</span><span class="sch-l" style="left:91.49%;top:23.55%;color:#B8680A">$\varphi_2$</span></div></div><p class="schema-cap">Les deux masses reliées par la tige inclinée. Chaque masse reçoit de la tige une force $\vec T$ portée par la tige. Sa composante tangentielle ($T_1$ sur $M_1$, $T_2$ sur $M_2$, en pointillés) est la projection orthogonale de $\vec T$ sur la direction tangentielle, et les deux composantes ne sont pas égales. $\varphi_1$ et $\varphi_2$ sont les angles entre la tige et les prolongements des rayons $OM_1$ et $OM_2$.</p></div>


Les composantes tangentielles valent

$$T\_1 = T\sin\varphi\_1 \quad\text{sur } M\_1,\qquad T\_2 = T\sin\varphi\_2 \quad\text{sur } M\_2.$$

Elles ne sont pas égales, bien que les deux forces le soient&nbsp;: la direction tangentielle n'est plus la même en $M\_1$ et en $M\_2$, puisque les rayons ne sont plus alignés. Dans quel rapport&nbsp;? La distance $h$ du pivot à la droite portée par la tige se mesure à partir de n'importe quel point de la droite, en multipliant la distance à ce point par le sinus de l'angle sous lequel on voit la droite&nbsp;:

$$h = r\_1\sin\varphi\_1 = r\_2\sin\varphi\_2.$$

<div class="schema"><div class="sch-wrap"><div class="sch-fig" style="--w:380px"><svg viewBox="0 0 380 250" role="img" aria-label="Le bras de levier h, distance du pivot O à la droite portée par la tige : dans les deux triangles rectangles O H M un et O H M deux, h vaut r un sinus phi un et r deux sinus phi deux"><defs><marker id="lv" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#64748B"/></marker></defs><polygon points="36,132 27,148 45,148" fill="#CBD5E1" stroke="#475569" stroke-width="1.4"/><circle cx="36" cy="132" r="4" fill="#475569" stroke="#fff" stroke-width="1.2"/><line x1="74.7" y1="210.2" x2="315.5" y2="20.6" stroke="#94A3B8" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="174" y1="132" x2="295" y2="36.7" stroke="#475569" stroke-width="3"/><line x1="36" y1="132" x2="174" y2="132" stroke="#94A3B8" stroke-width="2.2"/><line x1="36" y1="132" x2="295" y2="36.7" stroke="#94A3B8" stroke-width="2.2"/><line x1="36" y1="132" x2="88.8" y2="199.1" stroke="#B8680A" stroke-width="2.4"/><path d="M83.3 192 L90.3 186.4 L95.9 193.5" fill="none" stroke="#B8680A" stroke-width="1.3"/><path d="M146 132 A28 28 0 0 0 152 149.3" fill="none" stroke="#B8680A" stroke-width="1.6"/><path d="M268.7 46.4 A28 28 0 0 0 273 54" fill="none" stroke="#B8680A" stroke-width="1.6"/><circle cx="174" cy="132" r="7" fill="#0B4F7C" stroke="#fff" stroke-width="1.6"/><circle cx="295" cy="36.7" r="7" fill="#0B4F7C" stroke="#fff" stroke-width="1.6"/><circle cx="88.8" cy="199.1" r="3.5" fill="#B8680A" stroke="#fff" stroke-width="1.2"/></svg><span class="sch-l" style="left:7.89%;top:44.80%;color:#64748B">$O$</span><span class="sch-l" style="left:50.00%;top:60.00%;color:#0B4F7C">$M_1$</span><span class="sch-l" style="left:82.37%;top:16.28%;color:#0B4F7C">$M_2$</span><span class="sch-l" style="left:27.06%;top:85.23%;color:#B8680A">$H$</span><span class="sch-l" style="left:20.37%;top:59.60%;color:#64748B">$r_1$</span><span class="sch-l" style="left:40.92%;top:26.54%;color:#64748B">$r_2$</span><span class="sch-l" style="left:11.16%;top:67.02%;color:#B8680A">$h$</span><span class="sch-l" style="left:33.85%;top:59.09%;color:#B8680A">$\varphi_1$</span><span class="sch-l" style="left:63.86%;top:26.39%;color:#B8680A">$\varphi_2$</span></div></div><p class="schema-cap">La distance $h$ du pivot $O$ à la droite portée par la tige, avec son pied $H$. Dans le triangle rectangle $OHM_1$, $h = r_1\sin\varphi_1$&nbsp;; dans le triangle rectangle $OHM_2$, $h = r_2\sin\varphi_2$. Les angles en $M_1$ et en $M_2$ sont ceux du schéma précédent (angles opposés par le sommet).</p></div>

Multiplions $T\_1 = T\sin\varphi\_1$ par $r\_1$ et $T\_2 = T\sin\varphi\_2$ par $r\_2$&nbsp;:

<div class="bloc bloc-prop">
<div class="bloc-titre">Le même produit aux deux extrémités</div>

Pour une paire de forces opposées portées par une même droite,

$$r\_1T\_1 = T\\,h = r\_2T\_2,\qquad\text{soit}\qquad\frac{T\_1}{T\_2} = \frac{r\_2}{r\_1}.$$

</div>

Les composantes tangentielles diffèrent, mais le produit «&nbsp;composante tangentielle × rayon&nbsp;» est le même aux deux bouts, et il vaut la force multipliée par le **bras de levier** $h$ (la distance du pivot à la droite qui porte la force). La masse la plus éloignée du pivot reçoit la plus petite composante tangentielle. C'est la raison d'être du produit $rF$&nbsp;: c'est la seule pondération $w(r)$ pour laquelle $w(r\_1)T\_1 = w(r\_2)T\_2$ quelle que soit l'inclinaison, car $T\_1/T\_2 = r\_2/r\_1$ impose $w \propto r$.

La figure rend la relation visible. Deux masses égales avec $r\_2 = 2r\_1$ et $\ddot\theta/\dot\theta^{\,2} = 1$, où la tige s'incline de $29^\circ$ côté $M\_1$ et de $14^\circ$ côté $M\_2$. Bougez les curseurs&nbsp;: les angles et la force $T$ changent beaucoup, les deux produits restent égaux.

<div class="fig" id="cp-fig">
<style>
#cp-fig .sch-l { text-shadow: 0 0 3px #fff, 0 0 3px #fff, 0 0 6px #fff; }
#cp-fig .cp-val { display: grid; grid-template-columns: max-content 1fr; gap: 0.3em 1.2em; text-align: left; max-width: 36rem; margin: 0.7em auto; padding: 0.7em 1.1em; background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 12px; font-size: 0.95em; color: #334155; line-height: 1.45; }
#cp-fig .cp-val .k { color: #64748B; }
#cp-fig .cp-val .ok { color: #006C65; font-weight: bold; }
#cp-fig .cp-btns { margin: 0.5em 0 0.2em; }
#cp-fig .cp-btns button { font: inherit; font-size: 0.92em; padding: 0.25em 1.1em; margin: 0.15em 0.25em; border: 1.5px solid #004D80; border-radius: 999px; background: #fff; color: #004D80; cursor: pointer; transition: background-color .15s; }
#cp-fig .cp-btns button:hover { background: #EEF4FA; }
#cp-fig .cp-btns button:focus-visible { outline: 2px solid #004D80; outline-offset: 2px; }
@media (max-width: 520px) { #cp-fig .sch-l { font-size: 0.9em; } #cp-fig .cp-val { grid-template-columns: 1fr; gap: 0.05em; } #cp-fig .cp-val .k { margin-top: 0.4em; font-size: 0.9em; } }
</style>
<div class="fig-titre">Une tige qui s'incline&nbsp;: le même produit aux deux extrémités</div>
<div class="sch-wrap"><div class="sch-fig" style="--w:480px">
<svg id="cp-svg" viewBox="0 0 460 290" role="img" aria-label="Deux masses M1 et M2 reliées par une tige, tournant autour d'un pivot O avec une accélération angulaire. Une force F tangentielle pousse M2. La tige s'incline : elle exerce sur chaque masse une force T portée par la tige, dont les composantes tangentielles T1 et T2, projections orthogonales de T, diffèrent. La distance h du pivot à la droite de la tige est représentée en pointillés. Trois curseurs règlent le rapport des masses, le rapport des rayons et le rapport de l'accélération angulaire au carré de la vitesse angulaire.">
<defs>
<marker id="cp-mp" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#970E53"/></marker>
<marker id="cp-mw" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#fff"/></marker>
<marker id="cp-mg" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#006C65"/></marker>
</defs>
<g id="cp-g"></g>
</svg>
<span class="sch-l" id="cp-lO" style="color:#475569"><i>O</i></span>
<span class="sch-l" id="cp-lm1" style="color:#0B4F7C"><i>m</i><sub>1</sub></span>
<span class="sch-l" id="cp-lm2" style="color:#0B4F7C"><i>m</i><sub>2</sub></span>
<span class="sch-l" id="cp-lF" style="color:#970E53"><i>F</i></span>
<span class="sch-l" id="cp-lT1" style="color:#006C65"><i>T</i><sub>1</sub></span>
<span class="sch-l" id="cp-lT2" style="color:#006C65"><i>T</i><sub>2</sub></span>
<span class="sch-l" id="cp-lT" style="color:#006C65"><i>T</i></span>
<span class="sch-l" id="cp-lTm" style="color:#006C65">−<i>T</i></span>
<span class="sch-l" id="cp-lh" style="color:#B8680A"><i>h</i></span>
</div></div>
<div class="ctl-grid2">
<p class="fig-ctl"><label for="cp-m">masses&nbsp;: $m_2/m_1$ <span id="cp-mv" class="badge"></span></label><input type="range" id="cp-m" min="0.5" max="3" step="0.1" value="1"></p>
<p class="fig-ctl"><label for="cp-r">rayons&nbsp;: $r_2/r_1$ <span id="cp-rv" class="badge"></span></label><input type="range" id="cp-r" min="1.3" max="4" step="0.1" value="2"></p>
<p class="fig-ctl"><label for="cp-a">rotation&nbsp;: $\ddot\theta/\dot\theta^{\,2}$ <span id="cp-av" class="badge"></span></label><input type="range" id="cp-a" min="0.05" max="3" step="0.05" value="1"></p>
</div>
<p class="cp-btns"><button type="button" id="cp-play">▶ Raidir la tige</button><button type="button" id="cp-reset">↺ Exemple de l'article</button></p>
<div class="cp-val" id="cp-val"></div>
<p class="fig-val note">Forces en unités de $m_1r_1\ddot\theta$, longueurs en unités de $r_1$, avec $\ddot\theta = 1$ (d'où $F r_2 = J$). Les composantes $T_1$ et $T_2$ (pointillés) sont les projections orthogonales des forces $\vec T$ sur les directions tangentielles&nbsp;; la longueur de $\vec F$ est symbolique, et celle de $\vec T$ l'est aussi quand elle ne tient plus sur la tige. Les flèches de $T_1$ et de $T_2$ sont proportionnelles à leur valeur&nbsp;: quand la tige se raidit, elles deviennent minuscules alors que $T$ augmente.</p>
</div>
<script>
(function () {
  var W = 460, H = 290;
  var g = document.getElementById('cp-g');
  var sm = document.getElementById('cp-m'), sr = document.getElementById('cp-r'), sa = document.getElementById('cp-a');
  var bplay = document.getElementById('cp-play'), breset = document.getElementById('cp-reset');
  function $(id) { return document.getElementById(id); }
  function nf(x, d) { return x.toFixed(d).replace('.', ','); }
  function ln(x1, y1, x2, y2, col, sw, extra) {
    return '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="' + col + '" stroke-width="' + sw + '"' + (extra || '') + '/>';
  }
  function arrow(x1, y1, x2, y2, col, mk, sw, dash) {
    var L = Math.hypot(x2 - x1, y2 - y1) || 1, cut = Math.min(4 * 0.7 * sw, Math.max(L - 0.8, 0));
    return ln(x1, y1, x2 - (x2 - x1) / L * cut, y2 - (y2 - y1) / L * cut, col, sw, ' marker-end="url(#' + mk + ')"' + (dash ? ' stroke-dasharray="' + dash + '"' : ''));
  }
  function put(id, x, y) {
    var e = $(id);
    e.style.left = (100 * x / W).toFixed(2) + '%';
    e.style.top = (100 * y / H).toFixed(2) + '%';
  }
  function mass(c, r) {
    return '<circle cx="' + c[0].toFixed(1) + '" cy="' + c[1].toFixed(1) + '" r="' + r.toFixed(1) + '" fill="#0B4F7C" stroke="#fff" stroke-width="2"/>' +
      '<circle cx="' + (c[0] - r * 0.3).toFixed(1) + '" cy="' + (c[1] - r * 0.32).toFixed(1) + '" r="' + (r * 0.28).toFixed(1) + '" fill="#fff" fill-opacity="0.35"/>';
  }
  function update() {
    var mu = +sm.value, R = +sr.value, rho = +sa.value;
    var q = 1 / R, cmax = q / Math.sqrt(1 - q * q), c = rho / (mu * R * R), limite = false;
    if (c > 0.97 * cmax) { c = 0.97 * cmax; rho = c * mu * R * R; limite = true; sa.value = rho; }
    var p2 = Math.atan(c), p1 = Math.asin(R * Math.sin(p2)), d = p1 - p2;
    var T1 = 1, T = 1 / Math.sin(p1), T2 = 1 / R, F = T2 + mu * R, h = Math.sin(p1);
    $('cp-mv').textContent = nf(mu, 1);
    $('cp-rv').textContent = nf(R, 1);
    $('cp-av').textContent = nf(rho, 2) + (limite ? ' (max)' : '');
    // géométrie : repère mathématique (O à l'origine, r1 = 1), puis mise à l'échelle dans la boîte
    var P1 = [1, 0], P2 = [R * Math.cos(d), R * Math.sin(d)];
    var ul = Math.hypot(P2[0] - P1[0], P2[1] - P1[1]), uv = [(P2[0] - P1[0]) / ul, (P2[1] - P1[1]) / ul];
    var dd = -P1[0] * uv[0] - P1[1] * uv[1], PH = [P1[0] + uv[0] * dd, P1[1] + uv[1] * dd];
    var xs = [0, P1[0], P2[0], PH[0]], ys = [0, P1[1], P2[1], PH[1]];
    var minx = Math.min.apply(null, xs), maxx = Math.max.apply(null, xs), miny = Math.min.apply(null, ys), maxy = Math.max.apply(null, ys);
    var padx = 40, padt = 60, padb = 40;
    var sc = Math.min((W - 2 * padx) / Math.max(maxx - minx, 1e-6), (H - padt - padb) / Math.max(maxy - miny, 1e-6));
    var ox = (W - sc * (maxx - minx)) / 2 - sc * minx, oy = padt + ((H - padt - padb) - sc * (maxy - miny)) / 2 + sc * maxy;
    function X(p) { return [ox + sc * p[0], oy - sc * p[1]]; }
    var O = X([0, 0]), m1 = X(P1), m2 = X(P2), Hf = X(PH);
    var rod = Math.hypot(m2[0] - m1[0], m2[1] - m1[1]), u = [(m2[0] - m1[0]) / rod, (m2[1] - m1[1]) / rod];
    var t1 = [0, -1], t2 = [-Math.sin(d), -Math.cos(d)];
    var rad1 = 9, rad2 = 9 * Math.sqrt(mu);
    var s = '';
    // triangle pivot-masses, rayons
    s += '<polygon points="' + [O, m1, m2].map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ') + '" fill="#0B4F7C" fill-opacity="0.045"/>';
    s += ln(O[0], O[1], m1[0], m1[1], '#64748B', 1.8);
    s += ln(O[0], O[1], m2[0], m2[1], '#94A3B8', 1.3, ' stroke-dasharray="2 4"');
    // bras de levier : pied H, angle droit
    s += ln(m1[0], m1[1], Hf[0], Hf[1], '#94A3B8', 1.4, ' stroke-dasharray="5 4"');
    s += ln(O[0], O[1], Hf[0], Hf[1], '#B8680A', 2.2, ' stroke-linecap="round"');
    var wv = [O[0] - Hf[0], O[1] - Hf[1]], wl = Math.hypot(wv[0], wv[1]) || 1; wv = [wv[0] / wl * 8, wv[1] / wl * 8];
    var uu = [u[0] * 8, u[1] * 8];
    s += '<path d="M' + (Hf[0] + wv[0]).toFixed(1) + ' ' + (Hf[1] + wv[1]).toFixed(1) + ' L' + (Hf[0] + wv[0] + uu[0]).toFixed(1) + ' ' + (Hf[1] + wv[1] + uu[1]).toFixed(1) + ' L' + (Hf[0] + uu[0]).toFixed(1) + ' ' + (Hf[1] + uu[1]).toFixed(1) + '" fill="none" stroke="#B8680A" stroke-width="1.3"/>';
    s += '<circle cx="' + Hf[0].toFixed(1) + '" cy="' + Hf[1].toFixed(1) + '" r="3" fill="#B8680A" stroke="#fff" stroke-width="1.2"/>';
    // la tige : une barre
    s += ln(m1[0], m1[1], m2[0], m2[1], '#94A3B8', 11, ' stroke-linecap="round"');
    s += ln(m1[0], m1[1], m2[0], m2[1], '#E6EDF4', 8, ' stroke-linecap="round"');
    // pivot
    s += '<polygon points="' + O[0].toFixed(1) + ',' + O[1].toFixed(1) + ' ' + (O[0] - 10).toFixed(1) + ',' + (O[1] + 18).toFixed(1) + ' ' + (O[0] + 10).toFixed(1) + ',' + (O[1] + 18).toFixed(1) + '" fill="#CBD5E1" stroke="#475569" stroke-width="1.4"/>';
    s += '<circle cx="' + O[0].toFixed(1) + '" cy="' + O[1].toFixed(1) + '" r="4.5" fill="#475569" stroke="#fff" stroke-width="1.5"/>';
    // forces de la tige, portées par la tige ; composantes tangentielles = projections orthogonales
    var LT = Math.min(46 / Math.sin(p1), 0.4 * rod);
    var A = [m1[0] + u[0] * LT, m1[1] + u[1] * LT], B = [m2[0] - u[0] * LT, m2[1] - u[1] * LT];
    var kA = (A[0] - m1[0]) * t1[0] + (A[1] - m1[1]) * t1[1], FA = [m1[0] + kA * t1[0], m1[1] + kA * t1[1]];
    var kB = (B[0] - m2[0]) * t2[0] + (B[1] - m2[1]) * t2[1], FB = [m2[0] + kB * t2[0], m2[1] + kB * t2[1]];
    s += ln(A[0], A[1], FA[0], FA[1], '#006C65', 1.5, ' stroke-dasharray="3 3"');
    s += ln(B[0], B[1], FB[0], FB[1], '#006C65', 1.5, ' stroke-dasharray="3 3"');
    s += mass(m1, rad1) + mass(m2, rad2);
    function comp(m, k, P, rad) {
      var len = Math.abs(k);
      if (len < 1.2) return '';
      var sw = Math.min(2.2, Math.max(0.9, len / 9)), v = [(P[0] - m[0]) / len, (P[1] - m[1]) / len];
      if (len <= rad + 4) return arrow(m[0], m[1], P[0], P[1], '#fff', 'cp-mw', sw);
      var E = [m[0] + v[0] * rad, m[1] + v[1] * rad];
      return ln(m[0], m[1], E[0], E[1], '#fff', sw) + arrow(E[0], E[1], P[0], P[1], '#006C65', 'cp-mg', sw, len > rad + 18 ? '6 3' : '');
    }
    s += comp(m1, kA, FA, rad1) + comp(m2, kB, FB, rad2);
    s += arrow(m1[0] + u[0] * rad1, m1[1] + u[1] * rad1, A[0], A[1], '#006C65', 'cp-mg', 3.2);
    s += arrow(m2[0] - u[0] * rad2, m2[1] - u[1] * rad2, B[0], B[1], '#006C65', 'cp-mg', 3.2);
    s += arrow(m2[0] + t2[0] * rad2, m2[1] + t2[1] * rad2, m2[0] + t2[0] * (rad2 + 52), m2[1] + t2[1] * (rad2 + 52), '#970E53', 'cp-mp', 3.4);
    g.innerHTML = s;
    // étiquettes
    put('cp-lO', O[0] - 20, O[1] - 2);
    put('cp-lm1', m1[0] + 12, m1[1] + 22);
    put('cp-lm2', m2[0] + rad2 + 16, m2[1] - 16);
    put('cp-lF', m2[0] + t2[0] * (rad2 + 52) + 14, m2[1] + t2[1] * (rad2 + 52) - 4);
    put('cp-lT1', m1[0] - 17, m1[1] - Math.max(Math.abs(kA) / 2, rad1 + 9));
    var d2 = Math.sign(kB) || -1, e2 = Math.max(Math.abs(kB) / 2, rad2 + 9), nr = [Math.cos(d), -Math.sin(d)];
    put('cp-lT2', m2[0] + t2[0] * d2 * e2 + nr[0] * 17, m2[1] + t2[1] * d2 * e2 + nr[1] * 17);
    put('cp-lT', A[0] - u[1] * 20 - u[0] * 6, A[1] + u[0] * 20 - u[1] * 6);
    put('cp-lTm', B[0] + u[1] * 24 - u[0] * 4, B[1] - u[0] * 24 - u[1] * 4);
    put('cp-lh', (O[0] + Hf[0]) / 2 + 13, (O[1] + Hf[1]) / 2 - 2);
    var rows = [
      ['angles', '<i>φ</i><sub>1</sub> = ' + nf(p1 * 180 / Math.PI, 1) + '° &nbsp;·&nbsp; <i>φ</i><sub>2</sub> = ' + nf(p2 * 180 / Math.PI, 1) + '°'],
      ['composantes tangentielles', '<i>T</i><sub>1</sub> = ' + nf(T1, 2) + ' &nbsp;·&nbsp; <i>T</i><sub>2</sub> = ' + nf(T2, 2) + ' &nbsp;·&nbsp; <i>T</i><sub>1</sub>/<i>T</i><sub>2</sub> = ' + nf(T1 / T2, 2) + ' = <i>r</i><sub>2</sub>/<i>r</i><sub>1</sub>'],
      ['même produit aux deux bouts', '<span class="ok"><i>r</i><sub>1</sub><i>T</i><sub>1</sub> = ' + nf(T1, 2) + ' = <i>r</i><sub>2</sub><i>T</i><sub>2</sub> = ' + nf(R * T2, 2) + ' = <i>T h</i> = ' + nf(T * h, 2) + '</span>'],
      ['loi de rotation', '<span class="ok"><i>F r</i><sub>2</sub> = ' + nf(F * R, 2) + ' = <i>m</i><sub>1</sub><i>r</i><sub>1</sub>² + <i>m</i><sub>2</sub><i>r</i><sub>2</sub>² = ' + nf(1 + mu * R * R, 2) + '</span>'],
      ['force le long de la tige', '<i>T</i> = ' + nf(T, 2)]
    ];
    $('cp-val').innerHTML = rows.map(function (r) { return '<span class="k">' + r[0] + '</span><span>' + r[1] + '</span>'; }).join('');
  }
  var raf = null;
  function stop() { if (raf) { cancelAnimationFrame(raf); raf = null; } bplay.textContent = '▶ Raidir la tige'; }
  bplay.addEventListener('click', function () {
    if (raf) { stop(); return; }
    var from = +sa.value, to = 0.05, t0 = null, dur = 4200;
    if (from < 0.3) { from = 2.6; }
    bplay.textContent = '❚❚ Pause';
    function step(ts) {
      if (t0 === null) t0 = ts;
      var k = Math.min(1, (ts - t0) / dur), e = 1 - Math.pow(1 - k, 2);
      sa.value = from + (to - from) * e;
      update();
      if (k < 1) { raf = requestAnimationFrame(step); } else { stop(); }
    }
    raf = requestAnimationFrame(step);
  });
  breset.addEventListener('click', function () { stop(); sm.value = 1; sr.value = 2; sa.value = 1; update(); });
  [sm, sr, sa].forEach(function (e) { e.addEventListener('input', function () { stop(); update(); }); });
  update();
})();
</script>

<details class="encadre">
<summary class="encadre-titre">le calcul de l'inclinaison</summary>

Les masses tournent avec la même vitesse angulaire $\dot\theta$ et la même accélération angulaire $\ddot\theta$. Pour $M\_1$, la composante tangentielle du principe fondamental de la dynamique donne $T\sin\varphi\_1 = m\_1r\_1\ddot\theta$. Pour $M\_2$, la composante radiale donne $T\cos\varphi\_2 = m\_2r\_2\dot\theta^{\\,2}$ (la force de la tige vers l'intérieur fournit l'accélération centripète), et la composante tangentielle donne $F - T\sin\varphi\_2 = m\_2r\_2\ddot\theta$.

La relation $r\_1\sin\varphi\_1 = r\_2\sin\varphi\_2$ permet d'écrire $T\sin\varphi\_2 = \dfrac{r\_1}{r\_2}\\,T\sin\varphi\_1 = \dfrac{m\_1r\_1^2}{r\_2}\\,\ddot\theta$. En divisant par la composante radiale de $M\_2$,

$$\tan\varphi\_2 = \frac{m\_1}{m\_2}\left(\frac{r\_1}{r\_2}\right)^2\frac{\ddot\theta}{\dot\theta^{\\,2}},\qquad \sin\varphi\_1 = \frac{r\_2}{r\_1}\sin\varphi\_2.$$

Avec $m\_1 = m\_2$, $r\_2 = 2r\_1$ et $\ddot\theta = \dot\theta^{\,2}$, on obtient $\tan\varphi\_2 = \frac14$, donc $\varphi\_2 \approx 14^\circ$ et $\sin\varphi\_1 = 2\sin\varphi\_2 \approx 0{,}485$, soit $\varphi\_1 \approx 29^\circ$. L'angle $\varphi\_1$ existe tant que $\frac{r\_2}{r\_1}\sin\varphi\_2 \leqslant 1$&nbsp;; au-delà, il n'y a plus de configuration stationnaire, et le curseur de la figure s'arrête avant.
</details>

## Le moment d'une force

On sait maintenant éliminer la force interne. Les équations tangentielles du modèle incliné sont

$$T\_1 = m\_1r\_1\\,\ddot\theta,\qquad F - T\_2 = m\_2r\_2\\,\ddot\theta.$$

Multiplions la première par $r\_1$ et la seconde par $r\_2$&nbsp;:

$$r\_1T\_1 = m\_1r\_1^2\\,\ddot\theta,\qquad r\_2F - r\_2T\_2 = m\_2r\_2^2\\,\ddot\theta.$$

Comme $r\_1T\_1 = r\_2T\_2$, la somme élimine la force interne&nbsp;:

$$r\_2F = (m\_1r\_1^2 + m\_2r\_2^2)\\,\ddot\theta.$$

Chaque morceau de la formule des moments a maintenant une origine. Le facteur $r\_i$ est celui qui rend les forces internes éliminables. Le $r\_i^2$ du moment d'inertie vient de ce facteur, multiplié par le $r\_i$ de l'accélération $a\_i = r\_i\ddot\theta$. Pour l'exemple chiffré de la section «&nbsp;Deux masses&nbsp;», la loi donne $2rF = 5mr^2\ddot\theta$, soit $\ddot\theta = \frac{2F}{5mr}$&nbsp;: le résultat du bilan d'énergie, que le modèle aligné ne retrouvait pas.

<div class="schema"><div class="sch-flow"><div class="sch-box wide ">$m_i\,a_{i,\mathrm t} = F_{i,\mathrm t} + f_{i,\mathrm t}$</div><div class="sch-down"><span>↓</span><span class="sch-n">le principe fondamental de la dynamique, masse par masse, dans la direction tangentielle</span></div><div class="sch-box wide ">$m_i r_i^2\,\ddot\theta = r_iF_{i,\mathrm t} + r_if_{i,\mathrm t}$</div><div class="sch-down"><span>↓</span><span class="sch-n">on multiplie chaque équation par le rayon $r_i$, car $r_1T_1 = r_2T_2$&nbsp;: c'est la pondération qui rend les forces internes éliminables</span></div><div class="sch-box wide ">$\Big(\sum m_ir_i^2\Big)\ddot\theta = \sum r_iF_{i,\mathrm t} + \underbrace{\sum r_if_{i,\mathrm t}}_{=\,0}$</div><div class="sch-down"><span>↓</span><span class="sch-n">on additionne&nbsp;: les forces internes se détruisent deux à deux</span></div><div class="sch-box wide p">$J\,\ddot\theta = \mathcal M$</div></div><p class="schema-cap">Du principe fondamental de la dynamique à la loi de rotation&nbsp;: le facteur $r_i$ est celui qui élimine les forces internes.</p></div>

Rien, dans la démarche, ne dépend du nombre de masses ni de l'inclinaison de leurs liaisons. Ce qui suit la rend générale, avec les notations usuelles en français&nbsp;: le **moment** d'une force $\vec F$ appliquée en $M$, par rapport à un point $O$, est $\vec{\mathcal M}\_O(\vec F) = \overrightarrow{OM}\wedge\vec F$, et le **moment cinétique** d'un système est $\vec L\_O = \sum\_i \overrightarrow{OM\_i}\wedge m\_i\vec v\_i$. Pour un mouvement dans un plan perpendiculaire à l'axe, le moment de $\vec F$ vaut «&nbsp;force × bras de levier&nbsp;», $\mathcal M = Fh$.

<div class="bloc bloc-theo">
<div class="bloc-titre">Moment cinétique</div>

Pour un système de points matériels dont les interactions mutuelles respectent la forme forte du principe des actions réciproques, et pour un point $O$ fixe,

$$\frac{\mathrm d\vec L\_O}{\mathrm dt} = \sum\_i \overrightarrow{OM\_i}\wedge\vec F^{\mathrm{ext}}\_i.$$

</div>

<details class="encadre">
<summary class="encadre-titre">la démonstration en quatre lignes</summary>

Pour chaque point, comme $O$ est fixe, $\dfrac{\mathrm d}{\mathrm dt}\big(\overrightarrow{OM\_i}\wedge m\_i\vec v\_i\big) = \vec v\_i\wedge m\_i\vec v\_i + \overrightarrow{OM\_i}\wedge m\_i\vec a\_i = \overrightarrow{OM\_i}\wedge\vec F\_i$, car $\vec v\_i\wedge\vec v\_i = \vec 0$.

En sommant, la force $\vec F\_i$ est la somme de la force extérieure et des forces $\vec f\_{j\to i}$ exercées par les autres points. Les termes internes se regroupent par paires&nbsp;:

$$\begin{aligned}\overrightarrow{OM\_i}\wedge\vec f\_{j\to i} + \overrightarrow{OM\_j}\wedge\vec f\_{i\to j} &= \big(\overrightarrow{OM\_i} - \overrightarrow{OM\_j}\big)\wedge\vec f\_{j\to i}\\\\ &= \overrightarrow{M\_jM\_i}\wedge\vec f\_{j\to i} = \vec 0.\end{aligned}$$

La deuxième égalité utilise la forme faible ($\vec f\_{i\to j} = -\vec f\_{j\to i}$), la dernière la forme forte ($\vec f\_{j\to i}$ est parallèle à $\overrightarrow{M\_jM\_i}$).
</details>

Pour un solide qui tourne autour d'un axe fixe avec la vitesse angulaire $\dot\theta$, chaque point est à la distance $r\_i$ de l'axe et le moment cinétique par rapport à l'axe est $L = \sum m\_ir\_i^2\\,\dot\theta = J\dot\theta$. Le théorème donne alors $J\ddot\theta = \mathcal M$, avec $\mathcal M$ la somme des moments des forces extérieures&nbsp;: la loi de rotation, démontrée.

## La rigidité parfaite n'est pas la limite des liaisons raides

Que devient la tige quand on la raidit&nbsp;? Dans la figure, ramenez $\ddot\theta/\dot\theta^{\,2}$ vers zéro&nbsp;: les angles $\varphi\_1$ et $\varphi\_2$ tendent vers zéro et la tige s'aligne avec le rayon. Les composantes tangentielles restent finies, mais la force le long de la tige, $T = T\_1/\sin\varphi\_1$, devient énorme. Pour produire une force tangentielle finie avec une tige presque alignée, il faut tirer très fort sur une tige presque radiale.

La loi $r\_2F = (m\_1r\_1^2 + m\_2r\_2^2)\ddot\theta$, elle, ne dépend pas de ces angles. Une inclinaison aussi petite qu'on veut donne exactement la bonne loi, tandis que l'alignement parfait, tel que le supposait la section «&nbsp;Deux masses&nbsp;», donne une loi fausse. Une rigidité approximative est parfaite, la rigidité parfaite n'est même pas approximativement bonne. Le solide indéformable des manuels évite le piège en postulant d'emblée que les forces de liaison obéissent à la forme forte, ce qui revient à admettre l'hypothèse que cette page a fait apparaître.

La relativité donne une autre raison de se méfier du solide parfait&nbsp;: un tel objet transmettrait les forces instantanément, alors qu'aucun signal ne va plus vite que la lumière. L'argument de cette page est plus modeste et reste classique&nbsp;: il ne repose que sur la géométrie des forces.

## Les manuels, et ce qu'ils laissent dans l'ombre

<div class="tableau-large">

| question | ce que disent la plupart des manuels | ce que montre la reconstruction |
|:--|:--|:--|
| Pourquoi multiplier par $r$&nbsp;? | Pour faire apparaître $rF$, qu'on nomme moment de la force. | Le produit force tangentielle × rayon est la seule pondération qui prenne la même valeur aux deux extrémités d'une interaction (bras de levier). |
| Pourquoi les forces internes disparaissent-elles&nbsp;? | Elles s'annulent deux à deux (actions réciproques). | Opposées ne suffit pas&nbsp;: il faut qu'elles soient portées par la même droite, sans quoi elles forment un couple de forces. |
| D'où vient $J = \sum mr^2$&nbsp;? | C'est une définition. | Il sort des équations pondérées par $r\_i$&nbsp;: un $r\_i$ du poids, un $r\_i$ de l'accélération. |
| Que devient la tige rigide&nbsp;? | Un solide indéformable. | Une limite singulière&nbsp;: la loi est exacte pour toute petite inclinaison, mais l'alignement parfait donne une loi fausse. |
| Quelle loi de la nature est derrière&nbsp;? | Aucune n'est nommée. | L'isotropie de l'espace&nbsp;: forces portées par la droite, conservation du moment cinétique. |

</div>

Les trois démonstrations usuelles se lisent alors autrement.

<ul>
<li><b>Une masse, multiplier par $r$.</b> C'est la section «&nbsp;Une masse&nbsp;»&nbsp;: un calcul correct, mais sans contenu, puisque $F = ma$ suffit.</li>
<li><b>L'énergie cinétique de rotation et le travail.</b> Elle est élégante et ne dépend pas du modèle, mais elle suppose un solide dont les forces internes ne travaillent pas, et ne dit rien du chemin que suit la force pour atteindre l'objet. Le bilan d'énergie de la section «&nbsp;Deux masses&nbsp;» en donne un exemple d'usage.</li>
<li><b>Le moment cinétique vectoriel et le tenseur d'inertie.</b> C'est la voie la plus rigoureuse, mais elle prend pour acquis le moment $\overrightarrow{OM}\wedge\vec F$ au lieu de le produire&nbsp;: l'hypothèse sur les forces internes y est cachée dans la ligne de calcul que la démonstration de la section «&nbsp;Le moment d'une force&nbsp;» rend explicite.</li>
</ul>

## Et ensuite&nbsp;?

<ul>
<li><b>Le moment cinétique et les symétries.</b> La forme forte du principe des actions réciproques est la traduction mécanique de l'isotropie de l'espace, comme la conservation de la quantité de mouvement l'est de l'homogénéité. Le théorème de Noether, dans le cadre hamiltonien, est traité dans <a href="../hamilton/#symétries-et-crochet-de-poisson">Symétries et crochet de Poisson</a>.</li>
<li><b>Le gyroscope.</b> Le moment d'une force est perpendiculaire à la force et au rayon, c'est l'origine de la précession d'une toupie&nbsp;: le moment cinétique varie dans la direction du moment appliqué.</li>
<li><b>Les référentiels tournants.</b> Dans un référentiel en rotation, des «&nbsp;forces d'inertie&nbsp;» apparaissent et le moment cinétique n'est plus conservé tel quel&nbsp;: voir <a href="../coriolis/">Coriolis</a>.</li>
</ul>

> Cross, D. J. «&nbsp;The physical origin of torque and of the rotational second law&nbsp;», *American Journal of Physics* 83 (2), 121-125 (2015). [🌐](https://doi.org/10.1119/1.4896574)
