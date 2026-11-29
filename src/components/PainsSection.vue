<script setup>
import { pains } from '../content/site.js'
import SectionTitle from './ui/SectionTitle.vue'
import FxCard from './ui/FxCard.vue'
import Icon from './ui/Icon.vue'
</script>

<template>
  <section :id="pains.id" aria-labelledby="dores-title" class="section">
    <div aria-hidden="true" class="pointer-events-none absolute inset-0 overflow-hidden">
      <div class="glow glow-blue left-1/2 top-1/3 h-[30rem] w-[50rem] -translate-x-1/2 opacity-60"></div>
    </div>

    <div class="container-page relative">
      <SectionTitle id="dores-title" :eyebrow="pains.eyebrow" :title="pains.title" :subtitle="pains.subtitle" />

      <ul v-reveal.stagger class="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <FxCard v-for="item in pains.items" :key="item.title">
          <div class="icon-tile bg-brand-blue/15 text-brand-blue-light shadow-[0_0_30px_-6px_rgba(43,40,224,0.8)]">
            <Icon :name="item.icon" />
          </div>
          <h3 class="mt-5 text-lg font-semibold text-white">{{ item.title }}</h3>
          <p class="mt-2 leading-relaxed text-slate-400">{{ item.text }}</p>
        </FxCard>
      </ul>
    </div>
  </section>
</template>
