+++
title = "Loi des mailles et induction"
date = 2026-12-05T12:00:00+01:00
weight = 4
csscommun = ["maths.css", "dyn.css"]
+++

<style>
.bloc-def > .bloc-titre::before { content: "Définition ("; }
.bloc-prop > .bloc-titre::before { content: "Propriété ("; }
.bloc-theo > .bloc-titre::before { content: "Théorème ("; }
.bloc-titre::after { content: ")"; }
.tableau-large
{
    overflow-x: auto;
}
.tableau-large table
{
    width: auto;
    min-width: 22rem;
    margin: 0 auto;
}
@media (max-width: 480px)
{
    #body-inner .anchor { display: none; }
}
</style>

# Loi des mailles, induction et voltmètres

Deux voltmètres, branchés aux deux mêmes points d'un circuit, affichent des valeurs différentes, et même de signes opposés. Ce n'est pas un défaut des appareils&nbsp;: dans certains montages où un flux magnétique varie, c'est ce que prévoit la physique. Cela met-il en défaut la loi des mailles&nbsp;?

Reconstruisons le problème à partir de zéro, en suivant un article de Robert Romer (*American Journal of Physics*, 1982) qui en donne la solution complète. Elle tient en une question&nbsp;: **que mesure exactement un voltmètre**, quand le champ électrique n'est plus celui d'une simple différence de potentiel&nbsp;?

## Ce que dit la loi des mailles, et ce qu'elle suppose

La **tension** entre deux points $A$ et $B$ est le travail qu'il faut fournir, par unité de charge, pour amener une petite charge de $A$ à $B$ le long d'un chemin $\mathcal{C}$&nbsp;:

$$U\_\mathcal{C} = \int\_{A,\\,\mathcal{C}}^{B} \vec E\cdot\mathrm d\vec\ell.$$

Dans un circuit en régime permanent, le champ électrique dérive d'un potentiel, $\vec E = -\overrightarrow{\mathrm{grad}}\\,V$. Le travail ne dépend alors pas du chemin, et la tension est la différence de potentiel $V\_A - V\_B$. Parcourir une maille, c'est revenir au point de départ&nbsp;: la somme des tensions rencontrées est nulle. C'est la **loi des mailles**,

$$\oint \vec E\cdot\mathrm d\vec\ell = 0.$$

Elle repose donc sur une hypothèse, que l'on oublie vite parce qu'elle est presque toujours satisfaite&nbsp;: le champ $\vec E$ doit être **à circulation conservative**. Avec un champ magnétique qui varie, ce n'est plus vrai. La loi de Faraday donne la circulation de $\vec E$ sur une boucle fermée $\Gamma$ qui traverse un flux $\Phi$ variable&nbsp;:

$$\oint\_\Gamma \vec E\cdot\mathrm d\vec\ell = e\_\Gamma = -\frac{\mathrm d\Phi\_\Gamma}{\mathrm dt}.$$

La circulation $e\_\Gamma$ est la **force électromotrice** (f.é.m.) induite dans la boucle. Elle n'est plus nulle dès que le flux à travers $\Gamma$ varie. La « tension entre $A$ et $B$ » n'est alors plus une propriété des deux points, mais du **chemin** choisi pour aller de l'un à l'autre.

## Le montage

<div class="schema"><div class="sch-wrap"><div class="sch-fig" style="--w:420px"><svg viewBox="0 0 420 262" role="img" aria-label="Schéma électrique : un rectangle formé de deux branches avec les résistances R un et R deux, un solénoïde en son centre, et deux voltmètres branchés aux mêmes points A et B"><defs><marker id="mt" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#64748B"/></marker></defs><polyline points="210,60 130,60 130,111" fill="none" stroke="#64748B" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><polyline points="130,149 130,200 210,200" fill="none" stroke="#64748B" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><polyline points="210,60 290,60 290,111" fill="none" stroke="#64748B" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><polyline points="290,149 290,200 210,200" fill="none" stroke="#64748B" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><rect x="122" y="111" width="16" height="38" rx="3" fill="#fff" stroke="#B8680A" stroke-width="2.6"/><rect x="282" y="111" width="16" height="38" rx="3" fill="#fff" stroke="#6B4FA0" stroke-width="2.6"/><polyline points="210,60 210,30 46,30 46,114" fill="none" stroke="#C62828" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><polyline points="210,200 210,232 46,232 46,146" fill="none" stroke="#111827" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><polyline points="210,60 210,30 374,30 374,114" fill="none" stroke="#C62828" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><polyline points="210,200 210,232 374,232 374,146" fill="none" stroke="#111827" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="210" cy="130" r="24" fill="#DDF0EC" stroke="#006C65" stroke-width="2.4"/><path d="M199.5 119.5 L204.5 124.5 M204.5 119.5 L199.5 124.5" stroke="#006C65" stroke-width="1.3" fill="none"/><path d="M199.5 127.5 L204.5 132.5 M204.5 127.5 L199.5 132.5" stroke="#006C65" stroke-width="1.3" fill="none"/><path d="M199.5 135.5 L204.5 140.5 M204.5 135.5 L199.5 140.5" stroke="#006C65" stroke-width="1.3" fill="none"/><path d="M207.5 119.5 L212.5 124.5 M212.5 119.5 L207.5 124.5" stroke="#006C65" stroke-width="1.3" fill="none"/><path d="M207.5 127.5 L212.5 132.5 M212.5 127.5 L207.5 132.5" stroke="#006C65" stroke-width="1.3" fill="none"/><path d="M207.5 135.5 L212.5 140.5 M212.5 135.5 L207.5 140.5" stroke="#006C65" stroke-width="1.3" fill="none"/><path d="M215.5 119.5 L220.5 124.5 M220.5 119.5 L215.5 124.5" stroke="#006C65" stroke-width="1.3" fill="none"/><path d="M215.5 127.5 L220.5 132.5 M220.5 127.5 L215.5 132.5" stroke="#006C65" stroke-width="1.3" fill="none"/><path d="M215.5 135.5 L220.5 140.5 M220.5 135.5 L215.5 140.5" stroke="#006C65" stroke-width="1.3" fill="none"/><circle cx="210" cy="130" r="38" fill="none" stroke="#94A3B8" stroke-width="1.6" stroke-dasharray="3 4"/><polygon points="202,92 213.8,89.1 213.8,94.9" fill="#64748B"/><circle cx="210" cy="60" r="5.5" fill="#C62828" stroke="#fff" stroke-width="1.6"/><circle cx="210" cy="200" r="5.5" fill="#111827" stroke="#fff" stroke-width="1.6"/><circle cx="46" cy="130" r="16" fill="#fff" stroke="#0B4F7C" stroke-width="2.8"/><circle cx="374" cy="130" r="16" fill="#fff" stroke="#970E53" stroke-width="2.8"/></svg><span class="sch-l" style="left:10.95%;top:49.62%;color:#0B4F7C">$V_1$</span><span class="sch-l" style="left:89.05%;top:49.62%;color:#970E53">$V_2$</span><span class="sch-l" style="left:53.10%;top:18.70%;color:#C62828">$A$</span><span class="sch-l" style="left:53.10%;top:80.53%;color:#111827">$B$</span><span class="sch-l" style="left:37.14%;top:49.62%;color:#B8680A">$R_1$</span><span class="sch-l" style="left:62.86%;top:49.62%;color:#6B4FA0">$R_2$</span><span class="sch-l" style="left:62.14%;top:35.88%;color:#475569">$\alpha$</span><span class="sch-l" style="left:50.00%;top:70.23%;color:#006C65;font-size:.85em">solénoïde</span></div></div><p class="schema-cap">Le montage en schéma électrique, vu de face. Le solénoïde (en vert) est perpendiculaire au plan du circuit&nbsp;; son champ magnétique, dirigé vers l'arrière (croix), croît. Deux voltmètres sont branchés aux mêmes points $A$ (borne rouge) et $B$ (borne noire), l'un par la gauche et l'autre par la droite du solénoïde. La circulation de $\vec E$ autour du solénoïde, dans le sens trigonométrique, vaut $\alpha$.</p></div>

