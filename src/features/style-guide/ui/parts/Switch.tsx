import { useState } from 'react'

export function Switch({ label, defaultOn = false }: { label: string; defaultOn?: boolean }) {
  const [on, setOn] = useState(defaultOn)
  return (
    <label className="inline-flex cursor-pointer items-center gap-3 text-[0.9rem]">
      <button
        type="button"
        role="switch"
        aria-checked={on}
        onClick={() => setOn(!on)}
        className={`relative h-6.5 w-11 rounded-full transition duration-200 ease-standard ${on ? 'bg-primary' : 'bg-line'}`}
      >
        <span className={`absolute top-[3px] left-[3px] size-5 rounded-full shadow-rest transition duration-200 ease-standard ${on ? 'translate-x-[18px] bg-on-primary' : 'bg-paper'}`} />
      </button>
      {label}
    </label>
  )
}
