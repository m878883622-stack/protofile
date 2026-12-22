
<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const pcCanvas = ref(null)
const pcSection = ref(null)
const progress = ref(0)
const fps = ref(0)

let animationId = 0
let observer = null
let particles = []
let targets = []
let ctx = null
let width = 0
let height = 0
let active = false
let lastFrame = 0
let frameCount = 0
let fpsTimer = 0

const skills = [
  { name: 'HTML', level: 95 },
  { name: 'CSS', level: 90 },
  { name: 'JavaScript', level: 85 },
  { name: 'Vue.js', level: 80 },
  { name: 'Node.js', level: 70 },
  { name: 'UI / UX', level: 85 }
]

const projects = [
  { number: '01', name: 'Creative Website', type: 'Web Design', description: 'Zamonaviy va interaktiv web tajriba.' },
  { number: '02', name: 'Dashboard UI', type: 'Frontend', description: 'Professional boshqaruv paneli.' },
  { number: '03', name: 'Digital Studio', type: 'Creative', description: 'Minimal va kreativ raqamli platforma.' }
]

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

function resizeCanvas() {
  const canvas = pcCanvas.value
  if (!canvas) return

  const rect = canvas.getBoundingClientRect()
  const dpr = Math.min(window.devicePixelRatio || 1, 1.25)

  width = rect.width
  height = rect.height

  canvas.width = Math.round(width * dpr)
  canvas.height = Math.round(height * dpr)

  ctx = canvas.getContext('2d', { alpha: false })
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

  createTargets()
  if (!particles.length) createParticles()
}

function createTargets() {
  const off = document.createElement('canvas')
  const w = 600
  const h = 420
  off.width = w
  off.height = h

  const c = off.getContext('2d')
  c.fillStyle = '#ffffff'

  // Monitor outer body
  c.fillRect(105, 55, 390, 245)

  // Screen inner area
  c.clearRect(119, 69, 362, 217)

  // Screen frame edges
  c.fillRect(105, 55, 390, 12)
  c.fillRect(105, 288, 390, 12)
  c.fillRect(105, 55, 12, 245)
  c.fillRect(483, 55, 12, 245)

  // Screen content: code lines
  c.fillRect(145, 105, 105, 7)
  c.fillRect(145, 126, 190, 5)
  c.fillRect(165, 146, 145, 5)
  c.fillRect(165, 166, 220, 5)
  c.fillRect(145, 186, 160, 5)
  c.fillRect(165, 206, 185, 5)
  c.fillRect(165, 226, 115, 5)

  // Stand
  c.fillRect(285, 300, 30, 55)
  c.fillRect(235, 350, 130, 12)

  // Keyboard
  c.fillRect(175, 375, 250, 15)
  for (let y = 0; y < 2; y++) {
    for (let x = 0; x < 12; x++) {
      c.fillRect(185 + x * 19, 377 + y * 6, 12, 3)
    }
  }

  const data = c.getImageData(0, 0, w, h).data
  const result = []
  const scale = Math.min((width * 0.78) / w, (height * 0.78) / h)
  const offsetX = (width - w * scale) / 2
  const offsetY = (height - h * scale) / 2

  for (let y = 0; y < h; y += 3) {
    for (let x = 0; x < w; x += 3) {
      const index = (y * w + x) * 4
      if (data[index + 3] > 100) {
        result.push({
          x: offsetX + x * scale,
          y: offsetY + y * scale
        })
      }
    }
  }

  targets = result
}

function createParticles() {
  particles = targets.map((target) => ({
    x: Math.random() * width,
    y: Math.random() * height,
    tx: target.x,
    ty: target.y,
    size: Math.random() * 1.7 + 0.7,
    phase: Math.random() * Math.PI * 2
  }))
}

