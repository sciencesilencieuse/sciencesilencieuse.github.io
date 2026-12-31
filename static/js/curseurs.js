/* curseurs.js : dans une rangée de curseurs, tous les noms occupent le même nombre de lignes.
   Chargé par layouts/partials/custom-header.html. L'alignement des curseurs eux-mêmes vient de figures.css (subgrid).
   - Tous les noms sur une ligne : rien à faire.
   - Un nom passe à la ligne : dans toute la rangée, la valeur se place sous le nom.
   - Cela ne suffit pas (un nom prend deux lignes à lui seul) : les noms plus courts sont resserrés. */
(function () {
    'use strict';
    if (window.__curseurs) return;
    window.__curseurs = tout;
    var GRILLES = '.ctl-grid,.ctl-grid2,.ctl-grid3';

    // nombre de lignes occupées : textes, pastilles et formules, regroupés quand ils se chevauchent en hauteur
    function lignes(l) {
        var b = [], r = document.createRange(), n = 0, bas = -1e9, x,
            w = document.createTreeWalker(l, NodeFilter.SHOW_ALL, {
                acceptNode: function (n) { return n.parentElement.closest('mjx-container') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; }
            });
        while ((x = w.nextNode())) {
            if (x.nodeType === 3 && x.data.trim()) { r.selectNodeContents(x); b.push.apply(b, r.getClientRects()); }
            else if (x.nodeType === 1 && x.matches('mjx-container')) b.push(x.getBoundingClientRect());
        }
        b.filter(function (c) { return c.width > 1 && c.height > 6; })
            .sort(function (c, d) { return c.top - d.top; })
            .forEach(function (c) { if (c.top > bas - 5) n++; bas = Math.max(bas, c.bottom); });
        return n;
    }
    function dessous(l, oui) { l.classList.toggle('val-dessous', oui && !!l.querySelector('.badge')); }
    function serrer(l, w) { l.style.maxWidth = w ? w + 'px' : ''; l.style.marginInline = w ? 'auto' : ''; }
    // un nom qui va passer à la ligne ne se coupe pas après un article ou une préposition
    var LIES = /(^|[\s\u00a0('’«])(les?|la|une?|des?|du|aux?|à|en|et|ou|par|sur|dans|pour|avec|sans) +/gi;
    function souder(l) {
        [].forEach.call(l.childNodes, function (n) {
            if (n.nodeType !== 3) return;
            var t = n.data.replace(LIES, '$1$2\u00a0');
            if (t !== n.data) n.data = t;
        });
    }
    function egales(t) { return t.every(function (n) { return n === t[0]; }); }

    function rangee(ls) {
        if (ls.every(function (l) { return lignes(l) < 2; })) return;
        ls.forEach(souder);
        var avant = ls.map(lignes), max = Math.max.apply(null, avant), n;
        ls.forEach(function (l) { dessous(l, true); });
        if (ls.every(function (l) { return lignes(l) === max; })) return;
        if (egales(avant)) { ls.forEach(function (l) { dessous(l, false); }); return; }
        // un nom long se coupe déjà : il garde sa valeur au bout, les autres le rejoignent
        ls.forEach(function (l, k) { dessous(l, avant[k] < max); });
        ls.forEach(function (l) {
            for (var w = l.clientWidth; (n = lignes(l)) < max && w > 60; w -= 8) serrer(l, w);
            if (n !== max) serrer(l, 0);
        });
    }

    function egaliser(g) {
        var rangs = new Map();
        g.querySelectorAll(':scope > * > label').forEach(function (l) { l.classList.remove('val-dessous'); serrer(l, 0); });
        [].forEach.call(g.children, function (c) {
            var l = c.querySelector(':scope > label'), i = c.querySelector(':scope > input[type="range"]');
            if (!l || !i || !c.offsetWidth) return;
            var y = c.offsetTop;
            if (!rangs.has(y)) rangs.set(y, []);
            rangs.get(y).push(l);
        });
        rangs.forEach(function (ls) { if (ls.length > 1) rangee(ls); });
    }

    // une grille est revue quand sa largeur change, pas quand sa hauteur suit nos retouches
    var obs = new ResizeObserver(function (es) {
        es.forEach(function (e) {
            var w = Math.round(e.contentRect.width);
            if (e.target._cw !== w) { e.target._cw = w; egaliser(e.target); }
        });
    });
    function chercher(n) {
        if (n.matches && n.matches(GRILLES)) obs.observe(n);
        n.querySelectorAll(GRILLES).forEach(function (g) { obs.observe(g); });
    }
    function tout() { document.querySelectorAll(GRILLES).forEach(egaliser); }

    chercher(document);
    // les animations créent leurs curseurs après coup, et MathJax ses formules
    new MutationObserver(function (ms) {
        var aRevoir = new Set();
        ms.forEach(function (m) {
            m.addedNodes.forEach(function (n) {
                if (n.nodeType !== 1) return;
                chercher(n);
                var g = n.matches('.fig-ctl,mjx-container') && n.closest(GRILLES);
                if (g) aRevoir.add(g);
            });
        });
        aRevoir.forEach(egaliser);
    }).observe(document.getElementById('body-inner') || document.body, { childList: true, subtree: true });
    if (document.fonts) document.fonts.ready.then(tout);
    window.addEventListener('load', function () {
        var m = window.MathJax && window.MathJax.startup && window.MathJax.startup.promise;
        if (m) m.then(tout, tout); else tout();
    });
})();
