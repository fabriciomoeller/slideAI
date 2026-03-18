---
transition: slide-left
---

<!-- Decorative circles (looping — CSS is fine) -->
<div class="absolute top-15 right-10 w-50 h-50 rounded-full bg-purple-500/5 anim-circle-pulse"></div>
<div class="absolute bottom-10 left-10 w-35 h-35 rounded-full bg-cyan-500/5 anim-circle-pulse" style="animation-delay: 1.5s"></div>

<div v-motion :initial="{y:-15, opacity:0}" :enter="{y:0, opacity:1, transition:{duration:400}}">

# O Que Vem Por Aí?

</div>

<!-- 6 future cards with v-motion materialize -->
<div class="grid grid-cols-3 gap-4 mt-6">

<v-click>
<div v-motion :initial="{opacity:0, scale:0.9}" :enter="{opacity:1, scale:1, transition:{duration:500}}" class="era-card era-card-cyan text-center">
<div class="flex justify-center mb-2">
<span class="i-ph-heartbeat-fill inline-block text-2xl text-cyan-400"></span>
</div>
<div class="font-700 text-cyan-400 text-sm mb-2">Medicina Personalizada</div>
<div class="text-xs opacity-70 leading-relaxed">IA analisará seu DNA, histórico e estilo de vida para prever e prevenir doenças antes dos sintomas</div>
</div>
</v-click>

<v-click>
<div v-motion :initial="{opacity:0, scale:0.9}" :enter="{opacity:1, scale:1, transition:{duration:500}}" class="era-card era-card-fuchsia text-center">
<div class="flex justify-center mb-2">
<span class="i-ph-graduation-cap-fill inline-block text-2xl text-fuchsia-400"></span>
</div>
<div class="font-700 text-fuchsia-400 text-sm mb-2">Educação Adaptativa</div>
<div class="text-xs opacity-70 leading-relaxed">Cada aluno terá um professor de IA que ajusta o ritmo e estilo de ensino em tempo real</div>
</div>
</v-click>

<v-click>
<div v-motion :initial="{opacity:0, scale:0.9}" :enter="{opacity:1, scale:1, transition:{duration:500}}" class="era-card era-card-blue text-center">
<div class="flex justify-center mb-2">
<span class="i-ph-robot-fill inline-block text-2xl text-blue-400"></span>
</div>
<div class="font-700 text-blue-400 text-sm mb-2">Automação Inteligente</div>
<div class="text-xs opacity-70 leading-relaxed">Robôs e IA assumirão tarefas repetitivas, liberando humanos para atividades criativas</div>
</div>
</v-click>

<v-click>
<div v-motion :initial="{opacity:0, scale:0.9}" :enter="{opacity:1, scale:1, transition:{duration:500}}" class="era-card era-card-purple text-center">
<div class="flex justify-center mb-2">
<span class="i-ph-brain-fill inline-block text-2xl text-purple-400"></span>
</div>
<div class="font-700 text-purple-400 text-sm mb-2">IA Geral (AGI)</div>
<div class="text-xs opacity-70 leading-relaxed">O grande objetivo: uma IA com inteligência comparável à humana em qualquer domínio</div>
</div>
</v-click>

<v-click>
<div v-motion :initial="{opacity:0, scale:0.9}" :enter="{opacity:1, scale:1, transition:{duration:500}}" class="era-card era-card-pink text-center">
<div class="flex justify-center mb-2">
<span class="i-ph-leaf-fill inline-block text-2xl text-pink-400"></span>
</div>
<div class="font-700 text-pink-400 text-sm mb-2">Clima e Sustentabilidade</div>
<div class="text-xs opacity-70 leading-relaxed">Modelos climáticos e IA trabalhando juntos para prever e mitigar desastres naturais</div>
</div>
</v-click>

<v-click>
<div v-motion :initial="{opacity:0, scale:0.9}" :enter="{opacity:1, scale:1, transition:{duration:500}}" class="era-card era-card-cyan text-center">
<div class="flex justify-center mb-2">
<span class="i-ph-flask-fill inline-block text-2xl text-cyan-400"></span>
</div>
<div class="font-700 text-cyan-400 text-sm mb-2">Descoberta Científica</div>
<div class="text-xs opacity-70 leading-relaxed">AlphaFold já mapeou 200M de proteínas — a IA está acelerando a ciência sem precedente</div>
</div>
</v-click>

</div>

<!--
Slide 12 — O Que Vem Por Aí?
6 cards futuristas com v-motion scale entrance
-->
