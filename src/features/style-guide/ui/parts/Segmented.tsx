import { useState, type ReactNode } from 'react'

export function Segmented({ options, initial = 0, label }: { options: ReactNode[]; initial?: number; label: string }) {
  const [active, setActive] = useState(initial)
  return (
    <div role="radiogroup" aria-label={label} className="inline-grid auto-cols-fr grid-flow-col justify-self-start rounded-full bg-raised p-1">
      {options.map((o, i) => (
        <button
          key={i}
          type="button"
          role="radio"
          aria-checked={i === active}
          onClick={() => setActive(i)}
          className={`inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition duration-200 ease-standard ${
            i === active ? 'bg-surface text-fg shadow-rest' : 'text-fg-muted'
          }`}
        >
          {o}
        </button>
      ))}
    </div>
  )
}
