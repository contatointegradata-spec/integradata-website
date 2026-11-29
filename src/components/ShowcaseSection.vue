<script setup>
// Vídeo institucional em loop como pano de fundo.
// - só baixa o vídeo quando a seção se aproxima da tela (preload="none" + IntersectionObserver)
// - pausa fora da tela e com a aba oculta
// - movimento reduzido ou "economia de dados": mostra apenas a imagem estática
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { showcase } from '../content/site.js'
import { prefersReducedMotion, whileVisible } from '../composables/motion.js'
import BaseButton from './ui/BaseButton.vue'
import Icon from './ui/Icon.vue'
import webm from '../assets/video/integradata-loop.webm'
import mp4 from '../assets/video/integradata-loop.mp4'
import poster from '../assets/video/integradata-loop-poster.webp'

const section = ref(null)
const video = ref(null)
const useVideo = ref(false)
let loadObserver
let stopPlayback = () => {}

onMounted(() => {
  const saveData = navigator.connection?.saveData
  if (prefersReducedMotion() || saveData) return
  useVideo.value = true

  loadObserver = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return
      loadObserver.disconnect()
      const v = video.value
      if (!v) return
      v.querySelectorAll('source[data-src]').forEach((s) => (s.src = s.dataset.src))
      v.load()
      stopPlayback = whileVisible(section.value, {
        onEnter: () => v.play().catch(() => {}),
        onLeave: () => v.pause(),
      })
    },
    { rootMargin: '300px 0px' },
  )
  loadObserver.observe(section.value)
})

onBeforeUnmount(() => {
  loadObserver?.disconnect()
  stopPlayback()
})
</script>

<template>
  <section :id="showcase.id" ref="section" aria-labelledby="em-acao-title" class="relative overflow-hidden">
    <!-- mídia: fundo em telas grandes, bloco 16:9 no mobile -->
    <div class="relative aspect-video w-full lg:absolute lg:inset-0 lg:aspect-auto">
      <video
        v-if="useVideo"
        ref="video"
        class="absolute inset-0 h-full w-full object-cover lg:left-[36%] lg:w-[64%] lg:object-[70%_50%]"
        :poster="poster"
        muted
        loop
        playsinline
        preload="none"
        aria-hidden="true"
        tabindex="-1"
        disablepictureinpicture
      >
        <source :data-src="webm" type="video/webm" />
        <source :data-src="mp4" type="video/mp4" />
      </video>
      <img
        v-else
        :src="poster"
        alt=""
        loading="lazy"
        decoding="async"
        width="1280"
        height="720"
        class="absolute inset-0 h-full w-full object-cover lg:left-[36%] lg:w-[64%] lg:object-[70%_50%]"
      />
      <!-- fusão com o fundo da página -->
      <div aria-hidden="true" class="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-navy-950 to-transparent"></div>
      <div aria-hidden="true" class="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-navy-950 to-transparent"></div>
      <div aria-hidden="true" class="absolute inset-0 hidden bg-[linear-gradient(90deg,#05031F_34%,rgba(5,3,31,0.7)_44%,rgba(5,3,31,0.1)_62%,transparent)] lg:block"></div>
    </div>

    <div class="container-page relative pb-16 pt-2 lg:flex lg:min-h-[38rem] lg:items-center lg:py-24">
      <div v-reveal class="max-w-md">
        <p class="eyebrow">{{ showcase.eyebrow }}</p>
        <h2 id="em-acao-title" class="mt-4 text-3xl font-bold tracking-tight text-white sm:text-[2.6rem] sm:leading-[1.15]">
          {{ showcase.title }}
        </h2>
        <p class="mt-4 text-lg leading-relaxed text-slate-300">{{ showcase.text }}</p>
        <BaseButton :href="showcase.ctaHref" variant="secondary" class="mt-7">
          {{ showcase.cta }}
          <Icon name="arrow" :size="18" />
        </BaseButton>
      </div>
    </div>
  </section>
</template>
