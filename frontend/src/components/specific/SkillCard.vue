<template>
  <li class="skill" :class="{ lead }">
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path v-for="d in ICONS[icon]" :key="d" :d="d" />
    </svg>
    <h3>{{ title }}</h3>
    <p>{{ desc }}</p>
  </li>
</template>

<script setup>
const circle = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`

// Watchmaker's bench, drawn on a 48px grid with a single stroke weight.
const ICONS = {
  gauge: ['M8 36A19 19 0 1 1 40 36', 'M24 26L34 15', circle(24, 26, 3), 'M10 26H14M24 12V8M38 26H34M14 14L17 17'],
  gears: [
    circle(18, 28, 8), circle(18, 28, 2.5), circle(35, 14, 5), circle(35, 14, 1.5),
    'M18 20V16M18 40V36M10 28H6M30 28H26M12.300 22.300L9.500 19.500M26.500 36.500L23.700 33.700M23.700 22.300L26.500 19.500M9.500 36.500L12.300 33.700',
    'M35 9V6M35 22V19M30 14H27M43 14H40'
  ],
  loupe: [circle(21, 21, 13), circle(21, 21, 8), 'M30.500 30.500L42 42'],
  compass: [circle(24, 9, 4), 'M22 13L11 42M26 13L37 42', 'M15 31Q24 37 33 31'],
  balance: ['M24 6V42M15 42H33M9 14H39', 'M9 14L4 28H14ZM39 14L34 28H44Z', 'M4 28Q9 34 14 28M34 28Q39 34 44 28'],
  logic: ['M6 16H16M6 32H16', 'M16 9H24Q38 10 40 24Q38 38 24 39H16Z', 'M40 24H46'],
  layers: ['M24 6L42 15L24 24L6 15Z', 'M6 24L24 33L42 24', 'M6 33L24 42L42 33'],
  venn: [circle(24, 17, 11), circle(16, 30, 11), circle(32, 30, 11)],
  hub: [circle(24, 24, 6), circle(24, 7, 3.5), circle(9, 37, 3.5), circle(39, 37, 3.5), 'M24 18V10.500M19 28L11.800 34.500M29 28L36.200 34.500'],
  spring: ['M24 24a3 3 0 0 1 6 0a7 7 0 0 1-14 0a11 11 0 0 1 22 0a15 15 0 0 1-30 0a18 18 0 0 1 18-18H44']
}

defineProps({
  icon: { type: String, required: true },
  title: { type: String, required: true },
  desc: { type: String, required: true },
  lead: { type: Boolean, default: false }
})
</script>

<style lang="scss" scoped>
.skill {
  padding: clamp(1.4rem, 2.4vw, 2.1rem);
  background: $bg-plate;

  &.lead {
    grid-column: span 2;

    h3 { font-size: clamp(1.7rem, 2.6vw, 2.3rem); }
    p { font-size: 1.15rem; max-width: 44ch; }
    svg { width: 60px; height: 60px; }

    @include desktop { grid-column: span 1; }
  }
}

svg {
  display: block;
  width: 44px;
  height: 44px;
  margin-bottom: 1.25rem;
  fill: none;
  stroke: $gold;
  stroke-width: 1.75;
  stroke-linecap: round;
  stroke-linejoin: round;
}

h3 { margin-bottom: 0.6rem; }
</style>
