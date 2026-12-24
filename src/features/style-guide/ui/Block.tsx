import type { ReactNode } from 'react'

/** A labelled block: label column on the left, content on the right. */
export function Block({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <div data-reveal className="mt-16 grid gap-6 xl:grid-cols-[13rem_minmax(0,1fr)] xl:gap-12">
      <div>
        <h3 className="text-[0.95rem] font-semibold text-fg">{title}</h3>
        {note && <p className="mt-2 max-w-md text-sm leading-relaxed text-fg-muted">{note}</p>}
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  )
}
