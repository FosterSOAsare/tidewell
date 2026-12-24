import type { ReactNode } from 'react'
import { Copy } from 'lucide-react'
import { copy } from '../../lib/copy'

/** A cell showing one live specimen, with a button to copy its classes. */
export function Cell({ label, classes, children }: { label: string; classes?: string; children: ReactNode }) {
  return (
    <div className="grid gap-4 bg-surface px-4 pt-7 pb-4 transition-colors duration-500">
      <div className="grid min-h-14 place-items-center">{children}</div>
      <div className="flex items-center justify-center gap-2 font-mono text-[0.7rem] text-fg-muted">
        {label}
        {classes && (
          <button type="button" onClick={() => copy(classes)} className="rounded-sm p-1 text-accent hover:bg-raised" aria-label={`Copy ${label} classes`}>
            <Copy size={12} aria-hidden />
          </button>
        )}
      </div>
    </div>
  )
}
