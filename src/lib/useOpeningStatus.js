import { useEffect, useState } from 'react'
import { hours } from '../content.js'

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const london = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/London',
  weekday: 'short',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
})

export function formatTime(minutes) {
  const hour = Math.floor(minutes / 60)
  const rest = String(minutes % 60).padStart(2, '0')
  return `${hour % 12 || 12}:${rest} ${hour < 12 ? 'AM' : 'PM'}`
}

/** Plymouth time, wherever the visitor is. */
export function getStatus(date = new Date()) {
  const parts = Object.fromEntries(london.formatToParts(date).map((p) => [p.type, p.value]))
  const today = DAYS.indexOf(parts.weekday)
  const now = Number(parts.hour) * 60 + Number(parts.minute)
  const { open, close } = hours[today]
  if (now >= open && now < close) {
    return { today, now, isOpen: true, label: `Open now, until ${formatTime(close)}` }
  }
  const label =
    now < open
      ? `Opens today at ${formatTime(open)}`
      : `Closed now, opens tomorrow at ${formatTime(hours[(today + 1) % 7].open)}`
  return { today, now, isOpen: false, label }
}

export function useOpeningStatus() {
  const [status, setStatus] = useState(() => getStatus())
  useEffect(() => {
    const timer = setInterval(() => setStatus(getStatus()), 30_000)
    return () => clearInterval(timer)
  }, [])
  return status
}
