<template>
  <div>
    <div class="section-title">✦ soft toolkit & spells</div>
    <div class="skills-container">
      <div class="skill-item">
        <i class="fab fa-react skill-icon"></i>
        <span>React / Next</span>
      </div>
      <div class="skill-item">
        <i class="fab fa-js skill-icon"></i>
        <span>Creative JS</span>
      </div>
      <div class="skill-item">
        <i class="fas fa-robot skill-icon"></i>
        <span>AI Integration</span>
      </div>
      <div class="skill-item">
        <i class="fas fa-bezier-curve skill-icon"></i>
        <span>Framer / GSAP</span>
      </div>
      <div class="skill-item">
        <i class="fas fa-paintbrush-fine skill-icon"></i>
        <span>Generative Design</span>
      </div>
      <div class="skill-item">
        <i class="fas fa-css3-alt skill-icon"></i>
        <span>Motion UI</span>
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

.skills-container {
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  justify-content: space-between;
  margin: 3rem 0 5rem;
}

.skill-item {
  flex: 1 1 150px;
  text-align: center;
  background: rgba(240, 245, 255, 0.4);
  backdrop-filter: blur(5px);
  border-radius: 48px;
  padding: 1.6rem 0.5rem;
  transition: all 0.25s ease;
  border: 1px solid rgba(255,245,235,0.5);
}

.skill-icon {
  font-size: 2.5rem;
  display: inline-block;
  filter: drop-shadow(0 0 6px #f3bac8);
  animation: gentleFloat 3s infinite ease;
  color: #ca889b;
}

@keyframes gentleFloat {
  0% { transform: translateY(0px); }
  50% { transform: translateY(-5px); }
  100% { transform: translateY(0px); }
}

.skill-item span {
  display: block;
  margin-top: 1rem;
  font-weight: 500;
  color: #665055;
}

.skill-item:hover {
  background: rgba(255, 230, 215, 0.5);
  transform: scale(1.02);
}
</style>
