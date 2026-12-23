/* TQC, bilan : carte des idées qui reviennent (tq-carte). Nécessite dynsys.js et commun.js. */
(function () {
  'use strict';
  var T = window.TQC, D = window.Dyn;
  if (!T) return;
  // adresse de la page de chaque partie, dans l'ordre de lecture
  var PAGE = ['tqc0', 'tqc1', 'tqc2', 'tqc3', 'tqc4', 'tqc5', 'tqc6', 'tqc7', 'tqc8', 'tqc9', 'tqc10', 'superfluides', 'tqc11', 'tqc12', 'tqc13', 'tqc14', 'tqc15', 'tqc16', 'tqc18', 'supraconducteurs', 'tqc17', 'instantons', 'monopoles', 'hall', 'majorana'];
  var IDEES = [
    ['Ressorts', '#0B4F7C', [[1, 'une masse au bout d\'un ressort, et ses barreaux'], [4, 'un ressort par onde : les particules'], [9, 'la seule intégrale que l\'on sache calculer'], [11, 'la densité et l\'angle, deux moitiés d\'un ressort'], [18, 'la mer d\'électrons entière qui oscille']]],
    ['Flèches', '#B8680A', [[0, 'la balle essaie tous les chemins'], [6, 'les ondes ne s\'accordent que sur la vraie masse'], [9, 'toutes les histoires, une flèche chacune'], [10, 'une flèche qui fait le tour doit se raccorder'], [11, 'une seule flèche pour tout un liquide'], [19, 'deux flèches face à face : Josephson'], [21, 'les mêmes histoires, en temps imaginaire'], [22, 'deux calculs pour une seule flèche : la charge compte'], [23, 'une flèche qui garde un tiers de tour']]],
    ['Symétries', '#970E53', [[3, 'à chaque impuissance, une loi de conservation'], [5, 'chacun choisit sa phase : la lumière'], [9, 'la symétrie est dans les lois, pas dans le vide'], [13, 'elle suffit à fixer les exposants'], [15, 'la lumière s\'invite chez l\'électron'], [20, 'chacun choisit ses noms : le W et le Z'], [24, 'pas de rotation, pas de charge : son propre reflet']]],
    ['Vide', '#006C65', [[4, 'l\'énergie des ressorts au repos'], [9, 'le chapeau : un vide qui choisit'], [10, 'des nœuds dans le vide'], [11, 'un vide qui coule'], [17, 'un vide qui masque la charge'], [18, 'un vide plein d\'électrons'], [19, 'un vide où la lumière est lourde'], [20, 'le vide de l\'Univers, rempli par le Higgs'], [21, 'un vide qui pourrait céder la place'], [22, 'un vide coiffé en hérisson'], [23, 'un liquide où l\'électron se partage en trois'], [24, 'un vide où l\'électron se confond avec le trou']]],
    ['Frapper, écouter', '#6B4FA0', [[6, 'le propagateur : frapper ici, écouter là'], [7, 'les lignes des diagrammes'], [8, 'chatouiller le vide avec une source'], [12, 'une particule est un pic dans la réponse'], [16, 'lancer des projectiles pour voir'], [18, 'poser une charge dans un métal, ou la secouer']]],
    ['Prendre du recul', '#B3261E', [[12, 'la balle de ping-pong habillée d\'eau'], [13, 'reculer jusqu\'à ne plus voir les atomes'], [17, 'la charge dépend de la distance'], [18, 'l\'électron et son écran'], [20, 'la force forte faiblit de près']]]
  ];
  function Carte(host) {
    var c = 0, S = T.cadre(host, 0.3, [-0.9, 24.9, -1.1, 5.4], 'Les vingt-cinq parties sur une ligne, reliées par des arcs.', 680), liste = D.el('ul', 'tqc-carte'), ctl = T.commandes(host);
    host.insertBefore(liste, ctl);
    function dessiner() {
      T.effacer(S); var g = S.ctx, I = IDEES[c], col = I[1], P = I[2].map(function (q) { return q[0]; }), i, petit = S.W < 480;
      T.trait(S, 0, 0, 24, 0, T.C.pale, 2);
      for (i = 0; i < P.length - 1; i++) { var a = S.px(P[i]), b = S.px(P[i + 1]), y = S.py(0), h = Math.min(S.py(0) - 8, 14 + 0.42 * (b - a)); g.strokeStyle = col; g.lineWidth = 2.6; g.beginPath(); g.moveTo(a, y); g.bezierCurveTo(a, y - 1.33 * h, b, y - 1.33 * h, b, y); g.stroke(); }
      for (i = 0; i <= 24; i++) { var oui = P.indexOf(i) >= 0; T.rond(S, i, 0, oui ? (petit ? 6.2 : 12.5) : (petit ? 4 : 8), oui ? col : '#CBD5E1', '#fff'); if (oui || !petit) { g.fillStyle = oui ? '#fff' : '#64748B'; g.font = (oui ? '600 ' : '') + (oui ? (petit ? 8 : 13) : 9) + 'px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(i, S.px(i), S.py(0) + 0.5); } }
    }
    function maj() { liste.innerHTML = IDEES[c][2].map(function (q) { return '<li><a href="../' + PAGE[q[0]] + '/" style="color:' + IDEES[c][1] + '">Partie ' + q[0] + '</a> : ' + q[1] + '</li>'; }).join(''); dessiner(); }
    T.choix(T.boutons(ctl), IDEES.map(function (q, i) { return [i, q[0]]; }), 0, function (i) { c = i; maj(); });
    maj(); T.suivre(S, dessiner);
  }
  T.poser({ 'tq-carte': Carte });
})();
