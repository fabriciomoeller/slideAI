---
transition: fade
layout: center
---

<!-- Decorative expanding circle -->
<div class="absolute inset-0 flex items-center justify-center pointer-events-none">
<div class="w-120 h-120 rounded-full bg-purple-500/3 anim-circle-pulse"></div>
</div>

<div class="relative z-1 max-w-2xl mx-auto">

<!-- Title -->
<div v-motion :initial="{opacity:0, y:20}" :enter="{opacity:1, y:0, transition:{duration:500}}">
<h2 class="text-center text-2xl font-800 mb-2">Para Reflexão:</h2>
</div>

<div v-motion :initial="{opacity:0, y:20}" :enter="{opacity:1, y:0, transition:{delay:300, duration:500}}">
<h1 class="text-center text-3xl! font-800 text-cyan-400 mb-8">Estamos a Salvos ou em Risco de Existência?</h1>
</div>

<!-- Reflection quote — typewriter feel -->
<v-click>
<div class="quote-box quote-box-cyan mt-6 anim-fade-in-slow text-center">
<p class="text-sm leading-relaxed mb-2">
<em>A IA em breve terá acesso ao mundo físico, será muito mais inteligente que os humanos e terá o poder de se tornar onipresente.</em>
</p>
<p class="text-sm leading-relaxed mb-2">
<em>Cabe aos humanos estruturarem um modelo de governança onde o menos inteligente controla o mais inteligente, sob o risco de ser dominado.</em>
</p>
<p class="text-xs opacity-60 mt-3 mb-0!">— Márcio Gonçalves, março/2026</p>
</div>
</v-click>

</div>

<!--
Slide 14 — Conclusão: Para Reflexão
Slide de encerramento com reflexão provocativa sobre o futuro da IA
-->
