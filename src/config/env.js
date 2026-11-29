// Leitura centralizada das variáveis de ambiente (definidas em .env, lidas no build).
// Nada aqui quebra o build: valores ausentes apenas desabilitam a funcionalidade.

const clean = (value) => (typeof value === 'string' ? value.trim() : '')

const isHttpUrl = (value) => {
  try {
    const url = new URL(value)
    return url.protocol === 'https:' || url.protocol === 'http:'
  } catch {
    return false
  }
}

const rawCrm = clean(import.meta.env.VITE_CRM_URL)
const rawWebhook = clean(import.meta.env.VITE_LEAD_WEBHOOK_URL)
const rawWhatsapp = clean(import.meta.env.VITE_WHATSAPP_NUMBER).replace(/\D/g, '')

export const CRM_URL = isHttpUrl(rawCrm) ? rawCrm : ''
export const LEAD_WEBHOOK_URL = isHttpUrl(rawWebhook) ? rawWebhook : ''
// Fallback para o número oficial caso a variável não esteja definida.
export const WHATSAPP_NUMBER = rawWhatsapp || '5534992465078'

if (!CRM_URL) {
  console.warn('[Integradata] VITE_CRM_URL não definida ou inválida: botão "Área do cliente" desabilitado.')
}
if (!LEAD_WEBHOOK_URL) {
  console.warn('[Integradata] VITE_LEAD_WEBHOOK_URL não definida ou inválida: formulário de contato não enviará leads.')
}

export function whatsappLink(message = '') {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}
