<template>
  <footer class="portfolio-footer">
    <p>© {{ currentYear }} Alejandro Fonseca Téllez. {{ $t('footer') }}</p>
    <ContactLinks />
  </footer>
</template>

<script setup>
import ContactLinks from '@/components/contact/ContactLinks.vue'

const currentYear = new Date().getFullYear()
</script>

<style lang="scss" scoped>
.portfolio-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 2rem 0;
  border-top: 1px solid $line;
  color: $text-muted;

  // Room for the docked contact bar.
  @include tablet { padding-bottom: 6rem; }
}
</style>
