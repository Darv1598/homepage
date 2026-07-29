import React from 'react'
import './ContactFooter.scss'
import { useScrollReveal } from '../../../hooks/useScrollReveal'

const AEYANG = 'http://www.aeyang.com'

const footerLinks = [
  { label: '사이트맵', href: `${AEYANG}/main/main.html` },
  { label: '개인정보처리방침', href: `${AEYANG}/main/main.html` },
  { label: '이메일무단수집거부', href: `${AEYANG}/main/main.html` },
]

export default function ContactFooter() {
  const { ref, revealed } = useScrollReveal<HTMLElement>()

  return (
    <section
      ref={ref}
      className={`contact-footer${revealed ? ' is-revealed' : ''}`}
    >
      <div className='contact-footer__inner'>
        <footer className='site-footer reveal-item'>
          <div className='site-footer__brand'>
            <img
              src={`${AEYANG}/user/saveDir/awd/P/0/image_42597.png`}
              alt='애양교회'
              className='site-footer__logo'
            />
            <div className='site-footer__info'>
              <p>대구광역시 달성군 다사읍 대실역남로24</p>
              <p>
                <a href='tel:053-588-7000'>TEL : 053-588-7000</a>
              </p>
              <p>
                SINCE 1951년 10월 19일
                <br />
                <a href='http://www.aeyang.com' target='_blank' rel='noreferrer'>
                  www.aeyang.com
                </a>
              </p>
            </div>
          </div>

          <div className='site-footer__bottom'>
            <p className='site-footer__copyright'>
              COPYRIGHT (C) 교회사랑넷. All Rights Reserved.
              <br />
              PROVIDED BY{' '}
              <a href='http://church-love.net' target='_blank' rel='noreferrer'>
                CHURCH-LOVE.NET
              </a>
            </p>
            <nav className='site-footer__nav' aria-label='푸터 링크'>
              {footerLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target='_blank'
                  rel='noreferrer'
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </footer>
      </div>
    </section>
  )
}
