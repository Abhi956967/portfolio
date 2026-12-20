'use client'

import { useEffect, useState } from 'react'

const format = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata',
  hour: '2-digit',
  minute: '2-digit',
})

/** Current time in India, updated every 30 seconds. Shows --:-- until the page runs in a browser. */
export function IstClock() {
  const [time, setTime] = useState('--:--')
  useEffect(() => {
    const tick = () => setTime(format.format(new Date()))
    tick()
    const id = setInterval(tick, 30_000)
    return () => clearInterval(id)
  }, [])
  return <span>{time}</span>
}
