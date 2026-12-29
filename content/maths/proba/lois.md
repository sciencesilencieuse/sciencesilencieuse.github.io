+++
title = "Lois et variables aléatoires"
date = 2021-03-06T14:20:50+01:00
weight = 1
+++

<style>
mjx-container[display="true"] { max-width:100%; overflow-x:auto; overflow-y:hidden; }
h2
{
color:#970E53 !important;
}
h3
{
color:#004D80 !important;
}
.bloc
{
    max-width: 40rem;
    margin: 1.4em auto;
    border: 2px solid;
    border-radius: 12px;
    padding: 0.6em 1.3em 0.4em 1.3em;
}
.bloc-titre
{
    font-weight: bold;
    margin-bottom: 0.3em;
}
.bloc-def { border-color: #004D80; background: #EEF4FA; }
.bloc-prop { border-color: #C2770B; background: #FDF6EC; }
.bloc-theo { border-color: #970E53; background: #FBF1F5; }
.bloc-preuve { border-color: #64748B; background: #F1F5F9; }
.bloc-def > .bloc-titre { color: #004D80; }
.bloc-prop > .bloc-titre { color: #C2770B; }
.bloc-theo > .bloc-titre { color: #970E53; }
.bloc-preuve > .bloc-titre { color: #475569; }
.encadre
{
    max-width: 40rem;
    margin: 1.4em auto;
    border: 2px solid #006C65;
    border-radius: 12px;
    background: #F3F8F7;
    padding: 0.6em 1.3em 0.4em 1.3em;
}
.encadre-titre
{
    font-weight: bold;
    color: #006C65;
    margin-bottom: 0.3em;
}
details.encadre > summary
{
    display: block;
    cursor: pointer;
    list-style: none;
}
details.encadre > summary::-webkit-details-marker
{
    display: none;
}
details.encadre > summary::before
{
    content: "\25B8\00A0";
}
details.encadre[open] > summary::before
{
    content: "\25BE\00A0";
}
.exercice
{
    max-width: 40rem;
    margin: 1.4em auto;
    border: 2px solid #6B4FA0;
    border-radius: 12px;
    background: #F6F3FA;
    padding: 0.6em 1.3em 0.4em 1.3em;
}
.exercice-titre
{
    font-weight: bold;
    color: #6B4FA0;
    margin-bottom: 0.3em;
}
details.exercice > summary
{
    display: block;
    cursor: pointer;
    list-style: none;
}
details.exercice > summary::-webkit-details-marker
{
    display: none;
}
details.exercice > summary::before
{
    content: "\25B8\00A0";
}
details.exercice[open] > summary::before
{
    content: "\25BE\00A0";
}
details.solution > summary
{
    cursor: pointer;
    color: #6B4FA0;
    font-style: italic;
}
.fig
{
    max-width: 40rem;
    margin: 1.4em auto;
    text-align: center;
}
.fig > svg
{
    display: block;
    margin: 0 auto;
    width: 100%;
    max-width: 460px;
    height: auto;
}
.fig-ctl
{
    margin: 0.4em 0 0.2em;
    text-align: center;
}
.fig-ctl label
{
    display: block;
}
.fig-ctl input[type="range"]
{
    display: block;
    margin: 0.3em auto;
    width: min(16em, 100%);
    accent-color: #004D80;
}
.fig-ctl select
{
    display: inline-block;
    width: auto;
    margin: 0.3em auto 0;
    font-size: 1em;
    padding: 0.1em 0.4em;
}
.fig-ctl button
{
    font-size: 0.9em;
    padding: 0.1em 0.7em;
    margin: 0.15em 0.1em;
    border: 2px solid #004D80;
    border-radius: 8px;
    background: #EEF4FA;
    color: #004D80;
    cursor: pointer;
}
.tbl
{
    border-collapse: collapse;
    margin: 0.6em auto;
    font-size: 0.95em;
}
.tbl td, .tbl th
{
    border-bottom: 1px solid #C7DDDC;
    padding: 0.2em 0.6em;
    text-align: right;
}
.tbl th
{
    text-align: left;
    font-weight: normal;
}
.tbl tr:first-child th
{
    font-weight: bold;
    vertical-align: bottom;
}
.tbl tr:first-child th:not(:first-child)
{
    text-align: right;
}
.fig-val
{
    font-size: 0.95em;
    color: #334155;
    margin: 0.2em 0;
}
</style>

# Lois et variables aléatoires

Une variable aléatoire associe un nombre au résultat d'une expérience. Sa loi décrit la façon dont les valeurs se répartissent. Quand les valeurs possibles sont en nombre fini (ou dénombrable), la loi est discrète, comme la loi binomiale. Quand elles remplissent un intervalle, la loi est continue et se décrit par une densité, comme la loi normale.

## Variable aléatoire, espérance et variance

<div class="bloc bloc-def">
<div class="bloc-titre">Variable aléatoire</div>

Une **variable aléatoire** $X$ est une fonction qui, à chaque issue d'une expérience aléatoire, associe un nombre réel. Sa **loi** est la donnée des probabilités $P(X = x_i)$ de ses valeurs possibles $x_1, \dots, x_r$.

</div>

<div class="bloc bloc-def">
<div class="bloc-titre">Espérance, variance et écart-type</div>

Pour une variable aléatoire $X$ qui prend les valeurs $x_i$ avec les probabilités $p_i$, l'**espérance** est la moyenne des valeurs pondérée par leurs probabilités,
$$E(X) = \sum_i p_i x_i,$$
la **variance** est la moyenne des carrés des écarts à l'espérance,
$$V(X) = \sum_i p_i\big(x_i - E(X)\big)^2,$$
et l'**écart-type** est $\sigma(X) = \sqrt{V(X)}$.

</div>

L'espérance est la valeur « moyenne » qu'on obtiendrait en répétant l'expérience un grand nombre de fois. L'écart-type mesure l'écart typique à cette moyenne&nbsp;: c'est lui qui donne la largeur de la zone où se trouvent la plupart des résultats. Pour un dé équilibré, $E(X) = \frac{1 + 2 + \dots + 6}{6} = 3{,}5$, $V(X) = \frac{35}{12}$ et $\sigma(X) \approx 1{,}71$.

### L'espérance est un centre de gravité

Posons sur une règle graduée, à chaque abscisse $x_i$, une masse égale à la probabilité $p_i$. La masse totale vaut $1$, et le point d'équilibre de la règle, son centre de gravité, est à l'abscisse $\sum_i p_i x_i$&nbsp;: c'est exactement l'espérance.

<div class="fig">
<svg viewBox="0 0 460 205" role="img" aria-label="Deux lois représentées comme des masses posées sur une règle : la règle tient en équilibre sur un pivot placé à l'espérance.">
<g font-family="Georgia,serif" font-size="13" fill="#334155" text-anchor="middle">
<text x="120" y="18">dé équilibré</text>
<text x="350" y="18">ticket de loterie</text>
</g>
<g fill="#004D80" fill-opacity="0.7">
<rect x="23" y="92" width="14" height="48"/><rect x="59" y="92" width="14" height="48"/><rect x="95" y="92" width="14" height="48"/><rect x="131" y="92" width="14" height="48"/><rect x="167" y="92" width="14" height="48"/><rect x="203" y="92" width="14" height="48"/>
<rect x="255" y="50" width="14" height="90"/><rect x="435" y="130" width="14" height="10"/>
</g>
<g stroke="#334155" stroke-width="3"><line x1="15" y1="141" x2="225" y2="141"/><line x1="245" y1="141" x2="455" y2="141"/></g>
<g fill="#C2770B"><polygon points="120,142 109,164 131,164"/><polygon points="280,142 269,164 291,164"/></g>
<g font-family="Georgia,serif" font-size="11" fill="#004D80" text-anchor="middle">
<text x="30" y="86">1/6</text><text x="66" y="86">1/6</text><text x="102" y="86">1/6</text><text x="138" y="86">1/6</text><text x="174" y="86">1/6</text><text x="210" y="86">1/6</text>
<text x="262" y="44">0,9</text><text x="442" y="124">0,1</text>
</g>
<g font-family="Georgia,serif" font-size="12" fill="#334155" text-anchor="middle">
<text x="30" y="180">1</text><text x="66" y="180">2</text><text x="102" y="180">3</text><text x="138" y="180">4</text><text x="174" y="180">5</text><text x="210" y="180">6</text>
<text x="262" y="180">0 €</text><text x="442" y="180">10 €</text>
</g>
<g font-family="Georgia,serif" font-size="12" fill="#C2770B" text-anchor="middle" font-style="italic">
<text x="120" y="198">E(X) = 3,5</text><text x="292" y="198">E(X) = 1 €</text>
</g>
</svg>
</div>

À gauche, la symétrie place le pivot au milieu. À droite, un ticket rapporte $10$&nbsp;€ une fois sur dix et rien sinon&nbsp;: la petite masse lointaine équilibre la grosse masse proche, comme sur un levier, et le pivot se met à $1$&nbsp;€. Deux remarques en découlent. L'espérance n'est pas forcément une valeur possible (on ne gagne jamais $1$&nbsp;€ avec ce ticket). Et une valeur rare mais très grande peut déplacer beaucoup l'espérance&nbsp;: c'est pourquoi le revenu moyen d'un pays est supérieur au revenu de la plupart de ses habitants.

La variance prolonge l'analogie mécanique&nbsp;: $\sum_i p_i\big(x_i - E(X)\big)^2$ est le **moment d'inertie** de la règle autour de son centre de gravité. Une loi étalée est une règle dont les masses sont loin du pivot, difficile à mettre en rotation. Le carré a l'avantage de compter de la même façon les écarts à gauche et à droite, et de pénaliser fortement les grands écarts.

<details class="encadre">
<summary class="encadre-titre">La formule de König-Huygens, ou le théorème des axes parallèles</summary>
<p>Notons $m = E(X)$. En écrivant $x_i = (x_i - m) + m$ et en développant le carré,</p>
$$\sum_i p_i x_i^2 = \sum_i p_i (x_i - m)^2 + 2m\sum_i p_i (x_i - m) + m^2 \sum_i p_i .$$
<p>Le terme du milieu est nul, car $\sum_i p_i (x_i - m) = E(X) - m = 0$&nbsp;: c'est la définition même du centre de gravité. Comme $\sum_i p_i = 1$, il reste</p>
$$E(X^2) = V(X) + E(X)^2, \qquad \text{soit} \qquad V(X) = E(X^2) - E(X)^2.$$
<p>En mécanique, c'est le théorème de Huygens (ou de Steiner)&nbsp;: le moment d'inertie autour d'un axe est le moment d'inertie autour de l'axe parallèle passant par le centre de gravité, augmenté de la masse multipliée par le carré de la distance entre les axes. On en déduit aussi que $E(X^2) \ge E(X)^2$, avec égalité seulement si $X$ est constante.</p>
<p>Pour le dé, $E(X^2) = \frac{1 + 4 + 9 + 16 + 25 + 36}{6} = \frac{91}{6}$, d'où $V(X) = \frac{91}{6} - \frac{49}{4} = \frac{35}{12}$.</p>
</details>

### Trois règles de calcul

<div class="bloc bloc-prop">
<div class="bloc-titre">Règles de calcul</div>

Pour des réels $a$ et $b$ et des variables aléatoires $X$ et $Y$&nbsp;:

- $E(aX + b) = aE(X) + b$ et $V(aX + b) = a^2 V(X)$&nbsp;;
- $E(X + Y) = E(X) + E(Y)$, que $X$ et $Y$ soient indépendantes ou non&nbsp;;
- $V(X + Y) = V(X) + V(Y)$ si $X$ et $Y$ sont **indépendantes**.

</div>

La première règle se lit sur la règle graduée&nbsp;: décaler toutes les masses de $b$ décale le pivot de $b$ sans changer la dispersion, et dilater la règle d'un facteur $a$ multiplie les distances au pivot par $|a|$, donc leurs carrés par $a^2$. La deuxième, la **linéarité de l'espérance**, est d'une efficacité redoutable, justement parce qu'elle ne demande aucune indépendance (voir l'exercice des chapeaux ci-dessous). La troisième est la plus surprenante&nbsp;: les variances s'additionnent, pas les écarts-types. Une image géométrique l'explique.

<div class="fig" style="margin-top:-1em;">
<svg viewBox="0 0 460 215" role="img" aria-label="Les écarts à la moyenne vus comme des vecteurs : pour des variables indépendantes, ils sont perpendiculaires et les écarts-types se composent comme les côtés d'un triangle rectangle ; pour des variables corrélées, l'angle est aigu et la somme est plus dispersée.">
<defs><marker id="py-b" viewBox="0 0 12 7" refX="3" refY="3.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="7" orient="auto"><path d="M0,0 L12,3.5 L0,7 L3,3.5 z" fill="#004D80"/></marker><marker id="py-v" viewBox="0 0 12 7" refX="3" refY="3.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="7" orient="auto"><path d="M0,0 L12,3.5 L0,7 L3,3.5 z" fill="#006C65"/></marker><marker id="py-r" viewBox="0 0 12 7" refX="3" refY="3.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="7" orient="auto"><path d="M0,0 L12,3.5 L0,7 L3,3.5 z" fill="#970E53"/></marker></defs>
<g font-family="Georgia,serif" font-size="13" fill="#334155" text-anchor="middle">
<text x="110" y="50">indépendantes</text>
<text x="345" y="50">corrélées positivement</text>
</g>
<path d="M150,175 h-12 v-12 h12" fill="none" stroke="#64748B" stroke-width="1"/>
<g stroke-width="2.2" fill="none">
<line x1="30" y1="175" x2="139" y2="175" stroke="#004D80" marker-end="url(#py-b)"/>
<line x1="150" y1="175" x2="150" y2="96" stroke="#006C65" marker-end="url(#py-v)"/>
<line x1="30" y1="175" x2="140.8" y2="92.4" stroke="#970E53" marker-end="url(#py-r)"/>
<line x1="250" y1="175" x2="359" y2="175" stroke="#004D80" marker-end="url(#py-b)"/>
<line x1="370" y1="175" x2="420.2" y2="114.9" stroke="#006C65" marker-end="url(#py-v)"/>
<line x1="250" y1="175" x2="416.6" y2="110.3" stroke="#970E53" marker-end="url(#py-r)"/>
</g>
<line x1="370" y1="175" x2="370" y2="85" stroke="#006C65" stroke-width="1.2" stroke-dasharray="4 4"/>
<path d="M370,150 A25,25 0 0 1 386,156" fill="none" stroke="#64748B" stroke-width="1.2"/>
<g font-family="Georgia,serif" font-size="12.5">
<text x="90" y="194" text-anchor="middle" fill="#004D80">σ(X)</text>
<text x="156" y="136" fill="#006C65">σ(Y)</text>
<text x="60" y="120" fill="#970E53" text-anchor="middle">σ(X + Y)</text>
<text x="310" y="194" text-anchor="middle" fill="#004D80">σ(X)</text>
<text x="404" y="150" fill="#006C65">σ(Y)</text>
<text x="300" y="130" fill="#970E53" text-anchor="middle">σ(X + Y)</text>
</g>
<g font-family="Georgia,serif" font-size="12" fill="#334155" text-anchor="middle" font-style="italic">
<text x="110" y="210">angle droit : Pythagore</text>
<text x="345" y="210">angle aigu : la somme s'allonge</text>
</g>
</svg>
</div>

Représentons l'écart d'une variable à sa moyenne, $X - E(X)$, par un vecteur dont la longueur est l'écart-type. Le produit scalaire de deux tels vecteurs est la **covariance**
$$\mathrm{Cov}(X, Y) = E\Big(\big(X - E(X)\big)\big(Y - E(Y)\big)\Big),$$
et la longueur au carré d'un vecteur est sa variance, puisque $\mathrm{Cov}(X, X) = V(X)$. En développant le carré dans la définition de $V(X + Y)$, on obtient
$$V(X + Y) = V(X) + V(Y) + 2\\,\mathrm{Cov}(X, Y),$$
qui est le théorème d'Al-Kashi pour le triangle de la figure. Deux variables indépendantes ont une covariance nulle&nbsp;: leurs vecteurs sont perpendiculaires, et la formule devient celle de Pythagore. Quand $X$ et $Y$ ont tendance à s'écarter de leur moyenne dans le même sens, l'angle est aigu et la somme est plus dispersée. Le cosinus de l'angle est le **coefficient de corrélation** $\frac{\mathrm{Cov}(X, Y)}{\sigma(X)\sigma(Y)}$, compris entre $-1$ et $1$ comme tout cosinus.

Avec $n$ variables indépendantes de même écart-type $\sigma$, les $n$ vecteurs sont deux à deux perpendiculaires, comme les arêtes d'un cube en dimension $n$&nbsp;: la somme est la grande diagonale, de longueur $\sigma\sqrt{n}$. La dispersion d'une somme de $n$ termes indépendants croît comme $\sqrt{n}$, et non comme $n$, et celle de leur moyenne décroît comme $\frac{\sigma}{\sqrt{n}}$. C'est la raison profonde pour laquelle répéter une mesure améliore sa précision, et pour laquelle un casino gagne à coup sûr.

<details class="exercice">
<summary class="exercice-titre">Pourquoi le casino gagne toujours</summary>
<p>À la roulette (37 cases&nbsp;: 18 rouges, 18 noires et le zéro), un joueur mise $1$&nbsp;€ sur le rouge à chaque partie&nbsp;: il gagne $1$&nbsp;€ avec la probabilité $\frac{18}{37}$ et perd sa mise sinon. Calculer l'espérance et l'écart-type du gain d'une partie, puis de $n$ parties. À partir de combien de parties le joueur est-il presque sûr d'être perdant&nbsp;?</p>
<details class="solution">
<summary>Solution</summary>
<p>Pour une partie, $E(G) = \frac{18}{37} - \frac{19}{37} = -\frac{1}{37} \approx -0{,}027$&nbsp;€, et comme $G^2 = 1$, $V(G) = 1 - \frac{1}{37^2} \approx 1$, donc $\sigma(G) \approx 1$&nbsp;€. Les parties sont indépendantes&nbsp;: sur $n$ parties, le gain total a pour espérance $-\frac{n}{37}$ et pour écart-type environ $\sqrt{n}$.</p>
<p>La perte moyenne croît comme $n$, la fluctuation seulement comme $\sqrt{n}$. Le gain reste presque sûrement dans la bande $-\frac{n}{37} \pm 2\sqrt{n}$, dont le bord supérieur devient négatif quand $\frac{n}{37} > 2\sqrt{n}$, soit $\sqrt{n} > 74$, c'est-à-dire $n > 5476$. Au-delà de quelques milliers de parties, la chance ne compense plus l'avantage de la banque. Pour le casino, qui joue des millions de parties, le bénéfice est pratiquement certain&nbsp;: environ $2{,}7$ centimes par euro misé.</p>
</details>
</details>

La figure suivante montre cinq joueurs qui jouent ${10\\,000}$ parties chacun. La bande colorée est la zone $-\frac{n}{37} \pm 2\sqrt{n}$&nbsp;: elle s'évase comme $\sqrt{n}$ mais plonge comme $n$.

<div class="fig">
<p class="fig-ctl"><button type="button" id="ru-b">Cinq nouveaux joueurs</button></p>
<svg id="ru-svg" viewBox="0 0 460 235" role="img" aria-label="Gain cumulé de cinq joueurs de roulette au cours de dix mille parties, avec la droite du gain moyen et la bande de plus ou moins deux écarts-types."></svg>
<p class="fig-val" id="ru-val"></p>
</div>
<script>
(function () {
  var svg = document.getElementById('ru-svg'), out = document.getElementById('ru-val');
  var N = 10000, X0 = 46, X1 = 440, Y0 = 14, Y1 = 200, G0 = 110, G1 = -520;
  function px(n) { return X0 + (X1 - X0) * n / N; }
  function py(g) { return Y0 + (Y1 - Y0) * (G0 - g) / (G0 - G1); }
  var coul = ['#004D80', '#970E53', '#006C65', '#6B4FA0', '#C2770B'];
  function dessiner() {
    var h = '', n, d1 = '', d2 = '', i;
    for (n = 0; n <= N; n += 50) { d1 += (d1 ? 'L' : 'M') + px(n).toFixed(1) + ',' + py(-n / 37 + 2 * Math.sqrt(n)).toFixed(1); }
    for (n = N; n >= 0; n -= 50) { d2 += 'L' + px(n).toFixed(1) + ',' + py(-n / 37 - 2 * Math.sqrt(n)).toFixed(1); }
    h += '<path d="' + d1 + d2 + 'Z" fill="#006C65" fill-opacity="0.13" stroke="none"/>';
    [100, 0, -100, -200, -300, -400, -500].forEach(function (g) {
      h += '<line x1="' + X0 + '" y1="' + py(g).toFixed(1) + '" x2="' + X1 + '" y2="' + py(g).toFixed(1) + '" stroke="' + (g === 0 ? '#64748B' : '#E2E8F0') + '" stroke-width="' + (g === 0 ? 1.3 : 0.8) + '"/>';
      h += '<text x="' + (X0 - 5) + '" y="' + (py(g) + 4).toFixed(1) + '" font-size="11" text-anchor="end" fill="#334155" font-family="Georgia,serif">' + (g > 0 ? '+' : '') + String(g).replace('-', '−') + '</text>';
    });
    var fin = [];
    for (i = 0; i < 5; i++) {
      var g = 0, d = 'M' + px(0) + ',' + py(0).toFixed(1);
      for (n = 1; n <= N; n++) { g += Math.random() < 18 / 37 ? 1 : -1; if (n % 50 === 0) { d += 'L' + px(n).toFixed(1) + ',' + py(g).toFixed(1); } }
      fin.push(g);
      h += '<path d="' + d + '" fill="none" stroke="' + coul[i] + '" stroke-width="1.3" stroke-opacity="0.85"/>';
    }
    h += '<line x1="' + px(0) + '" y1="' + py(0) + '" x2="' + px(N) + '" y2="' + py(-N / 37).toFixed(1) + '" stroke="#C2770B" stroke-width="2" stroke-dasharray="6 4"/>';
    h += '<line x1="' + px(5476).toFixed(1) + '" y1="' + py(0) + '" x2="' + px(5476).toFixed(1) + '" y2="' + (py(0) - 6) + '" stroke="#006C65" stroke-width="1.5"/>';
    h += '<text x="' + px(5476).toFixed(1) + '" y="' + (py(0) - 9) + '" font-size="11" text-anchor="middle" fill="#006C65" font-family="Georgia,serif">5 476</text>';
    [0, 2500, 5000, 7500, 10000].forEach(function (t) { h += '<text x="' + px(t).toFixed(1) + '" y="' + (Y1 + 16) + '" font-size="11" text-anchor="' + (t === N ? 'end' : 'middle') + '" fill="#334155" font-family="Georgia,serif">' + t.toLocaleString('fr-FR') + '</text>'; });
    h += '<text x="' + X1 + '" y="' + (Y1 + 31) + '" font-size="11" text-anchor="end" fill="#334155" font-family="Georgia,serif" font-style="italic">nombre de parties n</text>';
    svg.innerHTML = h;
    out.innerHTML = 'Gains après 10 000 parties : ' + fin.map(function (g, i) { return '<span style="color:' + coul[i] + '">' + (g > 0 ? '+' : '') + String(g).replace('-', '−') + ' €</span>'; }).join(' &nbsp; ') + '<br><span style="color:#C2770B">tirets : gain moyen −n/37</span> &nbsp; bande : −n/37 ± 2√n<br>(après 10 000 parties : espérance −270 €, écart-type ≈ 100 €)';
  }
  document.getElementById('ru-b').addEventListener('click', dessiner);
  dessiner();
})();
</script>

<details class="exercice">
<summary class="exercice-titre">Les chapeaux mélangés</summary>
<p>Au vestiaire d'un théâtre, $n$ spectateurs déposent leur chapeau. À la sortie, l'employé distrait rend les chapeaux complètement au hasard. Combien de spectateurs, en moyenne, récupèrent leur propre chapeau&nbsp;?</p>
<details class="solution">
<summary>Solution</summary>
<p>Le nombre $X$ de spectateurs qui récupèrent leur chapeau a une loi compliquée. Mais on peut l'écrire $X = X_1 + \dots + X_n$, où $X_i$ vaut $1$ si le spectateur $i$ récupère son chapeau et $0$ sinon. Le chapeau rendu au spectateur $i$ est l'un des $n$ chapeaux, choisi au hasard&nbsp;: $P(X_i = 1) = \frac{1}{n}$, donc $E(X_i) = \frac{1}{n}$. Par linéarité,</p>
$$E(X) = n \times \frac{1}{n} = 1,$$
<p>quel que soit $n$&nbsp;: un spectateur en moyenne, qu'ils soient $3$ ou $3000$. Les $X_i$ ne sont pas indépendantes (si les $n - 1$ premiers ont leur chapeau, le dernier aussi), mais la linéarité de l'espérance ne le demande pas. Pour $n$ grand, $X$ suit approximativement la loi de Poisson de paramètre $1$ (voir plus bas)&nbsp;: la probabilité que personne ne récupère son chapeau tend vers $\mathrm{e}^{-1} \approx 37\ \%$.</p>
</details>
</details>

<details class="encadre">
<summary class="encadre-titre">Le paradoxe de Saint-Pétersbourg&nbsp;: une espérance infinie</summary>
<p>On lance une pièce jusqu'à obtenir pile. Si pile sort au $k$-ième lancer, la banque vous verse $2^k$ euros. Combien seriez-vous prêt à payer pour jouer&nbsp;? Le gain $2^k$ a la probabilité $\frac{1}{2^k}$, et chaque valeur possible apporte à l'espérance la contribution $\frac{1}{2^k} \times 2^k = 1$&nbsp;:</p>
$$E(G) = 1 + 1 + 1 + \cdots = +\infty.$$
<p>Sur la règle graduée, les masses sont de plus en plus légères mais de plus en plus loin, et leurs moments ne diminuent pas&nbsp;: aucun pivot ne tient la règle en équilibre. Pourtant, personne ne paierait $100$&nbsp;€ pour jouer, car on gagne $2$ ou $4$&nbsp;€ trois fois sur quatre. Daniel Bernoulli a proposé en 1738 une solution qui a fondé la théorie économique de l'utilité&nbsp;: un euro de plus compte moins pour un riche que pour un pauvre. Une autre solution est plus terre à terre&nbsp;: aucune banque n'est infiniment riche. Si elle ne peut pas verser plus de $2^{30}$&nbsp;€, environ un milliard, les trente premiers termes valent $1$ et tous les suivants réunis n'apportent que $1$&nbsp;: l'espérance n'est plus que de $31$&nbsp;€.</p>
</details>

## Loi binomiale

D'une épreuve de Bernoulli à la loi binomiale :

{{< youtube-plus id="zkfa9uAy1yM" ratio="16x9" width="800px" rounded=true shadow=true >}}

<div class="bloc bloc-def">
<div class="bloc-titre">Loi de Bernoulli</div>

Une **épreuve de Bernoulli** de paramètre $p$ est une expérience à deux issues&nbsp;: un succès, de probabilité $p$, et un échec, de probabilité $1 - p$. La variable aléatoire $X$ qui vaut $1$ en cas de succès et $0$ en cas d'échec suit la **loi de Bernoulli** de paramètre $p$. Son espérance est $E(X) = p$ et sa variance $V(X) = p(1 - p)$.

</div>

<div class="bloc bloc-def">
<div class="bloc-titre">Loi binomiale</div>

On répète $n$ fois, de façon indépendante, la même épreuve de Bernoulli de paramètre $p$. Le nombre $X$ de succès suit la **loi binomiale** de paramètres $n$ et $p$, notée $\mathcal{B}(n, p)$, et pour $k = 0, 1, \dots, n$,
$$P(X = k) = \binom{n}{k}p^k(1 - p)^{n-k}.$$

</div>

Le coefficient binomial $\binom{n}{k}$ (noté aussi $C_n^k$) compte les façons de choisir quels sont les $k$ essais réussis parmi les $n$&nbsp;; chaque choix a la même probabilité $p^k(1-p)^{n-k}$, d'où la formule.

### La planche de Galton

Francis Galton a imaginé en 1873 une machine qui fabrique la loi binomiale. Une bille tombe à travers $n$ rangées de clous. À chaque clou, elle part à droite (un succès, de probabilité $p$) ou à gauche, indépendamment des rebonds précédents. Elle finit dans la case $k$ si elle est partie $k$ fois à droite&nbsp;: la case d'arrivée suit la loi $\mathcal{B}(n, p)$.

<div class="fig">
<svg viewBox="0 0 460 230" role="img" aria-label="Le réseau des chemins d'une planche de Galton à quatre rangées : chaque nœud porte le nombre de chemins qui y mènent, ce qui reproduit le triangle de Pascal.">
<g stroke="#94A3B8" stroke-width="1.6">
<line x1="230" y1="25" x2="200" y2="65"/><line x1="230" y1="25" x2="260" y2="65"/>
<line x1="200" y1="65" x2="170" y2="105"/><line x1="200" y1="65" x2="230" y2="105"/><line x1="260" y1="65" x2="230" y2="105"/><line x1="260" y1="65" x2="290" y2="105"/>
<line x1="170" y1="105" x2="140" y2="145"/><line x1="170" y1="105" x2="200" y2="145"/><line x1="230" y1="105" x2="200" y2="145"/><line x1="230" y1="105" x2="260" y2="145"/><line x1="290" y1="105" x2="260" y2="145"/><line x1="290" y1="105" x2="320" y2="145"/>
<line x1="140" y1="145" x2="110" y2="185"/><line x1="140" y1="145" x2="170" y2="185"/><line x1="200" y1="145" x2="170" y2="185"/><line x1="200" y1="145" x2="230" y2="185"/><line x1="260" y1="145" x2="230" y2="185"/><line x1="260" y1="145" x2="290" y2="185"/><line x1="320" y1="145" x2="290" y2="185"/><line x1="320" y1="145" x2="350" y2="185"/>
</g>
<g stroke="#C2770B" stroke-width="3" fill="none" stroke-linecap="round"><polyline points="230,25 260,65 230,105 200,145 230,185"/></g>
<g fill="#fff" stroke="#004D80" stroke-width="1.6">
<circle cx="230" cy="25" r="12"/>
<circle cx="200" cy="65" r="12"/><circle cx="260" cy="65" r="12"/>
<circle cx="170" cy="105" r="12"/><circle cx="230" cy="105" r="12"/><circle cx="290" cy="105" r="12"/>
<circle cx="140" cy="145" r="12"/><circle cx="200" cy="145" r="12"/><circle cx="260" cy="145" r="12"/><circle cx="320" cy="145" r="12"/>
</g>
<g fill="#FDF6EC" stroke="#C2770B" stroke-width="1.6">
<rect x="96" y="173" width="28" height="24" rx="5"/><rect x="156" y="173" width="28" height="24" rx="5"/><rect x="216" y="173" width="28" height="24" rx="5"/><rect x="276" y="173" width="28" height="24" rx="5"/><rect x="336" y="173" width="28" height="24" rx="5"/>
</g>
<g font-family="Georgia,serif" font-size="13" fill="#004D80" text-anchor="middle">
<text x="230" y="30">1</text>
<text x="200" y="70">1</text><text x="260" y="70">1</text>
<text x="170" y="110">1</text><text x="230" y="110">2</text><text x="290" y="110">1</text>
<text x="140" y="150">1</text><text x="200" y="150">3</text><text x="260" y="150">3</text><text x="320" y="150">1</text>
</g>
<g font-family="Georgia,serif" font-size="13" fill="#C2770B" text-anchor="middle" font-weight="bold">
<text x="110" y="190">1</text><text x="170" y="190">4</text><text x="230" y="190">6</text><text x="290" y="190">4</text><text x="350" y="190">1</text>
</g>
<g font-family="Georgia,serif" font-size="11.5" fill="#334155" text-anchor="middle">
<text x="110" y="214">k = 0</text><text x="170" y="214">k = 1</text><text x="230" y="214">k = 2</text><text x="290" y="214">k = 3</text><text x="350" y="214">k = 4</text>
</g>
<g font-family="Georgia,serif" font-size="12" fill="#475569" font-style="italic">
<text x="318" y="38">chaque nombre est</text>
<text x="318" y="53">la somme des deux</text>
<text x="318" y="68">nombres au-dessus</text>
<text x="12" y="38">en orange : l'un des</text>
<text x="12" y="53">6 chemins menant</text>
<text x="12" y="68">à k = 2 (droite,</text>
<text x="12" y="83">gauche, gauche, droite)</text>
</g>
</svg>
</div>

Chaque nœud porte le nombre de chemins qui y mènent. On arrive sur un nœud soit depuis le nœud d'en haut à gauche, soit depuis celui d'en haut à droite&nbsp;: son nombre est la somme des deux nombres au-dessus de lui. C'est la construction du triangle de Pascal, et la relation $\binom{n}{k} = \binom{n-1}{k-1} + \binom{n-1}{k}$. Les cases du bas reçoivent $\binom{4}{k}$ chemins, chacun de probabilité $p^k(1-p)^{4-k}$. Les cases du milieu l'emportent parce que beaucoup de chemins y mènent&nbsp;: il y a beaucoup de façons de mélanger droites et gauches, une seule de ne faire que des droites.

<div class="fig">
<p class="fig-ctl"><label for="ga-n">Nombre de rangées $n$&nbsp;: <span id="ga-nv"></span></label><input type="range" id="ga-n" min="2" max="16" step="1" value="10"></p>
<p class="fig-ctl"><label for="ga-p">Probabilité de partir à droite $p$&nbsp;: <span id="ga-pv"></span></label><input type="range" id="ga-p" min="0.05" max="0.95" step="0.05" value="0.5"></p>
<p class="fig-ctl"><button type="button" id="ga-go">❚❚ Pause</button><button type="button" id="ga-mil">Lâcher 1 000 billes d'un coup</button><button type="button" id="ga-raz">Vider</button></p>
<canvas id="ga-c" style="width:100%;max-width:460px;display:block;margin:0 auto;" aria-label="Planche de Galton animée : des billes rebondissent sur des clous et s'accumulent dans des cases ; les points orange indiquent le nombre de billes attendu d'après la loi binomiale."></canvas>
<p class="fig-val" id="ga-val"></p>
</div>
<script>
(function () {
  var cv = document.getElementById('ga-c'), ctx = cv.getContext('2d'), out = document.getElementById('ga-val');
  var sn = document.getElementById('ga-n'), sp = document.getElementById('ga-p'), bGo = document.getElementById('ga-go');
  var W = 460, H = 380, dpr = window.devicePixelRatio || 1;
  cv.width = W * dpr; cv.height = H * dpr; cv.style.aspectRatio = W + ' / ' + H; ctx.scale(dpr, dpr);
  var n, p, bins, balls, total, running = true, visible = false, raf = null, last = 0, acc = 0;
  var Y0 = 22, YB = 215, YH = 350, dx, dy, cx = W / 2;
  function fr(x, d) { return x.toFixed(d).replace('.', ','); }
  function binom(n, k) { var r = 1; for (var i = 1; i <= k; i++) { r = r * (n - k + i) / i; } return r; }
  function raz() {
    n = parseInt(sn.value, 10); p = parseFloat(sp.value);
    document.getElementById('ga-nv').textContent = n; document.getElementById('ga-pv').textContent = fr(p, 2);
    dx = Math.min(30, 420 / (n + 1)); dy = (YB - Y0) / n;
    bins = []; for (var k = 0; k <= n; k++) { bins.push(0); }
    balls = []; total = 0; dessiner();
  }
  function nouvelle() { var j = [0]; for (var r = 0; r < n; r++) { j.push(j[r] + (Math.random() < p ? 1 : 0)); } return { j: j, u: 0 }; }
  function pos(b) {
    var i = Math.min(n - 1, Math.floor(b.u)), f = b.u - i;
    var xa = cx + (b.j[i] - i / 2) * dx, xb = cx + (b.j[i + 1] - (i + 1) / 2) * dx;
    var ya = Y0 + i * dy - 7, yb = Y0 + (i + 1) * dy - 7;
    return [xa + (xb - xa) * Math.min(1, f * 1.4), ya + (yb - ya) * f * f - 0.35 * dy * Math.sin(Math.PI * Math.min(1, f * 1.4))];
  }
  function dessiner() {
    ctx.clearRect(0, 0, W, H);
    var r, j, k;
    ctx.fillStyle = '#64748B';
    for (r = 0; r < n; r++) { for (j = 0; j <= r; j++) { ctx.beginPath(); ctx.arc(cx + (j - r / 2) * dx, Y0 + r * dy, 2.2, 0, 2 * Math.PI); ctx.fill(); } }
    ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1;
    for (k = 0; k <= n + 1; k++) { var xs = cx + (k - 0.5 - n / 2) * dx; ctx.beginPath(); ctx.moveTo(xs, YB + 4); ctx.lineTo(xs, YH); ctx.stroke(); }
    ctx.strokeStyle = '#64748B'; ctx.beginPath(); ctx.moveTo(cx - (n / 2 + 0.5) * dx, YH); ctx.lineTo(cx + (n / 2 + 0.5) * dx, YH); ctx.stroke();
    var mx = 1, ex = [];
    for (k = 0; k <= n; k++) { ex.push(total * binom(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k)); mx = Math.max(mx, bins[k], ex[k]); }
    var hmax = YH - YB - 14;
    for (k = 0; k <= n; k++) {
      var x = cx + (k - n / 2) * dx, hh = hmax * bins[k] / mx;
      ctx.fillStyle = 'rgba(0,77,128,0.6)'; ctx.fillRect(x - dx / 2 + 1.5, YH - hh, dx - 3, hh);
      if (total > 0) { ctx.fillStyle = '#C2770B'; ctx.beginPath(); ctx.arc(x, YH - hmax * ex[k] / mx, 3.2, 0, 2 * Math.PI); ctx.fill(); }
      if (n <= 12 || k % 2 === 0) { ctx.fillStyle = '#334155'; ctx.font = '11px Georgia, serif'; ctx.textAlign = 'center'; ctx.fillText(String(k), x, YH + 15); }
    }
    ctx.fillStyle = '#970E53';
    balls.forEach(function (b) { var q = pos(b); ctx.beginPath(); ctx.arc(q[0], q[1], 3.6, 0, 2 * Math.PI); ctx.fill(); });
    var m = 0; for (k = 0; k <= n; k++) { m += k * bins[k]; }
    out.innerHTML = total.toLocaleString('fr-FR') + ' billes &nbsp; case moyenne observée : ' + (total ? fr(m / total, 2) : '–') + ' &nbsp; espérance np = ' + fr(n * p, 2) + '<br>barres : billes arrivées &nbsp; <span style="color:#C2770B">points : nombre attendu d\'après B(' + n + ' ; ' + fr(p, 2) + ')</span>';
  }
  function frame(t) {
    var dt = last ? Math.min(0.05, (t - last) / 1000) : 0; last = t;
    acc += dt;
    while (acc > 0.07) { balls.push(nouvelle()); acc -= 0.07; }
    var v = Math.max(8, 1.1 * n);
    balls = balls.filter(function (b) { b.u += v * dt; if (b.u >= n) { bins[b.j[n]]++; total++; return false; } return true; });
    dessiner();
    raf = (running && visible) ? requestAnimationFrame(frame) : null;
    if (!raf) { last = 0; }
  }
  function go() { if (!raf && running && visible) { raf = requestAnimationFrame(frame); } }
  bGo.addEventListener('click', function () { running = !running; bGo.textContent = running ? '❚❚ Pause' : '▶ Reprendre'; go(); });
  document.getElementById('ga-mil').addEventListener('click', function () { for (var i = 0; i < 1000; i++) { var b = nouvelle(); bins[b.j[n]]++; total++; } dessiner(); });
  document.getElementById('ga-raz').addEventListener('click', raz);
  sn.addEventListener('input', raz); sp.addEventListener('input', raz);
  raz();
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) { running = false; bGo.textContent = '▶ Lancer'; }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (e) { visible = e[0].isIntersecting; go(); }, { threshold: 0.1 }).observe(cv);
  } else { visible = true; go(); }
})();
</script>

Avec $p = \frac{1}{2}$, l'histogramme est symétrique et prend vite une forme de cloche&nbsp;; avec $p$ proche de $0$ ou de $1$, il se tasse contre un bord. On retrouvera cette cloche avec la loi normale.

<div class="bloc bloc-prop">
<div class="bloc-titre">Espérance et variance de la loi binomiale</div>

Si $X$ suit $\mathcal{B}(n, p)$, alors
$$E(X) = np, \qquad V(X) = np(1 - p), \qquad \sigma(X) = \sqrt{np(1-p)}.$$

</div>

Il suffit d'écrire $X = X_1 + \dots + X_n$, où $X_i$ vaut $1$ si le $i$-ème essai est un succès et $0$ sinon&nbsp;: les $X_i$ sont des variables de Bernoulli indépendantes, donc $E(X) = n p$ par additivité de l'espérance, et $V(X) = n p(1-p)$ par additivité de la variance pour des variables indépendantes.

Dans la figure suivante, on fait varier $n$ et $p$. La hauteur de chaque barre est $P(X = k)$. La barre est colorée quand $k$ est dans l'intervalle de fluctuation défini plus bas.

<div class="fig">
<p class="fig-ctl"><label for="bi-n">Nombre d'essais $n$&nbsp;: <span id="bi-nv"></span></label><input type="range" id="bi-n" min="1" max="200" step="1" value="40"></p>
<p class="fig-ctl"><label for="bi-p">Probabilité de succès $p$&nbsp;: <span id="bi-pv"></span></label><input type="range" id="bi-p" min="0.01" max="0.99" step="0.001" value="0.167"></p>
<p class="fig-ctl"><label for="bi-s">Seuil de risque&nbsp;: <select id="bi-s"><option value="0.1">10 %</option><option value="0.05" selected>5 %</option><option value="0.01">1 %</option></select></label></p>
<p class="fig-ctl"><label><input type="checkbox" id="bi-g"> Superposer la courbe en cloche de la loi normale de même espérance et de même écart-type</label></p>
<svg id="bi-svg" viewBox="0 0 460 250" role="img" aria-label="Diagramme en bâtons de la loi binomiale"></svg>
<div class="reserve"><p class="fig-val" id="bi-val"></p><p class="fig-val" aria-hidden="true">E(X) = 00,00 &nbsp; σ(X) = 0,00<br>Intervalle de fluctuation à 95 % : <b>[00 ; 00]</b> succès, soit en fréquence [0,000 ; 0,000]</p></div>
</div>
<script>
(function () {
  var sn = document.getElementById('bi-n'), sp = document.getElementById('bi-p'), ss = document.getElementById('bi-s'), cg = document.getElementById('bi-g');
  var svg = document.getElementById('bi-svg'), out = document.getElementById('bi-val'), nv = document.getElementById('bi-nv'), pv = document.getElementById('bi-pv');
  var lf = [0], i;
  for (i = 1; i <= 200; i++) { lf.push(lf[i - 1] + Math.log(i)); }
  function pmf(n, p, k) { return Math.exp(lf[n] - lf[k] - lf[n - k] + k * Math.log(p) + (n - k) * Math.log(1 - p)); }
  function fr(x, d) { return x.toFixed(d).replace('.', ','); }
  function dessiner() {
    var n = parseInt(sn.value, 10), p = parseFloat(sp.value), seuil = parseFloat(ss.value);
    var mu = n * p, sg = Math.sqrt(n * p * (1 - p));
    nv.textContent = n; pv.textContent = fr(p, 3);
    var P = [], k, F = 0, ia = 0, ib = n, tin = true, tsup = true, mx = 0;
    for (k = 0; k <= n; k++) { P.push(pmf(n, p, k)); }
    for (k = 0; k <= n; k++) {
      F += P[k];
      if (tin && F > seuil / 2) { ia = k; tin = false; }
      if (tsup && F >= 1 - seuil / 2 - 1e-12) { ib = k; tsup = false; }
    }
    var k0 = Math.max(0, Math.floor(mu - 5.5 * sg)), k1 = Math.min(n, Math.ceil(mu + 5.5 * sg));
    if (k1 - k0 < 4) { k0 = Math.max(0, k0 - 2); k1 = Math.min(n, k1 + 2); }
    for (k = k0; k <= k1; k++) { mx = Math.max(mx, P[k]); }
    var X0 = 34, X1 = 448, Y0 = 205, Y1 = 18, bw = (X1 - X0) / (k1 - k0 + 1);
    function px(x) { return X0 + (x - (k0 - 0.5)) * bw; }
    var h = '<line x1="' + X0 + '" y1="' + Y0 + '" x2="' + X1 + '" y2="' + Y0 + '" stroke="#64748B" stroke-width="1.2"/>';
    for (k = k0; k <= k1; k++) {
      var hh = (Y0 - Y1) * P[k] / (mx * 1.08), inn = (k >= ia && k <= ib);
      h += '<rect x="' + (px(k - 0.5) + 0.5).toFixed(1) + '" y="' + (Y0 - hh).toFixed(1) + '" width="' + Math.max(0.6, bw - 1).toFixed(1) + '" height="' + hh.toFixed(1) + '" fill="' + (inn ? '#006C65' : '#B0BEC5') + '" fill-opacity="' + (inn ? 0.8 : 1) + '"/>';
    }
    if (cg.checked && sg > 0) {
      var d = '', x;
      for (x = k0 - 0.5; x <= k1 + 0.5; x += 0.1) {
        var y = Y0 - (Y0 - Y1) * (Math.exp(-(x - mu) * (x - mu) / (2 * sg * sg)) / (sg * Math.sqrt(2 * Math.PI))) / (mx * 1.08);
        d += (d ? 'L' : 'M') + px(x).toFixed(1) + ',' + Math.max(2, y).toFixed(1);
      }
      h += '<path d="' + d + '" fill="none" stroke="#970E53" stroke-width="2.2"/>';
    }
    h += '<line x1="' + px(mu).toFixed(1) + '" y1="' + Y1 + '" x2="' + px(mu).toFixed(1) + '" y2="' + Y0 + '" stroke="#C2770B" stroke-width="1.8" stroke-dasharray="5 4"/>';
    var R = k1 - k0, st = 1, ca = [1, 2, 5, 10, 20, 50, 100];
    for (i = 0; i < ca.length; i++) { st = ca[i]; if (R / st <= 8) { break; } }
    for (k = Math.ceil(k0 / st) * st; k <= k1; k += st) { h += '<text x="' + px(k).toFixed(1) + '" y="' + (Y0 + 16) + '" font-size="12" text-anchor="middle" fill="#334155" font-family="Georgia,serif">' + k + '</text>'; }
    h += '<text x="' + X1 + '" y="' + (Y0 + 32) + '" font-size="12" text-anchor="end" fill="#334155" font-family="Georgia,serif" font-style="italic">k</text>';
    svg.innerHTML = h;
    out.innerHTML = 'E(X) = ' + fr(mu, 2) + ' &nbsp; σ(X) = ' + fr(sg, 2) + '<br>Intervalle de fluctuation à ' + fr(100 * (1 - seuil), 0) + ' % : <b>[' + ia + ' ; ' + ib + ']</b> succès, soit en fréquence [' + fr(ia / n, 3) + ' ; ' + fr(ib / n, 3) + ']';
  }
  [sn, sp, ss, cg].forEach(function (e) { e.addEventListener('input', dessiner); e.addEventListener('change', dessiner); });
  dessiner();
})();
</script>

### Intervalle de fluctuation

<div class="bloc bloc-def">
<div class="bloc-titre">Intervalle de fluctuation</div>

Soit $X$ une variable de loi $\mathcal{B}(n, p)$ et $\alpha \in ]0, 1[$ un seuil de risque. L'**intervalle de fluctuation** de $X$ au seuil $\alpha$ est l'intervalle $[a\\,; b]$ où

- $a$ est le plus petit entier tel que $P(X \le a) > \frac{\alpha}{2}$,
- $b$ est le plus petit entier tel que $P(X \le b) \ge 1 - \frac{\alpha}{2}$.

On a alors $P(a \le X \le b) \ge 1 - \alpha$.

</div>

L'idée est d'écarter les valeurs de $X$ trop petites et trop grandes pour être plausibles, en s'autorisant à retirer **au plus $\frac{\alpha}{2}$ de probabilité de chaque côté**. Prenons $40$ lancers d'un dé équilibré, le nombre $X$ de 6 obtenus et $\alpha = 5\ \\%$&nbsp;: on peut retirer au plus $2{,}5\ \\%$ à gauche et $2{,}5\ \\%$ à droite.

<div class="fig">
<svg viewBox="0 0 460 215" role="img" aria-label="Diagramme en bâtons de la loi binomiale de paramètres 40 et un sixième : les valeurs 0 et 1 à gauche et les valeurs 13 et plus à droite sont retirées, chaque côté pesant moins de 2,5 pour cent ; l'intervalle de fluctuation va de 2 à 12.">
<g id="if-g"></g>
</svg>
</div>
<script>
(function () {
  var n = 40, p = 1 / 6, K = 18, P = [], k, h = '', X0 = 22, w = 23, Yb = 150, sc = 520;
  for (k = 0; k <= K; k++) { var c = 1; for (var i = 1; i <= k; i++) { c = c * (n - k + i) / i; } P.push(c * Math.pow(p, k) * Math.pow(1 - p, n - k)); }
  function px(k) { return X0 + k * w; }
  h += '<rect x="' + (px(2) - 3) + '" y="8" width="' + (px(13) - px(2)) + '" height="' + (Yb - 2) + '" fill="#006C65" fill-opacity="0.07" stroke="#006C65" stroke-width="1" stroke-dasharray="4 3" rx="4"/>';
  for (k = 0; k <= K; k++) {
    var inn = k >= 2 && k <= 12, hh = sc * P[k];
    h += '<rect x="' + px(k) + '" y="' + (Yb - hh).toFixed(1) + '" width="' + (w - 6) + '" height="' + hh.toFixed(1) + '" fill="' + (inn ? '#006C65' : '#B0BEC5') + '" fill-opacity="' + (inn ? 0.75 : 1) + '"/>';
    h += '<text x="' + (px(k) + (w - 6) / 2) + '" y="' + (Yb + 15) + '" font-size="11" text-anchor="middle" fill="' + (k === 2 || k === 12 ? '#006C65' : '#334155') + '" font-weight="' + (k === 2 || k === 12 ? 'bold' : 'normal') + '" font-family="Georgia,serif">' + k + '</text>';
  }
  h += '<line x1="' + (X0 - 4) + '" y1="' + Yb + '" x2="' + (px(K) + w) + '" y2="' + Yb + '" stroke="#64748B" stroke-width="1.2"/>';
  h += '<g font-family="Georgia,serif" font-size="12">';
  h += '<text x="' + (px(0) - 2) + '" y="' + (Yb + 36) + '" fill="#64748B">retiré à gauche :</text><text x="' + (px(0) - 2) + '" y="' + (Yb + 51) + '" fill="#64748B">P(X ≤ 1) ≈ 0,6 %</text>';
  h += '<text x="' + (px(K) + w - 4) + '" y="' + (Yb + 36) + '" fill="#64748B" text-anchor="end">retiré à droite :</text><text x="' + (px(K) + w - 4) + '" y="' + (Yb + 51) + '" fill="#64748B" text-anchor="end">P(X ≥ 13) ≈ 1,1 %</text>';
  h += '<text x="' + ((px(2) + px(13)) / 2 + 40) + '" y="24" fill="#006C65" text-anchor="middle">intervalle de fluctuation [2 ; 12]</text>';
  h += '<text x="' + ((px(2) + px(13)) / 2 + 40) + '" y="40" fill="#006C65" text-anchor="middle">P(2 ≤ X ≤ 12) ≈ 98,3 %</text>';
  h += '</g>';
  document.getElementById('if-g').innerHTML = h;
})();
</script>

On retire les valeurs une à une, en partant des bords, tant que le total retiré ne dépasse pas $2{,}5\ \\%$. Tout se lit sur la fonction de répartition $F(k) = P(X \le k)$&nbsp;:

<table class="tbl">
<tr><th>$k$</th><td>0</td><td>1</td><td><b>2</b></td><td>…</td><td>11</td><td><b>12</b></td></tr>
<tr><th>$F(k)$</th><td>0,001</td><td>0,006</td><td><b>0,027</b></td><td>…</td><td>0,974</td><td><b>0,989</b></td></tr>
</table>

- **À gauche**, retirer les valeurs $0$ et $1$ retire $F(1) \approx 0{,}6\ \\%$&nbsp;: c'est permis. Retirer aussi la valeur $2$ retirerait $F(2) \approx 2{,}7\ \\%$, plus que $2{,}5\ \\%$&nbsp;: c'est interdit. La valeur $2$ est la première qu'on garde&nbsp;: $a = 2$. C'est bien le premier entier pour lequel $F(a)$ dépasse strictement $\frac{\alpha}{2}$.
- **À droite**, retirer les valeurs de $13$ à $40$ retire $P(X \ge 13) = 1 - F(12) \approx 1{,}1\ \\%$&nbsp;: c'est permis. Retirer aussi la valeur $12$ retirerait $1 - F(11) \approx 2{,}6\ \\%$&nbsp;: c'est interdit. Donc $b = 12$, le premier entier pour lequel $1 - F(b) \le \frac{\alpha}{2}$, c'est-à-dire $F(b) \ge 1 - \frac{\alpha}{2}$.

Les deux conditions de la définition disent donc la même chose, «&nbsp;on a retiré au plus $\frac{\alpha}{2}$&nbsp;», l'une pour la queue de gauche, l'autre pour la queue de droite&nbsp;; l'une est stricte et l'autre large seulement parce qu'on les écrit toutes deux avec $F$. Au total, on a retiré au plus $\alpha$, d'où $P(a \le X \le b) \ge 1 - \alpha$. Comme la loi est discrète, on ne peut pas retirer exactement $2{,}5\ \\%$ de chaque côté, et la probabilité de l'intervalle dépasse un peu $95\ \\%$ (ici $98{,}3\ \\%$). Cet intervalle partage le risque à égalité entre les deux côtés&nbsp;; ce n'est pas toujours le plus court des intervalles de probabilité au moins $1 - \alpha$, mais il en est proche quand la loi est à peu près symétrique.

Si l'on observe un nombre de succès en dehors de cet intervalle, il y avait au plus une probabilité $\alpha$ d'obtenir un résultat aussi écarté si $p$ était la vraie probabilité de succès. On rejette alors l'hypothèse sur $p$, avec un risque $\alpha$ de se tromper. C'est le principe des tests d'hypothèse.

<details class="encadre">
<summary class="encadre-titre">Le premier test statistique (1710)</summary>
<p>John Arbuthnot, médecin de la reine Anne, a relevé les baptêmes enregistrés à Londres de 1629 à 1710&nbsp;: pendant chacune de ces $82$ années, il est né plus de garçons que de filles. Si chaque année avait une chance sur deux de favoriser les garçons, ce résultat aurait eu la probabilité</p>
$$\left(\frac{1}{2}\right)^{82} \approx 2 \times 10^{-25}.$$
<p>Arbuthnot rejette donc l'hypothèse d'une proportion égale. C'est le schéma de tous les tests d'hypothèse&nbsp;: on suppose une loi, on calcule la probabilité d'un résultat au moins aussi extrême que celui observé, et l'on rejette la loi si cette probabilité est minuscule. Sa conclusion, en revanche, sortait des mathématiques&nbsp;: il y voyait la marque de la Providence, qui compenserait ainsi la mortalité plus forte des garçons. On sait aujourd'hui qu'il naît environ $105$ garçons pour $100$ filles.</p>
</details>

Le programme ci-dessous permet de déterminer l'intervalle de fluctuation pour un seuil donné&nbsp;:

{{< runpython lang="python" mode="toggle" default="code" width="800">}}
from fractions import Fraction

def binom(n, k):
    if k > n - k:  
        k = n - k
    result = 1
    for i in range(1, k + 1):
        result = result * (n - i + 1) // i
    return result

def loibinom(n, p, k):
    assert 0 <= p <= 1, "La probabilité p doit être comprise entre 0 et 1."
    assert 0 <= k <= n, "k doit être compris entre 0 et n."
    return p**k * (1-p)**(n-k) * binom(n, k)
  
def bino_repart(n, p, k):
    F = 0
    for i in range(k + 1):
        F += loibinom(n, p, i)
    return F

def intervalle(n, p, seuil=0.05):
    F_old = 0
    borne_inf = seuil / 2
    test_inf = True
    borne_sup = 1 - seuil / 2
    test_sup = True
    k = 0    
    ia, ib = 0, n    
    while test_sup and k <= n:
        F_new = F_old + loibinom(n, p, k)        
        if test_inf and F_new > borne_inf:
            ia = k
            test_inf = False            
        if test_sup and F_new >= borne_sup:
            ib = k
            test_sup = False      
        k += 1
        F_old = F_new       
    return (ia, ib)

n = int(input("Taille de la population ? "))
while True:
    try:
        # On récupère l'entrée en nettoyant la virgule et le symbole % au cas où
        saisie = input("Proportion ? ").replace(",", ".").replace("%", "")        
        p = float(Fraction(saisie))        
        # Si supérieur à 1, on considère que c'est un pourcentage
        if p > 1:
            p /= 100           
        if 0 < p < 1:
            break      
        print("La probabilité doit être strictement comprise entre 0 et 1 (ou 0 et 100 %).")     
    except (ValueError, ZeroDivisionError):
        print("Veuillez entrer une valeur numérique, une fraction ou un pourcentage valide.")

seuil = 0.05

rep = input("Voulez-vous un autre seuil de risque alpha que 5 % (correspondant à un intervalle de probabilité de 95%) ? (taper O ou N) : \n").strip().lower()

while rep not in ("o", "n"):
    rep = input("Veuillez taper O pour Oui, ou N pour Non : \n").strip().lower()

if rep == "o":
    while True:
        try:
            saisie = input("Quel seuil de risque alpha souhaitez-vous ? ").replace(",", ".").replace("%", "")
            seuil = float(Fraction(saisie))   
            if seuil > 1:
                seuil = seuil / 100
            if 0 < seuil < 1:
                break
            else:
                print("Le seuil doit être strictement compris entre 0 et 1 (ou 0 et 100 %).")
        except ValueError:
            print("Veuillez entrer une valeur numérique valide.")

proba_intervalle = 1 - seuil
ia, ib = intervalle(n, p, seuil)

print(f"\nL'intervalle de fluctuation au seuil de {seuil * 100:.1f} % (probabilité de {proba_intervalle * 100:.1f} %) pour une proportion p = {p * 100:.1f} % dans un échantillon de taille {n} est :\n[{(ia / n) * 100:.1f} % ; {(ib / n) * 100:.1f} %]\n(soit entre {ia} et {ib} individus)")
{{< /runpython >}}

On peut vérifier l'intervalle graphiquement avec la figure précédente, qui indique l'intervalle de fluctuation pour le seuil choisi.

<details class="exercice">
<summary class="exercice-titre">Le dé est-il pipé&nbsp;?</summary>
<p>Sur 40 lancers d'un dé à 6 faces, 13 ont donné 6. Le dé est-il pipé&nbsp;?</p>
<details class="solution">
<summary>Correction</summary>
<p>Si le dé est équilibré, le nombre de 6 suit la loi $\mathcal{B}\big(40, \frac{1}{6}\big)$. L'intervalle de fluctuation à 95&nbsp;% pour le nombre de succès est $[2\,; 12]$, soit en fréquence $I = \big[\frac{2}{40}\,; \frac{12}{40}\big] = [0{,}05\,; 0{,}30]$.</p>
<p>La fréquence observée dans l'échantillon est $f = \frac{13}{40} = 0{,}325$. On constate que $f \notin I$ (ou que $13 > 12$). La fréquence observée étant en dehors de l'intervalle de fluctuation associé à une probabilité de 95&nbsp;%, on rejette l'hypothèse d'un dé équilibré, avec un risque de 5&nbsp;% de se tromper si le dé est en réalité équilibré.</p>
<p>On peut être plus précis&nbsp;: pour un dé équilibré, la probabilité d'obtenir au moins 13 fois le 6 est $P(X \ge 13) \approx 1{,}1\ \%$, ce qui est rare.</p>
</details>
</details>

<details class="exercice">
<summary class="exercice-titre">La surréservation des avions</summary>
<p>Une compagnie aérienne sait que chaque passager qui a réservé se présente à l'embarquement avec la probabilité $0{,}9$, indépendamment des autres. Pour un avion de $150$ places, elle vend $160$ billets. Quel est le risque de devoir refuser des passagers&nbsp;? Combien de billets au plus peut-elle vendre pour que ce risque reste inférieur à $1\ \%$&nbsp;?</p>
<details class="solution">
<summary>Solution</summary>
<p>Le nombre $X$ de passagers qui se présentent suit $\mathcal{B}(160\,; 0{,}9)$, d'espérance $144$ et d'écart-type $\sqrt{160 \times 0{,}9 \times 0{,}1} \approx 3{,}8$. L'avion déborde si $X \ge 151$, soit à moins de deux écarts-types au-dessus de la moyenne&nbsp;: $P(X \ge 151) \approx 3{,}6\ \%$ (par exemple avec la fonction <code>bino_repart</code> du programme ci-dessus&nbsp;: $1 - F(150)$).</p>
<p>En faisant varier le nombre $n$ de billets vendus, on trouve $P(X \ge 151) \approx 0{,}85\ \%$ pour $n = 158$ et $1{,}8\ \%$ pour $n = 159$&nbsp;: la compagnie peut vendre $158$ billets. Avec $158$ billets, il y a en moyenne $142$ passagers à bord, contre $135$ si la compagnie s'en tenait à $150$ billets&nbsp;: sept sièges de plus sont remplis à chaque vol, au prix d'un incident moins d'une fois sur cent.</p>
</details>
</details>

<details class="encadre">
<summary class="encadre-titre">L'intervalle de fluctuation asymptotique, et la fourchette des sondages</summary>
<p>Pour $n$ grand, la loi binomiale est bien approchée par la loi normale (voir plus bas), ce qui donne un intervalle de fluctuation au seuil de 5&nbsp;% pour la fréquence $f = \frac{X}{n}$&nbsp;:
$$\left[\,p - 1{,}96\sqrt{\frac{p(1-p)}{n}}\ ;\ p + 1{,}96\sqrt{\frac{p(1-p)}{n}}\,\right].$$
Comme $p(1-p) \le \frac{1}{4}$, la demi-largeur est au plus $\frac{1{,}96}{2\sqrt{n}} \approx \frac{1}{\sqrt{n}}$. D'où la fourchette utilisée pour les sondages&nbsp;: une fréquence observée $f$ sur $n$ personnes donne l'intervalle de confiance à 95&nbsp;%
$$\left[\,f - \frac{1}{\sqrt{n}}\ ;\ f + \frac{1}{\sqrt{n}}\,\right].$$
Pour $n = 1000$, on obtient la marge d'erreur de $\pm 3$ points que l'on voit dans la presse. Pour la diviser par $2$, il faut multiplier la taille de l'échantillon par $4$.</p>
</details>

## Densité de probabilités

Quand une variable prend ses valeurs dans un intervalle, la probabilité d'une valeur précise est nulle&nbsp;: on ne s'intéresse qu'aux probabilités d'intervalles. On les lit sur une aire sous une courbe, la densité.

<div class="bloc bloc-def">
<div class="bloc-titre">Densité de probabilité</div>

Une **densité de probabilité** sur un intervalle $I$ est une fonction $f$ continue (sauf éventuellement en un nombre fini de points), positive, d'intégrale égale à $1$ sur $I$. Une variable aléatoire $X$ a pour densité $f$ si, pour tous $a \le b$ de $I$,
$$P(a \le X \le b) = \int_a^b f(x)\mathrm{d}x.$$
Son espérance est $E(X) = \int_I xf(x)\mathrm{d}x$ et sa variance $V(X) = \int_I \big(x - E(X)\big)^2 f(x)\mathrm{d}x$.

</div>

L'exemple le plus simple est la **loi uniforme** sur $[0, 1]$, de densité $f(x) = 1$&nbsp;: tous les intervalles de même longueur ont la même probabilité, et $E(X) = \frac{1}{2}$. Une énigme permet d'évoquer les densités de probabilité&nbsp;:

> Quelle est la distance moyenne entre deux points pris au hasard sur un segment&nbsp;?

{{< youtube-plus id="XLYXqpl9Z0s" ratio="16x9" width="800px" rounded=true shadow=true >}}

<details class="encadre">
<summary class="encadre-titre">La solution avec la densité de la distance</summary>
<p>Prenons le segment $[0, 1]$ et deux points $A$ et $B$ indépendants et uniformes. Le couple $(A, B)$ est uniforme dans le carré $[0, 1]^2$, d'aire $1$, et la distance est $D = |A - B|$. L'événement $D > d$ correspond à deux triangles rectangles isocèles de côté $1 - d$ dans les coins du carré&nbsp;: $P(D > d) = (1 - d)^2$, donc la fonction de répartition vaut $P(D \le d) = 1 - (1 - d)^2$. En dérivant, la densité de $D$ est $f(d) = 2(1 - d)$ sur $[0, 1]$, et
$$E(D) = \int_0^1 d \cdot 2(1 - d)\,\mathrm{d}d = 2\left(\frac{1}{2} - \frac{1}{3}\right) = \frac{1}{3}.$$
Les petites distances sont plus probables que les grandes (la densité décroît), ce qui explique une moyenne inférieure à $\frac{1}{2}$.</p>
</details>

Dans la figure suivante, on tire au hasard des couples de points, et l'on compare l'histogramme des distances à la densité $2(1-d)$ et la moyenne observée à $\frac{1}{3}$. La hauteur de chaque barre est la fréquence de la classe **divisée par sa largeur**&nbsp;: c'est une probabilité par unité de longueur, et l'aire de la barre est la fréquence. Quand on affine les classes avec beaucoup de tirages, le haut de l'histogramme épouse la courbe&nbsp;: la densité est la limite de ces histogrammes, comme la masse volumique est la limite de la masse d'un petit volume divisée par ce volume.

<div class="fig">
<p class="fig-ctl"><button type="button" id="mc-1">Tirer 1 000 couples</button><button type="button" id="mc-2">Tirer 100 000 couples</button><button type="button" id="mc-0">Recommencer</button></p>
<p class="fig-ctl"><label for="mc-b">Nombre de classes&nbsp;: <select id="mc-b"><option value="4">4</option><option value="10">10</option><option value="20" selected>20</option><option value="50">50</option><option value="100">100</option></select></label></p>
<svg id="mc-svg" viewBox="0 0 460 240" role="img" aria-label="Histogramme des distances entre deux points tirés au hasard et densité théorique"></svg>
<p class="fig-val" id="mc-val"></p>
</div>
<script>
(function () {
  var svg = document.getElementById('mc-svg'), out = document.getElementById('mc-val'), sb = document.getElementById('mc-b');
  var F = 200, cnt, N, S;
  function raz() { cnt = []; for (var i = 0; i < F; i++) { cnt.push(0); } N = 0; S = 0; }
  function tirer(m) { for (var i = 0; i < m; i++) { var d = Math.abs(Math.random() - Math.random()); cnt[Math.min(F - 1, Math.floor(d * F))]++; S += d; } N += m; dessiner(); }
  function dessiner() {
    var B = parseInt(sb.value, 10), r = F / B, X0 = 40, X1 = 440, Y0 = 200, Y1 = 14, bw = (X1 - X0) / B, h = '', i, q, ymax = 2.3;
    h += '<line x1="' + X0 + '" y1="' + Y0 + '" x2="' + X1 + '" y2="' + Y0 + '" stroke="#64748B" stroke-width="1.2"/>';
    for (i = 0; i < B; i++) {
      var c = 0; for (q = i * r; q < (i + 1) * r; q++) { c += cnt[q]; }
      var dens = N ? Math.min(ymax, c / (N / B)) : 0, hh = (Y0 - Y1) * dens / ymax;
      h += '<rect x="' + (X0 + i * bw + 0.3).toFixed(1) + '" y="' + (Y0 - hh).toFixed(1) + '" width="' + Math.max(0.5, bw - (B > 50 ? 0.4 : 1)).toFixed(1) + '" height="' + hh.toFixed(1) + '" fill="#004D80" fill-opacity="0.55"/>';
    }
    h += '<line x1="' + X0 + '" y1="' + (Y0 - (Y0 - Y1) * 2 / ymax) + '" x2="' + X1 + '" y2="' + Y0 + '" stroke="#970E53" stroke-width="2.4"/>';
    h += '<text x="' + (X0 + 8) + '" y="' + (Y0 - (Y0 - Y1) * 2 / ymax - 6) + '" font-size="13" fill="#970E53" font-family="Georgia,serif">2(1 − d)</text>';
    [0, 0.5, 1].forEach(function (t) { h += '<text x="' + (X0 + t * (X1 - X0)) + '" y="' + (Y0 + 16) + '" font-size="12" text-anchor="middle" fill="#334155" font-family="Georgia,serif">' + String(t).replace('.', ',') + '</text>'; });
    h += '<text x="' + X1 + '" y="' + (Y0 + 32) + '" font-size="12" text-anchor="end" fill="#334155" font-family="Georgia,serif" font-style="italic">d</text>';
    svg.innerHTML = h;
    out.innerHTML = N ? N.toLocaleString('fr-FR') + ' couples &nbsp; distance moyenne observée = <b>' + (S / N).toFixed(4).replace('.', ',') + '</b> &nbsp; (valeur exacte 1/3 ≈ 0,3333)' : 'Aucun tirage pour l\'instant.';
  }
  document.getElementById('mc-1').addEventListener('click', function () { tirer(1000); });
  document.getElementById('mc-2').addEventListener('click', function () { tirer(100000); });
  document.getElementById('mc-0').addEventListener('click', function () { raz(); dessiner(); });
  sb.addEventListener('change', dessiner);
  raz(); dessiner();
})();
</script>

On peut aussi vérifier la solution statistiquement avec un petit programme simplissime&nbsp;:

{{< runpython lang="python" mode="toggle" default="code" height="300" width="800" >}}
from random import random

N = 500000
d_moy = 0

for i in range(N):
    A = random()
    B = random()
    d = abs(A-B)
    d_moy += d

d_moy /= N

print("Distance moyenne : {}".format(d_moy))
{{< /runpython >}}

Le carré des couples $(A, B)$ résout bien d'autres questions&nbsp;: dès que deux grandeurs sont uniformes et indépendantes, une probabilité est une aire.

<details class="exercice">
<summary class="exercice-titre">Le rendez-vous</summary>
<p>Alice et Bob se donnent rendez-vous entre midi et une heure, sans plus de précision. Chacun arrive à un instant uniforme sur cette heure, indépendamment de l'autre, attend un quart d'heure puis s'en va. Quelle est la probabilité qu'ils se rencontrent&nbsp;?</p>
<details class="solution">
<summary>Solution</summary>
<p>Mesurons les instants d'arrivée $x$ (Alice) et $y$ (Bob) en heures après midi. Le point $(x, y)$ est uniforme dans le carré $[0, 1]^2$, d'aire $1$, et ils se rencontrent si $|x - y| \le \frac{1}{4}$&nbsp;: c'est la bande colorée autour de la diagonale.</p>
<svg viewBox="0 0 460 215" role="img" aria-label="Le carré des instants d'arrivée d'Alice et de Bob : la rencontre correspond à une bande autour de la diagonale, le reste à deux triangles." style="display:block;margin:0.5em auto;width:100%;max-width:460px;height:auto;">
<polygon points="100,180 220,180 220,60" fill="#F1F5F9" stroke="#94A3B8"/>
<polygon points="60,140 60,20 180,20" fill="#F1F5F9" stroke="#94A3B8"/>
<polygon points="60,180 100,180 220,60 220,20 180,20 60,140" fill="#006C65" fill-opacity="0.35" stroke="#006C65" stroke-width="1.5"/>
<rect x="60" y="20" width="160" height="160" fill="none" stroke="#334155" stroke-width="1.5"/>
<line x1="60" y1="180" x2="220" y2="20" stroke="#006C65" stroke-width="1" stroke-dasharray="4 3"/>
<g font-family="Georgia,serif" font-size="12" fill="#334155" text-anchor="middle">
<text x="60" y="196">12 h</text><text x="100" y="196">12 h 15</text><text x="220" y="196">13 h</text><text x="140" y="211" font-style="italic">arrivée d'Alice</text>
<text x="38" y="184">12 h</text><text x="38" y="24">13 h</text>
<text x="14" y="100" font-style="italic" transform="rotate(-90 14 100)">arrivée de Bob</text>
</g>
<g font-family="Georgia,serif" font-size="12.5" fill="#334155">
<text x="182" y="150" text-anchor="middle" fill="#475569">Alice part</text><text x="182" y="164" text-anchor="middle" fill="#475569">trop tôt</text>
<text x="98" y="52" text-anchor="middle" fill="#475569">Bob part</text><text x="98" y="66" text-anchor="middle" fill="#475569">trop tôt</text>
<text x="250" y="60">bande |x − y| ≤ 1/4 :</text>
<text x="250" y="78">ils se rencontrent</text>
<text x="250" y="110">chaque triangle a deux</text>
<text x="250" y="128">côtés de longueur 3/4,</text>
<text x="250" y="146">donc une aire de 9/32</text>
</g>
</svg>
<p>Le complémentaire est formé de deux triangles rectangles isocèles de côté $\frac{3}{4}$, d'aire totale $2 \times \frac{1}{2}\left(\frac{3}{4}\right)^2 = \frac{9}{16}$. La probabilité de rencontre est donc $1 - \frac{9}{16} = \frac{7}{16} \approx 44\ \%$. C'est la fonction de répartition de la distance trouvée plus haut&nbsp;: $P\big(D \le \frac{1}{4}\big) = 1 - \big(1 - \frac{1}{4}\big)^2$. Pour avoir une chance sur deux de se voir, il faudrait attendre $1 - \frac{1}{\sqrt{2}} \approx 0{,}29$&nbsp;h, soit environ $18$ minutes.</p>
</details>
</details>

### «&nbsp;Au hasard&nbsp;» ne veut rien dire sans densité

<details class="encadre">
<summary class="encadre-titre">Le paradoxe de Bertrand&nbsp;: trois réponses justes à une même question</summary>
<p>Dans son <i>Calcul des probabilités</i> (1889), Joseph Bertrand pose la question suivante&nbsp;: on trace une corde au hasard dans un cercle&nbsp;; quelle est la probabilité qu'elle soit plus longue que le côté du triangle équilatéral inscrit&nbsp;? Trois façons naturelles de tirer une corde donnent trois réponses.</p>
<svg viewBox="0 0 460 215" role="img" aria-label="Trois façons de tirer une corde au hasard dans un cercle, qui donnent les probabilités un tiers, un demi et un quart." style="display:block;margin:0.5em auto;width:100%;max-width:460px;height:auto;">
<g fill="none" stroke="#334155" stroke-width="1.6"><circle cx="80" cy="95" r="60"/><circle cx="230" cy="95" r="60"/><circle cx="380" cy="95" r="60"/></g>
<g fill="none" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="4 3">
<polygon points="80,35 132,125 28,125"/><polygon points="230,155 282,65 178,65"/><polygon points="380,35 432,125 328,125"/>
</g>
<path d="M132,125 A60,60 0 0 1 28,125" fill="none" stroke="#C2770B" stroke-width="5" stroke-linecap="round"/>
<line x1="80" y1="35" x2="98" y2="152.2" stroke="#004D80" stroke-width="2.2"/>
<circle cx="80" cy="35" r="3.5" fill="#004D80"/>
<line x1="230" y1="95" x2="230" y2="35" stroke="#64748B" stroke-width="1.2"/>
<line x1="230" y1="95" x2="230" y2="65" stroke="#C2770B" stroke-width="5" stroke-linecap="round"/>
<line x1="173.4" y1="75" x2="286.6" y2="75" stroke="#004D80" stroke-width="2.2"/>
<circle cx="230" cy="75" r="3" fill="#004D80"/>
<circle cx="380" cy="95" r="30" fill="#C2770B" fill-opacity="0.3" stroke="#C2770B" stroke-width="1.5"/>
<line x1="363.3" y1="152.6" x2="426.7" y2="57.4" stroke="#004D80" stroke-width="2.2"/>
<circle cx="395" cy="105" r="3" fill="#004D80"/>
<g font-family="Georgia,serif" font-size="12" fill="#334155" text-anchor="middle">
<text x="80" y="176">deux points</text><text x="80" y="190">sur le cercle</text><text x="80" y="210" font-size="14" fill="#C2770B">1/3</text>
<text x="230" y="176">un point</text><text x="230" y="190">sur un rayon</text><text x="230" y="210" font-size="14" fill="#C2770B">1/2</text>
<text x="380" y="176">le milieu</text><text x="380" y="190">dans le disque</text><text x="380" y="210" font-size="14" fill="#C2770B">1/4</text>
</g>
</svg>
<ul>
<li><b>Deux points uniformes sur le cercle.</b> Fixons le premier en haut, sommet du triangle. La corde est plus longue que le côté si le second point tombe sur l'arc opposé, entre les deux autres sommets&nbsp;: un tiers du cercle. Réponse $\frac{1}{3}$.</li>
<li><b>Un point uniforme sur un rayon</b>, par lequel on fait passer la corde perpendiculaire au rayon. Le côté du triangle coupe le rayon en son milieu&nbsp;: la corde est plus longue si le point est sur la moitié intérieure. Réponse $\frac{1}{2}$.</li>
<li><b>Le milieu de la corde uniforme dans le disque.</b> La corde est plus longue si son milieu est à moins de $\frac{R}{2}$ du centre, dans un disque d'aire quatre fois plus petite. Réponse $\frac{1}{4}$.</li>
</ul>
<p>Aucun calcul n'est faux&nbsp;: chacun tire les cordes selon une densité différente, et «&nbsp;au hasard&nbsp;» n'a de sens qu'une fois la densité choisie. Pour une expérience physique précise, la question redevient bien posée. Edwin Jaynes a montré en 1973 que si l'on jette de loin des brins de paille sur un cercle tracé au sol, la seule loi qui ne dépende ni de la position exacte ni de la taille du cercle donne $\frac{1}{2}$, et l'expérience confirme cette valeur.</p>
</details>

## Loi normale

La célèbre gaussienne (ou courbe en cloche)&nbsp;:

{{< youtube-plus id="H_r7iDhANl0" ratio="16x9" width="800px" rounded=true shadow=true >}}

<div class="bloc bloc-def">
<div class="bloc-titre">Loi normale</div>

Soit $\mu \in \mathbb{R}$ et $\sigma > 0$. Une variable aléatoire $X$ suit la **loi normale** $\mathcal{N}(\mu, \sigma^2)$ si elle a pour densité
$$f(x) = \frac{1}{\sigma\sqrt{2\pi}}\ \mathrm{e}^{-\frac{(x - \mu)^2}{2\sigma^2}}, \qquad x \in \mathbb{R}.$$
Son espérance est $\mu$ et son écart-type $\sigma$. La loi $\mathcal{N}(0, 1)$ est la loi normale **centrée réduite**.

</div>

La courbe est symétrique autour de $\mu$, qui en est le sommet. Le paramètre $\sigma$ règle la largeur de la cloche&nbsp;: plus il est grand, plus elle est large et basse. Si $X$ suit $\mathcal{N}(\mu, \sigma^2)$, la variable $\frac{X - \mu}{\sigma}$ suit $\mathcal{N}(0, 1)$, ce qui ramène tous les calculs à une seule loi.

<details class="encadre">
<summary class="encadre-titre">D'où vient la formule&nbsp;? L'argument des fléchettes de Herschel et Maxwell</summary>
<p>Lançons des fléchettes vers le centre d'une cible. Les impacts se dispersent, et deux hypothèses très simples suffisent à retrouver la gaussienne&nbsp;:</p>
<ol>
<li>l'écart horizontal $x$ et l'écart vertical $y$ sont indépendants, de même densité $f$&nbsp;;</li>
<li>la dispersion ne privilégie aucune direction&nbsp;: la densité des impacts ne dépend que de la distance au centre, donc de $x^2 + y^2$.</li>
</ol>
<svg id="hm-svg" viewBox="0 0 460 210" role="img" aria-label="Impacts de fléchettes sur une cible : le nuage est rond, sa densité ne dépend que de la distance au centre ; sur les bords, les histogrammes des écarts horizontaux et verticaux ont la même forme en cloche." style="display:block;margin:0.5em auto;width:100%;max-width:460px;height:auto;"></svg>
<script>
(function () {
  var svg = document.getElementById('hm-svg'), s = 7, h = '', i, cx = 150, cy = 96, R = 85;
  function rnd() { s = (s * 16807) % 2147483647; return s / 2147483647; }
  function gauss() { return Math.sqrt(-2 * Math.log(rnd())) * Math.cos(2 * Math.PI * rnd()); }
  [1, 0.75, 0.5, 0.25].forEach(function (k, j) { h += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (R * k) + '" fill="' + (j % 2 ? '#F3F8F7' : '#FFFFFF') + '" stroke="#94A3B8" stroke-width="1"/>'; });
  h += '<line x1="' + (cx - R) + '" y1="' + cy + '" x2="' + (cx + R) + '" y2="' + cy + '" stroke="#CBD5E1"/><line x1="' + cx + '" y1="' + (cy - R) + '" x2="' + cx + '" y2="' + (cy + R) + '" stroke="#CBD5E1"/>';
  var hx = [], hy = [], B = 17, w = 2 * R / B;
  for (i = 0; i < B; i++) { hx.push(0); hy.push(0); }
  for (i = 0; i < 600; i++) {
    var x = 25 * gauss(), y = 25 * gauss();
    if (Math.abs(x) < R && Math.abs(y) < R) {
      h += '<circle cx="' + (cx + x).toFixed(1) + '" cy="' + (cy + y).toFixed(1) + '" r="1.6" fill="#970E53" fill-opacity="0.6"/>';
      hx[Math.floor((x + R) / w)]++; hy[Math.floor((y + R) / w)]++;
    }
  }
  var mx = Math.max.apply(null, hx.concat(hy));
  for (i = 0; i < B; i++) {
    var a = 24 * hx[i] / mx, b = 24 * hy[i] / mx;
    h += '<rect x="' + (cx - R + i * w + 0.5).toFixed(1) + '" y="' + (cy + R + 4).toFixed(1) + '" width="' + (w - 1).toFixed(1) + '" height="' + a.toFixed(1) + '" fill="#004D80" fill-opacity="0.6"/>';
    h += '<rect x="' + (cx + R + 4) + '" y="' + (cy - R + i * w + 0.5).toFixed(1) + '" width="' + b.toFixed(1) + '" height="' + (w - 1).toFixed(1) + '" fill="#004D80" fill-opacity="0.6"/>';
  }
  h += '<g font-family="Georgia,serif" font-size="12.5" fill="#334155">';
  h += '<text x="290" y="45">le nuage est rond :</text><text x="290" y="62">la densité ne dépend</text><text x="290" y="79">que de la distance r</text>';
  h += '<text x="290" y="120">écarts horizontaux et</text><text x="290" y="137">verticaux : même loi,</text><text x="290" y="154">indépendants</text>';
  h += '</g>';
  svg.innerHTML = h;
})();
</script>
<p>La densité des impacts au point $(x, y)$ est le produit $f(x)f(y)$ par la première hypothèse, et une fonction $g(x^2 + y^2)$ par la seconde&nbsp;:</p>
$$f(x)\,f(y) = g(x^2 + y^2).$$
<p>En faisant $y = 0$, on obtient $g(x^2) = f(x)f(0)$. Posons $h(u) = \ln\dfrac{f(\sqrt{u})}{f(0)}$ pour $u \ge 0$. En divisant l'égalité précédente par $f(0)^2$ et en prenant le logarithme, elle devient</p>
$$h(x^2) + h(y^2) = h(x^2 + y^2),$$
<p>c'est-à-dire $h(a) + h(b) = h(a + b)$ pour tous $a, b \ge 0$&nbsp;: $h$ transforme les sommes en sommes. Une telle fonction, si elle est continue, est linéaire&nbsp;: $h(u) = -cu$, avec $c > 0$ pour que la densité décroisse. Donc</p>
$$f(x) = f(0)\,\mathrm{e}^{-cx^2}.$$
<p>La cloche est la seule densité qui soit à la fois «&nbsp;séparable&nbsp;» en $x$ et en $y$ et «&nbsp;ronde&nbsp;». Le carré vient de Pythagore&nbsp;: $r^2 = x^2 + y^2$&nbsp;; l'exponentielle vient de ce qu'elle seule change une somme (dans l'exposant) en produit (des densités). John Herschel a donné cet argument en 1850 pour les erreurs de position des étoiles, et James Clerk Maxwell l'a repris en 1860 pour les vitesses des molécules d'un gaz.</p>
<p>Reste la constante. On l'obtient par une astuce qui utilise encore la symétrie de révolution&nbsp;: le volume sous la cloche à deux dimensions $\mathrm{e}^{-(x^2 + y^2)}$ se calcule soit comme le carré de $I = \int_{-\infty}^{+\infty}\mathrm{e}^{-x^2}\,\mathrm{d}x$, soit en découpant ce volume en anneaux de rayon $r$ et d'épaisseur $\mathrm{d}r$, d'aire $2\pi r\,\mathrm{d}r$&nbsp;:</p>
$$I^2 = \int_0^{+\infty}\mathrm{e}^{-r^2}\,2\pi r\,\mathrm{d}r = \Big[-\pi\,\mathrm{e}^{-r^2}\Big]_0^{+\infty} = \pi.$$
<p>Donc $I = \sqrt{\pi}$, et c'est ainsi que $\pi$, le nombre du cercle, apparaît dans la densité $\frac{1}{\sigma\sqrt{2\pi}}\mathrm{e}^{-\frac{x^2}{2\sigma^2}}$&nbsp;: il vient de la symétrie de révolution de la cible.</p>
</details>

<div class="bloc bloc-prop">
<div class="bloc-titre">Règle des un, deux et trois sigmas</div>

Si $X$ suit $\mathcal{N}(\mu, \sigma^2)$, alors
$$P(\mu - \sigma \le X \le \mu + \sigma) \approx 0{,}683, \quad P(\mu - 2\sigma \le X \le \mu + 2\sigma) \approx 0{,}954, \quad P(\mu - 3\sigma \le X \le \mu + 3\sigma) \approx 0{,}997.$$
Plus précisément, $P(\mu - 1{,}96\sigma \le X \le \mu + 1{,}96\sigma) \approx 0{,}95$.

</div>

Dans la figure suivante, on choisit la largeur $k$ de l'intervalle $[\mu - k\sigma; \mu + k\sigma]$ et l'on lit la probabilité correspondante, qui est l'aire sous la courbe.

<div class="fig">
<p class="fig-ctl"><label for="no-k">Largeur $k$ (en écarts-types)&nbsp;: <span id="no-kv"></span></label><input type="range" id="no-k" min="0.1" max="4" step="0.01" value="1.96"></p>
<p class="fig-ctl"><button type="button" data-k="1">1</button><button type="button" data-k="1.96">1,96</button><button type="button" data-k="2">2</button><button type="button" data-k="3">3</button></p>
<svg id="no-svg" viewBox="0 0 460 230" role="img" aria-label="La courbe en cloche de la loi normale centrée réduite avec l'aire entre moins k et plus k"></svg>
<div class="reserve"><p class="fig-val" id="no-val"></p><p class="fig-val" aria-hidden="true">P(μ − 0,00σ ≤ X ≤ μ + 0,00σ) = <b>00,0 %</b> &nbsp; (chaque queue : 00,00 %)</p></div>
</div>
<script>
(function () {
  var sl = document.getElementById('no-k'), svg = document.getElementById('no-svg'), out = document.getElementById('no-val'), kv = document.getElementById('no-kv');
  function erf(x) {
    var s = x < 0 ? -1 : 1, t;
    x = Math.abs(x); t = 1 / (1 + 0.3275911 * x);
    return s * (1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x));
  }
  function fr(x, d) { return x.toFixed(d).replace('.', ','); }
  function dessiner() {
    var k = parseFloat(sl.value), X0 = 30, X1 = 430, Y0 = 190, Y1 = 20, sc = (X1 - X0) / 8, cx = (X0 + X1) / 2, h = '', x;
    function gy(t) { return Y0 - (Y0 - Y1) * Math.exp(-t * t / 2); }
    var d = 'M' + (cx - k * sc).toFixed(1) + ',' + Y0, dc = '';
    for (x = -k; x <= k + 1e-9; x += 0.02) { d += 'L' + (cx + x * sc).toFixed(1) + ',' + gy(x).toFixed(1); }
    d += 'L' + (cx + k * sc).toFixed(1) + ',' + Y0 + 'Z';
    for (x = -4; x <= 4 + 1e-9; x += 0.05) { dc += (dc ? 'L' : 'M') + (cx + x * sc).toFixed(1) + ',' + gy(x).toFixed(1); }
    h += '<path d="' + d + '" fill="#006C65" fill-opacity="0.35" stroke="none"/>';
    h += '<path d="' + dc + '" fill="none" stroke="#004D80" stroke-width="2.4"/>';
    h += '<line x1="' + X0 + '" y1="' + Y0 + '" x2="' + X1 + '" y2="' + Y0 + '" stroke="#64748B" stroke-width="1.2"/>';
    [-3, -2, -1, 0, 1, 2, 3].forEach(function (t) {
      h += '<line x1="' + (cx + t * sc) + '" y1="' + Y0 + '" x2="' + (cx + t * sc) + '" y2="' + (Y0 + 5) + '" stroke="#64748B"/><text x="' + (cx + t * sc) + '" y="' + (Y0 + 19) + '" font-size="12" text-anchor="middle" fill="#334155" font-family="Georgia,serif">' + (t === 0 ? 'μ' : (t < 0 ? 'μ − ' + (-t) + 'σ' : 'μ + ' + t + 'σ')).replace('1σ', 'σ') + '</text>';
    });
    svg.innerHTML = h;
    var P = erf(k / Math.SQRT2);
    kv.textContent = fr(k, 2);
    out.innerHTML = 'P(μ − ' + fr(k, 2) + 'σ ≤ X ≤ μ + ' + fr(k, 2) + 'σ) = <b>' + fr(100 * P, 1) + ' %</b> &nbsp; (chaque queue : ' + fr(50 * (1 - P), 2) + ' %)';
  }
  sl.addEventListener('input', dessiner);
  Array.prototype.forEach.call(document.querySelectorAll('button[data-k]'), function (b) {
    b.addEventListener('click', function () { sl.value = b.getAttribute('data-k'); dessiner(); });
  });
  dessiner();
})();
</script>

<div class="bloc bloc-theo">
<div class="bloc-titre">Théorème de de Moivre-Laplace</div>

Soit $X_n$ une variable de loi $\mathcal{B}(n, p)$ avec $0 < p < 1$. La variable centrée réduite $\dfrac{X_n - np}{\sqrt{np(1-p)}}$ converge en loi vers $\mathcal{N}(0, 1)$ quand $n \to +\infty$&nbsp;: pour tous $a < b$,
$$P\left(a \le \frac{X_n - np}{\sqrt{np(1-p)}} \le b\right) \longrightarrow \int_a^b \frac{1}{\sqrt{2\pi}}\mathrm{e}^{-t^2/2}\mathrm{d}t.$$

</div>

On le voit dans la figure de la loi binomiale ci-dessus&nbsp;: en cochant la case «&nbsp;courbe en cloche&nbsp;», la gaussienne de même espérance et de même écart-type épouse les barres dès que $n$ est assez grand (et $p$ pas trop proche de $0$ ou de $1$). La planche de Galton le montre aussi, avec ses billes qui s'empilent en cloche. C'est ce qui justifie l'intervalle de fluctuation asymptotique $p \pm 1{,}96\sqrt{\frac{p(1-p)}{n}}$.

Le phénomène ne tient pas à la loi de Bernoulli. Dans la figure suivante, on additionne $n$ tirages indépendants d'une même loi, choisie aussi biscornue qu'on veut, et l'on trace la loi exacte de la somme. Dès quelques termes, la cloche apparaît, centrée en $n$ fois la moyenne et de largeur $\sqrt{n}$ fois l'écart-type. Les détails de la loi de départ s'effacent&nbsp;: seules comptent sa moyenne et sa variance. C'est le **théorème central limite**.

<div class="fig">
<p class="fig-ctl"><label for="tc-l">Loi de chaque tirage&nbsp;: <select id="tc-l"><option value="de">dé équilibré (1 à 6)</option><option value="bz">dé marqué 1, 1, 2, 6, 6, 6</option><option value="ra">un succès sur dix (0 ou 1)</option></select></label></p>
<p class="fig-ctl"><label for="tc-n">Nombre de tirages additionnés $n$&nbsp;: <span id="tc-nv"></span></label><input type="range" id="tc-n" min="1" max="40" step="1" value="1"></p>
<svg id="tc-svg" viewBox="0 0 460 230" role="img" aria-label="Loi de la somme de n tirages indépendants, en barres, et courbe en cloche de même espérance et de même écart-type."></svg>
<p class="fig-val" id="tc-val"></p>
</div>
<script>
(function () {
  var sl = document.getElementById('tc-l'), sn = document.getElementById('tc-n'), svg = document.getElementById('tc-svg'), out = document.getElementById('tc-val');
  var lois = { de: [0, 1 / 6, 1 / 6, 1 / 6, 1 / 6, 1 / 6, 1 / 6], bz: [0, 2 / 6, 1 / 6, 0, 0, 0, 3 / 6], ra: [0.9, 0.1] };
  function fr(x, d) { return x.toFixed(d).replace('.', ','); }
  function dessiner() {
    var b = lois[sl.value], n = parseInt(sn.value, 10), i, j, k, m = 0, v = 0;
    document.getElementById('tc-nv').textContent = n;
    for (i = 0; i < b.length; i++) { m += i * b[i]; v += i * i * b[i]; }
    v -= m * m;
    var d = [1];
    for (j = 0; j < n; j++) {
      var e = []; for (k = 0; k < d.length + b.length - 1; k++) { e.push(0); }
      for (k = 0; k < d.length; k++) { if (d[k]) { for (i = 0; i < b.length; i++) { e[k + i] += d[k] * b[i]; } } }
      d = e;
    }
    var mu = n * m, sg = Math.sqrt(n * v), lo = 0, hi = d.length - 1;
    while (lo < hi && d[lo] < 1e-12) { lo++; }
    while (hi > lo && d[hi] < 1e-12) { hi--; }
    lo = Math.max(lo, Math.floor(mu - 4.5 * sg)); hi = Math.min(hi, Math.ceil(mu + 4.5 * sg));
    if (hi - lo < 6) { lo = Math.max(0, lo - 1); hi = hi + 1; }
    var mx = 0; for (k = lo; k <= hi; k++) { mx = Math.max(mx, d[k] || 0); }
    mx = Math.max(mx, 1 / (sg * Math.sqrt(2 * Math.PI)));
    var X0 = 30, X1 = 448, Y0 = 195, Y1 = 14, bw = (X1 - X0) / (hi - lo + 1);
    function px(x) { return X0 + (x - lo + 0.5) * bw; }
    function py(y) { return Y0 - (Y0 - Y1) * y / (mx * 1.08); }
    var h = '<line x1="' + X0 + '" y1="' + Y0 + '" x2="' + X1 + '" y2="' + Y0 + '" stroke="#64748B" stroke-width="1.2"/>';
    for (k = lo; k <= hi; k++) { var y = d[k] || 0; h += '<rect x="' + (px(k) - bw / 2 + 0.4).toFixed(1) + '" y="' + py(y).toFixed(1) + '" width="' + Math.max(0.6, bw - 1).toFixed(1) + '" height="' + (Y0 - py(y)).toFixed(1) + '" fill="#004D80" fill-opacity="0.6"/>'; }
    var c = '';
    for (var x = lo - 0.5; x <= hi + 0.5; x += (hi - lo + 1) / 200) { c += (c ? 'L' : 'M') + px(x).toFixed(1) + ',' + py(Math.exp(-(x - mu) * (x - mu) / (2 * sg * sg)) / (sg * Math.sqrt(2 * Math.PI))).toFixed(1); }
    h += '<path d="' + c + '" fill="none" stroke="#970E53" stroke-width="2.2"/>';
    var R = hi - lo, st = 1, ca = [1, 2, 5, 10, 20, 50];
    for (i = 0; i < ca.length; i++) { st = ca[i]; if (R / st <= 10) { break; } }
    for (k = Math.ceil(lo / st) * st; k <= hi; k += st) { h += '<text x="' + px(k).toFixed(1) + '" y="' + (Y0 + 16) + '" font-size="12" text-anchor="middle" fill="#334155" font-family="Georgia,serif">' + k + '</text>'; }
    h += '<text x="' + X1 + '" y="' + (Y0 + 32) + '" font-size="12" text-anchor="end" fill="#334155" font-family="Georgia,serif" font-style="italic">valeur de la somme</text>';
    svg.innerHTML = h;
    out.innerHTML = 'barres : loi exacte de la somme &nbsp; <span style="color:#970E53">courbe : loi normale</span><br>espérance n × ' + fr(m, 2) + ' = ' + fr(mu, 2) + ' &nbsp; écart-type √n × ' + fr(Math.sqrt(v), 2) + ' = ' + fr(sg, 2);
  }
  sl.addEventListener('change', dessiner); sn.addEventListener('input', dessiner);
  dessiner();
})();
</script>

Avec le dé marqué $1, 1, 2, 6, 6, 6$, la loi de départ a deux bosses, et pourtant la somme de dix tirages est déjà une belle cloche. Avec la loi «&nbsp;un succès sur dix&nbsp;», très dissymétrique, la convergence est plus lente&nbsp;: il faut plusieurs dizaines de termes pour effacer la dissymétrie. Pourquoi cette universalité&nbsp;? La loi d'une somme s'obtient en «&nbsp;faisant glisser&nbsp;» une loi sur l'autre et en additionnant les produits (c'est une convolution), opération qui lisse les irrégularités à chaque étape. La gaussienne est la forme qui ne change plus sous cette opération, à un changement d'échelle près&nbsp;: la somme de deux variables normales indépendantes est encore normale.

<details class="encadre">
<summary class="encadre-titre">Pourquoi la gaussienne est-elle partout&nbsp;?</summary>
<p>Le théorème de de Moivre-Laplace est un cas particulier du <b>théorème central limite</b>&nbsp;: la somme d'un grand nombre de variables aléatoires indépendantes, de même loi et de variance finie, suit approximativement une loi normale, quelle que soit la loi de départ. Une grandeur qui résulte de l'accumulation de nombreuses petites contributions indépendantes, comme l'erreur d'une mesure, a donc une répartition en cloche. Abraham de Moivre a établi l'approximation de la loi binomiale en 1733, Laplace l'a généralisée, et Gauss s'est servi de cette courbe pour décrire les erreurs de mesure en astronomie. Adolphe Quetelet l'a appliquée aux caractéristiques des populations, comme la taille.</p>
</details>

<details class="encadre">
<summary class="encadre-titre">Le boulanger de Poincaré</summary>
<p>On raconte qu'Henri Poincaré pesa chaque jour, pendant un an, le pain d'un kilogramme qu'il achetait chez son boulanger. Les masses se répartissaient en cloche, mais autour de $950$&nbsp;g&nbsp;: le boulanger trichait sur la quantité de pâte, et les petites fluctuations de la cuisson faisaient le reste. Averti, le boulanger lui donna ensuite les pains les plus lourds de la fournée. La moyenne atteignit alors $1$&nbsp;kg, mais l'histogramme n'était plus symétrique&nbsp;: une cloche centrée à $950$&nbsp;g dont on n'aurait gardé que le bord droit. Poincaré en conclut que le boulanger n'avait pas changé ses habitudes.</p>
<svg viewBox="0 0 460 190" role="img" aria-label="Deux histogrammes de masses de pain : une cloche symétrique centrée sur 950 grammes, puis une courbe dissymétrique, décalée vers la droite, obtenue en choisissant le plus lourd de plusieurs pains." style="display:block;margin:0.5em auto;width:100%;max-width:460px;height:auto;">
<line x1="20" y1="150" x2="440" y2="150" stroke="#64748B" stroke-width="1.2"/>
<path id="pb-1" d="" fill="#004D80" fill-opacity="0.18" stroke="#004D80" stroke-width="2"/>
<path id="pb-2" d="" fill="#970E53" fill-opacity="0.15" stroke="#970E53" stroke-width="2"/>
<line x1="230" y1="20" x2="230" y2="150" stroke="#334155" stroke-width="1.2" stroke-dasharray="5 4"/>
<g font-family="Georgia,serif" font-size="12" fill="#334155" text-anchor="middle">
<text x="150" y="166">900 g</text><text x="230" y="166">1 000 g</text><text x="310" y="166">1 100 g</text>
<text x="230" y="14" font-style="italic">masse annoncée</text>
</g>
<g font-family="Georgia,serif" font-size="12.5">
<text x="40" y="60" fill="#004D80">la première année :</text><text x="40" y="76" fill="#004D80">une cloche décalée</text>
<text x="335" y="60" fill="#970E53">ensuite : le plus</text><text x="335" y="76" fill="#970E53">lourd de 4 pains,</text><text x="335" y="92" fill="#970E53">une courbe</text><text x="335" y="108" fill="#970E53">dissymétrique</text>
</g>
</svg>
<script>
(function () {
  var d1 = '', d2 = '', m;
  function px(g) { return (230 + 0.8 * (g - 1000)).toFixed(1); }
  function phi(z) { return Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI); }
  function Phi(z) { var t = 1 / (1 + 0.2316419 * Math.abs(z)), p = phi(z) * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429)))); return z > 0 ? 1 - p : p; }
  for (m = 780; m <= 1180; m += 2) {
    var z = (m - 950) / 50;
    d1 += (d1 ? 'L' : 'M') + px(m) + ',' + (150 - 190 * phi(z)).toFixed(1);
    d2 += (d2 ? 'L' : 'M') + px(m) + ',' + (150 - 190 * 4 * Math.pow(Phi(z), 3) * phi(z)).toFixed(1);
  }
  document.getElementById('pb-1').setAttribute('d', d1 + 'Z');
  document.getElementById('pb-2').setAttribute('d', d2 + 'Z');
})();
</script>
<p>L'histoire est sans doute embellie, mais elle montre que la forme d'une distribution est un indice&nbsp;: une moyenne peut être retouchée, une cloche coupée ou déformée trahit une sélection. Les vérificateurs de données s'en servent pour repérer des mesures arrangées.</p>
</details>

