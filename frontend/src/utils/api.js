import { ref } from 'vue'
import axios from 'axios'
import { DEFAULT_LOCALE, i18n } from '@/utils/i18n'

// Create a custom Axios instance
const api = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL,
  
  // Generous, because a sleeping backend can take most of a minute to wake up.
  timeout: 60000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Add reactive isLoading state to the api instance
api.isLoading = ref(false)

// Intercept requests to set isLoading to true
api.interceptors.request.use(
  (config) => {
    api.isLoading.value = true
    // The backend translates its texts; anything untranslated comes in English.
    const lang = i18n.global.locale.value
    if (lang !== DEFAULT_LOCALE) config.params = { ...config.params, lang }
    return config
  },
  (error) => {
    api.isLoading.value = false
    return Promise.reject(error)
  }
)

// Intercept responses to set isLoading to false
api.interceptors.response.use(
  (response) => {
    api.isLoading.value = false
    return response
  },
  (error) => {
    api.isLoading.value = false
    return Promise.reject(error)
  }
)

export default api