import { Suspense, useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { motion } from 'framer-motion'
import { Mail } from 'lucide-react'

const LinkedInIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
)

const GitHubIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
  </svg>
)
import SceneBackground from './scenes/SceneBackground'
import HeroScene from './scenes/HeroScene'
import { MiniTorus, MiniCrystal, MiniRings, CertGlobe } from './scenes/MiniScenes'
import { useReveal } from './hooks/useReveal'
import {
  NAV_LINKS, STATS, SKILLS, TIMELINE, PROJECTS, CERTS, MARQUEE_ITEMS,
} from './data'

export default function App() {
  const [loading, setLoading] = useState(true)
  const mouse = useRef({ x: 0, y: 0 })
  const revealRef = useReveal()

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1600)
    const onMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('mousemove', onMove)
    return () => {
      clearTimeout(t)
      window.removeEventListener('mousemove', onMove)
    }
  }, [])

  return (
    <>
      <div className={`loader-overlay ${loading ? '' : 'hidden'}`}>
        <div className="loader-ring" />
        <div className="loader-text">Initializing Universe</div>
      </div>

      <nav className="nav">
        <a href="#top" className="nav-logo">
          Aasrith<span>.</span>M
        </a>
        <ul className="nav-links">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href}>{l.label}</a>
            </li>
          ))}
        </ul>
        <a href="#contact" className="nav-cta">Let&apos;s Talk</a>
      </nav>

      {/* Fixed 3D background */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0 }}>
        <Canvas camera={{ position: [0, 0, 8], fov: 60 }} dpr={[1, 1.8]}>
          <Suspense fallback={null}>
            <SceneBackground mouse={mouse} />
          </Suspense>
        </Canvas>
      </div>

      <header className="hero" id="top">
        <HeroCanvas mouse={mouse} />
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: loading ? 0 : 1, y: loading ? 40 : 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-tag">BTech CS Student · Cloud · AI · Emerging Tech</div>
          <h1 className="hero-title">
            <span className="outline">AASRITH</span>
            <br />
            <span className="accent">MACHAVARAM</span>
          </h1>
          <p className="hero-sub">
            Computer Science student at KL University, exploring the frontier of
            cloud platforms, artificial intelligence, and emerging technologies —
            turning curiosity into real-world solutions.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">Explore My Work</a>
            <a href="#contact" className="btn btn-ghost">Get In Touch</a>
          </div>
        </motion.div>
        <div className="hero-scroll">
          Scroll
          <div className="hero-scroll-line" />
        </div>
      </header>

      <Marquee />

      <main ref={revealRef}>
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <CertsSection />
        <ContactSection />
      </main>

      <footer className="footer">
        <span>© 2026 Aasrith Machavaram</span>
        <span>Built with React · Three.js · Passion</span>
      </footer>
    </>
  )
}

function HeroCanvas({ mouse }) {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: -1,
        pointerEvents: 'none',
      }}
    >
      <Canvas camera={{ position: [0, 0, 7], fov: 55 }} dpr={[1, 1.8]}>
        <Suspense fallback={null}>
          <HeroScene mouse={mouse} />
        </Suspense>
      </Canvas>
    </div>
  )
}

function Marquee() {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS]
  return (
    <div className="marquee-wrap">
      <div className="marquee">
        {items.map((item, i) => (
          <span key={i}>{item}</span>
        ))}
      </div>
    </div>
  )
}

