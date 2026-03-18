---
transition: slide-left
---

<div v-motion :initial="{y:-15, opacity:0}" :enter="{y:0, opacity:1, transition:{duration:400}}">
<EraBadge color="cyan">2016 – 2021</EraBadge>

# A IA Invade o Cotidiano
</div>

<!-- 6 cards in 3x2 grid -->
<div class="grid grid-cols-3 gap-4 mt-6">

<v-click>
<div v-motion :initial="{opacity:0, x:-30}" :enter="{opacity:1, x:0, transition:{duration:400}}" class="era-card era-card-cyan">
<div class="era-card-header">
<span class="i-ph-camera-fill inline-block text-xl text-cyan-400"></span>
<span class="era-card-title text-cyan-400">Reconhecimento Facial</span>
</div>
<div class="era-card-desc">Desbloqueia seu celular, marca amigos em fotos, controla acesso a bancos</div>
</div>
</v-click>

<v-click>
<div v-motion :initial="{opacity:0, y:-20}" :enter="{opacity:1, y:0, transition:{duration:400}}" class="era-card era-card-blue">
<div class="era-card-header">
<span class="i-ph-car-fill inline-block text-xl text-blue-400"></span>
<span class="era-card-title text-blue-400">Carro Autônomo</span>
</div>
<div class="era-card-desc">Tesla, Waymo e outros usam IA para dirigir sem intervenção humana</div>
</div>
</v-click>

<v-click>
<div v-motion :initial="{opacity:0, x:30}" :enter="{opacity:1, x:0, transition:{duration:400}}" class="era-card era-card-purple">
<div class="era-card-header">
<span class="i-ph-translate-fill inline-block text-xl text-purple-400"></span>
<span class="era-card-title text-purple-400">Tradução Instantânea</span>
</div>
<div class="era-card-desc">Google Translate traduz 100+ idiomas em tempo real com alta precisão</div>
</div>
</v-click>

<v-click>
<div v-motion :initial="{opacity:0, x:-30}" :enter="{opacity:1, x:0, transition:{duration:400}}" class="era-card era-card-fuchsia">
<div class="era-card-header">
<span class="i-ph-microphone-fill inline-block text-xl text-fuchsia-400"></span>
<span class="era-card-title text-fuchsia-400">Assistentes de Voz</span>
</div>
<div class="era-card-desc">Alexa, Siri e Google Assistant entendem linguagem natural e tomam ações</div>
</div>
</v-click>

<v-click>
<div v-motion :initial="{opacity:0, y:20}" :enter="{opacity:1, y:0, transition:{duration:400}}" class="era-card era-card-pink">
<div class="era-card-header">
<span class="i-ph-star-fill inline-block text-xl text-pink-400"></span>
<span class="era-card-title text-pink-400">Recomendações</span>
</div>
<div class="era-card-desc">Netflix, Spotify e YouTube sabem o que você quer antes de você pedir</div>
</div>
</v-click>

<v-click>
<div v-motion :initial="{opacity:0, x:30}" :enter="{opacity:1, x:0, transition:{duration:400}}" class="era-card era-card-cyan">
<div class="era-card-header">
<span class="i-ph-trophy-fill inline-block text-xl text-cyan-400"></span>
<span class="era-card-title text-cyan-400">AlphaGo vence humanos</span>
</div>
<div class="era-card-desc">IA vence o campeão mundial de Go — jogo 10x mais complexo que o xadrez</div>
</div>
</v-click>

</div>

<!--
Slide 10 — 2016-2021: A IA Invade o Cotidiano
6 cards com animações alternando direções via v-motion
-->
