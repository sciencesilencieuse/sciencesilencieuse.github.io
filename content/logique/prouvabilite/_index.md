+++
title = "Prouvabilité et incomplétude"
date = 2026-11-13T10:00:00+01:00
weight = 4
css = "logique.css"
+++

# Prouvabilité et incomplétude
<p class="chap-sous">Quand l'arithmétique parle de ses propres preuves</p>

Cette rubrique réunit les deux fils des précédentes. L'**arithmétique de Peano**, une théorie écrite en [calcul des prédicats](../predicats/), sait parler de ses propres démonstrations&nbsp;; la **boîte** de la [logique modale](../modale/) permet de mettre en forme ce qu'elle en dit. Plutôt que de suivre la démonstration classique des théorèmes de Gödel, entièrement menée dans l'arithmétique, on les lit ici avec les outils de la logique modale.

Voici sans doute l'usage le plus étonnant de la boîte. On lit désormais $\Box\phi$ comme «&nbsp;**$\phi$ est prouvable**&nbsp;» (dans une théorie fixée, par exemple l'arithmétique), et $\Diamond\phi=\neg\Box\neg\phi$ comme «&nbsp;on ne peut pas réfuter $\phi$&nbsp;», c'est-à-dire «&nbsp;$\phi$ est compatible avec la théorie&nbsp;». Avec ce simple changement de lecture, les théorèmes d'incomplétude de Gödel, réputés ardus, tiennent en quelques lignes de logique modale.

<div class="encadre anecdote">
<div class="encadre-titre">Gödel sur l'île des chevaliers et des filous</div>

Dans *Forever Undecided* (1987), Raymond Smullyan fait tenir toute l'affaire dans une énigme. Un logicien visite l'île où les chevaliers disent toujours vrai et où les filous mentent toujours. Ce logicien est **fiable**&nbsp;: il ne croit jamais rien de faux. Un habitant lui déclare&nbsp;:

<p style="text-align:center;"><i>«&nbsp;Vous ne croirez jamais que je suis un chevalier.&nbsp;»</i></p>

Si l'habitant était un filou, sa phrase serait fausse&nbsp;: le logicien finirait donc par croire que c'est un chevalier, et croirait une chose fausse, ce qui est exclu. C'est donc un chevalier, sa phrase est vraie… et le logicien ne le croira jamais. Il existe une vérité que ce logicien, pourtant irréprochable, ne peut pas atteindre.

Le plus piquant est que *nous* venons de le démontrer. Pourquoi le logicien ne tiendrait-il pas le même raisonnement&nbsp;? Parce que ce raisonnement s'appuie sur sa propre fiabilité&nbsp;: s'il s'en croyait assuré, il conclurait «&nbsp;c'est un chevalier&nbsp;», et la phrase deviendrait fausse. Un logicien fiable ne peut pas être certain de l'être. Remplacez «&nbsp;croire&nbsp;» par «&nbsp;prouver&nbsp;» et «&nbsp;fiable&nbsp;» par «&nbsp;cohérent&nbsp;»&nbsp;: ce sont les deux théorèmes de Gödel.

</div>

## Des nombres qui parlent de preuves

