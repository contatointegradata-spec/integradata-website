<script setup>
import { services, hero } from '../content/site.js'
import { whatsappLink } from '../config/env.js'
import SectionTitle from './ui/SectionTitle.vue'
import BaseButton from './ui/BaseButton.vue'
import Icon from './ui/Icon.vue'

const f = services.featured
</script>

<template>
  <section :id="services.id" aria-labelledby="servicos-title" class="section">
    <div class="container-page">
      <SectionTitle
        id="servicos-title"
        :eyebrow="services.eyebrow"
        :title="services.title"
        :subtitle="services.subtitle"
      />

      <article
        class="relative mt-14 overflow-hidden rounded-3xl border border-brand-green/30 bg-gradient-to-br from-navy-700 via-navy-800 to-navy-900 p-7 sm:p-10"
      >
        <div
          aria-hidden="true"
          class="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brand-green/15 blur-3xl"
        ></div>
        <div class="relative grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <span
              class="inline-flex items-center gap-1.5 rounded-full bg-brand-green px-3 py-1 text-xs font-bold uppercase tracking-wider text-navy-950"
            >
              <Icon :name="f.icon" :size="14" />
              {{ f.badge }}
            </span>
            <h3 class="mt-4 text-2xl font-bold text-white sm:text-3xl">{{ f.title }}</h3>
            <p class="mt-4 leading-relaxed text-slate-300">{{ f.text }}</p>
            <BaseButton :href="whatsappLink(hero.whatsappMessage)" external class="mt-7">
              <Icon name="whatsapp" :size="18" />
              Quero automatizar
            </BaseButton>
          </div>
          <ul class="grid gap-3">
            <li
              v-for="b in f.bullets"
              :key="b"
              class="flex items-start gap-3 rounded-xl border border-white/10 bg-navy-950/40 p-4 text-slate-200"
            >
              <span class="mt-0.5 text-brand-green"><Icon name="check" :size="20" /></span>
              {{ b }}
            </li>
          </ul>
        </div>
      </article>

      <ul class="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <li v-for="item in services.items" :key="item.title" class="card">
          <div
            class="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-green/10 text-brand-green"
          >
            <Icon :name="item.icon" />
          </div>
          <h3 class="mt-5 text-lg font-semibold text-white">{{ item.title }}</h3>
          <p class="mt-2 leading-relaxed text-slate-400">{{ item.text }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>