Un long solénoïde, perpendiculaire au plan du circuit, est parcouru par un courant qui croît linéairement avec le temps. Idéalisons&nbsp;: le champ magnétique est uniforme dans le solénoïde et nul à l'extérieur, et son flux $\Phi$ croît à vitesse constante. On note

$$\alpha = \frac{\mathrm d\Phi}{\mathrm dt} > 0,$$

le flux étant compté positivement dans le sens du champ, qui pointe vers l'arrière quand on regarde le circuit de face. D'après Faraday et la loi de Lenz, la circulation de $\vec E$ autour du solénoïde, dans le sens trigonométrique pour cet observateur, vaut $+\alpha$.

Autour du solénoïde, un anneau conducteur porte deux résistances $R\_1$ (à gauche) et $R\_2$ (à droite). Ses deux nœuds sont $A$ en haut et $B$ en bas. Deux voltmètres identiques sont branchés entre $A$ et $B$, chacun avec sa borne rouge sur $A$ et sa borne noire sur $B$&nbsp;: l'un a ses fils qui passent à gauche du solénoïde, l'autre à droite. Quelles valeurs $V\_1$ et $V\_2$ affichent-ils&nbsp;?

La réponse spontanée est «&nbsp;la même, puisqu'ils mesurent $V\_A - V\_B$&nbsp;». Elle est fausse, comme on va le voir, et le raisonnement qui la produit fait voir où la loi des mailles s'arrête.

## Un champ électrique là où le champ magnétique est nul

Hors du solénoïde, $\vec B = 0$ et $\partial\vec B/\partial t = 0$, donc le rotationnel de $\vec E$ est nul&nbsp;: $\vec E$ est localement le gradient d'une fonction. On en conclut un peu vite qu'il est conservatif sur toute la région. Or la circulation de $\vec E$ sur un cercle de rayon $r$ centré sur le solénoïde vaut $\alpha$ quel que soit $r$. Le champ est donc **orthoradial** et décroît comme $1/r$&nbsp;:

$$E\_\theta = \frac{\alpha}{2\pi r}.$$

Il existe un champ électrique non nul là où il n'y a aucun champ magnétique, et sa circulation autour du solénoïde est non nulle, bien que son rotationnel soit nul en tout point. Il n'y a pas de contradiction. Le théorème de Stokes demande que la boucle soit le bord d'une surface sur laquelle $\vec E$ est régulier&nbsp;: un chemin qui entoure le solénoïde est le bord d'une surface qui contient l'intérieur du solénoïde, où le rotationnel n'est pas nul. La région extérieure n'est pas **simplement connexe**.

<div class="bloc bloc-theo">
<div class="bloc-titre">Circulation de E hors du solénoïde</div>

Pour tout chemin fermé $\gamma$ situé hors du solénoïde,

$$\oint\_\gamma \vec E\cdot\mathrm d\vec\ell = n\\,\alpha,$$

où $n$ est le nombre entier de tours que fait $\gamma$ autour du solénoïde, compté positivement dans le sens trigonométrique.

</div>

