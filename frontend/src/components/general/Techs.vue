<template>
  <section id="tech-stack" ref="sectionRef" class="section">
    <div class="section-title"><h2>{{ $t('techs.title') }}</h2></div>

    <FilterTabs
      v-if="branches.length"
      class="branches"
      :label="$t('filters.branch')"
      :items="branches"
      :active="activeBranch"
      @select="$emit('update-branch', $event)"
    />

    <LoadState v-if="status !== 'ready'" :status="status" what="techs" @retry="$emit('retry')" />
    <p v-else-if="!techs.length && !leaving">{{ $t('techs.empty') }}</p>
    <template v-else>
      <p class="hint">{{ $t('techs.hint') }}</p>

      <div ref="gridRef" class="techs-grid fades" :class="{ leaving }">
        <template v-for="(tech, i) in techs" :key="tech.id">
          <TechCard class="box fades" :style="{ '--i': i }" :tech="tech" :counter="counter" :open="tech.id === openId" @click="toggle(tech.id)" />

          <!-- Opens as a full row right under the selected box -->
          <Transition name="unfold">
            <div v-if="tech.id === openId" class="details-row">
              <div class="details-clip">
                <div class="details">
                  <h3>{{ tech.name }}</h3>
                  <p v-if="tech.branches?.length">{{ tech.branches.map((b) => b.name).join(', ') }}</p>
                  <ul v-if="tech.projects?.length" :aria-label="$t('techs.madeWith', { tech: tech.name })">
                    <li v-for="project in tech.projects" :key="project.id">
                      <router-link :to="localePath(`/project/${project.id}`)">{{ project.title }}</router-link>
                    </li>
                  </ul>
                  <p v-else class="none">{{ $t('techs.unused') }}</p>
                </div>
              </div>
            </div>
          </Transition>
        </template>
      </div>
    </template>
  </section>
</template>

<script setup>
import { onMounted, onUnmounted, ref, watch } from 'vue'
import FilterTabs from '@/components/specific/FilterTabs.vue'
import LoadState from '@/components/specific/LoadState.vue'
import TechCard from '@/components/specific/TechCard.vue'
import { useMotion } from '@/composables/useMotion'
import { localePath } from '@/utils/i18n'
import { useSmoothHeight } from '@/composables/useSmoothHeight'

const props = defineProps({
  techs: { type: Array, default: () => [] },
  branches: { type: Array, default: () => [] },
  activeBranch: { type: Number, default: null },
  status: { type: String, default: 'loading' }, // loading | ready | error
  leaving: { type: Boolean, default: false }
})

defineEmits(['update-branch', 'retry'])

const gridRef = ref(null)
useSmoothHeight(gridRef, () => props.techs)

const openId = ref(null)
const toggle = (id) => { openId.value = openId.value === id ? null : id }

// The tubes switch on when the section comes into view and count up together,
// each stopping at its own score. That happens once: changing the filter only fades.
const { reduced } = useMotion()
const sectionRef = ref(null)
const counter = ref(0)
let visible = false
let timer = 0
let observer = null

function countUp() {
  clearInterval(timer)
  if (!visible || !props.techs.length || counter.value) return
  if (reduced.value) {
    counter.value = 10
    return
  }
  counter.value = 0
  timer = setInterval(() => {
    counter.value++
    if (counter.value >= 10) clearInterval(timer)
  }, 80)
}

watch(() => props.techs, countUp)

// Fold the open row away while the old list fades out.
watch(() => props.leaving, (leaving) => { if (leaving) openId.value = null })

onMounted(() => {
  observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return
    visible = true
    observer.disconnect()
    countUp()
  }, { rootMargin: '0px 0px -25% 0px' })
  observer.observe(sectionRef.value)
})

onUnmounted(() => {
  clearInterval(timer)
  observer?.disconnect()
})
</script>

<style lang="scss" scoped>
.branches { margin-bottom: 1.25rem; }

.hint {
  margin-bottom: 1.25rem;
  color: $text-muted;
}

.techs-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  // Boxes after an open row move up to fill the gap it leaves.
  grid-auto-flow: dense;
  align-content: start;
  column-gap: 0.6rem;
  @include fading-list;

  @include mobile {
    grid-template-columns: repeat(auto-fill, minmax(74px, 1fr));
    column-gap: 0.4rem;
  }
}

// Rows are spaced by margins, not by a grid gap: a closed details row then takes
// no space at all, so opening it starts from exactly zero.
.box,
.details {
  margin-bottom: 1rem;

  @include mobile { margin-bottom: 0.75rem; }
}

.details-row {
  grid-column: 1 / -1;
  display: grid;
  grid-template-rows: 1fr;
}

.details-clip {
  min-height: 0;
  overflow: hidden;
}

.unfold-enter-active,
.unfold-leave-active { transition: grid-template-rows $swap ease-in-out, opacity $swap ease-in-out; }

.unfold-enter-from,
.unfold-leave-to {
  grid-template-rows: 0fr;
  opacity: 0;
}

.details {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.4rem 1.5rem;
  padding: 0.9rem 1.1rem;
  background: $bg-raised;
  border: 1px solid $line-strong;
  border-radius: $radius;

  ul {
    display: flex;
    flex-wrap: wrap;
    gap: 0 1.25rem;
    width: 100%;
    list-style: none;
  }

  a {
    display: block;
    padding: 0.35rem 0;
    color: $accent;

    &:hover { text-decoration: underline; text-underline-offset: 4px; }
  }
}

.none { color: $text-muted; }
</style>
