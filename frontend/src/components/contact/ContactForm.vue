<template>
  <!-- Never let someone write a message that cannot be delivered -->
  <div v-if="!canSendMessages" class="form-state">
    <h3>{{ $t('contact.notReadyTitle') }}</h3>
    <p>{{ $t('contact.notReady') }}</p>
    <ContactLinks />
  </div>

  <div v-else-if="status === 'sent'" ref="sentRef" class="form-state" tabindex="-1" role="status">
    <h3>{{ $t('contact.sent') }}</h3>
    <p>{{ $t('contact.thanks', { name: sentTo.name, email: sentTo.email }) }}</p>
    <button type="button" class="btn" @click="status = 'idle'">{{ $t('contact.another') }}</button>
  </div>

  <form v-else class="contact-form" @submit.prevent="submit">
    <div class="field">
      <label :for="`${uid}-name`">{{ $t('contact.name') }}</label>
      <input :id="`${uid}-name`" v-model.trim="form.name" name="name" type="text" autocomplete="name" maxlength="100" required />
    </div>

    <div class="field">
      <label :for="`${uid}-email`">{{ $t('contact.email') }}</label>
      <input :id="`${uid}-email`" v-model.trim="form.email" name="email" type="email" autocomplete="email" spellcheck="false" maxlength="200" required />
    </div>

    <div class="field wide">
      <label :for="`${uid}-project`">{{ $t('contact.project') }} <span class="optional">{{ $t('contact.optional') }}</span></label>
      <input
        :id="`${uid}-project`"
        v-model.trim="form.project"
        name="project"
        type="text"
        autocomplete="off"
        maxlength="200"
        :placeholder="$t('contact.projectHint')"
      />
    </div>

    <div class="field wide">
      <label :for="`${uid}-message`">{{ $t('contact.message') }}</label>
      <textarea :id="`${uid}-message`" v-model.trim="form.message" name="message" rows="5" maxlength="5000" required></textarea>
    </div>

    <div class="wide">
      <p v-if="error" class="form-error" role="alert">{{ $t(`contact.errors.${error}`) }}</p>
      <button type="submit" class="btn btn-primary" :disabled="status === 'sending'">
        <GearIcon :class="{ running: status === 'sending' }" />
        {{ $t(status === 'sending' ? 'contact.sending' : 'contact.send') }}
      </button>
    </div>
  </form>
</template>

<script setup>
import { nextTick, reactive, ref, useId } from 'vue'
import GearIcon from '@/components/clockwork/GearIcon.vue'
import ContactLinks from '@/components/contact/ContactLinks.vue'
import { canSendMessages, sendMessage } from '@/utils/sendMessage'

const uid = useId()
const emptyForm = () => ({ name: '', email: '', project: '', message: '' })

const form = reactive(emptyForm())
const status = ref('idle') // idle | sending | sent
const error = ref('') // a key of contact.errors in the locale files
const sentTo = ref({})
const sentRef = ref(null)

async function submit() {
  if (status.value === 'sending') return
  status.value = 'sending'
  error.value = ''
  const message = { ...form }

  try {
    await sendMessage(message)
    sentTo.value = message
    Object.assign(form, emptyForm())
    status.value = 'sent'
    await nextTick()
    sentRef.value?.focus({ preventScroll: true })
  } catch (e) {
    // The text stays in the form so nothing has to be typed twice.
    error.value = e.message
    status.value = 'idle'
  }
}
</script>

<style lang="scss" scoped>
.contact-form {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.25rem;

  .wide { grid-column: 1 / -1; }

  @include mobile {
    grid-template-columns: 1fr;
  }
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  min-width: 0;
}

label {
  font-weight: 500;
  color: $text-primary;
}

.optional {
  font-weight: 400;
  color: $text-muted;
}

input,
textarea {
  width: 100%;
  padding: 0.75rem 0.9rem;
  font: inherit;
  color: $text-primary;
  background: $bg-main;
  border: 1px solid rgba($text-primary, 0.22);
  border-radius: $radius;
  @include beat(border-color);

  &::placeholder { color: $text-muted; }
  &:hover { border-color: $gold; }

  &:focus-visible {
    border-color: $text-primary;
    outline: 1px solid $accent;
    outline-offset: 0;
  }
}

textarea { resize: vertical; }

.btn:disabled {
  cursor: progress;
  opacity: 0.75;
}

.running {
  animation: run 2.8s steps(14) infinite;
}

@keyframes run {
  to { transform: rotate(360deg); }
}

.form-error {
  margin-bottom: 1rem;
  color: $danger;
}

.form-state {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1rem;
  outline: none;

  p { overflow-wrap: anywhere; }
}
</style>
