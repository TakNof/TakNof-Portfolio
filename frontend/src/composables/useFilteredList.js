import { ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const EXIT_MS = 250 // matches $swap, the fade used by the grids

export const ALL = 0 // id of the "All" tab, which is not in the database

// A list of items plus the filter tabs that narrow it ("All" shows everything).
// Filters are picked by id, because their names change with the language.
// Keeps its own loading/error state and ignores responses that arrive after the
// visitor has already picked another filter or language.
export function useFilteredList(api, { listUrl, filtersUrl, param, initial }) {
  const { locale } = useI18n()
  const items = ref([])
  const filters = ref([])
  const active = ref(null)
  const status = ref('loading') // loading | ready | error
  const leaving = ref(false)
  let request = 0

  async function fetchFilters() {
    const { data } = await api.get(filtersUrl)
    return [...data, { id: ALL }]
  }

  // `withFilters` also swaps the tabs, together with the list.
  async function select(id, withFilters = false) {
    active.value = id
    const current = ++request
    leaving.value = true
    try {
      const params = id === ALL ? {} : { [param]: id }
      const [response, tabs] = await Promise.all([
        api.get(listUrl, { params }),
        withFilters ? fetchFilters() : filters.value,
        new Promise((resolve) => setTimeout(resolve, EXIT_MS))
      ])
      if (current !== request) return
      items.value = response.data
      filters.value = tabs
      status.value = 'ready'
    } catch (error) {
      if (current !== request) return
      console.error(`Error fetching ${listUrl}:`, error)
      filters.value = withFilters ? [] : filters.value // so a retry fetches them again
      status.value = 'error'
    }
    leaving.value = false
  }

  async function load() {
    const language = locale.value
    status.value = 'loading'
    try {
      if (!filters.value.length) {
        const tabs = await fetchFilters()
        if (language !== locale.value) return // the language change loads again
        filters.value = tabs
      }
      await select(active.value ?? initial(filters.value))
    } catch (error) {
      if (language !== locale.value) return
      console.error(`Error fetching ${filtersUrl}:`, error)
      status.value = 'error'
    }
  }

  watch(locale, () => (filters.value.length ? select(active.value, true) : load()))

  return { items, filters, active, status, leaving, select, load }
}
