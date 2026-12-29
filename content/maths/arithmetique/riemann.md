+++
title = "L'hypothèse de Riemann"
date = 2026-11-21T10:00:00+01:00
weight = 5
csscommun = ["maths.css", "dyn.css"]
+++

<style>
.bloc-def > .bloc-titre::before { content: "Définition ("; }
.bloc-prop > .bloc-titre::before { content: "Propriété ("; }
.bloc-theo > .bloc-titre::before { content: "Théorème ("; }
.bloc-titre::after { content: ")"; }
.bloc-sans-genre > .bloc-titre::before, .bloc-sans-genre > .bloc-titre::after { content: ""; }
mjx-container[display="true"]
{
    max-width: 100%;
    overflow-x: auto;
    overflow-y: hidden;
}
.tableau-large
{
    overflow-x: auto;
}
.tableau-large table
{
    width: auto;
    margin: 0 auto;
}
.tableau-large td, .tableau-large th
{
    padding: 0.25em 0.6em;
}
.tableau-large td:first-child
{
    white-space: nowrap;
}
.rz-stage
{
    position: relative;
    width: 100%;
    margin: 0 auto;
}
.rz-stage > svg, .rz-stage > canvas
{
    display: block;
    width: 100%;
    height: auto;
    touch-action: manipulation;
}
.rz-l
{
    color: #334155;
}
.rz-puce
{
    background: rgba(255, 255, 255, 0.82);
    border-radius: 4px;
    padding: 0.05em 0.3em;
    pointer-events: none;
}
.rz-leg
{
    text-align: center;
    font-size: 0.9em;
    margin: 0.35em 0 0;
}
.rz-leg > span
{
    display: inline-block;
    margin: 0 0.5em;
}
.rz-duo
{
    display: flex;
    flex-wrap: wrap;
    gap: 0.6em 1em;
    justify-content: center;
    align-items: flex-start;
}
.dyn-btns button svg
{
    fill: currentColor;
    vertical-align: -1px;
    margin-right: 0.4em;
}
.dyn-btns button[aria-pressed="true"]
{
    background: #004D80;
    color: #fff;
}
.dyn-info
{
    max-width: 38rem;
}
@media (max-width: 480px)
{
    #body-inner .anchor { display: none; }
}
</style>

# L'hypothèse de Riemann

