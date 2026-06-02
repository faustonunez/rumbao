'use client'

import EventCard from '@/components/EventCard'
import type { Event } from '@/lib/types'
import { CalendarX } from 'lucide-react'

interface EventListProps {
  events: Event[]
  activeEventId: string | null
  onEventClick: (event: Event) => void
  onEventHover: (id: string | null) => void
}

export default function EventList({
  events,
  activeEventId,
  onEventClick,
  onEventHover,
}: EventListProps) {
  if (events.length === 0) {
    return (
      <div className="w-full md:w-[553px] md:flex-shrink-0 flex flex-col items-center justify-center py-24 gap-4">
        <CalendarX className="w-12 h-12 text-[#1a120c]/20" />
        <p className="text-[#1a120c]/40 text-base">No events on this day</p>
      </div>
    )
  }

  return (
    <div className="w-full md:w-[553px] md:flex-shrink-0">
      <div className="flex flex-col gap-6 md:gap-8">
        {events.map((event) => (
          <EventCard
            key={event.id}
            event={event}
            isActive={activeEventId === event.id}
            onClick={onEventClick}
            onMouseEnter={(id) => onEventHover(id)}
            onMouseLeave={() => onEventHover(null)}
          />
        ))}
      </div>
    </div>
  )
}
