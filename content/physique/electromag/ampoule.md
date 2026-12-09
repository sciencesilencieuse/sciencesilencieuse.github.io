+++
title = "Allumer l'ampoule"
date = 2026-12-08T11:00:00+01:00
weight = 4
csscommun = ["maths.css", "dyn.css"]
+++

<style>
.bloc-def > .bloc-titre::before { content: "Définition ("; }
.bloc-prop > .bloc-titre::before { content: "Propriété ("; }
.bloc-theo > .bloc-titre::before { content: "Théorème ("; }
.bloc-titre::after { content: ")"; }
.bloc-sans-genre > .bloc-titre::before, .bloc-sans-genre > .bloc-titre::after { content: ""; }
.tableau-large { overflow-x: auto; }
.tableau-large table { width: auto; min-width: 22rem; margin: 0 auto; }
mjx-container[display="true"] { max-width: 100%; overflow-x: auto; overflow-y: hidden; }
#body-inner { counter-reset: sec; }
#body-inner h2 { counter-increment: sec; }
#body-inner h2::before
{
    content: counter(sec);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 1.55em;
    height: 1.55em;
    margin-right: 0.55em;
    border-radius: 50%;
    background: #970E53;
    color: #fff;
    font-size: 0.62em;
    font-weight: 600;
    line-height: 1;
    vertical-align: 0.18em;
}
@media (max-width: 480px)
{
    #body-inner .anchor { display: none; }
}
</style>

# Quand l'ampoule s'allume-t-elle&nbsp;?

Une pile, un interrupteur et une ampoule sont placés à $d = 1\\,\mathrm m$ les uns des autres. Ils sont reliés par deux longues lignes à deux fils, de longueur $\ell \approx 3\times10^{8}\\,\mathrm m$ chacune, soit une seconde de trajet pour la lumière, repliées sur elles-mêmes. On ferme l'interrupteur à l'instant $t = 0$. **Au bout de combien de temps l'ampoule s'allume-t-elle&nbsp;?**

<div class="schema"><div class="sch-wrap"><div class="sch-card" style="--w:452px"><p class="sch-h">Le montage</p><div class="sch-fig" style="--w:474px"><svg viewBox="-16 0 452 164" role="img" aria-label="Deux très longues lignes bifilaires en série : la pile est sur un conducteur et l'ampoule sur l'autre, au milieu, à une distance d"><path d="M204 46 H32 Q24 46 24 54 V96 Q24 104 32 104 H201" fill="none" stroke="#64748B" stroke-width="2.4" stroke-linecap="butt" stroke-linejoin="round"/><path d="M215 46 H388 Q396 46 396 54 V96 Q396 104 388 104 H219" fill="none" stroke="#64748B" stroke-width="2.4" stroke-linecap="butt" stroke-linejoin="round"/><rect x="91" y="40" width="10" height="12" fill="#fff"/><line x1="90" y1="53" x2="95" y2="39" stroke="#64748B" stroke-width="1.6"/><line x1="97" y1="53" x2="102" y2="39" stroke="#64748B" stroke-width="1.6"/><rect x="91" y="98" width="10" height="12" fill="#fff"/><line x1="90" y1="111" x2="95" y2="97" stroke="#64748B" stroke-width="1.6"/><line x1="97" y1="111" x2="102" y2="97" stroke="#64748B" stroke-width="1.6"/><rect x="319" y="40" width="10" height="12" fill="#fff"/><line x1="318" y1="53" x2="323" y2="39" stroke="#64748B" stroke-width="1.6"/><line x1="325" y1="53" x2="330" y2="39" stroke="#64748B" stroke-width="1.6"/><rect x="319" y="98" width="10" height="12" fill="#fff"/><line x1="318" y1="111" x2="323" y2="97" stroke="#64748B" stroke-width="1.6"/><line x1="325" y1="111" x2="330" y2="97" stroke="#64748B" stroke-width="1.6"/><line x1="204" y1="40" x2="204" y2="52" stroke="#64748B" stroke-width="2.4"/><line x1="215" y1="34" x2="215" y2="58" stroke="#64748B" stroke-width="2.4"/><circle cx="210" cy="104" r="9" fill="#FBE9CB" stroke="#B8680A" stroke-width="2"/><line x1="203.6" y1="97.6" x2="216.4" y2="110.4" stroke="#B8680A" stroke-width="1.6"/><line x1="203.6" y1="110.4" x2="216.4" y2="97.6" stroke="#B8680A" stroke-width="1.6"/><line x1="24" y1="148" x2="196" y2="148" stroke="#970E53" stroke-width="1.5"/><line x1="24" y1="144" x2="24" y2="152" stroke="#970E53" stroke-width="1.5"/><line x1="196" y1="144" x2="196" y2="152" stroke="#970E53" stroke-width="1.5"/><line x1="224" y1="148" x2="396" y2="148" stroke="#970E53" stroke-width="1.5"/><line x1="224" y1="144" x2="224" y2="152" stroke="#970E53" stroke-width="1.5"/><line x1="396" y1="144" x2="396" y2="152" stroke="#970E53" stroke-width="1.5"/><line x1="410" y1="52" x2="410" y2="98" stroke="#970E53" stroke-width="1.5"/><polygon points="410,46 406.8,53 413.2,53" fill="#970E53"/><polygon points="410,104 406.8,97 413.2,97" fill="#970E53"/></svg><span class="sch-l" style="left:50.00%;top:9.76%;color:#64748B">pile et interrupteur</span><span class="sch-l" style="left:50.00%;top:78.05%;color:#B8680A">ampoule</span><span class="sch-l" style="left:97.35%;top:45.73%;color:#970E53">$d$</span><span class="sch-l" style="left:27.88%;top:90.24%;color:#970E53"><span style="background:#fff;padding:0 .3em">$\ell$</span></span><span class="sch-l" style="left:72.12%;top:90.24%;color:#970E53"><span style="background:#fff;padding:0 .3em">$\ell$</span></span></div><p class="sch-n">deux lignes en épingle à cheveux,<br>fermées à leurs extrémités lointaines</p></div></div><p class="schema-cap">Deux longues lignes bifilaires, bout à bout. Au centre, la pile (avec son interrupteur) est sur le conducteur du haut et l'ampoule sur celui du bas, à la distance $d$ l'une de l'autre. Aux extrémités lointaines, les deux conducteurs de chaque ligne sont reliés.</p></div>

Une première réponse vient à l'esprit&nbsp;: le courant doit suivre les fils, et un signal qui va de la pile à l'ampoule en suivant les fils parcourt $2\ell$, ce qui prend $2\ell/c \approx 2\\,\mathrm s$. Dans la vidéo [«&nbsp;The Big Misconception About Electricity&nbsp;»](https://www.youtube.com/watch?v=bHIhgxav9LY), qui a popularisé le problème, Veritasium donne une autre réponse&nbsp;: l'ampoule s'allume au bout de $d/c \approx 3{,}3\\,\mathrm{ns}$, le temps que met la lumière pour aller directement de la pile à l'ampoule.

Les deux réponses contiennent une part de vérité&nbsp;: l'ampoule reçoit bien une tension dès $d/c$, mais le courant qui la traverse n'est alors qu'une fraction de sa valeur finale, et elle ne brille normalement qu'au bout d'un temps de l'ordre de $2\ell/c$.

Pour le montrer, on procède pas à pas. La section 1 précise ce que signifie «&nbsp;s'allumer&nbsp;» pour les électrons du filament&nbsp;: il faut un champ électrique dans le filament. Les sections 2 et 3 étudient comment une tension et un courant se propagent le long de deux fils, et ce qui se passe quand ils atteignent une extrémité. La section 4 applique ces résultats à un montage où la réponse ne fait pas de doute, la section 5 à celui de l'énoncé. La section 6 décrit une simulation numérique des équations de Maxwell, qui ne suppose rien sur la forme du circuit&nbsp;: elle donne la réponse complète et permet d'étudier d'autres géométries.

## Ce qu'il faut pour qu'une ampoule s'allume

### Les électrons du filament

Le filament est un fil métallique très fin, de longueur $\ell\_f$ et de section $S$. Il contient des électrons de conduction, en nombre $n \approx 10^{29}$ par mètre cube, libres de se déplacer dans le métal. Sans aucun champ électrique, ils s'agitent à grande vitesse (de l'ordre de $\pu{E6 m*s-1}$) en rebondissant sur les ions du réseau&nbsp;: ces mouvements sont désordonnés et ne transportent aucun courant en moyenne.

Plaçons un champ électrique $\vec E$ dans le filament. Entre deux collisions, un électron de charge $-e$ est accéléré par la force $-e\vec E$&nbsp;; la collision suivante lui fait perdre la vitesse supplémentaire ainsi gagnée, qu'il cède au réseau. Si la durée moyenne entre deux collisions est $\tau$, la vitesse moyenne acquise en plus de l'agitation, appelée **vitesse de dérive**, vaut (modèle de Drude)

$$\vec v\_d = -\frac{e\tau}{m}\\,\vec E ,$$

où $m$ est la masse de l'électron. La densité de courant est alors $\vec\jmath = -ne\\,\vec v\_d = \gamma\\,\vec E$ avec $\gamma = ne^2\tau/m$&nbsp;: c'est la loi d'Ohm locale, $\gamma$ étant la conductivité du métal. La durée $\tau$ est de l'ordre de $10^{-14}\\,\mathrm s$&nbsp;: la vitesse de dérive s'établit en un temps de cet ordre, c'est-à-dire instantanément à l'échelle de la nanoseconde. À chaque instant, **le courant dans le filament suit le champ électrique qu'il contient**.

Pour un filament uniforme, le champ vaut $E = \Delta V/\ell\_f$, où $\Delta V$ est la différence de potentiel entre ses bornes (la tension $u$ du filament), et l'intensité $i = \jmath\\,S$ vaut $\gamma S\\,\Delta V/\ell\_f$, soit