Les nombres premiers $2, 3, 5, 7, 11, 13, \dots$ échappent à toute formule simple qui donnerait le suivant. Pourtant, vus de loin, ils sont très réguliers&nbsp;: il y en a environ $x/\ln x$ parmi les entiers inférieurs à $x$. En 1859, Bernhard Riemann a découvert que cette régularité, et surtout les écarts à cette régularité, se lisent dans les **zéros d'une fonction de variable complexe**, la fonction $\zeta$. Il a conjecturé que ces zéros sont tous alignés sur une même droite. Cette **hypothèse de Riemann** figure parmi les 23 problèmes proposés par Hilbert en 1900 et parmi les sept problèmes du millénaire de l'Institut Clay (un million de dollars). Depuis le 20 novembre 2026, plusieurs démonstrations obtenues avec l'aide d'une intelligence artificielle ont été publiées et [acceptées par des vérificateurs informatiques](#actualite)&nbsp;; les mathématiciens travaillent à les comprendre, et aucune n'a encore paru dans une revue à comité de lecture.

Le chemin qui mène à l'énoncé passe par trois idées&nbsp;:
<ol>
<li><a href="#fonction"><b>Une série, un produit</b></a>&nbsp;: la fonction $\zeta$ s'écrit comme une somme sur tous les entiers et comme un produit sur tous les nombres premiers.</li>
<li><a href="#prolongement"><b>Prolonger une fonction</b></a>&nbsp;: la série n'existe que dans un demi-plan. Deux exemples simples montrent comment la fonction se prolonge au-delà, puis on prolonge $\zeta$.</li>
<li><a href="#zeros"><b>Les zéros</b></a> et <a href="#formule"><b>la formule qui les relie aux nombres premiers</b></a>&nbsp;: chaque zéro est une oscillation dans la répartition des premiers.</li>
</ol>



## Une série, un produit {#fonction}

Le point de départ est la somme des inverses des puissances des entiers. Pour $s = 1$, c'est la série harmonique, qui diverge. Pour $s = 2$, Euler a montré en 1735 qu'elle vaut $\pi^2/6$. Pour un nombre complexe $s = \sigma + \mathrm{i}t$ (avec $\sigma$ et $t$ réels), on pose $n^{-s} = n^{-\sigma}\\,\mathrm{e}^{-\mathrm{i}t\ln n}$&nbsp;: c'est un nombre complexe de module $n^{-\sigma}$ dont l'argument $-t\ln n$ tourne quand $n$ varie. Le module ne dépend que de la partie réelle $\sigma$. Comme la série $\sum n^{-\sigma}$ converge pour $\sigma > 1$, la série converge absolument dans tout le demi-plan $\operatorname{Re}(s) > 1$.

<div class="bloc bloc-def">
<div class="bloc-titre">fonction zêta de Riemann</div>

Pour $\operatorname{Re}(s) > 1$,

$$\zeta(s) = \sum\_{n=1}^{+\infty} \frac{1}{n^s}.$$

</div>

Euler a remarqué en 1737 que cette somme sur *tous les entiers* est aussi un produit sur *tous les nombres premiers*&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">produit d'Euler</div>

Pour $\operatorname{Re}(s) > 1$,

$$\begin{aligned}\zeta(s) &= \prod\_{p\ \text{premier}} \frac{1}{1 - p^{-s}}\\\\ &= \frac{1}{1 - 2^{-s}} \cdot \frac{1}{1 - 3^{-s}}\\\\ &\quad\cdot \frac{1}{1 - 5^{-s}} \cdots\end{aligned}$$

</div>

L'idée se voit sur un crible. Multiplions $\zeta(s)$ par $1 - 2^{-s}$&nbsp;:

$$\begin{aligned}\bigl(1 - 2^{-s}\bigr)\zeta(s) &= \sum\_{n \ge 1} n^{-s}\\\\ &\quad - \sum\_{n \ge 1} (2n)^{-s}.\end{aligned}$$

Le second terme est la somme des termes d'indice pair&nbsp;: ils disparaissent, et il ne reste que les termes d'indice impair. Multiplions ensuite par $1 - 3^{-s}$&nbsp;: les termes dont l'indice est multiple de $3$ disparaissent à leur tour. Multiplier par $1 - p^{-s}$ pour chaque nombre premier $p$ appliqué dans l'ordre, c'est le **crible d'Ératosthène** appliqué aux termes d'une somme. Après avoir éliminé les multiples des $k$ premiers nombres premiers, il ne reste que le terme $1$ et les termes d'indice sans facteur premier parmi ces $k$ nombres, qui sont de plus en plus petits. À la limite, il ne reste que $1$&nbsp;: $\zeta(s)\prod_p (1 - p^{-s}) = 1$.

<div class="dyn-fig">
<div class="fig-titre">Le crible d'Euler</div>
<div id="rz1">
<div class="rz-duo" id="rz1-figs"></div>
<div class="dyn-ctl">
<p class="fig-ctl"><label>exposant <i>s</i> <span class="badge" id="rz1-sv">2,00</span></label><input type="range" id="rz1-s" min="1.05" max="4" step="0.05" value="2"></p>
<p class="fig-ctl"><label>premiers éliminés <i>k</i> <span class="badge" id="rz1-kv">0</span></label><input type="range" id="rz1-k" min="0" max="25" step="1" value="0"></p>
<p class="dyn-btns"><button type="button" id="rz1-go"></button></p>
</div>
<div class="reserve"><p class="fig-val dyn-info" id="rz1-out"></p><p class="fig-val dyn-info" aria-hidden="true">Premiers utilisés&nbsp;: 2, 3, 5, 7, …, 00.<br>Produit = <b>0,0000</b> (ζ(<i>s</i>) = 0,0000)<br>Somme restante ζ/produit = 0,0000 → 1</p></div>
</div>
<p class="dyn-cap">Le crible d'Euler. À gauche, les entiers de $1$ à $64$&nbsp;: à chaque étape, on barre les multiples d'un nouveau nombre premier (couleur de ce premier). À droite, le produit des $k$ premiers facteurs $\frac{1}{1 - p^{-s}}$, en fonction de $k$, se rapproche de la valeur de la série (en magenta). La somme restante $\zeta(s) / \text{produit}$ est ce qu'il reste des termes de la série&nbsp;: elle tend vers $1$. Plus $s$ est proche de $1$, plus la convergence est lente.</p>
</div>

<details class="encadre">
<summary class="encadre-titre">Le calcul&nbsp;: pourquoi la somme sur les entiers est un produit sur les premiers</summary>

On part d'un exemple avec deux nombres premiers seulement, puis on passe à tous. Soit $s$ un nombre complexe de partie réelle $\sigma > 1$.

**Étape 1&nbsp;: un facteur par nombre premier.** Pour un nombre premier $p$, le nombre $p^{-s}$ est de module $p^{-\sigma} < 1$. La série géométrique de raison $p^{-s}$ converge donc, et

$$\begin{aligned}\frac{1}{1 - p^{-s}} &= 1 + p^{-s} + p^{-2s} + \cdots\\\\ &= \sum\_{k=0}^{+\infty} \bigl(p^k\bigr)^{-s}.\end{aligned}$$

Ce facteur contient les termes $n^{-s}$ de *toutes les puissances de $p$* ($n = 1, p, p^2, p^3, \dots$), et de rien d'autre.

**Étape 2&nbsp;: multiplier deux facteurs.** Prenons $p = 2$ et $p = 3$. En développant le produit des deux séries, chaque terme de la première est multiplié par chaque terme de la seconde&nbsp;:

$$\begin{aligned}&\frac{1}{1 - 2^{-s}} \cdot \frac{1}{1 - 3^{-s}}\\\\ &= \Bigl(\sum\_{a \ge 0} \bigl(2^a\bigr)^{-s}\Bigr)\Bigl(\sum\_{b \ge 0} \bigl(3^b\bigr)^{-s}\Bigr)\\\\ &= \sum\_{a \ge 0}\sum\_{b \ge 0} \bigl(2^a 3^b\bigr)^{-s},\end{aligned}$$

car $\bigl(2^a\bigr)^{-s}\bigl(3^b\bigr)^{-s} = \bigl(2^a 3^b\bigr)^{-s}$. Les termes obtenus sont donc les $n^{-s}$ pour les entiers $n = 2^a 3^b$, rangés ci-dessous dans un tableau (une ligne par $a$, une colonne par $b$)&nbsp;:

<div style="overflow-x:auto;">
<table style="margin:0.8em auto;border-collapse:collapse;text-align:center;">
<tr><th style="padding:4px 14px;"></th><th style="padding:4px 14px;">$b = 0$</th><th style="padding:4px 14px;">$b = 1$</th><th style="padding:4px 14px;">$b = 2$</th><th style="padding:4px 14px;">$b = 3$</th></tr>
<tr><th style="padding:4px 14px;">$a = 0$</th><td style="padding:4px 14px;border:1px solid #cbd5e1;">$1$</td><td style="padding:4px 14px;border:1px solid #cbd5e1;">$3$</td><td style="padding:4px 14px;border:1px solid #cbd5e1;">$9$</td><td style="padding:4px 14px;border:1px solid #cbd5e1;">$27$</td></tr>
<tr><th style="padding:4px 14px;">$a = 1$</th><td style="padding:4px 14px;border:1px solid #cbd5e1;">$2$</td><td style="padding:4px 14px;border:1px solid #cbd5e1;">$6$</td><td style="padding:4px 14px;border:1px solid #cbd5e1;">$18$</td><td style="padding:4px 14px;border:1px solid #cbd5e1;">$54$</td></tr>
<tr><th style="padding:4px 14px;">$a = 2$</th><td style="padding:4px 14px;border:1px solid #cbd5e1;">$4$</td><td style="padding:4px 14px;border:1px solid #cbd5e1;background:#fde68a;">$12$</td><td style="padding:4px 14px;border:1px solid #cbd5e1;">$36$</td><td style="padding:4px 14px;border:1px solid #cbd5e1;">$108$</td></tr>
<tr><th style="padding:4px 14px;">$a = 3$</th><td style="padding:4px 14px;border:1px solid #cbd5e1;">$8$</td><td style="padding:4px 14px;border:1px solid #cbd5e1;">$24$</td><td style="padding:4px 14px;border:1px solid #cbd5e1;">$72$</td><td style="padding:4px 14px;border:1px solid #cbd5e1;">$216$</td></tr>
</table>
</div>

Chaque case contient un entier $n = 2^a 3^b$, c'est-à-dire un entier dont les seuls facteurs premiers sont $2$ et $3$&nbsp;; le terme correspondant de la somme est $n^{-s}$. Le développement «&nbsp;terme à terme&nbsp;» est permis parce que les deux séries sont absolument convergentes&nbsp;: on peut alors les multiplier et regrouper les termes dans n'importe quel ordre.

**Étape 3&nbsp;: chaque entier apparaît une fois, et une seule.** Regardons l'entier $12 = 2^2 \cdot 3$ (case colorée). Il n'a qu'une seule écriture sous la forme $2^a 3^b$, avec $a = 2$ et $b = 1$&nbsp;: il figure donc dans une seule case. C'est l'**unicité de la décomposition en facteurs premiers**, et c'est elle qui garantit que la somme obtenue est exactement la somme des $n^{-s}$, avec un coefficient $1$ devant chaque terme&nbsp;:

$$\begin{aligned}&\frac{1}{1 - 2^{-s}} \cdot \frac{1}{1 - 3^{-s}}\\\\ &\quad= \sum\_{\substack{n\ :\ \text{les facteurs premiers}\\\\ \text{de } n \text{ sont } 2 \text{ ou } 3}} n^{-s}.\end{aligned}$$

Si un entier pouvait s'écrire de deux façons, il apparaîtrait deux fois et la formule serait fausse. (Il existe des systèmes de nombres où la décomposition n'est pas unique, par exemple $6 = 2 \cdot 3 = (1 + \sqrt{-5})(1 - \sqrt{-5})$ dans les entiers de $\mathbb{Q}(\sqrt{-5})$&nbsp;: le produit d'Euler y prend une autre forme.)

*Vérification pour $s = 2$.* Le produit vaut $\frac{1}{1 - 1/4} \cdot \frac{1}{1 - 1/9} = \frac{4}{3} \cdot \frac{9}{8} = \frac{3}{2}$. La somme des cases du tableau est $1 + \frac{1}{4} + \frac{1}{9} + \frac{1}{16} + \frac{1}{36} + \frac{1}{64} + \frac{1}{81} + \cdots$, dont les sept termes écrits valent déjà $1{,}48$ environ, et qui tend bien vers $1{,}5$.

**Étape 4&nbsp;: tous les nombres premiers jusqu'à $P$.** Le même raisonnement s'applique à un nombre quelconque de facteurs. Pour les nombres premiers $p \le P$,

$$\begin{aligned}&\prod\_{p \le P} \frac{1}{1 - p^{-s}}\\\\ &\quad= \sum\_{\substack{n\ :\ \text{tous les facteurs}\\\\ \text{premiers de } n \text{ sont} \le P}} n^{-s}.\end{aligned}$$

Cette somme porte sur *presque* tous les entiers. Elle contient tous les $n \le P$, car les facteurs premiers de $n$ sont eux-mêmes $\le n \le P$. Il lui manque seulement certains entiers $n > P$&nbsp;: ceux qui ont au moins un facteur premier supérieur à $P$ (par exemple $2 \cdot 3 \cdot 101$ si $P = 100$).

**Étape 5&nbsp;: faire tendre $P$ vers l'infini.** La somme complète $\zeta(s)$ contient les mêmes termes plus les termes manquants, qui sont tous d'indice $n > P$. Leur total est donc petit&nbsp;: en prenant les modules, $|n^{-s}| = n^{-\sigma}$, et

$$\begin{aligned}&\left| \zeta(s) - \prod\_{p \le P} \frac{1}{1 - p^{-s}} \right|\\\\ &\quad\le \sum\_{n > P} n^{-\sigma}.\end{aligned}$$

Le membre de droite est le reste d'une série convergente (car $\sigma > 1$)&nbsp;: il tend vers $0$ quand $P$ tend vers l'infini. Pour $s = 2$ et $P = 3$, par exemple, il vaut $\sum\_{n > 3} \frac{1}{n^2} \approx 0{,}28$, et l'écart réel est $\zeta(2) - \frac{3}{2} \approx 0{,}14$, bien inférieur. Les produits partiels, calculés pour $P = 2, 3, 5, 7, \dots$, convergent donc vers $\zeta(s)$&nbsp;: c'est la définition d'un produit infini.

*Où sert l'hypothèse $\sigma > 1$&nbsp;?* À deux endroits&nbsp;: les séries géométriques de l'étape 1 convergent parce que $p^{-\sigma} < 1$, et le reste de l'étape 5 tend vers $0$ parce que la série $\sum n^{-\sigma}$ converge. Pour $\sigma \le 1$, ce dernier point est faux (série harmonique), et la formule n'a plus de sens.

</details>


### Une première conséquence&nbsp;: les nombres premiers sont en nombre infini

Faisons tendre $s$ vers $1$ par valeurs supérieures. La série $\sum n^{-s}$ dépasse $\int\_1^{+\infty} x^{-s}\\,\mathrm{d}x = \frac{1}{s - 1}$, donc $\zeta(s) \to +\infty$. S'il n'y avait qu'un nombre fini de nombres premiers $p\_1, \dots, p\_r$, le produit d'Euler serait un produit fini de $r$ facteurs, qui tendrait vers le nombre fini $\prod\_i \frac{1}{1 - 1/p\_i}$. C'est une contradiction&nbsp;: il y a une infinité de nombres premiers. La divergence de la série harmonique code l'infinitude des nombres premiers. On en tire un résultat plus fort&nbsp;: la somme $\sum\_p 1/p$ des inverses des nombres premiers diverge elle aussi (en prenant le logarithme du produit).

### Une seconde conséquence&nbsp;: aucun zéro à droite de la droite $\operatorname{Re}(s) = 1$

Pour $\operatorname{Re}(s) = \sigma > 1$, multiplions $\zeta(s)$ par $\prod\_{p \le P}(1 - p^{-s})$. Le crible dit que le résultat est la somme des $n^{-s}$ sur les entiers sans facteur premier $\le P$, c'est-à-dire $1 + (\text{une somme sur des } n > P)$, qui tend vers $1$ quand $P \to +\infty$. Si l'on avait $\zeta(s) = 0$, ce produit vaudrait $0$ pour tout $P$, et ne pourrait pas tendre vers $1$. Donc $\zeta(s) \neq 0$ quand $\operatorname{Re}(s) > 1$.

Les zéros de $\zeta$ ne peuvent donc pas se trouver là où la série et le produit sont définis. S'ils existent, c'est ailleurs, là où la série diverge. Pour les chercher, il faut d'abord donner un sens à $\zeta(s)$ pour $\operatorname{Re}(s) \le 1$.

## Prolonger une fonction {#prolongement}

La série $\sum n^{-s}$ diverge pour $\operatorname{Re}(s) \le 1$. Or c'est précisément en $s = \frac{1}{2} + \mathrm{i}t$, dans cette zone, que se jouera l'hypothèse. Riemann définit $\zeta$ sur le plan complexe entier (privé de $s = 1$) par **prolongement analytique**. Deux exemples plus simples montrent ce que cela veut dire.

### Premier exemple&nbsp;: la série géométrique

La série $1 + z + z^2 + \cdots$ converge pour $|z| < 1$, et vaut alors $\frac{1}{1 - z}$. Pour $|z| \ge 1$, elle diverge (ses termes ne tendent même pas vers $0$). Pourtant la fonction $\frac{1}{1 - z}$ est parfaitement définie pour tout $z \neq 1$. Dire qu'elle « prolonge » la série n'est pas une convention&nbsp;: c'est la *seule* façon de prolonger la fonction en restant dans la classe des fonctions analytiques.

Une fonction est **analytique** (ou holomorphe) sur un ouvert si, autour de chaque point, elle est somme d'une série entière. Ces fonctions sont rigides&nbsp;:

<div class="bloc bloc-theo">
<div class="bloc-titre">unicité du prolongement analytique</div>

Soit $U$ un ouvert connexe du plan complexe, et soient $f$ et $g$ deux fonctions analytiques sur $U$. Si $f = g$ sur un petit disque contenu dans $U$ (ou plus généralement sur un ensemble ayant un point d'accumulation dans $U$), alors $f = g$ sur tout $U$.

</div>

Les valeurs d'une fonction analytique sur un petit disque déterminent donc tout le reste. Il existe au plus un prolongement analytique à un domaine plus grand.

Voyons comment il se construit concrètement. La série en $0$ converge dans le disque de centre $0$ et de rayon $1$, c'est-à-dire jusqu'au point où la fonction cesse d'être définie, le pôle $z = 1$. Choisissons un autre centre $c$ dans ce disque et développons la fonction en série entière autour de $c$&nbsp;:

$$\begin{aligned}\frac{1}{1 - z} &= \frac{1}{(1 - c) - (z - c)}\\\\ &= \sum\_{n=0}^{+\infty} \frac{(z - c)^n}{(1 - c)^{n+1}}.\end{aligned}$$

Cette série converge dans le disque de centre $c$ et de rayon $|1 - c|$, la distance de $c$ au pôle. Elle donne les mêmes valeurs que la première dans l'intersection des deux disques, mais converge aussi en des points où la première diverge. On recommence à partir d'un nouveau centre, pris dans le nouveau disque, et ainsi de suite&nbsp;: une chaîne de disques qui contourne le pôle.

<div class="dyn-fig">
<div class="fig-titre">Prolonger 1/(1 − <i>z</i>) de disque en disque</div>
<div id="rz2">
<div class="dyn-ctl">
<p class="fig-ctl"><label>termes de la série <span class="badge" id="rz2-nv">30</span></label><input type="range" id="rz2-n" min="1" max="80" step="1" value="30"></p>
<p class="dyn-btns"><button type="button" id="rz2-ch">Prolonger de proche en proche</button> <button type="button" id="rz2-rs">↺ Recommencer</button></p>
</div>
<div class="reserve"><p class="fig-val dyn-info" id="rz2-out"></p><p class="fig-val dyn-info" aria-hidden="true">centre <i>c</i> = −0,00 + 0,00 i, rayon = |1 − <i>c</i>| = 0,00<br>point <i>z</i> = −0,00 + 0,00 i, distance à <i>c</i> = 0,00 : <b>hors du disque, la série diverge</b><br>valeur de 1/(1 − <i>z</i>) = 0,000 + 0,000 i<br>somme de 00 termes de la série en <i>c</i> = −000,000 + 0000,000 i (écart 0000,000)<br>somme de 00 termes de la série en 0 (1 + <i>z</i> + <i>z</i><sup>2</sup> + …) = −000,000 + 0000,000 i (écart 0000,000)</p></div>
</div>
<p class="dyn-cap">Le disque de convergence de la série de Taylor de $\frac{1}{1 - z}$ en $c$ (en vert) a pour rayon la distance de $c$ au pôle $1$. Déplacez $c$ et le point $z$. Dans le disque, la somme partielle s'approche de $\frac{1}{1 - z}$&nbsp;; en dehors, elle diverge, alors que $\frac{1}{1 - z}$ reste définie. Le bouton fait avancer le centre de proche en proche autour du pôle&nbsp;: les disques (pointillés) se recouvrent et finissent par atteindre l'autre côté de $1$. Placez alors $z$ dans le dernier disque&nbsp;: la série en $0$ y diverge, la série en $c$ donne la bonne valeur.</p>
</div>

<div class="encadre">
<div class="encadre-titre">Que signifie «&nbsp;$1 + 2 + 4 + 8 + \cdots = -1$&nbsp;»&nbsp;?</div>
<p>En $z = 2$, la série $1 + 2 + 4 + 8 + \cdots$ diverge, évidemment&nbsp;: aucune somme ne vaut $-1$. Ce qui vaut $-1$, c'est la valeur en $z = 2$ du prolongement analytique de la fonction définie par la série, c'est-à-dire $\frac{1}{1 - 2}$. Les formules de ce genre (dont la plus célèbre est « $1 + 2 + 3 + \cdots = -\frac{1}{12}$ », voir plus bas) disent ce que vaut la fonction prolongée, pas ce que vaut une somme.</p>
</div>

### Deuxième exemple&nbsp;: la factorielle

On sait calculer $n! = 1 \times 2 \times \cdots \times n$ pour $n$ entier. Existe-t-il une fonction analytique qui interpole ces valeurs, par exemple pour $\frac{1}{2}$&nbsp;? Euler a trouvé la **fonction Gamma**&nbsp;:

$$\Gamma(s) = \int\_0^{+\infty} t^{s-1}\\,\mathrm{e}^{-t}\\,\mathrm{d}t.$$

L'intégrale converge seulement pour $\operatorname{Re}(s) > 0$. Mais elle vérifie $\Gamma(s + 1) = s\\,\Gamma(s)$ (preuve ci-dessous), d'où $\Gamma(n) = (n - 1)!$. Cette relation permet de calculer $\Gamma$ là où l'intégrale n'existe pas&nbsp;:

$$\begin{gathered}\Gamma(s) = \frac{\Gamma(s + 1)}{s}\\\\ \text{définit } \Gamma \text{ pour } -1 < \operatorname{Re}(s) < 0.\end{gathered}$$

Par exemple, $\Gamma\bigl(-\tfrac{1}{2}\bigr) = \frac{\Gamma(1/2)}{-1/2} = -2\sqrt{\pi}$. On recommence pour $-2 < \operatorname{Re}(s) < -1$ avec $\Gamma(s) = \frac{\Gamma(s + 2)}{s(s + 1)}$, et ainsi de suite. La fonction obtenue est définie sur tout le plan complexe, sauf aux entiers négatifs ou nuls, qui sont des pôles.

<details class="encadre">
<summary class="encadre-titre">Le calcul&nbsp;: la relation $\Gamma(s + 1) = s\,\Gamma(s)$</summary>

Pour $\operatorname{Re}(s) > 0$, une intégration par parties donne

$$\begin{aligned}\Gamma(s + 1) &= \int\_0^{+\infty} t^{s}\\,\mathrm{e}^{-t}\\,\mathrm{d}t\\\\ &= \Bigl[-t^{s}\mathrm{e}^{-t}\Bigr]\_0^{+\infty}\\\\ &\quad + s \int\_0^{+\infty} t^{s-1}\\,\mathrm{e}^{-t}\\,\mathrm{d}t\\\\ &= s\\,\Gamma(s).\end{aligned}$$

Le crochet est nul&nbsp;: en $0$ parce que $\operatorname{Re}(s) > 0$, en $+\infty$ parce que l'exponentielle l'emporte sur toute puissance. Comme $\Gamma(1) = \int\_0^{+\infty} \mathrm{e}^{-t}\mathrm{d}t = 1$, on obtient par récurrence $\Gamma(n) = (n - 1)!$.

</details>

<div class="dyn-fig">
<div class="fig-titre">La fonction Γ, prolongée vers la gauche</div>
<div id="rz3">
<div class="dyn-ctl">
<p class="fig-ctl"><label>étapes de prolongement <span class="badge" id="rz3-kv">2</span></label><input type="range" id="rz3-k" min="0" max="6" step="1" value="2"></p>
<p class="fig-ctl"><label>point <i>x</i> <span class="badge" id="rz3-xv">−0,50</span></label><input type="range" id="rz3-x" min="-4.3" max="4.3" step="0.01" value="-0.5"></p>
<p class="dyn-btns"><button type="button" id="rz3-go"></button></p>
</div>
<div class="reserve"><p class="fig-val dyn-info" id="rz3-out"></p><p class="fig-val dyn-info" aria-hidden="true">Γ(−4,30) = Γ(0,70) / [(−4,30) · (−3,30) · (−2,30) · (−1,30) · (−0,30)] = 0,0000 / −00,0000 = <b>−0,0000</b> (point pas encore atteint par le prolongement)</p></div>
</div>
<p class="dyn-cap">La fonction $\Gamma$ sur la droite réelle. Les points sont la factorielle. La courbe bleue est donnée par l'intégrale d'Euler ($x > 0$). Chaque étape de prolongement (curseur) utilise $\Gamma(x) = \Gamma(x + 1)/x$ pour passer à l'intervalle de gauche. Les verticales magenta sont les pôles. Le curseur $x$ affiche le calcul de $\Gamma(x)$ par cette relation.</p>
</div>

Ces deux exemples donnent la recette&nbsp;: prolonger, c'est trouver une identité qui ramène le calcul dans la zone où la définition de départ fonctionne. Pour $\zeta$, il en faut deux.

### Prolonger $\zeta$&nbsp;: de la droite $\operatorname{Re}(s) = 1$ à $\operatorname{Re}(s) = 0$

La série $\sum n^{-s}$ diverge dès que $\operatorname{Re}(s) \le 1$. Mais en l'alternant, on gagne une unité de convergence. Posons

$$\begin{aligned}\eta(s) &= \sum\_{n=1}^{+\infty} \frac{(-1)^{n-1}}{n^s}\\\\ &= 1 - \frac{1}{2^s} + \frac{1}{3^s} - \cdots\end{aligned}$$

Cette série converge pour $\operatorname{Re}(s) > 0$ (une série alternée dont les termes décroissent vers $0$ converge). Et pour $\operatorname{Re}(s) > 1$, on a

$$\eta(s) = \bigl(1 - 2^{1-s}\bigr)\zeta(s).$$

<details class="encadre">
<summary class="encadre-titre">Le calcul&nbsp;: le lien entre $\eta$ et $\zeta$</summary>

Pour $\operatorname{Re}(s) > 1$, séparons les indices pairs et impairs dans $\zeta(s)$&nbsp;:

$$\begin{aligned}&\zeta(s) - 2 \sum\_{n \ge 1} (2n)^{-s}\\\\ &\quad= \sum\_{n \ge 1} n^{-s} - 2 \sum\_{n\ \text{pair}} n^{-s}\\\\ &\quad= \sum\_{n\ \text{impair}} n^{-s} - \sum\_{n\ \text{pair}} n^{-s}\\\\ &\quad= \eta(s).\end{aligned}$$

Or $2 \sum (2n)^{-s} = 2 \cdot 2^{-s}\zeta(s) = 2^{1-s}\zeta(s)$. D'où $\bigl(1 - 2^{1-s}\bigr)\zeta(s) = \eta(s)$.

*Le prolongement.* Les deux membres de $\zeta(s) = \frac{\eta(s)}{1 - 2^{1-s}}$ sont analytiques pour $\operatorname{Re}(s) > 0$, sauf aux points où $2^{1-s} = 1$, soit $s = 1 + \frac{2\pi\mathrm{i}k}{\ln 2}$ ($k$ entier). Le membre de droite définit donc une fonction analytique sur $\operatorname{Re}(s) > 0$ (privé de ces points), qui coïncide avec $\zeta$ pour $\operatorname{Re}(s) > 1$. D'après l'unicité du prolongement, c'est le prolongement de $\zeta$.

*Les points exceptionnels.* En $s = 1$, le numérateur tend vers $\eta(1) = \ln 2$ (série harmonique alternée) et le dénominateur $1 - 2^{1-s} \sim (s - 1)\ln 2$. Donc $\zeta(s) \sim \frac{1}{s - 1}$&nbsp;: c'est un **pôle simple de résidu $1$**. Aux autres points $s = 1 + \frac{2\pi \mathrm{i} k}{\ln 2}$ ($k \neq 0$), le numérateur s'annule aussi et la fonction reste finie. En particulier, $\eta(s) \to \frac{1}{2}$ quand $s \to 0^+$ et $1 - 2^{1-s} \to -1$, d'où $\zeta(0) = -\frac{1}{2}$.

</details>


<div class="dyn-fig">
<div class="fig-titre">La fonction ζ sur la droite réelle</div>
<div id="rz4">
<p class="rz-leg"><span style="color:#970E53">■ équation fonctionnelle</span> <span style="color:#006C65">■ série alternée</span> <span style="color:#C2770B">■ la série converge</span></p>
<div class="dyn-ctl">
<p class="fig-ctl"><label>termes <i>N</i> <span class="badge" id="rz4-nv">20</span></label><input type="range" id="rz4-n" min="1" max="200" step="1" value="20"></p>
<p class="fig-ctl"><label>point <i>s</i> <span class="badge" id="rz4-sv">0,50</span></label><input type="range" id="rz4-s" min="-4.5" max="4.2" step="0.01" value="0.5"></p>
<p class="dyn-btns"><button type="button" id="rz4-go"></button></p>
</div>
<div class="reserve"><p class="fig-val dyn-info" id="rz4-out"></p><p class="fig-val dyn-info" aria-hidden="true">en <i>s</i> = −0,00 : <b>ζ(<i>s</i>) = −0,0000</b> ; somme partielle de la série = <b>0000000,000</b> ; série alternée / (1 − 2<sup>1−<i>s</i></sup>) = <b>(non définie)</b></p></div>
</div>
<p class="dyn-cap">La fonction $\zeta$ sur la droite réelle. À droite de $1$ (zone orange), la somme partielle de la série (orange) converge vers $\zeta(s)$ quand le nombre de termes augmente. Entre $0$ et $1$ (zone verte), elle diverge, mais la série alternée divisée par $1 - 2^{1-s}$ (verte) converge, lentement, vers la même courbe que celle que donne le prolongement (bleue). À gauche de $0$, aucune des deux séries ne marche&nbsp;: la courbe bleue vient de l'équation fonctionnelle ci-dessous. Les points sont les valeurs $\zeta(2) = \frac{\pi^2}{6}$, $\zeta(0) = -\frac{1}{2}$, $\zeta(-1) = -\frac{1}{12}$&nbsp;; les cercles sont les zéros en $-2$ et $-4$.</p>
</div>

### Prolonger $\zeta$&nbsp;: le plan complexe entier

Pour $\operatorname{Re}(s) \le 0$, Riemann utilise une symétrie cachée.

<div class="bloc bloc-theo">
<div class="bloc-titre">équation fonctionnelle de Riemann</div>

La fonction $\zeta$ se prolonge en une fonction analytique sur $\mathbb{C} \setminus \\{1\\}$, avec un pôle simple en $1$, et la fonction $\Lambda(s) = \pi^{-s/2}\\,\Gamma\\!\left(\frac{s}{2}\right)\zeta(s)$ vérifie

$$\Lambda(s) = \Lambda(1 - s).$$

</div>

L'équation relie la valeur en $s$ à la valeur en $1 - s$, symétrique par rapport à $\frac{1}{2}$. Si $\operatorname{Re}(s) < 0$, alors $\operatorname{Re}(1 - s) > 1$&nbsp;: la zone qu'on ne sait pas calculer est ramenée à celle où la série converge. C'est le même mécanisme que pour $\Gamma$. Elle se réécrit

$$\begin{aligned}\zeta(s) &= 2^s\\,\pi^{s-1}\\,\sin\\!\left(\frac{\pi s}{2}\right)\\\\ &\quad\times\Gamma(1 - s)\\,\zeta(1 - s).\end{aligned}$$

Elle donne aussitôt des valeurs et des zéros&nbsp;:
<ul>
<li>le facteur $\sin\!\left(\frac{\pi s}{2}\right)$ s'annule en $s = -2, -4, -6, \dots$ alors que les autres facteurs (dont $\zeta(1 - s)$, non nul car $\operatorname{Re}(1 - s) > 1$) ne s'annulent pas&nbsp;: ce sont les <b>zéros triviaux</b> de $\zeta$&nbsp;;</li>
<li>en $s = -1$, on trouve $\zeta(-1) = -\frac{1}{12}$. C'est la valeur de la fonction prolongée, et c'est le sens qu'il faut donner à «&nbsp;$1 + 2 + 3 + 4 + \cdots = -\frac{1}{12}$&nbsp;»&nbsp;: la série $\sum n^{-s}$ en $s = -1$ diverge, mais la fonction $\zeta$ vaut $-\frac{1}{12}$ en ce point.</li>
</ul>

<details class="encadre">
<summary class="encadre-titre">Le calcul&nbsp;: d'où vient l'équation fonctionnelle (la fonction thêta)</summary>

*Étape 1&nbsp;: une intégrale pour $\zeta$.* Pour $\operatorname{Re}(s) > 1$, le changement de variable $t = \pi n^2 x$ dans $\Gamma(s/2)$ donne $\pi^{-s/2}\Gamma(s/2)\\,n^{-s} = \int\_0^{+\infty} x^{s/2 - 1}\mathrm{e}^{-\pi n^2 x}\\,\mathrm{d}x$. En sommant sur $n \ge 1$, avec $\omega(x) = \sum\_{n \ge 1} \mathrm{e}^{-\pi n^2 x}$,

$$\Lambda(s) = \int\_0^{+\infty} x^{s/2 - 1}\\,\omega(x)\\,\mathrm{d}x.$$

*Étape 2&nbsp;: la symétrie de la fonction thêta.* La formule de Poisson (ou la symétrie de Jacobi) donne, pour $\theta(x) = \sum\_{n \in \mathbb{Z}} \mathrm{e}^{-\pi n^2 x} = 1 + 2\omega(x)$, la relation $\theta(1/x) = \sqrt{x}\\,\theta(x)$. Autrement dit $\omega(1/x) = \sqrt{x}\\,\omega(x) + \frac{\sqrt{x} - 1}{2}$.

*Étape 3&nbsp;: couper en $x = 1$.* Séparons l'intégrale en $\int\_0^1 + \int\_1^{+\infty}$. Dans la première, le changement de variable $x \to 1/x$ et la relation de l'étape 2 donnent

$$\begin{aligned}&\int\_0^1 x^{s/2 - 1}\omega(x)\\,\mathrm{d}x\\\\ &= \int\_1^{+\infty} x^{-s/2 - 1}\Bigl(\sqrt{x}\\,\omega(x)\\\\ &\qquad + \tfrac{\sqrt{x} - 1}{2}\Bigr)\mathrm{d}x\\\\ &= \int\_1^{+\infty} x^{-s/2 - 1/2}\omega(x)\\,\mathrm{d}x\\\\ &\qquad + \frac{1}{s - 1} - \frac{1}{s},\end{aligned}$$

car $\int\_1^{+\infty} x^{-s/2 - 1/2}\mathrm{d}x = \frac{2}{s - 1}$ et $\int\_1^{+\infty} x^{-s/2 - 1}\mathrm{d}x = \frac{2}{s}$. Comme $\frac{1}{s - 1} - \frac{1}{s} = \frac{1}{s(s - 1)}$,

$$\begin{aligned}\Lambda(s) &= \frac{1}{s(s - 1)}\\\\ &+ \int\_1^{+\infty}\Bigl(x^{s/2 - 1}\\\\ &\qquad + x^{-(s + 1)/2}\Bigr)\omega(x)\\,\mathrm{d}x.\end{aligned}$$

*Étape 4&nbsp;: conclure.* Comme $\omega(x)$ décroît comme $\mathrm{e}^{-\pi x}$, l'intégrale converge pour tout $s$ complexe et définit une fonction analytique de $s$. Le membre de droite est ainsi analytique sur $\mathbb{C}$, sauf aux pôles de $\frac{1}{s(s - 1)}$, en $0$ et en $1$. Il est invariant par $s \to 1 - s$ (les deux termes de l'intégrale s'échangent). Cela prolonge $\Lambda$ à $\mathbb{C} \setminus \\{0, 1\\}$ et démontre $\Lambda(s) = \Lambda(1 - s)$. Enfin $\zeta(s) = \pi^{s/2}\Lambda(s)/\Gamma(s/2)$&nbsp;: comme $1/\Gamma$ est entière et s'annule en $0, -2, -4, \dots$, le pôle de $\Lambda$ en $0$ est compensé, $\zeta$ est analytique sauf en $1$, et elle s'annule en $-2, -4, \dots$

</details>


## Les zéros de $\zeta$ {#zeros}

Que sait-on, sans effort, sur les zéros de $\zeta$&nbsp;?
<ul>
<li>Il n'y en a pas pour $\operatorname{Re}(s) > 1$ (le produit d'Euler, plus haut).</li>
<li>Il n'y en a pas pour $\operatorname{Re}(s) < 0$, sauf les zéros triviaux $-2, -4, -6, \dots$ (équation fonctionnelle).</li>
<li>Il n'y en a pas non plus sur les droites $\operatorname{Re}(s) = 1$ (Hadamard et de la Vallée Poussin, 1896) et $\operatorname{Re}(s) = 0$.</li>
</ul>

Les autres zéros, appelés **zéros non triviaux**, sont donc dans la bande $0 < \operatorname{Re}(s) < 1$, la **bande critique**. Ils ont deux symétries. Comme $\zeta(\bar{s}) = \overline{\zeta(s)}$, si $\rho$ est un zéro, $\bar{\rho}$ l'est aussi (symétrie par rapport à l'axe réel). Et d'après l'équation fonctionnelle, $1 - \rho$ en est un autre (symétrie par rapport à la droite $\operatorname{Re}(s) = \frac{1}{2}$, la **droite critique**). Les zéros viennent donc par quadruplets $\rho, \bar{\rho}, 1 - \rho, 1 - \bar{\rho}$, sauf ceux de la droite critique, qui viennent par paires $\frac{1}{2} \pm \mathrm{i}\gamma$.

