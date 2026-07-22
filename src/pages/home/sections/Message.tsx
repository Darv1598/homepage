import React from 'react'
import './Message.scss'

export default function Message() {
  return (
    <div className='Message'>
      
      <p className='Middle1'>
        2026년 애양교회 표어
      </p>

      <p className='Middle2'>
        예배가 답이다
      </p>

      <p className='Middle3'>
        아버지께 참되게 예배하는 자들은 영과 진리로 예배할 때가 오나니 곧 이 때라 아버지께서는 자기에게 이렇게 예배하는 자들을 찾으시느니라.요한복은 4:23
      </p>
    <div className='card-container'>
      <a className='Pst'>
      <img src="/human.png" alt="담임목사" className='person-img' />
      <img src="/humanBG.jpg" alt='담임목사 배경' className='bg-img'/>
      <h1 className='ment'>담임목사 <br/ >주일설교</h1>
      <h2 className='eng-ment'>Sunday sermon</h2>
      </a>
      
      <a className='Prs'>
        <img src="/praise.jpg" alt="찬양대" className='choir-img'/>
        <h1 className='praise'>Praise</h1>
        <h2 className='praise-kr'>찬양대<br/ >찬양</h2>
      </a>
      
    </div>
    </div>
  )
}
