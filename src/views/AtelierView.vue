<script setup>
import HeroSection from '@/components/HeroSection.vue'
</script>

<template>
  <div class="atelier-intro">
    <div class="section-label">/ atelier</div>
    <h1 class="atelier-title">the studio — philosophy & process</h1>
    <p class="atelier-desc">Where ideas bloom into expressive, code-driven experiences with intention and soul.</p>
  </div>
  <div class="atelier-content">
    <div class="atelier-card">
      <i class="fas fa-feather-alt" style="font-size: 2rem; color: #eba2b2; margin-bottom: 1rem;"></i>
      <h3>✦ design philosophy</h3>
      <p>I believe interfaces should feel like spaces — atmospheric, textured, and emotionally resonant. Every pixel is placed with care, every motion has meaning.</p>
    </div>
    <div class="atelier-card">
      <i class="fas fa-code-branch" style="font-size: 2rem; color: #bf91a2; margin-bottom: 1rem;"></i>
      <h3>✧ creative process</h3>
      <p>From mood boards to motion prototypes, I blend generative techniques with hand-crafted design to create experiences that feel alive and unique.</p>
    </div>
  </div>
</template>

<style scoped>
.atelier-intro {
  margin-bottom: 3rem;
}

.section-label {
  font-family: 'Space Grotesk', monospace;
  font-size: 0.85rem;
  color: #c28192;
  letter-spacing: 2px;
  text-transform: uppercase;
  margin-bottom: 0.5rem;
}

.atelier-title {
  font-size: 2.8rem;
  font-weight: 500;
  line-height: 1.2;
  letter-spacing: -0.02em;
  color: #342a2c;
  margin-bottom: 1rem;
}

.atelier-desc {
  color: #8d6b74;
  font-size: 1.1rem;
  border-left: 3px solid #f3b3c2;
  padding-left: 1rem;
  margin-bottom: 3rem;
}

.atelier-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  margin-bottom: 5rem;
}

.atelier-card {
  background: rgba(255, 248, 240, 0.7);
  backdrop-filter: blur(12px);
  border-radius: 38px;
  padding: 2rem;
  border: 1px solid rgba(255, 235, 220, 0.8);
  box-shadow: 0 12px 28px -12px rgba(0,0,0,0.05);
  transition: all 0.35s cubic-bezier(0.2, 0.9, 0.4, 1.1);
}

.atelier-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 28px 36px -12px rgba(190, 120, 130, 0.15);
}

.atelier-card h3 {
  font-size: 1.4rem;
  font-weight: 600;
  margin-bottom: 0.8rem;
}

.atelier-card p {
  color: #6a555b;
  line-height: 1.6;
}

@media (max-width: 700px) {
  .atelier-content {
    grid-template-columns: 1fr;
  }
}
</style>