<details class="exercice">
<summary class="exercice-titre">Un sondage et une marge d'erreur</summary>
<p>Dans un sondage réalisé auprès de $1000$ personnes, $52\ \%$ disent vouloir voter pour le candidat $A$. Peut-on affirmer, avec un risque de $5\ \%$, que $A$ aura la majorité&nbsp;? Combien de personnes faut-il interroger pour que la marge d'erreur soit de $\pm 1$ point&nbsp;?</p>
<details class="solution">
<summary>Solution</summary>
<p>L'intervalle de confiance à 95&nbsp;% est $\big[0{,}52 - \frac{1}{\sqrt{1000}}\,;\ 0{,}52 + \frac{1}{\sqrt{1000}}\big] \approx [0{,}488\,;\ 0{,}552]$. Il contient $0{,}5$&nbsp;: on ne peut pas exclure que le vrai pourcentage soit inférieur à $50\ \%$, donc on ne peut pas affirmer que $A$ aura la majorité.</p>
<p>Une marge de $\pm 1$ point s'écrit $\frac{1}{\sqrt{n}} = 0{,}01$, soit $n = 10\,000$ personnes.</p>
</details>
</details>

<details class="exercice">
<summary class="exercice-titre">Grands et petits</summary>
<p>On modélise la taille des hommes adultes d'un pays par la loi $\mathcal{N}(177, 7^2)$, en centimètres. Quelle proportion mesure entre $170$ et $184$&nbsp;cm&nbsp;? Plus de $1{,}90$&nbsp;m&nbsp;? Quelle taille seuls $2{,}5\ \%$ des hommes dépassent-ils&nbsp;?</p>
<details class="solution">
<summary>Solution</summary>
<p>On ramène tout à la loi centrée réduite avec $Z = \frac{X - 177}{7}$. L'intervalle $[170\,; 184]$ est $[\mu - \sigma\,; \mu + \sigma]$&nbsp;: environ $68\ \%$ des hommes. Pour $X > 190$, on a $Z > \frac{13}{7} \approx 1{,}86$, et la figure de la règle des sigmas (avec $k = 1{,}86$) donne une queue d'environ $3{,}1\ \%$&nbsp;: un homme sur trente. Enfin, $2{,}5\ \%$ est une queue de la règle des $1{,}96\sigma$&nbsp;: le seuil est $177 + 1{,}96 \times 7 \approx 191$&nbsp;cm.</p>
<p>Un tel modèle décrit bien le cœur de la distribution, moins bien les extrêmes&nbsp;: à $5$ ou $6$ écarts-types, les probabilités gaussiennes deviennent si petites que d'autres causes (génétiques, médicales) l'emportent. La loi normale est une approximation, excellente là où se trouve la masse.</p>
</details>
</details>


