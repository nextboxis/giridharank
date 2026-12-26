import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Download, Terminal } from 'lucide-react'
import { profile, projects, resumes, stats } from '../data/profile'
import { useTyping } from '../hooks/useTyping'
import { useScramble } from '../hooks/useScramble'
import { CountUpMetric } from './CountUpMetric'
import { SocialIcon } from './BrandIcons'

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] as const },
})

const viewportModes = [
  { id: 'noir', label: 'Noir', src: '/giridharan-hero-noir.jpg', meta: 'RENDER 960×1170' },
  { id: 'chrome', label: 'Chrome', src: '/giridharan-hero-chrome.jpg', meta: 'RENDER 960×1170' },
  { id: 'clean', label: 'Studio', src: '/giridharan-hero-clean.jpg', meta: 'RENDER 960×1170' },
  { id: 'ascii', label: 'ASCII Core', src: null, meta: 'RENDER 46×28' },
] as const

const ASCII_RAMP = ' .:-=+*#%@'

function renderAsciiOrbit(phase: number): string {
  const cols = 46
  const rows = 28
  const lines: string[] = []
  const cx = cols / 2
  const cy = rows / 2
  const rx = 11.2
  const ry = 8.4

  for (let y = 0; y < rows; y++) {
    let line = ''
    for (let x = 0; x < cols; x++) {
      const dx = (x - cx) / rx
      const dy = (y - cy) / ry
      const dist2 = dx * dx + dy * dy

      // Tilted ring equation (orbital attack-surface perimeter)
      const tiltX = dx * 0.86 + dy * 0.48
      const tiltY = -dx * 0.48 + dy * 0.86
      const ringDist = Math.abs(Math.hypot(tiltX * 0.62, tiltY * 2.15) - 1.0)
      const isFrontRing = tiltY > 0

      if (ringDist < 0.11 && (isFrontRing || dist2 > 1.0)) {
        const pulse = Math.sin(x * 0.45 - phase * 2.4)
        line += pulse > 0.35 ? '@' : pulse > -0.25 ? '#' : '='
      } else if (dist2 <= 1.0) {
        const z = Math.sqrt(1.0 - dist2)
        const lx = Math.cos(phase) * 0.65
        const ly = -0.35
        const lz = 0.68
        const light = Math.max(0.08, dx * lx + dy * ly + z * lz)
        const band = Math.sin((dx * 5 + phase * 1.4)) * 0.08
        const idx = Math.min(
          ASCII_RAMP.length - 1,
          Math.max(1, Math.floor((light + band) * (ASCII_RAMP.length - 1))),
        )
        line += ASCII_RAMP[idx]
      } else {
        // Sparse telemetry coordinate grid stars
        const hash = (x * 37 + y * 91) % 73
        line += hash === 0 ? ':' : hash === 3 ? '.' : ' '
      }
    }
    lines.push(line)
  }
  return lines.join('\n')
}

