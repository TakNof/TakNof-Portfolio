<template>
  <dialog
    ref="dialogRef"
    class="contact-dialog"
    aria-labelledby="contact-dialog-title"
    @close="closeContact"
    @click.self="closeContact"
  >
    <div class="dialog-body">
      <div class="dialog-head">
        <h2 id="contact-dialog-title">{{ $t('contact.emailMe') }}</h2>
        <button type="button" class="close" :aria-label="$t('contact.close')" @click="closeContact">&times;</button>
      </div>
      <ContactForm />
    </div>
  </dialog>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import ContactForm from '@/components/contact/ContactForm.vue'
import { useContactDialog } from '@/composables/useContactDialog'

const { isOpen, closeContact } = useContactDialog()
const dialogRef = ref(null)

// The form stays mounted while closed, so a half-written message survives.
watch(isOpen, (open) => {
  if (open) dialogRef.value.showModal()
  else dialogRef.value.close()
})

const route = useRoute()
watch(() => route.fullPath, closeContact)
</script>

<style lang="scss" scoped>
.contact-dialog {
  width: min(640px, calc(100vw - 2rem));
  max-height: calc(100dvh - 2rem);
  margin: auto;
  overflow-y: auto;
  overscroll-behavior: contain;
  color: $text-secondary;
  background: $bg-plate;
  border: 1px solid $gold-deep;
  border-radius: $radius;
  box-shadow: $shadow-lg;

  &::backdrop { background: rgba(0, 0, 0, 0.75); }

  &[open] { animation: open 0.25s $ease-beat; }
}

@keyframes open {
  from { opacity: 0; transform: scale(0.97); }
}

.dialog-body { padding: clamp(1.25rem, 4vw, 2.25rem); }

.dialog-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.5rem;

  h2 { font-size: 2rem; }
}

.close {
  width: 44px;
  height: 44px;
  font-size: 1.75rem;
  line-height: 1;
  border: 0;
  border-radius: 50%;
  background: transparent;
  cursor: pointer;
  @include beat(color, background-color);

  &:hover {
    color: $text-primary;
    background: rgba($text-primary, 0.08);
  }
}
</style>

<style>
html:has(.contact-dialog[open]) { overflow: hidden; }
</style>
