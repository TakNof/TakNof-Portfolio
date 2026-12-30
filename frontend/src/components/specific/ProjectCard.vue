<template>
  <article class="project-card" @mouseenter="isHovered = true" @mouseleave="isHovered = false">
    <div class="media">
      <img v-if="project.image" :src="thumbUrl(project.image)" alt="" loading="lazy" decoding="async" @error="useOriginal($event, project.image)" />
      <video
        v-if="isHovered && project.video"
        :src="clipUrl(project.video)"
        muted
        autoplay
        loop
        playsinline
        aria-hidden="true"
        @error="useOriginal($event, project.video)"
      ></video>
    </div>

    <div class="card-content">
      <p class="category">{{ project.category?.name ?? project.category }}</p>
      <h3>
        <!-- The link stretches over the whole card -->
        <router-link :to="localePath(`/project/${project.id}`)">{{ project.title }}</router-link>
      </h3>
      <p class="short-desc">{{ project.shortDesc }}</p>

      <ul v-if="project.techs?.length" class="tags" :aria-label="$t('projects.techs')">
        <li v-for="tech in project.techs" :key="tech.id || tech.name" class="tag-tech">{{ tech.name }}</li>
      </ul>
      <ul v-if="project.skills?.length" class="tags" :aria-label="$t('projects.skills')">
        <li v-for="skill in project.skills" :key="skill.id || skill.name" class="tag">{{ skill.name }}</li>
      </ul>
    </div>
  </article>
</template>

<script setup>
import { ref } from 'vue'
import { localePath } from '@/utils/i18n'
import { clipUrl, thumbUrl, useOriginal } from '@/utils/assetUrl'

defineProps({
  project: { type: Object, required: true }
})

const isHovered = ref(false)
</script>

<style lang="scss" scoped>
.project-card {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
  background: $bg-plate;
  border: 1px solid $line;
  border-radius: $radius;
  @include beat(border-color, background-color);

  &:hover,
  &:focus-within {
    border-color: $gold;
    background: $bg-raised;
  }
}

.media {
  position: relative;
  aspect-ratio: 16 / 9;
  background: #000;

  img,
  video {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  video { animation: fade-in 0.35s ease-in-out; }
}

@keyframes fade-in {
  from { opacity: 0; }
}

.card-content {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  gap: 0.6rem;
  padding: 1.4rem;
}

.category {
  font-size: 0.95rem;
  color: $gold;
}

h3 a {
  &::after {
    content: '';
    position: absolute;
    inset: 0;
  }

  &:focus-visible {
    outline: none;

    &::after {
      outline: 2px solid $accent;
      outline-offset: -3px;
    }
  }
}

.short-desc {
  flex-grow: 1;
  margin-bottom: 0.4rem;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.tags { @include tag-list; }
</style>
