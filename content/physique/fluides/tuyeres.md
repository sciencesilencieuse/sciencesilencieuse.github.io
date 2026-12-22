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


## À quoi sert une tuyère

Une fusée avance en éjectant de la matière vers l'arrière. Si elle éjecte un débit massique $q\_m$ (en kilogrammes par seconde) à la vitesse $v\_s$, elle communique chaque seconde au gaz une quantité de mouvement $q\_m v\_s$&nbsp;; d'après le principe des actions réciproques, le gaz la pousse en retour avec une force

<p>$$F = q_m\,v_s.$$</p>

Pour un débit donné, la poussée est d'autant plus grande que le gaz sort vite. Dans la chambre de combustion, le gaz est très chaud (environ 3&nbsp;500&nbsp;K) mais presque immobile&nbsp;: ses molécules s'agitent à plusieurs kilomètres par seconde, dans toutes les directions, si bien que sa quantité de mouvement totale est nulle. Le rôle de la tuyère est de **convertir cette agitation désordonnée en un mouvement d'ensemble**, dirigé vers l'arrière. On verra qu'un gaz qui accélère se refroidit, et que c'est précisément son énergie thermique qui devient énergie cinétique.

<div class="schema"><div class="sch-wrap"><div class="sch-fig" style="--w:320px"><svg viewBox="0 0 320 155" role="img" aria-label="Coupe d'une tuyère de fusée : la chambre, le convergent qui se rétrécit, le col, puis le divergent qui s'évase."><defs><marker id="tu-c1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M1 1L9 5L1 9z" fill="#0B4F7C"/></marker><linearGradient id="tu-c2" x1="0" x2="1" y1="0" y2="0"><stop offset="0.2" stop-color="#F4AA84"/><stop offset="1" stop-color="#C4DEF2"/></linearGradient></defs><path d="M10 25L75 25C102 25 108 56 130 56C160 56 215 24 300 18L300 122C215 116 160 84 130 84C108 84 102 115 75 115L10 115Z" fill="url(#tu-c2)"/><path d="M10 25L75 25C102 25 108 56 130 56C160 56 215 24 300 18" fill="none" stroke="#334155" stroke-width="2.4"/><path d="M10 115L75 115C102 115 108 84 130 84C160 84 215 116 300 122" fill="none" stroke="#334155" stroke-width="2.4"/><line x1="10" y1="25" x2="10" y2="115" stroke="#334155" stroke-width="2.4"/><line x1="130" y1="50" x2="130" y2="90" stroke="#970E53" stroke-width="1.4" stroke-dasharray="4 3"/><line x1="38" y1="70" x2="52" y2="70" stroke="#0B4F7C" stroke-width="2.2" marker-end="url(#tu-c1)"/><line x1="114" y1="70" x2="146" y2="70" stroke="#0B4F7C" stroke-width="2.2" marker-end="url(#tu-c1)"/><line x1="222" y1="70" x2="290" y2="70" stroke="#0B4F7C" stroke-width="2.2" marker-end="url(#tu-c1)"/></svg><span class="sch-l" style="left:40.6%;top:22%;color:#970E53">col</span><span class="sch-l" style="left:12.5%;top:88%;color:#334155;font-size:0.9em">chambre</span><span class="sch-l" style="left:38%;top:88%;color:#334155;font-size:0.9em">convergent</span><span class="sch-l" style="left:72%;top:88%;color:#334155;font-size:0.9em">divergent</span></div></div><p class="schema-cap">Une tuyère de fusée en coupe. Le gaz accélère dans le <b>convergent</b>, passe le <b>col</b>, puis accélère encore dans le <b>divergent</b>. La teinte va du plus chaud (orangé) au plus froid (bleu), et la longueur des flèches augmente avec la vitesse.</p></div>

Une tuyère sert aussi dans les turbines à vapeur (et c'est d'ailleurs pour ces turbines que la tuyère a été inventée), dans les souffleries supersoniques, dans les réacteurs d'avions de chasse, ou dans les débitmètres à col sonique.


## Le modèle

### Hypothèses

