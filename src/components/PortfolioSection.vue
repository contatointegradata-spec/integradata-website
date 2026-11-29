<script setup>
import { portfolio } from '../content/site.js'
import SectionTitle from './ui/SectionTitle.vue'
import Icon from './ui/Icon.vue'
</script>

<template>
  <section :id="portfolio.id" aria-labelledby="portfolio-title" class="section">
    <div class="container-page">
      <SectionTitle
        id="portfolio-title"
        :eyebrow="portfolio.eyebrow"
        :title="portfolio.title"
        :subtitle="portfolio.subtitle"
      />

      <ul class="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <li
          v-for="item in portfolio.items"
          :key="item.title"
          class="card flex flex-col overflow-hidden p-0"
        >
          <!-- TODO: substituir o placeholder por um print real do projeto (campo `image` em src/content/site.js) -->
          <div class="relative aspect-video overflow-hidden bg-gradient-to-br from-navy-700 to-navy-950">
            <img
              v-if="item.image"
              :src="item.image"
              :alt="`Captura de tela do projeto ${item.title}`"
              loading="lazy"
              decoding="async"
              width="640"
              height="360"
              class="h-full w-full object-cover"
            />
            <div v-else class="flex h-full w-full items-center justify-center" aria-hidden="true">
              <div class="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(43,40,224,0.35),transparent_60%),radial-gradient(circle_at_75%_70%,rgba(134,209,58,0.25),transparent_55%)]"></div>
              <span class="relative text-white/80"><Icon :name="item.icon" :size="56" /></span>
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
                class="rounded-md bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-300"
              >
                {{ tag }}
              </li>
            </ul>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>