<div class="schema"><div class="sch-wrap" style="align-items:flex-start"><div class="sch-card" style="--w:140px"><p class="sch-h">n = 0</p><div class="sch-fig" style="--w:140px"><svg viewBox="0 0 160 150" role="img" aria-label="Chemin fermé autour d'un solénoïde, n = 0"><circle cx="62" cy="81" r="18" fill="#DDF0EC" stroke="#006C65" stroke-width="2.4"/><path d="M51.5 70.5 L56.5 75.5 M56.5 70.5 L51.5 75.5" stroke="#006C65" stroke-width="1.3" fill="none"/><path d="M51.5 78.5 L56.5 83.5 M56.5 78.5 L51.5 83.5" stroke="#006C65" stroke-width="1.3" fill="none"/><path d="M51.5 86.5 L56.5 91.5 M56.5 86.5 L51.5 91.5" stroke="#006C65" stroke-width="1.3" fill="none"/><path d="M59.5 70.5 L64.5 75.5 M64.5 70.5 L59.5 75.5" stroke="#006C65" stroke-width="1.3" fill="none"/><path d="M59.5 78.5 L64.5 83.5 M64.5 78.5 L59.5 83.5" stroke="#006C65" stroke-width="1.3" fill="none"/><path d="M59.5 86.5 L64.5 91.5 M64.5 86.5 L59.5 91.5" stroke="#006C65" stroke-width="1.3" fill="none"/><path d="M67.5 70.5 L72.5 75.5 M72.5 70.5 L67.5 75.5" stroke="#006C65" stroke-width="1.3" fill="none"/><path d="M67.5 78.5 L72.5 83.5 M72.5 78.5 L67.5 83.5" stroke="#006C65" stroke-width="1.3" fill="none"/><path d="M67.5 86.5 L72.5 91.5 M72.5 86.5 L67.5 91.5" stroke="#006C65" stroke-width="1.3" fill="none"/><polyline points="136,71 135.9,72.7 135.7,74.3 135.4,75.9 134.9,77.3 134.3,78.7 133.6,79.9 132.8,80.9 131.8,81.8 130.7,82.5 129.6,83 128.3,83.4 126.9,83.7 125.5,83.8 124,83.9 122.4,83.9 120.8,83.9 119.1,83.8 117.4,83.8 115.7,83.8 114,83.8 112.3,83.8 110.6,83.8 108.9,83.8 107.2,83.9 105.6,83.9 104,83.9 102.5,83.8 101.1,83.7 99.7,83.4 98.4,83 97.3,82.5 96.2,81.8 95.2,80.9 94.4,79.9 93.7,78.7 93.1,77.3 92.6,75.9 92.3,74.3 92.1,72.7 92,71 92.1,69.3 92.3,67.7 92.6,66.1 93.1,64.7 93.7,63.3 94.4,62.1 95.2,61.1 96.2,60.2 97.3,59.5 98.4,59 99.7,58.6 101.1,58.3 102.5,58.2 104,58.1 105.6,58.1 107.2,58.1 108.9,58.2 110.6,58.2 112.3,58.2 114,58.2 115.7,58.2 117.4,58.2 119.1,58.2 120.8,58.1 122.4,58.1 124,58.1 125.5,58.2 126.9,58.3 128.3,58.6 129.6,59 130.7,59.5 131.8,60.2 132.8,61.1 133.6,62.1 134.3,63.3 134.9,64.7 135.4,66.1 135.7,67.7 135.9,69.3 136,71" fill="none" stroke="#0B4F7C" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><polygon points="105,83.8 118.3,80.5 118.3,87" fill="#0B4F7C"/></svg><span class="sch-l" style="left:50.00%;top:96.00%;color:#475569">$\oint \vec E\cdot\mathrm d\vec\ell = 0$</span></div><p class="sch-n">ne l'entoure pas</p></div><div class="sch-card" style="--w:140px"><p class="sch-h">n = +1</p><div class="sch-fig" style="--w:140px"><svg viewBox="0 0 160 150" role="img" aria-label="Chemin fermé autour d'un solénoïde, n = +1"><circle cx="80" cy="75" r="18" fill="#DDF0EC" stroke="#006C65" stroke-width="2.4"/><path d="M69.5 64.5 L74.5 69.5 M74.5 64.5 L69.5 69.5" stroke="#006C65" stroke-width="1.3" fill="none"/><path d="M69.5 72.5 L74.5 77.5 M74.5 72.5 L69.5 77.5" stroke="#006C65" stroke-width="1.3" fill="none"/><path d="M69.5 80.5 L74.5 85.5 M74.5 80.5 L69.5 85.5" stroke="#006C65" stroke-width="1.3" fill="none"/><path d="M77.5 64.5 L82.5 69.5 M82.5 64.5 L77.5 69.5" stroke="#006C65" stroke-width="1.3" fill="none"/><path d="M77.5 72.5 L82.5 77.5 M82.5 72.5 L77.5 77.5" stroke="#006C65" stroke-width="1.3" fill="none"/><path d="M77.5 80.5 L82.5 85.5 M82.5 80.5 L77.5 85.5" stroke="#006C65" stroke-width="1.3" fill="none"/><path d="M85.5 64.5 L90.5 69.5 M90.5 64.5 L85.5 69.5" stroke="#006C65" stroke-width="1.3" fill="none"/><path d="M85.5 72.5 L90.5 77.5 M90.5 72.5 L85.5 77.5" stroke="#006C65" stroke-width="1.3" fill="none"/><path d="M85.5 80.5 L90.5 85.5 M90.5 80.5 L85.5 85.5" stroke="#006C65" stroke-width="1.3" fill="none"/><polyline points="126,75 125.9,72.1 125.6,69.2 125.2,66.4 124.6,63.6 123.7,60.8 122.8,58.1 121.6,55.4 120.3,52.8 118.8,50.4 117.2,48 115.4,45.7 113.5,43.5 111.5,41.5 109.3,39.6 107,37.8 104.6,36.2 102.2,34.7 99.6,33.4 96.9,32.2 94.2,31.3 91.4,30.4 88.6,29.8 85.8,29.4 82.9,29.1 80,29 77.1,29.1 74.2,29.4 71.4,29.8 68.6,30.4 65.8,31.3 63.1,32.2 60.4,33.4 57.8,34.7 55.4,36.2 53,37.8 50.7,39.6 48.5,41.5 46.5,43.5 44.6,45.7 42.8,48 41.2,50.4 39.7,52.8 38.4,55.4 37.2,58.1 36.3,60.8 35.4,63.6 34.8,66.4 34.4,69.2 34.1,72.1 34,75 34.1,77.9 34.4,80.8 34.8,83.6 35.4,86.4 36.3,89.2 37.2,91.9 38.4,94.6 39.7,97.2 41.2,99.6 42.8,102 44.6,104.3 46.5,106.5 48.5,108.5 50.7,110.4 53,112.2 55.4,113.8 57.8,115.3 60.4,116.6 63.1,117.8 65.8,118.7 68.6,119.6 71.4,120.2 74.2,120.6 77.1,120.9 80,121 82.9,120.9 85.8,120.6 88.6,120.2 91.4,119.6 94.2,118.7 96.9,117.8 99.6,116.6 102.2,115.3 104.6,113.8 107,112.2 109.3,110.4 111.5,108.5 113.5,106.5 115.4,104.3 117.2,102 118.8,99.6 120.3,97.2 121.6,94.6 122.8,91.9 123.7,89.2 124.6,86.4 125.2,83.6 125.6,80.8 125.9,77.9 126,75" fill="none" stroke="#006C65" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><polygon points="71,29 84.3,25.8 84.3,32.2" fill="#006C65"/></svg><span class="sch-l" style="left:50.00%;top:96.00%;color:#475569">$\oint \vec E\cdot\mathrm d\vec\ell = +\alpha$</span></div><p class="sch-n">un tour, sens trigonométrique</p></div><div class="sch-card" style="--w:140px"><p class="sch-h">n = −2</p><div class="sch-fig" style="--w:140px"><svg viewBox="0 0 160 150" role="img" aria-label="Chemin fermé autour d'un solénoïde, n = −2"><circle cx="80" cy="75" r="18" fill="#DDF0EC" stroke="#006C65" stroke-width="2.4"/><path d="M69.5 64.5 L74.5 69.5 M74.5 64.5 L69.5 69.5" stroke="#006C65" stroke-width="1.3" fill="none"/><path d="M69.5 72.5 L74.5 77.5 M74.5 72.5 L69.5 77.5" stroke="#006C65" stroke-width="1.3" fill="none"/><path d="M69.5 80.5 L74.5 85.5 M74.5 80.5 L69.5 85.5" stroke="#006C65" stroke-width="1.3" fill="none"/><path d="M77.5 64.5 L82.5 69.5 M82.5 64.5 L77.5 69.5" stroke="#006C65" stroke-width="1.3" fill="none"/><path d="M77.5 72.5 L82.5 77.5 M82.5 72.5 L77.5 77.5" stroke="#006C65" stroke-width="1.3" fill="none"/><path d="M77.5 80.5 L82.5 85.5 M82.5 80.5 L77.5 85.5" stroke="#006C65" stroke-width="1.3" fill="none"/><path d="M85.5 64.5 L90.5 69.5 M90.5 64.5 L85.5 69.5" stroke="#006C65" stroke-width="1.3" fill="none"/><path d="M85.5 72.5 L90.5 77.5 M90.5 72.5 L85.5 77.5" stroke="#006C65" stroke-width="1.3" fill="none"/><path d="M85.5 80.5 L90.5 85.5 M90.5 80.5 L85.5 85.5" stroke="#006C65" stroke-width="1.3" fill="none"/><polyline points="120,75 120,77.5 119.8,80 119.4,82.5 118.9,85 118.2,87.4 117.4,89.8 116.4,92.2 115.3,94.4 114.1,96.6 112.7,98.7 111.2,100.8 109.5,102.7 107.7,104.5 105.9,106.3 103.9,107.8 101.8,109.3 99.6,110.6 97.3,111.8 95,112.9 92.6,113.8 90.2,114.6 87.7,115.2 85.1,115.6 82.6,115.9 80,116 77.4,116 74.9,115.8 72.3,115.4 69.8,114.9 67.3,114.2 64.8,113.3 62.4,112.4 60.1,111.2 57.8,109.9 55.7,108.5 53.6,106.9 51.6,105.2 49.7,103.4 48,101.5 46.3,99.5 44.8,97.3 43.5,95.1 42.3,92.8 41.2,90.4 40.2,87.9 39.5,85.4 38.9,82.8 38.4,80.3 38.1,77.6 38,75 38,72.4 38.3,69.7 38.6,67.1 39.2,64.5 39.9,62 40.7,59.5 41.7,57 42.9,54.6 44.2,52.3 45.7,50.1 47.3,47.9 49,45.9 50.9,44 52.9,42.2 55,40.5 57.2,39 59.4,37.6 61.8,36.3 64.3,35.2 66.8,34.3 69.3,33.5 72,32.9 74.6,32.4 77.3,32.1 80,32 82.7,32 85.4,32.3 88.1,32.6 90.7,33.2 93.3,33.9 95.9,34.8 98.4,35.8 100.9,37 103.2,38.4 105.5,39.9 107.7,41.5 109.8,43.3 111.7,45.2 113.6,47.2 115.3,49.4 116.8,51.6 118.3,54 119.6,56.4 120.7,58.9 121.7,61.5 122.5,64.1 123.1,66.8 123.6,69.5 123.9,72.2 124,75 124,77.8 123.7,80.5 123.3,83.3 122.8,86 122,88.7 121.1,91.3 120.1,93.9 118.8,96.4 117.5,98.8 115.9,101.1 114.2,103.3 112.4,105.4 110.5,107.5 108.4,109.3 106.2,111.1 103.9,112.7 101.5,114.2 99,115.5 96.5,116.6 93.8,117.6 91.2,118.4 88.4,119.1 85.6,119.6 82.8,119.9 80,120 77.2,120 74.3,119.7 71.5,119.3 68.8,118.7 66,118 63.3,117.1 60.7,116 58.2,114.7 55.7,113.3 53.3,111.7 51,110 48.9,108.2 46.8,106.2 44.9,104 43.1,101.8 41.5,99.5 40,97 38.6,94.5 37.5,91.8 36.4,89.2 35.6,86.4 34.9,83.6 34.4,80.8 34.1,77.9 34,75 34.1,72.1 34.3,69.2 34.7,66.4 35.3,63.5 36.1,60.7 37,58 38.1,55.3 39.4,52.7 40.9,50.2 42.5,47.7 44.2,45.4 46.1,43.2 48.2,41.1 50.3,39.1 52.6,37.3 55,35.6 57.5,34.1 60.1,32.7 62.8,31.5 65.5,30.5 68.4,29.6 71.2,29 74.1,28.4 77.1,28.1 80,28 83,28.1 85.9,28.3 88.8,28.7 91.7,29.3 94.6,30.1 97.4,31.1 100.1,32.2 102.8,33.5 105.4,35 107.9,36.7 110.2,38.4 112.5,40.4 114.6,42.5 116.6,44.7 118.5,47 120.2,49.5 121.8,52 123.2,54.7 124.4,57.4 125.5,60.2 126.3,63.1 127,66 127.5,69 127.9,72 128,75" fill="none" stroke="#970E53" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><polygon points="71,116 84.3,112.8 84.3,119.2" fill="#970E53"/><polygon points="71,120 84.3,116.8 84.3,123.2" fill="#970E53"/></svg><span class="sch-l" style="left:50.00%;top:96.00%;color:#475569">$\oint \vec E\cdot\mathrm d\vec\ell = −2\alpha$</span></div><p class="sch-n">deux tours, sens horaire</p></div></div><p class="schema-cap">Trois chemins fermés autour du solénoïde et leur circulation de $\vec E$ ($\alpha$ est la circulation sur un tour trigonométrique).</p></div>

