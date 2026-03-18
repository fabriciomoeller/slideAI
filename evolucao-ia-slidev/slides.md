---
theme: default
title: A Evolução da Inteligência Artificial
info: |
  A Evolução da Inteligência Artificial
  Uma jornada de 70 anos — de 1950 a 2025
  Márcio Gonçalves — Março 2026
class: text-center
drawings:
  persist: false
transition: slide-left
colorSchema: auto
exportFilename: Evolucao-da-IA
fonts:
  sans: Nunito Sans
  mono: Fira Code
  weights: '200,400,600'
---

<!-- Slide 01 is embedded in this file as the cover -->

<!-- Decorative circles pulsing in background -->
<div class="absolute top-10 right-20 w-60 h-60 rounded-full bg-cyan-500/5 anim-circle-pulse"></div>
<div class="absolute bottom-5 right-40 w-40 h-40 rounded-full bg-purple-500/5 anim-circle-pulse" style="animation-delay: 1s"></div>
<div class="absolute top-30 left-10 w-30 h-30 rounded-full bg-blue-500/5 anim-circle-pulse" style="animation-delay: 2s"></div>

<!-- Cyan line slides in -->
<div v-motion :initial="{scaleX:0, originX:0}" :enter="{scaleX:1, transition:{duration:400}}">
<div class="gradient-line-cyan w-70 mx-auto mb-4"></div>
</div>

<!-- Subtitle italic -->
<div v-motion :initial="{opacity:0}" :enter="{opacity:1, transition:{delay:300, duration:300}}">
<p class="text-cyan-400 italic text-lg mb-2">Uma jornada de 70 anos</p>
</div>

<!-- Main title -->
<div v-motion :initial="{opacity:0, y:15}" :enter="{opacity:1, y:0, transition:{delay:500, duration:500}}">
<h1 class="text-4xl! font-800 mb-0!">A Evolução da</h1>
</div>

<div v-motion :initial="{opacity:0, y:15}" :enter="{opacity:1, y:0, transition:{delay:800, duration:500}}">
<h1 class="text-5xl! font-800 text-cyan-400 mt-0! anim-glow-pulse" style="animation-delay: 1.5s">Inteligência Artificial</h1>
</div>

<!-- Author info -->
<div v-motion :initial="{opacity:0}" :enter="{opacity:1, transition:{delay:1100, duration:300}}">
<div class="mt-6 text-sm opacity-70">
<p class="mb-1"><strong>Márcio Gonçalves</strong></p>
<p class="text-xs opacity-60">Mestre em Ciência da Computação (UFSC)<br>Experiência de 30 anos no setor de Tecnologia</p>
</div>
</div>

<!-- Brain icon -->
<div v-motion :initial="{scale:0, opacity:0}" :enter="{scale:1, opacity:1, transition:{delay:1000, duration:800}}" class="absolute top-15 right-25">
<span class="i-ph-brain-fill inline-block text-6xl text-cyan-400/40 anim-glow-pulse"></span>
</div>

<!-- Footer bar 1950 → 2025 -->
<div v-motion :initial="{y:30, opacity:0}" :enter="{y:0, opacity:1, transition:{delay:1400, duration:400}}">
<div class="mt-10 flex justify-center gap-4 items-center">
<span class="text-cyan-400 font-700 text-lg">1950</span>
<span class="text-slate-400 text-xl">→</span>
<span class="text-purple-400 font-700 text-lg">2025</span>
</div>
</div>

---
src: ./slides/02-o-que-e-ia.md
---

---
src: ./slides/03-nascimento.md
---

---
src: ./slides/04-otimismo.md
---

---
src: ./slides/05-inverno.md
---

---
src: ./slides/06-renascenca.md
---

---
src: ./slides/07-deep-learning.md
---

---
src: ./slides/08-matematica.md
---

---
src: ./slides/09-contexto.md
---

---
src: ./slides/10-cotidiano.md
---

---
src: ./slides/11-grandes-modelos.md
---

---
src: ./slides/12-futuro.md
---

---
src: ./slides/13-timeline.md
---

---
src: ./slides/14-conclusao.md
---
