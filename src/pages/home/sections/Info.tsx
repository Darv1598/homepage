import React from 'react'
import './Info.scss'
import LogoImg from '../../logo.png'
import { useScrollReveal } from '../../../hooks/useScrollReveal'

const worshipSchedule = [
  { name: '주일낮예배1부', detail: '주일 오전 9:00 / 대예배실(3층)' },
  { name: '주일낮예배2부', detail: '주일 오전 11:00 / 대예배실(3층)' },
  { name: '오후찬양예배', detail: '주일 오후 2:30 / 대예배실(3층)' },
  { name: '수요예배', detail: '수요일 오후 7:30 / 대예배실(3층)' },
  { name: '심야기도회', detail: '금요일 오후 9:00 / 대예배실(3층)' },
  { name: '새벽기도회', detail: '매일 오전 5:00 / 대예배실(3층)' },
]

const departmentSchedule = [
  { name: '영아부예배', detail: '주일 오전 10:50 / 영아부실(4층)' },
  { name: '유아부예배', detail: '주일 오전 9:00 / 유치부실(2층)' },
  { name: '유치부예배', detail: '주일 오전 9:00 / 유치부실(2층)' },
  { name: '유초등부예배', detail: '주일 오전 9:00 / 유초등부실(2층)' },
  { name: '중고등부예배', detail: '주일 오전 9:00 / 중고등부실(1층)' },
  { name: '청년부예배', detail: '주일 오후 2:00 / 청년부실(1층)' },
]

const meetingSchedule = [
  { name: '수요전도팀', detail: '매주 수요일 오전 10:30' },
  { name: '토요전도팀', detail: '매주 토요일 오전 10:30' },
  { name: '전도회월례회', detail: '매월 3째주 2부예배후 / 전도회별' },
  { name: '구역예배', detail: '주 1회 / 구역별' },
  { name: '새신자교육', detail: '주일 오후 1:00 / 새가족실(2층)' },
  { name: '구역장모임', detail: '매월 1째주 수요예배후 / 중고등부실(1층)' },
]

const coreMinistries = [
  {
    title: '영과 진리로 예배하는 교회',
    desc: '애양교회는 예배를 통해 하나님의 위대하심을 찬양하고 그분과 교제합니다.',
  },
  {
    title: '선교의 사명을 이루는 교회',
    desc: '애양교회는 모든 사람에게 예수 그리스도의 복음을 전할 사명을 이루어 나갑니다.',
  },
  {
    title: '예수님의 제자로 양육하는 교회',
    desc: '애양교회는 말씀교육과 영적 훈련을 통해 믿음 안에서 예수님의 제자로 양육합니다.',
  },
  {
    title: '성령안에서 교제하는 교회',
    desc: '애양교회는 성령안에서 서로를 이해하고 돕고 사랑하며 기쁨과 슬픔을 함께 하는 깊은 교제를 나눕니다.',
  },
  {
    title: '교회와 성도를 위해 봉사하는 교회',
    desc: '애양교회는 하나님을 섬기고 교회를 섬기며 하나님의 자녀된 모든 성도를 섬기는 일을 감당합니다.',
  },
]

function ScheduleBlock({
  title,
  items,
}: {
  title: string
  items: { name: string; detail: string }[]
}) {
  return (
    <div className='info-schedule-block'>
      <h3 className='info-schedule-subtitle'>{title}</h3>
      <ul className='info-schedule-list'>
        {items.map((item) => (
          <li key={item.name} className='info-schedule-item'>
            <span className='info-schedule-name'>{item.name}</span>
            <span className='info-schedule-sep'>|</span>
            <span className='info-schedule-detail'>{item.detail}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Info() {
  const { ref, revealed } = useScrollReveal<HTMLElement>()

  return (
    <section
      ref={ref}
      className={`information${revealed ? ' is-revealed' : ''}`}
    >
      <div className='info-layout'>
        <div className='info-col info-col--schedule reveal-item'>
          <h2 className='info-title'>
            애양교회
            <br />
            예배시간 안내
          </h2>
          <div className='info-schedule-body'>
            <ScheduleBlock title='예배시간' items={worshipSchedule} />
            <ScheduleBlock title='각 기관 예배' items={departmentSchedule} />
            <ScheduleBlock title='모임안내' items={meetingSchedule} />
          </div>
        </div>

        <div className='info-col info-col--visual reveal-item'>
          <div className='info-visual'>
            <img src='/church.png' alt='애양교회' className='info-church' />
            <img
              src={LogoImg}
              alt='대한예수교장로회 애양교회'
              className='info-logo'
            />
          </div>
        </div>

        <div className='info-col info-col--ministry reveal-item'>
          <h2 className='info-title'>
            애양교회의
            <br />
            5대 핵심사역
          </h2>
          <ul className='info-ministry-list'>
            {coreMinistries.map((item, index) => (
              <li
                key={item.title}
                className={`info-ministry-item info-ministry-item--${index + 1} reveal-item`}
              >
                <h3 className='info-ministry-title'>{item.title}</h3>
                <p className='info-ministry-desc'>{item.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
