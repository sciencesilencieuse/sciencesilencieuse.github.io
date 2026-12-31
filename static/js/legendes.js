/* legendes.js : coupe harmonieusement les textes des figures, animations et schémas.
   Chargé par layouts/partials/custom-footer.html sur toute page qui contient une figure.
   - Légendes fixes (FIXES) : on cherche parmi toutes les coupures possibles celle qui donne des lignes
     de longueurs voisines, sans couper après un article ni dans une formule, et de préférence
     après une ponctuation. Le calcul est refait quand la largeur change.
   - Textes réécrits par une animation (VIVANTS) : trop changeants pour ce calcul. On y rend insécables
     les espaces interdites, et le navigateur équilibre les lignes (text-wrap: balance). */
(function () {
    'use strict';
    if (window.__legendes) return;
    window.__legendes = true;

    var FIXES = '.schema-cap,.dyn-cap,.legende,.tqc-sous,.po-sous,.fd-sous,.fig-titre,.sch-n,.sch-h,.sch-lab,.fig-val.note,' +
            '.nb-leg,.selle-legende,.anim-astuce',
        VIVANTS = '.fig-val,.dyn-info,figcaption,.sch-rt,' +
            '.anim-info,p[class$="-message"],p[class$="-info"],p[class$="-etat"],p[class$="-note"],div.tu-etat,.anim p,.ie-note,.bt-ecr,.df-lecture,' +   // pages d'algorithmique
            '.jeu-resultat,.la-info,.dyn-etq,.jm-k,.jm-nom,.vm-pied,.rp-log,.ev-verdict';

    // jamais en fin de ligne
    var LIES = ("le la les l un une des du de d au aux à en et ou où ni y ce cet cette ces mon ma mes ton ta tes " +
        "son sa ses notre nos votre vos leur leurs que qu qui dont ne n se s si on il elle ils elles je nous vous " +
        "celui celle ceux celles chaque quelques deux trois quatre cinq six sept huit neuf dix par sur sous dans pour sans avec vers " +
        "entre chez dès très trop plus moins aussi m aucun aucune plusieurs certains certaines onze douze").split(' ');
    // à éviter
    var FAIBLES = ("est sont a ont était soit comme mais car donc puis quand lorsque depuis jusqu'à selon contre " +
        "tout tous toute toutes même mêmes autre autres pas peu bien tant après avant fait font peut doit").split(' ');
    var lies = new Set(LIES), faibles = new Set(FAIBLES);

    var style = document.createElement('style');
    style.textContent =
        ':is(' + FIXES + ',' + VIVANTS + '){text-wrap:balance}' +
        '.dyn-info{font-variant-numeric:tabular-nums}' +      // les chiffres qui défilent ne déplacent pas les coupures
        ':is(' + FIXES + ',' + VIVANTS + '):not(.lg-f) mjx-container{white-space:nowrap}' +
        // MathJax 4 glisse ses propres coupures entre les termes d'une formule
        ':is(' + FIXES + ',' + VIVANTS + '):not(.lg-f) mjx-break{white-space:nowrap!important}' +
        '.lg:is(' + FIXES + '){white-space:nowrap!important;text-wrap:nowrap!important}' +   // l'emporte sur un style écrit dans la page
        '.lg-nb{white-space:nowrap}' +
        '.lg-e.lg-c::before{content:"\\A";white-space:pre}';      // et non ::after, que le thème supprime dans les liens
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

    // coupure au milieu d'une formule écrite en texte (« r = 0,81 »), ou entre un nombre et son unité
    var SIGNE = /^[=≈≃≠<>≤≥+−×÷∝±≪≫∈]+$/,
        NOMBRE = /(^|[^\p{L}])[\d][\d.,\u202f\u00a0]*$/u,
        UNITE = /^(%|‰|°C?|c|[kcmµnpMGTd]?(m|s|g|W|V|A|J|N|K|C|T|Hz|Pa|eV|F|H|L|Ω|mol|rad)([²³]|\/.*)?|min|h|ans?|jours?|secondes?|minutes?|heures?|mètres?|kilomètres?|millions?|milliards?)[.,;:)]?$/;
    function formule(av, ap) {
        var g = av.replace(/^[(«\s\u00a0]+/, ''), d = ap.replace(/[).,;:»\s\u00a0]+$/, '');
        return SIGNE.test(g) || SIGNE.test(d) || /[=≈≠≤≥×]$/.test(g) || /^[=≈≠≤≥×]/.test(d) || (NOMBRE.test(g) && UNITE.test(d));
    }

    function prix(av, ap) {
        if (formule(av, ap)) return 60;
        if (/[.!?…](\s?»)?\)?$/.test(av)) return -3;
        if (/:$/.test(av) && /^◆/.test(ap)) return 4;   // « trois lignes : | S = 6 »
        if (/[;:]$/.test(av)) return -2.5;
        if (/,$/.test(av)) return -1.5;
        if (/^\(/.test(ap)) return -1;
        var c = av.toLowerCase().replace(/[«»()]/g, '').replace(/[\u00a0\s]+$/, '').replace(/^.*[\u00a0\s'’]/, '');
        if (lie(av) || /^\d+$/.test(c)) return 60;
        if (/^◆/.test(ap)) return 6;             // « la masse | m »
        if (faibles.has(c)) return 3;
        if (/◆$/.test(av)) return 3;             // « n | particules »
        if (/^(et|ou|mais|donc|car|puis|qui|que|dont|où|quand|pour|avec|sans|dans)$/.test(ap.toLowerCase())) return -0.7;
        return 0;
    }

    // une formule plus large que son cadre doit bien se couper quelque part
    function formulesLongues(p) {
        p.classList.remove('lg-f');
        var l = p.clientWidth;
        if (l && [].some.call(p.querySelectorAll('mjx-container'), function (f) { return f.getBoundingClientRect().width > l + 1; })) p.classList.add('lg-f');
    }

    // le mot av ne doit jamais finir une ligne : article, préposition, pronom…
    function lie(av) {
        return lies.has(av.toLowerCase().replace(/[«»()]/g, '').replace(/[\u00a0\s]+$/, '').replace(/^.*[\u00a0\s'’]/, ''));
    }

    // texte vivant : espaces interdites rendues insécables, sans toucher aux nœuds eux-mêmes
    function souder(p) {
        var w = document.createTreeWalker(p, NodeFilter.SHOW_ALL, {
                acceptNode: function (n) { return n.parentElement && n.parentElement.closest('mjx-container') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; }
            }), plat = '', ou = [], n, k;
        while (w.nextNode()) {
            n = w.currentNode;
            if (n.nodeType === 3) for (k = 0; k < n.data.length; k++) { plat += n.data[k]; ou.push([n, k]); }
            else if (n.nodeType === 1 && n.nodeName.toLowerCase() === 'mjx-container') { plat += '◆'; ou.push(null); }
            else if (n.nodeType === 1 && /^(BR|P|DIV|LI)$/.test(n.nodeName)) { plat += '\n'; ou.push(null); }
        }
        var mots = [], re = /[^ \n\t]+/g, m;
        while ((m = re.exec(plat))) mots.push([m.index, m[0]]);
        var long = 0, neufs = new Map();
        for (k = 0; k + 1 < mots.length; k++) {
            var fin = mots[k][0] + mots[k][1].length, av = mots[k][1], ap = mots[k + 1][1];
            long += av.length + 1;
            var colle = mots[k + 1][0] - fin === 1 && ou[fin] && (lie(av) || formule(av, ap));
            if (!colle) { long = 0; continue; }
            if (long + ap.length > 34) { long = 0; continue; }          // au-delà, le morceau déborderait sur un téléphone
            var q = ou[fin], t = neufs.get(q[0]) || q[0].data;
            neufs.set(q[0], t.slice(0, q[1]) + '\u00a0' + t.slice(q[1] + 1));
        }
        neufs.forEach(function (t, nd) { if (nd.data !== t) nd.data = t; });
        // une espace insécable ne retient pas une formule : le mot qui la précède est enfermé avec elle
        p.querySelectorAll('mjx-container:not([display="true"])').forEach(function (f) {
            var a = f.previousSibling, m;
            if (!a || a.nodeType !== 3 || f.parentElement.classList.contains('lg-nb')) return;
            m = /(?:^|[ \n\t])([^ \n\t]+)$/.exec(a.data.replace(/[ \n\t\u00a0]$/, '\u00a0'));
            if (!m || !(lie(m[1]) || formule(m[1], '◆'))) return;
            var i = a.data.length - m[1].length, b = document.createElement('span');
            b.className = 'lg-nb'; b.textContent = m[1];
            a.data = a.data.slice(0, i); f.before(b); b.appendChild(f);
        });
        formulesLongues(p);
    }

    function couper(p) {
        var esp = p._lg;
        if (!esp || !esp.length) return;
        // la place disponible se mesure sans nos coupures : une colonne ajustée à son texte rétrécit avec elles
        var avant = esp.filter(function (e) { return e.el.classList.contains('lg-c'); }), etait = p.classList.contains('lg');
        avant.forEach(function (e) { e.el.classList.remove('lg-c'); });
        p.classList.remove('lg');
        var st = getComputedStyle(p),
            max = p.clientWidth - parseFloat(st.paddingLeft) - parseFloat(st.paddingRight);
        if (max <= 0 || p._lgMax === max) {
            avant.forEach(function (e) { e.el.classList.add('lg-c'); });
            p.classList.toggle('lg', etait);
            return;
        }
        p._lgMax = max;
        max += 1;                                // clientWidth est arrondi : un bloc ajusté à son texte paraîtrait trop étroit

        formulesLongues(p);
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

        // une ligne de plus coûte d'autant moins que la légende est longue
        var nMin = Math.ceil(fin / max), choix = null, sup = 12 * Math.min(1, 4 / nMin);
        for (var N = nMin; N <= nMin + 2 + Math.floor(nMin / 6); N++) {
            var essai = meilleur(N);
            if (essai && (!choix || essai.c + sup * (N - nMin) < choix.c)) {
                choix = { c: essai.c + sup * (N - nMin), t: essai.t };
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

    var obs = new ResizeObserver(function (es) { es.forEach(function (e) { couper(e.target); }); }), fixes = [], mo;

    // une image, un retour à la ligne, un bouton… mais pas le SVG que MathJax fabrique pour une formule
    function composite(p) {
        return [].some.call(p.querySelectorAll('br,img,svg,canvas,button,input,p,div,ul'), function (e) { return !e.closest('mjx-container'); });
    }

    // légende fixe : calcul complet. Contenu composite ou en colonnes : simple soudure
    function adopter(p) {
        if (p._lg || p._vif) return;
        if (composite(p) || getComputedStyle(p).display !== 'block') { p._vif = true; souder(p); return; }
        p._lg = preparer(p); fixes.push(p); couper(p); obs.observe(p);
    }

    // remet les espaces à nu et oublie les coupures
    function defaire(p) {
        obs.unobserve(p); p._lg = null; p._lgMax = 0; p.classList.remove('lg');
        p.querySelectorAll('.lg-e').forEach(function (e) { e.replaceWith(' '); });
        p.normalize();
        var k = fixes.indexOf(p); if (k >= 0) fixes.splice(k, 1);
    }

    function formuleSeule(n) { return n.nodeType === 1 && /^mjx-/i.test(n.nodeName); }

    function lancer() {
        document.querySelectorAll(FIXES).forEach(adopter);
        document.querySelectorAll(VIVANTS).forEach(function (p) { if (!p._lg && !p._vif) souder(p); });
        // les largeurs changent quand la police du site arrive
        if (document.fonts) document.fonts.ready.then(function () {
            fixes.forEach(function (p) { p._lgMax = 0; couper(p); });
        });
        mo = new MutationObserver(function (ms) {
            var vus = new Map();                 // élément → son texte a été réécrit
            ms.forEach(function (m) {
                var e = m.target.nodeType === 1 ? m.target : m.target.parentElement;
                if (!e || e.closest('mjx-container')) return;            // MathJax complète ses formules après coup
                var p = e.closest(FIXES + ',' + VIVANTS), ns = [].slice.call(m.addedNodes).concat([].slice.call(m.removedNodes));
                if (p) vus.set(p, vus.get(p) || !(ns.length && ns.every(formuleSeule)));
                else m.addedNodes.forEach(function (a) {
                    if (a.nodeType !== 1) return;
                    if (a.matches(FIXES + ',' + VIVANTS)) vus.set(a, false);
                    a.querySelectorAll(FIXES + ',' + VIVANTS).forEach(function (q) { if (!vus.has(q)) vus.set(q, false); });
                });
            });
            vus.forEach(function (reecrit, p) {
                if (!p.isConnected) return;
                if (p._lg) { defaire(p); if (reecrit) p._vif = true; }   // réécrite par un script : elle devient vivante
                if (p._vif || !p.matches(FIXES)) souder(p); else adopter(p);
            });
            mo.takeRecords();                    // nos propres retouches
        });
        window.__legendes = 'prêt';
        mo.observe(document.getElementById('body-inner') || document.body, { childList: true, characterData: true, subtree: true });
    }

    // on attend que les formules soient composées
    window.addEventListener('load', function () {
        var m = window.MathJax && window.MathJax.startup && window.MathJax.startup.promise;
        if (m) m.then(lancer, lancer); else lancer();
    });
})();