function AboutSection() {
  return (
    <section className="section" id="about">
      <div className="section-label reveal">01 · About</div>
      <h2 className="section-title reveal">Building at the edge of what&apos;s next</h2>
      <div className="about-grid" style={{ marginTop: 48 }}>
        <div className="about-text reveal">
          <p>
            I&apos;m <strong>Aasrith Machavaram</strong>, a BTech Computer Science
            student at KL University with an obsession for understanding how things
            work — and how they could work better.
          </p>
          <p>
            My journey spans <strong>cloud platforms</strong> (AWS &amp; Azure
            certified), <strong>artificial intelligence</strong>, and hands-on
            problem solving — from a drone-based flood recovery system to complete
            digital marketing campaign architectures. I believe the best engineers
            understand both the <strong>code and the customer</strong>.
          </p>
          <p>
            Currently diving deep into machine learning, exploring blockchain, and
            looking for opportunities where emerging technology meets real impact.
          </p>
        </div>
        <div className="about-stats">
          {STATS.map((stat, i) => (
            <div key={i} className="stat-card reveal" style={{ transitionDelay: `${i * 0.08}s` }}>
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function SkillsSection() {
  return (
    <section className="section" id="skills">
      <div className="section-label reveal">02 · Skills</div>
      <h2 className="section-title reveal">My toolkit, in orbit</h2>
      <p className="section-sub reveal">
        A foundation built across cloud, AI, and core computer science — sharpened
        through certifications and real projects.
      </p>
      <div className="skills-grid" style={{ marginTop: 48 }}>
        {SKILLS.map((skill, i) => (
          <SkillCard key={skill.name} skill={skill} index={i} />
        ))}
      </div>
    </section>
  )
}

function SkillCard({ skill, index }) {
  const scene = index % 3 === 0
    ? <MiniTorus color="#7c6cff" />
    : index % 3 === 1
      ? <MiniCrystal color="#00e5c0" />
      : <MiniRings color="#ff5c8a" />
  return (
    <div className="skill-card reveal" style={{ transitionDelay: `${(index % 3) * 0.1}s` }}>
      <div style={{ width: '100%', height: 110, marginBottom: 12 }}>{scene}</div>
      <div style={{ fontSize: 22, marginBottom: 8 }}>{skill.icon}</div>
      <div className="skill-name">{skill.name}</div>
      <div className="skill-desc">{skill.desc}</div>
    </div>
  )
}

function ExperienceSection() {
  return (
    <section className="section" id="experience">
      <div className="section-label reveal">03 · Experience</div>
      <h2 className="section-title reveal">Where I&apos;ve been</h2>
      <div className="timeline" style={{ marginTop: 48 }}>
        {TIMELINE.map((item, i) => (
          <div key={i} className="timeline-item reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
            <div className="timeline-date">{item.date}</div>
            <div className="timeline-role">{item.role}</div>
            <div className="timeline-org">{item.org}</div>
            <div className="timeline-desc">{item.desc}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

function ProjectsSection() {
  return (
    <section className="section" id="projects">
      <div className="section-label reveal">04 · Projects</div>
      <h2 className="section-title reveal">Things I&apos;ve built</h2>
      <div className="projects-grid" style={{ marginTop: 48 }}>
        {PROJECTS.map((project, i) => (
          <div key={i} className="project-card reveal" style={{ transitionDelay: `${(i % 3) * 0.1}s` }}>
            <div className="project-emoji">{project.emoji}</div>
            <div className="project-title">{project.title}</div>
            <div className="project-desc">{project.desc}</div>
            <div className="project-tags">
              {project.tags.map((tag) => (
                <span key={tag} className="tag">{tag}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function CertsSection() {
  return (
    <section className="section" id="certifications">
      <div className="section-label reveal">05 · Certifications</div>
      <h2 className="section-title reveal">Credentials</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: 48, alignItems: 'center', marginTop: 48 }}>
        <div className="certs-grid">
          {CERTS.map((cert, i) => (
            <div key={i} className="cert-card reveal" style={{ transitionDelay: `${i * 0.08}s` }}>
              <div className="cert-icon">{cert.icon}</div>
              <div>
                <div className="cert-name">{cert.name}</div>
                <div className="cert-issuer">{cert.issuer}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="reveal" style={{ width: '100%', height: 280 }}>
          <CertGlobe />
        </div>
      </div>
    </section>
  )
}

function ContactSection() {
  return (
    <section className="section" id="contact">
      <div className="contact-center">
        <div className="section-label reveal">06 · Contact</div>
        <h2 className="contact-title reveal">
          Let&apos;s build the <span>future</span> together
        </h2>
        <p className="contact-sub reveal">
          Open to internships, collaborations, and conversations about cloud, AI,
          and everything emerging tech. My inbox is always open.
        </p>
        <div className="social-links reveal">
          <a href="https://www.linkedin.com/in/aasrith-machavaram-70a714314/" target="_blank" rel="noreferrer" className="social-btn" aria-label="LinkedIn">
            <LinkedInIcon />
          </a>
          <a href="https://github.com/" target="_blank" rel="noreferrer" className="social-btn" aria-label="GitHub">
            <GitHubIcon />
          </a>
          <a href="mailto:aasrith@example.com" className="social-btn" aria-label="Email">
            <Mail size={22} />
          </a>
        </div>
      </div>
    </section>
  )
}
