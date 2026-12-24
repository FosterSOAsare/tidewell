import { TYPE_SCALE } from '../../data/tokens'
import { copy } from '../../lib/copy'
import { Block } from '../Block'
import { Section } from '../Section'

export function Typography() {
  return (
    <Section
      id="type"
      title="Typography"
      lede="A soft, high-contrast serif for moments of voice, and a precise grotesk for everything that has to work hard. Monospace is kept for the numbers people need to trust: prices, times, pressures."
    >
      <div data-reveal className="mt-16 border-b border-stone">
        {[
          { aa: 'font-display font-light tracking-[-0.04em]', name: 'Fraunces', cls: 'font-display', use: 'Headlines, numerals, pull quotes', weights: 'Light 300 · Regular 400 · Italic', alpha: 'font-display font-light' },
          { aa: 'font-sans font-medium tracking-[-0.05em]', name: 'Inter', cls: 'font-sans', use: 'Interface, body copy, labels', weights: 'Regular 400 · Medium 500 · Semibold 600', alpha: 'font-sans' },
          { aa: 'font-mono text-[0.78em] tracking-[-0.06em]', name: 'JetBrains Mono', cls: 'font-mono', use: 'Prices, measurements, job numbers', weights: 'Regular 450', alpha: 'font-mono text-lg' },
        ].map((f) => (
          <div key={f.name} className="grid items-center gap-6 border-t border-stone py-8 md:grid-cols-[14rem_minmax(0,1fr)]">
            <span className={`text-[8.5rem] leading-[0.9] text-deep-tide ${f.aa}`}>Aa</span>
            <div>
              <h3 className="font-display text-3xl tracking-[-0.015em]">{f.name}</h3>
              <p className="mt-1 text-slate">
                {f.use} · <code className="font-mono text-sm text-brass">{f.cls}</code>
              </p>
              <p className="mt-3 text-sm text-slate">{f.weights}</p>
              <p className={`mt-3 text-[1.4rem] tracking-[0.02em] break-all ${f.alpha}`}>AaBbCcDdEeFfGg 0123456789 &amp;?!</p>
            </div>
          </div>
        ))}
      </div>

      <Block title="Type scale" note="Each style is a set of Tailwind classes. Click a class string to copy it.">
        <div className="grid">
          {TYPE_SCALE.map((t) => (
            <div key={t.token} className="grid items-baseline gap-3 border-b border-stone py-6 first:pt-0 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-6">
              <div className="grid gap-0.5 text-[0.72rem] text-slate">
                <strong className="font-semibold text-ink">{t.token}</strong>
                <span className="font-mono">{t.spec}</span>
                <button type="button" onClick={() => copy(t.classes)} className="mt-1 justify-self-start text-left font-mono text-[0.68rem] break-all text-brass hover:underline">
                  {t.classes}
                </button>
              </div>
              <p className={`break-words text-ink ${t.classes}`}>{t.sample}</p>
            </div>
          ))}
        </div>
      </Block>

      <Block title="In use" note="Serif for the headline, sans for the detail, mono for the numbers.">
        <article className="rounded-lg bg-linen p-8 md:p-14">
          <span className="eyebrow text-brass">Water heaters</span>
          <h3 className="mt-4 max-w-xl font-display text-[clamp(2.25rem,4vw,3.25rem)] leading-[1.04] font-light tracking-[-0.03em] text-deep-tide">
            Hot water, <em>restored</em> by this evening.
          </h3>
          <p className="mt-5 max-w-xl text-slate">
            Same-day replacement for tank and tankless systems. Your plumber removes the old unit, installs and
            pressure-tests the new one, and leaves the space cleaner than they found it.
          </p>
          <div className="mt-8 flex justify-between border-t border-stone pt-4 font-mono text-[0.8125rem]">
            <span>From $1,480.00</span>
            <span className="text-slate">Install · 3–4 hrs</span>
          </div>
        </article>
      </Block>
    </Section>
  )
}
