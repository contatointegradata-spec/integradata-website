<script setup>
defineProps({
  id: { type: String, required: true },
  eyebrow: { type: String, default: '' },
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
  center: { type: Boolean, default: true },
})
</script>

<template>
  <div :class="['max-w-2xl', center ? 'mx-auto text-center' : '']">
    <p v-if="eyebrow" class="text-sm font-semibold uppercase tracking-widest text-brand-green">
      {{ eyebrow }}
    </p>
    <h2 :id="id" class="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
      {{ title }}
    </h2>
    <p v-if="subtitle" class="mt-4 text-lg leading-relaxed text-slate-300">
      {{ subtitle }}
    </p>
  </div>
</template>
