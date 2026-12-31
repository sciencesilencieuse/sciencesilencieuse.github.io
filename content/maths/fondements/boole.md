+++
title = "De Boole aux portes quantiques"
date = 2021-03-06T14:20:50+01:00
weight = 1
csscommun = ["maths.css", "dyn.css"]
+++

<style>
.dyn-btns button[aria-pressed="true"]
{
    background: #004D80;
    color: #fff;
}
.dyn-btns button.po-bit
{
    min-width: 5em;
    border-color: #C2770B;
    color: #8A5208;
    font-variant-numeric: tabular-nums;
}
.dyn-btns button.po-bit:hover
{
    background: #FDF6EC;
}
.dyn-btns button.po-bit[aria-pressed="true"]
{
    background: #C2770B;
    color: #fff;
}
.po-trio
{
    gap: 0.4em 1.4em;
}
.po-sous
{
    text-align: center;
    margin: 0 0 0.2em;
    font-size: 0.92em;
    color: #64748B;
}
.po-table
{
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.3em 0.6em;
    margin: 0.5em 0;
}
.po-cas
{
    padding: 0 0.7em;
    border: 1.5px solid #CBD5E1;
    border-radius: 999px;
    color: #64748B;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
}
.po-cas.ici
{
    border-color: #C2770B;
    background: #FDF6EC;
    color: #334155;
}
.po-lecture
{
    align-self: center;
}
.po-etat
{
    text-align: center;
    margin: 0.4em 0;
    font-size: 1.1em;
}
.po-frac
{
    font-variant-numeric: tabular-nums;
}
.po-barre
{
    display: grid;
    grid-template-columns: 1.2em 1fr 3.6em;
    align-items: center;
    gap: 0.5em;
    max-width: 22rem;
    margin: 0.3em auto;
    font-variant-numeric: tabular-nums;
}
.po-barre > i
{
    height: 0.9em;
    border-radius: 999px;
    background: #EEF2F6;
    overflow: hidden;
}
.po-barre b
{
    display: block;
    height: 100%;
}
.po-barre em
{
    font-style: normal;
    text-align: right;
}
.po-hist
{
    min-height: 3.2em;
    text-align: center;
    font-size: 0.92em;
    color: #64748B;
    margin: 0.6em 0 0;
}
.tableau-large
{
    overflow-x: auto;
}
.tableau-large .tbl
{
    min-width: 36rem;
}
.tableau-large .tbl th:first-child
{
    text-align: left;
}
@media (max-width: 480px)
{
    #body-inner .anchor { display: none; }
}
</style>

# De Boole aux portes quantiques

Une **porte logique** est une machine minuscule&nbsp;: des bits entrent (des 0 et des 1), des bits sortent. Un processeur n'est rien d'autre que quelques milliards de ces machines reliées par des fils.

Trois questions vont nous guider&nbsp;:

- **De quelles briques a-t-on besoin** pour tout calculer&nbsp;? D'une seule, répétée à l'infini.
- **Peut-on calculer à l'envers**, et retrouver les entrées à partir des sorties&nbsp;? Pas avec les portes habituelles, mais une porte à trois fils suffit à tout réparer.
- **Que deviennent les portes quand le bit devient quantique**&nbsp;? Des rotations, et parmi elles une curiosité&nbsp;: la moitié d'un NON.

## Calculer avec le vrai et le faux

### L'algèbre de Boole

L'histoire commence sans fils ni électricité. George Boole, savant britannique qui dut abandonner ses études à 16 ans pour aider financièrement sa famille, cherche au milieu du 19<sup>e</sup> siècle à mettre le raisonnement en équations.

<div style="position:relative;margin:1em auto;width:200px;max-width:100%;">
<img src="https://upload.wikimedia.org/wikipedia/commons/c/ce/George_Boole_color.jpg" alt="Portrait de George Boole" style="box-shadow:none;background:none;border-radius:5px;margin:0;">
</div>
<p style="text-align:center;"><i>George Boole (1815-1864)</i></p>

Son idée&nbsp;: une proposition est vraie (1) ou fausse (0), et les petits mots qui relient les propositions sont des **opérations**, que l'on peut calculer comme une addition ou une multiplication.

<div class="bloc bloc-def">
<div class="bloc-titre">Algèbre de Boole</div>

Sur l'ensemble $\\{0,1\\}$, on définit trois opérations&nbsp;:

<ul style="margin:-0.5em 0 1em 0;">
<li><b>NON</b>&nbsp;: $\lnot a$ vaut $1$ si $a$ vaut $0$, et inversement&nbsp;;</li>
<li><b>ET</b>&nbsp;: $a\land b$ vaut $1$ si $a$ et $b$ valent tous deux $1$&nbsp;;</li>
<li><b>OU</b>&nbsp;: $a\lor b$ vaut $1$ si l'un au moins vaut $1$.</li>
</ul>

</div>

Les mêmes opérations gouvernent les ensembles&nbsp;: le ET correspond à l'intersection $\cap$, le OU à la réunion $\cup$, le NON au complémentaire. C'est ce qui place l'algèbre de Boole parmi les fondements&nbsp;: elle est la brique élémentaire de la pensée mathématique, à la croisée de la logique, des ensembles et de l'informatique.

{{< youtube-plus id="_9nogCrIrIY" ratio="16x9" width="800px" rounded=true shadow=true >}}

### Du raisonnement à l'interrupteur

Pendant quatre-vingts ans, l'algèbre de Boole reste une affaire de philosophes. Puis un étudiant remarque qu'un interrupteur, lui aussi, n'a que deux états.

<details class="encadre">
<summary class="encadre-titre">Un mémoire de master et des interrupteurs</summary>
<p>Boole a publié son algèbre en 1854, dans <i>Les lois de la pensée</i>. En 1937, Claude Shannon, 21 ans, la fait entrer dans l'ingénierie avec son mémoire de master au MIT, <i>A Symbolic Analysis of Relay and Switching Circuits</i>. Il avait rencontré Boole dans un cours de philosophie à l'université du Michigan, puis travaillé au MIT sur l'analyseur différentiel de Vannevar Bush, une machine bourrée de relais électromécaniques.</p>
<p>Il remarque qu'un relais est ouvert ou fermé, comme une proposition est vraie ou fausse. Deux interrupteurs en série réalisent un ET (le courant passe si les deux sont fermés), deux interrupteurs en parallèle un OU. Les ingénieurs bricolaient jusque-là leurs circuits à tâtons&nbsp;; il suffit désormais de simplifier une expression booléenne pour économiser des relais. Le principe est celui des processeurs d'aujourd'hui, avec des transistors à la place des relais.</p>
</details>

Une porte a donc trois visages&nbsp;: un symbole sur un plan, un circuit d'interrupteurs, une région dans un diagramme d'ensembles. Choisissez une porte, puis changez les entrées.

<div class="dyn-fig">
<div class="fig-titre">Une porte, trois visages</div>
<div class="po-visages"></div>
<p class="dyn-cap">En orange, ce qui vaut 1. Dans le diagramme, la région colorée est celle où la porte répond 1, et le point marque l'entrée choisie.</p>
</div>

Avec deux entrées, il y a quatre situations possibles, et la porte est libre de répondre 0 ou 1 dans chacune&nbsp;: cela fait $2^4=16$ portes à deux entrées, pas une de plus. Celles de l'animation sont les plus utiles.

### Les lois de De Morgan

Contemporain et compatriote de Boole, avec qui il était en relation, Auguste De Morgan a contribué lui aussi à la fondation de la logique moderne. On lui doit deux lois qui échangent les rôles du ET et du OU.

<div class="bloc bloc-prop">
<div class="bloc-titre">Lois de De Morgan</div>

