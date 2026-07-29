import React from 'react'
import './Album.scss'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Navigation, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { useScrollReveal } from '../../../hooks/useScrollReveal'

const AEYANG = 'http://www.aeyang.com'

const quickLinks = [
  {
    label: '금주의 주보',
    sub: 'Weekly News',
    icon: `${AEYANG}/user/saveDir/awd/P/0/boxBG_42531.png`,
    href: `${AEYANG}/main/sub.html?pageCode=19`,
    variant: 'light' as const,
  },
  {
    label: '예배시간 안내',
    sub: 'Sermon Schedule',
    icon: `${AEYANG}/user/saveDir/awd/P/0/boxBG_42535.png`,
    href: `${AEYANG}/main/sub.html?pageCode=4`,
    variant: 'primary' as const,
  },
  {
    label: '교회밴드 바로가기',
    sub: 'Naver Band',
    icon: `${AEYANG}/user/saveDir/awd/P/0/boxBG_42539.png`,
    href: 'https://www.band.us/band/7482317/post',
    variant: 'light' as const,
  },
]

const carouselImages = [
  `${AEYANG}/user/saveDir/awd/P/0/slideImage_42544_173182.4929025354_0.jpg`,
  `${AEYANG}/user/saveDir/awd/P/0/slideImage_42544_42214.22903214167_0.jpeg`,
  `${AEYANG}/user/saveDir/awd/P/0/slideImage_42544_827527.5180421426_0.jpg`,
  `${AEYANG}/user/saveDir/awd/P/0/slideImage_42544_255820.70295650783_0.jpg`,
  `${AEYANG}/user/saveDir/awd/P/0/slideImage_42544_348245.23865870584_0.jpeg`,
]

const contactItems = [
  {
    icon: `${AEYANG}/user/saveDir/awd/P/0/boxBG_42548.png`,
    title: '오시는길',
    content: (
      <>
        <p>대구광역시 달성군 다사읍 대실역남로24</p>
        <p>지하철2호선 대실역 2번출구</p>
      </>
    ),
  },
  {
    icon: `${AEYANG}/user/saveDir/awd/P/0/boxBG_42549.png`,
    title: '교회전화',
    content: (
      <>
        <a href='tel:053-588-7000'>교회사무실 : 053-588-7000</a>
        <a href='tel:010-3802-2523'>휴대폰: 010-3802-2523</a>
      </>
    ),
  },
  {
    icon: `${AEYANG}/user/saveDir/awd/P/0/boxBG_42550.png`,
    title: '온라인 헌금안내',
    content: (
      <>
        <p>계좌 : 농협 351-0985-8973-13</p>
        <p>예금주 : 대한예수교장로회 애양교회</p>
      </>
    ),
  },
]

const albumPhotos = [
  {
    image: `${AEYANG}/user/saveDir/board/www17/54_1779880056_0_thum.jpg`,
    title: '효도관광_안동',
    category: '교회앨범',
    date: '260427',
    gridArea: '1 / 1 / 3 / 3',
    href: `${AEYANG}/main/sub.html?boardID=www17&num=54&Mode=view`,
  },
  {
    image: `${AEYANG}/user/saveDir/board/www17/43_1774175917_18_thum.jpg`,
    title: '교구별 찬양경연대회',
    category: '교회앨범',
    date: '260322',
    gridArea: '1 / 3 / 2 / 4',
    href: `${AEYANG}/main/sub.html?boardID=www17&num=43&Mode=view`,
  },
  {
    image: `${AEYANG}/user/saveDir/board/www17/42_1774175771_11_thum.jpg`,
    title: '캄보디아 삥뽕교회 헌당예배',
    category: '교회앨범',
    date: '260309',
    gridArea: '2 / 3 / 3 / 4',
    href: `${AEYANG}/main/sub.html?boardID=www17&num=42&Mode=view`,
  },
  {
    image: `${AEYANG}/user/saveDir/board/www17/37_1772703951_2_thum.jpg`,
    title: '민속놀이대회',
    category: '교회앨범',
    date: '260222',
    gridArea: '2 / 4 / 3 / 5',
    href: `${AEYANG}/main/sub.html?boardID=www17&num=37&Mode=view`,
  },
  {
    image: `${AEYANG}/user/saveDir/board/www17/36_1772703670_0_thum.jpg`,
    title: '송구영신예배',
    category: '교회앨범',
    date: '260101',
    gridArea: '3 / 1 / 4 / 2',
    href: `${AEYANG}/main/sub.html?boardID=www17&num=36&Mode=view`,
  },
  {
    image: `${AEYANG}/user/saveDir/board/www17/35_1772703465_18_thum.jpg`,
    title: '성탄전야제',
    category: '교회앨범',
    date: '251224',
    gridArea: '3 / 2 / 4 / 3',
    href: `${AEYANG}/main/sub.html?boardID=www17&num=35&Mode=view`,
  },
  {
    image: `${AEYANG}/user/saveDir/board/www17/38_1772763592_6_thum.jpg`,
    title: '어버이주일',
    category: '교회앨범',
    date: '250511',
    gridArea: '4 / 1 / 5 / 2',
    href: `${AEYANG}/main/sub.html?boardID=www17&num=38&Mode=view`,
  },
  {
    image: `${AEYANG}/user/saveDir/board/www17/26_1622687548_15_thum.jpg`,
    title: '상반기 장학금 수여식 (2021년 5월 30일)',
    category: '교회앨범',
    date: '210603',
    gridArea: '3 / 3 / 5 / 5',
    href: `${AEYANG}/main/sub.html?boardID=www17&num=26&Mode=view`,
  },
]

