<template>
  <div class="filter-tabs" role="group" :aria-label="label">
    <button
      v-for="item in items"
      :key="item.id"
      type="button"
      :aria-pressed="item.id === active"
      @click="$emit('select', item.id)"
    >
      {{ item.id === ALL ? $t('filters.all') : item.name }}
    </button>
  </div>
</template>

<script setup>
import { ALL } from '@/composables/useFilteredList'

defineProps({
  items: { type: Array, required: true },
  active: { type: Number, default: null },
  label: { type: String, required: true }
})

defineEmits(['select'])
</script>

<style lang="scss" scoped>
.filter-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 2.5rem;
}

button {
  min-height: 44px;
  padding: 0.5rem 1.1rem;
  background: transparent;
  border: 1px solid rgba($text-primary, 0.18);
  border-radius: $radius;
  cursor: pointer;
  @include beat(color, background-color, border-color);

  &:hover {
    color: $text-primary;
    border-color: $gold;
  }

  &[aria-pressed='true'] {
    color: $bg-main;
    font-weight: 500;
    background: $gold;
    border-color: $gold;
  }
}
</style>
