import type { ReactNode } from 'react'
import { SECTIONS, sheetOf } from '../data/sections'

/** A guide section, opened by a title block like the one on a technical drawing. */
export function Section({ id, title, lede, children }: { id: string; title: string; lede?: string; children: ReactNode }) {
  const sheet = sheetOf(id)
  return (
    <section id={id} data-section className="mx-auto max-w-6xl px-6 pt-32 sm:px-10 lg:px-20">
      <header data-reveal>
        <div className="grid grid-cols-2 border border-ink/80 font-mono text-[0.68rem] tracking-[0.12em] text-ink uppercase sm:grid-cols-[auto_1fr_auto_auto]">
          <span className="border-r border-b border-ink/80 px-3 py-2 sm:border-b-0">
            Sheet {sheet.num} / {String(SECTIONS.length).padStart(2, '0')}
          </span>
          <span className="border-b border-ink/80 px-3 py-2 sm:border-r sm:border-b-0">{title}</span>
          <span className="border-r border-ink/80 px-3 py-2 text-slate">Tidewell Brand Standards</span>
          <span className="px-3 py-2 text-brass">Rev 1.0</span>
        </div>
        <h2 className="mt-10 font-display text-[clamp(2.75rem,5.5vw,4.25rem)] leading-none font-light tracking-[-0.035em] text-deep-tide">
          {title}
        </h2>
        {lede && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate">{lede}</p>}
      </header>
      {children}
    </section>
  )
}
