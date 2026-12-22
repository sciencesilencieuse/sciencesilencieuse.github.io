+++
title = "Tuyères"
date = 2026-12-13T12:00:00+01:00
weight = 2
csscommun = ["maths.css", "dyn.css"]
+++

<style>
.tableau-large
{
    overflow-x: auto;
}
.tableau-large table
{
    width: auto;
    min-width: 16rem;
    margin: 0 auto;
}
.tableau-large td, .tableau-large th
{
    padding: 0.25em 0.6em;
}
mjx-container[display="true"]
{
    max-width: 100%;
    overflow-x: auto;
    overflow-y: hidden;
}
.dyn-btns button[aria-pressed="true"]
{
    background: #E0ECF7;
    border-color: #0B4F7C;
}
@media (max-width: 480px)
{
    #body-inner .anchor { display: none; }
    .tableau-large table { font-size: 0.88em; }
    .tableau-large td, .tableau-large th { padding: 0.25em 0.3em; }
    .bloc, .encadre { padding-left: 0.8em; padding-right: 0.8em; }
}
</style>

# Les tuyères, ou comment faire franchir le mur du son à un gaz

Pour faire jaillir l'eau d'un tuyau d'arrosage plus vite, on pince son extrémité. Un moteur de fusée fait l'inverse&nbsp;: ses gaz brûlés traversent d'abord un rétrécissement, le **col**, puis une longue cloche qui **s'évase**, et c'est dans cette partie évasée qu'ils atteignent plusieurs fois la vitesse du son. Le rétrécissement accélère le gaz, l'évasement aussi.

Les deux comportements découlent des mêmes lois, et la frontière entre eux est la vitesse du son. Ces comportements se déduisent de trois principes&nbsp;: la masse se conserve, la loi de Newton s'applique à chaque tranche de gaz, et un gaz que l'on comprime vite n'a pas le temps d'échanger de la chaleur. On en tire le rôle du col, le blocage du débit, le rapport critique 0,528 de l'air, les ondes de choc et la forme des tuyères de fusée.

Derrière ces lois, il n'y a que des molécules qui volent en ligne droite et se heurtent. À chaque étape, on regardera ce que font ces petites billes.


## À quoi sert une tuyère

Une fusée avance en éjectant de la matière vers l'arrière. Si elle éjecte un débit massique $q\_m$ (en kilogrammes par seconde) à la vitesse $v\_s$, elle communique chaque seconde au gaz une quantité de mouvement $q\_m v\_s$&nbsp;; d'après le principe des actions réciproques, le gaz la pousse en retour avec une force

<p>$$F = q_m\,v_s.$$</p>

Pour un débit donné, la poussée est d'autant plus grande que le gaz sort vite. Dans la chambre de combustion, le gaz est très chaud (environ 3&nbsp;500&nbsp;K) mais presque immobile&nbsp;: ses molécules s'agitent à plusieurs kilomètres par seconde, dans toutes les directions, si bien que sa quantité de mouvement totale est nulle. Le rôle de la tuyère est de **convertir cette agitation désordonnée en un mouvement d'ensemble**, dirigé vers l'arrière. On verra qu'un gaz qui accélère se refroidit, et que c'est précisément son énergie thermique qui devient énergie cinétique.

<div class="schema"><div class="sch-wrap"><div class="sch-fig" style="--w:320px"><svg viewBox="0 0 320 155" role="img" aria-label="Coupe d'une tuyère de fusée : la chambre, le convergent qui se rétrécit, le col, puis le divergent qui s'évase."><defs><marker id="tu-c1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M1 1L9 5L1 9z" fill="#0B4F7C"/></marker><linearGradient id="tu-c2" x1="0" x2="1" y1="0" y2="0"><stop offset="0.2" stop-color="#F4AA84"/><stop offset="1" stop-color="#C4DEF2"/></linearGradient></defs><path d="M10 25L75 25C102 25 108 56 130 56C160 56 215 24 300 18L300 122C215 116 160 84 130 84C108 84 102 115 75 115L10 115Z" fill="url(#tu-c2)"/><path d="M10 25L75 25C102 25 108 56 130 56C160 56 215 24 300 18" fill="none" stroke="#334155" stroke-width="2.4"/><path d="M10 115L75 115C102 115 108 84 130 84C160 84 215 116 300 122" fill="none" stroke="#334155" stroke-width="2.4"/><line x1="10" y1="25" x2="10" y2="115" stroke="#334155" stroke-width="2.4"/><line x1="130" y1="50" x2="130" y2="90" stroke="#970E53" stroke-width="1.4" stroke-dasharray="4 3"/><line x1="38" y1="70" x2="52" y2="70" stroke="#0B4F7C" stroke-width="2.2" marker-end="url(#tu-c1)"/><line x1="114" y1="70" x2="146" y2="70" stroke="#0B4F7C" stroke-width="2.2" marker-end="url(#tu-c1)"/><line x1="222" y1="70" x2="290" y2="70" stroke="#0B4F7C" stroke-width="2.2" marker-end="url(#tu-c1)"/></svg><span class="sch-l" style="left:40.6%;top:22%;color:#970E53">col</span><span class="sch-l" style="left:12.5%;top:88%;color:#334155;font-size:0.9em">chambre</span><span class="sch-l" style="left:38%;top:88%;color:#334155;font-size:0.9em">convergent</span><span class="sch-l" style="left:72%;top:88%;color:#334155;font-size:0.9em">divergent</span></div></div><p class="schema-cap">Une tuyère de fusée en coupe. Le gaz accélère dans le <b>convergent</b>, passe le <b>col</b>, puis accélère encore dans le <b>divergent</b>. La teinte va du plus chaud (orangé) au plus froid (bleu), et la longueur des flèches augmente avec la vitesse.</p></div>

Ce sont les chocs des molécules qui poussent la fusée. Dans une chambre fermée, ceux que reçoit la paroi avant sont compensés par ceux que reçoit la paroi arrière. Si l'on perce la paroi arrière, une partie des chocs reçus à l'avant n'a plus de contrepartie. Les parois évasées du divergent en reçoivent d'autres, eux aussi dirigés en partie vers l'avant.

Une tuyère sert aussi dans les turbines à vapeur (et c'est d'ailleurs pour ces turbines que la tuyère a été inventée), dans les souffleries supersoniques, dans les réacteurs d'avions de chasse, ou dans les débitmètres à col sonique.


## Le modèle

### Un gaz, des billes qui se cognent

Dans l'air qui nous entoure, une molécule vole à environ 500&nbsp;m/s, en heurte une autre au bout de 70&nbsp;nanomètres en moyenne et repart dans une autre direction, plusieurs milliards de fois par seconde. Les grandeurs qui décrivent le gaz résument ces mouvements.

<div class="schema"><div class="sch-wrap"><div class="sch-card"><div class="sch-fig" style="--w:170px"><svg viewBox="0 0 170 140" role="img" aria-label="Dix vitesses de molécules, dans toutes les directions, qui se compensent."><defs><marker id="tu-e1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M1 1L9 5L1 9z" fill="#0B4F7C"/></marker><marker id="tu-f1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M1 1L9 5L1 9z" fill="#970E53"/></marker></defs><line x1="75" y1="70" x2="125.4" y2="57.1" stroke="#0B4F7C" stroke-width="1.4" marker-end="url(#tu-e1)"/><line x1="75" y1="70" x2="95.9" y2="40.7" stroke="#0B4F7C" stroke-width="1.4" marker-end="url(#tu-e1)"/><line x1="75" y1="70" x2="70.4" y2="12.2" stroke="#0B4F7C" stroke-width="1.4" marker-end="url(#tu-e1)"/><line x1="75" y1="70" x2="46.9" y2="41.5" stroke="#0B4F7C" stroke-width="1.4" marker-end="url(#tu-e1)"/><line x1="75" y1="70" x2="25.9" y2="60.5" stroke="#0B4F7C" stroke-width="1.4" marker-end="url(#tu-e1)"/><line x1="75" y1="70" x2="24.6" y2="82.9" stroke="#0B4F7C" stroke-width="1.4" marker-end="url(#tu-e1)"/><line x1="75" y1="70" x2="54.1" y2="99.3" stroke="#0B4F7C" stroke-width="1.4" marker-end="url(#tu-e1)"/><line x1="75" y1="70" x2="79.6" y2="127.8" stroke="#0B4F7C" stroke-width="1.4" marker-end="url(#tu-e1)"/><line x1="75" y1="70" x2="103.1" y2="98.5" stroke="#0B4F7C" stroke-width="1.4" marker-end="url(#tu-e1)"/><line x1="75" y1="70" x2="124.1" y2="79.5" stroke="#0B4F7C" stroke-width="1.4" marker-end="url(#tu-e1)"/><circle cx="75" cy="70" r="3" fill="#334155"/></svg></div><div style="text-align:center">gaz au repos</div></div><div class="sch-card"><div class="sch-fig" style="--w:170px"><svg viewBox="0 0 170 140" role="img" aria-label="Les mêmes vitesses, toutes décalées vers la droite d'une même quantité."><defs><marker id="tu-e2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M1 1L9 5L1 9z" fill="#0B4F7C"/></marker><marker id="tu-f2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M1 1L9 5L1 9z" fill="#970E53"/></marker></defs><line x1="75" y1="70" x2="151.4" y2="57.1" stroke="#0B4F7C" stroke-width="1.4" marker-end="url(#tu-e2)"/><line x1="75" y1="70" x2="121.9" y2="40.7" stroke="#0B4F7C" stroke-width="1.4" marker-end="url(#tu-e2)"/><line x1="75" y1="70" x2="96.4" y2="12.2" stroke="#0B4F7C" stroke-width="1.4" marker-end="url(#tu-e2)"/><line x1="75" y1="70" x2="72.9" y2="41.5" stroke="#0B4F7C" stroke-width="1.4" marker-end="url(#tu-e2)"/><line x1="75" y1="70" x2="51.9" y2="60.5" stroke="#0B4F7C" stroke-width="1.4" marker-end="url(#tu-e2)"/><line x1="75" y1="70" x2="50.6" y2="82.9" stroke="#0B4F7C" stroke-width="1.4" marker-end="url(#tu-e2)"/><line x1="75" y1="70" x2="80.1" y2="99.3" stroke="#0B4F7C" stroke-width="1.4" marker-end="url(#tu-e2)"/><line x1="75" y1="70" x2="105.6" y2="127.8" stroke="#0B4F7C" stroke-width="1.4" marker-end="url(#tu-e2)"/><line x1="75" y1="70" x2="129.1" y2="98.5" stroke="#0B4F7C" stroke-width="1.4" marker-end="url(#tu-e2)"/><line x1="75" y1="70" x2="150.1" y2="79.5" stroke="#0B4F7C" stroke-width="1.4" marker-end="url(#tu-e2)"/><line x1="75" y1="70" x2="101" y2="70" stroke="#970E53" stroke-width="4" marker-end="url(#tu-f2)"/><circle cx="75" cy="70" r="3" fill="#334155"/></svg><span class="sch-l" style="left:95%;top:50%;color:#970E53">$v$</span></div><div style="text-align:center">gaz qui s'écoule</div></div></div><p class="schema-cap">Les vitesses de dix molécules, dessinées à partir d'un même point. Au repos, elles se compensent. Quand le gaz s'écoule, elles sont toutes décalées de la même vitesse d'ensemble $v$ (en magenta), et certaines molécules vont encore vers l'arrière.</p></div>

