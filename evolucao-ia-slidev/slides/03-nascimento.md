---
transition: slide-left
---

<div class="flex gap-8">

<!-- LEFT: Timeline vertical -->
<div class="flex-1">

<div v-motion :initial="{y:-15, opacity:0}" :enter="{y:0, opacity:1, transition:{duration:400}}">
<EraBadge color="fuchsia">1950 – 1959</EraBadge>

# O Nascimento de um Sonho
</div>

<div class="relative mt-6 ml-8">

<!-- Vertical line -->
<div v-motion :initial="{scaleY:0}" :enter="{scaleY:1, transition:{duration:600}}" class="absolute left-0 top-0 bottom-0 w-0.5 bg-fuchsia-400/30" style="transform-origin: top"></div>

<!-- Event 1: 1950 -->
<v-click>
<div v-motion :initial="{opacity:0, y:-30}" :enter="{opacity:1, y:0, transition:{duration:400}}" class="relative pl-8 pb-6">
<div class="absolute left-0 top-1 w-5 h-5 -ml-2.5 rounded-full bg-fuchsia-500/20 border-2 border-fuchsia-400 flex items-center justify-center">
<div class="w-2 h-2 rounded-full bg-fuchsia-400"></div>
</div>
<div class="font-700 text-fuchsia-400 text-sm">1950</div>
<div class="text-sm opacity-80 mt-1">Alan Turing propõe o Teste de Turing: <em>"Pode uma máquina pensar?"</em></div>
</div>
</v-click>

<!-- Event 2: 1956 -->
<v-click>
<div v-motion :initial="{opacity:0, y:-30}" :enter="{opacity:1, y:0, transition:{delay:100, duration:400}}" class="relative pl-8 pb-6">
<div class="absolute left-0 top-1 w-5 h-5 -ml-2.5 rounded-full bg-fuchsia-500/20 border-2 border-fuchsia-400 flex items-center justify-center">
<div class="w-2 h-2 rounded-full bg-fuchsia-400"></div>
</div>
<div class="font-700 text-fuchsia-400 text-sm">1956</div>
<div class="text-sm opacity-80 mt-1">Conferência de Dartmouth — nasce oficialmente o termo <strong>"Inteligência Artificial"</strong></div>
</div>
</v-click>

<!-- Event 3: 1957 -->
<v-click>
<div v-motion :initial="{opacity:0, y:-30}" :enter="{opacity:1, y:0, transition:{delay:100, duration:400}}" class="relative pl-8 pb-2">
<div class="absolute left-0 top-1 w-5 h-5 -ml-2.5 rounded-full bg-fuchsia-500/20 border-2 border-fuchsia-400 flex items-center justify-center">
<div class="w-2 h-2 rounded-full bg-fuchsia-400"></div>
</div>
<div class="font-700 text-fuchsia-400 text-sm">1957</div>
<div class="text-sm opacity-80 mt-1">Frank Rosenblatt cria o <strong>Perceptron</strong>, o primeiro modelo de neurônio artificial</div>
</div>
</v-click>

</div>
</div>

<!-- RIGHT: A Grande Pergunta card -->
<div class="w-55">
<v-click>
<div v-motion :initial="{opacity:0, x:30}" :enter="{opacity:1, x:0, transition:{duration:500}}" class="era-card era-card-fuchsia text-center p-6">
<div class="flex justify-center mb-3">
<span class="i-ph-brain-fill inline-block text-4xl text-fuchsia-400 anim-glow-pulse"></span>
</div>
<div class="font-700 text-fuchsia-400 text-lg mb-3">A Grande Pergunta</div>
<p class="text-sm italic opacity-80 mb-2"><em>"Podem as máquinas pensar?"</em> — Alan Turing, 1950</p>
<p class="text-xs italic opacity-60">Esta simples questão mudou o curso da história da computação.</p>
</div>
</v-click>
</div>

</div>

<!--
Slide 3 — 1950-1959: Timeline vertical com 3 eventos + card "A Grande Pergunta"
-->
