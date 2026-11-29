<script setup>
import { ref, nextTick } from 'vue'
import { contact, company, hero } from '../content/site.js'
import { whatsappLink } from '../config/env.js'
import { useLeadForm, formatWhatsapp } from '../composables/useLeadForm.js'
import SectionTitle from './ui/SectionTitle.vue'
import BaseButton from './ui/BaseButton.vue'
import Icon from './ui/Icon.vue'

const { form, errors, status, submit } = useLeadForm()
const formEl = ref(null)
const L = contact.labels
const P = contact.placeholders

function onWhatsappInput(e) {
  form.whatsapp = formatWhatsapp(e.target.value)
}

async function onSubmit() {
  const ok = await submit()
  if (!ok && Object.keys(errors).length) {
    await nextTick()
    formEl.value?.querySelector('[aria-invalid="true"]')?.focus()
  }
}
</script>

<template>
  <section :id="contact.id" aria-labelledby="contato-title" class="section relative overflow-hidden">
    <div aria-hidden="true" class="pointer-events-none absolute inset-0">
      <div class="absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-brand-blue/20 blur-3xl"></div>
    </div>

    <div class="container-page relative grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-start">
      <div>
        <SectionTitle
          id="contato-title"
          :eyebrow="contact.eyebrow"
          :title="contact.title"
          :subtitle="contact.subtitle"
          :center="false"
        />
        <ul class="mt-8 space-y-4 text-slate-300">
          <li>
            <a :href="whatsappLink(hero.whatsappMessage)" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-3 hover:text-brand-green">
              <span class="text-brand-green"><Icon name="whatsapp" /></span>
              {{ company.whatsappDisplay }}
            </a>
          </li>
          <li>
            <a :href="`mailto:${company.email}`" class="inline-flex items-center gap-3 break-all hover:text-brand-green">
              <span class="text-brand-green"><Icon name="mail" /></span>
              {{ company.email }}
            </a>
          </li>
          <li class="inline-flex items-center gap-3">
            <span class="text-brand-green"><Icon name="pin" /></span>
            {{ company.city }}
          </li>
        </ul>
      </div>

      <form
        ref="formEl"
        novalidate
        class="rounded-3xl border border-white/10 bg-navy-800/70 p-6 shadow-2xl backdrop-blur sm:p-8"
        :aria-busy="status === 'loading'"
        @submit.prevent="onSubmit"
      >
        <div class="grid gap-5 sm:grid-cols-2">
          <div class="sm:col-span-2">
            <label for="lead-name" class="mb-2 block text-sm font-medium text-slate-200">{{ L.name }}</label>
            <input
              id="lead-name"
              v-model="form.name"
              type="text"
              name="name"
              autocomplete="name"
              required
              :placeholder="P.name"
              class="input"
              :aria-invalid="!!errors.name"
              :aria-describedby="errors.name ? 'err-name' : undefined"
            />
            <p v-if="errors.name" id="err-name" class="mt-1.5 text-sm text-red-300">{{ errors.name }}</p>
          </div>

          <div>
            <label for="lead-whatsapp" class="mb-2 block text-sm font-medium text-slate-200">{{ L.whatsapp }}</label>
            <input
              id="lead-whatsapp"
              :value="form.whatsapp"
              type="tel"
              name="whatsapp"
              inputmode="tel"
              autocomplete="tel-national"
              required
              :placeholder="P.whatsapp"
              class="input"
              :aria-invalid="!!errors.whatsapp"
              :aria-describedby="errors.whatsapp ? 'err-whatsapp' : undefined"
              @input="onWhatsappInput"
            />
            <p v-if="errors.whatsapp" id="err-whatsapp" class="mt-1.5 text-sm text-red-300">{{ errors.whatsapp }}</p>
          </div>

          <div>
            <label for="lead-business" class="mb-2 block text-sm font-medium text-slate-200">{{ L.businessType }}</label>
            <select
              id="lead-business"
              v-model="form.businessType"
              name="businessType"
              required
              class="input"
              :aria-invalid="!!errors.businessType"
              :aria-describedby="errors.businessType ? 'err-business' : undefined"
            >
              <option value="" disabled>{{ P.businessType }}</option>
              <option v-for="t in contact.businessTypes" :key="t" :value="t">{{ t }}</option>
            </select>
            <p v-if="errors.businessType" id="err-business" class="mt-1.5 text-sm text-red-300">{{ errors.businessType }}</p>
          </div>

          <div class="sm:col-span-2">
            <label for="lead-message" class="mb-2 block text-sm font-medium text-slate-200">{{ L.message }}</label>
            <textarea
              id="lead-message"
              v-model="form.message"
              name="message"
              rows="4"
              required
              :placeholder="P.message"
              class="input resize-y"
              :aria-invalid="!!errors.message"
              :aria-describedby="errors.message ? 'err-message' : undefined"
            ></textarea>
            <p v-if="errors.message" id="err-message" class="mt-1.5 text-sm text-red-300">{{ errors.message }}</p>
          </div>

          <!-- honeypot anti-spam: invisível para pessoas -->
          <div class="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
            <label for="lead-website">Não preencha</label>
            <input id="lead-website" v-model="form.website" type="text" name="website" tabindex="-1" autocomplete="off" />
          </div>
        </div>

        <BaseButton type="submit" size="lg" class="mt-6 w-full" :disabled="status === 'loading'">
          <Icon v-if="status === 'loading'" name="spinner" :size="20" class="animate-spin" />
          {{ status === 'loading' ? L.sending : L.submit }}
        </BaseButton>

        <div aria-live="polite" class="mt-4 min-h-[1.5rem]">
          <p
            v-if="status === 'success'"
            class="flex items-start gap-2 rounded-xl border border-brand-green/40 bg-brand-green/10 p-3 text-sm text-brand-green-light"
          >
            <Icon name="check" :size="18" class="mt-0.5 shrink-0" />
            {{ contact.success }}
          </p>
          <p
            v-else-if="status === 'error'"
            role="alert"
            class="flex items-start gap-2 rounded-xl border border-red-400/40 bg-red-500/10 p-3 text-sm text-red-200"
          >
            <Icon name="alert" :size="18" class="mt-0.5 shrink-0" />
            <span>
              {{ contact.error }}
              <a :href="whatsappLink(hero.whatsappMessage)" target="_blank" rel="noopener noreferrer" class="font-semibold underline">Abrir WhatsApp</a>
            </span>
          </p>
        </div>
        <p class="mt-2 text-xs text-slate-400">{{ contact.privacy }}</p>
      </form>
    </div>
  </section>
</template>
