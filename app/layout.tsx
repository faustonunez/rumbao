import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Rumbao — NYC Latin Dance Events',
  description: 'Discover salsa and bachata events happening in New York City this week.',
  keywords: ['salsa', 'bachata', 'latin dance', 'NYC', 'events'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} min-h-screen bg-[#f2ede4]`}>
        {children}
      </body>
    </html>
  )
}
