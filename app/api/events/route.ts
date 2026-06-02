import { NextResponse } from 'next/server'
import eventsData from '@/data/events.json'
import type { Event } from '@/lib/types'

export async function GET() {
  const events = eventsData as Event[]

  const todayStart = new Date()
  todayStart.setHours(0, 0, 0, 0)
  const tomorrowStart = new Date(todayStart)
  tomorrowStart.setDate(todayStart.getDate() + 1)
  const tomorrowEnd = new Date(tomorrowStart)
  tomorrowEnd.setDate(tomorrowStart.getDate() + 1)

  const grouped = { today: [] as Event[], tomorrow: [] as Event[], thisWeek: [] as Event[] }

  for (const event of events) {
    const d = new Date(event.date)
    if (d >= todayStart && d < tomorrowStart) grouped.today.push(event)
    else if (d >= tomorrowStart && d < tomorrowEnd) grouped.tomorrow.push(event)
    else grouped.thisWeek.push(event)
  }

  return NextResponse.json(grouped)
}
