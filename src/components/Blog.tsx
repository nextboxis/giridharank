import { ArrowUpRight, BookOpen, Calendar, Clock } from 'lucide-react'
import { blogPosts, profile } from '../data/profile'
import { MediumIcon } from './BrandIcons'
import { Reveal, Section } from './Section'
import { SpotlightCard } from './SpotlightCard'

export function Blog() {
  return (
    <Section
      id="blog"
      index="07"
      label="Writing & Field Notes"
      title="Technical writeups, logged."
      meta={`${String(blogPosts.length).padStart(2, '0')} ENTRIES`}
      surface="band"
    >
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <p className="max-w-2xl text-sm leading-relaxed text-chrome/85">
          Field notes on API security, OWASP exploitation, malware behavior, and the security tools I build along the way.
        </p>

        <a
          href={profile.mediumUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-[2px] border border-line-strong bg-bg px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink transition hover:border-accent"
        >
          <MediumIcon className="h-3.5 w-3.5 text-accent" />
          <span>Follow @giridharank790</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-accent" />
        </a>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {blogPosts.map((post, i) => (
          <Reveal key={post.id} delay={i * 0.08} className="min-w-0">
            <a
              href={post.url}
              target="_blank"
              rel="noreferrer"
              className="group relative block h-full min-w-0 border border-line bg-bg transition hover:border-accent/65"
            >
              <SpotlightCard className="h-full p-5 sm:p-7">
                <span className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-accent opacity-0 transition-opacity group-hover:opacity-100" />

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
                    <span className="inline-flex items-center gap-1.5 text-accent">
                      <MediumIcon className="h-3 w-3" />
                      LOG // {String(i + 1).padStart(2, '0')}
                    </span>
                    <div className="flex items-center gap-3 text-chrome/80">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {post.date}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {post.readTime}
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold leading-snug tracking-tight text-ink transition group-hover:text-accent sm:text-2xl">
                    {post.title}
                  </h3>

                  <p className="mt-3 text-xs leading-relaxed text-chrome/85 sm:text-sm">{post.summary}</p>

                  <div className="mt-4 overflow-hidden border border-line bg-surface p-3 font-mono text-[10px] leading-relaxed text-chrome sm:p-3.5 sm:text-[11px]">
                    <pre className="overflow-x-auto whitespace-pre-wrap break-words">{post.snippet}</pre>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.map((t) => (
                      <span
                        key={t}
                        className="border border-line bg-surface px-2 py-0.5 font-mono text-[10px] text-chrome"
                      >
                        #{t}
                      </span>
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                    <BookOpen className="h-3.5 w-3.5" />
                    Read Log
                    <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </SpotlightCard>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
