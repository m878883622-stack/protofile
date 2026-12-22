import { useState, type FormEvent } from 'react'
import { motion, AnimatePresence, type Variants } from 'framer-motion'
import emailjs from '@emailjs/browser'
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Code2,
  Layers3, Sparkles, Terminal, Send, LockKeyhole, Eye, EyeOff,
  CheckCircle2, ExternalLink, Cpu, Globe2, Zap
} from 'lucide-react'

const projects = [
  { number: '01', name: 'EduSpace', type: 'Education platform', description: 'O‘quv jarayonini boshqarish, imtihonlar va talabalar uchun yagona raqamli muhit.', stack: ['React', 'TypeScript', 'Node.js'], color: 'violet', link: '#' },
  { number: '02', name: 'Chess Arena', type: 'Interactive web app', description: 'Interaktiv shaxmat tajribasi, qulay interfeys va harakatlar animatsiyasi.', stack: ['TypeScript', 'CSS', 'JavaScript'], color: 'blue', link: '#' },
  { number: '03', name: 'Personal Space', type: 'Creative portfolio', description: 'G‘oyalarni zamonaviy dizayn va puxta frontend tajribasi bilan namoyish etish.', stack: ['React', 'Framer Motion', 'Vite'], color: 'pink', link: '#' },
]

const skills = [
  { name: 'HTML5', level: 'Markup', icon: '01' },
  { name: 'CSS3', level: 'Styling & motion', icon: '02' },
  { name: 'JavaScript', level: 'Interaction', icon: '03' },
  { name: 'TypeScript', level: 'Typed code', icon: '04' },
  { name: 'React', level: 'UI engineering', icon: '05' },
  { name: 'Git & GitHub', level: 'Version control', icon: '06' },
]