function AlbumCard({
  photo,
}: {
  photo: (typeof albumPhotos)[number]
}) {
  return (
    <a
      className='album-card'
      href={photo.href}
      target='_blank'
      rel='noreferrer'
      style={{
        backgroundImage: `url(${photo.image})`,
        gridArea: photo.gridArea,
      }}
    >
      <div className='album-card__overlay' />
      <p className='album-card__title'>{photo.title}</p>
      <p className='album-card__category'>{photo.category}</p>
      <span className='album-card__date'>{photo.date}</span>
    </a>
  )
}

export default function Album() {
  const { ref, revealed } = useScrollReveal<HTMLElement>()

  return (
    <section
      ref={ref}
      className={`album-section${revealed ? ' is-revealed' : ''}`}
    >
      <div className='album-bg' aria-hidden='true'>
        <img
          src={`${AEYANG}/user/saveDir/awd/P/0/boxBG_42529.jpg`}
          alt=''
          className='album-bg__image'
        />
        <img
          src={`${AEYANG}/user/saveDir/awd/P/0/boxBG_42542.png`}
          alt=''
          className='album-bg__bokeh'
        />
      </div>

      <div className='album-inner'>
        <div className='album-quick-links reveal-item'>
          {quickLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target='_blank'
              rel='noreferrer'
              className={`album-quick-link album-quick-link--${link.variant}`}
            >
              <img src={link.icon} alt='' className='album-quick-link__icon' />
              <p className='album-quick-link__label'>{link.label}</p>
              <p className='album-quick-link__sub'>{link.sub}</p>
            </a>
          ))}
        </div>

        <div className='album-panel reveal-item'>
          <div className='album-carousel'>
            <Swiper
              modules={[Autoplay, Navigation, Pagination]}
              slidesPerView={3}
              spaceBetween={24}
              centeredSlides
              loop
              speed={500}
              autoplay={{ delay: 4000, disableOnInteraction: false }}
              pagination={{ clickable: true }}
              navigation
            >
              {carouselImages.map((src) => (
                <SwiperSlide key={src}>
                  <div
                    className='album-carousel__slide'
                    style={{ backgroundImage: `url(${src})` }}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          <h2 className='album-heading'>
            <span className='album-heading__church'>애양교회</span>
            <span className='album-heading__title'>포토앨범</span>
          </h2>

          <div className='album-grid'>
            {albumPhotos.map((photo) => (
              <AlbumCard key={photo.date + photo.title} photo={photo} />
            ))}
          </div>
        </div>

        <div className='album-contact reveal-item'>
          {contactItems.map((item) => (
            <div key={item.title} className='album-contact__item'>
              <img src={item.icon} alt='' className='album-contact__icon' />
              <h3 className='album-contact__title'>{item.title}</h3>
              <div className='album-contact__text'>{item.content}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