- **La masse volumique** $\rho$ dit combien il y a de billes par unité de volume.
- **La vitesse du gaz** $v$ est la moyenne des vitesses des billes. C'est leur vitesse d'ensemble, nulle quand autant de billes vont dans un sens que dans l'autre.
- **La température** $T$ mesure ce qui reste quand on retire la vitesse d'ensemble&nbsp;: l'agitation. Notons $a$ la vitesse d'agitation typique le long d'une direction donnée (sa moyenne quadratique). Alors $a^2 = r\\,T$, où $r = R/\mathcal M$ est la constante des gaz parfaits divisée par la masse molaire $\mathcal M$&nbsp;; pour l'air à 20&nbsp;°C, $a \approx 290$&nbsp;m/s.
- **La pression** $P$ est l'effet des chocs, sur une paroi ou entre deux tranches de gaz voisines.

La pression se calcule en comptant les chocs. Simplifions&nbsp;: toutes les billes vont à la vitesse $a$, la moitié vers la paroi, l'autre moitié en sens inverse. En une seconde, un mètre carré de paroi est heurté par les billes qui s'en approchent et qui en sont à moins de la distance $a$&nbsp;: leur masse est $\tfrac12\rho\\,a$. Chacune repart en sens inverse, et sa vitesse change de $2a$. La quantité de mouvement reçue par la paroi en une seconde, qui est la force, vaut donc $\tfrac12\rho\\,a \times 2a$&nbsp;:

<p>$$P = \rho\,a^2 = \rho\,r\,T.$$</p>

C'est la loi des gaz parfaits. **La pression est forte quand les billes sont nombreuses, ou quand elles sont agitées.**

### Hypothèses

On considère un gaz qui s'écoule dans un tube de section $A(x)$ variable, de l'abscisse $x$ amont vers l'aval. On fait les hypothèses suivantes, chacune avec sa justification.

- **L'écoulement est permanent**&nbsp;: une fois le moteur allumé, rien ne dépend plus du temps en un point donné.
- **Il est quasi unidimensionnel**&nbsp;: la section varie lentement le long du tube, et l'on admet qu'à chaque abscisse la vitesse $v$, la pression $P$, la masse volumique $\rho$ et la température $T$ ont la même valeur sur toute la section.
- **Il n'y a ni frottement ni échange de chaleur**&nbsp;: le gaz traverse une tuyère de fusée en une milliseconde environ, trop vite pour que la chaleur ait le temps de diffuser vers les parois, et la viscosité n'agit que dans une mince couche le long de celles-ci.
- **Le gaz est parfait**&nbsp;: entre deux chocs, les molécules ne s'influencent pas, et $P = \rho\\,r\\,T$.

Le problème est alors le suivant&nbsp;: le gaz part d'un réservoir où il est au repos, à la pression $P\_0$ et à la température $T\_0$&nbsp;; connaissant la forme $A(x)$ du tube et la pression $P\_\mathrm{ext}$ du milieu dans lequel il débouche, que valent $v$, $P$, $\rho$ et $T$ en chaque point&nbsp;?

### Premier principe&nbsp;: la masse se conserve

Les billes ne disparaissent pas, et en régime permanent elles ne s'accumulent nulle part&nbsp;: la masse qui traverse une section par seconde est la même pour toutes les sections. Pendant une durée $\mathrm dt$, le gaz qui franchit la section $A$ occupe un cylindre de longueur $v\\,\mathrm dt$, donc de masse $\rho\\,A\\,v\\,\mathrm dt$.

<div class="bloc bloc-prop">
<div class="bloc-titre">Conservation du débit</div>

Le débit massique est le même à toutes les abscisses&nbsp;:

<p>$$q_m = \rho\,v\,A = \text{constante}.$$</p>

En différentiant son logarithme, $\ln\rho + \ln v + \ln A = \text{constante}$, on obtient

<p>$$\frac{\mathrm d\rho}{\rho} + \frac{\mathrm dv}{v} + \frac{\mathrm dA}{A} = 0.$$</p>

</div>

Cette forme se lit en variations relatives&nbsp;: si la section diminue de 1&nbsp;%, la somme des augmentations relatives de $\rho$ et de $v$ vaut 1&nbsp;%. Pour un liquide, $\rho$ ne varie pas et toute la compensation se fait sur la vitesse&nbsp;: $v$ est inversement proportionnelle à $A$, c'est le tuyau d'arrosage pincé. Pour un gaz, la question est de savoir comment l'effort se partage entre $\rho$ et $v$.

### Deuxième principe&nbsp;: la deuxième loi de Newton pour une tranche de gaz

Isolons par la pensée la tranche de gaz comprise entre les abscisses $x$ et $x + \mathrm dx$.

<div class="schema"><div class="sch-wrap"><div class="sch-fig" style="--w:320px"><svg viewBox="0 0 320 190" role="img" aria-label="Une tranche de gaz dans un tube qui se rétrécit, poussée vers l'aval par la pression sur sa face amont, retenue par la pression sur sa face aval et par les parois."><defs><marker id="tu-a1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M1 1L9 5L1 9z" fill="#0B4F7C"/></marker><marker id="tu-a2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M1 1L9 5L1 9z" fill="#970E53"/></marker><marker id="tu-a3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M1 1L9 5L1 9z" fill="#64748B"/></marker></defs><polygon points="130,37 190,43 190,147 130,153" fill="#DCEAF6"/><line x1="130" y1="37" x2="130" y2="153" stroke="#0B4F7C" stroke-width="1.2"/><line x1="190" y1="43" x2="190" y2="147" stroke="#0B4F7C" stroke-width="1.2"/><line x1="10" y1="25" x2="310" y2="55" stroke="#334155" stroke-width="2.4"/><line x1="10" y1="165" x2="310" y2="135" stroke="#334155" stroke-width="2.4"/><line x1="16" y1="95" x2="58" y2="95" stroke="#94A3B8" stroke-width="1.4" marker-end="url(#tu-a3)"/><line x1="82" y1="95" x2="126" y2="95" stroke="#0B4F7C" stroke-width="2.2" marker-end="url(#tu-a1)"/><line x1="248" y1="95" x2="194" y2="95" stroke="#970E53" stroke-width="2.2" marker-end="url(#tu-a2)"/><line x1="160.5" y1="41" x2="157.8" y2="68" stroke="#64748B" stroke-width="1.6" marker-end="url(#tu-a3)"/><line x1="160.5" y1="149" x2="157.8" y2="122" stroke="#64748B" stroke-width="1.6" marker-end="url(#tu-a3)"/></svg><span class="sch-l" style="left:11.5%;top:42%;color:#64748B">$v$</span><span class="sch-l" style="left:32.5%;top:42%;color:#0B4F7C">$P$</span><span class="sch-l" style="left:73.5%;top:42%;color:#970E53">$P+\mathrm dP$</span><span class="sch-l" style="left:40.6%;top:92.5%;color:#334155">$A$</span><span class="sch-l" style="left:61%;top:92.5%;color:#334155">$A+\mathrm dA$</span><span class="sch-l" style="left:56%;top:11%;color:#64748B;font-size:0.85em">paroi</span></div></div><p class="schema-cap">La tranche de gaz (en bleu clair) est poussée vers l'aval par la pression $P$ sur sa face amont, et vers l'amont par la pression $P+\mathrm dP$ sur sa face aval. Les parois, qui se rapprochent, la poussent aussi, en partie vers l'amont.</p></div>

Elle subit trois forces de pression, dont on ne garde que les composantes selon l'axe du tube&nbsp;:

