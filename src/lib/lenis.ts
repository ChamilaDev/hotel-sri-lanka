import type Lenis from 'lenis'
import { createContext, useContext } from 'react'

/** Returns the active Lenis instance, or null when smooth scrolling is off (reduced motion). */
export type GetLenis = () => Lenis | null

export const LenisContext = createContext<GetLenis>(() => null)

/** Call the returned getter inside effects or event handlers, e.g. getLenis()?.scrollTo(0, { immediate: true }). */
export const useLenis = () => useContext(LenisContext)
