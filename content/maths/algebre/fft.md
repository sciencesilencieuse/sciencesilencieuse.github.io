+++
title = "FFT et polynômes"
date = 2021-03-06T14:20:50+01:00
weight = 4
chapter = false
csscommun = ["maths.css", "maths-matrices.css"]
+++

<style>
.fa-tbl
{
    font-size: 0.82em;
    margin: 0.6em auto;
}
.fa-tbl td, .fa-tbl th
{
    padding: 0.25em 0.5em;
    white-space: nowrap;
}
.fa-tbl tr[data-k]
{
    cursor: pointer;
}
.fa-tbl tr.sel td
{
    background: #FDF3E1;
    color: #8A5208;
    font-weight: bold;
}
.fb-row
{
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.35em;
    margin: 0.5em auto 0.7em;
}
.fb-g
{
    display: flex;
    gap: 2px;
    padding: 2px;
    border: 2px solid;
    border-radius: 8px;
    background: #fff;
}
.fb-c
{
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-width: 2.3em;
    padding: 0.15em 0.1em;
    border-radius: 5px;
    color: #fff;
    line-height: 1.15;
}
.fb-c span
{
    font-size: 0.68em;
    opacity: 0.9;
    letter-spacing: 0.04em;
}
.cc-row
{
    display: flex;
    flex-wrap: nowrap;
    gap: 5px;
    justify-content: center;
    margin: 0.2em 0 0.5em;
}
.cc
{
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 2.2em;
    height: 2.2em;
    border-radius: 8px;
    font-family: Georgia, "Times New Roman", serif;
    font-style: italic;
}
@media (max-width: 520px)
{
    .cc
    {
        min-width: 0;
        width: 1.9em;
        height: 1.9em;
        font-size: 0.85em;
    }
    .cc-row
    {
        gap: 0.25em;
    }
}
.cc.p
{
    background: #DCE8F4;
    color: #004D80;
    border: 1px solid #9DB8D3;
}
.cc.i
{
    background: #FBE9CB;
    color: #8A5208;
    border: 1px solid #E3C48F;
}
.pi-wrap
{
    max-width: 40rem;
    margin: 0 auto;
}
.pi-deux
{
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.6em 2.2em;
}
.pi-fl
{
    color: #64748B;
    margin: 0.3em 0;
}
.pi-res
{
    background: #fff;
    border: 1px solid #E2E8F0;
    border-radius: 8px;
    padding: 0.3em 0.8em;
}
.arbre
{
    display: grid;
    gap: 6px;
    max-width: 40rem;
    margin: 0 auto;
}
.arbre-niv
{
    display: grid;
    grid-template-columns: 4.2em 1fr 8.5em;
    gap: 8px;
    align-items: center;
}
.arbre-l, .arbre-r
{
    font-size: 0.82em;
    color: #64748B;
    text-align: left;
}
.arbre-b
{
    display: flex;
    gap: 4px;
}
.arbre-c
{
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 2.2em;
    border-radius: 7px;
    border: 1px solid #9DB8D3;
    color: #004D80;
    font-weight: bold;
}
@media (max-width: 480px)
{
    .arbre-niv
    {
        grid-template-columns: 1fr;
    }
    .arbre-l, .arbre-r
    {
        text-align: center;
    }
}
.circuit
{
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 0.4em 0.5em;
}
.ci-b
{
    background: #EEF4FA;
    border: 2px solid #004D80;
    border-radius: 10px;
    padding: 0.4em 0.7em;
    max-width: 9em;
    color: #004D80;
    font-weight: bold;
    font-size: 0.92em;
}
.ci-f
{
    display: flex;
    flex-direction: column;
    align-items: center;
    color: #64748B;
    line-height: 1.15;
}
.ci-f span
{
    font-size: 1.6em;
}
.ci-f small
{
    font-size: 0.78em;
    text-align: center;
}
.n4
{
    margin: 0.5em auto;
}
.gr-tbl td, .gr-tbl th, .ht-tbl td, .ht-tbl th
{
    padding: 0.3em 0.8em;
}
.gr-chips
{
    display: flex;
    flex-wrap: wrap;
    gap: 0.4em;
    justify-content: center;
}
.gr-chip
{
    border: 1.5px solid;
    border-radius: 999px;
    padding: 0.1em 0.7em;
    cursor: pointer;
}
</style>

# Multiplication de polynômes et FFT

Comment multiplier efficacement deux polynômes&nbsp;? La question paraît élémentaire, et sa réponse a transformé le calcul numérique&nbsp;: elle est à l'origine de la transformée de Fourier rapide (FFT), l'un des algorithmes les plus utilisés au monde, présente dans les téléphones, l'imagerie médicale, la compression des sons et des images ou le calcul des décimales de $\pi$.

{{< youtube-plus id="wAfE1aXbq1I" ratio="16x9" width="800px" rounded=true shadow=true >}}

<script>
window.FFTJS = (function () {
  var plans = {};
  function plan(n) { var c = new Float64Array(n / 2), s = new Float64Array(n / 2), k; for (k = 0; k < n / 2; k++) { c[k] = Math.cos(2 * Math.PI * k / n); s[k] = Math.sin(2 * Math.PI * k / n); } return { c: c, s: s }; }
  function fft(re, im, inv) {
    var n = re.length, i, j, bit, t, k, p = plans[n] || (plans[n] = plan(n)), sg = inv ? -1 : 1;
    for (i = 1, j = 0; i < n; i++) { bit = n >> 1; for (; j & bit; bit >>= 1) { j ^= bit; } j ^= bit; if (i < j) { t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } }
    for (var len = 2; len <= n; len <<= 1) {
      var h = len >> 1, st = n / len;
      for (i = 0; i < n; i += len) {
        for (k = 0; k < h; k++) {
          var wr = p.c[k * st], wi = sg * p.s[k * st], u = i + k, v = u + h, xr = re[v] * wr - im[v] * wi, xi = re[v] * wi + im[v] * wr;
          re[v] = re[u] - xr; im[v] = im[u] - xi; re[u] += xr; im[u] += xi;
        }
      }
    }
    if (inv) { for (i = 0; i < n; i++) { re[i] /= n; im[i] /= n; } }
  }
  function naif(a, b) { var c = new Float64Array(a.length + b.length - 1), i, j; for (i = 0; i < a.length; i++) { for (j = 0; j < b.length; j++) { c[i + j] += a[i] * b[j]; } } return c; }
  function rapide(a, b) {
    var m = a.length + b.length - 1, n = 1, i; while (n < m) { n *= 2; }
    var ar = new Float64Array(n), ai = new Float64Array(n), br = new Float64Array(n), bi = new Float64Array(n);
    ar.set(a); br.set(b); fft(ar, ai, false); fft(br, bi, false);
    for (i = 0; i < n; i++) { var r = ar[i] * br[i] - ai[i] * bi[i]; ai[i] = ar[i] * bi[i] + ai[i] * br[i]; ar[i] = r; }
    fft(ar, ai, true); return ar.subarray(0, m);
  }
  function inverseBits(j, m) { var r = 0, i; for (i = 0; i < m; i++) { r = (r << 1) | ((j >> i) & 1); } return r; }
  function nb(x, d) { var s = (Math.abs(x) < Math.pow(10, -d) / 2 ? 0 : x).toFixed(d); if (/^-0(\.0+)?$/.test(s)) { s = s.slice(1); } return s.replace('.', ','); }
  function cx(re, im) {
    var r = nb(re, 2), i = nb(Math.abs(im), 2), zr = /^0(,0+)?$/.test(r), zi = /^0(,0+)?$/.test(i);
    if (zi) { return r.replace('-', '−'); }
    if (zr) { return (im < 0 ? '−' : '') + i + 'i'; }
    return r.replace('-', '−') + (im < 0 ? ' − ' : ' + ') + i + 'i';
  }
  function largeur(el) { var w = el.getBoundingClientRect().width || (el.parentNode && el.parentNode.getBoundingClientRect().width) || 320; return Math.round(Math.max(240, Math.min(w, 1000))); }
  return { larg: largeur, fft: fft, naif: naif, rapide: rapide, rev: inverseBits, nb: nb, cx: cx };
})();
</script>

