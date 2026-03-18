---
transition: slide-left
---

<div v-motion :initial="{y:-15, opacity:0}" :enter="{y:0, opacity:1, transition:{duration:400}}">
<EraBadge color="purple">2010 – 2015</EraBadge>

# A Revolução do Deep Learning
</div>

<div class="grid grid-cols-2 gap-6 mt-5">

<!-- LEFT: Layer diagram -->
<div>
<v-click>
<div v-motion :initial="{opacity:0}" :enter="{opacity:1, transition:{duration:300}}" class="text-center mb-3">
<span class="text-sm font-600 text-purple-400 italic">Como o Deep Learning aprende?</span>
</div>
</v-click>

<div class="layer-stack">
<v-click>
<div v-motion :initial="{opacity:0, y:20}" :enter="{opacity:1, y:0, transition:{duration:400}}" class="layer-box layer-box-cyan w-full">
<span class="i-ph-database-fill inline-block text-sm mr-1"></span> Dados de entrada
<div class="text-10px opacity-50 mt-1">(imagens, textos, sons)</div>
</div>
</v-click>

<v-click>
<div v-motion :initial="{opacity:0}" :enter="{opacity:1, transition:{duration:200}}">
<div class="layer-arrow">▼</div>
</div>
<div v-motion :initial="{opacity:0, y:20}" :enter="{opacity:1, y:0, transition:{delay:100, duration:400}}" class="layer-box layer-box-purple w-full">
<span class="i-ph-graph-fill inline-block text-sm mr-1"></span> Camadas ocultas
<div class="text-10px opacity-50 mt-1">(bilhões de conexões)</div>
</div>
</v-click>

<v-click>
<div v-motion :initial="{opacity:0}" :enter="{opacity:1, transition:{duration:200}}">
<div class="layer-arrow">▼</div>
</div>
<div v-motion :initial="{opacity:0, y:20}" :enter="{opacity:1, y:0, transition:{delay:100, duration:400}}" class="layer-box layer-box-fuchsia w-full">
<span class="i-ph-check-circle-fill inline-block text-sm mr-1"></span> Resultado final
<div class="text-10px opacity-50 mt-1">(identificação, decisão)</div>
</div>
</v-click>
</div>
</div>

<!-- RIGHT: 3 milestone cards -->
<div class="flex flex-col gap-4">

<v-click>
<div v-motion :initial="{opacity:0, x:30}" :enter="{opacity:1, x:0, transition:{duration:400}}" class="era-card era-card-cyan">
<div class="era-card-header">
<span class="i-ph-image-fill inline-block text-xl text-cyan-400"></span>
<span class="era-card-title text-cyan-400">ImageNet 2012</span>
</div>
<div class="era-card-desc">IA supera humanos em reconhecimento de imagens pela 1ª vez — erro de 15% vs 26%</div>
</div>
</v-click>

<v-click>
<div v-motion :initial="{opacity:0, x:30}" :enter="{opacity:1, x:0, transition:{delay:100, duration:400}}" class="era-card era-card-purple">
<div class="era-card-header">
<span class="i-ph-game-controller-fill inline-block text-xl text-purple-400"></span>
<span class="era-card-title text-purple-400">DeepMind / Atari 2013</span>
</div>
<div class="era-card-desc">IA aprende a jogar 49 jogos de videogame sem ser programada para cada um</div>
</div>
</v-click>

<v-click>
<div v-motion :initial="{opacity:0, x:30}" :enter="{opacity:1, x:0, transition:{delay:100, duration:400}}" class="era-card era-card-fuchsia">
<div class="era-card-header">
<span class="i-ph-microphone-fill inline-block text-xl text-fuchsia-400"></span>
<span class="era-card-title text-fuchsia-400">Siri, Alexa, Google Home</span>
</div>
<div class="era-card-desc">Assistentes de voz chegam ao smartphone — IA no bolso de bilhões de pessoas</div>
</div>
</v-click>

</div>
</div>

<!-- Footer formula -->
<v-click>
<div v-motion :initial="{opacity:0, y:15}" :enter="{opacity:1, y:0, transition:{duration:400}}" class="footer-box mt-4">
<span class="i-ph-lightning-fill inline-block text-cyan-400 mr-1"></span>
<strong class="text-cyan-400">GPU</strong> + <strong class="text-purple-400">Big Data</strong> + <strong class="text-fuchsia-400">Algoritmos</strong> = <em>A fórmula que mudou tudo</em>
</div>
</v-click>

<!--
Slide 7 — 2010-2015: Deep Learning
Layer diagram (esquerda) + 3 marcos (direita) + fórmula (rodapé)
-->