<div class="bloc bloc-theo bloc-sans-genre">
<div class="bloc-titre">Hypothèse de Riemann</div>

Tous les zéros non triviaux de la fonction $\zeta$ ont pour partie réelle $\frac{1}{2}$.

</div>

On connaît les premiers zéros avec précision&nbsp;: $\frac{1}{2} \pm 14{,}1347\mathrm{i}$, $\frac{1}{2} \pm 21{,}0220\mathrm{i}$, $\frac{1}{2} \pm 25{,}0109\mathrm{i}$, $\frac{1}{2} \pm 30{,}4249\mathrm{i}$, … Voyons-les sur la carte de $\zeta$.

<div class="dyn-fig">
<div class="fig-titre">La carte de ζ dans le plan complexe</div>
<div id="rz5">
<div class="rz-stage" style="max-width:600px"><canvas id="rz5-cv" width="600" height="330" role="img" aria-label="Coloriage de la fonction ζ dans le plan complexe : la couleur donne l'argument de ζ(s), la luminosité son module. Les zéros apparaissent en noir, le pôle en s = 1 en blanc. Les zéros non triviaux sont alignés sur la droite Re(s) = 1/2." style="border:1px solid #cbd5e1;border-radius:10px;cursor:crosshair;"></canvas></div>
<div class="dyn-ctl">
<p class="fig-ctl"><label>hauteur <i>t</i> de la fenêtre <span class="badge" id="rz5-tv">14,13</span></label><input type="range" id="rz5-t" min="0" max="60" step="0.05" value="14.13"></p>
<p class="dyn-btns"><button type="button" id="rz5-ov">Vue d'ensemble</button> <button type="button" id="rz5-nx">Zoom sur un zéro</button> <button type="button" id="rz5-go"></button></p>
</div>
<p class="fig-val dyn-info" id="rz5-out">Passez le pointeur sur l'image pour lire la valeur de ζ(<i>s</i>). À droite, la règle donne la hauteur <i>t</i> de la fenêtre&nbsp;: cliquez dessus pour y aller.</p>
</div>
<p class="dyn-cap">La fonction $\zeta$ dans le plan complexe. La teinte donne l'argument de $\zeta(s)$, la luminosité son module&nbsp;: autour d'un zéro (zone sombre), toutes les couleurs se rencontrent&nbsp;; près du pôle en $s = 1$, $\zeta$ devient très grande (zone claire). En « vue d'ensemble », on voit le pôle et les zéros triviaux sur l'axe réel. Le bouton «&nbsp;Zoom sur un zéro&nbsp;» zoome de façon continue depuis la vue d'ensemble jusqu'au premier zéro non trivial, puis fait glisser la fenêtre d'un zéro au suivant le long de la droite critique (pointillés blancs), où ils sont alignés. La règle à droite situe la fenêtre sur l'axe des ordonnées $t$&nbsp;; on peut cliquer dessus, ou utiliser le curseur.</p>
</div>

