import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Crosshair,
  GlobeLock,
  Wifi,
  Binary,
  ShieldCheck,
  KeyRound,
  Code2,
  Cpu,
} from 'lucide-react'
import { skills, type SkillGroup } from '../data/profile'
import { Reveal, Section } from './Section'
import { SpotlightCard } from './SpotlightCard'

const focusLabel = { offense: 'OFFENSE', defense: 'DEFENSE', build: 'BUILD // AI' } as const

function GroupIcon({ icon }: { icon: string }) {
  const cls = 'h-4 w-4 text-accent'
  switch (icon) {
    case 'crosshair':
      return <Crosshair className={cls} />
    case 'globe-lock':
      return <GlobeLock className={cls} />
    case 'wifi':
      return <Wifi className={cls} />
    case 'binary':
      return <Binary className={cls} />
    case 'shield-check':
      return <ShieldCheck className={cls} />
    case 'key-round':
      return <KeyRound className={cls} />
    case 'code':
      return <Code2 className={cls} />
    default:
      return <Cpu className={cls} />
  }
}

export function Skills() {
  const [filter, setFilter] = useState<'all' | SkillGroup['focus']>('all')
  const filtered = filter === 'all' ? skills : skills.filter((s) => s.focus === filter)

  const tabs = [
    { id: 'all' as const, label: 'All Domains', count: skills.length },
    { id: 'offense' as const, label: 'Red Team & Offense', count: skills.filter((s) => s.focus === 'offense').length },
    { id: 'defense' as const, label: 'Defense & Cloud', count: skills.filter((s) => s.focus === 'defense').length },
    { id: 'build' as const, label: 'Full-Stack & AI', count: skills.filter((s) => s.focus === 'build').length },
  ]

  return (
    <Section
      id="skills"
      index="02"
      label="Skills & Arsenal"
      title="The technical toolkit."
      meta={`${String(skills.length).padStart(2, '0')} CAPABILITIES`}
      surface="base"
    >
      <div className="mb-8 flex flex-wrap gap-1.5">
        {tabs.map((tab) => {
          const active = filter === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`relative rounded-[2px] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.12em] transition ${
                active
                  ? 'text-white'
                  : 'border border-line bg-surface text-chrome hover:border-line-strong hover:text-ink'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="skills-pill"
                  className="absolute inset-0 rounded-[2px] bg-accent"
                  transition={{ type: 'spring', bounce: 0.15, duration: 0.4 }}
                />
              )}
              <span className="relative">
                {tab.label}{' '}
                <span className={active ? 'text-white/75' : 'text-faint'}>[{tab.count}]</span>
              </span>
            </button>
          )
        })}
      </div>

      <div className="grid gap-px border border-line bg-line sm:grid-cols-2">
        {filtered.map((g, i) => (
          <Reveal
            key={g.title}
            delay={(i % 4) * 0.04}
            className="group relative min-w-0 bg-bg transition-colors hover:bg-surface"
          >
            <SpotlightCard className="h-full p-5 sm:p-7">
              {/* Hover top crimson edge */}
              <span className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-accent opacity-0 transition-opacity group-hover:opacity-100" />

              <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-line/70 pb-3.5">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center border border-line-strong bg-surface">
                    <GroupIcon icon={g.icon} />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] text-faint">
                      MOD.{String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-display text-base font-semibold text-ink sm:text-lg">
                      {g.title}
                    </h3>
                  </div>
                </div>
                <span
                  className={`border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] ${
                    g.focus === 'offense'
                      ? 'border-accent/45 bg-accent/10 text-accent'
                      : 'border-line-strong bg-surface text-chrome'
                  }`}
                >
                  {focusLabel[g.focus]}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {g.items.map((s) => (
                  <span
                    key={s}
                    className="rounded-[2px] border border-line bg-surface px-2.5 py-1 font-mono text-[11px] text-chrome transition group-hover:border-line-strong group-hover:text-ink"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
