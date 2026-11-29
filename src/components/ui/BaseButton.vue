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
    'bg-gradient-to-b from-brand-green-light to-brand-green text-navy-950 shadow-[0_10px_30px_-10px_rgba(134,209,58,0.65)] hover:shadow-[0_14px_36px_-10px_rgba(134,209,58,0.85)]',
  secondary:
    'border border-white/15 bg-white/[0.04] text-white backdrop-blur hover:border-brand-green/60 hover:text-brand-green-light',
  ghost: 'text-slate-200 hover:text-white hover:bg-white/5',
}
const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-5 py-3 text-sm sm:text-base',
  lg: 'px-6 py-3.5 text-base',
}

const classes = computed(() => [
  'btn-shine inline-flex items-center justify-center gap-2 rounded-xl font-semibold',
  'transition-[transform,box-shadow,color,border-color] duration-300 ease-out',
  'hover:scale-[1.03] active:scale-[0.98]',
  'disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100',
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