## Loi de Poisson

### Compter des événements rares

La loi binomiale compte les succès parmi un nombre $n$ d'essais connu. Mais il arrive qu'on compte des événements qui surviennent à des instants ou à des endroits aléatoires, sans qu'aucun nombre d'essais ne s'impose&nbsp;: les désintégrations d'un échantillon radioactif, les appels reçus par un standard, les coquilles d'un livre, les gouttes de pluie sur un carrelage. On connaît seulement une valeur moyenne. La loi de Poisson décrit ces comptages.

<div class="bloc bloc-def">
<div class="bloc-titre">Loi de Poisson</div>

Soit $\lambda > 0$. Une variable aléatoire $X$ à valeurs entières suit la **loi de Poisson** de paramètre $\lambda$, notée $\mathcal{P}(\lambda)$, si pour tout entier $k \ge 0$,
$$P(X = k) = \mathrm{e}^{-\lambda}\frac{\lambda^k}{k!}.$$

</div>

<div class="bloc bloc-prop">
<div class="bloc-titre">Espérance et variance de la loi de Poisson</div>

Si $X$ suit $\mathcal{P}(\lambda)$, alors $E(X) = V(X) = \lambda$, donc $\sigma(X) = \sqrt{\lambda}$.

</div>

Le paramètre $\lambda$ est donc le nombre moyen d'événements, et la fluctuation typique autour de cette moyenne vaut $\sqrt{\lambda}$. L'égalité de l'espérance et de la variance caractérise les comptages de Poisson&nbsp;: un comptage dont la variance est très différente de la moyenne n'est pas poissonnien. On verra plus bas d'où vient cette égalité.