Souhaitant éprouver la solidité de l'édifice mathématique, et d'abord de l'arithmétique, Gödel imagine en 1931 une méthode astucieuse, une sorte de hack, pour faire parler l'arithmétique d'elle-même. Le cadre est l'arithmétique de Peano $\text{PA}$&nbsp;: une théorie, c'est-à-dire un ensemble d'axiomes, écrite en [logique du premier ordre](../predicats/preuve/#vers-larithmétique) et dont les entiers naturels sont un modèle. Gödel associe à chaque formule $\phi$ un numéro, son **code de Gödel**, noté $\ulcorner\phi\urcorner$. Un énoncé sur les nombres peut alors, de façon détournée, être un énoncé sur les formules.

Ce qui semblait à l'époque un tour de force est devenu banal à l'ère de l'informatique. Pour associer un nombre unique à une formule, il suffit de regarder le code binaire du fichier où elle est écrite (en ajoutant un «&nbsp;1&nbsp;» au début si ça commence par des «&nbsp;0&nbsp;»).

On peut coder de même un arbre de preuve complet, comme tout ce qu'on peut taper dans un traitement de texte. Dès lors, «&nbsp;$\phi$ est prouvable&nbsp;» devient une affirmation arithmétique&nbsp;: *il existe un entier qui est le code d'une preuve de la formule de code $\ulcorner\phi\urcorner$*. Gödel construit la formule qui dit cela et la baptise $\text{Bew}(x)$, de l'allemand *beweisbar*, «&nbsp;prouvable&nbsp;». Notre boîte n'est qu'une abréviation&nbsp;:

<p style="text-align:center;">$\Box\phi$ désigne la formule arithmétique $\text{Bew}(\ulcorner\phi\urcorner)$.</p>

<div style="position:relative;width:500px;max-width:100%;margin-right:auto;margin-left:auto;border-radius:10px">
<img src="/godprouve.png" style="border-radius:10px;">
</div>

Que sait l'arithmétique de sa propre prouvabilité&nbsp;? Trois choses, appelées **conditions de dérivabilité** (elles sont dues à Hilbert, Bernays et Löb), et qui vont nous rappeler des souvenirs&nbsp;:

<div class="tableau-large">
<table class="tab-recap">
<tr><th>Ce que l'arithmétique démontre</th><th>Lecture</th><th>En logique modale</th></tr>
<tr><td>si $\vdash\phi$, alors $\vdash\Box\phi$</td><td class="g">une preuve de $\phi$ étant un objet fini, on peut vérifier que c'en est une</td><td class="g">règle de nécessitation</td></tr>
<tr><td>$\vdash\Box(\phi\rightarrow\psi)\rightarrow(\Box\phi\rightarrow\Box\psi)$</td><td class="g">les preuves s'enchaînent par <i>modus ponens</i></td><td class="g">axiome $\text{(K)}$</td></tr>
<tr><td>$\vdash\Box\phi\rightarrow\Box\Box\phi$</td><td class="g">si $\phi$ est prouvable, on peut prouver qu'elle l'est</td><td class="g">axiome $\text{(4)}$</td></tr>
</table>
</div>

Autrement dit, la prouvabilité se comporte comme la boîte de la logique $\textbf{K4}$, et tout ce qu'on démontre dans $\textbf{K4}$ est vrai de $\text{Bew}$. En revanche, on se gardera d'ajouter l'axiome $\text{(T)}=\Box\phi\rightarrow\phi$, «&nbsp;ce qui est prouvable est vrai&nbsp;». Il a l'air inoffensif, il est même *vrai* si la théorie est saine. Mais la théorie ne peut pas le *démontrer*&nbsp;: le [théorème de Löb](#le-théorème-de-löb) dira pourquoi.

## Le lemme de diagonalisation

Il manque un ingrédient&nbsp;: des formules qui parlent d'elles-mêmes. À première vue, c'est impossible. Une formule qui contiendrait son propre code serait plus longue que ce code, lequel est au moins aussi long qu'elle… Un programme qui voudrait afficher son propre texte bute sur la même difficulté&nbsp;: `print("print(\"print(...)\")")` ne fait que repousser le problème indéfiniment.

L'astuce consiste à ne jamais citer le tout, mais seulement un **gabarit**, accompagné d'une **recette** pour reconstituer le tout à partir du gabarit. Le philosophe Quine en a donné une version en langue naturelle, sans jamais écrire «&nbsp;cette phrase&nbsp;»&nbsp;:

<p style="text-align:center;">«&nbsp;précédé de sa propre citation, donne une phrase qui a la propriété $S$&nbsp;»<br>précédé de sa propre citation, donne une phrase qui a la propriété $S$.</p>

La phrase a deux morceaux&nbsp;: un gabarit, entre guillemets, et une recette qui dit quoi en faire («&nbsp;le faire précéder de sa propre citation&nbsp;»). Appliquée au gabarit, la recette reconstitue exactement la phrase entière. La phrase parle donc d'elle-même sans jamais se contenir.

<div class="encadre">
<div class="encadre-titre">Un programme qui s'affiche lui-même</div>

Les informaticiens appellent ***quine***, en hommage au philosophe, un programme qui affiche son propre code. En Python, deux lignes suffisent (lancez-le, puis comparez le résultat au code)&nbsp;:

{{< runpython lang="python" mode="toggle" default="code" height="auto" >}}
s = 's = %r\nprint(s %% s)'
print(s % s)
{{< /runpython >}}

On y retrouve le découpage de Quine&nbsp;:
- la chaîne `s` est le **gabarit**, avec un trou `%r`&nbsp;;
- `s % s` est la **recette**&nbsp;: elle remplit le trou avec la citation de `s` (son texte entre guillemets), c'est-à-dire «&nbsp;précédé de sa propre citation&nbsp;»&nbsp;;
- le résultat est le texte complet du programme, qu'il ne reste qu'à afficher.

Rien n'oblige à se contenter d'afficher son code&nbsp;: le programme peut calculer ce qu'il veut à son sujet. Celui-ci compte les lettres «&nbsp;e&nbsp;» de son propre texte&nbsp;:

{{< runpython lang="python" mode="toggle" default="code" height="auto" >}}
s = 's = %r\ncode = s %% s\nprint(code.count("e"), "lettres e dans mon propre code")'
code = s % s
print(code.count("e"), "lettres e dans mon propre code")
{{< /runpython >}}

C'est exactement le lemme qui suit&nbsp;: pour n'importe quelle propriété $S$ (ici «&nbsp;compter les e&nbsp;»), on fabrique un objet qui applique $S$ à son propre code.

</div>

<div class="bloc bloc-theo">
<div class="bloc-titre">Lemme de diagonalisation</div>
<p>
Pour toute formule arithmétique $S(x)$ à une variable libre, il existe un énoncé $\phi$ tel que</p>
<p style="text-align:center;">$\vdash\phi\leftrightarrow S(\ulcorner\phi\urcorner)$.</p>
</div>

Une formule $S(x)$ à une [variable libre](../predicats/langage/#variables-libres-variables-liées) exprime une **propriété** des nombres&nbsp;: en remplaçant $x$ par un nombre $n$, on obtient un énoncé $S(n)$ qui dit si $n$ a cette propriété, comme «&nbsp;$x$ est pair&nbsp;» ou «&nbsp;$x$ est le code d'une formule prouvable&nbsp;». Et puisque chaque formule a un code, une propriété des nombres devient du même coup une propriété des formules&nbsp;: $S(\ulcorner\phi\urcorner)$ dit que la formule $\phi$ a la propriété $S$. Le lemme affirme donc que, quelle que soit la propriété $S$, il existe une formule qui dit d'elle-même «&nbsp;j'ai la propriété $S$&nbsp;». La preuve suit pas à pas la recette de Quine.

<div class="bloc bloc-preuve">
<div class="bloc-titre">Étape 1 : la recette $d$</div>
<p>Si $n$ est le code d'une formule $A(x)$ à une variable libre, on note $d(n)$ le code de la formule obtenue en appliquant $A$ à son propre code&nbsp;:</p>
<p style="text-align:center;">$d(\ulcorner A(x)\urcorner)=\ulcorner A(\ulcorner A(x)\urcorner)\urcorner$.</p>
<p>Par exemple $d(\ulcorner x=0 \urcorner)=\ulcorner\,\ulcorner x=0 \urcorner = 0\,\urcorner$&nbsp;: la formule «&nbsp;$x$ est nul&nbsp;», appliquée à son propre code, affirme que son code est nul (ce qui est faux, mais peu importe). C'est le «&nbsp;précédé de sa propre citation&nbsp;» de Quine, ou le <code>s % s</code> du programme. La fonction $d$ se calcule mécaniquement (décoder, substituer, recoder)&nbsp;: l'arithmétique sait donc en parler.</p>
<p><b>Étape 2 : le gabarit $g$.</b> On pose $g(x)=S(d(x))$, qui affirme «&nbsp;la diagonale de $x$ a la propriété $S$&nbsp;». C'est le gabarit entre guillemets de la phrase de Quine, ou la chaîne <code>s</code> du programme.</p>
<p><b>Étape 3 : le gabarit appliqué à lui-même.</b> On pose $\phi=g(\ulcorner g(x)\urcorner)$.</p>
<p><b>Étape 4 : la vérification.</b> Par définition de $g$, l'énoncé $\phi$ affirme $S\big(d(\ulcorner g(x)\urcorner)\big)$. Or, par définition de $d$, $d(\ulcorner g(x)\urcorner)=\ulcorner g(\ulcorner g(x)\urcorner)\urcorner=\ulcorner\phi\urcorner$. L'énoncé $\phi$ affirme donc $S(\ulcorner\phi\urcorner)$&nbsp;: il dit de lui-même qu'il a la propriété $S$. Comme ce calcul de $d$ est mécanique, l'arithmétique sait le refaire, et elle démontre $\phi\leftrightarrow S(\ulcorner\phi\urcorner)$.</p>
</div>

Le schéma ci-dessous montre pourquoi l'on parle de **diagonalisation**. On range toutes les formules à une variable en lignes et tous les codes $n_0, n_1,\ldots$ en colonnes&nbsp;; la case $A_i(n_j)$ applique la formule $A_i$ au code de $A_j$. La recette $d$ parcourt la diagonale (en rose), où chaque formule est appliquée à son propre code.

<div class="svg-container" style="text-align:center;margin:1em 0 0.4em;">
<svg viewBox="0 0 560 300" role="img" aria-label="Tableau diagonal : lignes = formules, colonnes = codes ; la ligne de g renvoie à la diagonale et, dans sa propre colonne, à elle-même" style="width:100%;max-width:560px;height:auto;">
<defs><marker id="dg-fl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#004D80"/></marker></defs>
<text x="144.0" y="32" text-anchor="middle" font-size="16" fill="#334155" font-family="Georgia,'Times New Roman',serif" font-style="italic">n<tspan dy="4" font-size="11">0</tspan><tspan dy="-4"></tspan></text>
<text x="248.0" y="32" text-anchor="middle" font-size="16" fill="#334155" font-family="Georgia,'Times New Roman',serif" font-style="italic">n<tspan dy="4" font-size="11">1</tspan><tspan dy="-4"></tspan></text>
<text x="352.0" y="32" text-anchor="middle" font-size="16" fill="#334155" font-family="Georgia,'Times New Roman',serif" font-style="italic">n<tspan dy="4" font-size="11" font-style="italic">g</tspan><tspan dy="-4"></tspan></text>
<text x="456.0" y="32" text-anchor="middle" font-size="16" fill="#334155" font-family="Georgia,'Times New Roman',serif" font-style="italic">n<tspan dy="4" font-size="11">3</tspan><tspan dy="-4"></tspan></text>
<text x="528" y="32" text-anchor="middle" font-size="16" fill="#94a3b8" font-family="Georgia,'Times New Roman',serif">…</text>
<text x="78" y="78.0" text-anchor="end" font-size="16" fill="#334155" font-family="Georgia,'Times New Roman',serif" font-style="italic">A<tspan dy="4" font-size="11">0</tspan><tspan dy="-4"></tspan></text>
<rect x="94" y="48" width="100" height="50" rx="6" fill="#FBE9EF" stroke="#e2e8f0" stroke-width="1"/>
<text x="144.0" y="78.0" text-anchor="middle" font-size="15" fill="#970E53" font-family="Georgia,'Times New Roman',serif" font-style="italic">A<tspan dy="4" font-size="11">0</tspan><tspan dy="-4">(n<tspan dy="4" font-size="11">0</tspan><tspan dy="-4">)</tspan></tspan></text>
<rect x="198" y="48" width="100" height="50" rx="6" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>
<text x="248.0" y="78.0" text-anchor="middle" font-size="15" fill="#475569" font-family="Georgia,'Times New Roman',serif" font-style="italic">A<tspan dy="4" font-size="11">0</tspan><tspan dy="-4">(n<tspan dy="4" font-size="11">1</tspan><tspan dy="-4">)</tspan></tspan></text>
<rect x="302" y="48" width="100" height="50" rx="6" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>
<text x="352.0" y="78.0" text-anchor="middle" font-size="15" fill="#475569" font-family="Georgia,'Times New Roman',serif" font-style="italic">A<tspan dy="4" font-size="11">0</tspan><tspan dy="-4">(n<tspan dy="4" font-size="11" font-style="italic">g</tspan><tspan dy="-4">)</tspan></tspan></text>
<rect x="406" y="48" width="100" height="50" rx="6" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>
<text x="456.0" y="78.0" text-anchor="middle" font-size="15" fill="#475569" font-family="Georgia,'Times New Roman',serif" font-style="italic">A<tspan dy="4" font-size="11">0</tspan><tspan dy="-4">(n<tspan dy="4" font-size="11">3</tspan><tspan dy="-4">)</tspan></tspan></text>
<text x="528" y="78.0" text-anchor="middle" font-size="16" fill="#94a3b8" font-family="Georgia,'Times New Roman',serif">…</text>
<text x="78" y="132.0" text-anchor="end" font-size="16" fill="#334155" font-family="Georgia,'Times New Roman',serif" font-style="italic">A<tspan dy="4" font-size="11">1</tspan><tspan dy="-4"></tspan></text>
<rect x="94" y="102" width="100" height="50" rx="6" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>
<text x="144.0" y="132.0" text-anchor="middle" font-size="15" fill="#475569" font-family="Georgia,'Times New Roman',serif" font-style="italic">A<tspan dy="4" font-size="11">1</tspan><tspan dy="-4">(n<tspan dy="4" font-size="11">0</tspan><tspan dy="-4">)</tspan></tspan></text>
<rect x="198" y="102" width="100" height="50" rx="6" fill="#FBE9EF" stroke="#e2e8f0" stroke-width="1"/>
<text x="248.0" y="132.0" text-anchor="middle" font-size="15" fill="#970E53" font-family="Georgia,'Times New Roman',serif" font-style="italic">A<tspan dy="4" font-size="11">1</tspan><tspan dy="-4">(n<tspan dy="4" font-size="11">1</tspan><tspan dy="-4">)</tspan></tspan></text>
<rect x="302" y="102" width="100" height="50" rx="6" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>
<text x="352.0" y="132.0" text-anchor="middle" font-size="15" fill="#475569" font-family="Georgia,'Times New Roman',serif" font-style="italic">A<tspan dy="4" font-size="11">1</tspan><tspan dy="-4">(n<tspan dy="4" font-size="11" font-style="italic">g</tspan><tspan dy="-4">)</tspan></tspan></text>
<rect x="406" y="102" width="100" height="50" rx="6" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>
<text x="456.0" y="132.0" text-anchor="middle" font-size="15" fill="#475569" font-family="Georgia,'Times New Roman',serif" font-style="italic">A<tspan dy="4" font-size="11">1</tspan><tspan dy="-4">(n<tspan dy="4" font-size="11">3</tspan><tspan dy="-4">)</tspan></tspan></text>
<text x="528" y="132.0" text-anchor="middle" font-size="16" fill="#94a3b8" font-family="Georgia,'Times New Roman',serif">…</text>
<text x="78" y="186.0" text-anchor="end" font-size="16" fill="#334155" font-family="Georgia,'Times New Roman',serif" font-style="italic">g</text>
<rect x="94" y="156" width="100" height="50" rx="6" fill="#E8F0F7" stroke="#e2e8f0" stroke-width="1"/>
<text x="136.0" y="186.0" text-anchor="middle" font-size="15" fill="#004D80" font-family="Georgia,'Times New Roman',serif" font-style="italic">g(n<tspan dy="4" font-size="11">0</tspan><tspan dy="-4">)</tspan></text>
<rect x="198" y="156" width="100" height="50" rx="6" fill="#E8F0F7" stroke="#e2e8f0" stroke-width="1"/>
<text x="240.0" y="186.0" text-anchor="middle" font-size="15" fill="#004D80" font-family="Georgia,'Times New Roman',serif" font-style="italic">g(n<tspan dy="4" font-size="11">1</tspan><tspan dy="-4">)</tspan></text>
<rect x="302" y="156" width="100" height="50" rx="6" fill="#F3E6F0" stroke="#970E53" stroke-width="2"/>
<text x="345.0" y="186.0" text-anchor="middle" font-size="15" fill="#970E53" font-family="Georgia,'Times New Roman',serif" font-style="italic">g(n<tspan dy="4" font-size="11" font-style="italic">g</tspan><tspan dy="-4">)</tspan></text>
<rect x="406" y="156" width="100" height="50" rx="6" fill="#E8F0F7" stroke="#e2e8f0" stroke-width="1"/>
<text x="448.0" y="186.0" text-anchor="middle" font-size="15" fill="#004D80" font-family="Georgia,'Times New Roman',serif" font-style="italic">g(n<tspan dy="4" font-size="11">3</tspan><tspan dy="-4">)</tspan></text>
<text x="528" y="186.0" text-anchor="middle" font-size="16" fill="#94a3b8" font-family="Georgia,'Times New Roman',serif">…</text>
<text x="78" y="240.0" text-anchor="end" font-size="16" fill="#334155" font-family="Georgia,'Times New Roman',serif" font-style="italic">A<tspan dy="4" font-size="11">3</tspan><tspan dy="-4"></tspan></text>
<rect x="94" y="210" width="100" height="50" rx="6" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>
<text x="144.0" y="240.0" text-anchor="middle" font-size="15" fill="#475569" font-family="Georgia,'Times New Roman',serif" font-style="italic">A<tspan dy="4" font-size="11">3</tspan><tspan dy="-4">(n<tspan dy="4" font-size="11">0</tspan><tspan dy="-4">)</tspan></tspan></text>
<rect x="198" y="210" width="100" height="50" rx="6" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>
<text x="248.0" y="240.0" text-anchor="middle" font-size="15" fill="#475569" font-family="Georgia,'Times New Roman',serif" font-style="italic">A<tspan dy="4" font-size="11">3</tspan><tspan dy="-4">(n<tspan dy="4" font-size="11">1</tspan><tspan dy="-4">)</tspan></tspan></text>
<rect x="302" y="210" width="100" height="50" rx="6" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>
<text x="352.0" y="240.0" text-anchor="middle" font-size="15" fill="#475569" font-family="Georgia,'Times New Roman',serif" font-style="italic">A<tspan dy="4" font-size="11">3</tspan><tspan dy="-4">(n<tspan dy="4" font-size="11" font-style="italic">g</tspan><tspan dy="-4">)</tspan></tspan></text>
<rect x="406" y="210" width="100" height="50" rx="6" fill="#FBE9EF" stroke="#e2e8f0" stroke-width="1"/>
<text x="456.0" y="240.0" text-anchor="middle" font-size="15" fill="#970E53" font-family="Georgia,'Times New Roman',serif" font-style="italic">A<tspan dy="4" font-size="11">3</tspan><tspan dy="-4">(n<tspan dy="4" font-size="11">3</tspan><tspan dy="-4">)</tspan></tspan></text>
<text x="528" y="240.0" text-anchor="middle" font-size="16" fill="#94a3b8" font-family="Georgia,'Times New Roman',serif">…</text>
<text x="248.0" y="280" text-anchor="middle" font-size="16" fill="#94a3b8" font-family="Georgia,'Times New Roman',serif">⋮</text>
<path d="M184.0,167.0 L184.0,87.0" stroke="#004D80" stroke-width="1.6" fill="none" marker-end="url(#dg-fl)"/>
<path d="M288.0,167.0 L288.0,141.0" stroke="#004D80" stroke-width="1.6" fill="none" marker-end="url(#dg-fl)"/>
<path d="M496.0,195.0 L496.0,221.0" stroke="#004D80" stroke-width="1.6" fill="none" marker-end="url(#dg-fl)"/>
<path d="M377.37,176.23 A9.0 9.0 0 1 1 377.54,186.03" stroke="#970E53" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M376.00,181.00 L381.30,185.62 L374.91,187.95 Z" fill="#970E53"/>
<text x="352.0" y="280" text-anchor="middle" font-size="14" fill="#970E53" font-family="Georgia,'Times New Roman',serif" font-style="italic">φ = g(n<tspan dy="4" font-size="10">g</tspan><tspan dy="-4">)</tspan></text>
</svg>
</div>
<p class="legende">La ligne de $g$ (en bleu) parle de la diagonale&nbsp;: sa case de la colonne $n_j$ affirme que la case diagonale $A_j(n_j)$ a la propriété $S$. Dans la colonne de $g$ elle-même, la case diagonale visée est… la case de départ&nbsp;: $\phi=g(n_g)$ parle d'elle-même.</p>

C'est le même mouvement que l'argument diagonal de Cantor, à une différence près. Cantor modifie la diagonale pour fabriquer un objet qui n'est dans aucune ligne. Ici, la ligne $g$ fait partie du tableau, et elle finit par croiser sa propre diagonale&nbsp;: au lieu d'une contradiction, on obtient un **point fixe**.

<div class="tableau-large">
<table class="tab-recap">
<tr><th></th><th>Quine</th><th>Python</th><th>Arithmétique</th></tr>
<tr><td class="g"><b>gabarit</b></td><td>«&nbsp;précédé de sa propre citation, donne…&nbsp;»</td><td>la chaîne <code>s</code></td><td>$g(x)=S(d(x))$</td></tr>
<tr><td class="g"><b>recette</b></td><td>précéder de sa citation</td><td><code>s % s</code></td><td>$d$</td></tr>
<tr><td class="g"><b>résultat</b></td><td>la phrase entière</td><td>le texte du programme</td><td>$\phi=g(\ulcorner g(x)\urcorner)$</td></tr>
<tr><td class="g"><b>ce qu'il en dit</b></td><td>«&nbsp;a la propriété $S$&nbsp;»</td><td><code>print</code>, <code>count("e")</code></td><td>$S(\ulcorner\phi\urcorner)$</td></tr>
</table>
</div>

## Le premier théorème d'incomplétude

Appliquons le lemme à la propriété «&nbsp;ne pas être prouvable&nbsp;», c'est-à-dire à $S(x)=\neg\text{Bew}(x)$. On obtient la célèbre **formule de Gödel** $G$&nbsp;:

<p style="text-align:center;">$\vdash G\leftrightarrow\neg\Box G$ &nbsp;&nbsp;&nbsp; («&nbsp;je ne suis pas prouvable&nbsp;»)</p>

Elle ressemble au paradoxe du menteur, «&nbsp;cette phrase est fausse&nbsp;», à une nuance près qui change tout. Le menteur parle de *vérité* et mène à une contradiction. $G$ parle de *prouvabilité* et ne mène qu'à une surprise. En effet, si $G$ était prouvable, on aurait $\vdash G$, donc $\vdash\Box G$ par nécessitation&nbsp;; mais $G$ entraîne $\neg\Box G$, et la théorie prouverait une chose et son contraire. Dans une théorie cohérente, $G$ n'est donc pas prouvable. Or c'est exactement ce qu'elle affirme&nbsp;: **$G$ est vraie et non prouvable**.

<div class="bloc bloc-theo">
<div class="bloc-titre">Premier théorème d'incomplétude</div>
<p>
Dans toute théorie cohérente (on ne peut pas y prouver le faux), dont on sait reconnaître mécaniquement les axiomes et assez expressive pour décrire l'arithmétique, il existe un énoncé vrai qui n'est pas prouvable. La prouvabilité est plus faible que la vérité.</p>
</div>

Ajouter $G$ aux axiomes ne répare rien&nbsp;: la nouvelle théorie a sa propre formule de Gödel, et tout recommence.

## Le second théorème d'incomplétude

Le premier théorème supposait la théorie cohérente. Peut-elle au moins démontrer qu'elle l'est&nbsp;? Sa cohérence s'écrit $\neg\Box\bot$, «&nbsp;le faux n'est pas prouvable&nbsp;».

Pour le savoir, Gödel retourne son argument contre la théorie elle-même. Le raisonnement du premier théorème se formalise en effet entièrement dans la logique $\textbf{K4}$&nbsp;: à partir de $\vdash G\leftrightarrow\neg\Box G$, on arrive à $\vdash\neg\Box\bot\rightarrow\neg\Box G$, «&nbsp;si aucune contradiction n'est prouvable, alors $G$ n'est pas prouvable&nbsp;». C'est le premier théorème, démontré cette fois *par* la théorie.

<div class="bloc bloc-preuve">
<ol>
<li>$G\leftrightarrow\neg\Box G$</li>
<li>$\Box G\rightarrow\neg G$ (à partir de 1.)</li>
<li>$\Box(\Box G\rightarrow\neg G)$ (nécessitation)</li>
<li>$\Box\Box G\rightarrow\Box\neg G$ (distribution de la boîte grâce à $\text{(K)}$)</li>
<li>$\Box G\rightarrow\Box\neg G$ (par l'axiome $\text{(4)}= \Box G\rightarrow\Box\Box G$ et avec l'étape 4., on déduit $\Box G\rightarrow\Box\Box G\rightarrow\Box\neg G$)</li>
<li>$\Box G\rightarrow(\Box G\land\Box\neg G)$ (à partir de 5. et $\Box G\rightarrow\Box G$)</li>
<li>$\Box G\rightarrow\Box(G\land \neg G)$ (la boîte se distribue sur la conjonction)</li>
<li>$\Box G\rightarrow\Box\bot$</li>
<li>$\neg\Box\bot\rightarrow \neg\Box G$ (contraposée de 8.)</li>
</ol>
</div>

Combinée à la ligne 1, la ligne 9 donne $\vdash\neg\Box\bot\rightarrow G$. Si la théorie prouvait sa cohérence, elle prouverait donc $G$, ce qui est impossible.

<div class="bloc bloc-theo">
<div class="bloc-titre">Second théorème d'incomplétude</div>
<p>
Une théorie cohérente, dont on sait reconnaître mécaniquement les axiomes et qui contient l'arithmétique, ne peut pas prouver sa propre cohérence. Les seules théories de ce type qui «&nbsp;prouvent&nbsp;» leur cohérence sont celles qui sont incohérentes, et qui prouvent donc n'importe quoi…</p>
</div>

<div class="encadre">
<div class="encadre-titre">Qui raisonne sur quoi&nbsp;?</div>

Le second théorème semble plus «&nbsp;méta&nbsp;» que le premier, puisqu'il parle de la cohérence de la théorie. Pour y voir clair, distinguons trois niveaux&nbsp;:

1. les **faits arithmétiques**&nbsp;: $2+2=4$, la conjecture de Goldbach…
2. les **énoncés arithmétiques qui, grâce au codage, parlent de la théorie**&nbsp;: $\Box\phi$, $G$, $\neg\Box\bot$. Ils sont écrits dans la théorie, qui peut donc tenter de les démontrer&nbsp;;
3. **nos théorèmes sur la théorie**&nbsp;: les deux théorèmes d'incomplétude, le théorème de Löb.

Les deux théorèmes d'incomplétude sont au niveau 3, et chacun déclare indémontrable un énoncé du niveau 2. Ces deux énoncés sont d'ailleurs tout aussi réflexifs l'un que l'autre&nbsp;: $G$ dit «&nbsp;je ne suis pas démontrable dans cette théorie&nbsp;». La vraie différence tient à ce que la théorie doit savoir faire&nbsp;:

<div class="tableau-large">
<table class="tab-recap">
<tr><th></th><th>Énoncé indémontrable</th><th>Ce que la théorie doit savoir faire</th></tr>
<tr><td class="g">Premier théorème</td><td>$G$</td><td class="g">parler de ses preuves (coder la prouvabilité, diagonaliser)</td></tr>
<tr><td class="g">Second théorème</td><td>$\neg\Box\bot$</td><td class="g"><b>raisonner</b> sur ses preuves, au point de refaire elle-même la preuve du premier théorème</td></tr>
</table>
</div>

Pour le premier, c'est nous qui raisonnons sur la théorie&nbsp;; la nécessitation nous suffit. Pour le second, c'est la théorie qui mène le raisonnement, grâce à $\text{(K)}$ et $\text{(4)}$&nbsp;: elle fait de la métamathématique sur elle-même. Le second théorème est donc bien le plus réflexif des deux.

Les deux énoncés sont même **démontrablement équivalents**&nbsp;: $\vdash G\leftrightarrow\neg\Box\bot$.

- Dans le sens $\neg\Box\bot\rightarrow G$, c'est ce qu'on vient d'obtenir.
- Dans l'autre sens, du faux on tire tout, donc $\vdash\bot\rightarrow G$. Par nécessitation et $\text{(K)}$, $\vdash\Box\bot\rightarrow\Box G$, soit par contraposition $\vdash\neg\Box G\rightarrow\neg\Box\bot$. Comme $G$ entraîne $\neg\Box G$ (ligne 1), on obtient $\vdash G\rightarrow\neg\Box\bot$.

La formule autoréférente «&nbsp;je ne suis pas démontrable&nbsp;» n'est donc, à équivalence près, que l'énoncé très naturel «&nbsp;la théorie est cohérente&nbsp;».

Le second théorème redonne-t-il le premier&nbsp;? Pour une théorie **saine** comme $\text{PA}$, qui ne démontre que des énoncés vrais, oui&nbsp;: $\Box\bot$ est faux, donc la théorie ne le démontre pas, et $\neg\Box\bot$ est indécidable. Pour une théorie seulement cohérente, non. Notons $\text{Con}(\text{PA})$ l'énoncé de cohérence de $\text{PA}$. La théorie $\text{PA}+\neg\text{Con}(\text{PA})$ est cohérente (c'est le second théorème appliqué à $\text{PA}$), et pourtant elle démontre sa propre incohérence. Elle reste incomplète, mais il faut pour le voir une variante du premier théorème due à Rosser (1936).

</div>

Par dualité, $\Diamond P = \neg\Box\neg P$ exprime qu'on ne peut pas prouver que $P$ est fausse, autrement dit que $P$ est compatible avec la théorie. L'énoncé de cohérence $\neg\Box\bot$ s'écrit alors simplement $\Diamond\top$, et le second théorème prend, à l'intérieur même de la théorie, la forme $\Diamond\top\rightarrow \neg\Box\Diamond \top$&nbsp;: «&nbsp;si la théorie est cohérente, alors elle ne peut pas le prouver&nbsp;».

C'est la fin du programme de Hilbert sous sa forme initiale&nbsp;: pour prouver la cohérence de l'arithmétique, il faut des moyens qui la dépassent. Gerhard Gentzen, l'inventeur de la déduction naturelle et du calcul des séquents, y parviendra en 1936 au prix d'une récurrence sur des ordinaux infinis.

<div class="encadre">
<div class="encadre-titre">Königsberg, septembre 1930</div>

David Hilbert rêvait de mettre les mathématiques à l'abri du doute en démontrant, par des moyens élémentaires et incontestables, que leurs axiomes ne mènent à aucune contradiction. Le 8 septembre 1930, dans sa ville natale de Königsberg, il conclut une allocution restée célèbre par ces mots, aujourd'hui gravés sur sa tombe&nbsp;: «&nbsp;*Wir müssen wissen, wir werden wissen*&nbsp;», nous devons savoir, nous saurons.

La veille, dans la même ville, à la fin d'une table ronde sur les fondements des mathématiques, un jeune homme de vingt-quatre ans avait indiqué en quelques phrases prudentes qu'il existait des énoncés arithmétiques vrais et indémontrables. Presque personne ne releva. John von Neumann, lui, comprit sur-le-champ, et écrivit à Gödel quelques semaines plus tard qu'il en avait tiré une conséquence remarquable&nbsp;: l'impossibilité de prouver la cohérence. Gödel lui répondit, courtoisement, qu'il venait de l'envoyer à l'imprimeur.

</div>

## Le théorème de Löb

En 1952, le logicien Leon Henkin pose la question miroir. On sait ce que vaut la formule qui dit «&nbsp;je ne suis pas prouvable&nbsp;». Que dire de celle qui affirme «&nbsp;**je suis prouvable**&nbsp;», $\vdash H\leftrightarrow\Box H$&nbsp;? Elle évoque non plus le menteur mais le diseur de vérité, «&nbsp;ce que je dis là est vrai&nbsp;», auquel aucune valeur de vérité ne semble s'imposer puisqu'un menteur dirait la même chose.

La réponse, donnée par Martin Löb en 1955, est une surprise&nbsp;: $H$ est prouvable, et donc vraie. C'est un cas particulier d'un résultat général.

<div class="bloc bloc-theo">
<p>Le <b>théorème de Löb</b> stipule que les seules formules $\phi$ pour lesquelles on peut prouver $\Box\phi\rightarrow\phi$ sont les formules prouvables&nbsp;:</p>
<p style="text-align:center;">Si $\vdash\Box\phi\rightarrow\phi$, alors $\vdash \phi$.</p>
</div>

Le théorème affirme donc que si on peut prouver une formule en admettant qu'elle est prouvable, alors on peut la prouver tout court. C'est une sorte de méthode Coué logique, une prophétie autoréalisatrice&nbsp;: «&nbsp;si tu crois en toi, ça va le faire&nbsp;». C'est bizarre, mais ça se démontre.

<div class="bloc bloc-preuve">
<p>Preuve du théorème de Löb&nbsp;:</p>
<p style="margin-bottom:-1.1em;">
On suppose $\vdash \Box\phi\rightarrow\phi$.<br>
Grâce au lemme de diagonalisation, on construit la formule arithmétique autoréférente suivante&nbsp;:<br>
$\vdash\sigma\leftrightarrow (\Box\sigma\rightarrow\phi)$ («&nbsp;si je suis prouvable, alors $\phi$&nbsp;»).<br>
</p>
<ol>
<li>$\vdash\Box(\sigma\rightarrow (\Box\sigma\rightarrow\phi))$ (sens direct de la formule autoréférente, puis nécessitation)</li>
<li>$\vdash\Box\sigma\rightarrow \Box(\Box\sigma\rightarrow\phi)$ puis $\vdash\Box\sigma\rightarrow (\Box\Box\sigma\rightarrow\Box\phi)$ (distribution de la boîte grâce à $\text{(K)}$, deux fois)</li>
<li>Comme $\vdash \Box\sigma\rightarrow\Box\Box\sigma$ par $\text{(4)}$, on en tire $\vdash \Box\sigma\rightarrow\Box\phi$</li>
<li>$\vdash \Box\sigma\rightarrow\phi$ (car $\vdash \Box\sigma\rightarrow\Box\phi\rightarrow\phi$ puisqu'on suppose $\vdash \Box\phi\rightarrow\phi$)</li>
<li>$\vdash (\Box\sigma\rightarrow\phi)\rightarrow\sigma$ (sens réciproque de la formule autoréférente)</li>
<li>$\vdash\sigma$ par <i>modus ponens</i> de 4. et 5.</li>
<li>$\vdash\Box\sigma$ par nécessitation.</li>
<li>$\vdash \phi$  par <i>modus ponens</i> de 4. et 7.</li>
</ol>
</div>

<div class="encadre anecdote">
<div class="encadre-titre">Le père Noël existe</div>

Smullyan adorait «&nbsp;démontrer&nbsp;» l'existence du père Noël à l'aide de la phrase suivante&nbsp;:

<p style="text-align:center;"><i>«&nbsp;Si cette phrase est vraie, alors le père Noël existe.&nbsp;»</i></p>

Supposons la phrase vraie. Alors ce qu'elle dit a lieu&nbsp;: si elle est vraie, le père Noël existe. Comme on l'a supposée vraie, le père Noël existe. Nous venons de montrer que *si la phrase est vraie, alors le père Noël existe*… or c'est précisément la phrase. Elle est donc vraie, et le père Noël existe.

C'est le paradoxe de Curry, et la preuve de Löb en est la copie conforme, où «&nbsp;vraie&nbsp;» est remplacé par «&nbsp;prouvable&nbsp;»&nbsp;: la formule $\sigma$ dit «&nbsp;si je suis prouvable, alors $\phi$&nbsp;». Avec la vérité, on obtient une absurdité, signe qu'un langage ne peut pas contenir son propre prédicat de vérité (c'est un théorème de Tarski). Avec la prouvabilité, qui s'exprime bel et bien dans l'arithmétique, on obtient un théorème.

</div>

Le théorème de Löb a deux conséquences qui éclairent ce qui précède.

**Le second théorème en devient un cas particulier.** Prenons $\phi=\bot$. La formule $\Box\bot\rightarrow\bot$ équivaut à $\neg\Box\bot$, l'énoncé de cohérence, et le théorème de Löb devient&nbsp;: si $\vdash\neg\Box\bot$, alors $\vdash\bot$. Une théorie qui prouve sa cohérence est donc incohérente&nbsp;: c'est exactement le second théorème d'incomplétude, obtenu ici sans passer par la formule de Gödel.

**L'axiome $\text{(T)}$ est hors de portée.** On aimerait que la théorie sache, pour chaque $\phi$, que «&nbsp;si $\phi$ est prouvable, alors $\phi$ est vraie&nbsp;»&nbsp;: c'est l'axiome $\text{(T)}=\Box\phi\rightarrow\phi$, écarté [au début](#des-nombres-qui-parlent-de-preuves). Pour quelles formules $\phi$ la théorie démontre-t-elle cette instance $\Box\phi\rightarrow\phi$&nbsp;? Le théorème de Löb répond&nbsp;: exactement pour celles qu'elle démontre déjà.

- **Si $\vdash\phi$, l'instance est gratuite.** Une implication dont la conclusion est acquise est démontrée d'office, quelle que soit sa prémisse&nbsp;: de $\phi$ on tire $\Box\phi\rightarrow\phi$.
- **Si $\nvdash\phi$, elle est hors d'atteinte.** C'est le théorème de Löb lu par contraposition&nbsp;: si la théorie démontrait $\Box\phi\rightarrow\phi$, elle démontrerait $\phi$.

Or une instance de $\text{(T)}$ ne sert qu'à passer de «&nbsp;$\phi$ est prouvable&nbsp;» à «&nbsp;$\phi$&nbsp;», c'est-à-dire à obtenir $\phi$ quand on ne l'a pas encore. La théorie dispose donc de $\text{(T)}$ uniquement dans les cas où elle n'en a pas besoin.

Prenons pour $\phi$ la conjecture de Goldbach, «&nbsp;tout nombre pair supérieur à $2$ est somme de deux nombres premiers&nbsp;», dont personne ne sait si $\text{PA}$ la démontre. L'énoncé «&nbsp;si $\text{PA}$ démontre la conjecture, alors elle est vraie&nbsp;» semble aller de soi, puisque $\text{PA}$ ne démontre que des choses vraies. Pourtant, d'après Löb, $\text{PA}$ ne peut le démontrer que si elle démontre déjà la conjecture elle-même. Et avec $\phi=\bot$, on retrouve le cas vu juste au-dessus&nbsp;: l'instance $\Box\bot\rightarrow\bot$ est l'énoncé de cohérence, que la théorie ne démontre pas.

Si l'on ajoutait malgré tout $\text{(T)}$ comme axiome, pour toutes les formules, Löb ferait démontrer à la théorie toutes les formules, y compris $\bot$&nbsp;: elle deviendrait contradictoire.

Pourtant, $\text{(T)}$ n'est pas faux. Si la théorie est saine, tout ce qu'elle prouve est vrai, et chaque instance de $\Box\phi\rightarrow\phi$ est vraie. Mais cette vérité ne se voit que **de l'extérieur**&nbsp;: la théorie ne peut pas la démontrer sans s'effondrer. C'est aussi pourquoi, on le verra, les mondes de la prouvabilité n'ont jamais de boucle $a\longrightarrow a$, alors que $\text{(T)}$ est valide exactement sur les systèmes où chaque monde a la sienne.

## La logique GL

Tel qu'on l'a énoncé, le théorème de Löb est un résultat **sur** la théorie, formulé de l'extérieur&nbsp;: «&nbsp;si la théorie démontre $\Box\phi\rightarrow\phi$, alors elle démontre $\phi$&nbsp;». C'est une **règle**, qui fait passer d'une démonstration à une autre. Mais rien n'empêche de l'écrire **dans** la théorie, en remplaçant le «&nbsp;la théorie démontre&nbsp;» ($\vdash$), qui appartient à notre langage de commentateurs, par la boîte, qui dit la même chose en arithmétique. On obtient une seule formule, $\Box(\Box\phi\rightarrow\phi)\rightarrow\Box\phi$&nbsp;: c'est la version **interne** du théorème.

On a déjà croisé ce passage de l'externe à l'interne. Le tableau des conditions de dérivabilité en contenait un exemple&nbsp;: l'axiome $\text{(4)}$ n'est autre que la version interne de la règle de nécessitation.

<div class="tableau-large">
<table class="tab-recap">
<tr><th>Version externe<br>(un énoncé <i>sur</i> la théorie)</th><th>Version interne<br>(un énoncé <i>de</i> la théorie)</th></tr>
<tr><td>si $\vdash\phi$, alors $\vdash\Box\phi$&nbsp;&nbsp;(nécessitation)</td><td>$\Box\phi\rightarrow\Box\Box\phi$&nbsp;&nbsp;$\text{(4)}$</td></tr>
<tr><td>si $\vdash\Box\phi\rightarrow\phi$, alors $\vdash\phi$&nbsp;&nbsp;(Löb)</td><td>$\Box(\Box\phi\rightarrow\phi)\rightarrow\Box\phi$&nbsp;&nbsp;$\text{(L)}$</td></tr>
</table>
</div>

Et la théorie démontre bel et bien cette formule. La preuve de Löb n'utilise que le lemme de diagonalisation et les trois conditions de dérivabilité, que l'arithmétique connaît d'elle-même&nbsp;: elle peut donc refaire toute la preuve «&nbsp;sous la boîte&nbsp;», en raisonnant sur ses propres démonstrations. C'est en ce sens que le théorème est **internalisé**&nbsp;: la théorie le sait d'elle-même. La version interne contient d'ailleurs la version externe&nbsp;: si $\vdash\Box\phi\rightarrow\phi$, la nécessitation donne $\vdash\Box(\Box\phi\rightarrow\phi)$, l'axiome $\text{(L)}$ donne $\vdash\Box\phi$, et l'hypothèse donne enfin $\vdash\phi$.

<div class="encadre">
<div class="encadre-titre">Un théorème peut-il devenir un axiome&nbsp;?</div>

Un axiome n'est pas un énoncé indémontrable par nature&nbsp;: c'est un **point de départ**, choisi à l'intérieur d'un système donné. Or deux systèmes coexistent ici.

Dans l'arithmétique $\text{PA}$, la formule $\Box(\Box\phi\rightarrow\phi)\rightarrow\Box\phi$ est un **théorème**&nbsp;: on vient de voir qu'elle se démontre à partir des [axiomes de Peano](../predicats/preuve/#les-axiomes). La logique modale $\textbf{GL}$, elle, ne connaît ni les nombres ni les preuves, seulement la boîte. Le lemme de diagonalisation n'y est pas disponible, et l'on ne peut pas y refaire la démonstration. On y prend donc $\text{(L)}$ comme point de départ.

$\textbf{GL}$ est en somme un **résumé** de ce que l'arithmétique sait de sa propre prouvabilité&nbsp;: on y retient quelques-uns de ses théorèmes, choisis pour que tous les autres s'en déduisent par la seule logique modale. Que ce résumé soit fidèle et complet, c'est le [théorème de Solovay](#retour-à-larithmétique-le-théorème-de-solovay), à la fin de cette page.

Il n'y a là rien d'étrange&nbsp;: un même énoncé peut être axiome dans un système et théorème dans un autre. En géométrie, on peut prendre pour axiome le cinquième postulat d'Euclide et en déduire l'axiome de Playfair («&nbsp;par un point passe une unique parallèle à une droite donnée&nbsp;»), ou l'inverse. Et l'on va voir tout de suite que l'axiome $\text{(4)}$ de $\textbf{K4}$ devient un simple théorème de $\textbf{GL}$.

</div>

<div class="bloc bloc-def">
<p>La <b>logique de la prouvabilité de Gödel-Löb</b> ($\textbf{GL}$) est formée à partir du système $\textbf{K}$ auquel on ajoute l'axiome de Löb $\text{(L)}=\Box(\Box\phi\rightarrow\phi)\rightarrow\Box\phi$ (la version interne du théorème de Löb).</p>
</div>

Avec $\phi=\bot$, l'axiome $\text{(L)}$ donne $\Box\neg\Box\bot\rightarrow\Box\bot$, soit, par contraposition et en notation diamant, ${\Diamond\top\rightarrow\neg\Box\Diamond\top}$&nbsp;: la forme interne du second théorème d'incomplétude n'est plus qu'une instance d'un axiome.

On remarque que l'axiome $\text{(4)}$, dont on s'est tant servi, ne figure pas dans la définition. C'est qu'il est devenu superflu.

<div class="bloc bloc-theo">
<p>$\vdash_\textbf{GL}\text{(4)}=\Box\phi\rightarrow\Box\Box \phi$</p>
<p>Et donc $\textbf{K4}≤\textbf{GL}$ ($\textbf{K4}$ se réduit à $\textbf{GL}$).</p>
</div>

<div class="bloc bloc-preuve">

Obtention d'un premier théorème&nbsp;: $\vdash_\textbf{K}\Box P\rightarrow \Box ((\Box P\land \Box\Box P)\rightarrow(P\land \Box P))$
<div style="position:relative;width:1100px;max-width:100%;margin-left:auto;margin-right:auto">
<img src="/klprouve4a.png">
</div>
Puis d'un deuxième&nbsp;: $\vdash_\textbf{K}\Box (P\land\Box P)\rightarrow \Box\Box P$
<div style="position:relative;width:700px;max-width:100%;margin-left:auto;margin-right:auto">
<img src="/klprouve4b.png">
</div>
On les imbrique à l'aide de l'axiome de Löb $\text{(L)}$. Deux nouvelles abréviations apparaissent dans l'arbre&nbsp;: <i>rempl.</i> désigne le remplacement d'une sous-formule par une formule équivalente (ici $\Box(P\land\Box P)$ par $\Box P\land\Box\Box P$, grâce au théorème de $\textbf{K}$&nbsp;: $\Box(A\land B)\leftrightarrow(\Box A\land\Box B)$), et <i>syll.</i> le syllogisme&nbsp;: de $X\rightarrow Y$ et $Y\rightarrow Z$, on tire $X\rightarrow Z$.
<div class="defile arbre large">
$$
\begin{prooftree}
\AxiomC{}
\RightLabel{$\scriptstyle th.1$}
\UnaryInfC{$\Box P\to\Box((\Box P\land\Box\Box P)\to(P\land\Box P))$}
\AxiomC{}
\RightLabel{$\scriptstyle (L)$}
\UnaryInfC{$\Box(\Box A\to A)\to\Box A$}
\RightLabel{$\scriptstyle sub.$}
\UnaryInfC{$\Box(\Box(P\land\Box P)\to(P\land\Box P))\to\Box(P\land\Box P)$}
\RightLabel{$\scriptstyle rempl.$}
\UnaryInfC{$\Box((\Box P\land\Box\Box P)\to(P\land\Box P))\to\Box(P\land\Box P)$}
\RightLabel{$\scriptstyle syll.$}
\BinaryInfC{$\Box P\to\Box(P\land\Box P)$}
\AxiomC{}
\RightLabel{$\scriptstyle th.2$}
\UnaryInfC{$\Box(P\land\Box P)\to\Box\Box P$}
\RightLabel{$\scriptstyle syll.$}
\BinaryInfC{$\Box P\to\Box\Box P$}
\end{prooftree}
$$
</div>

</div>

Tout système de transition qui valide $\textbf{GL}$ valide donc $\text{(4)}$&nbsp;: il est **transitif**&nbsp;!

À quoi ressemblent les mondes de la prouvabilité&nbsp;? Certainement pas à ceux de la connaissance. Le modèle ci-dessous valide $\color{#1DB100}\text{(L)}$ en chacun de ses nœuds, mais on y voit échouer, au nœud $a$, l'axiome $\color{#F27200}\text{(T)}=\Box P \rightarrow  P$ ainsi que $\color{#FF42A1}\neg P\rightarrow \Box\Diamond\neg P$, une instance de l'axiome $\text{(B)}$.

<div class="bloc bloc-preuve">

<div style="position:relative;width:800px;max-width:100%;margin-left:auto;margin-right:auto">
<img src="/glnontetb.png">
</div>

</div>

Les deux échecs ont un sens. Celui de $\text{(T)}$ confirme que $\textbf{GL}$ ne prouve pas «&nbsp;ce qui est prouvable est vrai&nbsp;». Celui de $\text{(B)}$ tient à l'absence de retour&nbsp;: $a$ voit $b$, mais $b$, cul-de-sac, ne voit rien du tout, et rien n'y est donc possible, pas même $\neg P$. Dans un cul-de-sac, tout est nécessaire et rien n'est possible&nbsp;: $\textbf{GL}$ ne prouve donc ni l'axiome $\text{(D)}$, ni même $\Diamond\top$, sa propre cohérence. Les culs-de-sac ne sont pas un accident, ils sont indispensables, comme le montre la caractérisation suivante.

<div class="bloc bloc-theo">
<p>Un système de transition valide $\text{(L)}$ si et seulement s'il est <b>transitif</b> et ne contient <b>aucun chemin infini</b> $a_0\longrightarrow a_1\longrightarrow a_2\longrightarrow\cdots$</p>
<p>En particulier, un tel système est <b>irréflexif</b> (une boucle $a\longrightarrow a$ est un chemin infini $a\longrightarrow a\longrightarrow a\longrightarrow\cdots$) et <b>asymétrique</b> (un aller-retour $a\longrightarrow b\longrightarrow a$ aussi), et tout chemin finit dans un cul-de-sac.</p>
</div>

<div class="bloc bloc-preuve">
<p>Montrons le sens qui nous importe&nbsp;: dans un système $\mathcal{T}=(N,A)$ transitif et sans chemin infini, l'axiome de Löb est valide.</p>
<p>Supposons au contraire qu'il ne soit pas satisfait en un nœud $a$, pour une certaine valuation. On a donc $\langle \mathcal{T},a\rangle \not\models \Box(\Box P\rightarrow P)\rightarrow \Box P$, ce qui implique&nbsp;:</p>
<ol>
<li>$\langle \mathcal{T},a\rangle \models \Box(\Box P\rightarrow P)$, et</li>
<li> $\langle \mathcal{T},a\rangle \not\models  \Box P$.</li>
</ol>
<p>La deuxième affirmation entraîne qu'il existe un nœud $a'\in N$ tel que $a\longrightarrow a'$ et $\langle \mathcal{T},a'\rangle \not\models  P$.<br>
Par contre, la première affirmation nous assure que $\langle \mathcal{T},a'\rangle \models \Box P\rightarrow P$.<br>
Par conséquent $\langle \mathcal{T},a'\rangle \not\models \Box P$. Cela signifie qu'il existe un nœud $a''\in N$, successeur de $a'$ ($a'\longrightarrow a''$) tel que  $\langle \mathcal{T},a''\rangle \not\models P$.<br>
Par transitivité, $a \longrightarrow a''$. Or si on retourne à l'affirmation 1., on a aussi $\langle \mathcal{T},a''\rangle \models \Box P\rightarrow P$, et le même raisonnement fournit un successeur $a'''$ de $a''$, puis un autre, et ainsi de suite. On construit de fil en aiguille un chemin infini $a\longrightarrow a'\longrightarrow a''\longrightarrow\cdots$, ce qui est exclu.</p>
<p>Pour la réciproque, contentons-nous de voir pourquoi une boucle est interdite. Si $a\longrightarrow a$, on choisit la valuation où $P$ est fausse en $a$ et vraie partout ailleurs. Alors $\Box P$ est fausse en $a$, et $\Box P\rightarrow P$ est vraie partout (en $a$ parce que $\Box P$ y est fausse, ailleurs parce que $P$ y est vraie). Le nœud $a$ force donc $\Box(\Box P\rightarrow P)$ sans forcer $\Box P$&nbsp;: l'axiome de Löb y est en défaut.</p>
</div>

Les exemples les plus simples de tels systèmes sont les **arbres finis**, où une flèche relie chaque nœud à tous ses descendants (c'est la transitivité). Et il se trouve qu'ils suffisent. C'est plutôt génial que cette logique de la prouvabilité s'exprime naturellement sur des arbres finis, qui représentent intuitivement la notion de preuve (la racine représentant la formule prouvée, et les feuilles les axiomes).

![](/treeax.png?width=500px)

Notons $\mathscr{C}\_{\text{arbres finis}}$ la classe de ces arbres finis transitifs.

<div class="bloc bloc-theo">
<div class="bloc-titre">Correction et complétude</div>
<p style="text-align:center;">$\vdash_\textbf{GL} \phi$ si et seulement si $\models_{\mathscr{C}_{\text{arbres finis}}}\phi$.</p>
</div>

La correction découle de ce qui précède&nbsp;: l'axiome $\text{(K)}$ est valide partout, $\text{(L)}$ l'est dans tout arbre fini transitif, et les règles de la logique modale normale conservent la validité. La complétude, due à Krister Segerberg (1971), est plus délicate, car la méthode du [modèle canonique](../modale/systemes/#pourquoi-cest-complet) de la logique modale ne s'applique plus telle quelle. Elle a une conséquence pratique agréable&nbsp;: pour savoir si une formule est un théorème de $\textbf{GL}$, il suffit de chercher un contre-exemple parmi des arbres finis de taille bornée. La logique $\textbf{GL}$ est **décidable**, alors que l'arithmétique, elle, ne l'est pas.

## Retour à l'arithmétique&nbsp;: le théorème de Solovay

Reste la question essentielle. On a justifié les axiomes de $\textbf{GL}$ par des propriétés de la prouvabilité arithmétique. Mais en a-t-on oublié&nbsp;? Existe-t-il d'autres lois générales de la prouvabilité, que $\textbf{GL}$ ne verrait pas&nbsp;?

Pour donner un sens précis à la question, on appelle **traduction arithmétique** d'une formule modale le résultat obtenu en remplaçant chaque variable $P$, $Q$,… par un énoncé arithmétique de son choix, et chaque $\Box$ par $\text{Bew}$.

<div class="bloc bloc-theo">
<div class="bloc-titre">Théorème de Solovay (1976)</div>
<p>
Une formule modale est un théorème de $\textbf{GL}$ si et seulement si <i>toutes</i> ses traductions arithmétiques sont prouvables dans $\text{PA}$.</p>
</div>

Le sens direct est la **correction arithmétique** de $\textbf{GL}$&nbsp;: c'est le travail fait plus haut. La réciproque, sa **complétude arithmétique**, est le tour de force de Robert Solovay&nbsp;: si une formule modale n'est pas un théorème de $\textbf{GL}$, il existe un arbre fini qui la réfute, et Solovay parvient à «&nbsp;plonger&nbsp;» cet arbre dans l'arithmétique pour fabriquer des énoncés qui la réfutent aussi.

La boucle est bouclée. Tout ce que l'arithmétique est capable de démontrer, en toute généralité, sur sa propre prouvabilité tient dans un axiome, $\text{(L)}$, et se lit sur de petits arbres finis. Il est rare qu'un sujet aussi vertigineux se laisse résumer aussi simplement.

<nav class="suite-nav" aria-label="Chapitre précédent et suivant">
<a href="../predicats/preuve/" class="precedent"><span>← Précédent</span><b>Démontrer au premier ordre</b></a>
<a href="../paradoxes/" class="suivant"><span>Suite →</span><b>Paradoxes</b></a>
</nav>
