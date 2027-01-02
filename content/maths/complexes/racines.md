+++
title = "Paysages de racines"
date = 2021-03-06T14:20:50+01:00
weight = 3
csscommun = ["maths.css"]
+++

# Paysages de racines

Une équation, quelques racines&nbsp;: rien de bien spectaculaire. Mais prenons **toutes** les équations d'une même famille, des millions, et marquons un point à l'endroit de chaque racine dans le [plan complexe](../plan/). Des dentelles apparaissent, des trous, des cercles, des droites. Rien n'a été dessiné exprès. Cette page montre deux de ces paysages, et explique ce qui peut s'expliquer.

## Entiers algébriques

<div class="bloc bloc-def">
<div class="bloc-titre">Nombre algébrique, entier algébrique</div>

Un **nombre algébrique** est un nombre réel ou complexe solution d'une équation polynomiale à coefficients dans le corps $\mathbb{Q}$ des rationnels. Si le polynôme peut être choisi **unitaire** (de coefficient dominant $1$) et à coefficients entiers, on parle d'**entier algébrique**.

</div>

Les entiers relatifs, $\sqrt{2}$ (racine de $x^2 - 2$), le nombre d'or $\frac{1 + \sqrt{5}}{2}$ (racine de $x^2 - x - 1$) et les racines de l'unité (racines de $z^n - 1$) sont des entiers algébriques. Le nombre $\frac{1}{2}$ est algébrique (racine de $2x - 1$) sans être un entier algébrique. Les nombres comme $\pi$ ou $\mathrm{e}$ ne sont racines d'aucun polynôme à coefficients rationnels&nbsp;: on les dit **transcendants**.

## Polynômes à coefficients égaux à 1 ou −1

Traçons l'ensemble des racines des $2^{21}$ (≈ 2 millions) polynômes de degré 20 possibles si chacun des coefficients vaut soit 1, soit -1.<br>
Exemple d'un de ces polynômes&nbsp;: $-x^{20}+x^{19}+x^{18}+x^{17}-x^{16}-x^{15}-x^{14}-x^{13}+x^{12}-x^{11}+x^{10}-x^{9}+x^{8}+x^{7}+x^{6}-x^{5}-x^{4}-x^{3}-x^{2}+x+1$<br>
Un polynôme de degré 20 a 20 racines complexes. On se retrouve donc avec 40 millions de points (dont beaucoup sont aux mêmes endroits)... Et cela donne ça&nbsp;:

![](/racine0.png)

Dans la figure suivante, on choisit le degré $n$&nbsp;: sont tracées les racines des $2^n$ polynômes de degré $n$ dont les coefficients valent $1$ ou $-1$ (le coefficient dominant est pris égal à $1$, puisque $P$ et $-P$ ont les mêmes racines).

