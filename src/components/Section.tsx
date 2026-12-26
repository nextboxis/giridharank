import { motion, useInView, type HTMLMotionProps } from 'framer-motion'
import { useRef, type ReactNode } from 'react'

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
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.42, delay, ease: [0.16, 1, 0.3, 1] }}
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
  const headerRef = useRef<HTMLDivElement>(null)
  const headerInView = useInView(headerRef, { once: true, amount: 0.12 })

  return (
    <section
      id={id}
      className={`border-t border-line py-16 sm:py-22 lg:py-28 ${
        surface === 'band' ? 'bg-band/95' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div ref={headerRef}>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center justify-between gap-2 pb-3"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-faint">
              <span className="text-accent-soft">{index}</span>
              <span className="mx-2 text-faint">·</span>
              <span className="text-chrome/90">{label}</span>
            </p>
            {meta && (
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
                [ {meta} ]
              </span>
            )}
          </motion.div>

          {/* Animated left-to-right telemetry hairline draw (parent-observed so scaleX(0) never stalls) */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={headerInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="h-[1px] w-full origin-left bg-gradient-to-r from-accent-soft/80 via-line-strong to-line/50"
          />

          {/* Crisp telemetry clip-mask title reveal */}
          <motion.h2
            initial={{ opacity: 0, y: 10, clipPath: 'inset(0 16% 0 0)' }}
            animate={
              headerInView
                ? { opacity: 1, y: 0, clipPath: 'inset(0 0% 0 0)' }
                : { opacity: 0, y: 10, clipPath: 'inset(0 16% 0 0)' }
            }
            transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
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
