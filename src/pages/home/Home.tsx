import React from 'react'
import './Home.scss';
import Visual from './sections/Visual';
import Message from './sections/Message';
import Info from './sections/Info';

export default function Home() {
  return (
    <div className='Home'>
      {/* {상단에 스와이프 이미지} */}
      <Visual />
      <Message />
      <Info/>
      
      
      <h2>메인 페이지입니다22 🏠</h2>
    </div>
  )
}
