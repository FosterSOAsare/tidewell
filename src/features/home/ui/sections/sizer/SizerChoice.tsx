import { motion } from 'motion/react'
import { playDrip } from '@/shared/lib/sounds'

type Props = { label: string; name: string; options: number[]; value: number; onChange: (v: number) => void; suffix?: (v: number) => string }

/** A row of numbered pills to pick from (a radio group). A deep-tide disc slides to the chosen one. */
export function SizerChoice({ label, name, options, value, onChange, suffix }: Props) {
  return (
    <fieldset>
      <legend className="font-mono text-[0.68rem] tracking-[0.14em] text-slate uppercase">{label}</legend>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {options.map((option, i) => {
          const selected = option === value
          return (
            <label key={option} className="relative cursor-pointer">
              <input type="radio" name={name} value={option} checked={selected} onChange={() => {
                  // Bigger numbers, deeper drips: like a fuller vessel.
                  playDrip({ pitch: 1 - i / Math.max(1, options.length - 1), volume: 0.05 })
                  onChange(option)
                }} className="peer sr-only" />
              {selected && (
                <motion.span
                  layoutId={`${name}-pill`}
                  aria-hidden
                  className="absolute inset-0 rounded-full bg-deep-tide"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <span
                className={`relative grid h-11 min-w-11 place-items-center rounded-full border px-3 font-mono text-[0.9rem] transition-colors duration-300 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brass ${
                  selected ? 'border-transparent text-bone' : 'border-stone text-graphite hover:border-deep-tide/40'
                }`}
              >
                {option}
                {suffix && <span className="sr-only">{suffix(option)}</span>}
              </span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}
