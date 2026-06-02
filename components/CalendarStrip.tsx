'use client'

import { useMemo } from 'react'
import { cn } from '@/lib/utils'

interface CalendarStripProps {
  selectedDate: string
  onSelect: (date: string) => void
}

function localDate(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function getWeekDays() {
  const today = new Date()
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today)
    d.setDate(today.getDate() + i)
    return {
      date: localDate(d),
      num: d.getDate().toString(),
      label: i === 0 ? 'Today' : d.toLocaleDateString('en-US', { weekday: 'short' }),
    }
  })
}

export default function CalendarStrip({ selectedDate, onSelect }: CalendarStripProps) {
  const days = useMemo(() => getWeekDays(), [])
  const monthLabel = useMemo(() => {
    const today = new Date()
    return today.toLocaleDateString('en-US', { month: 'long' })
  }, [])

  return (
    <div className="flex flex-col gap-2">
      <p className="font-bold text-[#1a120c] text-2xl">{monthLabel}</p>
      <div className="flex items-center gap-7 md:gap-10 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {days.map((day) => {
          const isActive = day.date === selectedDate
          return (
            <button
              key={day.date}
              onClick={() => onSelect(day.date)}
              className="flex flex-col items-center gap-1.5 cursor-pointer flex-shrink-0"
            >
              <div
                className={cn(
                  'w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center transition-colors',
                  isActive
                    ? 'bg-[#1a120c]'
                    : 'border-[1.5px] border-[#1a120c]/30 hover:border-[#1a120c]/60'
                )}
              >
                <span
                  className={cn(
                    'text-lg md:text-[22px] font-normal leading-none',
                    isActive ? 'text-white' : 'text-[#1a120c]'
                  )}
                >
                  {day.num}
                </span>
              </div>
              <span className="text-[#1a120c] text-sm md:text-base font-normal">{day.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
