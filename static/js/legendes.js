/* legendes.js : coupe harmonieusement les légendes de figures (.schema-cap, .dyn-cap).
   Pour chaque légende, on cherche parmi toutes les coupures possibles celle qui donne des lignes
   de longueurs voisines, sans couper après un article ni dans une formule, et de préférence
   après une ponctuation. Le calcul est refait quand la largeur change. */
(function () {
    'use strict';

    // jamais en fin de ligne
    var LIES = ("le la les l un une des du de d au aux à en et ou où ni y ce cet cette ces mon ma mes ton ta tes " +
        "son sa ses notre nos votre vos leur leurs que qu qui dont ne n se s si on il elle ils elles je nous vous " +
        "celui celle ceux celles chaque quelques deux trois quatre cinq six sept huit neuf dix par sur sous dans pour sans avec vers " +
        "entre chez dès très trop plus moins aussi m").split(' ');
    // à éviter
    var FAIBLES = ("est sont a ont était soit comme mais car donc puis quand lorsque depuis jusqu'à selon contre " +
        "tout tous toute toutes même mêmes autre autres pas peu bien tant après avant fait font peut doit").split(' ');
    var lies = new Set(LIES), faibles = new Set(FAIBLES);

    var style = document.createElement('style');
    style.textContent =
        '.schema-cap,.dyn-cap{text-wrap:balance}' +
        '.schema-cap mjx-container,.dyn-cap mjx-container{white-space:nowrap}' +
        // MathJax 4 glisse ses propres coupures entre les termes d'une formule
        '.schema-cap mjx-break,.dyn-cap mjx-break{white-space:nowrap!important}' +
        '.schema-cap.lg,.dyn-cap.lg{white-space:nowrap;text-wrap:nowrap}' +
        '.lg-e.lg-c::after{content:"\\A";white-space:pre}';
    document.head.appendChild(style);

    // enferme chaque espace sécable (hors formules) dans un <span class="lg-e">
    function preparer(p) {
        var noeuds = [], w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT, {
            acceptNode: function (n) {
                return n.parentElement.closest('mjx-container') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
            }
        });
        while (w.nextNode()) noeuds.push(w.currentNode);
        noeuds.forEach(function (n) {
            if (!/[ \n\t]/.test(n.data)) return;
            var f = document.createDocumentFragment();
            n.data.split(/([ \n\t]+)/).forEach(function (m, i) {
                if (!m) return;
                if (i % 2) {
                    var s = document.createElement('span');
                    s.className = 'lg-e';
                    s.textContent = ' ';
                    f.appendChild(s);
                } else f.appendChild(document.createTextNode(m));
            });
            n.replaceWith(f);
        });
        // prix de chaque coupure, d'après ce qui la précède et ce qui la suit
        var esp = [].slice.call(p.querySelectorAll('.lg-e'));
        var depuis = 0;                          // mots écrits depuis le début de la phrase
        return esp.map(function (s) {
            var av = mot(p, s, -1), c = prix(av, mot(p, s, 1));
            depuis++;
            if (/[.!?…:;](\s?»)?\)?$/.test(av)) depuis = 0;
            else if (depuis <= 2) c += 4;        // « À droite, » ou « Faites » seuls en bout de ligne
            return { el: s, prix: c };
        });
    }

    // texte entre deux espaces ; une formule y compte pour le signe ◆
    function mot(p, s, sens) {
        var t = '', r = document.createTreeWalker(p, NodeFilter.SHOW_ALL, {
            acceptNode: function (n) {
                return n.parentElement && n.parentElement.closest('mjx-container') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
            }
        });
        r.currentNode = sens < 0 ? s : s.firstChild;
        while (sens < 0 ? r.previousNode() : r.nextNode()) {
            var n = r.currentNode, m = '';
            if (n.nodeType === 1 && n.classList.contains('lg-e')) break;
            if (n.nodeType === 1 && n.nodeName.toLowerCase() === 'mjx-container') m = '◆';
            else if (n.nodeType === 3) {
                if (n.parentElement.classList.contains('lg-e')) break;
                m = n.data;
            }
            t = sens < 0 ? m + t : t + m;
        }
        return t;
    }

    function prix(av, ap) {
        if (/[.!?…](\s?»)?\)?$/.test(av)) return -3;
        if (/:$/.test(av) && /^◆/.test(ap)) return 4;   // « trois lignes : | S = 6 »
        if (/[;:]$/.test(av)) return -2.5;
        if (/,$/.test(av)) return -1.5;
        if (/^\(/.test(ap)) return -1;
        var c = av.toLowerCase().replace(/[«»()\u00a0\s]/g, '').replace(/^.*['’]/, '');
        if (lies.has(c) || /^\d+$/.test(c)) return 60;
        if (/^◆/.test(ap)) return 6;             // « la masse | m »
        if (faibles.has(c)) return 3;
        if (/◆$/.test(av)) return 3;             // « n | particules »
        if (/^(et|ou|mais|donc|car|puis|qui|que|dont|où|quand|pour|avec|sans|dans)$/.test(ap.toLowerCase())) return -0.7;
        return 0;
    }

    function couper(p) {
        var esp = p._lg;
        if (!esp || !esp.length) return;
        var st = getComputedStyle(p),
            max = p.clientWidth - parseFloat(st.paddingLeft) - parseFloat(st.paddingRight);
        if (max <= 0) return;
        if (p._lgMax === max) return;
        p._lgMax = max;

        // mesure : toute la légende sur une seule ligne
        esp.forEach(function (e) { e.el.classList.remove('lg-c'); });
        p.classList.add('lg');
        var al = p.style.textAlign;
        p.style.textAlign = 'left';
        var x0 = p.getBoundingClientRect().left + parseFloat(st.paddingLeft),
            r = document.createRange();
        r.selectNodeContents(p);
        var fin = r.getBoundingClientRect().right - x0,
            pos = esp.map(function (e) { var b = e.el.getBoundingClientRect(); return [b.left - x0, b.right - x0]; });
        p.style.textAlign = al;
        if (fin <= max) return;

        // points : 0 = début, i = coupure i, n+1 = fin
        var n = esp.length, deb = [0], bout = [0], cout = [0], i, j, k;
        for (i = 0; i < n; i++) { bout.push(pos[i][0]); deb.push(pos[i][1]); cout.push(esp[i].prix); }
        bout.push(fin); deb.push(fin); cout.push(0);

        var nMin = Math.ceil(fin / max), choix = null;
        for (var N = nMin; N <= nMin + 2; N++) {
            var essai = meilleur(N);
            if (essai && (!choix || essai.c + 12 * (N - nMin) < choix.c)) {
                choix = { c: essai.c + 12 * (N - nMin), t: essai.t };
            }
        }
        // un morceau insécable dépasse la largeur : on rend la main au navigateur
        if (!choix) { p.classList.remove('lg'); return; }
        choix.t.forEach(function (q) { esp[q - 1].el.classList.add('lg-c'); });

        function meilleur(N) {
            var ideal = fin / N, prec = [], T = [], a, b;
            T[0] = []; T[0][0] = 0;
            for (k = 1; k <= N; k++) {
                T[k] = []; prec[k] = [];
                for (b = k; b <= n + 1; b++) {
                    if ((b === n + 1) !== (k === N)) continue;
                    for (a = b - 1; a >= 0; a--) {
                        var l = bout[b] - deb[a];
                        if (l > max) break;
                        if (T[k - 1][a] === undefined) continue;
                        var e = 12 * (l - ideal) / max, c = T[k - 1][a] + e * e + cout[b];
                        if (T[k][b] === undefined || c < T[k][b]) { T[k][b] = c; prec[k][b] = a; }
                    }
                }
            }
            if (T[N][n + 1] === undefined) return null;
            var t = [];
            for (k = N, b = n + 1; k > 1; k--) { b = prec[k][b]; t.unshift(b); }
            return { c: T[N][n + 1], t: t };
        }
    }

    function lancer() {
        var ps = [].slice.call(document.querySelectorAll('.schema-cap, .dyn-cap'));
        ps.forEach(function (p) { p._lg = preparer(p); });
        var obs = new ResizeObserver(function (es) { es.forEach(function (e) { couper(e.target); }); });
        ps.forEach(function (p) { couper(p); obs.observe(p); });
        // les largeurs changent quand la police du site arrive
        if (document.fonts) document.fonts.ready.then(function () {
            ps.forEach(function (p) { p._lgMax = 0; couper(p); });
        });
    }

    // on attend que les formules soient composées
    window.addEventListener('load', function () {
        var m = window.MathJax && window.MathJax.startup && window.MathJax.startup.promise;
        if (m) m.then(lancer, lancer); else lancer();
    });
})();
