<script setup>
import { services, hero } from '../content/site.js'
import { whatsappLink } from '../config/env.js'
import SectionTitle from './ui/SectionTitle.vue'
import BaseButton from './ui/BaseButton.vue'
import FxCard from './ui/FxCard.vue'
import Icon from './ui/Icon.vue'
import AutomationFlow from './ui/AutomationFlow.vue'

const f = services.featured
</script>

<template>
  <section :id="services.id" aria-labelledby="servicos-title" class="section">
    <div aria-hidden="true" class="pointer-events-none absolute inset-0 overflow-hidden">
      <div class="bg-grid absolute inset-0 opacity-70"></div>
      <div class="glow glow-green -right-40 top-40 h-[34rem] w-[34rem]"></div>
    </div>

    <div class="container-page relative">
      <SectionTitle
        id="servicos-title"
        :eyebrow="services.eyebrow"
        :title="services.title"
        :subtitle="services.subtitle"
      />

      <article v-reveal class="glass relative mt-14 rounded-3xl p-6 sm:p-10">
        <span aria-hidden="true" class="fx-border fx-border--always opacity-70"></span>
        <div aria-hidden="true" class="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
          <div class="glow glow-blue -left-20 -top-32 h-96 w-96"></div>
        </div>

        <div class="relative grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <span
              class="inline-flex items-center gap-1.5 rounded-full bg-brand-green px-3 py-1 text-xs font-bold uppercase tracking-wider text-navy-950 shadow-[0_0_24px_-4px_rgba(134,209,58,0.8)]"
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
          <ul class="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <li
              v-for="b in f.bullets"
              :key="b"
              class="flex items-start gap-3 rounded-xl border border-white/10 bg-navy-950/50 p-4 text-slate-200"
            >
              <span class="mt-0.5 text-brand-green"><Icon name="check" :size="20" /></span>
              {{ b }}
            </li>
          </ul>
        </div>

        <!-- diagrama: como um fluxo automatizado roda no dia a dia -->
        <div class="relative mt-10 border-t border-white/10 pt-8">
          <AutomationFlow />
        </div>
      </article>

      <ul v-reveal.stagger class="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <FxCard v-for="item in services.items" :key="item.title">
          <div class="icon-tile bg-brand-green/10 text-brand-green shadow-[0_0_30px_-8px_rgba(134,209,58,0.7)]">
            <Icon :name="item.icon" />
          </div>
          <h3 class="mt-5 text-lg font-semibold text-white">{{ item.title }}</h3>
          <p class="mt-2 leading-relaxed text-slate-400">{{ item.text }}</p>
        </FxCard>
      </ul>
    </div>
  </section>
</template>
