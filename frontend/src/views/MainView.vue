<template>
  <a class="skip-link" href="#main">{{ $t('nav.skip') }}</a>
  <Header />
  <!-- Renders Home or ProjectDetail depending on the URL -->
  <main id="main" class="main-layout">
    <router-view />
  </main>
  <div class="main-layout"><Footer /></div>
  <ContactRail />
  <ContactDialog />
</template>

<script setup>
import ContactDialog from '@/components/contact/ContactDialog.vue'
import ContactRail from '@/components/contact/ContactRail.vue'
import Footer from '@/components/general/Footer.vue'
import Header from '@/components/general/Header.vue'
</script>
