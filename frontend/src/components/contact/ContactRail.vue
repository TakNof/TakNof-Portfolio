<template>
  <aside class="rail" :aria-label="$t('contact.quick')">
    <a v-if="CONTACT.githubUrl" :href="CONTACT.githubUrl" target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">
      <SocialIcon name="github" />
    </a>
    <a v-if="CONTACT.linkedinUrl" :href="CONTACT.linkedinUrl" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn">
      <SocialIcon name="linkedin" />
    </a>
    <!-- Only while developing: shows where LinkedIn will appear -->
    <span v-else-if="isDev" class="missing" title="Set linkedinUrl in src/config/contact.js to publish this button">
      <SocialIcon name="linkedin" />
    </span>
    <button type="button" class="email" :aria-label="$t('contact.emailMe')" :title="$t('contact.emailMe')" @click="openContact">
      <SocialIcon name="email" />
    </button>
  </aside>
</template>

<script setup>
import SocialIcon from '@/components/contact/SocialIcon.vue'
import { useContactDialog } from '@/composables/useContactDialog'
import { CONTACT } from '@/config/contact'

const { openContact } = useContactDialog()
const isDev = import.meta.env.DEV
</script>

<style lang="scss" scoped>
.rail {
  position: fixed;
  top: 50%;
  right: 0;
  z-index: 90;
  display: flex;
  flex-direction: column;
  background: $bg-raised;
  border: 1px solid $gold-deep;
  border-right: 0;
  border-radius: $radius 0 0 $radius;
  box-shadow: $shadow-lg;
  transform: translateY(-50%);

  // On narrow screens there is no gutter to float in, so it docks at the bottom.
  @include tablet {
    top: auto;
    right: 50%;
    bottom: calc(0.75rem + env(safe-area-inset-bottom));
    flex-direction: row;
    border-right: 1px solid $gold-deep;
    border-radius: $radius;
    transform: translateX(50%);
  }
}

a,
button,
.missing {
  @include flex-center;
  width: $rail-width;
  height: $rail-width;
  font-size: 1.15rem;
  color: $gold-light;
  background: transparent;
  border: 0;
  cursor: pointer;
  @include beat(color, background-color);
}

a:hover { background: rgba($gold, 0.18); }
:focus-visible { outline-offset: -3px; }

.email {
  color: $bg-main;
  background: $accent;

  &:hover { background: $text-primary; }
}

.missing {
  opacity: 0.35;
  cursor: help;
}
</style>