On considère un gaz qui s'écoule dans un tube de section $A(x)$ variable, de l'abscisse $x$ amont vers l'aval. On fait les hypothèses suivantes, chacune avec sa justification.

- **L'écoulement est permanent**&nbsp;: une fois le moteur allumé, rien ne dépend plus du temps en un point donné.
- **Il est quasi unidimensionnel**&nbsp;: la section varie lentement le long du tube, et l'on admet qu'à chaque abscisse la vitesse $v$, la pression $P$, la masse volumique $\rho$ et la température $T$ ont la même valeur sur toute la section.
- **Il n'y a ni frottement ni échange de chaleur**&nbsp;: le gaz traverse une tuyère de fusée en une milliseconde environ, trop vite pour que la chaleur ait le temps de diffuser vers les parois, et la viscosité n'agit que dans une mince couche le long de celles-ci.
- **Le gaz est parfait**&nbsp;: $P = \rho\\,r\\,T$, où $r = R/\mathcal M$ est la constante des gaz parfaits divisée par la masse molaire $\mathcal M$ du gaz.

Le problème est alors le suivant&nbsp;: le gaz part d'un réservoir où il est au repos, à la pression $P\_0$ et à la température $T\_0$&nbsp;; connaissant la forme $A(x)$ du tube et la pression $P\_\mathrm{ext}$ du milieu dans lequel il débouche, que valent $v$, $P$, $\rho$ et $T$ en chaque point&nbsp;?

### Premier principe&nbsp;: la masse se conserve

En régime permanent, il ne s'accumule de gaz nulle part&nbsp;: la masse qui traverse une section par seconde est la même pour toutes les sections. Pendant une durée $\mathrm dt$, le gaz qui franchit la section $A$ occupe un cylindre de longueur $v\\,\mathrm dt$, donc de masse $\rho\\,A\\,v\\,\mathrm dt$.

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

