import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  Terminal,
  CheckCircle2,
  AlertTriangle,
  Wrench,
  Users,
} from 'lucide-react'
import {
  projectCategories,
  projects,
  type Project,
  type ProjectCategory,
} from '../data/profile'
import { GithubIcon, TechBadgeIcon } from './BrandIcons'
import { Modal } from './Modal'
import { Section } from './Section'
import { ToolSchematic } from './ToolSchematic'

export function Projects() {
  const [filter, setFilter] = useState<'All' | ProjectCategory>('All')
  const [active, setActive] = useState<Project | null>(null)

  const list = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  )
  const tabs: ('All' | ProjectCategory)[] = ['All', ...projectCategories]

  return (
    <Section
      id="projects"
      index="03"
      label="Selected Arsenal"
      title="Tools built to attack, detect, and defend."
      meta={`${String(projects.length).padStart(2, '0')} TOOLS`}
      surface="band"
    >
      {/* Sharp Telemetry Filter Bar */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-1.5">
          {tabs.map((t) => {
            const count = t === 'All' ? projects.length : projects.filter((p) => p.category === t).length
            const on = filter === t
            return (
              <button
                key={t}
                type="button"
                onClick={() => setFilter(t)}
                className={`relative rounded-[2px] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.12em] transition ${
                  on
                    ? 'text-white'
                    : 'border border-line bg-bg text-chrome hover:border-line-strong hover:text-ink'
                }`}
              >
                {on && (
                  <motion.span
                    layoutId="proj-pill"
                    className="absolute inset-0 rounded-[2px] bg-accent"
                    transition={{ type: 'spring', bounce: 0.15, duration: 0.4 }}
                  />
                )}
                <span className="relative">
                  {t} <span className={on ? 'text-white/75' : 'text-faint'}>[{count}]</span>
                </span>
              </button>
            )
          })}
        </div>

        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
          Click any row for full architecture &amp; CLI trace
        </span>
      </div>

      {/* Compact Scannable Arsenal Index List (Haruki-Inspired Rows) */}
      <div className="divide-y divide-line border-y border-line bg-bg/60">
        <AnimatePresence mode="popLayout">
          {list.map((p, idx) => (
            <motion.article
              layout
              key={p.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.32, delay: idx * 0.035, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setActive(p)}
              className="group relative flex cursor-pointer flex-col gap-4 px-3 py-5 transition-colors hover:bg-surface sm:px-5 lg:flex-row lg:items-center lg:gap-6 lg:py-5"
            >
              {/* Active left edge marker on hover */}
              <span className="pointer-events-none absolute inset-y-0 left-0 w-[2px] bg-accent opacity-0 transition-opacity group-hover:opacity-100" />

              {/* Index + Bespoke Monochrome Schematic */}
              <div className="flex items-center gap-4">
                <span className="w-6 shrink-0 font-mono text-xs text-faint group-hover:text-accent">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <ToolSchematic id={p.id} />
                <div className="min-w-0 lg:hidden">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                    {p.tag}
                  </span>
                  <h3 className="font-display text-lg font-bold tracking-tight text-ink group-hover:text-accent">
                    {p.name}
                  </h3>
                </div>
              </div>

              {/* Center Identity & Summary */}
              <div className="min-w-0 flex-1">
                <div className="hidden items-baseline gap-3 lg:flex">
                  <h3 className="font-display text-xl font-bold tracking-tight text-ink transition-colors group-hover:text-accent">
                    {p.name}
                  </h3>
                  <span className="truncate font-mono text-[11px] text-faint">
                    // {p.projectType}
                  </span>
                </div>

                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-chrome/85 sm:text-sm lg:max-w-2xl">
                  {p.summary}
                </p>

                <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                  <span className="hidden border border-accent/40 bg-accent/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent lg:inline">
                    {p.tag}
                  </span>
                  {p.metrics.slice(0, 2).map((m) => (
                    <span
                      key={m}
                      className="border border-line bg-surface px-2 py-0.5 font-mono text-[10px] text-chrome"
                    >
                      {m}
                    </span>
                  ))}
                  {p.tech.slice(0, 3).map((t) => (
                    <span
                      key={t}
                      className="hidden border border-line/80 bg-bg px-2 py-0.5 font-mono text-[10px] text-faint sm:inline"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Actions & Year */}
              <div className="flex shrink-0 items-center justify-between gap-3 border-t border-line/60 pt-3 lg:flex-col lg:items-end lg:border-t-0 lg:pt-0">
                <span className="font-mono text-[11px] text-faint">{p.period}</span>
                <div className="flex items-center gap-2">
                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${p.name} GitHub Repository`}
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 rounded-[2px] border border-line-strong bg-bg px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-chrome transition hover:border-accent hover:text-ink"
                  >
                    <GithubIcon className="h-3 w-3" />
                    <span>Repo</span>
                  </a>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      setActive(p)
                    }}
                    className="inline-flex items-center gap-1 rounded-[2px] border border-accent/45 bg-accent/10 px-2.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-accent transition hover:bg-accent hover:text-white"
                  >
                    Inspect
                    <ArrowUpRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>

      {/* Full Case-Study Detail Modal (Single-Accent Crimson + Chrome Hierarchy) */}
      <Modal open={!!active} onClose={() => setActive(null)} wide>
        {active && (
          <div className="p-5 sm:p-7 md:p-9">
            <div className="flex flex-wrap items-center gap-2 pr-10">
              <span className="inline-flex items-center gap-1.5 border border-accent/45 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-widest text-accent">
                <Terminal className="h-3 w-3" />
                {active.tag}
              </span>
              <span className="border border-line bg-bg px-2.5 py-0.5 font-mono text-[11px] text-faint">
                {active.period}
              </span>
            </div>

            <h3 className="mt-3 pr-10 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              {active.name}
            </h3>
            <p className="mt-1 font-mono text-xs text-accent">// {active.projectType}</p>
            <p className="mt-3 text-sm leading-relaxed text-ink/90 sm:text-base">{active.description}</p>

            {/* Key Metrics Row */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {active.metrics.map((m) => (
                <span
                  key={m}
                  className="border border-accent/35 bg-accent/10 px-2.5 py-1 font-mono text-[11px] font-medium text-ink"
                >
                  {m}
                </span>
              ))}
            </div>

            {/* Problem & Solution — Strict Single-Accent Crimson/Chrome Hierarchy */}
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="border border-line bg-bg p-4">
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                  <span>01 // The Problem</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-chrome/90 sm:text-sm">{active.problem}</p>
              </div>

              <div className="border border-line bg-bg p-4">
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">
                  <Wrench className="h-3.5 w-3.5 shrink-0 text-accent" />
                  <span>02 // The Solution</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-chrome/90 sm:text-sm">{active.solution}</p>
              </div>
            </div>

            {/* Practical Use Cases */}
            <div className="mt-4 border border-line bg-bg p-4 sm:p-5">
              <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
                <Users className="h-3.5 w-3.5 shrink-0" />
                <span>03 // Operators &amp; Real-World Use Cases</span>
              </div>
              <div className="mt-3.5 grid gap-3 sm:grid-cols-3">
                {active.useCases.map((u) => (
                  <div key={u.role} className="border border-line bg-surface p-3.5">
                    <p className="font-mono text-xs font-semibold uppercase tracking-wide text-ink">
                      {u.role}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-chrome/85">{u.scenario}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Terminal Trace */}
            <div className="mt-4 border border-line-strong bg-bg p-3.5 font-mono text-[11px] text-chrome sm:p-4 sm:text-xs">
              <p className="mb-2 border-b border-line pb-1.5 text-[10px] uppercase tracking-[0.18em] text-faint">
                $ CLI Execution Preview
              </p>
              <pre className="overflow-x-auto whitespace-pre-wrap break-words">{active.snippet}</pre>
            </div>

            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
              Architecture &amp; Engineering Highlights
            </p>
            <ul className="mt-3 space-y-2">
              {active.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-xs text-ink/90 sm:text-sm">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
              Tech Stack
            </p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {active.tech.map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-1.5 border border-line-strong bg-elevated px-2.5 py-1 font-mono text-[11px] text-chrome"
                >
                  <TechBadgeIcon name={t} className="h-3.5 w-3.5 text-accent" />
                  {t}
                </span>
              ))}
            </div>

            {/* Quick Project Switcher */}
            <div className="mt-6 border-t border-line pt-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                Switch Arsenal Tool
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {projects.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setActive(p)}
                    className={`rounded-[2px] px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider transition ${
                      p.id === active.id
                        ? 'bg-accent text-white'
                        : 'border border-line bg-bg text-chrome hover:border-line-strong hover:text-ink'
                    }`}
                  >
                    {p.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5 border-t border-line pt-5">
              <a
                href={active.repo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-[2px] bg-accent px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-accent-soft"
              >
                <GithubIcon className="h-4 w-4" />
                View on GitHub
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => setActive(null)}
                className="rounded-[2px] border border-line-strong bg-bg px-5 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-chrome transition hover:text-ink"
              >
                Close [ESC]
              </button>
            </div>
          </div>
        )}
      </Modal>
    </Section>
  )
}
