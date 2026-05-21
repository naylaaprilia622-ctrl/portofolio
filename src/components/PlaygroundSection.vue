<script setup>
import { ref } from 'vue'

const palettes = [
  "🌸 petal blush · lavender mist · peach cream · baby blue veil",
  "🍑 apricot glow · cotton candy · sage whisper · rose quartz",
  "🕯️ soft amber · ethereal pink · muted lilac · cloud white",
  "✨ frosted lavender · champagne silk · mint foam · dawn pink",
  "🌙 twilight peach · powder rose · periwinkle haze · cream soda"
]

const poeticLines = [
  "`hover { filter: drop-shadow(0 0 8px #f6b5c5); transition: all 0.3s cubic-bezier(0.2, 0.9, 0.4, 1.1); }`",
  "`@keyframes floatGlow { 0% { opacity: 0.6; transform: translateY(0px); } 100% { opacity: 1; transform: translateY(-8px); } }`",
  "`.dream-card { backdrop-filter: blur(12px); background: radial-gradient(circle at 30% 20%, #fff6ef, #ffe8e0); }`",
  "`cursor: url('data:image/svg+xml,...'); /* soft star cursor */`",
  "`transition: transform 0.2s ease, background 0.4s; border-image: repeating-linear-gradient(...);`"
]

const aiOutput = ref('click to generate → soft pastel harmony')
const poetryOutput = ref('✨ await inspiration')
const isPaletteAnimating = ref(false)
const isPoetryAnimating = ref(false)

function generatePalette() {
  const randomPal = palettes[Math.floor(Math.random() * palettes.length)]
  aiOutput.value = `<i class="fas fa-star-of-life"></i> ${randomPal}`
  isPaletteAnimating.value = true
  setTimeout(() => { isPaletteAnimating.value = false }, 200)
}

function generatePoetry() {
  const randomVerse = poeticLines[Math.floor(Math.random() * poeticLines.length)]
  poetryOutput.value = `<span style="color:#c26e85;">✨ snippet ✨</span><br><code style="font-family: monospace; background: #ffece3; padding: 0.3rem; display: inline-block; border-radius: 20px;">${randomVerse}</code>`
  isPoetryAnimating.value = true
  setTimeout(() => { isPoetryAnimating.value = false }, 300)
}
</script>

<template>
  <div class="playground">
    <div class="play-header">
      <h2><i class="fas fa-flask"></i> creative playground — AI experiments</h2>
      <span class="play-badge">live micro lab</span>
    </div>
    <div class="ai-lab">
      <div class="ai-card">
        <i class="fas fa-magic ai-card-icon"></i>
        <h3>✦ dream palette generator</h3>
        <p>Generate pastel harmonic palettes inspired by mood keywords.</p>
        <button class="glow-button" @click="generatePalette"><i class="fas fa-palette"></i> weave new palette</button>
        <div
          class="ai-output"
          :class="{ 'scale-pop': isPaletteAnimating }"
          v-html="aiOutput"
        ></div>
      </div>
      <div class="ai-card">
        <i class="fas fa-code-branch ai-card-icon code-icon"></i>
        <h3>✧ poetic code snippet</h3>
        <p>AI-inspired micro-interaction snippet — transforms mood into motion CSS.</p>
        <button class="glow-button" @click="generatePoetry"><i class="fas fa-feather"></i> generate line</button>
        <div
          class="poetry-output"
          :class="{ 'slide-pop': isPoetryAnimating }"
          v-html="poetryOutput"
        ></div>
      </div>
    </div>
    <div class="playground-footer">⚡ neural ether — every interaction renders a new micro-experiment</div>
  </div>
</template>

<style scoped>
.playground {
  background: linear-gradient(125deg, rgba(255,241,235,0.5), rgba(226, 236, 255, 0.4));
  border-radius: 64px;
  padding: 3rem;
  margin: 4rem 0 3rem;
  backdrop-filter: blur(10px);
  border: 1px solid #ffe0db;
  box-shadow: 0 20px 32px -16px rgba(119, 73, 87, 0.1);
}

.play-header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
}

.play-header h2 {
  font-size: 2rem;
  font-weight: 500;
}

.play-badge {
  background: rgba(255,215,210,0.6);
  padding: 0.3rem 1rem;
  border-radius: 40px;
  font-size: 0.85rem;
}

.ai-lab {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  margin-top: 2rem;
}

.ai-card {
  background: rgba(255, 250, 245, 0.7);
  border-radius: 44px;
  padding: 1.8rem;
  transition: all 0.3s;
}

.ai-card:hover {
  transform: translateY(-5px);
  background: #fffaf7;
}

.ai-card-icon {
  font-size: 1.8rem;
  color: #e7a5b5;
}

.code-icon {
  color: #bf91a2;
}

.ai-card h3 {
  margin: 0.5rem 0;
  font-weight: 600;
  font-size: 1.2rem;
}

.glow-button {
  background: rgba(255,246,240,0.8);
  border: 1px solid #e9b5c2;
  padding: 0.7rem 1.3rem;
  border-radius: 60px;
  font-weight: 500;
  margin-top: 1rem;
  transition: 0.2s;
  font-size: 0.9rem;
  cursor: pointer;
}

.glow-button:hover {
  background: #fcd3de;
  box-shadow: 0 0 12px #fbc1cf;
  border-color: transparent;
}

.ai-output {
  margin-top: 1rem;
  font-size: 0.9rem;
  color: #bc7f8e;
  background: #fff2eb;
  padding: 0.8rem;
  border-radius: 26px;
  transition: transform 0.2s;
}

.poetry-output {
  margin-top: 1rem;
  background: #fceee8;
  border-radius: 28px;
  padding: 0.8rem;
  font-family: monospace;
  font-size: 0.75rem;
  transition: transform 0.3s;
}

.scale-pop {
  transform: scale(1.02);
}

.slide-pop {
  transform: translateX(2px);
}

.playground-footer {
  margin-top: 2rem;
  text-align: center;
  font-size: 0.8rem;
  opacity: 0.7;
}

@media (max-width: 700px) {
  .ai-lab {
    grid-template-columns: 1fr;
  }
  .playground {
    padding: 1.5rem;
  }
}
</style>
