<template>
  <div class="orb1 bg-orb"></div>
  <div class="orb2 bg-orb"></div>
  <div class="orb3 bg-orb"></div>
</template>

<style scoped>
.bg-orb {
  position: fixed;
  border-radius: 50%;
  filter: blur(60px);
  opacity: 0.65;
  z-index: -2;
  pointer-events: none;
  animation: floatSlow 18s infinite alternate ease-in-out;
}

.bg-orb:nth-child(2) {
  opacity: 0.5;
}

.bg-orb:nth-child(3) {
  opacity: 0.55;
}

@keyframes floatSlow {
  0% { transform: translate(0, 0) scale(1); }
  50% { transform: translate(20px, -20px) scale(1.08); }
  100% { transform: translate(40px, -40px) scale(1.12); }
}

.orb1 {
  width: 50vw;
  height: 50vw;
  background: #ffe0e7;
  top: -20vh;
  left: -10vw;
}

.orb2 {
  width: 60vh;
  height: 60vh;
  background: #d9eaff;
  bottom: -10vh;
  right: -10vw;
  animation-duration: 24s;
}

.orb3 {
  width: 40vw;
  height: 40vw;
  background: #fbddc4;
  top: 40vh;
  left: 60vw;
  animation-duration: 22s;
}
</style>