Une conséquence immédiate&nbsp;: l'intégrale de $\vec E$ entre deux points $A$ et $B$ ne dépend pas du chemin tant qu'on reste dans la même classe, et elle change d'un multiple entier de $\alpha$ quand on change de classe. Si l'on veut parler de «&nbsp;potentiel&nbsp;», il faut accepter qu'il soit **multivalué**&nbsp;: c'est le cas d'une rampe de parking en hélice, où l'altitude n'est pas une fonction du point du plan, mais du point et du nombre de tours déjà faits.

<div class="schema"><div class="sch-wrap"><div class="sch-fig" style="--w:420px"><svg viewBox="0 0 420 210" role="img" aria-label="Le potentiel augmente de alpha à chaque tour autour du solénoïde"><defs><marker id="rp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#64748B"/></marker></defs><line x1="52" y1="180" x2="398" y2="180" stroke="#94A3B8" stroke-width="1.4"/><line x1="52" y1="180" x2="52" y2="16" stroke="#94A3B8" stroke-width="1.4"/><polyline points="52,180 55.3,178.6 58.6,177.2 61.9,175.8 65.2,174.4 68.5,173 71.8,171.6 75.1,170.2 78.4,168.8 81.7,167.4 85,166 88.3,164.7 91.6,163.3 94.9,161.9 98.2,160.5 101.5,159.1 104.8,157.7 108.1,156.3 111.4,154.9 114.7,153.5 118,152.1 121.3,150.7 124.6,149.3 127.9,147.9 131.2,146.5 134.5,145.1 137.8,143.7 141.1,142.3 144.4,140.9 147.7,139.5 151,138.1 154.3,136.7 157.6,135.3 160.9,134 164.2,132.6 167.5,131.2 170.8,129.8 174.1,128.4 177.4,127 180.7,125.6 184,124.2 187.3,122.8 190.6,121.4 193.9,120 197.2,118.6 200.5,117.2 203.8,115.8 207.1,114.4 210.4,113 213.7,111.6 217,110.2 220.3,108.8 223.6,107.4 226.9,106 230.2,104.7 233.5,103.3 236.8,101.9 240.1,100.5 243.4,99.1 246.7,97.7 250,96.3 253.3,94.9 256.6,93.5 259.9,92.1 263.2,90.7 266.5,89.3 269.8,87.9 273.1,86.5 276.4,85.1 279.7,83.7 283,82.3 286.3,80.9 289.6,79.5 292.9,78.1 296.2,76.7 299.5,75.3 302.8,74 306.1,72.6 309.4,71.2 312.7,69.8 316,68.4 319.3,67 322.6,65.6 325.9,64.2 329.2,62.8 332.5,61.4 335.8,60 339.1,58.6 342.4,57.2 345.7,55.8 349,54.4 352.3,53 355.6,51.6 358.9,50.2 362.2,48.8 365.5,47.4 368.8,46 372.1,44.7 375.4,43.3 378.7,41.9 382,40.5" fill="none" stroke="#0B4F7C" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"/><line x1="93.2" y1="180" x2="93.2" y2="162.6" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="52" y1="162.6" x2="93.2" y2="162.6" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="4 3"/><circle cx="93.2" cy="162.6" r="5.5" fill="#970E53" stroke="#fff" stroke-width="1.6"/><line x1="258.2" y1="180" x2="258.2" y2="92.8" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="52" y1="92.8" x2="258.2" y2="92.8" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="4 3"/><circle cx="258.2" cy="92.8" r="5.5" fill="#970E53" stroke="#fff" stroke-width="1.6"/></svg><span class="sch-l" style="left:94.29%;top:92.38%;color:#64748B">$\theta$</span><span class="sch-l" style="left:11.43%;top:2.86%;color:#64748B">$\varphi$</span><span class="sch-l e" style="left:10.48%;top:77.41%;color:#970E53">$\varphi_0$</span><span class="sch-l e" style="left:10.48%;top:44.19%;color:#970E53">$\varphi_0 + \alpha$</span><span class="sch-l" style="left:22.20%;top:92.38%;color:#475569">$\theta_0$</span><span class="sch-l" style="left:61.49%;top:92.38%;color:#475569">$\theta_0 + 2\pi$</span><span class="sch-l s" style="left:64.35%;top:56.57%;color:#970E53;font-size:.85em">même point du plan</span></div></div><p class="schema-cap">Le potentiel défini par la circulation de $\vec E$ monte de $\alpha$ à chaque tour autour du solénoïde&nbsp;: un même point du plan a une infinité de valeurs, $\varphi_0 + n\alpha$.</p></div>

