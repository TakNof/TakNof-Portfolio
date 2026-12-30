<template>
  <section v-if="count" class="cog-carousel" :aria-roledescription="$t('carousel.type')" :aria-label="$t('carousel.label')">
    <div ref="stageRef" class="stage">
      <!-- Each moving part is its own layer, drawn once and then only rotated -->
      <div class="cog" aria-hidden="true" @mouseenter="nudge" @mouseleave="nudge">
        <!-- Main cog: the slides are bolted to it -->
        <svg ref="ringRef" viewBox="-360 -360 720 720">
          <defs>
            <radialGradient id="cc-gold" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="348">
              <stop offset="0.78" stop-color="#bb8525" />
              <stop offset="0.9" stop-color="#eecd5c" />
              <stop offset="1" stop-color="#bb8525" />
            </radialGradient>
          </defs>
          <circle r="300" fill="#15120d" />
          <path :d="ringPath" fill="url(#cc-gold)" fill-rule="evenodd" />
          <circle r="312" fill="none" stroke="#4a350f" stroke-width="1.5" />
          <g v-for="slot in SLOTS" :key="slot" :transform="`rotate(${slot * STEP})`">
            <path d="M304 -44H354V44H304Z" fill="#3a3223" stroke="#d2a63c" stroke-width="2" />
            <circle v-for="y in [-28, 28]" :key="y" cx="327" :cy="y" r="6" fill="#eecd5c" stroke="#4a350f" />
          </g>
        </svg>

        <!-- Driver: always turning, but toothed on one side only, so it moves
             the main cog by one slide per turn and lets it rest in between -->
        <svg ref="driverRef" class="driver" viewBox="-160 -160 320 320">
          <path :d="driverPath" fill="#bb8525" fill-rule="evenodd" />
          <circle r="118" fill="none" stroke="#6e4e16" stroke-width="2" />
          <circle r="14" fill="#eecd5c" />
          <circle r="8" fill="#eecd5c" />
        </svg>
      </div>

      <div
        v-for="slide in slides"
        :key="slide.position"
        :ref="(el) => (el ? slotEls.set(slide.position, el) : slotEls.delete(slide.position))"
        class="slot"
      >
        <router-link
          :to="localePath(`/project/${slide.project.id}`)"
          class="slide"
          :class="{ active: slide.active }"
          :inert="!slide.active"
          :aria-hidden="!slide.active"
        >
          <div class="media">
            <img
              v-if="slide.project.image"
              :src="thumbUrl(slide.project.image)"
              alt=""
              decoding="async"
              draggable="false"
              @error="useOriginal($event, slide.project.image)"
            />
            <GearIcon v-else class="no-picture" />
            <video
              v-if="slide.active && visible && slide.project.video && videosOn"
              ref="videoRefs"
              :src="clipUrl(slide.project.video)"
              :class="{ started: videoStarted }"
              preload="auto"
              loop
              muted
              playsinline
              aria-hidden="true"
              @canplay="playVideo($event.currentTarget)"
              @playing="videoStarted = true"
              @pause="playVideo($event.currentTarget)"
              @error="useOriginal($event, slide.project.video)"
            ></video>
          </div>
          <div class="plate">
            <p class="category">{{ slide.project.category?.name || $t('carousel.project') }}</p>
            <h2>{{ slide.project.title }}</h2>
            <p class="desc">{{ slide.project.shortDesc }}</p>
          </div>
        </router-link>
      </div>
    </div>

    <div v-if="count > 1" class="controls">
      <button type="button" :aria-label="$t('carousel.previous')" @click="go(-1)">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
      </button>
      <button type="button" :aria-label="$t(playing ? 'carousel.pause' : 'carousel.play')" @click="togglePlaying">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="playing ? 'M9 5V19M15 5V19' : 'M8 5L19 12L8 19Z'" /></svg>
      </button>
      <button type="button" :aria-label="$t('carousel.next')" @click="go(1)">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
      </button>
      <span class="count">{{ $t('carousel.count', { n: mod(step, count) + 1, total: count }) }}</span>
    </div>
  </section>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import GearIcon from '@/components/clockwork/GearIcon.vue'