$$u = R\\,i \qquad\text{avec}\qquad R = \frac{\ell\_f}{\gamma S}.$$

Chaque électron cède au réseau l'énergie gagnée entre deux collisions, si bien que le filament reçoit la puissance volumique $\vec\jmath\cdot\vec E$, soit au total $R\\,i^2 = u^2/R$. Cette puissance échauffe le filament jusqu'à l'incandescence&nbsp;: l'ampoule est d'autant plus brillante que les électrons du filament ont une grande vitesse de dérive.

Les électrons qui se mettent en mouvement dans le filament y étaient déjà. Aucun électron n'a besoin de venir de la pile, et la vitesse de dérive elle-même (de l'ordre de $10^{-4}\\,\mathrm{m\\,s^{-1}}$ pour un ampère dans un fil de cuivre d'un millimètre carré) est sans rapport avec la durée cherchée. Ce qui doit atteindre le filament, c'est un **champ électrique**, donc une **tension $u$ aux bornes de l'ampoule**&nbsp;: l'ampoule s'allume à l'instant où cette tension apparaît, et sa brillance est proportionnelle à $u^2$.

### D'où vient le champ électrique du filament&nbsp;?

Avant la fermeture de l'interrupteur, tout le circuit est à l'équilibre&nbsp;: chaque conducteur est équipotentiel et il n'y a pas de champ dans le filament. À la fermeture, la pile impose une tension $U$ entre ses bornes. Des charges se déplacent alors sur les conducteurs, et le champ dans le filament résulte de la répartition de ces charges (loi de Coulomb) et de la variation du champ magnétique (loi de Faraday).

