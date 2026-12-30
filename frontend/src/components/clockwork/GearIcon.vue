<template>
  <svg class="gear-icon" viewBox="-13 -13 26 26" aria-hidden="true">
    <path :d="path" fill="currentColor" fill-rule="evenodd" />
  </svg>
</template>

<script setup>
import { wheelPath } from '@/utils/gears'

const path = wheelPath(14, 1.6, { spokes: 4, rim: 2, hub: 2.6, spokeWidth: 1.8 })
</script>

<style lang="scss" scoped>
.gear-icon {
  display: block;
  width: 1.5em;
  height: 1.5em;
}
</style>
