import { computed, ref, watchEffect } from 'vue'

// Animations follow the system's "reduce motion" setting until the visitor
// chooses for themselves on the page. Shared by the whole app.
const KEY = 'motion'
const read = () => {
  try { return localStorage.getItem(KEY) } catch { return null }
}

const query = window.matchMedia('(prefers-reduced-motion: reduce)')
const systemReduced = ref(query.matches)
query.addEventListener('change', (e) => { systemReduced.value = e.matches })

const choice = ref(read()) // 'on' | 'off' | null
const reduced = computed(() => (choice.value ? choice.value === 'off' : systemReduced.value))

// Only the visitor's own choice on this page. The project carousel uses this: it
// plays by default, whatever the system setting, and has its own pause button.
const stopped = computed(() => choice.value === 'off')

// style.scss keys its reduced-motion rules off this class.
watchEffect(() => document.documentElement.classList.toggle('reduce-motion', reduced.value))

export function useMotion() {
  const toggleMotion = () => {
    choice.value = reduced.value ? 'on' : 'off'
    try { localStorage.setItem(KEY, choice.value) } catch { /* private mode: lasts for this visit */ }
  }
  return { reduced, stopped, toggleMotion }
}