import { useMotion } from '@/composables/useMotion'
import { localePath } from '@/utils/i18n'
import { clipUrl, thumbUrl, useOriginal } from '@/utils/assetUrl'
import { gearOutline, internalTeeth, sectorGear, spokeWindows } from '@/utils/gears'

const props = defineProps({
  projects: { type: Array, default: () => [] }
})

const { stopped } = useMotion()
const count = computed(() => props.projects.length)
const mod = (a, n) => ((a % n) + n) % n

// ---- Geometry -------------------------------------------------------------
const SLOTS = 4
const STEP = 360 / SLOTS
const MODULE = 12
const RING_TEETH = 48 // 12 teeth per slide
const DRIVER_TEETH = 24 // tooth pitch of a full gear; only 7 teeth are kept

// Inside a ring this size a tooth stays engaged for about 45 degrees either side
// of the contact point, so 7 teeth (90 degrees apart in all) push for 180
// degrees: exactly one slide, then they are clear of the cog. The driver touches
// the ring at 3 o'clock, where the ring has a gap at rest, ready for the middle
// tooth halfway through a push.
const rotatePath = (d, degrees) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => {
  const [c, s] = [Math.cos(degrees * Math.PI / 180), Math.sin(degrees * Math.PI / 180)]
  return `${(x * c - y * s).toFixed(2)} ${(x * s + y * c).toFixed(2)}`
})
const ringPath = gearOutline(60, 11.2) + rotatePath(internalTeeth(RING_TEETH, MODULE), 180 / RING_TEETH)
const driverPath = sectorGear(DRIVER_TEETH, MODULE, 7) + spokeWindows(5, 34, 104, 16)

// ---- Motion ---------------------------------------------------------------
// One number drives everything: how many turns the driver has made. During the
// first half of a turn its bare rim passes the main cog; during the second half
// its teeth push the cog forward by one slide.
const FREE = 1 - RING_TEETH / SLOTS / DRIVER_TEETH
const FREE_SPEED = FREE / 10 // turns per second: slides rest for 10 s
const PUSH_MS = 1700 // and ease in and out of each change

const stageRef = ref(null)
const ringRef = ref(null)
const driverRef = ref(null)
const slotEls = new Map() // slide position -> element

const step = ref(0) // slide locked in front (keeps counting, never wraps)
const playing = ref(!stopped.value)
// "Stop animations" also turns the clips off, until the visitor uses the carousel's
// own buttons: whoever asks for a slide gets its clip.
const videosOn = ref(!stopped.value)
watch(stopped, (value) => {
  playing.value = !value
  videosOn.value = !value
})
const togglePlaying = () => {
  playing.value = !playing.value
  videosOn.value = true
}

// The demo clip of the front slide is created once the slide has locked in place,
// so loading it never disturbs the swing. Until it plays, the picture shows.
const videoRefs = ref([])
const videoStarted = ref(false)
const settled = ref(true)
const visible = ref(false)
const playVideo = (video) => {
  // Rejects harmlessly if the slide leaves before playback begins.
  if (video?.isConnected && settled.value && !document.hidden) video.play().catch(() => {})
}
// Browsers pause clips in hidden tabs and do not always resume them.
const resumeVideo = () => playVideo(videoRefs.value[0])
watch([() => videoRefs.value[0], settled], ([video], [previous]) => {
  if (video !== previous) videoStarted.value = false
  if (!video) return
  if (settled.value) playVideo(video)
  else video.pause()
}, { flush: 'post' })

let turns = 0
let speed = 0
let kick = 0
let tween = null // { from, to, start, ms } while a slide is changing