function AsciiCoreViewport() {
  const [phase, setPhase] = useState(0.55)

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    let frame = 0
    let last = performance.now()
    const tick = (now: number) => {
      if (now - last > 85) {
        setPhase((p) => p + 0.09)
        last = now
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-bg p-3 select-none">
      <pre
        aria-label="Live ASCII Orbital Threat Surface Core"
        className="font-mono text-[8.5px] leading-[1.12] tracking-[0.06em] text-chrome/90 sm:text-[9.5px]"
      >
        {renderAsciiOrbit(phase)}
      </pre>
      <div className="pointer-events-none absolute inset-x-4 bottom-12 flex items-center justify-between border-t border-line/70 pt-2 font-mono text-[9px] uppercase tracking-[0.16em] text-faint">
        <span>NODE: GK-01 · OFFENSIVE CORE</span>
        <span className="text-accent">SCAN: ACTIVE</span>
      </div>
    </div>
  )
}

export function Hero() {
  const heroRef = useRef<HTMLElement>(null)
  const typed = useTyping(profile.roles)
  const [modeId, setModeId] = useState<(typeof viewportModes)[number]['id']>('noir')
  const activeMode = viewportModes.find((m) => m.id === modeId) ?? viewportModes[0]
  const arsenalCta = useScramble(`Explore Arsenal [${String(projects.length).padStart(2, '0')}]`)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const viewportY = useTransform(scrollYProgress, [0, 1], [0, -28])

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative overflow-hidden pt-12 pb-12 sm:pt-16 sm:pb-16 lg:pt-20 lg:pb-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Operator Identity & Single-Row Actions */}
          <div className="min-w-0 lg:col-span-7">
            <motion.p
              {...fadeUp(0)}
              className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent-soft sm:text-xs"
            >
              OFFENSIVE SECURITY &amp; RUST TOOLING_
            </motion.p>

            <motion.h1
              {...fadeUp(0.08)}
              className="hero-fluid-title mt-5 font-display font-bold tracking-tight text-ink sm:mt-6"
            >
              <span className="whitespace-nowrap">{profile.name}</span>
              <span className="hero-fluid-subtitle text-metallic-chrome mt-2.5 block font-semibold">
                {profile.headline}
                <span
                  aria-hidden="true"
                  className="caret ml-1.5 inline-block h-[0.14em] w-[0.55em] bg-accent align-baseline"
                />
              </span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.16)}
              className="mt-5 flex min-h-7 items-center gap-2 font-mono text-xs text-ink sm:mt-6 sm:text-base"
            >
              <Terminal className="h-4 w-4 shrink-0 text-accent" />
              <span className="truncate text-chrome">{typed}</span>
              <span className="caret inline-block h-4 w-[2px] shrink-0 bg-accent" />
            </motion.p>

            <motion.p
              {...fadeUp(0.24)}
              className="mt-4 max-w-xl text-sm leading-relaxed text-chrome/85 sm:text-base"
            >
              {profile.intro}
            </motion.p>

            {/* Balanced Single-Row Action Bar on Desktop */}
            <motion.div
              {...fadeUp(0.32)}
              className="mt-7 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <a
                href="#projects"
                onMouseEnter={arsenalCta.trigger}
                onFocus={arsenalCta.trigger}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-[2px] bg-accent px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-accent-soft sm:w-auto"
              >
                <span>{arsenalCta.display}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              {resumes.map((r) => (
                <a
                  key={r.id}
                  href={r.file}
                  download={r.downloadName}
                  title={r.subtitle}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-[2px] border border-line-strong bg-surface px-4 py-3 font-mono text-xs font-medium uppercase tracking-[0.1em] text-chrome transition hover:border-accent hover:text-ink sm:w-auto"
                >
                  <Download className="h-3.5 w-3.5 text-accent" />
                  {r.shortLabel} CV
                </a>
              ))}
            </motion.div>

            {/* Social Telemetry Links */}
            <motion.div
              {...fadeUp(0.4)}
              className="mt-7 flex flex-wrap items-center gap-2 border-t border-line pt-5"
            >
              {profile.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1.5 rounded-[2px] border border-line bg-surface px-2.5 py-1.5 font-mono text-[11px] text-chrome transition hover:border-accent/70 hover:text-ink"
                >
                  <SocialIcon
                    label={s.label}
                    className="h-3.5 w-3.5 shrink-0 text-chrome transition group-hover:text-accent"
                  />
                  <span className="font-medium text-ink">{s.label}</span>
                  <span className="hidden text-[10px] text-faint sm:inline">/{s.handle}</span>
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Dual-Mode Operator Telemetry Viewport ([ FIG.01 — GK-01 ]) */}
          <motion.div
            {...fadeUp(0.18)}
            style={{ y: viewportY }}
            className="relative mx-auto w-full max-w-sm min-w-0 will-change-transform lg:col-span-5 lg:max-w-none"
          >
            <div className="brutal-frame chrome-bezel group/vp relative rounded-[2px] p-2.5">
              {/* Top Specular Crimson Line */}
              <div className="laser-top-line pointer-events-none absolute inset-x-0 top-0 h-[1px]" />

              {/* Viewport Metadata Header */}
              <div className="mb-2 flex items-center justify-between gap-2 px-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-faint sm:text-[10px] sm:tracking-[0.16em]">
                <span className="whitespace-nowrap">[ FIG.01 · GK-01 ]</span>
                <span className="whitespace-nowrap text-chrome/75">{activeMode.meta}</span>
              </div>

              {/* Viewport Stage */}
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-line bg-bg">
                {/* Periodic Crimson Laser Scanline Pass */}
                <div
                  aria-hidden="true"
                  className="scanline-sweep pointer-events-none absolute inset-x-0 top-0 z-20 h-8 bg-gradient-to-b from-transparent via-accent/25 to-transparent"
                />

                {/* Interactive Corner Reticle Ticks (Tighten on Hover) */}
                <span className="pointer-events-none absolute left-2.5 top-2.5 z-20 h-3 w-3 border-l-2 border-t-2 border-accent transition-all duration-300 group-hover/vp:left-4 group-hover/vp:top-4" />
                <span className="pointer-events-none absolute right-2.5 top-2.5 z-20 h-3 w-3 border-r-2 border-t-2 border-chrome/50 transition-all duration-300 group-hover/vp:right-4 group-hover/vp:top-4 group-hover/vp:border-accent" />
                <span className="pointer-events-none absolute bottom-10 left-2.5 z-20 h-3 w-3 border-b-2 border-l-2 border-chrome/50 transition-all duration-300 group-hover/vp:bottom-11 group-hover/vp:left-4 group-hover/vp:border-accent" />
                <span className="pointer-events-none absolute bottom-10 right-2.5 z-20 h-3 w-3 border-b-2 border-r-2 border-accent transition-all duration-300 group-hover/vp:bottom-11 group-hover/vp:right-4" />

                {activeMode.src ? (
                  <motion.img
                    key={activeMode.id}
                    src={activeMode.src}
                    alt={`${profile.name} — Red Team & Offensive Security Specialist (${activeMode.label})`}
                    width={960}
                    height={1170}
                    initial={{ opacity: 0.35, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <AsciiCoreViewport />
                )}

                {/* Bottom Gradient + Telemetry Footer */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-t from-bg via-bg/75 to-transparent" />
                <div className="absolute inset-x-3 bottom-2.5 z-20 flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em]">
                  <span className="text-chrome/85">LAT 11°20&apos;N · LON 77°43&apos;E</span>
                  <span className="inline-flex items-center gap-1.5 text-accent">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    LIVE
                  </span>
                </div>
              </div>

              {/* Viewport Mode Switcher (3 Real Grades + ASCII Core) */}
              <div className="mt-2 grid grid-cols-4 gap-1 border-t border-line pt-2">
                {viewportModes.map((m) => {
                  const isActive = m.id === modeId
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setModeId(m.id)}
                      className={`rounded-[2px] px-1.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-wider transition ${
                        isActive
                          ? 'bg-accent text-white'
                          : 'border border-line bg-bg text-chrome hover:border-line-strong hover:text-ink'
                      }`}
                    >
                      {m.label}
                    </button>
                  )
                })}
              </div>
            </div>
          </motion.div>
        </div>

        {/* 4-Column Open Hairline Stat Strip (Valid HTML5 <dl> with <dt> + <dd> groups) */}
        <motion.dl
          {...fadeUp(0.45)}
          className="mt-12 grid grid-cols-2 border-y border-line sm:mt-16 md:grid-cols-4"
        >
          {stats.map((s, idx) => (
            <div
              key={s.label}
              className={`flex min-w-0 flex-col px-4 py-5 transition-colors hover:bg-surface/60 sm:px-6 sm:py-6 ${
                idx % 2 === 1 ? 'border-l border-line' : ''
              } ${idx >= 2 ? 'border-t border-line md:border-t-0 md:border-l' : ''}`}
            >
              <dt className="order-2 mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-chrome/85 sm:text-[11px]">
                {s.label}
              </dt>
              <dd className="order-1 font-mono text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                <CountUpMetric value={s.value} />
              </dd>
              <dd className="order-3 mt-1 font-mono text-[10px] text-faint">{s.sub}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  )
}