<div class="fig" style="max-width:46rem">
<div class="fig-titre">Les racines des polynômes à coefficients 1 ou −1</div>
<p class="fig-ctl"><label for="rp-n">Degré $n$ = <span id="rp-nv" class="badge"></span></label><input type="range" id="rp-n" min="1" max="16" step="1" value="10"></p>
<canvas id="rp-cv" width="600" height="600" role="img" aria-label="Les racines de tous les polynômes de degré n dont les coefficients valent 1 ou −1, dans le plan complexe, que l'on peut déplacer et agrandir" style="touch-action:none;cursor:grab;width:min(100%,560px);max-width:none;"></canvas>
<p class="fig-ctl"><button type="button" id="rp-go">Animer ▶</button><button type="button" id="rp-zp">Zoom +</button><button type="button" id="rp-zm">Zoom −</button><button type="button" id="rp-r">Vue initiale</button><button type="button" id="rp-z1">Près de 1</button><button type="button" id="rp-zi">Près de i</button></p>
<div class="reserve"><p class="fig-val" id="rp-val"></p><p class="fig-val" aria-hidden="true">Degré <b>16</b>&nbsp;: 65 536 polynômes, 1 048 576 racines &nbsp;·&nbsp; calcul en cours (00&nbsp;%)</p></div>
<p class="fig-val note">Le calcul se fait dans la page, en arrière-plan. Glisser pour déplacer, molette ou boutons pour zoomer. Cercle en pointillés&nbsp;: le cercle unité.</p>
</div>
<script>
(function () {
  var cv = document.getElementById('rp-cv'), ctx = cv.getContext('2d'), sn = document.getElementById('rp-n'), nv = document.getElementById('rp-nv'), val = document.getElementById('rp-val'), bGo = document.getElementById('rp-go');
  var W = 600, H = 600, R0 = 1.8, cx = 0, cy = 0, R = R0, n = 10, morceaux = [], total = 0, avance = 0, travail = null, worker = null, cache = {}, auto = null, sale = false, ptr = null;
  /* calcul : pour chaque polynôme x^n + x^(n-1) + a_(n-2) x^(n-2) + ... + a_0 (a_k = ±1), racines par la méthode de Durand-Kerner ;
     les polynômes dont le coefficient de x^(n-1) vaut −1 ont les racines opposées, d'où les 2n points par polynôme */
  var SRC = 'function calc(n,m0,m1){var c=new Float64Array(n+1),zr=new Float64Array(n),zi=new Float64Array(n),out=new Float32Array((m1-m0)*2*n*2),o=0,m,k,i,j,it;' +
    'for(m=m0;m<m1;m++){c[n]=1;c[n-1]=1;for(k=0;k<n-1;k++){c[k]=((m>>k)&1)?1:-1;}' +
    'for(k=0;k<n;k++){var a=6.283185307179586*k/n+0.35;zr[k]=Math.cos(a);zi[k]=Math.sin(a);}' +
    'for(it=0;it<120;it++){var dm=0;for(i=0;i<n;i++){var pr=1,pi=0,t;for(j=n-1;j>=0;j--){t=pr*zr[i]-pi*zi[i]+c[j];pi=pr*zi[i]+pi*zr[i];pr=t;}' +
    'var qr=1,qi=0;for(j=0;j<n;j++){if(j!==i){var xr=zr[i]-zr[j],xi=zi[i]-zi[j];t=qr*xr-qi*xi;qi=qr*xi+qi*xr;qr=t;}}' +
    'var d=qr*qr+qi*qi;if(d<1e-300){continue;}var sr=(pr*qr+pi*qi)/d,si=(pi*qr-pr*qi)/d;zr[i]-=sr;zi[i]-=si;var e=Math.abs(sr)+Math.abs(si);if(e>dm){dm=e;}}if(dm<1e-11){break;}}' +
    'for(k=0;k<n;k++){out[o++]=zr[k];out[o++]=zi[k];out[o++]=-zr[k];out[o++]=-zi[k];}}return out;}';
  var calc = new Function(SRC + ';return calc;')();
  try {
    var url = URL.createObjectURL(new Blob([SRC + ';onmessage=function(e){var d=e.data;postMessage({id:d.id,pts:calc(d.n,d.a,d.b),a:d.a,b:d.b},[]);};'], { type: 'text/javascript' }));
    worker = new Worker(url);
    worker.onmessage = recu;
    worker.onerror = function () { worker = null; };
  } catch (err) { worker = null; }
  var idCalc = 0, TAILLE = 1500;
  function demarrer() {
    idCalc++; morceaux = []; avance = 0; total = Math.pow(2, n - 1); travail = { n: n, id: idCalc };
    suite();
  }
  function suite() {
    if (!travail || travail.n !== n) { return; }
    if (avance >= total) { travail = null; cache[n] = morceaux; legende(); return; }
    var b = Math.min(total, avance + Math.max(1, Math.round(TAILLE * 12 / n)));
    if (worker) { worker.postMessage({ id: idCalc, n: n, a: avance, b: b }); }
    else { var id = idCalc, a = avance; setTimeout(function () { if (id === idCalc) { recu({ data: { id: id, pts: calc(n, a, b), a: a, b: b } }); } }, 0); }
  }
  function recu(e) {
    var d = e.data; if (d.id !== idCalc || !travail) { return; }
    morceaux.push(d.pts); avance = d.b; sale = true; planifier(); legende(); suite();
  }
  function legende() {
    var pts = 0, i; for (i = 0; i < morceaux.length; i++) { pts += morceaux[i].length / 2; }
    nv.textContent = n;
    val.innerHTML = 'Degré <b>' + n + '</b>&nbsp;: ' + Math.pow(2, n).toLocaleString('fr-FR') + ' polynômes, ' + (n * Math.pow(2, n)).toLocaleString('fr-FR') + ' racines' + (travail ? ' &nbsp;·&nbsp; calcul en cours (' + Math.round(100 * avance / total) + '&nbsp;%)' : '');
  }
  var grille = new Float32Array(W * H), img = ctx.createImageData(W, H);
  var STOPS = [[0, [255, 255, 255]], [0.3, [172, 202, 228]], [0.62, [0, 77, 128]], [1, [151, 14, 83]]];
  function couleur(t) { var i; for (i = 1; i < STOPS.length; i++) { if (t <= STOPS[i][0]) { var a = STOPS[i - 1], b = STOPS[i], u = (t - a[0]) / (b[0] - a[0]); return [a[1][0] + (b[1][0] - a[1][0]) * u, a[1][1] + (b[1][1] - a[1][1]) * u, a[1][2] + (b[1][2] - a[1][2]) * u]; } } return STOPS[STOPS.length - 1][1]; }
  function dessiner() {
    var r = n <= 8 ? 3 : (R < 0.5 ? 3 : R < 1.2 ? 2 : 1), k, i, x, y, dx, dy, p, w, s = W / (2 * R), mx = 0, c, v, o;
    grille.fill(0);
    for (k = 0; k < morceaux.length; k++) {
      var a = morceaux[k];
      for (i = 0; i < a.length; i += 2) {
        x = Math.round((a[i] - cx) * s + W / 2); y = Math.round(H / 2 - (a[i + 1] - cy) * s);
        if (x < r || y < r || x >= W - r || y >= H - r) { continue; }
        for (dy = -r; dy <= r; dy++) { for (dx = -r; dx <= r; dx++) { w = r === 1 ? (dx === 0 && dy === 0 ? 1 : 0.35) : Math.exp(-(dx * dx + dy * dy) / (0.55 * r * r)); grille[(y + dy) * W + x + dx] += w; } }
      }
    }
    for (p = 0; p < grille.length; p++) { if (grille[p] > mx) { mx = grille[p]; } }
    var ech = [], q99; for (p = 0; p < grille.length; p += 5) { if (grille[p] > 0) { ech.push(grille[p]); } }
    ech.sort(function (u, v) { return u - v; }); q99 = ech.length ? ech[Math.floor(0.985 * (ech.length - 1))] : 1;
    var ref = Math.log(1 + Math.max(n <= 8 ? mx * 0.9 : q99 * 1.4, 1));
    for (p = 0; p < grille.length; p++) {
      v = grille[p]; o = 4 * p;
      if (v <= 0) { img.data[o] = 255; img.data[o + 1] = 255; img.data[o + 2] = 255; img.data[o + 3] = 255; continue; }
      c = couleur(Math.min(1, Math.pow(Math.log(1 + v) / ref, 0.85)));
      img.data[o] = c[0]; img.data[o + 1] = c[1]; img.data[o + 2] = c[2]; img.data[o + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    ctx.strokeStyle = 'rgba(100,116,139,0.4)'; ctx.lineWidth = 1; ctx.setLineDash([5, 4]);
    ctx.beginPath(); ctx.arc(W / 2 - cx * s, H / 2 + cy * s, s, 0, 6.2832); ctx.stroke(); ctx.setLineDash([]);
    ctx.beginPath(); ctx.moveTo(0, H / 2 + cy * s); ctx.lineTo(W, H / 2 + cy * s); ctx.moveTo(W / 2 - cx * s, 0); ctx.lineTo(W / 2 - cx * s, H); ctx.stroke();
    ctx.fillStyle = '#475569'; ctx.font = '13px Georgia, serif'; ctx.textAlign = 'left';
    ctx.fillText('1', W / 2 - cx * s + s + 4, H / 2 + cy * s - 5); ctx.fillText('i', W / 2 - cx * s + 5, H / 2 + cy * s - s - 4);
  }
  var dtmp = 0;
  function planifier() { if (!dtmp) { dtmp = requestAnimationFrame(function () { dtmp = 0; dessiner(); }); } }
  function zoomer(f, ux, uy) { var nR = Math.max(0.01, Math.min(R0, R * f)), zr = cx + R * ux, zi = cy - R * uy; R = nR; cx = zr - R * ux; cy = zi + R * uy; borner(); planifier(); }
  function borner() { cx = Math.max(-2.5, Math.min(2.5, cx)); cy = Math.max(-2.5, Math.min(2.5, cy)); }
  function rel(e) { var r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 2 - 1, (e.clientY - r.top) / r.height * 2 - 1]; }
  cv.addEventListener('wheel', function (e) { e.preventDefault(); var u = rel(e); zoomer(e.deltaY < 0 ? 0.8 : 1.25, u[0], u[1]); }, { passive: false });
  cv.addEventListener('pointerdown', function (e) { cv.setPointerCapture(e.pointerId); ptr = [e.clientX, e.clientY]; cv.style.cursor = 'grabbing'; });
  cv.addEventListener('pointermove', function (e) { if (!ptr) { return; } var r = cv.getBoundingClientRect(); cx -= (e.clientX - ptr[0]) / r.width * 2 * R; cy += (e.clientY - ptr[1]) / r.height * 2 * R; ptr = [e.clientX, e.clientY]; borner(); planifier(); });
  function lache() { ptr = null; cv.style.cursor = 'grab'; }
  cv.addEventListener('pointerup', lache); cv.addEventListener('pointercancel', lache);
  cv.addEventListener('dblclick', function (e) { var u = rel(e); zoomer(0.5, u[0], u[1]); });
  document.getElementById('rp-zp').addEventListener('click', function () { zoomer(0.5, 0, 0); });
  document.getElementById('rp-zm').addEventListener('click', function () { zoomer(2, 0, 0); });
  document.getElementById('rp-r').addEventListener('click', function () { cx = 0; cy = 0; R = R0; planifier(); });
  document.getElementById('rp-z1').addEventListener('click', function () { cx = 1; cy = 0; R = 0.4; planifier(); });
  document.getElementById('rp-zi').addEventListener('click', function () { cx = 0; cy = 1; R = 0.4; planifier(); });
  function choisir(m) {
    n = m; sn.value = m; nv.textContent = m;
    if (cache[m]) { morceaux = cache[m]; travail = null; idCalc++; avance = total = 1; sale = true; legende(); planifier(); }
    else { demarrer(); legende(); }
  }
  sn.addEventListener('input', function () { arreter(); choisir(parseInt(sn.value, 10)); });
  function arreter() { if (auto) { clearInterval(auto); auto = null; bGo.textContent = 'Animer ▶'; } }
  bGo.addEventListener('click', function () {
    if (auto) { arreter(); return; }
    bGo.textContent = 'Pause ❚❚'; var m = 1; choisir(m);
    auto = setInterval(function () { if (travail) { return; } m++; if (m > 16) { arreter(); return; } choisir(m); }, 1100);
  });
  choisir(10);
})();
</script>

{{% notice type="note" round="true" %}}
[Cette page](https://math.ucr.edu/home/baez/roots/) pour en savoir plus. Ça parle même de dragons&nbsp;!
{{% /notice %}}

## Trinômes à coefficients entiers

En représentant dans le plan complexe les racines d'un polynôme de degré 2 dont on fait varier chacun des trois coefficients entiers entre -100 et 100, on obtient la jolie figure suivante (ici dans une zone centrée sur zéro et de rayon 1,7)&nbsp;:

![](/racinarithm.png?width=800px)

D'après la page [Équations](../../algebre/equations/#dans-les-complexes--quand-le-discriminant-est-négatif), pour avoir des racines ailleurs que sur l'axe des abscisses, il faut un discriminant négatif. On obtient alors des solutions complexes conjuguées&nbsp;: $z\_\pm = \frac{-b \pm i\sqrt{4ac - b^2}}{2a}$, c'est-à-dire $z = x \pm \mathrm{i}y$ avec $x = -\frac{b}{2a}$ et $y = \frac{\sqrt{4ac - b^2}}{2a}$ (on suppose $a > 0$, quitte à changer tous les signes).

**Qu'obtient-on si on fixe $a$ et $b$ et qu'on fait varier $c$&nbsp;?**

On obtient des droites verticales plantées aux abscisses $-\frac{b}{2a}$. Ce sont les droites $\operatorname{Re}(z) = x\_0$ au-dessus desquelles vit la «&nbsp;parabole cachée&nbsp;» de la section [Où se cachent les racines complexes d'une parabole&nbsp;?](../../algebre/equations/#racines-cachees)&nbsp;: quand $c$ augmente, la hauteur $y$ des racines au-dessus de l'axe réel augmente aussi.

**Qu'obtient-on si on fixe $a$ et $c$ et qu'on fait varier $b$&nbsp;?**

Prenons le module au carré de nos racines complexes&nbsp;:

<div class="gros">

$$|z|^2 = \left(-\frac{b}{2a}\right)^2 + \left(\frac{\sqrt{4ac - b^2}}{2a}\right)^2 = \frac{b^2 + 4ac - b^2}{4a^2} = \frac{c}{a}$$

</div>

Le module est donc $|z| = \sqrt{\frac{c}{a}}$. Cela signifie que pour un couple $(a, c)$ fixé, toutes les racines obtenues en faisant varier $b$ se trouvent sur un cercle centré à l'origine. Les rayons visibles sont donc des racines carrées de nombres rationnels ($\sqrt{1}$, $\sqrt{2}$, $\sqrt{1/2}$, etc.).

Cette valeur est aussi celle que donnent les relations de Viète (page [Équations](../../algebre/equations/#dans-les-complexes--quand-le-discriminant-est-négatif))&nbsp;: les deux racines étant conjuguées, leur produit $z\overline{z} = |z|^2$ vaut $\frac{c}{a}$.

**Et si on fixe $b$ et $c$ et qu'on fait varier $a$&nbsp;?**

En injectant $z = x + iy$ dans $az^2+bz+c=0$, on obtient&nbsp;:

<div class="gros">

$$a(x + iy)^2 + b(x + iy) + c = 0$$

</div>

<div class="gros">

$$a(x^2 - y^2 + 2ixy) + bx + iby + c = 0$$

</div>

En séparant les parties réelle et imaginaire, on aboutit au système suivant&nbsp;:

<div class="gros">

$$
\begin{cases}
a(x^2 - y^2) + bx + c = 0 & \text{(partie réelle)} \\\\
2axy + by = 0 \implies y(2ax + b) = 0 & \text{(partie imaginaire)} 
\end{cases}
$$

</div>

Comme on étudie les racines complexes, $y ≠ 0$, ce qui impose la condition&nbsp;:

$$2ax + b = 0 \implies a = -\frac{b}{2x}$$

On retrouve que les racines non réelles sont sur la droite $x = -\frac{b}{2a}$&nbsp;: la partie imaginaire de $az^2 + bz + c$ s'annule sur l'axe réel ($y = 0$) ou sur cette droite, les deux lignes tracées dans le plan de la scène 3D de la page [Équations](../../algebre/equations/#racines-cachees).

Substituons cette expression de $a$ dans l'équation de la partie réelle&nbsp;:

$$\left(-\frac{b}{2x}\right)(x^2 - y^2) + bx + c = 0$$

Multiplions toute l'équation par $-2x$ (pour $x \neq 0$)&nbsp;:

$$b(x^2 - y^2) - 2bx^2 - 2cx = 0$$
$$-bx^2 - by^2 - 2cx = 0$$

En multipliant par $-1/b$ (pour $b ≠ 0$), on obtient une équation de cercle caractéristique&nbsp;:

$$x^2 + y^2 + \frac{2c}{b}x = 0$$
En mettant sous forme canonique (complétion du carré)&nbsp;:

$$\left(x + \frac{c}{b}\right)^2 + y^2 = \left(\frac{c}{b}\right)^2$$

Équation de cercles dont le centre est situé sur l'axe des réels à la coordonnée $\left(-\frac{c}{b}, 0\right)$ et de rayon $R = \left|\frac{c}{b}\right|$.<br>
Puisque la distance du centre à l'origine est égale au rayon, tous ces cercles sont tangents à l'axe imaginaire à l'origine $(0,0)$.

**Quid des zones d'exclusion&nbsp;?**

Autour de chaque fraction $\frac{p}{q}$ de l'axe réel, il y a un disque dans lequel aucune racine non réelle ne tombe. Le calcul suivant donne son rayon.

Calculons la distance au carré entre une racine complexe $z = x + iy$ et un point rationnel quelconque $\frac{p}{q}$ situé sur l'axe des abscisses (où $p \in \mathbb{Z}$ et $q \in \mathbb{N}^*$).

$$\left|z - \frac{p}{q}\right|^2 = \left(x - \frac{p}{q}\right)^2 + y^2$$

Nous savons d'autre part que $x = -\frac{b}{2a}$ et $y^2 = \frac{4ac - b^2}{4a^2}$. Injectons ces expressions&nbsp;:

<div class="gros">

$$
\begin{aligned}
\left|z - \frac{p}{q}\right|^2 &= \left(-\frac{b}{2a} - \frac{p}{q}\right)^2 + \frac{4ac - b^2}{4a^2}\\\\
& =\frac{(bq + 2ap)^2 + q^2(4ac - b^2)}{4a^2q^2}
\end{aligned}
$$

</div>


Développons le numérateur&nbsp;:

<div class="gros">

$$b^2q^2 + 4abpq + 4a^2p^2 + 4acq^2 - b^2q^2 = 4a^2p^2 + 4abpq + 4acq^2$$

</div>

En simplifiant par $4a^2$ au numérateur et au dénominateur, on obtient&nbsp;:

$$\left|z - \frac{p}{q}\right|^2 = \frac{ap^2 + bpq + cq^2}{aq^2}$$

Posons $I = ap^2 + bpq + cq^2$. Puisque $a, b, c, p, q$     sont tous des entiers, $I$ est obligatoirement un entier.<br>
De plus, si $I = 0$, cela signifierait que le nombre rationnel $\frac{p}{q}$ est une solution exacte de l'équation $at^2 + bt + c = 0$. Or, nous avons posé comme condition initiale que l'équation possède des racines strictement complexes ($\Delta < 0$). Le polynôme n'admet donc aucune racine réelle. Par conséquent, $I$ ne peut pas être nul&nbsp;:

$$I \in \mathbb{Z}^* \implies |I| \ge 1$$ 

On en déduit l'inégalité fondamentale suivante&nbsp;:

$$\left|z - \frac{p}{q}\right|^2 \ge \frac{1}{a q^2}$$

Comme les coefficients de la figure sont bornés par $N = 100$, la valeur maximale de $a$ est $100$. On obtient donc le rayon d'exclusion minimal théorique autour de n'importe quelle fraction $\frac{p}{q}$ :

$$\left|z - \frac{p}{q}\right| \ge \frac{1}{q\sqrt{100}} = \frac{1}{10q}$$

Conclusion :

Autour de $0$ ($\frac{0}{1}$)&nbsp;: le rayon d'exclusion est de $\frac{1}{10 \times 1} = 0,1$. C'est le grand trou central.<br>
Autour de $1$ et $-1$ ($\frac{1}{1}$ et $\frac{-1}{1}$)&nbsp;: le rayon d'exclusion minimum est également de $\frac{1}{10 \times 1} = 0,1$, mais en pratique, le fait que la partie réelle vale $-\frac{b}{2a}=\pm 1$ impose $|b|=2|a|$ et donc $a$ se balade jusqu'à 50 seulement rendant le trou $\sqrt{2}$ fois plus gros.<br>

Cette loi en $\frac{1}{10q}$ explique pourquoi la taille des zones d'exclusion décroît de manière fractale à mesure que le dénominateur de la fraction augmente.

<details class="encadre">
<summary class="encadre-titre">Liouville et les approximations rationnelles</summary>
<p>L'inégalité $\big|z - \frac{p}{q}\big| \ge \frac{1}{q\sqrt{a}}$ est un cas particulier d'un principe que Joseph Liouville a exploité en 1844&nbsp;: un nombre algébrique irrationnel de degré $d$ ne peut pas être approché par des fractions de dénominateur $q$ à mieux que $\frac{C}{q^d}$ près, pour une constante $C > 0$ qui dépend du nombre. Pour $\sqrt{2}$ ($d = 2$), les meilleures approximations rationnelles sont donc celles des <a href="../../arithmetique/nombresapart/#fractions-continues">fractions continues</a> (page Nombres particuliers), qui atteignent cette vitesse. Liouville a renversé l'argument pour fabriquer des nombres transcendants&nbsp;: un réel qui s'approche des fractions plus vite que toute puissance de $\frac{1}{q}$ n'est racine d'aucun polynôme à coefficients entiers. L'exemple $\sum_{k \ge 1} 10^{-k!}$ est la constante de Liouville.</p>
</details>

## Exercice

<details class="exercice">
<summary class="exercice-titre">Un exercice</summary>
<p>Vérifier l'inégalité $\left|z - \frac{p}{q}\right| \ge \frac{1}{q\sqrt{a}}$ pour les racines de $x^2 + x + 1$ et la fraction $\frac{0}{1}$, puis $-\frac{1}{2}$.</p>
<details class="solution">
<summary>Solution</summary>
<p>Les racines sont $z = \frac{-1 \pm \mathrm{i}\sqrt{3}}{2}$, de module $1$, et $a = 1$. Pour $\frac{p}{q} = 0$ ($q = 1$), $|z| = 1 \ge 1$&nbsp;: l'inégalité est une égalité. Pour $-\frac{1}{2}$ ($q = 2$), $\left|z + \frac{1}{2}\right| = \frac{\sqrt{3}}{2} \approx 0{,}87 \ge \frac{1}{2}$.</p>
</details>
</details>
