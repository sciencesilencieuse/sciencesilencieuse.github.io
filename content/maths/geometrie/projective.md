+++
title = "Géométrie projective"
date = 2021-03-06T14:20:50+01:00
weight = 8
chapter = false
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
.fig canvas
{
    display: block;
    margin: 0.4em auto;
    width: 100%;
    max-width: 420px;
    height: auto;
    border-radius: 8px;
}
.fig .scene3d canvas
{
    display: block;
    width: 100%;
    max-width: none;
    margin: 0.4em auto;
    border: 1px solid #E2E8F0;
    border-radius: 10px;
    background: #fff;
}
.scene3d-erreur
{
    color: #970E53;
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
    font-size: 1em;
    padding: 0.1em 0.4em;
    max-width: 100%;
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
.fig-ctl select.sel-seul
{
    display: block;
    margin: 0.3em auto;
    text-align-last: center;
}
.fig-val.note
{
    font-size: 0.85em;
    color: #64748B;
}
.fig-ctl .coef
{
    display: inline-block;
    margin: 0.1em 0.25em;
}
.fig-ctl .coef input
{
    width: 3.8em;
    font-size: 0.95em;
    text-align: center;
}
.fig-val
{
    font-size: 0.95em;
    color: #334155;
    margin: 0.2em 0;
}
.tbl
{
    border-collapse: collapse;
    border: none;
    margin: 0.8em auto;
    font-size: 0.95em;
    max-width: 100%;
}
.tbl td, .tbl th
{
    border: 1px solid #C7DDDC;
    padding: 0.3em 0.7em;
    text-align: center;
}
.tbl th
{
    background: #EEF4FA;
}
.bloc-prop .tbl
{
    border-collapse: separate;
    border-spacing: 0;
    margin: 0.7em auto 0.9em;
    background: #fff;
    border: 1px solid #E3C48F;
    border-radius: 8px;
    overflow: hidden;
}
.bloc-prop .tbl th, .bloc-prop .tbl td
{
    border: none;
    border-bottom: 1px solid #F0DDBE;
    padding: 0.4em 0.9em;
    background: #fff;
}
.bloc-prop .tbl tr:last-child th, .bloc-prop .tbl tr:last-child td
{
    border-bottom: none;
}
.bloc-prop .tbl th
{
    background: #F8E8CE;
    color: #8A5208;
    text-align: left;
    white-space: nowrap;
    border-right: 2px solid #E3C48F;
}
.bloc-prop .tbl tr:first-child td
{
    background: #FDF3E1;
    color: #8A5208;
}
.bloc-prop .tbl td
{
    min-width: 3.2em;
}
@media (max-width: 480px)
{
    .bloc-prop .tbl th, .bloc-prop .tbl td
    {
        padding: 0.35em 0.45em;
        font-size: 0.92em;
    }
    .bloc-prop .tbl td
    {
        min-width: 0;
    }
    .bloc-prop .tbl mjx-container, .bloc-prop .tbl mjx-math
    {
        white-space: nowrap !important;
    }
}
.bloc-prop .tbl caption
{
    caption-side: top;
    color: #8A5208;
    font-size: 0.9em;
    font-style: italic;
    padding-bottom: 0.3em;
}
.bloc-prop .tbl td:nth-child(3)
{
    font-weight: bold;
    border-left: 1px dashed #E3C48F;
    border-right: 1px dashed #E3C48F;
}
.fig
{
    background: #FAFCFE;
    border: 1px solid #D5DFEA;
    border-radius: 14px;
    padding: 0.7em 0.9em 0.8em;
    box-shadow: 0 1px 3px rgba(15, 40, 80, 0.08);
}
.fig-titre
{
    font-weight: bold;
    color: #004D80;
    font-size: 0.95em;
    letter-spacing: 0.01em;
    margin: 0 0 0.35em;
    padding-bottom: 0.3em;
    border-bottom: 1px solid #E3EAF2;
}
.fig > svg
{
    background: #fff;
    border: 1px solid #E2E8F0;
    border-radius: 10px;
    box-sizing: border-box;
}
.fig canvas
{
    border: 1px solid #E2E8F0;
    box-sizing: border-box;
}
.fig-ctl label
{
    color: #334155;
}
.fig-ctl .badge, .badge
{
    display: inline-block;
    min-width: 2.6em;
    padding: 0 0.55em;
    border-radius: 999px;
    background: #E2EEF9;
    color: #004D80;
    font-weight: bold;
    font-variant-numeric: tabular-nums;
}
.fig-ctl input[type="range"]
{
    height: 1.4em;
    cursor: pointer;
}
.fig-ctl input[type="number"], .fig-ctl select
{
    border: 1px solid #B6C4D4;
    border-radius: 8px;
    background: #fff;
    color: #1E293B;
    padding: 0.2em 0.4em;
    box-shadow: inset 0 1px 2px rgba(15, 40, 80, 0.06);
}
.fig-ctl input[type="number"]:focus, .fig-ctl select:focus
{
    outline: 2px solid #7FB0DB;
    outline-offset: 1px;
}
.fig-ctl button
{
    border: 1px solid #9DB8D3;
    border-radius: 999px;
    background: #fff;
    color: #004D80;
    padding: 0.2em 0.9em;
    margin: 0.2em 0.15em;
    box-shadow: 0 1px 2px rgba(15, 40, 80, 0.1);
    transition: background 0.15s, border-color 0.15s, transform 0.05s;
}
.fig-ctl button:hover
{
    background: #E8F1FA;
    border-color: #004D80;
}
.fig-ctl button:active
{
    transform: translateY(1px);
    box-shadow: none;
}
.fig-ctl button:focus-visible
{
    outline: 2px solid #7FB0DB;
    outline-offset: 2px;
}
.fig-val
{
    background: #fff;
    border: 1px solid #E2E8F0;
    border-radius: 10px;
    padding: 0.4em 0.8em;
    margin: 0.55em auto 0.2em;
    max-width: 34rem;
}
.fig-val:empty
{
    display: none;
}
.fig-val.note
{
    background: none;
    border: none;
    padding: 0.1em 0.4em;
}
.sysaff
{
    display: grid;
    grid-template-columns: auto auto auto auto auto auto;
    align-items: center;
    justify-content: center;
    justify-items: center;
    column-gap: 0.28em;
    row-gap: 0.15em;
    margin: 0.5em auto 0.7em;
    padding: 0.35em 0.9em;
    width: fit-content;
    max-width: 100%;
    font-family: Georgia, "Times New Roman", serif;
    font-size: 1.3em;
    background: #fff;
    border: 1px solid #E2E8F0;
    border-radius: 10px;
}
.sysaff .acc
{
    grid-row: 1 / span 2;
    font-size: 2.9em;
    font-weight: 100;
    line-height: 1;
    color: #94A3B8;
    margin-right: 0.1em;
}
.sysaff i
{
    font-style: italic;
}
.sysaff .tr
{
    white-space: nowrap;
}
.sysaff .a { justify-self: end; }
.sysaff .c { justify-self: start; }
.rel
{
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 0.25em 0.3em;
    max-width: 30rem;
    margin: 0.35em auto;
    padding: 0.3em 0.6em;
    border-left: 5px solid var(--c);
    border-radius: 8px;
    background: #fff;
    border-top: 1px solid #E2E8F0;
    border-right: 1px solid #E2E8F0;
    border-bottom: 1px solid #E2E8F0;
}
.rel .relnum
{
    font-weight: bold;
    color: var(--c);
    margin-right: 0.3em;
}
.rel .coef
{
    display: inline-flex;
    align-items: center;
    gap: 0.25em;
    margin: 0;
    line-height: 1;
}
.rel .coef input, .rel select
{
    box-sizing: border-box;
    height: 2.1em;
    margin: 0;
    font-size: 1em;
    line-height: 1.2;
    vertical-align: middle;
}
.rel .coef input
{
    width: 3.8em;
}
.rel select
{
    padding: 0 0.3em;
}
.la
{
    --s: 32px;
}
@media (max-width: 420px)
{
    .la
    {
        --s: 27px;
    }
}
.c
{
    display: inline-block;
    width: var(--s);
    height: var(--s);
    border-radius: 7px;
    box-sizing: border-box;
    border: 1.5px solid transparent;
    flex: none;
}
.c-d { background: #E3EEF8; border-color: #C5D9EA; }
.c-d.u { background: #004D80; border-color: #004D80; }
.c-p { background: #FBF0DD; border-color: #EDD3A8; }
.c-p.u { background: #C2770B; border-color: #C2770B; }
.c-s { background: #F6E3EC; border-color: #E6BDD0; }
.c-s.u { background: #970E53; border-color: #970E53; }
.c.clic { cursor: pointer; }
.c.clic:hover { filter: brightness(0.9); }
.c.err { box-shadow: 0 0 0 3px #DC2626; }
.c.pv { box-shadow: 0 0 0 3px #970E53; }
.c.corr { box-shadow: 0 0 0 3px #006C65; }
.c.dim { opacity: 0.28; }
.c.mini { width: 13px; height: 13px; border-radius: 4px; vertical-align: middle; }
.c.mini2 { width: 20px; height: 20px; border-radius: 5px; }
.la-sw
{
    display: inline-block;
    width: 22px;
    height: 4px;
    border-radius: 2px;
    vertical-align: middle;
}
.la-lg
{
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 3px;
    margin: 3px 0;
}
.la-lg.inl
{
    display: inline-flex;
    margin: 0 0.2em;
    vertical-align: middle;
}
.la-lab
{
    width: 4.6em;
    text-align: right;
    padding-right: 0.5em;
    color: #475569;
    font-style: italic;
}
.la-trait
{
    height: 2px;
    margin: 4px auto;
    width: calc(6 * (var(--s) + 3px) + 4.6em);
    max-width: 100%;
    background: #94A3B8;
}
.la-eq
{
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5em;
    margin: 0.4em 0;
}
.la-op
{
    font-size: 1.5em;
    color: #475569;
}
.la-ent
{
    display: grid;
    grid-template-columns: repeat(4, var(--s));
    gap: 3px;
    margin-bottom: 4px;
    text-align: center;
    font-size: 0.85em;
    color: #94A3B8;
}
.la-colh.on
{
    color: #970E53;
    font-weight: bold;
}
.la-g4
{
    display: grid;
    grid-template-columns: repeat(4, var(--s));
    gap: 3px;
}
.la-col
{
    display: grid;
    gap: 3px;
}
.la-col7
{
    display: grid;
    gap: 0;
}
.la-nom
{
    font-size: 0.8em;
    color: #64748B;
    width: 1.8em;
    text-align: left;
    font-style: italic;
}
.la-bloc
{
    margin: 0.5em 0;
    text-align: center;
}
.la-titre
{
    font-size: 0.85em;
    color: #475569;
    margin-bottom: 2px;
}
.la-g7
{
    display: grid;
    grid-template-columns: repeat(7, var(--s));
    gap: 3px;
    justify-content: center;
}
.la-gk
{
    display: grid;
    gap: 3px;
    justify-content: center;
}
.la-barres
{
    margin-bottom: 3px;
}
.la-barre
{
    height: 6px;
    border-radius: 3px;
}
.la-barre.pv { background: #970E53; }
.la-barre.lb { background: #004D80; }
.la-boules
{
    display: grid;
    grid-template-columns: repeat(16, 1fr);
    gap: 2px;
    max-width: 440px;
    margin: 0.4em auto;
}
.la-bc
{
    aspect-ratio: 1;
    border-radius: 3px;
    cursor: pointer;
}
.la-bc.sel
{
    outline: 3px solid #0F172A;
    outline-offset: -1px;
}
.la-info
{
    text-align: center;
    min-height: 3.4em;
    margin: 0.3em 0;
}
.la-aide
{
    color: #64748B;
    font-size: 0.92em;
}
table.dico
{
    border-collapse: collapse;
    border: none;
    margin: 1em auto;
    font-size: 0.92em;
    width: 100%;
    max-width: 44rem;
}
.dico th
{
    background: #EEF4FA;
    color: #004D80;
    border: none;
    border-bottom: 2px solid #004D80;
    padding: 0.35em 0.6em;
    text-align: left;
}
.dico td
{
    border: none;
    border-bottom: 1px solid #E2E8F0;
    padding: 0.4em 0.6em;
    vertical-align: top;
    text-align: left;
}
@media (max-width: 640px)
{
    .dico thead
    {
        display: none;
    }
    table.dico, .dico tbody, .dico tr, .dico td
    {
        display: block;
        width: 100%;
        box-sizing: border-box;
    }
    .dico tr
    {
        border: 1px solid #D5DFEA;
        border-radius: 10px;
        margin: 0.6em 0;
        padding: 0.3em 0.7em;
        background: #FAFCFE;
    }
    .dico td
    {
        border: none;
        padding: 0.15em 0;
    }
    .dico td::before
    {
        content: attr(data-l) " : ";
        font-weight: bold;
        color: #004D80;
    }
}
#f2-panel .la-lab, #f3-panel .la-lab
{
    width: 8em;
    white-space: nowrap;
}
</style>

# Géométrie projective

Sur un tableau, les rails d'une voie ferrée se rejoignent à l'horizon, alors que dans la réalité ils ne se rencontrent jamais. Les peintres de la Renaissance ont appris à dessiner cette convergence, puis les géomètres ont transformé cette astuce de dessinateur en une géométrie. En ajoutant au plan des «&nbsp;points à l'infini&nbsp;» où se rejoignent les parallèles, on obtient un plan où **deux droites se coupent toujours**, et où les points et les droites jouent des rôles parfaitement symétriques&nbsp;: c'est la géométrie projective.

## Parallèles qui se rejoignent&nbsp;: la perspective

Un œil, ou un appareil photo, est un point d'où partent des rayons vers les objets. L'image se forme là où ces rayons traversent un écran. Plaçons l'œil à la hauteur $h$ au-dessus d'un sol plat, regardant à l'horizontale, avec un écran à la distance $f$ de lui. Un point du sol situé à la distance $X$ à droite et $Z$ devant l'œil est vu en

<p style="text-align:center">$(X, Z) \longmapsto \left(f\,\dfrac{X}{Z},\; f\,\dfrac{h}{Z}\right)$</p>

(la seconde coordonnée mesure la hauteur sous l'horizon). Quand $Z$ grandit, ce point se rapproche de l'horizon. Plus précisément, les points d'une droite du sol de direction $(\sin\theta, \cos\theta)$ s'écrivent $(X\_0 + t\sin\theta,\ Z\_0 + t\cos\theta)$, et leur image tend, quand $t \to +\infty$, vers le point $(f\tan\theta,\ 0)$ de l'horizon, **quelle que soit** la droite choisie dans cette direction. Toutes les parallèles d'une même direction se rejoignent donc au même point de fuite. Dans la figure suivante, on fait tourner un sol carrelé&nbsp;: chaque direction a son point de fuite sur l'horizon.

<div class="fig" style="max-width:44rem">
<div class="fig-titre">Un sol carrelé en perspective</div>
<canvas id="p1-cv" width="720" height="500" role="img" aria-label="Un sol carrelé vu en perspective : les parallèles de chaque direction convergent vers un point de fuite de l'horizon" style="width:100%;max-width:none;"></canvas>
<p class="fig-ctl"><label for="p1-t">Orientation du carrelage&nbsp;: <span id="p1-tv" class="badge"></span></label><input type="range" id="p1-t" min="-70" max="70" step="1" value="25"></p>
<p class="fig-ctl"><label for="p1-i">Inclinaison de l'appareil&nbsp;: <span id="p1-iv" class="badge"></span></label><input type="range" id="p1-i" min="-20" max="20" step="1" value="0"></p>
<p class="fig-ctl"><button type="button" id="p1-go">Faire tourner ▶</button></p>
<p class="fig-val" id="p1-val"></p>
<p class="fig-val note"><span class="la-sw" style="background:#004D80"></span> première direction &nbsp; <span class="la-sw" style="background:#C2770B"></span> seconde direction &nbsp; pointillés fins&nbsp;: les parallèles prolongées jusqu'à leur point de fuite.</p>
</div>
<script>
(function () {
  var cv = document.getElementById('p1-cv'), ctx = cv.getContext('2d'), st = document.getElementById('p1-t'), si = document.getElementById('p1-i'), tv = document.getElementById('p1-tv'), iv = document.getElementById('p1-iv'), val = document.getElementById('p1-val'), bGo = document.getElementById('p1-go');
  var W0 = 360, H0 = 250, CX = 180, CY = 100, F = 165, HAUT = 1.1, ZN = 0.3, BLEU = '#004D80', OR = '#C2770B', auto = null, sens = 1, dtmp = 0;
  function melange(c, h, k) { return [c[0] + (h[0] - c[0]) * k, c[1] + (h[1] - c[1]) * k, c[2] + (h[2] - c[2]) * k]; }
  function rgb(c) { return 'rgb(' + Math.round(c[0]) + ',' + Math.round(c[1]) + ',' + Math.round(c[2]) + ')'; }
  var CLAIR = [250, 252, 254], FONCE = [206, 222, 238], BRUME = [226, 238, 248];
  function cam(th, ph) {
    var s = Math.sin(th), c = Math.cos(th), sp = Math.sin(ph), cp = Math.cos(ph);
    return {
      d1: [s, c], d2: [c, -s],
      sol: function (u, v) { var X = u * c + v * s, Z = -u * s + v * c; return [X, -HAUT * cp - Z * sp, -HAUT * sp + Z * cp]; },
      proj: function (p) { return [CX + F * p[0] / p[2], CY - F * p[1] / p[2]]; },
      infini: function (dx, dz) { /* point de fuite de la direction (dx, dz) sur le sol */ var zc = dz * cp; if (Math.abs(zc) < 1e-9) { return null; } return [CX + F * dx / zc, CY - F * (-dz * sp) / zc]; }
    };
  }
  function coupe(pts) {
    var res = [], i, a, b, n = pts.length;
    for (i = 0; i < n; i++) {
      a = pts[i]; b = pts[(i + 1) % n];
      if (a[2] >= ZN) { res.push(a); }
      if ((a[2] >= ZN) !== (b[2] >= ZN)) { var t = (ZN - a[2]) / (b[2] - a[2]); res.push([a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1]), ZN]); }
    }
    return res;
  }
  function trait(C, p, q, col, fond) {
    var seg = coupe([p, q]); if (seg.length < 2) { return; }
    var a = C.proj(seg[0]), b = C.proj(seg[1]), zc = (seg[0][2] + seg[1][2]) / 2;
    var al = 0.92 * Math.exp(-zc / 13) + 0.03, lw = Math.max(0.55, Math.min(2.8, 3.6 / zc));
    ctx.strokeStyle = col; ctx.globalAlpha = al; ctx.lineWidth = lw;
    ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.globalAlpha = 1;
  }
  function dessiner() {
    var th = parseFloat(st.value) * Math.PI / 180, ph = parseFloat(si.value) * Math.PI / 180, C = cam(th, ph), dpr = Math.min(2, window.devicePixelRatio || 1);
    var Wc = cv.clientWidth || 360, Hc = Math.round(Math.min(0.62 * Wc, 500)), sc = Math.max(1, Math.min(1.3, Wc / 430));
    W0 = Wc / sc; H0 = Hc / sc; CX = W0 / 2; CY = 0.4 * H0; F = 165 * H0 / 250;
    cv.width = Math.round(Wc * dpr); cv.height = Math.round(Hc * dpr); cv.style.height = Hc + 'px';
    ctx.setTransform(dpr * sc, 0, 0, dpr * sc, 0, 0);
    tv.textContent = Math.round(th * 180 / Math.PI) + '°'; iv.textContent = Math.round(ph * 180 / Math.PI) + '°';
    var hy = C.infini(C.d1[0], C.d1[1]); var hor = hy ? hy[1] : CY - F * Math.tan(-ph) * 0;
    hor = CY + F * Math.tan(ph);
    /* ciel */
    var g = ctx.createLinearGradient(0, 0, 0, Math.max(10, hor)); g.addColorStop(0, '#BCD5EA'); g.addColorStop(1, '#EAF3FB');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W0, H0);
    ctx.fillStyle = rgb(BRUME); ctx.fillRect(0, Math.max(0, hor), W0, H0);
    /* carreaux */
    var NU = 26, V0 = -4, V1 = 44, i, j;
    ctx.save(); ctx.beginPath(); ctx.rect(0, Math.max(0, hor - 0.5), W0, H0); ctx.clip();
    for (i = -NU; i < NU; i++) {
      for (j = V0; j < V1; j++) {
        var q = [C.sol(i, j), C.sol(i + 1, j), C.sol(i + 1, j + 1), C.sol(i, j + 1)];
        if (q.every(function (p) { return p[2] < ZN; })) { continue; }
        var pc = coupe(q); if (pc.length < 3) { continue; }
        var zm = pc.reduce(function (s, p) { return s + p[2]; }, 0) / pc.length, k = 1 - Math.exp(-zm / 18);
        ctx.fillStyle = rgb(melange(((i + j) & 1) ? CLAIR : FONCE, BRUME, Math.min(0.97, k)));
        ctx.beginPath(); pc.forEach(function (p, n) { var a = C.proj(p); if (n) { ctx.lineTo(a[0], a[1]); } else { ctx.moveTo(a[0], a[1]); } }); ctx.closePath(); ctx.fill();
      }
    }
    /* lignes des deux familles, par tronçons pour que l'estompage suive la distance */
    var cuts = [V0, -2, -1, 0, 0.75, 1.5, 2.5, 4, 6, 8, 11, 15, 20, 28, 36, V1], m;
    for (i = -NU; i <= NU; i++) { for (m = 0; m < cuts.length - 1; m++) { trait(C, C.sol(i, cuts[m]), C.sol(i, cuts[m + 1]), BLEU); } }
    for (j = V0; j <= V1; j++) { var cu = [-NU, -18, -12, -8, -5, -3, -1.5, 0, 1.5, 3, 5, 8, 12, 18, NU]; for (m = 0; m < cu.length - 1; m++) { trait(C, C.sol(cu[m], j), C.sol(cu[m + 1], j), OR); } }
    ctx.restore();
    /* horizon */
    ctx.strokeStyle = '#64748B'; ctx.lineWidth = 1.4; ctx.setLineDash([6, 4]); ctx.beginPath(); ctx.moveTo(0, hor); ctx.lineTo(W0, hor); ctx.stroke(); ctx.setLineDash([]);
    ctx.font = 'italic 11px Georgia, serif'; ctx.fillStyle = '#475569'; ctx.textAlign = 'right'; ctx.fillText('horizon', W0 - 6, hor - 5);
    /* points de fuite et prolongements */
    function pf(dx, dz, col, nom) {
      var p = C.infini(dx, dz); if (!p) { return; }
      var x = p[0], y = p[1];
      [-3, 3].forEach(function (k) {
        var cands = (nom === '1') ? [C.sol(k, V1)] : [C.sol(NU, k + 2), C.sol(-NU, k + 2)]; cands.sort(function (p, q) { return q[2] - p[2]; }); var a = coupe([cands[0], cands[0], cands[0]]); if (!a.length) { return; }
        var s = C.proj(a[0]); ctx.strokeStyle = col; ctx.globalAlpha = 0.55; ctx.lineWidth = 1; ctx.setLineDash([2, 3]); ctx.beginPath(); ctx.moveTo(s[0], s[1]); ctx.lineTo(x, y); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
      });
      if (x >= 10 && x <= W0 - 10) {
        var gr = ctx.createRadialGradient(x, y, 0, x, y, 16); gr.addColorStop(0, col); gr.addColorStop(1, 'rgba(255,255,255,0)'); ctx.globalAlpha = 0.35; ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(x, y, 16, 0, 6.2832); ctx.fill(); ctx.globalAlpha = 1;
        ctx.fillStyle = col; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x, y, 6.5, 0, 6.2832); ctx.fill(); ctx.stroke();
        ctx.fillStyle = col; ctx.font = 'bold 13px Georgia, serif'; ctx.textAlign = 'center'; ctx.fillText('F' + (nom === '1' ? '₁' : '₂'), x, y - 12);
      } else {
        var g2 = x < 10; ctx.fillStyle = col; ctx.font = 'bold 12px Georgia, serif'; ctx.textAlign = g2 ? 'left' : 'right';
        ctx.fillText((g2 ? '◄ ' : '') + 'F' + (nom === '1' ? '₁' : '₂') + (g2 ? '' : ' ►'), g2 ? 6 : W0 - 6, y + (nom === '1' ? -9 : 17));
      }
    }
    pf(C.d1[0], C.d1[1], BLEU, '1'); pf(C.d2[0], C.d2[1], OR, '2');
    var deg = Math.abs(Math.round(th * 180 / Math.PI));
    val.innerHTML = deg === 0 ? 'Les lignes bleues, qui partent droit devant, convergent au centre de l\'horizon (F₁). Les lignes orange, parallèles à l\'horizon, restent parallèles&nbsp;: leur point de fuite F₂ est à l\'infini sur l\'horizon.' : 'Chaque famille de parallèles converge vers un point de l\'horizon (F₁ et F₂), d\'autant plus éloigné du centre que la direction est tournée vers le côté. Quand on incline l\'appareil, l\'horizon monte ou descend, mais reste une droite&nbsp;: c\'est l\'image de la droite de l\'infini.';
  }
  function planifier() { if (!dtmp) { dtmp = requestAnimationFrame(function () { dtmp = 0; dessiner(); }); } }
  st.addEventListener('input', function () { arreter(); planifier(); }); si.addEventListener('input', planifier);
  function arreter() { if (auto) { clearInterval(auto); auto = null; bGo.textContent = 'Faire tourner \u25b6'; } }
  bGo.addEventListener('click', function () {
    if (auto) { arreter(); return; }
    bGo.textContent = 'Pause \u275a\u275a';
    auto = setInterval(function () { var v = parseFloat(st.value) + sens * 0.7; if (v > 68) { sens = -1; } if (v < -68) { sens = 1; } st.value = v; planifier(); }, 30);
  });
  if (window.ResizeObserver) { new ResizeObserver(planifier).observe(cv); }
  dessiner();
})();
</script>

L'horizon est l'image de «&nbsp;l'ensemble de tous les points à l'infini&nbsp;» du sol, une droite supplémentaire que la géométrie projective ajoute au plan. Les parallèles à l'horizon ne convergent pas&nbsp;: leur point de fuite est lui-même rejeté à l'infini de l'horizon, comme on le voit pour $\theta = 0$.

<details class="encadre">
<summary class="encadre-titre">Brunelleschi, Alberti et Dürer</summary>
<p>Vers 1415, l'architecte florentin Filippo Brunelleschi peint le baptistère de Florence sur un petit panneau percé d'un trou, que l'on regardait de l'arrière en le plaçant devant un miroir&nbsp;: le tableau, vu ainsi, se superposait à la réalité. En 1435, Leon Battista Alberti décrit dans <i>De pictura</i> une construction géométrique de la perspective, avec une ligne d'horizon et un point de fuite. Albrecht Dürer représente en 1525, dans un manuel de mesure, plusieurs «&nbsp;machines à dessiner&nbsp;»&nbsp;: un fil tendu entre l'œil et le modèle joue le rôle d'un rayon visuel, et le dessinateur reporte sur un cadre les points où il traverse l'écran.</p>
</details>

<details class="encadre">
<summary class="encadre-titre">Desargues, Pascal et Poncelet</summary>
<p>La théorie naît à Lyon en 1639 avec Girard Desargues, architecte et ingénieur, dont le <i>Brouillon project</i> est si novateur (et si mal écrit) qu'on l'a longtemps oublié. Blaise Pascal, à seize ans, y puise l'idée de son «&nbsp;hexagramme mystique&nbsp;»&nbsp;: si six points sont sur un cercle (ou sur une conique quelconque), les trois points où se coupent les côtés opposés de l'hexagone sont alignés. Deux siècles plus tard, Jean-Victor Poncelet, ingénieur militaire fait prisonnier lors de la retraite de Russie de 1812, rédige à Saratov, sans livres, les bases de la géométrie projective moderne, qu'il publie en 1822.</p>
</details>

## Le plan projectif

Un point du plan vu en perspective est une direction de rayon visuel. Retenons cette idée&nbsp;: un point projectif est une direction depuis l'œil.

<div class="bloc bloc-def">
<div class="bloc-titre">Plan projectif</div>

Le **plan projectif réel** est formé des **droites vectorielles** de $\mathbb{R}^3$ (les «&nbsp;rayons visuels&nbsp;» issus de l'origine), que l'on appelle ses **points**. Ses **droites** sont les **plans vectoriels** de $\mathbb{R}^3$. Un point appartient à une droite si le rayon est contenu dans le plan. Un point est repéré par des **coordonnées homogènes** $[x : y : z]$, définies à un facteur non nul près&nbsp;: $[x : y : z] = [\lambda x : \lambda y : \lambda z]$.

</div>

Dans l'espace $\mathbb{R}^3$, coupons les rayons par le plan $z = 1$. Un rayon non horizontal perce ce plan en un unique point $(x/z,\\, y/z)$, de sorte que le plan ordinaire se retrouve dans le plan projectif. Les rayons horizontaux ($z = 0$) ne coupent jamais ce plan&nbsp;: ce sont les **points à l'infini**, qui forment une droite projective, la **droite de l'infini** (l'horizon de la figure). Les directions des rayons ne sont pas privilégiées&nbsp;: vue de l'origine, la droite de l'infini est une droite comme les autres.

<div class="bloc bloc-theo">
<div class="bloc-titre">Deux points, une droite&nbsp;; deux droites, un point</div>

Dans le plan projectif, par deux points distincts passe une **unique** droite, et deux droites distinctes se coupent en un **unique** point.

</div>

<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>

Deux points distincts sont deux vecteurs non colinéaires $u$ et $v$ de $\mathbb{R}^3$. Ils engendrent un unique plan vectoriel $\operatorname{Vect}(u, v)$, la droite qui les relie. Deux droites distinctes sont deux plans vectoriels distincts $P$ et $Q$, dont la somme est $\mathbb{R}^3$ tout entier. D'après la formule des dimensions, $\dim(P \cap Q) = 2 + 2 - 3 = 1$&nbsp;: leur intersection est une droite vectorielle, c'est-à-dire un point. $\square$

</div>

La démonstration n'utilise que l'algèbre linéaire, et vaut donc sur **n'importe quel corps**. Les parallèles ont disparu, puisque deux droites se coupent toujours. La symétrie est totale&nbsp;: en échangeant partout les mots «&nbsp;point&nbsp;» et «&nbsp;droite&nbsp;», un énoncé vrai reste vrai. C'est le **principe de dualité**. Il est visible dans les calculs&nbsp;: la droite qui passe par $[u]$ et $[v]$ a pour coordonnées le produit vectoriel $u \times v$, et le point d'intersection de deux droites de coordonnées $\ell$ et $m$ est $\ell \times m$, avec la même formule. La dualité transforme le théorème de Pascal en celui de Brianchon (1806)&nbsp;: les trois diagonales qui joignent les sommets opposés d'un hexagone circonscrit à une conique sont concourantes.

## Un plan à sept points&nbsp;: le plan de Fano

Pourquoi se limiter aux nombres réels&nbsp;? Remplaçons-les par le plus petit corps, $\mathbb{F}\_2 = \\{0, 1\\}$ (avec $1 + 1 = 0$, voir les codes correcteurs de la page [Algèbre linéaire](../../algebre/lineaire/#codes-correcteurs)). On obtient le plus petit plan projectif possible.

<div class="bloc bloc-def">
<div class="bloc-titre">Plan de Fano</div>

Le **plan de Fano** est le plan projectif sur $\mathbb{F}\_2$. Ses **points** sont les vecteurs non nuls de $\mathbb{F}\_2^3$ (un seul vecteur non nul par droite vectorielle, puisque $\mathbb{F}\_2$ n'a pas d'autre scalaire non nul que $1$). Ses **droites** sont les plans vectoriels de $\mathbb{F}\_2^3$&nbsp;: la droite qui passe par $u$ et $v$ est $\\{u,\\; v,\\; u + v\\}$.

</div>

<div class="bloc bloc-theo">
<div class="bloc-titre">Sept points, sept droites</div>

Le plan de Fano a $7$ points et $7$ droites. Chaque droite contient $3$ points, et chaque point est sur $3$ droites. Par deux points passe une unique droite, et deux droites se coupent en un unique point.

</div>

<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>

Il y a $2^3 - 1 = 7$ vecteurs non nuls dans $\mathbb{F}\_2^3$. Un plan vectoriel est le noyau d'une forme linéaire non nulle $x \mapsto \ell \cdot x$, et il y a $7$ telles formes (les vecteurs non nuls $\ell$)&nbsp;: donc $7$ droites. Un plan contient $2^2 = 4$ vecteurs, dont $3$ non nuls&nbsp;: trois points par droite. Les droites passant par un point $p$ sont les noyaux des formes $\ell \ne 0$ qui s'annulent en $p$, c'est-à-dire les vecteurs non nuls du plan $\\{\ell : \ell \cdot p = 0\\}$&nbsp;: encore $3$. Les deux dernières propriétés sont celles du théorème précédent. $\square$

</div>

Le plan de Fano ne peut pas se dessiner avec des segments de droite seulement. Le théorème de Sylvester et Gallai affirme que, pour tout ensemble fini de points du plan réel non tous alignés, il existe une droite qui passe par exactement deux d'entre eux&nbsp;; or, dans le plan de Fano, toute droite en contient trois. Dans la figure suivante, l'une des sept droites est donc dessinée comme un cercle. Les points portent les numéros $1$ à $7$&nbsp;: le numéro est l'écriture en base deux des coordonnées du point (les trois bits $(x, y, z)$, le premier étant le chiffre des unités). Les trois points d'une droite sont $a$, $b$ et $c = a \oplus b$, où $\oplus$ désigne l'addition bit à bit (le «&nbsp;ou exclusif&nbsp;»). On clique sur deux points pour tracer la droite qui les relie, ou sur deux droites pour trouver leur point commun.

<div class="fig la">
<div class="fig-titre">Le plan de Fano</div>
<svg id="f2-svg" viewBox="0 0 360 300" role="img" aria-label="Le plan de Fano : sept points numérotés et sept droites, dont l'une est dessinée en cercle" style="max-width:400px;touch-action:manipulation;"></svg>
<div id="f2-panel" class="la-bloc"></div>
<p class="fig-val" id="f2-val"></p>
<p class="fig-ctl"><button type="button" id="f2-r">Effacer la sélection</button></p>
<p class="fig-val note">Cliquer sur deux points (ou sur deux droites). Les cases claires et foncées sont les coordonnées d'un point (les trois bits).</p>
</div>
<script>
window.FANO = (function () {
  var POS = { 1: [180, 32], 2: [44, 268], 4: [316, 268], 3: [112, 150], 5: [248, 150], 6: [180, 268], 7: [180, 189] };
  var LIG = [[1, 2, 3], [2, 4, 6], [1, 4, 5], [1, 6, 7], [2, 5, 7], [3, 4, 7], [3, 5, 6]];
  var BLEU = '#004D80', MAG = '#970E53', OR = '#C2770B';
  function coord(j) { return [j & 1, (j >> 1) & 1, (j >> 2) & 1]; }
  function nombre(v) { return v[0] + 2 * v[1] + 4 * v[2]; }
  function croix(u, v) { return [(u[1] & v[2]) ^ (u[2] & v[1]), (u[2] & v[0]) ^ (u[0] & v[2]), (u[0] & v[1]) ^ (u[1] & v[0])]; }
  function trace(i, att) {
    if (i === 6) { return '<circle cx="180" cy="189" r="79" ' + att + '/>'; }
    var a, b;
    if (i === 0) { a = POS[1]; b = POS[2]; } else if (i === 1) { a = POS[2]; b = POS[4]; } else if (i === 2) { a = POS[4]; b = POS[1]; } else if (i === 3) { a = POS[1]; b = POS[6]; } else if (i === 4) { a = POS[2]; b = POS[5]; } else { a = POS[4]; b = POS[3]; }
    return '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" ' + att + '/>';
  }
  function dessiner(o) {
    var h = '', i, j;
    for (i = 0; i < 7; i++) {
      var on = o.lignes && o.lignes.indexOf(i) >= 0;
      h += trace(i, 'fill="none" stroke="' + (on ? MAG : '#B6C4D4') + '" stroke-width="' + (on ? 5 : 3.5) + '" stroke-linecap="round"');
    }
    for (i = 0; i < 7; i++) { h += trace(i, 'data-l="' + i + '" fill="none" stroke="#fff" stroke-opacity="0.01" stroke-width="18" style="cursor:pointer"'); }
    for (j = 1; j <= 7; j++) {
      var lit = o.lit ? o.lit[j] : false, sel = o.pts && o.pts.indexOf(j) >= 0, anneau = o.anneau === j;
      h += '<g data-p="' + j + '" style="cursor:pointer">' + (anneau ? '<circle cx="' + POS[j][0] + '" cy="' + POS[j][1] + '" r="24" fill="none" stroke="' + MAG + '" stroke-width="4"/>' : '') + (sel ? '<circle cx="' + POS[j][0] + '" cy="' + POS[j][1] + '" r="22" fill="none" stroke="' + MAG + '" stroke-width="3"/>' : '') + '<circle cx="' + POS[j][0] + '" cy="' + POS[j][1] + '" r="16" fill="' + (lit ? BLEU : '#fff') + '" stroke="' + BLEU + '" stroke-width="2.5"/><text x="' + POS[j][0] + '" y="' + (POS[j][1] + 5) + '" text-anchor="middle" font-size="15" font-family="Georgia,serif" fill="' + (lit ? '#fff' : BLEU) + '" pointer-events="none">' + j + '</text></g>';
    }
    return h;
  }
  return { POS: POS, LIG: LIG, coord: coord, nombre: nombre, croix: croix, dessiner: dessiner };
})();
(function () {
  var F = window.FANO, svg = document.getElementById('f2-svg'), panel = document.getElementById('f2-panel'), val = document.getElementById('f2-val');
  var P = [], L = [];
  function c(v, t) { return '<span class="c c-' + t + (v ? ' u' : '') + '"></span>'; }
  function ligne(lab, v, t) { return '<div class="la-lg"><span class="la-lab">' + lab + '</span>' + v.map(function (x) { return c(x, t); }).join('') + '</div>'; }
  function dessiner() {
    var o = { pts: P, lignes: L }, h = '', txt = '<span class="la-aide">Choisir deux points pour voir la droite qui les relie, ou deux droites pour voir leur point commun.</span>';
    if (P.length === 2) {
      var a = F.coord(P[0]), b = F.coord(P[1]), s = [a[0] ^ b[0], a[1] ^ b[1], a[2] ^ b[2]], n = F.nombre(s), l = F.LIG.findIndex(function (t) { return t.indexOf(P[0]) >= 0 && t.indexOf(P[1]) >= 0; });
      o.lignes = [l];
      h = ligne('point ' + P[0], a, 'd') + ligne('+ point ' + P[1], b, 'd') + '<div class="la-trait"></div>' + ligne('= point ' + n, s, 'd') + ligne('droite ' + P[0] + ' × ' + P[1], F.croix(a, b), 's');
      txt = 'La droite qui relie les points ' + P[0] + ' et ' + P[1] + ' contient aussi le point <b>' + n + '</b> (= ' + P[0] + ' ⊕ ' + P[1] + '). Ses coordonnées, en rose, sont le produit vectoriel des deux points.';
    } else if (L.length === 2) {
      var A = F.LIG[L[0]], B = F.LIG[L[1]], q = A.filter(function (j) { return B.indexOf(j) >= 0; })[0], la = F.croix(F.coord(A[0]), F.coord(A[1])), lb = F.croix(F.coord(B[0]), F.coord(B[1]));
      o.pts = [q];
      h = ligne('droite 1', la, 's') + ligne('droite 2', lb, 's') + '<div class="la-trait"></div>' + ligne('= point ' + q, F.croix(la, lb), 'd');
      txt = 'Les deux droites se coupent au point <b>' + q + '</b>&nbsp;: c\'est le produit vectoriel de leurs coordonnées. Même deux droites «&nbsp;parallèles&nbsp;» se coupent.';
    }
    svg.innerHTML = F.dessiner(o);
    panel.innerHTML = h; val.innerHTML = txt;
  }
  svg.addEventListener('click', function (e) {
    var g = e.target.closest ? e.target.closest('g[data-p]') : null, t = e.target.getAttribute ? e.target.getAttribute('data-l') : null;
    if (g) { var p = parseInt(g.getAttribute('data-p'), 10); L = []; if (P.indexOf(p) >= 0) { P = P.filter(function (x) { return x !== p; }); } else { P = P.length >= 2 ? [p] : P.concat([p]); } }
    else if (t !== null) { var l = parseInt(t, 10); P = []; if (L.indexOf(l) >= 0) { L = L.filter(function (x) { return x !== l; }); } else { L = L.length >= 2 ? [l] : L.concat([l]); } }
    else { P = []; L = []; }
    dessiner();
  });
  document.getElementById('f2-r').addEventListener('click', function () { P = []; L = []; dessiner(); });
  P = [2, 5]; dessiner();
})();
</script>

## Du plan de Fano au code de Hamming

Dans la page [Algèbre linéaire](../../algebre/lineaire/#codes-correcteurs), la matrice de contrôle du code de Hamming de longueur $7$ a pour colonnes les écritures binaires des nombres de $1$ à $7$. Ce sont exactement les $7$ vecteurs non nuls de $\mathbb{F}\_2^3$&nbsp;: **les colonnes de $H$ sont les points du plan de Fano**. Cette coïncidence explique toute la structure du code.

<div class="bloc bloc-theo">
<div class="bloc-titre">Le code de Hamming et le plan de Fano</div>

Numérotons les $7$ positions d'un mot de $\mathbb{F}\_2^7$ par les $7$ points du plan de Fano. Un mot $x$ est un mot de code si et seulement si la somme des points correspondant à ses cases foncées est nulle&nbsp;: $\sum\_{j} x\_j P\_j = 0$. Alors&nbsp;:

- les mots de code de poids $3$ sont les $7$ **droites** du plan de Fano&nbsp;;
- ceux de poids $4$ sont les $7$ **compléments de droites**&nbsp;;
- les deux autres sont le mot nul et le mot dont toutes les cases sont foncées&nbsp;; on a bien $1 + 7 + 7 + 1 = 16$ mots, et le code est engendré par les droites.

Le syndrome d'une erreur en position $j$ est le point $P\_j$ lui-même.

</div>

<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>

La première affirmation est la définition $Hx = 0$, puisque la colonne $j$ de $H$ est $P\_j$. Un mot de poids $3$ de support $\\{a, b, c\\}$ est un mot de code si et seulement si $P\_a + P\_b + P\_c = 0$, c'est-à-dire $P\_c = P\_a + P\_b$&nbsp;: les trois points sont alignés. Un mot de poids $1$ ou $2$ ne peut pas annuler la somme, puisque les points sont non nuls et distincts. La somme des $7$ points est nulle (chaque coordonnée vaut $1$ dans $4$ des $7$ vecteurs non nuls, un nombre pair)&nbsp;: le mot tout foncé est un mot de code, et en lui ajoutant une droite on obtient son complément, de poids $4$. Enfin, une erreur en position $j$ donne le syndrome $He = P\_j$. $\square$

</div>

La correction d'erreur prend alors un sens géométrique. Si une seule case est inversée, la somme des points allumés est le point de l'erreur&nbsp;: il suffit de le lire. Si deux cases sont inversées, aux points $p$ et $q$, le syndrome est $p + q$, **le troisième point de la droite $pq$**&nbsp;: le décodeur inverse ce point, et le mot qu'il livre diffère du mot envoyé par les trois points de la droite, c'est-à-dire par un mot de code de poids $3$. C'est un autre mot de code, que rien ne permet de distinguer du bon. Dans la figure suivante, les points foncés forment le mot reçu. On clique sur un point pour inverser un bit.

<div class="fig la">
<div class="fig-titre">Le code de Hamming dans le plan de Fano</div>
<svg id="f3-svg" viewBox="0 0 360 300" role="img" aria-label="Le plan de Fano dont les points foncés représentent les bits à 1 d'un mot de sept bits ; le syndrome est la somme des points foncés" style="max-width:400px;touch-action:manipulation;"></svg>
<div id="f3-panel" class="la-bloc"></div>
<p class="fig-val" id="f3-val"></p>
<p class="fig-ctl"><button type="button" id="f3-d">Une droite</button><button type="button" id="f3-c">Complément d'une droite</button><button type="button" id="f3-e">Une erreur de plus</button><button type="button" id="f3-0">Effacer</button></p>
<p class="fig-val note">Un point foncé est un bit à 1. Cliquer sur un point pour inverser le bit. Le cercle rose entoure le point du syndrome (somme des points foncés).</p>
</div>
<script>
(function () {
  var F = window.FANO, svg = document.getElementById('f3-svg'), panel = document.getElementById('f3-panel'), val = document.getElementById('f3-val');
  var lit = [false, false, true, false, true, true, true, false];  // indices 1..7 : droite {2,4,6} et erreur en 5
  function c(v, t) { return '<span class="c c-' + t + (v ? ' u' : '') + '"></span>'; }
  function eqLigne(a, b) { return a.length === b.length && a.every(function (x) { return b.indexOf(x) >= 0; }); }
  function dessiner() {
    var s = 0, j, pts = [];
    for (j = 1; j <= 7; j++) { if (lit[j]) { s ^= j; pts.push(j); } }
    var w = pts.length, droite = w === 3 && F.LIG.some(function (t) { return eqLigne(t, pts); }), compl = w === 4 && F.LIG.some(function (t) { return eqLigne([1, 2, 3, 4, 5, 6, 7].filter(function (x) { return t.indexOf(x) < 0; }), pts); });
    svg.innerHTML = F.dessiner({ lit: lit, anneau: s || null });
    panel.innerHTML = '<div class="la-lg"><span class="la-lab">syndrome</span>' + F.coord(s).map(function (v) { return c(v, 's'); }).join('') + '</div>';
    var m;
    if (s === 0) { m = 'Syndrome nul&nbsp;: la somme des points foncés est nulle, c\'est un <b>mot de code</b>' + (w === 0 ? ' (le mot nul).' : droite ? ' de poids 3&nbsp;: les trois points foncés forment une droite.' : compl ? ' de poids 4&nbsp;: les points foncés sont le complément d\'une droite.' : w === 7 ? ' (tous les points sont foncés).' : '.'); }
    else { m = 'Le syndrome est le point <b>' + s + '</b>. Inverser le bit ' + s + ' donne un mot de code (' + (lit[s] ? 'on éteint ce point' : 'on allume ce point') + ')&nbsp;: s\'il n\'y a eu qu\'une seule erreur, c\'est le mot envoyé. Avec deux erreurs en <i>p</i> et <i>q</i>, le syndrome est le troisième point de la droite <i>pq</i>, et l\'on corrige à tort.'; }
    val.innerHTML = m;
  }
  function mettre(liste) { lit = [false, false, false, false, false, false, false, false]; liste.forEach(function (j) { lit[j] = true; }); dessiner(); }
  svg.addEventListener('click', function (e) { var g = e.target.closest ? e.target.closest('g[data-p]') : null; if (!g) { return; } var p = parseInt(g.getAttribute('data-p'), 10); lit[p] = !lit[p]; dessiner(); });
  document.getElementById('f3-d').addEventListener('click', function () { mettre(F.LIG[Math.floor(Math.random() * 7)]); });
  document.getElementById('f3-c').addEventListener('click', function () { var t = F.LIG[Math.floor(Math.random() * 7)]; mettre([1, 2, 3, 4, 5, 6, 7].filter(function (x) { return t.indexOf(x) < 0; })); });
  document.getElementById('f3-e').addEventListener('click', function () { var p = 1 + Math.floor(Math.random() * 7); lit[p] = !lit[p]; dessiner(); });
  document.getElementById('f3-0').addEventListener('click', function () { mettre([]); });
  dessiner();
})();
</script>

Cela redonne aussi la propriété de «&nbsp;code parfait&nbsp;»&nbsp;: tout mot de $\mathbb{F}\_2^7$ est soit un mot de code (syndrome nul), soit à distance $1$ d'un unique mot de code (syndrome égal à un point du plan), et $1 + 7 = 8 = 2^3$.

<table class="dico">
<thead><tr><th>Plan de Fano</th><th>Code de Hamming</th><th>Algèbre linéaire</th></tr></thead>
<tbody>
<tr><td data-l="Plan de Fano">un point</td><td data-l="Code de Hamming">une position, une colonne de $H$</td><td data-l="Algèbre linéaire">un vecteur non nul de $\mathbb{F}_2^3$</td></tr>
<tr><td data-l="Plan de Fano">une droite $\{a, b, a + b\}$</td><td data-l="Code de Hamming">un mot de code de poids $3$</td><td data-l="Algèbre linéaire">un plan vectoriel de $\mathbb{F}_2^3$</td></tr>
<tr><td data-l="Plan de Fano">le complément d'une droite</td><td data-l="Code de Hamming">un mot de code de poids $4$ (ces sept mots forment le code dual)</td><td data-l="Algèbre linéaire">le complémentaire d'un plan, où une forme linéaire vaut $1$</td></tr>
<tr><td data-l="Plan de Fano">trois points alignés</td><td data-l="Code de Hamming">trois colonnes de $H$ de somme nulle&nbsp;: la distance minimale vaut $3$</td><td data-l="Algèbre linéaire">une relation de dépendance linéaire $u + v + w = 0$</td></tr>
<tr><td data-l="Plan de Fano">la droite qui joint $p$ et $q$</td><td data-l="Code de Hamming">deux erreurs en $p$ et $q$ donnent le syndrome $p + q$, troisième point de la droite</td><td data-l="Algèbre linéaire">le plan engendré par deux vecteurs indépendants</td></tr>
<tr><td data-l="Plan de Fano">le point $P_j$</td><td data-l="Code de Hamming">le syndrome d'une erreur en position $j$</td><td data-l="Algèbre linéaire">l'image par $H$ du $j$-ième vecteur de base</td></tr>
<tr><td data-l="Plan de Fano">$1 + 7 = 8$ (le point nul et les sept points)</td><td data-l="Code de Hamming">le code est parfait&nbsp;: tout mot est à distance au plus $1$ du code</td><td data-l="Algèbre linéaire">$H$ est surjective sur $\mathbb{F}_2^3$, qui compte $2^3 = 8$ éléments</td></tr>
<tr><td data-l="Plan de Fano">la somme des sept points est nulle</td><td data-l="Code de Hamming">le mot dont toutes les cases sont foncées est un mot de code</td><td data-l="Algèbre linéaire">la somme des vecteurs non nuls de $\mathbb{F}_2^3$ est le vecteur nul</td></tr>
</tbody>
</table>

<details class="encadre">
<summary class="encadre-titre">Dobble, ou comment faire correspondre des cartes</summary>
<p>Les droites du plan de Fano forment un «&nbsp;mini-Dobble&nbsp;»&nbsp;: sept cartes portant chacune trois symboles, parmi sept symboles, de sorte que deux cartes quelconques ont <b>exactement un symbole en commun</b> (c'est le point d'intersection de deux droites). Le jeu Dobble (<i>Spot it!</i>) est construit de la même façon à partir du plan projectif sur le corps à $7$ éléments&nbsp;: ce plan a $7^2 + 7 + 1 = 57$ points et $57$ droites, avec $8$ points par droite, d'où des cartes à $8$ symboles pris parmi $57$. Le jeu vendu contient $55$ cartes (il en manque deux pour avoir le plan entier).</p>
<p>Pour un corps à $q$ éléments, le plan projectif a $q^2 + q + 1$ points, autant de droites, et $q + 1$ points par droite. On le construit exactement comme le plan de Fano, avec $\mathbb{F}_q$ à la place de $\mathbb{F}_2$. Pour $q = 3$, on obtient $13$ points et $13$ droites de $4$ points.</p>
</details>

<details class="encadre">
<summary class="encadre-titre">Fano, Kirkman et les écolières</summary>
<p>Gino Fano, géomètre italien, étudie en 1892 des géométries ne comptant qu'un nombre fini de points, dont la plus petite porte aujourd'hui son nom. Plus de quarante ans plus tôt, le révérend Thomas Kirkman avait posé un problème devenu célèbre (1850)&nbsp;: quinze écolières se promènent chaque jour par rangées de trois pendant une semaine&nbsp;; peut-on les ranger pour que deux écolières ne se retrouvent jamais ensemble dans une même rangée plus d'une fois&nbsp;? La réponse est oui, et la solution naturelle utilise les $15$ points de l'espace projectif de dimension $3$ sur $\mathbb{F}_2$, dont les droites contiennent trois points. Les triplets de Kirkman sont un exemple de «&nbsp;systèmes de triplets de Steiner&nbsp;», dont le plus petit est le plan de Fano.</p>
</details>

<details class="encadre">
<summary class="encadre-titre">Le plan de Fano et les octonions</summary>
<p>Les nombres complexes ont une unité imaginaire $\mathrm{i}$, les quaternions en ont trois, les octonions en ont sept, $e_1, \dots, e_7$. Leur table de multiplication tient dans le plan de Fano&nbsp;: les sept unités sont les sept points, et pour chacune des sept droites, orientée, de points $a$, $b$, $c$, on a $e_a e_b = e_c$ (et ses permutations circulaires), tandis que $e_a^2 = -1$. Les octonions ne sont ni commutatifs ni associatifs&nbsp;: le plan de Fano fournit une des «&nbsp;recettes&nbsp;» les plus compactes pour les multiplier. Voir la page sur les <a href="../../fondements/ensembles/">ensembles de nombres</a>.</p>
</details>

## Exercices

<details class="exercice">
<summary class="exercice-titre">Quatre exercices</summary>
<p><b>1.</b> Dans le plan de Fano, trouver le troisième point de la droite passant par $(1, 0, 1)$ et $(0, 1, 1)$, et les coordonnées de cette droite.</p>
<details class="solution">
<summary>Solution</summary>
<p>Le troisième point est la somme $(1, 0, 1) + (0, 1, 1) = (1, 1, 0)$. Les coordonnées de la droite sont le produit vectoriel (calculé modulo $2$)&nbsp;: $u \times v = (0 \cdot 1 - 1 \cdot 1,\; 1 \cdot 0 - 1 \cdot 1,\; 1 \cdot 1 - 0 \cdot 0) = (-1, -1, 1) \equiv (1, 1, 1)$. La droite est donc $x + y + z = 0$, formée des trois vecteurs de poids pair non nuls, $(1, 1, 0)$, $(1, 0, 1)$ et $(0, 1, 1)$.</p>
</details>
<p><b>2.</b> Montrer par un calcul direct que chaque point du plan de Fano est sur exactement trois droites.</p>
<details class="solution">
<summary>Solution</summary>
<p>Prenons le point $p$. Une droite contenant $p$ est de la forme $\{p, q, p + q\}$, où $q$ est un point différent de $p$&nbsp;; il y a $6$ choix de $q$, mais $q$ et $p + q$ donnent la même droite. Il y a donc $6 / 2 = 3$ droites par point.</p>
</details>
<p><b>3.</b> On reçoit un mot de Hamming dont le syndrome est le point $(1, 0, 1)$. Quelle position faut-il corriger&nbsp;? Si l'erreur n'était pas unique, quels pourraient être les deux bits fautifs&nbsp;?</p>
<details class="solution">
<summary>Solution</summary>
<p>Le point $(1, 0, 1)$ est le nombre $1 + 4 = 5$ en base deux&nbsp;: il faut inverser la position $5$. Avec deux erreurs en $a$ et $b$, on aurait $P_a + P_b = P_5$, c'est-à-dire $a \oplus b = 5$&nbsp;: les couples possibles sont $\{1, 4\}$, $\{2, 7\}$ et $\{3, 6\}$ (les trois autres droites passant par le point $5$).</p>
</details>
<p><b>4.</b> Combien de points, de droites, et de points par droite compte le plan projectif sur $\mathbb{F}_3$&nbsp;?</p>
<details class="solution">
<summary>Solution</summary>
<p>Il y a $3^3 - 1 = 26$ vecteurs non nuls, par groupes de deux multiples non nuls (par $1$ et $2$) du même point&nbsp;: $13$ points. Par dualité, $13$ droites. Une droite est un plan, de $9$ vecteurs, dont $8$ non nuls, soit $4$ points. On retrouve $q^2 + q + 1 = 13$ et $q + 1 = 4$.</p>
</details>
</details>

