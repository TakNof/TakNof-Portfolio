<template>
  <section id="skills" class="section">
    <div class="section-title"><h2>{{ $t('skills.title') }}</h2></div>

    <ul class="skills-plate">
      <SkillCard
        v-for="(skill, i) in skills"
        :key="skill.key"
        :icon="skill.icon"
        :title="$t(`skills.${skill.key}.title`)"
        :desc="$t(`skills.${skill.key}.desc`)"
        :lead="i < 2"
      />
    </ul>
  </section>
</template>

<script setup>
import SkillCard from '@/components/specific/SkillCard.vue'

// The first two are the headline skills and get double width.
const skills = [
  { icon: 'gauge', key: 'optimization' },
  { icon: 'gears', key: 'automation' },
  { icon: 'loupe', key: 'detail' },
  { icon: 'compass', key: 'architecture' },
  { icon: 'balance', key: 'decisions' },
  { icon: 'logic', key: 'logic' },
  { icon: 'layers', key: 'ownership' },
  { icon: 'venn', key: 'craft' },
  { icon: 'hub', key: 'leadership' },
  { icon: 'spring', key: 'learning' }
]
</script>

<style lang="scss" scoped>
// One plate engraved with hairlines rather than ten separate cards.
.skills-plate {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1px;
  padding: 1px;
  list-style: none;
  background: linear-gradient(135deg, rgba($gold, 0.55), rgba($gold, 0.15) 40%, rgba($gold, 0.4));
  border-radius: $radius;
  overflow: hidden;

  @include desktop { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  @include mobile { grid-template-columns: minmax(0, 1fr); }
}
</style>
