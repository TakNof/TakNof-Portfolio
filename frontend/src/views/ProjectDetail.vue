<template>
  <LoadState v-if="status === 'loading' || status === 'error'" class="page-state" :status="status" what="project" @retry="loadProject()" />

  <div v-else-if="status === 'missing'" class="page-state">
    <h1>{{ $t('detail.missing') }}</h1>
    <router-link :to="localePath('/#projects')" class="btn">{{ $t('detail.seeAll') }}</router-link>
  </div>

  <div v-else class="project-detail">
    <div class="project-media">
      <router-link :to="localePath('/#projects')" class="btn return-btn">{{ $t('detail.back') }}</router-link>

      <h1 class="project-title">{{ projectInfo.title }}</h1>

      <div class="project-summary">
        <div v-if="projectInfo.video || projectInfo.image" class="project-preview-wrapper">
          <!-- v-if handles the check for undefined or empty strings -->
          <video
            v-if="projectInfo.video"
            ref="videoRef"
            :src="assetUrl(projectInfo.video)"
            autoplay
            loop
            muted
            playsinline
            controls
            @loadedmetadata="onVideoReady"
          ></video>
          <img
            v-else-if="projectInfo.image"
            :src="assetUrl(projectInfo.image)"
            :alt="projectInfo.title"
          />
        </div>

        <div class="project-meta">
          <a v-if="projectLink" :href="projectLink.href" class="btn btn-primary project-link" target="_blank" rel="noopener">
            {{ $t('detail.visit') }}
            <span class="project-link-host">{{ projectLink.host }}</span>
            <span class="visually-hidden">{{ $t('detail.newTab') }}</span>
          </a>

          <span class="project-date">{{ projectInfo.date }}</span>
          <span class="project-status">{{ $t('detail.status', { status: statusName }) }}</span>
          <div class="project-tech">
              <div v-if="projectInfo.skills && projectInfo.skills.length" class="skills_stack">
                <span
                  v-for="skill in projectInfo.skills"
                  :key="skill.id || skill.name"
                  class="tag"
                >
                  {{ skill.name }}
                </span>
              </div>

              <div v-if="projectInfo.techs && projectInfo.techs.length" class="techs_stack">
                <span
                  v-for="tech in projectInfo.techs"
                  :key="tech.id || tech.name"
                  class="tag-tech"
                >
                  {{ tech.name }}
                </span>
              </div>
          </div>
        </div>
      </div>
    </div>

    <div class="project-info">
      <div class="project-short-desc">
        <div class="detail-title">
          <h2>{{ $t('detail.overview') }}</h2>
        </div>

        <p class="lead" v-if="projectInfo.shortDesc">{{ projectInfo.shortDesc }}</p>
      </div>

      <div id="project-details" ref="detailsRef" class="info-layout">
        <nav v-if="infoBlocks.some((block) => block.title)" class="content-nav" :aria-label="$t('detail.contentsLabel')">
          <h2 class="content-nav-title">{{ $t('detail.contents') }}</h2>
          <ol class="content-nav-list">
            <template v-for="(block, index) in infoBlocks" :key="`nav-${block.id || index}`">
              <li v-if="block.title">
                <a :href="`#detail-section-${index}`">{{ block.title }}</a>
              </li>
            </template>
          </ol>
        </nav>

        <div class="info-blocks">
          <!-- One block per row in projectInfo.details, alternating media side -->
          <article
            v-for="(block, index) in infoBlocks"
            :id="`detail-section-${index}`"
            :key="block.id || index"
            class="info-block"
            :class="{ 'has-media': block.hasMedia, flip: block.flip }"
          >
            <div class="info-text">
              <h3 v-if="block.title">{{ block.title }}</h3>
              <p>{{ block.info }}</p>
            </div>

            <div
              v-if="block.hasMedia"
              class="info-media"
              role="button"
              tabindex="0"
              :aria-label="$t('detail.expand', { title: block.title || $t('detail.media') })"
              @click="openMedia(block)"
              @keydown.enter.prevent="openMedia(block)"
              @keydown.space.prevent="openMedia(block)"
            >
              <video
                v-if="block.type === 'video'"
                :src="assetUrl(block.url)"
                controls
                playsinline
                preload="metadata"
              ></video>
              <img
                v-else
                :src="assetUrl(block.url)"
                :alt="block.title || projectInfo.title"
                loading="lazy"
              />
            </div>
          </article>

          <p v-if="infoBlocks.length === 0" class="no-details">
            {{ $t('detail.empty') }}
          </p>
        </div>
      </div>

      <!-- Points to the write-up below until the visitor gets there -->
      <transition name="modal-fade">
        <div v-if="showCue" class="details-cue">
          <a href="#project-details">
            {{ $t('detail.cue') }}
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7" /></svg>
          </a>
        </div>
      </transition>

      <transition name="modal-fade">
        <div
          v-if="expandedMedia"
          class="media-modal"
          role="dialog"
          aria-modal="true"
          :aria-label="expandedMedia.title || $t('detail.expandedMedia')"
          @click.self="closeMedia"
        >
          <button class="media-modal-close" type="button" :aria-label="$t('detail.closeMedia')" @click="closeMedia">
            &times;
          </button>
          <div class="media-modal-content">
            <video
              v-if="expandedMedia.type === 'video'"
              :src="assetUrl(expandedMedia.url)"
              controls
              autoplay
              playsinline
            ></video>
            <img
              v-else
              :src="assetUrl(expandedMedia.url)"
              :alt="expandedMedia.title || projectInfo.title"
            />
            <p v-if="expandedMedia.title" class="media-modal-title">{{ expandedMedia.title }}</p>
          </div>
        </div>
      </transition>
    </div>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted, inject, ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import { localePath } from '@/utils/i18n'