function draw(time) {
  if (!ctx) return

  ctx.fillStyle = '#080b14'
  ctx.fillRect(0, 0, width, height)

  const p = progress.value
  const eased = p * p * (3 - 2 * p)

  ctx.fillStyle = '#6c8cff'
  ctx.beginPath()

  for (const particle of particles) {
    const floatX = Math.sin(time * 0.0007 + particle.phase) * 18
    const floatY = Math.cos(time * 0.0006 + particle.phase) * 18

    const x = particle.x + (particle.tx - particle.x) * eased + floatX * (1 - eased)
    const y = particle.y + (particle.ty - particle.y) * eased + floatY * (1 - eased)

    const r = particle.size * (0.65 + eased * 0.35)
    ctx.moveTo(x + r, y)
    ctx.arc(x, y, r, 0, Math.PI * 2)
  }

  ctx.fill()

  // Clear computer outline becomes visible as the particles gather
  if (p > 0.72) {
    const alpha = Math.min((p - 0.72) / 0.28, 1) * 0.65
    ctx.save()
    ctx.globalAlpha = alpha
    ctx.strokeStyle = '#9db5ff'
    ctx.lineWidth = 1.5

    const w = 390
    const h = 245
    const scale = Math.min((width * 0.78) / 600, (height * 0.78) / 420)
    const ox = (width - 600 * scale) / 2
    const oy = (height - 420 * scale) / 2

    ctx.strokeRect(ox + 105 * scale, oy + 55 * scale, w * scale, h * scale)
    ctx.strokeRect(ox + 285 * scale, oy + 300 * scale, 30 * scale, 55 * scale)
    ctx.strokeRect(ox + 235 * scale, oy + 350 * scale, 130 * scale, 12 * scale)
    ctx.restore()
  }
}

function animate(time) {
  if (!active) return

  animationId = requestAnimationFrame(animate)

  frameCount++
  if (time - fpsTimer >= 1000) {
    fps.value = frameCount
    frameCount = 0
    fpsTimer = time
  }

  if (time - lastFrame < 5) return
  lastFrame = time

  draw(time)
}

function updateProgress() {
  if (!pcSection.value) return

  const rect = pcSection.value.getBoundingClientRect()
  const distance = pcSection.value.offsetHeight - window.innerHeight
  const travelled = -rect.top

  progress.value = Math.max(0, Math.min(1, travelled / Math.max(distance, 1)))
}

function startAnimation() {
  if (active) return
  active = true
  lastFrame = 0
  fpsTimer = 0
  frameCount = 0
  animationId = requestAnimationFrame(animate)
}

function stopAnimation() {
  active = false
  cancelAnimationFrame(animationId)
}

function onResize() {
  resizeCanvas()
  updateProgress()
}

onMounted(() => {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' })

  resizeCanvas()
  updateProgress()

  observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        startAnimation()
      } else {
        stopAnimation()
      }
    }
  }, { threshold: 0 })

  if (pcSection.value) observer.observe(pcSection.value)

  window.addEventListener('scroll', updateProgress, { passive: true })
  window.addEventListener('resize', onResize, { passive: true })

  startAnimation()
})

onUnmounted(() => {
  stopAnimation()
  observer?.disconnect()
  window.removeEventListener('scroll', updateProgress)
  window.removeEventListener('resize', onResize)
})

const contactName = ref('')
const contactEmail = ref('')
const contactMessage = ref('')
const contactStatus = ref('')
const adminRoute = '/protofile/admin/login/Qodirov@@@20107744'
const currentPath = window.location.pathname.replace(/\/+$/, '')
const isAdminRoute = currentPath === adminRoute
const adminOpen = ref(isAdminRoute)
const adminPassword = ref('')
const hasAdminPin = ref(!!localStorage.getItem('portfolio_admin_pin'))
const adminLoggedIn = ref(isAdminRoute)
const adminError = ref('')
const submissions = ref(JSON.parse(localStorage.getItem('portfolio_submissions') || '[]'))

