<template>
  <header class="site-header" @keydown.esc="menuOpen = false">
    <div class="bar">
      <router-link :to="localePath('/')" class="logo" :aria-label="$t('nav.home')">
        <span ref="gearRef" class="logo-gear"><GearIcon /></span>
        <span class="logo-name">Alejandro Fonseca Téllez</span>
      </router-link>

      <nav id="main-nav" class="nav" :class="{ open: menuOpen }" :aria-label="$t('nav.label')">
        <router-link v-for="link in links" :key="link.key" :to="localePath(link.to)" @click="menuOpen = false">
          {{ $t(`nav.${link.key}`) }}
        </router-link>
      </nav>

      <div class="actions">
        <LanguageSwitch />
        <button type="button" class="btn btn-primary" @click="openContact">{{ $t('contact.emailMe') }}</button>
        <button
          type="button"
          class="menu-toggle"
          aria-controls="main-nav"
          :aria-expanded="menuOpen"
          :aria-label="$t(menuOpen ? 'nav.closeMenu' : 'nav.openMenu')"
          @click="menuOpen = !menuOpen"
        >
          <span></span><span></span>
        </button>
      </div>
    </div>
  </header>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { useMotion } from '@/composables/useMotion'
import GearIcon from '@/components/clockwork/GearIcon.vue'
import LanguageSwitch from '@/components/general/LanguageSwitch.vue'
import { localePath } from '@/utils/i18n'
import { useContactDialog } from '@/composables/useContactDialog'

const { openContact } = useContactDialog()
const { reduced } = useMotion()
const menuOpen = ref(false)
const gearRef = ref(null)

const links = [
  { to: '/#projects', key: 'projects' },
  { to: '/#about-me', key: 'about' },
  { to: '/#skills', key: 'skills' },
  { to: '/#tech-stack', key: 'stack' },
  { to: '/#contact-me', key: 'contact' }
]

// The logo gear is driven by the page like a pinion on a rack: it moves
// exactly as far as the visitor scrolls.
const DEGREES_PER_PIXEL = 0.25
let frame = 0
const turnGear = () => {
  frame ||= requestAnimationFrame(() => {
    frame = 0
    if (gearRef.value && !reduced.value) gearRef.value.style.transform = `rotate(${window.scrollY * DEGREES_PER_PIXEL}deg)`
  })
}

onMounted(() => {
  window.addEventListener('scroll', turnGear, { passive: true })
})
onUnmounted(() => {
  window.removeEventListener('scroll', turnGear)
  cancelAnimationFrame(frame)
})
</script>

<style lang="scss" scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: $bg-main;
  border-bottom: 1px solid $line;
}

.bar {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  max-width: 1320px;
  height: $header-height;
  margin: 0 auto;
  padding: 0 clamp(1.25rem, 4vw, 3rem);
}

.logo {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  margin-right: auto;
  font-family: $font-heading;
  font-size: 1.15rem;
  color: $text-primary;
  white-space: nowrap;
}

.logo-gear {
  font-size: 1.4rem;
  color: $gold;
}

.nav {
  display: flex;
  gap: 0.25rem;

  a {
    padding: 0.6rem 0.75rem;
    white-space: nowrap;
    @include beat(color);

    &:hover { color: $gold-light; }
  }
}

.actions {
  display: flex;
  align-items: center;
  gap: 0.6rem;

  .btn {
    min-height: 44px;
    padding: 0.5rem 1.1rem;
    white-space: nowrap;
  }

}

.menu-toggle {
  display: none;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 7px;
  width: 44px;
  height: 44px;
  border: 0;
  background: transparent;
  cursor: pointer;

  span {
    width: 24px;
    height: 2px;
    background: $gold;
    @include beat(transform);
  }

  &[aria-expanded='true'] {
    span:first-child { transform: translateY(4.5px) rotate(45deg); }
    span:last-child { transform: translateY(-4.5px) rotate(-45deg); }
  }
}

@include desktop {
  .menu-toggle { display: flex; }

  .nav {
    display: none;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    flex-direction: column;
    padding: 0.75rem clamp(1.25rem, 4vw, 3rem) 1.25rem;
    background: $bg-main;
    border-bottom: 1px solid $line-strong;

    &.open { display: flex; }

    a {
      padding: 0.8rem 0;
      font-size: 1.2rem;
    }
  }
}

@include mobile {
  .bar { gap: 0.75rem; }
  .logo-name { display: none; }
}
</style>