import { assetUrl } from '@/utils/assetUrl'

import LoadState from '@/components/specific/LoadState.vue'

const api = inject("api");
const endpoints = inject('endpoints');

const route = useRoute()
const { locale, t, te } = useI18n()

const videoRef = ref(null)
const PREVIEW_VOLUME = 0.30

// Runs once the video's metadata is ready: keep the preview quiet.
const onVideoReady = () => {
  if (videoRef.value) videoRef.value.volume = PREVIEW_VOLUME
}

// The video autoplays muted (browser policy). On the first real interaction
// anywhere on the page, unmute it at a low volume so the demo audio fades in
// instead of jump-scaring the visitor.
const enableSound = () => {
  const video = videoRef.value
  if (video) {
    video.volume = PREVIEW_VOLUME
    video.muted = false
  }
  removeGestureListeners()
}

const gestureEvents = ['pointerdown', 'keydown', 'wheel', 'touchstart']
const removeGestureListeners = () => {
  gestureEvents.forEach((e) => window.removeEventListener(e, enableSound))
}

const projectId = route.params.id
const projectInfo = ref({})
const status = ref('loading') // loading | ready | missing | error
const expandedMedia = ref(null)

// A status without a translation is shown as written in the database.
const statusName = computed(() => {
  const key = `detail.statuses.${projectInfo.value.status}`
  return te(key, 'en') ? t(key) : projectInfo.value.status
})

const openMedia = (block) => {
  expandedMedia.value = block
  document.body.classList.add('media-modal-open')
}

const closeMedia = () => {
  expandedMedia.value = null
  document.body.classList.remove('media-modal-open')
}

const handleModalKeydown = (event) => {
  if (event.key === 'Escape' && expandedMedia.value) closeMedia()
}

// The project's `link` column: a playable demo, a showcase or any page to visit.
// "itch.io/game" works as well as "https://itch.io/game"; anything that is not a
// web address shows no button.
const projectLink = computed(() => {
  const link = projectInfo.value.link?.trim()
  if (!link) return null
  try {
    const url = new URL(/^[a-z][a-z\d+.-]*:/i.test(link) ? link : `https://${link}`)
    if (!/^https?:$/.test(url.protocol)) return null
    return { href: url.href, host: url.hostname.replace(/^www\./, '') }
  } catch {
    return null
  }
})

// Detail rows -> render blocks. Media blocks alternate sides: the 1st keeps the
// media on the right, the 2nd flips it to the left, and so on.
const infoBlocks = computed(() => {
  const rows = projectInfo.value?.details ?? []
  let mediaSeen = 0
  return rows.map((row) => {
    const hasMedia = Boolean(row.url)
    const flip = hasMedia && mediaSeen++ % 2 === 1
    return { ...row, hasMedia, flip }
  })
})