La difficulté est que cette modification se propage. Une charge qui se déplace n'agit sur une autre charge, située à la distance $r$, qu'au bout du temps $r/c$. L'information peut donc suivre deux chemins&nbsp;: directement à travers l'espace (la pile est à $1\\,\mathrm m$ de l'ampoule&nbsp;: $3{,}3\\,\mathrm{ns}$), ou par le déplacement de charges le long des fils, dont la tension et le courant se propagent à une certaine vitesse. Il faut donc d'abord comprendre comment une tension et un courant se propagent le long d'une paire de fils.

## La tension et le courant le long de deux fils

### Définitions

Considérons deux fils parallèles, de rayon $a$, séparés de la distance $d \gg a$. Dans le montage de l'énoncé, cet écart est aussi la distance entre la pile et l'ampoule. On repère un point par son abscisse $x$ le long des fils.

<div class="schema"><div class="sch-wrap"><div class="sch-card" style="--w:330px"><p class="sch-h">Une ligne à deux fils</p><div class="sch-fig" style="--w:330px"><svg viewBox="0 0 320 200" role="img" aria-label="Deux fils parallèles : tension entre les fils en un point, intensité dans le fil du haut et dans celui du bas, charges linéiques opposées"><line x1="20" y1="50" x2="300" y2="50" stroke="#64748B" stroke-width="2.2" stroke-linecap="round"/><line x1="20" y1="150" x2="300" y2="150" stroke="#64748B" stroke-width="2.2" stroke-linecap="round"/><path d="M48.8 38H55.2M52 34.8V41.2" fill="none" stroke="#DC2626" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M48.8 162H55.2" fill="none" stroke="#1D4ED8" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M94.8 38H101.2M98 34.8V41.2" fill="none" stroke="#DC2626" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M94.8 162H101.2" fill="none" stroke="#1D4ED8" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M140.8 38H147.2M144 34.8V41.2" fill="none" stroke="#DC2626" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M140.8 162H147.2" fill="none" stroke="#1D4ED8" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M244.8 38H251.2M248 34.8V41.2" fill="none" stroke="#DC2626" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M244.8 162H251.2" fill="none" stroke="#1D4ED8" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M284.8 38H291.2M288 34.8V41.2" fill="none" stroke="#DC2626" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M284.8 162H291.2" fill="none" stroke="#1D4ED8" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><line x1="50" y1="66" x2="106.5" y2="66.0" stroke="#64748B" stroke-width="1.4" stroke-linecap="butt"/><polygon points="112.0,66.0 106.0,69.2 106.0,62.8" fill="#64748B"/><line x1="112" y1="134" x2="55.5" y2="134.0" stroke="#64748B" stroke-width="1.4" stroke-linecap="butt"/><polygon points="50.0,134.0 56.0,130.8 56.0,137.2" fill="#64748B"/><line x1="196" y1="14" x2="196" y2="42" stroke="#64748B" stroke-width="1" stroke-linecap="round" stroke-dasharray="3 3"/><line x1="196" y1="158" x2="196" y2="188" stroke="#64748B" stroke-width="1" stroke-linecap="round" stroke-dasharray="3 3"/><line x1="196" y1="142" x2="196.0" y2="64.0" stroke="#0B4F7C" stroke-width="1.6" stroke-linecap="butt"/><polygon points="196.0,58.0 199.4,64.5 192.6,64.5" fill="#0B4F7C"/><line x1="192" y1="50" x2="200" y2="50" stroke="#0B4F7C" stroke-width="1.2" stroke-linecap="round"/><line x1="192" y1="150" x2="200" y2="150" stroke="#0B4F7C" stroke-width="1.2" stroke-linecap="round"/><line x1="238" y1="186" x2="294.5" y2="186.0" stroke="#64748B" stroke-width="1.2" stroke-linecap="butt"/><polygon points="300.0,186.0 294.0,189.0 294.0,183.0" fill="#64748B"/></svg><span class="sch-l" style="left:30.63%;top:11.00%;color:#DC2626">$+\lambda$</span><span class="sch-l" style="left:30.63%;top:89.00%;color:#1D4ED8">$-\lambda$</span><span class="sch-l" style="left:25.31%;top:41.00%;color:#64748B">$i(x,t)$</span><span class="sch-l" style="left:25.31%;top:59.00%;color:#64748B">$-i(x,t)$</span><span class="sch-l" style="left:61.25%;top:3.00%;color:#64748B">$x$</span><span class="sch-l s" style="left:63.75%;top:50.00%;color:#0B4F7C">$u(x,t)$</span><span class="sch-l" style="left:96.88%;top:93.00%;color:#64748B">$x$</span></div><p class="sch-n">grandeurs à l'abscisse <i>x</i> et à l'instant <i>t</i></p></div></div><p class="schema-cap">Les deux fils sont parallèles, séparés de $d$. À l'abscisse $x$, la tension $u$ est la différence entre le potentiel du fil du haut et celui du fil du bas&nbsp;; l'intensité $i$ est celle du courant dans le fil du haut, compté positivement vers la droite&nbsp;; le fil du bas porte $-i$. Les charges par unité de longueur des deux fils sont opposées.</p></div>

- **La différence de potentiel** $\Delta V(x,t) = V\_{\mathrm{haut}} - V\_{\mathrm{bas}}$ est la différence entre le potentiel du fil du haut et celui du fil du bas, mesurés au même endroit $x$. C'est ce qu'indiquerait un voltmètre dont les deux bornes touchent les fils en face l'un de l'autre&nbsp;; on l'écrit $\Delta V = \int \vec E\cdot\mathrm d\vec\ell$ le long du segment qui joint le fil du haut au fil du bas. On l'appelle **tension** de la ligne et on la note $u(x,t) = \Delta V(x,t)$ dès qu'on s'intéresse à son rôle dans le circuit. Sur les schémas, la tension se représente par une flèche dirigée vers le potentiel le plus élevé, ici vers le fil du haut lorsque $u > 0$. Elle dépend de $x$ et de $t$ et se note en minuscule&nbsp;; la majuscule $U$ désigne la tension constante de la pile.
- **L'intensité** $i(x,t)$ est celle du courant dans le fil du haut, comptée positivement vers les $x$ croissants.
- **Les charges.** Le fil du haut porte la charge $\lambda(x,t)$ par unité de longueur.

On suppose que le fil du bas porte le courant opposé $-i$ et la charge opposée $-\lambda$. La section 6 examine ce que devient cette hypothèse.

### Deux relations pour deux fils parallèles

**Les charges et la tension.** Un fil portant la charge $\lambda$ par unité de longueur crée à la distance $r$ le champ $\lambda/(2\pi\varepsilon\_0 r)$ (théorème de Gauss). Entre les deux fils, les champs des deux fils s'ajoutent, et en intégrant de $r = a$ à $r \approx d$ on trouve la différence de potentiel

$$\Delta V = \frac{\lambda}{\pi\varepsilon\_0}\ln\frac{d}{a}, \qquad\text{soit}\qquad \lambda = \Gamma\\,u \quad\text{avec}\quad \Gamma = \frac{\pi\varepsilon\_0}{\ln(d/a)}.$$

$\Gamma$ est la **capacité linéique** de la paire de fils (en farads par mètre)&nbsp;: la capacité d'un condensateur dont les armatures sont les fils vaut $\Gamma$ par mètre de longueur.

**Le courant et le flux magnétique.** Un fil parcouru par le courant $i$ crée à la distance $r$ le champ magnétique $\mu\_0 i/(2\pi r)$ (théorème d'Ampère). Entre les fils, les champs des deux fils, parcourus par $i$ et $-i$, s'ajoutent, et le flux du champ magnétique à travers une bande de longueur $1\\,\mathrm m$ comprise entre les fils vaut

$$\Phi' = \frac{\mu\_0\\,i}{\pi}\ln\frac{d}{a} = \Lambda\\,i \qquad\text{avec}\qquad \Lambda = \frac{\mu\_0}{\pi}\ln\frac{d}{a}.$$

$\Lambda$ est l'**inductance linéique** (en henrys par mètre). Le produit des deux constantes ne dépend pas de la géométrie&nbsp;: $\Lambda\Gamma = \mu\_0\varepsilon\_0 = 1/c^2$. Pour $d = 1\\,\mathrm m$ et $a = 1\\,\mathrm{mm}$, $\ln(d/a) = 6{,}9$, $\Gamma \approx 4\\,\mathrm{pF\\,m^{-1}}$ et $\Lambda \approx 2{,}8\\,\mathrm{\mu H\\,m^{-1}}$.

### Un front qui se propage

Appliquons brusquement une tension à l'entrée des fils, en $x = 0$ et à $t = 0$. On suppose que la région perturbée est limitée par un **front** qui avance vers les $x$ croissants à la vitesse $v$&nbsp;: derrière le front, la tension $u$ et l'intensité $i$ sont uniformes&nbsp;; devant, il n'y a rien. Deux lois relient $u$, $i$ et $v$.

**Conservation de la charge.** Pendant la durée $\Delta t$, le front avance de $v\\,\Delta t$. Sur cette longueur, les fils se chargent&nbsp;: la charge du fil du haut est $\lambda\\,v\\,\Delta t = \Gamma\\,u\\,v\\,\Delta t$. Elle a été apportée par le courant $i$, qui transporte la charge $i\\,\Delta t$ pendant $\Delta t$. Donc

$$i = \Gamma\\,v\\,u. \tag{1}$$

<div class="schema"><div class="sch-card" style="--w:330px"><div class="sch-fig" style="--w:330px"><svg viewBox="0 0 320 188" role="img" aria-label="Boucle de Faraday à cheval sur le front d'une impulsion : à gauche du front règnent la tension et le champ magnétique, à droite rien"><rect x="30" y="52" width="146" height="74" fill="#E6EEF7"/><rect x="176" y="52" width="28" height="74" fill="#FBE9CB"/><line x1="176" y1="42" x2="176" y2="136" stroke="#64748B" stroke-width="1" stroke-linecap="round" stroke-dasharray="3 3"/><line x1="204" y1="42" x2="204" y2="136" stroke="#970E53" stroke-width="1.1" stroke-linecap="round" stroke-dasharray="4 3"/><path d="M304 52H30V85.5" fill="none" stroke="#64748B" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M304 126H30V92.5" fill="none" stroke="#64748B" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><line x1="21" y1="85.5" x2="39" y2="85.5" stroke="#64748B" stroke-width="1.8" stroke-linecap="round"/><line x1="25" y1="92.5" x2="35" y2="92.5" stroke="#64748B" stroke-width="1.8" stroke-linecap="round"/><rect x="84" y="38" width="168" height="102" rx="9" fill="none" stroke="#006C65" stroke-width="1.2" stroke-dasharray="5 4"/><polygon points="142,38 134,34.4 134,41.6" fill="#006C65"/><polygon points="84,81.0 80.4,89.0 87.6,89.0" fill="#006C65"/><line x1="46" y1="28" x2="70.5" y2="28.0" stroke="#64748B" stroke-width="1.2" stroke-linecap="butt"/><polygon points="76.0,28.0 70.0,31.0 70.0,25.0" fill="#64748B"/><line x1="76" y1="150" x2="51.5" y2="150.0" stroke="#64748B" stroke-width="1.2" stroke-linecap="butt"/><polygon points="46.0,150.0 52.0,147.0 52.0,153.0" fill="#64748B"/><line x1="104" y1="118" x2="104.0" y2="66.0" stroke="#0B4F7C" stroke-width="1.5" stroke-linecap="butt"/><polygon points="104.0,60.0 107.3,66.5 100.7,66.5" fill="#0B4F7C"/><circle cx="52" cy="107.0" r="5.5" fill="#fff" stroke="#B8680A" stroke-width="1.2"/><line x1="48.59" y1="103.59" x2="55.41" y2="110.41" stroke="#B8680A" stroke-width="1.2" stroke-linecap="round"/><line x1="48.59" y1="110.41" x2="55.41" y2="103.59" stroke="#B8680A" stroke-width="1.2" stroke-linecap="round"/><circle cx="140" cy="107.0" r="5.5" fill="#fff" stroke="#B8680A" stroke-width="1.2"/><line x1="136.59" y1="103.59" x2="143.41" y2="110.41" stroke="#B8680A" stroke-width="1.2" stroke-linecap="round"/><line x1="136.59" y1="110.41" x2="143.41" y2="103.59" stroke="#B8680A" stroke-width="1.2" stroke-linecap="round"/><circle cx="190" cy="107.0" r="5.5" fill="#fff" stroke="#B8680A" stroke-width="1.2"/><line x1="186.59" y1="103.59" x2="193.41" y2="110.41" stroke="#B8680A" stroke-width="1.2" stroke-linecap="round"/><line x1="186.59" y1="110.41" x2="193.41" y2="103.59" stroke="#B8680A" stroke-width="1.2" stroke-linecap="round"/><line x1="176" y1="152" x2="204" y2="152" stroke="#B8680A" stroke-width="1.2" stroke-linecap="round"/><line x1="176" y1="148" x2="176" y2="156" stroke="#B8680A" stroke-width="1.2" stroke-linecap="round"/><line x1="204" y1="148" x2="204" y2="156" stroke="#B8680A" stroke-width="1.2" stroke-linecap="round"/></svg><span class="sch-l" style="left:11.25%;top:14.89%;color:#64748B">$i$</span><span class="sch-l" style="left:10.31%;top:79.79%;color:#64748B">$-i$</span><span class="sch-l s" style="left:35.00%;top:39.89%;color:#0B4F7C">$u$</span><span class="sch-l s" style="left:19.38%;top:56.91%;color:#B8680A">$\vec B$</span><span class="sch-l" style="left:86.88%;top:47.34%;color:#64748B">$0$</span><span class="sch-l e" style="left:53.44%;top:14.89%;color:#64748B">$t$</span><span class="sch-l s" style="left:65.31%;top:14.89%;color:#970E53">$t+\Delta t$</span><span class="sch-l" style="left:59.38%;top:89.36%;color:#B8680A">$v\,\Delta t$</span></div></div><p class="schema-cap">Une boucle (pointillés verts, orientée dans le sens des aiguilles d'une montre) enjambe le front&nbsp;; les pointillés gris et roses sont les positions du front en $t$ et en $t+\Delta t$ (il avance de $v\,\Delta t$ pendant $\Delta t$). Derrière le front, la tension entre les fils est $u$ et le champ magnétique (⊗) est présent&nbsp;; devant, il n'y a ni tension ni champ. En $\Delta t$, la zone orange est envahie par le champ magnétique et s'ajoute au flux à travers la boucle.</p></div>

**Loi de Faraday.** Considérons la boucle rectangulaire de la figure ci-dessus, à cheval sur le front, orientée dans le sens des aiguilles d'une montre (flèche verte). Par la règle de la main droite, sa normale est dirigée vers l'arrière de la page, comme le champ magnétique $\vec B$ (⊗)&nbsp;: le flux $\Phi$ de $\vec B$ à travers la boucle est positif. Le champ électrique est nul dans les fils parfaits et devant le front&nbsp;; seul le côté de la boucle situé derrière le front contribue à sa circulation. Ce côté est parcouru du fil du bas vers le fil du haut, alors que le champ électrique va du fil du haut, au potentiel le plus élevé, vers le fil du bas. La circulation de $\vec E$ le long de la boucle, qui est la force électromotrice $e$ de la boucle, vaut donc

$$e = \oint \vec E\cdot\mathrm d\vec\ell = V\_{\mathrm{bas}} - V\_{\mathrm{haut}} = -\Delta V = -u.$$

La loi de Faraday l'égale à l'opposé de la variation par unité de temps du flux&nbsp;: $e = -\mathrm d\Phi/\mathrm dt$. Pendant $\Delta t$, le champ magnétique envahit la zone orange, de longueur $v\\,\Delta t$, où le flux par unité de longueur est $\Lambda i$&nbsp;: le flux augmente de $\Lambda\\,i\\,v\\,\Delta t$, soit $\mathrm d\Phi/\mathrm dt = \Lambda\\,i\\,v$. Les deux signes moins se simplifient&nbsp;:

$$u = \Lambda\\,v\\,i. \tag{2}$$

Le signe moins de la loi de Faraday est celui de la loi de Lenz&nbsp;: le flux entrant augmente, et le champ électrique tend à faire circuler les charges dans le sens trigonométrique, ce qui créerait un champ magnétique sortant, opposé à cette augmentation.

En multipliant (1) et (2) membre à membre, $u\\,i = \Gamma\Lambda\\,v^2\\,u\\,i$, d'où

$$v = \frac{1}{\sqrt{\Lambda\Gamma}} = c .$$

**Le front avance à la vitesse de la lumière.** En reportant $v = c$ dans (2), le rapport $u/i$ vaut $\Lambda c = \sqrt{\Lambda/\Gamma}$&nbsp;:

<div class="bloc bloc-def">
<div class="bloc-titre">Impédance caractéristique d'une ligne</div>

Pour un front qui se propage dans la ligne, la tension et l'intensité sont proportionnelles&nbsp;:

$$u = Z\_c\\,i \qquad\text{avec}\qquad Z\_c = \sqrt{\frac{\Lambda}{\Gamma}} = \frac{Z\_0}{\pi}\ln\frac{d}{a},$$

où $Z\_0 = \sqrt{\mu\_0/\varepsilon\_0} \approx 377\\,\Omega$ est l'impédance du vide. Pour $d/a = 1000$, $Z\_c \approx 830\\,\Omega$.
</div>

## Ondes, impédance et réflexions

### La ligne vue de l'entrée

Pour un dipôle (résistance, ampoule…), on appelle **impédance** le rapport $Z = u/i$ entre la tension à ses bornes et l'intensité qui le traverse, en convention récepteur&nbsp;: la flèche de la tension et celle du courant sont de sens opposés. L'impédance indique quelle tension il faut appliquer pour faire passer un courant donné. Pour le filament de la section 1, $Z = R$.

Pour un front qui se propage, $u = Z\_c\\,i$&nbsp;: **vue de l'entrée, la ligne se comporte comme une résistance $Z\_c$**, tant qu'aucune onde n'est revenue de l'autre extrémité. Une pile de tension $U$ branchée sur une ligne y envoie donc le courant $U/Z\_c$, quels que soient la longueur de la ligne et le dipôle branché au bout&nbsp;: le front n'a encore rien rencontré qui puisse renseigner la pile sur la suite du circuit.

Pourtant, les fils parfaits ne chauffent pas. La puissance $u\\,i = Z\_c\\,i^2$ fournie par la pile sert à créer les champs dans la partie de la ligne que le front vient d'atteindre. Par mètre de ligne, l'énergie électrique vaut $\tfrac12\Gamma u^2$ et l'énergie magnétique $\tfrac12\Lambda i^2$&nbsp;; comme $u = Z\_c i$, les deux sont égales et leur somme vaut $\Gamma u^2$. Le front avance de $c$ par seconde&nbsp;: l'énergie stockée par seconde est $c\\,\Gamma u^2 = u\\,(\Gamma cu) = u\\,i$ d'après (1). La puissance de la pile est donc entièrement emportée dans les champs, qui avancent avec le front. L'impédance caractéristique est un rapport tension sur intensité imposé par la **propagation**, et non par une dissipation comme celle d'une résistance qui chauffe.

Ce transport d'énergie se décrit en chaque point par le **vecteur de Poynting** $\vec\Pi = \vec E\wedge\vec B/\mu\_0$, dont le flux à travers une surface est la puissance électromagnétique qui la traverse (voir la page [Vecteur de Poynting, dans et hors d'un circuit](../poynting/)). Entre les fils, $\vec E$ va du fil du haut vers le fil du bas et $\vec B$ est perpendiculaire au plan des fils&nbsp;: $\vec\Pi$ est parallèle aux fils, dirigé dans le sens où avance le front, et son flux à travers une section de la ligne vaut $u\\,i$.

