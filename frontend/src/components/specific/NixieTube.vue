<template>
  <!-- A glass tube with a stack of wire digits, one of them glowing -->
  <svg class="nixie" :class="{ lit: DIGITS[digit] }" viewBox="0 0 44 70" aria-hidden="true">
    <path class="glass" d="M5 69V23C5 11 13 7 19 6L22 1L25 6C31 7 39 11 39 23V69Z" />
    <path class="mesh" d="M12 14V62M17 10V62M22 9V62M27 10V62M32 14V62M6 24H38M6 36H38M6 48H38" />
    <g transform="translate(12 22)">
      <path class="unlit" :d="DIGITS[8] + DIGITS[4]" />
      <template v-if="DIGITS[digit]">
        <path class="halo" :d="DIGITS[digit]" />
        <path class="wire" :d="DIGITS[digit]" />
        <path class="core" :d="DIGITS[digit]" />
      </template>
    </g>
    <path class="shine" d="M10 58V25C10 18 13 14 17 12" />
    <path class="base" d="M3 62H41V70H3Z" />
  </svg>
</template>

<script setup>
// Digits as single wires on a 20 x 32 box, like the cathodes of a real tube.
const DIGITS = [
  'M10 0C3 0 0 7 0 16S3 32 10 32S20 25 20 16S17 0 10 0Z',
  'M4 6L11 0V32',
  'M1 8C1 3 5 0 10 0S19 3 19 9C19 17 1 23 0 32H20',
  'M1 4C3 1 6 0 10 0C15 0 18 3 18 8S15 15 9 15C16 15 20 18 20 23.5S16 32 10 32C5 32 2 30 0 27',
  'M15 32V0L0 22H20',
  'M18 0H4L2 14C4 12 7 11 10 11C16 11 20 15 20 21.5S16 32 10 32C5 32 2 30 0 27',
  'M17 1C7 3 0 12 0 22C0 28 4 32 10 32S20 28 20 22S16 12 10 12S0 16 0 22',
  'M0 0H20C13 10 9 20 8 32',
  'M10 15C5 15 2 12 2 7.5S5 0 10 0S18 3 18 7.5S15 15 10 15C4 15 0 18.5 0 23.5S4 32 10 32S20 29 20 23.5S16 15 10 15Z',
  'M3 31C13 29 20 20 20 10C20 4 16 0 10 0S0 4 0 10S4 20 10 20S20 16 20 10'
]

defineProps({
  digit: { type: String, default: '' } // '0' to '9'; anything else leaves the tube dark
})
</script>

<style lang="scss" scoped>
.nixie {
  display: block;
  width: 44px;
  height: 70px;
  // The gas lights the inside of the glass. A plain gradient: no blur filters,
  // which would be slow with thirty tubes on screen.


  &.lit { background: radial-gradient(closest-side, rgba($nixie, 0.42), rgba($nixie, 0.12) 60%, transparent); }
}

path {
  fill: none;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.glass {
  fill: rgba($text-primary, 0.03);
  stroke: rgba($text-primary, 0.28);
}

.mesh { stroke: rgba($text-primary, 0.07); stroke-width: 0.6; }
.unlit { stroke: rgba($text-primary, 0.1); }
.halo { stroke: rgba($nixie, 0.35); stroke-width: 7; }
.wire { stroke: $nixie; stroke-width: 3.2; }
.core { stroke: #f3f3e6; stroke-width: 1.3; }
.shine { stroke: rgba($text-primary, 0.22); stroke-width: 1.5; }
.base { fill: #3a3223; stroke: $gold-deep; }
</style>
