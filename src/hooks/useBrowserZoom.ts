import { useEffect } from 'react'

/** min-width로 가로 스크롤이 생길 때 콘텐츠를 뷰포트 중앙에 맞춥니다 */
export function useCenterHorizontalScroll() {
  useEffect(() => {
    const center = () => {
      const overflow =
        document.documentElement.scrollWidth - window.innerWidth
      if (overflow > 1) {
        const mid = Math.round(overflow / 2)
        if (Math.abs(window.scrollX - mid) > 1) {
          window.scrollTo(mid, window.scrollY)
        }
      }
    }

    center()
    window.addEventListener('resize', center)
    window.visualViewport?.addEventListener('resize', center)

    return () => {
      window.removeEventListener('resize', center)
      window.visualViewport?.removeEventListener('resize', center)
    }
  }, [])
}
