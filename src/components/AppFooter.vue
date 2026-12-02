<script setup>
import { company, footer, nav, social } from '../content/site.js'
import { whatsappLink } from '../config/env.js'
import Icon from './ui/Icon.vue'
import logoSm from '../assets/logo-integradata-sm.jpg'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="relative border-t border-white/10 bg-[#040219]">
    <div class="container-page grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
      <div>
        <div class="flex items-center gap-3">
          <img :src="logoSm" alt="" width="44" height="44" loading="lazy" class="h-11 w-11 rounded-full ring-1 ring-brand-green/60" />
          <span class="text-lg font-bold tracking-[0.18em] text-white">INTEGRA<span class="text-brand-green">DATA</span></span>
        </div>
        <p class="mt-4 max-w-sm leading-relaxed text-slate-400">{{ footer.description }}</p>
        <!-- TODO: preencher links reais das redes sociais em src/content/site.js -->
        <ul class="mt-6 flex gap-3" aria-label="Redes sociais">
          <li v-for="s in social" :key="s.label">
            <a
              :href="s.href"
              :aria-label="s.label"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-slate-300 transition-colors hover:border-brand-green hover:text-brand-green"
            >
              <Icon :name="s.icon" :size="18" />
            </a>
          </li>
        </ul>
      </div>

      <nav aria-label="Links do rodapé">
        <h2 class="text-sm font-semibold uppercase tracking-wider text-white">Navegação</h2>
        <ul class="mt-4 space-y-2">
          <li v-for="item in nav" :key="item.href">
            <a :href="item.href" class="text-slate-400 hover:text-brand-green">{{ item.label }}</a>
          </li>
        </ul>
      </nav>

      <div>
        <h2 class="text-sm font-semibold uppercase tracking-wider text-white">Contato</h2>
        <address class="mt-4 space-y-3 not-italic text-slate-400">
          <a :href="`mailto:${company.email}`" class="flex items-center gap-2 break-all hover:text-brand-green">
            <Icon name="mail" :size="18" /> {{ company.email }}
          </a>
          <a :href="whatsappLink()" target="_blank" rel="noopener noreferrer" class="flex items-center gap-2 hover:text-brand-green">
            <Icon name="whatsapp" :size="18" /> {{ company.whatsappDisplay }}
          </a>
          <p class="flex items-center gap-2"><Icon name="pin" :size="18" /> {{ company.city }}</p>
        </address>
      </div>
    </div>
    <div class="border-t border-white/5">
      <p class="container-page py-6 text-center text-sm text-slate-400">
        © {{ year }} {{ company.name }}. Todos os direitos reservados.
        <span class="mx-2" aria-hidden="true">·</span>
        <a href="/privacidade/" class="hover:text-brand-green">Privacidade</a>
        <span class="mx-2" aria-hidden="true">·</span>
        <a href="/termos/" class="hover:text-brand-green">Termos</a>
      </p>
    </div>
  </footer>
</template>
