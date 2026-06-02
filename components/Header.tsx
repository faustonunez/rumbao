export default function Header() {
  return (
    <header className="sticky top-0 z-50 h-16 bg-[#0a0a0a]/95 backdrop-blur-md border-b border-zinc-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-full flex items-center justify-between">
        <div className="flex flex-col justify-center">
          <h1 className="font-display text-[28px] sm:text-[34px] text-white tracking-[0.18em] leading-none">
            RUMBEO
          </h1>
          <p className="text-[9px] sm:text-[10px] text-amber-500/60 tracking-[0.3em] mt-0.5 uppercase font-sans">
            NYC · Latin Dance Events
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 text-xs text-zinc-600 font-sans uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500/60 animate-pulse" />
            This Week
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-xs text-zinc-700 font-sans hidden xs:block">Salsa</span>
            <span className="text-zinc-800 text-xs">·</span>
            <span className="text-xs text-zinc-700 font-sans hidden xs:block">Bachata</span>
          </div>
        </div>
      </div>

      {/* Amber gradient line accent */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/20 to-transparent" />
    </header>
  )
}