function submitContact() {
  const item = {
    id: Date.now(),
    name: contactName.value.trim(),
    email: contactEmail.value.trim(),
    message: contactMessage.value.trim(),
    createdAt: new Date().toLocaleString()
  }
  if (!item.name || !item.email || !item.message) {
    contactStatus.value = 'Iltimos, barcha maydonlarni to‘ldiring.'
    return
  }
  submissions.value.unshift(item)
  localStorage.setItem('portfolio_submissions', JSON.stringify(submissions.value))
  contactName.value = ''
  contactEmail.value = ''
  contactMessage.value = ''
  contactStatus.value = 'Xabaringiz ushbu brauzerda saqlandi.'
}

function openAdmin() {
  adminOpen.value = true
  adminError.value = ''
}

function loginAdmin() {
  // Frontend-only PIN: set/change it in this browser. This is not secure authentication.
  const saved = localStorage.getItem('portfolio_admin_pin')
  if (!saved) {
    if (adminPassword.value.length < 4) {
      adminError.value = 'Parol kamida 4 ta belgidan iborat bo‘lsin.'
      return
    }
    localStorage.setItem('portfolio_admin_pin', adminPassword.value)
    hasAdminPin.value = true
    adminLoggedIn.value = true
    adminPassword.value = ''
    adminError.value = ''
    return
  }
  if (adminPassword.value === saved) {
    adminLoggedIn.value = true
    adminPassword.value = ''
    adminError.value = ''
  } else {
    adminError.value = 'Parol noto‘g‘ri.'
  }
}

function deleteSubmission(id) {
  submissions.value = submissions.value.filter(item => item.id !== id)
  localStorage.setItem('portfolio_submissions', JSON.stringify(submissions.value))
}

function logoutAdmin() {
  adminLoggedIn.value = false
  adminPassword.value = ''
}

</script>