- sur sa face amont, les billes de derrière la heurtent et la poussent vers l'aval avec la force $P\\,A$&nbsp;;
- sur sa face aval, les billes de devant la repoussent vers l'amont avec la force $(P + \mathrm dP)(A + \mathrm dA)$&nbsp;;
- les parois, sur lesquelles les billes rebondissent, exercent une force perpendiculaire à elles-mêmes, dont la composante axiale vaut, au premier ordre, $P\\,\mathrm dA$ (la paroi est vue de face, le long de l'axe, sur l'anneau d'aire $\mathrm dA$ compris entre les deux sections).

La somme vaut, au premier ordre, $P\\,A - (P + \mathrm dP)(A + \mathrm dA) + P\\,\mathrm dA = -A\\,\mathrm dP$. La masse de la tranche est $\rho\\,A\\,\mathrm dx$, et son accélération est $v\\,\mathrm dv/\mathrm dx$, puisque pendant la durée $\mathrm dt = \mathrm dx/v$ qu'elle met à avancer de $\mathrm dx$, sa vitesse varie de $\mathrm dv$. La loi de Newton donne $\rho\\,A\\,\mathrm dx\cdot v\\,\mathrm dv/\mathrm dx = -A\\,\mathrm dP$.

<div class="bloc bloc-prop">
<div class="bloc-titre">Équation d'Euler le long du tube</div>

<p>$$\rho\,v\,\mathrm dv = -\mathrm dP.$$</p>

</div>

Le gaz accélère là où la pression diminue, et seulement là&nbsp;: chaque tranche y est bombardée plus fort par-derrière que par-devant.

### Bernoulli&nbsp;: comment un rétrécissement accélère le gaz

Pinçons un tube dans lequel coule un gaz. Le même débit doit passer par une section plus petite, donc le gaz va plus vite dans le col. Ce calcul dit que le gaz accélère, mais pas comment. Chaque bille filait déjà à 500&nbsp;m/s, dans une direction quelconque. La paroi est immobile&nbsp;: une bille qui rebondit dessus repart aussi vite qu'elle est arrivée, et là où le tube se resserre, elle repart plutôt vers l'arrière. Qui pousse donc les billes en avant&nbsp;? Les autres billes.

1. **Ça bouchonne.** Au moment où l'on pince le tube, il arrive toujours autant de billes, mais il en passe moins. Elles s'accumulent avant le col, et la pression y monte.
2. **Les chocs ne s'équilibrent plus.** À l'entrée du col, une bille a derrière elle une foule dense, et devant elle un espace plus dégagé. Elle reçoit plus de chocs par-derrière que par-devant. En quelques chocs, elle et ses voisines gagnent une vitesse d'ensemble vers l'avant.
3. **Le bouchon se stabilise.** Tant que le col laisse passer moins de billes qu'il n'en arrive, la foule grossit et pousse plus fort. Elle cesse de grossir quand les billes passent assez vite pour que le débit soit le même partout.
4. **Après le col, c'est l'inverse.** Les billes rapides rattrapent celles de la partie large, qui avancent moins vite. Elles reçoivent plus de chocs par-devant que par-derrière&nbsp;: leur vitesse d'ensemble diminue, elles se tassent et la pression remonte.

Il reste à comprendre pourquoi les billes frappent moins fort les parois du col. Dans un gaz qui accélère, chaque bille voit ses voisines de devant s'éloigner. Or une balle qui rebondit sur une raquette qui recule repart moins vite. En poussant celles de devant, les billes perdent donc de l'agitation&nbsp;: **la vitesse d'ensemble est prise sur l'agitation**. De plus, celles de devant prennent de l'avance, et le gaz s'étire. Dans le col, les billes sont moins nombreuses et moins agitées, et la pression $P = \rho\\,a^2$ y est plus basse.

<div class="dyn-fig">
<div class="fig-titre">Des billes dans un tube que l'on pince</div>
<div class="bi-venturi"></div>
<p class="dyn-cap">Plusieurs milliers de billes, sans aucune loi d'écoulement programmée&nbsp;: elles volent en ligne droite, rebondissent sur les parois et se heurtent deux à deux. En bleu, celles qui vont vers l'avant&nbsp;; en orange, celles qui vont vers l'arrière&nbsp;; en noir, quelques trajectoires. En bas, ce que l'on mesure le long du tube&nbsp;: la moyenne des vitesses, et la pression obtenue en additionnant les chocs sur les parois. Les tiretés horizontaux donnent les valeurs du gaz qu'on injecte aux extrémités. Les courbes tremblent parce que les billes sont peu nombreuses.</p>
</div>

En pinçant davantage le tube, on voit la pression monter avant le col et baisser dedans. Même dans le col, des billes continuent de reculer&nbsp;: l'écoulement n'est qu'un déséquilibre entre celles qui avancent et celles qui reculent.

Pour chiffrer l'échange, il suffit de compter le travail de ces poussées.

<div class="bloc bloc-prop">
<div class="bloc-titre">Relation de Bernoulli</div>

Le long d'un écoulement sans frottement, à altitude constante et tant que la masse volumique varie peu,

<p>$$P + \tfrac12\,\rho\,v^2 = \text{constante}.$$</p>

</div>

<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>

Suivons un petit volume $V$ de fluide. Quand il avance d'un endroit où la pression est $P\_1$ à un endroit où elle est $P\_2$, les chocs de derrière lui fournissent le travail $P\_1 V$, et il cède le travail $P\_2 V$ en repoussant le fluide de devant. La différence devient de l'énergie cinétique&nbsp;:

<p>$$(P_1 - P_2)\,V = \tfrac12\,\rho V\,(v_2^2 - v_1^2).$$</p>

On divise par $V$. L'équation d'Euler dit la même chose pour un déplacement très petit, puisque $\rho\\,v\\,\mathrm dv$ est la variation de $\tfrac12\rho v^2$ quand $\rho$ est constante.

</div>

La réserve est immense. Pour un vent de 50&nbsp;m/s, qui déracine des arbres, $\tfrac12\rho v^2$ vaut 1&nbsp;500&nbsp;Pa, soit 1,5&nbsp;% de la pression atmosphérique&nbsp;: les billes n'ont cédé qu'une part infime de leur agitation, et leur nombre par unité de volume n'a baissé que de 1&nbsp;%.

Dans un liquide, les molécules se touchent, et se repoussent comme des ressorts qu'on écrase. L'enchaînement est le même&nbsp;: l'eau est plus comprimée avant le col que dedans. Comme il suffit de la tasser très peu pour que la pression monte beaucoup, sa masse volumique ne change presque pas, et la relation de Bernoulli s'applique très bien. Une chute de pression d'un bar lance de l'eau à $\sqrt{2\\,\Delta P/\rho} \approx 14$&nbsp;m/s.

Le même calcul pour de l'air, 800 fois plus léger, donne environ 400&nbsp;m/s. À une telle vitesse, comparable à l'agitation, les billes ont dû en céder une grande partie et se sont beaucoup espacées. La masse volumique ne peut plus être tenue pour constante&nbsp;: il faut savoir comment elle varie avec la pression.

### Troisième principe&nbsp;: le gaz se comprime sans échanger de chaleur

Enfonçons un piston dans un cylindre fermé. Une bille qui rebondit sur le piston qui avance repart plus vite, comme une balle frappée par une raquette, et les chocs partagent aussitôt ce surplus entre toutes les billes. Le gaz comprimé contient donc des billes plus serrées **et** plus agitées. Si la chaleur n'a pas le temps de s'échapper, $P = \rho\\,a^2$ augmente pour ces deux raisons à la fois, plus vite que la masse volumique. À l'inverse, un gaz qui se détend en repoussant ce qui l'entoure se refroidit. Une telle transformation, sans échange de chaleur ni frottement, est dite **adiabatique** et **réversible**.

De combien le gaz s'échauffe-t-il&nbsp;? Cela dépend du nombre de façons qu'ont les molécules de ranger l'énergie reçue. Une molécule d'un seul atome peut se déplacer dans trois directions. Une molécule d'air, faite de deux atomes, peut aussi tourner autour de deux axes, ce qui fait $f = 5$. Les chocs répartissent l'énergie également, à raison de $\tfrac12 a^2 = \tfrac12 r\\,T$ par kilogramme et par façon. L'énergie interne d'un kilogramme de gaz est donc $c\_v T$, avec $c\_v = \tfrac f2\\,r$.

Pour chauffer le gaz en le laissant se dilater à pression constante, il faut fournir en plus le travail qui repousse l'extérieur, soit $r$ par kelvin&nbsp;: $c\_p = c\_v + r$ (relation de Mayer). Le rapport de ces deux capacités thermiques est

<p>$$\gamma = \frac{c_p}{c_v} = 1 + \frac 2f.$$</p>

Il vaut $5/3$ pour un gaz monoatomique et $7/5 = 1{,}4$ pour l'air. Dans des gaz de combustion très chauds, les molécules vibrent aussi, et $\gamma \approx 1{,}2$. Plus les molécules ont de façons de ranger l'énergie, moins la compression accélère leur vol, et plus $\gamma$ est proche de 1.

<div class="bloc bloc-prop">
<div class="bloc-titre">Loi de Laplace</div>

Au cours d'une transformation adiabatique et réversible d'un gaz parfait de $\gamma$ constant,

<p>$$\frac{P}{\rho^{\gamma}} = \text{constante},$$</p>

soit, en différentiant le logarithme,

<p>$$\frac{\mathrm dP}{P} = \gamma\,\frac{\mathrm d\rho}{\rho}.$$</p>

</div>

<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>

On suit un kilogramme de gaz, de volume $w = 1/\rho$ et d'énergie interne $c\_v T$. Sans échange de chaleur, son énergie ne varie que du travail des forces de pression&nbsp;:

<p>$$c_v\,\mathrm dT = -P\,\mathrm dw.$$</p>

La loi des gaz parfaits s'écrit $Pw = rT$, donc $r\\,\mathrm dT = P\\,\mathrm dw + w\\,\mathrm dP$. En ajoutant les deux relations, les termes $P\\,\mathrm dw$ se compensent, et comme $c\_v + r = c\_p$,

<p>$$c_p\,\mathrm dT = w\,\mathrm dP.$$</p>

Le quotient de la seconde relation par la première donne $\gamma = -\dfrac{w\\,\mathrm dP}{P\\,\mathrm dw}$, soit $\mathrm dP/P = -\gamma\\,\mathrm dw/w$. Comme $w = 1/\rho$, on a $\mathrm dw/w = -\mathrm d\rho/\rho$, d'où $\mathrm dP/P = \gamma\\,\mathrm d\rho/\rho$. On intègre&nbsp;: $\ln P - \gamma\ln\rho$ est constant.

</div>

### La vitesse du son

Un piston, au repos dans un tube rempli de gaz, se met à avancer à une petite vitesse $u$. Les billes qui rebondissent dessus repartent avec un léger surplus de vitesse vers l'avant. Elles le transmettent aux suivantes dès le premier choc, et ainsi de suite&nbsp;: la nouvelle «&nbsp;le piston avance&nbsp;» se propage dans le gaz à une vitesse $c$. Un son est une succession de petites poussées de ce genre&nbsp;: $c$ est la **vitesse du son**.

À quelle vitesse va cette nouvelle&nbsp;? Ce sont les billes qui la portent, donc elle ne peut pas aller beaucoup plus vite qu'elles. Leurs trajets en zigzag ne la ralentissent pas non plus, car aucune bille n'a besoin de parcourir tout le tube. C'est une course de relais&nbsp;: chacune passe son surplus à la suivante, et les chocs, qui conservent la quantité de mouvement, ne le perdent pas. La vitesse du son est donc voisine de la vitesse d'agitation dans la direction du tube, $a = \sqrt{rT}$. Elle est un peu plus grande, parce que le gaz comprimé par le piston s'échauffe&nbsp;: ses billes frappent plus fort.

<div class="bloc bloc-prop">
<div class="bloc-titre">Vitesse du son</div>

Dans un gaz parfait,

<p>$$c^2 = \gamma\,a^2 = \gamma\,r\,T = \frac{\gamma P}{\rho}.$$</p>

Plus généralement, dans un fluide quelconque, $c^2 = \mathrm dP/\mathrm d\rho$, la dérivée étant prise sans échange de chaleur.

</div>

<div class="schema"><div class="sch-wrap"><div class="sch-fig" style="--w:320px"><svg viewBox="0 0 320 232" role="img" aria-label="Le même gaz avant et après : au départ il occupe une longueur c devant le piston ; une seconde plus tard le piston a avancé de u et ce gaz n'occupe plus que la longueur c moins u."><defs><marker id="tu-b1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M1 1L9 5L1 9z" fill="#0B4F7C"/></marker><marker id="tu-b2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M1 1L9 5L1 9z" fill="#970E53"/></marker></defs><rect x="40" y="26" width="250" height="46" fill="#DCEAF6"/><line x1="65.0" y1="26" x2="65.0" y2="72" stroke="#94A3B8" stroke-width="1"/><line x1="90.0" y1="26" x2="90.0" y2="72" stroke="#94A3B8" stroke-width="1"/><line x1="115.0" y1="26" x2="115.0" y2="72" stroke="#94A3B8" stroke-width="1"/><line x1="140.0" y1="26" x2="140.0" y2="72" stroke="#94A3B8" stroke-width="1"/><line x1="165.0" y1="26" x2="165.0" y2="72" stroke="#94A3B8" stroke-width="1"/><line x1="190.0" y1="26" x2="190.0" y2="72" stroke="#94A3B8" stroke-width="1"/><line x1="215.0" y1="26" x2="215.0" y2="72" stroke="#94A3B8" stroke-width="1"/><line x1="240.0" y1="26" x2="240.0" y2="72" stroke="#94A3B8" stroke-width="1"/><line x1="265.0" y1="26" x2="265.0" y2="72" stroke="#94A3B8" stroke-width="1"/><line x1="290" y1="21" x2="290" y2="77" stroke="#970E53" stroke-width="1.8" stroke-dasharray="4 3"/><line x1="6" y1="49" x2="30" y2="49" stroke="#4B5563" stroke-width="4"/><rect x="29" y="27" width="11" height="44" fill="#4B5563"/><line x1="6" y1="26" x2="314" y2="26" stroke="#334155" stroke-width="2.4"/><line x1="6" y1="72" x2="314" y2="72" stroke="#334155" stroke-width="2.4"/><rect x="90" y="146" width="200" height="46" fill="#F4D9E5"/><line x1="110.0" y1="146" x2="110.0" y2="192" stroke="#94A3B8" stroke-width="1"/><line x1="130.0" y1="146" x2="130.0" y2="192" stroke="#94A3B8" stroke-width="1"/><line x1="150.0" y1="146" x2="150.0" y2="192" stroke="#94A3B8" stroke-width="1"/><line x1="170.0" y1="146" x2="170.0" y2="192" stroke="#94A3B8" stroke-width="1"/><line x1="190.0" y1="146" x2="190.0" y2="192" stroke="#94A3B8" stroke-width="1"/><line x1="210.0" y1="146" x2="210.0" y2="192" stroke="#94A3B8" stroke-width="1"/><line x1="230.0" y1="146" x2="230.0" y2="192" stroke="#94A3B8" stroke-width="1"/><line x1="250.0" y1="146" x2="250.0" y2="192" stroke="#94A3B8" stroke-width="1"/><line x1="270.0" y1="146" x2="270.0" y2="192" stroke="#94A3B8" stroke-width="1"/><line x1="290" y1="141" x2="290" y2="197" stroke="#970E53" stroke-width="1.8" stroke-dasharray="4 3"/><line x1="6" y1="169" x2="80" y2="169" stroke="#4B5563" stroke-width="4"/><rect x="79" y="147" width="11" height="44" fill="#4B5563"/><line x1="6" y1="146" x2="314" y2="146" stroke="#334155" stroke-width="2.4"/><line x1="6" y1="192" x2="314" y2="192" stroke="#334155" stroke-width="2.4"/><line x1="40" y1="72" x2="40" y2="208" stroke="#94A3B8" stroke-width="1" stroke-dasharray="3 3"/><line x1="41" y1="84" x2="289" y2="84" stroke="#970E53" stroke-width="1.6" marker-start="url(#tu-b2)" marker-end="url(#tu-b2)"/><line x1="41" y1="204" x2="89" y2="204" stroke="#0B4F7C" stroke-width="1.6" marker-start="url(#tu-b1)" marker-end="url(#tu-b1)"/><line x1="91" y1="204" x2="289" y2="204" stroke="#970E53" stroke-width="1.6" marker-start="url(#tu-b2)" marker-end="url(#tu-b2)"/></svg><span class="sch-l" style="left:51.6%;top:5.2%;color:#334155">au départ</span><span class="sch-l" style="left:51.6%;top:21.1%;color:#334155;background:rgba(255,255,255,0.8);padding:0 0.3em;border-radius:4px">$\rho,\ P$</span><span class="sch-l" style="left:51.6%;top:42.7%;color:#970E53">$c$</span><span class="sch-l" style="left:51.6%;top:56.0%;color:#334155">une seconde plus tard</span><span class="sch-l" style="left:59.4%;top:72.8%;color:#334155;background:rgba(255,255,255,0.8);padding:0 0.3em;border-radius:4px">$\rho+\mathrm d\rho,\ P+\mathrm dP$</span><span class="sch-l" style="left:20.3%;top:94.8%;color:#0B4F7C">$u$</span><span class="sch-l" style="left:59.4%;top:94.8%;color:#970E53">$c-u$</span></div></div><p class="schema-cap">Le même gaz, découpé en dix tranches, avant et après. En une seconde, le front (tireté) a parcouru la longueur $c$, et le piston la longueur $u$, très exagérée ici&nbsp;: les dix tranches tiennent maintenant dans la longueur $c - u$.</p></div>

<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>

Regardons ce qui s'est passé en une seconde dans un tube de section $A$.

- **De combien le gaz est-il comprimé&nbsp;?** Le gaz qui occupait la longueur $c$ tient maintenant dans la longueur $c - u$. Comme $u$ est petite devant $c$, sa masse volumique a augmenté de la fraction $\mathrm d\rho/\rho = u/c$.
- **Quelle surpression faut-il pour le mettre en mouvement&nbsp;?** Ce gaz a pour masse $\rho\\,A\\,c$, et il est passé du repos à la vitesse $u$. Il a donc fallu lui fournir, en une seconde, la quantité de mouvement $\rho\\,A\\,c\\,u$&nbsp;: c'est la force $A\\,\mathrm dP$, d'où $\mathrm dP = \rho\\,c\\,u$.

La première relation s'écrit $u = c\\,\mathrm d\rho/\rho$. On la reporte dans la seconde, et la vitesse du piston disparaît&nbsp;:

<p>$$\mathrm dP = c^2\,\mathrm d\rho.$$</p>

Pour un gaz parfait, la loi de Laplace donne $\mathrm dP = \gamma P\\,\mathrm d\rho/\rho$, donc $c^2 = \gamma P/\rho$, et $P/\rho = rT$.

</div>

La vitesse du son ne dépend donc pas de la force de la poussée, tant que celle-ci reste faible. Elle ne dépend pas non plus de la pression&nbsp;: deux fois plus de billes, cela fait deux fois plus de messagers, pas des messagers plus rapides. Seules comptent la nature du gaz et sa température. Pour l'air à 20&nbsp;°C, $a \approx 290$&nbsp;m/s et $c \approx 343$&nbsp;m/s&nbsp;; pour les gaz de combustion d'hydrogène et d'oxygène à 3&nbsp;500&nbsp;K ($\mathcal M \approx 13{,}5$&nbsp;g/mol, $\gamma \approx 1{,}2$), $c \approx 1\\,600$&nbsp;m/s.

Newton, qui supposait la température constante, trouvait $c = a$, soit 15&nbsp;% de moins que la vitesse mesurée. Laplace a compris en 1816 qu'une compression aussi rapide échauffe le gaz, ce qui ajoute le facteur $\sqrt\gamma$.

### Une conséquence&nbsp;: le bilan d'énergie

Quand le gaz accélère, ses billes prennent leur vitesse d'ensemble sur leur agitation, puisque les parois immobiles ne leur donnent rien et que le gaz ne reçoit pas de chaleur&nbsp;: **il se refroidit en accélérant**. Les deux derniers principes donnent la relation exacte entre sa vitesse et sa température.

<div class="bloc bloc-prop">
<div class="bloc-titre">Conservation de l'énergie</div>

Le long de l'écoulement,

<p>$$\frac{v^2}{2} + c_p T = c_p T_0,$$</p>

où $T\_0$ est la température du gaz au repos dans le réservoir.

</div>

<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>

La démonstration de la loi de Laplace a établi que $c\_p\\,\mathrm dT = w\\,\mathrm dP$, avec $w = 1/\rho$&nbsp;; c'est-à-dire $\mathrm dP/\rho = c\_p\\,\mathrm dT$. L'équation d'Euler, $v\\,\mathrm dv = -\mathrm dP/\rho$, devient donc

<p>$$v\,\mathrm dv = -c_p\,\mathrm dT.$$</p>

Le membre de gauche est la variation de $v^2/2$, celui de droite l'opposé de la variation de $c\_p T$&nbsp;:

<p>$$\mathrm d\!\left(\frac{v^2}{2} + c_p T\right) = 0.$$</p>

La somme ne varie pas le long du tube, et elle vaut $c\_p T\_0$ dans le réservoir, où $v = 0$.

</div>

La grandeur $c\_p T$, l'**enthalpie** d'un kilogramme de gaz, réunit les deux réserves où puise la vitesse&nbsp;: l'agitation des billes elles-mêmes, $c\_v T$, et le travail que leur fournissent les chocs de celles qui les suivent, $rT = P/\rho$. On reconnaît la relation de Bernoulli, qui s'écrit $v^2/2 + P/\rho = \text{constante}$ quand on la divise par $\rho$&nbsp;; pour un gaz, l'énergie $c\_v T$ s'ajoute à $P/\rho$.

La vitesse du gaz a donc une limite, atteinte quand il ne reste plus d'agitation à convertir, pour $T = 0$&nbsp;: toutes les billes voleraient côte à côte, en lignes parallèles.

<p>$$v_\mathrm{max} = \sqrt{2\,c_p T_0}.$$</p>

Pour un réservoir d'air à 20&nbsp;°C, $v\_\mathrm{max} \approx 767$&nbsp;m/s, plus que les 500&nbsp;m/s du vol des molécules dans le réservoir, parce que leur énergie de rotation et la poussée de celles qui les suivent s'y ajoutent. Pour les gaz brûlés d'un moteur à hydrogène et oxygène, on trouve environ 5&nbsp;km/s. Comme $c\_p = \dfrac{\gamma}{\gamma - 1}\\,\dfrac{R}{\mathcal M}$, cette vitesse est proportionnelle à $\sqrt{T\_0/\mathcal M}$&nbsp;: les moteurs-fusées ont intérêt à brûler leurs ergols à haute température et à éjecter des gaz légers.

### Le nombre de Mach suffit à décrire l'état du gaz

On compare la vitesse du gaz à celle du son au même endroit&nbsp;: leur rapport $M = v/c$ est le **nombre de Mach**. L'écoulement est **subsonique** si $M < 1$, **supersonique** si $M > 1$. Comme $c$ est voisine de la vitesse d'agitation, ce nombre compare le mouvement d'ensemble au mouvement désordonné. Pour $M \ll 1$, les billes vont dans tous les sens, avec un léger excès vers l'avant. Vers $M = 1$, peu de billes reculent encore. Pour $M \gg 1$, elles volent presque toutes dans la même direction, à la même vitesse. L'énergie totale étant fixée par le réservoir, connaître ce partage suffit à trouver tout l'état du gaz.

<div class="bloc bloc-prop">
<div class="bloc-titre">État du gaz en fonction du nombre de Mach</div>

<p>$$\frac{T_0}{T} = 1 + \frac{\gamma - 1}{2}\,M^2,$$</p>

et la pression et la masse volumique suivent la température&nbsp;:

<p>$$\begin{gathered}\frac{P}{P_0} = \left(\frac{T}{T_0}\right)^{\frac{\gamma}{\gamma-1}},\\ \frac{\rho}{\rho_0} = \left(\frac{T}{T_0}\right)^{\frac{1}{\gamma-1}}.\end{gathered}$$</p>

</div>

<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>

**Température.** On divise la conservation de l'énergie, $c\_p T\_0 = c\_p T + v^2/2$, par $c\_p T$&nbsp;:

<p>$$\frac{T_0}{T} = 1 + \frac{v^2}{2\,c_p T}.$$</p>

Il reste à exprimer $c\_p T$ avec la vitesse du son. Comme $r = c\_p - c\_v$ et $c\_v = c\_p/\gamma$, on a $\gamma\\,r = (\gamma - 1)\\,c\_p$, donc $c^2 = \gamma\\,r\\,T = (\gamma - 1)\\,c\_p T$. On remplace $c\_p T$ par $c^2/(\gamma - 1)$, et $v^2/c^2$ par $M^2$.

**Masse volumique.** La loi de Laplace, entre le réservoir et le point considéré, s'écrit $P/P\_0 = (\rho/\rho\_0)^\gamma$. Or la température d'un gaz parfait est proportionnelle à $P/\rho$, donc

<p>$$\frac{T}{T_0} = \frac{P/P_0}{\rho/\rho_0} = \left(\frac{\rho}{\rho_0}\right)^{\gamma - 1}.$$</p>

On élève les deux membres à la puissance $1/(\gamma - 1)$.

**Pression.** On reporte ce résultat dans $P/P\_0 = (\rho/\rho\_0)^\gamma$&nbsp;: l'exposant est multiplié par $\gamma$.

</div>

Pour l'air, les exposants valent $1/(\gamma-1) = 2{,}5$ et $\gamma/(\gamma-1) = 3{,}5$. Quand la température baisse de 1&nbsp;%, la masse volumique baisse de 2,5&nbsp;% et la pression de 3,5&nbsp;%&nbsp;: la pression, proportionnelle au produit $\rho\\,T$, cumule les deux baisses.

<div class="dyn-fig">
<div class="fig-titre">L'état du gaz à chaque nombre de Mach</div>
<div class="tu-etat"></div>
<p class="dyn-cap">En haut, la température, la masse volumique et la pression, rapportées à celles du réservoir. Au milieu, deux fenêtres de même volume&nbsp;: le gaz du réservoir, et le gaz au nombre de Mach choisi, vu par un observateur qui se déplace avec lui. Le nombre de molécules est proportionnel à $\rho$, leur vitesse d'agitation à $\sqrt T$, et la teinte suit la température. La barre montre le partage de l'énergie, dont le total $c_p T_0$ ne change pas.</p>
</div>

Trois zones se lisent sur les courbes.

- **À faible vitesse**, presque rien ne change&nbsp;: à $M = 0{,}3$, la masse volumique de l'air n'a baissé que de 4&nbsp;%. C'est pourquoi on traite souvent l'air comme incompressible en dessous de cette valeur.
- **Autour de $M = 1$**, la détente devient importante&nbsp;: l'air sonique a perdu 17&nbsp;% de sa température, 37&nbsp;% de sa masse volumique et 47&nbsp;% de sa pression.
- **À grand nombre de Mach**, presque toute l'énergie est devenue cinétique et la vitesse approche de $v\_\mathrm{max}$. Le nombre de Mach peut pourtant croître sans limite, parce que le gaz se refroidit et que la vitesse du son $c$, au dénominateur, tend vers zéro.


## Le flux de masse est maximal à la vitesse du son

### Qui de $\rho$ ou de $v$ varie le plus&nbsp;?

Le long de l'écoulement, une baisse de pression $\mathrm dP$ s'accompagne d'une baisse de masse volumique $\mathrm d\rho = \mathrm dP/c^2$. Avec l'équation d'Euler, $\mathrm dP = -\rho\\,v\\,\mathrm dv$, on obtient $\mathrm d\rho = -\rho\\,v\\,\mathrm dv/c^2$, c'est-à-dire

<div class="bloc bloc-prop">
<div class="bloc-titre">Détente et accélération</div>

<p>$$\frac{\mathrm d\rho}{\rho} = -M^2\,\frac{\mathrm dv}{v}.$$</p>

</div>

Quand la vitesse augmente de 1&nbsp;%, la masse volumique diminue de $M^2$&nbsp;%. À faible nombre de Mach, la variation de $\rho$ est négligeable&nbsp;: le gaz se comporte comme un liquide. À grand nombre de Mach, elle l'emporte sur celle de la vitesse.

Du côté des billes, c'est une question de réserve. Pour augmenter la vitesse d'ensemble de $\mathrm dv$, l'équation d'Euler demande une chute de pression $\rho\\,v\\,\mathrm dv$. Rapportée à la pression disponible $P = \rho\\,a^2$, c'est une fraction $v\\,\mathrm dv/a^2$. Quand $v$ est petite devant $a$, un infime déséquilibre des chocs suffit, et les billes s'espacent à peine. Quand $v$ dépasse $a$, il faut sacrifier une grande part de la pression pour gagner un peu de vitesse, et les billes s'espacent plus qu'elles n'accélèrent.

### La densité de flux $\rho v$

La masse qui traverse chaque mètre carré de section par seconde est $j = \rho v$. Sa variation relative vaut

<p>$$\frac{\mathrm dj}{j} = \frac{\mathrm d\rho}{\rho} + \frac{\mathrm dv}{v} = \left(1 - M^2\right)\frac{\mathrm dv}{v}.$$</p>

Quand le gaz accélère, $j$ augmente tant que l'écoulement est subsonique, atteint un maximum pour $M = 1$, puis diminue. Or le débit est $q\_m = j\\,A$&nbsp;: la section nécessaire est inversement proportionnelle à $j$. Le tube doit se rétrécir tant que $j$ croît, et s'élargir quand $j$ décroît.

<div class="dyn-fig">
<div class="fig-titre">Masse volumique, vitesse et flux de masse</div>
<div class="tu-flux"></div>
<p class="dyn-cap">En haut, la masse volumique (rapportée à celle du réservoir), la vitesse (rapportée à sa valeur maximale) et leur produit $\rho v$ (rapporté à son maximum), en fonction du nombre de Mach, pour l'air ($\gamma = 1{,}4$). En bas, un canal plan dont la hauteur est proportionnelle à $1/(\rho v)$&nbsp;: c'est la section qu'il faut pour faire passer le même débit à chaque nombre de Mach, celui-ci croissant de gauche à droite. Les particules sont lâchées à cadence régulière et avancent à la vitesse locale&nbsp;; leur densité apparente est proportionnelle à $\rho$, comme la teinte du fond.</p>
</div>

### La relation d'Hugoniot

Le débit $q\_m = j\\,A$ étant constant, $\mathrm dA/A = -\mathrm dj/j$, d'où la forme que doit prendre le tube.

<div class="bloc bloc-theo">
<div class="bloc-titre">Relation d'Hugoniot</div>

<p>$$\frac{\mathrm dA}{A} = \left(M^2 - 1\right)\frac{\mathrm dv}{v}.$$</p>

</div>

<div class="tableau-large">

| | <svg viewBox="0 0 60 30" width="60" height="30" aria-hidden="true"><path d="M4 2L56 9L56 21L4 28Z" fill="#DCEAF6"/><path d="M4 2L56 9M4 28L56 21" stroke="#334155" stroke-width="2" fill="none"/><path d="M20 15H38M33 11L39 15L33 19" stroke="#0B4F7C" stroke-width="1.8" fill="none"/></svg><br>section qui diminue | <svg viewBox="0 0 60 30" width="60" height="30" aria-hidden="true"><path d="M4 9L56 2L56 28L4 21Z" fill="#DCEAF6"/><path d="M4 9L56 2M4 21L56 28" stroke="#334155" stroke-width="2" fill="none"/><path d="M20 15H38M33 11L39 15L33 19" stroke="#0B4F7C" stroke-width="1.8" fill="none"/></svg><br>section qui augmente |
|:--|:-:|:-:|
| **subsonique**<br>$M < 1$ | le gaz accélère, $P$ et $T$ baissent | le gaz ralentit, $P$ et $T$ montent |
| **supersonique**<br>$M > 1$ | le gaz ralentit, $P$ et $T$ montent | le gaz accélère, $P$ et $T$ baissent |

</div>

La première ligne est l'effet Venturi&nbsp;; un élargissement qui ralentit un gaz subsonique s'appelle un **diffuseur**. La seconde ligne est l'inverse de la première. La différence vient de ce que les billes peuvent, ou non, se prévenir.

<div class="schema"><div class="sch-wrap"><div class="sch-card"><div class="sch-fig" style="--w:150px"><svg viewBox="0 0 150 130" role="img" aria-label="Dans un tube qui se resserre, une bille qui rebondit sur la paroi repart vers l'amont."><defs><marker id="tu-g1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M1 1L9 5L1 9z" fill="#0B4F7C"/></marker></defs><polygon points="5,9.0 145,51.0 145,79.0 5,121.0" fill="#DCEAF6"/><line x1="5" y1="9.0" x2="145" y2="51.0" stroke="#334155" stroke-width="2.4"/><line x1="5" y1="121.0" x2="145" y2="79.0" stroke="#334155" stroke-width="2.4"/><line x1="75" y1="82" x2="75" y2="33" stroke="#0B4F7C" stroke-width="2" marker-end="url(#tu-g1)"/><line x1="75" y1="32" x2="49.7" y2="70.4" stroke="#0B4F7C" stroke-width="2" marker-end="url(#tu-g1)"/><circle cx="75" cy="82" r="4.5" fill="#0B4F7C"/></svg></div><div style="text-align:center">paroi qui se resserre</div></div><div class="sch-card"><div class="sch-fig" style="--w:150px"><svg viewBox="0 0 150 130" role="img" aria-label="Dans un tube qui s'évase, une bille qui rebondit sur la paroi repart vers l'aval."><defs><marker id="tu-g2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M1 1L9 5L1 9z" fill="#0B4F7C"/></marker></defs><polygon points="5,51.0 145,9.0 145,121.0 5,79.0" fill="#DCEAF6"/><line x1="5" y1="51.0" x2="145" y2="9.0" stroke="#334155" stroke-width="2.4"/><line x1="5" y1="79.0" x2="145" y2="121.0" stroke="#334155" stroke-width="2.4"/><line x1="75" y1="82" x2="75" y2="33" stroke="#0B4F7C" stroke-width="2" marker-end="url(#tu-g2)"/><line x1="75" y1="32" x2="100.3" y2="70.4" stroke="#0B4F7C" stroke-width="2" marker-end="url(#tu-g2)"/><circle cx="75" cy="82" r="4.5" fill="#0B4F7C"/></svg></div><div style="text-align:center">paroi qui s'évase</div></div></div><p class="schema-cap">Une bille lancée droit sur la paroi, dans un gaz qui coule de gauche à droite. Si le tube se resserre, le rebond la renvoie vers l'amont&nbsp;; s'il s'évase, vers l'aval.</p></div>

- **Gaz supersonique.** Les billes arrivent plus vite que toute nouvelle venue de l'aval, et les parois agissent seules. Un tube qui se resserre renvoie des billes vers l'arrière&nbsp;: elles heurtent les suivantes, le gaz ralentit, se tasse et s'échauffe. Un tube qui s'évase leur laisse de la place, et chaque rebond tourne vers l'avant ce qui leur restait d'agitation de côté&nbsp;: le gaz accélère et se refroidit.
- **Gaz subsonique.** Les parois agissent dans le même sens, mais les billes ont le temps de se prévenir. Devant un rétrécissement, la foule qui s'accumule pousse vers l'avant plus fort que les parois ne retiennent. Dans un élargissement, le gaz lent qui se trouve en aval freine plus que les parois ne poussent.

### Le col

Pour amener un gaz du repos à une vitesse supersonique, il faut donc un tube qui se rétrécit tant que $M < 1$ et s'élargit dès que $M > 1$. Le passage par $M = 1$ ne peut se produire qu'à l'endroit où la section cesse de diminuer pour se mettre à augmenter.

<div class="bloc bloc-prop">
<div class="bloc-titre">Le col est le seul passage possible</div>

Si un gaz qui accélère continûment passe de $M < 1$ à $M > 1$, il atteint $M = 1$ en un point où $\mathrm dA = 0$, à une section minimale&nbsp;: le **col**. Réciproquement, au col, soit $M = 1$, soit $\mathrm dv = 0$&nbsp;: la vitesse y est maximale si l'écoulement est subsonique, minimale s'il est supersonique.

</div>

Les billes trouvent ce passage sans qu'on le leur indique. Plaçons un tube de cette forme entre un réservoir et le vide.

<div class="dyn-fig">
<div class="fig-titre">Des billes entre un réservoir et le vide</div>
<div class="bi-laval"></div>
<p class="dyn-cap">Même simulation que pour le tube pincé, avec les mêmes couleurs (bleu vers l'avant, orange vers l'arrière), entre un réservoir à gauche et le vide à droite. En bas, la vitesse d'ensemble et la vitesse du son mesurées&nbsp;: elles se croisent, et $M = 1$, juste après le col. Le léger retard vient de ce que le gaz simulé est très clairsemé&nbsp;: une bille y parcourt entre deux chocs une distance qui n'est pas négligeable devant la largeur du col. L'orange disparaît ensuite presque complètement&nbsp;: les billes volent presque toutes dans la même direction. Ces billes se déplacent dans un plan et ne tournent pas, donc $f = 2$ et $\gamma = 2$.</p>
</div>

Dans un tube qui ne fait que se rétrécir, un gaz subsonique accélère sans jamais dépasser $M = 1$, atteint au mieux à la sortie, qui joue alors le rôle de col. C'est le cas de la tuyère convergente.


## Tuyère convergente&nbsp;: le débit se bloque

### Les conditions au col sonique

Lorsque $M = 1$ au col, la relation $T\_0/T = 1 + \frac{\gamma - 1}{2}M^2$ donne directement l'état du gaz en ce point, repéré par un astérisque&nbsp;:

<div class="bloc bloc-prop">
<div class="bloc-titre">Conditions critiques</div>

<p>$$\begin{gathered}\frac{T^\ast}{T_0} = \frac{2}{\gamma + 1},\\ \frac{P^\ast}{P_0} = \left(\frac{2}{\gamma + 1}\right)^{\frac{\gamma}{\gamma - 1}}.\end{gathered}$$</p>

Pour l'air ($\gamma = 1{,}4$)&nbsp;: $T^\ast/T\_0 = 0{,}833$ et $P^\ast/P\_0 = 0{,}528$.

</div>

Ces rapports ne dépendent ni de la forme de la tuyère ni de la température du réservoir&nbsp;: seulement de $\gamma$. Pour atteindre la vitesse du son au col d'une tuyère alimentée en air, il faut que la pression y tombe à 52,8&nbsp;% de celle du réservoir.

<div class="encadre">
<div class="encadre-titre">Si le gaz entre dans la tuyère avec une vitesse non négligeable</div>

On a pris pour référence un réservoir où le gaz est au repos. Si le gaz arrive à l'entrée avec une vitesse $v\_e$, à la température $T\_e$ et à la pression $P\_e$, il suffit de remplacer $T\_0$ par la **température d'arrêt** $T\_e + v\_e^2/(2c\_p)$, celle qu'aurait le gaz s'il était ralenti jusqu'au repos sans échange de chaleur, et $P\_0$ par la pression d'arrêt correspondante. Le rapport critique des températures devient

<p>$$\frac{T^\ast}{T_e} = \frac{2}{\gamma + 1}\left(1 + \frac{v_e^2}{2\,c_p T_e}\right),$$</p>

qui redonne $2/(\gamma + 1)$ quand $v\_e$ est petite devant la vitesse du son.

</div>

### Le débit en fonction de la pression extérieure

Branchons une tuyère convergente de section de sortie $A\_s$ sur un réservoir, et faisons varier la pression $P\_\mathrm{ext}$ du milieu où elle débouche. Tant que l'écoulement est subsonique, le gaz sort à la pression extérieure&nbsp;: un jet subsonique ne peut pas maintenir d'écart de pression avec le milieu qui l'entoure. Posons $x = P\_\mathrm{ext}/P\_0$. La conservation de l'énergie et la loi de Laplace donnent la vitesse et la masse volumique en sortie, $v\_s^2 = 2c\_pT\_0\left(1 - x^{(\gamma-1)/\gamma}\right)$ et $\rho\_s = \rho\_0\\,x^{1/\gamma}$, d'où le débit.

<div class="bloc bloc-prop">
<div class="bloc-titre">Formule de Saint-Venant et Wantzel</div>

<p>$$\begin{gathered}q_m = A_s\,\rho_0\sqrt{2\,c_p T_0}\;\psi(x),\\ \text{où}\quad \psi(x) = x^{1/\gamma}\sqrt{1 - x^{(\gamma-1)/\gamma}}.\end{gathered}$$</p>

</div>

Cette fonction de $x$ est nulle pour $x = 1$ (pas d'écart de pression, pas d'écoulement), croît quand $x$ diminue, et atteint son maximum exactement pour $x = P^\ast/P\_0 = 0{,}528$, c'est-à-dire quand le gaz sort à la vitesse du son. Ce n'est pas une coïncidence&nbsp;: $q\_m = j\\,A\_s$, et $j$ est maximal à $M = 1$.

Pour un débit inférieur au maximum, l'équation en $x$ a deux solutions, de part et d'autre de 0,528. Celle qui est supérieure à 0,528 correspond à une sortie subsonique&nbsp;; l'autre correspondrait à une sortie supersonique, inaccessible avec un convergent seul. Que se passe-t-il donc si l'on abaisse la pression extérieure en dessous de $0{,}528\\,P\_0$&nbsp;? Rien, dans la tuyère&nbsp;: le col reste sonique, la pression en sortie reste égale à $P^\ast$ et le débit reste à sa valeur maximale,

<p>$$\begin{aligned}q_{m,\mathrm{max}} &amp;= A_s\,P_0\sqrt{\frac{\gamma}{r\,T_0}}\\ &amp;\quad\times\left(\frac{2}{\gamma + 1}\right)^{\frac{\gamma + 1}{2(\gamma - 1)}}.\end{aligned}$$</p>

La tuyère est dite **bloquée** (en anglais *choked*). Le gaz achève sa détente à l'extérieur, dans un jet qui s'évase et se contracte en cellules successives. Le débit ne dépend plus alors que des conditions du réservoir et de la section du col&nbsp;: un col sonique est un débitmètre précis, utilisé pour étalonner des compteurs de gaz. Pour de l'air à 1&nbsp;bar et 20&nbsp;°C, il passe au plus 23,6&nbsp;grammes par seconde et par centimètre carré de col.

### Pourquoi la pression extérieure n'a plus d'effet

Le gaz du réservoir «&nbsp;apprend&nbsp;» la valeur de la pression extérieure par des ondes de pression qui remontent la tuyère. Ces ondes se propagent à la vitesse $c$ **par rapport au gaz**&nbsp;; comme le gaz descend à la vitesse $v$, elles remontent à la vitesse $c - v$ par rapport à la tuyère. Au col sonique, $c - v = 0$&nbsp;: les ondes y font du surplace. Ce qui se passe en aval du col ne peut plus influencer l'amont&nbsp;; le débit, fixé par l'amont, ne change plus.

On croit parfois que le vide aspire. Les molécules ne sont pourtant jamais tirées&nbsp;: vider l'extérieur supprime seulement les chocs qui les repoussaient. Une fois que plus aucune nouvelle de l'extérieur ne remonte jusqu'au col, vider davantage ne supprime plus rien. Le débit n'est alors limité que par la vitesse à laquelle les billes du réservoir se présentent au col, c'est-à-dire par leur agitation&nbsp;: pour l'air, la formule du débit maximal s'écrit $q\_{m,\mathrm{max}} \approx 0{,}68\\,\rho\_0\\,a\_0\\,A\_s$, avec $a\_0 = \sqrt{r\\,T\_0}$.

<div class="dyn-fig">
<div class="fig-titre">Une tuyère convergente sur un réservoir</div>
<div class="tu-conv"></div>
<p class="dyn-cap">En haut, la tuyère vue en coupe (canal plan de hauteur proportionnelle à la section), entre le réservoir et l'extérieur. La teinte du gaz indique sa température, du plus chaud (orangé) au plus froid (bleu)&nbsp;; la densité des particules indique sa masse volumique. Les arcs bleus sont des ondes de pression émises à la sortie, qui remontent à la vitesse $c - v$. Au milieu, la pression le long de la tuyère, rapportée à celle du réservoir&nbsp;; le trait magenta est la pression extérieure. En bas, le débit en fonction de la pression extérieure&nbsp;: le tireté prolonge la formule de Saint-Venant et Wantzel sur la branche inaccessible. Les cellules du jet bloqué sont dessinées de façon schématique.</p>
</div>


## La tuyère de Laval

### Section et nombre de Mach

Pour aller au-delà de la vitesse du son, on ajoute après le col une partie qui s'élargit, le **divergent**&nbsp;: c'est la tuyère de Laval. Si le col est sonique et que le gaz poursuit son accélération, le débit $q\_m = j\\,A = j^\ast A^\ast$ (où $A^\ast$ est la section du col et $j^\ast$ la densité de flux qui y règne) fixe le nombre de Mach en chaque point.

<div class="bloc bloc-prop">
<div class="bloc-titre">Relation entre section et nombre de Mach</div>

<p>$$\frac{A}{A^\ast} = \frac{j^\ast}{j} = \frac{1}{M}\left(\frac{T^\ast}{T}\right)^{\frac{\gamma + 1}{2(\gamma - 1)}},$$</p>

où le rapport des températures se déduit du nombre de Mach&nbsp;:

<p>$$\frac{T^\ast}{T} = \frac{2}{\gamma + 1}\left(1 + \frac{\gamma - 1}{2}M^2\right).$$</p>

</div>

<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>

On écrit $j = \rho\\,v = \rho\\,c\\,M$. D'après la loi de Laplace et la définition de $c$, $\rho/\rho\_0 = (T/T\_0)^{1/(\gamma-1)}$ et $c/c\_0 = (T/T\_0)^{1/2}$, donc

<p>$$j = \rho_0\,c_0\,M\left(\frac{T}{T_0}\right)^{\frac{\gamma + 1}{2(\gamma - 1)}}.$$</p>

Le quotient de $j^\ast$ (valeur pour $M = 1$, où $T = T^\ast$) par $j$ donne la formule, et $T^\ast/T = (T^\ast/T\_0)(T\_0/T)$ se calcule avec les conditions critiques et la conservation de l'énergie.

</div>

À chaque rapport de sections supérieur à 1 correspondent deux nombres de Mach, l'un subsonique, l'autre supersonique. Pour l'air&nbsp;:

<div class="tableau-large">

| $A/A^\ast$ | solution<br>$M < 1$ | solution<br>$M > 1$ | $P/P\_0$<br>si $M > 1$ |
|:-:|:-:|:-:|:-:|
| 2 | 0,31 | 2,20 | 0,094 |
| 2,5 | 0,24 | 2,44 | 0,064 |
| 4 | 0,15 | 2,94 | 0,030 |
| 10 | 0,058 | 3,92 | 0,0073 |

</div>

La forme de la tuyère ne choisit pas entre les deux branches&nbsp;: c'est la pression extérieure qui décide.

### Les régimes de fonctionnement

Prenons une tuyère de rapport de sections $A\_s/A^\ast = 2{,}5$, et abaissons progressivement la pression extérieure. Cinq régimes se succèdent&nbsp;; les boutons de la figure mènent à chacun d'eux.

<div class="dyn-fig">
<div class="fig-titre">Une tuyère de Laval</div>
<div class="tu-laval"></div>
<p class="dyn-cap">Tuyère de rapport de sections 2,5, alimentée en air. Mêmes conventions que pour la tuyère convergente&nbsp;: teinte selon la température, densité des particules selon la masse volumique, arcs bleus pour les ondes de pression venues de la sortie. Le curseur est logarithmique. Sur le graphique de pression, les tiretés gris sont les deux branches isentropiques à col sonique, l'une subsonique, l'autre supersonique&nbsp;; le trait vertical magenta, dans la tuyère, est l'onde de choc. Les cellules du jet sont schématiques.</p>
</div>

1. **Venturi.** Pour une faible dépression ($P\_\mathrm{ext} > 0{,}961\\,P\_0$), l'écoulement reste subsonique partout&nbsp;: le gaz accélère jusqu'au col puis ralentit dans le divergent, qui fonctionne en diffuseur. Le débit croît quand $P\_\mathrm{ext}$ baisse.
2. **Choc dans le divergent.** À $P\_\mathrm{ext} = 0{,}961\\,P\_0$, le col devient sonique et le débit atteint son maximum. En dessous, le gaz devient supersonique après le col, mais la pression extérieure est encore trop haute pour qu'il sorte ainsi. Il est ramené brutalement en subsonique par une **onde de choc droite**, puis ralentit jusqu'à la sortie. Quand $P\_\mathrm{ext}$ baisse, le choc recule vers la sortie, qu'il atteint pour $P\_\mathrm{ext} = 0{,}435\\,P\_0$.
3. **Jet surdétendu.** Pour $0{,}064\\,P\_0 < P\_\mathrm{ext} < 0{,}435\\,P\_0$, l'écoulement est supersonique dans tout le divergent et le gaz sort à $M = 2{,}44$ et à la pression $0{,}064\\,P\_0$, plus basse que la pression extérieure. Des chocs obliques, à l'extérieur, le recompriment&nbsp;: le jet se pince.
4. **Tuyère adaptée.** À $P\_\mathrm{ext} = 0{,}064\\,P\_0$, le gaz sort exactement à la pression extérieure&nbsp;: le jet reste parallèle.
5. **Jet sous-détendu.** En dessous, le gaz sort à une pression plus haute que celle du milieu, et termine sa détente à l'extérieur en s'évasant.

Dans les trois derniers régimes, l'écoulement dans la tuyère ne dépend plus du tout de la pression extérieure&nbsp;: supersonique, il ne reçoit aucune information de l'aval.

### L'onde de choc droite

Un écoulement supersonique ne peut pas être «&nbsp;prévenu&nbsp;» progressivement qu'il doit finir à une pression plus élevée&nbsp;: les ondes de pression qui remontent de l'aval s'y accumulent en un front de quelques libres parcours moyens d'épaisseur, à travers lequel vitesse, pression et température sautent. Ce front est une onde de choc. Des billes rapides, volant presque en parallèle, y percutent une foule plus lente, et quelques chocs suffisent à transformer leur mouvement ordonné en agitation. On ne peut plus y négliger le frottement ni la conduction thermique, et le saut ne relève donc pas de la loi de Laplace. Mais la masse, la quantité de mouvement et l'énergie se conservent toujours d'un côté à l'autre, et cela suffit à trouver le saut.

<div class="bloc bloc-prop">
<div class="bloc-titre">Relation de Prandtl</div>

Les vitesses $v\_1$ et $v\_2$ du gaz de part et d'autre d'un choc droit vérifient

<p>$$v_1\,v_2 = c^{\ast 2},$$</p>

où $c^\ast$ est la vitesse du son au col sonique, la même des deux côtés. Si le gaz arrive à une vitesse supérieure à $c^\ast$, il repart à une vitesse inférieure.

</div>

<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>

Le choc est mince&nbsp;: la section y est la même des deux côtés. La masse, la quantité de mouvement et l'énergie s'écrivent

<p>$$\begin{gathered}\rho_1 v_1 = \rho_2 v_2 = j,\\ P_1 + \rho_1 v_1^2 = P_2 + \rho_2 v_2^2,\\ c_pT_1 + \frac{v_1^2}{2} = c_pT_2 + \frac{v_2^2}{2}.\end{gathered}$$</p>

La dernière relation dit que la température d'arrêt $T\_0$ est la même des deux côtés, donc aussi $c^\ast$. En la réécrivant avec $c^2 = (\gamma - 1)c\_pT$ et en l'évaluant au point sonique, on obtient pour chaque côté $c^2 = \frac{\gamma + 1}{2}c^{\ast 2} - \frac{\gamma - 1}{2}v^2$.

Divisons la conservation de la quantité de mouvement par $j$&nbsp;: $\dfrac{P\_1}{\rho\_1 v\_1} + v\_1 = \dfrac{P\_2}{\rho\_2 v\_2} + v\_2$. Comme $P/\rho = c^2/\gamma$, chaque membre vaut

<p>$$\frac{c^2}{\gamma\,v} + v = \frac{\gamma + 1}{2\gamma}\left(\frac{c^{\ast 2}}{v} + v\right).$$</p>

La fonction $v \mapsto c^{\ast 2}/v + v$ prend donc la même valeur en $v\_1$ et en $v\_2$. Si $v\_1 \neq v\_2$, la différence $c^{\ast 2}\left(\frac{1}{v\_1} - \frac{1}{v\_2}\right) = v\_2 - v\_1$ donne $v\_1 v\_2 = c^{\ast 2}$.

</div>

Le calcul autorise aussi le saut inverse, du subsonique vers le supersonique, mais l'entropie du gaz diminuerait à la traversée, ce que le second principe de la thermodynamique interdit. Un choc ne fait passer que du supersonique au subsonique, et il est irréversible&nbsp;: une partie de l'énergie du mouvement ordonné y retourne en agitation désordonnée. La pression d'arrêt du gaz, celle qu'il retrouverait si on le ralentissait sans choc, est plus faible après le choc qu'avant&nbsp;; il faudrait, pour le ramener en supersonique, un second col plus large que le premier. C'est ce que font les souffleries supersoniques, qui récupèrent ainsi une partie de la pression.


## Poussée et adaptation

Dans le cas général, le gaz sort de la tuyère de section de sortie $A\_s$ à une pression $P\_s$ qui peut différer de la pression ambiante $P\_\mathrm{ext}$. Un bilan de quantité de mouvement sur le gaz contenu dans le moteur donne la poussée

<p>$$F = q_m\,v_s + \left(P_s - P_\mathrm{ext}\right)A_s.$$</p>

Le premier terme est celui du début de la page. Le second vient de ce que, sur la section de sortie, le gaz qui s'échappe appuie avec la pression $P\_s$, alors que l'atmosphère appuie avec $P\_\mathrm{ext}$ sur tout le reste de la fusée.

Faut-il alors laisser le gaz sortir à haute pression pour profiter du second terme, ou le détendre davantage pour gagner en vitesse&nbsp;? Allongeons légèrement le divergent, de sorte que la section de sortie augmente de $\mathrm dA\_s$. L'anneau de paroi ajouté reçoit à l'intérieur les chocs du gaz, qui le poussent vers l'avant (pression $P\_s$), et à l'extérieur ceux de l'air ambiant, qui le poussent vers l'arrière (pression $P\_\mathrm{ext}$).

<div class="bloc bloc-prop">
<div class="bloc-titre">Tuyère adaptée</div>

Quand on allonge le divergent, la poussée varie de

<p>$$\mathrm dF = \left(P_s - P_\mathrm{ext}\right)\mathrm dA_s.$$</p>

Elle est maximale quand le gaz sort à la pression ambiante, $P\_s = P\_\mathrm{ext}$&nbsp;: la tuyère est dite **adaptée**.

</div>

<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>

On retrouve ce résultat à partir de l'expression de $F$. Le débit, fixé au col, ne change pas&nbsp;; la vitesse et la pression de sortie varient de $\mathrm dv\_s$ et $\mathrm dP\_s$, et

<p>$$\begin{aligned}\mathrm dF = {}&amp;q_m\,\mathrm dv_s + A_s\,\mathrm dP_s\\ &amp;+ \left(P_s - P_\mathrm{ext}\right)\mathrm dA_s.\end{aligned}$$</p>

L'équation d'Euler en sortie s'écrit $\rho\_s v\_s\\,\mathrm dv\_s = -\mathrm dP\_s$&nbsp;; en la multipliant par $A\_s$, $q\_m\\,\mathrm dv\_s = -A\_s\\,\mathrm dP\_s$. Les deux premiers termes se compensent.

Dans le divergent, $P\_s$ diminue quand $A\_s$ augmente. Tant que $P\_s > P\_\mathrm{ext}$, allonger augmente donc la poussée&nbsp;; au-delà, cela la diminue.

</div>

Or la pression ambiante varie pendant le vol, de 1&nbsp;bar au sol à presque rien dans le vide. Une tuyère de premier étage est un compromis&nbsp;: adaptée vers quelques kilomètres d'altitude, elle est surdétendue au décollage, ce qui produit les **disques de Mach** visibles dans le jet, et sous-détendue plus haut, où le jet s'évase largement. Une tuyère d'étage supérieur, qui ne fonctionne que dans le vide, est aussi longue que le permet la masse qu'on accepte d'y consacrer. Une tuyère trop surdétendue au sol est même dangereuse&nbsp;: le jet peut se décoller de la paroi de façon dissymétrique et soumettre la tuyère à des efforts latéraux.

<div class="encadre">
<div class="encadre-titre">Un ordre de grandeur</div>

Le moteur principal de la navette spatiale américaine brûlait de l'hydrogène et de l'oxygène, sous une pression de chambre d'environ 200&nbsp;bar, et sa tuyère avait un rapport de sections de 69. Prenons $T\_0 \approx 3\\,500$&nbsp;K, $\mathcal M \approx 13{,}5$&nbsp;g/mol et $\gamma \approx 1{,}2$&nbsp;: $v\_\mathrm{max} \approx 5{,}1$&nbsp;km/s. La relation entre section et nombre de Mach donne en sortie $M \approx 4{,}6$ et $P\_s/P\_0 \approx 10^{-3}$, d'où, par la conservation de l'énergie, $v\_s = v\_\mathrm{max}\sqrt{1 - (P\_s/P\_0)^{(\gamma - 1)/\gamma}} \approx 0{,}83\\,v\_\mathrm{max} \approx 4{,}2$&nbsp;km/s. La vitesse d'éjection mesurée dans le vide était d'environ 4,4&nbsp;km/s. L'écart tient aux approximations du modèle&nbsp;: les valeurs de $\gamma$ et de $\mathcal M$ sont approchées, et surtout, en se refroidissant dans la tuyère, une partie des molécules dissociées par la chaleur de la chambre se recombinent et libèrent de l'énergie, ce que le modèle à $\gamma$ constant ignore. La pression de sortie donnée par le modèle, environ 0,2&nbsp;bar, est plus basse que la pression atmosphérique au sol&nbsp;: au décollage, le jet est surdétendu.

</div>


## Un peu d'histoire

En 1839, Barré de Saint-Venant et Wantzel mesurent l'écoulement de l'air à travers un orifice et constatent que le débit cesse d'augmenter lorsque la pression aval descend en dessous d'environ la moitié de la pression amont. Le phénomène paraît d'abord indiquer une limite infranchissable&nbsp;: on ne saurait dépasser la vitesse du son dans un écoulement. Dans les années 1880, Hugoniot étudie l'écoulement des gaz dans les tubes et énonce la relation qui porte son nom, et l'ingénieur suédois Gustaf de Laval, cherchant à faire tourner plus vite ses turbines à vapeur, munit leurs injecteurs d'un divergent qui permet à la vapeur de dépasser la vitesse du son. Au début du XX<sup>e</sup> siècle, Aurel Stodola mesure la pression le long de tuyères de Laval et y observe des sauts brusques&nbsp;: les chocs. En 1915, Robert Goddard monte une tuyère de Laval sur ses fusées à poudre et voit la part de l'énergie chimique convertie en énergie cinétique du jet passer de 2&nbsp;% à plus de 60&nbsp;%. Les moteurs-fusées en sont presque tous équipés depuis.


## Sources

> Candel, S. *Mécanique des fluides*, Dunod (1995), chapitre sur les écoulements compressibles.<br>
 Anderson, J. D. *Modern Compressible Flow: With Historical Perspective*, 3<sup>e</sup> édition, McGraw-Hill (2003), chapitres 3 à 5.<br>
 Landau, L. et Lifchitz, E. *Mécanique des fluides*, Mir (1971), § 97 (écoulement dans un tuyau de section variable).<br>
 Sutton, G. P. et Biblarz, O. *Rocket Propulsion Elements*, 9<sup>e</sup> édition, Wiley (2017), chapitre 3.<br>
 Guyon, É., Hulin, J.-P. et Petit, L. *Hydrodynamique physique*, 3<sup>e</sup> édition, EDP Sciences / CNRS Éditions (2012).

<script src="/js/dynsys.js"></script>
<script src="/js/tuyere.js"></script>
<script src="/js/billes.js"></script>
