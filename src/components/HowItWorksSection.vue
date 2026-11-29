<script setup>
// Linha do tempo que se desenha conforme o scroll; cada passo acende quando a
// linha o alcança. Horizontal em telas grandes, vertical no mobile.
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { howItWorks } from '../content/site.js'
import { prefersReducedMotion } from '../composables/motion.js'
import SectionTitle from './ui/SectionTitle.vue'

const n = howItWorks.steps.length
const list = ref(null)
const track = ref(null)
const fill = ref(null)
const dots = ref([])
const lit = ref(Array(n).fill(false))

let geo = null // { horizontal, start, len, stops[] }
let raf = 0

function measure() {
  const ol = list.value
  if (!ol || !dots.value.length) return
  const o = ol.getBoundingClientRect()
  const pts = dots.value.map((d) => {
    const r = d.getBoundingClientRect()
    return { x: r.left - o.left + r.width / 2, y: r.top - o.top + r.height / 2 }
  })
  const first = pts[0]
  const last = pts[pts.length - 1]
  const horizontal = Math.abs(first.y - last.y) < 2
  const len = horizontal ? last.x - first.x : last.y - first.y
  geo = {
    horizontal,
    start: first,
    len,
    stops: pts.map((p) => (horizontal ? p.x - first.x : p.y - first.y) / (len || 1)),
  }
  Object.assign(track.value.style, {
    left: `${first.x}px`,
    top: `${first.y}px`,
    width: horizontal ? `${len}px` : '2px',
    height: horizontal ? '2px' : `${len}px`,
    transform: horizontal ? 'translateY(-1px)' : 'translateX(-1px)',
  })
  fill.value.style.transformOrigin = horizontal ? 'left center' : 'center top'
  update()
}

function setProgress(p) {
  fill.value.style.transform = geo.horizontal ? `scaleX(${p})` : `scaleY(${p})`
  geo.stops.forEach((s, i) => {
    const on = p >= s - 0.001
    if (lit.value[i] !== on) lit.value[i] = on
  })
}

function update() {
  raf = 0
  if (!geo) return
  if (prefersReducedMotion()) return setProgress(1)
  const vh = window.innerHeight
  const top = list.value.getBoundingClientRect().top + geo.start.y
  const p = geo.horizontal
    ? (vh * 0.82 - top) / (vh * 0.4)
    : (vh * 0.6 - top) / (geo.len || 1)
  setProgress(Math.min(1, Math.max(0, p)))
}

const onScroll = () => {
  if (!raf) raf = requestAnimationFrame(update)
}
let ro
onMounted(() => {
  // O ResizeObserver dispara a primeira medição já após o layout (sem reflow forçado).
  ro = new ResizeObserver(measure)
  ro.observe(list.value)
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => {
  ro?.disconnect()
  window.removeEventListener('scroll', onScroll)
  cancelAnimationFrame(raf)
})
</script>

<template>
  <section :id="howItWorks.id" aria-labelledby="como-funciona-title" class="section">
    <div aria-hidden="true" class="pointer-events-none absolute inset-0 overflow-hidden">
      <div class="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      <div class="glow glow-blue -left-40 top-1/4 h-[32rem] w-[32rem] opacity-70"></div>
    </div>

    <div class="container-page relative">
      <SectionTitle id="como-funciona-title" :eyebrow="howItWorks.eyebrow" :title="howItWorks.title" />

      <ol ref="list" class="relative mt-14 grid gap-6 lg:grid-cols-4">
        <!-- trilho + preenchimento (só transform) -->
        <div ref="track" aria-hidden="true" class="pointer-events-none absolute rounded-full bg-white/10">
          <div
            ref="fill"
            class="h-full w-full rounded-full bg-gradient-to-b from-brand-blue-light to-brand-green shadow-[0_0_12px_rgba(134,209,58,0.6)] will-change-transform lg:bg-gradient-to-r"
            style="transform: scale(0)"
          ></div>
        </div>

        <li
          v-for="(step, i) in howItWorks.steps"
          :key="step.title"
          class="relative flex gap-5 lg:flex-col lg:gap-6"
        >
          <span
            :ref="(el) => el && (dots[i] = el)"
            aria-hidden="true"
            :class="[
              'relative z-10 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border text-lg font-bold transition-[transform,background-color,border-color,color,box-shadow] duration-500',
              lit[i]
                ? 'scale-110 border-brand-green/70 bg-gradient-to-br from-brand-blue to-brand-green text-white shadow-[0_0_28px_-2px_rgba(134,209,58,0.75)]'
                : 'border-white/15 bg-navy-900 text-slate-400',
            ]"
          >
            {{ i + 1 }}
          </span>
          <div
            :class="[
              'card flex-1 transition-[border-color,opacity] duration-500',
              lit[i] ? 'border-brand-green/30 opacity-100' : 'opacity-70',
            ]"
          >
            <h3 class="text-lg font-semibold text-white">
              <span class="sr-only">Passo {{ i + 1 }}: </span>{{ step.title }}
            </h3>
            <p class="mt-2 leading-relaxed text-slate-300">{{ step.text }}</p>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>
