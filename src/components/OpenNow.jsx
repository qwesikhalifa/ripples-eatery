import { useEffect, useState } from 'react'
import { hours } from '../data/siteData'

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function isOpenNow() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Accra',
    weekday: 'short',
    hour: 'numeric',
    hour12: false,
  }).formatToParts(new Date())

  const day = DAYS.indexOf(parts.find((p) => p.type === 'weekday').value)
  const hour = Number(parts.find((p) => p.type === 'hour').value) % 24

  return (
    hours.openDays.includes(day) &&
    hour >= hours.openHour &&
    hour < hours.closeHour
  )
}

export default function OpenNow() {
  const [open, setOpen] = useState(isOpenNow())

  // re-check every minute
  useEffect(() => {
    const id = setInterval(() => setOpen(isOpenNow()), 60000)
    return () => clearInterval(id)
  }, [])

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-4 py-1 text-sm font-bold ${
        open ? 'bg-green-500 text-ink' : 'bg-red-500 text-white'
      }`}
    >
      <span className="relative flex h-2.5 w-2.5">
        {open && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ink opacity-60" />
        )}
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-current" />
      </span>
      {open ? 'Open now' : 'Closed now'}
    </span>
  )
}