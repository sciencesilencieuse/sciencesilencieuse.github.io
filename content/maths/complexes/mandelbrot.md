+++
title = "Ensemble de Mandelbrot"
date = 2021-03-06T14:20:50+01:00
weight = 4
csscommun = ["maths.css"]
+++

<style>
.mj-grille
{
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.6em;
}
.mj-grille canvas
{
    max-width: 100%;
    width: 100%;
    height: auto;
    margin: 0.2em auto;
    border: 1px solid #E2E8F0;
}
@media (max-width: 640px)
{
    .mj-grille
    {
        grid-template-columns: 1fr;
    }
}
</style>

# Ensemble de Mandelbrot

L'ensemble de Mandelbrot est une des fractales les plus célèbres. Toute sa complexité sort pourtant d'un geste minuscule, répété&nbsp;: élever un [nombre complexe](../plan/) au carré, puis ajouter $c$. Le carré double l'angle, l'addition déplace, et l'on recommence.

<div class="bloc bloc-def">
<div class="bloc-titre">Ensemble de Mandelbrot</div>

L'**ensemble de Mandelbrot** est l'ensemble des nombres complexes $c$ pour lesquels la suite définie par

<p style="text-align:center">$z_0 = 0, \qquad z_{n+1} = z_n^2 + c$</p>

reste bornée. On montre que la suite diverge dès que $|z\_n| > 2$.

</div>

