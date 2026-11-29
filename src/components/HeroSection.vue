<script setup>
import { hero } from '../content/site.js'
import { whatsappLink } from '../config/env.js'
import BaseButton from './ui/BaseButton.vue'
import Icon from './ui/Icon.vue'
import logo from '../assets/logo-integradata.jpg'
</script>

<template>
  <section
    id="inicio"
    aria-labelledby="hero-title"
    class="relative overflow-hidden pb-20 pt-32 sm:pb-28 sm:pt-40"
  >
    <!-- brilhos de fundo inspirados no infinito azul/verde -->
    <div aria-hidden="true" class="pointer-events-none absolute inset-0">
      <div class="absolute -left-32 top-10 h-96 w-96 rounded-full bg-brand-blue/30 blur-3xl"></div>
      <div class="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-brand-green/15 blur-3xl"></div>
    </div>

    <div class="container-page relative grid items-center gap-14 lg:grid-cols-[1.25fr_1fr]">
      <div>
        <p
          class="inline-flex items-center gap-2 rounded-full border border-brand-green/30 bg-brand-green/10 px-3 py-1 text-xs font-semibold text-brand-green-light sm:text-sm"
        >
          <span class="h-2 w-2 rounded-full bg-brand-green" aria-hidden="true"></span>
          {{ hero.eyebrow }}
        </p>
        <h1
          id="hero-title"
          class="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl"
        >
          {{ hero.title }}
          <span class="text-gradient block">{{ hero.titleHighlight }}</span>
        </h1>
        <p class="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
          {{ hero.subtitle }}
        </p>

        <div class="mt-9 flex flex-col gap-3 sm:flex-row">
          <BaseButton :href="whatsappLink(hero.whatsappMessage)" external size="lg">
            <Icon name="whatsapp" :size="20" />
            {{ hero.primaryCta }}
          </BaseButton>
          <BaseButton :href="hero.secondaryHref" variant="secondary" size="lg">
            {{ hero.secondaryCta }}
            <Icon name="arrow" :size="18" />
          </BaseButton>
        </div>

        <ul class="mt-10 flex flex-wrap gap-2" aria-label="Tecnologias e focos">
          <li
            v-for="tag in hero.highlights"
            :key="tag"
            class="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-slate-300"
          >
            {{ tag }}
          </li>
        </ul>
      </div>

      <div class="relative mx-auto w-64 sm:w-80 lg:w-full lg:max-w-sm">
        <div
          aria-hidden="true"
          class="absolute inset-0 rounded-full bg-gradient-to-tr from-brand-blue/50 to-brand-green/40 blur-2xl"
        ></div>
        <img
          :src="logo"
          alt="Logo da Integradata: símbolo de infinito em azul e verde sobre fundo azul-marinho"
          width="395"
          height="400"
          fetchpriority="high"
          class="relative aspect-square w-full rounded-full object-cover shadow-2xl"
        />
      </div>
    </div>
  </section>
</template>
