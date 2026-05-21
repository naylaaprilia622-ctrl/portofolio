<template>
  <div class="connect-intro">
    <div class="section-label">/ connect</div>
    <h1 class="connect-title">let's create something<br>beautiful together</h1>
    <p class="connect-desc">Open for collaborations, freelance projects, and creative conversations.</p>
  </div>
  <div class="connect-grid">
    <div class="connect-card">
      <i class="fas fa-envelope" style="font-size: 2rem; color: #eba2b2;"></i>
      <h3>email</h3>
      <p>hello@nayla-aprilia.design</p>
    </div>
    <div class="connect-card">
      <i class="fab fa-instagram" style="font-size: 2rem; color: #bf91a2;"></i>
      <h3>instagram</h3>
      <p>@nayla.aprilia</p>
    </div>
    <div class="connect-card">
      <i class="fab fa-github" style="font-size: 2rem; color: #a7c7e7;"></i>
      <h3>github</h3>
      <p>@nayla-aprilia</p>
    </div>
    <div class="connect-card">
      <i class="fab fa-linkedin-in" style="font-size: 2rem; color: #ca889b;"></i>
      <h3>linkedin</h3>
      <p>linkedin.com/in/nayla-aprilia</p>
    </div>
  </div>
</template>

<style scoped>
.connect-intro {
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

.connect-title {
  font-size: 2.8rem;
  font-weight: 500;
  line-height: 1.2;
  letter-spacing: -0.02em;
  color: #342a2c;
  margin-bottom: 1rem;
}

.connect-desc {
  color: #8d6b74;
  font-size: 1.1rem;
  border-left: 3px solid #f3b3c2;
  padding-left: 1rem;
}

.connect-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1.5rem;
  margin-bottom: 5rem;
}

.connect-card {
  background: rgba(255, 248, 240, 0.7);
  backdrop-filter: blur(12px);
  border-radius: 38px;
  padding: 2rem;
  text-align: center;
  border: 1px solid rgba(255, 235, 220, 0.8);
  box-shadow: 0 12px 28px -12px rgba(0,0,0,0.05);
  transition: all 0.35s cubic-bezier(0.2, 0.9, 0.4, 1.1);
}

.connect-card:hover {
  transform: translateY(-8px) scale(1.01);
  border-color: #f8cfda;
  box-shadow: 0 28px 36px -12px rgba(190, 120, 130, 0.2);
}

.connect-card h3 {
  font-size: 1.2rem;
  font-weight: 600;
  margin: 0.8rem 0 0.4rem;
  text-transform: lowercase;
}

.connect-card p {
  color: #6a555b;
  font-size: 0.9rem;
}
</style>
