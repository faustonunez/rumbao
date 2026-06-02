'use client'

import { useState, useMemo } from 'react'
import dynamic from 'next/dynamic'
import { ChevronDown } from 'lucide-react'
import Nav from '@/components/Nav'
import CalendarStrip from '@/components/CalendarStrip'
import EventList from '@/components/EventList'
import EventDrawer from '@/components/EventDrawer'
import eventsData from '@/data/events.json'
import type { Event } from '@/lib/types'

const MapView = dynamic(() => import('@/components/MapView'), { ssr: false })

const ALL_STYLES = ['All Dance Styles', 'Salsa', 'Bachata', 'Hustle']
const ALL_EVENTS = eventsData as Event[]

function FilterDropdown({
  value,
  options,
  onChange,
}: {
  value: string
  options: string[]
  onChange?: (v: string) => void
}) {
  return (
    <div className="relative flex items-center gap-0.5 cursor-pointer group">
      {onChange ? (
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="appearance-none bg-transparent text-[#1a120c] font-semibold text-xl md:text-2xl tracking-tight cursor-pointer focus:outline-none pr-7"
        >
          {options.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
      ) : (
        <span className="text-[#1a120c] font-semibold text-xl md:text-2xl tracking-tight">{value}</span>
      )}
      <ChevronDown className="w-5 h-5 text-[#1a120c] flex-shrink-0 pointer-events-none" />
    </div>
  )
}

export default function HomePage() {
  const todayStr = useMemo(() => {
    const d = new Date()
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
  }, [])
  const [selectedDate, setSelectedDate] = useState(todayStr)
  const [selectedStyle, setSelectedStyle] = useState('All Dance Styles')
  const [activeEvent, setActiveEvent] = useState<Event | null>(null)
  const [hoveredEventId, setHoveredEventId] = useState<string | null>(null)

  const filteredEvents = useMemo(
    () =>
      ALL_EVENTS.filter((e) => {
        const dateMatch = e.date === selectedDate
        const styleMatch =
          selectedStyle === 'All Dance Styles' || e.style.includes(selectedStyle)
        return dateMatch && styleMatch
      }),
    [selectedDate, selectedStyle]
  )

  const handleEventClick = (event: Event) => setActiveEvent(event)
  const activeMarkerId = hoveredEventId ?? activeEvent?.id ?? null

  return (
    <div className="min-h-screen bg-[#f2ede4]">
      <Nav />

      {/* ── Sticky sub-header: filters + calendar ── */}
      {/* Mobile nav ≈ 69px, desktop nav ≈ 83px */}
      <div className="sticky top-[69px] md:top-[83px] z-30 bg-[#f2ede4]/95 backdrop-blur-sm border-b border-[#1a120c]/5">
        <div className="max-w-[1440px] mx-auto px-5 md:px-12 pt-5 pb-4 md:pt-7 md:pb-5">
          {/* Filters */}
          <div className="flex flex-col gap-2 mb-4 md:flex-row md:items-center md:gap-8 md:mb-5">
            <FilterDropdown value="New York City" options={['New York City']} />
            <FilterDropdown
              value={selectedStyle}
              options={ALL_STYLES}
              onChange={setSelectedStyle}
            />
          </div>
          {/* Calendar strip */}
          <CalendarStrip selectedDate={selectedDate} onSelect={setSelectedDate} />
        </div>
      </div>

      {/* ── Main content row ── */}
      {/* Sub-header desktop height = 231px → map top = 83 + 231 = 314px */}
      <main className="max-w-[1440px] mx-auto px-5 md:px-12">
        <div className="flex gap-12 pt-8 pb-20">

          {/* Event list — no fixed height, scrolls with page */}
          <EventList
            events={filteredEvents}
            activeEventId={activeMarkerId}
            onEventClick={handleEventClick}
            onEventHover={setHoveredEventId}
          />

          {/* Map — hidden on mobile, sticky on desktop below the sub-header */}
          <div className="hidden md:block flex-1 sticky top-[314px] h-[calc(100vh-314px)] rounded-xl overflow-hidden shadow-sm">
            <MapView
              events={filteredEvents}
              activeEventId={activeMarkerId}
              onMarkerClick={handleEventClick}
            />
          </div>
        </div>
      </main>

      <EventDrawer
        event={activeEvent}
        onClose={() => setActiveEvent(null)}
      />
    </div>
  )
}