- sur sa face amont, le gaz qui la précède la pousse vers l'aval avec la force $P\\,A$&nbsp;;
- sur sa face aval, le gaz qui la suit la repousse vers l'amont avec la force $(P + \mathrm dP)(A + \mathrm dA)$&nbsp;;
- les parois exercent une force perpendiculaire à elles-mêmes, dont la composante axiale vaut, au premier ordre, $P\\,\mathrm dA$ (la paroi est vue de face, le long de l'axe, sur l'anneau d'aire $\mathrm dA$ compris entre les deux sections).

La somme vaut, au premier ordre, $P\\,A - (P + \mathrm dP)(A + \mathrm dA) + P\\,\mathrm dA = -A\\,\mathrm dP$. La masse de la tranche est $\rho\\,A\\,\mathrm dx$, et son accélération est $v\\,\mathrm dv/\mathrm dx$, puisque pendant la durée $\mathrm dt = \mathrm dx/v$ qu'elle met à avancer de $\mathrm dx$, sa vitesse varie de $\mathrm dv$. La loi de Newton donne $\rho\\,A\\,\mathrm dx\cdot v\\,\mathrm dv/\mathrm dx = -A\\,\mathrm dP$.

<div class="bloc bloc-prop">
<div class="bloc-titre">Équation d'Euler le long du tube</div>

<p>$$\rho\,v\,\mathrm dv = -\mathrm dP.$$</p>

</div>

Le gaz accélère là où la pression diminue, et seulement là. Dans un convergent où le gaz accélère, la pression baisse donc de l'amont vers l'aval&nbsp;: c'est la différence entre la poussée de l'amont et celle de l'aval qui fait avancer chaque tranche plus vite.

Si $\rho$ est constante, cette relation s'intègre en $P + \tfrac12\rho v^2 = \text{constante}$&nbsp;: c'est le théorème de Bernoulli. Pour un gaz, $\rho$ dépend de $P$, et il faut savoir comment avant d'intégrer.

### Troisième principe&nbsp;: le gaz se comprime sans échanger de chaleur

Quand on comprime un gaz, on lui fournit du travail. S'il n'a pas le temps de céder de la chaleur, il s'échauffe, et sa pression augmente pour deux raisons à la fois&nbsp;: il est plus dense et il est plus chaud. La pression croît donc plus vite que la masse volumique. Une telle transformation, sans échange de chaleur ni frottement, est dite **adiabatique** et **réversible**.

Pour chiffrer cet effet, on note $c\_v$ l'énergie qu'il faut fournir à un kilogramme de gaz pour élever sa température d'un kelvin à volume constant, et $c\_p$ la même quantité à pression constante. La seconde est plus grande, car le gaz chauffé à pression constante se dilate et doit repousser ce qui l'entoure&nbsp;: pour un gaz parfait, $c\_p = c\_v + r$ (relation de Mayer). Leur rapport $\gamma = c\_p/c\_v$ vaut $7/5 = 1{,}4$ pour l'air, $5/3$ pour un gaz monoatomique, environ $1{,}2$ pour des gaz de combustion très chauds.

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

Un piston, au repos dans un tube rempli de gaz, se met à avancer à une petite vitesse $u$. Le gaz qui le touche avance avec lui et se comprime&nbsp;; il pousse à son tour le gaz situé devant, et ainsi de suite. À tout instant, une zone comprimée, en mouvement, est séparée du gaz encore au repos par un front qui avance à une vitesse $c$. Un son n'est rien d'autre qu'une succession de petites compressions et détentes de ce genre&nbsp;: $c$ est la **vitesse du son**.

<div class="schema"><div class="sch-wrap"><div class="sch-fig" style="--w:320px"><svg viewBox="0 0 320 150" role="img" aria-label="Un piston avance dans un tube rempli de gaz ; devant lui, une zone comprimée dont la frontière avance plus vite que le piston."><defs><marker id="tu-b1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M1 1L9 5L1 9z" fill="#0B4F7C"/></marker><marker id="tu-b2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M1 1L9 5L1 9z" fill="#970E53"/></marker></defs><rect x="52" y="36" width="138" height="68" fill="#F4D9E5"/><line x1="190" y1="36" x2="190" y2="104" stroke="#970E53" stroke-width="1.6" stroke-dasharray="4 3"/><line x1="8" y1="35" x2="312" y2="35" stroke="#334155" stroke-width="2.4"/><line x1="8" y1="105" x2="312" y2="105" stroke="#334155" stroke-width="2.4"/><line x1="8" y1="70" x2="42" y2="70" stroke="#4B5563" stroke-width="4"/><rect x="40" y="37" width="12" height="66" fill="#4B5563"/><line x1="96" y1="90" x2="146" y2="90" stroke="#0B4F7C" stroke-width="2.2" marker-end="url(#tu-b1)"/><line x1="190" y1="124" x2="232" y2="124" stroke="#970E53" stroke-width="2.2" marker-end="url(#tu-b2)"/></svg><span class="sch-l" style="left:38%;top:33%;color:#334155">$P+\mathrm dP$</span><span class="sch-l" style="left:38%;top:50%;color:#0B4F7C">$u$</span><span class="sch-l s" style="left:75%;top:82.7%;color:#970E53">$c$</span><span class="sch-l" style="left:78%;top:46.7%;color:#334155">$P$, au repos</span></div></div><p class="schema-cap">Le piston avance à la vitesse $u$&nbsp;; le gaz comprimé (en rose) avance avec lui, et la frontière de la zone comprimée progresse à la vitesse $c$.</p></div>

Le front avance d'autant plus vite que la pression réagit fortement à une compression, et d'autant plus lentement que le gaz à mettre en mouvement est dense. La sensibilité de la pression à la masse volumique, $\mathrm dP/\mathrm d\rho$, résume les deux effets.

<div class="bloc bloc-prop">
<div class="bloc-titre">Vitesse du son</div>

<p>$$c^2 = \frac{\mathrm dP}{\mathrm d\rho},$$</p>

la dérivée étant prise sans échange de chaleur. Pour un gaz parfait, la loi de Laplace donne $\mathrm dP/\mathrm d\rho = \gamma P/\rho = \gamma r T$, donc

<p>$$c = \sqrt{\gamma\,r\,T}.$$</p>

</div>

<div class="bloc bloc-preuve">
<div class="bloc-titre">Démonstration</div>

Soit $A$ la section du tube. Dans la zone comprimée, la masse volumique est $\rho + \mathrm d\rho$ et la pression $P + \mathrm dP$. Au bout d'une durée $t$&nbsp;:

- **masse**&nbsp;: le gaz initialement compris entre le piston et l'abscisse $c\\,t$, de masse $\rho\\,A\\,c\\,t$, occupe maintenant la longueur $(c - u)\\,t$&nbsp;; donc $(\rho + \mathrm d\rho)(c - u) = \rho\\,c$, soit au premier ordre $\rho\\,u = c\\,\mathrm d\rho$&nbsp;;
- **quantité de mouvement**&nbsp;: cette masse a acquis la vitesse $u$ sous l'effet de la force $A\\,\mathrm dP$ pendant la durée $t$&nbsp;; donc $\rho\\,A\\,c\\,t\\,u = A\\,\mathrm dP\\,t$, soit $\mathrm dP = \rho\\,c\\,u$.

En remplaçant $\rho\\,u$ par $c\\,\mathrm d\rho$ dans la seconde relation, $\mathrm dP = c^2\\,\mathrm d\rho$.

</div>

La vitesse $u$ du piston a disparu du résultat&nbsp;: fort ou faible, le son va à la même vitesse, qui ne dépend que du gaz et de sa température. Pour l'air à 20&nbsp;°C, $c \approx 343$&nbsp;m/s&nbsp;; pour les gaz de combustion d'hydrogène et d'oxygène à 3&nbsp;500&nbsp;K ($\mathcal M \approx 13{,}5$&nbsp;g/mol, $\gamma \approx 1{,}2$), $c \approx 1\\,600$&nbsp;m/s.

<div class="dyn-fig">
<div class="fig-titre">Un piston pousse l'air d'un tube</div>
<div class="tu-piston"></div>
<p class="dyn-cap">En haut, un tube de 1&nbsp;m rempli d'air&nbsp;: les traits verticaux suivent des tranches de gaz, la teinte indique la surpression (rose) ou la dépression (bleu). En bas, la surpression le long du tube. Le temps est ralenti 1&nbsp;000&nbsp;fois, et le piston va bien plus vite que l'air d'une onde sonore ordinaire pour que la compression se voie. L'animation applique la démonstration, qui suppose $u$ petit devant $c$&nbsp;: une poussée aussi forte enverrait en réalité un front un peu plus rapide (de 5&nbsp;% pour $u = 30$&nbsp;m/s dans l'air à 20&nbsp;°C). Le bouton «&nbsp;Calcul de Newton&nbsp;» ajoute le front qu'on obtiendrait si la compression se faisait à température constante, à la vitesse $c/\sqrt\gamma$.</p>
</div>

Newton avait fait le calcul en supposant la température constante, et trouvait 15&nbsp;% de moins que la vitesse mesurée. Laplace a compris en 1816 que les compressions et détentes d'une onde sonore sont trop rapides pour que la chaleur ait le temps de passer d'une zone à l'autre&nbsp;: il faut prendre $\mathrm dP/\mathrm d\rho$ sans échange de chaleur, ce qui ajoute le facteur $\gamma$.

### Une conséquence&nbsp;: le bilan d'énergie

Un gaz qui accélère gagne de l'énergie cinétique. Comme il ne reçoit pas de chaleur, il ne peut la prendre que sur son énergie thermique&nbsp;: **il se refroidit en accélérant**. Les deux derniers principes donnent la relation exacte entre sa vitesse et sa température.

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

La grandeur $c\_p T$ est l'enthalpie massique du gaz. Elle dépasse son énergie interne $c\_v T$ de $rT = P/\rho$, le travail que fournit le gaz qui suit pour pousser chaque kilogramme dans le tube.

La vitesse du gaz ne peut pas dépasser la valeur atteinte quand toute l'enthalpie est convertie, pour $T = 0$&nbsp;:

<p>$$v_\mathrm{max} = \sqrt{2\,c_p T_0}.$$</p>

Pour un réservoir d'air à 20&nbsp;°C, $v\_\mathrm{max} \approx 767$&nbsp;m/s&nbsp;; pour les gaz brûlés d'un moteur à hydrogène et oxygène, environ 5&nbsp;km/s. Comme $c\_p = \dfrac{\gamma}{\gamma - 1}\\,\dfrac{R}{\mathcal M}$, cette vitesse est proportionnelle à $\sqrt{T\_0/\mathcal M}$&nbsp;: les moteurs-fusées ont intérêt à brûler leurs ergols à haute température et à éjecter des gaz légers.

### Le nombre de Mach suffit à décrire l'état du gaz

On compare la vitesse du gaz à celle du son au même endroit&nbsp;: leur rapport $M = v/c$ est le **nombre de Mach**. L'écoulement est **subsonique** si $M < 1$, **supersonique** si $M > 1$. Ce nombre compare aussi deux énergies&nbsp;: $v^2$ mesure l'énergie cinétique du mouvement d'ensemble, et $c^2$, proportionnel à $T$, l'énergie thermique. Leur somme étant fixée par le réservoir, connaître leur rapport suffit à trouver chacune d'elles, puis tout l'état du gaz.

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

La raison tient à l'équation d'Euler. Pour accroître la vitesse de $\mathrm dv$, il faut une chute de pression $\rho\\,v\\,\mathrm dv$, proportionnelle à la vitesse déjà acquise&nbsp;: l'énergie cinétique $v^2/2$ augmente de $v\\,\mathrm dv$, et un gaz rapide coûte plus cher à accélérer encore. Le gaz se détend en proportion de cette chute de pression. Au-delà de la vitesse du son, il se dilate plus vite qu'il n'accélère.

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

Dans la première ligne, on retrouve l'effet Venturi&nbsp;: un rétrécissement accélère le gaz et fait baisser sa pression, un élargissement (un **diffuseur**) le ralentit et convertit son énergie cinétique en enthalpie. Dans la seconde, c'est l'inverse&nbsp;: un gaz supersonique qui entre dans une section plus large se détend tellement que, malgré l'élargissement, il doit accélérer pour faire passer le débit.

### Le col

Pour amener un gaz du repos à une vitesse supersonique, il faut donc un tube qui se rétrécit tant que $M < 1$ et s'élargit dès que $M > 1$. Le passage par $M = 1$ ne peut se produire qu'à l'endroit où la section cesse de diminuer pour se mettre à augmenter.

<div class="bloc bloc-prop">
<div class="bloc-titre">Le col est le seul passage possible</div>

Si un gaz qui accélère continûment passe de $M < 1$ à $M > 1$, il atteint $M = 1$ en un point où $\mathrm dA = 0$, à une section minimale&nbsp;: le **col**. Réciproquement, au col, soit $M = 1$, soit $\mathrm dv = 0$&nbsp;: la vitesse y est maximale si l'écoulement est subsonique, minimale s'il est supersonique.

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

Un écoulement supersonique ne peut pas être «&nbsp;prévenu&nbsp;» progressivement qu'il doit finir à une pression plus élevée&nbsp;: les ondes de pression qui remontent de l'aval s'y accumulent en un front de quelques libres parcours moyens d'épaisseur, à travers lequel vitesse, pression et température sautent. Ce front est une onde de choc. On ne peut plus y négliger le frottement ni la conduction thermique, et le saut ne relève donc pas de la loi de Laplace. Mais la masse, la quantité de mouvement et l'énergie se conservent toujours d'un côté à l'autre, et cela suffit à trouver le saut.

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

Faut-il alors laisser le gaz sortir à haute pression pour profiter du second terme, ou le détendre davantage pour gagner en vitesse&nbsp;? Allongeons légèrement le divergent, de sorte que la section de sortie augmente de $\mathrm dA\_s$. L'anneau de paroi ajouté est poussé vers l'avant par le gaz, à la pression $P\_s$, et vers l'arrière par l'atmosphère, à la pression $P\_\mathrm{ext}$.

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