### Onde progressive et onde régressive

La relation $u = Z\_c\\,i$ a été obtenue pour un front qui avance vers les $x$ croissants. Pour un front qui avance vers les $x$ décroissants, le même raisonnement s'applique en changeant le sens du courant&nbsp;: la charge $\lambda\\,c\\,\Delta t$ déposée sur la longueur parcourue est apportée par un courant dirigé vers les $x$ décroissants, $i = -\Gamma\\,c\\,u$, soit $u = -Z\_c\\,i$. Le produit $u\\,i$ est alors négatif&nbsp;: l'énergie se dirige vers les $x$ décroissants, avec le front.

Les équations qui relient la tension, le courant et les charges sont linéaires&nbsp;: deux fronts se superposent sans se gêner. En un point où coexistent une onde **progressive** de tension $u\_+$ (vers les $x$ croissants) et une onde **régressive** de tension $u\_-$ (vers les $x$ décroissants), la tension et le courant valent

$$u = u\_+ + u\_-, \qquad Z\_c\\,i = u\_+ - u\_- .$$

### Réflexion à l'extrémité d'une ligne

À l'extrémité de la ligne est branché un dipôle de résistance $R\_{ch}$, qui impose $u = R\_{ch}\\,i$. Le front qui arrive vérifie $u = Z\_c\\,i$&nbsp;: si $R\_{ch} \ne Z\_c$, les deux relations sont incompatibles avec la seule onde progressive, et une onde régressive doit repartir de l'extrémité. En reportant $u = u\_+ + u\_-$ et $Z\_c\\,i = u\_+ - u\_-$ dans $Z\_c\\,u = R\_{ch}\\,Z\_c\\,i$, on obtient $Z\_c(u\_+ + u\_-) = R\_{ch}(u\_+ - u\_-)$, soit

$$u\_- = \rho\\,u\_+ \qquad\text{avec}\qquad \rho = \frac{R\_{ch} - Z\_c}{R\_{ch} + Z\_c}.$$

$\rho$ est le **coefficient de réflexion** (en tension). Si la charge est plus résistante que la ligne ($R\_{ch} > Z\_c$), elle laisse passer moins de courant que le front n'en apporte&nbsp;: l'onde réfléchie diminue le courant et augmente la tension ($\rho > 0$). Si elle est moins résistante, c'est l'inverse.

<div class="tableau-large">

| Dipôle à l'extrémité | $\rho$ | Conséquence |
|---|---|---|
| $R\_{ch} = Z\_c$ (adaptation) | $0$ | aucune onde régressive&nbsp;: tout ce qui arrive est absorbé |
| $R\_{ch} = 0$ (court-circuit) | $-1$ | $u = 0$ à l'extrémité, l'onde revient de signe opposé |
| $R\_{ch} \to \infty$ (extrémité ouverte) | $+1$ | $i = 0$ à l'extrémité, l'onde revient de même signe |

</div>

### À l'entrée&nbsp;: la pile

Une pile de tension $U$ et de résistance interne $R\_s$ impose à l'entrée la tension $u(0,t) = U - R\_s\\,i$. Tant qu'aucune onde n'est revenue, $u = Z\_c\\,i$, d'où

$$i\_0 = \frac{U}{R\_s + Z\_c}, \qquad u\_+ = U\\,\frac{Z\_c}{R\_s + Z\_c}.$$

Quand une onde régressive revient à l'entrée, la pile la réfléchit à son tour, comme une charge de résistance $R\_s$, avec le coefficient $(R\_s - Z\_c)/(R\_s + Z\_c)$. Une source adaptée ($R\_s = Z\_c$) absorbe l'onde qui lui revient. Une pile idéale ($R\_s = 0$) maintient $u = U$ à l'entrée&nbsp;: elle renvoie une onde progressive qui annule la variation de tension apportée par l'onde régressive, c'est-à-dire qu'elle la réfléchit en l'inversant ($\rho = -1$), comme un court-circuit.

### Les allers-retours dans une ligne

Suivons les ondes entre une pile idéale et une charge $R\_{ch} = 2\\,Z\_c$, pour laquelle $\rho = 1/3$. Les tensions sont exprimées en unités de la tension $u\_+ = U$ du premier front, et les courants par $Z\_c\\,i$, dans les mêmes unités.

1. **Premier aller** ($0 < t < \ell/c$). Derrière le front, $u = U$ et $Z\_c\\,i = U$.
2. **Premier retour** ($\ell/c < t < 2\ell/c$). La charge renvoie l'onde régressive $\rho U = U/3$. Derrière ce front, $u = U + U/3 = \tfrac43 U$ et $Z\_c\\,i = U - U/3 = \tfrac23 U$&nbsp;: la charge laisse passer moins de courant que la ligne n'en apportait, la tension monte et le courant baisse.
3. **Deuxième aller** ($2\ell/c < t < 3\ell/c$). La pile maintient $u = U$&nbsp;: elle renvoie une onde progressive de tension $-U/3$, qui ramène la tension à $U$. Cette onde porte aussi le courant $-U/(3Z\_c)$, si bien que derrière elle $Z\_c\\,i = \tfrac23 U - \tfrac13 U = \tfrac13 U$.
4. **La suite.** Chaque aller-retour corrige la tension et le courant, alternativement par excès et par défaut, et ils tendent vers les valeurs d'un circuit sans propagation&nbsp;: $u = U$ et $i = U/R\_{ch}$, soit $Z\_c\\,i = U/2$.

Pour une charge quelconque, le courant vaut $U/Z\_c$ au premier aller, $(1 - \rho)\\,U/Z\_c$ au premier retour et $(1 - 2\rho)\\,U/Z\_c$ au deuxième aller. Il est **nul derrière le deuxième front** si $\rho = 1/2$, c'est-à-dire pour $R\_{ch} = 3\\,Z\_c$&nbsp;: la ligne est alors chargée sous la tension $U$ sans être parcourue par un courant, comme un condensateur chargé. Il y règne un champ électrique, mais ni champ magnétique ni vecteur de Poynting&nbsp;: aucune énergie n'y circule. Pendant ce temps, la charge continue de recevoir de l'énergie, puisée dans la partie de la ligne que le deuxième front n'a pas encore atteinte. Pour $R\_{ch} > 3\\,Z\_c$, le courant derrière le deuxième front change de sens et la ligne rend à la pile une partie de l'énergie qu'elle en avait reçue.

L'animation montre ces allers-retours, avec la source à gauche et la charge à droite. Les boutons retrouvent les cas du tableau (court-circuit, extrémité ouverte, charge adaptée) et la source adaptée&nbsp;; le curseur de la charge permet de choisir $R\_{ch} = 3\\,Z\_c$ pour voir le courant s'annuler pendant le deuxième aller.

<div class="dyn-fig">
<div class="fig-titre">Un front dans une ligne</div>
<div class="lg-fig"></div>
<p class="dyn-cap">En haut, les charges de surface, les flèches de courant, le champ électrique et le champ magnétique entre les fils, et le vecteur de Poynting (flèche rose). Au milieu, la tension $u$ (trait plein) et le courant, tracé en $Z_c\,i$ (tirets), le long de la ligne, en unités de la tension $u_+$ du premier front. En bas, la tension et le courant aux bornes de la charge en fonction du temps, exprimé en $T = 2\ell/c$, durée d'un aller-retour&nbsp;; le trait pointillé fin est la valeur finale de la tension. L'animation s'arrête quand la tension et le courant sont à moins de $1\,\%$ de leur valeur finale. Avec une pile idéale, une ligne sans pertes fermée sur un court-circuit ou laissée ouverte ne converge pas&nbsp;: le courant croît d'un palier à chaque aller-retour dans le premier cas, la tension oscille dans le second, et l'animation s'arrête à $4\,T$.</p>
</div>

