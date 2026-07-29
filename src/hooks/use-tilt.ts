'use client'

import { useRef, useEffect, useCallback } from 'react'

interface UseTiltOptions {
  maxDegree?: number
  disabled?: boolean
}

export function useTilt<T extends HTMLElement = HTMLDivElement>({
  maxDegree = 3,
  disabled = false
}: UseTiltOptions = {}) {
  const ref = useRef<T>(null)
  const animFrameId = useRef<number | null>(null)

  const handlePointerMove = useCallback(
    (e: PointerEvent) => {
      if (disabled || !ref.current) return

      // Disable on touch / coarse pointers
      if (e.pointerType === 'touch' || window.matchMedia('(pointer: coarse)').matches) {
        return
      }

      // Check reduced motion
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return
      }

      const rect = ref.current.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      const centerX = rect.width / 2
      const centerY = rect.height / 2

      const rotateX = ((y - centerY) / centerY) * -maxDegree
      const rotateY = ((x - centerX) / centerX) * maxDegree

      if (animFrameId.current) {
        cancelAnimationFrame(animFrameId.current)
      }

      animFrameId.current = requestAnimationFrame(() => {
        if (ref.current) {
          ref.current.style.transform = `perspective(800px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`
          ref.current.style.transition = 'transform 0.1s ease-out'
        }
      })
    },
    [disabled, maxDegree]
  )

  const handlePointerLeave = useCallback(() => {
    if (animFrameId.current) {
      cancelAnimationFrame(animFrameId.current)
    }
    if (ref.current) {
      ref.current.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg)'
      ref.current.style.transition = 'transform 0.4s ease-out'
    }
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el || disabled) return

    el.addEventListener('pointermove', handlePointerMove)
    el.addEventListener('pointerleave', handlePointerLeave)

    return () => {
      el.removeEventListener('pointermove', handlePointerMove)
      el.removeEventListener('pointerleave', handlePointerLeave)
      if (animFrameId.current) {
        cancelAnimationFrame(animFrameId.current)
      }
    }
  }, [handlePointerMove, handlePointerLeave, disabled])

  return ref
}
