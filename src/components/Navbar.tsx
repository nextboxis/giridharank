import { motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ChevronDown, Download, FileDown, Menu, Search, X } from 'lucide-react'
import { resumes } from '../data/profile'
import { useScramble } from '../hooks/useScramble'

const links = [
  { id: 'about', num: '01', href: '#about', label: 'About' },
  { id: 'skills', num: '02', href: '#skills', label: 'Skills' },
  { id: 'projects', num: '03', href: '#projects', label: 'Arsenal' },
  { id: 'walkthroughs', num: '04', href: '#walkthroughs', label: 'Labs' },
  { id: 'experience', num: '05', href: '#experience', label: 'Exp' },
  { id: 'certifications', num: '06', href: '#certifications', label: 'Certs' },
  { id: 'blog', num: '07', href: '#blog', label: 'Blog' },
  { id: 'contact', num: '08', href: '#contact', label: 'Contact' },
]

export function Navbar({ onOpenCommand }: { onOpenCommand: () => void }) {
  const [open, setOpen] = useState(false)
  const [resumeOpen, setResumeOpen] = useState(false)
  const [activeId, setActiveId] = useState<string>('top')
  const [depth, setDepth] = useState(0)
  const resumeMenuRef = useRef<HTMLDivElement>(null)
  const engage = useScramble('Engage')
  const { scrollYProgress } = useScroll()

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setDepth(Math.round(v * 100))
  })

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        onOpenCommand()
      } else if (e.key === 'Escape') {
        setResumeOpen(false)
        setOpen(false)
      }
    }
    const onPointerDown = (e: MouseEvent) => {
      if (resumeMenuRef.current && !resumeMenuRef.current.contains(e.target as Node)) {
        setResumeOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    document.addEventListener('mousedown', onPointerDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('mousedown', onPointerDown)
    }
  }, [onOpenCommand])

  useEffect(() => {
    const sectionIds = ['top', ...links.map((l) => l.id)]
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)
    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: [0.05, 0.25, 0.5] },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <>
    <header className="sticky top-0 z-40 border-b border-line bg-bg/95 backdrop-blur-md">
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group inline-flex shrink-0 items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink transition hover:text-chrome sm:text-sm"
        >
          {/* Geometric Crimson Tactical Monogram */}
          <span className="grid h-5 w-5 grid-cols-2 grid-rows-2 gap-[2px] p-[2px]" aria-hidden="true">
            <span className="bg-accent" />
            <span className="bg-chrome/40 transition-colors group-hover:bg-accent" />
            <span className="bg-accent" />
            <span className="bg-accent" />
          </span>
          <span>
            GIRIDHARAN<span className="text-accent">/</span>K
          </span>
        </a>

        <div className="hidden items-center gap-0.5 lg:flex xl:gap-1">
          {links.map((l) => {
            const isActive = activeId === l.id
            return (
              <a
                key={l.href}
                href={l.href}
                className={`whitespace-nowrap px-1.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.08em] transition xl:px-2 xl:text-[11px] ${
                  isActive ? 'text-ink' : 'text-faint hover:text-chrome'
                }`}
              >
                <span className={isActive ? 'text-accent' : 'opacity-0'} aria-hidden={!isActive}>
                  [
                </span>
                {l.num} {l.label}
                <span className={isActive ? 'text-accent' : 'opacity-0'} aria-hidden={!isActive}>
                  ]
                </span>
              </a>
            )
          })}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open command menu"
            className="grid h-9 w-9 place-items-center rounded-[2px] border border-line bg-surface text-chrome transition hover:border-accent hover:text-ink lg:hidden"
          >
            <Search className="h-4 w-4" />
          </button>

          <div ref={resumeMenuRef} className="relative hidden sm:block">
            <button
              type="button"
              aria-expanded={resumeOpen}
              aria-haspopup="menu"
              onClick={() => setResumeOpen((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-[2px] border px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.12em] transition ${
                resumeOpen
                  ? 'border-accent bg-elevated text-ink'
                  : 'border-line-strong bg-surface text-ink hover:border-accent'
              }`}
            >
              <FileDown className="h-3.5 w-3.5 text-accent" />
              Resumes
              <ChevronDown
                className={`h-3.5 w-3.5 text-chrome transition-transform ${resumeOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {resumeOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-76 rounded-[2px] border border-line-strong bg-surface p-1.5 shadow-2xl"
              >
                <p className="border-b border-line px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
                  // SELECT TARGET RESUME
                </p>
                {resumes.map((r) => (
                  <div
                    key={r.id}
                    className="mt-1 flex items-center justify-between gap-1 rounded-[2px] p-1 transition hover:bg-elevated"
                  >
                    <a
                      href={r.file}
                      target="_blank"
                      rel="noreferrer"
                      role="menuitem"
                      onClick={() => setResumeOpen(false)}
                      className="min-w-0 flex-1 px-2 py-1"
                    >
                      <p className="font-mono text-xs font-semibold uppercase tracking-wide text-ink">
                        {r.label}
                      </p>
                      <p className="mt-0.5 truncate text-[11px] text-faint">{r.subtitle}</p>
                    </a>
                    <a
                      href={r.file}
                      download={r.downloadName}
                      aria-label={`Download ${r.label}`}
                      onClick={() => setResumeOpen(false)}
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-[2px] border border-line bg-bg text-chrome transition hover:border-accent hover:text-accent"
                    >
                      <Download className="h-3.5 w-3.5" />
                    </a>
                  </div>
                ))}
              </div>
            )}
          </div>

          <a
            href="#contact"
            onMouseEnter={engage.trigger}
            onFocus={engage.trigger}
            className="hidden items-center gap-1.5 rounded-[2px] bg-accent px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-accent-soft xl:inline-flex"
          >
            <span>{engage.display}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            className="grid h-9 w-9 place-items-center rounded-[2px] border border-line bg-surface text-chrome transition hover:border-accent hover:text-ink lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="border-b border-line bg-bg px-5 py-4 shadow-2xl lg:hidden"
        >
          <div className="grid grid-cols-2 gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`rounded-[2px] px-3 py-2 font-mono text-xs uppercase tracking-[0.12em] transition hover:bg-surface hover:text-ink ${
                  activeId === l.id ? 'border-l-2 border-accent bg-surface text-ink' : 'text-muted'
                }`}
              >
                <span className="mr-1.5 text-accent">{l.num}</span>
                {l.label}
              </a>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3">
            <div className="flex flex-wrap items-center gap-3">
              {resumes.map((r) => (
                <a
                  key={r.id}
                  href={r.file}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-accent hover:underline"
                >
                  <FileDown className="h-3.5 w-3.5" /> {r.shortLabel} PDF
                </a>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                setOpen(false)
                onOpenCommand()
              }}
              className="inline-flex items-center gap-1.5 rounded-[2px] border border-line-strong bg-surface px-2.5 py-1.5 font-mono text-[11px] uppercase text-chrome"
            >
              <Search className="h-3.5 w-3.5 text-accent" /> Search
            </button>
          </div>
        </motion.div>
      )}
    </header>

      {/* Subtle Floating Scroll Telemetry HUD (viewport bottom-left, outside backdrop-blur header) */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{ opacity: depth > 3 ? 1 : 0, y: depth > 3 ? 0 : 8 }}
        transition={{ duration: 0.22 }}
        className="pointer-events-none fixed bottom-4 left-4 z-30 hidden items-center gap-2 rounded-[2px] border border-line-strong bg-bg/92 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-faint backdrop-blur-md md:flex"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
        <span className="tabular-nums text-chrome">DEPTH {String(depth).padStart(2, '0')}%</span>
        <span className="text-line-strong">//</span>
        <span className="text-accent">
          {links.find((l) => l.id === activeId)?.num ?? '00'}{' '}
          {links.find((l) => l.id === activeId)?.label ?? 'TOP'}
        </span>
      </motion.div>
    </>
  )
}
