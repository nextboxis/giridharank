import { motion, type HTMLMotionProps } from 'framer-motion'
import type { ReactNode } from 'react'

/** GPU-accelerated fade + slide-up when the element scrolls into view. */
export function Reveal({
  children,
  delay = 0,
  className = '',
  ...rest
}: { children: ReactNode; delay?: number } & HTMLMotionProps<'div'>) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05, margin: '-20px' }}
      transition={{ duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`min-w-0 will-change-transform ${className}`}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

/** Standard section wrapper with alternating matte bands, hairline draw, and clip-mask reveal. */
export function Section({
  id,
  index,
  label,
  title,
  meta,
  surface = 'base',
  children,
}: {
  id: string
  index: string
  label: string
  title: ReactNode
  meta?: string
  surface?: 'base' | 'band'
  children: ReactNode
}) {
  return (
    <section
      id={id}
      className={`border-t border-line py-16 sm:py-22 lg:py-28 ${
        surface === 'band' ? 'bg-band/95' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center justify-between gap-2 pb-3"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-faint">
              <span className="text-accent">{index}</span>
              <span className="mx-1.5 text-line-strong">//</span>
              <span className="text-chrome/85">{label}</span>
            </p>
            {meta && (
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
                [ {meta} ]
              </span>
            )}
          </motion.div>

          {/* Animated left-to-right telemetry hairline draw */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="h-[1px] w-full origin-left bg-gradient-to-r from-accent/70 via-line-strong to-line/50"
          />

          {/* Crisp telemetry clip-mask title reveal */}
          <motion.h2
            initial={{ opacity: 0, y: 12, clipPath: 'inset(0 18% 0 0)' }}
            whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0 0% 0 0)' }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="section-fluid-title mt-5 max-w-3xl font-semibold tracking-tight text-ink sm:mt-6"
          >
            {title}
          </motion.h2>
        </div>
        <div className="mt-9 sm:mt-12">{children}</div>
      </div>
    </section>
  )
}
