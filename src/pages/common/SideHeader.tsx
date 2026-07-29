import React from 'react'
import { useNavigate } from 'react-router-dom'
import './SideHeader.scss'

export type SideMenuItem = {
  label: string
  to?: string
}

type SideHeaderProps = {
  title: string
  items: SideMenuItem[]
  activeLabel?: string
}

export default function SideHeader({ title, items }: SideHeaderProps) {
  const navigate = useNavigate()

  return (
    <aside className='side-header'>
      <div className='side-header__title'>{title}</div>
      <ul className='side-header__menu'>
        {items.map((item) => (
          <li
            key={item.label}
            className='side-header__item'
            onClick={() => {
              if (item.to) navigate(item.to)
            }}
          >
            <span>{item.label}</span>
            <span className='side-header__arrow' aria-hidden>
              ›
            </span>
          </li>
        ))}
      </ul>
    </aside>
  )
}
