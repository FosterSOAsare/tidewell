import { Mark } from '@/shared/ui/Mark'
import { GateValve } from '@/shared/ui/drawings/GateValve'
import { SECTIONS } from '../../data/sections'

export function Cover() {
  return (
    <header id="cover" className="relative flex min-h-screen flex-col justify-between gap-16 overflow-hidden bg-deep-tide px-6 py-8 text-bone sm:px-10 lg:px-20">
      <div className="ripples pointer-events-none absolute -right-[55vmax] -bottom-[70vmax] aspect-square w-[140vmax] animate-ripple rounded-full" aria-hidden />
      <div className="pointer-events-none absolute right-[-4%] bottom-[14%] hidden w-[46%] max-w-2xl text-seaglass opacity-25 lg:block" aria-hidden>
        <GateValve />
      </div>

      <div className="relative grid animate-rise grid-cols-2 border border-bone/20 font-mono text-[0.68rem] tracking-[0.14em] text-bone/70 uppercase md:grid-cols-4">
        <span className="border-r border-b border-bone/20 px-3 py-2 md:border-b-0">Brand Standards</span>
        <span className="border-b border-bone/20 px-3 py-2 md:border-r md:border-b-0">Rev 1.0</span>
        <span className="border-r border-bone/20 px-3 py-2">Issued Dec 2026</span>
        <span className="px-3 py-2 text-brass-light">{SECTIONS.length} Sheets</span>
      </div>

      <div className="relative">
        <Mark size={72} className="animate-rise text-brass-light [animation-delay:0.1s]" />
        <h1 className="mt-6 animate-rise font-display text-[clamp(5rem,15vw,13rem)] leading-[0.85] font-light tracking-[-0.045em] [animation-delay:0.2s]">
          Tidewell
        </h1>
        <p className="mt-6 animate-rise font-display text-[clamp(1.6rem,3vw,2.4rem)] font-light text-brass-light italic [animation-delay:0.3s]">
          Water, well kept.
        </p>
        <p className="mt-6 max-w-xl animate-rise text-lg leading-relaxed text-bone/70 [animation-delay:0.4s]">
          The standards for a master plumbing company that treats every home with quiet, exacting care. Use them to
          make anything that carries our name.
        </p>
      </div>

      <nav aria-label="Contents" className="relative grid animate-rise grid-cols-2 border-t border-bone/15 [animation-delay:0.5s] md:grid-cols-5">
        {SECTIONS.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="flex items-baseline gap-3 border-b border-bone/10 py-4 pr-3 text-[0.92rem] text-bone/80 no-underline transition-all duration-300 ease-enter hover:pl-2 hover:text-bone"
          >
            <span className="font-mono text-xs text-brass-light">{item.num}</span>
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
