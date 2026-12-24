import { Copy } from 'lucide-react'
import type { ColorDoc } from '../../data/tokens'
import { contrast, rating } from '../../lib/contrast'
import { copy } from '../../lib/copy'

export function Swatch({ color, hex, bone, ink }: { color: ColorDoc; hex?: string; bone?: string; ink?: string }) {
  const ready = hex && bone && ink
  const onBone = ready ? contrast(hex, bone) : 0
  const onInk = ready ? contrast(hex, ink) : 0

  return (
    <div className="group grid content-start gap-3">
      <button
        type="button"
        onClick={() => hex && copy(hex)}
        className="flex h-40 items-start justify-between rounded-md p-4 shadow-[inset_0_0_0_1px_rgb(15_20_22/0.06)] transition duration-300 ease-enter hover:-translate-y-1 hover:shadow-raised"
        style={{ background: `var(--color-${color.token})`, color: onBone > onInk ? 'var(--color-bone)' : 'var(--color-ink)' }}
        aria-label={`Copy ${color.name} ${hex ?? ''}`}
      >
        <span className="font-display text-lg tracking-[-0.01em]">{color.name}</span>
        <Copy size={16} className="opacity-0 transition group-hover:opacity-80" aria-hidden />
      </button>
      <div className="grid gap-1 text-[0.8rem]">
        <span className="font-mono">{hex ?? '…'}</span>
        <button type="button" onClick={() => copy(`bg-${color.token}`)} className="justify-self-start font-mono text-xs text-brass hover:underline">
          bg-{color.token}
        </button>
        <p className="mt-1 leading-snug text-slate">{color.role}</p>
        {ready && (
          <p className="mt-1 flex flex-wrap gap-x-3 text-[0.72rem] text-slate">
            <span>
              Bone {onBone.toFixed(1)} <b className="font-semibold text-ink">{rating(onBone)}</b>
            </span>
            <span>
              Ink {onInk.toFixed(1)} <b className="font-semibold text-ink">{rating(onInk)}</b>
            </span>
          </p>
        )}
      </div>
    </div>
  )
}
