'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-40 bg-[#f2ede4]/90 backdrop-blur-sm border-b border-[#1a120c]/8">
      <div className="max-w-[1440px] mx-auto px-5 md:px-8 py-4 md:py-5 flex items-center justify-between">
        <Link href="/" className="flex-shrink-0">
          <Image
            src="/rumbao-logo.png"
            alt="Rumbao"
            width={120}
            height={56}
            priority
            className="h-9 md:h-10 w-auto"
          />
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          <Link
            href="/about"
            className="text-[#1a120c] text-base font-normal hover:opacity-60 transition-opacity"
          >
            About
          </Link>
          <Link
            href="/login"
            className="text-[#1a120c] text-base font-normal hover:opacity-60 transition-opacity"
          >
            Login / Signup
          </Link>
          <button className="bg-white text-[#1a120c] text-base font-normal px-4 py-2 rounded-lg hover:bg-white/80 transition-colors border border-[#1a120c]/10 shadow-sm">
            Submit an Event
          </button>
        </div>

        {/* Mobile: Submit button + burger */}
        <div className="flex md:hidden items-center gap-2">
          <button className="bg-white text-[#1a120c] text-sm font-normal px-3 py-1.5 rounded-lg border border-[#1a120c]/10 shadow-sm whitespace-nowrap">
            Submit an Event
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            className="p-2 -mr-1 text-[#1a120c]"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div className="md:hidden bg-[#f2ede4] border-t border-[#1a120c]/8 px-5 py-5 flex flex-col gap-5">
          <Link
            href="/about"
            className="text-[#1a120c] text-base font-normal"
            onClick={() => setOpen(false)}
          >
            About
          </Link>
          <Link
            href="/login"
            className="text-[#1a120c] text-base font-normal"
            onClick={() => setOpen(false)}
          >
            Login / Signup
          </Link>
        </div>
      )}
    </nav>
  )
}
