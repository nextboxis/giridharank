import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import {
  GraduationCap,
  MapPin,
  ShieldCheck,
  Trophy,
  ArrowUpRight,
  Layers,
  GitBranch,
  Activity,
} from 'lucide-react'
import { about, certs, thmBadges, profile } from '../data/profile'
import { TryHackMeIcon, GithubIcon, TechBadgeIcon } from './BrandIcons'
import { useGithubStats } from '../hooks/useGithubStats'
import { Reveal, Section } from './Section'

const primaryStack = ['Python 3.12', 'Rust', 'React', 'TypeScript', 'Linux CLI', 'FastAPI', 'MCP']

export function About() {
  const { stats: gh, isLive } = useGithubStats(profile.githubUsername)
  const editorialRef = useRef<HTMLDivElement>(null)
  const killChainRef = useRef<HTMLDivElement>(null)
  const killChainInView = useInView(killChainRef, { once: true, amount: 0.15 })
  const { scrollYProgress } = useScroll({
    target: editorialRef,
    offset: ['start 0.95', 'start 0.55'],
  })
  const clauseOpacity = useTransform(scrollYProgress, [0, 1], [0.78, 1])

  return (
    <Section
      id="about"
      index="01"
      label="About & Live Telemetry"
      title="Offense-first security, backed by real engineering."
      meta="OPERATOR DOSSIER"
      surface="band"
    >
      {/* Two-Tone Editorial Statement with Scroll-Linked Illumination */}
      <div ref={editorialRef} className="border border-line bg-bg p-6 sm:p-8 md:p-10">
        <p className="font-display text-lg leading-snug tracking-tight text-ink sm:text-2xl md:text-[1.7rem] md:leading-[1.35]">
          {about.paragraphs[0]}{' '}
          <motion.span style={{ opacity: clauseOpacity }} className="text-chrome">
            {about.paragraphs[1]}
          </motion.span>
        </p>

        {/* 4-Stage Offensive & Defensive Kill-Chain with Deterministic Parent-Observed Fill */}
        <div
          ref={killChainRef}
          className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4"
        >
          {about.killChain.map((item, idx) => {
            const segmentsFilled = idx + 1
            const pct = segmentsFilled * 25
            const isFinal = segmentsFilled === 4
            return (
              <div
                key={item.step}
                className="group/kc flex min-w-0 flex-col justify-between bg-surface p-4 transition-colors hover:bg-elevated sm:p-5"
              >
                <div>
                  <span
                    className={`font-mono text-2xl font-bold transition-colors sm:text-3xl ${
                      isFinal
                        ? 'text-accent-soft'
                        : 'text-muted group-hover/kc:text-ink'
                    }`}
                  >
                    {item.step}
                  </span>
                  <h3 className="mt-2 font-display text-sm font-semibold text-ink sm:text-base">
                    {item.phase}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-chrome/85">{item.detail}</p>
                </div>

                {/* Hardware Segmented Progress Bar (Parent-Driven Deterministic Fill) */}
                <div className="mt-5 flex items-center gap-2 border-t border-line/70 pt-3">
                  <div className="grid flex-1 grid-cols-4 gap-1" aria-hidden="true">
                    {[1, 2, 3, 4].map((seg) => (
                      <div key={seg} className="h-1.5 overflow-hidden bg-elevated ring-1 ring-inset ring-line">
                        {seg <= segmentsFilled && (
                          <motion.span
                            initial={{ scaleX: 0 }}
                            animate={killChainInView ? { scaleX: 1 } : { scaleX: 0 }}
                            transition={{
                              duration: 0.36,
                              delay: idx * 0.1 + (seg - 1) * 0.065,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            className={`block h-full w-full origin-left ${
                              isFinal
                                ? 'bg-accent-soft shadow-[0_0_8px_rgba(244,73,72,0.45)]'
                                : 'bg-chrome'
                            }`}
                          />
                        )}
                      </div>
                    ))}
                  </div>
                  <span
                    className={`font-mono text-[10px] tabular-nums ${
                      isFinal ? 'font-semibold text-accent-soft' : 'text-chrome'
                    }`}
                  >
                    {pct}%
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Telemetry & Credentials Bento Grid */}
      <div className="mt-5 grid gap-5 md:grid-cols-5">
        {/* Academic Nodes + Core Stack */}
        <Reveal
          delay={0.06}
          className="brutal-frame flex min-w-0 flex-col justify-between rounded-[2px] p-5 sm:p-6 md:col-span-2"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                <GraduationCap className="h-3.5 w-3.5" />
                <span>Academic Nodes</span>
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-faint">
                [ M.Sc + B.Sc ]
              </span>
            </div>

            <ol className="mt-5 space-y-5 border-l border-line pl-4">
              {about.education.map((e) => (
                <li key={e.degree} className="relative">
                  <span
                    className={`absolute -left-[20.5px] top-1.5 h-2 w-2 ${
                      e.current ? 'bg-accent' : 'bg-chrome/45'
                    }`}
                  />
                  <p className="font-mono text-[11px] text-faint">
                    {e.period}
                    {e.current && <span className="ml-2 font-semibold text-accent">· ACTIVE</span>}
                  </p>
                  <p className="mt-1 font-display text-sm font-semibold text-ink sm:text-base">
                    {e.degree}
                  </p>
                  <p className="mt-0.5 text-xs text-chrome/80">{e.school}</p>
                </li>
              ))}
            </ol>

            <div className="mt-6 border-t border-line pt-5">
              <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                <Layers className="h-3.5 w-3.5 text-accent" />
                <span>Primary Stack</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {primaryStack.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-1.5 rounded-[2px] border border-line bg-bg px-2.5 py-1 font-mono text-[11px] text-chrome"
                  >
                    <TechBadgeIcon name={tech} className="h-3 w-3 text-accent" />
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-2 border-t border-line pt-4">
            <div className="flex items-center justify-between gap-2 border border-line bg-bg px-3 py-2.5 text-xs">
              <span className="inline-flex min-w-0 items-center gap-1.5 truncate font-mono text-[11px] text-chrome">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-accent" />
                <span className="truncate">{profile.location}</span>
              </span>
              <a
                href={profile.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="shrink-0 font-mono text-[11px] uppercase text-accent hover:underline"
              >
                Map ↗
              </a>
            </div>

            <div className="flex items-center justify-between gap-2 border border-accent/40 bg-accent/10 px-3 py-2.5">
              <div className="flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-wider text-ink">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-accent" />
                <span>Credentials Vault</span>
              </div>
              <a
                href="#certifications"
                className="shrink-0 font-mono text-xs font-semibold text-chrome hover:text-accent"
              >
                {certs.length} Certs →
              </a>
            </div>
          </div>
        </Reveal>

        {/* Right Stack: TryHackMe + GitHub API Telemetry */}
        <div className="grid min-w-0 gap-5 md:col-span-3">
          {/* TryHackMe Verified Live Badge */}
          <Reveal
            delay={0.1}
            className="brutal-frame flex min-w-0 flex-col justify-between rounded-[2px] p-5 sm:p-6"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="grid h-8 w-8 shrink-0 place-items-center border border-accent/40 bg-accent/10 text-accent">
                    <TryHackMeIcon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-sm font-semibold text-ink sm:text-base">
                        TryHackMe Verified Operator
                      </h3>
                      <span className="inline-flex items-center gap-1 border border-accent/40 bg-accent/10 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-accent">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                        LIVE
                      </span>
                    </div>
                    <p className="font-mono text-[11px] text-faint">
                      Top 260K+ Globally · 40+ Labs · Bronze League
                    </p>
                  </div>
                </div>

                <a
                  href={profile.socials[2].url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-[2px] border border-line-strong bg-bg px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-chrome transition hover:border-accent hover:text-ink"
                >
                  Verify
                  <ArrowUpRight className="h-3.5 w-3.5 text-accent" />
                </a>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border border-line bg-bg p-3">
                <a
                  href={profile.socials[2].url}
                  target="_blank"
                  rel="noreferrer"
                  className="block max-w-full overflow-hidden transition hover:opacity-95"
                  title="Giridharan K Official TryHackMe Live Badge"
                >
                  <img
                    src={profile.tryHackMeBadgeUrl}
                    alt="Giridharan K TryHackMe Official Live Badge"
                    width={329}
                    height={88}
                    loading="lazy"
                    className="h-auto w-auto max-w-full sm:max-h-16"
                  />
                </a>
                <div className="font-mono text-[11px] text-chrome/80">
                  <p className="font-semibold text-ink">@{profile.socials[2].handle}</p>
                  <p className="text-[10px] text-faint">tryhackme-badges.s3</p>
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-3 lg:grid-cols-4">
              {thmBadges.map((b) => (
                <div
                  key={b.name}
                  className="flex min-w-0 items-start gap-2 bg-bg p-2.5 transition hover:bg-elevated"
                >
                  <Trophy className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                  <div className="min-w-0">
                    <p className="truncate font-mono text-[11px] font-semibold text-ink">{b.name}</p>
                    <p className="truncate text-[10px] text-faint">{b.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Live GitHub API Telemetry */}
          <Reveal
            delay={0.14}
            className="brutal-frame flex min-w-0 flex-col justify-between rounded-[2px] p-5 sm:p-6"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
                <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                  <GithubIcon className="h-4 w-4" />
                  <span>GitHub Telemetry · {gh.username}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-chrome">
                    <Activity className="h-3 w-3 text-accent" />
                    {isLive ? 'API LIVE' : 'VERIFIED'} · {gh.publicRepos} REPOS
                  </span>
                  <a
                    href={`https://github.com/${gh.username}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-0.5 font-mono text-[11px] uppercase text-accent hover:underline"
                  >
                    Open <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </div>

              {/* Language Bar */}
              <div className="mt-4">
                <div className="flex h-1.5 w-full overflow-hidden bg-bg">
                  {gh.topLanguages.map((lang, idx) => (
                    <div
                      key={lang.language}
                      style={{ width: `${lang.percent}%` }}
                      className={
                        idx === 0
                          ? 'bg-accent'
                          : idx === 1
                            ? 'bg-chrome'
                            : idx === 2
                              ? 'bg-chrome/55'
                              : 'bg-line-strong'
                      }
                      title={`${lang.language}: ${lang.percent}%`}
                    />
                  ))}
                </div>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-chrome/80">
                  {gh.topLanguages.map((lang, idx) => (
                    <span key={lang.language} className="inline-flex items-center gap-1.5">
                      <span
                        className={`h-1.5 w-1.5 ${
                          idx === 0
                            ? 'bg-accent'
                            : idx === 1
                              ? 'bg-chrome'
                              : idx === 2
                                ? 'bg-chrome/55'
                                : 'bg-line-strong'
                        }`}
                      />
                      {lang.language} ({lang.percent}%)
                    </span>
                  ))}
                </div>
              </div>

              {/* Recent Repositories */}
              <div className="mt-4 divide-y divide-line border border-line bg-bg">
                {gh.recentRepos.slice(0, 3).map((repo) => (
                  <a
                    key={repo.name}
                    href={repo.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-3 px-3.5 py-2.5 transition hover:bg-surface"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <GitBranch className="h-3.5 w-3.5 shrink-0 text-accent" />
                        <p className="truncate font-mono text-xs font-semibold text-ink group-hover:text-accent">
                          {repo.name}
                        </p>
                      </div>
                      <p className="mt-0.5 truncate text-[11px] text-faint">{repo.description}</p>
                    </div>
                    <span className="shrink-0 border border-line bg-surface px-2 py-0.5 font-mono text-[10px] text-chrome">
                      {repo.language}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
