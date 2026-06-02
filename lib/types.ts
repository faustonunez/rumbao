export interface Event {
  id: string
  title: string
  organizer: string
  date: string
  startTime: string
  endTime: string
  venue: string
  address: string
  neighborhood: string
  lat: number
  lng: number
  style: string[]
  price: 'free' | 'suggested' | number
  imageUrl: string | null
  description: string
  ticketUrl: string
}
