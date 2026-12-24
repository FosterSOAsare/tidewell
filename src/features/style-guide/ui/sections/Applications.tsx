import { delay } from '@/shared/lib/delay'
import { Lockup } from '@/shared/ui/Lockup'
import { Mark } from '@/shared/ui/Mark'
import { LINES } from '../../data/applications'
import { Section } from '../Section'

/** The brand on the things customers actually hold. All names and numbers are placeholders. */
export function Applications() {
  return (
    <Section
      id="applications"
      title="Applications"
      lede="The brand is judged on the things customers hold in their hands. Each piece below is built from the same tokens as the website."
    >
      {/* Business card, front and back */}
      <div data-reveal className="mt-16 grid gap-6 rounded-lg bg-linen p-6 md:grid-cols-2 md:p-12">
        <div className="relative grid aspect-[1.75] place-items-center overflow-hidden rounded-sm bg-deep-tide shadow-overlay">
          <div className="ripples absolute -right-1/2 -bottom-full aspect-square w-[160%] rounded-full opacity-60" aria-hidden />
          <Mark size={56} className="relative text-brass-light" />
        </div>
        <div className="flex aspect-[1.75] flex-col justify-between rounded-sm bg-paper p-[7%] text-deep-tide shadow-overlay">
          <Lockup scale={0.55} descriptor={false} />
          <div>
            <p className="font-display text-xl leading-tight text-ink">Jordan Ellis</p>
            <p className="eyebrow mt-1 text-brass">Master Plumber · Lic. 0000</p>
            <div className="mt-4 h-px w-10 bg-brass" />
            <p className="mt-4 font-mono text-[0.72rem] leading-relaxed text-slate">
              (800) 555-0142
              <br />
              jordan@tidewell.example
            </p>
          </div>
        </div>
        <p className="font-mono text-xs text-slate md:col-span-2">Business card · 89 × 51 mm · Brass foil mark on Deep Tide, 600 gsm cotton</p>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.35fr_1fr]">
        {/* Estimate */}
        <div data-reveal style={delay(0.08)} className="rounded-lg bg-linen p-6 md:p-10">
          <article className="bg-paper p-8 shadow-overlay md:p-10">
            <div className="flex items-start justify-between gap-6 text-deep-tide">
              <Lockup scale={0.6} />
              <div className="text-right font-mono text-[0.72rem] leading-relaxed text-slate">
                Estimate
                <br />
                <span className="text-ink">TW-20418</span>
              </div>
            </div>
            <h3 className="mt-10 font-display text-3xl leading-tight font-light tracking-[-0.02em] text-deep-tide">
              Water heater replacement
            </h3>
            <p className="mt-2 text-sm text-slate">Prepared for a sample customer · Valid 30 days</p>
            <table className="mt-8 w-full text-[0.88rem]">
              <tbody>
                {LINES.map(([item, price]) => (
                  <tr key={item} className="border-t border-stone">
                    <td className="py-3 pr-4">{item}</td>
                    <td className="py-3 text-right font-mono">{price}</td>
                  </tr>
                ))}
                <tr className="border-t-2 border-ink">
                  <td className="pt-4 font-semibold">Total, fixed</td>
                  <td className="pt-4 text-right font-mono text-base font-medium">$3,620.00</td>
                </tr>
              </tbody>
            </table>
            <div className="mt-12 flex items-end justify-between gap-6">
              <div className="w-48 border-t border-ink pt-2 text-[0.72rem] text-slate">Customer signature</div>
              <span className="eyebrow text-brass">2-year guarantee</span>
            </div>
          </article>
          <p className="mt-5 font-mono text-xs text-slate">Estimate · US Letter · Printed or PDF</p>
        </div>

        {/* Door card */}
        <div data-reveal style={delay(0.16)} className="grid place-items-center rounded-lg bg-linen p-6 md:p-10">
          <article className="relative flex aspect-[1/2.1] w-full max-w-64 flex-col bg-deep-tide p-7 text-bone shadow-overlay">
            <span className="mx-auto size-14 rounded-full border border-bone/25 bg-linen/10" aria-label="Hanger cut-out" />
            <Mark size={36} className="mt-8 text-brass-light" />
            <p className="mt-6 font-display text-[1.7rem] leading-[1.1] font-light">Your plumber was here today.</p>
            <div className="mt-5 h-px w-10 bg-brass-light" />
            <p className="mt-5 text-[0.82rem] leading-relaxed text-bone/75">
              Leak repaired beneath the kitchen sink. Tested at 60 psi. We’ll be back in twelve months to check on it.
            </p>
            <p className="mt-auto font-mono text-[0.68rem] text-brass-light">Jordan · 14:20 · TW-20418</p>
          </article>
          <p className="mt-5 justify-self-start font-mono text-xs text-slate">Door card · Left after every visit</p>
        </div>
      </div>
    </Section>
  )
}
