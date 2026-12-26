import { motion, useScroll, useMotionValueEvent } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Download, FileDown, Menu, Search, X } from 'lucide-react'
import { profile, resumes } from '../data/profile'

const links = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#walkthroughs', label: 'Walkthroughs' },
  { href: '#experience', label: 'Experience' },
  { href: '#certifications', label: 'Certifications' },
  { href: '#blog', label: 'Blog' },
  { href: '#contact', label: 'Contact' },
]

export function Navbar({ onOpenCommand }: { onOpenCommand: () => void }) {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [resumeOpen, setResumeOpen] = useState(false)
  const resumeMenuRef = useRef<HTMLDivElement>(null)
  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 20))

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        onOpenCommand()
      } else if (e.key === 'Escape') {
        setResumeOpen(false)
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

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled || open
          ? 'bg-gradient-to-b from-bg/95 via-bg/85 to-transparent backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group inline-flex items-center gap-1.5 font-display text-base font-bold tracking-tight text-ink transition hover:text-chrome sm:text-lg"
        >
          <span>{profile.name}</span>
          <span className="h-1.5 w-1.5 rounded-full bg-accent transition-transform duration-300 group-hover:scale-125" />
        </a>

        <div className="hidden items-center gap-6 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative py-1 text-sm text-chrome/85 transition duration-300 hover:text-ink after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 hover:after:scale-x-100"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenCommand}
            aria-label="Open command menu"
            className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-surface text-chrome transition hover:border-accent hover:text-ink lg:hidden"
          >
            <Search className="h-4 w-4" />
          </button>

          <div ref={resumeMenuRef} className="relative hidden sm:block">
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              aria-expanded={resumeOpen}
              aria-haspopup="menu"
              onClick={() => setResumeOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-1.5 text-xs font-medium text-ink transition hover:border-accent"
            >
              <FileDown className="h-3.5 w-3.5 text-accent" />
              Resumes
              <ChevronDown className={`h-3.5 w-3.5 text-chrome transition-transform ${resumeOpen ? 'rotate-180' : ''}`} />
            </motion.button>

            {resumeOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-72 rounded-2xl border border-line bg-surface p-2 shadow-2xl"
              >
                {resumes.map((r) => (
                  <div
                    key={r.id}
                    className="flex items-center justify-between gap-1 rounded-xl p-1.5 transition hover:bg-elevated"
                  >
                    <a
                      href={r.file}
                      target="_blank"
                      rel="noreferrer"
                      role="menuitem"
                      onClick={() => setResumeOpen(false)}
                      className="min-w-0 flex-1 px-2 py-1"
                    >
                      <p className="text-xs font-semibold text-ink">{r.label}</p>
                      <p className="truncate text-[11px] text-faint">{r.subtitle}</p>
                    </a>
                    <a
                      href={r.file}
                      download={r.downloadName}
                      aria-label={`Download ${r.label}`}
                      onClick={() => setResumeOpen(false)}
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-line bg-bg text-chrome transition hover:border-accent hover:text-accent"
                    >
                      <Download className="h-3.5 w-3.5" />
                    </a>
                  </div>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-surface lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="border-b border-line bg-bg/98 px-5 py-4 shadow-2xl backdrop-blur-md lg:hidden"
        >
          <div className="grid grid-cols-2 gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm text-muted transition hover:bg-surface hover:text-ink"
              >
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
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:underline"
                >
                  <FileDown className="h-3.5 w-3.5" /> {r.label}
                </a>
              ))}
            </div>
            <button
              onClick={() => {
                setOpen(false)
                onOpenCommand()
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-1.5 font-mono text-xs text-chrome"
            >
              <Search className="h-3.5 w-3.5 text-accent" /> Quick Search
            </button>
          </div>
        </motion.div>
      )}
    </motion.header>
  )
}
