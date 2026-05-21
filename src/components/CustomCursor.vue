<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const cursor = ref(null)
const follower = ref(null)
let mouseX = 0
let mouseY = 0
let followerX = 0
let followerY = 0
let animId = null
const touchDevice = ref(typeof window !== 'undefined' && 'ontouchstart' in window)

function onMouseMove(e) {
  mouseX = e.clientX
  mouseY = e.clientY
  if (cursor.value) {
    cursor.value.style.transform = `translate(${mouseX - 5}px, ${mouseY - 5}px)`
  }
}

function animateFollower() {
  followerX += (mouseX - followerX) * 0.12
  followerY += (mouseY - followerY) * 0.12
  if (follower.value) {
    follower.value.style.transform = `translate(${followerX - 16}px, ${followerY - 16}px)`
  }
  animId = requestAnimationFrame(animateFollower)
}

function handleHoverEnter() {
  if (!follower.value || touchDevice.value) return
  follower.value.style.width = '48px'
  follower.value.style.height = '48px'
  follower.value.style.border = '2px solid #fbc2cf'
  follower.value.style.backgroundColor = 'rgba(255,220,215,0.2)'
  if (cursor.value) cursor.value.style.transform = `scale(0.8)`
}

function handleHoverLeave() {
  if (!follower.value || touchDevice.value) return
  follower.value.style.width = '32px'
  follower.value.style.height = '32px'
  follower.value.style.border = '1.5px solid #f5b0c5'
  follower.value.style.backgroundColor = 'transparent'
  if (cursor.value) cursor.value.style.transform = `scale(1)`
}

onMounted(() => {
  if (touchDevice.value) return
  document.addEventListener('mousemove', onMouseMove)
  animateFollower()

  const interactive = document.querySelectorAll('a, button, .project-card, .skill-item, .glow-button')
  interactive.forEach(el => {
    el.addEventListener('mouseenter', handleHoverEnter)
    el.addEventListener('mouseleave', handleHoverLeave)
  })
})

onUnmounted(() => {
  document.removeEventListener('mousemove', onMouseMove)
  if (animId) cancelAnimationFrame(animId)
})
</script>

<template>
  <div v-if="!touchDevice">
    <div ref="cursor" class="cursor" :style="{ display: touchDevice ? 'none' : 'block' }"></div>
    <div ref="follower" class="cursor-follower" :style="{ display: touchDevice ? 'none' : 'block' }"></div>
  </div>
</template>

<style scoped>
.cursor {
  width: 10px;
  height: 10px;
  background: #e9a8b5;
  border-radius: 50%;
  position: fixed;
  pointer-events: none;
  z-index: 999;
  mix-blend-mode: difference;
  transition: transform 0.1s ease;
}

.cursor-follower {
  width: 32px;
  height: 32px;
  border: 1.5px solid #f5b0c5;
  border-radius: 50%;
  position: fixed;
  pointer-events: none;
  z-index: 998;
  transition: transform 0.2s ease, width 0.2s, height 0.2s;
  backdrop-filter: blur(2px);
}
</style>