## Pile et ampoule aux deux bouts d'une longue ligne

Considérons d'abord un montage simple&nbsp;: une pile idéale ($R\_s = 0$) à l'entrée d'une ligne de longueur $\ell$, et une ampoule de résistance $R$ à l'autre extrémité. Ici, la pile et l'ampoule sont éloignées de $\ell$ et le vol d'oiseau n'a aucun avantage sur le trajet des fils. On peut suivre les événements pas à pas.

1. À $t = 0$, un front part de la pile avec $u = U$ et $i = U/Z\_c$.
2. À $t = \ell/c$, il atteint l'ampoule. Celle-ci impose $u = R\\,i$, ce qui donne l'onde réfléchie $\rho U$ avec $\rho = (R - Z\_c)/(R + Z\_c)$. La tension aux bornes de l'ampoule vaut $U(1+\rho)$ et son courant $i\_1 = U(1-\rho)/Z\_c = 2U/(Z\_c + R)$. **L'ampoule reçoit de la tension à l'instant $\ell/c$, et pas avant.** Si $R = Z\_c$ (adaptation), il n'y a pas d'onde réfléchie et le courant vaut tout de suite $U/R$&nbsp;: l'ampoule brille à pleine puissance.
3. Si $R \ne Z\_c$, l'onde réfléchie revient à la pile à $t = 2\ell/c$ et y est réfléchie en s'inversant (la pile maintient $u = U$). Une nouvelle onde repart, atteint l'ampoule à $3\ell/c$, et ainsi de suite&nbsp;: ce sont les allers-retours décrits dans la section 3. À chaque aller-retour, la tension et le courant de l'ampoule se rapprochent de $U$ et $U/R$.

Si $a\_k$ désigne l'amplitude de l'onde progressive qui arrive à l'ampoule à $t = (2k+1)\ell/c$, on trouve $a\_0 = U$ et $a\_{k+1} = U - \rho\\,a\_k$, et le courant de l'ampoule vaut $a\_k(1-\rho)/Z\_c$ jusqu'à l'arrivée de l'onde suivante. Il converge vers $U/R$.

Le courant de l'ampoule dépasse sa valeur finale quand $R > Z\_c$&nbsp;: au premier palier, il vaut $i\_1 = 2U/(Z\_c + R) = (1+\rho)\\,U/R$, soit jusqu'à deux fois $U/R$ pour une ampoule très résistante. Une charge plus résistante que la ligne réfléchit l'onde avec le même signe ($\rho > 0$), si bien que la tension aux bornes de l'ampoule, somme de l'onde incidente et de l'onde réfléchie, dépasse $U$. Cette surtension retombe ensuite par paliers, de part et d'autre de $U/R$, à chaque aller-retour de l'onde.

L'animation suivante est le résultat d'une simulation électromagnétique complète, décrite en section 6, du montage avec des fils de rayon $a = d/40$ ($Z\_c = 445\\,\Omega$). Elle montre la densité d'énergie électromagnétique (fond coloré), le vecteur de Poynting (flèches), un zoom autour de la pile et de l'ampoule, le filament dans lequel les électrons se mettent en mouvement, et la répartition de l'énergie fournie par la pile. La courbe donne le courant de l'ampoule&nbsp;; les pointillés sont la prédiction du modèle de ligne de cette section.

