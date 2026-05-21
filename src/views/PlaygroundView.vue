<script setup>
import PlaygroundSection from '@/components/PlaygroundSection.vue'
</script>

<template>
  <div class="playground-intro">
    <div class="section-label">/ playground</div>
    <h1 class="playground-title">experiments & creative coding lab</h1>
    <p class="playground-desc">A living space for micro-experiments, generative explorations, and playful interactions.</p>
  </div>
  <PlaygroundSection />
</template>

<style scoped>
.playground-intro {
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

.playground-title {
  font-size: 2.8rem;
  font-weight: 500;
  line-height: 1.2;
  letter-spacing: -0.02em;
  color: #342a2c;
  margin-bottom: 1rem;
}

.playground-desc {
  color: #8d6b74;
  font-size: 1.1rem;
  border-left: 3px solid #f3b3c2;
  padding-left: 1rem;
}
</style>
