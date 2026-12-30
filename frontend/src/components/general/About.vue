<script setup>
import { assetUrl } from '@/utils/assetUrl'
import { gearOutline, meshAngle, pitchRadius, spokeWindows } from '@/utils/gears'

// The portrait bezel is a 96-tooth ring driven by a 16-tooth pinion (6:1).
const MODULE = 4
const RING = 96
const PINION = 16
const DIRECTION = 40
const distance = pitchRadius(RING + PINION, MODULE)
const pinionX = distance * Math.cos((DIRECTION * Math.PI) / 180)
const pinionY = distance * Math.sin((DIRECTION * Math.PI) / 180)
const pinionStart = meshAngle(0, RING, PINION, DIRECTION)

const ringPath = gearOutline(RING, MODULE)
const pinionPath = gearOutline(PINION, MODULE) + spokeWindows(4, 9, 21, 5)
</script>

<template>
  <section id="about-me" class="section">
    <div class="section-title"><h2>{{ $t('about.title') }}</h2></div>

    <div class="about-content">
      <div class="portrait">
        <svg viewBox="-204 -204 420 408" aria-hidden="true">
          <g class="spin-ring"><g class="ring"><path :d="ringPath" fill="#bb8525" /></g></g>
          <circle r="180" fill="#1d1912" />
          <g :transform="`translate(${pinionX} ${pinionY}) rotate(${pinionStart})`">
            <g class="spin-pinion"><g class="pinion"><path :d="pinionPath" fill="#eecd5c" fill-rule="evenodd" /></g></g>
          </g>
        </svg>
        <img :src="assetUrl('/me/Me.png')" alt="Alejandro Fonseca Téllez" width="659" height="734" loading="lazy" />
      </div>

      <div class="about-text">
        <p>{{ $t('about.first') }}</p>
        <p>{{ $t('about.second') }}</p>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.about-content {
  display: grid;
  grid-template-columns: minmax(0, 380px) minmax(0, 1fr);
  gap: clamp(2rem, 6vw, 5.5rem);
  align-items: center;

  @include tablet {
    grid-template-columns: minmax(0, 1fr);
  }
}

.portrait {
  position: relative;
  width: 100%;
  max-width: 380px;
  margin: 0 auto;

  svg {
    display: block;
    width: 100%;
  }

  // Centred on the ring, whose centre sits at 204 of the 420-wide viewBox.
  img {
    position: absolute;
    left: calc(204 / 420 * 100%);
    top: 50%;
    width: calc(340 / 420 * 100%);
    height: auto;
    aspect-ratio: 1;
    object-fit: cover;
    object-position: 50% 12%;
    border-radius: 50%;
    transform: translate(-50%, -50%);
  }
}

// 6:1 durations and matching step counts keep the teeth engaged on every tick.
.ring { animation: turn 192s steps(960) infinite; }
.pinion { animation: turn 32s steps(160) infinite reverse; }

// Extra spin on hover, geared 6:1 like the rest so the teeth stay meshed.
.spin-ring,
.spin-pinion { transition: transform $spin; }

@media (hover: hover) {
  .portrait:hover {
    .spin-ring { transform: rotate(45deg); }
    .spin-pinion { transform: rotate(-270deg); }
  }
}

@keyframes turn {
  to { transform: rotate(360deg); }
}

.about-text {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  max-width: 66ch;
  font-size: 1.15rem;
  line-height: 1.7;
}
</style>
