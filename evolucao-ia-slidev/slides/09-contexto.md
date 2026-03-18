---
transition: slide-left
---

<div v-motion :initial="{y:-15, opacity:0}" :enter="{y:0, opacity:1, transition:{duration:400}}">
<span class="era-badge bg-pink-500/15 text-pink-400 border-pink-500/30">O PODER DO CONTEXTO (PROMPT)</span>

# O Contexto Muda Tudo
</div>

<p class="text-10px opacity-70 mt-0 mb-2">A mesma frase gera probabilidades completamente diferentes dependendo do contexto fornecido à IA</p>

<div class="grid grid-cols-5 gap-2">

<!-- LEFT: SEM CONTEXTO (2 cols) -->
<div class="col-span-2">
<v-click>
<div v-motion :initial="{opacity:0, x:-30}" :enter="{opacity:1, x:0, transition:{duration:500}}" class="context-panel" style="padding: 10px 12px">
<div class="context-label bg-slate-500/15 text-slate-400 text-10px py-1 mb-2">SEM CONTEXTO</div>

<div class="context-prompt text-center text-xs py-1.5 px-2 mb-2">
"O gato subiu no <strong><span class="anim-cursor">___</span></strong>"
</div>

<div class="flex flex-col gap-2">
<div class="flex items-center gap-1">
<span class="w-45px text-right text-10px font-700">telhado</span>
<div class="flex-1 h-3 rounded-sm overflow-hidden" style="background: var(--prob-bar-bg)">
<div class="h-full prob-bar-fill-cyan rounded-sm" style="width: 52%"></div>
</div>
<span class="text-10px font-700 text-cyan-400 w-25px">52%</span>
</div>
<div class="flex items-center gap-1">
<span class="w-45px text-right text-9px opacity-50">sofá</span>
<div class="flex-1 h-3 rounded-sm overflow-hidden" style="background: var(--prob-bar-bg)">
<div class="h-full prob-bar-fill-slate rounded-sm" style="width: 25%"></div>
</div>
<span class="text-9px opacity-50 w-25px">25%</span>
</div>
<div class="flex items-center gap-1">
<span class="w-45px text-right text-9px opacity-50">carro</span>
<div class="flex-1 h-3 rounded-sm overflow-hidden" style="background: var(--prob-bar-bg)">
<div class="h-full prob-bar-fill-slate rounded-sm" style="width: 12%"></div>
</div>
<span class="text-9px opacity-50 w-25px">12%</span>
</div>
<div class="flex items-center gap-1">
<span class="w-45px text-right text-9px opacity-50">árvore</span>
<div class="flex-1 h-3 rounded-sm overflow-hidden" style="background: var(--prob-bar-bg)">
<div class="h-full prob-bar-fill-slate rounded-sm" style="width: 7%"></div>
</div>
<span class="text-9px opacity-50 w-25px">7%</span>
</div>
<div class="flex items-center gap-1">
<span class="w-45px text-right text-9px opacity-50">ônibus</span>
<div class="flex-1 h-3 rounded-sm overflow-hidden" style="background: var(--prob-bar-bg)">
<div class="h-full prob-bar-fill-slate rounded-sm" style="width: 4%"></div>
</div>
<span class="text-9px opacity-50 w-25px">4%</span>
</div>
</div>

<div v-motion :initial="{opacity:0, scale:0.8}" :enter="{opacity:1, scale:1, transition:{delay:300, duration:400}}" class="result-box result-box-slate mt-2 text-xs py-1.5">
Resposta: <strong>TELHADO (52%)</strong>
</div>

</div>
</v-click>
</div>

<!-- CENTER: Arrow label -->
<div class="col-span-1 flex flex-col items-center justify-center">
<v-click>
<div v-motion :initial="{opacity:0, x:-10}" :enter="{opacity:1, x:0, transition:{duration:400}}" class="text-center">
<div class="text-10px font-700 text-fuchsia-400 tracking-wide mb-0.5">CONTEXTO</div>
<div class="text-10px font-700 text-fuchsia-400 tracking-wide mb-1">ADICIONADO</div>
<span class="i-ph-arrow-right-fill inline-block text-xl text-fuchsia-400"></span>
<div class="mt-2 text-9px italic opacity-60 bg-fuchsia-500/10 rounded-4px px-1.5 py-0.5 border border-fuchsia-500/20">prompt<br>muda<br>probabilidade</div>
</div>
</v-click>
</div>

