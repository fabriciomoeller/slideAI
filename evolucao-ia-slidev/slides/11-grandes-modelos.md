---
transition: slide-left
---

<div v-motion :initial="{y:-15, opacity:0}" :enter="{y:0, opacity:1, transition:{duration:400}}">
<EraBadge color="cyan">2022 – Hoje</EraBadge>

# A Era dos Grandes Modelos
</div>

<!-- Hero card: ChatGPT -->
<v-click>
<div v-motion :initial="{opacity:0, scale:0.85}" :enter="{opacity:1, scale:1, transition:{duration:600}}" class="hero-card mt-5 mb-5 flex items-center gap-5">
<div>
<span class="i-ph-rocket-launch-fill inline-block text-4xl text-cyan-400"></span>
</div>
<div class="flex-1">
<div class="font-700 text-cyan-400 text-lg mb-1">ChatGPT — Novembro de 2022</div>
<div class="text-sm opacity-80">
<strong class="text-cyan-300">1 milhão</strong> de usuários em <strong>5 dias</strong>.
<strong class="text-cyan-300">100 milhões</strong> em <strong>2 meses</strong>.
O aplicativo de crescimento mais rápido da história.
</div>
</div>
</div>
</v-click>

<!-- 4 model cards: 2x2 -->
<div class="grid grid-cols-2 gap-4">

<v-click>
<div v-motion :initial="{opacity:0, y:20}" :enter="{opacity:1, y:0, transition:{duration:400}}" class="era-card era-card-cyan">
<div class="era-card-header">
<span class="i-carbon-bot inline-block text-xl text-cyan-400"></span>
<span class="era-card-title text-cyan-400">GPT-4 / ChatGPT</span>
</div>
<div class="text-xs text-cyan-400/60 mb-1">OpenAI</div>
<div class="era-card-desc">Escreve, programa, analisa, cria — conversa como um humano altamente inteligente</div>
</div>
</v-click>

<v-click>
<div v-motion :initial="{opacity:0, y:20}" :enter="{opacity:1, y:0, transition:{duration:400}}" class="era-card era-card-blue">
<div class="era-card-header">
<span class="i-ph-globe-fill inline-block text-xl text-blue-400"></span>
<span class="era-card-title text-blue-400">Gemini</span>
</div>
<div class="text-xs text-blue-400/60 mb-1">Google</div>
<div class="era-card-desc">Integrado ao ecossistema Google — busca, Gmail, Docs e Maps com IA</div>
</div>
</v-click>

<v-click>
<div v-motion :initial="{opacity:0, y:20}" :enter="{opacity:1, y:0, transition:{duration:400}}" class="era-card era-card-purple">
<div class="era-card-header">
<span class="i-ph-brain-fill inline-block text-xl text-purple-400"></span>
<span class="era-card-title text-purple-400">Claude</span>
</div>
<div class="text-xs text-purple-400/60 mb-1">Anthropic</div>
<div class="era-card-desc">Focado em segurança e raciocínio complexo — análises profundas e confiáveis</div>
</div>
</v-click>

<v-click>
<div v-motion :initial="{opacity:0, y:20}" :enter="{opacity:1, y:0, transition:{duration:400}}" class="era-card era-card-fuchsia">
<div class="era-card-header">
<span class="i-ph-paint-brush-fill inline-block text-xl text-fuchsia-400"></span>
<span class="era-card-title text-fuchsia-400">DALL-E / Midjourney</span>
</div>
<div class="text-xs text-fuchsia-400/60 mb-1">Arte com IA</div>
<div class="era-card-desc">Gera imagens fotorrealistas a partir de uma simples descrição em texto</div>
</div>
</v-click>

</div>

<!--
Slide 11 — 2022-Hoje: A Era dos Grandes Modelos
Hero card ChatGPT + 4 cards de modelos
-->
