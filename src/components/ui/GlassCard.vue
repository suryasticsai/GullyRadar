<template>
  <div
    v-motion
    :initial="{ opacity: 0, y: 20 }"
    :enter="{ opacity: 1, y: 0, transition: { duration: 500 } }"
    class="relative overflow-hidden rounded-3xl border border-white/20
           bg-white/5 backdrop-blur-2xl p-6 shadow-2xl
           transition-transform duration-300 will-change-transform"
  >
    <div class="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-transparent" />
    <div class="relative z-10"><slot /></div>
  </div>
</template>
