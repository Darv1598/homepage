import React from 'react'
import './Home.scss';
import Visual from './sections/Visual';
import Message from './sections/Message';
import Info from './sections/Info';
import Album from './sections/Album';
import ContactFooter from './sections/ContactFooter';

export default function Home() {
  return (
    <div className='Home'>
      <Visual />
      <Message />
      <Info />
      <Album />
      <ContactFooter />
    </div>
  )
}
