import { createI18n } from 'vue-i18n'
import messages from '@/locales/locales.js'

export const DEFAULT_LOCALE = 'en'

// The languages offered in the header menu, each named in its own language.
// To add one: list it here, add its file to src/locales and its rows to the
// *_translations tables of the backend.
export const LOCALES = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Español' }
]

export const i18n = createI18n({
  locale: DEFAULT_LOCALE,
  fallbackLocale: DEFAULT_LOCALE,
  legacy: false,
  messages
})

const { locale, t } = i18n.global

// The address decides the language ("/en/...", "/es/...");
// the router calls this on every navigation.
export function setLocale(value) {
  locale.value = value
  document.documentElement.lang = value
  document.querySelector('meta[name="description"]')?.setAttribute('content', t('meta.description'))
}

// "/project/1" -> "/es/project/1" while reading in Spanish
export const localePath = (path, language = locale.value) => `/${language}${path}`

// The language picked in the header menu, for the next visit.
const KEY = 'language'
export const rememberLocale = (value) => {
  try { localStorage.setItem(KEY, value) } catch { /* private mode */ }
}
export const rememberedLocale = () => {
  let saved = null
  try { saved = localStorage.getItem(KEY) } catch { /* private mode */ }
  return LOCALES.some(({ code }) => code === saved) ? saved : DEFAULT_LOCALE
}
