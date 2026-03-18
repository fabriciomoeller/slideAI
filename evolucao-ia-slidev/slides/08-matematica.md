---
transition: slide-left
---

<div v-motion :initial="{y:-15, opacity:0}" :enter="{y:0, opacity:1, transition:{duration:400}}">
<span class="era-badge bg-fuchsia-500/15 text-fuchsia-400 border-fuchsia-500/30">A MATEMÁTICA POR TRÁS DA IA</span>

# IA é Matemática, Não Magia
</div>

<p class="text-xs opacity-70 mt-0 mb-2">Cada resposta que a IA dá é resultado de cálculos de probabilidade sobre bilhões de dados</p>

<div class="grid grid-cols-2 gap-4">

<!-- LEFT: How AI predicts next word -->
<div>
<v-click>
<div v-motion :initial="{opacity:0, x:-30}" :enter="{opacity:1, x:0, transition:{duration:500}}" class="era-card era-card-fuchsia p-3">
<div class="font-700 text-fuchsia-400 text-xs mb-2">Como a IA prevê a próxima palavra?</div>

<div class="context-prompt mb-2 py-1.5 px-3 text-sm">
Frase: <strong>"O gato subiu no <span class="anim-cursor">___</span>"</strong>
</div>

<div class="text-10px opacity-60 mb-1">Probabilidades calculadas:</div>

<div class="flex flex-col gap-2">
<div class="flex items-center gap-1.5">
<span class="w-50px text-right text-11px font-700">telhado</span>
<div class="flex-1 h-3.5 rounded-sm overflow-hidden" style="background: var(--prob-bar-bg)">
<div class="h-full prob-bar-fill-cyan rounded-sm" style="width: 52%"></div>
</div>
<span class="text-11px font-700 text-cyan-400 w-28px">52%</span>
</div>
<div class="flex items-center gap-1.5">
<span class="w-50px text-right text-10px opacity-50">sofá</span>
<div class="flex-1 h-3.5 rounded-sm overflow-hidden" style="background: var(--prob-bar-bg)">
<div class="h-full prob-bar-fill-slate rounded-sm" style="width: 25%"></div>
</div>
<span class="text-10px opacity-50 w-28px">25%</span>
</div>
<div class="flex items-center gap-1.5">
<span class="w-50px text-right text-10px opacity-50">carro</span>
<div class="flex-1 h-3.5 rounded-sm overflow-hidden" style="background: var(--prob-bar-bg)">
<div class="h-full prob-bar-fill-slate rounded-sm" style="width: 12%"></div>
</div>
<span class="text-10px opacity-50 w-28px">12%</span>
</div>
<div class="flex items-center gap-1.5">
<span class="w-50px text-right text-10px opacity-50">árvore</span>
<div class="flex-1 h-3.5 rounded-sm overflow-hidden" style="background: var(--prob-bar-bg)">
<div class="h-full prob-bar-fill-slate rounded-sm" style="width: 7%"></div>
</div>
<span class="text-10px opacity-50 w-28px">7%</span>
</div>
<div class="flex items-center gap-1.5">
<span class="w-50px text-right text-10px opacity-50">ônibus</span>
<div class="flex-1 h-3.5 rounded-sm overflow-hidden" style="background: var(--prob-bar-bg)">
<div class="h-full prob-bar-fill-slate rounded-sm" style="width: 4%"></div>
</div>
<span class="text-10px opacity-50 w-28px">4%</span>
</div>
</div>

<div v-motion :initial="{opacity:0, scale:0.8}" :enter="{opacity:1, scale:1, transition:{delay:400, duration:400}}" class="result-box result-box-cyan mt-2 text-sm">
Escolha: <strong>TELHADO</strong> (maior probabilidade)
</div>

</div>
</v-click>
</div>

<!-- RIGHT: How AI learns weights -->
<div>
<v-click>
<div v-motion :initial="{opacity:0}" :enter="{opacity:1, transition:{duration:300}}" class="flex items-center gap-2 mb-3">
<span class="i-ph-atom-fill inline-block text-xl text-cyan-400"></span>
<span class="font-700 text-cyan-400 text-sm">Como a IA aprende os pesos?</span>
</div>
</v-click>

<div class="flex flex-col gap-2">

<v-click>
<div v-motion :initial="{opacity:0, x:30}" :enter="{opacity:1, x:0, transition:{duration:400}}" class="step-item-sm border-l-cyan-400">
<div class="num-badge w-6 h-6 text-10px bg-cyan-500/15 text-cyan-400">1</div>
<div>
<strong class="text-cyan-400 text-xs">Chute inicial</strong>
<div class="text-10px opacity-60">A IA começa com pesos aleatórios — como um aluno no 1º dia de aula</div>
</div>
</div>
</v-click>

<v-click>
<div v-motion :initial="{opacity:0, x:30}" :enter="{opacity:1, x:0, transition:{duration:400}}" class="step-item-sm border-l-fuchsia-400">
<div class="num-badge w-6 h-6 text-10px bg-fuchsia-500/15 text-fuchsia-400">2</div>
<div>
<strong class="text-fuchsia-400 text-xs">Erro medido</strong>
<div class="text-10px opacity-60">Compara a resposta com a correta e mede o quanto errou</div>
</div>
</div>
</v-click>

<v-click>
<div v-motion :initial="{opacity:0, x:30}" :enter="{opacity:1, x:0, transition:{duration:400}}" class="step-item-sm border-l-purple-400">
<div class="num-badge w-6 h-6 text-10px bg-purple-500/15 text-purple-400">3</div>
<div>
<strong class="text-purple-400 text-xs">Ajuste (backpropagation)</strong>
<div class="text-10px opacity-60">Ajusta os pesos para errar menos na próxima vez</div>
</div>
</div>
</v-click>

<v-click>
<div v-motion :initial="{opacity:0, x:30}" :enter="{opacity:1, x:0, transition:{duration:400}}" class="step-item-sm border-l-blue-400">
<div class="num-badge w-6 h-6 text-10px bg-blue-500/15 text-blue-400">4</div>
<div>
<strong class="text-blue-400 text-xs">Bilhões de repetições</strong>
<div class="text-10px opacity-60">Esse ciclo se repete bilhões de vezes — isso é o treinamento da IA</div>
</div>
</div>
</v-click>

</div>
</div>

</div>

<!-- Footer -->
<v-click>
<div v-motion :initial="{opacity:0}" :enter="{opacity:1, transition:{duration:400}}" class="footer-box mt-2">
<span class="i-ph-calculator-fill inline-block text-fuchsia-400 mr-1"></span>
<em class="text-xs">GPT-4 possui <strong>1,8 trilhão</strong> de parâmetros ajustados.</em>
</div>
</v-click>
