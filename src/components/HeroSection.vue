<template>
  <section class="hero">
    <div class="hero-text">
      <h1>where code blooms<br>into visual poetry</h1>
      <div class="tagline">designer & creative technologist — weaving feminine code & interactive art</div>
      <div class="hero-badge"><i class="fas fa-feather-alt"></i> currently exploring AI + generative interfaces</div>
    </div>
    <div class="hero-aside">
      <div class="floating-icon"><i class="fas fa-hand-sparkles"></i></div>
      <p>"I build spaces that feel like daydreams — asymmetrical, glowing, and unapologetically expressive. Every pixel holds emotion."</p>
      <div class="hero-location">✧ based between jakarta & digital realms ✧</div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 3rem;
  margin-bottom: 8rem;
  align-items: center;
}

.hero-text h1 {
  font-size: 4.2rem;
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: -0.02em;
  background: linear-gradient(125deg, #342a2c, #b47c8c, #7c9ebf);
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
}

.hero-text .tagline {
  font-size: 1.3rem;
  margin: 1.5rem 0 1rem;
  color: #8d6b74;
  font-weight: 400;
  border-left: 3px solid #f3b3c2;
  padding-left: 1rem;
}

.hero-badge {
  display: inline-block;
  background: rgba(244, 188, 200, 0.3);
  backdrop-filter: blur(6px);
  padding: 0.5rem 1.2rem;
  border-radius: 60px;
  font-size: 0.85rem;
  font-weight: 500;
  margin-top: 1rem;
  color: #b36077;
}

.hero-aside {
  background: rgba(255,251,245,0.5);
  backdrop-filter: blur(8px);
  padding: 2rem;
  border-radius: 48px;
  transform: rotate(2deg);
  box-shadow: 12px 18px 28px -12px rgba(0,0,0,0.05);
  border: 1px solid rgba(255,238,225,0.7);
}

.hero-aside p {
  font-style: italic;
  font-weight: 300;
  font-size: 1rem;
}

.floating-icon {
  font-size: 2.5rem;
  margin-bottom: 1rem;
  color: #eba2b2;
}

.hero-location {
  margin-top: 1rem;
  font-size: 0.8rem;
}

@media (max-width: 800px) {
  .hero {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
  .hero-text h1 {
    font-size: 3rem;
  }
}
</style>
