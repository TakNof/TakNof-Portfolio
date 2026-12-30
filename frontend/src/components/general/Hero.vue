<template>
  <section id="home" class="hero">
    <div class="hero-main">
      <div class="hero-content">
        <h1>Alejandro Fonseca Téllez</h1>
        <p class="subtitle">{{ $t('hero.role') }}</p>
        <p class="description">{{ $t('hero.intro') }}</p>

        <ul class="hero-traits">
          <li>{{ $t('hero.traits.perfectionist') }}</li>
          <li>{{ $t('hero.traits.calculated') }}</li>
          <li>{{ $t('hero.traits.architecture') }}</li>
          <li>{{ $t('hero.traits.detail') }}</li>
        </ul>

        <div class="hero-actions">
          <button type="button" class="btn btn-primary" @click="openContact">{{ $t('contact.emailMe') }}</button>
          <router-link :to="localePath('/#projects')" class="btn"><GearIcon /> {{ $t('hero.seeProjects') }}</router-link>
        </div>
      </div>

      <figure class="hero-movement">
        <WatchMovement />
        <figcaption>
          {{ $t('hero.watchCaption') }}
          <button type="button" class="motion-toggle" @click="toggleMotion">
            {{ $t(reduced ? 'hero.play' : 'hero.stop') }}
          </button>
        </figcaption>
      </figure>
    </div>

    <!-- Holds the carousel's place so the page does not jump when it arrives -->
    <div v-if="loading && !projects.length" class="carousel-placeholder">
      <LoadState status="loading" what="featured" />
    </div>
    <ProjectCarousel v-else :projects="projects" />
  </section>
</template>

<script setup>
import GearIcon from '@/components/clockwork/GearIcon.vue'
import WatchMovement from '@/components/clockwork/WatchMovement.vue'
import LoadState from '@/components/specific/LoadState.vue'
import ProjectCarousel from '@/components/specific/ProjectCarousel.vue'
import { useContactDialog } from '@/composables/useContactDialog'
import { useMotion } from '@/composables/useMotion'
import { localePath } from '@/utils/i18n'

defineProps({
  // Featured projects for the carousel, already selected and ordered by the Home view.
  projects: { type: Array, default: () => [] },
  loading: { type: Boolean, default: false }
})

const { openContact } = useContactDialog()
const { reduced, toggleMotion } = useMotion()
</script>

<style lang="scss" scoped>
.hero {
  padding: clamp(1.5rem, 3vw, 2.5rem) 0 clamp(2rem, 5vw, 4rem);
}

.hero-main {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
  align-items: center;
  gap: clamp(2rem, 5vw, 5rem);
  margin-bottom: clamp(2.5rem, 5vw, 4rem);

  @include tablet {
    grid-template-columns: minmax(0, 1fr);
  }
}

h1 {
  font-size: clamp(2.75rem, 5.6vw, 5rem);
  line-height: 1.02;
  letter-spacing: -0.015em;
}

.subtitle {
  margin: 1rem 0 1.5rem;
  font-size: clamp(1.25rem, 2vw, 1.6rem);
  color: $gold;
}

.description {
  max-width: 42ch;
  font-size: 1.2rem;
}

.hero-traits {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 1.5rem;
  margin: 1.5rem 0 2.25rem;
  list-style: none;
  color: $text-muted;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.9rem;
}

.carousel-placeholder {
  display: grid;
  place-items: center;
  aspect-ratio: 1.9;
  background: $bg-plate;
  border: 1px solid $line;
  border-radius: $radius;

  @include mobile { aspect-ratio: 1 / 1.6; }
}

.hero-movement {
  // Keep the whole dial and its caption inside the first screen.
  width: min(100%, calc(100svh - #{$header-height} - 7rem));
  min-width: min(100%, 320px);
  justify-self: end;

  @include tablet { justify-self: center; }

  figcaption {
    margin-top: 0.75rem;
    text-align: center;
    font-size: 0.95rem;
    color: $text-muted;
  }
}

.motion-toggle {
  padding: 0.25rem;
  color: $accent;
  text-decoration: underline;
  text-underline-offset: 4px;
  background: transparent;
  border: 0;
  cursor: pointer;
}
</style>
