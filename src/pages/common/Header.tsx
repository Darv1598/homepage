import React from 'react'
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
        <p
         onClick={()=>{
          navigate('/about')
        }}
        >교회소개</p>
        
        <p
         onClick={()=>{
          navigate('/worship')
        }}>말씀과찬양</p>
        
        <p
        onClick={()=>{
          navigate('/org')
        }}>교회조직</p>
        
        <p
        onClick={()=>{
          navigate('/school')
        }}>주일학교</p>
        
        <p
        onClick={()=>{
          navigate('/mission')
        }}>선교및구제</p>
        
        <p
        onClick={()=>{
          navigate('/raise')
        }}>양육</p>
        
        <p
        onClick={()=>{
          navigate('/gallery')
        }}>갤러리</p>
      </div>

      <div 
      className='sign-up'
      >
        <p>로그인</p>
        <p>회원가입</p>
      </div>
    </div>
  )
}