<details class="encadre">
<summary class="encadre-titre">Le calcul de l'espérance et de la variance</summary>
<p><b>Un seul outil</b>&nbsp;: la série de l'exponentielle,</p>
$$\sum_{k=0}^{+\infty} \frac{\lambda^k}{k!} = 1 + \lambda + \frac{\lambda^2}{2!} + \frac{\lambda^3}{3!} + \cdots = \mathrm{e}^{\lambda}.$$
<p>Elle dit d'abord que les probabilités $\mathrm{e}^{-\lambda}\frac{\lambda^k}{k!}$ ont bien une somme égale à $1$&nbsp;: le facteur $\mathrm{e}^{-\lambda}$ est là pour cela.</p>
<p><b>L'espérance.</b> Par définition,</p>
$$E(X) = \sum_{k=0}^{+\infty} k\,\mathrm{e}^{-\lambda}\frac{\lambda^k}{k!}.$$
<p>Le terme $k = 0$ est nul. Pour $k \ge 1$, le facteur $k$ se simplifie avec la factorielle&nbsp;:</p>
$$\frac{k}{k!} = \frac{k}{1 \times 2 \times \cdots \times (k-1) \times k} = \frac{1}{(k-1)!}.$$
<p>On sort ensuite un facteur $\lambda$ de $\lambda^k = \lambda \times \lambda^{k-1}$&nbsp;:</p>
$$E(X) = \lambda\,\mathrm{e}^{-\lambda}\sum_{k=1}^{+\infty}\frac{\lambda^{k-1}}{(k-1)!}.$$
<p>Le changement d'indice $j = k - 1$ transforme la somme en $\sum_{j=0}^{+\infty}\frac{\lambda^j}{j!} = \mathrm{e}^{\lambda}$&nbsp;: c'est la même série, décalée d'un cran. D'où</p>
$$E(X) = \lambda\,\mathrm{e}^{-\lambda}\,\mathrm{e}^{\lambda} = \lambda.$$
<p><b>Un détour pour la variance.</b> Pour calculer $E(X^2)$ directement, il faudrait simplifier $\frac{k^2}{k!} = \frac{k}{(k-1)!}$, et il resterait un facteur $k$ encombrant. Le produit $k(k-1)$, lui, se simplifie deux fois avec la factorielle&nbsp;: pour $k \ge 2$,</p>
$$\frac{k(k-1)}{k!} = \frac{1}{(k-2)!}.$$
<p>On calcule donc d'abord l'espérance de $X(X-1)$, dont les termes $k = 0$ et $k = 1$ sont nuls&nbsp;:</p>
$$E\big(X(X-1)\big) = \sum_{k=2}^{+\infty} k(k-1)\,\mathrm{e}^{-\lambda}\frac{\lambda^k}{k!} = \lambda^2\,\mathrm{e}^{-\lambda}\sum_{k=2}^{+\infty}\frac{\lambda^{k-2}}{(k-2)!}.$$
<p>La somme vaut encore $\mathrm{e}^{\lambda}$ (poser $j = k - 2$), donc</p>
$$E\big(X(X-1)\big) = \lambda^2.$$
<p><b>La variance.</b> Par linéarité de l'espérance, $E(X^2) = E\big(X(X-1)\big) + E(X) = \lambda^2 + \lambda$. La formule de König-Huygens donne alors</p>
$$V(X) = E(X^2) - E(X)^2 = \lambda^2 + \lambda - \lambda^2 = \lambda.$$
<p><b>Un autre chemin, presque sans calcul.</b> La loi de Poisson est la limite de la loi binomiale $\mathcal{B}\big(n, \frac{\lambda}{n}\big)$ quand $n \to +\infty$ (voir la section suivante). Cette binomiale a pour espérance $n \times \frac{\lambda}{n} = \lambda$ et pour variance</p>
$$n \times \frac{\lambda}{n}\left(1 - \frac{\lambda}{n}\right) = \lambda\left(1 - \frac{\lambda}{n}\right) \xrightarrow[n \to +\infty]{} \lambda.$$
<p>(Passer ainsi à la limite dans l'espérance et la variance demande une justification, mais le résultat est bien celui-là.)</p>
</details>

### De la binomiale à la loi de Poisson

<div class="bloc bloc-theo">
<div class="bloc-titre">Loi des événements rares</div>

Soit $X\_n$ une variable de loi $\mathcal{B}(n, p\_n)$ avec $np\_n \to \lambda$ quand $n \to +\infty$. Alors, pour tout entier $k$,
$$P(X\_n = k) \longrightarrow \mathrm{e}^{-\lambda}\frac{\lambda^k}{k!}.$$

</div>

Quand on a un très grand nombre d'essais ($n$ grand) dont chacun réussit très rarement ($p$ petit), le nombre de succès ne dépend plus que du produit $\lambda = np$. Bortkiewicz parlait de «&nbsp;loi des petits nombres&nbsp;». En pratique, l'approximation est excellente dès que $n \ge 30$ et $p \le 0{,}1$.

<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration de la loi des événements rares</div>

Prenons $p = \frac{\lambda}{n}$. Alors
$$P(X\_n = k) = \frac{n(n-1)\cdots(n-k+1)}{k!}\left(\frac{\lambda}{n}\right)^k\left(1 - \frac{\lambda}{n}\right)^{n-k} = \frac{\lambda^k}{k!}\ A\_n B\_n C\_n,$$
où $A\_n = \frac{n(n-1)\cdots(n-k+1)}{n^k}$, $B\_n = \left(1 - \frac{\lambda}{n}\right)^{n}$ et $C\_n = \left(1 - \frac{\lambda}{n}\right)^{-k}$. Le facteur $A\_n$ est un produit de $k$ termes $\frac{n-j}{n}$ qui tendent tous vers $1$. Le facteur $B\_n$ tend vers $\mathrm{e}^{-\lambda}$&nbsp;: c'est la limite classique qui définit l'exponentielle. Le facteur $C\_n$ tend vers $1$, puisque $k$ est fixé. Le produit tend donc vers $\mathrm{e}^{-\lambda}\frac{\lambda^k}{k!}$.

</div>

Dans la figure suivante, les barres sont la loi $\mathcal{P}(\lambda)$ et les points la loi binomiale $\mathcal{B}(n, \frac{\lambda}{n})$, de même moyenne $\lambda$. Quand on augmente $n$ à $\lambda$ fixé, les points se posent sur les barres.

<div class="fig">
<p class="fig-ctl"><label for="po-l">Moyenne $\lambda$&nbsp;: <span id="po-lv"></span></label><input type="range" id="po-l" min="0.5" max="20" step="0.1" value="3"></p>
<p class="fig-ctl"><label for="po-n">Nombre d'essais $n$ de la binomiale&nbsp;: <span id="po-nv"></span></label><input type="range" id="po-n" min="2" max="200" step="1" value="10"></p>
<svg id="po-svg" viewBox="0 0 460 230" role="img" aria-label="Loi de Poisson en barres et loi binomiale de même moyenne en points"></svg>
<div class="reserve"><p class="fig-val" id="po-val"></p><p class="fig-val" aria-hidden="true">barres : Poisson &nbsp; points : binomiale B(000 ; 0,000)<br>écart entre les deux lois (distance en variation) : <b>0,0000</b></p></div>
</div>
<script>
(function () {
  var sl = document.getElementById('po-l'), sn = document.getElementById('po-n'), svg = document.getElementById('po-svg'), out = document.getElementById('po-val');
  var lv = document.getElementById('po-lv'), nv = document.getElementById('po-nv'), lf = [0], i;
  for (i = 1; i <= 400; i++) { lf.push(lf[i - 1] + Math.log(i)); }
  function pp(l, k) { return Math.exp(-l + k * Math.log(l) - lf[k]); }
  function pb(n, p, k) { return k > n ? 0 : Math.exp(lf[n] - lf[k] - lf[n - k] + k * Math.log(p) + (n - k) * Math.log(1 - p)); }
  function fr(x, d) { return x.toFixed(d).replace('.', ','); }
  function dessiner() {
    var l = Math.round(parseFloat(sl.value) * 10) / 10, n = parseInt(sn.value, 10), p = l / n, ok = n > l + 1e-9, k, mx = 0;
    lv.textContent = fr(l, 1); nv.textContent = n;
    var K = Math.min(60, Math.ceil(l + 6 * Math.sqrt(l) + 4)), A = [], Bn = [];
    for (k = 0; k <= K; k++) { A.push(pp(l, k)); Bn.push(ok ? pb(n, p, k) : 0); mx = Math.max(mx, A[k], Bn[k]); }
    var X0 = 30, X1 = 448, Y0 = 195, Y1 = 14, bw = (X1 - X0) / (K + 1), h = '<line x1="' + X0 + '" y1="' + Y0 + '" x2="' + X1 + '" y2="' + Y0 + '" stroke="#64748B" stroke-width="1.2"/>';
    function ys(v) { return Y0 - (Y0 - Y1) * v / (mx * 1.1); }
    for (k = 0; k <= K; k++) {
      h += '<rect x="' + (X0 + k * bw + 0.5).toFixed(1) + '" y="' + ys(A[k]).toFixed(1) + '" width="' + Math.max(0.6, bw - 1).toFixed(1) + '" height="' + (Y0 - ys(A[k])).toFixed(1) + '" fill="#006C65" fill-opacity="0.6"/>';
      if (ok) { h += '<circle cx="' + (X0 + (k + 0.5) * bw).toFixed(1) + '" cy="' + ys(Bn[k]).toFixed(1) + '" r="' + Math.min(4.2, Math.max(2, bw / 3)).toFixed(1) + '" fill="#C2770B" stroke="#fff" stroke-width="0.8"/>'; }
    }
    var st = 1, ca = [1, 2, 5, 10, 20];
    for (i = 0; i < ca.length; i++) { st = ca[i]; if (K / st <= 10) { break; } }
    for (k = 0; k <= K; k += st) { h += '<text x="' + (X0 + (k + 0.5) * bw).toFixed(1) + '" y="' + (Y0 + 16) + '" font-size="12" text-anchor="middle" fill="#334155" font-family="Georgia,serif">' + k + '</text>'; }
    h += '<text x="' + X1 + '" y="' + (Y0 + 32) + '" font-size="12" text-anchor="end" fill="#334155" font-family="Georgia,serif" font-style="italic">k</text>';
    svg.innerHTML = h;
    var tv = 0;
    if (ok) { for (k = 0; k <= 400; k++) { tv += Math.abs(pp(l, k) - pb(n, p, k)); } tv /= 2; }
    out.innerHTML = ok ? '<span style="color:#006C65">barres : Poisson</span> &nbsp; <span style="color:#C2770B">points : binomiale B(' + n + ' ; ' + fr(p, 3) + ')</span><br>écart entre les deux lois (distance en variation) : <b>' + fr(tv, 4) + '</b>' : 'Il faut n > λ pour que p = λ/n soit une probabilité différente de 1.';
  }
  sl.addEventListener('input', dessiner); sn.addEventListener('input', dessiner);
  dessiner();
})();
</script>

### Pourquoi la variance est égale à la moyenne

Découpons la durée d'observation en un très grand nombre $n$ de petites tranches, si courtes que chacune contient au plus un événement. Le nombre d'événements dans la tranche numéro $i$ est une variable $X\_i$ qui vaut $1$ avec une probabilité $p$ minuscule, et $0$ sinon. Le comptage total est la somme $X = X\_1 + X\_2 + \cdots + X\_n$.

<div class="fig">
<svg viewBox="0 0 460 165" role="img" aria-label="Une durée découpée en trente petites tranches : trois tranches contiennent un événement et valent 1, les autres valent 0. Chaque tranche apporte p à la moyenne et presque p à la variance.">
<g id="vt-g"></g>
<g font-family="Georgia,serif" font-size="13" fill="#334155">
<text x="20" y="18">une durée découpée en n tranches, chacune contient 0 ou 1 événement :</text>
<text x="20" y="112">chaque tranche :&#160; Xᵢ² = Xᵢ, donc E(Xᵢ) = p&#160; et&#160; V(Xᵢ) = p − p² ≈ p</text>
<text x="20" y="134">les n tranches, indépendantes :&#160; E(X) = np = λ&#160; et&#160; V(X) ≈ np = λ</text>
<text x="20" y="156" fill="#475569" font-style="italic">la moyenne et la variance sont deux sommes des mêmes termes</text>
</g>
</svg>
</div>
<script>
(function () {
  var g = document.getElementById('vt-g'), h = '', i, ev = [4, 12, 23], w = 14;
  for (i = 0; i < 30; i++) {
    var on = ev.indexOf(i) >= 0, x = 20 + i * w;
    h += '<rect x="' + x + '" y="32" width="' + w + '" height="34" fill="' + (on ? '#006C65' : '#F1F5F9') + '" fill-opacity="' + (on ? 0.35 : 1) + '" stroke="#94A3B8" stroke-width="0.8"/>';
    if (on) { h += '<circle cx="' + (x + 7) + '" cy="49" r="4" fill="#970E53"/>'; }
    h += '<text x="' + (x + 7) + '" y="84" font-size="11" text-anchor="middle" fill="' + (on ? '#006C65' : '#94A3B8') + '" font-family="Georgia,serif" font-weight="' + (on ? 'bold' : 'normal') + '">' + (on ? 1 : 0) + '</text>';
  }
  g.innerHTML = h;
})();
</script>

Une variable qui ne vaut que $0$ ou $1$ est égale à son carré&nbsp;: $0^2 = 0$ et $1^2 = 1$. Donc $E(X\_i^2) = E(X\_i) = p$, et
$$V(X\_i) = E(X\_i^2) - E(X\_i)^2 = p - p^2.$$
Pour un événement rare, $p^2$ est négligeable devant $p$&nbsp;: si $p = 0{,}001$, alors $p^2 = 0{,}000\\,001$. **Chaque tranche apporte la même contribution $p$ à la moyenne et à la variance.** Comme les tranches sont indépendantes, les espérances s'additionnent et les variances aussi&nbsp;: $E(X) = np = \lambda$ et $V(X) = n(p - p^2) \approx np = \lambda$. L'égalité devient exacte à la limite des tranches infiniment fines. La moyenne et la variance sont deux sommes des mêmes petits termes.

L'argument montre aussi ce que l'égalité suppose&nbsp;: des événements **indépendants**, qui arrivent **un par un**. Si l'on compte des objets qui arrivent par paires, par exemple des photons émis deux par deux par une cascade nucléaire, le nombre de photons est $Y = 2X$, d'espérance $2\lambda$ mais de variance $4\lambda$, deux fois plus grande que la moyenne. Plus généralement, si chaque événement apporte une quantité $q$, la quantité totale $Q = qX$ vérifie
$$E(Q) = q\lambda, \qquad V(Q) = q^2\lambda, \qquad \frac{V(Q)}{E(Q)} = q.$$
Le rapport de la variance à la moyenne mesure la taille du «&nbsp;grain&nbsp;» de ce que l'on compte. L'égalité $V = E$ dit seulement que les comptages se font en nombre d'événements, avec un grain égal à $1$.

<details class="encadre">
<summary class="encadre-titre">Peser l'électron en écoutant le bruit du courant</summary>
<p>Un courant électrique est un flux d'électrons qui franchissent un obstacle, par exemple une jonction, de façon indépendante. Le nombre $N$ d'électrons passés pendant une durée donnée suit une loi de Poisson, et la charge transportée $Q = eN$ vérifie $V(Q) = e\,E(Q)$&nbsp;: les fluctuations du courant autour de sa moyenne sont proportionnelles à la charge $e$ de chaque grain. Walter Schottky a prévu ce <b>bruit de grenaille</b> en 1918, en comparant le courant à une pluie de plombs de chasse. Il donne un moyen de mesurer la charge des porteurs sans jamais les compter un par un&nbsp;: il suffit de mesurer le courant moyen et l'amplitude de ses fluctuations.</p>
<p>En 1997, deux équipes, l'une à l'Institut Weizmann en Israël, l'autre au CEA de Saclay, ont appliqué cette idée à des électrons confinés dans un plan, à très basse température et sous champ magnétique intense (l'effet Hall quantique fractionnaire). Le rapport de la variance à la moyenne a donné $\frac{e}{3}$&nbsp;: dans ces conditions, le courant est porté par des quasi-particules qui ont un tiers de la charge de l'électron.</p>
</details>

