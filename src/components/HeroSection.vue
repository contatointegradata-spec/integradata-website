<script setup>
import { hero } from '../content/site.js'
import { whatsappLink } from '../config/env.js'
import BaseButton from './ui/BaseButton.vue'
import Icon from './ui/Icon.vue'
import NetworkBackground from './ui/NetworkBackground.vue'
import logo from '../assets/logo-integradata.jpg'

// Quebra o título em palavras para a entrada escalonada (a frase completa
// continua disponível para leitores de tela via aria-label no h1).
const titleWords = hero.title.split(' ')
const fullTitle = `${hero.title} ${hero.titleHighlight}`
</script>

<template>
  <section id="inicio" aria-labelledby="hero-title" class="relative overflow-hidden pb-14 pt-20 sm:pb-20 sm:pt-32 lg:pt-36">
    <!-- fundo: grade + brilhos + rede de nós animada -->
    <div aria-hidden="true" class="pointer-events-none absolute inset-0">
      <div class="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_70%_20%,rgba(30,23,133,0.55),transparent_70%)]"></div>
      <div class="bg-grid absolute inset-0"></div>
      <div class="glow glow-blue -left-40 top-0 h-[36rem] w-[36rem]"></div>
      <div class="glow glow-green -right-32 bottom-[-8rem] h-[32rem] w-[32rem]"></div>
      <NetworkBackground />
      <div class="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-navy-950"></div>
    </div>

    <div class="container-page relative grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
      <div class="order-2 lg:order-1">
        <p class="eyebrow fade-up !normal-case !tracking-normal text-[0.7rem] sm:text-sm" style="--delay: 0ms">
          {{ hero.eyebrow }}
        </p>
        <h1
          id="hero-title"
          :aria-label="fullTitle"
          class="mt-5 text-[2.35rem] font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.6rem]"
        >
          <span aria-hidden="true">
            <template v-for="(w, i) in titleWords" :key="`t${i}`"><span class="word-in" :style="{ '--i': i }">{{ w }}</span>{{ ' ' }}</template>
            <span class="word-in text-gradient !block w-fit" :style="{ '--i': titleWords.length + 1 }">{{ hero.titleHighlight }}</span>
          </span>
        </h1>
        <p class="fade-up mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg" style="--delay: 350ms">
          {{ hero.subtitle }}
        </p>

        <div class="fade-up mt-8 flex flex-col gap-3 sm:flex-row" style="--delay: 480ms">
          <BaseButton :href="whatsappLink(hero.whatsappMessage)" external size="lg">
            <Icon name="whatsapp" :size="20" />
            {{ hero.primaryCta }}
          </BaseButton>
          <BaseButton :href="hero.secondaryHref" variant="secondary" size="lg">
            {{ hero.secondaryCta }}
            <Icon name="arrow" :size="18" />
          </BaseButton>
        </div>

        <ul class="fade-up mt-8 flex flex-wrap gap-2" aria-label="Tecnologias e focos" style="--delay: 600ms">
          <li
            v-for="tag in hero.highlights"
            :key="tag"
            class="glass rounded-lg px-3 py-1.5 text-sm font-medium text-slate-200"
          >
            {{ tag }}
          </li>
        </ul>
      </div>

      <!-- logo com anel de luz, flutuação e glow pulsante -->
      <div class="relative order-1 mx-auto w-32 sm:w-56 lg:order-2 lg:w-full lg:max-w-[26rem]">
        <div aria-hidden="true" class="animate-pulse-glow absolute -inset-[18%] rounded-full bg-[radial-gradient(circle,rgba(43,40,224,0.55)_0%,rgba(134,209,58,0.18)_45%,transparent_70%)]"></div>
        <div class="animate-float relative">
          <div aria-hidden="true" class="absolute -inset-3 rounded-full border border-white/10"></div>
          <div aria-hidden="true" class="animate-spin-slow absolute -inset-3 rounded-full [mask:radial-gradient(circle,transparent_calc(70%_-_2px),#000_calc(70%_-_1px))]">
            <div class="h-full w-full rounded-full bg-[conic-gradient(from_0deg,transparent_0_60%,#2B28E0_75%,#86D13A_90%,transparent)]"></div>
          </div>
          <img
            :src="logo"
            alt="Logo da Integradata: símbolo de infinito em azul e verde sobre fundo azul-marinho"
            width="395"
            height="400"
            fetchpriority="high"
            class="relative aspect-square w-full rounded-full object-cover shadow-[0_30px_80px_-20px_rgba(43,40,224,0.7)]"
          />
        </div>
      </div>
    </div>
  </section>
</template>
