import React from 'react'
import SideHeader, { type SideMenuItem } from './SideHeader'
import './PageLayout.scss'

type PageLayoutProps = {
  sideTitle: string
  sideItems: SideMenuItem[]
  activeLabel?: string
  children?: React.ReactNode
}

export default function PageLayout({
  sideTitle,
  sideItems,
  activeLabel,
  children,
}: PageLayoutProps) {
  return (
    <div className='page-layout'>
      <section className='page-layout__banner'>
        <div className='page-layout__banner-text'>
          <p className='page-layout__welcome'>welcome to aeyang church</p>
          <h2 className='page-layout__heading'>애양교회에 오신 여러분을 환영합니다</h2>
          <p className='page-layout__verse'>
            수고하고 무거운 짐 진 자들아 다 내게로 오라 내가 너희를 쉬게 하리라.
            마태복음 11:28
          </p>
        </div>

        <div className='page-layout__banner-media'>
          <div className='page-layout__overlay' />
          <img src='/banner-sub.jpg' alt='애양교회 환영 배너' />
        </div>
      </section>

      <div className='page-layout__body'>
        <SideHeader title={sideTitle} items={sideItems} activeLabel={activeLabel} />
        <main className='page-layout__content'>{children}</main>
      </div>
    </div>
  )
}
