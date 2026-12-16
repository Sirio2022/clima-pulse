"use client"

import { useRef } from "react"

const HOURS_SCROLL_STEP = 280
const HOURS_SCROLL_RATIO = 0.7

export function useHourlyScroll() {
  const scrollRef = useRef<HTMLUListElement>(null)

  const scrollByDirection = (direction: 1 | -1) => {
    const container = scrollRef.current
    if (!container) return
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    container.scrollBy({
      left:
        direction *
        Math.max(HOURS_SCROLL_STEP, container.clientWidth * HOURS_SCROLL_RATIO),
      behavior: prefersReducedMotion ? "auto" : "smooth"
    })
  }

  return { scrollRef, scrollByDirection }
}
