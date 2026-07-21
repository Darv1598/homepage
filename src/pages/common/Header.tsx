import React from 'react'
import './Header.scss';
import { useNavigate } from 'react-router-dom';


export default function Header() {
  
  const navigate = useNavigate();


  return (
    <div className='header'>

      
      <h1
      onClick={()=>{
        navigate('/')
      }}
      >로고</h1>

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
        <p>교회조직</p>
        <p>주일학교</p>
        <p>선교및구제</p>
        <p>양육</p>
        <p>갤러리</p>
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
