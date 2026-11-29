<script setup>
import { howItWorks } from '../content/site.js'
import SectionTitle from './ui/SectionTitle.vue'
</script>

<template>
  <section
    :id="howItWorks.id"
    aria-labelledby="como-funciona-title"
    class="section border-y border-white/5 bg-navy-950/40"
  >
    <div class="container-page">
      <SectionTitle id="como-funciona-title" :eyebrow="howItWorks.eyebrow" :title="howItWorks.title" />

      <ol class="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <li v-for="(step, i) in howItWorks.steps" :key="step.title" class="card relative">
          <span
            class="inline-flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-brand-blue to-brand-green text-lg font-bold text-white"
            aria-hidden="true"
          >
            {{ i + 1 }}
          </span>
          <h3 class="mt-5 text-lg font-semibold text-white">
            <span class="sr-only">Passo {{ i + 1 }}: </span>{{ step.title }}
          </h3>
          <p class="mt-2 leading-relaxed text-slate-400">{{ step.text }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>