Une autre façon de voir les zéros&nbsp;: suivre la courbe décrite par $\zeta\\!\left(\frac{1}{2} + \mathrm{i}t\right)$ quand $t$ augmente.

<div class="dyn-fig">
<div class="fig-titre">ζ le long de la droite critique</div>
<div id="rz6">
<div class="rz-duo" id="rz6-svgs"></div>
<div class="dyn-ctl">
<p class="fig-ctl"><label>hauteur <i>t</i> <span class="badge" id="rz6-tv">0,00</span></label><input type="range" id="rz6-t" min="0" max="52" step="0.02" value="0"></p>
<p class="dyn-btns"><button type="button" id="rz6-go"></button></p>
</div>
<div class="reserve"><p class="fig-val dyn-info" id="rz6-out"></p><p class="fig-val dyn-info" aria-hidden="true"><i>t</i> = 00,00 : ζ(½ + <i>it</i>) = −0,000 − 0,000 i, |ζ| = 0,000 — zéros déjà franchis : <b>00</b> <b>(la courbe passe près de l'origine)</b></p></div>
</div>
<p class="dyn-cap">À gauche, la courbe $t \mapsto \zeta\left(\frac{1}{2} + \mathrm{i}t\right)$ dans le plan complexe. Elle s'enroule en boucles, et chaque passage par l'origine est un zéro de $\zeta$ sur la droite critique. À droite, son module, qui s'annule aux zéros connus (traits magenta sur l'axe).</p>
</div>

