import { motion, useMotionTemplate, useMotionValue } from 'framer-motion'
import type { MouseEvent, ReactNode } from 'react'

/** Zero-rerender pointer-tracked crimson tactical sheen overlay. */
export function SpotlightCard({
  children,
  className = '',
  radius = 260,
  onClick,
}: {
  children: ReactNode
  className?: string
  radius?: number
  onClick?: () => void
}) {
  const mouseX = useMotionValue(-999)
  const mouseY = useMotionValue(-999)

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set(e.clientX - rect.left)
    mouseY.set(e.clientY - rect.top)
  }

  const handleMouseLeave = () => {
    mouseX.set(-999)
    mouseY.set(-999)
  }

  const background = useMotionTemplate`radial-gradient(${radius}px circle at ${mouseX}px ${mouseY}px, rgba(212, 21, 20, 0.13), transparent 75%)`

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`group/spot relative overflow-hidden ${className}`}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
        style={{ background }}
      />
      <div className="relative z-10 flex h-full w-full flex-col justify-between">{children}</div>
    </div>
  )
}
