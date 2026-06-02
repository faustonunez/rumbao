import { MapPin, ExternalLink } from 'lucide-react'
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

function formatDateLong(dateStr: string) {
  const [y, mo, d] = dateStr.split('-').map(Number)
  const date = new Date(y, mo - 1, d)
  return date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
}

function formatMonth(dateStr: string) {
  const [y, mo] = dateStr.split('-').map(Number)
  return new Date(y, mo - 1).toLocaleDateString('en-US', { month: 'short' }).toUpperCase()
}

function formatDay(dateStr: string) {
  return dateStr.split('-')[2].replace(/^0/, '')
}

function formatTime(t: string) {
  const [h, m] = t.split(':').map(Number)
  const ampm = h >= 12 ? 'PM' : 'AM'
  return `${h % 12 || 12}:${m.toString().padStart(2, '0')} ${ampm}`
}

function PriceChip({ price }: { price: Event['price'] }) {
  if (price === 'free') {
    return (
      <span className="inline-flex items-center bg-[#3cbd2c] text-white text-xs font-medium px-2 py-1 rounded">
        Free
      </span>
    )
  }
  if (price === 'suggested') {
    return (
      <span className="inline-flex items-center bg-[#868686] text-white text-xs font-medium px-2 py-1 rounded">
        Suggested Price
      </span>
    )
  }
  return (
    <span className="inline-flex items-center bg-[#868686] text-white text-xs font-medium px-2 py-1 rounded">
      From ${typeof price === 'number' ? price.toFixed(2) : price}
    </span>
  )
}

interface EventDetailProps {
  event: Event
  compact?: boolean
}

export default function EventDetail({ event, compact = false }: EventDetailProps) {
  const gradient = CARD_GRADIENTS[parseInt(event.id) % CARD_GRADIENTS.length]
  const initials = event.title
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()

  return (
    <div className="flex flex-col gap-6">
      {/* Title + organizer */}
      <div className="flex flex-col gap-1">
        <h1
          className={cn(
            'font-semibold text-[#1a120c] tracking-tight leading-tight',
            compact ? 'text-2xl' : 'text-[42px]'
          )}
        >
          {event.title}
        </h1>
        <div className="flex items-center gap-2">
          {/* Avatar placeholder */}
          <div className="w-4 h-4 rounded-full bg-[#1a120c]/20 flex-shrink-0" />
          <span className="text-[#1a120c]/50 text-sm">
            By {event.organizer}
          </span>
        </div>
      </div>

      {/* Meta info */}
      <div className="flex flex-col gap-3">
        {/* Date */}
        <div className="flex items-center gap-4">
          <div className="w-10 border border-[#1a120c] rounded-lg overflow-hidden flex-shrink-0">
            <div className="bg-[#1a120c] flex items-center justify-center py-0.5">
              <span className="text-white text-[8px] font-semibold uppercase tracking-wide">
                {formatMonth(event.date)}
              </span>
            </div>
            <div className="flex items-center justify-center py-1">
              <span className="text-[#1a120c] text-base font-medium leading-none">
                {formatDay(event.date)}
              </span>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-[#1a120c] text-sm font-medium">
              {formatDateLong(event.date)}
            </span>
            <span className="text-[#1a120c] text-sm">
              {formatTime(event.startTime)} – {formatTime(event.endTime)}
            </span>
          </div>
        </div>

        {/* Venue */}
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 border border-[#1a120c] rounded-lg flex items-center justify-center flex-shrink-0">
            <MapPin className="w-5 h-5 text-[#1a120c]" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1">
              <span className="text-[#1a120c] text-sm font-medium">{event.venue}</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#1a120c]/40" />
            </div>
            <span className="text-[#1a120c] text-sm">{event.address}</span>
          </div>
        </div>

        <PriceChip price={event.price} />
      </div>

      {/* Flyer image (compact = drawer, show smaller) */}
      {compact && (
        <div className="w-full aspect-[265/434] rounded-lg overflow-hidden bg-[#1a120c]/10">
          {event.imageUrl ? (
            <img src={event.imageUrl} alt={event.title} className="w-full h-full object-cover" />
          ) : (
            <div className={cn('w-full h-full bg-gradient-to-br flex items-center justify-center', gradient)}>
              <span className="text-5xl font-bold text-white/70 tracking-widest">{initials}</span>
            </div>
          )}
        </div>
      )}

      {/* Description */}
      <div className="flex flex-col gap-2">
        <p className="text-[#1a120c] text-sm font-bold">About Event</p>
        <p className="text-[#1a120c]/80 text-sm leading-relaxed whitespace-pre-wrap">
          {event.description}
        </p>
      </div>

      {/* Ticket CTA */}
      <a
        href={event.ticketUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 bg-[#1a120c] text-white text-sm font-medium py-3 px-5 rounded-lg hover:bg-[#1a120c]/85 transition-colors"
      >
        Get Tickets
        <ExternalLink className="w-3.5 h-3.5" />
      </a>
    </div>
  )
}