À l'inverse, des événements qui se repoussent (des arbres plantés en ligne, des voitures qui gardent leurs distances) donnent une variance inférieure à la moyenne, et des événements qui s'attirent (des cas d'une maladie contagieuse, des répliques d'un séisme) une variance supérieure. La figure de la section «&nbsp;Des événements au hasard ne sont pas régulièrement espacés&nbsp;», plus bas, permet de comparer ces trois situations.

### Pourquoi la radioactivité est poissonnienne

Un échantillon contient $N$ noyaux identiques, dont chacun a une probabilité $p = \frac{\Delta t}{\tau}$, très petite, de se désintégrer pendant un intervalle $\Delta t$ très court devant la durée de vie moyenne $\tau$, indépendamment des autres. Le nombre de désintégrations observées pendant $\Delta t$ suit donc la loi binomiale $\mathcal{B}(N, p)$ avec $N$ immense et $p$ minuscule, c'est-à-dire, d'après la loi des événements rares, une loi de Poisson de paramètre $\lambda = Np = \frac{N\Delta t}{\tau}$, le produit du taux moyen de désintégrations par la durée de comptage. Trois conséquences pour qui compte des événements&nbsp;:

- **L'incertitude d'un comptage.** Si l'on a compté $N\_c$ événements, la fluctuation typique est $\sqrt{N\_c}$, soit une incertitude relative de $\frac{1}{\sqrt{N\_c}}$. Pour mesurer un taux à 1&nbsp;% près, il faut compter ${10\\,000}$ événements&nbsp;; pour le mesurer deux fois plus précisément, il faut compter quatre fois plus longtemps.
- **Le bruit de comptage** (ou bruit de grenaille, *shot noise*). Les photons reçus par un capteur, les électrons qui franchissent une jonction arrivent de façon indépendante et suivent la même loi&nbsp;: le rapport signal sur bruit d'une image plafonne à $\sqrt{N\_c}$, quelle que soit la qualité de l'électronique.
- **Une vérification expérimentale.** Rutherford et Geiger ont compté en 1910 les scintillations produites par les particules $\alpha$ d'une source de polonium sur plus de $2600$ intervalles de $7{,}5$ s, avec une moyenne d'environ $3{,}9$ particules par intervalle. La fréquence observée de chaque valeur $k$ suivait la loi de Poisson, ce que le mathématicien Harry Bateman a établi dans un appendice du même article.

### Le processus de Poisson

Des événements se produisent au cours du temps à des instants aléatoires&nbsp;: les clics d'un compteur Geiger, les arrivées de clients à un guichet, les étoiles filantes d'une nuit d'août. Le modèle le plus simple repose sur trois hypothèses.

<div class="bloc bloc-def">
<div class="bloc-titre">Processus de Poisson</div>

Des événements forment un **processus de Poisson** d'intensité $\Gamma > 0$ (un nombre moyen d'événements par unité de temps) si&nbsp;:

1. **stationnarité**&nbsp;: le nombre d'événements dans un intervalle de temps ne dépend que de sa durée, pas de sa position&nbsp;;
2. **indépendance**&nbsp;: les nombres d'événements dans des intervalles disjoints sont indépendants&nbsp;;
3. **événements isolés**&nbsp;: dans un intervalle de durée $\mathrm{d}t$ très courte, la probabilité d'un événement vaut $\Gamma\\,\mathrm{d}t$, et celle d'en avoir deux ou plus est négligeable devant $\mathrm{d}t$.

</div>

Ces hypothèses ne parlent que de très petits intervalles. Elles suffisent pourtant à fixer la loi du nombre $N\_t$ d'événements dans un intervalle de durée quelconque $t$.

<div class="bloc bloc-prop">
<div class="bloc-titre">Nombre d'événements pendant une durée t</div>

Dans un processus de Poisson d'intensité $\Gamma$, le nombre $N\_t$ d'événements pendant une durée $t$ suit la loi $\mathcal{P}(\Gamma t)$&nbsp;:
$$P(N\_t = k) = \mathrm{e}^{-\Gamma t}\frac{(\Gamma t)^k}{k!}.$$

</div>

**Premier argument&nbsp;: découper le temps.** Coupons l'intervalle en $n$ tranches de durée $\frac{t}{n}$. Quand $n$ est grand, chaque tranche contient un événement avec la probabilité $\frac{\Gamma t}{n}$ (hypothèses 1 et 3), et les tranches sont indépendantes (hypothèse 2). Le nombre de tranches occupées suit donc la loi binomiale $\mathcal{B}\big(n, \frac{\Gamma t}{n}\big)$, qui tend vers $\mathcal{P}(\Gamma t)$ d'après la loi des événements rares. Il reste à vérifier que compter les tranches occupées revient à compter les événements, c'est-à-dire qu'aucune tranche n'en contient deux. Une tranche donnée en contient deux ou plus avec une probabilité de l'ordre de $\big(\frac{\Gamma t}{n}\big)^2$, et il y a $n$ tranches&nbsp;: la probabilité qu'une tranche au moins soit «&nbsp;double&nbsp;» est de l'ordre de $n \times \frac{(\Gamma t)^2}{n^2} = \frac{(\Gamma t)^2}{n}$, qui tend vers $0$.

Dans la figure suivante, des événements sont tirés au hasard sur une durée $t$, avec $\Gamma t = 6$ en moyenne. On découpe cette durée en $n$ tranches&nbsp;: les tranches qui contiennent un événement sont en vert, celles qui en contiennent plusieurs en rouge. Quand on affine le découpage, les tranches rouges disparaissent, et le nombre de tranches occupées, qui suit une loi binomiale, devient exactement le nombre d'événements.

<div class="fig">
<p class="fig-ctl"><label for="tr-n">Nombre de tranches $n$&nbsp;: <span id="tr-nv"></span></label><input type="range" id="tr-n" min="3" max="120" step="1" value="8"></p>
<p class="fig-ctl"><button type="button" id="tr-b">Nouveau tirage</button></p>
<svg id="tr-svg" viewBox="0 0 460 120" role="img" aria-label="Une durée découpée en tranches : les tranches contenant un événement sont en vert, celles qui en contiennent plusieurs en rouge."></svg>
<div class="reserve"><p class="fig-val" id="tr-val"></p><p class="fig-val" aria-hidden="true">événements : <b>00</b> &nbsp; tranches occupées : <b>00</b> &nbsp; tranches doubles : <b>0</b></p></div>
</div>
<script>
(function () {
  var sl = document.getElementById('tr-n'), svg = document.getElementById('tr-svg'), out = document.getElementById('tr-val'), pts = [];
  function fr(x, d) { return x.toFixed(d).replace('.', ','); }
  function tirer() {
    pts = []; var t = -Math.log(1 - Math.random()) / 6;
    while (t < 1) { pts.push(t); t += -Math.log(1 - Math.random()) / 6; }
    if (pts.length < 2) { tirer(); return; }
    dessiner();
  }
  function dessiner() {
    var n = parseInt(sl.value, 10), X0 = 20, X1 = 440, w = (X1 - X0) / n, c = [], i, h = '', occ = 0, dbl = 0;
    document.getElementById('tr-nv').textContent = n;
    for (i = 0; i < n; i++) { c.push(0); }
    pts.forEach(function (t) { c[Math.min(n - 1, Math.floor(t * n))]++; });
    for (i = 0; i < n; i++) {
      var col = c[i] === 0 ? '#F8FAFC' : (c[i] === 1 ? '#006C65' : '#970E53'), op = c[i] === 0 ? 1 : 0.35;
      if (c[i] > 0) { occ++; } if (c[i] > 1) { dbl++; }
      h += '<rect x="' + (X0 + i * w).toFixed(2) + '" y="22" width="' + w.toFixed(2) + '" height="46" fill="' + col + '" fill-opacity="' + op + '" stroke="#94A3B8" stroke-width="' + (n > 60 ? 0.4 : 0.8) + '"/>';
    }
    pts.forEach(function (t) { h += '<circle cx="' + (X0 + t * (X1 - X0)).toFixed(1) + '" cy="45" r="4" fill="#334155"/>'; });
    h += '<g font-family="Georgia,serif" font-size="12" fill="#334155"><text x="' + X0 + '" y="86">0</text><text x="' + X1 + '" y="86" text-anchor="end">t</text>';
    var a = 6 / n, q = 1 - Math.pow(Math.exp(-a) * (1 + a), n);
    h += '<text x="230" y="108" text-anchor="middle" font-style="italic" fill="#475569">probabilité qu\'au moins une tranche soit double : ' + fr(100 * q, 1) + ' %</text></g>';
    svg.innerHTML = h;
    out.innerHTML = 'événements : <b>' + pts.length + '</b> &nbsp; <span style="color:#006C65">tranches occupées : <b>' + occ + '</b></span> &nbsp; <span style="color:#970E53">tranches doubles : <b>' + dbl + '</b></span>';
  }
  sl.addEventListener('input', dessiner);
  document.getElementById('tr-b').addEventListener('click', tirer);
  tirer();
})();
</script>

**Second argument&nbsp;: suivre les probabilités au cours du temps.** Notons $P\_k(t) = P(N\_t = k)$ et regardons ce qui se passe entre les instants $t$ et $t + \mathrm{d}t$. Pour qu'il n'y ait encore aucun événement à l'instant $t + \mathrm{d}t$, il faut qu'il n'y en ait eu aucun avant $t$, puis aucun pendant $\mathrm{d}t$, ce qui arrive avec la probabilité $1 - \Gamma\\,\mathrm{d}t$, indépendamment du passé&nbsp;:
$$P\_0(t + \mathrm{d}t) = P\_0(t)\\,(1 - \Gamma\\,\mathrm{d}t), \qquad \text{soit} \qquad \frac{\mathrm{d}P\_0}{\mathrm{d}t} = -\Gamma P\_0.$$
C'est l'équation de la décroissance radioactive. Avec $P\_0(0) = 1$, elle donne $P\_0(t) = \mathrm{e}^{-\Gamma t}$. Pour avoir $k \ge 1$ événements à l'instant $t + \mathrm{d}t$, il faut en avoir eu $k$ et n'en voir aucun arriver, ou en avoir eu $k - 1$ et en voir arriver un&nbsp;:
$$P\_k(t + \mathrm{d}t) = P\_k(t)\\,(1 - \Gamma\\,\mathrm{d}t) + P\_{k-1}(t)\\,\Gamma\\,\mathrm{d}t, \qquad \text{soit} \qquad \frac{\mathrm{d}P\_k}{\mathrm{d}t} = \Gamma P\_{k-1} - \Gamma P\_k.$$
La probabilité s'écoule de case en case comme un liquide d'un réservoir dans le suivant&nbsp;: la case $k$ se remplit à partir de la case $k - 1$ et se vide dans la case $k + 1$, au même taux $\Gamma$. On résout ces équations l'une après l'autre&nbsp;: $P\_1(t) = \Gamma t\\,\mathrm{e}^{-\Gamma t}$, puis $P\_2(t) = \frac{(\Gamma t)^2}{2}\mathrm{e}^{-\Gamma t}$, et l'on vérifie en dérivant que $P\_k(t) = \mathrm{e}^{-\Gamma t}\frac{(\Gamma t)^k}{k!}$ convient pour tout $k$. Ce sont exactement les équations d'une chaîne de filiations radioactives dont tous les maillons auraient la même constante radioactive, celles qu'Harry Bateman a résolues en 1910.

<div class="fig">
<p class="fig-ctl"><label for="fl-t">Durée écoulée, en nombre moyen d'événements $\Gamma t$&nbsp;: <span id="fl-tv"></span></label><input type="range" id="fl-t" min="0" max="10" step="0.05" value="0"></p>
<p class="fig-ctl"><button type="button" id="fl-go">▶ Laisser s'écouler le temps</button></p>
<svg id="fl-svg" viewBox="0 0 460 215" role="img" aria-label="Des réservoirs numérotés de 0 à 14 : la probabilité, d'abord toute dans le réservoir 0, s'écoule de réservoir en réservoir au taux Gamma ; la hauteur de liquide dans le réservoir k est la probabilité d'avoir observé k événements."></svg>
<p class="fig-val" id="fl-val"></p>
</div>
<script>
(function () {
  var sl = document.getElementById('fl-t'), svg = document.getElementById('fl-svg'), out = document.getElementById('fl-val'), bGo = document.getElementById('fl-go'), timer = null;
  function fr(x, d) { return x.toFixed(d).replace('.', ','); }
  function dessiner() {
    var g = parseFloat(sl.value), k, h = '', K = 15, w = 26, gap = 3, X0 = 13, Yb = 185, Hh = 150, f = 1;
    document.getElementById('fl-tv').textContent = fr(g, 2);
    for (k = 0; k < K; k++) {
      if (k > 0) { f *= g / k; }
      var P = Math.exp(-g) * f, x = X0 + k * (w + gap), hh = Hh * P;
      h += '<rect x="' + x + '" y="' + (Yb - Hh) + '" width="' + w + '" height="' + Hh + '" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1"/>';
      h += '<rect x="' + (x + 1) + '" y="' + (Yb - hh).toFixed(1) + '" width="' + (w - 2) + '" height="' + hh.toFixed(1) + '" fill="#004D80" fill-opacity="0.6"/>';
      h += '<text x="' + (x + w / 2) + '" y="' + (Yb + 15) + '" font-size="12" text-anchor="middle" fill="#334155" font-family="Georgia,serif">' + k + '</text>';
      if (P >= 0.005) { h += '<text x="' + (x + w / 2) + '" y="' + (Yb - hh - 4).toFixed(1) + '" font-size="9" text-anchor="middle" fill="#004D80" font-family="Georgia,serif">' + fr(P, 2) + '</text>'; }
      if (k < K - 1) { h += '<path d="M' + (x + w - 4) + ',' + (Yb - Hh - 4) + ' q ' + (gap / 2 + 4) + ',-10 ' + (gap + 8) + ',0" fill="none" stroke="#C2770B" stroke-width="1.4"/><path d="M' + (x + w + gap + 4) + ',' + (Yb - Hh - 4) + ' l -4,-1.5 l 1.5,4 z" fill="#C2770B"/>'; }
    }
    h += '<text x="' + (X0 + 7.5 * (w + gap)) + '" y="' + (Yb + 29) + '" font-size="12" text-anchor="middle" fill="#334155" font-family="Georgia,serif" font-style="italic">nombre k d\'événements observés ; chaque réservoir se vide dans le suivant au taux Γ</text>';
    svg.innerHTML = h;
    out.innerHTML = 'P(N<sub>t</sub> = 0) = e<sup>−Γt</sup> = ' + fr(Math.exp(-g), 3) + ' &nbsp; moyenne = variance = Γt = ' + fr(g, 2) + ' &nbsp; écart-type = ' + fr(Math.sqrt(g), 2);
  }
  function stop() { clearInterval(timer); timer = null; bGo.textContent = '▶ Laisser s\'écouler le temps'; }
  bGo.addEventListener('click', function () {
    if (timer) { stop(); return; }
    if (parseFloat(sl.value) >= 10) { sl.value = 0; }
    bGo.textContent = '❚❚ Pause';
    timer = setInterval(function () { var g = Math.min(10, parseFloat(sl.value) + 0.05); sl.value = g; dessiner(); if (g >= 10) { stop(); } }, 40);
  });
  sl.addEventListener('input', function () { if (timer) { stop(); } dessiner(); });
  dessiner();
})();
</script>

Le liquide quitte le réservoir $0$ en premier, puis le «&nbsp;front&nbsp;» avance d'un réservoir par unité de $\Gamma t$, en s'étalant&nbsp;: sa position est la moyenne $\Gamma t$, sa largeur l'écart-type $\sqrt{\Gamma t}$.

### Temps d'attente et loi exponentielle

Attendons le premier événement à partir d'un instant quelconque. Le temps d'attente $T$ dépasse $t$ si et seulement si aucun événement ne s'est produit pendant la durée $t$&nbsp;:
$$P(T > t) = P(N\_t = 0) = \mathrm{e}^{-\Gamma t}.$$
On vient de décrire une nouvelle loi, à densité.

<div class="bloc bloc-def">
<div class="bloc-titre">Loi exponentielle</div>

Soit $\Gamma > 0$. Une variable aléatoire $T$ suit la **loi exponentielle** de paramètre $\Gamma$ si elle a pour densité $f(t) = \Gamma\mathrm{e}^{-\Gamma t}$ pour $t \ge 0$, c'est-à-dire si $P(T > t) = \mathrm{e}^{-\Gamma t}$. Son espérance est $E(T) = \frac{1}{\Gamma}$ et son écart-type aussi.

</div>