<details class="encadre">
<summary class="encadre-titre">Une découverte faite deux fois (et oubliée une fois)</summary>
<p>La transformée de Fourier rapide est publiée en 1965 par James Cooley (IBM) et John Tukey (Princeton). Elle fait passer le calcul d'une transformée sur $N$ points de $N^2$ opérations à environ $N\log_2 N$&nbsp;: pour un million de points, $10^{12}$ opérations deviennent $2 \times 10^7$, soit $50\,000$ fois moins. Richard Garwin, conseiller scientifique du président Kennedy, y voit un moyen de traiter plus vite des signaux sismiques pour détecter des essais nucléaires, et presse Cooley de la programmer.</p>
<p>Le principe est pourtant plus ancien. Gauss l'avait trouvé vers 1805 pour calculer l'orbite d'astéroïdes à partir d'observations (c'est le même Gauss que celui de Cérès), mais son calcul est resté dans ses papiers, en latin, et n'a été publié qu'après sa mort.</p>
</details>

## Multiplier, c'est additionner des diagonales

<p>Pour multiplier $123$ par $456$, on écrit tous les produits d'un chiffre du premier par un chiffre du second, puis on additionne le long des diagonales. Les chiffres de $123$ et de $456$, lus de droite à gauche, sont les coefficients des polynômes $A(x) = 3 + 2x + x^2$ et $B(x) = 6 + 5x + 4x^2$&nbsp;: un nombre écrit en base $10$ est un polynôme évalué en $x = 10$. Dans la figure, les cases d'une même diagonale ont la même couleur.</p>

<div class="fig">
<div class="fig-titre">Multiplier, c'est additionner des diagonales</div>
<p class="fig-ctl">Coefficients de $A$ ($a_0$, $a_1$, $a_2$, $a_3$)&nbsp;:<br><span class="coef"><input type="number" id="gr-a0" value="3" step="1" aria-label="a0"></span><span class="coef"><input type="number" id="gr-a1" value="2" step="1" aria-label="a1"></span><span class="coef"><input type="number" id="gr-a2" value="1" step="1" aria-label="a2"></span><span class="coef"><input type="number" id="gr-a3" value="0" step="1" aria-label="a3"></span></p>
<p class="fig-ctl">Coefficients de $B$ ($b_0$, $b_1$, $b_2$, $b_3$)&nbsp;:<br><span class="coef"><input type="number" id="gr-b0" value="6" step="1" aria-label="b0"></span><span class="coef"><input type="number" id="gr-b1" value="5" step="1" aria-label="b1"></span><span class="coef"><input type="number" id="gr-b2" value="4" step="1" aria-label="b2"></span><span class="coef"><input type="number" id="gr-b3" value="0" step="1" aria-label="b3"></span></p>
<div style="overflow-x:auto"><table class="tbl gr-tbl" id="gr-tbl"></table></div>
<p class="fig-val" id="gr-val"></p>
<p class="fig-val note">Chaque case contient le produit $a_j b_k$. Les cases d'une même couleur sont sur une même diagonale ($j + k$ constant)&nbsp;: leur somme est le coefficient $c_m$ du produit. Cliquer sur une diagonale pour la mettre en évidence.</p>
</div>
<script>
(function () {
  var ids = ['a0', 'a1', 'a2', 'a3', 'b0', 'b1', 'b2', 'b3'], el = {}, tbl = document.getElementById('gr-tbl'), val = document.getElementById('gr-val'), sel = -1;
  var COL = ['#DCE8F4', '#FBE9CB', '#F6DCE8', '#DDEFE5', '#E7E0F4', '#F3E6D0', '#E2E8F0'], FORT = ['#004D80', '#C2770B', '#970E53', '#006C65', '#6B4FA0', '#8A5208', '#475569'];
  ids.forEach(function (k) { el[k] = document.getElementById('gr-' + k); });
  function lire(p) { var r = [], i, v; for (i = 0; i < 4; i++) { v = parseFloat(el[p + i].value); r.push(isFinite(v) ? v : 0); } return r; }
  function nb(x) { return String(Math.round(x * 100) / 100).replace('.', ',').replace('-', '−'); }
  function maj() {
    var a = lire('a'), b = lire('b'), c = [0, 0, 0, 0, 0, 0, 0], j, k, h = '<tr><th><i>a</i><sub>j</sub> \\ <i>b</i><sub>k</sub></th>';
    for (k = 0; k < 4; k++) { h += '<th>' + nb(b[k]) + '</th>'; }
    h += '</tr>';
    for (j = 0; j < 4; j++) {
      h += '<tr><th>' + nb(a[j]) + '</th>';
      for (k = 0; k < 4; k++) { var m = j + k, p = a[j] * b[k]; c[m] += p; h += '<td style="background:' + (sel < 0 || sel === m ? COL[m] : '#F8FAFC') + ';color:' + (sel < 0 || sel === m ? FORT[m] : '#94A3B8') + ';cursor:pointer" data-m="' + m + '">' + nb(p) + '</td>'; }
      h += '</tr>';
    }
    tbl.innerHTML = h;
    var s = '<div class="gr-chips">';
    for (k = 0; k < 7; k++) { s += '<span class="gr-chip" data-m="' + k + '" style="background:' + COL[k] + ';color:' + FORT[k] + ';border-color:' + FORT[k] + (sel === k ? ';box-shadow:0 0 0 3px ' + FORT[k] : '') + '"><i>c</i><sub>' + k + '</sub> = ' + nb(c[k]) + '</span>'; }
    s += '</div>';
    var A10 = a[0] + 10 * a[1] + 100 * a[2] + 1000 * a[3], B10 = b[0] + 10 * b[1] + 100 * b[2] + 1000 * b[3], C10 = c.reduce(function (t, v, i) { return t + v * Math.pow(10, i); }, 0);
    s += '<div style="margin-top:0.5em">Le produit est $A(x)B(x) = ' + c.map(function (v, i) { return v ? nb(v) + (i ? 'x' + (i > 1 ? '^' + i : '') : '') : null; }).filter(function (t) { return t; }).join(' + ').replace(/\+ −/g, '- ') + '$. En $x = 10$&nbsp;: $A(10) \\times B(10) = ' + nb(A10) + ' \\times ' + nb(B10) + ' = ' + nb(C10) + '$ (les retenues de l\'école servent à écrire $C(10)$ en chiffres).</div>';
    val.innerHTML = s;
    if (window.MathJax && MathJax.typesetPromise) { MathJax.typesetPromise([val]).catch(function () {}); }
  }
  function choisir(e) { var t = e.target; while (t && t !== document && !(t.getAttribute && t.getAttribute('data-m') !== null)) { t = t.parentNode; } if (t && t.getAttribute) { var m = +t.getAttribute('data-m'); sel = sel === m ? -1 : m; maj(); } }
  tbl.addEventListener('click', choisir); val.addEventListener('click', choisir);
  ids.forEach(function (k) { el[k].addEventListener('input', maj); });
  maj();
})();
</script>

<p>La diagonale numéro $m$ rassemble les produits $a_j b_k$ avec $j + k = m$&nbsp;; sa somme est le coefficient de $x^m$ dans le produit. L'algorithme de l'école ajoute ensuite les retenues, c'est-à-dire qu'il écrit en chiffres le nombre $C(10) = 18 + 270 + 2800 + 13\,000 + 40\,000 = 56\,088$.</p>

<div class="bloc bloc-def">
<div class="bloc-titre">Produit de polynômes et convolution</div>
<p>Soit $A(x) = \sum_{j=0}^{n-1} a_j x^j$ et $B(x) = \sum_{k=0}^{n-1} b_k x^k$. Le produit $A(x)B(x) = \sum_{m=0}^{2n-2} c_m x^m$ a pour coefficients</p>
<p style="text-align:center">$c_m = \sum_{j + k = m} a_j b_k.$</p>
<p>La suite $(c_m)$ est la <b>convolution</b> des suites $(a_j)$ et $(b_k)$, notée $a * b$.</p>
</div>

<p>La même opération, avec une intégrale à la place de la somme, décrit les flous, les échos et la résonance. La page sur les <a href="../green/#convolution">fonctions de Green</a> la construit à partir d'exemples de physique.</p>

<p>Le tableau compte $n \times n$ cases, donc $n^2$ multiplications&nbsp;: un million pour deux polynômes de $1\,000$ coefficients, mille milliards pour deux nombres de un million de chiffres. Peut-on faire beaucoup mieux&nbsp;?</p>

## Deux manières de décrire un polynôme

<p>Un polynôme de degré $1$ est une droite, et deux points la déterminent. Un polynôme de degré $2$ est une parabole, et trois points la déterminent. En général, <b>un polynôme de degré inférieur à $N$ est déterminé par ses valeurs en $N$ points distincts</b>. En effet, si deux tels polynômes avaient les mêmes valeurs en ces $N$ points, leur différence, de degré inférieur à $N$, aurait $N$ racines, donc serait nulle. Un polynôme se décrit ainsi de deux façons&nbsp;: par ses $N$ coefficients, ou par ses valeurs en $N$ points, ses «&nbsp;échantillons&nbsp;».</p>

<p>La seconde description rend le produit presque gratuit&nbsp;: <b>la hauteur de $AB$ en un point est le produit des hauteurs de $A$ et de $B$ en ce point</b>. Il suffit de multiplier les échantillons deux à deux, à condition d'en avoir assez pour déterminer le produit, qui a un degré plus grand.</p>

<div class="fig">
<div class="fig-titre">Multiplier les hauteurs</div>
<div class="ctl-grid2">
<p class="fig-ctl"><label for="ht-a0">$a_0$&nbsp;: <span id="ht-a0v" class="badge"></span></label><input type="range" id="ht-a0" min="-2" max="2" step="0.25" value="1"></p>
<p class="fig-ctl"><label for="ht-a1">$a_1$&nbsp;: <span id="ht-a1v" class="badge"></span></label><input type="range" id="ht-a1" min="-2" max="2" step="0.25" value="1"></p>
<p class="fig-ctl"><label for="ht-a2">$a_2$&nbsp;: <span id="ht-a2v" class="badge"></span></label><input type="range" id="ht-a2" min="-2" max="2" step="0.25" value="0.5"></p>
<p class="fig-ctl"><label for="ht-b0">$b_0$&nbsp;: <span id="ht-b0v" class="badge"></span></label><input type="range" id="ht-b0" min="-2" max="2" step="0.25" value="-1"></p>
<p class="fig-ctl"><label for="ht-b1">$b_1$&nbsp;: <span id="ht-b1v" class="badge"></span></label><input type="range" id="ht-b1" min="-2" max="2" step="0.25" value="0.5"></p>
<p class="fig-ctl"><label for="ht-b2">$b_2$&nbsp;: <span id="ht-b2v" class="badge"></span></label><input type="range" id="ht-b2" min="-2" max="2" step="0.25" value="1"></p>
</div>
<svg id="ht-svg" data-adapt="1" viewBox="0 0 480 300" role="img" aria-label="Les courbes de deux polynômes de degré 2 et de leur produit, avec cinq points d'échantillonnage"></svg>
<div style="overflow-x:auto"><table class="tbl ht-tbl" id="ht-tbl"></table></div>
<div class="reserve fixe"><p class="fig-val" id="ht-val"></p><p class="fig-val" aria-hidden="true">Coefficients du produit (par la règle des diagonales)&nbsp;: $AB = -0,25 - 0,87x + 0,25x^2 + 1,25x^3 + 0,25x^4$.</p></div>
<p class="fig-val note"><span style="color:#004D80">●</span> $A$ &nbsp; <span style="color:#C2770B">●</span> $B$ &nbsp; <span style="color:#970E53">●</span> $AB$. En chaque abscisse, la hauteur de $AB$ est le produit des hauteurs de $A$ et de $B$. Le produit est de degré $4$&nbsp;: cinq points suffisent à le déterminer.</p>
</div>
<script>
(function () {
  var ids = ['a0', 'a1', 'a2', 'b0', 'b1', 'b2'], el = {}, svg = document.getElementById('ht-svg'), tbl = document.getElementById('ht-tbl'), val = document.getElementById('ht-val'), PTS = [-2, -1, 0, 1, 2];
  ids.forEach(function (k) { el[k] = document.getElementById('ht-' + k); });
  function larg(e) { var w = e.getBoundingClientRect().width || (e.parentNode && e.parentNode.getBoundingClientRect().width) || 320; return Math.round(Math.max(240, Math.min(w, 1000))); }
  function nb(x, d) { return (Math.round(x * 100) / 100).toFixed(d === undefined ? 2 : d).replace('.', ',').replace('-', '−').replace(/,00$/, '').replace(/(,\d)0$/, '$1'); }
  function ev(c, x) { return c[0] + c[1] * x + c[2] * x * x; }
  function maj() {
    var a = ['a0', 'a1', 'a2'].map(function (k) { return +el[k].value; }), b = ['b0', 'b1', 'b2'].map(function (k) { return +el[k].value; }), W = larg(svg), H = Math.round(Math.max(220, Math.min(340, W * 0.52))), i, j;
    ids.forEach(function (k) { document.getElementById('ht-' + k + 'v').textContent = nb(+el[k].value); });
    var c = [0, 0, 0, 0, 0]; for (i = 0; i < 3; i++) { for (j = 0; j < 3; j++) { c[i + j] += a[i] * b[j]; } }
    var X0 = 36, Y0 = 10, Wp = W - X0 - 14, Hp = H - Y0 - 26, XM = 2.4, YM = 8;
    function X(x) { return X0 + Wp * (x + XM) / (2 * XM); }
    function Y(y) { return Y0 + Hp * (1 - (y + YM) / (2 * YM)); }
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    var o = '<defs><clipPath id="ht-cl"><rect x="' + X0 + '" y="' + Y0 + '" width="' + Wp + '" height="' + Hp + '"/></clipPath></defs><rect x="' + X0 + '" y="' + Y0 + '" width="' + Wp + '" height="' + Hp + '" rx="8" fill="#FCFDFF" stroke="#D5DFEA"/>';
    for (i = -2; i <= 2; i++) { o += '<line x1="' + X(i).toFixed(1) + '" y1="' + Y0 + '" x2="' + X(i).toFixed(1) + '" y2="' + (Y0 + Hp) + '" stroke="' + (i === 0 ? '#94A3B8' : '#EEF2F7') + '"/><text x="' + X(i).toFixed(1) + '" y="' + (Y0 + Hp + 15) + '" text-anchor="middle" font-size="11.5" fill="#64748B">' + String(i).replace('-', '−') + '</text>'; }
    for (i = -8; i <= 8; i += 4) { o += '<line x1="' + X0 + '" y1="' + Y(i).toFixed(1) + '" x2="' + (X0 + Wp) + '" y2="' + Y(i).toFixed(1) + '" stroke="' + (i === 0 ? '#94A3B8' : '#EEF2F7') + '"/><text x="' + (X0 - 5) + '" y="' + (Y(i) + 4).toFixed(1) + '" text-anchor="end" font-size="11.5" fill="#64748B">' + String(i).replace('-', '−') + '</text>'; }
    function courbe(f, col, w) { var d = '', x; for (x = -XM; x <= XM + 1e-9; x += 0.05) { d += (d ? 'L' : 'M') + X(x).toFixed(1) + ',' + Y(f(x)).toFixed(1); } return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + w + '" clip-path="url(#ht-cl)" stroke-linejoin="round"/>'; }
    o += courbe(function (x) { return ev(a, x); }, '#004D80', 2) + courbe(function (x) { return ev(b, x); }, '#C2770B', 2) + courbe(function (x) { return c[0] + c[1] * x + c[2] * x * x + c[3] * x * x * x + c[4] * x * x * x * x; }, '#970E53', 3.2);
    PTS.forEach(function (x) {
      o += '<line x1="' + X(x).toFixed(1) + '" y1="' + Y0 + '" x2="' + X(x).toFixed(1) + '" y2="' + (Y0 + Hp) + '" stroke="#64748B" stroke-dasharray="3 4" opacity="0.55"/>';
      [[ev(a, x), '#004D80', 4], [ev(b, x), '#C2770B', 4], [ev(a, x) * ev(b, x), '#970E53', 5.5]].forEach(function (q) { if (Math.abs(q[0]) <= YM) { o += '<circle cx="' + X(x).toFixed(1) + '" cy="' + Y(q[0]).toFixed(1) + '" r="' + q[2] + '" fill="' + q[1] + '" stroke="#fff" stroke-width="1.6"/>'; } });
    });
    svg.innerHTML = o;
    var t = '<tr><th>$x$</th>' + PTS.map(function (x) { return '<td>' + String(x).replace('-', '−') + '</td>'; }).join('') + '</tr><tr><th style="color:#004D80">$A(x)$</th>' + PTS.map(function (x) { return '<td>' + nb(ev(a, x)) + '</td>'; }).join('') + '</tr><tr><th style="color:#C2770B">$B(x)$</th>' + PTS.map(function (x) { return '<td>' + nb(ev(b, x)) + '</td>'; }).join('') + '</tr><tr><th style="color:#970E53">$A(x) \\times B(x)$</th>' + PTS.map(function (x) { return '<td style="font-weight:bold;color:#970E53">' + nb(ev(a, x) * ev(b, x)) + '</td>'; }).join('') + '</tr>';
    tbl.innerHTML = t;
    val.innerHTML = 'Coefficients du produit (par la règle des diagonales)&nbsp;: $AB = ' + c.map(function (v, i) { return nb(v) + (i ? 'x' + (i > 1 ? '^' + i : '') : ''); }).join(' + ').replace(/\+ −/g, '- ') + '$.';
    if (window.MathJax && MathJax.typesetPromise) { MathJax.typesetPromise([tbl, val]).catch(function () {}); }
  }
  ids.forEach(function (k) { el[k].addEventListener('input', maj); });
  (function (iw) { window.addEventListener('resize', function () { if (window.innerWidth !== iw) { iw = window.innerWidth; maj(); } }); })(window.innerWidth);
  maj();
})();
</script>

<p>D'où un trajet en trois étapes&nbsp;:</p>

<ol>
<li><b>évaluer</b> $A$ et $B$ en $N$ points, avec $N$ supérieur au degré du produit&nbsp;;</li>
<li><b>multiplier</b> les valeurs deux à deux ($N$ multiplications)&nbsp;;</li>
<li><b>interpoler</b>&nbsp;: retrouver les coefficients du produit à partir de ses valeurs.</li>
</ol>

<p>Le piège est le coût des étapes 1 et 3. Évaluer un polynôme de $N$ coefficients en un point coûte $N$ opérations (c'est la méthode de Horner), donc $N^2$ pour $N$ points&nbsp;: rien n'est gagné. Tout dépend du choix des points.</p>

## Évaluer par paires&nbsp;: $x$ et $-x$

<p>Pour obtenir deux valeurs à la fois, séparons les puissances paires et impaires de $x$. Par exemple, $1 + 2x + 3x^2 + 4x^3 = (1 + 3x^2) + x\,(2 + 4x^2)$. En général,</p>

<p style="text-align:center">$A(x) = A_p(x^2) + x\,A_i(x^2),$</p>

<p>où $A_p(y) = a_0 + a_2 y + a_4 y^2 + \dots$ et $A_i(y) = a_1 + a_3 y + a_5 y^2 + \dots$ sont deux polynômes deux fois plus courts. Remplacer $x$ par $-x$ ne change pas $x^2$ et change le signe du second terme&nbsp;:</p>

<p style="text-align:center">$A(x) = A_p(x^2) + x\,A_i(x^2), \qquad A(-x) = A_p(x^2) - x\,A_i(x^2).$</p>

<p>Les deux valeurs $A(x)$ et $A(-x)$ coûtent donc une évaluation de $A_p$ et une de $A_i$ en un même point $y = x^2$, plus une multiplication et deux additions.</p>

<div class="schema"><div class="pi-wrap"><div class="la-titre">les 8 coefficients de $A$</div><div class="cc-row"><span class="cc p">a₀</span><span class="cc i">a₁</span><span class="cc p">a₂</span><span class="cc i">a₃</span><span class="cc p">a₄</span><span class="cc i">a₅</span><span class="cc p">a₆</span><span class="cc i">a₇</span></div><div class="pi-fl">↙ indices pairs &nbsp;&nbsp;&nbsp;&nbsp; indices impairs ↘</div><div class="pi-deux"><div><div class="la-titre">$A_p$ : 4 coefficients</div><div class="cc-row"><span class="cc p">a₀</span><span class="cc p">a₂</span><span class="cc p">a₄</span><span class="cc p">a₆</span></div></div><div><div class="la-titre">$A_i$ : 4 coefficients</div><div class="cc-row"><span class="cc i">a₁</span><span class="cc i">a₃</span><span class="cc i">a₅</span><span class="cc i">a₇</span></div></div></div><div class="pi-fl">↓ on évalue chacun en $y = x^2$</div><div class="pi-deux"><div class="pi-res">$A(x) = A_p(x^2) + x\,A_i(x^2)$</div><div class="pi-res">$A(-x) = A_p(x^2) - x\,A_i(x^2)$</div></div></div><p class="schema-cap">Un polynôme de 8 coefficients se coupe en deux polynômes de 4 coefficients. Les mêmes deux évaluations $A_p(x^2)$ et $A_i(x^2)$ servent à calculer la valeur de $A$ en $x$ <i>et</i> en $-x$.</p></div>

<p>Si les $N$ points sont choisis par paires $\pm x$, évaluer $A$ en $N$ points revient à évaluer deux polynômes moitié moins longs en $N/2$ points seulement&nbsp;: deux problèmes de taille $N/2$ au lieu d'un de taille $N$. On peut recommencer, à condition que les $N/2$ points $x^2$ forment eux aussi des paires $\pm y$.</p>

<p>Quels ensembles de points ont cette propriété jusqu'au bout&nbsp;? Cherchons-les à rebours. Deux points $\{1, -1\}$&nbsp;: leurs carrés se réduisent à $\{1\}$, on s'arrête. Quatre points $\{\pm a, \pm b\}$&nbsp;: leurs carrés $a^2$ et $b^2$ doivent former une paire, donc $b^2 = -a^2$, soit $b = \mathrm{i}a$&nbsp;; avec $a = 1$, c'est $\{1, \mathrm{i}, -1, -\mathrm{i}\}$. Huit points&nbsp;: leurs carrés doivent être ces quatre-là, donc les huit points sont les racines carrées de $1, \mathrm{i}, -1, -\mathrm{i}$. À chaque étape, on retrouve les <b>racines $N$-ièmes de l'unité</b> $\omega^k$, avec $\omega = \mathrm{e}^{2\mathrm{i}\pi/N}$&nbsp;: élever au carré double l'angle, $\omega^k \mapsto \omega^{2k}$, et les $N$ points se replient en $N/2$ points, chacun atteint par deux points opposés.</p>

<div class="fig">
<div class="fig-titre">Élever au carré les racines de l'unité</div>
<p class="fig-ctl"><button type="button" id="cr-s">Élever au carré</button><button type="button" id="cr-r">Revenir au début</button></p>
<svg id="cr-svg" data-adapt="1" viewBox="0 0 400 300" role="img" aria-label="Les huit racines huitièmes de l'unité sur le cercle unité, et ce qu'elles deviennent quand on les élève au carré"></svg>
<p class="fig-val" id="cr-val"></p>
<p class="fig-val note">Élever un nombre complexe de module $1$ au carré <b>double son angle</b>. Les points se replient donc sur le cercle&nbsp;: deux points opposés ($z$ et $-z$) ont le même carré. Un nombre sur un point indique combien des huit points de départ s'y trouvent.</p>
</div>
<script>
(function () {
  var svg = document.getElementById('cr-svg'), val = document.getElementById('cr-val'), N = 8, n = 0, u = 0, anim = false;
  function larg(e) { var w = e.getBoundingClientRect().width || (e.parentNode && e.parentNode.getBoundingClientRect().width) || 320; return Math.round(Math.max(240, Math.min(w, 1000))); }
  var CH = ['#004D80', '#C2770B', '#970E53', '#006C65', '#6B4FA0', '#8A5208', '#B4234B', '#475569'];
  function dessiner() {
    var W = larg(svg), H = Math.round(Math.max(240, Math.min(380, W * 0.6))), R = Math.min(W * 0.32, H * 0.4), cx = W / 2, cy = H / 2, h = '', k, groupes = {}, fac = Math.pow(2, n) * (1 + u);
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    h += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#FCFDFF" stroke="#94A3B8" stroke-width="1.6"/><line x1="' + (cx - R - 14) + '" y1="' + cy + '" x2="' + (cx + R + 14) + '" y2="' + cy + '" stroke="#E2E8F0"/><line x1="' + cx + '" y1="' + (cy - R - 14) + '" x2="' + cx + '" y2="' + (cy + R + 14) + '" stroke="#E2E8F0"/>';
    for (k = 0; k < N; k++) {
      var th = 2 * Math.PI * k / N * fac, x = cx + R * Math.cos(th), y = cy - R * Math.sin(th), key = (((th / (2 * Math.PI)) % 1) + 1) % 1; key = Math.round(key * 1000) / 1000 % 1;
      (groupes[key] = groupes[key] || []).push([k, x, y, th]);
      if (u > 0 && u < 1) { var th0 = 2 * Math.PI * k / N * Math.pow(2, n); h += '<line x1="' + (cx + R * Math.cos(th0)).toFixed(1) + '" y1="' + (cy - R * Math.sin(th0)).toFixed(1) + '" x2="' + x.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="' + CH[k] + '" stroke-opacity="0.25"/>'; }
    }
    Object.keys(groupes).forEach(function (g) {
      var G = groupes[g], p = G[0], m = G.length;
      if (m > 1 && !anim) { h += '<circle cx="' + p[1].toFixed(1) + '" cy="' + p[2].toFixed(1) + '" r="' + (13 + 2 * m) + '" fill="#fff" stroke="#94A3B8" stroke-dasharray="3 3"/>'; }
      G.forEach(function (q, i) { h += '<circle cx="' + q[1].toFixed(1) + '" cy="' + q[2].toFixed(1) + '" r="' + (9 - (anim ? 0 : i * 1.6)) + '" fill="' + CH[q[0]] + '" stroke="#fff" stroke-width="1.5"/>'; });
      if (!anim) {
        var lab = m > 1 ? '×' + m : '', lx = p[1] + (p[1] - cx) / R * 22, ly = p[2] + (p[2] - cy) / R * 22 + 4;
        h += '<text x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="middle" font-size="13" fill="#334155" font-weight="bold">' + lab + '</text>';
      }
    });
    if (n === 0 && !anim) { for (k = 0; k < N; k++) { var t0 = 2 * Math.PI * k / N, lx0 = cx + (R + 24) * Math.cos(t0), ly0 = cy - (R + 24) * Math.sin(t0); h += '<text x="' + lx0.toFixed(1) + '" y="' + (ly0 + 4).toFixed(1) + '" text-anchor="middle" font-size="12.5" fill="#475569" font-family="Georgia,serif" font-style="italic">ω<tspan font-size="9" dy="-5">' + k + '</tspan></text>'; } }
    svg.innerHTML = h;
    var mots = ['8 points distincts&nbsp;: les racines huitièmes de l\'unité. Un carré double chaque angle.', 'Après un carré&nbsp;: 4 points distincts (les racines quatrièmes), chacun atteint par 2 des 8 points de départ.', 'Après deux carrés&nbsp;: 2 points distincts, $1$ et $-1$, chacun atteint par 4 points.', 'Après trois carrés&nbsp;: un seul point, le nombre $1$, atteint par les 8 points.'];
    val.innerHTML = anim ? 'Chaque angle double…' : mots[Math.min(n, 3)];
    if (window.MathJax && MathJax.typesetPromise && !anim) { MathJax.typesetPromise([val]).catch(function () {}); }
    document.getElementById('cr-s').disabled = anim || n >= 3;
  }
  document.getElementById('cr-s').addEventListener('click', function () { if (anim || n >= 3) { return; } anim = true; u = 0; var t0 = null; requestAnimationFrame(function f(t) { if (t0 === null) { t0 = t; } u = Math.min(1, (t - t0) / 900); u = u * u * (3 - 2 * u); if (u < 1) { dessiner(); requestAnimationFrame(f); } else { n++; u = 0; anim = false; dessiner(); } }); });
  document.getElementById('cr-r').addEventListener('click', function () { if (!anim) { n = 0; u = 0; dessiner(); } });
  (function (iw) { window.addEventListener('resize', function () { if (window.innerWidth !== iw) { iw = window.innerWidth; dessiner(); } }); })(window.innerWidth);
  dessiner();
})();
</script>

<p>Évaluer un polynôme en les $N$ racines $N$-ièmes de l'unité est ce que l'on appelle la transformée de Fourier discrète (voir la page <a href="../../complexes/plan/#racines-de-lunité">Le plan complexe</a> pour les racines de l'unité).</p>

<div class="bloc bloc-def">
<div class="bloc-titre">Transformée de Fourier discrète</div>
<p>La <b>transformée de Fourier discrète</b> (TFD) du vecteur $a = (a_0, \dots, a_{N-1})$ est le vecteur $\hat{a}$ de coordonnées</p>
<p style="text-align:center">$\hat{a}_k = A(\omega^k) = \sum_{j=0}^{N-1} a_j\,\omega^{jk}, \qquad \hat{a} = F_N\,a, \quad F_N = (\omega^{jk})_{0 \leq j, k \leq N-1}.$</p>
</div>

<p>Reste à retrouver les coefficients à partir des valeurs (l'étape 3). La matrice $F_N$ a une propriété remarquable&nbsp;: son inverse s'écrit presque comme elle-même.</p>

<div class="bloc bloc-theo">
<div class="bloc-titre">Inversion de la TFD</div>
<p>$F_N^{-1} = \dfrac{1}{N}\,\overline{F_N}$, c'est-à-dire $a_j = \dfrac{1}{N} \sum_{k=0}^{N-1} \hat{a}_k\,\omega^{-jk}$. La matrice $F_N / \sqrt{N}$ est <b>unitaire</b>.</p>
</div>

<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>
<p>Le coefficient $(j, l)$ du produit $\overline{F_N} F_N$ est $\sum_{k} \omega^{-jk}\omega^{kl} = \sum_{k=0}^{N-1} \left(\omega^{l - j}\right)^k$. Si $l = j$, c'est $N$. Sinon, $q = \omega^{l-j} \neq 1$ vérifie $q^N = 1$, et la somme géométrique vaut $\frac{q^N - 1}{q - 1} = 0$. Donc $\overline{F_N} F_N = N\,I$. $\square$</p>
</div>

<p>Interpoler est donc aussi simple qu'évaluer&nbsp;: on applique la même transformation, avec $\overline{\omega}$ à la place de $\omega$, puis on divise par $N$.</p>

## L'algorithme&nbsp;: couper en deux, encore et encore

<p>Évaluer en les $N$ racines de l'unité se fait donc récursivement&nbsp;: couper les coefficients en indices pairs et impairs, évaluer chaque moitié en les $N/2$ racines de l'unité (le même problème, deux fois plus petit), puis recombiner avec les formules en $\pm$, que l'on appelle des <b>papillons</b>. Quand il ne reste qu'un coefficient, il n'y a rien à faire&nbsp;: la valeur d'un polynôme constant est cette constante.</p>

<p>Voici l'algorithme à la main pour $N = 4$ et $A(x) = 1 + 2x + 3x^2$, de coefficients $(1, 2, 3, 0)$.</p>

<div class="schema">
<table class="tbl n4">
<tr><th></th><th style="color:#004D80">indices pairs&nbsp;: $A_p$</th><th style="color:#C2770B">indices impairs&nbsp;: $A_i$</th></tr>
<tr><th>coefficients</th><td>$(1, 3)$</td><td>$(2, 0)$</td></tr>
<tr><th>valeurs en $1$ et $-1$</th><td>$1 + 3 = 4$ et $1 - 3 = -2$</td><td>$2 + 0 = 2$ et $2 - 0 = 2$</td></tr>
</table>
<table class="tbl n4">
<tr><th>point $\omega^k$</th><th>$A_p(\omega^{2k})$</th><th>poids $\omega^k$</th><th>$A_i(\omega^{2k})$</th><th>$A(\omega^k)$</th></tr>
<tr><td>$1$</td><td>$4$</td><td>$1$</td><td>$2$</td><td>$4 + 1 \times 2 = 6$</td></tr>
<tr><td>$\mathrm{i}$</td><td>$-2$</td><td>$\mathrm{i}$</td><td>$2$</td><td>$-2 + 2\mathrm{i}$</td></tr>
<tr><td>$-1$</td><td>$4$</td><td>$1$</td><td>$2$</td><td>$4 - 1 \times 2 = 2$</td></tr>
<tr><td>$-\mathrm{i}$</td><td>$-2$</td><td>$\mathrm{i}$</td><td>$2$</td><td>$-2 - 2\mathrm{i}$</td></tr>
</table>
<p class="schema-cap">Le polynôme $A(x) = 1 + 2x + 3x^2$ (coefficients $(1, 2, 3, 0)$) en les quatre racines quatrièmes de l'unité. Les lignes $1$ et $-1$ (et de même $\mathrm{i}$ et $-\mathrm{i}$) réutilisent les mêmes nombres $4$ et $2$ avec un signe opposé&nbsp;: c'est le papillon.</p></div>

<p>Pour $N = 8$, le découpage se fait trois fois. Chaque niveau de l'arbre coûte de l'ordre de $N$ opérations (les recombinaisons), et il y a $\log_2 N$ niveaux.</p>

<div class="schema"><div class="arbre"><div class="arbre-niv"><span class="arbre-l">niveau 0</span><div class="arbre-b"><span class="arbre-c" style="flex:1;background:#DCE8F4">8</span></div><span class="arbre-r">recombiner 8 valeurs</span></div><div class="arbre-niv"><span class="arbre-l">niveau 1</span><div class="arbre-b"><span class="arbre-c" style="flex:1;background:#C9DDF2">4</span><span class="arbre-c" style="flex:1;background:#C9DDF2">4</span></div><span class="arbre-r">2 × recombiner 4 valeurs</span></div><div class="arbre-niv"><span class="arbre-l">niveau 2</span><div class="arbre-b"><span class="arbre-c" style="flex:1;background:#FBE9CB">2</span><span class="arbre-c" style="flex:1;background:#FBE9CB">2</span><span class="arbre-c" style="flex:1;background:#FBE9CB">2</span><span class="arbre-c" style="flex:1;background:#FBE9CB">2</span></div><span class="arbre-r">4 × recombiner 2 valeurs</span></div><div class="arbre-niv"><span class="arbre-l">niveau 3</span><div class="arbre-b"><span class="arbre-c" style="flex:1;background:#F6DCE8">1</span><span class="arbre-c" style="flex:1;background:#F6DCE8">1</span><span class="arbre-c" style="flex:1;background:#F6DCE8">1</span><span class="arbre-c" style="flex:1;background:#F6DCE8">1</span><span class="arbre-c" style="flex:1;background:#F6DCE8">1</span><span class="arbre-c" style="flex:1;background:#F6DCE8">1</span><span class="arbre-c" style="flex:1;background:#F6DCE8">1</span><span class="arbre-c" style="flex:1;background:#F6DCE8">1</span></div><span class="arbre-r">rien à faire</span></div></div><p class="schema-cap">Arbre des appels pour $N = 8$ points. Chaque case est un polynôme dont on évalue les coefficients&nbsp;; sa taille est écrite dedans. À chaque niveau, il faut en tout environ $N$ opérations pour recombiner, et il y a $\log_2 N = 3$ niveaux&nbsp;: d'où un coût en $N \log_2 N$.</p></div>

<div class="bloc bloc-theo">
<div class="bloc-titre">Coût de la FFT</div>
<p>La transformée de Fourier rapide calcule la TFD de $N = 2^m$ valeurs avec environ $\frac{N}{2}\log_2 N$ multiplications et $N \log_2 N$ additions, au lieu de $N^2$.</p>
</div>

<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>
<p>Notons $T(N)$ le nombre d'opérations. Le découpage donne deux transformées de taille $N/2$, puis $N/2$ papillons, d'où $T(N) = 2\,T(N/2) + cN$. En déroulant, $T(N) = 2^m T(1) + m\,cN$, avec $m = \log_2 N$ niveaux, chacun coûtant $cN$. Donc $T(N) = O(N \log N)$. $\square$</p>
</div>

<p>La figure suivante montre comment les indices se répartissent à chaque niveau de découpage, et les papillons qui les recomposent. À la fin du découpage, les indices sont rangés dans l'ordre où l'on a «&nbsp;renversé&nbsp;» leur écriture en binaire (l'indice $1 = 001_2$ passe en position $4 = 100_2$), ce qui permet de faire le calcul sur place, sans mémoire supplémentaire.</p>

<div class="fig" style="max-width:42rem">
<div class="fig-titre">Couper en pairs et impairs, jusqu'aux papillons</div>
<p class="fig-ctl"><label for="fb-n">Nombre de points $N$&nbsp;: </label><select id="fb-n" class="sel-seul"><option value="4">4</option><option value="8" selected>8</option><option value="16">16</option></select></p>
<p class="fig-ctl"><label for="fb-l">Niveau de découpage $\ell$&nbsp;: <span id="fb-lv" class="badge"></span></label><input type="range" id="fb-l" min="0" max="3" step="1" value="1"></p>
<div id="fb-row" class="fb-row" aria-label="Indices regroupés par parité à chaque niveau"></div>
<svg id="fb-svg" data-adapt="1" viewBox="0 0 400 200" role="img" aria-label="Schéma en papillons de la FFT"></svg>
<div class="reserve fixe"><p class="fig-val" id="fb-val"></p><p class="fig-val" aria-hidden="true">Niveau $1$&nbsp;: $2$ groupes de $8$ indices. Dans chaque groupe, les indices de rang pair passent à gauche, ceux de rang impair à droite. L'étape $4$ des papillons (en couleur) recompose des transformées de taille $8$ en transformées de taille $16$&nbsp;: chaque papillon calcule $u + \omega^{j} v$ et $u - \omega^{j} v$ à partir de deux valeurs $u$ et $v$, avec $\omega = \mathrm{e}^{2\mathrm{i}\pi/16}$ et $j$ le rang dans le bloc.</p></div>
</div>
<script>
(function () {
  var F = window.FFTJS, sn = document.getElementById('fb-n'), sl = document.getElementById('fb-l'), lv = document.getElementById('fb-lv'), row = document.getElementById('fb-row'), svg = document.getElementById('fb-svg'), val = document.getElementById('fb-val');
  function sup(n) { return String(n).replace(/\d/g, function (d) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'.charAt(+d); }); }
  function sub(n) { return String(n).replace(/\d/g, function (d) { return '₀₁₂₃₄₅₆₇₈₉'.charAt(+d); }); }
  var COUL = ['#004D80', '#C2770B', '#970E53', '#006C65', '#6B4FA0', '#8A5208', '#475569', '#B4234B'];
  function groupes(N, niveau) {
    var gs = [[]], i, l;
    for (i = 0; i < N; i++) { gs[0].push(i); }
    for (l = 0; l < niveau; l++) {
      var nv = [];
      gs.forEach(function (g) { var p = [], q = [], k; for (k = 0; k < g.length; k++) { (k % 2 ? q : p).push(g[k]); } nv.push(p, q); });
      gs = nv;
    }
    return gs;
  }
  function bin(j, m) { var s = j.toString(2); while (s.length < m) { s = '0' + s; } return s; }
  function maj() {
    var N = +sn.value, m = Math.round(Math.log(N) / Math.LN2), niveau = Math.min(+sl.value, m), i;
    sl.max = m; if (+sl.value > m) { sl.value = m; niveau = m; }
    lv.textContent = niveau;
    var gs = groupes(N, niveau), h = '';
    gs.forEach(function (g, gi) {
      h += '<div class="fb-g" style="border-color:' + COUL[gi % COUL.length] + '">';
      g.forEach(function (j) { h += '<div class="fb-c" style="background:' + COUL[gi % COUL.length] + '"><b>' + j + '</b><span>' + bin(j, m) + '</span></div>'; });
      h += '</div>';
    });
    row.innerHTML = h;
    /* papillons : on range les entrées dans l'ordre obtenu au dernier niveau (inversion des bits) */
    var stage = niveau === 0 ? 0 : m - niveau + 1, W = F.larg(svg), X0 = 56, X1 = W - 56, step = Math.min(24, 190 / N), H = 14 + step * N + 8, s, b, k, o = '';
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    function xs(c) { return X0 + (X1 - X0) * c / m; }
    function ys(r) { return 14 + step * (r + 0.5); }
    for (s = 1; s <= m; s++) {
      var len = 1 << s, hf = len >> 1, on = (s === stage), col = on ? COUL[(s - 1) % COUL.length] : '#CBD5E1', sw = on ? 1.8 : 1;
      for (b = 0; b < N; b += len) {
        for (k = 0; k < hf; k++) {
          var u = b + k, v = u + hf;
          o += '<g stroke="' + col + '" stroke-width="' + sw + '"><line x1="' + xs(s - 1) + '" y1="' + ys(u) + '" x2="' + xs(s) + '" y2="' + ys(u) + '"/><line x1="' + xs(s - 1) + '" y1="' + ys(v) + '" x2="' + xs(s) + '" y2="' + ys(v) + '"/><line x1="' + xs(s - 1) + '" y1="' + ys(u) + '" x2="' + xs(s) + '" y2="' + ys(v) + '"/><line x1="' + xs(s - 1) + '" y1="' + ys(v) + '" x2="' + xs(s) + '" y2="' + ys(u) + '"/></g>';
          if (on && hf <= 2) { o += '<text x="' + (xs(s - 1) + (xs(s) - xs(s - 1)) * 0.22) + '" y="' + (ys(v) - 3) + '" font-size="9.5" fill="' + col + '" font-weight="bold">ω' + sup(k * N / len) + '</text>'; }
        }
      }
    }
    for (i = 0; i <= m; i++) { for (k = 0; k < N; k++) { o += '<circle cx="' + xs(i) + '" cy="' + ys(k) + '" r="2.6" fill="#334155"/>'; } }
    for (k = 0; k < N; k++) {
      o += '<text x="' + (X0 - 9) + '" y="' + (ys(k) + 3.5) + '" text-anchor="end" font-size="10.5" fill="#004D80">a' + sub(F.rev(k, m)) + '</text>';
      o += '<text x="' + (X1 + 9) + '" y="' + (ys(k) + 3.5) + '" text-anchor="start" font-size="10.5" fill="#970E53">Â' + sub(k) + '</text>';
    }
    svg.innerHTML = o;
    var txt;
    if (niveau === 0) { txt = 'Niveau $0$&nbsp;: un seul groupe de $' + N + '$ indices. Le schéma en papillons montre le calcul complet, de gauche à droite.'; }
    else if (niveau < m) { txt = 'Niveau $' + niveau + '$&nbsp;: $' + (1 << niveau) + '$ groupes de $' + (N >> niveau) + '$ indices. Dans chaque groupe, les indices de rang pair passent à gauche, ceux de rang impair à droite. L\'étape $' + stage + '$ des papillons (en couleur) recompose des transformées de taille $' + (1 << (stage - 1)) + '$ en transformées de taille $' + (1 << stage) + '$&nbsp;: chaque papillon calcule $u + \\omega^{j} v$ et $u - \\omega^{j} v$ à partir de deux valeurs $u$ et $v$, avec $\\omega = \\mathrm{e}^{2\\mathrm{i}\\pi/' + (1 << stage) + '}$ et $j$ le rang dans le bloc.'; }
    else { txt = 'Niveau $' + m + '$&nbsp;: tous les groupes sont réduits à un indice, et la transformée d\'un seul nombre est ce nombre. L\'ordre obtenu est celui des écritures binaires lues à l\'envers&nbsp;: sous chaque indice, son écriture binaire&nbsp;; par exemple $1 = ' + bin(1, m) + '_2$ se retrouve en position $' + F.rev(1, m) + ' = ' + bin(F.rev(1, m), m) + '_2$. Les papillons de l\'étape $1$ (en couleur) combinent ces indices deux par deux.'; }
    val.innerHTML = txt;
    if (window.MathJax && MathJax.typesetPromise) { MathJax.typesetPromise([val]).catch(function () {}); }
  }
  sn.addEventListener('change', function () { sl.value = Math.min(+sl.value, Math.round(Math.log(+sn.value) / Math.LN2)); maj(); });
  sl.addEventListener('input', maj);
  (function (iw) { window.addEventListener('resize', function () { if (window.innerWidth !== iw) { iw = window.innerWidth; maj(); } }); })(window.innerWidth);
  maj();
})();
</script>

<p>Le découpage tient aussi en une identité de matrices. Si $\Pi$ est la permutation qui range les indices pairs avant les impairs, et $D = \operatorname{diag}(1, \omega, \dots, \omega^{N/2 - 1})$,</p>

<p style="text-align:center">$F_N\,\Pi^{\top} = \begin{pmatrix} I & D \\ I & -D \end{pmatrix}\begin{pmatrix} F_{N/2} & 0 \\ 0 & F_{N/2} \end{pmatrix}.$</p>

<p>En répétant, $F_N$ se factorise en $\log_2 N$ matrices creuses (deux coefficients non nuls par ligne) et une permutation&nbsp;: le gain est celui d'une bonne factorisation.</p>

<p>L'algorithme tient en quelques lignes. Le code ci-dessous multiplie deux polynômes comme décrit plus haut (il retrouve $(1 + 2x)(3 + x + x^2) = 3 + 7x + 3x^2 + 2x^3$).</p>

{{< runpython lang="pyodide" mode="toggle" default="code" height="460" width="800" >}}
from cmath import exp, pi

def fft(a, inverse=False):
    n = len(a)
    if n == 1:
        return a[:]
    pair = fft(a[0::2], inverse)      # coefficients d'indice pair
    impair = fft(a[1::2], inverse)    # coefficients d'indice impair
    sens = -1 if inverse else 1
    w = [exp(sens * 2j * pi * k / n) for k in range(n // 2)]
    haut = [pair[k] + w[k] * impair[k] for k in range(n // 2)]
    bas = [pair[k] - w[k] * impair[k] for k in range(n // 2)]
    return haut + bas

def multiplier(a, b):
    n = 1
    while n < len(a) + len(b) - 1:    # taille : puissance de 2 assez grande
        n *= 2
    A = fft(a + [0] * (n - len(a)))
    B = fft(b + [0] * (n - len(b)))
    C = fft([x * y for x, y in zip(A, B)], inverse=True)
    return [round((c / n).real) for c in C][:len(a) + len(b) - 1]

print(multiplier([1, 2], [3, 1, 1]))
print(multiplier([3, 2, 1], [6, 5, 4]))   # 123 x 456, coefficients de 3 + 2x + x^2 et 6 + 5x + 4x^2
{{< /runpython >}}

## Le circuit complet

<p>On assemble les trois étapes&nbsp;: une FFT sur chaque polynôme, un produit terme à terme, une FFT inverse.</p>

<div class="schema"><svg viewBox="0 0 700 220" role="img" aria-label="Circuit de la multiplication par FFT : coefficients, valeurs, produit des valeurs, coefficients du produit"><defs><marker id="ci-pt" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#64748B"/></marker></defs><rect x="4" y="52" width="122" height="60" rx="9" fill="#EEF4FA" stroke="#0B4F7C" stroke-width="1.6"/><text x="65" y="79" text-anchor="middle" font-size="16" font-weight="bold" fill="#0B4F7C">coefficients</text><text x="65" y="100" text-anchor="middle" font-size="16" font-weight="bold" fill="#0B4F7C">de A et de B</text><rect x="190" y="52" width="122" height="60" rx="9" fill="#EEF4FA" stroke="#0B4F7C" stroke-width="1.6"/><text x="251" y="79" text-anchor="middle" font-size="16" font-weight="bold" fill="#0B4F7C">valeurs aux N</text><text x="251" y="100" text-anchor="middle" font-size="16" font-weight="bold" fill="#0B4F7C">racines de 1</text><rect x="376" y="52" width="122" height="60" rx="9" fill="#EEF4FA" stroke="#0B4F7C" stroke-width="1.6"/><text x="437" y="79" text-anchor="middle" font-size="16" font-weight="bold" fill="#0B4F7C">valeurs</text><text x="437" y="100" text-anchor="middle" font-size="16" font-weight="bold" fill="#0B4F7C">de AB</text><rect x="562" y="52" width="122" height="60" rx="9" fill="#EEF4FA" stroke="#0B4F7C" stroke-width="1.6"/><text x="623" y="79" text-anchor="middle" font-size="16" font-weight="bold" fill="#0B4F7C">coefficients</text><text x="623" y="100" text-anchor="middle" font-size="16" font-weight="bold" fill="#0B4F7C">de AB</text><line x1="130" y1="82" x2="196" y2="82" stroke="#64748B" stroke-width="1.8" marker-end="url(#ci-pt)"/><text x="163" y="40" text-anchor="middle" font-size="14" fill="#64748B">FFT</text><text x="163" y="54" text-anchor="middle" font-size="14" fill="#64748B" font-style="italic">N log N</text><line x1="316" y1="82" x2="382" y2="82" stroke="#64748B" stroke-width="1.8" marker-end="url(#ci-pt)"/><text x="349" y="40" text-anchor="middle" font-size="14" fill="#64748B">produit terme à terme</text><text x="349" y="54" text-anchor="middle" font-size="14" fill="#64748B" font-style="italic">N</text><line x1="502" y1="82" x2="568" y2="82" stroke="#64748B" stroke-width="1.8" marker-end="url(#ci-pt)"/><text x="535" y="40" text-anchor="middle" font-size="14" fill="#64748B">FFT inverse</text><text x="535" y="54" text-anchor="middle" font-size="14" fill="#64748B" font-style="italic">N log N</text><path d="M65 116 C65 205 625 205 625 116" fill="none" stroke="#970E53" stroke-width="1.6" stroke-dasharray="6 4" marker-end="url(#ci-pt)"/><text x="345" y="196" text-anchor="middle" font-size="15" fill="#970E53">chemin direct : tableau des diagonales, N² opérations</text></svg><p class="schema-cap">Le circuit complet de la multiplication par FFT : trois étapes de coût $N \log N$, $N$ et $N \log N$, contre $N^2$ pour le chemin direct.</p></div>

<p>Dans la figure suivante, on multiplie deux polynômes de degré au plus $3$ en passant par les $8$ racines huitièmes de l'unité, et l'on compare avec le produit direct.</p>

<div class="fig" style="max-width:42rem">
<div class="fig-titre">Multiplier par évaluation aux racines huitièmes de l'unité</div>
<p class="fig-ctl">Coefficients de $A$ ($a_0$, $a_1$, $a_2$, $a_3$)&nbsp;:<br><span class="coef"><input type="number" id="fa-a0" value="3" step="1" aria-label="a0"></span><span class="coef"><input type="number" id="fa-a1" value="2" step="1" aria-label="a1"></span><span class="coef"><input type="number" id="fa-a2" value="1" step="1" aria-label="a2"></span><span class="coef"><input type="number" id="fa-a3" value="0" step="1" aria-label="a3"></span></p>
<p class="fig-ctl">Coefficients de $B$ ($b_0$, $b_1$, $b_2$, $b_3$)&nbsp;:<br><span class="coef"><input type="number" id="fa-b0" value="6" step="1" aria-label="b0"></span><span class="coef"><input type="number" id="fa-b1" value="5" step="1" aria-label="b1"></span><span class="coef"><input type="number" id="fa-b2" value="4" step="1" aria-label="b2"></span><span class="coef"><input type="number" id="fa-b3" value="0" step="1" aria-label="b3"></span></p>
<div class="duo"><svg id="fa-svg" viewBox="0 0 240 200" role="img" aria-label="Les huit racines huitièmes de l'unité sur le cercle unité"></svg>
<div style="overflow-x:auto"><table class="tbl fa-tbl" id="fa-tbl"></table></div></div>
<p class="fig-val" id="fa-val"></p>
<p class="fig-val note">Cliquer sur une ligne du tableau pour repérer le point correspondant sur le cercle.</p>
</div>
<script>
(function () {
  var F = window.FFTJS, N = 8, svg = document.getElementById('fa-svg'), tbl = document.getElementById('fa-tbl'), val = document.getElementById('fa-val'), sel = 1, ids = ['a0', 'a1', 'a2', 'a3', 'b0', 'b1', 'b2', 'b3'], el = {}, NS = 'http://www.w3.org/2000/svg';
  ids.forEach(function (k) { el[k] = document.getElementById('fa-' + k); });
  function lire(p) { var r = [], i, v; for (i = 0; i < 4; i++) { v = parseFloat(el[p + i].value); r.push(isFinite(v) ? v : 0); } return r; }
  function poly(c) { var s = '', i, ent = c.every(function (x) { return Math.abs(x - Math.round(x)) < 1e-9; }); for (i = 0; i < c.length; i++) { s += (i ? (ent ? ', ' : ' ; ') : '') + F.nb(c[i], 2).replace(/,00$/, '').replace(/(,\d)0$/, '$1').replace('-', '−'); } return '(' + s + ')'; }
  function horner(c, x) { var r = 0, i; for (i = c.length - 1; i >= 0; i--) { r = r * x + c[i]; } return r; }
  function cercle() {
    var h = '<circle cx="120" cy="100" r="72" fill="#fff" stroke="#94A3B8" stroke-width="1.2"/><line x1="30" y1="100" x2="210" y2="100" stroke="#E2E8F0"/><line x1="120" y1="18" x2="120" y2="182" stroke="#E2E8F0"/>', k;
    for (k = 0; k < N; k++) {
      var t = 2 * Math.PI * k / N, x = 120 + 72 * Math.cos(t), y = 100 - 72 * Math.sin(t), on = k === sel;
      if (on) { h += '<line x1="120" y1="100" x2="' + x.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="#C2770B" stroke-width="1.6"/>'; }
      h += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (on ? 7 : 5) + '" fill="' + (on ? '#C2770B' : '#004D80') + '"/>';
      h += '<text x="' + (120 + 90 * Math.cos(t)).toFixed(1) + '" y="' + (100 - 90 * Math.sin(t) + 4).toFixed(1) + '" text-anchor="middle" font-size="12" fill="' + (on ? '#C2770B' : '#334155') + '" font-weight="' + (on ? 'bold' : 'normal') + '">' + k + '</text>';
    }
    svg.innerHTML = h;
  }
  function maj() {
    var a = lire('a'), b = lire('b'), ar = new Float64Array(N), ai = new Float64Array(N), br = new Float64Array(N), bi = new Float64Array(N), i, k;
    ar.set(a); br.set(b); F.fft(ar, ai, false); F.fft(br, bi, false);
    var pr = new Float64Array(N), pi = new Float64Array(N);
    for (k = 0; k < N; k++) { pr[k] = ar[k] * br[k] - ai[k] * bi[k]; pi[k] = ar[k] * bi[k] + ai[k] * br[k]; }
    var cr = Float64Array.from(pr), ci = Float64Array.from(pi); F.fft(cr, ci, true);
    var d = F.naif(a, b), ecart = 0;
    for (k = 0; k < N; k++) { ecart = Math.max(ecart, Math.abs(cr[k] - (k < d.length ? d[k] : 0)), Math.abs(ci[k])); }
    var h = '<tr><th><i>k</i></th><th><i>A</i>(ω<sup><i>k</i></sup>)</th><th><i>B</i>(ω<sup><i>k</i></sup>)</th><th><i>A</i>(ω<sup><i>k</i></sup>)·<i>B</i>(ω<sup><i>k</i></sup>)</th></tr>';
    for (k = 0; k < N; k++) { h += '<tr data-k="' + k + '"' + (k === sel ? ' class="sel"' : '') + '><td>' + k + '</td><td>' + F.cx(ar[k], ai[k]) + '</td><td>' + F.cx(br[k], bi[k]) + '</td><td>' + F.cx(pr[k], pi[k]) + '</td></tr>'; }
    tbl.innerHTML = h;
    var res = Array.prototype.slice.call(cr, 0, d.length).map(function (x) { return Math.abs(x) < 5e-10 ? 0 : x; });
    var ex = '<b>Transformée inverse</b> (divisée par $8$)&nbsp;: $C = ' + poly(res) + '$ sur la base $1, x, x^2, \\dots$<br><b>Produit direct</b> (convolution)&nbsp;: $' + poly(Array.prototype.slice.call(d)) + '$<br>Écart maximal&nbsp;: ' + (ecart < 1e-9 ? 'inférieur à $10^{-9}$' : ecart.toExponential(1).replace('.', ',')) + '. ';
    var A10 = horner(a, 10), B10 = horner(b, 10), C10 = horner(Array.prototype.slice.call(d), 10);
    ex += '<br>En $x = 10$&nbsp;: $A(10) \\times B(10) = ' + F.nb(A10, 0) + ' \\times ' + F.nb(B10, 0) + ' = ' + F.nb(A10 * B10, 0) + '$, et $C(10) = ' + F.nb(C10, 0) + '$ (valable pour des coefficients entiers).';
    val.innerHTML = ex;
    if (window.MathJax && MathJax.typesetPromise) { MathJax.typesetPromise([val]).catch(function () {}); }
    cercle();
  }
  function choisir(k) { sel = k; var rows = tbl.querySelectorAll('tr[data-k]'), i; for (i = 0; i < rows.length; i++) { rows[i].className = (+rows[i].getAttribute('data-k') === sel) ? 'sel' : ''; } cercle(); }
  tbl.addEventListener('click', function (e) { var t = e.target; while (t && t !== tbl && !(t.getAttribute && t.getAttribute('data-k') !== null)) { t = t.parentNode; } if (t && t !== tbl) { choisir(+t.getAttribute('data-k')); } });
  ids.forEach(function (k) { el[k].addEventListener('input', maj); });
  maj();
})();
</script>

## Combien de temps gagne-t-on&nbsp;?

<table class="tbl">
<tr><th>coefficients $n$</th><td>$10^3$</td><td>$10^6$</td><td>$10^9$</td></tr>
<tr><th>produit direct ($n^2$)</th><td>$10^6$</td><td>$10^{12}$</td><td>$10^{18}$</td></tr>
<tr><th>FFT ($n \log_2 n$)</th><td>$10^4$</td><td>$2 \times 10^7$</td><td>$3 \times 10^{10}$</td></tr>
<tr><th>gain</th><td>$\times 100$</td><td>$\times 50\,000$</td><td>$\times 3 \times 10^7$</td></tr>
</table>

<p>Dans la figure suivante, le navigateur chronomètre en direct les deux méthodes sur des polynômes aléatoires dont on double à chaque fois la taille. Les durées dépendent de l'ordinateur, mais la forme des courbes non&nbsp;: la méthode directe quadruple quand la taille double, la FFT fait un peu plus que doubler. (Pour les petites tailles, la méthode directe, plus simple, est la plus rapide.)</p>

<div class="fig" style="max-width:42rem">
<div class="fig-titre">Produit direct contre FFT, chronométrés dans votre navigateur</div>
<p class="fig-ctl"><label for="fc-max">Taille maximale $n$ (nombre de coefficients de chaque polynôme)&nbsp;:</label><select id="fc-max" class="sel-seul"><option value="10">1 024</option><option value="12">4 096</option><option value="13" selected>8 192</option><option value="14">16 384</option></select></p>
<p class="fig-ctl"><button type="button" id="fc-go">Lancer le chronométrage ▶</button></p>
<svg id="fc-svg" data-adapt="1" viewBox="0 0 400 270" role="img" aria-label="Temps de calcul du produit direct et par FFT selon la taille, en échelles logarithmiques"></svg>
<p class="fig-val" id="fc-val"></p>
<p class="fig-val note"><span class="la-sw" style="background:#004D80"></span> produit direct &nbsp; <span class="la-sw" style="background:#C2770B"></span> produit par FFT &nbsp; Échelles logarithmiques sur les deux axes&nbsp;: une droite de pente $p$ correspond à un temps proportionnel à $n^p$.</p>
</div>
<script>
(function () {
  var F = window.FFTJS, bt = document.getElementById('fc-go'), sm = document.getElementById('fc-max'), svg = document.getElementById('fc-svg'), val = document.getElementById('fc-val'), pts = { n: [], t: [], f: [] }, enCours = false, jeton = 0;
  var L = 54, R = 386, T = 14, B = 232, Wv = 400, Hv = 270;
  function unite(ms) { if (ms >= 1000) { return F.nb(ms / 1000, 0) + ' s'; } if (ms >= 1) { return F.nb(ms, 0) + ' ms'; } if (ms >= 0.001) { return F.nb(ms * 1000, 0) + ' µs'; } return F.nb(ms * 1e6, 0) + ' ns'; }
  function duree(f, mini, chaud) { if (chaud) { f(); } var t0 = performance.now(), reps = 0, t1; do { f(); reps++; t1 = performance.now(); } while (t1 - t0 < mini || t1 <= t0); return (t1 - t0) / reps; }
  function pente(xs, ys) {
    var n = xs.length, i, sx = 0, sy = 0, sxx = 0, sxy = 0; if (n < 3) { return NaN; }
    for (i = 0; i < n; i++) { var x = Math.log(xs[i]), y = Math.log(ys[i]); sx += x; sy += y; sxx += x * x; sxy += x * y; }
    return (n * sxy - sx * sy) / (n * sxx - sx * sx);
  }
  function dessiner() {
    Wv = F.larg(svg); Hv = Math.round(Math.max(230, Math.min(320, Wv * 0.58))); R = Wv - 14; B = Hv - 38; svg.setAttribute('viewBox', '0 0 ' + Wv + ' ' + Hv);
    var o = '', i, mx = +sm.value, ymin = Infinity, ymax = -Infinity;
    pts.t.concat(pts.f).forEach(function (v) { ymin = Math.min(ymin, v); ymax = Math.max(ymax, v); });
    if (!isFinite(ymin)) { ymin = 1e-4; ymax = 1e3; }
    var lo = Math.floor(Math.log(ymin) / Math.LN10) - 0, hi = Math.ceil(Math.log(ymax) / Math.LN10);
    if (mx >= 13) { hi = Math.max(hi, 2); lo = Math.min(lo, -4); } else { hi = Math.max(hi, 1); lo = Math.min(lo, -4); }
    function X(e) { return L + (R - L) * (e - 4) / (mx - 4); }
    function Y(v) { return B - (B - T) * (Math.log(v) / Math.LN10 - lo) / (hi - lo); }
    for (i = lo; i <= hi; i++) { o += '<line x1="' + L + '" y1="' + Y(Math.pow(10, i)) + '" x2="' + R + '" y2="' + Y(Math.pow(10, i)) + '" stroke="#E2E8F0"/><text x="' + (L - 5) + '" y="' + (Y(Math.pow(10, i)) + 3.5) + '" text-anchor="end" font-size="9.5" fill="#64748B">' + unite(Math.pow(10, i)) + '</text>'; }
    for (i = 4; i <= mx; i += (mx > 11 ? 2 : 1)) { o += '<line x1="' + X(i) + '" y1="' + T + '" x2="' + X(i) + '" y2="' + B + '" stroke="#F1F5F9"/><text x="' + X(i) + '" y="' + (B + 14) + '" text-anchor="middle" font-size="9.5" fill="#64748B">' + (1 << i).toLocaleString('fr-FR').replace(/ /g, ' ') + '</text>'; }
    o += '<text x="' + ((L + R) / 2) + '" y="' + (B + 30) + '" text-anchor="middle" font-size="10.5" fill="#334155">nombre de coefficients n</text>';
    o += '<text transform="translate(12 ' + ((T + B) / 2) + ') rotate(-90)" text-anchor="middle" font-size="10.5" fill="#334155">temps de calcul</text>';
    o += '<rect x="' + L + '" y="' + T + '" width="' + (R - L) + '" height="' + (B - T) + '" fill="none" stroke="#94A3B8"/>';
    [['t', '#004D80'], ['f', '#C2770B']].forEach(function (s) {
      var d = '', j;
      for (j = 0; j < pts.n.length; j++) { d += (j ? 'L' : 'M') + X(Math.log(pts.n[j]) / Math.LN2).toFixed(1) + ' ' + Y(pts[s[0]][j]).toFixed(1); }
      if (d) { o += '<path d="' + d + '" fill="none" stroke="' + s[1] + '" stroke-width="2"/>'; }
      for (j = 0; j < pts.n.length; j++) { o += '<circle cx="' + X(Math.log(pts.n[j]) / Math.LN2).toFixed(1) + '" cy="' + Y(pts[s[0]][j]).toFixed(1) + '" r="3.2" fill="' + s[1] + '"/>'; }
    });
    svg.innerHTML = o;
  }
  function resume(fin, ok) {
    var k = pts.n.length, ptxt = '', pt = pente(pts.n, pts.t), pf = pente(pts.n, pts.f);
    if (!k) { val.innerHTML = ''; return; }
    var s = 'Pour $n = ' + pts.n[k - 1].toLocaleString('fr-FR').replace(/ /g, '\\,') + '$&nbsp;: produit direct ' + unite(pts.t[k - 1]) + ', produit par FFT ' + unite(pts.f[k - 1]) + ' (rapport ' + F.nb(pts.t[k - 1] / pts.f[k - 1], 1) + ').';
    if (fin) { s += ' Pente moyenne sur la courbe&nbsp;: ' + F.nb(pt, 2) + ' pour le produit direct (théorie&nbsp;: $2$), ' + F.nb(pf, 2) + ' pour la FFT (théorie&nbsp;: $1$, à un facteur logarithmique près, que les petites tailles brouillent). ' + (ok ? 'Les deux produits coïncident.' : 'Attention&nbsp;: écart entre les deux produits.'); }
    val.innerHTML = s;
    if (window.MathJax && MathJax.typesetPromise) { MathJax.typesetPromise([val]).catch(function () {}); }
  }
  function lancer() {
    if (enCours) { jeton++; }
    var mon = ++jeton, mx = +sm.value, e = 4, ok = true;
    pts = { n: [], t: [], f: [] }; enCours = true; bt.textContent = 'Arrêter ■'; dessiner(); val.innerHTML = 'Chronométrage en cours…';
    function pas() {
      if (mon !== jeton) { return; }
      if (e > mx) { enCours = false; bt.textContent = 'Relancer le chronométrage ▶'; dessiner(); resume(true, ok); return; }
      var n = 1 << e, a = new Float64Array(n), b = new Float64Array(n), i;
      for (i = 0; i < n; i++) { a[i] = Math.floor(Math.random() * 10); b[i] = Math.floor(Math.random() * 10); }
      var c1 = F.naif(a, b), c2 = F.rapide(a, b), mxe = 0;
      for (i = 0; i < c1.length; i++) { mxe = Math.max(mxe, Math.abs(c1[i] - c2[i])); }
      if (mxe > 0.01) { ok = false; }
      var tn = duree(function () { F.naif(a, b); }, 30, n <= 2048), tf = duree(function () { F.rapide(a, b); }, 30, true);
      pts.n.push(n); pts.t.push(Math.max(tn, 1e-5)); pts.f.push(Math.max(tf, 1e-5));
      dessiner(); resume(false, ok); e++; setTimeout(pas, 20);
    }
    setTimeout(pas, 30);
  }
  bt.addEventListener('click', function () { if (enCours) { jeton++; enCours = false; bt.textContent = 'Relancer le chronométrage ▶'; resume(false, true); } else { lancer(); } });
  sm.addEventListener('change', function () { jeton++; enCours = false; bt.textContent = 'Lancer le chronométrage ▶'; pts = { n: [], t: [], f: [] }; dessiner(); val.innerHTML = ''; });
  (function (iw) { window.addEventListener('resize', function () { if (window.innerWidth !== iw) { iw = window.innerWidth; dessiner(); } }); })(window.innerWidth);
  dessiner();
})();
</script>

<details class="encadre">
<summary class="encadre-titre">Kolmogorov, Karatsuba et la semaine qui a tout changé</summary>
<p>En 1960, Andreï Kolmogorov, l'un des plus grands mathématiciens du XX<sup>e</sup> siècle, est persuadé qu'il faut de l'ordre de $n^2$ opérations pour multiplier deux nombres à $n$ chiffres. Il le dit dans un séminaire à l'université de Moscou. Dans la semaine, l'un de ses étudiants, Anatoli Karatsuba, 23 ans, trouve un algorithme plus rapide, en $n^{\log_2 3} \approx n^{1{,}585}$. Il consiste à calculer $(a + bx)(c + dx)$ avec trois multiplications au lieu de quatre, en remarquant que $ad + bc = (a + b)(c + d) - ac - bd$. Kolmogorov, fort impressionné, abandonne sa conjecture.</p>
<p>La FFT va beaucoup plus loin. En 1971, Arnold Schönhage et Volker Strassen l'utilisent pour multiplier des entiers en $O(n \log n \log\log n)$, un algorithme que l'on retrouve dans la bibliothèque GMP. Il faudra attendre 2019 pour que David Harvey et Joris van der Hoeven établissent qu'on peut multiplier en $O(n \log n)$, et l'on conjecture que c'est optimal.</p>
</details>

## Fourier&nbsp;: convolution et filtrage

<p>Les colonnes de $F_N$ sont des suites de la forme $\left(\mathrm{e}^{2\mathrm{i}\pi jk/N}\right)_j$, des <b>sinusoïdes</b> de fréquence $k$. Comme $F_N/\sqrt{N}$ est unitaire, ces $N$ sinusoïdes forment une base orthonormée de $\mathbb{C}^N$, et la formule d'inversion dit que <b>tout signal est une somme de sinusoïdes pures</b>, dont $\hat{a}_k$ donne l'amplitude et la phase. Calculer une TFD, c'est changer de base orthonormée.</p>

<div class="bloc bloc-theo">
<div class="bloc-titre">Théorème de convolution</div>
<p>La TFD transforme la convolution en produit terme à terme&nbsp;: $\widehat{a * b} = \hat{a} \cdot \hat{b}$ (pour la convolution circulaire de $N$ points, ou la convolution ordinaire si l'on a complété les suites par des zéros).</p>
</div>

<p>C'est exactement ce que fait la multiplication de polynômes par FFT. Elle a un sens physique&nbsp;: <b>filtrer</b> un signal (lui appliquer un système linéaire, comme un amplificateur ou une cavité) revient à le convoluer avec la réponse du système, c'est-à-dire à multiplier chacune de ses fréquences par un facteur. Pour supprimer les hautes fréquences (le souffle d'un enregistrement), on met à zéro les coefficients de grande fréquence. Dans la figure suivante, un signal est la somme de quatre notes pures et d'un bruit. Le spectre montre ses fréquences&nbsp;; en coupant celles qui dépassent un seuil et en revenant au signal, on retire le bruit.</p>

<div class="fig" style="max-width:42rem">
<div class="fig-titre">Spectre d'un signal et filtrage passe-bas</div>
<p class="fig-ctl"><label for="fd-a1">Note de fréquence $3$&nbsp;: <span id="fd-a1v" class="badge"></span></label><input type="range" id="fd-a1" min="0" max="1" step="0.05" value="1"></p>
<p class="fig-ctl"><label for="fd-a2">Note de fréquence $7$&nbsp;: <span id="fd-a2v" class="badge"></span></label><input type="range" id="fd-a2" min="0" max="1" step="0.05" value="0.7"></p>
<p class="fig-ctl"><label for="fd-a3">Note de fréquence $12$&nbsp;: <span id="fd-a3v" class="badge"></span></label><input type="range" id="fd-a3" min="0" max="1" step="0.05" value="0.5"></p>
<p class="fig-ctl"><label for="fd-a4">Note de fréquence $19$&nbsp;: <span id="fd-a4v" class="badge"></span></label><input type="range" id="fd-a4" min="0" max="1" step="0.05" value="0.35"></p>
<p class="fig-ctl"><label for="fd-b">Bruit&nbsp;: <span id="fd-bv" class="badge"></span></label><input type="range" id="fd-b" min="0" max="1.5" step="0.05" value="0.6"></p>
<p class="fig-ctl"><button type="button" id="fd-nb">Nouveau bruit</button></p>
<p class="fig-ctl"><label for="fd-c">Fréquence de coupure&nbsp;: <span id="fd-cv" class="badge"></span></label><input type="range" id="fd-c" min="1" max="64" step="1" value="24"></p>
<svg id="fd-sig" data-adapt="1" viewBox="0 0 400 150" role="img" aria-label="Le signal bruité et le signal filtré"></svg>
<svg id="fd-spec" data-adapt="1" viewBox="0 0 400 140" role="img" aria-label="Le spectre du signal" style="margin-top:0.5em"></svg>
<div class="reserve"><p class="fig-val" id="fd-val"></p><p class="fig-val" aria-hidden="true">Écart quadratique moyen au signal pur&nbsp;: <b>0,00</b> avant filtrage, <b>0,00</b> après. Une coupure sous $19$ supprime aussi la quatrième note&nbsp;: l'écart remonte.</p></div>
<p class="fig-val note"><span class="la-sw" style="background:#CBD5E1"></span> signal bruité &nbsp; <span class="la-sw" style="background:#004D80"></span> signal filtré &nbsp; <span class="la-sw" style="background:#C2770B"></span> fréquences conservées du spectre. Le signal est échantillonné en $128$ points&nbsp;; le spectre s'arrête à la fréquence $64$.</p>
</div>
<script>
(function () {
  var F = window.FFTJS, N = 128, FREQ = [3, 7, 12, 19], graine = 7, bruit = [], A = [], i;
  var sig = document.getElementById('fd-sig'), spec = document.getElementById('fd-spec'), val = document.getElementById('fd-val'), sb = document.getElementById('fd-b'), sc = document.getElementById('fd-c');
  for (i = 1; i <= 4; i++) { A.push(document.getElementById('fd-a' + i)); }
  function alea() { graine = (graine * 1664525 + 1013904223) % 4294967296; return graine / 4294967296; }
  function nouveau() { bruit = []; var k; for (k = 0; k < N; k++) { bruit.push((alea() + alea() + alea() + alea() - 2) * 1.73); } }
  function maj() {
    var amp = A.map(function (e) { return parseFloat(e.value); }), sg = parseFloat(sb.value), cp = +sc.value, t, k, j;
    A.forEach(function (e, j2) { document.getElementById('fd-a' + (j2 + 1) + 'v').textContent = F.nb(amp[j2], 2); });
    document.getElementById('fd-bv').textContent = F.nb(sg, 2); document.getElementById('fd-cv').textContent = cp;
    var pur = [], x = new Float64Array(N), xi = new Float64Array(N);
    for (t = 0; t < N; t++) { var s = 0; for (j = 0; j < 4; j++) { s += amp[j] * Math.sin(2 * Math.PI * FREQ[j] * t / N); } pur.push(s); x[t] = s + sg * bruit[t]; }
    var bru = Float64Array.from(x);
    F.fft(x, xi, false);
    var mod = [], y = Float64Array.from(x), yi = Float64Array.from(xi);
    for (k = 0; k <= N / 2; k++) { mod.push((k === 0 || k === N / 2 ? 1 : 2) * Math.hypot(x[k], xi[k]) / N); }
    for (k = 0; k < N; k++) { var kk = Math.min(k, N - k); if (kk > cp) { y[k] = 0; yi[k] = 0; } }
    F.fft(y, yi, true);
    var e0 = 0, e1 = 0;
    for (t = 0; t < N; t++) { e0 += Math.pow(bru[t] - pur[t], 2); e1 += Math.pow(y[t] - pur[t], 2); }
    e0 = Math.sqrt(e0 / N); e1 = Math.sqrt(e1 / N);
    /* signal */
    var W = F.larg(sig), H = Math.round(Math.max(120, Math.min(210, W * 0.34))), o = '', YM = 3.2;
    sig.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    function X(t2) { return 8 + (W - 16) * t2 / (N - 1); }
    function Y(v) { return H / 2 - (H / 2 - 8) * Math.max(-YM, Math.min(YM, v)) / YM; }
    o += '<line x1="8" y1="' + H / 2 + '" x2="' + (W - 8) + '" y2="' + H / 2 + '" stroke="#E2E8F0"/>';
    var d1 = '', d2 = '';
    for (t = 0; t < N; t++) { d1 += (t ? 'L' : 'M') + X(t).toFixed(1) + ' ' + Y(bru[t]).toFixed(1); d2 += (t ? 'L' : 'M') + X(t).toFixed(1) + ' ' + Y(y[t]).toFixed(1); }
    o += '<path d="' + d1 + '" fill="none" stroke="#CBD5E1" stroke-width="1.4"/><path d="' + d2 + '" fill="none" stroke="#004D80" stroke-width="2.2"/>';
    sig.innerHTML = o;
    /* spectre */
    var HS = Math.round(Math.max(120, Math.min(190, W * 0.3))), B2 = HS - 36, o2 = '', M = 1.2, bw = (W - 16) / (N / 2 + 1);
    function YS(v) { return B2 - (B2 - 8) * Math.min(v, M) / M; }
    for (k = 0; k <= N / 2; k++) {
      var on = k <= cp, xb = 8 + k * bw;
      o2 += '<rect x="' + xb.toFixed(1) + '" y="' + YS(mod[k]).toFixed(1) + '" width="' + (bw * 0.78).toFixed(1) + '" height="' + (B2 - YS(mod[k])).toFixed(1) + '" fill="' + (on ? '#C2770B' : '#CBD5E1') + '"/>';
    }
    o2 += '<line x1="8" y1="' + B2 + '" x2="' + (W - 8) + '" y2="' + B2 + '" stroke="#94A3B8"/>';
    for (k = 0; k <= 64; k += 16) { o2 += '<text x="' + (8 + k * bw + bw * 0.4).toFixed(1) + '" y="' + (B2 + 12) + '" text-anchor="middle" font-size="9.5" fill="#64748B">' + k + '</text>'; }
    FREQ.forEach(function (f) { o2 += '<circle cx="' + (8 + f * bw + bw * 0.39).toFixed(1) + '" cy="' + (B2 + 19) + '" r="2.6" fill="#970E53"/>'; });
    o2 += '<text x="' + (W - 8) + '" y="' + (B2 + 28) + '" text-anchor="end" font-size="9.5" fill="#970E53">● fréquences des quatre notes</text>';
    var xc = 8 + (cp + 1) * bw;
    o2 += '<line x1="' + xc.toFixed(1) + '" y1="6" x2="' + xc.toFixed(1) + '" y2="' + B2 + '" stroke="#970E53" stroke-dasharray="4 3"/>';
    o2 += '<text x="10" y="14" font-size="9.5" fill="#64748B">amplitude</text><text x="' + (W - 8) + '" y="14" text-anchor="end" font-size="9.5" fill="#64748B">fréquence</text>';
    spec.setAttribute('viewBox', '0 0 ' + W + ' ' + HS); spec.innerHTML = o2;
    val.innerHTML = 'Écart quadratique moyen au signal pur&nbsp;: <b>' + F.nb(e0, 2) + '</b> avant filtrage, <b>' + F.nb(e1, 2) + '</b> après.' + (cp < 19 && amp[3] > 0 ? ' Une coupure sous $19$ supprime aussi la quatrième note&nbsp;: l\'écart remonte.' : '');
    if (window.MathJax && MathJax.typesetPromise) { MathJax.typesetPromise([val]).catch(function () {}); }
  }
  nouveau();
  A.concat([sb, sc]).forEach(function (e) { e.addEventListener('input', maj); });
  document.getElementById('fd-nb').addEventListener('click', function () { nouveau(); maj(); });
  (function (iw) { window.addEventListener('resize', function () { if (window.innerWidth !== iw) { iw = window.innerWidth; maj(); } }); })(window.innerWidth);
  maj();
})();
</script>

<details class="encadre">
<summary class="encadre-titre">La FFT dans la vie courante</summary>
<p><b>Imagerie.</b> Un appareil d'IRM ne mesure pas l'image, mais sa transformée de Fourier (l'«&nbsp;espace de Fourier&nbsp;» des fréquences spatiales), que l'ordinateur ramène à l'image par FFT inverse. <b>Compression.</b> Les formats JPEG (images) et MP3 (sons) découpent le signal en blocs et utilisent des cousins de la TFD (transformées en cosinus), qui séparent les fréquences utiles de celles que l'œil et l'oreille perçoivent à peine. <b>Reconnaissance musicale.</b> Une application qui identifie un morceau calcule le spectrogramme de l'extrait (une FFT sur des fenêtres successives) et compare les crêtes du spectre à une base de données. <b>Calcul exact.</b> Les records de décimales de $\pi$ reposent sur des multiplications de nombres de milliards de chiffres, effectuées par des FFT. <b>Corps finis.</b> Le même découpage fonctionne avec des racines de l'unité dans un corps fini, ce qui permet de calculer sans erreur d'arrondi, et sert aux codes correcteurs (voir la page [Algèbre linéaire](../lineaire/)).</p>
</details>

## Exercices

<details class="exercice">
<summary class="exercice-titre">Cinq exercices</summary>
<p><b>1.</b> Calculer $(1 + 2x)(3 + x + x^2)$ par convolution, puis retrouver le résultat en évaluant en $x = 10$ ($21 \times 113$).</p>
<details class="solution">
<summary>Solution</summary>
<p>$c_0 = 1 \times 3 = 3$, $c_1 = 1 \times 1 + 2 \times 3 = 7$, $c_2 = 1 \times 1 + 2 \times 1 = 3$, $c_3 = 2 \times 1 = 2$&nbsp;: $3 + 7x + 3x^2 + 2x^3$. En $x = 10$, on trouve $3 + 70 + 300 + 2000 = 2373 = 21 \times 113$.</p>
</details>
<p><b>2.</b> Calculer la TFD de $a = (1, 2, 3, 0)$ avec $N = 4$ ($\omega = \mathrm{i}$).</p>
<details class="solution">
<summary>Solution</summary>
<p>On évalue $A(x) = 1 + 2x + 3x^2$ en $1$, $\mathrm{i}$, $-1$, $-\mathrm{i}$&nbsp;: $A(1) = 6$, $A(\mathrm{i}) = 1 + 2\mathrm{i} - 3 = -2 + 2\mathrm{i}$, $A(-1) = 1 - 2 + 3 = 2$ et $A(-\mathrm{i}) = 1 - 2\mathrm{i} - 3 = -2 - 2\mathrm{i}$. Donc $\hat{a} = (6, -2 + 2\mathrm{i}, 2, -2 - 2\mathrm{i})$.</p>
</details>
<p><b>3.</b> Quelle est la TFD de $(1, 0, 0, 0)$&nbsp;? Et celle de $(1, 1, 1, 1)$&nbsp;?</p>
<details class="solution">
<summary>Solution</summary>
<p>Pour $a = (1, 0, 0, 0)$, $A(x) = 1$ et toutes les valeurs valent $1$&nbsp;: $\hat{a} = (1, 1, 1, 1)$. Pour $a = (1, 1, 1, 1)$, $A(x) = 1 + x + x^2 + x^3$ vaut $4$ en $1$ et $0$ aux trois autres racines quatrièmes de l'unité (somme géométrique)&nbsp;: $\hat{a} = (4, 0, 0, 0)$. Une impulsion est formée de toutes les fréquences à parts égales&nbsp;; un signal constant n'a qu'une fréquence, la fréquence nulle.</p>
</details>
<p><b>4.</b> Montrer que $\omega^{N/2} = -1$ et que les points $\omega^k$ et $\omega^{k + N/2}$ ont le même carré.</p>
<details class="solution">
<summary>Solution</summary>
<p>$\omega^{N/2} = \mathrm{e}^{\mathrm{i}\pi} = -1$. Donc $\omega^{k + N/2} = -\omega^k$, dont le carré est $\omega^{2k}$, comme celui de $\omega^k$.</p>
</details>
<p><b>5.</b> Combien de multiplications faut-il, environ, pour multiplier deux polynômes de degré $1\,023$ par la méthode directe&nbsp;? Et avec la FFT (on prend $N = 2048$ points, et trois transformées)&nbsp;?</p>
<details class="solution">
<summary>Solution</summary>
<p>Méthode directe&nbsp;: $1024^2 \approx 10^6$ multiplications. FFT&nbsp;: une transformée de taille $N = 2048 = 2^{11}$ coûte environ $\frac{N}{2}\log_2 N = 1024 \times 11 \approx 1{,}1 \times 10^4$ multiplications&nbsp;; trois transformées (deux directes, une inverse) en font $3{,}4 \times 10^4$, plus $2048$ produits terme à terme. Le rapport est d'environ $30$ pour cette taille.</p>
</details>
</details>

