---
transition: fade
---

<div v-motion :initial="{y:-15, opacity:0}" :enter="{y:0, opacity:0.9, transition:{duration:800}}">
<div class="flex items-start justify-between">
<div>
<EraBadge color="blue">1980 – 1993</EraBadge>

# O Inverno da IA
</div>
<span class="i-ph-snowflake-fill inline-block text-4xl text-blue-300/40 anim-glow-pulse"></span>
</div>
</div>

<div v-motion :initial="{opacity:0}" :enter="{opacity:1, transition:{delay:500, duration:400}}">
<p class="text-sm italic opacity-70 mt-2 mb-5">Promessas não cumpridas levaram ao corte de investimentos e abandono de pesquisas</p>
</div>

<!-- Facts box -->
<v-click>
<div v-motion :initial="{opacity:0, y:15}" :enter="{opacity:1, y:0, transition:{duration:500}}" class="era-card era-card-blue p-5 mb-5">
<div class="flex flex-col gap-3">
<div class="flex items-center gap-3">
<span class="i-ph-chart-line-down-fill inline-block text-lg text-blue-400"></span>
<span class="text-sm opacity-80">Governos cortaram bilhões em financiamento de pesquisas de IA</span>
</div>
<div class="flex items-center gap-3">
<span class="i-ph-desktop-fill inline-block text-lg text-blue-400"></span>
<span class="text-sm opacity-80">Computadores seguiam lentos e caros para processar o volume necessário</span>
</div>
<div class="flex items-center gap-3">
<span class="i-ph-smiley-sad-fill inline-block text-lg text-blue-400"></span>
<span class="text-sm opacity-80">Expectativas exageradas geraram frustração — a IA não entregou o prometido</span>
</div>
</div>
</div>
</v-click>

<!-- Lesson learned -->
<v-click>
<div v-motion :initial="{opacity:0, y:20}" :enter="{opacity:1, y:0, transition:{duration:500}}" class="era-card era-card-cyan p-5">
<div class="era-card-header">
<span class="i-ph-lightbulb-filament-fill inline-block text-xl text-cyan-400 anim-glow-pulse"></span>
<span class="era-card-title text-cyan-400">Lição aprendida</span>
</div>
<div class="text-sm opacity-80 leading-relaxed">
O Inverno da IA foi crucial: pesquisadores perceberam que precisavam de <strong>mais dados</strong>, <strong>mais poder computacional</strong> e <strong>algoritmos mais inteligentes</strong>. A pausa forçou uma revolução nos fundamentos.
</div>
</div>
</v-click>

<!--
Slide 5 — 1980-1993: O Inverno da IA
Animação lenta e dramática, tom frio/azulado
-->
