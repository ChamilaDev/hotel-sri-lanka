import Lenis from 'lenis'
import { cancelFrame, frame, useReducedMotion } from 'motion/react'
import { useCallback, useEffect, useRef, type ReactNode } from 'react'
import { LenisContext } from '@/lib/lenis'

/**
 * Lenis smooth scrolling (duration 1.2, smooth wheel), driven by motion's frame loop so
 * Lenis and every useScroll-linked effect update in the same requestAnimationFrame.
 * Disabled entirely when the visitor prefers reduced motion.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion()
  const lenisRef = useRef<Lenis | null>(null)
  const getLenis = useCallback(() => lenisRef.current, [])

  useEffect(() => {
    if (reduceMotion) return

    const lenis = new Lenis({ duration: 1.2, smoothWheel: true, autoRaf: false })
    const update = ({ timestamp }: { timestamp: number }) => lenis.raf(timestamp)
    frame.update(update, true)
    lenisRef.current = lenis

    return () => {
      cancelFrame(update)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [reduceMotion])

  return <LenisContext.Provider value={getLenis}>{children}</LenisContext.Provider>
}
