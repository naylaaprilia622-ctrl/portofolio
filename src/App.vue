<script setup>
import { ref, onMounted } from 'vue'
import CustomCursor from '@/components/CustomCursor.vue'
import BackgroundOrbs from '@/components/BackgroundOrbs.vue'
import NavBar from '@/components/NavBar.vue'
import FooterSection from '@/components/FooterSection.vue'

function addShape() {
  const shapeDiv = document.createElement('div')
  shapeDiv.classList.add('shape-blob')
  const size = Math.random() * 200 + 100
  shapeDiv.style.width = `${size}px`
  shapeDiv.style.height = `${size}px`
  shapeDiv.style.left = `${Math.random() * 90}vw`
  shapeDiv.style.top = `${Math.random() * 100}vh`
  shapeDiv.style.position = 'fixed'
  shapeDiv.style.opacity = '0.2'
  shapeDiv.style.filter = 'blur(44px)'
  shapeDiv.style.background = `radial-gradient(circle, #ffdad2, #ffe0e7)`
  shapeDiv.style.zIndex = '-3'
  shapeDiv.style.pointerEvents = 'none'
  shapeDiv.style.borderRadius = '70% 30% 60% 40% / 40% 55% 45% 60%'
  document.body.appendChild(shapeDiv)
  setTimeout(() => { shapeDiv.remove() }, 15000)
}

onMounted(() => {
  addShape()
  setInterval(addShape, 12000)
})
</script>

<template>
  <CustomCursor />
  <BackgroundOrbs />
  <div class="container">
    <NavBar />
    <router-view />
    <FooterSection />
  </div>
</template>

<style>
.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 2rem 2rem 5rem;
}

@media (max-width: 800px) {
  .container {
    padding: 1rem;
  }
}
</style>
