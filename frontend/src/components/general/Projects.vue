<template>
  <section id="projects" class="section">
    <div class="section-title"><h2>{{ $t('projects.title') }}</h2></div>

    <FilterTabs
      v-if="categories.length"
      :label="$t('filters.category')"
      :items="categories"
      :active="activeCategory"
      @select="$emit('update-category', $event)"
    />

    <LoadState v-if="status !== 'ready'" :status="status" what="projects" @retry="$emit('retry')" />
    <div v-else ref="gridRef" class="projects-grid fades" :class="{ leaving }">
      <ProjectCard v-for="(project, i) in projects" :key="project.id" class="fades" :style="{ '--i': i }" :project="project" />
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import FilterTabs from '@/components/specific/FilterTabs.vue'
import LoadState from '@/components/specific/LoadState.vue'
import ProjectCard from '@/components/specific/ProjectCard.vue'
import { useSmoothHeight } from '@/composables/useSmoothHeight'

const props = defineProps({
  projects: { type: Array, default: () => [] },
  categories: { type: Array, default: () => [] },
  activeCategory: { type: Number, default: null },
  status: { type: String, default: 'loading' }, // loading | ready | error
  leaving: { type: Boolean, default: false }
})

defineEmits(['update-category', 'retry'])

const gridRef = ref(null)
useSmoothHeight(gridRef, () => props.projects)
</script>

<style lang="scss" scoped>
.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 340px), 1fr));
  align-content: start;
  gap: 1.75rem;
  @include fading-list;
}
</style>
