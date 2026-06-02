import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import Nav from '@/components/Nav'
import EventDetail from '@/components/EventDetail'
import MapClientWrapper from '@/components/MapClientWrapper'
import eventsData from '@/data/events.json'
import type { Event } from '@/lib/types'
import { cn } from '@/lib/utils'

const CARD_GRADIENTS = [
  'from-orange-400 to-red-600',
  'from-purple-500 to-indigo-700',
  'from-emerald-400 to-teal-600',
  'from-blue-400 to-cyan-600',
  'from-pink-400 to-rose-600',
  'from-amber-400 to-orange-600',
  'from-violet-400 to-purple-700',
  'from-teal-400 to-green-600',
]

interface Props {
  params: Promise<{ id: string }>
}

export default async function EventPage({ params }: Props) {
  const { id } = await params
  const event = (eventsData as Event[]).find((e) => e.id === id)
  if (!event) notFound()

  const gradient = CARD_GRADIENTS[parseInt(event.id) % CARD_GRADIENTS.length]
  const initials = event.title
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()

  return (
    <div className="min-h-screen bg-[#f2ede4]">
      <Nav />

      <main className="max-w-[1440px] mx-auto px-12 py-10">
        {/* Back link */}
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-[#1a120c]/50 hover:text-[#1a120c] text-sm mb-8 transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
          Back to events
        </Link>

        <div className="max-w-[936px]">
          {/* Main row: details + flyer */}
          <div className="flex gap-6 items-start mb-12">
            {/* Left: event details */}
            <div className="flex-1">
              <EventDetail event={event} compact={false} />
            </div>

            {/* Right: event flyer */}
            <div className="w-[265px] flex-shrink-0">
              <div className="w-full aspect-[265/434] rounded-xl overflow-hidden bg-[#1a120c]/10 shadow-md">
                {event.imageUrl ? (
                  <>
                    <img
                      src={event.imageUrl}
                      alt=""
                      aria-hidden
                      className="absolute inset-0 w-full h-full object-cover blur-[8px] scale-110 opacity-70"
                    />
                    <img
                      src={event.imageUrl}
                      alt={event.title}
                      className="relative w-full h-full object-contain"
                    />
                  </>
                ) : (
                  <div
                    className={cn(
                      'w-full h-full bg-gradient-to-br flex items-center justify-center',
                      gradient
                    )}
                  >
                    <span className="text-7xl font-bold text-white/70 tracking-widest">
                      {initials}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Map — showing all events but highlighting this one */}
          <div className="h-[324px] rounded-xl overflow-hidden shadow-sm border border-[#1a120c]/10">
            <MapClientWrapper
              events={eventsData as Event[]}
              activeEventId={event.id}
            />
          </div>
        </div>
      </main>
    </div>
  )
}
