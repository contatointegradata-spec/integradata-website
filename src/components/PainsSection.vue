<script setup>
import { pains } from '../content/site.js'
import SectionTitle from './ui/SectionTitle.vue'
import Icon from './ui/Icon.vue'
</script>

<template>
  <section :id="pains.id" aria-labelledby="dores-title" class="section border-t border-white/5 bg-navy-950/40">
    <div class="container-page">
      <SectionTitle id="dores-title" :eyebrow="pains.eyebrow" :title="pains.title" :subtitle="pains.subtitle" />

      <ul class="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <li v-for="item in pains.items" :key="item.title" class="card">
          <div
            class="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-blue/20 text-brand-blue-light"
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
