'use client'

import dynamic from 'next/dynamic'
import type { Event } from '@/lib/types'

const MapView = dynamic(() => import('@/components/MapView'), { ssr: false })

interface Props {
  events: Event[]
  activeEventId?: string | null
  onMarkerClick?: (event: Event) => void
  className?: string
}

export default function MapClientWrapper({
  events,
  activeEventId,
  onMarkerClick,
  className,
}: Props) {
  return (
    <div className={className ?? 'w-full h-full'}>
      <MapView
        events={events}
        activeEventId={activeEventId}
        onMarkerClick={onMarkerClick ?? (() => {})}
      />
    </div>
  )
}