Comme le processus est stationnaire et n'a pas de mémoire, tout recommence après chaque événement&nbsp;: les durées qui séparent deux événements successifs sont des variables exponentielles indépendantes de même paramètre $\Gamma$. Le temps $T\_k$ d'attente du $k$-ième événement est la somme de $k$ telles durées, et il est inférieur à $t$ si et seulement si au moins $k$ événements se sont produits pendant $t$&nbsp;: $P(T\_k \le t) = P(N\_t \ge k)$. Cette loi est la loi gamma (ou d'Erlang) du bestiaire de fin de page. Inversement, des événements séparés par des durées exponentielles indépendantes forment un processus de Poisson&nbsp;: les deux descriptions, par les comptages ou par les attentes, sont équivalentes.

Une dernière propriété relie le processus de Poisson au «&nbsp;hasard pur&nbsp;»&nbsp;: sachant qu'il y a eu $n$ événements pendant la durée $t$, leurs instants sont $n$ points tirés indépendamment et uniformément sur cette durée. Des points jetés au hasard, sur une durée ou sur une surface, forment donc un processus de Poisson, et leurs comptages suivent des lois de Poisson.

<div class="bloc bloc-prop">
<div class="bloc-titre">Absence de mémoire</div>

Si $T$ suit une loi exponentielle, alors pour tous $s, t \ge 0$,
$$P(T > s + t \mid T > s) = P(T > t).$$

</div>

En effet, $P(T > s + t \mid T > s) = \frac{P(T > s + t)}{P(T > s)} = \frac{\mathrm{e}^{-\Gamma(s+t)}}{\mathrm{e}^{-\Gamma s}} = \mathrm{e}^{-\Gamma t}$. Graphiquement, la portion de la courbe $t \mapsto \mathrm{e}^{-\Gamma t}$ située après l'instant $s$, agrandie verticalement pour repartir de $1$, est exactement la courbe de départ&nbsp;: une exponentielle se ressemble à toutes les échelles de temps.

<div class="fig">
<svg viewBox="0 0 460 215" role="img" aria-label="La courbe de survie exponentielle et, à partir d'un instant s, la courbe de survie conditionnelle, qui est la même courbe décalée de s.">
<defs><marker id="am-fl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#C2770B"/></marker></defs>
<line x1="40" y1="180" x2="445" y2="180" stroke="#64748B" stroke-width="1.2"/>
<line x1="40" y1="180" x2="40" y2="12" stroke="#64748B" stroke-width="1.2"/>
<path id="am-1" d="" fill="none" stroke="#004D80" stroke-width="2.4"/>
<path id="am-2" d="" fill="none" stroke="#970E53" stroke-width="2.4" stroke-dasharray="7 4"/>
<line x1="160" y1="180" x2="160" y2="20" stroke="#94A3B8" stroke-width="1" stroke-dasharray="3 3"/>
<line x1="166" y1="128" x2="166" y2="26" stroke="#C2770B" stroke-width="1.6" marker-end="url(#am-fl)"/>
<g font-family="Georgia,serif" font-size="12" fill="#334155">
<text x="34" y="24" text-anchor="end">1</text><text x="34" y="184" text-anchor="end">0</text>
<text x="160" y="196" text-anchor="middle">s</text><text x="445" y="196" text-anchor="end" font-style="italic">t</text>
<text x="95" y="60" fill="#004D80">P(T > t)</text>
<text x="250" y="60" fill="#970E53">P(T > t | T > s) :</text>
<text x="250" y="76" fill="#970E53">la même courbe,</text>
<text x="250" y="92" fill="#970E53">décalée de s</text>
<text x="154" y="140" fill="#C2770B" font-size="11.5" text-anchor="end">division</text><text x="154" y="154" fill="#C2770B" font-size="11.5" text-anchor="end">par P(T > s)</text>
</g>
</svg>
</div>
<script>
(function () {
  var d1 = '', d2 = '', t;
  for (t = 0; t <= 3.38; t += 0.02) { d1 += (d1 ? 'L' : 'M') + (40 + 120 * t).toFixed(1) + ',' + (180 - 160 * Math.exp(-t)).toFixed(1); }
  for (t = 1; t <= 3.38; t += 0.02) { d2 += (d2 ? 'L' : 'M') + (40 + 120 * t).toFixed(1) + ',' + (180 - 160 * Math.exp(-(t - 1))).toFixed(1); }
  document.getElementById('am-1').setAttribute('d', d1);
  document.getElementById('am-2').setAttribute('d', d2);
})();
</script>

Le temps déjà attendu ne renseigne pas sur le temps qui reste&nbsp;: un noyau radioactif ne vieillit pas. Un noyau qui a survécu un milliard d'années a la même probabilité de se désintégrer dans la seconde qui vient qu'un noyau tout juste formé. La loi exponentielle est d'ailleurs la seule loi à densité qui ait cette propriété&nbsp;: la fonction $G(t) = P(T > t)$ doit vérifier $G(s + t) = G(s)G(t)$, c'est-à-dire transformer les sommes en produits, ce que seules font les exponentielles. La durée de vie moyenne est $\tau = \frac{1}{\Gamma}$, et la **demi-vie** $t\_{1/2}$, définie par $\mathrm{e}^{-\Gamma t\_{1/2}} = \frac{1}{2}$, vaut $t\_{1/2} = \frac{\ln 2}{\Gamma} = \tau \ln 2 \approx 0{,}69\tau$.

Cette absence de mémoire a une conséquence étonnante pour qui attend un autobus, étudiée dans la section [Le paradoxe de l'autobus](#autobus).

### Quelques propriétés utiles

<div class="bloc bloc-prop">
<div class="bloc-titre">Somme de lois de Poisson</div>

Si $X$ et $Y$ sont indépendantes, de lois $\mathcal{P}(\lambda\_1)$ et $\mathcal{P}(\lambda\_2)$, alors $X + Y$ suit $\mathcal{P}(\lambda\_1 + \lambda\_2)$.

</div>

Avec les processus de Poisson, c'est évident&nbsp;: superposer deux pluies indépendantes d'événements, d'intensités $\Gamma\_1$ et $\Gamma\_2$, donne une pluie d'intensité $\Gamma\_1 + \Gamma\_2$, qui vérifie encore les trois hypothèses. Pour deux sources radioactives indépendantes, par exemple, le comptage total est encore poissonnien, de moyenne la somme des moyennes. Inversement, si chaque événement n'est détecté qu'avec une probabilité $\varepsilon$ (le rendement d'un détecteur), le nombre d'événements détectés suit $\mathcal{P}(\varepsilon\lambda)$&nbsp;: un tri au hasard d'un comptage de Poisson reste poissonnien.

<details class="encadre">
<summary class="encadre-titre">La preuve de l'additivité</summary>
<p>Pour tout entier $n \ge 0$, l'événement $X + Y = n$ se décompose selon la valeur $k$ de $X$&nbsp;:</p>
$$P(X + Y = n) = \sum_{k=0}^{n} P(X = k)\,P(Y = n - k) = \sum_{k=0}^{n} \mathrm{e}^{-\lambda_1}\frac{\lambda_1^k}{k!}\,\mathrm{e}^{-\lambda_2}\frac{\lambda_2^{n-k}}{(n-k)!}.$$
<p>En mettant $\frac{\mathrm{e}^{-(\lambda_1 + \lambda_2)}}{n!}$ en facteur, on fait apparaître les coefficients binomiaux $\frac{n!}{k!(n-k)!} = \binom{n}{k}$&nbsp;:</p>
$$P(X + Y = n) = \frac{\mathrm{e}^{-(\lambda_1 + \lambda_2)}}{n!}\sum_{k=0}^{n}\binom{n}{k}\lambda_1^k\lambda_2^{n-k} = \mathrm{e}^{-(\lambda_1 + \lambda_2)}\frac{(\lambda_1 + \lambda_2)^n}{n!},$$
<p>par la formule du binôme.</p>
</details>

Quand $\lambda$ est grand, la loi de Poisson ressemble à une loi normale d'espérance $\lambda$ et de variance $\lambda$. Cela se voit en déplaçant le curseur $\lambda$ de la figure de la binomiale et de la loi de Poisson, et cela découle du théorème central limite&nbsp;: une variable de loi $\mathcal{P}(\lambda)$ est la somme de $\lambda$ variables indépendantes de loi $\mathcal{P}(1)$ (si $\lambda$ est entier).

### Des événements au hasard ne sont pas régulièrement espacés

Des événements indépendants ne se répartissent pas uniformément&nbsp;: le hasard fabrique des paquets et des vides. Dans la figure suivante, on lance $N$ points au hasard sur un carré découpé en $100$ cases, et l'on compte les points par case. Le nombre de points par case suit une loi de Poisson de paramètre $\lambda = \frac{N}{100}$&nbsp;: les barres montrent la répartition observée des cases, les points orange la répartition attendue pour une loi de Poisson. On peut comparer ce hasard pur à une répartition plus régulière (un verger, où chaque case reçoit sa part) et à une répartition en grappes (des plantes qui se ressèment autour d'un pied mère).

<div class="fig">
<p class="fig-ctl"><label for="pp-m">Répartition&nbsp;: <select id="pp-m"><option value="h" selected>au hasard</option><option value="r">régulière</option><option value="g">en grappes</option></select></label></p>
<p class="fig-ctl"><label for="pp-n">Nombre de points $N$&nbsp;: <span id="pp-nv"></span></label><input type="range" id="pp-n" min="20" max="400" step="10" value="100"></p>
<p class="fig-ctl"><button type="button" id="pp-b">Nouveau tirage</button></p>
<svg id="pp-svg" viewBox="0 0 460 246" role="img" aria-label="Points répartis sur un carré de cent cases, et histogramme du nombre de points par case comparé à la loi de Poisson"></svg>
<div class="reserve"><p class="fig-val" id="pp-val"></p><p class="fig-val" aria-hidden="true">λ = 0,00 points par case en moyenne &nbsp; cases vides : 00 (attendu pour Poisson : 00,0) &nbsp; case la plus peuplée : 00 points<br>variance du nombre de points par case : 00,00 &nbsp; rapport variance / moyenne : <b>00,00</b> (1 pour une loi de Poisson)</p></div>
</div>
<script>
(function () {
  var sl = document.getElementById('pp-n'), sm = document.getElementById('pp-m'), svg = document.getElementById('pp-svg'), out = document.getElementById('pp-val'), nv = document.getElementById('pp-nv');
  var pts = [], G = 10;
  function fr(x, d) { return x.toFixed(d).replace('.', ','); }
  function gauss() { return Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random()); }
  function tirer() {
    var N = parseInt(sl.value, 10), m = sm.value, i, j; pts = [];
    if (m === 'h') { for (i = 0; i < N; i++) { pts.push([Math.random(), Math.random()]); } }
    else if (m === 'r') {
      var q = Math.floor(N / 100), r = N - 100 * q, cases = [];
      for (i = 0; i < 100; i++) { cases.push(i); }
      for (i = 99; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); var t = cases[i]; cases[i] = cases[j]; cases[j] = t; }
      for (i = 0; i < 100; i++) {
        var nb = q + (i < r ? 1 : 0), c = cases[i];
        for (j = 0; j < nb; j++) { pts.push([((c % G) + 0.1 + 0.8 * Math.random()) / G, (Math.floor(c / G) + 0.1 + 0.8 * Math.random()) / G]); }
      }
    } else {
      var P = [], nP = Math.max(1, Math.round(N / 6));
      for (i = 0; i < nP; i++) { P.push([Math.random(), Math.random()]); }
      for (i = 0; i < N; i++) {
        var p = P[Math.floor(Math.random() * nP)], x = p[0] + 0.03 * gauss(), y = p[1] + 0.03 * gauss();
        pts.push([x - Math.floor(x), y - Math.floor(y)]);
      }
    }
    dessiner();
  }
  function fact(k) { var f = 1; for (var i = 2; i <= k; i++) { f *= i; } return f; }
  function dessiner() {
    var N = pts.length, lam = N / (G * G), cnt = [], i, k;
    nv.textContent = N;
    for (i = 0; i < G * G; i++) { cnt.push(0); }
    pts.forEach(function (p) { cnt[Math.min(G - 1, Math.floor(p[1] * G)) * G + Math.min(G - 1, Math.floor(p[0] * G))]++; });
    var cs = 20, ox = 10, oy = 12, mxc = Math.max.apply(null, cnt), h = '';
    for (i = 0; i < G * G; i++) {
      var cx = ox + (i % G) * cs, cy = oy + Math.floor(i / G) * cs;
      h += '<rect x="' + cx + '" y="' + cy + '" width="' + cs + '" height="' + cs + '" fill="' + (cnt[i] === 0 ? '#FDF6EC' : '#006C65') + '" fill-opacity="' + (cnt[i] === 0 ? 1 : Math.min(0.55, 0.08 + 0.1 * cnt[i])) + '" stroke="#CBD5E1" stroke-width="0.8"/>';
    }
    pts.forEach(function (p) { h += '<circle cx="' + (ox + p[0] * G * cs).toFixed(1) + '" cy="' + (oy + p[1] * G * cs).toFixed(1) + '" r="1.9" fill="#334155"/>'; });
    var K = Math.max(mxc, Math.ceil(lam + 3 * Math.sqrt(lam))) + 1, hist = [], ex = [], my = 0;
    for (k = 0; k <= K; k++) { hist.push(0); ex.push(G * G * Math.exp(-lam) * Math.pow(lam, k) / fact(k)); }
    cnt.forEach(function (c) { hist[c]++; });
    for (k = 0; k <= K; k++) { my = Math.max(my, hist[k], ex[k]); }
    var X0 = 250, X1 = 450, Y0 = 205, Y1 = 20, bw = (X1 - X0) / (K + 1);
    function ys(v) { return Y0 - (Y0 - Y1) * v / (my * 1.1); }
    h += '<line x1="' + X0 + '" y1="' + Y0 + '" x2="' + X1 + '" y2="' + Y0 + '" stroke="#64748B" stroke-width="1.2"/>';
    for (k = 0; k <= K; k++) {
      h += '<rect x="' + (X0 + k * bw + 0.5).toFixed(1) + '" y="' + ys(hist[k]).toFixed(1) + '" width="' + Math.max(0.6, bw - 1).toFixed(1) + '" height="' + (Y0 - ys(hist[k])).toFixed(1) + '" fill="#004D80" fill-opacity="0.6"/>';
      h += '<circle cx="' + (X0 + (k + 0.5) * bw).toFixed(1) + '" cy="' + ys(ex[k]).toFixed(1) + '" r="3.4" fill="#C2770B" stroke="#fff" stroke-width="0.8"/>';
      if (K <= 14 || k % 2 === 0) { h += '<text x="' + (X0 + (k + 0.5) * bw).toFixed(1) + '" y="' + (Y0 + 15) + '" font-size="11" text-anchor="middle" fill="#334155" font-family="Georgia,serif">' + k + '</text>'; }
    }
    h += '<text x="' + X1 + '" y="' + (Y0 + 30) + '" font-size="11" text-anchor="end" fill="#334155" font-family="Georgia,serif" font-style="italic">points par case</text>';
    h += '<text x="' + X0 + '" y="' + (Y1 - 6) + '" font-size="11" fill="#334155" font-family="Georgia,serif" font-style="italic">nombre de cases</text>';
    svg.innerHTML = h;
    var v = 0; cnt.forEach(function (c) { v += (c - lam) * (c - lam); }); v /= G * G;
    out.innerHTML = 'λ = ' + fr(lam, 2) + ' points par case en moyenne &nbsp; cases vides : ' + hist[0] + ' (attendu pour Poisson : ' + fr(ex[0], 1) + ') &nbsp; case la plus peuplée : ' + mxc + ' points<br>variance du nombre de points par case : ' + fr(v, 2) + ' &nbsp; rapport variance / moyenne : <b>' + fr(v / lam, 2) + '</b> (1 pour une loi de Poisson)';
  }
  sl.addEventListener('input', tirer); sm.addEventListener('change', tirer);
  document.getElementById('pp-b').addEventListener('click', tirer);
  tirer();
})();
</script>

Au hasard, le rapport de la variance à la moyenne reste proche de $1$, et l'on voit à la fois des cases vides et des cases surpeuplées, plus qu'on ne l'imagine. La répartition régulière donne un rapport proche de $0$, et la répartition en grappes un rapport bien supérieur à $1$, avec beaucoup de cases vides et quelques cases très peuplées. Ce rapport, l'**indice de dispersion**, est le premier test de l'écologue qui se demande si des plantes, des nids ou des terriers se repoussent, s'ignorent ou s'attirent.

### Deux exemples historiques

<details class="encadre">
<summary class="encadre-titre">Les coups de pied de cheval de l'armée prussienne</summary>
<p>Ladislaus von Bortkiewicz, dans <i>Das Gesetz der kleinen Zahlen</i> (1898), a étudié le nombre de soldats tués par un coup de sabot de cheval dans $14$ corps de cavalerie prussiens pendant $20$ ans, soit $280$ observations «&nbsp;corps-année&nbsp;». Il y a eu $196$ morts au total, soit $\lambda = 0{,}70$ par corps et par an. La loi de Poisson de paramètre $0{,}70$ décrit remarquablement les données&nbsp;:</p>
<table class="tbl" style="max-width:100%;">
<tr><th>morts par corps et par an</th><th>observé</th><th>attendu, $\mathcal{P}(0{,}70)$</th></tr>
<tr><th>0</th><td>144</td><td>139,0</td></tr>
<tr><th>1</th><td>91</td><td>97,3</td></tr>
<tr><th>2</th><td>32</td><td>34,1</td></tr>
<tr><th>3</th><td>11</td><td>7,9</td></tr>
<tr><th>4</th><td>2</td><td>1,4</td></tr>
</table>
</details>

<details class="encadre">
<summary class="encadre-titre">Les bombes volantes sur Londres</summary>
<p>En 1946, l'actuaire R. D. Clarke a découpé le sud de Londres en $576$ carrés de $0{,}25$ km$^2$ et compté les impacts de bombes volantes de 1944&nbsp;: $537$ impacts, soit $\lambda \approx 0{,}93$ par carré. On pouvait craindre que les impacts soient dirigés vers certains quartiers, ou au contraire dispersés avec régularité. Les données suivent la loi de Poisson&nbsp;:</p>
<table class="tbl" style="max-width:100%;">
<tr><th>impacts par carré</th><th>carrés observés</th><th>attendu, $\mathcal{P}(0{,}93)$</th></tr>
<tr><th>0</th><td>229</td><td>226,7</td></tr>
<tr><th>1</th><td>211</td><td>211,4</td></tr>
<tr><th>2</th><td>93</td><td>98,5</td></tr>
<tr><th>3</th><td>35</td><td>30,6</td></tr>
<tr><th>4</th><td>7</td><td>7,1</td></tr>
<tr><th>5 et plus</th><td>1</td><td>1,6</td></tr>
</table>
<p>Les impacts se répartissent donc au hasard, et les «&nbsp;grappes&nbsp;» de plusieurs impacts dans un même carré, qui semblent signaler une cible, sont aussi celles que prévoit le hasard (comme les cases peuplées de la figure ci-dessus).</p>
</details>

### Où rencontre-t-on la loi de Poisson&nbsp;?

<details class="encadre">
<summary class="encadre-titre">Un inventaire d'applications</summary>
<ul>
<li><b>Téléphonie et files d'attente.</b> Agner Krarup Erlang a modélisé en 1909 les appels reçus par un central téléphonique de Copenhague par un processus de Poisson, ce qui a fondé la théorie des files d'attente (voir la section <a href="#files-attente">Files d'attente</a>). On l'utilise encore pour dimensionner des centres d'appels, des caisses, des serveurs.</li>
<li><b>Comptage de cellules.</b> Dans un hémocytomètre (une lame quadrillée), le nombre de cellules par carré suit une loi de Poisson. William Gosset, dit «&nbsp;Student&nbsp;», l'a vérifié en 1907 avec des cellules de levure, ce qui permet d'estimer l'erreur d'un comptage.</li>
<li><b>Astronomie et imagerie.</b> Le nombre de photons reçus par un pixel pendant la pose suit une loi de Poisson, ce qui impose le bruit de grenaille ($\sqrt{N_c}$), limite fondamentale du rapport signal sur bruit.</li>
<li><b>Assurance.</b> Le nombre de sinistres d'un portefeuille par an est modélisé par une loi de Poisson, ce qui donne les premiers modèles de la ruine d'une compagnie d'assurance.</li>
<li><b>Informatique et réseaux.</b> Les arrivées de requêtes sur un serveur ou de paquets sur un lien, quand elles viennent de nombreux utilisateurs indépendants.</li>
<li><b>Sport.</b> Le nombre de buts marqués par une équipe dans un match de football est souvent modélisé par une loi de Poisson, dont le paramètre dépend de la force des équipes.</li>
<li><b>Physique des particules.</b> Les muons cosmiques qui traversent un détecteur, les événements rares recherchés dans un collisionneur.</li>
</ul>
<p>Une condition limite l'usage de la loi de Poisson&nbsp;: les événements doivent être indépendants et de taux constant. Quand ils arrivent par salves (épidémies, séismes qui provoquent des répliques, pannes en cascade), la variance dépasse la moyenne, et on utilise des lois plus dispersées, comme la loi binomiale négative.</p>
</details>

<details class="exercice">
<summary class="exercice-titre">Quatre exercices sur la loi de Poisson</summary>
<p><b>1.</b> Un compteur enregistre en moyenne $3$ particules par seconde. Quelle est la probabilité de n'en enregistrer aucune pendant une seconde&nbsp;? D'en enregistrer au moins deux&nbsp;?</p>
<details class="solution">
<summary>Solution</summary>
<p>Le nombre de particules suit $\mathcal{P}(3)$. $P(X = 0) = \mathrm{e}^{-3} \approx 0{,}050$. $P(X \ge 2) = 1 - P(X = 0) - P(X = 1) = 1 - \mathrm{e}^{-3}(1 + 3) \approx 0{,}80$.</p>
</details>
<p><b>2.</b> Combien de temps faut-il compter pour mesurer ce taux avec une incertitude relative de $1\ \%$&nbsp;?</p>
<details class="solution">
<summary>Solution</summary>
<p>Il faut $N_c$ comptages tels que $\frac{1}{\sqrt{N_c}} = 0{,}01$, soit $N_c = 10\,000$, ce qui, à $3$ comptages par seconde, représente environ $3300$ secondes, soit près d'une heure.</p>
</details>
<p><b>3.</b> Un livre de $400$ pages contient $200$ coquilles réparties au hasard. Quelle est la proportion de pages sans coquille&nbsp;? Et de pages qui en contiennent au moins deux&nbsp;?</p>
<details class="solution">
<summary>Solution</summary>
<p>Il y a en moyenne $\lambda = 0{,}5$ coquille par page. $P(X = 0) = \mathrm{e}^{-0{,}5} \approx 0{,}61$, soit environ $243$ pages sans coquille. $P(X \ge 2) = 1 - \mathrm{e}^{-0{,}5}(1 + 0{,}5) \approx 0{,}09$, soit environ $36$ pages qui en contiennent au moins deux.</p>
</details>
<p><b>4.</b> Le compteur de l'exercice 1 n'a rien enregistré depuis $2$ secondes. Quelle est la probabilité qu'il n'enregistre rien pendant la seconde qui vient&nbsp;? Combien de temps faut-il attendre en moyenne la prochaine particule&nbsp;?</p>
<details class="solution">
<summary>Solution</summary>
<p>Par absence de mémoire, les $2$ secondes de silence ne changent rien&nbsp;: la probabilité de ne rien enregistrer pendant la seconde suivante est toujours $\mathrm{e}^{-3} \approx 0{,}050$, et l'attente moyenne de la prochaine particule est $\frac{1}{3}$ de seconde, comme à n'importe quel instant. Le compteur n'«&nbsp;accumule&nbsp;» pas de retard à rattraper.</p>
</details>
</details>

## Le paradoxe de l'autobus {#autobus}

Des autobus passent à un arrêt en moyenne toutes les $10$ minutes. Vous arrivez à l'arrêt à un instant quelconque, sans consulter d'horaire. Combien de temps attendez-vous en moyenne&nbsp;?

### Deux raisonnements incompatibles

**Premier raisonnement.** Vous tombez quelque part dans un intervalle entre deux autobus, en moyenne au milieu. Un intervalle dure en moyenne $10$ minutes&nbsp;: vous attendez en moyenne $5$ minutes.

**Second raisonnement.** Supposons que les autobus passent selon un processus de Poisson, sans se soucier les uns des autres. Par absence de mémoire, le temps d'attente à partir de n'importe quel instant suit la loi exponentielle de moyenne $10$ minutes&nbsp;: vous attendez en moyenne $10$ minutes. Le processus regardé à l'envers est encore un processus de Poisson, donc le temps écoulé depuis le passage du dernier autobus est lui aussi exponentiel de moyenne $10$ minutes. L'intervalle dans lequel vous êtes tombé dure en moyenne $10 + 10 = 20$ minutes, deux fois plus qu'un intervalle moyen&nbsp;!

Le second raisonnement est juste, et l'erreur du premier se cache dans le mot «&nbsp;moyen&nbsp;». Un instant d'arrivée pris au hasard ne tombe pas dans un intervalle pris au hasard&nbsp;: un intervalle deux fois plus long a deux fois plus de chances de vous contenir. Vous tombez de préférence dans les longs intervalles, et vous y attendez longtemps. Pour des autobus parfaitement réguliers, en revanche, tous les intervalles durent $10$ minutes et le premier raisonnement est correct.

### Les triangles d'attente

Traçons, en fonction de l'instant d'arrivée $t$, le temps $w(t)$ qu'il faudrait attendre le prochain autobus. Juste après un passage, l'attente est égale à la durée $L$ de l'intervalle qui commence&nbsp;; elle diminue ensuite à vitesse $1$ jusqu'à s'annuler au passage suivant. Le graphe est une dent de scie, et chaque intervalle de durée $L$ porte un triangle de base $L$ et de hauteur $L$, d'aire $\frac{L^2}{2}$.

<div class="fig">
<svg viewBox="0 0 460 245" role="img" aria-label="Le temps d'attente en fonction de l'instant d'arrivée forme une dent de scie : chaque intervalle entre deux autobus porte un triangle dont la base et la hauteur sont égales à sa durée ; les longs intervalles portent des triangles beaucoup plus grands.">
<g id="ts-g"></g>
<g font-family="Georgia,serif" font-size="12.5" fill="#334155">
<text x="440" y="20" text-anchor="end" font-style="italic">temps d'attente w(t)</text>
<text x="440" y="241" text-anchor="end" font-style="italic">instant d'arrivée t</text>
</g>
</svg>
</div>
<script>
(function () {
  var L = [4, 14, 6, 22, 9, 5], s = 7, X0 = 20, Yb = 185, h = '', t = 0, i;
  var cols = ['#EEF4FA', '#FBF1F5'];
  for (i = 0; i < L.length; i++) {
    var a = X0 + s * t, b = X0 + s * (t + L[i]);
    h += '<polygon points="' + a + ',' + Yb + ' ' + a + ',' + (Yb - s * L[i]) + ' ' + b + ',' + Yb + '" fill="' + cols[i % 2] + '" stroke="#004D80" stroke-width="1.6"/>';
    h += '<text x="' + ((a + b) / 2) + '" y="' + (Yb + 16) + '" font-size="12" text-anchor="middle" fill="#334155" font-family="Georgia,serif">' + L[i] + ' min</text>';
    if (L[i] >= 9) { h += '<text x="' + (a + s * L[i] / 3).toFixed(1) + '" y="' + (Yb - s * L[i] / 3 + 4).toFixed(1) + '" font-size="11.5" text-anchor="middle" fill="#970E53" font-family="Georgia,serif">' + String(L[i] * L[i] / 2).replace('.', ',') + '</text>'; }
    t += L[i];
  }
  for (i = 0, t = 0; i <= L.length; i++) {
    var x = X0 + s * t;
    h += '<rect x="' + (x - 6) + '" y="' + (Yb + 22) + '" width="12" height="8" rx="2" fill="#C2770B"/><circle cx="' + (x - 3) + '" cy="' + (Yb + 31) + '" r="1.6" fill="#334155"/><circle cx="' + (x + 3) + '" cy="' + (Yb + 31) + '" r="1.6" fill="#334155"/>';
    if (i < L.length) { t += L[i]; }
  }
  h += '<line x1="' + X0 + '" y1="' + Yb + '" x2="' + (X0 + s * 60) + '" y2="' + Yb + '" stroke="#334155" stroke-width="1.4"/>';
  h += '<text x="' + (X0 + s * 24 + 52) + '" y="' + (Yb - s * 22 + 30) + '" font-size="12" fill="#970E53" font-family="Georgia,serif" font-style="italic">aire L²/2</text>';
  document.getElementById('ts-g').innerHTML = h;
})();
</script>

L'attente moyenne, pour un voyageur qui arrive à un instant uniforme sur une longue période, est la valeur moyenne de la fonction $w$&nbsp;: l'aire sous la dent de scie divisée par la durée totale. Sur la figure, six intervalles durent en tout $60$ minutes, en moyenne $10$ minutes chacun, mais l'aire totale vaut $\frac{4^2 + 14^2 + 6^2 + 22^2 + 9^2 + 5^2}{2} = 419$&nbsp;: l'attente moyenne est de $\frac{419}{60} \approx 7$ minutes, et non $5$. L'intervalle de $22$ minutes, à lui seul, porte plus de la moitié de l'aire. Les longs intervalles comptent deux fois&nbsp;: parce qu'on y tombe plus souvent, et parce qu'on y attend plus longtemps. D'où le carré.

<div class="bloc bloc-prop">
<div class="bloc-titre">Temps d'attente moyen à un arrêt</div>

Si les durées $L$ entre autobus successifs sont indépendantes et de même loi, un voyageur qui arrive à un instant quelconque attend en moyenne
$$E(W) = \frac{E(L^2)}{2E(L)} = \frac{E(L)}{2}\left(1 + \frac{V(L)}{E(L)^2}\right),$$
et l'intervalle dans lequel il tombe dure en moyenne $\frac{E(L^2)}{E(L)}$.

</div>

Sur une longue période contenant $n$ intervalles $L\_1, \dots, L\_n$, l'aire sous la dent de scie vaut $\sum\_i \frac{L\_i^2}{2}$ et la durée $\sum\_i L\_i$&nbsp;; en divisant numérateur et dénominateur par $n$, on obtient le rapport des moyennes $\frac{E(L^2)}{2E(L)}$, et la seconde forme découle de la formule de König-Huygens $E(L^2) = V(L) + E(L)^2$. Le premier raisonnement donnait $\frac{E(L)}{2}$&nbsp;: il oubliait le facteur $1 + \frac{V(L)}{E(L)^2}$, qui ne vaut $1$ que pour des autobus parfaitement réguliers. Toute irrégularité allonge l'attente. Pour des intervalles exponentiels, l'écart-type est égal à la moyenne, le facteur vaut $2$ et l'on retrouve $10$ minutes.

### Une animation

Dans l'animation suivante, des voyageurs arrivent à des instants uniformes sur une période de deux heures. Le trait orange de chaque voyageur monte jusqu'à la dent de scie&nbsp;: sa hauteur est son temps d'attente. On peut choisir le régime des autobus, toujours avec $10$ minutes en moyenne entre deux passages&nbsp;: réguliers, un peu irréguliers (intervalles uniformes entre $5$ et $15$ minutes), en paquets (deux autobus collés à $2$ minutes d'écart, puis $18$ minutes de vide), ou poissonniens.