L'hypothèse affirme que *tous* les zéros sont sur cette droite. Pour un zéro $\rho = \beta + \mathrm{i}\gamma$ hors de la droite, on aurait $\beta \neq \frac{1}{2}$, et trois autres zéros symétriques.

## Où se cachent les nombres premiers {#formule}

### Compter les nombres premiers

Notons $\pi(x)$ le nombre de nombres premiers inférieurs ou égaux à $x$ (rien à voir avec le nombre $\pi$). Gauss et Legendre ont constaté, vers 1800, que $\pi(x)$ est proche de $\frac{x}{\ln x}$, et encore plus proche du **logarithme intégral**

$$\mathrm{li}(x) = \int\_2^x \frac{\mathrm{d}t}{\ln t}.$$

Cette approximation est le **théorème des nombres premiers**, démontré en 1896 par Hadamard et de la Vallée Poussin. Leur démonstration utilise exactement l'absence de zéros de $\zeta$ sur la droite $\operatorname{Re}(s) = 1$. La question est maintenant de savoir *à quel point* $\mathrm{li}(x)$ approche $\pi(x)$.

<div class="dyn-fig">
<div class="fig-titre">Compter les nombres premiers</div>
<div id="rz8">
<div class="dyn-ctl">
<p class="fig-ctl"><label>jusqu'à <i>x</i> = <span class="badge" id="rz8-xv">3 162</span></label><input type="range" id="rz8-x" min="1.4" max="5" step="0.01" value="3.5"></p>
<p class="dyn-btns"><button type="button" id="rz8-go"></button></p>
</div>
<div class="reserve"><p class="fig-val dyn-info" id="rz8-out"></p><p class="fig-val dyn-info" aria-hidden="true"><i>x</i> = 000 000 : π(<i>x</i>) = <b>0 000</b>, li(<i>x</i>) = 0000,0, <i>x</i>/ln <i>x</i> = 0000,0 ; écart π − li = <b>−00,0</b>, enveloppe √<i>x</i> ln <i>x</i>/(8π) = 000,0</p></div>
</div>
<p class="dyn-cap">Le nombre de nombres premiers $\pi(x)$ (en noir, un escalier), comparé à $\frac{x}{\ln x}$ (en orange) et à $\mathrm{li}(x)$ (en vert, pointillés). Le logarithme intégral suit l'escalier de très près. En bas&nbsp;: l'écart $\pi(x) - \mathrm{li}(x)$. Il reste bien en dessous de $\pm\frac{\sqrt{x}\ln x}{8\pi}$ (pointillés bleus, tracés pour $x \ge 2657$), la borne que garantirait l'hypothèse de Riemann.</p>
</div>

