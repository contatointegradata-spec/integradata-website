<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { nav, header, company } from '../content/site.js'
import { CRM_URL } from '../config/env.js'
import Icon from './ui/Icon.vue'
import logoSm from '../assets/logo-integradata-sm.jpg'

const open = ref(false)
const scrolled = ref(false)
const active = ref('')
const onScroll = () => (scrolled.value = window.scrollY > 12)
const onKey = (e) => e.key === 'Escape' && (open.value = false)

// Link ativo: a seção que cruza a faixa central da tela.
let io
function watchSections() {
  const ids = nav.map((n) => n.href.slice(1))
  const sections = ids.map((id) => document.getElementById(id)).filter(Boolean)
  io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) active.value = `#${e.target.id}`
        else if (active.value === `#${e.target.id}`) active.value = ''
      }
    },
    { rootMargin: '-45% 0px -50% 0px' },
  )
  sections.forEach((s) => io.observe(s))
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKey)
  watchSections()
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKey)
  io?.disconnect()
})
</script>

<template>
  <header class="fixed inset-x-0 top-0 z-50">
    <!-- camada de vidro: só a opacidade anima -->
    <div
      aria-hidden="true"
      :class="[
        'absolute inset-0 border-b border-white/10 bg-navy-950/70 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.8)] backdrop-blur-xl transition-opacity duration-300',
        scrolled || open ? 'opacity-100' : 'opacity-0',
      ]"
    ></div>

    <div class="container-page relative flex h-16 items-center justify-between gap-4 sm:h-[4.5rem]">
      <a href="#inicio" class="flex items-center gap-3" :aria-label="`${company.name} — início`">
        <img
          :src="logoSm"
          alt=""
          width="44"
          height="44"
          class="h-10 w-10 rounded-full ring-1 ring-brand-green/60 shadow-[0_0_18px_-2px_rgba(134,209,58,0.55)]"
        />
        <span class="hidden text-lg font-bold tracking-[0.18em] text-white min-[420px]:inline">
          INTEGRA<span class="text-brand-green">DATA</span>
        </span>
      </a>

      <nav aria-label="Navegação principal" class="hidden md:block">
        <ul class="glass flex items-center gap-1 rounded-full p-1">
          <li v-for="item in nav" :key="item.href">
            <a
              :href="item.href"
              :aria-current="active === item.href ? 'true' : undefined"
              :class="[
                'relative block rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-300',
                active === item.href ? 'bg-white/10 text-white shadow-[inset_0_0_0_1px_rgba(134,209,58,0.35)]' : 'text-slate-300 hover:text-white',
              ]"
            >
              {{ item.label }}
              <span
                aria-hidden="true"
                :class="[
                  'absolute inset-x-4 -bottom-px h-px origin-center bg-gradient-to-r from-transparent via-brand-green to-transparent transition-[transform,opacity] duration-300',
                  active === item.href ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0',
                ]"
              ></span>
            </a>
          </li>
        </ul>
      </nav>

      <div class="flex items-center gap-2">
        <a
          v-if="CRM_URL"
          :href="CRM_URL"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-shine inline-flex items-center gap-2 rounded-xl border border-brand-green/60 bg-brand-green/10 px-3 py-2 text-sm font-semibold text-brand-green-light transition-[transform,color,background-color] duration-300 hover:scale-[1.03] hover:bg-brand-green hover:text-navy-950 sm:px-4"
        >
          <Icon name="lock" :size="16" />
          {{ header.clientAreaLabel }}
        </a>
        <button
          v-else
          type="button"
          disabled
          :title="header.clientAreaDisabledHint"
          class="inline-flex cursor-not-allowed items-center gap-2 rounded-xl border border-white/15 px-3 py-2 text-sm font-semibold text-slate-400 sm:px-4"
        >
          <Icon name="lock" :size="16" />
          {{ header.clientAreaLabel }}
        </button>

        <button
          type="button"
          class="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-200 hover:bg-white/5 md:hidden"
          :aria-expanded="open"
          aria-controls="menu-mobile"
          :aria-label="open ? 'Fechar menu' : 'Abrir menu'"
          @click="open = !open"
        >
          <Icon :name="open ? 'close' : 'menu'" />
        </button>
      </div>
    </div>

    <nav
      v-show="open"
      id="menu-mobile"
      aria-label="Navegação principal (mobile)"
      class="relative border-t border-white/10 md:hidden"
    >
      <ul class="container-page flex flex-col py-3">
        <li v-for="item in nav" :key="item.href">
          <a
            :href="item.href"
            :aria-current="active === item.href ? 'true' : undefined"
            :class="[
              'block rounded-lg px-3 py-3 text-base font-medium hover:bg-white/5',
              active === item.href ? 'text-brand-green-light' : 'text-slate-200',
            ]"
            @click="open = false"
          >
            {{ item.label }}
          </a>
        </li>
      </ul>
    </nav>
  </header>
</template>
