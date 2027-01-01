/* Analyse en composantes principales : composer son propre tableau avec les données de l'Insee.
   Conteneur : <div class="acp-labo"></div>. Le catalogue vient de static/acp/indicateurs.json (écrit par outils/acp_insee.py),
   ainsi qu'une copie datée des valeurs. Rien n'est demandé à l'Insee avant un clic du lecteur ; ensuite les valeurs
   sont lues en direct sur l'API ouverte Melodi (sans clé, 30 requêtes par minute). À charger après explorateur.js. */
(function () {
  'use strict';
  var A = window.ACP, D = window.Dyn, T = window.TQC;
  if (!A || !A.explorateur) return;
  var el = D.el;

  function labo(host) {
    A.approche(host, function () {
      Promise.all([A.charger('carte.json'), A.charger('indicateurs.json'), A.charger('insee.json'), A.charger('equipements.json'), A.charger('prenoms-2016.json')]).then(function (q) {
        var geo = q[0], cat = q[1], copie = q[2], eq = q[3], pr = q[4], dep = copie.dep, direct = false, memo = {}, heures = [], V = {}, actifs = {};
        /* V[id] = { nom, u, th, val } ; actifs[id] = vrai si la variable entre dans l'ACP */
        cat.indicateurs.forEach(function (i) { V[i.id] = { nom: i.nom, u: i.u, th: i.th, val: copie.val[i.id], i: i }; });
        var PRE = [['Un mélange', ['cadr', 'ouvr', 'retr', 'chom', 'nomb', 'immi', 'nivi', 'pauv', 'patr', 'mais', 'seco', 'hlm', 'sanv', 'velo', 'feco', 'evh']], ['Logement', 'Logement'], ['Revenus', 'Revenus'], ['Familles', ['Âges et familles', 'Naissances, décès, mariages']], ['Travail', ['Métiers et études', 'Déplacements et travail']], ['Tout', null]];
        function ids(p) { return p === null ? cat.indicateurs.map(function (i) { return i.id; }) : Array.isArray(p) && V[p[0]] ? p : cat.indicateurs.filter(function (i) { return [].concat(p).indexOf(i.th) >= 0; }).map(function (i) { return i.id; }); }

        /* --- interrogation de l'API */
        function demander(chemin) {
          if (memo[chemin]) return memo[chemin];
          var t = Date.now(); heures = heures.filter(function (h) { return t - h < 60000; });
          if (heures.length >= 28) return Promise.reject(new Error('L\'Insee limite les visiteurs à 30 requêtes par minute. Attendez un peu.'));
          heures.push(t);
          memo[chemin] = fetch(cat.api + chemin + '&GEO=DEP&maxResult=10000').then(function (r) {
            if (r.status === 429) throw new Error('L\'Insee limite les visiteurs à 30 requêtes par minute. Attendez un peu.');
            if (!r.ok) { var e = new Error('L\'API de l\'Insee a répondu par une erreur ' + r.status + '.'); e.code = r.status; throw e; } return r.json();
          }, function () { throw new Error('L\'API de l\'Insee est injoignable pour le moment.'); }).then(function (j) { if (j.paging && j.paging.next) throw new Error('La réponse de l\'Insee est trop longue pour être lue d\'un coup.'); return j.observations || []; });
          memo[chemin].catch(function () { delete memo[chemin]; });
          return memo[chemin];
        }
        function somme(obs, sel) {
          var r = {}; obs.forEach(function (o) { var k = o.dimensions, c, v; for (c in sel) if (Array.isArray(sel[c]) ? sel[c].indexOf(k[c]) < 0 : k[c] !== sel[c]) return; v = o.measures.OBS_VALUE_NIVEAU && o.measures.OBS_VALUE_NIVEAU.value; if (typeof v !== 'number') return; c = k.GEO.split('-').pop(); r[c] = (r[c] || 0) + v; }); return r;
        }
        function indicateur(i) {
          var demande = [demander(cat.requetes[i.q])]; if (i.d === 'pop') demande.push(demander(cat.requetes[cat.population.q]));
          return Promise.all(demande).then(function (o) { var n = somme(o[0], i.n), d = i.d === 'pop' ? somme(o[1], cat.population.n) : i.d ? somme(o[0], i.d) : null; return dep.map(function (c) { return n[c] === undefined || (d && !d[c]) ? null : i.m * n[c] / (d ? d[c] : 1); }); });
        }
        function verifier(v, quoi) { if (v.filter(function (x) { return x !== null; }).length < 60) throw new Error('L\'Insee ne donne pas assez de départements pour ' + quoi + '.'); return v; }
        function equipement(code, nom) { return demander('DS_BPE?TIME_PERIOD=2025&FACILITY_TYPE=' + code).then(function (o) { if (!o.length) throw new Error('L\'Insee ne renvoie rien pour ' + nom + '.'); var n = somme(o, { FACILITY_TYPE: code }); return dep.map(function (c, i) { return 1e4 * (n[c] || 0) / copie.pop[i]; }); }); }
        function prenom(p) {
          var c = p.toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '-').replace(/[^A-Z'-]/g, ''), s = [], a; if (!c) return Promise.reject(new Error('Écrivez un prénom.'));
          /* l'Insee numérote les orthographes accentuées (ZOE_1, ZOE_2…) et refuse toute la requête si un numéro n'existe pas */
          return A.charger('prenoms-variantes.json').then(function (V) {
            var m = 1, k; for (k in V) if ((' ' + V[k] + ' ').indexOf(' ' + c + ' ') >= 0) m = +k;
            for (a = 1; a <= m; a++) s.push('FIRST_NAME=' + encodeURIComponent(c + '_' + a)); for (a = 2016; a <= 2025; a++) s.push('TIME_PERIOD=' + a);
            return demander('DS_PRENOM?' + s.join('&')).catch(function (e) { if (e.code === 400) return []; throw e; });
          }).then(function (o) {
            if (!o.length) throw new Error('Aucune naissance publiée pour «\u00a0' + p + '\u00a0» entre 2016 et 2025.');
            var n = somme(o, {}), t = {}; pr.dep.forEach(function (d, i) { t[d] = pr.tot[i]; }); n['20'] = (n['2A'] || 0) + (n['2B'] || 0);
            return dep.map(function (d) { d = d === '2A' || d === '2B' ? '20' : d; return 100 * (n[d] || 0) / t[d]; });
          });
        }

        /* --- commandes */
        var b0 = T.boutons(host), bd = D.bouton(b0, '⟳ Interroger l\'Insee en direct', function () { direct = true; rafraichir(); }); bd.classList.add('acp-direct');
        var etat = el('p', 'acp-etat'); etat.setAttribute('role', 'status'); host.appendChild(etat);
        var b1 = T.boutons(host); PRE.forEach(function (p) { D.bouton(b1, p[0], function () { actifs = {}; ids(p[1]).forEach(function (i) { actifs[i] = 1; }); changer(); }); });
        var det = el('details', 'encadre acp-cat', '<summary>Choisir les variables une par une</summary>'), cases = el('div'); det.appendChild(cases); host.appendChild(det);
        var aj = el('div', 'acp-ajout'), s1 = el('select'), i1 = el('input'), f1 = el('form'), f2 = el('form');
        s1.innerHTML = eq.liste.map(function (e) { return '<option value="' + e[0] + '">' + e[1] + '</option>'; }).join(''); s1.value = 'F102'; s1.setAttribute('aria-label', 'Commerce, service ou équipement'); i1.type = 'text'; i1.value = 'Gabriel'; i1.maxLength = 30; i1.setAttribute('aria-label', 'Prénom');
        f1.appendChild(s1); f1.appendChild(el('button', '', 'Ajouter cet équipement')); f2.appendChild(i1); f2.appendChild(el('button', '', 'Ajouter ce prénom')); aj.appendChild(f1); aj.appendChild(f2); host.appendChild(aj);
        f1.addEventListener('submit', function (e) { e.preventDefault(); var n = s1.options[s1.selectedIndex].text; ajouter('e' + s1.value, n, 'pour 10&nbsp;000 habitants', equipement(s1.value, n)); });
        f2.addEventListener('submit', function (e) { e.preventDefault(); var n = i1.value.trim(); ajouter('p' + A.norm(n), 'Prénom ' + n, '% des naissances', prenom(n)); });
        var zone = el('div'); host.appendChild(zone); var E = A.explorateur(zone, geo, { exemple: 'Pauvreté' });

        function dire(h, err) { etat.innerHTML = h; etat.classList.toggle('acp-err', !!err); }
        function repos() { dire(direct ? 'Valeurs lues à l\'instant sur <a href="https://api.insee.fr/melodi/catalog/all">api.insee.fr</a>, l\'API ouverte de l\'Insee.' : 'Valeurs copiées à l\'Insee le ' + copie.date.split('-').reverse().join('/') + '. Le bouton va chercher celles d\'aujourd\'hui.'); }
        function ajouter(id, nom, u, promesse) {
          dire('Question posée à l\'Insee…'); promesse.then(function (v) { V[id] = { nom: nom, u: u, th: 'Vos ajouts', val: verifier(v, nom), vif: true }; actifs[id] = 1; changer(); dire('<b></b> ajouté, valeurs lues à l\'instant sur api.insee.fr.'); etat.querySelector('b').textContent = nom; }).catch(function (e) { dire('', true); etat.textContent = e.message; });
        }
        function rafraichir() {
          var l = Object.keys(actifs).filter(function (i) { return V[i].i && !V[i].vif; }); if (!l.length) { repos(); return; }
          dire('Question posée à l\'Insee…'); bd.disabled = true; var pb = null;
          Promise.all(l.map(function (i) { return indicateur(V[i].i).then(function (v) { V[i].val = verifier(v, V[i].nom); V[i].vif = true; }).catch(function (e) { pb = e; }); })).then(function () { bd.disabled = false; poser(); if (pb) { dire('', true); etat.textContent = pb.message + ' Les variables sans réponse gardent la valeur copiée le ' + copie.date.split('-').reverse().join('/') + '.'; } else repos(); });
        }
        function poser() {
          var l = Object.keys(V).filter(function (i) { return actifs[i]; }); if (l.length < 3) { dire('Il faut au moins trois variables.', true); return false; }
          E.poser({ cle: 'labo', plus: '75', dep: dep, noms: l.map(function (i) { return V[i].nom; }), cols: l.map(function (i) { return V[i].val; }), u: function (j) { return V[l[j]].u; } }, 0); return true;
        }
        function changer() {
          cases.textContent = ''; var th = []; Object.keys(V).forEach(function (i) { if (th.indexOf(V[i].th) < 0) th.push(V[i].th); });
          th.forEach(function (t) { var p = el('p', 'acp-th'); p.appendChild(el('b', '', t)); Object.keys(V).forEach(function (i) { if (V[i].th !== t) return; var b = el('button', ''); b.type = 'button'; b.textContent = V[i].nom; b.setAttribute('aria-pressed', !!actifs[i]); b.addEventListener('click', function () { if (actifs[i]) delete actifs[i]; else actifs[i] = 1; b.setAttribute('aria-pressed', !!actifs[i]); if (poser()) { if (direct) rafraichir(); else repos(); } }); p.appendChild(b); }); cases.appendChild(p); });
          if (poser()) { if (direct) rafraichir(); else repos(); }
        }
        ids(PRE[0][1]).forEach(function (i) { actifs[i] = 1; }); changer();
      }).catch(A.panne(host));
    });
  }
  T.poser({ 'acp-labo': labo });
})();