<div class="dyn-fig">
<div class="fig-titre">Une pile et une ampoule aux deux bouts d'une ligne</div>
<div class="fd-fig" data-cas="ligne_adaptee,ligne_R4"></div>
<p class="dyn-cap">Longueur de la ligne&nbsp;: $\ell = 20\,d$, de sorte que $\ell/c = 20\,d/c$ (le temps est donné en unités de $d/c$, avec $d$ l'écart des fils). Pour l'ampoule adaptée, le courant de l'ampoule passe de $0$ à sa valeur finale à $t = \ell/c$, comme le prédit le modèle. Pour la grande résistance ($R_{ch} = 4\,Z_0 \approx 3{,}4\,Z_c$), le courant dépasse d'abord sa valeur finale (de $54\,\%$), puis oscille en se rapprochant d'elle à chaque aller-retour&nbsp;; l'animation dure jusqu'à $t = 380\,d/c$, où le courant est à moins de $1\,\%$ de sa valeur finale. Pendant le trajet du front, l'énergie fournie par la pile est stockée dans les champs autour des fils (barre bleue)&nbsp;; elle arrive à l'ampoule à $t = \ell/c$.</p>
</div>

Dans les deux cas, l'accord entre la simulation et le modèle de ligne est meilleur que $4\\,\\%$ sur le courant, et le front arrive à l'ampoule à l'instant $\ell/c$ à moins de $0{,}5\\,d/c$ près.

## Le montage de l'énoncé, dans le modèle de ligne

### Ce que voit la pile aux premiers instants

Revenons au montage de l'énoncé. Le courant qui sort de la borne positive de la pile parcourt le conducteur du haut de la ligne de droite, revient par son conducteur du bas, traverse l'ampoule, puis parcourt de la même façon la ligne de gauche avant de rentrer dans la pile. Le même courant $i$ traverse donc la pile, l'ampoule, et l'entrée de chacune des deux lignes.

Tant qu'aucune onde réfléchie n'est revenue des extrémités lointaines, chaque ligne ne contient qu'une onde progressive&nbsp;: la tension à son entrée vaut $Z\_c\\,i$, c'est-à-dire que **chaque ligne se comporte, vue du centre, comme une résistance $Z\_c$**. Les trois éléments (les deux lignes et l'ampoule) sont en série avec la pile, et la loi des mailles s'écrit

$$U = Z\_c\\,i + Z\_c\\,i + R\\,i \qquad\Longrightarrow\qquad i\_0 = \frac{U}{2Z\_c + R}.$$

Ce courant circule dans l'ampoule dès que les champs de la pile l'ont atteinte, soit au bout d'un temps de l'ordre de $d/c$&nbsp;: **dans le modèle de ligne, l'ampoule est parcourue par le courant $i\_0$ dès l'instant $d/c$, et reçoit alors la fraction $\bigl(R/(2Z\_c+R)\bigr)^2$ de sa puissance nominale $U^2/R$.** Pour une ampoule de $6\\,\mathrm V$, $1\\,\mathrm W$ ($R = 36\\,\Omega$) sur des lignes de $830\\,\Omega$, cette fraction est de $0{,}045\\,\\%$&nbsp;; pour une ampoule de $230\\,\mathrm V$, $60\\,\mathrm W$ ($R = 880\\,\Omega$), elle est de $12\\,\\%$.

La puissance fournie par la pile, $U\\,i\_0$, est supérieure à celle que reçoit l'ampoule, $R\\,i\_0^2$&nbsp;: la différence, $2Z\_c\\,i\_0^2$, remplit les deux lignes de champs, comme dans la section 4.

### Les allers-retours

Les extrémités lointaines sont des courts-circuits ($\rho = -1$). L'onde partie à $t = 0$ y arrive à $t = \ell/c$ et revient au centre à $T = 2\ell/c$. Pour savoir comment le centre la réfléchit, on utilise la symétrie du montage&nbsp;: les deux lignes sont identiques et parcourues par le même courant $i$, donc leurs tensions d'entrée $u\_g$ et $u\_d$ sont égales à chaque instant. La loi des mailles $U = u\_g + u\_d + R\\,i$ donne alors $u\_d = U/2 - (R/2)\\,i$&nbsp;: chaque ligne voit à son entrée une source de tension $U/2$ et de résistance interne $R/2$. L'onde progressive de chaque ligne est ainsi renouvelée toutes les durées $T$&nbsp;: en notant $v\_n$ l'amplitude de l'onde progressive envoyée dans chaque ligne pendant l'intervalle de durée $T$ numéro $n$ (le premier, $n = 0$, commence à $t = 0$), et $i\_n$ le courant pendant cet intervalle,

$$v\_0 = \frac{Z\_c\\,U}{2Z\_c + R},\qquad v\_n = v\_0 + \rho'\\,v\_{n-1},\qquad \rho' = \frac{2Z\_c - R}{2Z\_c + R},\qquad i\_n = \frac{v\_n + v\_{n-1}}{Z\_c}\quad(v\_{-1} = 0).$$

Le coefficient $\rho'$ est le produit du coefficient de réflexion de la ligne sur le centre, $(R/2 - Z\_c)/(R/2 + Z\_c)$, par celui du court-circuit, $-1$. La puissance de l'ampoule, $R\\,i\_n^2$, monte par paliers de durée $T$ vers $U^2/R$. Une ligne court-circuitée est une longue boucle, d'inductance $\Lambda\ell = Z\_c\\,\ell/c$&nbsp;: aux temps longs devant $T$, le montage se comporte comme un circuit $RL$, d'inductance $L = 2Z\_c\\,\ell/c$ pour les deux lignes. Si $T \ll L/R$, les paliers suivent la courbe $1 - \mathrm e^{-Rt/L}$ de ce circuit.

Les deux animations suivantes sont celles du modèle de ligne avec des fils idéaux. La première montre le montage complet, avec le bilan de la puissance de la pile entre l'ampoule et les lignes&nbsp;; la seconde, la puissance reçue par l'ampoule en fonction du temps, en échelle logarithmique.

<div class="dyn-fig">
<div class="fig-titre">Les champs et le vecteur de Poynting dans le montage complet, modèle de ligne</div>
<div class="bc-fig"></div>
<p class="dyn-cap">Le rapport $\ell/d$ de l'animation est de l'ordre de quelques dizaines&nbsp;; dans le montage réel il vaut $3\times10^{8}$. Au centre, la flèche rose est la puissance reçue par l'ampoule. Les barres sont rapportées à $U^2/R$&nbsp;; une barre négative signifie que les lignes rendent de l'énergie. Pour une petite résistance, le courant de la pile ne chauffe presque pas l'ampoule au début et sert à remplir les lignes de champs&nbsp;; en régime établi, le modèle de ligne ne donne plus de champ électrique entre les conducteurs ni de flux, et la puissance de la pile arrive à l'ampoule par le centre.</p>
</div>

<div class="dyn-fig">
<div class="fig-titre">Puissance reçue par l'ampoule après la fermeture de l'interrupteur</div>
<div class="am-fig"></div>
<p class="dyn-cap">La puissance est rapportée à la puissance finale $U^2/R$. La première marche commence en $d/c$&nbsp;; ensuite la puissance ne change qu'à chaque aller-retour de durée $T$ dans les fils. Les boutons règlent $R$ pour une ampoule de 230&nbsp;V et 60&nbsp;W (880&nbsp;Ω) ou de 6&nbsp;V et 1&nbsp;W (36&nbsp;Ω), avec des lignes de 830&nbsp;Ω.</p>
</div>

Avec $Z\_c = 830\\,\Omega$, $\ell = 3\times10^{5}\\,\mathrm{km}$ ($T = 2\\,\mathrm s$) et $d/c = 3{,}3\\,\mathrm{ns}$, le modèle de ligne donne pour la puissance $P$ reçue par l'ampoule&nbsp;:

<div class="tableau-large">

| Ampoule | $R$ | $P$ à $d/c$ | $P$ à $T$ | $0{,}5\\,P\_\mathrm{nom}$ à | $0{,}9\\,P\_\mathrm{nom}$ à |
|---|---|---|---|---|---|
| 230 V, 60 W | $880\\,\Omega$ | 12 % | 64 % | $2\\,\mathrm s$ | $6\\,\mathrm s$ |
| 6 V, 1 W | $36\\,\Omega$ | 0,045 % | 0,4 % | $56\\,\mathrm s$ | $2{,}3\\,\mathrm{min}$ |
| $10\\,\mathrm{k}\Omega$ | $10\\,\mathrm{k}\Omega$ | 74 % | 121 % | $3{,}3\\,\mathrm{ns}$ | $2\\,\mathrm s$ |

</div>

La dernière ligne montre un dépassement&nbsp;: quand $R > 2Z\_c$, $\rho' < 0$ et les paliers oscillent autour de la valeur finale.

Ce modèle suppose que les deux fils de chaque ligne portent des courants exactement opposés et des charges exactement opposées, et que la région centrale, de taille $d$, est ponctuelle. La section suivante vérifie ces hypothèses en résolvant les équations de Maxwell elles-mêmes.

## Simulation électromagnétique complète

### Le principe

Pour ne rien supposer sur la forme du circuit, on résout numériquement les équations de Maxwell par la méthode des différences finies dans le domaine temporel (FDTD, Yee 1966).

- L'espace est découpé en petits cubes de côté $\delta$. Les composantes du champ électrique $\vec E$ sont connues au milieu des arêtes des cubes, celles du champ magnétique $\vec H$ au centre des faces.
- À chaque pas de temps $\delta t$ (avec $c\\,\delta t < \delta/\sqrt3$ pour que le calcul reste stable), le champ magnétique est mis à jour avec la loi de Faraday ($\partial_t \vec H = -\vec\nabla\wedge\vec E/\mu\_0$), puis le champ électrique avec la loi d'Ampère-Maxwell ($\partial_t \vec E = (\vec\nabla\wedge\vec H - \vec\jmath)/\varepsilon\_0$).
- Les **fils** sont des conducteurs parfaits&nbsp;: la composante du champ électrique le long de leurs arêtes est nulle.
- La **pile** impose la tension $U$ sur quelques arêtes, avec une montée progressive en arche de cosinus de durée $d/c$ (un interrupteur réel ne ferme pas en un temps nul).
- L'**ampoule** est formée de quelques arêtes en série, de conductivité $\gamma$ et de résistance totale $R$, dans lesquelles le courant est $\vec\jmath = \gamma\vec E$&nbsp;: c'est le modèle du filament de la section 1.
- Aux bords du domaine, une couche absorbante empêche les ondes sortantes de revenir.

Ce calcul ne contient ni notion de ligne, ni impédance, ni hypothèse sur le sens des courants&nbsp;: il vaut pour n'importe quelle géométrie, et fournit en chaque point le champ électrique, le champ magnétique, la densité d'énergie et le vecteur de Poynting. Les résultats sont donnés en unités de $d$ (distance entre les deux conducteurs, $d = 8\\,\delta$), de $d/c$ (temps) et de $Z\_0$ (résistances). Les fils ont un rayon effectif de l'ordre de $0{,}2\\,\delta = d/40$, ce qui donne $Z\_c = (Z\_0/\pi)\ln 40 \approx 1{,}17\\,Z\_0 = 445\\,\Omega$&nbsp;; la simulation mesure $1{,}18\\,Z\_0$. Les lignes en épingle ont une longueur $\ell = 12\\,d$ (au lieu de $3\times10^{8}\\,\mathrm m$), donc $T = 24\\,d/c$.

**Vérifications.**

- Le bilan d'énergie est vérifié sur tous les cas&nbsp;: l'énergie fournie par la pile est égale à la somme de l'énergie des champs, de l'énergie dissipée dans l'ampoule et de l'énergie sortie par les bords, à $0{,}05\\,\\%$ près.
- L'impédance mesurée d'une ligne simple est de $1{,}18\\,Z\_0$, contre $1{,}17\\,Z\_0$ pour la formule de la section 2.
- Pour une ligne simple, la simulation reproduit le modèle de ligne à $4\\,\\%$ près (section 4).
- Doubler la longueur des lignes ne change pas le résultat avant la première réflexion, à $10^{-8}$ près&nbsp;: le début du phénomène ne dépend pas de ce qui se passe plus loin que $c\\,t/2$.
- Agrandir le domaine ne change le courant de l'ampoule qu'à $2\\,\\%$ près.

### Lignes en épingle

L'animation donne le résultat pour les lignes en épingle du montage de l'énoncé, pour trois résistances. Les boutons du haut choisissent la résistance (faible&nbsp;: $0{,}3\\,Z\_0$&nbsp;; adaptée&nbsp;: $1{,}2\\,Z\_0$&nbsp;; grande&nbsp;: $5\\,Z\_0$)&nbsp;; la partie droite montre les électrons de conduction du filament&nbsp;: leur vitesse moyenne est proportionnelle au courant.

<div class="dyn-fig">
<div class="fig-titre">Le montage de l'énoncé, simulé</div>
<div class="fd-fig" data-cas="epingle_R12,epingle_R03,epingle_R5"></div>
<p class="dyn-cap">Le temps est donné en unités de $d/c$ (échelle logarithmique sur la courbe). La carte du haut est la densité d'énergie électromagnétique dans le plan du circuit, avec le vecteur de Poynting&nbsp;; le zoom montre la pile (au-dessus) et l'ampoule (en dessous, le rectangle jaune). Les pointillés gris donnent la prédiction du modèle de ligne de la section 5, en marches de durée $T = 24\,d/c$&nbsp;; la courbe bleue est le courant de l'ampoule simulé.</p>
</div>

On y lit les étapes suivantes.

1. **Les premiers instants.** Le champ électrique créé par la pile s'étend autour d'elle&nbsp;; le vecteur de Poynting, issu de la pile, diverge dans toutes les directions. L'ampoule reçoit un champ électrique dès que cette perturbation l'atteint, après $d/c$ environ. Son courant devient non nul et augmente lentement&nbsp;: pour $R = 1{,}2\\,Z\_0$, il atteint $8\\,\\%$ de sa valeur finale à $2\\,d/c$, $14\\,\\%$ à $5\\,d/c$ et $20\\,\\%$ à $23\\,d/c$.
2. **Le remplissage des lignes.** Pendant ce temps, l'énergie fournie par la pile se répartit dans les champs le long des fils (barre bleue), qui se remplissent progressivement. L'ampoule n'en reçoit qu'une fraction.
3. **Le retour des ondes.** À $T = 24\\,d/c$, les ondes réfléchies par les extrémités lointaines reviennent au centre&nbsp;: le courant de l'ampoule saute de $20\\,\\%$ à $66\\,\\%$ de sa valeur finale entre $24\\,d/c$ et $26\\,d/c$, puis converge vers sa valeur finale.
4. **Le régime permanent.** Les champs le long des fils sont établis, le courant est celui d'un circuit sans propagation, $U/R$, et l'ampoule reçoit toute la puissance de la pile.

<div class="tableau-large">

| $R$ | $i/i\_\infty$ à $23\\,d/c$ (simulation) | $i/i\_\infty$ à $23\\,d/c$ (modèle de ligne) | $0{,}5$ atteint à | $0{,}9$ atteint à |
|---|---|---|---|---|
| $0{,}3\\,Z\_0$ | 7 % | 11 % | $76\\,d/c$ | $228\\,d/c$ |
| $1{,}2\\,Z\_0$ | 20 % | 34 % | $26\\,d/c$ | $50\\,d/c$ |
| $5\\,Z\_0$ | 36 % | 68 % | $25\\,d/c$ | $26\\,d/c$ |

</div>

Les temps pour atteindre $50\\,\\%$ et $90\\,\\%$ du courant final sont de l'ordre de $T$ pour les résistances grandes ou adaptées et sont d'autant plus longs que $R$ est petite, comme le prévoit le temps $L/R$ du circuit $RL$ (ici $L/R = 94\\,d/c$ pour $R = 0{,}3\\,Z\_0$).

### Pourquoi le courant initial est plus faible que dans le modèle de ligne

Dans le modèle de ligne, le courant initial est de $34\\,\\%$ de la valeur finale pour $R = 1{,}2\\,Z\_0$&nbsp;; la simulation en donne de l'ordre de $15$ à $20\\,\\%$. La différence a une cause physique, que le modèle ignore.

<div class="schema"><div class="sch-wrap"><div class="sch-card" style="--w:290px"><p class="sch-h">Mode différentiel</p><div class="sch-fig" style="--w:290px"><svg viewBox="0 0 300 190" role="img" aria-label="Courants opposés, charges opposées, champ électrique entre les fils"><line x1="30" y1="58" x2="270" y2="58" stroke="#64748B" stroke-width="3" stroke-linecap="round"/><line x1="30" y1="132" x2="270" y2="132" stroke="#64748B" stroke-width="3" stroke-linecap="round"/><line x1="100" y1="58" x2="163" y2="58" stroke="#64748B" stroke-width="2"/><polygon points="170,58 162,62.5 162,53.5" fill="#64748B"/><line x1="170" y1="132" x2="107" y2="132" stroke="#64748B" stroke-width="2"/><polygon points="100,132 108,127.5 108,136.5" fill="#64748B"/><path d="M56.4 46L63.6 46M60 42.4L60 49.6" stroke="#DC2626" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="1.0"/><path d="M56.4 144L63.6 144" stroke="#1D4ED8" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="1.0"/><path d="M116.4 46L123.6 46M120 42.4L120 49.6" stroke="#DC2626" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="1.0"/><path d="M116.4 144L123.6 144" stroke="#1D4ED8" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="1.0"/><path d="M176.4 46L183.6 46M180 42.4L180 49.6" stroke="#DC2626" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="1.0"/><path d="M176.4 144L183.6 144" stroke="#1D4ED8" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="1.0"/><path d="M236.4 46L243.6 46M240 42.4L240 49.6" stroke="#DC2626" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="1.0"/><path d="M236.4 144L243.6 144" stroke="#1D4ED8" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="1.0"/><line x1="95" y1="66" x2="95" y2="118" stroke="#0B4F7C" stroke-width="1.8"/><polygon points="95,124 91,117 99,117" fill="#0B4F7C"/><line x1="165" y1="66" x2="165" y2="118" stroke="#0B4F7C" stroke-width="1.8"/><polygon points="165,124 161,117 169,117" fill="#0B4F7C"/><line x1="235" y1="66" x2="235" y2="118" stroke="#0B4F7C" stroke-width="1.8"/><polygon points="235,124 231,117 239,117" fill="#0B4F7C"/></svg><span class="sch-l" style="left:50.00%;top:47.37%"></span></div><p class="sch-n">courants opposés : le champ reste entre les fils</p></div><div class="sch-card" style="--w:290px"><p class="sch-h">Mode commun</p><div class="sch-fig" style="--w:290px"><svg viewBox="0 0 300 190" role="img" aria-label="Courants de même sens, charges de même signe, champ électrique vers l'extérieur"><line x1="30" y1="58" x2="270" y2="58" stroke="#64748B" stroke-width="3" stroke-linecap="round"/><line x1="30" y1="132" x2="270" y2="132" stroke="#64748B" stroke-width="3" stroke-linecap="round"/><line x1="100" y1="58" x2="163" y2="58" stroke="#64748B" stroke-width="2"/><polygon points="170,58 162,62.5 162,53.5" fill="#64748B"/><line x1="100" y1="132" x2="163" y2="132" stroke="#64748B" stroke-width="2"/><polygon points="170,132 162,136.5 162,127.5" fill="#64748B"/><path d="M56.4 46L63.6 46M60 42.4L60 49.6" stroke="#DC2626" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="1.0"/><path d="M56.4 144L63.6 144M60 140.4L60 147.6" stroke="#DC2626" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="1.0"/><path d="M116.4 46L123.6 46M120 42.4L120 49.6" stroke="#DC2626" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="1.0"/><path d="M116.4 144L123.6 144M120 140.4L120 147.6" stroke="#DC2626" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="1.0"/><path d="M176.4 46L183.6 46M180 42.4L180 49.6" stroke="#DC2626" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="1.0"/><path d="M176.4 144L183.6 144M180 140.4L180 147.6" stroke="#DC2626" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="1.0"/><path d="M236.4 46L243.6 46M240 42.4L240 49.6" stroke="#DC2626" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="1.0"/><path d="M236.4 144L243.6 144M240 140.4L240 147.6" stroke="#DC2626" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="1.0"/><line x1="95" y1="36" x2="95" y2="20" stroke="#0B4F7C" stroke-width="1.8"/><polygon points="95,14 99,21 91,21" fill="#0B4F7C"/><line x1="95" y1="156" x2="95" y2="170" stroke="#0B4F7C" stroke-width="1.8"/><polygon points="95,176 91,169 99,169" fill="#0B4F7C"/><line x1="165" y1="36" x2="165" y2="20" stroke="#0B4F7C" stroke-width="1.8"/><polygon points="165,14 169,21 161,21" fill="#0B4F7C"/><line x1="165" y1="156" x2="165" y2="170" stroke="#0B4F7C" stroke-width="1.8"/><polygon points="165,176 161,169 169,169" fill="#0B4F7C"/><line x1="235" y1="36" x2="235" y2="20" stroke="#0B4F7C" stroke-width="1.8"/><polygon points="235,14 239,21 231,21" fill="#0B4F7C"/><line x1="235" y1="156" x2="235" y2="170" stroke="#0B4F7C" stroke-width="1.8"/><polygon points="235,176 231,169 239,169" fill="#0B4F7C"/></svg></div><p class="sch-n">courants de même sens&nbsp;: le champ s'étale autour</p></div></div><p class="schema-cap">Deux façons de faire circuler du courant dans une paire de fils. À gauche, des courants opposés&nbsp;: les charges sont opposées et le champ électrique reste entre les fils. À droite, des courants de même sens&nbsp;: les fils se chargent du même signe et le champ électrique s'étale autour de la paire.</p></div>

Dans le modèle de ligne, les courants sont opposés dans les deux fils d'une ligne, et seul ce mode, dit **différentiel**, est excité. Mais dans le montage de l'énoncé, la pile porte le conducteur du haut de la ligne de droite à un potentiel plus élevé que celui du conducteur du bas, qui est relié à l'ampoule. Le conducteur du haut est, dès les premiers instants, au potentiel d'une borne de la pile et le conducteur du bas est encore proche du potentiel du milieu du circuit. La paire de fils prise globalement se charge donc d'un même signe, comme un fil unique isolé. Pour cela, un courant doit circuler dans le **même sens** dans les deux fils (**mode commun**), qui apporte aux fils la charge nécessaire sans passer par l'ampoule. Ce courant est prélevé sur celui de la pile et n'est pas disponible pour l'ampoule. Contrairement au mode différentiel, dont le champ reste confiné entre les fils, le champ du mode commun s'étale autour de la paire, ce qui en fait une onde qui rayonne et dont l'impédance, de l'ordre de celle d'un fil isolé, augmente lentement avec le temps (de manière logarithmique). C'est ce qui produit la lente montée du courant de l'ampoule avant le retour des ondes.

Un calcul à deux modes, dans lequel l'impédance de mode commun d'un fil est ajustée sur le courant de l'ampoule (on trouve environ $1{,}4\\,Z\_0$ à $t = 10\\,d/c$ pour $R = Z\_0$), reproduit aussi le courant de la pile obtenu par la simulation à cet instant.

Le modèle de ligne est exact quand seul le mode différentiel est excité, comme dans la ligne simple de la section 4 où la pile et l'ampoule sont branchées entre les deux fils&nbsp;; pour des fils nus en épingle, il donne un ordre de grandeur. Les conclusions qualitatives ne changent pas&nbsp;: le premier courant dans l'ampoule apparaît après $d/c$ environ, il est faible, et le courant atteint sa valeur finale après un temps de l'ordre de $2\ell/c$.

### Des fils qui s'écartent

La simulation traite sans autre effort un circuit où les fils s'éloignent fortement l'un de l'autre. Dans ce montage, la pile et l'ampoule restent à $d$ l'une de l'autre, avec un «&nbsp;col&nbsp;» de longueur $2d$ de fils parallèles, puis chaque ligne s'ouvre en une boucle rectangulaire de largeur $8\\,d$ et de hauteur $12\\,d$.

<div class="dyn-fig">
<div class="fig-titre">Deux boucles qui s'écartent</div>
<div class="fd-fig" data-cas="ballons_R12"></div>
<p class="dyn-cap">Ampoule de résistance $R = 1{,}2\,Z_0$. Le temps est en unités de $d/c$. Le parcours d'une boucle, de la pile à l'ampoule, est d'environ $44\,d$.</p>
</div>

Le courant de l'ampoule commence comme précédemment, avec une première bosse de $13\\,\\%$ à $5\\,d/c$, puis retombe à une valeur voisine de zéro entre $8\\,d/c$ et $15\\,d/c$&nbsp;: les ondes qui arrivent aux coins, où l'écart entre les fils change brusquement, sont en partie réfléchies et reviennent au centre en s'opposant au courant initial. Le courant ne monte ensuite que lorsque les ondes ont fait le tour des boucles, après environ $40\\,d/c$&nbsp;: il vaut $20\\,\\%$ de sa valeur finale à $40\\,d/c$, $64\\,\\%$ à $50\\,d/c$ et $92\\,\\%$ à $150\\,d/c$. Une partie de l'énergie de la pile, de l'ordre de $5\\,\\%$, est rayonnée hors du domaine.

Cet exemple montre qu'une lumière faible dans les premiers instants n'est pas garantie, et qu'elle peut même disparaître transitoirement&nbsp;: le courant du premier instant dépend de la géométrie voisine de l'ampoule, et la suite de la géométrie de tout le circuit.

### Où passe l'énergie une fois le courant établi

Chaque conducteur est parfait, donc équipotentiel. Les deux conducteurs d'une même ligne en épingle sont au même potentiel sur toute leur longueur, et le flux net d'énergie à travers une de leurs sections, $(V\_1 - V\_2)\\,i$, est nul. Cela ne signifie pas que $\vec\Pi$ est nul autour des fils&nbsp;: ils portent des charges de surface de même signe, donc un champ radial, et des courants opposés, si bien que les vecteurs de Poynting qui longent les deux conducteurs sont opposés&nbsp;: l'énergie part vers l'extrémité de la ligne le long de l'un et en revient le long de l'autre.

<div class="schema"><div class="sch-card" style="--w:230px"><div class="sch-fig" style="--w:230px"><svg viewBox="0 0 250 130" role="img" aria-label="Deux conducteurs au même potentiel, parcourus par des courants opposés : champ électrique radial, vecteurs de Poynting opposés"><rect x="30" y="42" width="208" height="9" rx="2.5" fill="#E8EDF3" stroke="#64748B" stroke-width="1.2"/><rect x="30" y="79" width="208" height="9" rx="2.5" fill="#E8EDF3" stroke="#64748B" stroke-width="1.2"/><line x1="100" y1="46.5" x2="155.5" y2="46.5" stroke="#64748B" stroke-width="1.1" stroke-linecap="butt"/><polygon points="160.0,46.5 155.0,49.1 155.0,43.9" fill="#64748B"/><line x1="160" y1="83.5" x2="104.5" y2="83.5" stroke="#64748B" stroke-width="1.1" stroke-linecap="butt"/><polygon points="100.0,83.5 105.0,80.9 105.0,86.1" fill="#64748B"/><line x1="52" y1="37" x2="52.0" y2="19.5" stroke="#0B4F7C" stroke-width="1.4" stroke-linecap="butt"/><polygon points="52.0,14.0 55.0,20.0 49.0,20.0" fill="#0B4F7C"/><line x1="52" y1="93" x2="52.0" y2="110.5" stroke="#0B4F7C" stroke-width="1.4" stroke-linecap="butt"/><polygon points="52.0,116.0 49.0,110.0 55.0,110.0" fill="#0B4F7C"/><circle cx="100" cy="25" r="5.5" fill="#fff" stroke="#B8680A" stroke-width="1.2"/><circle cx="100" cy="25" r="1.7" fill="#B8680A"/><circle cx="100" cy="105" r="5.5" fill="#fff" stroke="#B8680A" stroke-width="1.2"/><circle cx="100" cy="105" r="1.7" fill="#B8680A"/><line x1="140" y1="25" x2="207.5" y2="25.0" stroke="#970E53" stroke-width="2" stroke-linecap="butt"/><polygon points="214.0,25.0 207.0,28.6 207.0,21.4" fill="#970E53"/><line x1="214" y1="105" x2="146.5" y2="105.0" stroke="#970E53" stroke-width="2" stroke-linecap="butt"/><polygon points="140.0,105.0 147.0,101.4 147.0,108.6" fill="#970E53"/></svg><span class="sch-l" style="left:5.60%;top:35.77%;color:#64748B">$i$</span><span class="sch-l" style="left:5.60%;top:64.23%;color:#64748B">$i$</span><span class="sch-l" style="left:15.20%;top:19.23%;color:#0B4F7C">$\vec E$</span><span class="sch-l" style="left:15.20%;top:80.77%;color:#0B4F7C">$\vec E$</span><span class="sch-l" style="left:45.60%;top:19.23%;color:#B8680A">$\vec B$</span><span class="sch-l" style="left:45.60%;top:80.77%;color:#B8680A">$\vec B$</span><span class="sch-l" style="left:70.80%;top:7.69%;color:#970E53">$\vec\Pi$</span><span class="sch-l" style="left:70.80%;top:92.31%;color:#970E53">$\vec\Pi$</span></div></div><p class="schema-cap">Les deux conducteurs d'une même ligne, au même potentiel, portent des charges de surface de même signe (champ électrique radial, ici vers l'extérieur) et des courants opposés&nbsp;: les vecteurs de Poynting au voisinage des deux conducteurs sont parallèles aux fils et opposés.</p></div>

Un calcul statique du champ électrique créé par les charges de surface (obtenues à partir des potentiels des deux moitiés du circuit) et du champ magnétique du courant $i$ (formule de Biot et Savart) permet de répartir la puissance $U\\,i$ entre le centre et le reste du circuit. Pour des fils de rayon $1\\,\mathrm{mm}$ et de longueur $100\\,\mathrm m$, la part de $U\\,i$ qui traverse le plan médian entre la pile et l'ampoule à moins de $2\\,\mathrm m$ du centre est la suivante.

<div class="tableau-large">

| Écart des conducteurs à l'extrémité | Part de $U\\,i$ traversant le plan à moins de $2\\,\mathrm m$ du centre |
|---|---|
| $1\\,\mathrm m$ (épingle) | 30 % |
| $11\\,\mathrm m$ | 28 % |
| $100\\,\mathrm m$ | 13 % |

</div>

Le reste traverse le plan médian loin du centre, au voisinage des conducteurs&nbsp;: autour d'un fil, $\Pi$ est en $1/r^2$ et la puissance qui longe le fil est la même dans tous les intervalles de distances de même rapport, de $r = a$ jusqu'à la distance à l'autre conducteur. Plus cette distance est grande, plus la part qui passe loin du centre est grande. La puissance totale reste $U\\,i$, que le calcul retrouve à $3\\,\\%$ près.

## Conclusion

1. **Ce qui allume l'ampoule** est un champ électrique dans son filament, donc une tension à ses bornes&nbsp;: les électrons du filament y sont déjà, et c'est ce champ qui les met en mouvement, instantanément à l'échelle de la nanoseconde (section 1).
2. **Ce champ arrive de deux façons.** Une partie traverse l'espace entre la pile et l'ampoule à la vitesse $c$&nbsp;: l'ampoule reçoit un premier courant après $d/c$, qui est faible et dépend de la résistance $R$ et de la géométrie voisine de la pile et de l'ampoule (sections 5 et 6). L'autre partie suit les fils&nbsp;: la tension et le courant s'y propagent à la vitesse $c$ sous la forme d'un front, jusqu'aux extrémités, puis reviennent.
3. **Le courant de l'ampoule atteint sa valeur finale après un temps de l'ordre de $2\ell/c$**, plus long si la résistance de l'ampoule est faible devant l'impédance des lignes (constante de temps $L/R$). Dans la simulation à $R = 1{,}2\\,Z\_0$, le courant atteint $50\\,\\%$ de sa valeur finale à $T$ et $90\\,\\%$ à $2T$&nbsp;: pour $\ell = 3\times10^{8}\\,\mathrm m$, de l'ordre de $2\\,\mathrm s$ et $4\\,\mathrm s$.
4. **Les deux réponses de l'énoncé sont partiellement justes**&nbsp;: l'ampoule reçoit de l'énergie à $d/c$, mais très peu, et ne brille normalement qu'après un temps de l'ordre de $2\ell/c$.

La simulation valide le modèle de ligne dans le cas qu'il décrit (une ligne alimentée en différentiel), et en montre les limites pour des fils nus où le mode commun intervient. Elle donne aussi, sans modification, la réponse pour d'autres géométries.

Une idée reçue est de dire que l'ampoule s'allume «&nbsp;en $d/c$&nbsp;». Ce n'est vrai que pour un début d'éclairement, faible et fonction de $R/Z\_c$. Un filament réel a de plus une inertie thermique de l'ordre de la milliseconde, qui rend invisible un échauffement de quelques nanosecondes.

### Limites de l'étude

- La simulation est en $\ell/d = 12$ et non $3\times10^{8}$. Les temps sont donnés en unités de $d/c$, mais certaines grandeurs dépendent du rapport $\ell/a$ par son logarithme (l'impédance du mode commun, par exemple)&nbsp;: les valeurs du mode commun du montage réel diffèrent de celles de la simulation.
- Les fils sont parfaits, l'ampoule est purement résistive, l'interrupteur et la pile sont idéaux.
- Les fils ont dans la simulation un rayon effectif de $d/40$, pour une raison de résolution.
- La géométrie est plane et les conducteurs sont alignés sur la grille.

### Une expérience à l'échelle du laboratoire

Le même escalier se mesure avec deux câbles coaxiaux de $50\\,\Omega$ de $10\\,\mathrm m$ chacun, court-circuités à leurs extrémités, et une résistance de $150\\,\Omega$ au centre, alimentée par $2{,}5\\,\mathrm V$&nbsp;: le modèle de ligne prévoit une tension de $\dfrac{R}{2Z\_c+R}U = 1{,}5\\,\mathrm V$ aux bornes de la résistance dès $d/c$, puis des paliers à $2{,}7\\,\mathrm V$, $2{,}46\\,\mathrm V$, $2{,}508\\,\mathrm V$… qui convergent vers $2{,}5\\,\mathrm V$, espacés de la durée $T$ d'un aller-retour dans les câbles. Les mesures de l'article [arXiv:2501.03896](https://arxiv.org/abs/2501.03896) (M. Lenz, «&nbsp;The Cable to the Moon&nbsp;») présentent le premier palier à $1{,}5\\,\mathrm V$ puis une valeur voisine de $2{,}5\\,\mathrm V$, avec des marches d'environ $90\\,\mathrm{ns}$, ce qui est cohérent avec le modèle idéal, aux pertes et aux imperfections du montage près.

<script src="/js/dynsys.js"></script>
<script src="/js/ligne.js"></script>
<script src="/js/ampoule.js"></script>
<script src="/js/fdtd.js"></script>