const cogPosition = (t) => {
  const whole = Math.floor(t)
  return whole + Math.max(0, t - whole - FREE) / (1 - FREE)
}

// Only the front slide and its two neighbours exist. They are swapped when a
// slide has arrived, never during a swing.
const slides = computed(() =>
  (count.value > 1 ? [-1, 0, 1] : [0]).map((offset) => ({
    position: step.value + offset,
    project: props.projects[mod(step.value + offset, count.value)],
    active: offset === 0
  }))
)

function render() {
  if (!ringRef.value) return
  const position = cogPosition(turns)
  // The sector's middle must face the ring halfway through the push.
  const driverAngle = ((1 + FREE) / 2 - turns) * 360

  ringRef.value.style.transform = `rotate(${(-position * STEP) % 360}deg)`
  driverRef.value.style.transform = `rotate(${driverAngle % 360}deg)`
  for (const [at, el] of slotEls) {
    el.style.transform = `rotate(calc(var(--front) + ${(at - position) * STEP}deg))`
  }

  const arrived = Math.trunc(position - step.value)
  if (arrived) step.value += arrived
}
watch(slides, render, { flush: 'post' })

let frame = 0
let last = 0

function tick(now) {
  const dt = Math.min(0.05, (now - last) / 1000)
  last = now

  if (tween) {
    const p = Math.min(1, (now - tween.start) / tween.ms)
    const eased = (1 - Math.cos(p * Math.PI)) / 2 // ease-in-out
    turns = tween.from + (tween.to - tween.from) * eased
    if (p === 1) {
      turns = tween.to // exactly: a rounding error would read as "not there yet"
      tween = null
    }
  } else {
    speed += ((playing.value ? FREE_SPEED : 0) - speed) * Math.min(1, dt * 12)
    kick *= Math.exp(-dt * 4)
    turns += (speed + kick) * dt
    // The teeth have reached the cog. Once begun, a change always completes, so a
    // pause never strands a slide halfway.
    if (turns - Math.floor(turns) >= FREE) {
      tween = { from: turns, to: Math.floor(turns) + 1, start: now, ms: PUSH_MS }
      speed = kick = 0
    }
  }
  render()
  settled.value = !tween && turns - Math.floor(turns) < FREE
  frame = requestAnimationFrame(tick)
}

const run = () => {
  cancelAnimationFrame(frame)
  if (!visible.value || count.value < 2) return
  last = performance.now()
  frame = requestAnimationFrame(tick)
}

function go(direction) {
  videosOn.value = true
  const base = Math.floor(tween ? tween.to : turns)
  // Just past the start of a turn: a full rest before the next change.
  const to = base + direction + 0.02
  if (stopped.value) {
    turns = to
    render()
  } else {
    tween = { from: turns, to, start: performance.now(), ms: 1200 }
  }
}

// Touching the mechanism gives the free-running gears a little spin.
const nudge = () => {
  if (!stopped.value) kick = 0.55
}

let observer = null
watch(stageRef, (stage) => {
  observer?.disconnect()
  if (!stage) return
  render()
  observer = new IntersectionObserver(([entry]) => {
    visible.value = entry.intersectionRatio >= 0.15
    run()
  }, { threshold: 0.15 })
  observer.observe(stage)
}, { flush: 'post' })
watch(count, run)

onMounted(() => {
  render()
  document.addEventListener('visibilitychange', resumeVideo)
})
onUnmounted(() => {
  document.removeEventListener('visibilitychange', resumeVideo)
  cancelAnimationFrame(frame)
  observer?.disconnect()
})
</script>

<style lang="scss" scoped>
.cog-carousel {
  container-type: inline-size;
  background: $bg-plate;
  border: 1px solid $gold-deep;
  border-radius: $radius;
}

