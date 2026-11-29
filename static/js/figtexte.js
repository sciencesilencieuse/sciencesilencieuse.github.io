/* Lisibilité des figures SVG sur écran étroit.
   FigTexte.floor(svg, px)   : le texte SVG fait au moins px pixels à l'écran (recalculé au redimensionnement).
   FigTexte.panel(svg, x, px): le texte situé à droite de x (colonne de lecture) devient du texte HTML,
                               à la taille du corps du texte, sous le dessin, quand la figure est étroite. */
(function () {
  var NS = 'http://www.w3.org/2000/svg';

  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

  function minText(svg, px) {
    var r = svg.getBoundingClientRect(), vb = svg.viewBox && svg.viewBox.baseVal;
    if (!vb || !vb.width || !r.width) return;
    var sc = r.width / vb.width;
    [].forEach.call(svg.querySelectorAll('text'), function (t) {
      if (t.closest && t.closest('g[data-ft-hidden]')) return;
      var f0 = t.getAttribute('data-f0');
      if (f0 === null) { f0 = parseFloat(getComputedStyle(t).fontSize) || 12; t.setAttribute('data-f0', f0); } else { f0 = parseFloat(f0); }
      var size = px ? Math.max(f0, px / sc) : f0;
      t.style.fontSize = size + 'px';
      // pas de texte rogné par le bord de la figure : on réduit jusqu'à ce qu'il tienne
      for (var k = 0; k < 8 && size > f0; k++) {
        var bb; try { bb = t.getBBox(); } catch (e) { break; }
        if (!bb.width || (bb.x >= vb.x - 1 && bb.x + bb.width <= vb.x + vb.width + 1)) break;
        size = Math.max(f0, size * 0.88); t.style.fontSize = size + 'px';
      }
    });
  }

  function toHTML(t) {
    var out = '', shift = 0;
    [].slice.call(t.childNodes).forEach(function (n) {
      if (n.nodeType === 3) { out += esc(n.nodeValue); return; }
      if (!n.getAttribute) return;
      var dy = parseFloat(n.getAttribute('dy') || 0), dx = parseFloat(n.getAttribute('dx') || 0);
      if (n.hasAttribute('x') && out) { out += '<br>'; dy = 0; }
      shift += dy;
      if (dx > 0) out += '<span style="display:inline-block;width:' + (dx / 16).toFixed(2) + 'em"></span>';
      var st = '';
      if (n.getAttribute('font-style') === 'italic') st += 'font-style:italic;';
      if (n.getAttribute('font-weight') === 'bold') st += 'font-weight:bold;';
      if (n.getAttribute('fill')) st += 'color:' + n.getAttribute('fill') + ';';
      var tag = shift < -2 ? 'sup' : (shift > 2 ? 'sub' : 'span');
      out += '<' + tag + (st ? ' style="' + st + '"' : '') + '>' + esc(n.textContent) + '</' + tag + '>';
    });
    return out;
  }

  function floor(svg, px) {
    function apply() { minText(svg, (svg.parentNode.clientWidth || 600) < 520 ? px : 0); }
    apply();
    window.addEventListener('resize', apply);
    if (window.ResizeObserver) new ResizeObserver(apply).observe(svg.parentNode);
    if (window.MutationObserver) {
      var pending = false;
      new MutationObserver(function () {
        if (pending || !svg.querySelector('text:not([data-f0])')) return;
        pending = true;
        requestAnimationFrame(function () { pending = false; apply(); });
      }).observe(svg, { childList: true, subtree: true });
    }
  }

  function panel(svg, panelX, px) {
    var vb = svg.getAttribute('viewBox').split(/\s+/).map(Number);
    var texts = [].slice.call(svg.querySelectorAll('text')).filter(function (t) { return parseFloat(t.getAttribute('x')) >= panelX - 6; });
    if (!texts.length) { floor(svg, px || 11); return; }
    var g = document.createElementNS(NS, 'g');
    svg.appendChild(g);
    texts.forEach(function (t) { g.appendChild(t); });
    var box = document.createElement('div');
    box.className = 'fg-panel';
    box.style.display = 'none';
    svg.parentNode.insertBefore(box, svg.nextSibling);
    var narrow = false;
    function sync() {
      var h = '', prev = null;
      texts.forEach(function (t) {
        if (!t.textContent.replace(/\s/g, '')) return;
        var y = parseFloat(t.getAttribute('y')), fs = parseFloat(t.getAttribute('font-size') || 13), st = '';
        if (prev !== null && y - prev > 26) st += 'margin-top:0.8em;';
        if (fs < 13) st += 'font-size:0.9em;';
        if (t.getAttribute('font-weight') === 'bold') st += 'font-weight:bold;';
        if (t.getAttribute('font-style') === 'italic') st += 'font-style:italic;';
        if (t.getAttribute('fill')) st += 'color:' + t.getAttribute('fill') + ';';
        h += '<div style="' + st + '">' + toHTML(t) + '</div>';
        prev = y;
      });
      box.innerHTML = h;
    }
    if (window.MutationObserver) new MutationObserver(function () { if (narrow) sync(); }).observe(g, { childList: true, subtree: true, characterData: true });
    function apply() {
      narrow = (svg.parentNode.clientWidth || 600) < 520;
      if (narrow) {
        svg.setAttribute('viewBox', vb[0] + ' ' + vb[1] + ' ' + (panelX - 4 - vb[0]) + ' ' + vb[3]);
        g.setAttribute('data-ft-hidden', '1'); g.style.display = 'none'; box.style.display = ''; sync(); minText(svg, px || 11);
      } else {
        svg.setAttribute('viewBox', vb.join(' ')); g.removeAttribute('data-ft-hidden'); g.style.display = ''; box.style.display = 'none'; minText(svg, 0);
      }
    }
    apply();
    window.addEventListener('resize', apply);
    if (window.ResizeObserver) new ResizeObserver(apply).observe(svg.parentNode);
  }

  window.FigTexte = { floor: floor, panel: panel, minText: minText };
})();
