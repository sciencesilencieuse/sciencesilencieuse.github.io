/* ==========================================================================
   bandeaux/commun.js : socle des illustrations animées en bandeau, en tête des
   pages Logique, Informatique, Maths et Physique. Styles dans css/bandeaux.css.

   Dans la page :
       <div class="bandeau" id="bandeau-physique" role="img" aria-label="…"></div>
   puis, en bas de page, ce fichier et celui du bandeau, qui appelle l'un des trois :
       Bandeau.ombreur(id, { frag, pixels, init(gl), avant(gl, u, etat) })   WebGL 2, tout dans le fragment shader
       Bandeau.toile(id, { taille(etat), dessine(ctx, etat) })               canvas 2D, unités en pixels CSS

       Bandeau.poser(id, peintre, opts)                                      à la carte (voir maths.js)

   etat : { t, dt (secondes), L, H (taille CSS), sx, sy (souris lissée, de -1 à 1) }

   Le socle s'occupe du reste : taille et densité, définition abaissée si la machine
   peine, arrêt hors de l'écran, bouton pause, image fixe si le lecteur a demandé moins
   d'animations, image de secours (celle du fond, en CSS) sans WebGL 2.
   ========================================================================== */
(function () {
    'use strict';
    if (window.Bandeau) return;

    var calme = window.matchMedia('(prefers-reduced-motion: reduce)');

    function poser(id, peintre, opts) {
        var boite = document.getElementById(id);
        if (!boite) return null;
        var toile = document.createElement('canvas');
        var p = peintre(toile);
        if (!p) return null;                         // pas de WebGL 2 : l'image de secours reste
        // la description passe au dessin, pour que le bouton pause reste accessible
        toile.setAttribute('role', 'img');
        toile.setAttribute('aria-label', boite.getAttribute('aria-label') || '');
        boite.removeAttribute('role'); boite.removeAttribute('aria-label');
        boite.appendChild(toile);
        boite.classList.add('anime');

        var e = { t: opts.debut || 0, dt: 0, L: 0, H: 0, sx: 0, sy: 0, boite: boite, toile: toile },
            cibleX = 0, cibleY = 0, visible = true, pause = calme.matches, demande = 0, avant = 0,
            echelle = 1, lents = 0, images = 0;

        var bouton = document.createElement('button');
        bouton.type = 'button';
        bouton.className = 'bandeau-pause';
        function etiqueter() {
            bouton.setAttribute('aria-label', pause ? 'Lancer l’animation' : 'Mettre l’animation en pause');
            bouton.innerHTML = pause
                ? '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9.5-5.5z"/></svg>'
                : '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 2.5h3v11h-3zM9.5 2.5h3v11h-3z"/></svg>';
            boite.classList.toggle('en-pause', pause);
        }
        bouton.addEventListener('click', function () { pause = !pause; etiqueter(); relancer(); });
        etiqueter();
        boite.appendChild(bouton);

        function mesurer() {
            var r = boite.getBoundingClientRect();
            if (r.width < 2 || r.height < 2) return false;
            e.L = r.width; e.H = r.height;
            var d = Math.min(window.devicePixelRatio || 1, 2);
            if (opts.pixels) d = Math.min(d, Math.sqrt(opts.pixels / (e.L * e.H)));
            d *= echelle;
            toile.width = Math.round(e.L * d);
            toile.height = Math.round(e.H * d);
            p.taille(e, d);
            return true;
        }
        function peindre() { if (e.L) p.dessine(e); }

        function image(ms) {
            demande = 0;
            var dt = avant ? (ms - avant) / 1000 : 0;
            avant = ms;
            // machine à la peine : on abaisse la définition, par paliers
            if (opts.pixels && dt > 0 && dt < 0.5) {
                images++;
                if (dt > 0.03) lents++;
                if (images >= 45) {
                    if (lents > 25 && echelle > 0.45) { echelle *= 0.8; mesurer(); }
                    images = lents = 0;
                }
            }
            e.dt = Math.min(dt, 0.05);
            e.t += e.dt;
            var k = 1 - Math.exp(-e.dt * 3);
            e.sx += (cibleX - e.sx) * k;
            e.sy += (cibleY - e.sy) * k;
            peindre();
            relancer();
        }
        function relancer() {
            if (pause || !visible) { if (demande) cancelAnimationFrame(demande); demande = 0; avant = 0; return; }
            if (!demande) demande = requestAnimationFrame(image);
        }

        new ResizeObserver(function () { if (mesurer()) peindre(); }).observe(boite);
        new IntersectionObserver(function (v) { visible = v[v.length - 1].isIntersecting; relancer(); }).observe(boite);
        boite.addEventListener('pointermove', function (ev) {
            if (ev.pointerType !== 'mouse') return;
            var r = boite.getBoundingClientRect();
            cibleX = 2 * (ev.clientX - r.left) / r.width - 1;
            cibleY = 2 * (ev.clientY - r.top) / r.height - 1;
        });
        boite.addEventListener('pointerleave', function () { cibleX = cibleY = 0; });
        calme.addEventListener('change', function () { pause = calme.matches; etiqueter(); relancer(); });
        toile.addEventListener('webglcontextlost', function () { pause = true; relancer(); toile.remove(); bouton.remove(); });

        if (mesurer()) peindre();
        relancer();
        // pour les essais : Bandeau.liste['bandeau-maths'].montrer(12) peint l'instant t = 12 s
        window.Bandeau.liste[id] = { etat: e, montrer: function (t) { e.t = t; peindre(); return toile; } };
        return e;
    }

    var ENTETE = '#version 300 es\nprecision highp float;precision highp int;\n';
    // programme WebGL 2, avec ses uniformes ; null et un message dans la console en cas d'erreur
    function programme(gl, sommets, pixels, id) {
        function compiler(type, source) {
            var s = gl.createShader(type);
            gl.shaderSource(s, ENTETE + source);
            gl.compileShader(s);
            if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.error(id, gl.getShaderInfoLog(s)); return null; }
            return s;
        }
        var vs = compiler(gl.VERTEX_SHADER, sommets || 'void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(p,0.,1.);}'),
            fs = compiler(gl.FRAGMENT_SHADER, pixels);
        if (!vs || !fs) return null;
        var prog = gl.createProgram(), lieux = {};
        gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
        if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { console.error(id, gl.getProgramInfoLog(prog)); return null; }
        return { prog: prog, u: function (nom) { return nom in lieux ? lieux[nom] : (lieux[nom] = gl.getUniformLocation(prog, nom)); } };
    }
    function contexte(toile) { return toile.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' }); }

    function ombreur(id, o) {
        return poser(id, function (toile) {
            var gl = contexte(toile);
            if (!gl) return null;
            var p = programme(gl, null, 'uniform vec2 uTaille;uniform float uT;uniform vec2 uSouris;out vec4 sortie;\n' + o.frag, id);
            if (!p) return null;
            gl.useProgram(p.prog);
            gl.bindVertexArray(gl.createVertexArray());
            return {
                taille: function () { gl.viewport(0, 0, toile.width, toile.height); },
                dessine: function (e) {
                    gl.uniform2f(p.u('uTaille'), toile.width, toile.height);
                    gl.uniform1f(p.u('uT'), e.t);
                    gl.uniform2f(p.u('uSouris'), e.sx, e.sy);
                    if (o.avant) o.avant(gl, p.u, e);
                    gl.drawArrays(gl.TRIANGLES, 0, 3);
                }
            };
        }, o);
    }

    function toile2d(id, o) {
        return poser(id, function (toile) {
            var ctx = toile.getContext('2d'), d = 1;
            if (!ctx) return null;
            return {
                taille: function (e, densite) { d = e.d = densite; if (o.taille) o.taille(e); },
                dessine: function (e) { ctx.setTransform(d, 0, 0, d, 0, 0); o.dessine(ctx, e); }
            };
        }, o);
    }

    window.Bandeau = { ombreur: ombreur, toile: toile2d, poser: poser, programme: programme, contexte: contexte, liste: {} };
})();