## Ce que mesure un voltmètre

Un voltmètre est un appareil de très grande résistance $R\_v$&nbsp;: le courant qui le traverse, $I\_v = V/R\_v$, est négligeable devant celui du circuit. Ce courant est proportionnel à la circulation de $\vec E$ le long du chemin qu'il suit, **à travers l'appareil**, de la borne rouge à la borne noire. La lecture est donc

$$V = \int\_{\text{rouge}}^{\text{noire}} \vec E\cdot\mathrm d\vec\ell,$$

le long du chemin qui passe par le voltmètre lui-même. Ce n'est pas la différence de potentiel entre deux points, puisque cette notion n'a pas de sens ici. Ce n'est pas non plus l'intégrale le long d'un autre chemin, par exemple à travers une résistance du circuit, sauf si l'on sait que les deux chemins sont de la même classe.

Les fils du voltmètre appartiennent au chemin. Les placer à gauche ou à droite du solénoïde, c'est changer de classe, donc la lecture de $\alpha$.

## Le calcul

Appelons $\mathcal{C}\_1$ le chemin qui passe par le voltmètre de gauche, $\mathcal{C}\_1'$ le chemin qui va de $A$ à $B$ à travers $R\_1$, et $\mathcal{C}\_2$, $\mathcal{C}\_2'$ leurs analogues à droite. Les chemins $\mathcal{C}\_1$ et $\mathcal{C}\_1'$ forment ensemble une boucle qui n'entoure pas le solénoïde, donc

