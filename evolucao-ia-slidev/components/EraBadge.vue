<script setup>
defineProps({
  color: { type: String, default: 'cyan' },
})

const colorMap = {
  cyan:    { bg: 'bg-cyan-500/15',    text: 'text-cyan-400',    border: 'border-cyan-500/30' },
  blue:    { bg: 'bg-blue-500/15',    text: 'text-blue-300',    border: 'border-blue-500/30' },
  purple:  { bg: 'bg-purple-500/15',  text: 'text-purple-400',  border: 'border-purple-500/30' },
  fuchsia: { bg: 'bg-fuchsia-500/15', text: 'text-fuchsia-400', border: 'border-fuchsia-500/30' },
  pink:    { bg: 'bg-pink-500/15',    text: 'text-pink-400',    border: 'border-pink-500/30' },
}
</script>

<template>
  <span
    v-motion
    :initial="{ opacity: 0, x: -50 }"
    :enter="{ opacity: 1, x: 0, scale: 1 }"
    :variants="{ custom: { scale: 2 } }"
    :hovered="{ scale: 1.2 }"
    :delay="200"
    :duration="1200"
    class="era-badge"
    :class="[colorMap[color]?.bg, colorMap[color]?.text, colorMap[color]?.border]"
  >
    <slot />
  </span>
</template>