$$
\lnot(a\land b)=\lnot a\lor\lnot b
\qquad\text{et}\qquad
\lnot(a\lor b)=\lnot a\land\lnot b
$$

</div>

«&nbsp;Il n'est pas vrai qu'il pleut et qu'il vente&nbsp;»&nbsp;: c'est donc qu'il ne pleut pas, ou qu'il ne vente pas. Sur les symboles, la règle devient un geste&nbsp;: les ronds de négation traversent la porte, et le ET se change en OU au passage.

<div class="schema"><div class="sch-wrap"><div class="sch-card" style="--w:300px"><p class="sch-h"><b>NON-ET</b></p><div class="sch-fig" style="--w:300px"><svg viewBox="0 20 300 60" role="img" aria-label="Une porte ET suivie d’une négation équivaut à une porte OU dont les deux entrées sont niées."><path d="M10,40 H50" fill="none" stroke="#334155" stroke-width="2" stroke-linejoin="round"/><path d="M10,60 H50" fill="none" stroke="#334155" stroke-width="2" stroke-linejoin="round"/><g transform="translate(44,30)" fill="#EEF4FA" stroke="#004D80" stroke-width="2.2" stroke-linejoin="round"><path d="M0,0 H30 A20,20 0 0 1 30,40 H0 Z"/></g><circle cx="98" cy="50" r="4.2" fill="#fff" stroke="#004D80" stroke-width="2.2"/><path d="M102,50 H126" fill="none" stroke="#334155" stroke-width="2" stroke-linejoin="round"/><text x="150" y="50" text-anchor="middle" dominant-baseline="central" font-size="24" fill="#64748B">=</text><path d="M174,40 H200" fill="none" stroke="#334155" stroke-width="2" stroke-linejoin="round"/><path d="M174,60 H200" fill="none" stroke="#334155" stroke-width="2" stroke-linejoin="round"/><path d="M208,40 H222" fill="none" stroke="#334155" stroke-width="2" stroke-linejoin="round"/><path d="M208,60 H222" fill="none" stroke="#334155" stroke-width="2" stroke-linejoin="round"/><g transform="translate(212,30)" fill="#EEF4FA" stroke="#004D80" stroke-width="2.2" stroke-linejoin="round"><path d="M0,0 H14 Q38,2 50,20 Q38,38 14,40 H0 Q13,20 0,0 Z"/></g><circle cx="211" cy="40" r="4.2" fill="#fff" stroke="#004D80" stroke-width="2.2"/><circle cx="211" cy="60" r="4.2" fill="#fff" stroke="#004D80" stroke-width="2.2"/><path d="M262,50 H290" fill="none" stroke="#334155" stroke-width="2" stroke-linejoin="round"/></svg></div><p class="sch-n">Un ET nié est un OU dont on nie les entrées.</p></div><div class="sch-card" style="--w:300px"><p class="sch-h"><b>NON-OU</b></p><div class="sch-fig" style="--w:300px"><svg viewBox="0 20 300 60" role="img" aria-label="Une porte OU suivie d’une négation équivaut à une porte ET dont les deux entrées sont niées."><path d="M10,40 H50" fill="none" stroke="#334155" stroke-width="2" stroke-linejoin="round"/><path d="M10,60 H50" fill="none" stroke="#334155" stroke-width="2" stroke-linejoin="round"/><g transform="translate(44,30)" fill="#EEF4FA" stroke="#004D80" stroke-width="2.2" stroke-linejoin="round"><path d="M0,0 H14 Q38,2 50,20 Q38,38 14,40 H0 Q13,20 0,0 Z"/></g><circle cx="98" cy="50" r="4.2" fill="#fff" stroke="#004D80" stroke-width="2.2"/><path d="M102,50 H126" fill="none" stroke="#334155" stroke-width="2" stroke-linejoin="round"/><text x="150" y="50" text-anchor="middle" dominant-baseline="central" font-size="24" fill="#64748B">=</text><path d="M174,40 H200" fill="none" stroke="#334155" stroke-width="2" stroke-linejoin="round"/><path d="M174,60 H200" fill="none" stroke="#334155" stroke-width="2" stroke-linejoin="round"/><path d="M208,40 H222" fill="none" stroke="#334155" stroke-width="2" stroke-linejoin="round"/><path d="M208,60 H222" fill="none" stroke="#334155" stroke-width="2" stroke-linejoin="round"/><g transform="translate(212,30)" fill="#EEF4FA" stroke="#004D80" stroke-width="2.2" stroke-linejoin="round"><path d="M0,0 H30 A20,20 0 0 1 30,40 H0 Z"/></g><circle cx="207" cy="40" r="4.2" fill="#fff" stroke="#004D80" stroke-width="2.2"/><circle cx="207" cy="60" r="4.2" fill="#fff" stroke="#004D80" stroke-width="2.2"/><path d="M262,50 H290" fill="none" stroke="#334155" stroke-width="2" stroke-linejoin="round"/></svg></div><p class="sch-n">Un OU nié est un ET dont on nie les entrées.</p></div></div><p class="schema-cap">Le petit rond signifie «&nbsp;non&nbsp;». Pousser un rond de la sortie vers les entrées change la forme de la porte.</p></div>

La vidéo suivante démontre ces lois par le calcul booléen.

{{< youtube-plus id="1AfImqVyL_o" ratio="16x9" width="800px" rounded=true shadow=true >}}

## Une seule brique pour tout construire

### Additionner avec de la logique

Comment des «&nbsp;et&nbsp;» et des «&nbsp;ou&nbsp;» peuvent-ils faire de l'arithmétique&nbsp;? Posons les additions d'un seul bit&nbsp;: $0+0=0$, $0+1=1$, $1+0=1$ et $1+1=10$ (deux, écrit en binaire). Le chiffre de droite est un XOR, la retenue est un ET.

<div class="schema"><div class="sch-wrap"><div class="sch-card" style="--w:400px"><div class="sch-fig" style="--w:400px"><svg viewBox="0 4 340 164" role="img" aria-label="Demi-additionneur : A et B alimentent un XOR, qui donne le chiffre, et un ET, qui donne la retenue."><path d="M34,40 H176" fill="none" stroke="#334155" stroke-width="2" stroke-linejoin="round"/><path d="M34,60 H176" fill="none" stroke="#334155" stroke-width="2" stroke-linejoin="round"/><path d="M120,40 V110 H172" fill="none" stroke="#334155" stroke-width="2" stroke-linejoin="round"/><path d="M90,60 V130 H172" fill="none" stroke="#334155" stroke-width="2" stroke-linejoin="round"/><circle cx="120" cy="40" r="3.5" fill="#334155"/><circle cx="90" cy="60" r="3.5" fill="#334155"/><g transform="translate(170,30)" fill="#EEF4FA" stroke="#004D80" stroke-width="2.2" stroke-linejoin="round"><path d="M0,0 H14 Q38,2 50,20 Q38,38 14,40 H0 Q13,20 0,0 Z"/><path d="M-7,0 Q6,20 -7,40" fill="none"/></g><g transform="translate(170,100)" fill="#EEF4FA" stroke="#004D80" stroke-width="2.2" stroke-linejoin="round"><path d="M0,0 H30 A20,20 0 0 1 30,40 H0 Z"/></g><path d="M220,50 H262" fill="none" stroke="#334155" stroke-width="2" stroke-linejoin="round"/><path d="M220,120 H262" fill="none" stroke="#334155" stroke-width="2" stroke-linejoin="round"/><text x="20" y="39" text-anchor="middle" dominant-baseline="central" font-size="17" fill="#334155">A</text><text x="20" y="62" text-anchor="middle" dominant-baseline="central" font-size="17" fill="#334155">B</text><text x="270" y="50" text-anchor="start" dominant-baseline="central" font-size="16" fill="#006C65">chiffre</text><text x="270" y="120" text-anchor="start" dominant-baseline="central" font-size="16" fill="#C2770B">retenue</text><text x="196" y="17" text-anchor="middle" dominant-baseline="central" font-size="13" fill="#64748B">XOR</text><text x="192" y="156" text-anchor="middle" dominant-baseline="central" font-size="13" fill="#64748B">ET</text></svg></div></div></div><p class="schema-cap">Deux portes pour additionner deux bits&nbsp;: c'est le <b>demi-additionneur</b>. Un point marque un fil qui se dédouble.</p></div>

