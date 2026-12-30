<template>
  <section id="contact-me" class="section">
    <div class="contact-plate">
      <div class="contact-intro">
        <h2>{{ $t('contact.title') }}</h2>
        <p>{{ $t('contact.intro') }}</p>
        <ContactLinks v-if="canSendMessages" />
      </div>
      <ContactForm />
    </div>
  </section>
</template>

<script setup>
import ContactForm from '@/components/contact/ContactForm.vue'
import ContactLinks from '@/components/contact/ContactLinks.vue'
import { canSendMessages } from '@/utils/sendMessage'
</script>

<style lang="scss" scoped>
.contact-plate {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.3fr);
  gap: clamp(2rem, 6vw, 5rem);
  padding: clamp(1.5rem, 5vw, 4rem);
  background: $bg-plate;
  border: 1px solid $gold-deep;
  border-radius: $radius;

  @include tablet {
    grid-template-columns: minmax(0, 1fr);
  }
}

.contact-intro {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1.5rem;
}
</style>
