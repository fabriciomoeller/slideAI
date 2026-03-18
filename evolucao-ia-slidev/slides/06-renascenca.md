---
transition: slide-left
---

<div v-motion :initial="{y:-15, opacity:0}" :enter="{y:0, opacity:1, transition:{duration:400}}">
<EraBadge color="pink">1994 – 2009</EraBadge>

# A Renascença da IA
</div>

<!-- Two main cards -->
<div class="grid grid-cols-2 gap-5 mt-5">

<v-click>
<div v-motion :initial="{opacity:0, x:-30}" :enter="{opacity:1, x:0, transition:{duration:500}}" class="era-card era-card-pink p-5">
<div class="era-card-header">
<span class="i-ph-crown-fill inline-block text-2xl text-pink-400"></span>
<span class="era-card-title text-pink-400 text-base">1997 — Deep Blue vs Kasparov</span>
</div>
<div class="era-card-desc mt-2">O computador da IBM vence o campeão mundial de xadrez Garry Kasparov. O mundo para para assistir. A IA deixa de ser ficção científica.</div>
</div>
</v-click>

<v-click>
<div v-motion :initial="{opacity:0, x:30}" :enter="{opacity:1, x:0, transition:{duration:500}}" class="era-card era-card-cyan p-5">
<div class="era-card-header">
<span class="i-ph-globe-fill inline-block text-2xl text-cyan-400"></span>
<span class="era-card-title text-cyan-400 text-base">Internet = Combustível da IA</span>
</div>
<div class="era-card-desc mt-2">A explosão da web gerou quantidades inimagináveis de dados — textos, imagens, comportamentos. A IA tinha agora o alimento que precisava para crescer.</div>
</div>
</v-click>

</div>

<!-- Mini timeline horizontal -->
<v-click>
<div v-motion :initial="{opacity:0}" :enter="{opacity:1, transition:{duration:600}}" class="relative mt-8 px-8">

<!-- Horizontal line -->
<div v-motion :initial="{scaleX:0}" :enter="{scaleX:1, transition:{duration:1000}}" class="absolute top-3 left-8 right-8 h-0.5 bg-slate-500/30" style="transform-origin: left"></div>

<div class="flex justify-between relative">

<div v-motion :initial="{opacity:0, scale:0}" :enter="{opacity:1, scale:1, transition:{delay:200, duration:300}}" class="text-center">
<div class="w-3 h-3 rounded-full bg-pink-400 mx-auto mb-2" style="box-shadow: 0 0 8px rgba(236,72,153,0.5)"></div>
<div class="text-pink-400 font-700 text-xs">1997</div>
<div class="text-10px opacity-50 mt-0.5">Deep Blue</div>
</div>

<div v-motion :initial="{opacity:0, scale:0}" :enter="{opacity:1, scale:1, transition:{delay:400, duration:300}}" class="text-center">
<div class="w-3 h-3 rounded-full bg-blue-400 mx-auto mb-2" style="box-shadow: 0 0 8px rgba(59,130,246,0.5)"></div>
<div class="text-blue-400 font-700 text-xs">1998</div>
<div class="text-10px opacity-50 mt-0.5">Google nasce</div>
</div>

<div v-motion :initial="{opacity:0, scale:0}" :enter="{opacity:1, scale:1, transition:{delay:600, duration:300}}" class="text-center">
<div class="w-3 h-3 rounded-full bg-cyan-400 mx-auto mb-2" style="box-shadow: 0 0 8px rgba(6,182,212,0.5)"></div>
<div class="text-cyan-400 font-700 text-xs">2001</div>
<div class="text-10px opacity-50 mt-0.5">Wikipedia</div>
</div>

<div v-motion :initial="{opacity:0, scale:0}" :enter="{opacity:1, scale:1, transition:{delay:800, duration:300}}" class="text-center">
<div class="w-3 h-3 rounded-full bg-purple-400 mx-auto mb-2" style="box-shadow: 0 0 8px rgba(139,92,246,0.5)"></div>
<div class="text-purple-400 font-700 text-xs">2006</div>
<div class="text-10px opacity-50 mt-0.5">Redes neurais<br>profundas</div>
</div>

</div>
</div>
</v-click>

<!--
Slide 6 — 1994-2009: A Renascença da IA
Deep Blue + Internet + mini-timeline com 4 marcos
-->