Pour des nombres plus longs, on fait comme à l'école primaire&nbsp;: colonne par colonne, de droite à gauche, en propageant la retenue. Chaque boîte $+$ contient quelques portes, qui additionnent trois bits&nbsp;: les deux de la colonne et la retenue qui arrive.

<div class="dyn-fig">
<div class="fig-titre">Un additionneur à quatre bits</div>
<div class="po-addition"></div>
<p class="dyn-cap">Cliquez sur les bits de A et de B pour les changer. La retenue (en orange) court de droite à gauche&nbsp;: le dernier chiffre doit attendre tous les autres, et c'est ce délai que les vrais processeurs s'ingénient à raccourcir.</p>
</div>

<details class="encadre">
<summary class="encadre-titre">Un ordinateur sur la table de la cuisine</summary>
<p>En novembre 1937, George Stibitz, mathématicien aux laboratoires Bell, rapporte chez lui des relais téléphoniques mis au rebut. Sur sa table de cuisine, il les fixe à une planche avec des piles, des ampoules de lampe de poche et des languettes découpées dans une boîte de tabac en guise d'interrupteurs. L'engin additionne deux chiffres binaires et allume les ampoules correspondant au résultat.</p>
<p>Sa femme Dorothea le baptise «&nbsp;Model K&nbsp;», K comme <i>kitchen</i>. L'idée est celle de Shannon, la même année, à quelques centaines de kilomètres de là. Deux ans plus tard, les laboratoires Bell en tiraient un vrai calculateur à relais, capable de multiplier des nombres complexes.</p>
</details>

### L'universalité

Additionner, comparer, trier, afficher cette page&nbsp;: tout calcul revient à remplir un tableau qui associe une réponse à chaque entrée possible. Peut-on fabriquer **n'importe quel** tableau&nbsp;?

<div class="bloc bloc-def">
<div class="bloc-titre">Famille universelle</div>

Une famille de portes est **universelle** si, en les reliant entre elles, on peut réaliser toutes les fonctions qui transforment des bits en un bit.

</div>

<div class="bloc bloc-theo">
<div class="bloc-titre">NON, ET, OU suffisent</div>

La famille $\\{\text{NON},\text{ET},\text{OU}\\}$ est universelle.

</div>

<div class="bloc bloc-preuve">
<div class="bloc-titre">Une serrure par ligne</div>

Prenons le tableau de la fonction voulue et ne gardons que les lignes où la réponse est $1$. Pour chacune, on fabrique une serrure qui ne s'ouvre que pour elle, avec des NON et des ET. La ligne $a=1$, $b=0$, $c=1$ donne ainsi $a\land\lnot b\land c$.

On relie ensuite toutes les serrures par des OU&nbsp;: la sortie vaut $1$ dès que l'une d'elles s'ouvre, c'est-à-dire exactement sur les lignes voulues.

</div>

Trois sortes de briques, c'est encore trop. Une seule suffit&nbsp;: la porte **NON-ET** (*NAND*).

<div class="dyn-fig">
<div class="fig-titre">Tout avec des NON-ET</div>
<div class="po-nonet"></div>
<p class="dyn-cap">Chaque symbole est la même porte NON-ET. Changez les entrées et suivez les 1, en orange.</p>
</div>

<div class="bloc bloc-theo">
<div class="bloc-titre">Universalité du NON-ET</div>

La porte NON-ET est universelle à elle seule. La porte NON-OU aussi.

</div>

La vidéo suivante détaille la construction pour les deux portes.

{{< youtube-plus id="G3ThV7xoZDA" ratio="16x9" width="800px" rounded=true shadow=true >}}

À l'inverse, le ET et le OU réunis ne suffisent pas. Si l'on fait passer une entrée de 0 à 1, leur sortie ne peut jamais redescendre de 1 à 0. Aucun assemblage de ET et de OU ne fabriquera donc un NON&nbsp;: **il faut une brique qui sache dire non**.

<details class="encadre">
<summary class="encadre-titre">Du brouillon de Peirce à votre clé USB</summary>
<p>Charles Peirce avait compris vers 1880 qu'un seul connecteur suffisait, dans des notes qu'il ne publia pas. Henry Sheffer redécouvre le résultat en 1913, d'où le nom de <a href="/logique/propositions/semantique/">barre de Sheffer</a> donné au NON-ET par les logiciens.</p>
<p>Les électroniciens s'en sont emparés pour une raison très concrète&nbsp;: avec les transistors actuels, une porte NON-ET en demande quatre, alors qu'un ET en demande six, car on le fabrique en ajoutant un NON derrière un NON-ET. La négation, qui paraît un détour au logicien, est gratuite pour le transistor. La mémoire <i>flash NAND</i> des clés USB et des téléphones tire elle aussi son nom de cette porte&nbsp;: ses cellules sont reliées en série, comme les deux interrupteurs du ET.</p>
<p>Quant à l'ordinateur qui a guidé les astronautes d'Apollo jusqu'à la Lune, toute sa logique reposait sur l'autre porte universelle, le NON-OU, reproduite à quelques milliers d'exemplaires.</p>
</details>

## Calculer sans rien oublier

### Une porte qui oublie

Une porte ET répond 0. Qu'y avait-il à l'entrée&nbsp;? 00, 01 ou 10&nbsp;: impossible de le dire. Deux bits sont entrés, un seul est sorti, et le passé s'est perdu en route.

