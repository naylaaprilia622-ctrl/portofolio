<script setup>
import { ref } from 'vue'

const projects = [
  {
    icon: 'fa-palette',
    title: 'Mirage Flora',
    desc: 'Generative botanical system using WebGL & soft shaders. Real-time pastel blooms evolve with cursor.',
    link: '#',
    label: 'explore'
  },
  {
    icon: 'fa-cloud-moon',
    title: 'Lucid Archive',
    desc: 'Experimental dream journal + AI memory weaving. Each entry generates a unique visual tapestry.',
    link: '#',
    label: 'case study'
  },
  {
    icon: 'fa-cubes',
    title: 'Glitch Petals',
    desc: 'Mixed-media installation merging real-time typography, soft glitch, and pastel distortion.',
    link: '#',
    label: 'view project'
  },
  {
    icon: 'fa-dove',
    title: 'Silk & Code',
    desc: 'Interactive fashion lookbook with floating fabric simulation and micro-interactions.',
    link: '#',
    label: 'live demo'
  }
]

const cards = ref([])

function handleMouseMove(e, card) {
  const rect = card.getBoundingClientRect()
  const x = e.clientX - rect.left
  const y = e.clientY - rect.top
  card.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255,242,235,0.9), rgba(255,248,240,0.7))`
}

function handleMouseLeave(card) {
  card.style.background = 'rgba(255, 248, 240, 0.7)'
}
</script>

<template>
  <div>
    <div class="section-title">✦ featured creations</div>
    <div class="project-grid">
      <div
        v-for="(project, index) in projects"
        :key="index"
        ref="cards"
        class="project-card"
        @mousemove="handleMouseMove($event, $el)"
        @mouseleave="handleMouseLeave($el)"
      >
        <div class="project-icon"><i :class="'fas ' + project.icon"></i></div>
        <h3>{{ project.title }}</h3>
        <p>{{ project.desc }}</p>
        <a :href="project.link" class="project-link">{{ project.label }} → <i class="fas fa-arrow-right"></i></a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.section-title {
  font-size: 2.2rem;
  font-weight: 500;
  margin: 3rem 0 2rem;
  letter-spacing: -0.3px;
  color: #4f3a40;
  display: inline-block;
  border-bottom: 2px solid #fbc4cf;
}

.project-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(270px, 1fr));
  gap: 2rem;
  margin-bottom: 5rem;
}

.project-card {
  background: rgba(255, 248, 240, 0.7);
  backdrop-filter: blur(12px);
  border-radius: 38px;
  padding: 1.8rem;
  transition: all 0.35s cubic-bezier(0.2, 0.9, 0.4, 1.1);
  border: 1px solid rgba(255, 235, 220, 0.8);
  box-shadow: 0 12px 28px -12px rgba(0,0,0,0.05);
  transform: translateY(0) rotate(0deg);
}

.project-card:nth-child(odd) {
  margin-top: 1rem;
}

.project-card:nth-child(2) {
  transform: rotate(1deg);
  margin-bottom: 1rem;
}

.project-card:nth-child(4) {
  margin-top: -0.8rem;
}

.project-card:hover {
  transform: translateY(-8px) scale(1.01);
  background: rgba(255, 248, 242, 0.95);
  border-color: #f8cfda;
  box-shadow: 0 28px 36px -12px rgba(190, 120, 130, 0.2);
}

.project-icon {
  font-size: 2.6rem;
  margin-bottom: 1rem;
  color: #dc8e9f;
}

.project-card h3 {
  font-weight: 600;
  font-size: 1.6rem;
  margin-bottom: 0.5rem;
}

.project-card p {
  color: #6a555b;
  font-weight: 400;
  margin-bottom: 1rem;
}

.project-link {
  text-decoration: none;
  font-weight: 500;
  color: #c28192;
  transition: 0.2s;
}

.project-link i {
  transition: 0.2s;
}

.project-link:hover i {
  transform: translateX(5px);
}
</style>
