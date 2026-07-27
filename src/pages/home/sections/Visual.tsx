import React, { useEffect, useState } from 'react'
import './Visual.scss'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/effect-fade'
import { Autoplay, EffectFade } from 'swiper/modules'

/** Ctrl+/- 브라우저 줌 비율 추정 (1 = 100%) */
function getBrowserZoom() {
  if (typeof window === 'undefined' || !window.outerWidth) return 1
  return window.outerWidth / window.innerWidth
}

export default function Visual() {
  const [zoomedOut, setZoomedOut] = useState(false)

  useEffect(() => {
    const update = () => {
      // 100% 미만(약 95% 이하)이면 다른 섹션과 같이 폭 제한
      setZoomedOut(getBrowserZoom() < 0.95)
    }

    update()
    window.addEventListener('resize', update)
    window.visualViewport?.addEventListener('resize', update)

    return () => {
      window.removeEventListener('resize', update)
      window.visualViewport?.removeEventListener('resize', update)
    }
  }, [])

  return (
    <div className={`Visual${zoomedOut ? ' is-zoomed-out' : ''}`}>
      <div className='text-box'>
        <p className='top1'>Welcome to Aeyang Church</p>
        <p className='top2'>애양교회에 오신 여러분을 환영합니다</p>
        <p className='top3'>
          수고하고 무거운 짐 진 자들아 다 내게로 오라 내가 너희를 쉬게 하리라.
          마태복음 11:28
        </p>
      </div>

      <div className='main-img'>
        <div className='overlay'></div>
        <Swiper
          modules={[Autoplay, EffectFade]}
          spaceBetween={0}
          slidesPerView={1}
          effect='fade'
          loop={true}
          speed={600}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
        >
          <SwiperSlide>
            <img src='/slide1.jpg' alt='메인이미지1' />
          </SwiperSlide>
          <SwiperSlide>
            <img src='/slide2.jpg' alt='메인이미지2' />
          </SwiperSlide>
          <SwiperSlide>
            <img src='/slide3.jpg' alt='메인이미지3' />
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  )
}
