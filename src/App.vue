<script setup>
import AppHeader from './components/AppHeader.vue'
import HeroSection from './components/HeroSection.vue'
import ShowcaseSection from './components/ShowcaseSection.vue'
import PainsSection from './components/PainsSection.vue'
import ServicesSection from './components/ServicesSection.vue'
import HowItWorksSection from './components/HowItWorksSection.vue'
import PortfolioSection from './components/PortfolioSection.vue'
import ContactSection from './components/ContactSection.vue'
import AppFooter from './components/AppFooter.vue'
</script>

<template>
  <a
    href="#conteudo"
    class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-brand-green focus:px-4 focus:py-2 focus:font-semibold focus:text-navy-950"
  >
    Pular para o conteúdo
  </a>
  <AppHeader />
  <main id="conteudo">
    <HeroSection />
    <ShowcaseSection />
    <PainsSection />
    <ServicesSection />
    <HowItWorksSection />
    <PortfolioSection />
    <ContactSection />
  </main>
  <AppFooter />
</template>
