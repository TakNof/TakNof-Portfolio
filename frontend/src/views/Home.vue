<template>
  <Hero :projects="featuredProjects" :loading="featuredLoading" />

  <Projects
    :projects="projects.items.value"
    :categories="projects.filters.value"
    :activeCategory="projects.active.value"
    :status="projects.status.value"
    :leaving="projects.leaving.value"
    @update-category="projects.select"
    @retry="retry"
  />

  <About />
  <Skills />

  <Techs
    :techs="techs.items.value"
    :branches="techs.filters.value"
    :activeBranch="techs.active.value"
    :status="techs.status.value"
    :leaving="techs.leaving.value"
    @update-branch="techs.select"
    @retry="retry"
  />

  <Contact />
</template>

<script setup>
import { inject, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'

import About from '@/components/general/About.vue'
import Contact from '@/components/general/Contact.vue'
import Hero from '@/components/general/Hero.vue'
import Projects from '@/components/general/Projects.vue'
import Skills from '@/components/general/Skills.vue'
import Techs from '@/components/general/Techs.vue'
import { ALL, useFilteredList } from '@/composables/useFilteredList'

const api = inject('api')
const endpoints = inject('endpoints')

// Fixed set, in this order, for the Hero carousel.
const FEATURED_PROJECT_IDS = [4, 1, 5, 13, 9, 3, 14]
const { locale } = useI18n()
const featuredProjects = ref([])
const featuredLoading = ref(true)

const projects = useFilteredList(api, {
  listUrl: endpoints.PROJECTS,
  filtersUrl: endpoints.CATEGORIES,
  param: 'category',
  initial: (filters) => filters[0].id
})

const techs = useFilteredList(api, {
  listUrl: endpoints.TECHS,
  filtersUrl: endpoints.TECH_BRANCHES,
  param: 'branch',
  initial: () => ALL
})

async function loadFeaturedProjects() {
  const language = locale.value
  featuredLoading.value = true
  try {
    const { data } = await api.get(endpoints.PROJECTS_BY_IDS, {
      params: { ids: FEATURED_PROJECT_IDS.join(',') }
    })
    if (language !== locale.value) return // a newer request is on its way
    featuredProjects.value = data
  } catch (error) {
    console.error('Error fetching featured projects:', error)
  }
  featuredLoading.value = false
}

watch(locale, () => loadFeaturedProjects()) // the filtered lists do this themselves

// One "Try again" recovers everything that failed, not just its own section.
function retry() {
  if (!featuredProjects.value.length) loadFeaturedProjects()
  if (projects.status.value === 'error') projects.load()
  if (techs.status.value === 'error') techs.load()
}

onMounted(() => {
  loadFeaturedProjects()
  projects.load()
  techs.load()
})
</script>
