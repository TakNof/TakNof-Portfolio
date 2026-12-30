<template>
  <div ref="rootRef" class="language" @keydown.esc.stop="close(true)" @focusout="onFocusOut">
    <button
      ref="buttonRef"
      type="button"
      class="toggle"
      aria-controls="language-menu"
      :aria-expanded="open"
      :aria-label="$t('language.change')"
      :title="$t('language.change')"
      @click="open = !open"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" />
        <path d="M2.5 12H21.5M4 7H20M4 17H20M12 2.5C6.5 8 6.5 16 12 21.5C17.5 16 17.5 8 12 2.5Z" />
      </svg>
    </button>

    <Transition name="menu">
      <ul v-if="open" id="language-menu" class="menu" :aria-label="$t('language.label')">
        <li v-for="{ code, name } in LOCALES" :key="code">
          <!-- Real links, so each language can be opened, copied and shared -->
          <router-link
            :to="{ path: localePath(page, code), hash: route.hash }"
            replace
            :lang="code"
            :hreflang="code"
            :aria-current="code === locale ? 'true' : undefined"
            @click="choose(code)"
          >
            {{ name }}
            <svg v-if="code === locale" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
          </router-link>
        </li>
      </ul>
    </Transition>
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import { LOCALES, localePath, rememberLocale } from '@/utils/i18n'

const { locale } = useI18n()
const route = useRoute()
const open = ref(false)
const rootRef = ref(null)
const buttonRef = ref(null)

// The current address without its language: "/es/project/1" -> "/project/1"
const page = computed(() => route.path.replace(/^\/[^/]+/, '') || '/')

const close = (refocus = false) => {
  if (refocus && open.value) buttonRef.value.focus()
  open.value = false
}
const choose = (code) => {
  rememberLocale(code)
  close(true)
}

const onFocusOut = (event) => {
  if (event.relatedTarget && !rootRef.value.contains(event.relatedTarget)) close()
}
const onPointerDown = (event) => {
  if (!rootRef.value.contains(event.target)) close()
}
onMounted(() => document.addEventListener('pointerdown', onPointerDown))
onUnmounted(() => document.removeEventListener('pointerdown', onPointerDown))
</script>

<style lang="scss" scoped>
.language { position: relative; }

svg {
  fill: none;
  stroke: currentColor;
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.toggle {
  @include flex-center;
  width: 44px;
  height: 44px;
  color: $gold-light;
  background: transparent;
  border: 1px solid $line-strong;
  border-radius: $radius;
  cursor: pointer;
  @include beat(background-color, border-color);

  &:hover,
  &[aria-expanded='true'] {
    border-color: $gold;
    background: rgba($gold, 0.1);
  }

  svg { width: 24px; }
}

.menu {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  min-width: 170px;
  padding: 0.35rem;
  list-style: none;
  background: $bg-raised;
  border: 1px solid $gold-deep;
  border-radius: $radius;
  box-shadow: $shadow-lg;

  // On phones the button sits near the middle: open towards the free side.
  @include mobile {
    right: auto;
    left: 0;
  }

  a {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 44px;
    padding: 0.4rem 0.8rem;
    border-radius: 2px;
    @include beat(color, background-color);

    &:hover {
      color: $text-primary;
      background: rgba($gold, 0.18);
    }

    &:focus-visible { outline-offset: -2px; }
    &[aria-current] { color: $gold-light; }
  }

  svg {
    width: 20px;
    stroke-width: 2.2;
  }
}

.menu-enter-active,
.menu-leave-active { transition: opacity 0.2s ease-in-out, transform 0.2s ease-in-out; }

.menu-enter-from,
.menu-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
</style>
