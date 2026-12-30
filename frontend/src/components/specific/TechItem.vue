<template>
  <div class="tech-list">
    <!-- Loop through the array of technologies -->
    <span 
      v-for="(item, index) in tech" 
      :key="index" 
      class="tag"
    >
      {{ item }}
    </span>
  </div>
</template>

<script setup>
// Define the props to accept the array of technologies
defineProps({
  tech: {
    type: Array,
    required: true,
    default: () => [] // Fallback to empty array just in case
  }
})
</script>

<style lang="scss" scoped>
.tech-list { @include tag-list; }
</style>