<div class="schema"><div class="sch-wrap"><div class="sch-card" style="--w:230px"><p class="sch-h"><b>ET</b></p><div class="sch-fig" style="--w:230px"><svg viewBox="10 8 220 146" role="img" aria-label="Porte ET : 00, 01 et 10 mènent tous à 0, 11 mène à 1."><defs><marker id="po-f970E53" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#970E53"/></marker></defs><text x="36" y="24" text-anchor="middle" dominant-baseline="central" font-size="17" fill="#334155">00</text><line x1="56" y1="24" x2="176" y2="62" stroke="#970E53" stroke-width="2" marker-end="url(#po-f970E53)"/><text x="36" y="62" text-anchor="middle" dominant-baseline="central" font-size="17" fill="#334155">01</text><line x1="56" y1="62" x2="176" y2="62" stroke="#970E53" stroke-width="2" marker-end="url(#po-f970E53)"/><text x="36" y="100" text-anchor="middle" dominant-baseline="central" font-size="17" fill="#334155">10</text><line x1="56" y1="100" x2="176" y2="62" stroke="#970E53" stroke-width="2" marker-end="url(#po-f970E53)"/><text x="36" y="138" text-anchor="middle" dominant-baseline="central" font-size="17" fill="#334155">11</text><line x1="56" y1="138" x2="176" y2="138" stroke="#970E53" stroke-width="2" marker-end="url(#po-f970E53)"/><text x="200" y="62" text-anchor="middle" dominant-baseline="central" font-size="17" fill="#334155" font-weight="bold">0</text><text x="200" y="138" text-anchor="middle" dominant-baseline="central" font-size="17" fill="#334155" font-weight="bold">1</text></svg></div><p class="sch-n">Trois passés possibles pour un même présent.</p></div><div class="sch-card" style="--w:230px"><p class="sch-h"><b>CNOT</b></p><div class="sch-fig" style="--w:230px"><svg viewBox="10 8 220 146" role="img" aria-label="Porte CNOT : 00 et 01 sont inchangés, 10 et 11 sont échangés."><defs><marker id="po-f004D80" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#004D80"/></marker></defs><text x="36" y="24" text-anchor="middle" dominant-baseline="central" font-size="17" fill="#334155">00</text><line x1="56" y1="24" x2="176" y2="24" stroke="#004D80" stroke-width="2" marker-end="url(#po-f004D80)"/><text x="36" y="62" text-anchor="middle" dominant-baseline="central" font-size="17" fill="#334155">01</text><line x1="56" y1="62" x2="176" y2="62" stroke="#004D80" stroke-width="2" marker-end="url(#po-f004D80)"/><text x="36" y="100" text-anchor="middle" dominant-baseline="central" font-size="17" fill="#334155">10</text><line x1="56" y1="100" x2="176" y2="138" stroke="#004D80" stroke-width="2" marker-end="url(#po-f004D80)"/><text x="36" y="138" text-anchor="middle" dominant-baseline="central" font-size="17" fill="#334155">11</text><line x1="56" y1="138" x2="176" y2="100" stroke="#004D80" stroke-width="2" marker-end="url(#po-f004D80)"/><text x="200" y="24" text-anchor="middle" dominant-baseline="central" font-size="17" fill="#334155" font-weight="bold">00</text><text x="200" y="62" text-anchor="middle" dominant-baseline="central" font-size="17" fill="#334155" font-weight="bold">01</text><text x="200" y="100" text-anchor="middle" dominant-baseline="central" font-size="17" fill="#334155" font-weight="bold">10</text><text x="200" y="138" text-anchor="middle" dominant-baseline="central" font-size="17" fill="#334155" font-weight="bold">11</text></svg></div><p class="sch-n">À chaque sortie son entrée&nbsp;: il suffit de remonter les flèches.</p></div></div><p class="schema-cap">À gauche, les flèches se rejoignent et l'information se perd. À droite, elles se croisent sans jamais se confondre.</p></div>

<div class="bloc bloc-def">
<div class="bloc-titre">Porte réversible</div>

Une porte est **réversible** si l'on peut toujours retrouver ses entrées à partir de ses sorties. Elle a alors autant de sorties que d'entrées, et ne fait que **permuter** les états possibles&nbsp;: deux états différents ne se rejoignent jamais.

</div>

Pourquoi s'en soucier&nbsp;? Parce qu'oublier coûte de l'énergie. En 1961, Rolf Landauer montre qu'effacer un bit dégage au minimum la chaleur $k\_B T\ln 2$. Ce n'est pas un défaut des composants, mais une conséquence du second principe de la thermodynamique, racontée dans la page [Information et thermodynamique](/physique/phistat/landauer/). Un calcul qui n'oublie rien n'a pas, lui, de coût minimal.

### Le NON commandé

Comment rendre un XOR réversible&nbsp;? En gardant l'une de ses entrées. On obtient la porte **CNOT** (*controlled NOT*)&nbsp;:

$$
(a,b)\longmapsto(a,\\;a\oplus b)
$$

où $\oplus$ désigne le XOR. Elle se lit comme un ordre&nbsp;: «&nbsp;si $a$ vaut $1$, retourne $b$&nbsp;». Appliquée deux fois, elle retourne $b$ deux fois, c'est-à-dire pas du tout&nbsp;: la porte CNOT est **son propre inverse**. Et si $b$ vaut $0$ au départ, on retrouve $(a,a)$ à la sortie&nbsp;: c'est une photocopieuse.

<details class="encadre">
<summary class="encadre-titre">Échanger deux verres sans troisième verre</summary>
<p>Pour échanger le contenu de deux verres, il faut un troisième verre. Pour échanger deux bits, non&nbsp;: trois CNOT suffisent, le deuxième étant monté à l'envers. On part de $(a,b)$, puis viennent $(a,a\oplus b)$, $(b,a\oplus b)$ et enfin $(b,a)$.</p>
<p>Les programmeurs connaissent bien ce tour de passe-passe, écrit <code>x ^= y; y ^= x; x ^= y;</code>. Il a longtemps servi à économiser une case mémoire, puis à briller en entretien d'embauche. Il cache un piège&nbsp;: appliqué à une case et à elle-même, il l'efface.</p>
</details>

La porte CNOT est-elle universelle&nbsp;? Non, et aucune porte réversible à deux fils ne l'est.

<div class="bloc bloc-preuve">
<div class="bloc-titre">Pourquoi deux fils ne suffisent pas</div>

Une porte réversible à deux fils permute les quatre états. Chacune de ses sorties vaut donc $1$ exactement deux fois sur quatre.

Or il n'y a que six fonctions de deux bits qui valent $1$ deux fois sur quatre&nbsp;: $a$, $b$, $a\oplus b$ et leurs négations. Toutes s'écrivent avec des XOR et des NON, et en les enchaînant on n'obtient jamais que des XOR et des NON.

Le ET, qui vaut $1$ une fois sur quatre, reste hors d'atteinte.

</div>

### La porte de Toffoli

Il faut donc un troisième fil. En 1980, Tommaso Toffoli propose d'ajouter une seconde commande au CNOT.

<div class="bloc bloc-def">
<div class="bloc-titre">Porte de Toffoli</div>

$$
(a,b,c)\longmapsto(a,\\;b,\\;c\oplus(a\land b))
$$

«&nbsp;Si $a$ **et** $b$ valent $1$, retourne $c$.&nbsp;»

</div>

Trois bits ont huit états, que l'on peut placer sur les huit sommets d'un cube. Chaque porte devient un déplacement. Une porte réversible fait changer les boules de place&nbsp;; une porte irréversible les empile.

<div class="dyn-fig">
<div class="fig-titre">Des portes qui se promènent sur un cube</div>
<div class="po-cube"></div>
<p class="dyn-cap">Chaque boule porte le nom de son état de départ. Sur le schéma, un disque plein est une commande, et le symbole ⊕ marque le fil retourné. Essayez Toffoli deux fois de suite, puis c&nbsp;←&nbsp;a&nbsp;ET&nbsp;b.</p>
</div>

Toute la puissance de la porte vient de ce qu'on peut choisir ce que l'on met sur ses fils.

