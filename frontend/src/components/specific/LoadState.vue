<template>
  <div class="load-state" role="status">
    <template v-if="status === 'loading'">
      <GearIcon class="running" />
      <p>{{ $t(`load.${what}.loading`) }}</p>
    </template>
    <template v-else>
      <p>{{ $t(`load.${what}.error`) }}</p>
      <button type="button" class="btn" @click="$emit('retry')">{{ $t('load.retry') }}</button>
    </template>
  </div>
</template>

<script setup>
import GearIcon from '@/components/clockwork/GearIcon.vue'

defineProps({
  status: { type: String, required: true }, // loading | error
  what: { type: String, required: true } // projects | featured | techs | project
})

defineEmits(['retry'])
</script>

<style lang="scss" scoped>
.load-state {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
  min-height: 160px;
}

.running {
  color: $gold;
  animation: run 2.8s steps(14) infinite;
}

@keyframes run {
  to { transform: rotate(360deg); }
}
</style>
