// Utilitários de animação sem dependências: respeitam prefers-reduced-motion
// e só animam transform/opacity.

const query = typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)') : null

export const prefersReducedMotion = () => !!query?.matches

/** Dispositivo com mouse (hover real) — evita tilt/spotlight em toque. */
export const hasFinePointer = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches

/**
 * Marca o <html> para habilitar os estados iniciais das animações.
 * Sem JS ou com movimento reduzido, todo o conteúdo fica visível normalmente.
 */
export function enableMotion() {
  if (!prefersReducedMotion()) document.documentElement.classList.add('js-motion')
}

// ---------- Scroll reveal ----------
let observer
function getObserver() {
  if (observer) return observer
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      }
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.12 },
  )
  return observer
}

function register(el, delay = 0) {
  el.setAttribute('data-reveal', '')
  if (delay) el.style.setProperty('--reveal-delay', `${delay}ms`)
  if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
    el.classList.add('is-visible')
    return
  }
  getObserver().observe(el)
}

/**
 * v-reveal           -> fade + deslocamento do próprio elemento
 * v-reveal="120"     -> com atraso (ms)
 * v-reveal.stagger   -> aplica nos filhos diretos, em sequência
 */
export const vReveal = {
  mounted(el, binding) {
    const base = Number(binding.value) || 0
    if (binding.modifiers.stagger) {
      ;[...el.children].forEach((child, i) => register(child, base + i * 90))
    } else {
      register(el, base)
    }
  },
}

/** Executa `cb` por frame enquanto `el` estiver visível na tela e a aba ativa. */
export function whileVisible(el, { onEnter, onLeave }) {
  let visible = false
  const sync = () => (visible && !document.hidden ? onEnter() : onLeave())
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    sync()
  })
  io.observe(el)
  document.addEventListener('visibilitychange', sync)
  return () => {
    io.disconnect()
    document.removeEventListener('visibilitychange', sync)
    onLeave()
  }
}
