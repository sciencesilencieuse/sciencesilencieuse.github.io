/* Pointes de flèches SVG : le trait ne doit pas dépasser de la pointe.
   Pour un marqueur triangulaire plein dont le sommet coïncide (ou presque) avec la fin du trait, le trait de largeur
   non nulle ressort de chaque côté du sommet, qui est étroit. On recule le point de référence du marqueur pour que
   le trait s'arrête 2 unités du marqueur avant le sommet, et l'on raccourcit d'autant les <line> déjà dessinées,
   de sorte que la pointe reste où elle était. Les marqueurs ouverts (chevrons) sont laissés tels quels. */
(function () {
  var MARGE = 2;

  function nombres(s) { return (s.match(/-?\d*\.?\d+(?:e-?\d+)?/gi) || []).map(parseFloat); }

  function sommetX(marker) {
    var el = marker.querySelector('path, polygon');
    if (!el) return null;
    var fill = el.getAttribute('fill');
    if (fill === 'none') return null;
    var xs;
    if (el.tagName.toLowerCase() === 'polygon') {
      var p = nombres(el.getAttribute('points') || '');
      xs = p.filter(function (_, i) { return i % 2 === 0; });
    } else {
      var d = el.getAttribute('d') || '';
      if (/[a-df-z]/.test(d.replace(/z/gi, ''))) { return null; }   // commandes relatives ou courbes : on s'abstient
      if (/[a-z]/.test(d.replace(/[zZ]/g, '').replace(/[MLml]/g, ''))) { return null; }
      var q = nombres(d);
      xs = q.filter(function (_, i) { return i % 2 === 0; });
    }
    if (!xs.length) return null;
    return Math.max.apply(null, xs);
  }

  function corriger() {
    var infos = {};
    [].forEach.call(document.querySelectorAll('svg marker'), function (m) {
      if (m.closest && m.closest('mjx-container')) return;
      var vb = m.viewBox && m.viewBox.baseVal;
      if (!m.id || !vb || !vb.width) return;
      if (m.getAttribute('markerUnits') === 'userSpaceOnUse') return;
      if (m.getAttribute('data-af')) return;
      var apex = sommetX(m);
      if (apex === null) return;
      var ref = m.refX.baseVal.value, decalage = apex - ref;
      m.setAttribute('data-af', '1');
      if (decalage >= MARGE) return;
      var delta = MARGE - decalage;
      m.setAttribute('refX', apex - MARGE);
      var echelle = Math.min(m.markerWidth.baseVal.value / vb.width, m.markerHeight.baseVal.value / vb.height);
      infos[m.id] = { delta: delta, echelle: echelle };
    });
    [].forEach.call(document.querySelectorAll('svg line'), function (l) {
      if (l.getAttribute('data-af') || (l.closest && l.closest('mjx-container'))) return;
      var m = /url\(["']?#([^"')]+)["']?\)/.exec(getComputedStyle(l).markerEnd || '');
      if (!m || !infos[m[1]]) return;
      var inf = infos[m[1]], sw = parseFloat(getComputedStyle(l).strokeWidth) || 1;
      var x1 = parseFloat(l.getAttribute('x1')), y1 = parseFloat(l.getAttribute('y1')), x2 = parseFloat(l.getAttribute('x2')), y2 = parseFloat(l.getAttribute('y2'));
      var L = Math.hypot(x2 - x1, y2 - y1);
      if (!(L > 0)) return;
      var cut = Math.min(inf.delta * inf.echelle * sw, L * 0.5);
      l.setAttribute('x2', (x2 - (x2 - x1) / L * cut).toFixed(2));
      l.setAttribute('y2', (y2 - (y2 - y1) / L * cut).toFixed(2));
      l.setAttribute('data-af', '1');
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', corriger); else corriger();
})();
