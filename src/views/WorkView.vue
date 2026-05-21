<script setup>
import ProjectGrid from '@/components/ProjectGrid.vue'
import SkillsSection from '@/components/SkillsSection.vue'
</script>

<template>
  <div class="work-intro">
    <div class="section-label">/ work</div>
    <h1 class="work-title">selected creations & collaborations</h1>
    <p class="work-desc">Every project is an exploration of softness, motion, and expressive code.</p>
  </div>
  <ProjectGrid />
  <SkillsSection />
</template>

<style scoped>
.work-intro {
  margin-bottom: 2rem;
}

.section-label {
  font-family: 'Space Grotesk', monospace;
  font-size: 0.85rem;
  color: #c28192;
  letter-spacing: 2px;
  text-transform: uppercase;
  margin-bottom: 0.5rem;
}

.work-title {
  font-size: 2.8rem;
  font-weight: 500;
  line-height: 1.2;
  letter-spacing: -0.02em;
  color: #342a2c;
  margin-bottom: 1rem;
}

.work-desc {
  color: #8d6b74;
  font-size: 1.1rem;
  border-left: 3px solid #f3b3c2;
  padding-left: 1rem;
}
</style>
