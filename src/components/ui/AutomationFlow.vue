<script setup>
// Diagrama de um fluxo de automação em SVG puro.
// Pulsos com <animateMotion> (SMIL, fora da main thread), pausados fora da tela
// e removidos quando o usuário prefere movimento reduzido.
import { ref, onMounted, onBeforeUnmount } from 'vue'
import Icon from './Icon.vue'
import { prefersReducedMotion, whileVisible } from '../../composables/motion.js'

const steps = [
  { icon: 'whatsapp', lines: ['Cliente envia', 'WhatsApp'] },
  { icon: 'bolt', lines: ['Automação'], core: true },
  { icon: 'calendar', lines: ['Agenda', 'confirmada'] },
  { icon: 'report', lines: ['Relatório'] },
]

const NODE = 64
const half = NODE / 2

const layouts = [
  {
    key: 'h',
    cls: 'hidden md:block',
    viewBox: '0 0 960 180',
    pos: (i) => ({ x: 120 + i * 240, y: 56 }),
    edge: (a, b) => `M${a.x + half + 8} ${a.y}H${b.x - half - 8}`,
    label: (p, li) => ({ x: p.x, y: p.y + half + 34 + li * 21, anchor: 'middle' }),
  },
  {
    key: 'v',
    cls: 'md:hidden',
    viewBox: '0 0 340 450',
    pos: (i) => ({ x: 52, y: 44 + i * 120 }),
    edge: (a, b) => `M${a.x} ${a.y + half + 8}V${b.y - half - 8}`,
    label: (p, li, n) => ({ x: p.x + half + 22, y: p.y + 6 + (li - (n - 1) / 2) * 22, anchor: 'start' }),
  },
]

const reduced = ref(false)
const root = ref(null)
let stop = () => {}

onMounted(() => {
  reduced.value = prefersReducedMotion()
  if (reduced.value) return
  stop = whileVisible(root.value, {
    onEnter: () => root.value?.querySelectorAll('svg[data-flow]').forEach((s) => s.unpauseAnimations?.()),
    onLeave: () => root.value?.querySelectorAll('svg[data-flow]').forEach((s) => s.pauseAnimations?.()),
  })
})
onBeforeUnmount(() => stop())

const DUR = 1.1 // s por trecho
</script>

<template>
  <figure
    ref="root"
    role="img"
    aria-label="Exemplo de fluxo automatizado: o cliente envia uma mensagem no WhatsApp, a automação processa, a agenda é confirmada e um relatório é gerado."
    class="relative"
  >
    <svg
      v-for="L in layouts"
      :key="L.key"
      data-flow
      :class="[L.cls, 'mx-auto h-auto w-full', L.key === 'v' ? 'max-w-xs' : '']"
      :viewBox="L.viewBox"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <!-- userSpaceOnUse: linhas retas têm bbox com altura/largura 0 -->
        <linearGradient
          :id="`flow-line-${L.key}`"
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          :x2="L.key === 'h' ? 960 : 0"
          :y2="L.key === 'h' ? 0 : 450"
        >
          <stop offset="0" stop-color="#6E6BF2" />
          <stop offset="1" stop-color="#86D13A" />
        </linearGradient>
        <radialGradient :id="`flow-pulse-${L.key}`">
          <stop offset="0" stop-color="#A6E86A" stop-opacity="0.9" />
          <stop offset="1" stop-color="#A6E86A" stop-opacity="0" />
        </radialGradient>
      </defs>

      <!-- conexões -->
      <g>
        <template v-for="i in steps.length - 1" :key="`e${i}`">
          <path
            :id="`flow-${L.key}-e${i}`"
            :d="L.edge(L.pos(i - 1), L.pos(i))"
            :stroke="`url(#flow-line-${L.key})`"
            stroke-opacity="0.6"
            stroke-width="2"
            stroke-dasharray="4 6"
            stroke-linecap="round"
          />
        </template>
      </g>

      <!-- nós -->
      <g v-for="(s, i) in steps" :key="s.icon">
        <g :transform="`translate(${L.pos(i).x - half} ${L.pos(i).y - half})`">
          <!-- anel que acende quando o pulso chega -->
          <rect
            x="-6" y="-6" :width="NODE + 12" :height="NODE + 12" rx="24"
            :stroke="s.core ? '#86D13A' : '#6E6BF2'" stroke-width="2" opacity="0"
          >
            <animate
              v-if="!reduced"
              attributeName="opacity"
              values="0;0.9;0"
              dur="0.9s"
              :begin="i === 0 ? `flow-${L.key}-p1.begin` : `flow-${L.key}-p${i}.end`"
            />
          </rect>
          <rect
            :width="NODE" :height="NODE" rx="18"
            :fill="s.core ? '#13203a' : '#0C0749'"
            :stroke="s.core ? '#86D13A' : 'rgba(255,255,255,0.16)'"
            :stroke-opacity="s.core ? 0.7 : 1"
          />
          <g :transform="`translate(${half - 14} ${half - 14})`" :color="s.core ? '#A6E86A' : '#C7C6FF'">
            <Icon :name="s.icon" :size="28" />
          </g>
        </g>
        <text
          v-for="(line, li) in s.lines"
          :key="line"
          :x="L.label(L.pos(i), li, s.lines.length).x"
          :y="L.label(L.pos(i), li, s.lines.length).y"
          :text-anchor="L.label(L.pos(i), li, s.lines.length).anchor"
          fill="#E2E8F0"
          font-size="17"
          font-weight="600"
          font-family="inherit"
        >{{ line }}</text>
      </g>

      <!-- pulsos viajando pelas conexões, em sequência e em loop -->
      <g v-if="!reduced">
        <g v-for="i in steps.length - 1" :key="`p${i}`" opacity="0">
          <set :attributeName="'opacity'" to="1" :begin="`flow-${L.key}-p${i}.begin`" />
          <set :attributeName="'opacity'" to="0" :begin="`flow-${L.key}-p${i}.end`" />
          <circle r="12" :fill="`url(#flow-pulse-${L.key})`" />
          <circle r="4" fill="#E9FFD6" />
          <animateMotion
            :id="`flow-${L.key}-p${i}`"
            :dur="`${DUR}s`"
            :begin="i === 1 ? `0.6s; flow-${L.key}-p${steps.length - 1}.end + 1.2s` : `flow-${L.key}-p${i - 1}.end`"
            calcMode="spline"
            keyTimes="0;1"
            keySplines="0.4 0 0.2 1"
            fill="remove"
          >
            <mpath :href="`#flow-${L.key}-e${i}`" />
          </animateMotion>
        </g>
      </g>
    </svg>
  </figure>
</template>
