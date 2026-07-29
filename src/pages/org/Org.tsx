import React from 'react'
import PageLayout from '../common/PageLayout'
import { SIDE_MENUS } from '../common/sideMenus'
import './Org.scss'

export default function Org() {
  const menu = SIDE_MENUS.org

  return (
    <PageLayout
      sideTitle={menu.title}
      sideItems={[...menu.items]}
      activeLabel={menu.defaultActive}
    >
      {/* 페이지별 본문은 여기에 작성 */}
    </PageLayout>
  )
}
