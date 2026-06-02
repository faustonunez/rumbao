'use client'

import { MapPin } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Event } from '@/lib/types'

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

function formatTime(t: string) {
  const [h, m] = t.split(':').map(Number)
  const ampm = h >= 12 ? 'PM' : 'AM'
  return `${h % 12 || 12}:${m.toString().padStart(2, '0')} ${ampm}`
}

function PriceChip({ price }: { price: Event['price'] }) {
  if (price === 'free') {
    return (
      <span className="inline-flex items-center bg-[#3cbd2c] text-white text-xs font-medium px-2 py-1 rounded w-fit">
        free
      </span>
    )
  }
  if (price === 'suggested') {
    return (
      <span className="inline-flex items-center bg-[#868686] text-white text-xs font-medium px-2 py-1 rounded w-fit">
        Suggested Price
      </span>
    )
  }
  return (
    <span className="inline-flex items-center bg-[#868686] text-white text-xs font-medium px-2 py-1 rounded w-fit">
      From ${typeof price === 'number' ? price.toFixed(2) : price}
    </span>
  )
}

function EventImage({ event }: { event: Event }) {
  const gradient = CARD_GRADIENTS[parseInt(event.id) % CARD_GRADIENTS.length]
  const initials = event.title
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()

  if (!event.imageUrl) {
    return (
      <div
        className={cn(
          'w-full h-full bg-gradient-to-br flex items-center justify-center',
          gradient
        )}
      >
        <span className="text-3xl md:text-4xl font-bold text-white/80 tracking-widest">{initials}</span>
      </div>
    )
  }

  return (
    <div className="relative w-full h-full">
      <img
        src={event.imageUrl}
        alt=""
        aria-hidden
        className="absolute inset-0 w-full h-full object-cover blur-[5px] scale-110 opacity-80"
      />
      <img
        src={event.imageUrl}
        alt={event.title}
        className="relative w-full h-full object-contain"
        loading="lazy"
      />
    </div>
  )
}

interface EventCardProps {
  event: Event
  isActive?: boolean
  onClick: (event: Event) => void
  onMouseEnter?: (id: string) => void
  onMouseLeave?: () => void
}

export default function EventCard({
  event,
  isActive,
  onClick,
  onMouseEnter,
  onMouseLeave,
}: EventCardProps) {
  return (
    <button
      className={cn(
        'w-full flex gap-3 md:gap-4 items-start text-left cursor-pointer rounded-lg p-2 -mx-2 transition-colors',
        isActive ? 'bg-[#1a120c]/5' : 'hover:bg-[#1a120c]/4'
      )}
      onClick={() => onClick(event)}
      onMouseEnter={() => onMouseEnter?.(event.id)}
      onMouseLeave={() => onMouseLeave?.()}
    >
      {/* Flyer image */}
      <div className="w-[100px] h-[163px] md:w-[133px] md:h-[217px] flex-shrink-0 overflow-hidden rounded-sm bg-[#1a120c]/10">
        <EventImage event={event} />
      </div>

      {/* Details */}
      <div className="flex flex-col gap-1.5 md:gap-2 flex-1 min-w-0 pt-1">
        <div className="flex flex-col gap-0.5 md:gap-1">
          <h3 className="font-bold text-lg md:text-[22px] text-[#1a120c] tracking-[-0.48px] leading-tight">
            {event.title}
          </h3>
          <p className="text-[#1a120c]/50 text-sm md:text-base leading-none">
            By {event.organizer}
          </p>
        </div>

        <p className="text-[#1a120c]/90 text-sm md:text-base font-normal">
          {formatTime(event.startTime)}
        </p>

        <div className="flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#1a120c]/50 flex-shrink-0" />
          <span className="text-[#1a120c]/50 text-sm md:text-base truncate">{event.venue}</span>
        </div>

        <PriceChip price={event.price} />
      </div>
    </button>
  )
}