<div class="schema"><div class="sch-wrap"><div class="sch-card" style="--w:200px"><p class="sch-h"><b>Un ET</b></p><div class="sch-fig" style="--w:200px"><svg viewBox="12 10 226 126" role="img" aria-label="Toffoli avec c égal à 0 : la troisième sortie est a ET b."><path d="M42,30 H148" fill="none" stroke="#334155" stroke-width="2" stroke-linejoin="round"/><text x="28" y="30" text-anchor="middle" dominant-baseline="central" font-size="17" fill="#334155" font-style="italic">a</text><text x="156" y="30" text-anchor="start" dominant-baseline="central" font-size="17" fill="#334155" font-style="italic">a</text><path d="M42,75 H148" fill="none" stroke="#334155" stroke-width="2" stroke-linejoin="round"/><text x="28" y="75" text-anchor="middle" dominant-baseline="central" font-size="17" fill="#334155" font-style="italic">b</text><text x="156" y="75" text-anchor="start" dominant-baseline="central" font-size="17" fill="#334155" font-style="italic">b</text><path d="M42,120 H148" fill="none" stroke="#334155" stroke-width="2" stroke-linejoin="round"/><text x="28" y="120" text-anchor="middle" dominant-baseline="central" font-size="17" fill="#C2770B" font-weight="bold">0</text><text x="156" y="120" text-anchor="start" dominant-baseline="central" font-size="15" fill="#006C65" font-weight="bold">a ET b</text><path d="M95,30 V120" fill="none" stroke="#004D80" stroke-width="2.4" stroke-linejoin="round"/><circle cx="95" cy="30" r="6" fill="#004D80"/><circle cx="95" cy="75" r="6" fill="#004D80"/><circle cx="95" cy="120" r="12" fill="#fff" stroke="#004D80" stroke-width="2.4"/><path d="M83,120 h24 M95,108 v24" stroke="#004D80" stroke-width="2.4"/></svg></div><p class="sch-n">On fixe $c=0$.</p></div><div class="sch-card" style="--w:200px"><p class="sch-h"><b>Un NON-ET</b></p><div class="sch-fig" style="--w:200px"><svg viewBox="12 10 226 126" role="img" aria-label="Toffoli avec c égal à 1 : la troisième sortie est a NON-ET b."><path d="M42,30 H148" fill="none" stroke="#334155" stroke-width="2" stroke-linejoin="round"/><text x="28" y="30" text-anchor="middle" dominant-baseline="central" font-size="17" fill="#334155" font-style="italic">a</text><text x="156" y="30" text-anchor="start" dominant-baseline="central" font-size="17" fill="#334155" font-style="italic">a</text><path d="M42,75 H148" fill="none" stroke="#334155" stroke-width="2" stroke-linejoin="round"/><text x="28" y="75" text-anchor="middle" dominant-baseline="central" font-size="17" fill="#334155" font-style="italic">b</text><text x="156" y="75" text-anchor="start" dominant-baseline="central" font-size="17" fill="#334155" font-style="italic">b</text><path d="M42,120 H148" fill="none" stroke="#334155" stroke-width="2" stroke-linejoin="round"/><text x="28" y="120" text-anchor="middle" dominant-baseline="central" font-size="17" fill="#C2770B" font-weight="bold">1</text><text x="156" y="120" text-anchor="start" dominant-baseline="central" font-size="15" fill="#006C65" font-weight="bold">NON-ET</text><path d="M95,30 V120" fill="none" stroke="#004D80" stroke-width="2.4" stroke-linejoin="round"/><circle cx="95" cy="30" r="6" fill="#004D80"/><circle cx="95" cy="75" r="6" fill="#004D80"/><circle cx="95" cy="120" r="12" fill="#fff" stroke="#004D80" stroke-width="2.4"/><path d="M83,120 h24 M95,108 v24" stroke="#004D80" stroke-width="2.4"/></svg></div><p class="sch-n">On fixe $c=1$.</p></div><div class="sch-card" style="--w:200px"><p class="sch-h"><b>Une copie</b></p><div class="sch-fig" style="--w:200px"><svg viewBox="12 10 226 126" role="img" aria-label="Toffoli avec b égal à 1 et c égal à 0 : la troisième sortie est une copie de a."><path d="M42,30 H148" fill="none" stroke="#334155" stroke-width="2" stroke-linejoin="round"/><text x="28" y="30" text-anchor="middle" dominant-baseline="central" font-size="17" fill="#334155" font-style="italic">a</text><text x="156" y="30" text-anchor="start" dominant-baseline="central" font-size="17" fill="#334155" font-style="italic">a</text><path d="M42,75 H148" fill="none" stroke="#334155" stroke-width="2" stroke-linejoin="round"/><text x="28" y="75" text-anchor="middle" dominant-baseline="central" font-size="17" fill="#C2770B" font-weight="bold">1</text><text x="156" y="75" text-anchor="start" dominant-baseline="central" font-size="17" fill="#334155">1</text><path d="M42,120 H148" fill="none" stroke="#334155" stroke-width="2" stroke-linejoin="round"/><text x="28" y="120" text-anchor="middle" dominant-baseline="central" font-size="17" fill="#C2770B" font-weight="bold">0</text><text x="156" y="120" text-anchor="start" dominant-baseline="central" font-size="15" fill="#006C65" font-weight="bold">a</text><path d="M95,30 V120" fill="none" stroke="#004D80" stroke-width="2.4" stroke-linejoin="round"/><circle cx="95" cy="30" r="6" fill="#004D80"/><circle cx="95" cy="75" r="6" fill="#004D80"/><circle cx="95" cy="120" r="12" fill="#fff" stroke="#004D80" stroke-width="2.4"/><path d="M83,120 h24 M95,108 v24" stroke="#004D80" stroke-width="2.4"/></svg></div><p class="sch-n">On fixe $b=1$ et $c=0$.</p></div></div><p class="schema-cap">La même porte, trois usages. En orange, les fils que l'on fixe&nbsp;; en vert, ce que l'on récupère.</p></div>

<div class="bloc bloc-theo">
<div class="bloc-titre">Universalité de la porte de Toffoli</div>

La porte de Toffoli est universelle, à condition de disposer de fils supplémentaires fixés à $0$ ou à $1$. **Tout calcul peut donc être mené de façon réversible.**

</div>

La preuve tient en une ligne&nbsp;: avec $c=1$, elle calcule un NON-ET, et l'on sait déjà que le NON-ET suffit à tout.

### Ranger son brouillon

Il reste un souci. Les portes de Toffoli conservent tous les résultats intermédiaires, et les fils se couvrent de brouillon. L'effacer nous ramènerait à la case départ, chaleur comprise.

En 1973, Charles Bennett trouve la parade&nbsp;: **calculer, copier, décalculer**. On fait le calcul, on photocopie le résultat avec des CNOT, puis on déroule tout le calcul à l'envers. Le brouillon se nettoie tout seul, sans que rien n'ait été effacé.

<div class="schema"><div class="sch-wrap"><div class="sch-card" style="--w:520px"><div class="sch-fig" style="--w:520px"><svg viewBox="4 6 470 174" role="img" aria-label="Astuce de Bennett : on calcule, on copie le résultat par un CNOT, puis on applique le calcul inversé, qui remet le brouillon à zéro."><path d="M66,34 H400" fill="none" stroke="#334155" stroke-width="2" stroke-linejoin="round"/><path d="M66,84 H124" fill="none" stroke="#334155" stroke-width="2" stroke-linejoin="round"/><path d="M184,84 H284" fill="none" stroke="#C2770B" stroke-width="3" stroke-linejoin="round"/><path d="M344,84 H400" fill="none" stroke="#334155" stroke-width="2" stroke-linejoin="round"/><path d="M66,134 H234" fill="none" stroke="#334155" stroke-width="2" stroke-linejoin="round"/><path d="M234,134 H400" fill="none" stroke="#006C65" stroke-width="3" stroke-linejoin="round"/><rect x="124" y="14" width="60" height="90" rx="8" fill="#EEF4FA" stroke="#004D80" stroke-width="2.2"/><rect x="284" y="14" width="60" height="90" rx="8" fill="#FBF1F5" stroke="#970E53" stroke-width="2.2"/><text x="154" y="59" text-anchor="middle" dominant-baseline="central" font-size="15" fill="#004D80">calcul</text><text x="314" y="50" text-anchor="middle" dominant-baseline="central" font-size="15" fill="#970E53">calcul</text><text x="314" y="68" text-anchor="middle" dominant-baseline="central" font-size="15" fill="#970E53">inversé</text><path d="M234,84 V134" fill="none" stroke="#006C65" stroke-width="2.4" stroke-linejoin="round"/><circle cx="234" cy="84" r="6" fill="#006C65"/><circle cx="234" cy="134" r="12" fill="#fff" stroke="#006C65" stroke-width="2.4"/><path d="M222,134 h24 M234,122 v24" stroke="#006C65" stroke-width="2.4"/><text x="58" y="34" text-anchor="end" dominant-baseline="central" font-size="15" fill="#334155">entrée</text><text x="58" y="84" text-anchor="end" dominant-baseline="central" font-size="15" fill="#334155">0 … 0</text><text x="58" y="134" text-anchor="end" dominant-baseline="central" font-size="15" fill="#334155">0</text><text x="408" y="34" text-anchor="start" dominant-baseline="central" font-size="15" fill="#334155">entrée</text><text x="408" y="84" text-anchor="start" dominant-baseline="central" font-size="15" fill="#334155">0 … 0</text><text x="408" y="134" text-anchor="start" dominant-baseline="central" font-size="15" fill="#006C65" font-weight="bold">résultat</text><text x="234" y="66" text-anchor="middle" dominant-baseline="central" font-size="13" fill="#C2770B">brouillon</text><text x="154" y="168" text-anchor="middle" dominant-baseline="central" font-size="14" fill="#64748B">1. calculer</text><text x="234" y="168" text-anchor="middle" dominant-baseline="central" font-size="14" fill="#64748B">2. copier</text><text x="314" y="168" text-anchor="middle" dominant-baseline="central" font-size="14" fill="#64748B">3. décalculer</text></svg></div></div></div><p class="schema-cap">À la fin, l'entrée est intacte, le brouillon est redevenu vierge et le résultat a été copié sur un fil à part.</p></div>