$$V\_1 = \int\_{\mathcal{C}\_1} \vec E\cdot\mathrm d\vec\ell = \int\_{\mathcal{C}\_1'} \vec E\cdot\mathrm d\vec\ell = R\_1\\,I,$$

où $I$ est le courant induit dans l'anneau, compté dans le sens trigonométrique. Il traverse $R\_1$ de $A$ vers $B$, et $R\_2$ de $B$ vers $A$, d'où de même $V\_2 = -R\_2\\,I$. Enfin, $\mathcal{C}\_1$ puis $\mathcal{C}\_2$ parcouru à l'envers forment une boucle qui fait un tour trigonométrique autour du solénoïde&nbsp;: $V\_1 - V\_2 = \alpha$. Les deux relations donnent le courant, $I = \alpha/(R\_1 + R\_2)$, puis les lectures.

<div class="bloc bloc-prop">
<div class="bloc-titre">Lectures des deux voltmètres (Romer)</div>

$$V\_1 = \frac{R\_1}{R\_1 + R\_2}\\,\alpha,\qquad V\_2 = -\frac{R\_2}{R\_1 + R\_2}\\,\alpha,\qquad V\_1 - V\_2 = \alpha.$$

</div>

Les deux voltmètres lisent donc des valeurs de signes **opposés**, bien que leurs bornes rouges soient toutes deux sur $A$ et leurs bornes noires sur $B$. Si $R\_1 = R\_2$, ils affichent $\pm\alpha/2$. Si $R\_2 = 0$ (un simple fil à droite), $V\_2 = 0$ et $V\_1 = \alpha$&nbsp;: toute la f.é.m. apparaît aux bornes de $R\_1$.

Romer a vérifié ces prédictions avec un solénoïde de 104 cm de long, parcouru par un courant triangulaire de 300 Hz, et deux résistances de $1\ \mathrm{k\Omega}$ et $2\ \mathrm{k\Omega}$ lues à l'oscilloscope. Les signaux étaient des créneaux. Les valeurs crête à crête prévues étaient de 4,4 et 8,8 mV, les valeurs mesurées de 4,3 et 8,4 mV, de signes opposés, dans un rapport proche de $R\_2/R\_1 = 2$.

## Déplacer les voltmètres

La figure reprend le montage. Déplacez les voltmètres (à la souris ou au doigt) et regardez leurs lectures, indiquées en unités de $\alpha$. Chaque voltmètre forme avec la branche $R\_1$ une maille, colorée à sa couleur&nbsp;; sous la figure, chaque lecture est décomposée de deux façons, par la branche $R\_1$ et par la branche $R\_2$. La courbe du bas montre la lecture du dernier voltmètre déplacé en fonction de son abscisse. Le curseur «&nbsp;rayon de la zone où $B$ varie&nbsp;» élargit le solénoïde, et avec lui la région où la lecture change en continu.

<div class="dyn-fig">
<div class="fig-titre">Deux voltmètres, mêmes bornes, lectures différentes</div>
<div class="vm-fig"></div>
<p class="dyn-cap">Le solénoïde (en vert) est la seule région où le champ magnétique varie&nbsp;; il est perpendiculaire au plan du circuit, dirigé vers l'arrière. Les flèches grises sont le champ électrique induit, qui tourne autour du solénoïde. Les points orange sont le courant dans le circuit, ici dessiné en cercle. Les fils des voltmètres sont lâches. Le curseur du bas élargit la zone où le champ varie. Les trois boutons proposent des dispositions de départ.</p>
</div>

Trois choses se voient en déplaçant les fils.

<ul>
<li><b>Deux voltmètres du même côté lisent la même valeur.</b> Avec «&nbsp;les deux à gauche&nbsp;», les lectures sont égales à $V_1$&nbsp;; avec «&nbsp;les deux à droite&nbsp;», à $V_2$. Seul compte le côté du solénoïde par lequel passent les fils, pas leur forme exacte ni la position de l'appareil.</li>
<li><b>La lecture est constante tant que les fils ne traversent pas le solénoïde.</b> Hors de la zone où $B$ varie, le champ $\vec E$ a un rotationnel nul&nbsp;: déformer un fil sans lui faire franchir cette zone ne change pas $\int \vec E\cdot\mathrm d\vec\ell$, donc ne change pas la lecture. C'est pourquoi le nombre affiché au-dessus d'un voltmètre reste le même quand on le déplace&nbsp;: il ne dépend que du côté par lequel passent les fils. Il ne varie que lorsqu'un fil balaie la zone où le champ magnétique varie&nbsp;; il passe alors continûment de $V_1$ à $V_2$, car le fil enlace une fraction du flux variable. C'est visible sur la courbe du bas&nbsp;: un plateau à gauche, un plateau à droite, et une transition sur la largeur de la zone. En l'élargissant avec le curseur, on voit la transition occuper une plus grande part de la courbe.</li>
<li><b>Chaque tour de fil autour du solénoïde ajoute $\alpha$.</b> Avec le bouton «&nbsp;tour du fil rouge&nbsp;», on enroule le fil dans un sens ou dans l'autre&nbsp;: la lecture change de $\pm\alpha$ à chaque tour.</li>
</ul>

### La valeur dépend-elle de la topologie&nbsp;?

Oui. La lecture d'un voltmètre est la circulation de $\vec E$ le long de son chemin. Elle se décompose en deux termes. Appelons $\Gamma$ la maille formée par le chemin du voltmètre, de $A$ à $B$, puis par le retour de $B$ à $A$ à travers $R\_1$&nbsp;:

$$V = R\_1\\,I + e\_\Gamma, \qquad e\_\Gamma = -\frac{\mathrm d\Phi\_\Gamma}{\mathrm dt}.$$

Le premier terme est la chute de tension ohmique dans la résistance. Le second est la f.é.m. induite dans la maille que le voltmètre forme avec le circuit, celle qu'on a oubliée en écrivant $V = V\_A - V\_B$. Il dépend de la maille de deux façons.

<ul>
<li>Si les fils restent hors du solénoïde, $e_\Gamma$ vaut $n\alpha$, où $n$ est un <b>entier</b>&nbsp;: le nombre de tours de la maille autour du solénoïde. Seule la <b>topologie</b> compte (ce que la maille entoure), pas la géométrie. Ici, $n = 0$ si les fils passent à gauche, et $n = -1$ s'ils passent à droite.</li>
<li>Si les fils traversent la zone où le champ varie, $e_\Gamma$ est $\alpha$ multiplié par la fraction du flux variable que la maille entoure, un nombre quelconque, et la <b>géométrie</b> compte.</li>
</ul>

Une lecture écrite avec la branche $R\_2$ est équivalente, $V = -R\_2\\,I + e\_{\Gamma'}$, avec $e\_{\Gamma'} = e\_\Gamma + \alpha$. C'est la deuxième ligne de chaque carte sous la figure.

## Qui a raison&nbsp;?

Imaginons deux interlocuteurs devant ce montage&nbsp;: une physicienne, attachée aux équations de Maxwell, et un électronicien, habitué à raisonner sur des circuits. Ils s'accordent sur les équations et sur ce que lisent les voltmètres&nbsp;: ce sont les valeurs de la figure. Ce qui les oppose, c'est le sens donné à «&nbsp;loi des mailles&nbsp;».

<ul>
<li><b>La physicienne.</b> «&nbsp;La loi des mailles dit que la circulation de $\vec E$ sur une boucle fermée est nulle. Ici, les deux voltmètres sont branchés entre les mêmes points $A$ et $B$ et affichent pourtant $V_1 \neq V_2$. La tension entre $A$ et $B$ dépend du chemin&nbsp;: la loi des mailles est donc fausse quand le flux varie, et seule la loi de Faraday reste valable.&nbsp;»</li>
<li><b>L'électronicien.</b> «&nbsp;Un voltmètre n'est pas un instrument qui lit un potentiel&nbsp;: c'est un circuit, dont les fils forment avec le reste une boucle qui capte elle-même du flux. La lecture dépend de la façon dont on tire les fils&nbsp;: deux voltmètres dont les fils passent du même côté du solénoïde donnent la même valeur. Quant à la loi des mailles, elle reste correcte si l'on met la f.é.m. induite dans chaque maille au rang de source, à côté des piles.&nbsp;»</li>
</ul>

<div class="tableau-large">

| énoncé de la loi des mailles | valable avec un flux variable&nbsp;? | ce qu'il dit du montage |
|:--|:--|:--|
| La circulation de $\vec E$ sur toute boucle est nulle&nbsp;; la tension entre deux points ne dépend pas du chemin. | Non. | C'est l'énoncé que la physicienne déclare invalide. Il donne bien $V\_1 \neq V\_2$. |
| La somme des tensions aux bornes des éléments d'une maille est égale à la f.é.m. induite dans cette maille. | Oui&nbsp;: c'est la loi de Faraday. | Les deux voltmètres sont dans deux mailles différentes, de f.é.m. différentes. |
| La tension entre deux points est une différence de potentiel. | Non, sauf dans une région où le potentiel est défini. | $V\_A - V\_B$ n'existe pas&nbsp;: le potentiel est multivalué. |

</div>

Les deux interlocuteurs ont raison, et sur des énoncés différents. La physicienne parle d'une propriété du champ $\vec E$, qui cesse d'être un gradient dès que le flux varie. L'électronicien parle d'une règle de calcul pour des circuits, où l'on a convenu de placer à part les f.é.m. induites, et elle s'applique à la condition de dire quelle maille on écrit. Le désaccord est surtout de vocabulaire, et il révèle ce que la loi des mailles suppose sans le dire&nbsp;: que les tensions soient des différences de potentiel, c'est-à-dire que les boucles n'entourent pas de flux variable. La réponse à la question «&nbsp;la loi des mailles est-elle vraie&nbsp;?&nbsp;» est donc&nbsp;: cela dépend de ce que la maille entoure.

## Pour aller plus loin

### Un argument de symétrie

McGuyer (2012) retrouve le signe et la parité des lectures sans calcul d'intégrale, dans le cas où les deux résistances sont égales ($R\_1 = R\_2$). Le dispositif {solénoïde, anneau de deux résistances égales} est invariant par rotation autour de l'axe du solénoïde. Deux transformations laissent donc la physique inchangée.

<ul>
<li><b>Rotation de 180° autour de l'axe du solénoïde.</b> Elle échange les deux voltmètres, et comme elle échange aussi $A$ et $B$, elle inverse leurs polarités&nbsp;: l'ancien $V_1$ se retrouve à droite, borne rouge en $B$. Le dispositif étant le même qu'avant, un voltmètre placé à droite avec la borne rouge en $B$ lit $V_1$. Branché comme $V_2$, c'est-à-dire borne rouge en $A$, il lit l'opposé&nbsp;: $V_2 = -V_1$.</li>
<li><b>Réflexion par rapport à la droite $AB$.</b> Elle échange les deux voltmètres sans toucher à leurs polarités, mais elle inverse le sens du courant dans le solénoïde, donc le signe de $\alpha$. Les lectures étant proportionnelles à $\alpha$, $V_1(-\alpha) = V_2(\alpha)$, soit $-V_1(\alpha) = V_2(\alpha)$&nbsp;: même conclusion.</li>
</ul>

La symétrie donne $V\_1 = -V\_2$&nbsp;; la circulation de $\vec E$, $V\_1 - V\_2 = \alpha$, fournit le reste&nbsp;: $V\_1 = \alpha/2$ et $V\_2 = -\alpha/2$, ce que donnent les formules de la section «&nbsp;Le calcul&nbsp;» pour $R\_1 = R\_2$. Lorsque $R\_1 \neq R\_2$, la symétrie est brisée et il faut le calcul complet.

Le même raisonnement explique le contraste avec un circuit où une pile remplace le solénoïde (pile branchée entre $A$ et $B$, sans flux variable). La réflexion par rapport à $AB$ échange alors les voltmètres sans inverser aucun courant&nbsp;: les deux lectures sont égales. C'est la situation où la loi des mailles, au sens usuel, s'applique.

### L'inductance

La tension aux bornes d'une bobine, $V = L\,\mathrm dI/\mathrm dt$ au signe près, est un cas particulier du même problème. Le cœur d'une bobine est une région où $\partial \vec B/\partial t \neq 0$, donc où $\mathrm{rot}\,\vec E \neq 0$&nbsp;: on ne peut pas y définir un potentiel scalaire à une seule valeur. Romer le signale dans la dernière section de son article, en s'interrogeant sur ce que signifie alors « tension ».

Le calcul est analogue à celui du montage de Romer. Dans une bobine idéale, le fil n'a pas de résistance, donc le champ électrique total y est nul&nbsp;: la partie électrostatique compense la partie induite tout le long de l'enroulement. Fermons la boucle par un chemin extérieur, qui est celui du voltmètre. La circulation de $\vec E$ sur cette boucle est $-\mathrm d\Phi/\mathrm dt = -L\,\mathrm dI/\mathrm dt$, et la contribution de l'enroulement est nulle. La lecture vaut donc $\pm L\,\mathrm dI/\mathrm dt$ selon l'orientation, et, comme dans le montage de Romer, elle ne dépend pas du chemin extérieur tant que celui-ci ne traverse pas le cœur de la bobine. Un fil qui s'enroule autour de la bobine avant de rejoindre le voltmètre ajoute à la lecture $\mathrm d\Phi/\mathrm dt$ par tour, comme les boutons « tours du fil rouge » de la figure.

### L'énergie

L'énergie permet de recouper le signe du courant et la valeur $V\_1 - V\_2 = \alpha$. Dans le montage, la puissance dissipée par effet Joule est $I^2(R\_1 + R\_2)$. Avec $I = \alpha/(R\_1 + R\_2)$, elle vaut $\alpha I = (V\_1 - V\_2)\,I$&nbsp;: c'est la puissance de la f.é.m. induite $e = \alpha$ dans la boucle. Les voltmètres, supposés idéaux, ne tirent aucun courant et ne dissipent rien, de sorte que leurs lectures différentes ne coûtent aucune énergie.

Cette puissance vient du circuit qui alimente le solénoïde. D'après la loi de Lenz, le courant induit circule dans le sens trigonométrique, de façon à créer un champ opposé à la croissance de $\vec B$&nbsp;; le générateur doit fournir un travail supplémentaire contre ce champ. Si le courant circulait dans l'autre sens, la boucle renforcerait la croissance du champ qui l'a créé, et l'énergie ne serait pas conservée. Wood et coll. (2004) développent le lien entre loi de Faraday, loi de Lenz et conservation de l'énergie.

Sur la lecture d'un voltmètre en présence d'induction, voir aussi Nicholson (2005), et Peters (1984) sur le rôle des f.é.m. induites dans des circuits simples.

> Romer, R. H. «&nbsp;What do “voltmeters” measure?: Faraday's law in a multiply connected region&nbsp;», *American Journal of Physics* 50 (12), 1089-1093 (1982). [🌐](https://doi.org/10.1119/1.12923)<br>
 Nicholson, H. W. «&nbsp;What does the voltmeter read?&nbsp;», *American Journal of Physics* 73 (12), 1194-1196 (2005). [🌐](https://doi.org/10.1119/1.1997171)<br>
 McGuyer, B. H. «&nbsp;Symmetry and voltmeters&nbsp;», *American Journal of Physics* 80 (2), 101 (2012). [🌐](https://doi.org/10.1119/1.3660766)<br>
 Peters, P. C. «&nbsp;The role of induced emf's in simple circuits&nbsp;», *American Journal of Physics* 52 (3), 208-211 (1984). [🌐](https://doi.org/10.1119/1.13692)<br>
 Wood, L. T., Rottmann, R. M. et Barrera, R. «&nbsp;Faraday's law, Lenz's law, and conservation of energy&nbsp;», *American Journal of Physics* 72 (3), 376-380 (2004). [🌐](https://doi.org/10.1119/1.1646131)<br>
 Feynman, R. P., Leighton, R. B. et Sands, M. *The Feynman Lectures on Physics*, vol. II, chap. 22. [🌐](https://www.feynmanlectures.caltech.edu/II_22.html)

<script src="/js/dynsys.js"></script>
<script src="/js/voltmetre.js"></script>