### Le pont&nbsp;: la dérivée logarithmique du produit d'Euler

Il est plus commode de compter les premiers avec un poids. On note $\Lambda(n) = \ln p$ si $n$ est une puissance $p^k$ d'un nombre premier $p$ (avec $k \ge 1$), et $\Lambda(n) = 0$ sinon (c'est la fonction de von Mangoldt). La **fonction de Chebyshev** est

$$\psi(x) = \sum\_{n \le x} \Lambda(n) = \sum\_{p^k \le x} \ln p.$$

C'est un escalier qui monte de $\ln p$ à chaque puissance d'un nombre premier $p$. Le lien avec $\zeta$ vient du produit d'Euler&nbsp;:

<div class="bloc bloc-prop">
<div class="bloc-titre">dérivée logarithmique de ζ</div>

Pour $\operatorname{Re}(s) > 1$,

$$-\frac{\zeta^{\prime}(s)}{\zeta(s)} = \sum\_{n=1}^{+\infty} \frac{\Lambda(n)}{n^s}.$$

</div>


<details class="encadre">
<summary class="encadre-titre">Le calcul&nbsp;: la dérivée logarithmique du produit d'Euler</summary>

Le produit d'Euler donne $\ln \zeta(s) = -\sum\_p \ln\bigl(1 - p^{-s}\bigr)$. On dérive terme à terme&nbsp;:

$$\begin{aligned}\frac{\zeta^{\prime}(s)}{\zeta(s)} &= -\sum\_p \frac{\ln p\\,p^{-s}}{1 - p^{-s}}\\\\ &= -\sum\_p \ln p \sum\_{k \ge 1} p^{-ks}\\\\ &= -\sum\_{n \ge 1} \frac{\Lambda(n)}{n^s},\end{aligned}$$

où l'on a développé $\frac{p^{-s}}{1 - p^{-s}} = \sum\_{k \ge 1} p^{-ks}$ (série géométrique).

</details>


À gauche, une fonction qui ne dépend que de $\zeta$&nbsp;; à droite, une somme qui ne dépend que des nombres premiers. Pour passer de cette somme à l'escalier $\psi(x)$, on utilise une intégrale de contour (formule de Perron), qui exprime $\psi(x)$ comme une intégrale de $-\frac{\zeta^{\prime}}{\zeta}(s)\frac{x^s}{s}$ le long d'une droite verticale. On déplace ensuite le contour vers la gauche. À chaque pôle de $-\frac{\zeta^{\prime}}{\zeta}$ rencontré, on récupère un résidu. Or $-\frac{\zeta^{\prime}}{\zeta}$ a des pôles&nbsp;:
<ul>
<li>en $s = 1$ (le pôle de $\zeta$), de résidu $1$, qui donne le terme $x$&nbsp;;</li>
<li>en chaque zéro $\rho$ de $\zeta$, de résidu $-1$ (compté avec la multiplicité du zéro), qui donne un terme $-\frac{x^\rho}{\rho}$&nbsp;;</li>
<li>en les zéros triviaux, qui donnent un terme de plus petite taille.</li>
</ul>

### La formule explicite

On obtient la formule suivante, due à von Mangoldt (1895) à partir des idées de Riemann.

<div class="bloc bloc-theo">
<div class="bloc-titre">formule explicite de von Mangoldt</div>

Pour $x > 1$ qui n'est pas une puissance de nombre premier,

$$\begin{aligned}\psi(x) &= x - \sum\_{\rho} \frac{x^\rho}{\rho} - \ln(2\pi)\\\\ &\quad - \frac{1}{2}\ln\bigl(1 - x^{-2}\bigr),\end{aligned}$$

où la somme porte sur les zéros non triviaux $\rho$ de $\zeta$ (comptés avec multiplicité et regroupés par paires $\rho, \bar{\rho}$).

</div>

Le terme principal $x$ est le théorème des nombres premiers. Tous les écarts à cette tendance sont dus aux zéros. Pour un zéro $\rho = \frac{1}{2} + \mathrm{i}\gamma$ sur la droite critique, on a $x^\rho = \sqrt{x}\\,\mathrm{e}^{\mathrm{i}\gamma\ln x}$&nbsp;: une **onde** d'amplitude $\sqrt{x}$ qui oscille en fonction de $\ln x$, avec la fréquence $\gamma$. Chaque zéro apporte sa fréquence. Reconstruire l'escalier des nombres premiers est une synthèse de Fourier dont les fréquences sont les ordonnées des zéros.

La reconstruction de cet escalier, zéro après zéro, est animée [plus bas](#reconstruction).


### La même formule pour $\pi(x)$

La fonction qu'on cherche vraiment à reconstruire est $\pi(x)$, le nombre de premiers inférieurs ou égaux à $x$. Riemann a donné une formule directe pour elle. Il compte chaque puissance $p^k$ d'un nombre premier avec le poids $\frac{1}{k}$, ce qui définit $J(x) = \sum\_{k \ge 1} \frac{1}{k}\\,\pi\bigl(x^{1/k}\bigr)$, et il obtient

<div class="bloc bloc-theo">
<div class="bloc-titre">formule de Riemann</div>

Pour $x > 1$,

$$\begin{aligned}J(x) &= \mathrm{li}(x) - \sum\_{\rho} \mathrm{li}\bigl(x^{\rho}\bigr)\\\\ &\quad - \ln 2\\\\ &\quad + \int\_x^{+\infty} \frac{\mathrm{d}t}{t\\,(t^2 - 1)\ln t},\end{aligned}$$

où $\mathrm{li}(x^\rho)$ désigne la fonction exponentielle intégrale $\mathrm{Ei}(\rho\ln x)$, et l'on retrouve $\pi$ par $\pi(x) = \sum\_{n \ge 1} \frac{\mu(n)}{n}\\,J\bigl(x^{1/n}\bigr)$ ($\mu$ est la fonction de Möbius).

</div>


<details class="encadre">
<summary class="encadre-titre">Le calcul&nbsp;: retrouver $\pi$ à partir de $J$ (inversion de Möbius)</summary>

La fonction de Möbius vérifie $\sum\_{n \mid m} \mu(n) = 1$ si $m = 1$ et $0$ sinon. En reportant la définition de $J$ dans $\sum\_{n \ge 1} \frac{\mu(n)}{n} J\bigl(x^{1/n}\bigr)$, on obtient la somme double

$$\begin{aligned}&\sum\_{n \ge 1}\sum\_{k \ge 1} \frac{\mu(n)}{n k}\\,\pi\bigl(x^{1/(nk)}\bigr)\\\\ &\quad= \sum\_{m \ge 1} \frac{1}{m}\\,\pi\bigl(x^{1/m}\bigr) \sum\_{n \mid m} \mu(n)\\\\ &\quad= \pi(x),\end{aligned}$$

où l'on a posé $m = nk$. Seuls les entiers $n \le \log\_2 x$ comptent, puisque $J(y) = 0$ pour $y < 2$.

</details>


Si l'on garde le seul terme $\mathrm{li}$, l'inversion donne la **fonction $R$ de Riemann**, $R(x) = \sum\_n \frac{\mu(n)}{n}\mathrm{li}\bigl(x^{1/n}\bigr)$, qui suit déjà l'escalier $\pi(x)$ de très près&nbsp;: c'est le meilleur point de départ sans les zéros. Chaque paire de zéros $\rho, \bar{\rho}$ ajoute ensuite une correction $-2\operatorname{Re} R(x^\rho)$, qui est une petite onde.

### Reconstruire l'escalier, zéro après zéro {#reconstruction}

La figure suivante montre les deux formules à l'œuvre. Le bouton $\pi(x)$ ou $\psi(x)$ choisit la fonction reconstruite&nbsp;; le curseur (ou le bouton d'animation) ajoute les zéros un à un, par ordre croissant d'ordonnée.

