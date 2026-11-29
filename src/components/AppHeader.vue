<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { nav, header, company } from '../content/site.js'
import { CRM_URL } from '../config/env.js'
import Icon from './ui/Icon.vue'
import logoSm from '../assets/logo-integradata-sm.jpg'

const open = ref(false)
const scrolled = ref(false)
const onScroll = () => (scrolled.value = window.scrollY > 8)
const onKey = (e) => e.key === 'Escape' && (open.value = false)

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKey)
})
</script>

<template>
  <header
    :class="[
      'fixed inset-x-0 top-0 z-50 transition-colors duration-200',
      scrolled || open ? 'border-b border-white/10 bg-navy-900/90 backdrop-blur-md' : 'bg-transparent',
    ]"
  >
    <div class="container-page flex h-16 items-center justify-between gap-4 sm:h-20">
      <a href="#inicio" class="flex items-center gap-3" :aria-label="`${company.name} — início`">
        <img
          :src="logoSm"
          alt=""
          width="44"
          height="44"
          class="h-10 w-10 rounded-full ring-1 ring-brand-green/60 sm:h-11 sm:w-11"
        />
        <span class="hidden text-lg font-bold tracking-[0.18em] text-white min-[420px]:inline">
          INTEGRA<span class="text-brand-green">DATA</span>
        </span>
      </a>

      <nav aria-label="Navegação principal" class="hidden md:block">
        <ul class="flex items-center gap-1">
          <li v-for="item in nav" :key="item.href">
            <a
              :href="item.href"
              class="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:text-white"
            >
              {{ item.label }}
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
          class="inline-flex items-center gap-2 rounded-xl border border-brand-green/60 px-3 py-2 text-sm font-semibold text-brand-green transition-colors hover:bg-brand-green hover:text-navy-950 sm:px-4"
        >
          <Icon name="lock" :size="16" />
          {{ header.clientAreaLabel }}
        </a>
        <button
          v-else
          type="button"
          disabled
          :title="header.clientAreaDisabledHint"
          class="inline-flex cursor-not-allowed items-center gap-2 rounded-xl border border-white/15 px-3 py-2 text-sm font-semibold text-slate-500 sm:px-4"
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
      class="border-t border-white/10 md:hidden"
    >
      <ul class="container-page flex flex-col py-3">
        <li v-for="item in nav" :key="item.href">
          <a
            :href="item.href"
            class="block rounded-lg px-3 py-3 text-base font-medium text-slate-200 hover:bg-white/5"
            @click="open = false"
          >
            {{ item.label }}
          </a>
        </li>
      </ul>
    </nav>
  </header>
</template>
