import { useLayoutEffect, useRef } from 'react'
import type { DependencyList } from 'react'
import { useReducedMotion } from 'framer-motion'
import { gsap } from '../animations/gsapConfig'

export function useGsap<T extends HTMLElement>(
  setup: (scope: T) => void | (() => void),
  dependencies: DependencyList = [],
) {
  const scopeRef = useRef<T>(null)
  const prefersReducedMotion = useReducedMotion()

  useLayoutEffect(() => {
    const scope = scopeRef.current
    if (!scope || prefersReducedMotion) return
    let cleanup: void | (() => void)
    const context = gsap.context(() => { cleanup = setup(scope) }, scope)
    return () => { cleanup?.(); context.revert() }
    // Callers pass explicit dependencies for the animation setup.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefersReducedMotion, ...dependencies])

  return scopeRef
}
