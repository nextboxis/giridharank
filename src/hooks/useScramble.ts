import { useCallback, useEffect, useRef, useState } from 'react'

const GLYPHS = '0123456789ABCDEF/#_[]'

/** Brief 180ms hex/telemetry glyph scramble on hover/focus (prefers-reduced-motion safe). */
export function useScramble(text: string) {
  const [display, setDisplay] = useState(text)
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    setDisplay(text)
  }, [text])

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  const trigger = useCallback(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)

    const duration = 190
    const start = performance.now()

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / duration)
      const resolved = Math.floor(progress * text.length)
      let out = ''
      for (let i = 0; i < text.length; i++) {
        const ch = text[i]
        if (i < resolved || ch === ' ' || ch === '/' || ch === '[' || ch === ']') {
          out += ch
        } else {
          out += GLYPHS[(Math.floor(now / 28) + i * 7) % GLYPHS.length]
        }
      }
      setDisplay(out)
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(step)
      } else {
        setDisplay(text)
        rafRef.current = null
      }
    }

    rafRef.current = requestAnimationFrame(step)
  }, [text])

  return { display, trigger }
}
