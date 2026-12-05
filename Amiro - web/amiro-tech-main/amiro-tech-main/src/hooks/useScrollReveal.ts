import { useEffect, useRef } from 'react'

/**
 * Adds the CSS class `is-revealed` to every element matching `selector`
 * inside the container once it crosses the viewport threshold.
 */
export function useScrollReveal(selector = '.reveal', threshold = 0.15) {
  const containerRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const targets = containerRef.current
      ? containerRef.current.querySelectorAll<HTMLElement>(selector)
      : document.querySelectorAll<HTMLElement>(selector)

    if (!targets.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            ;(entry.target as HTMLElement).classList.add('is-revealed')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold },
    )

    targets.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [selector, threshold])

  return containerRef
}

