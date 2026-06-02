'use client'

import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import type { Event } from '@/lib/types'

const NYC_CENTER: [number, number] = [40.758, -73.985]
const DEFAULT_ZOOM = 12

function createPin(active: boolean) {
  return L.divIcon({
    className: 'custom-marker',
    html: `<svg width="28" height="36" viewBox="0 0 28 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M14 0C7.373 0 2 5.373 2 12c0 9.5 12 24 12 24S26 21.5 26 12C26 5.373 20.627 0 14 0z"
        fill="${active ? '#c2410c' : '#f97316'}" stroke="white" stroke-width="1.5"/>
      <circle cx="14" cy="12" r="4.5" fill="white"/>
    </svg>`,
    iconSize: [28, 36],
    iconAnchor: [14, 36],
    popupAnchor: [0, -36],
  })
}

interface MapViewProps {
  events: Event[]
  activeEventId?: string | null
  onMarkerClick: (event: Event) => void
}

export default function MapView({ events, activeEventId, onMarkerClick }: MapViewProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<L.Map | null>(null)
  const markersRef = useRef<Record<string, L.Marker>>({})
  const onMarkerClickRef = useRef(onMarkerClick)
  onMarkerClickRef.current = onMarkerClick

  // Initialize map once
  useEffect(() => {
    if (!containerRef.current) return
    if (mapRef.current) return

    const map = L.map(containerRef.current, {
      center: NYC_CENTER,
      zoom: DEFAULT_ZOOM,
      zoomControl: true,
      scrollWheelZoom: true,
    })

    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
      subdomains: 'abcd',
      maxZoom: 20,
    }).addTo(map)

    mapRef.current = map

    return () => {
      map.remove()
      mapRef.current = null
      markersRef.current = {}
    }
  }, [])

  // Sync markers when events or activeEventId changes
  useEffect(() => {
    const map = mapRef.current
    if (!map) return

    Object.values(markersRef.current).forEach((m) => m.remove())
    markersRef.current = {}

    for (const event of events) {
      const marker = L.marker([event.lat, event.lng], {
        icon: createPin(event.id === activeEventId),
      }).addTo(map)
      marker.on('click', () => onMarkerClickRef.current(event))
      markersRef.current[event.id] = marker
    }
  }, [events, activeEventId])

  // Fit map to show all current event pins whenever the events list changes
  useEffect(() => {
    const map = mapRef.current
    if (!map || map.getContainer().offsetParent === null) return

    if (events.length === 0) {
      map.flyTo(NYC_CENTER, DEFAULT_ZOOM, { duration: 0.8 })
      return
    }

    const bounds = L.latLngBounds(
      events.map((e) => [e.lat, e.lng] as [number, number])
    )
    map.fitBounds(bounds, { padding: [60, 60], maxZoom: 15, animate: true })
  }, [events])

  return <div ref={containerRef} className="w-full h-full" />
}