Pour chaque point $c$ du plan complexe (qui correspond à un pixel de l'image)&nbsp;:
<ol style="margin-top:0;">
<li>si la suite ne diverge pas, le point appartient à l'ensemble&nbsp;;</li>
<li>si la suite diverge, la couleur correspond à la vitesse de divergence (le nombre d'itérations nécessaires pour que le module de $z_n$ dépasse une certaine valeur seuil, 2 ici). Plus la divergence sera rapide, plus le point sera blanc.</li>
</ol>

## Mandelbrot, catalogue des Julia

Dans la figure suivante, on choisit $c$ en cliquant (ou en glissant) sur l'ensemble de Mandelbrot. La ligne rose en pointillés relie les premiers termes de la suite $z\_0 = 0$, $z\_1 = c$, $z\_2 = c^2 + c$, etc., et la figure de droite montre l'ensemble de Julia associé à $c$.

<div class="fig" style="max-width:46rem">
<div class="fig-titre">Ensemble de Mandelbrot et ensemble de Julia</div>
<div class="mj-grille">
<div><canvas id="mj-m" width="360" height="288" role="img" aria-label="L'ensemble de Mandelbrot : cliquer ou glisser pour choisir le nombre complexe c" style="touch-action:none;cursor:crosshair;"></canvas></div>
<div><canvas id="mj-j" width="360" height="288" role="img" aria-label="L'ensemble de Julia associé au nombre c choisi"></canvas></div>
</div>
<p class="fig-ctl"><button type="button" data-mj="-0.3,0">cardioïde principale</button><button type="button" data-mj="-1,0">bulbe de période 2</button><button type="button" data-mj="-0.1226,0.7449">lapin (période 3)</button><button type="button" data-mj="0,1">dendrite (c = i)</button><button type="button" data-mj="-1.7549,0">avion</button><button type="button" data-mj="0.5,0.5">hors de l'ensemble</button></p>
<p class="fig-val" id="mj-val"></p>
<p class="fig-val note">À gauche, l'ensemble de Mandelbrot (en bleu foncé) et la suite des premiers termes pour le <i>c</i> choisi (en rose). À droite, l'ensemble de Julia de ce <i>c</i>.</p>
</div>
<script>
(function () {
  var cm = document.getElementById('mj-m'), cj = document.getElementById('mj-j'), val = document.getElementById('mj-val'), mx = cm.getContext('2d'), jx = cj.getContext('2d');
  var W = 360, H = 288, MR0 = -2.2, MI1 = 1.2, MS = 120, JS = 100, MAG = '#970E53', c = [-0.1226, 0.7449], ITM = 90, ITJ = 90, fond = null, plan = false;
  function fr(x, d) { if (Math.abs(x) < 0.5 * Math.pow(10, -d)) { x = 0; } return x.toFixed(d).replace('.', ',').replace('-', '−'); }
  function teinte(it, max) {
    if (it >= max) { return [0, 58, 98]; }
    var t = Math.pow(it / max, 0.45);
    return [Math.round(255 - t * 150), Math.round(255 - t * 110), Math.round(255 - t * 60)];
  }
  function fondM() {
    var img = mx.createImageData(W, H), x, y, o, zr, zi, cr, ci, it, t, col;
    for (y = 0; y < H; y++) { for (x = 0; x < W; x++) {
      cr = MR0 + x / MS; ci = MI1 - y / MS; zr = 0; zi = 0;
      for (it = 0; it < ITM; it++) { t = zr * zr - zi * zi + cr; zi = 2 * zr * zi + ci; zr = t; if (zr * zr + zi * zi > 4) { break; } }
      col = teinte(it, ITM); o = 4 * (y * W + x); img.data[o] = col[0]; img.data[o + 1] = col[1]; img.data[o + 2] = col[2]; img.data[o + 3] = 255;
    } }
    fond = img;
  }
  function julia() {
    var w = 240, h = 192, img = jx.createImageData(w, h), x, y, o, zr, zi, it, t, col, s = JS * 360 / w;
    for (y = 0; y < h; y++) { for (x = 0; x < w; x++) {
      zr = (x - w / 2) / (JS * w / 360 * 1); zi = (h / 2 - y) / (JS * w / 360 * 1);
      for (it = 0; it < ITJ; it++) { t = zr * zr - zi * zi + c[0]; zi = 2 * zr * zi + c[1]; zr = t; if (zr * zr + zi * zi > 4) { break; } }
      col = teinte(it, ITJ); o = 4 * (y * w + x); img.data[o] = col[0]; img.data[o + 1] = col[1]; img.data[o + 2] = col[2]; img.data[o + 3] = 255;
    } }
    var tmp = document.createElement('canvas'); tmp.width = w; tmp.height = h; tmp.getContext('2d').putImageData(img, 0, 0);
    jx.imageSmoothingEnabled = true; jx.clearRect(0, 0, W, H); jx.drawImage(tmp, 0, 0, W, H);
  }
  function orbite() {
    var zr = 0, zi = 0, k, t, pts = [[0, 0]], sorti = -1;
    for (k = 0; k < 400; k++) { t = zr * zr - zi * zi + c[0]; zi = 2 * zr * zi + c[1]; zr = t; if (k < 40) { pts.push([zr, zi]); } if (zr * zr + zi * zi > 4 && sorti < 0) { sorti = k + 1; } if (zr * zr + zi * zi > 1e12) { break; } }
    return { pts: pts, sorti: sorti, zr: zr, zi: zi };
  }
  function dessinerM() {
    mx.putImageData(fond, 0, 0);
    var o = orbite(), i, X = function (p) { return (p[0] - MR0) * MS; }, Y = function (p) { return (MI1 - p[1]) * MS; };
    mx.strokeStyle = MAG; mx.lineWidth = 1.6; mx.setLineDash([4, 3]); mx.beginPath();
    for (i = 0; i < o.pts.length; i++) { if (i === 0) { mx.moveTo(X(o.pts[i]), Y(o.pts[i])); } else { mx.lineTo(X(o.pts[i]), Y(o.pts[i])); } }
    mx.stroke(); mx.setLineDash([]);
    mx.fillStyle = MAG; for (i = 1; i < o.pts.length && i < 12; i++) { mx.beginPath(); mx.arc(X(o.pts[i]), Y(o.pts[i]), 2.4, 0, 6.2832); mx.fill(); }
    mx.fillStyle = '#fff'; mx.strokeStyle = MAG; mx.lineWidth = 2; mx.beginPath(); mx.arc(X(c), Y(c), 5.5, 0, 6.2832); mx.fill(); mx.stroke();
    val.innerHTML = '<b>c = ' + fr(c[0], 4) + (c[1] < 0 ? ' − ' : ' + ') + fr(Math.abs(c[1]), 4) + ' i</b> &nbsp;:&nbsp; ' + (o.sorti < 0 ? 'la suite reste bornée sur les 400 premiers termes, <i>c</i> appartient (probablement) à l\'ensemble de Mandelbrot&nbsp;: l\'ensemble de Julia est d\'un seul tenant.' : 'la suite dépasse 2 en module au terme <i>n</i> = ' + o.sorti + ', <i>c</i> n\'appartient pas à l\'ensemble&nbsp;: l\'ensemble de Julia est une poussière de points.');
  }
  function choisir(re, im) { c = [re, im]; if (!plan) { plan = true; requestAnimationFrame(function () { plan = false; dessinerM(); julia(); }); } }
  function depuis(e) { var r = cm.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H; return [MR0 + x / MS, MI1 - y / MS]; }
  var glisse = false;
  cm.addEventListener('pointerdown', function (e) { glisse = true; cm.setPointerCapture(e.pointerId); var p = depuis(e); choisir(p[0], p[1]); e.preventDefault(); });
  cm.addEventListener('pointermove', function (e) { if (!glisse) { return; } var p = depuis(e); choisir(p[0], p[1]); });
  cm.addEventListener('pointerup', function () { glisse = false; }); cm.addEventListener('pointercancel', function () { glisse = false; });
  Array.prototype.forEach.call(document.querySelectorAll('button[data-mj]'), function (b) { b.addEventListener('click', function () { var v = b.getAttribute('data-mj').split(','); choisir(parseFloat(v[0]), parseFloat(v[1])); }); });
  fondM(); dessinerM(); julia();
})();
</script>

L'**ensemble de Julia** $J\_c$ est la frontière de l'ensemble des points $z$ dont l'orbite $z \mapsto z^2 + c$ reste bornée. L'ensemble de Mandelbrot en est le catalogue&nbsp;: $J\_c$ est d'un seul tenant si et seulement si $c$ appartient à l'ensemble de Mandelbrot, et il se pulvérise en poussière sinon. La cardioïde principale contient les $c$ pour lesquels la suite converge vers un point fixe&nbsp;; chaque bulbe correspond à une orbite périodique, de période $2$, $3$, $4$, etc.

## La vallée des hippocampes

<video width="1200" poster="/mandelposter.png" controls style="display:block; max-width:100%; position:relative; margin-left:auto; margin-right: auto; border-radius:5px;">
  <source src="/mandelbrot.mp4" type="video/mp4">
</video>


La vidéo montre une zone à la frontière de l'ensemble appelée vallée des hippocampes pour un nombre d'itérations croissant.

<pre><code class="language-python">import numpy as np
import matplotlib.pyplot as plt
    
def mandelbrot(c, max_iter):
    z = complex(0, 0)
    for n in range(max_iter):
        if abs(z) > 2.0:
            # Calcul pour lisser la couleur
            log_zn = np.log(z.real*z.real + z.imag*z.imag) / 2.0
            nu = np.log(log_zn / np.log(2)) / np.log(2) if log_zn > 0 else 0
            n = n + 1 - nu
            break
        z = z*z + c
    return n / max_iter  # Normalisation pour assurer une transition douce

centre = (-0.06783611264225832-0.0025,0.6617460391250546+0.0005)

# Paramètres de l'image
width, height = 2000, 1000
x_min, x_max = centre[0]-0.004, centre[0]+0.004
y_min, y_max = centre[1]-0.002, centre[1]+0.002

# Création de l'image
for i in range(27,301):  # Générer 20 images avec des itérations croissantes
    img = np.zeros((height, width))
    for x in range(width):
        for y in range(height):
            c = complex(x_min + (x / width) * (x_max - x_min),
                        y_min + (y / height) * (y_max - y_min))
            m = mandelbrot(c, i)
            img[y, x] = m
    #img = (img - np.min(img)) / (np.max(img) - np.min(img))  # Normalisation
    plt.imsave(f'mandelbrot/mandelbrot_{i:03d}.png', img, cmap='Blues')
    print(i)
</code></pre>

## Une fractale et ses cousines

La même itération, suivie sur la seule droite réelle, est celle qui mène au chaos par doublements de période. La page [La route vers le chaos](../../../physique/chaos/route/) pose les deux dessins l'un au-dessus de l'autre, et ils s'emboîtent.

<details class="encadre">
<summary class="encadre-titre">Les centres des bulbes sont des entiers algébriques</summary>
<p>Un point $c$ est le centre d'un bulbe de période $n$ lorsque $z_n = 0$. Or $z_n$ est un polynôme en $c$, $P_n(c)$, défini par $P_1(c) = c$ et $P_{k+1}(c) = P_k(c)^2 + c$. Ces polynômes sont unitaires, à coefficients entiers, de degré $2^{n-1}$&nbsp;: leurs racines sont des <a href="../racines/#entiers-algébriques">entiers algébriques</a>. Ainsi $P_2(c) = c^2 + c$ a pour racines $0$ (le centre du bulbe principal) et $-1$ (celui du bulbe de période $2$), et $P_3(c) = c\,(c^3 + 2c^2 + c + 1)$ donne, outre $0$, les trois racines de $c^3 + 2c^2 + c + 1$&nbsp;: le nombre réel $-1{,}7549\ldots$ (le centre de l'«&nbsp;avion&nbsp;», sur l'axe réel) et les deux nombres complexes conjugués $-0{,}1226 \pm 0{,}7449\,\mathrm{i}$, centres des deux «&nbsp;lapins&nbsp;» de période $3$.</p>
</details>

La méthode de Newton de la page [Équations](../../algebre/equations/) est elle aussi une itération dans le plan complexe, $z \mapsto z - \frac{P(z)}{P'(z)}$. Ses [bassins d'attraction](../../algebre/equations/#quand-newton-hésite--les-bassins-fractals) sont des fractales de la même famille&nbsp;: on regarde où l'orbite de chaque point finit par aller.

## Exercice

<details class="exercice">
<summary class="exercice-titre">Un exercice</summary>
<p>Le complexe $c = \mathrm{i}$ appartient-il à l'ensemble de Mandelbrot&nbsp;?</p>
<details class="solution">
<summary>Solution</summary>
<p>On calcule $z_0 = 0$, $z_1 = \mathrm{i}$, $z_2 = \mathrm{i}^2 + \mathrm{i} = -1 + \mathrm{i}$, $z_3 = (-1 + \mathrm{i})^2 + \mathrm{i} = -2\mathrm{i} + \mathrm{i} = -\mathrm{i}$, $z_4 = (-\mathrm{i})^2 + \mathrm{i} = -1 + \mathrm{i}$. On retrouve $z_2$&nbsp;: la suite est ensuite périodique, de période $2$, donc bornée. Le point $\mathrm{i}$ appartient à l'ensemble de Mandelbrot.</p>
</details>
</details>
