'use client'

import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet'
import EventDetail from '@/components/EventDetail'
import MapClientWrapper from '@/components/MapClientWrapper'
import type { Event } from '@/lib/types'

interface EventDrawerProps {
  event: Event | null
  onClose: () => void
}

export default function EventDrawer({ event, onClose }: EventDrawerProps) {
  return (
    <Sheet open={!!event} onOpenChange={(open) => !open && onClose()}>
      <SheetContent side="right" className="w-[440px] flex flex-col gap-0 p-0">
        {event && (
          <>
            {/* Expand to full page */}
            <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-[#1a120c]/10">
              <SheetTitle className="sr-only">{event.title}</SheetTitle>
              <Link
                href={`/events/${event.id}`}
                className="flex items-center gap-1.5 text-sm text-[#1a120c]/60 hover:text-[#1a120c] transition-colors group"
              >
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                View full page
              </Link>
            </div>

            {/* Scrollable detail content */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              <EventDetail event={event} compact />

              {/* Mini map for this event */}
              <div className="mt-6 h-52 rounded-xl overflow-hidden border border-[#1a120c]/10">
                <MapClientWrapper events={[event]} activeEventId={event.id} />
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
