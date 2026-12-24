import { ALL_TOKENS, COLORS, PROPORTION, type ColorDoc } from '../../data/tokens'
import { useThemeColors } from '../../lib/useThemeColors'
import { Block } from '../Block'
import { Section } from '../Section'
import { Swatch } from '../parts/Swatch'

export function Color() {
  const hex = useThemeColors(ALL_TOKENS)

  const group = (colors: ColorDoc[]) => (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(10.5rem,1fr))] gap-x-4 gap-y-8">
      {colors.map((c) => (
        <Swatch key={c.token} color={c} hex={hex[c.token]} bone={hex.bone} ink={hex.ink} />
      ))}
    </div>
  )

  return (
    <Section
      id="color"
      title="Color"
      lede="Drawn from the materials of the trade: deep water, warm stone, aged brass. The palette is quiet on purpose, so the few accents carry weight. Values are read live from the Tailwind theme; click a swatch to copy its hex, or the class beneath it."
    >
      <Block title="Brand" note="Deep Tide leads. Brass is a signature, not a fill: rules, numerals and small marks.">
        {group(COLORS.brand)}
      </Block>
      <Block title="Neutrals" note="Warm greys with a trace of green. Bone is our paper; we never use pure white or pure black.">
        {group(COLORS.neutral)}
      </Block>
      <Block title="Functional" note="Reserved for meaning. Signal appears only when something is urgent or wrong.">
        {group(COLORS.functional)}
      </Block>
      <Block title="Proportion" note="A typical page or printed piece, by area. Restraint is the point.">
        <div className="flex h-24 overflow-hidden rounded-md shadow-[inset_0_0_0_1px_rgb(15_20_22/0.08)]">
          {PROPORTION.map((p) => (
            <div key={p.token} className="flex min-w-0 items-end p-3" style={{ flexGrow: p.share, background: `var(--color-${p.token})` }}>
              <span className={`font-mono text-[0.7rem] whitespace-nowrap ${p.token === 'bone' || p.token === 'linen' || p.token === 'brass' ? 'text-ink' : 'text-bone'}`}>
                {p.share >= 6 ? `${p.name} ${p.share}%` : `${p.share}%`}
              </span>
            </div>
          ))}
        </div>
      </Block>
    </Section>
  )
}
