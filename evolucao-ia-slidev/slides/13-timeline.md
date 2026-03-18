---
transition: slide-left
---

<div v-motion :initial="{y:-15, opacity:0}" :enter="{y:0, opacity:1, transition:{duration:400}}">

# 80 Anos em Uma Linha do Tempo

</div>

<!-- Timeline horizontal -->
<div class="relative mt-12 px-4">

<!-- Horizontal line -->
<div v-motion :initial="{scaleX:0}" :enter="{scaleX:1, transition:{duration:1200}}" class="absolute top-6 left-4 right-4 h-0.5 bg-slate-500/25" style="transform-origin: left"></div>

<div class="flex justify-between relative">

<!-- 1950 -->
<v-click>
<div v-motion :initial="{opacity:0, scale:1, x:-100}" :enter="{opacity:1, scale:1, x:0}" class="flex flex-col items-center">
<div class="w-4 h-4 rounded-full bg-fuchsia-400 mb-4" style="box-shadow: 0 0 10px rgba(217,70,239,0.5)"></div>
<div class="text-fuchsia-400 font-700 text-xs ">1950</div>
<div class="text-9px opacity-50 mt-0.5 text-center w-16">Teste<br>de Turing</div>
</div>
</v-click>

<!-- 1956 -->
<v-click>
<div v-motion :initial="{opacity:0, scale:1, x:-100}" :enter="{opacity:1, scale:1, x:0}" class="flex flex-col items-center">
<div class="w-4 h-4 rounded-full bg-cyan-400 mb-4" style="box-shadow: 0 0 10px rgba(6,182,212,0.5)"></div>
<div class="text-cyan-400 font-700 text-xs">1956</div>
<div class="text-9px opacity-50 mt-0.5 text-center w-16">Nasce o<br>termo IA</div>
</div>
</v-click>

<!-- 1980 -->
<v-click>
<div v-motion :initial="{opacity:0, scale:1, x:-100}" :enter="{opacity:1, scale:1, x:0}" class="flex flex-col items-center">
<div class="w-4 h-4 rounded-full bg-blue-400 mb-4" style="box-shadow: 0 0 10px rgba(59,130,246,0.5)"></div>
<div class="text-blue-400 font-700 text-xs">1980</div>
<div class="text-9px opacity-50 mt-0.5 text-center w-16">1° Inverno<br>da IA</div>
</div>
</v-click>

<!-- 1997 -->
<v-click>
<div v-motion :initial="{opacity:0, scale:1, x:-100}" :enter="{opacity:1, scale:1, x:0}" class="flex flex-col items-center">
<div class="w-4 h-4 rounded-full bg-pink-400 mb-4" style="box-shadow: 0 0 10px rgba(236,72,153,0.5)"></div>
<div class="text-pink-400 font-700 text-xs">1997</div>
<div class="text-9px opacity-50 mt-0.5 text-center w-16">Deep Blue<br>vence xadrez</div>
</div>
</v-click>

<!-- 2006 -->
<v-click>
<div v-motion :initial="{opacity:0, scale:1, x:-100}" :enter="{opacity:1, scale:1, x:0}" class="flex flex-col items-center">
<div class="w-4 h-4 rounded-full bg-purple-400 mb-4" style="box-shadow: 0 0 10px rgba(139,92,246,0.5)"></div>
<div class="text-purple-400 font-700 text-xs">2006</div>
<div class="text-9px opacity-50 mt-0.5 text-center w-16">Deep<br>Learning</div>
</div>
</v-click>

<!-- 2012 -->
<v-click>
<div v-motion :initial="{opacity:0, scale:1, x:-100}" :enter="{opacity:1, scale:1, x:0}" class="flex flex-col items-center">
<div class="w-4 h-4 rounded-full bg-cyan-400 mb-4" style="box-shadow: 0 0 10px rgba(6,182,212,0.5)"></div>
<div class="text-cyan-400 font-700 text-xs">2012</div>
<div class="text-9px opacity-50 mt-0.5 text-center w-16">IA supera humanos<br>em imagens</div>
</div>
</v-click>

<!-- 2016 -->
<v-click>
<div v-motion :initial="{opacity:0, scale:1, x:-100}" :enter="{opacity:1, scale:1, x:0}" class="flex flex-col items-center">
<div class="w-4 h-4 rounded-full bg-fuchsia-400 mb-4" style="box-shadow: 0 0 10px rgba(217,70,239,0.5)"></div>
<div class="text-fuchsia-400 font-700 text-xs">2016</div>
<div class="text-9px opacity-50 mt-0.5 text-center w-16">AlphaGo<br>vence Go</div>
</div>
</v-click>

<!-- 2022 — special glow -->
<v-click>
<div v-motion :initial="{opacity:0, scale:1, x:-100}" :enter="{opacity:1, scale:1, x:0}" class="flex flex-col items-center">
<div class="w-4 h-4 rounded-full bg-cyan-400 mb-4 anim-glow-pulse" style="box-shadow: 0 0 14px rgba(6,182,212,0.7)"></div>
<div class="text-cyan-400 font-700 text-xs">2022</div>
<div class="text-9px opacity-50 mt-0.5 text-center w-16">ChatGPT<br>IA Generativa</div>
</div>
</v-click>

<!-- 2030 -->
<v-click>
<div v-motion :initial="{opacity:0, scale:1, x:-100}" :enter="{opacity:1, scale:1, x:0}" class="flex flex-col items-center">
<div class="w-4 h-4 rounded-full bg-purple-400/50 mb-4 border-2 border-dashed border-purple-400/40"></div>
<div class="text-purple-400/60 font-700 text-xs">2030</div>
<div class="text-9px opacity-40 mt-0.5 text-center w-16">Primeiros<br>Humanóides</div>
</div>
</v-click>

</div>
</div>

<!-- Footer -->
<v-click>
<div v-motion :initial="{opacity:0, y:15}" :enter="{opacity:1, y:0, transition:{duration:400}}" class="footer-box mt-14">
<em>De 1950 até hoje: de <strong class="text-cyan-400">laboratórios universitários</strong> para o <strong class="text-cyan-400">bolso de 4 bilhões de pessoas</strong> em todo o mundo</em>
</div>
</v-click>

<!--
Slide 13 — 80 Anos em Uma Linha do Tempo
Timeline horizontal com 9 marcos via v-click + v-motion
-->