<template>
  <div class="app">
    <header class="header">
      <a href="#home" class="logo">V<span>.</span>DEV</a>

      <nav>
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>

      <button class="header-btn" @click="scrollTo('contact')">Let's Talk ↗</button>
    </header>

    <main>
      <section id="home" class="hero section">
        <div class="hero-content">
          <div class="availability"><span></span> AVAILABLE FOR PROJECTS</div>
          <p class="eyebrow">HELLO, I'M A DEVELOPER</p>
          <h1>Building digital<br />experiences <span>that matter.</span></h1>
          <p class="hero-desc">
            Men zamonaviy, tezkor va chiroyli web saytlar yarataman.
            G'oyalarni haqiqiy raqamli mahsulotga aylantiraman.
          </p>
          <div class="hero-actions">
            <button class="primary-btn" @click="scrollTo('projects')">My Projects ↗</button>
            <button class="secondary-btn" @click="scrollTo('about')">Discover More ↓</button>
          </div>
        </div>

        <div class="hero-art">
          <div class="orbit orbit-one"></div>
          <div class="orbit orbit-two"></div>
          <div class="orbit orbit-three"></div>
          <div class="hero-symbol">&lt;/&gt;</div>
          <div class="floating-card card-one">Vue.js <span>●</span></div>
          <div class="floating-card card-two">JavaScript <span>✦</span></div>
          <div class="floating-card card-three">Creative code</div>
          <div class="hero-glow"></div>
        </div>

        <div class="scroll-hint">SCROLL TO EXPLORE <span>↓</span></div>
      </section>

      <section id="about" class="about section">
        <div class="section-label">01 / ABOUT ME</div>
        <div class="about-grid">
          <h2>Turning ideas<br />into <span>reality.</span></h2>
          <div>
            <p class="about-text">
              Men dizayn, texnologiya va kreativlikni birlashtirib,
              foydalanuvchilar uchun qulay raqamli tajribalar yaratishga
              qiziqaman. Har bir loyihada sifat, tezlik va detallar muhim.
            </p>
            <button class="text-link" @click="scrollTo('contact')">Let's work together ↗</button>
          </div>
        </div>
        <div class="stats">
          <div><strong>03+</strong><span>YEARS LEARNING</span></div>
          <div><strong>20+</strong><span>PROJECT IDEAS</span></div>
          <div><strong>100%</strong><span>CREATIVITY</span></div>
        </div>
      </section>

      <section id="skills" class="skills section">
        <div class="section-label">02 / MY SKILLS</div>
        <h2>Tools I use to<br /><span>create magic.</span></h2>
        <div class="skills-grid">
          <div v-for="skill in skills" :key="skill.name" class="skill-item">
            <div class="skill-top"><span>{{ skill.name }}</span><span>{{ skill.level }}%</span></div>
            <div class="skill-track"><div class="skill-fill" :style="{ width: skill.level + '%' }"></div></div>
          </div>
        </div>
      </section>

      <section id="projects" class="projects section">
        <div class="section-label">03 / SELECTED WORK</div>
        <div class="projects-heading">
          <h2>Featured <span>projects.</span></h2>
          <span class="project-count">2026 — SELECTED WORK</span>
        </div>

        <div class="project-list">
          <article v-for="project in projects" :key="project.number" class="project-card">
            <div class="project-number">{{ project.number }}</div>
            <div class="project-info">
              <span>{{ project.type }}</span>
              <h3>{{ project.name }}</h3>
              <p>{{ project.description }}</p>
            </div>
            <div class="project-arrow">↗</div>
          </article>
        </div>
      </section>

      <section id="contact" class="contact section">
        <div class="section-label">04 / GET IN TOUCH</div>
        <p class="eyebrow">HAVE AN IDEA?</p>
        <h2>Let's make<br />something <span>great.</span></h2>
        <form class="contact-form" @submit.prevent="submitContact">
          <label>Ismingiz<input v-model="contactName" required maxlength="80" placeholder="Ismingizni kiriting" /></label>
          <label>Email manzilingiz<input v-model="contactEmail" required type="email" maxlength="120" placeholder="example@mail.com" /></label>
          <label>Xabaringiz<textarea v-model="contactMessage" required maxlength="2000" rows="5" placeholder="Loyiha yoki taklifingiz haqida yozing"></textarea></label>
          <button class="primary-btn" type="submit">Xabar yuborish ↗</button>
          <p v-if="contactStatus" class="form-status" role="status">{{ contactStatus }}</p>
        </form>
      </section>

      <section ref="pcSection" class="pc-section">
        <div class="pc-sticky">
          <canvas ref="pcCanvas"></canvas>

          <div class="pc-overlay">
            <div class="section-label">05 / THE CREATIVE PROCESS</div>
            <h2 v-if="progress < 0.35">Ideas become<br /><span>pixels.</span></h2>
            <h2 v-else-if="progress < 0.78">Every pixel<br /><span>has a purpose.</span></h2>
            <h2 v-else>Built with<br /><span>passion.</span></h2>
            <p>Scroll slowly and watch the particles come together.</p>
          </div>

          <div class="fps-counter">
            <span class="fps-dot"></span>
            {{ fps }} FPS
          </div>

          <div class="pc-bottom">
            <span>SCROLL TO BUILD</span>
            <span>{{ Math.round(progress * 100) }}%</span>
          </div>
        </div>
      </section>
    </main>

    <div class="admin-entry"><button class="admin-trigger" @click="openAdmin">Admin panel</button></div>
    <div v-if="adminOpen" class="admin-backdrop" @click.self="adminOpen = false">
      <section class="admin-panel">
        <button class="admin-close" @click="adminOpen = false" aria-label="Yopish">×</button>
        <template v-if="!adminLoggedIn">
          <p class="eyebrow">LOCAL ADMIN</p>
          <h2>Admin <span>kirish</span></h2>
          <p v-if="!hasAdminPin" class="admin-note">Birinchi kirishda yangi admin parolini o‘rnating.</p>
          <form @submit.prevent="loginAdmin">
            <input v-model="adminPassword" type="password" placeholder="Admin paroli" autocomplete="current-password" />
            <button class="primary-btn" type="submit">Kirish</button>
          </form>
          <p v-if="adminError" class="form-status">{{ adminError }}</p>
        </template>
        <template v-else>
          <div class="admin-head"><div><p class="eyebrow">BOSHQARUV</p><h2>Kelgan <span>arizalar</span></h2></div><button class="secondary-btn" @click="logoutAdmin">Chiqish</button></div>
          <p class="admin-note">Arizalar soni: {{ submissions.length }} · faqat shu brauzerda saqlanadi.</p>
          <div v-if="!submissions.length" class="empty-state">Hozircha arizalar yo‘q.</div>
          <article v-for="item in submissions" :key="item.id" class="submission-card">
            <div class="submission-meta"><strong>{{ item.name }}</strong><small>{{ item.createdAt }}</small></div>
            <p>{{ item.email }}</p><p>{{ item.message }}</p>
            <button class="delete-btn" @click="deleteSubmission(item.id)">O‘chirish</button>
          </article>
        </template>
        <p class="admin-warning">Eslatma: bu frontend-only rejim. Admin paroli va arizalar xavfsiz serverda emas, shu brauzer xotirasida saqlanadi.</p>
      </section>
    </div>

    <footer>
      <a href="#home" class="logo">V<span>.</span>DEV</a>
      <span>DESIGNED & BUILT WITH PASSION © 2026</span>
      <a href="#home">BACK TO TOP ↑</a>
    </footer>
  </div>