<div class="dyn-fig">
<div class="fig-titre">Reconstruire l'escalier des nombres premiers</div>
<div id="rz7">
<p class="rz-leg" id="rz7-leg"></p>
<div class="dyn-ctl">
<p class="dyn-btns" role="group" aria-label="Fonction à reconstruire">reconstruire&nbsp; <button type="button" id="rz7-bpi" aria-pressed="true">π(<i>x</i>)</button> <button type="button" id="rz7-bps" aria-pressed="false">ψ(<i>x</i>)</button></p>
<p class="fig-ctl"><label>zéros utilisés <i>K</i> <span class="badge" id="rz7-kv">0</span></label><input type="range" id="rz7-k" min="0" max="79" step="1" value="0"></p>
<p class="dyn-btns"><button type="button" id="rz7-go"></button></p>
</div>
<div class="reserve"><p class="fig-val dyn-info" id="rz7-out"></p><p class="fig-val dyn-info" aria-hidden="true">écart quadratique moyen avec π(<i>x</i>) sur [3 ; 000] : <i>x</i>/ln <i>x</i> → <b>0,00</b> ; avec <b>00</b> zéros → <b>0,00</b><br>sans zéro : la fonction <i>R</i> de Riemann, déjà très proche de l'escalier</p></div>
</div>
<p class="dyn-cap">Reconstruction de l'escalier des nombres premiers à partir des zéros de $\zeta$. L'escalier noir est $\pi(x)$, le nombre de nombres premiers inférieurs ou égaux à $x$ (formule de Riemann), ou $\psi(x)$, la somme des $\ln p$ pour les puissances de nombres premiers $p^k \le x$ (formule explicite). Avec $K = 0$, la courbe orange est la tendance lisse&nbsp;: la fonction $R$ de Riemann pour $\pi$ (déjà plus proche de l'escalier que la courbe grise $\mathrm{li}(x)$), la courbe $x - \ln 2\pi - \frac{1}{2}\ln(1 - x^{-2})$ pour $\psi$. Chaque zéro ajouté apporte une onde (en vert, en bas)&nbsp;: les marches se dessinent de plus en plus nettement aux nombres premiers (pour $\pi$) ou à leurs puissances $2, 3, 4, 5, 7, 8, 9, \dots$ (pour $\psi$), et la courbe orange tend vers l'escalier.</p>
</div>

### Ce que dit l'hypothèse sur les nombres premiers

Si un zéro avait une partie réelle $\beta > \frac{1}{2}$, le terme $x^\rho$ aurait pour amplitude $x^\beta$, plus grande que $\sqrt{x}$&nbsp;: les nombres premiers s'écarteraient de leur répartition moyenne de plus que $\sqrt{x}$. L'hypothèse de Riemann dit que ce n'arrive jamais&nbsp;: les oscillations sont partout de taille $\sqrt{x}$. Précisément&nbsp;:

<div class="bloc bloc-prop bloc-sans-genre">
<div class="bloc-titre">Une reformulation de l'hypothèse de Riemann (Koch, 1901)</div>

L'hypothèse de Riemann est équivalente à l'estimation suivante, quand $x \to +\infty$&nbsp;:

$$\pi(x) = \mathrm{li}(x) + O\bigl(\sqrt{x}\\,\ln x\bigr).$$

Plus précisément, si elle est vraie, alors $|\pi(x) - \mathrm{li}(x)| < \frac{\sqrt{x}\ln x}{8\pi}$ pour tout $x \ge 2657$ (Schoenfeld, 1976).

</div>

La taille $\sqrt{x}$ est celle des fluctuations d'une marche aléatoire de $x$ pas. L'hypothèse de Riemann dit que les nombres premiers sont aussi réguliers que s'ils étaient tirés au hasard avec la bonne densité $\frac{1}{\ln n}$&nbsp;: ni plus, ni moins. C'est la meilleure régularité qu'on puisse espérer.

## Ce que l'on sait {#savoir}

<ul>
<li><b>Vérifications numériques.</b> Les premiers $10^{13}$ zéros non triviaux ont été calculés et sont tous sur la droite critique (Gourdon, 2004). Platt et Trudgian (2021) ont vérifié que tous les zéros d'ordonnée $|\operatorname{Im}| \le 3 \times 10^{12}$ sont sur la droite critique.</li>
<li><b>Une infinité de zéros sur la droite.</b> Hardy l'a démontré en 1914. Selberg (1942) a montré qu'une proportion positive des zéros est sur la droite, Levinson (1974) en a obtenu plus d'un tiers, Conrey (1989) plus de $40\ \%$, Pratt, Robles, Zaharescu et Zeindler (2020) plus de $41{,}6\ \%$. Anthropic annonce $67{,}2\ \%$ en août 2026 (voir ci-dessous).</li>
<li><b>Ce qui en dépend.</b> Des centaines de théorèmes d'arithmétique commencent par «&nbsp;sous l'hypothèse de Riemann&nbsp;». Par exemple, le critère de Robin&nbsp;: l'hypothèse est équivalente à $\sigma(n) < \mathrm{e}^{\gamma}\,n\ln\ln n$ pour tout entier $n > 5040$ ($\sigma(n)$ est la somme des diviseurs de $n$ et $\gamma$ la constante d'Euler).</li>
<li><b>Des généralisations.</b> L'hypothèse de Riemann généralisée remplace $\zeta$ par les fonctions $L$ de Dirichlet et d'autres fonctions analogues, qui comptent les premiers dans les progressions arithmétiques. On connaît des analogues démontrés&nbsp;: pour les corps de fonctions sur un corps fini, c'est le théorème de Weil (1948) puis de Deligne (1974).</li>
<li><b>Une piste spectrale.</b> La conjecture de Hilbert et Pólya propose que les ordonnées $\gamma$ des zéros soient les valeurs propres d'un opérateur autoadjoint, ce qui imposerait qu'elles soient réelles, donc que les zéros soient sur la droite. Les espacements des zéros ressemblent à ceux des valeurs propres de grandes matrices aléatoires hermitiennes (Montgomery, Odlyzko). Aucun opérateur de ce genre n'est connu.</li>
</ul>

## Actualité&nbsp;: des démonstrations vérifiées par ordinateur {#actualite}

*Situation au 26 décembre 2026, d'après la presse, les communiqués et les textes des chercheurs cités. Elle évolue rapidement.*

**Où en est-on&nbsp;?** L'hypothèse de Riemann a reçu au moins deux démonstrations très différentes, l'une annoncée par un mathématicien d'Anthropic, l'autre par OpenAI. Toutes deux ont été obtenues avec une intelligence artificielle et acceptées par des vérificateurs informatiques indépendants. Aucune n'a encore été publiée dans une revue à comité de lecture, et leur compréhension par les mathématiciens est en cours.

<div class="tableau-large">

| Date (2026) | Événement |
|:--|:--|
| 10 août | Anthropic annonce que 67,2&nbsp;% des zéros au moins sont sur la droite critique. |
| 6 octobre | OpenAI annonce qu'aucun zéro n'a une partie réelle supérieure à 7/8. |
| 20 novembre | Levent Alpöge publie une démonstration de l'hypothèse de Riemann, écrite avec Claude. |
| 25 novembre | Luke Sernau en publie une version plus de cent fois plus courte. |
| 12 décembre | OpenAI publie une démonstration de l'hypothèse étendue à tous les corps de nombres. |
| 14 décembre | Andrew Sutherland rend publique celle qu'Alpöge avait annoncée le 7. |
| 23 décembre | L'Institut Clay fait le point sur le prix. |

</div>

### Ce qu'un ordinateur vérifie, et ce qu'il ne vérifie pas

Ces démonstrations sont écrites dans **Lean**, un assistant de preuve dont le vérificateur contrôle chaque étape logique. Trois questions se posent alors.

<ol>
<li><b>Le raisonnement est-il correct&nbsp;?</b> C'est ce que contrôle la machine. On se protège d'une erreur du vérificateur en faisant relire la preuve par d'autres, écrits indépendamment.</li>
<li><b>L'énoncé démontré est-il le bon&nbsp;?</b> La machine ne sait pas ce que l'on voulait démontrer. Il faut qu'un humain relise l'énoncé et les définitions dont il dépend.</li>
<li><b>Pourquoi est-ce vrai&nbsp;?</b> La machine ne le dit pas. Il faut que des mathématiciens lisent l'argument, le reformulent et l'enseignent.</li>
</ol>

### La démonstration d'Alpöge et Claude

