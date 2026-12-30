<template>
  <div class="contact-links">
    <a v-if="CONTACT.linkedinUrl" class="btn" :href="CONTACT.linkedinUrl" target="_blank" rel="noopener noreferrer">
      <SocialIcon name="linkedin" /> LinkedIn
    </a>
    <a v-if="CONTACT.githubUrl" class="btn" :href="CONTACT.githubUrl" target="_blank" rel="noopener noreferrer">
      <SocialIcon name="github" /> GitHub
    </a>
  </div>
</template>

<script setup>
import SocialIcon from '@/components/contact/SocialIcon.vue'
import { CONTACT } from '@/config/contact'
</script>

<style lang="scss" scoped>
.contact-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;

  &:empty { display: none; }
}
</style>
