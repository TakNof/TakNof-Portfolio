<template>
  <button type="button" class="tech" :aria-expanded="open" :aria-label="label">
    <span class="tubes">
      <NixieTube v-for="(digit, i) in digits" :key="i" :digit="digit" />
    </span>
    <span class="name">{{ tech.name }}</span>
    <span v-if="projects" class="projects">{{ projects }}</span>
  </button>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import NixieTube from '@/components/specific/NixieTube.vue'

const props = defineProps({
  tech: { type: Object, required: true },
  open: { type: Boolean, default: false },
  // How far the tubes have counted up so far; they stop at their own score.
  counter: { type: Number, default: 10 }
})

const { t } = useI18n()

const rate = computed(() => Math.min(10, Math.max(0, Math.round(Number(props.tech.rate)) || 0)))

const digits = computed(() => {
  const shown = props.counter ? String(Math.min(props.counter, rate.value)) : ''
  return [...shown.padStart(String(rate.value).length)]
})

const projects = computed(() => {
  const n = props.tech.projects?.length
  return n ? t('techs.projects', n) : ''
})

const label = computed(() =>
  [props.tech.name, t('techs.score', { n: rate.value }), projects.value].filter(Boolean).join(', ')
)
</script>

<style lang="scss" scoped>
// A small instrument case with its tubes standing on top.
.tech {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 0.25rem 0.6rem;
  line-height: 1.2;
  text-align: center;
  background: linear-gradient(transparent 58px, $line-strong 58px, $line-strong 59px, $bg-raised 59px);
  border: 0;
  border-radius: $radius;
  cursor: pointer;
  @include beat(background-color);

  &:hover .name { color: $gold-light; }
  &[aria-expanded='true'] { background-color: rgba($gold, 0.14); }
}

.tubes {
  display: flex;
  margin-bottom: 0.5rem;
}

.name {
  color: $text-primary;
  overflow-wrap: anywhere;

  @include mobile { font-size: 0.9rem; }
}

.projects {
  margin-top: 0.2rem;
  font-size: 0.9rem;
  color: $accent;

  @include mobile { font-size: 0.85rem; }
}
</style>
