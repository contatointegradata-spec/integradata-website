<script setup>
import { computed } from 'vue'

const props = defineProps({
  href: { type: String, default: '' },
  variant: { type: String, default: 'primary' }, // primary | secondary | ghost
  size: { type: String, default: 'md' }, // sm | md | lg
  external: { type: Boolean, default: false },
  type: { type: String, default: 'button' },
  disabled: { type: Boolean, default: false },
})

const variants = {
  primary:
    'bg-brand-green text-navy-950 hover:bg-brand-green-light shadow-lg shadow-brand-green/20',
  secondary: 'border border-white/20 text-white hover:border-brand-green hover:text-brand-green-light',
  ghost: 'text-slate-200 hover:text-white hover:bg-white/5',
}
const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-5 py-3 text-sm sm:text-base',
  lg: 'px-6 py-3.5 text-base',
}

const classes = computed(() => [
  'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-colors duration-200',
  'disabled:cursor-not-allowed disabled:opacity-50',
  variants[props.variant],
  sizes[props.size],
])
</script>

<template>
  <a
    v-if="href && !disabled"
    :href="href"
    :class="classes"
    :target="external ? '_blank' : undefined"
    :rel="external ? 'noopener noreferrer' : undefined"
  >
    <slot />
  </a>
  <button v-else :type="type" :class="classes" :disabled="disabled">
    <slot />
  </button>
</template>
