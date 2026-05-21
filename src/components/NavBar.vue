<script setup>
import { useRouter, useRoute } from 'vue-router'

const route = useRoute()

const links = [
  { path: '/', label: 'home' },
  { path: '/work', label: 'work' },
  { path: '/playground', label: 'playground' },
  { path: '/atelier', label: 'atelier' },
  { path: '/connect', label: 'connect' }
]

function isActive(path) {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}
</script>

<template>
  <nav>
    <router-link to="/" class="logo">✦ nayla.aprilia</router-link>
    <div class="nav-links">
      <router-link
        v-for="link in links.slice(1)"
        :key="link.path"
        :to="link.path"
        :class="{ active: isActive(link.path) }"
      >{{ link.label }}</router-link>
    </div>
  </nav>
</template>

<style scoped>
nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  padding: 1rem 2rem;
  background: rgba(255, 248, 242, 0.65);
  backdrop-filter: blur(14px);
  border-radius: 48px;
  margin-bottom: 4rem;
  box-shadow: 0 6px 20px rgba(0,0,0,0.02);
  border: 1px solid rgba(255,255,245,0.6);
}

.logo {
  font-family: 'Space Grotesk', monospace;
  font-weight: 500;
  font-size: 1.8rem;
  letter-spacing: -0.02em;
  background: linear-gradient(135deg, #ba7b8c, #f4acb7, #a7c7e7);
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
  text-decoration: none;
}

.nav-links {
  display: flex;
  gap: 2.5rem;
}

.nav-links a {
  text-decoration: none;
  font-weight: 500;
  color: #5a4a4e;
  transition: 0.25s ease;
  font-size: 0.95rem;
  position: relative;
}

.nav-links a:hover {
  color: #df92a3;
  letter-spacing: 0.3px;
}

.nav-links a.active {
  color: #df92a3;
}

@media (max-width: 800px) {
  .nav-links {
    gap: 1.2rem;
  }
}
</style>
