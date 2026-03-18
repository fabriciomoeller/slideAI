---
transition: slide-left
---

<div v-motion :initial="{y:-15, opacity:0}" :enter="{y:0, opacity:1, transition:{duration:400}}">
<EraBadge color="cyan">1960 – 1979</EraBadge>

# Otimismo e Primeiros Passos
</div>

<!-- Quote box -->
<v-click>
<div v-motion :initial="{opacity:0, y:15}" :enter="{opacity:1, y:0, transition:{duration:500}}" class="quote-box quote-box-cyan mt-4 mb-5">
<p class="mb-1"><em>"Em 20 anos, as máquinas serão capazes de fazer qualquer trabalho que um ser humano faz."</em></p>
<p class="text-xs opacity-60 mb-0!">— Herbert Simon, Nobel de Economia, 1965</p>
</div>
</v-click>

<!-- 4 cards in 2x2 grid -->
<div class="grid grid-cols-2 gap-4">

<v-click>
<div v-motion :initial="{opacity:0, y:20}" :enter="{opacity:1, y:0, transition:{duration:400}}" class="era-card era-card-cyan">
<div class="era-card-header">
<span class="i-carbon-bot inline-block text-xl text-cyan-400"></span>
<span class="era-card-title text-cyan-400">ELIZA (1966)</span>
</div>
<div class="era-card-desc">Primeiro chatbot da história — simulava uma terapeuta respondendo perguntas</div>
</div>
</v-click>

<v-click>
<div v-motion :initial="{opacity:0, y:20}" :enter="{opacity:1, y:0, transition:{duration:400}}" class="era-card era-card-blue">
<div class="era-card-header">
<span class="i-ph-brain-fill inline-block text-xl text-blue-400"></span>
<span class="era-card-title text-blue-400">Redes Neurais</span>
</div>
<div class="era-card-desc">Pesquisadores criaram modelos matemáticos inspirados no cérebro humano</div>
</div>
</v-click>

<v-click>
<div v-motion :initial="{opacity:0, y:20}" :enter="{opacity:1, y:0, transition:{duration:400}}" class="era-card era-card-purple">
<div class="era-card-header">
<span class="i-ph-lightbulb-filament-fill inline-block text-xl text-purple-400"></span>
<span class="era-card-title text-purple-400">Sistemas Especialistas</span>
</div>
<div class="era-card-desc">Programas que imitavam o raciocínio de especialistas em medicina e direito</div>
</div>
</v-click>

<v-click>
<div v-motion :initial="{opacity:0, y:20}" :enter="{opacity:1, y:0, transition:{duration:400}}" class="era-card era-card-pink">
<div class="era-card-header">
<span class="i-ph-warning-diamond-fill inline-block text-xl text-pink-400"></span>
<span class="era-card-title text-pink-400">Primeiras Limitações</span>
</div>
<div class="era-card-desc">Computadores eram lentos demais para as ambições dos pesquisadores</div>
</div>
</v-click>

</div>

<!--
Slide 4 — 1960-1979: Quote + 4 cards (ELIZA, Redes Neurais, Sistemas Especialistas, Limitações)
-->