</template>

<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Manrope:wght@400;500;600;700;800&display=swap');

:root {
  font-family: 'Manrope', sans-serif;
  color: #f4f5fb;
  background: #080b14;
  font-synthesis: none;
  scroll-behavior: smooth;
}

* { box-sizing: border-box; margin: 0; padding: 0; }

html {
  scroll-behavior: smooth;
  scroll-padding-top: 85px;
}

body {
  min-width: 320px;
  background: #080b14;
  overflow-x: hidden;
}

button, a { font: inherit; }
button { cursor: pointer; }
a { color: inherit; text-decoration: none; }

.app {
  width: 100%;
  background: #080b14;
  overflow: clip;
}

.header {
  height: 82px;
  width: 100%;
  padding: 0 8%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid rgba(255,255,255,.07);
  position: absolute;
  z-index: 10;
  top: 0;
  left: 0;
  background: rgba(8,11,20,.55);
  backdrop-filter: blur(18px);
}

.logo { font-size: 24px; font-weight: 800; letter-spacing: -2px; }
.logo span, h1 span, h2 span { color: #8298ff; }

.header nav { display: flex; gap: 34px; }
.header nav a { font-size: 12px; color: #a4aabd; transition: .25s; }
.header nav a:hover { color: white; }

.header-btn, .primary-btn {
  background: #8298ff;
  color: #080b14;
  border: 0;
  border-radius: 7px;
  font-weight: 800;
  padding: 13px 21px;
  font-size: 12px;
  transition: .25s;
}

.header-btn:hover, .primary-btn:hover { background: white; transform: translateY(-3px); }

.section { padding: 125px 10%; }

.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  position: relative;
  padding-top: 130px;
}

.hero-content { position: relative; z-index: 2; max-width: 650px; }

.availability, .eyebrow, .section-label, .scroll-hint, .project-count {
  font-family: 'DM Mono', monospace;
  font-size: 10px;
  letter-spacing: 2px;
  color: #8996ba;
}

.availability {
  display: inline-flex;
  gap: 9px;
  align-items: center;
  padding: 9px 13px;
  border: 1px solid rgba(255,255,255,.12);
  border-radius: 30px;
  margin-bottom: 38px;
}

.availability span, .fps-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #75e5b0;
  box-shadow: 0 0 12px #75e5b0;
}