C'est le randonneur qui déroule un fil dans le labyrinthe, prend une photo du trésor et revient en rembobinant. Il lui reste la photo, et une bobine comme neuve.

### Calculer avec des boules de billard

Une porte réversible peut-elle exister pour de bon, sans dépenser d'énergie&nbsp;? En 1981, Edward Fredkin et Tommaso Toffoli répondent avec un billard idéal, sans frottement. Une boule présente vaut 1, une boule absente vaut 0. Deux trajectoires se croisent, et le ET naît du choc.

<div class="dyn-fig">
<div class="fig-titre">Le ET par collision</div>
<div class="po-billard"></div>
<p class="dyn-cap">Retirez une boule&nbsp;: l'autre file tout droit et sort par un autre chemin. Les quatre sorties suffisent à retrouver les entrées. Filmée à l'envers, la scène reste une partie de billard parfaitement plausible.</p>
</div>

Un choc ne fait pas encore un ordinateur. Il faut aussi amener les boules au bon endroit, au bon moment. Quelques **bandes** suffisent.

<div class="dyn-fig">
<div class="fig-titre">Cinq figures de billard</div>
<div class="po-bandes"></div>
<p class="dyn-cap">Dans la dernière figure, C joue le rôle d'un aiguilleur&nbsp;: sa présence envoie X sur une autre voie. En gris, toutes les routes possibles&nbsp;; en vert, les bandes.</p>
</div>

Dévier, décaler, retarder et croiser servent de fils. L'aiguillage, lui, est une vraie porte. En assemblant quelques-uns de ces circuits, on obtient toutes les autres, et un ordinateur entier peut, en principe, tenir dans une partie de billard. En pratique, la moindre erreur d'angle s'amplifie à chaque choc, et le calcul sombrerait dans le [chaos](/physique/chaos/) après quelques collisions. Leur [article](https://dspace.mit.edu/bitstream/handle/1721.1/149008/MIT-LCS-TM-197.pdf?sequence=1&isAllowed=y) se lit très bien.

### La porte de Fredkin

De ces boules est née la porte de **Fredkin**, que vous avez croisée sur le cube. Elle ne fabrique rien et n'efface rien&nbsp;: elle aiguille.

<div class="bloc bloc-def">
<div class="bloc-titre">Porte de Fredkin</div>

$$
(0,b,c)\longmapsto(0,b,c)\qquad\qquad(1,b,c)\longmapsto(1,c,b)
$$

«&nbsp;Si $a$ vaut $1$, échange $b$ et $c$.&nbsp;»

</div>

<div class="dyn-fig">
<div class="fig-titre">Un aiguillage qui calcule</div>
<div class="po-fredkin"></div>
<p class="dyn-cap">Chaque 1 est un jeton qui traverse la porte. En fixant un ou deux fils, on lit le résultat voulu à la sortie encadrée de vert.</p>
</div>

Elle sait faire un ET et un NON&nbsp;: elle est donc **universelle** elle aussi, à condition de disposer de fils fixés à $0$ ou à $1$. Elle a surtout une propriété que la porte de Toffoli n'a pas&nbsp;: il sort toujours **autant de 1** qu'il en est entré, comme un billard conserve ses boules. Fredkin et Toffoli parlent de *logique conservative*. Appliquée deux fois de suite, elle remet tout en place&nbsp;: elle est son propre inverse.

<details class="encadre">
<summary class="encadre-titre">Un message pour demain matin</summary>
<p>Un fil transmet un bit, une mémoire le conserve. Ce sont deux métiers différents, semble-t-il. Fredkin et Toffoli n'en voient qu'un.</p>
<p>Laissez un mot sur votre bureau pour le retrouver demain&nbsp;: pour vous, il n'a pas bougé, il a été <i>conservé</i>. Pour un observateur posté sur le Soleil, il a parcouru un million de kilomètres dans la nuit&nbsp;: il a été <i>transmis</i>. Tout dépend du référentiel. Se souvenir, c'est envoyer un message à soi-même, plus tard.</p>
<p>Leur logique n'a donc besoin que d'un seul composant en plus de la porte&nbsp;: un fil que le bit met un temps à parcourir. Refermé sur lui-même, il devient une mémoire. C'est aussi en faisant revenir une sortie à l'entrée que l'on <a href="/info/ordinateur/#un-bit-qui-reste">retient un bit</a> dans un ordinateur ordinaire.</p>
</details>

<details class="encadre">
<summary class="encadre-titre">Le professeur sans diplôme et le prix Nobel</summary>
<p>Edward Fredkin a quitté l'université sans diplôme pour devenir pilote de chasse dans l'armée de l'air américaine, avant de se prendre de passion pour les ordinateurs. À 34 ans, il est professeur au MIT. Il a même possédé une île des Caraïbes, qu'il a revendue au milliardaire Richard Branson.</p>
<p>En 1974, il passe un an à Caltech auprès de Richard Feynman, et les deux hommes concluent un marché&nbsp;: Fredkin enseignera l'informatique à Feynman, qui lui enseignera la mécanique quantique. De ces années-là date la porte réversible de Fredkin. Et Feynman, une décennie plus tard, dessinera les plans d'un ordinateur quantique dont les portes sont des NON, des CNOT et des Toffoli.</p>
</details>

<details class="encadre">
<summary class="encadre-titre">Un ordinateur à crabes</summary>
<p>En 2011, Yukio-Pegio Gunji, Yuta Nishiyama et Andrew Adamatzky remplacent les boules de billard par <a href="https://content.wolfram.com/sites/13/2019/01/20-2-2.pdf">des crabes soldats</a>, qui se déplacent en essaims compacts. Un essaim lancé dans un couloir va tout droit&nbsp;; deux essaims qui se rencontrent fusionnent et repartent ensemble dans une troisième direction. Un couloir pour «&nbsp;A et B&nbsp;», un pour «&nbsp;A sans B&nbsp;», un pour «&nbsp;B sans A&nbsp;»&nbsp;: c'est notre porte à collisions.</p>
<p>La simulation fonctionne bien. Avec de vrais crabes, le OU est assez fiable et le ET beaucoup moins. Le crabe a ses humeurs, que le transistor n'a pas.</p>
</details>

## Les portes quantiques

### Du bit à la flèche

