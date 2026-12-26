import { useCallback, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Check } from 'lucide-react'
import { useScramble } from './hooks/useScramble'
import { TelemetryBar } from './components/TelemetryBar'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { DomainTicker } from './components/DomainTicker'
import { About } from './components/About'
import { Skills } from './components/Skills'
import { Projects } from './components/Projects'
import { Walkthroughs } from './components/Walkthroughs'
import { Experience } from './components/Experience'
import { Certifications } from './components/Certifications'
import { Blog } from './components/Blog'
import { Contact } from './components/Contact'
import { ScrollProgress } from './components/ScrollProgress'
import { CommandPalette } from './components/CommandPalette'
import { profile, resumes } from './data/profile'

export default function App() {
  const [cmdOpen, setCmdOpen] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const footerWordmarkRef = useRef<HTMLDivElement>(null)
  const contactCta = useScramble('Initiate Contact')
  const { scrollYProgress: wordmarkScroll } = useScroll({
    target: footerWordmarkRef,
    offset: ['start end', 'end end'],
  })
  const extrudeX = useTransform(wordmarkScroll, [0, 1], [0, 8])
  const extrudeY = useTransform(wordmarkScroll, [0, 1], [0, 7])

  const notify = useCallback((msg: string) => {
    setToast(msg)
    window.setTimeout(() => setToast(null), 2600)
  }, [])

  return (
    <>
      <ScrollProgress />
      <TelemetryBar onOpenCommand={() => setCmdOpen(true)} />
      <Navbar onOpenCommand={() => setCmdOpen(true)} />
      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onNotify={notify}
      />

      <main>
        <Hero />
        <DomainTicker />
        <About />
        <Skills />
        <Projects />
        <Walkthroughs />
        <Experience />
        <Certifications />
        <Blog />
        <Contact />
      </main>

      {/* Brutalist Telemetry Footer + Oversized Wireframe Wordmark */}
      <footer className="border-t border-line bg-band">
        <div className="mx-auto max-w-6xl px-4 pt-14 pb-8 sm:px-6 sm:pt-20 lg:px-8">
          {/* CTA Banner Row */}
          <div className="flex flex-col justify-between gap-6 border-b border-line pb-10 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                // READY FOR DEPLOYMENT
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
                Let&apos;s secure
                <br />
                what&apos;s next
                <span
                  aria-hidden="true"
                  className="caret ml-1 inline-block h-[0.14em] w-[0.5em] bg-accent align-baseline"
                />
              </h2>
            </div>

            <div className="flex flex-col items-start gap-3 sm:items-end">
              <a
                href={`mailto:${profile.email}`}
                className="font-mono text-sm text-chrome transition hover:text-ink"
              >
                {profile.email}
              </a>
              <a
                href="#contact"
                onMouseEnter={contactCta.trigger}
                onFocus={contactCta.trigger}
                className="inline-flex items-center gap-2 rounded-[2px] bg-accent px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-accent-soft"
              >
                <span>{contactCta.display}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* 4-Column Telemetry Directory */}
          <div className="mt-10 grid grid-cols-2 gap-8 font-mono text-xs md:grid-cols-4">
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-faint">Navigate</p>
              <ul className="mt-3 space-y-2 text-chrome/80">
                <li><a href="#about" className="hover:text-ink">01 About</a></li>
                <li><a href="#skills" className="hover:text-ink">02 Skills</a></li>
                <li><a href="#projects" className="hover:text-ink">03 Arsenal</a></li>
                <li><a href="#walkthroughs" className="hover:text-ink">04 Cyber Labs</a></li>
                <li><a href="#certifications" className="hover:text-ink">06 Certifications</a></li>
              </ul>
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-faint">Resumes</p>
              <ul className="mt-3 space-y-2 text-chrome/80">
                {resumes.map((r) => (
                  <li key={r.id}>
                    <a
                      href={r.file}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-accent"
                    >
                      {r.label} ↗
                    </a>
                  </li>
                ))}
                <li>
                  <a href="/security.txt" target="_blank" rel="noreferrer" className="hover:text-ink">
                    security.txt ↗
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-faint">Channels</p>
              <ul className="mt-3 space-y-2 text-chrome/80">
                {profile.socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-ink"
                    >
                      {s.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-faint">Operator</p>
              <ul className="mt-3 space-y-2 text-chrome/80">
                <li>{profile.location}</li>
                <li>UTC+05:30 (IST)</li>
                <li className="text-accent">NODE // GK-01</li>
                <li>
                  <button
                    type="button"
                    onClick={() => setCmdOpen(true)}
                    className="text-chrome hover:text-accent"
                  >
                    Command Menu [Ctrl+K]
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Oversized Extruded Monochrome Wireframe Wordmark with Scroll Scrub */}
          <div
            ref={footerWordmarkRef}
            className="mt-12 overflow-hidden border-y border-line py-5 select-none"
            aria-hidden="true"
          >
            <svg viewBox="0 0 1100 132" className="h-auto w-full">
              {/* Scroll-linked extruded wireframe shadow layer */}
              <motion.g style={{ x: extrudeX, y: extrudeY }}>
                <text
                  x="550"
                  y="108"
                  textAnchor="middle"
                  fill="none"
                  stroke="#3a3836"
                  strokeWidth="1.4"
                  fontFamily="JetBrains Mono, Space Grotesk, monospace"
                  fontWeight="700"
                  fontSize="118"
                  letterSpacing="12"
                >
                  GIRIDHARAN
                </text>
              </motion.g>
              {/* Crisp foreground bone display layer */}
              <text
                x="550"
                y="108"
                textAnchor="middle"
                fill="#f2f0ec"
                fontFamily="JetBrains Mono, Space Grotesk, monospace"
                fontWeight="700"
                fontSize="118"
                letterSpacing="12"
              >
                GIRIDHARAN
              </text>
              {/* Crimson cursor accent block */}
              <rect x="1062" y="92" width="26" height="16" fill="#d41514" />
            </svg>
          </div>

          {/* Bottom Telemetry Bar */}
          <div className="mt-6 flex flex-col items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-faint sm:flex-row">
            <p>© {new Date().getFullYear()} {profile.name} // RED TEAM &amp; OFFENSIVE SECURITY</p>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => setCmdOpen(true)}
                className="transition hover:text-accent"
              >
                [ CTRL+K ]
              </button>
              <a href="#top" className="text-chrome transition hover:text-accent">
                ↑ Back to top
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Live Clipboard / Action Toast */}
      {toast && (
        <div
          role="status"
          className="fixed right-4 bottom-4 z-50 inline-flex items-center gap-2 rounded-[2px] border border-accent bg-surface px-4 py-2.5 font-mono text-xs text-ink shadow-2xl"
        >
          <Check className="h-3.5 w-3.5 text-accent" />
          <span>{toast}</span>
        </div>
      )}
    </>
  )
}
