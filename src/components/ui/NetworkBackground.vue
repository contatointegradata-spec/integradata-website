<script setup>
// Fundo do hero: nós que se conectam lembrando fluxos de automação.
// Canvas 2D, ~30 fps, pausa fora da tela/aba oculta, desligado com movimento reduzido.
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { prefersReducedMotion, whileVisible } from '../../composables/motion.js'

const canvas = ref(null)
let cleanup = () => {}

onMounted(() => {
  if (prefersReducedMotion()) return
  const start = () => (cleanup = run(canvas.value))
  // Começa só depois do carregamento para não competir com o LCP.
  if (document.readyState === 'complete') idle(start)
  else window.addEventListener('load', () => idle(start), { once: true })
})
onBeforeUnmount(() => cleanup())

function idle(fn) {
  ;(window.requestIdleCallback || ((cb) => setTimeout(cb, 200)))(fn)
}

function run(el) {
  if (!el) return () => {}
  const ctx = el.getContext('2d')
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
  const LINK = 150
  let w = 0
  let h = 0
  let nodes = []
  let raf = 0
  let last = 0

  function resize() {
    const rect = el.getBoundingClientRect()
    w = rect.width
    h = rect.height
    el.width = Math.round(w * dpr)
    el.height = Math.round(h * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    const count = Math.round(Math.min(46, Math.max(18, (w * h) / 26000)))
    nodes = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.22,
      r: Math.random() * 1.4 + 1,
      green: i % 3 === 0,
    }))
  }

  function frame(t) {
    raf = requestAnimationFrame(frame)
    if (t - last < 33) return // ~30 fps
    last = t
    ctx.clearRect(0, 0, w, h)

    for (const n of nodes) {
      n.x += n.vx
      n.y += n.vy
      if (n.x < 0 || n.x > w) n.vx *= -1
      if (n.y < 0 || n.y > h) n.vy *= -1
    }

    ctx.lineWidth = 1
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i]
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j]
        const dx = a.x - b.x
        const dy = a.y - b.y
        const d2 = dx * dx + dy * dy
        if (d2 > LINK * LINK) continue
        const alpha = (1 - Math.sqrt(d2) / LINK) * 0.35
        ctx.strokeStyle = a.green && b.green ? `rgba(134,209,58,${alpha})` : `rgba(110,107,242,${alpha})`
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)
        ctx.stroke()
      }
    }
    for (const n of nodes) {
      ctx.fillStyle = n.green ? 'rgba(166,232,106,0.85)' : 'rgba(150,148,255,0.75)'
      ctx.beginPath()
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
      ctx.fill()
    }
  }

  resize()
  let resizeTimer
  const onResize = () => {
    clearTimeout(resizeTimer)
    resizeTimer = setTimeout(resize, 150)
  }
  window.addEventListener('resize', onResize, { passive: true })

  const stopVisibility = whileVisible(el, {
    onEnter: () => {
      if (!raf) raf = requestAnimationFrame(frame)
    },
    onLeave: () => {
      cancelAnimationFrame(raf)
      raf = 0
    },
  })
  el.classList.add('opacity-100')

  return () => {
    stopVisibility()
    window.removeEventListener('resize', onResize)
  }
}
</script>

<template>
  <canvas ref="canvas" aria-hidden="true" class="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-1000"></canvas>
</template>
