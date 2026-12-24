import { useState } from 'react'
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Moon, Phone, Search, Star, Sun } from 'lucide-react'
import { BUTTON, CARD, FIELD, btn } from '@/shared/styles/recipes'
import { Lockup } from '@/shared/ui/Lockup'
import { Block } from '../Block'
import { Section } from '../Section'
import { Cell } from '../parts/Cell'
import { Segmented } from '../parts/Segmented'
import { Switch } from '../parts/Switch'

const cellGrid = 'grid grid-cols-[repeat(auto-fill,minmax(11rem,1fr))] gap-px overflow-hidden rounded-md border border-line bg-line'

export function Components() {
  const [dark, setDark] = useState(false)

  return (
    <Section
      id="components"
      title="Components"
      lede="The building blocks of every Tidewell screen, as live Tailwind components. Copy any recipe; they use semantic colors, so they work on dark grounds without changes."
    >
      <div data-reveal className="mt-12 flex items-center justify-end gap-4 text-sm text-slate">
        Preview theme
        <div role="radiogroup" aria-label="Preview theme" className="inline-grid grid-flow-col rounded-full bg-linen p-1">
          {[
            [false, <Sun key="s" size={14} aria-hidden />, 'Light'],
            [true, <Moon key="m" size={14} aria-hidden />, 'Dark'],
          ].map(([value, icon, label]) => (
            <button
              key={label as string}
              type="button"
              role="radio"
              aria-checked={dark === value}
              onClick={() => setDark(value as boolean)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[0.82rem] font-medium transition duration-200 ease-standard ${
                dark === value ? 'bg-paper text-ink shadow-rest' : 'text-slate'
              }`}
            >
              {icon} {label}
            </button>
          ))}
        </div>
      </div>

      <div data-theme={dark ? 'dark' : 'light'} className="mt-4 rounded-lg border border-line bg-canvas px-5 pt-2 pb-16 text-fg transition-colors duration-500 ease-standard md:px-12">
        <Block title="Buttons" note="One primary action per view. Pills, sentence case, never shouting.">
          <div className={cellGrid}>
            <Cell label="primary" classes={btn('primary')}>
              <button type="button" className={btn('primary')}>Book a visit</button>
            </Cell>
            <Cell label="accent" classes={btn('accent')}>
              <button type="button" className={btn('accent')}>Call 24/7</button>
            </Cell>
            <Cell label="secondary" classes={btn('secondary')}>
              <button type="button" className={btn('secondary')}>View pricing</button>
            </Cell>
            <Cell label="ghost" classes={btn('ghost')}>
              <button type="button" className={btn('ghost')}>Learn more</button>
            </Cell>
            <Cell label="link">
              <a href="#components" className="group inline-flex items-center gap-2 font-medium text-fg underline decoration-accent decoration-1 underline-offset-[5px]">
                Our guarantee <ArrowRight size={16} className="transition duration-300 ease-enter group-hover:translate-x-1" aria-hidden />
              </a>
            </Cell>
            <Cell label="with icon" classes={btn('primary')}>
              <button type="button" className={btn('primary')}>
                <Phone size={16} aria-hidden /> (800) 555-0142
              </button>
            </Cell>
          </div>
          <div className={`mt-4 ${cellGrid}`}>
            <Cell label="default">
              <button type="button" className={btn('primary')}>Book a visit</button>
            </Cell>
            <Cell label="hover">
              <button type="button" className={`${BUTTON.base} bg-primary-hover text-on-primary`}>Book a visit</button>
            </Cell>
            <Cell label="focus">
              <button type="button" className={btn('primary', 'ring-2 ring-ring ring-offset-2 ring-offset-surface')}>Book a visit</button>
            </Cell>
            <Cell label="disabled">
              <button type="button" disabled className={btn('primary')}>Book a visit</button>
            </Cell>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <button type="button" className={btn('primary', BUTTON.sm)}>Small</button>
            <button type="button" className={btn('primary')}>Medium</button>
            <button type="button" className={btn('primary', BUTTON.lg)}>Large</button>
          </div>
        </Block>

        <Block title="Form controls" note="Labels above, hints below. Errors say what to do next, not what went wrong.">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="grid content-start gap-2">
              <span className="text-[0.85rem] font-medium">Full name</span>
              <input className={FIELD} placeholder="Jordan Ellis" />
              <span className="text-[0.8rem] text-fg-muted">As it appears on your property records.</span>
            </label>
            <label className="grid content-start gap-2">
              <span className="text-[0.85rem] font-medium">Phone</span>
              <input className={`${FIELD} border-signal hover:border-signal`} defaultValue="555 01" aria-invalid="true" />
              <span className="text-[0.8rem] text-signal">Enter a 10-digit number so we can confirm your visit.</span>
            </label>
            <label className="grid content-start gap-2">
              <span className="text-[0.85rem] font-medium">Service</span>
              <span className="relative">
                <select className={`${FIELD} appearance-none pr-10`} defaultValue="Water heater">
                  <option>Emergency repair</option>
                  <option>Drain cleaning</option>
                  <option>Water heater</option>
                  <option>Leak detection</option>
                </select>
                <ChevronDown size={16} className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-fg-muted" aria-hidden />
              </span>
            </label>
            <label className="grid content-start gap-2">
              <span className="text-[0.85rem] font-medium">Search services</span>
              <span className="relative">
                <Search size={16} className="absolute top-1/2 left-3.5 -translate-y-1/2 text-fg-muted" aria-hidden />
                <input type="search" className={`${FIELD} pl-10`} placeholder="Try ‘tankless’" />
              </span>
            </label>
            <div className="grid gap-2 sm:col-span-2">
              <span className="text-[0.85rem] font-medium">How soon?</span>
              <Segmented label="Urgency" options={['Emergency', 'This week', 'Flexible']} initial={1} />
            </div>
            <div className="flex flex-wrap gap-x-10 gap-y-4 sm:col-span-2">
              <label className="inline-flex cursor-pointer items-center gap-3 text-[0.9rem]">
                <input type="checkbox" defaultChecked className="peer sr-only" />
                <span className="grid size-5 place-items-center rounded-sm border-[1.5px] border-line bg-surface text-transparent transition peer-checked:border-primary peer-checked:bg-primary peer-checked:text-on-primary peer-focus-visible:ring-3 peer-focus-visible:ring-ring">
                  <Check size={13} strokeWidth={2.5} aria-hidden />
                </span>
                Text me when the plumber is on the way
              </label>
              <Switch label="Annual maintenance plan" defaultOn />
            </div>
          </div>
        </Block>

        <Block title="Badges" note="Short, factual, quiet. Status colors appear only on status badges.">
          <div className="flex flex-wrap gap-3 text-[0.8rem] font-medium">
            <span className="inline-flex h-7 items-center rounded-sm border border-line px-3">Licensed &amp; insured</span>
            <span className="inline-flex h-7 items-center rounded-sm border border-line px-3">Est. 2009</span>
            <span className="inline-flex h-7 items-center rounded-sm border border-accent px-3 text-accent">Master plumber</span>
            <span className="inline-flex h-7 items-center gap-2 rounded-sm bg-moss/15 px-3 text-moss dark:text-[#9cc5a5]">
              <i className="size-1.5 rounded-full bg-current" /> Confirmed
            </span>
            <span className="inline-flex h-7 items-center gap-2 rounded-sm bg-amber/15 px-3 text-amber dark:text-[#e0b46a]">
              <i className="size-1.5 rounded-full bg-current" /> Awaiting parts
            </span>
            <span className="inline-flex h-7 items-center gap-2 rounded-sm bg-signal/12 px-3 text-signal dark:text-[#e98a6e]">
              <i className="size-1.5 rounded-full bg-current" /> Emergency
            </span>
          </div>
        </Block>

        <Block title="Cards" note="Hairline borders over heavy shadows. Numbers in serif, prices in mono.">
          <div className="grid gap-4 lg:grid-cols-3">
            <article className={`${CARD} group hover:-translate-y-1 hover:border-fg-muted hover:shadow-raised`}>
              <span className="font-display text-lg text-accent italic">01</span>
              <h4 className="mt-5 font-display text-[1.65rem] leading-tight tracking-[-0.02em]">Leak detection</h4>
              <p className="mt-3 text-[0.9rem] text-fg-muted">Acoustic and thermal tracing finds hidden leaks without opening walls on a guess.</p>
              <div className="mt-6 flex items-center justify-between border-t border-line pt-5">
                <span className="font-mono text-[0.8125rem]">From $240</span>
                <ArrowUpRight size={18} className="transition duration-300 ease-enter group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
              </div>
            </article>

            <figure className={CARD}>
              <div className="flex gap-0.5 text-accent" aria-label="5 stars">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} size={14} fill="currentColor" strokeWidth={0} aria-hidden />
                ))}
              </div>
              <blockquote className="mt-4 font-display text-[1.3rem] leading-snug font-light tracking-[-0.01em]">
                “They arrived when they said, explained everything, and left the place cleaner than before.”
              </blockquote>
              <figcaption className="mt-auto pt-5 text-[0.82rem] text-fg-muted">
                <strong className="font-semibold text-fg">Sample customer</strong> · Placeholder review
              </figcaption>
            </figure>

            <article className={CARD}>
              <div>
                <span className="font-display text-[5.5rem] leading-[0.9] font-light tracking-[-0.05em]">45</span>
                <span className="ml-2 font-mono text-sm text-accent">min</span>
              </div>
              <p className="mt-5 text-[0.9rem] text-fg-muted">Average emergency arrival across the service area.</p>
            </article>
          </div>
        </Block>

        <Block title="Spec sheet" note="How we present a service: like a fixture specification. Facts in a hairline table, figures in mono.">
          <div className="overflow-hidden rounded-md border border-line bg-surface">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line px-6 py-5">
              <h4 className="font-display text-2xl tracking-[-0.015em]">Tankless water heater, installed</h4>
              <span className="font-mono text-xs text-accent">SVC-WH-T199</span>
            </div>
            <dl className="divide-y divide-line text-[0.9rem]">
              {[
                ['Output', '199,000 BTU · 11 gal/min'],
                ['Install time', '3–4 hrs, same day'],
                ['Includes', 'Haul-away, venting, pressure test to 80 psi'],
                ['Warranty', '12 yrs heat exchanger · 2 yrs labor'],
                ['Price', '$3,620.00 fixed, in writing'],
              ].map(([k, v]) => (
                <div key={k} className="grid gap-1 px-6 py-3.5 sm:grid-cols-[10rem_1fr]">
                  <dt className="text-fg-muted">{k}</dt>
                  <dd className={k === 'Price' ? 'font-mono' : ''}>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Block>

        <Block title="Notices" note="Signal is reserved for genuine emergencies. Everything else stays calm.">
          <div className="grid gap-3">
            <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-md border border-signal/45 bg-signal/6 px-5 py-4 sm:grid-cols-[auto_minmax(0,1fr)_auto]">
              <span className="size-2.5 animate-pulse-signal rounded-full bg-signal" aria-hidden />
              <div>
                <strong className="block text-[0.95rem] font-semibold">Burst pipe or flooding?</strong>
                <span className="text-sm text-fg-muted">Close your main valve, then call. A plumber is dispatched at once.</span>
              </div>
              <button type="button" className={btn('signal', `${BUTTON.sm} col-start-2 justify-self-start sm:col-start-auto`)}>
                Call now
              </button>
            </div>
            <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-md border border-line bg-surface px-5 py-4">
              <span className="size-2.5 rounded-full bg-moss" aria-hidden />
              <div>
                <strong className="block text-[0.95rem] font-semibold">Visit confirmed for Thursday, 9:00–11:00</strong>
                <span className="text-sm text-fg-muted">We’ll text you 30 minutes before your plumber arrives.</span>
              </div>
            </div>
          </div>
        </Block>

        <Block title="Navigation" note="Minimal and fixed. The phone number is always one tap away.">
          <div className="flex items-center justify-between gap-5 rounded-md border border-line bg-surface px-5 py-4">
            <Lockup scale={0.72} descriptor={false} markClass="text-accent" />
            <div className="hidden gap-7 text-[0.9rem] text-fg-muted md:flex">
              {['Services', 'Pricing', 'About'].map((l) => (
                <a key={l} href="#components" className="no-underline transition hover:text-fg">
                  {l}
                </a>
              ))}
            </div>
            <div className="flex items-center gap-4">
              <span className="hidden font-mono text-[0.8125rem] sm:inline">(800) 555-0142</span>
              <button type="button" className={btn('primary', BUTTON.sm)}>Book a visit</button>
            </div>
          </div>
        </Block>
      </div>
    </Section>
  )
}
