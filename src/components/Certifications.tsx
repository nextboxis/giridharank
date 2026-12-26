import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Award,
  FileText,
  Image as ImageIcon,
  Eye,
  ExternalLink,
  Download,
  ShieldCheck,
} from 'lucide-react'
import { certCategories, certs, type Cert, type CertCategory } from '../data/profile'
import { Modal } from './Modal'
import { Section } from './Section'
import { SpotlightCard } from './SpotlightCard'

const isImage = (f: string) => /\.(png|jpe?g|webp|svg)$/i.test(f)
const path = (f: string) => `/certificates/${f}`

export function Certifications() {
  const [filter, setFilter] = useState<'All' | CertCategory>('All')
  const [active, setActive] = useState<Cert | null>(null)

  const list = useMemo(() => (filter === 'All' ? certs : certs.filter((c) => c.category === filter)), [filter])
  const tabs: ('All' | CertCategory)[] = ['All', ...certCategories]

  return (
    <Section
      id="certifications"
      index="06"
      label="Certifications Vault"
      title={<>{certs.length} certifications, all verifiable.</>}
      meta={`${certs.length} CREDENTIALS`}
      surface="base"
    >
      <div className="flex flex-wrap gap-1.5">
        {tabs.map((t) => {
          const count = t === 'All' ? certs.length : certs.filter((c) => c.category === t).length
          const on = filter === t
          return (
            <button
              key={t}
              type="button"
              onClick={() => setFilter(t)}
              className={`relative rounded-[2px] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.12em] transition ${
                on
                  ? 'text-white'
                  : 'border border-line bg-surface text-chrome hover:border-line-strong hover:text-ink'
              }`}
            >
              {on && (
                <motion.span
                  layoutId="cert-pill"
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

      <motion.div
        layout
        className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {list.map((c, idx) => (
            <motion.button
              layout
              type="button"
              key={c.file + c.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, delay: (idx % 6) * 0.03 }}
              onClick={() => setActive(c)}
              className="group relative flex min-w-0 bg-bg text-left transition-colors hover:bg-surface"
            >
              <SpotlightCard radius={220} className="w-full p-5">
                <span className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-accent opacity-0 transition-opacity group-hover:opacity-100" />

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
                      <span className="text-accent">CERT-{String(idx + 1).padStart(2, '0')}</span>
                      <span>//</span>
                      <span className="text-chrome/80">{c.category}</span>
                    </span>
                    <div className="flex items-center gap-1">
                      {c.verifyUrl && (
                        <span className="border border-accent/45 bg-accent/10 px-1.5 py-0.5 font-mono text-[9px] uppercase text-accent">
                          CREDLY
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 border border-line-strong bg-surface px-1.5 py-0.5 font-mono text-[9px] uppercase text-chrome">
                        {isImage(c.file) ? <ImageIcon className="h-2.5 w-2.5" /> : <FileText className="h-2.5 w-2.5" />}
                        {isImage(c.file) ? 'IMG' : 'PDF'}
                      </span>
                    </div>
                  </div>
                  <p className="mt-3.5 font-display text-sm font-semibold leading-snug text-ink group-hover:text-accent sm:text-base">
                    {c.title}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-faint">{c.issuer}</p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-line/70 pt-3 font-mono text-[10px] uppercase tracking-wider text-faint transition group-hover:text-accent">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Eye className="h-3.5 w-3.5" />
                    Preview Certificate
                  </span>
                  <span>[→]</span>
                </div>
              </SpotlightCard>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <Modal open={!!active} onClose={() => setActive(null)} wide>
        {active && (
          <div>
            {/* Sticky Header with Immediate Above-the-Fold Actions */}
            <div className="border-b border-line bg-surface p-4 pr-14 sm:p-5 sm:pr-16">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div className="min-w-0">
                  <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                    <Award className="h-3.5 w-3.5" />
                    {active.category} // {active.issuer}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold tracking-tight text-ink sm:text-xl">
                    {active.title}
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={path(active.file)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-[2px] bg-accent px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-white transition hover:bg-accent-soft"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Open Full Size
                  </a>
                  <a
                    href={path(active.file)}
                    download
                    className="inline-flex items-center gap-1.5 rounded-[2px] border border-line-strong bg-bg px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider text-chrome transition hover:border-chrome hover:text-ink"
                  >
                    <Download className="h-3.5 w-3.5 text-accent" />
                    Download
                  </a>
                  {active.verifyUrl && (
                    <a
                      href={active.verifyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-[2px] border border-accent/45 bg-accent/10 px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider text-accent transition hover:bg-accent hover:text-white"
                    >
                      <ShieldCheck className="h-3.5 w-3.5" />
                      Verify Credential
                    </a>
                  )}
                </div>
              </div>
            </div>

            <div className="bg-black">
              {isImage(active.file) ? (
                <img
                  src={path(active.file)}
                  alt={active.title}
                  className="mx-auto max-h-[55vh] w-auto object-contain p-2 sm:max-h-[62vh]"
                />
              ) : (
                <iframe
                  src={`${path(active.file)}#view=FitH`}
                  title={active.title}
                  className="h-[48vh] w-full sm:h-[60vh]"
                />
              )}
            </div>

            {!isImage(active.file) && (
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-bg px-4 py-2.5 font-mono text-[10px] uppercase tracking-wider text-faint sm:px-5">
                <span>FILE // {active.file}</span>
                <span>Inline PDF blank on mobile? Use Open Full Size or Download above.</span>
              </div>
            )}
          </div>
        )}
      </Modal>
    </Section>
  )
}