Le 20 novembre, Levent Alpöge, mathématicien chez Anthropic, a publié une note de quatre pages et 17,4&nbsp;millions de lignes de code Lean, qui démontrent l'hypothèse de Riemann et sa version généralisée aux fonctions $L$ de Dirichlet. D'après sa chronologie, le travail avec Claude s'est déroulé du 6 octobre au 16 novembre.

**Le raisonnement et l'énoncé.** Andrew Sutherland (MIT) a compilé le code de façon indépendante, et plusieurs vérificateurs l'ont accepté. La preuve n'utilise que les trois axiomes standard de Lean. Le 21 novembre, le Lean FRO et la Mathlib Initiative ont déclaré que l'énoncé démontré est bien l'hypothèse de Riemann. Le 26 novembre, Sutherland a aussi validé les versions raccourcies par Luke Sernau (Anthropic), dont la plus compacte compte 76&nbsp;000 lignes.

**L'idée.** L'hypothèse de Riemann interdit aux nombres premiers de s'accumuler anormalement quelque part. Alpöge et Claude considèrent le plus gros amas de premiers possible, et construisent un nombre divisible par tous les premiers de l'amas. Si ce nombre n'est pas trop grand, l'amas est forcément petit. Tchebychev employait déjà un argument de ce type en 1852&nbsp;; toute la difficulté est de construire ce nombre et de majorer sa taille, ce qui mobilise une grande partie de la théorie des nombres des soixante dernières années.

**La compréhension.** Elle progresse. Pour Andrew Sutherland, on n'est pas dans le scénario redouté d'une preuve «&nbsp;complètement étrangère et incompréhensible&nbsp;». James Maynard (Oxford) s'est dit confiant dans la démonstration et convaincu de pouvoir la comprendre un jour. Paul Nelson (Aarhus) en a tiré une longue suite d'exercices, William Banks un exposé de 39&nbsp;pages, et Baiying Liu (Purdue) une rédaction complète de près de 700&nbsp;pages, faite avec l'aide d'une IA, qui se veut indépendante du code. Un projet de relecture collective, le *Riemann Proof Atlas*, a découpé la version lisible du code en 803 unités, chacune devant être approuvée par deux relecteurs&nbsp;: au 18 décembre, trois l'étaient, dont l'énoncé lui-même.

**Une objection, discutée.** Une critique publiée par J.&nbsp;Nielsen soutient que la démonstration est invalide&nbsp;: un prédicat géométrique du code est la constante «&nbsp;vrai&nbsp;», si bien que certains objets intermédiaires sont vides. Eryk Schiller a recompilé l'archive et répondu qu'un prédicat trivialement vrai n'invalide pas, à lui seul, un théorème accepté par une chaîne de vérification saine. L'objection porte sur ce qu'il faudra comprendre du code, pas sur le verdict des vérificateurs.

### La démonstration d'OpenAI

Le 12 décembre, OpenAI a publié un article de 145&nbsp;pages, accompagné d'une preuve en Lean. Il démontre l'**hypothèse de Riemann étendue**&nbsp;: à chaque corps de nombres (une extension finie de $\mathbb{Q}$, comme les nombres $a + b\sqrt 2$ avec $a$ et $b$ rationnels) est associée une fonction analogue à $\zeta$, et les zéros de toutes ces fonctions dans la bande critique sont sur la droite $\operatorname{Re}(s) = \frac12$. Le corps $\mathbb{Q}$ redonne l'hypothèse de Riemann.

Michael Rubinstein (Waterloo) a contrôlé la preuve le jour même&nbsp;: les 1&nbsp;083 fichiers dont elle dépend sont acceptés, avec les seuls axiomes standard, par plusieurs vérificateurs. Andrew Sutherland est arrivé au même résultat. Rubinstein rappelle que vérifier que les énoncés formels disent bien ce que l'on veut est une question distincte.

L'article s'inspire d'une méthode que Stepanov avait inventée pour compter les points des courbes sur un corps fini, et la transpose aux nombres premiers à l'aide de **tenseurs**, des tableaux de nombres à plusieurs indices. Ces outils viennent de travaux d'OpenAI sur la complexité des algorithmes, et non de la théorie des nombres. Le mathématicien David Loeffler n'y reconnaît aucune des méthodes actuelles de sa discipline, et Abhishek Saha compare l'article à un «&nbsp;rêve psychédélique&nbsp;». Baiying Liu en a proposé des variantes les 14 et 16 décembre.

### La seconde démonstration d'Alpöge

Le 7 décembre, Alpöge avait annoncé qu'un collègue resté anonyme et lui avaient obtenu avec Claude 41 énoncés, dont l'hypothèse étendue, sans en donner les démonstrations. Le 12, il a transmis le code à Andrew Sutherland, qui l'a rendu public le 14&nbsp;: Lean accepte les preuves des 41 énoncés, en 14,6&nbsp;millions de lignes.

Tous les noms y avaient été remplacés par des codes illisibles. Une lettre ouverte du mathématicien Álvaro Lozano-Robledo, signée par plusieurs centaines de personnes, dénonce ce brouillage, l'absence d'explications et la course entre les deux entreprises, et appelle à ne pas travailler sur ce code. Alpöge répond que ce remplacement automatique était le moyen le plus rapide de le publier. Sutherland en a diffusé une édition aux noms lisibles.

### Le prix du millénaire

Le règlement de l'Institut Clay exige une publication dans une revue à comité de lecture, puis un délai d'au moins deux ans pendant lequel la solution doit être généralement acceptée. Le 23 décembre, l'Institut a qualifié l'annonce du 20 novembre de «&nbsp;moment d'une immense portée historique&nbsp;». Il ajoute que le chemin jusqu'à «&nbsp;une compréhension humaine rigoureuse&nbsp;» sera ardu, et que le règlement, écrit à une époque où les preuves formelles étaient bien moins développées, garde des principes valables&nbsp;: l'exactitude, l'acceptation qui naît de la compréhension, et une évaluation sans hâte. Il ne dit pas à qui reviendrait le mérite d'une démonstration obtenue avec une intelligence artificielle.

### Une tentative sans intelligence artificielle

Le 20 novembre également, Ravi Vakil, président de l'American Mathematical Society, a publié le brouillon d'une démonstration de l'hypothèse généralisée aux fonctions $L$ de Hecke, par Alessandro Masullo&nbsp;: 940&nbsp;pages rédigées sans IA. Des problèmes y ont été signalés dans les heures qui ont suivi, et un projet de vérification en Lean a trouvé des lacunes dans une formule centrale ainsi que des énoncés intermédiaires faux tels qu'ils sont écrits. Le texte ne constitue donc pas une démonstration en l'état. Brian Conrad (Stanford), qui le relisait depuis des mois, a indiqué qu'il est en cours de révision profonde.

> Le Lean FRO et la Mathlib Initiative, «&nbsp;Lean verification of the Riemann Hypothesis&nbsp;» (21 novembre 2026). [🌐](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/)<br>
Howlett, J. «&nbsp;No, the Riemann hypothesis proof is not 'alien math'&nbsp;», *Scientific American* (8 décembre 2026). [🌐](https://www.scientificamerican.com/article/no-the-riemann-hypothesis-proof-is-not-alien-math/)<br>
Banks, W. D. «&nbsp;The Alpöge-Claude proof of the Riemann hypothesis&nbsp;», arXiv:2612.09198 (5 décembre 2026). [🌐](https://arxiv.org/abs/2612.09198)<br>
Liu, B. «&nbsp;On a complete written proof of the Generalized Riemann Hypothesis for Dirichlet L-Functions&nbsp;», arXiv:2611.38136 (1<sup>er</sup> décembre 2026). [🌐](https://arxiv.org/abs/2611.38136)<br>
Hassanat, A. B. «&nbsp;The Riemann Proof Atlas&nbsp;», arXiv:2612.08225 (18 décembre 2026). [🌐](https://arxiv.org/abs/2612.08225)<br>
Schiller, E. «&nbsp;Does a Trivially True Predicate Invalidate a Kernel-Checked Proof?&nbsp;», arXiv:2611.37492 (27 novembre 2026). [🌐](https://arxiv.org/abs/2611.37492)<br>
OpenAI, «&nbsp;The extended Riemann hypothesis for Dedekind zeta functions&nbsp;» (11 décembre 2026). [🌐](https://github.com/openai/math/tree/main/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026)<br>
Rubinstein, M. «&nbsp;OpenAI's proof of the Extended Riemann Hypothesis&nbsp;», guide de lecture et vérification (14 décembre 2026). [🌐](https://www.math.uwaterloo.ca/~mrubinst/openai_erh/)<br>
Sutherland, A. «&nbsp;Verification of the Alpöge–Anonymous–Claude Lean proofs&nbsp;» (16 décembre 2026). [🌐](https://math.mit.edu/~drew/alpoge-anon-claude/)<br>
Howlett, J. «&nbsp;Math war erupts as OpenAI undercuts Anthropic proof claims&nbsp;», *Scientific American* (12 décembre 2026). [🌐](https://www.scientificamerican.com/article/math-war-erupts-as-openai-undercuts-anthropic-proof-claims/)<br>
Clay Mathematics Institute, «&nbsp;Millennium Prize Problems Update&nbsp;» (23 décembre 2026). [🌐](https://www.claymath.org/news/millennium-prize-problems-update-2/)

<script src="/js/riemann.js"></script>
