import { reactive, ref, computed } from 'vue'
import { LEAD_WEBHOOK_URL, whatsappLink } from '../config/env.js'
import { contact } from '../content/site.js'

const onlyDigits = (v) => (v || '').replace(/\D/g, '')

// Máscara leve: (34) 99999-9999 / (34) 3333-3333
export function formatWhatsapp(value) {
  const d = onlyDigits(value).slice(0, 11)
  if (d.length <= 2) return d.length ? `(${d}` : ''
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
}

export function useLeadForm() {
  const form = reactive({ name: '', whatsapp: '', businessType: '', message: '', website: '' })
  const errors = reactive({})
  const status = ref('idle') // idle | loading | success | whatsapp | error

  // Mensagem pronta para o WhatsApp com os dados do formulário.
  const whatsappHref = computed(() => {
    const lines = [
      contact.whatsappIntro,
      '',
      `*Nome:* ${form.name.trim()}`,
      form.businessType && `*Tipo de negócio:* ${form.businessType}`,
      `*Mensagem:* ${form.message.trim()}`,
    ].filter((l) => l !== false && l !== undefined)
    return whatsappLink(lines.join('\n'))
  })

  // Abre o WhatsApp numa nova aba. Precisa rodar no mesmo "tique" do clique
  // (antes de qualquer await), senão o navegador bloqueia como pop-up.
  function openWhatsapp() {
    // Sem a flag 'noopener' (com ela o retorno é sempre null); o opener é zerado à mão.
    const win = window.open(whatsappHref.value, '_blank')
    if (win) win.opener = null
    else window.location.href = whatsappHref.value // pop-up bloqueado: segue na mesma aba
  }

  function validate() {
    Object.keys(errors).forEach((k) => delete errors[k])
    if (form.name.trim().length < 2) errors.name = 'Informe seu nome.'
    const phone = onlyDigits(form.whatsapp)
    if (phone.length < 10 || phone.length > 11) errors.whatsapp = 'Informe um WhatsApp válido com DDD.'
    if (!form.businessType) errors.businessType = 'Selecione o tipo de negócio.'
    if (form.message.trim().length < 10) errors.message = 'Escreva uma mensagem com pelo menos 10 caracteres.'
    return Object.keys(errors).length === 0
  }

  async function submit() {
    if (status.value === 'loading') return
    if (!validate()) {
      status.value = 'idle'
      return false
    }

    // Honeypot: bots preenchem o campo oculto. Fingimos sucesso e não enviamos.
    if (form.website) {
      status.value = 'success'
      return true
    }

    // Sem webhook configurado: o lead segue direto pelo WhatsApp, já preenchido.
    if (!LEAD_WEBHOOK_URL) {
      openWhatsapp()
      status.value = 'whatsapp'
      return true
    }

    status.value = 'loading'
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 15000)

    try {
      const res = await fetch(LEAD_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          whatsapp: `55${onlyDigits(form.whatsapp)}`,
          businessType: form.businessType,
          message: form.message.trim(),
          source: 'site-integradata',
          page: window.location.href,
          submittedAt: new Date().toISOString(),
        }),
        signal: controller.signal,
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      status.value = 'success'
      Object.assign(form, { name: '', whatsapp: '', businessType: '', message: '', website: '' })
      return true
    } catch (err) {
      console.error('[Integradata] Falha ao enviar lead:', err)
      status.value = 'error'
      return false
    } finally {
      clearTimeout(timeout)
    }
  }

  return { form, errors, status, submit, validate, whatsappHref }
}