const reveal: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: .65, ease: [0.22, 1, 0.36, 1] } }
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [loginOpen, setLoginOpen] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [loginMessage, setLoginMessage] = useState('')
  const [contactStatus, setContactStatus] = useState('')
  const [sending, setSending] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  function handleDemoLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const username = String(data.get('username') || '').trim()
    const password = String(data.get('password') || '')
    if (!username || !password) {
      setLoginMessage('Login va parolni kiriting.')
      return
    }
    // Demo only: this does not authenticate a real account or protect private data.
    setLoginMessage(`Salom, ${username}! Demo rejimida muvaffaqiyatli kirdingiz.`)
  }

  async function handleContact(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setContactStatus('')
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

    if (!serviceId || !templateId || !publicKey) {
      setContactStatus('Email yuborish uchun EmailJS sozlamalarini .env faylida kiriting.')
      return
    }
    setSending(true)
    try {
      await emailjs.sendForm(serviceId, templateId, e.currentTarget, { publicKey })
      setContactStatus('Xabaringiz yuborildi. Rahmat!')
      e.currentTarget.reset()
    } catch {
      setContactStatus('Xabar yuborilmadi. EmailJS sozlamalarini tekshirib qayta urinib ko‘ring.')
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="site-shell">
      <div className="noise" />
      <header className="nav-wrap">
        <nav className="nav container">
          <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">M<span>Q</span></span><span>MQ<span className="brand-dot">.</span></span></a>
          <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <a href="#about" onClick={closeMenu}>Men haqimda</a>
            <a href="#work" onClick={closeMenu}>Loyihalar</a>
            <a href="#skills" onClick={closeMenu}>Ko‘nikmalar</a>
            <a href="#contact" onClick={closeMenu}>Aloqa</a>
          </div>
          <div className="nav-actions">
            <button className="login-trigger" onClick={() => setLoginOpen(true)}><LockKeyhole size={15}/> Kirish</button>
            <a className="nav-cta" href="#contact">Bog‘lanish <ArrowUpRight size={15}/></a>
            <button className="mobile-menu" aria-label="Menyuni ochish" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero container" id="home">
          <div className="hero-grid-glow" />
          <motion.div className="hero-copy" initial="hidden" animate="visible" variants={reveal}>
            <div className="availability"><span className="pulse-dot"/> Yangi imkoniyatlarga ochiqman</div>
            <p className="eyebrow"><span>PORTFOLIO / 2026</span><span className="eyebrow-line"/></p>
            <h1>Salom, men<br/><span className="gradient-text">Muhammadqodir.</span></h1>
            <p className="hero-lead">Men g‘oyalarni <span>zamonaviy raqamli tajribalar</span>ga aylantiradigan IT dasturchiman.</p>
            <div className="hero-buttons">
              <a href="#work" className="button-primary">Loyihalarni ko‘rish <ArrowUpRight size={17}/></a>
              <a href="#about" className="button-ghost">Men haqimda <ArrowDown size={16}/></a>
            </div>
            <div className="hero-socials">
              <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18}/></a>
              <a href="https://linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18}/></a>
              <a href="mailto:hello@example.com" aria-label="Email"><Mail size={18}/></a>
              <span className="social-caption">MENI KUZATING</span>
            </div>
          </motion.div>

          <motion.div className="hero-visual" initial={{ opacity: 0, scale: .88, rotate: 5 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1, delay: .15, ease: 'easeOut' }}>
            <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
            <div className="visual-card">
              <div className="visual-card-top"><span className="window-dots"><i/><i/><i/></span><span>developer.ts</span><span className="live-tag">LIVE</span></div>
              <div className="code-art">
                <div><span className="line-no">01</span><span className="code-purple">const</span> <span className="code-blue">developer</span> = {'{'}</div>
                <div><span className="line-no">02</span>&nbsp; name: <span className="code-green">'Muhammadqodir'</span>,</div>
                <div><span className="line-no">03</span>&nbsp; role: <span className="code-green">'IT Developer'</span>,</div>
                <div><span className="line-no">04</span>&nbsp; passion: <span className="code-green">'Building ideas'</span>,</div>
                <div><span className="line-no">05</span>&nbsp; focus: [</div>
                <div><span className="line-no">06</span>&nbsp;&nbsp; <span className="code-yellow">'Frontend'</span>,</div>
                <div><span className="line-no">07</span>&nbsp;&nbsp; <span className="code-yellow">'Creative UI'</span></div>
                <div><span className="line-no">08</span>&nbsp; ]</div>
                <div><span className="line-no">09</span>{'}'}<span className="cursor">▌</span></div>
              </div>
              <div className="visual-card-bottom"><span><span className="tiny-green"/> All systems operational</span><span>UTF-8</span></div>
            </div>
            <div className="float-chip chip-code"><Code2 size={17}/> Clean code</div>
            <div className="float-chip chip-spark"><Sparkles size={17}/> Creative ideas</div>
            <div className="visual-index">01 — DIGITAL CRAFT</div>
          </motion.div>
          <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><div className="scroll-track"><i/></div><span>41° 18' N · UZ</span></div>
        </section>

        <section className="about-section section-pad" id="about">
          <div className="container">
            <motion.div className="section-heading" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
              <p className="eyebrow"><span>01 / MEN HAQIMDA</span><span className="eyebrow-line"/></p>
              <h2>Texnologiya — bu<br/><span className="muted-heading">imkoniyatlar tili.</span></h2>
            </motion.div>
            <div className="about-layout">
              <motion.div className="about-number" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>01<span>.</span></motion.div>
              <motion.div className="about-text" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
                <p className="about-intro">Men Muhammadqodir Qodirov — web dasturlash va zamonaviy texnologiyalarga qiziqadigan dasturchiman.</p>
                <p>Har bir loyihada chiroyli dizayn, qulay foydalanuvchi tajribasi va toza kodni birlashtirishga intilaman. Men uchun yaxshi sayt — shunchaki ishlaydigan sahifa emas, balki esda qoladigan tajriba.</p>
                <div className="about-facts">
                  <div><span className="fact-icon"><Terminal size={18}/></span><strong>Frontend</strong><small>Web development</small></div>
                  <div><span className="fact-icon"><Layers3 size={18}/></span><strong>UI / UX</strong><small>Interface design</small></div>
                  <div><span className="fact-icon"><Zap size={18}/></span><strong>Motion</strong><small>Interactive experience</small></div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="work-section section-pad" id="work">
          <div className="container">
            <div className="section-topline"><div><p className="eyebrow"><span>02 / TANLANGAN ISHLAR</span><span className="eyebrow-line"/></p><h2>G‘oyadan <span className="gradient-text">natijagacha.</span></h2></div><span className="section-side-note">SELECTED PROJECTS<br/>2024 — 2026</span></div>
            <div className="project-list">
              {projects.map((project, i) => (
                <motion.article className={`project-card ${project.color}`} key={project.number} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .2 }} variants={reveal} transition={{ delay: i * .08 }}>
                  <div className="project-visual">
                    <div className="project-visual-orb"/><div className="project-window"><div className="project-window-bar"><i/><i/><i/></div><div className="project-window-content"><span className="mock-label">{project.type}</span><div className="mock-heading"/><div className="mock-heading short"/><div className="mock-lines"><i/><i/><i/></div><div className="mock-button"/></div></div>
                    <span className="project-count">{project.number}</span>
                  </div>
                  <div className="project-info"><div><p className="project-type">{project.type}</p><h3>{project.name}</h3><p className="project-description">{project.description}</p><div className="tags">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div></div><a className="project-link" href={project.link} aria-label={`${project.name} loyihasi`}><ArrowUpRight/></a></div>
                </motion.article>
              ))}
            </div>
            <p className="projects-hint"><span className="pulse-dot"/> Bu namunaviy loyihalar. O‘zingning GitHub havolalaring bilan almashtir.</p>
          </div>
        </section>

        <section className="skills-section section-pad" id="skills">
          <div className="container">
            <div className="section-topline"><div><p className="eyebrow"><span>03 / TEXNOLOGIYALAR</span><span className="eyebrow-line"/></p><h2>Asboblarim <span className="muted-heading">to‘plami.</span></h2></div><Cpu className="section-large-icon"/></div>
            <div className="skills-grid">
              {skills.map((skill, i) => <motion.div className="skill-item" key={skill.name} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .07 }}><span className="skill-number">{skill.icon}</span><div><h3>{skill.name}</h3><p>{skill.level}</p></div><ArrowUpRight size={17}/></motion.div>)}
            </div>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="container contact-layout">
            <div className="contact-copy"><p className="eyebrow"><span>04 / ALOQA</span><span className="eyebrow-line"/></p><h2>Keling,<br/><span className="gradient-text">birga yaratamiz.</span></h2><p>Qiziqarli loyiha yoki hamkorlik g‘oyangiz bormi? Menga xabar yuboring.</p><a className="email-direct" href="mailto:hello@example.com"><Mail size={18}/> hello@example.com <ArrowUpRight size={16}/></a></div>
            <motion.form className="contact-form" onSubmit={handleContact} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
              <label>ISMINGIZ<input name="from_name" placeholder="Ismingiz" required /></label>
              <label>EMAIL MANZILINGIZ<input name="reply_to" type="email" placeholder="name@example.com" required /></label>
              <label>XABARINGIZ<textarea name="message" rows={4} placeholder="Loyihangiz haqida yozing..." required /></label>
              <button className="button-primary send-button" type="submit" disabled={sending}>{sending ? 'Yuborilmoqda...' : 'Xabar yuborish'} <Send size={16}/></button>
              {contactStatus && <p className="form-status" role="status">{contactStatus}</p>}
            </motion.form>
          </div>
        </section>
      </main>

      <footer className="footer"><div className="container footer-inner"><a className="brand" href="#home"><span className="brand-mark">M<span>Q</span></span><span>MQ<span className="brand-dot">.</span></span></a><span>© 2026 Muhammadqodir Qodirov. Barcha huquqlar himoyalangan.</span><a href="#home" className="back-top">YUQORIGA <ArrowUpRight size={14}/></a></div></footer>

      <AnimatePresence>
        {loginOpen && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={e => { if (e.target === e.currentTarget) setLoginOpen(false) }}>
          <motion.div className="login-modal" initial={{ opacity: 0, y: 24, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 18, scale: .97 }} transition={{ duration: .25 }}>
            <button className="modal-close" onClick={() => { setLoginOpen(false); setLoginMessage('') }} aria-label="Yopish"><X size={19}/></button>
            <div className="modal-icon"><LockKeyhole size={22}/></div><p className="eyebrow modal-eyebrow">PRIVATE AREA</p><h2>Xush kelibsiz.</h2><p className="modal-subtitle">Demo interfeysga kirish uchun ma’lumotlarni kiriting.</p>
            <form onSubmit={handleDemoLogin}>
              <label>LOGIN<input name="username" placeholder="Login" autoComplete="username" required/></label>
              <label>PAROL<div className="password-wrap"><input name="password" type={showPassword ? 'text' : 'password'} placeholder="Parol" autoComplete="current-password" required/><button type="button" onClick={() => setShowPassword(!showPassword)} aria-label="Parolni ko‘rsatish">{showPassword ? <EyeOff size={17}/> : <Eye size={17}/>}</button></div></label>
              <button className="button-primary modal-submit" type="submit">Kirish <ArrowUpRight size={16}/></button>
            </form>
            {loginMessage && <p className="login-message"><CheckCircle2 size={16}/>{loginMessage}</p>}
            <p className="demo-warning">Bu faqat frontend demo. Haqiqiy akkaunt va maxfiy ma’lumotlar himoyasi mavjud emas.</p>
          </motion.div>
        </motion.div>}
      </AnimatePresence>
    </div>
  )
}