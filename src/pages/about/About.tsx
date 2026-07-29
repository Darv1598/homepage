import React from 'react'
import PageLayout from '../common/PageLayout'
import { SIDE_MENUS } from '../common/sideMenus'
import './About.scss'

export default function About() {
  const menu = SIDE_MENUS.about

  return (
    <PageLayout
      sideTitle={menu.title}
      sideItems={[...menu.items]}
      activeLabel={menu.defaultActive}
    >
      <article className='about-greeting'>
        <h2 className='about-greeting__title'>할렐루야</h2>

        <p className='about-greeting__intro'>
          우리에게 생명 주신 하나님께 날마다 감사함으로 기도하며
          <br />
          하나님의 영광을 위해 살아가는 복된 삶이 되시기를 축복합니다.
        </p>

        <p className='about-greeting__body'>
          우리가 살아가는 세상은 너무나 많은 근심과 두려움으로 가득 차 있습니다.
        </p>

        <p className='about-greeting__body'>
          그 어떤 고난과 환란이 우리 가운데 다가온다 할 지라도
          <br />
          전능하신 하나님이 우리 편이시기에 우리는 소망을 가지고 살아갈 수 있습니다.
        </p>

        <p className='about-greeting__body'>
          세상 속에는 희망이 없다 말 할지라도 하나님 안에서는 희망이 있습니다.
          <br />
          세상은 절망과 비관뿐이라고 할지라도 예수님 안에서는 소망과 기쁨이 솟아나는 것입니다.
        </p>

        <p className='about-greeting__body'>
          우리 애양교회는 예수님의 심장을 가지고
          <br />
          예수님께서 행하신 사역 그대로
          <br />
          치유하고, 가르치고, 복음 전하는 사명을 위해
          <br />
          <strong>매일 매일 기쁨으로 달려갈 것입니다.</strong>
        </p>

        <p className='about-greeting__body'>
          날마다 말씀을 묵상하며 감사함으로 기도하고
          <br />
          성령의 능력을 의지하며 하나님의 영광을 위해 살아가는
          <br />
          애양교회가 되어질 줄 믿고 감사드립니다.
        </p>

        <div className='about-greeting__footer'>
          <svg
            className='about-greeting__bible'
            viewBox='0 0 100 80'
            fill='none'
            xmlns='http://www.w3.org/2000/svg'
            aria-hidden='true'
          >
            <rect x='18' y='8' width='52' height='64' rx='3' fill='#f5f0e8' stroke='#c8b89a' strokeWidth='1.5' />
            <rect x='22' y='12' width='44' height='56' rx='1' fill='#ffffff' />
            <text x='44' y='38' textAnchor='middle' fill='#8b7355' fontSize='7' fontFamily='serif' fontWeight='bold'>
              HOLY
            </text>
            <text x='44' y='48' textAnchor='middle' fill='#8b7355' fontSize='7' fontFamily='serif' fontWeight='bold'>
              BIBLE
            </text>
            <line x1='8' y1='58' x2='32' y2='34' stroke='#a08060' strokeWidth='2.5' strokeLinecap='round' />
            <line x1='8' y1='58' x2='8' y2='30' stroke='#a08060' strokeWidth='2.5' strokeLinecap='round' />
            <line x1='8' y1='44' x2='22' y2='44' stroke='#a08060' strokeWidth='2.5' strokeLinecap='round' />
          </svg>

          <div className='about-greeting__signature'>
            <p className='about-greeting__role'>담임목사</p>
            <p className='about-greeting__name'>이준석</p>
          </div>

          <img
            src='/human.png'
            alt='담임목사 이준석'
            className='about-greeting__photo'
          />
        </div>
      </article>
    </PageLayout>
  )
}
