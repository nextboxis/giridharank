import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

/** Crisp tabular-nums count-up animation for telemetry stats (e.g. "40+", "26", "32+"). */
export function CountUpMetric({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const match = value.match(/^(\d+)(.*)$/)
  const target = match ? Number(match[1]) : null
  const suffix = match ? match[2] : ''
  const [current, setCurrent] = useState<number>(target ?? 0)

  useEffect(() => {
    if (!inView || target === null) return
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      setCurrent(target)
      return
    }

    let raf = 0
    const duration = 850
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      setCurrent(Math.round(eased * target))
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, target])

  return (
    <span ref={ref} className="tabular-nums">
      {target !== null ? `${current}${suffix}` : value}
    </span>
  )
}