<!-- RIGHT: COM CONTEXTO (2 cols) -->
<div class="col-span-2">
<v-click>
<div v-motion :initial="{opacity:0, x:30}" :enter="{opacity:1, x:0, transition:{duration:500}}" class="context-panel context-panel-highlight" style="padding: 10px 12px">
<div class="context-label bg-cyan-500/15 text-cyan-400 text-10px py-1 mb-2">COM CONTEXTO NO PROMPT</div>

<div class="context-prompt text-10px italic py-1 px-2 mb-1">
"Estamos no interior de uma casa e ..."
</div>

<div class="context-prompt text-center text-xs py-1.5 px-2 mb-2">
"vimos o gato subir no <strong><span class="anim-cursor">___</span></strong>"
</div>

<div class="flex flex-col gap-2">
<div class="flex items-center gap-1">
<span class="w-45px text-right text-10px font-700">sofá</span>
<div class="flex-1 h-3 rounded-sm overflow-hidden" style="background: var(--prob-bar-bg)">
<div class="h-full prob-bar-fill-cyan rounded-sm" style="width: 61%"></div>
</div>
<span class="text-10px font-700 text-cyan-400 w-25px">61%</span>
</div>
<div class="flex items-center gap-1">
<span class="w-45px text-right text-9px opacity-50">telhado</span>
<div class="flex-1 h-3 rounded-sm overflow-hidden" style="background: var(--prob-bar-bg)">
<div class="h-full prob-bar-fill-slate rounded-sm" style="width: 14%"></div>
</div>
<span class="text-9px opacity-50 w-25px">14%</span>
</div>
<div class="flex items-center gap-1">
<span class="w-45px text-right text-9px opacity-50">carro</span>
<div class="flex-1 h-3 rounded-sm overflow-hidden" style="background: var(--prob-bar-bg)">
<div class="h-full prob-bar-fill-slate rounded-sm" style="width: 12%"></div>
</div>
<span class="text-9px opacity-50 w-25px">12%</span>
</div>
<div class="flex items-center gap-1">
<span class="w-45px text-right text-9px opacity-50">árvore</span>
<div class="flex-1 h-3 rounded-sm overflow-hidden" style="background: var(--prob-bar-bg)">
<div class="h-full prob-bar-fill-slate rounded-sm" style="width: 8%"></div>
</div>
<span class="text-9px opacity-50 w-25px">8%</span>
</div>
<div class="flex items-center gap-1">
<span class="w-45px text-right text-9px opacity-50">ônibus</span>
<div class="flex-1 h-3 rounded-sm overflow-hidden" style="background: var(--prob-bar-bg)">
<div class="h-full prob-bar-fill-slate rounded-sm" style="width: 5%"></div>
</div>
<span class="text-9px opacity-50 w-25px">5%</span>
</div>
</div>

<div v-motion :initial="{opacity:0, scale:0.8}" :enter="{opacity:1, scale:1, transition:{delay:400, duration:500}}" class="result-box result-box-cyan mt-2 text-xs py-1.5">
Resposta: <strong>SOFÁ (61%)</strong>
</div>

</div>
</v-click>
</div>

</div>

<!-- Footer -->
<v-click>
<div v-motion :initial="{opacity:0}" :enter="{opacity:1, transition:{duration:400}}" class="footer-box mt-2">
<span class="i-ph-lightbulb-filament-fill inline-block text-fuchsia-400 mr-1"></span>
<em class="text-xs">Isso é <strong class="text-fuchsia-400">Prompt Engineering</strong>: escrever o contexto certo para guiar as probabilidades da IA até a resposta que você precisa.</em>
</div>
</v-click>