const detailsRef = ref(null)
const detailsReached = ref(true)
const showCue = computed(() => infoBlocks.value.length > 0 && !detailsReached.value)

let detailsObserver = null
watch(detailsRef, (el) => {
  detailsObserver?.disconnect()
  if (!el) return
  // Reached once the details fill the bottom third of the screen, or are above it.
  detailsObserver = new IntersectionObserver(([entry]) => {
    detailsReached.value = entry.isIntersecting || entry.boundingClientRect.top < 0
  }, { rootMargin: '0px 0px -33% 0px' })
  detailsObserver.observe(el)
})

onMounted(() =>{
  loadProject();
  window.addEventListener('keydown', handleModalKeydown)
  gestureEvents.forEach((e) =>
    window.addEventListener(e, enableSound, { passive: true })
  )
})

onUnmounted(() => {
  detailsObserver?.disconnect()
  removeGestureListeners()
  window.removeEventListener('keydown', handleModalKeydown)
  document.body.classList.remove('media-modal-open')
})

// Changing the language swaps the texts in place, without a loading screen.
watch(locale, () => loadProject(status.value === 'ready'))

async function loadProject(inPlace = false){
  const language = locale.value
  if (!inPlace) status.value = 'loading'
  try {
    const response = await api.get(`${endpoints.PROJECTS}${projectId}`)
    if (language !== locale.value) return
    projectInfo.value = response.data;
    status.value = 'ready'
  } catch (error) {
    console.error(`Error fetching project with id: ${projectId}`, error);
    if (language !== locale.value) return
    status.value = error.response?.status === 404 ? 'missing' : 'error'
  }
}
</script>

<style lang="scss" scoped>
.page-state {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1.5rem;
  min-height: 50vh;
  padding: 4rem 0;
}

.project-detail {
  display: flex;
  flex-direction: column;
  gap: clamp(2.5rem, 6vw, 4.5rem);
  padding: 2rem 0 5rem;
}

.project-media {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.return-btn { align-self: flex-start; }

.project-title { font-size: clamp(2.2rem, 5vw, 4rem); }

// The preview shares its row with the facts, so the write-up starts on the first
// screen instead of below a full-width video.
.project-summary {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.5rem clamp(1.5rem, 3vw, 2.5rem);

  &:has(.project-preview-wrapper) {
    grid-template-columns: minmax(0, 1.7fr) minmax(280px, 1fr);

    @include tablet { grid-template-columns: minmax(0, 1fr); }
  }
}

.project-preview-wrapper {
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  background: #000;
  border: 1px solid $gold-deep;
  border-radius: $radius;

  video,
  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
}

.project-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  align-content: start;
  gap: 1rem 2rem;
}

.project-link {
  flex-direction: column;
  gap: 0.3rem;
  width: calc(100% - 16px);
  max-width: 440px;
  padding: 1.15rem 1.5rem;
  font-size: 1.5rem;
  // A second border set off from the button, like the bezel around a dial.
  border: 2px solid $gold-light;
  outline: 3px double $gold;
  outline-offset: 5px;
  margin: 8px 8px 1rem;
  @include beat(background-color, border-color, outline-color, outline-offset);

  &:hover {
    outline-color: $gold-light;
    outline-offset: 2px;
  }

  &:focus-visible { outline: 3px solid $text-primary; }
}

.project-link-host {
  font-size: 1rem;
  font-weight: 400;
  overflow-wrap: anywhere;
}

.project-status { color: $accent; }

.project-tech {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  width: 100%;
}

.skills_stack,
.techs_stack { @include tag-list; }

.project-info {
  display: flex;
  flex-direction: column;
  gap: 3rem;
}

.detail-title {
  padding-bottom: 1rem;
  margin-bottom: 1.5rem;
  border-bottom: 1px solid $line;
}

.lead {
  max-width: 68ch;
  font-size: 1.25rem;
}