.hero .eyebrow { margin-bottom: 16px; }

.hero h1 {
  font-size: clamp(42px, 6.5vw, 83px);
  letter-spacing: -5px;
  line-height: 1.08;
  font-weight: 800;
}

.hero-desc {
  max-width: 470px;
  color: #9ba3b9;
  font-size: 14px;
  line-height: 1.9;
  margin-top: 25px;
}

.hero-actions { display: flex; gap: 14px; margin-top: 32px; }
.primary-btn { padding: 16px 24px; }
.secondary-btn {
  border: 1px solid rgba(255,255,255,.17);
  color: #fff;
  background: transparent;
  border-radius: 7px;
  padding: 15px 22px;
  font-size: 12px;
}
.secondary-btn:hover { border-color: #8298ff; }

.hero-art {
  position: absolute;
  right: 9%;
  top: 50%;
  transform: translateY(-50%);
  width: 390px;
  height: 390px;
  display: grid;
  place-items: center;
}

.hero-glow {
  position: absolute;
  width: 220px;
  height: 220px;
  border-radius: 50%;
  background: #526cff;
  filter: blur(110px);
  opacity: .28;
}

.hero-symbol {
  position: relative;
  z-index: 2;
  font-size: 100px;
  font-weight: 800;
  color: #a7b5ff;
  text-shadow: 0 0 45px #536fff;
}

.orbit {
  position: absolute;
  border: 1px solid rgba(130,152,255,.22);
  border-radius: 50%;
}
.orbit-one { width: 250px; height: 250px; }
.orbit-two { width: 330px; height: 330px; }
.orbit-three { width: 390px; height: 390px; }

.floating-card {
  position: absolute;
  z-index: 3;
  padding: 11px 15px;
  border: 1px solid rgba(255,255,255,.12);
  background: rgba(17,23,42,.85);
  backdrop-filter: blur(15px);
  border-radius: 8px;
  font-size: 11px;
}
.card-one { top: 50px; right: 10px; }
.card-two { bottom: 65px; left: -5px; }
.card-three { bottom: 20px; right: 35px; }
.floating-card span { color: #8298ff; margin-left: 8px; }

.scroll-hint {
  position: absolute;
  bottom: 35px;
  left: 10%;
}
.scroll-hint span { margin-left: 15px; color: #8298ff; }

.section-label { margin-bottom: 55px; color: #8298ff; }

.about { border-top: 1px solid rgba(255,255,255,.07); }
.about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; }
.about h2, .skills h2, .projects h2, .contact h2 {
  font-size: clamp(38px, 5vw, 65px);
  line-height: 1.12;
  letter-spacing: -3px;
}
.about-text { color: #9ba3b9; font-size: 14px; line-height: 2; max-width: 480px; }
.text-link { margin-top: 25px; background: none; border: 0; color: #8298ff; font-size: 13px; }
.stats { display: flex; gap: 100px; margin-top: 90px; padding-top: 35px; border-top: 1px solid rgba(255,255,255,.1); }
.stats div { display: flex; flex-direction: column; gap: 8px; }
.stats strong { font-size: 36px; }
.stats span { font-family: 'DM Mono'; font-size: 9px; letter-spacing: 1px; color: #8996ba; }

.skills { background: #0c1120; }
.skills h2 { margin-bottom: 60px; }
.skills-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 38px 70px; }
.skill-top { display: flex; justify-content: space-between; font-size: 13px; margin-bottom: 13px; }
.skill-top span:last-child { color: #8996ba; font-family: 'DM Mono'; }
.skill-track { height: 4px; background: #252d43; border-radius: 5px; overflow: hidden; }
.skill-fill { height: 100%; background: #8298ff; border-radius: 5px; }

.projects-heading { display: flex; justify-content: space-between; align-items: end; margin-bottom: 55px; }
.project-count { font-size: 9px; }
.project-card {
  display: grid;
  grid-template-columns: 70px 1fr 50px;
  align-items: center;
  padding: 35px 0;
  border-top: 1px solid rgba(255,255,255,.12);
  transition: .3s;
}
.project-card:last-child { border-bottom: 1px solid rgba(255,255,255,.12); }
.project-card:hover { padding-left: 15px; background: rgba(130,152,255,.035); }
.project-number { font-family: 'DM Mono'; color: #8298ff; font-size: 12px; }
.project-info > span { font-family: 'DM Mono'; color: #8298ff; font-size: 9px; letter-spacing: 2px; }
.project-info h3 { font-size: 25px; margin: 8px 0; }
.project-info p { font-size: 12px; color: #8996ba; }
.project-arrow { font-size: 25px; color: #8298ff; }

.contact { background: #0c1120; }
.contact .eyebrow { margin-bottom: 22px; }
.contact h2 { font-size: clamp(55px, 8vw, 100px); }
.contact-link { display: inline-block; margin-top: 35px; font-size: 16px; color: #8298ff; border-bottom: 1px solid #8298ff; padding-bottom: 8px; }

.pc-section {
  height: 250vh;
  position: relative;
  background: #080b14;
}

.pc-sticky {
  position: sticky;
  top: 0;
  height: 100vh;
  width: 100%;
  overflow: hidden;
  background: #080b14;
}

.pc-sticky canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.pc-overlay {
  position: absolute;
  z-index: 2;
  top: 8%;
  left: 10%;
  pointer-events: none;
}

.pc-overlay .section-label { margin-bottom: 18px; }
.pc-overlay h2 { font-size: clamp(35px, 5vw, 65px); line-height: 1.1; letter-spacing: -3px; }
.pc-overlay p { color: #8996ba; font-size: 12px; margin-top: 15px; }

.fps-counter {
  position: absolute;
  top: 30px;
  right: 35px;
  display: flex;
  align-items: center;
  gap: 9px;
  font-family: 'DM Mono';
  font-size: 11px;
  color: #75e5b0;
  background: rgba(10,15,28,.7);
  border: 1px solid rgba(255,255,255,.1);
  padding: 10px 13px;
  border-radius: 6px;
}

.pc-bottom {
  position: absolute;
  bottom: 30px;
  left: 10%;
  right: 10%;
  display: flex;
  justify-content: space-between;
  font-family: 'DM Mono';
  font-size: 10px;
  letter-spacing: 2px;
  color: #8996ba;
}

footer {
  min-height: 100px;
  padding: 25px 10%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-top: 1px solid rgba(255,255,255,.08);
}
footer > span, footer > a:last-child { font-family: 'DM Mono'; font-size: 9px; color: #8996ba; letter-spacing: 1px; }

@media (max-width: 900px) {
  .hero-art { opacity: .3; right: -100px; }
  .hero-content { z-index: 3; }
  .header { padding: 0 5%; }
  .header nav { gap: 15px; }
  .section { padding: 100px 7%; }
  .stats { gap: 45px; }
}

@media (max-width: 600px) {
  .header { height: 70px; }
  .header nav { display: none; }
  .hero { padding-top: 120px; }
  .hero h1 { letter-spacing: -3px; }
  .hero-art { right: -160px; transform: translateY(-50%) scale(.8); }
  .about-grid, .skills-grid { grid-template-columns: 1fr; gap: 35px; }
  .stats { gap: 22px; justify-content: space-between; }
  .stats strong { font-size: 27px; }
  .stats span { font-size: 7px; }
  .projects-heading { display: block; }
  .project-count { display: block; margin-top: 15px; }
  .project-card { grid-template-columns: 35px 1fr 25px; }
  .project-info h3 { font-size: 19px; }
  footer { gap: 20px; flex-wrap: wrap; }
  footer > span { order: 3; width: 100%; }
  .pc-overlay { top: 12%; left: 7%; }
  .pc-bottom { left: 7%; right: 7%; }
}
</style>