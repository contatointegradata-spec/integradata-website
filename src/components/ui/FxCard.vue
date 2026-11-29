<script setup>
// Card com elevação, spotlight que segue o mouse e borda em gradiente animada.
// Com `tilt`, inclina levemente em 3D (máx. ~6°). Tudo via transform/opacity.
import { ref } from 'vue'
import { hasFinePointer, prefersReducedMotion } from '../../composables/motion.js'

const props = defineProps({
  as: { type: String, default: 'li' },
  tilt: { type: Boolean, default: false },
  borderAlways: { type: Boolean, default: false },
})

const el = ref(null)
let raf = 0
let enabled = null

function isEnabled() {
  if (enabled === null) enabled = hasFinePointer() && !prefersReducedMotion()
  return enabled
}

function onMove(e) {
  if (!isEnabled()) return
  const target = el.value
  const { clientX, clientY } = e
  cancelAnimationFrame(raf)
  raf = requestAnimationFrame(() => {
    const r = target.getBoundingClientRect()
    const x = clientX - r.left
    const y = clientY - r.top
    target.style.setProperty('--mx', `${x}px`)
    target.style.setProperty('--my', `${y}px`)
    if (props.tilt) {
      const rx = ((y / r.height) - 0.5) * -6
      const ry = ((x / r.width) - 0.5) * 6
      target.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`
    }
  })
}

function onLeave() {
  cancelAnimationFrame(raf)
  if (props.tilt && el.value) el.value.style.transform = ''
}
</script>

<template>
  <component :is="as" ref="el" class="card fx-card" @pointermove="onMove" @pointerleave="onLeave">
    <span aria-hidden="true" :class="['fx-border', borderAlways && 'fx-border--always']"></span>
    <slot />
  </component>
</template>