Un bit est au pôle nord (0) ou au pôle sud (1). Un **qubit** peut pointer n'importe où sur le globe. Son état s'écrit

$$
\alpha\\,\lvert 0\rangle+\beta\\,\lvert 1\rangle,
\qquad \lvert\alpha\rvert^2+\lvert\beta\rvert^2=1,
$$

où les **amplitudes** $\alpha$ et $\beta$ sont des nombres complexes. Quand on le mesure, il répond $0$ avec la probabilité $\lvert\alpha\rvert^2$ et $1$ avec la probabilité $\lvert\beta\rvert^2$. Plus la flèche est haute, plus le 0 est probable&nbsp;; sur l'équateur, c'est pile ou face.

Un système quantique isolé n'oublie rien&nbsp;: son évolution est toujours réversible. La section précédente n'était donc pas un détour. **Une porte quantique est obligatoirement une porte réversible.**

<div class="bloc bloc-def">
<div class="bloc-titre">Porte quantique</div>

Une **porte quantique** est une transformation linéaire des amplitudes qui conserve la somme des probabilités. Sa matrice $U$ est dite **unitaire**&nbsp;: $U^\dagger U=I$, si bien que $U^\dagger$ défait ce que $U$ a fait.

</div>

Sur un seul bit, il n'existe que deux portes réversibles&nbsp;: ne rien faire, ou NON. Sur un qubit, il y en a une infinité&nbsp;: **toutes les rotations de la sphère**.

<div class="dyn-fig">
<div class="fig-titre">Les portes à un qubit font tourner la sphère</div>
<div class="po-bloch"></div>
<p class="dyn-cap">En magenta, l'état du qubit&nbsp;; en orange, l'axe de rotation et le chemin parcouru. Les barres donnent la probabilité de lire 0 ou 1. Essayez H puis Z puis H, et comparez avec X.</p>
</div>

Les plus courantes s'écrivent

$$
X=\begin{pmatrix}0&1\\\\1&0\end{pmatrix},\quad
Z=\begin{pmatrix}1&0\\\\0&-1\end{pmatrix},\quad
H=\frac{1}{\sqrt2}\begin{pmatrix}1&1\\\\1&-1\end{pmatrix}.
$$

$X$ est le NON habituel. $Z$ change le signe de $\lvert1\rangle$ et n'a aucun équivalent classique. $H$, la porte de **Hadamard**, transforme une certitude en pile ou face, et réciproquement.

### La moitié d'un NON

Cherchez une opération qui, répétée deux fois, donne un NON. Avec des bits, il n'y en a pas&nbsp;: sur les quatre fonctions d'un bit vers un bit, aucune ne convient. Sur la sphère, la réponse saute aux yeux. Le NON est un demi-tour, sa moitié est un quart de tour&nbsp;:

$$
\sqrt{\text{NON}}=\frac{1}{2}\begin{pmatrix}1+\mathrm{i}&1-\mathrm{i}\\\\1-\mathrm{i}&1+\mathrm{i}\end{pmatrix}.
$$

Cette porte existe, et on la trouve dans le commerce&nbsp;: c'est une **lame semi-réfléchissante**, un miroir qui laisse passer la moitié de la lumière. Envoyons-y un photon.

<div class="schema"><div class="sch-wrap"><div class="sch-card" style="--w:224px"><p class="sch-h"><b>Une lame&nbsp;: √NON</b></p><div class="sch-fig" style="--w:224px"><svg viewBox="0 14 224 112" role="img" aria-label="Un photon arrive par la voie 0 sur une lame semi-réfléchissante : il ressort par chaque voie une fois sur deux."><path d="M20,100 H70" fill="none" stroke="#C2770B" stroke-width="4" stroke-linejoin="round"/><path d="M20,40 H70" fill="none" stroke="#94A3B8" stroke-width="2" stroke-linejoin="round"/><path d="M90,100 H170" fill="none" stroke="#C2770B" stroke-width="3" stroke-linejoin="round" stroke-dasharray="7 5"/><path d="M90,40 H170" fill="none" stroke="#C2770B" stroke-width="3" stroke-linejoin="round" stroke-dasharray="7 5"/><rect x="69" y="22" width="22" height="96" rx="6" fill="#DCE8F4" stroke="#004D80" stroke-width="2.2"/><circle cx="34" cy="100" r="8" fill="#FBD46D" stroke="#C2770B" stroke-width="2"/><text x="8" y="40" text-anchor="middle" dominant-baseline="central" font-size="15" fill="#64748B">1</text><text x="8" y="100" text-anchor="middle" dominant-baseline="central" font-size="15" fill="#64748B">0</text><text x="178" y="40" text-anchor="start" dominant-baseline="central" font-size="16" fill="#C2770B" font-weight="bold">50 %</text><text x="178" y="100" text-anchor="start" dominant-baseline="central" font-size="16" fill="#C2770B" font-weight="bold">50 %</text></svg></div></div><div class="sch-card" style="--w:334px"><p class="sch-h"><b>Deux lames&nbsp;: NON</b></p><div class="sch-fig" style="--w:334px"><svg viewBox="0 14 334 112" role="img" aria-label="Un photon arrive par la voie 0 et traverse deux lames : il ressort toujours par la voie 1."><path d="M20,100 H70" fill="none" stroke="#C2770B" stroke-width="4" stroke-linejoin="round"/><path d="M20,40 H70" fill="none" stroke="#94A3B8" stroke-width="2" stroke-linejoin="round"/><path d="M90,100 H180" fill="none" stroke="#C2770B" stroke-width="3" stroke-linejoin="round" stroke-dasharray="7 5"/><path d="M90,40 H180" fill="none" stroke="#C2770B" stroke-width="3" stroke-linejoin="round" stroke-dasharray="7 5"/><path d="M200,40 H270" fill="none" stroke="#C2770B" stroke-width="4" stroke-linejoin="round"/><path d="M200,100 H270" fill="none" stroke="#94A3B8" stroke-width="2" stroke-linejoin="round"/><rect x="69" y="22" width="22" height="96" rx="6" fill="#DCE8F4" stroke="#004D80" stroke-width="2.2"/><rect x="179" y="22" width="22" height="96" rx="6" fill="#DCE8F4" stroke="#004D80" stroke-width="2.2"/><circle cx="34" cy="100" r="8" fill="#FBD46D" stroke="#C2770B" stroke-width="2"/><text x="8" y="40" text-anchor="middle" dominant-baseline="central" font-size="15" fill="#64748B">1</text><text x="8" y="100" text-anchor="middle" dominant-baseline="central" font-size="15" fill="#64748B">0</text><text x="278" y="40" text-anchor="start" dominant-baseline="central" font-size="16" fill="#C2770B" font-weight="bold">100 %</text><text x="278" y="100" text-anchor="start" dominant-baseline="central" font-size="16" fill="#64748B" font-weight="bold">0 %</text></svg></div></div></div><p class="schema-cap">Le photon arrive par la voie 0. Une lame le partage entre les deux voies, une seconde les réunit et l'envoie à coup sûr sur la voie 1. Ce montage est un interféromètre de Mach-Zehnder.</p></div>

Après une lame, le photon est détecté une fois sur deux sur chaque voie, comme à pile ou face. On s'attend à ce qu'une seconde lame brouille encore les cartes. C'est l'inverse&nbsp;: il sort **toujours** par l'autre voie. Le hasard ajouté au hasard a donné une certitude, parce que ce ne sont pas les probabilités qui s'additionnent, mais les amplitudes. Vers la voie de départ, les deux chemins se compensent&nbsp;; vers l'autre, ils se renforcent.

