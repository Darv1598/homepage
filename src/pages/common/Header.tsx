import React, { useState } from 'react'
import './Header.scss';
import { useNavigate } from 'react-router-dom';
import logoimg from '../logo.png'

export default function Header() {
  
  const navigate = useNavigate();


  return (
    <div className='header'>

      
      <h1
      onClick={()=>{
        navigate('/')
      }}
      ><img src={logoimg} alt="교회로고"/></h1>

      <div
       className='menu'
      >
        <div
          className='menu-item'
         onClick={()=>{
          navigate('/about')
        }}
        >
          <p className='menu-face'>
            교회소개
          </p>
          <div
            className='menu-body'
          >
            <p className='menu-part'>인사말</p>
            <p className='menu-part'>교회소개</p>
            <p className='menu-part'>연혁</p>
            <p className='menu-part'>섬기는사람들</p>
            <p className='menu-part'>예배안내</p>
            <p className='menu-part'>오시는길</p>
            <p className='menu-part'>원로목사</p>
          </div>
        </div>

        
        
        <div
         className='menu-item'
         onClick={()=>{
          navigate('/worship')
        }}
        >
          <p className='menu-face'>
          말씀과찬양
          </p>
          <div
            className='menu-body'
          >
            <p className='menu-part'>주일낮설교</p>
            <p className='menu-part'>수요예배설교</p>
            <p className='menu-part'>찬양대영상</p>
            <p className='menu-part'>특별행사영상</p>
        
          </div>
        </div>
        
        <div
         className='menu-item'
        onClick={()=>{
          navigate('/org')
        }}
        >
          <p className='menu-face'>
          교회조직
          </p>
          <div
            className='menu-body'
          >
            <p className='menu-part'>전도회</p>
            <p className='menu-part'>목장</p>
            <p className='menu-part'>찬양대</p>
            <p className='menu-part'>동호회</p>
          
          </div>
        </div>
        
        <div
         className='menu-item'
        onClick={()=>{
          navigate('/school')
        }}
        >
        <p className='menu-face'>
          주일학교
          </p>
          <div
            className='menu-body'
          >
            <p className='menu-part'>유치부</p>
            <p className='menu-part'>유초등부</p>
            <p className='menu-part'>중고등부</p>
            <p className='menu-part'>청년부</p>
            <p className='menu-part'>장년부</p>
            
          </div>
        </div>
        
        <div
         className='menu-item'
        onClick={()=>{
          navigate('/mission')
        }}
        >
          <p className='menu-face'>
          선교및구제
          </p>
          <div
            className='menu-body'
          >
            <p className='menu-part'>해외선교</p>
            <p className='menu-part'>국내선교</p>
            
          </div>
        </div>
        
        <div
         className='menu-item'
        onClick={()=>{
          navigate('/raise')
        }}
        >
          <p className='menu-face'>
          양육
          </p>
          <div
            className='menu-body'
          >
            <p className='menu-part'>양육과 훈련</p>
            <p className='menu-part'>새가족</p>
            
          </div>
        </div>
        
        <div
         className='menu-item'
        onClick={()=>{
          navigate('/gallery')
        }}
        >
          <p className='menu-face'>
          갤러리
          </p>
          <div
            className='menu-body'
          >
            <p className='menu-part'>교회앨범</p>
            <p className='menu-part'>교회주보</p>
    
          </div>
        </div>
      </div>

      <div 
      className='sign-up'
      >
        <p
        className='sign_up'
        >로그인</p>
        <p
        className='sign_up'
        >회원가입</p>
      </div>
    </div>
  )
}