<div class="fig">
<p class="fig-ctl"><label for="bu-m">Régime des autobus&nbsp;: <select id="bu-m"><option value="reg">réguliers</option><option value="irr">un peu irréguliers</option><option value="paq">en paquets</option><option value="poi" selected>poissonniens</option></select></label></p>
<p class="fig-ctl"><button type="button" id="bu-go">❚❚ Pause</button><button type="button" id="bu-mil">Simuler 1 000 périodes d'un coup</button><button type="button" id="bu-raz">Recommencer</button></p>
<canvas id="bu-c" style="width:100%;max-width:460px;display:block;margin:0 auto;" aria-label="Animation : des voyageurs arrivent au hasard à un arrêt ; leur temps d'attente est la hauteur de la dent de scie au-dessus de leur instant d'arrivée."></canvas>
<p class="fig-val" id="bu-val"></p>
</div>
<script>
(function () {
  var cv = document.getElementById('bu-c'), ctx = cv.getContext('2d'), out = document.getElementById('bu-val'), sm = document.getElementById('bu-m'), bGo = document.getElementById('bu-go');
  var W = 460, H = 300, dpr = window.devicePixelRatio || 1;
  cv.width = W * dpr; cv.height = H * dpr; cv.style.aspectRatio = W + ' / ' + H; ctx.scale(dpr, dpr);
  var X0 = 14, S = 3.4, Yb = 250, T = 120, NP = 45, top = 36;
  var TH = { reg: [5, 10], irr: [65 / 12, 65 / 6], paq: [8.2, 16.4], poi: [10, 20] };
  var bus, pax, falling, nDone, sW, sL, running = true, visible = false, raf = null, last = 0, acc = 0, pauseDay = 0, flip;
  function fr(x, d) { return x.toFixed(d).replace('.', ','); }
  function gap(m) {
    if (m === 'reg') { return 10; }
    if (m === 'irr') { return 5 + 10 * Math.random(); }
    if (m === 'paq') { flip = !flip; return flip ? 2 : 18; }
    return -10 * Math.log(1 - Math.random());
  }
  function journee() {
    var m = sm.value; flip = Math.random() < 0.1;
    var t = -60 - 20 * Math.random(); bus = [t];
    while (t < T + 60) { t += gap(m); bus.push(t); }
    pax = []; falling = [];
  }
  function attente(a) {
    for (var i = 0; i < bus.length; i++) { if (bus[i] > a) { return [bus[i] - a, bus[i] - bus[i - 1]]; } }
    return [0, 0];
  }
  function raz() { nDone = 0; sW = 0; sL = 0; journee(); dessiner(); }
  function px(t) { return X0 + S * t; }
  function dessiner() {
    ctx.clearRect(0, 0, W, H);
    var i, a, b;
    ctx.save(); ctx.beginPath(); ctx.rect(X0, top, S * T, Yb - top); ctx.clip();
    for (i = 1; i < bus.length; i++) {
      a = bus[i - 1]; b = bus[i];
      if (b < 0 || a > T) { continue; }
      ctx.beginPath(); ctx.moveTo(px(a), Yb); ctx.lineTo(px(a), Yb - S * (b - a)); ctx.lineTo(px(b), Yb); ctx.closePath();
      ctx.fillStyle = i % 2 ? '#EEF4FA' : '#FBF1F5'; ctx.fill();
      ctx.strokeStyle = '#004D80'; ctx.lineWidth = 1.4; ctx.stroke();
    }
    ctx.strokeStyle = '#C2770B'; ctx.lineWidth = 1.2;
    pax.forEach(function (p) { ctx.beginPath(); ctx.moveTo(px(p.a), Yb); ctx.lineTo(px(p.a), Yb - S * p.w); ctx.stroke(); });
    ctx.restore();
    var th = TH[sm.value];
    ctx.setLineDash([5, 4]); ctx.lineWidth = 1.4;
    ctx.strokeStyle = '#64748B'; ctx.beginPath(); ctx.moveTo(X0, Yb - S * 5); ctx.lineTo(X0 + S * T, Yb - S * 5); ctx.stroke();
    if (nDone > 0) { ctx.strokeStyle = '#C2770B'; ctx.beginPath(); ctx.moveTo(X0, Yb - S * sW / nDone); ctx.lineTo(X0 + S * T, Yb - S * sW / nDone); ctx.stroke(); }
    ctx.setLineDash([]);
    ctx.font = '11px Georgia, serif'; ctx.textAlign = 'left';
    ctx.fillStyle = '#64748B'; ctx.fillText('5 min', X0 + S * T + 3, Yb - S * 5 + 4);
    if (nDone > 0) { ctx.fillStyle = '#C2770B'; ctx.fillText(fr(sW / nDone, 1), X0 + S * T + 3, Yb - S * sW / nDone + 4); }
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(X0, Yb); ctx.lineTo(X0 + S * T, Yb); ctx.stroke();
    for (i = 0; i < bus.length; i++) {
      if (bus[i] < 0 || bus[i] > T) { continue; }
      var x = px(bus[i]);
      ctx.fillStyle = '#C2770B'; ctx.fillRect(x - 6, Yb + 5, 12, 8);
      ctx.fillStyle = '#334155'; ctx.beginPath(); ctx.arc(x - 3, Yb + 14, 1.6, 0, 7); ctx.arc(x + 3, Yb + 14, 1.6, 0, 7); ctx.fill();
    }
    ctx.fillStyle = '#334155'; ctx.textAlign = 'center';
    for (i = 0; i <= T; i += 20) { ctx.fillText(i + (i === T ? ' min' : ''), px(i), Yb + 30); }
    ctx.fillStyle = '#970E53';
    falling.forEach(function (p) { ctx.beginPath(); ctx.arc(px(p.a), top + (Yb - top) * p.u, 3, 0, 7); ctx.fill(); });
    ctx.textAlign = 'left'; ctx.fillStyle = '#475569'; ctx.font = 'italic 11.5px Georgia, serif';
    ctx.fillText('trait orange : attente de chaque voyageur', X0, 14);
    ctx.fillText('tirets : attente moyenne observée (orange) et 5 min (gris)', X0, 28);
    var mL = 0, nb = 0;
    for (i = 1; i < bus.length; i++) { mL += bus[i] - bus[i - 1]; nb++; }
    out.innerHTML = 'voyageurs : ' + nDone.toLocaleString('fr-FR') + ' &nbsp; attente moyenne observée : <b>' + (nDone ? fr(sW / nDone, 2) : '–') + ' min</b> (théorie : ' + fr(th[0], 2) + ')<br>durée moyenne entre deux autobus : 10 min &nbsp; durée moyenne de l\'intervalle où tombe un voyageur : ' + (nDone ? fr(sL / nDone, 1) : '–') + ' min (théorie : ' + fr(th[1], 1) + ')';
  }
  function ajouter(a) { var r = attente(a); nDone++; sW += r[0]; sL += r[1]; return r[0]; }
  function frame(t) {
    var dt = last ? Math.min(0.05, (t - last) / 1000) : 0; last = t;
    if (pauseDay > 0) { pauseDay -= dt; if (pauseDay <= 0) { journee(); } }
    else {
      acc += dt;
      while (acc > 0.09 && pax.length + falling.length < NP) { falling.push({ a: T * Math.random(), u: 0 }); acc -= 0.09; }
      if (pax.length + falling.length >= NP) { acc = 0; }
      falling = falling.filter(function (p) { p.u += dt / 0.45; if (p.u >= 1) { p.w = ajouter(p.a); pax.push(p); return false; } return true; });
      if (pax.length >= NP && falling.length === 0) { pauseDay = 1.2; }
    }
    dessiner();
    raf = (running && visible) ? requestAnimationFrame(frame) : null;
    if (!raf) { last = 0; }
  }
  function go() { if (!raf && running && visible) { raf = requestAnimationFrame(frame); } }
  bGo.addEventListener('click', function () { running = !running; bGo.textContent = running ? '❚❚ Pause' : '▶ Reprendre'; go(); });
  document.getElementById('bu-mil').addEventListener('click', function () {
    var b0 = bus, p0 = pax, f0 = falling;
    for (var j = 0; j < 1000; j++) { journee(); for (var k = 0; k < NP; k++) { ajouter(T * Math.random()); } }
    bus = b0; pax = p0; falling = f0; dessiner();
  });
  document.getElementById('bu-raz').addEventListener('click', raz);
  sm.addEventListener('change', raz);
  raz();
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) { running = false; bGo.textContent = '▶ Lancer'; }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (e) { visible = e[0].isIntersecting; go(); }, { threshold: 0.1 }).observe(cv);
  } else { visible = true; go(); }
})();
</script>

Avec des autobus réguliers, les triangles sont tous égaux et l'attente moyenne est bien de $5$ minutes. Un peu d'irrégularité ne coûte presque rien ($5{,}4$ minutes)&nbsp;: le facteur $1 + \frac{V(L)}{E(L)^2}$ dépend du carré de l'irrégularité relative. Les paquets coûtent cher ($8{,}2$ minutes)&nbsp;: un autobus qui en suit un autre de près ne sert presque à rien, et l'on attend le plus souvent dans le grand vide de $18$ minutes. C'est la plaie des lignes chargées, où un autobus en retard ramasse plus de voyageurs, ralentit encore, et finit rattrapé par le suivant. Les régulateurs qui retiennent un autobus en avance à un arrêt luttent contre ce phénomène.

### Le paradoxe de l'inspection, partout

Le même biais apparaît chaque fois qu'on observe un objet «&nbsp;à travers&nbsp;» une grandeur qui le rend plus visible quand il est plus grand.

- **La taille des classes.** Une université a deux amphithéâtres&nbsp;: l'un de $10$ étudiants, l'autre de $90$. La taille moyenne d'un cours est de $50$. Mais si l'on demande à chaque étudiant combien il y a d'étudiants dans son cours, $10$ répondent $10$ et $90$ répondent $90$, soit une moyenne de $\frac{10 \times 10 + 90 \times 90}{100} = 82$. Les deux nombres sont justes&nbsp;; le second est celui que vivent les étudiants. C'est encore un rapport $\frac{E(L^2)}{E(L)}$.
- **Le paradoxe de l'amitié.** En moyenne, vos amis ont plus d'amis que vous. Une personne qui a beaucoup d'amis apparaît dans beaucoup de listes d'amis&nbsp;: interroger «&nbsp;un ami de quelqu'un&nbsp;» revient à choisir une personne avec une probabilité proportionnelle à son nombre $d$ d'amis, et le nombre moyen d'amis d'un ami est $\frac{E(d^2)}{E(d)} \ge E(d)$. Le sociologue Scott Feld l'a remarqué en 1991.
- **Les molécules qui s'échappent d'une enceinte.** Par un petit trou percé dans la paroi d'un récipient de gaz, les molécules rapides sortent plus souvent que les lentes, car elles frappent la paroi plus souvent&nbsp;: le flux est pondéré par la vitesse. L'énergie cinétique moyenne des molécules qui s'échappent vaut $2k\_BT$, et non $\frac{3}{2}k\_BT$ comme dans le gaz. Ce biais sert à séparer des isotopes par effusion.
- **Les durées de vie.** Si l'on examine les ampoules en service dans un grand immeuble, on surestime leur durée de vie moyenne&nbsp;: les ampoules durables restent plus longtemps en service, et l'on a plus de chances de les trouver. Pour la même raison, la durée moyenne de séjour des patients présents un jour donné dans un hôpital dépasse la durée moyenne des séjours.

<details class="exercice">
<summary class="exercice-titre">Deux exercices sur le paradoxe de l'autobus</summary>
<p><b>1.</b> Sur une ligne, les intervalles entre autobus valent alternativement $5$ et $15$ minutes. Quel est le temps d'attente moyen d'un voyageur qui arrive au hasard&nbsp;? Quelle proportion des voyageurs tombe dans un intervalle de $15$ minutes&nbsp;?</p>
<details class="solution">
<summary>Solution</summary>
<p>Sur une période de $20$ minutes, la dent de scie porte deux triangles d'aires $\frac{25}{2}$ et $\frac{225}{2}$, soit $125$ au total, et l'attente moyenne vaut $\frac{125}{20} = 6{,}25$ minutes. Avec la formule&nbsp;: $E(L) = 10$, $E(L^2) = \frac{25 + 225}{2} = 125$, et $\frac{E(L^2)}{2E(L)} = 6{,}25$. Les intervalles de $15$ minutes occupent $\frac{15}{20} = 75\ \%$ du temps&nbsp;: trois voyageurs sur quatre y tombent, alors qu'ils ne forment que la moitié des intervalles.</p>
</details>
<p><b>2.</b> Les autobus passent selon un processus de Poisson, en moyenne toutes les $10$ minutes. Quelle est la probabilité qu'un intervalle entre deux autobus dure plus de $10$ minutes&nbsp;? Quelle est la probabilité que l'intervalle dans lequel tombe un voyageur dure plus de $10$ minutes&nbsp;?</p>
<details class="solution">
<summary>Solution</summary>
<p>Un intervalle suit la loi exponentielle de moyenne $10$&nbsp;: $P(L > 10) = \mathrm{e}^{-1} \approx 37\ \%$. L'intervalle du voyageur est la somme de deux durées exponentielles indépendantes de moyenne $10$ (avant et après son arrivée), c'est-à-dire le temps d'attente du deuxième événement d'un processus de Poisson d'intensité $\Gamma = 0{,}1$ par minute. Il dure plus de $10$ minutes si ce processus a produit au plus un événement en $10$ minutes&nbsp;: la probabilité est $\mathrm{e}^{-1}(1 + 1) = \frac{2}{\mathrm{e}} \approx 74\ \%$, le double.</p>
</details>
</details>

## Files d'attente {#files-attente}

En 1909, l'ingénieur danois Agner Krarup Erlang, employé de la compagnie des téléphones de Copenhague, se demande combien de lignes il faut installer pour que les abonnés n'attendent pas trop. Les appels arrivent au hasard, les conversations ont des durées variables&nbsp;: c'est le premier problème de **files d'attente**. Les mêmes questions se posent aux caisses d'un supermarché, aux urgences d'un hôpital, aux péages, aux serveurs informatiques et aux imprimantes partagées.

### Le modèle le plus simple

Des clients arrivent selon un processus de Poisson d'intensité $\lambda$ (un nombre moyen de clients par minute, par exemple). Un unique guichet les sert un par un, dans l'ordre d'arrivée, et les durées de service sont des variables exponentielles indépendantes de moyenne $\frac{1}{\mu}$&nbsp;: le guichet peut servir au plus $\mu$ clients par minute. Dans la notation de Kendall, c'est la file M/M/1&nbsp;: arrivées sans mémoire (M, pour markovien), services sans mémoire, un guichet. On note $D$ un service de durée fixe (déterministe) et $G$ un service de loi quelconque.

<div class="bloc bloc-def">
<div class="bloc-titre">Taux d'occupation</div>

Le **taux d'occupation** (ou intensité de trafic) d'une file à un guichet est
$$\rho = \frac{\lambda}{\mu},$$
le rapport du nombre moyen de clients qui arrivent par unité de temps au nombre que le guichet peut servir. Si $\rho < 1$, c'est la fraction du temps pendant laquelle le guichet est occupé.

</div>

Si $\rho \ge 1$, il arrive en moyenne plus de clients que le guichet n'en peut servir, et la file s'allonge indéfiniment. Si $\rho < 1$, la file se vide de temps en temps et atteint un régime permanent. Un guichet occupé à $90\ \\%$ du temps semble bien dimensionné&nbsp;: on va voir qu'il fait attendre longtemps.

### Le nombre de clients, par un bilan de flux

Le nombre $N$ de clients présents (en attente ou en service) monte de $1$ à chaque arrivée, au taux $\lambda$, et descend de $1$ à chaque fin de service, au taux $\mu$ quand $N \ge 1$. C'est une chaîne de Markov (voir la page [Chaînes de Markov](../markov/)) dont les états sont les entiers.

<div class="fig">
<svg viewBox="0 0 460 172" role="img" aria-label="Les états 0, 1, 2, 3, 4, 5 du nombre de clients, reliés par des flèches lambda vers la droite et mu vers la gauche ; une coupure entre les états 2 et 3 est traversée autant de fois dans chaque sens en régime permanent.">
<defs><marker id="fa-fl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="context-stroke"/></marker></defs>
<g id="ch-g"></g>
<line x1="215" y1="40" x2="215" y2="102" stroke="#970E53" stroke-width="1.6" stroke-dasharray="6 4"/>
<g font-family="Georgia,serif" font-size="12.5" fill="#334155" text-anchor="middle">
<text x="230" y="150">en régime permanent, la coupure est franchie autant de fois dans chaque sens :</text>
<text x="230" y="164" fill="#970E53" font-style="italic">λ p<tspan dy="3" font-size="9.5">2</tspan><tspan dy="-3"> = μ p</tspan><tspan dy="3" font-size="9.5">3</tspan></text>
</g>
</svg>
</div>
<script>
(function () {
  var h = '', i;
  for (i = 0; i < 6; i++) {
    var x = 40 + i * 70;
    if (i < 5) {
      h += '<path d="M' + (x + 14) + ',58 Q' + (x + 35) + ',34 ' + (x + 56) + ',58" fill="none" stroke="#004D80" stroke-width="1.6" marker-end="url(#fa-fl)"/>';
      h += '<path d="M' + (x + 56) + ',82 Q' + (x + 35) + ',106 ' + (x + 14) + ',82" fill="none" stroke="#C2770B" stroke-width="1.6" marker-end="url(#fa-fl)"/>';
      h += '<text x="' + (x + 35) + '" y="30" font-size="13" text-anchor="middle" fill="#004D80" font-family="Georgia,serif" font-style="italic">λ</text>';
      h += '<text x="' + (x + 35) + '" y="122" font-size="13" text-anchor="middle" fill="#C2770B" font-family="Georgia,serif" font-style="italic">μ</text>';
    }
    h += '<circle cx="' + x + '" cy="70" r="17" fill="#EEF4FA" stroke="#004D80" stroke-width="1.6"/><text x="' + x + '" y="75" font-size="14" text-anchor="middle" fill="#334155" font-family="Georgia,serif">' + i + '</text>';
  }
  h += '<text x="440" y="75" font-size="16" text-anchor="middle" fill="#334155" font-family="Georgia,serif">…</text>';
  document.getElementById('ch-g').innerHTML = h;
})();
</script>

Notons $p\_n$ la proportion du temps pendant laquelle $N = n$, en régime permanent. Coupons la chaîne entre les états $n$ et $n + 1$. On ne peut franchir cette coupure que d'un pas à la fois, et le nombre de clients ne dérive pas&nbsp;: sur une longue durée, la coupure est franchie autant de fois vers la droite que vers la gauche. Elle est franchie vers la droite au rythme $\lambda p\_n$ (il faut être en $n$ et voir arriver un client) et vers la gauche au rythme $\mu p\_{n+1}$. Donc
$$\lambda p\_n = \mu p\_{n+1}, \qquad \text{soit} \qquad p\_{n+1} = \rho\\, p\_n, \qquad \text{d'où} \qquad p\_n = \rho^n p\_0.$$
La somme des $p\_n$ vaut $1$, et $\sum\_{n \ge 0}\rho^n = \frac{1}{1 - \rho}$ pour $\rho < 1$&nbsp;: donc $p\_0 = 1 - \rho$, ce qui confirme que le guichet est libre une fraction $1 - \rho$ du temps.

<div class="bloc bloc-prop">
<div class="bloc-titre">La file M/M/1 en régime permanent</div>

Si $\rho = \frac{\lambda}{\mu} < 1$, le nombre $N$ de clients présents suit la loi géométrique $P(N = n) = (1 - \rho)\rho^n$ pour $n \ge 0$, et
$$E(N) = \frac{\rho}{1 - \rho}.$$

</div>

Pour l'espérance, une astuce évite de dériver une série. Une variable à valeurs entières vérifie $E(N) = \sum\_{n \ge 1} P(N \ge n)$&nbsp;: une variable qui vaut $3$ est comptée une fois dans $P(N \ge 1)$, une fois dans $P(N \ge 2)$ et une fois dans $P(N \ge 3)$. Ici $P(N \ge n) = \rho^n$ (il faut franchir les $n$ premières coupures), et la somme $\rho + \rho^2 + \rho^3 + \cdots$ vaut $\frac{\rho}{1 - \rho}$.

La formule explose quand $\rho$ s'approche de $1$&nbsp;:

<table class="tbl">
<tr><th>taux d'occupation $\rho$</th><th>0,5</th><th>0,8</th><th>0,9</th><th>0,95</th><th>0,99</th></tr>
<tr><th>clients présents en moyenne</th><td>1</td><td>4</td><td>9</td><td>19</td><td>99</td></tr>
</table>

Passer de $80\ \\%$ à $90\ \\%$ d'occupation double la file, passer à $95\ \\%$ la double encore. Pourquoi cette sensibilité&nbsp;? La file est une marche au hasard qui fait des pas de $+1$ au taux $\lambda$ et de $-1$ au taux $\mu$&nbsp;: elle dérive vers $0$ à la vitesse moyenne $\mu - \lambda$, et le hasard l'en écarte d'une quantité de l'ordre de $\sqrt{(\lambda + \mu)t}$ pendant une durée $t$. Une rafale d'arrivées n'est résorbée que par la petite marge $\mu - \lambda$, et près de la saturation cette marge est presque nulle&nbsp;: la file reste longtemps loin de $0$. La dérive l'emporte sur les fluctuations quand $(\mu - \lambda)t \approx \sqrt{(\lambda + \mu)t}$, soit au bout d'une durée de l'ordre de $\frac{\lambda + \mu}{(\mu - \lambda)^2}$, pendant laquelle la file a pu monter de l'ordre de $\frac{\lambda + \mu}{\mu - \lambda} \approx \frac{2}{1 - \rho}$&nbsp;: on retrouve, à un facteur près, la divergence en $\frac{1}{1 - \rho}$. C'est pourquoi on dimensionne les serveurs informatiques, les services d'urgence ou les caisses pour un taux d'occupation nettement inférieur à $1$, et pourquoi un bouchon se forme brutalement sur une route quand le trafic approche de sa capacité.

<div class="fig">
<p class="fig-ctl"><label for="fa-r">Taux d'occupation $\rho$&nbsp;: <span id="fa-rv"></span></label><input type="range" id="fa-r" min="0.3" max="0.98" step="0.01" value="0.8"></p>
<p class="fig-ctl"><label for="fa-s">Durée de service&nbsp;: <select id="fa-s"><option value="m" selected>exponentielle (M/M/1)</option><option value="d">constante (M/D/1)</option></select></label></p>
<p class="fig-ctl"><button type="button" id="fa-go">❚❚ Pause</button><button type="button" id="fa-v">Accélérer ×10</button><button type="button" id="fa-raz">Recommencer</button></p>
<canvas id="fa-c" style="width:100%;max-width:460px;display:block;margin:0 auto;" aria-label="Simulation d'une file d'attente à un guichet : en haut, les clients qui attendent ; en bas, le nombre de clients présents au cours du temps, comparé à la valeur moyenne théorique."></canvas>
<p class="fig-val" id="fa-val"></p>
</div>
<script>
(function () {
  var cv = document.getElementById('fa-c'), ctx = cv.getContext('2d'), out = document.getElementById('fa-val');
  var sr = document.getElementById('fa-r'), ss = document.getElementById('fa-s'), bGo = document.getElementById('fa-go'), bV = document.getElementById('fa-v');
  var W = 460, H = 290, dpr = window.devicePixelRatio || 1;
  cv.width = W * dpr; cv.height = H * dpr; cv.style.aspectRatio = W + ' / ' + H; ctx.scale(dpr, dpr);
  var rho, det, t, tA, tD, q, hist, aire, sejour, nSortis, running = true, visible = false, raf = null, last = 0, vit = 4, WIN = 120;
  function fr(x, d) { return x.toFixed(d).replace('.', ','); }
  function expo(r) { return -Math.log(1 - Math.random()) / r; }
  function service() { return det ? 1 : expo(1); }
  function raz() {
    rho = parseFloat(sr.value); det = ss.value === 'd';
    document.getElementById('fa-rv').textContent = fr(rho, 2);
    t = 0; tA = expo(rho); tD = Infinity; q = []; hist = [[0, 0]]; aire = 0; sejour = 0; nSortis = 0;
    dessiner();
  }
  function avancer(dt) {
    var tf = t + dt;
    while (Math.min(tA, tD) <= tf) {
      var te = Math.min(tA, tD);
      aire += q.length * (te - t); t = te;
      if (tA <= tD) { q.push(t); if (q.length === 1) { tD = t + service(); } tA = t + expo(rho); }
      else { sejour += t - q.shift(); nSortis++; tD = q.length ? t + service() : Infinity; }
      hist.push([t, q.length]);
    }
    aire += q.length * (tf - t); t = tf;
    while (hist.length > 2 && hist[1][0] < t - WIN) { hist.shift(); }
  }
  function theorie() { return det ? [rho + rho * rho / (2 * (1 - rho)), 1 + rho / (2 * (1 - rho))] : [rho / (1 - rho), 1 / (1 - rho)]; }
  function dessiner() {
    ctx.clearRect(0, 0, W, H);
    var i, th = theorie();
    ctx.fillStyle = '#EEF4FA'; ctx.strokeStyle = '#004D80'; ctx.lineWidth = 1.6;
    ctx.fillRect(390, 22, 54, 46); ctx.strokeRect(390, 22, 54, 46);
    ctx.fillStyle = '#004D80'; ctx.font = '11px Georgia, serif'; ctx.textAlign = 'center'; ctx.fillText('guichet', 417, 17);
    if (q.length) { ctx.fillStyle = '#970E53'; ctx.beginPath(); ctx.arc(417, 45, 7, 0, 7); ctx.fill(); }
    var vis = Math.min(q.length - 1, 24);
    ctx.fillStyle = '#6B4FA0';
    for (i = 0; i < vis; i++) { ctx.beginPath(); ctx.arc(372 - 14.5 * i, 45, 5.5, 0, 7); ctx.fill(); }
    if (q.length - 1 > 24) { ctx.fillStyle = '#334155'; ctx.textAlign = 'right'; ctx.font = '12px Georgia, serif'; ctx.fillText('+' + (q.length - 25), 18, 49); }
    ctx.textAlign = 'left'; ctx.fillStyle = '#475569'; ctx.font = 'italic 11.5px Georgia, serif';
    ctx.fillText(q.length + (q.length > 1 ? ' clients présents' : ' client présent'), 20, 84);
    var Y0 = 255, Y1 = 105, X0 = 36, X1 = 448, mx = 5, t0 = Math.max(0, t - WIN);
    hist.forEach(function (e) { mx = Math.max(mx, e[1]); });
    mx = Math.max(mx, Math.ceil(th[0] * 1.3));
    var st = mx <= 10 ? 2 : (mx <= 25 ? 5 : (mx <= 60 ? 10 : 20)); mx = Math.ceil(mx / st) * st;
    function px(s) { return X0 + (X1 - X0) * (s - t0) / WIN; }
    function py(n) { return Y0 - (Y0 - Y1) * n / mx; }
    ctx.strokeStyle = '#E2E8F0'; ctx.lineWidth = 0.8; ctx.fillStyle = '#334155'; ctx.font = '11px Georgia, serif'; ctx.textAlign = 'right';
    for (i = 0; i <= mx; i += st) { ctx.beginPath(); ctx.moveTo(X0, py(i)); ctx.lineTo(X1, py(i)); ctx.stroke(); ctx.fillText(String(i), X0 - 5, py(i) + 4); }
    ctx.fillStyle = 'rgba(0,108,101,0.25)'; ctx.strokeStyle = '#006C65'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(px(t0), Y0);
    var n0 = 0;
    for (i = 0; i < hist.length; i++) { if (hist[i][0] <= t0) { n0 = hist[i][1]; } }
    ctx.lineTo(px(t0), py(n0));
    for (i = 0; i < hist.length; i++) { if (hist[i][0] > t0) { ctx.lineTo(px(hist[i][0]), py(n0)); n0 = hist[i][1]; ctx.lineTo(px(hist[i][0]), py(n0)); } }
    ctx.lineTo(px(t), py(n0)); ctx.lineTo(px(t), Y0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.setLineDash([6, 4]); ctx.strokeStyle = '#C2770B'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(X0, py(th[0])); ctx.lineTo(X1, py(th[0])); ctx.stroke(); ctx.setLineDash([]);
    ctx.strokeStyle = '#64748B'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(X0, Y0); ctx.lineTo(X1, Y0); ctx.stroke();
    ctx.textAlign = 'right'; ctx.fillStyle = '#334155'; ctx.font = 'italic 11px Georgia, serif';
    ctx.fillText('temps (en durées moyennes de service) ; fenêtre de ' + WIN + ' unités', X1, Y0 + 16);
    ctx.textAlign = 'left'; ctx.fillStyle = '#C2770B'; ctx.fillText('moyenne théorique', X0 + 4, py(th[0]) - 5);
    out.innerHTML = 'clients présents en moyenne : observé <b>' + (t > 0 ? fr(aire / t, 2) : '–') + '</b> (théorie : ' + fr(th[0], 2) + ') &nbsp; temps passé en moyenne : observé <b>' + (nSortis ? fr(sejour / nSortis, 2) : '–') + '</b> (théorie : ' + fr(th[1], 2) + ')<br>durée simulée : ' + Math.round(t).toLocaleString('fr-FR') + ' durées moyennes de service, ' + nSortis.toLocaleString('fr-FR') + ' clients servis';
  }
  function frame(ts) {
    var dt = last ? Math.min(0.05, (ts - last) / 1000) : 0; last = ts;
    avancer(dt * vit); dessiner();
    raf = (running && visible) ? requestAnimationFrame(frame) : null;
    if (!raf) { last = 0; }
  }
  function go() { if (!raf && running && visible) { raf = requestAnimationFrame(frame); } }
  bGo.addEventListener('click', function () { running = !running; bGo.textContent = running ? '❚❚ Pause' : '▶ Reprendre'; go(); });
  bV.addEventListener('click', function () { vit = vit === 4 ? 40 : 4; bV.textContent = vit === 4 ? 'Accélérer ×10' : 'Vitesse normale'; });
  document.getElementById('fa-raz').addEventListener('click', raz);
  sr.addEventListener('input', raz); ss.addEventListener('change', raz);
  raz();
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) { running = false; bGo.textContent = '▶ Lancer'; }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (e) { visible = e[0].isIntersecting; go(); }, { threshold: 0.1 }).observe(cv);
  } else { visible = true; go(); }
})();
</script>

Avec $\rho = 0{,}5$, la file reste presque toujours courte. Avec $\rho = 0{,}95$, elle fait de longues excursions, et la moyenne observée met longtemps à se stabiliser&nbsp;: près de la saturation, même la mesure de l'attente devient incertaine. Avec un service de durée constante, à taux d'occupation égal, la file est nettement plus courte&nbsp;; la raison en est donnée plus bas.

### La loi de Little

Combien de temps un client passe-t-il en moyenne dans le système&nbsp;? Une relation d'une grande simplicité relie ce temps au nombre de clients présents.

<div class="bloc bloc-theo">
<div class="bloc-titre">Loi de Little</div>

Dans un système en régime permanent où les clients arrivent au rythme moyen $\lambda$, le nombre moyen $L$ de clients présents et le temps moyen $W$ passé par chaque client dans le système vérifient
$$L = \lambda W.$$

</div>

La démonstration est un calcul d'aire. Représentons chaque client par une barre horizontale qui va de son arrivée à son départ. Le nombre de clients présents à l'instant $t$ est le nombre de barres que coupe la verticale d'abscisse $t$.