// --u is one drawing unit; everything scales from it. The cog's centre sits on
// the left edge, so exactly half of it shows, and slides lock at 3 o'clock.
.stage {
  --u: calc(100cqw / 1222);
  --cog: var(--u); // one unit of the 720-unit cog
  --cx: 0px;
  --cy: 50%;
  --front: 0deg;
  --w: calc(850 * var(--u));
  --h: calc(478 * var(--u));
  position: relative;
  // The whole half-cog (and none of the waiting slides), unless the window is too
  // short for it.
  height: min(703 * var(--u), max(100svh - 150px, 520 * var(--u)));
  overflow: hidden;
}

.cog {
  position: absolute;
  left: calc(var(--cx) - 360 * var(--cog));
  top: calc(var(--cy) - 360 * var(--cog));
  width: calc(720 * var(--cog));
  height: calc(720 * var(--cog));
  border-radius: 50%;
  transform: rotate(var(--front));

  svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    will-change: transform;
  }

  // Centred 144 units from the middle of the cog (the difference in radii).
  .driver {
    inset: calc(200 * var(--cog)) auto auto calc(344 * var(--cog));
    width: calc(320 * var(--cog));
    height: calc(320 * var(--cog));
  }
}

.slot {
  position: absolute;
  left: var(--cx);
  top: var(--cy);
  width: 0;
  height: 0;
  will-change: transform;
}

.slide {
  position: absolute;
  left: calc(352 * var(--cog));
  top: calc(var(--h) / -2);
  width: var(--w);
  height: var(--h);
  overflow: hidden;
  background: #000;
  border: 2px solid $gold-deep;
  border-radius: $radius;
  @include beat(border-color);

  &.active:hover { border-color: $gold-light; }
  &:focus-visible { outline-offset: -6px; }
}

.media {
  position: absolute;
  inset: 0;

  img,
  video {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.no-picture {
  position: absolute;
  inset: 0;
  width: 34%;
  height: auto;
  margin: 6% auto auto;
  color: $gold-deep;
}

video {
  opacity: 0;
  transition: opacity 0.4s ease-in-out;

  &.started { opacity: 1; }
}

.plate {
  position: absolute;
  inset: auto 0 0;
  padding: 4rem 1.5rem 1.25rem;
  background: linear-gradient(to top, rgba($bg-main, 0.94) 45%, transparent);

  h2 { font-size: clamp(1.4rem, 3cqw, 2.1rem); }
}

.category { color: $gold; }

.desc {
  margin-top: 0.35rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.controls {
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.6rem 1rem;
  border-top: 1px solid $line;

  button {
    @include flex-center;
    width: 44px;
    height: 44px;
    color: $gold;
    background: transparent;
    border: 0;
    border-radius: 50%;
    cursor: pointer;
    @include beat(color, background-color);

    &:hover {
      color: $gold-light;
      background: rgba($gold, 0.12);
    }
  }

  svg {
    width: 24px;
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    stroke-linejoin: round;
  }
}

.count {
  margin-left: auto;
  font-variant-numeric: tabular-nums;
}

@container (max-width: 900px) {
  .desc { display: none; }
}

// Portrait: the same machine turned a quarter, half the cog hanging from the top
// edge and the slide at 6 o'clock.
@container (max-width: 620px) {
  .stage {
    --u: calc(100cqw / 430);
    --cog: calc(var(--u) * 0.61);
    --cx: 50%;
    --cy: 0px;
    --front: 90deg;
    --w: calc(390 * var(--u));
    // The picture, plus room for a two-line title and description.
    --h: calc(var(--w) * 9 / 16 + 178px);
    height: calc(352 * var(--cog) + var(--h) + 18 * var(--u));
  }

  .slide {
    left: calc(352 * var(--cog) + (var(--h) - var(--w)) / 2);
    transform: rotate(-90deg);
  }

  .media {
    inset: 0 0 auto;
    height: calc(var(--w) * 9 / 16);
  }

  .plate {
    padding: 0.75rem 1rem;
    top: calc(var(--w) * 9 / 16);
    background: $bg-raised;
  }

  .desc { display: -webkit-box; }
}
</style>
