import { Briefcase, FileCheck2, ArrowUpRight } from 'lucide-react'
import { experience } from '../data/profile'
import { Reveal, Section } from './Section'

export function Experience() {
  return (
    <Section
      id="experience"
      index="05"
      label="Experience & Simulations"
      title="Internship & industry simulations."
      meta={`${String(experience.length).padStart(2, '0')} RECORDS`}
      surface="band"
    >
      <div className="divide-y divide-line border-y border-line bg-bg/60">
        {experience.map((e, i) => (
          <Reveal key={e.company} delay={i * 0.04}>
            <div className="group relative grid gap-4 px-3 py-6 transition-colors hover:bg-surface sm:px-5 md:grid-cols-12 md:items-center">
              <span className="pointer-events-none absolute inset-y-0 left-0 w-[2px] bg-accent opacity-0 transition-opacity group-hover:opacity-100" />

              <div className="flex items-start gap-3.5 md:col-span-4 md:items-center">
                <span className="mt-0.5 w-6 shrink-0 font-mono text-xs text-faint group-hover:text-accent md:mt-0">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="grid h-8 w-8 shrink-0 place-items-center border border-line-strong bg-surface text-accent">
                  <Briefcase className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-base font-semibold text-ink sm:text-lg">
                    {e.company}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-faint">
                    {e.type}
                  </p>
                </div>
              </div>

              <div className="md:col-span-6">
                <p className="font-display text-sm font-semibold text-ink sm:text-base">{e.role}</p>
                <p className="mt-1 text-xs leading-relaxed text-chrome/85 sm:text-sm">{e.details}</p>
              </div>

              <div className="md:col-span-2 md:text-right">
                <a
                  href={e.cert}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-[2px] border border-line-strong bg-bg px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-wider text-chrome transition hover:border-accent hover:text-ink"
                >
                  <FileCheck2 className="h-3.5 w-3.5 text-accent" />
                  <span>Verify PDF</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
