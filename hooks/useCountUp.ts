"use client"
import { useState, useEffect, useRef } from "react"
import { useInView } from "framer-motion"

interface UseCountUpProps {
  end: number
  duration?: number
  start?: number
}

export function useCountUp({ end, duration = 2000, start = 0 }: UseCountUpProps): number {
  const [value, setValue] = useState(start)
  const ref = useRef<HTMLElement | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: "-80px" })
  const hasStarted = useRef(false)

  useEffect(() => {
    if (!isInView || hasStarted.current) return
    hasStarted.current = true

    const startTime = performance.now()
    const range = end - start

    const easeOutQuart = (t: number): number => 1 - Math.pow(1 - t, 4)

    const tick = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = easeOutQuart(progress)
      setValue(Math.round(start + range * eased))
      if (progress < 1) {
        requestAnimationFrame(tick)
      }
    }

    requestAnimationFrame(tick)
  }, [isInView, end, start, duration])

  return value
}

export function useCountUpRef(end: number, duration = 2000, start = 0) {
  const [value, setValue] = useState(start)
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef as React.RefObject<Element>, { once: true, margin: "-80px" })
  const hasStarted = useRef(false)

  useEffect(() => {
    if (!isInView || hasStarted.current) return
    hasStarted.current = true

    const startTime = performance.now()
    const range = end - start

    const easeOutQuart = (t: number): number => 1 - Math.pow(1 - t, 4)

    const tick = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = easeOutQuart(progress)
      setValue(Math.round(start + range * eased))
      if (progress < 1) {
        requestAnimationFrame(tick)
      }
    }

    requestAnimationFrame(tick)
  }, [isInView, end, start, duration])

  return { value, containerRef }
}
