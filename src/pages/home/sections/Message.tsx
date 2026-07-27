import React from 'react'
import './Message.scss'
import { useScrollReveal } from '../../../hooks/useScrollReveal'

export default function Message() {
  const { ref, revealed } = useScrollReveal<HTMLDivElement>()

  return (
    <div className='Message'>
      <div
        ref={ref}
        className={`message-body${revealed ? ' is-revealed' : ''}`}
      >
        <p className='Middle1 reveal-item'>2026년 애양교회 표어</p>
        <p className='Middle2 reveal-item'>예배가 답이다</p>
        <p className='Middle3 reveal-item'>
          아버지께 참되게 예배하는 자들은 영과 진리로 예배할 때가 오나니 곧 이
          때라 아버지께서는 자기에게 이렇게 예배하는 자들을 찾으시느니라.요한복은
          4:23
        </p>

        <div className='card-container'>
          <div className='Pst reveal-item'>
            <img src='/human.png' alt='담임목사' className='person-img' />
            <img src='/humanBG.jpg' alt='담임목사 배경' className='bg-img' />
            <h1 className='ment-text'>
              담임목사 <br />
              주일설교
            </h1>
            <h2 className='eng-ment'>Sunday sermon</h2>

            <div className='card-info'>
              <p className='pst-title'>영혼의 식탁(떡상)</p>
              <p className='pst-date'>2026.07.12</p>
              <p className='pst-para'>출애굽기 25:23~30</p>
            </div>
          </div>

          <div className='Prs reveal-item'>
            <img src='/praise.jpg' alt='찬양대' className='choir-img' />
            <h1 className='praise-text'>Praise</h1>
            <h2 className='praise-kr'>
              찬양대
              <br />
              찬양
            </h2>

            <div className='card-info'>
              <p className='choir-title'>주 예수보다 더 귀한것은 없네</p>
              <p className='choir-date'>2026.07.12</p>
            </div>
          </div>

          <div className='Pry reveal-item'>
            <img src='/pray.png' alt='기도회' className='pray-img' />
            <h1 className='pray-kr'>특별행사 영상</h1>
            <h2 className='pray-event'>Event</h2>

            <div className='card-info'>
              <p className='event-title'>변화</p>
              <p className='event-date'>2026.06.19</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