<div class="fig">
<svg viewBox="0 0 460 245" role="img" aria-label="Chaque client est une barre horizontale allant de son arrivée à son départ ; en dessous, le nombre de clients présents en fonction du temps est le nombre de barres coupées par une verticale. L'aire sous cette courbe est la somme des longueurs des barres.">
<g id="li-g"></g>
<path d="M40,215 H50 V199 H70 V183 H80 V167 H100 V183 H140 V199 H150 V183 H170 V199 H180 V183 H200 V199 H220 V183 H250 V199 H260 V183 H270 V199 H280 V183 H330 V167 H340 V183 H360 V199 H380 V183 H390 V199 H420 V215 H440" fill="#006C65" fill-opacity="0.25" stroke="#006C65" stroke-width="1.6"/>
<line x1="40" y1="215" x2="445" y2="215" stroke="#64748B" stroke-width="1.2"/>
<line x1="90" y1="12" x2="90" y2="215" stroke="#970E53" stroke-width="1.4" stroke-dasharray="4 3"/>
<g font-family="Georgia,serif" font-size="12" fill="#334155">
<text x="36" y="219" text-anchor="end">0</text><text x="36" y="171" text-anchor="end">3</text>
<text x="445" y="233" text-anchor="end" font-style="italic">temps</text>
<text x="96" y="160" fill="#970E53">3 clients présents</text>
<text x="300" y="140" fill="#006C65">nombre de clients présents</text>
</g>
</svg>
</div>
<script>
(function () {
  var c = [[0.5, 3], [1.5, 5], [2, 6.5], [5.5, 8], [7, 10.5], [9, 11.5], [11, 15], [12, 16], [14.5, 17.5], [17, 19]], h = '';
  c.forEach(function (e, i) {
    h += '<rect x="' + (40 + 20 * e[0]) + '" y="' + (14 + 11 * i) + '" width="' + (20 * (e[1] - e[0])) + '" height="8" rx="2" fill="#004D80" fill-opacity="0.6"/>';
  });
  document.getElementById('li-g').innerHTML = h;
})();
</script>

L'aire sous la courbe du nombre de clients présents se calcule de deux façons. **Par tranches verticales**&nbsp;: sur une longue durée $\mathcal{T}$, c'est l'intégrale $\int_0^{\mathcal{T}} N(t)\\,\mathrm{d}t$, qui vaut à peu près $L\mathcal{T}$ puisque $L$ est la moyenne de $N$ dans le temps. **Par lignes horizontales**&nbsp;: chaque barre apporte sa longueur, le temps passé par son client, et il est arrivé environ $\lambda\mathcal{T}$ clients&nbsp;: l'aire vaut à peu près $\lambda\mathcal{T} \times W$. En égalant, $L\mathcal{T} = \lambda\mathcal{T}W$, d'où la loi de Little. Sur la figure, $10$ clients arrivent en $20$ minutes ($\lambda = 0{,}5$ par minute), les barres mesurent en tout $32$ minutes ($W = 3{,}2$ minutes), et la courbe a une hauteur moyenne de $\frac{32}{20} = 1{,}6 = 0{,}5 \times 3{,}2$.

L'argument n'utilise ni la loi des arrivées, ni celle des services, ni l'ordre de passage&nbsp;: la loi de Little vaut pour n'importe quel système où des «&nbsp;clients&nbsp;» entrent et sortent. Une cave contient $600$ bouteilles et l'on en boit $100$ par an&nbsp;: une bouteille y reste en moyenne $6$ ans. Une université accueille ${30\\,000}$ étudiants et ${7\\,500}$ nouveaux inscrits par an&nbsp;: un étudiant y reste en moyenne $4$ ans. Pour la file M/M/1, elle donne le temps moyen passé par un client&nbsp;:
$$W = \frac{L}{\lambda} = \frac{\rho}{\lambda(1 - \rho)} = \frac{1}{\mu - \lambda}.$$
Le temps passé est celui qu'il faudrait pour servir un client à la vitesse de la seule marge $\mu - \lambda$&nbsp;: quand la marge s'annule, l'attente diverge.

### L'irrégularité coûte cher&nbsp;: la formule de Pollaczek-Khintchine

Un client arrive au guichet. Combien de temps attend-il avant d'être servi&nbsp;? Il doit attendre que le client en cours de service ait fini, puis que tous les clients qui le précèdent dans la file soient servis. Grâce aux arrivées poissonniennes, il arrive à un instant «&nbsp;quelconque&nbsp;» et voit le système dans son état moyen&nbsp;: le guichet est occupé avec la probabilité $\rho$, et il trouve en moyenne $L\_q$ clients dans la file d'attente.

Le temps de service restant du client en cours est exactement un temps d'attente d'autobus&nbsp;: les fins de service sont les passages des autobus, et le client arrive au hasard dans un intervalle. D'après le paradoxe de l'autobus, ce reste vaut en moyenne $\frac{E(S^2)}{2E(S)}$, où $S$ est la durée d'un service. Le temps moyen d'attente avant le service vaut donc
$$W\_q = \rho \times \frac{E(S^2)}{2E(S)} + L\_q \times E(S).$$
La loi de Little, appliquée à la seule file d'attente, donne $L\_q = \lambda W\_q$, et $\lambda E(S) = \rho$. En reportant, $W\_q = \rho\frac{E(S^2)}{2E(S)} + \rho W\_q$, d'où la formule de Pollaczek-Khintchine (Félix Pollaczek en 1930, Alexandre Khintchine en 1932)&nbsp;:
$$W\_q = \frac{\rho}{1 - \rho} \times \frac{E(S^2)}{2E(S)}.$$
Le premier facteur dit l'effet de la saturation, le second celui de l'irrégularité des services. Pour des services exponentiels, $E(S^2) = 2E(S)^2$ et le second facteur vaut $E(S)$&nbsp;; pour des services de durée constante, $E(S^2) = E(S)^2$ et il vaut $\frac{E(S)}{2}$&nbsp;: **rendre les services réguliers divise l'attente par deux**, à taux d'occupation égal. C'est ce que montre l'animation en passant d'un service exponentiel à un service constant.

### Une seule file ou plusieurs&nbsp;?

Un bureau de poste a deux guichets qui servent chacun un client par minute en moyenne, et reçoit $1{,}8$ client par minute. Deux organisations sont possibles.

- **Deux files séparées**, comme aux caisses d'un supermarché. Chaque client choisit une file au hasard&nbsp;: chaque guichet est une file M/M/1 avec $\lambda = 0{,}9$ et $\mu = 1$, et un client passe en moyenne $\frac{1}{1 - 0{,}9} = 10$ minutes au bureau.
- **Une file unique** qui alimente les deux guichets, comme dans beaucoup de bureaux de poste et d'aéroports. Le calcul d'Erlang pour la file M/M/2 donne un temps moyen d'environ $5{,}3$ minutes.

La file unique divise le temps passé par près de deux, avec le même personnel. Avec deux files séparées, il arrive qu'un guichet soit inoccupé pendant que l'autre a une file d'attente&nbsp;: une partie de la capacité est gaspillée. La file unique ne laisse jamais un guichet libre tant qu'un client attend. Elle a aussi l'avantage d'être équitable&nbsp;: les clients sont servis dans leur ordre d'arrivée. Avec trois caisses séparées, enfin, l'une des deux autres files avance plus vite que la vôtre deux fois sur trois&nbsp;: l'impression que «&nbsp;l'autre file va toujours plus vite&nbsp;» n'est pas une illusion.

<details class="exercice">
<summary class="exercice-titre">Trois exercices sur les files d'attente</summary>
<p><b>1.</b> Une caisse reçoit en moyenne $20$ clients par heure, et la caissière met en moyenne $2$ minutes par client (modèle M/M/1). Calculer le taux d'occupation, le nombre moyen de clients présents et le temps moyen passé à la caisse. Que deviennent ces valeurs si l'affluence passe à $27$ clients par heure&nbsp;?</p>
<details class="solution">
<summary>Solution</summary>
<p>En minutes, $\lambda = \frac{1}{3}$ et $\mu = \frac{1}{2}$, donc $\rho = \frac{2}{3}$. Le nombre moyen de clients est $\frac{\rho}{1 - \rho} = 2$ et le temps passé $\frac{1}{\mu - \lambda} = 6$ minutes (dont $2$ de service et $4$ d'attente). Avec $27$ clients par heure, $\lambda = 0{,}45$, $\rho = 0{,}9$&nbsp;: $9$ clients présents en moyenne et $\frac{1}{0{,}05} = 20$ minutes passées à la caisse. Une affluence en hausse de $35\ \%$ multiplie le temps passé par plus de trois.</p>
</details>
<p><b>2.</b> Un restaurant accueille en moyenne $60$ clients par soirée de $4$ heures, et l'on y compte en moyenne $18$ clients attablés. Combien de temps un client reste-t-il en moyenne&nbsp;?</p>
<details class="solution">
<summary>Solution</summary>
<p>Le rythme d'arrivée est $\lambda = 15$ clients par heure. Par la loi de Little, $W = \frac{L}{\lambda} = \frac{18}{15} = 1{,}2$&nbsp;h, soit $1$&nbsp;h $12$&nbsp;min. Il n'y a besoin d'aucune hypothèse sur la loi des arrivées ni sur celle des durées de repas.</p>
</details>
<p><b>3.</b> Dans la caisse de l'exercice 1 (avec $20$ clients par heure), on installe une machine qui rend la durée de service constante, égale à $2$ minutes. Quel est le nouveau temps moyen d'attente avant le service&nbsp;?</p>
<details class="solution">
<summary>Solution</summary>
<p>Par la formule de Pollaczek-Khintchine avec $\rho = \frac{2}{3}$ et $S = 2$ minutes constant&nbsp;: $W_q = \frac{\rho}{1 - \rho} \times \frac{E(S^2)}{2E(S)} = 2 \times 1 = 2$ minutes, contre $2 \times 2 = 4$ minutes avec des services exponentiels. L'attente est divisée par deux sans que la caisse aille plus vite en moyenne.</p>
</details>
</details>

## Autres lois : un petit bestiaire {#autres-lois}

Les lois de ce chapitre ne sont pas isolées&nbsp;: elles se déduisent les unes des autres. La figure suivante en montre quelques liens, et les listes qui suivent donnent pour chaque loi le contexte où elle apparaît et une application.

<div class="fig">
<svg id="re-svg" viewBox="0 0 480 330" role="img" aria-label="Schéma des liens entre lois usuelles : Bernoulli, binomiale, géométrique, Poisson, exponentielle, gamma, normale, khi-deux et Student" style="max-width:480px;">
<defs><marker id="re-fl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#64748B"/></marker></defs>
<g stroke="#64748B" stroke-width="1.5" fill="none" marker-end="url(#re-fl)">
<line x1="190" y1="30" x2="112" y2="30"/>
<line x1="290" y1="30" x2="368" y2="30"/>
<line x1="420" y1="45" x2="420" y2="105"/>
<line x1="395" y1="45" x2="272" y2="105"/>
<line x1="290" y1="120" x2="368" y2="120"/>
<line x1="240" y1="135" x2="240" y2="195"/>
<line x1="60" y1="45" x2="210" y2="198"/>
<line x1="240" y1="225" x2="240" y2="285"/>
<line x1="420" y1="135" x2="420" y2="195"/>
<line x1="420" y1="225" x2="420" y2="285"/>
</g>
<g font-family="Georgia,serif" font-size="14" text-anchor="middle">
<g fill="#EEF4FA" stroke="#004D80" stroke-width="1.6"><rect x="190" y="15" width="100" height="30" rx="8"/><rect x="370" y="15" width="100" height="30" rx="8"/><rect x="10" y="15" width="100" height="30" rx="8"/><rect x="190" y="105" width="100" height="30" rx="8"/><rect x="370" y="105" width="100" height="30" rx="8"/></g>
<g fill="#FDF6EC" stroke="#C2770B" stroke-width="1.6"><rect x="190" y="195" width="100" height="30" rx="8"/><rect x="190" y="285" width="100" height="30" rx="8"/><rect x="370" y="195" width="100" height="30" rx="8"/><rect x="370" y="285" width="100" height="30" rx="8"/></g>
<g fill="#334155"><text x="240" y="35">Bernoulli</text><text x="420" y="35">Binomiale</text><text x="60" y="35">Géométrique</text><text x="240" y="125">Poisson</text><text x="420" y="125">Normale</text><text x="240" y="215">Exponentielle</text><text x="240" y="305">Gamma</text><text x="420" y="215">Khi-deux</text><text x="420" y="305">Student</text></g>
</g>
<g font-family="Georgia,serif" font-size="11" fill="#475569" font-style="italic" text-anchor="middle">
<text x="151" y="22">1<tspan dy="-4" font-size="8">er</tspan><tspan dy="4"> succès</tspan></text>
<text x="329" y="22">somme de n</text>
<text x="428" y="82" text-anchor="start">n grand</text>
<text x="300" y="90" text-anchor="end">n grand, p petit</text>
<text x="329" y="112">λ grand</text>
<text x="248" y="163" text-anchor="start">temps entre</text>
<text x="248" y="176" text-anchor="start">événements</text>
<text x="140" y="150" text-anchor="end">version continue</text>
<text x="248" y="258" text-anchor="start">somme de k</text>
<text x="412" y="168" text-anchor="end">somme de carrés</text>
<text x="412" y="258" text-anchor="end">avec une normale</text>
</g>
</svg>
</div>

### Lois discrètes

- **Uniforme discrète** sur $\lbrace 1, \dots, r \rbrace$, avec $E = \frac{r+1}{2}$. *Contexte et application*&nbsp;: toutes les valeurs sont équiprobables, comme pour un dé équilibré, un tirage au sort ou un générateur pseudo-aléatoire.
- **Géométrique** $\mathcal{G}(p)$, avec $P(X = k) = (1-p)^{k-1}p$ et $E = \frac{1}{p}$. *Contexte et application*&nbsp;: rang du premier succès dans une suite d'épreuves de Bernoulli. Il faut en moyenne $6$ lancers pour obtenir un premier $6$. Comme l'exponentielle dont elle est la version discrète, elle n'a pas de mémoire. On l'utilise pour les temps d'attente en unités discrètes et pour la fiabilité d'un système qui peut tomber en panne à chaque cycle.
- **Hypergéométrique** $\mathcal{H}(N, K, n)$, avec $P(X = k) = \dfrac{\binom{K}{k}\binom{N-K}{n-k}}{\binom{N}{n}}$ et $E = \frac{nK}{N}$. *Contexte et application*&nbsp;: nombre d'objets d'un type donné quand on tire $n$ objets **sans remise** parmi $N$, dont $K$ sont du type voulu. Elle sert au contrôle de qualité, au loto, aux sondages sur de petites populations et à l'estimation d'effectifs par capture-recapture. Quand $N$ est très grand devant $n$, elle se confond avec la loi binomiale.
- **Binomiale négative** (nombre d'échecs avant le $r$-ième succès). *Contexte et application*&nbsp;: comptages plus dispersés que Poisson (variance supérieure à la moyenne), comme le nombre de cas dans une épidémie, les réclamations d'assurance ou les comptages en écologie.
- **Zipf** (loi de puissance discrète), avec $P(X = k) \propto \frac{1}{k^s}$. *Contexte et application*&nbsp;: la fréquence du $k$-ième mot le plus utilisé d'un texte décroît comme $\frac{1}{k}$, et la même loi décrit la taille des villes ou le trafic des sites web. Une loi de puissance a une queue épaisse&nbsp;: les valeurs extrêmes y sont bien plus fréquentes que dans une loi normale.
- **Benford**, avec $P(\text{premier chiffre} = d) = \log_{10}\big(1 + \frac{1}{d}\big)$, soit 30&nbsp;% pour le chiffre 1 et 5&nbsp;% pour le chiffre 9. *Contexte et application*&nbsp;: grandeurs qui s'étalent sur plusieurs ordres de grandeur (populations, prix, constantes physiques). Les comptables légistes s'en servent pour repérer les chiffres truqués, que l'on distribue spontanément de façon uniforme.

<details class="encadre">
<summary class="encadre-titre">Pourquoi le chiffre 1 est-il si fréquent&nbsp;? La loi de Benford sur une règle à calcul</summary>
<p>Sur une règle graduée en échelle logarithmique, comme celle d'une règle à calcul, les nombres de $1$ à $10$ ne sont pas régulièrement espacés&nbsp;: le nombre $x$ est placé à la distance $\log_{10} x$ de l'origine. Les nombres qui commencent par $1$ (de $1$ à $2$) occupent la portion $[0\,; \log_{10} 2]$, soit $30\ \%$ de la règle, et ceux qui commencent par $9$ seulement $\log_{10} 10 - \log_{10} 9 \approx 5\ \%$.</p>
<svg id="bf-svg" viewBox="0 0 460 120" role="img" aria-label="Une règle logarithmique de 1 à 10 découpée selon le premier chiffre : la portion des nombres commençant par 1 occupe 30 pour cent de la longueur, celle des nombres commençant par 9 moins de 5 pour cent." style="display:block;margin:0.5em auto;width:100%;max-width:460px;height:auto;"></svg>
<script>
(function () {
  var h = '', d, X0 = 20, L = 420;
  for (d = 1; d <= 9; d++) {
    var a = X0 + L * Math.log10(d), b = X0 + L * Math.log10(d + 1), pc = 100 * Math.log10(1 + 1 / d);
    h += '<rect x="' + a.toFixed(1) + '" y="30" width="' + (b - a).toFixed(1) + '" height="34" fill="' + (d % 2 ? '#004D80' : '#006C65') + '" fill-opacity="' + (0.65 - 0.05 * d) + '" stroke="#fff" stroke-width="1"/>';
    h += '<text x="' + ((a + b) / 2).toFixed(1) + '" y="52" font-size="13" text-anchor="middle" fill="#fff" font-family="Georgia,serif" font-weight="bold">' + d + '</text>';
    h += '<text x="' + ((a + b) / 2).toFixed(1) + '" y="' + (d % 2 ? 82 : 96) + '" font-size="11" text-anchor="middle" fill="#334155" font-family="Georgia,serif">' + pc.toFixed(1).replace('.', ',') + ' %</text>';
    h += '<text x="' + a.toFixed(1) + '" y="24" font-size="10.5" text-anchor="middle" fill="#64748B" font-family="Georgia,serif">' + d + '</text>';
  }
  h += '<text x="' + (X0 + L) + '" y="24" font-size="10.5" text-anchor="middle" fill="#64748B" font-family="Georgia,serif">10</text>';
  h += '<text x="230" y="116" font-size="11.5" text-anchor="middle" fill="#475569" font-family="Georgia,serif" font-style="italic">premier chiffre et proportion de la règle logarithmique qu\'il occupe</text>';
  document.getElementById('bf-svg').innerHTML = h;
})();
</script>
<p>Une grandeur qui s'étale sur plusieurs ordres de grandeur, comme la population des communes (de quelques dizaines à plusieurs millions d'habitants), a un logarithme qui se répartit à peu près uniformément sur la règle, une fois ramené entre $0$ et $1$ (on ne garde que la partie décimale du logarithme, car multiplier par $10$ ne change pas le premier chiffre). Son premier chiffre vaut donc $d$ avec la probabilité $\log_{10}(d + 1) - \log_{10} d = \log_{10}\big(1 + \frac{1}{d}\big)$.</p>
<p>Un argument de changement d'unité le confirme&nbsp;: exprimer des longueurs de fleuves en miles plutôt qu'en kilomètres multiplie tous les nombres par $0{,}62$, c'est-à-dire fait glisser toutes les valeurs le long de la règle logarithmique. Si la loi des premiers chiffres ne doit pas dépendre de l'unité choisie, la répartition sur la règle doit être invariante par glissement&nbsp;: c'est la loi uniforme, donc la loi de Benford. Simon Newcomb l'avait remarquée en 1881 en constatant que les premières pages des tables de logarithmes étaient plus usées que les dernières&nbsp;; Frank Benford l'a vérifiée en 1938 sur plus de ${20\,000}$ nombres de toutes origines.</p>
</details>

<details class="encadre">
<summary class="encadre-titre">Compter les chars d'assaut ennemis avec la loi uniforme</summary>
<p>Pendant la Seconde Guerre mondiale, les Alliés voulaient estimer la production allemande de chars. Les chars capturés portaient des numéros de série, attribués dans l'ordre de fabrication de $1$ à $N$. On peut voir les numéros observés comme un tirage au hasard, sans remise, dans la loi uniforme discrète sur $\lbrace 1, \dots, N \rbrace$, avec $N$ inconnu.</p>
<svg viewBox="0 0 460 105" role="img" aria-label="Les numéros observés découpent l'intervalle de 0 à N en morceaux qui ont en moyenne la même longueur ; le dernier morceau, après le plus grand numéro observé m, est inconnu et estimé par la longueur moyenne des autres." style="display:block;margin:0.5em auto;width:100%;max-width:460px;height:auto;">
<line x1="30" y1="55" x2="430" y2="55" stroke="#334155" stroke-width="1.6"/>
<line x1="345" y1="55" x2="430" y2="55" stroke="#970E53" stroke-width="3" stroke-dasharray="6 4"/>
<g fill="#004D80"><circle cx="95" cy="55" r="5"/><circle cx="170" cy="55" r="5"/><circle cx="260" cy="55" r="5"/><circle cx="345" cy="55" r="5"/></g>
<g stroke="#64748B" stroke-width="1"><line x1="30" y1="47" x2="30" y2="63"/><line x1="430" y1="47" x2="430" y2="63"/></g>
<g font-family="Georgia,serif" font-size="11.5" fill="#475569" text-anchor="middle" font-style="italic">
<text x="62" y="40">écart</text><text x="132" y="40">écart</text><text x="215" y="40">écart</text><text x="302" y="40">écart</text>
<text x="388" y="40" fill="#970E53">≈ m/k ?</text>
</g>
<g font-family="Georgia,serif" font-size="12" fill="#334155" text-anchor="middle">
<text x="30" y="80">0</text><text x="345" y="80">m</text><text x="430" y="80">N</text>
<text x="230" y="100" fill="#004D80">k numéros observés, le plus grand vaut m</text>
</g>
</svg>
<p>Les $k$ numéros observés découpent l'intervalle $[0, N]$ en $k + 1$ morceaux qui, par symétrie, ont tous la même longueur moyenne. Les $k$ premiers morceaux couvrent $[0, m]$, où $m$ est le plus grand numéro observé, et ont une longueur moyenne d'environ $\frac{m}{k}$&nbsp;: on estime le dernier morceau, invisible, par la même longueur. D'où l'estimation $N \approx m + \frac{m}{k} - 1$ (le $-1$ vient de ce que les numéros sont des entiers). Avec les numéros $19$, $40$, $42$ et $60$, on estime $N \approx 60 + 15 - 1 = 74$. Les statisticiens alliés estimaient ainsi une production d'environ $250$ chars par mois, quand les services de renseignement, d'après les témoignages, en annonçaient plus de ${1\,000}$&nbsp;; les archives allemandes ont donné raison aux statisticiens.</p>
</details>

<details class="encadre">
<summary class="encadre-titre">Monte-Carlo, 18 août 1913&nbsp;: le noir sort 26 fois de suite</summary>
<p>Ce soir-là, au casino de Monte-Carlo, la bille de la roulette tombe sur le noir $26$ fois de suite. Après une quinzaine de noirs, les joueurs se ruent sur le rouge, persuadés qu'il est «&nbsp;dû&nbsp;», et perdent des sommes considérables. La roue n'a pourtant pas de mémoire&nbsp;: à chaque lancer, le rouge a la même probabilité $\frac{18}{37}$, quoi qu'il soit sorti avant. Le nombre de lancers jusqu'au prochain rouge suit une loi géométrique, qui n'a pas de mémoire, comme la loi exponentielle. Une série de $26$ noirs avait certes une probabilité minuscule, $\left(\frac{18}{37}\right)^{26} \approx \frac{1}{137\,000\,000}$, mais une fois $15$ noirs sortis, celle d'en voir $11$ de plus n'est que $\left(\frac{18}{37}\right)^{11} \approx \frac{1}{2\,800}$, et la probabilité du rouge au coup suivant reste $\frac{18}{37}$. Croire le contraire s'appelle depuis l'<b>erreur du parieur</b>, ou sophisme de Monte-Carlo.</p>
</details>

<details class="exercice">
<summary class="exercice-titre">Le collectionneur de vignettes</summary>
<p>Chaque paquet de céréales contient une vignette parmi $6$ modèles, tous équiprobables. Combien de paquets faut-il acheter en moyenne pour avoir la collection complète&nbsp;?</p>
<details class="solution">
<summary>Solution</summary>
<p>Découpons l'attente en étapes. Quand on possède déjà $j$ modèles, un nouveau paquet apporte un modèle nouveau avec la probabilité $p_j = \frac{6 - j}{6}$&nbsp;: le nombre de paquets nécessaires pour passer à $j + 1$ modèles suit la loi géométrique $\mathcal{G}(p_j)$, d'espérance $\frac{6}{6 - j}$. Par linéarité de l'espérance, le nombre total de paquets a pour espérance</p>
$$\frac{6}{6} + \frac{6}{5} + \frac{6}{4} + \frac{6}{3} + \frac{6}{2} + \frac{6}{1} = 6\left(1 + \frac{1}{2} + \cdots + \frac{1}{6}\right) = 14{,}7.$$
<p>La dernière vignette coûte à elle seule $6$ paquets en moyenne, autant que les trois premières réunies&nbsp;: c'est la fin de la collection qui est longue. Avec $n$ modèles, l'espérance vaut $n\left(1 + \frac{1}{2} + \cdots + \frac{1}{n}\right) \approx n \ln n$&nbsp;: il faut en moyenne près de ${4\,200}$ vignettes pour remplir seul un album de $600$ vignettes, d'où l'intérêt des échanges.</p>
</details>
</details>

### Lois continues

- **Uniforme** sur $[a, b]$, avec $E = \frac{a+b}{2}$ et $V = \frac{(b-a)^2}{12}$. *Contexte et application*&nbsp;: aucune valeur n'est privilégiée. Pour une lecture d'instrument à $\pm\Delta$ près, l'incertitude-type vaut $\frac{\Delta}{\sqrt{3}}$ (voir <a href="../../stat/ecarttype/">écart-type expérimental</a>). C'est aussi la loi de départ de la simulation (voir <a href="../../stat/montecarlo/">Monte Carlo</a>).
- **Exponentielle** $\mathcal{E}(\Gamma)$, avec $E = \frac{1}{\Gamma}$. *Contexte et application*&nbsp;: temps d'attente entre deux événements d'un processus de Poisson, durée de vie sans vieillissement, désintégration radioactive, durée entre deux appels.
- **Gamma** (ou d'Erlang, pour un paramètre de forme entier $k$), avec $E = \frac{k}{\Gamma}$. *Contexte et application*&nbsp;: temps d'attente du $k$-ième événement d'un processus de Poisson, somme de $k$ exponentielles indépendantes. Files d'attente, fiabilité de systèmes avec $k$ étapes.
- **Normale** $\mathcal{N}(\mu, \sigma^2)$. *Contexte et application*&nbsp;: somme de nombreuses petites contributions indépendantes (théorème central limite), erreurs de mesure, grandeurs biologiques comme la taille.
- **Log-normale**&nbsp;: $\ln X$ suit une loi normale. *Contexte et application*&nbsp;: produit de nombreux facteurs aléatoires indépendants, ce qui rend positives et dissymétriques la taille de grains, les revenus, les durées de réparation, les concentrations de polluants.
- **Weibull** $\mathcal{W}(k, \lambda)$. *Contexte et application*&nbsp;: durées de vie et fiabilité. Avec $k < 1$, le risque de panne décroît avec l'âge (mortalité infantile), avec $k = 1$ on retrouve l'exponentielle, avec $k > 1$ il croît (usure). Elle décrit aussi la vitesse du vent, d'où son usage en énergie éolienne.
- **Khi-deux** $\chi^2(\nu)$&nbsp;: somme de $\nu$ carrés de variables normales centrées réduites indépendantes. *Contexte et application*&nbsp;: test d'adéquation de Pearson (une loi décrit-elle des données&nbsp;?), test d'indépendance, estimation d'une variance, et le $\chi^2$ qu'on minimise dans un ajustement par moindres carrés (voir <a href="../../stat/testhyp/">test d'hypothèse</a>).
- **Student** $t(\nu)$&nbsp;: rapport d'une normale à la racine d'un khi-deux normalisé. *Contexte et application*&nbsp;: moyenne d'un petit échantillon quand l'écart-type est inconnu, intervalles de confiance et tests sur de petits effectifs. Gosset l'a introduite en 1908 sous le pseudonyme de Student, pour le contrôle de qualité à la brasserie Guinness.
- **Cauchy** (ou de Lorentz). *Contexte et application*&nbsp;: rapport de deux variables normales centrées indépendantes, profil des raies spectrales élargies par la durée de vie des états, résonances. Elle n'a **ni espérance ni variance**&nbsp;: la moyenne de $n$ tirages suit la même loi qu'un seul tirage, et la moyenner n'améliore rien.
- **Maxwell-Boltzmann**. *Contexte et application*&nbsp;: dans un gaz à l'équilibre, chaque composante de la vitesse d'une molécule suit une loi normale de moyenne nulle et de variance $\frac{k_B T}{m}$, et la norme de la vitesse suit la loi de Maxwell. C'est le modèle de la distribution des vitesses moléculaires.
- **Pareto** (loi de puissance continue). *Contexte et application*&nbsp;: queue épaisse, comme la répartition des richesses (la règle des $80/20$), la taille des villes ou des entreprises.
- **Bêta** $\mathrm{Beta}(a, b)$, sur $[0, 1]$. *Contexte et application*&nbsp;: incertitude sur une proportion inconnue, mise à jour par la règle de Bayes (voir <a href="../../stat/bayes/">inférence bayésienne</a>).
- **Valeurs extrêmes** (Gumbel, Fréchet, Weibull). *Contexte et application*&nbsp;: loi du maximum d'un grand nombre de variables indépendantes, à la manière dont la loi normale décrit leur somme. Crues centennales, vents maximaux, séismes, dimensionnement d'ouvrages.