<details class="encadre">
<summary class="encadre-titre">Pourquoi il faut des nombres complexes</summary>
<p>Peut-on fabriquer $\sqrt{\text{NON}}$ avec des nombres réels, par exemple avec des probabilités&nbsp;? Il faudrait une matrice $M$ telle que $M^2=X$. Prenons les déterminants&nbsp;: $\det(M)^2=\det(X)=-1$. Aucun nombre réel n'a pour carré $-1$.</p>
<p>La question «&nbsp;quelle est la moitié d'un NON&nbsp;?&nbsp;» est donc cousine de «&nbsp;quelle est la racine de $-1$&nbsp;?&nbsp;», et la nature a répondu aux deux de la même façon. David Deutsch, l'un des pères du calcul quantique, en tire une leçon pour les logiciens&nbsp;: puisqu'un objet physique la réalise, la racine du NON mérite sa place parmi les opérations logiques. La logique dépend un peu de l'univers où l'on se trouve.</p>
</details>

### Deux qubits&nbsp;: signes et intrication

Avec deux qubits, il y a quatre amplitudes, une pour chacun des états 00, 01, 10 et 11. Le CNOT garde sa définition, «&nbsp;si le premier vaut 1, retourne le second&nbsp;», mais il s'applique dans toutes les branches à la fois. Avancez pas à pas.

<div class="dyn-fig">
<div class="fig-titre">Quatre petits circuits</div>
<div class="po-circuit"></div>
<p class="dyn-cap">La hauteur d'une barre est une amplitude, bleue si elle est positive, magenta si elle est négative. La probabilité est son carré&nbsp;: les signes ne se voient pas à la mesure, mais ils décident de la suite.</p>
</div>

Le premier circuit fabrique une **paire intriquée**, celle des [expériences EPR](/physique/quantique/epr/)&nbsp;: chaque qubit, pris seul, répond au hasard, et pourtant leurs réponses sont toujours identiques. Le CNOT, simple photocopieuse pour des bits, ne photocopie donc pas une superposition&nbsp;: il l'étend à deux qubits. C'est tout le sens du **théorème de non-clonage**&nbsp;: aucune porte quantique ne copie un état inconnu.

### L'universalité, saison 2

Il existe une infinité de rotations. Peut-on espérer les obtenir toutes avec quelques portes&nbsp;? Exactement, non. Mais on peut s'en approcher autant que l'on veut.

<div class="bloc bloc-theo">
<div class="bloc-titre">Familles universelles quantiques</div>

Avec les portes $H$, $T$ et CNOT, on approche toute transformation quantique avec la précision que l'on veut.

La porte de Toffoli et la porte $H$ suffisent aussi à mener n'importe quel calcul quantique.

</div>

Le second énoncé, démontré par Yaoyun Shi en 2003, a quelque chose de vertigineux. La porte de Toffoli fait à elle seule tout le calcul classique. Ajoutez-lui la seule porte $H$, qui met les fils en superposition, et vous avez tout le calcul quantique.

Le premier cache une autre surprise. $H$ et CNOT créent déjà superpositions et intrication à volonté. Pourtant, avec $H$, $S$ et CNOT seulement, un ordinateur ordinaire suit le calcul sans peine&nbsp;: c'est le théorème de Gottesman et Knill, voisin du [modèle-jouet de Spekkens](/physique/quantique/spekkens/#le-formalisme-stabilisateur). **L'intrication ne suffit donc pas** à dépasser les machines classiques. Il faut le petit huitième de tour de la porte $T$, et c'est souvent la porte la plus coûteuse à protéger des erreurs.

Dernier contraste&nbsp;: classiquement, il faut au moins une porte à trois fils pour calculer de façon réversible. En quantique, la porte de Toffoli se démonte en six CNOT et quelques rotations à un qubit. Les portes à deux fils suffisent, car les rotations offrent des étapes intermédiaires que les bits n'ont pas.

<details class="encadre">
<summary class="encadre-titre">Mai 1981, une photo sur une pelouse</summary>
<p>Du 6 au 8 mai 1981, une cinquantaine de chercheurs se réunissent dans un manoir du MIT, Endicott House, pour un colloque au titre étrange&nbsp;: la physique du calcul. Bien des personnages de cette page sont là&nbsp;: Landauer, Bennett, Fredkin, Toffoli, Feynman. Sur la photo de groupe figure aussi Konrad Zuse, qui avait construit dans le salon de ses parents, à Berlin, l'un des tout premiers ordinateurs. Bennett, lui, n'y est pas&nbsp;: c'est lui qui tient l'appareil.</p>
<p>Feynman y lance l'idée que, pour simuler la nature, qui est quantique, il faudrait un ordinateur quantique. Le domaine était né, au croisement de deux questions qui semblaient n'intéresser personne&nbsp;: combien coûte un calcul, et peut-on le faire à l'envers&nbsp;?</p>
</details>

## En un coup d'œil

<div class="tableau-large">
<table class="tbl">
<tr><th></th><th>Portes classiques</th><th>Portes réversibles</th><th>Portes quantiques</th></tr>
<tr><th>Ce qui circule</th><td>des bits</td><td>des bits</td><td>des amplitudes</td></tr>
<tr><th>Une porte est</th><td>une fonction</td><td>une permutation</td><td>une rotation (unitaire)</td></tr>
<tr><th>Portes à un fil</th><td>4</td><td>2</td><td>une infinité</td></tr>
<tr><th>Peut-on revenir en arrière&nbsp;?</th><td>en général, non</td><td>oui</td><td>oui, jusqu'à la mesure</td></tr>
<tr><th>Peut-on copier&nbsp;?</th><td>oui</td><td>oui, avec un CNOT</td><td>non (non-clonage)</td></tr>
<tr><th>Famille universelle</th><td>NON-ET</td><td>Toffoli</td><td>Toffoli et <i>H</i>, ou <i>H</i>, <i>T</i> et CNOT</td></tr>
</table>
</div>

**Pour continuer**&nbsp;: [comment ces portes deviennent un ordinateur](/info/ordinateur/), [la logique des propositions](/logique/propositions/semantique/), [ce que coûte l'oubli](/physique/phistat/landauer/), [les fondations de la mécanique quantique](/physique/quantique/fondations/).

## Références

Shannon, C. E. « A Symbolic Analysis of Relay and Switching Circuits », *Transactions of the AIEE* 57, 713 (1938).<br>
Landauer, R. « Irreversibility and Heat Generation in the Computing Process », *IBM Journal of Research and Development* 5, 183 (1961).<br>
Bennett, C. H. « Logical Reversibility of Computation », *IBM Journal of Research and Development* 17, 525 (1973).<br>
Fredkin, E. et Toffoli, T. « Conservative Logic », rapport MIT/LCS/TM-197 (mai 1981), puis *International Journal of Theoretical Physics* 21, 219 (1982). [🌐](https://dspace.mit.edu/bitstream/handle/1721.1/149008/MIT-LCS-TM-197.pdf?sequence=1&isAllowed=y)<br>
Shi, Y. « Both Toffoli and Controlled-NOT Need Little Help to Do Universal Quantum Computing », *Quantum Information and Computation* 3, 84 (2003). [🌐](https://arxiv.org/abs/quant-ph/0205115)<br>
Shende, V. V. et Markov, I. L. « On the CNOT-cost of TOFFOLI gates », *Quantum Information and Computation* 9, 461 (2009). [🌐](https://arxiv.org/abs/0803.2316)<br>
Gunji, Y.-P., Nishiyama, Y. et Adamatzky, A. « Robust Soldier Crab Ball Gate », *Complex Systems* 20, 93 (2011). [🌐](https://arxiv.org/abs/1204.1749)

<script src="/js/dynsys.js"></script>
<script src="/js/portes.js"></script>
