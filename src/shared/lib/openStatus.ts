import { SCHEDULE } from '@/shared/config/schedule'

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const clock = (h: number) => `${h}:00`

/** Whether the office line is staffed at `now`, and a short line saying so. */
export function openStatus(now: Date): { open: boolean; label: string } {
  const day = now.getDay()
  const hour = now.getHours() + now.getMinutes() / 60
  const today = SCHEDULE[day]

  if (today && hour >= today.opens && hour < today.closes) {
    return { open: true, label: `Open now, until ${clock(today.closes)}` }
  }

  // The next opening: later today, or the next day with hours.
  if (today && hour < today.opens) return { open: false, label: `Opens at ${clock(today.opens)} today` }
  for (let i = 1; i <= 7; i++) {
    const next = SCHEDULE[(day + i) % 7]
    if (next) return { open: false, label: `Opens ${i === 1 ? 'tomorrow' : DAYS[(day + i) % 7]} at ${clock(next.opens)}` }
  }
  return { open: false, label: 'Closed' }
}
