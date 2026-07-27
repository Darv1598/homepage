import { useEffect, useRef, useState } from 'react'

type Options = {
  threshold?: number
  rootMargin?: string
}

/**
 * 요소가 뷰포트에 들어올 때 reveal, 벗어나면 초기화합니다.
 */
export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(
  options: Options = {}
) {
  const ref = useRef<T>(null)
  const [revealed, setRevealed] = useState(false)
  const threshold = options.threshold ?? 0.18
  const rootMargin = options.rootMargin ?? '0px 0px -10% 0px'

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setRevealed(entry.isIntersecting)
      },
      { threshold, rootMargin }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold, rootMargin])

  return { ref, revealed }
}
