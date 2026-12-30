<template>
  <!-- Every moving part is its own layer, drawn once and then only rotated by the
       browser's compositor: no script runs while the watch is going. -->
  <div class="watch" role="img" :aria-label="$t('hero.watch')">
    <svg class="face" viewBox="0 0 600 600">
      <defs>
        <radialGradient id="mv-plate" cx="0.42" cy="0.36" r="0.75">
          <stop offset="0" stop-color="#332c1f" />
          <stop offset="1" stop-color="#1d1912" />
        </radialGradient>
        <radialGradient id="mv-gold" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="140">
          <stop offset="0.72" stop-color="#bb8525" />
          <stop offset="0.88" stop-color="#eecd5c" />
          <stop offset="1" stop-color="#bb8525" />
        </radialGradient>
      </defs>
      <circle cx="300" cy="300" r="297" fill="url(#mv-plate)" stroke="#bb8525" stroke-width="4" />
      <circle cx="300" cy="300" r="250" fill="#15120d" stroke="#4a350f" />
      <path :d="minuteTrack" stroke="#a8a392" stroke-width="1.4" />
      <path :d="hourTrack" stroke="#f3f3e6" stroke-width="5" />
    </svg>

    <svg
      v-for="gear in gears"
      :key="gear.teeth"
      class="gear"
      :style="gear.style"
      :viewBox="`${-gear.size} ${-gear.size} ${2 * gear.size} ${2 * gear.size}`"
    >
      <path :d="gear.path" :fill="gear.fill" fill-rule="evenodd" />
      <circle :r="gear.hub * 0.5" fill="#1d1912" />
      <circle :r="gear.hub * 0.3" fill="#eecd5c" />
    </svg>

    <!-- A new key restarts the hands at the current time -->
    <svg v-for="hand in hands" :key="`${hand.name}-${startedAt}`" class="hand" :style="hand.style" viewBox="0 0 600 600">
      <path :d="hand.path" :fill="hand.fill" stroke="#1d1912" stroke-width="2" />
    </svg>
    <svg class="face" viewBox="0 0 600 600">
      <circle cx="300" cy="300" r="12" fill="#d2a63c" stroke="#1d1912" stroke-width="2" />
      <circle cx="300" cy="300" r="4" fill="#1d1912" />
    </svg>
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useMotion } from '@/composables/useMotion'
import { meshAngle, pitchRadius, wheelPath } from '@/utils/gears'

const RAD = Math.PI / 180
const ticks = (count, inner, outer) =>
  Array.from({ length: count }, (_, i) => {
    const [x, y] = [Math.cos((i * 360 * RAD) / count), Math.sin((i * 360 * RAD) / count)]
    const at = (r) => `${(300 + r * x).toFixed(1)} ${(300 + r * y).toFixed(1)}`
    return `M${at(inner)}L${at(outer)}`
  }).join('')
const minuteTrack = ticks(60, 274, 283)
const hourTrack = ticks(12, 256, 283)

// ---- Gears: one main cog in the centre and two small ones it turns ----------
const MODULE = 5
const MAIN_TEETH = 54
const MAIN_SECONDS = 60 // per turn
const HOVER_TURN = 120 // extra degrees the main cog makes while hovered

const percent = (units) => `${((units / 600) * 100).toFixed(3)}%`

const gears = [
  { teeth: MAIN_TEETH, spokes: 6, fill: 'url(#mv-gold)' },
  { teeth: 22, spokes: 5, fill: '#d2a63c', direction: 35 },
  { teeth: 16, spokes: 4, fill: '#bb8525', direction: 160 }
].map(({ teeth, spokes, fill, direction }) => {
  const small = direction !== undefined
  const radius = pitchRadius(teeth, MODULE)
  const size = radius + MODULE * 2
  const distance = small ? pitchRadius(MAIN_TEETH + teeth, MODULE) : 0
  const x = 300 + distance * Math.cos((direction ?? 0) * RAD)
  const y = 300 + distance * Math.sin((direction ?? 0) * RAD)
  const speed = small ? -MAIN_TEETH / teeth : 1 // so that the teeth stay meshed
  const hub = radius * 0.2
  return {
    teeth, fill, size, hub,
    path: wheelPath(teeth, MODULE, { spokes, rim: radius * 0.1, hub, spokeWidth: radius * 0.1 }),
    style: {
      left: percent(x - size),
      top: percent(y - size),
      width: percent(2 * size),
      '--rest': `${small ? meshAngle(0, MAIN_TEETH, teeth, direction) : 0}deg`,
      '--hover': `${HOVER_TURN * speed}deg`,
      '--turn': `${360 * Math.sign(speed)}deg`,
      '--seconds': `${MAIN_SECONDS / Math.abs(speed)}s`
    }
  }
})

// ---- Hands -------------------------------------------------------------------
const HANDS = [
  { name: 'hour', seconds: 43200, fill: '#f3f3e6', path: 'M294 300L292 188L300 150L308 188L306 300Z' },
  { name: 'minute', seconds: 3600, fill: '#f3f3e6', path: 'M295.5 300L294 104L300 60L306 104L304.5 300Z' },
  // Five small beats per second, like a mechanical watch.
  { name: 'second', seconds: 60, fill: '#eecd5c', easing: 'steps(300)', path: 'M297.5 366L298.5 38H301.5L302.5 366Z' }
]

const { reduced } = useMotion()
const startedAt = ref(Date.now())

const hands = computed(() => {
  const now = new Date(startedAt.value)
  const today = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds() + now.getMilliseconds() / 1000
  return HANDS.map((hand) => ({
    ...hand,
    style: reduced.value
      ? { rotate: `${((Math.floor(today) / hand.seconds) * 360) % 360}deg`, animation: 'none' }
      : {
          animationDuration: `${hand.seconds}s`,
          animationDelay: `${-(today % hand.seconds)}s`,
          animationTimingFunction: hand.easing ?? 'linear'
        }
  }))
})

// Set the hands again after the tab was hidden or the computer slept. With
// reduced motion they are simply moved once per second.
const sync = () => { if (!document.hidden) startedAt.value = Date.now() }
let interval = 0
watch(reduced, (value) => {
  clearInterval(interval)
  sync()
  if (value) interval = setInterval(sync, 1000)
}, { immediate: true })

onMounted(() => document.addEventListener('visibilitychange', sync))
onUnmounted(() => {
  clearInterval(interval)
  document.removeEventListener('visibilitychange', sync)
})
</script>

<style lang="scss" scoped>
.watch {
  position: relative;
  aspect-ratio: 1;
  border-radius: 50%;
  overflow: hidden; // the corners of the turning hands would widen the page
}

.face,
.hand {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

// The endless turn uses `rotate` and the hover spin uses `transform`, so the two
// add up. Every cog gets the same share of both, which keeps the teeth meshed.
.gear {
  position: absolute;
  transform: rotate(var(--rest));
  transition: transform 1.4s ease-in-out;
  animation: turn var(--seconds) linear infinite;
  will-change: rotate, transform;
}

@media (hover: hover) {
  .watch:hover .gear { transform: rotate(calc(var(--rest) + var(--hover))); }
}

.hand {
  animation: hand linear infinite;
  will-change: rotate;
}

@keyframes turn { to { rotate: var(--turn); } }
@keyframes hand { to { rotate: 360deg; } }
</style>
