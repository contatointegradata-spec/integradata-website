<script setup>
import { portfolio } from '../content/site.js'
import SectionTitle from './ui/SectionTitle.vue'
import FxCard from './ui/FxCard.vue'
import Icon from './ui/Icon.vue'
</script>

<template>
  <section :id="portfolio.id" aria-labelledby="portfolio-title" class="section">
    <div aria-hidden="true" class="pointer-events-none absolute inset-0 overflow-hidden">
      <div class="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      <div class="glow glow-green left-1/2 top-1/2 h-[30rem] w-[44rem] -translate-x-1/2 opacity-70"></div>
    </div>

    <div class="container-page relative">
      <SectionTitle
        id="portfolio-title"
        :eyebrow="portfolio.eyebrow"
        :title="portfolio.title"
        :subtitle="portfolio.subtitle"
      />

      <ul v-reveal.stagger class="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <FxCard v-for="item in portfolio.items" :key="item.title" tilt class="flex flex-col overflow-hidden !p-0">
          <!-- TODO: substituir o placeholder por um print real do projeto (campo `image` em src/content/site.js) -->
          <div class="relative aspect-[16/8] overflow-hidden border-b border-white/10 bg-navy-900">
            <img
              v-if="item.image"
              :src="item.image"
              :alt="`Captura de tela do projeto ${item.title}`"
              loading="lazy"
              decoding="async"
              width="640"
              height="320"
              class="h-full w-full object-cover"
            />
            <div v-else class="flex h-full w-full items-center justify-center" aria-hidden="true">
              <div class="bg-grid absolute inset-0 [background-size:28px_28px]"></div>
              <div class="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(43,40,224,0.45),transparent_55%),radial-gradient(circle_at_80%_85%,rgba(134,209,58,0.25),transparent_50%)]"></div>
              <span class="glass relative inline-flex h-20 w-20 items-center justify-center rounded-2xl text-white shadow-[0_0_40px_-8px_rgba(110,107,242,0.8)]">
                <Icon :name="item.icon" :size="40" />
              </span>
            </div>
          </div>
          <div class="flex flex-1 flex-col p-6">
            <p class="text-xs font-semibold uppercase tracking-wider text-brand-green">{{ item.category }}</p>
            <h3 class="mt-2 text-xl font-semibold text-white">{{ item.title }}</h3>
            <p class="mt-3 flex-1 leading-relaxed text-slate-400">{{ item.text }}</p>
            <ul class="mt-5 flex flex-wrap gap-2" aria-label="Tecnologias">
              <li
                v-for="tag in item.tags"
                :key="tag"
                class="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-300"
              >
                {{ tag }}
              </li>
            </ul>
          </div>
        </FxCard>
      </ul>
    </div>
  </section>
</template>