.info-layout {
  display: grid;
  grid-template-columns: minmax(10rem, 15rem) minmax(0, 1fr);
  align-items: start;
  gap: clamp(2rem, 5vw, 4rem);

  // Without a contents list the blocks use the full width.
  &:not(:has(.content-nav)) { grid-template-columns: minmax(0, 1fr); }

  @include tablet { grid-template-columns: minmax(0, 1fr); }
}

.content-nav {
  position: sticky;
  top: calc(#{$header-height} + 1.5rem);
  // A long list scrolls by itself instead of running off the screen.
  max-height: calc(100svh - #{$header-height} - 3rem);
  overflow-y: auto;
  scrollbar-width: thin;

  @include tablet {
    position: static;
    max-height: none;
  }
}

.content-nav-title {
  margin-bottom: 0.9rem;
  font-size: 1.3rem;
}

.content-nav-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding-left: 1.75rem; // room for two-digit numbers
  font-size: 1rem;

  a {
    line-height: 1.35;
    @include beat(color);

    &:hover { color: $gold-light; }
  }
}

.info-blocks {
  display: flex;
  flex-direction: column;
  gap: 4rem;
}

.info-text {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;

  p {
    max-width: 68ch;
    white-space: pre-line;
  }
}

.info-block.has-media {
  display: flex;
  align-items: center;
  gap: 2.5rem;

  .info-text,
  .info-media {
    flex: 1 1 0;
    min-width: 0;
  }

  &.flip { flex-direction: row-reverse; }

  @include tablet {
    &,
    &.flip {
      flex-direction: column;
      align-items: stretch;
      gap: 1.5rem;
    }

    .info-text,
    .info-media { flex: none; }
  }
}

.info-media {
  aspect-ratio: 16 / 9;
  overflow: hidden;
  background: #000;
  border: 1px solid $line-strong;
  border-radius: $radius;
  cursor: zoom-in;
  @include beat(border-color);

  &:hover { border-color: $gold-light; }

  img,
  video {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.details-cue {
  position: fixed;
  inset: auto 0 0;
  z-index: 20;
  display: flex;
  justify-content: center;
  padding: 5rem 1rem 1.25rem;
  // A pool of gold light at the foot of the screen, over the fade.
  background:
    radial-gradient(ellipse 45% 85% at 50% 100%, rgba($gold-light, 0.3), transparent),
    linear-gradient(to top, $bg-main calc(100% - 4.5rem), transparent);
  pointer-events: none; // only the link itself can be clicked

  // Above the contact bar, which sits at the bottom on small screens.
  @include tablet { padding-bottom: 5.25rem; }

  a {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    padding: 0.6rem 1.25rem;
    font-size: 1.25rem;
    color: $gold-light;
    background: $bg-main;
    border-radius: $radius;
    box-shadow: 0 0 32px 2px rgba($gold-light, 0.45);
    pointer-events: auto;
    @include beat(color, box-shadow);

    &:hover {
      color: $text-primary;
      box-shadow: 0 0 44px 6px rgba($gold-light, 0.65);
    }
  }

  svg {
    width: 22px;
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
}

.media-modal {
  position: fixed;
  inset: 0;
  z-index: 150;
  display: grid;
  place-items: center;
  padding: 1rem;
  background: rgba(0, 0, 0, 0.88);
}

.modal-fade-enter-active,
.modal-fade-leave-active { transition: opacity 0.25s $ease-beat; }
.modal-fade-enter-from,
.modal-fade-leave-to { opacity: 0; }

.media-modal-content {
  width: min(92vw, 1200px);
  overflow: hidden;
  background: $bg-plate;
  border: 1px solid $gold-deep;
  border-radius: $radius;

  img,
  video {
    display: block;
    width: 100%;
    max-height: 82vh;
    object-fit: contain;
  }
}

.media-modal-close {
  position: fixed;
  top: 1rem;
  right: 1rem;
  z-index: 1;
  width: 48px;
  height: 48px;
  font-size: 1.75rem;
  line-height: 1;
  color: $gold-light;
  background: $bg-main;
  border: 1px solid $gold;
  border-radius: 50%;
  cursor: pointer;
}

.media-modal-title {
  padding: 0.75rem 1rem;
  text-align: center;
}

.no-details { color: $text-muted; }

:global(body.media-modal-open) { overflow: hidden; }
</style>
