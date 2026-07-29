import type { SideMenuItem } from './SideHeader'

export type SideMenuConfig = {
  title: string
  items: SideMenuItem[]
  defaultActive: string
}

export const SIDE_MENUS = {
  about: {
    title: '교회소개',
    defaultActive: '인사말',
    items: [
      { label: '인사말', to: '/about' },
      { label: '교회소개', to: '/about' },
      { label: '연혁', to: '/about' },
      { label: '섬기는사람들', to: '/about' },
      { label: '예배안내', to: '/about' },
      { label: '오시는길', to: '/about' },
      { label: '원로목사', to: '/about' },
    ],
  },
  worship: {
    title: '말씀과찬양',
    defaultActive: '주일낮설교',
    items: [
      { label: '주일낮설교', to: '/worship' },
      { label: '수요예배설교', to: '/worship' },
      { label: '찬양대영상', to: '/worship' },
      { label: '특별행사영상', to: '/worship' },
    ],
  },
  org: {
    title: '교회조직',
    defaultActive: '전도회',
    items: [
      { label: '전도회', to: '/org' },
      { label: '목장', to: '/org' },
      { label: '찬양대', to: '/org' },
      { label: '동호회', to: '/org' },
    ],
  },
  school: {
    title: '주일학교',
    defaultActive: '유치부',
    items: [
      { label: '유치부', to: '/school' },
      { label: '유초등부', to: '/school' },
      { label: '중고등부', to: '/school' },
      { label: '청년부', to: '/school' },
      { label: '장년부', to: '/school' },
    ],
  },
  mission: {
    title: '선교및구제',
    defaultActive: '해외 선교',
    items: [
      { label: '해외 선교', to: '/mission' },
      { label: '국내 선교', to: '/mission' },
    ],
  },
  raise: {
    title: '양육',
    defaultActive: '양육과 훈련',
    items: [
      { label: '양육과 훈련', to: '/raise' },
      { label: '새가족', to: '/raise' },
    ],
  },
  gallery: {
    title: '갤러리',
    defaultActive: '교회앨범',
    items: [
      { label: '교회앨범', to: '/gallery' },
      { label: '교회주보', to: '/gallery' },
    ],
  },
} as const satisfies Record<string, SideMenuConfig>
