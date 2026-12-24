import { lazy, useState } from 'react'
import { COMPANY } from '@/shared/config/company'
import { FadeUp } from '@/shared/motion/FadeUp'
import { WordsReveal } from '@/shared/motion/WordsReveal'
import { SceneSlot } from '@/shared/three/SceneSlot'
import { ContactDetail } from './ContactDetail'
import { OpenStatus } from './OpenStatus'
import { ServiceNote } from './ServiceNote'

const Stage = lazy(() => import('@/shared/three/Stage'))
const BrassDrop = lazy(() => import('@/shared/three/models/BrassDrop'))

/**
 * How to reach us, and nothing to fill in: the phone number set large beside a brass drop
 * (which turns when you reach for the number), then email, hours, area and licence.
 * Keeps the #book anchor that the header and services link to.
 */
export function ContactSection() {
  const [spins, setSpins] = useState(0)
  const spin = () => setSpins((n) => n + 1)

  return (
    <section id="book" aria-labelledby="contact-title" className="relative isolate overflow-hidden bg-linen">
      <div className="mx-auto max-w-7xl px-4 py-28 sm:px-10 lg:py-36">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-8">
            <FadeUp as="p" distance={10} className="flex items-baseline gap-3 eyebrow text-slate">
              <span className="font-mono font-normal text-brass">10</span>
              Contact
            </FadeUp>
            <h2
              id="contact-title"
              className="mt-6 font-display text-[clamp(2.6rem,5.2vw,4.6rem)] leading-[0.98] font-light tracking-[-0.035em] text-deep-tide"
            >
              <WordsReveal text="Tell us what’s happening" emphasis={['happening']} delay={0.1} />
            </h2>
            <FadeUp as="p" delay={0.3} className="mt-7 max-w-lg text-lg leading-relaxed text-slate">
              A plumber, not a dispatcher, answers the phone. Describe the problem, agree a window, and we’ll arrive with the
              right parts.
            </FadeUp>
            <ServiceNote />

            <FadeUp delay={0.4} distance={30} className="mt-14">
              <p className="font-mono text-[0.68rem] tracking-[0.14em] text-slate uppercase">Call a plumber</p>
              <a
                href={COMPANY.phoneHref}
                onMouseEnter={spin}
                onFocus={spin}
                className="group relative mt-3 inline-block font-display text-[clamp(2.3rem,7.4vw,6.75rem)] leading-none font-light tracking-[-0.04em] whitespace-nowrap text-deep-tide no-underline tabular-nums"
              >
                {COMPANY.phone}
                <span
                  aria-hidden
                  className="absolute inset-x-0 -bottom-2 h-px origin-left scale-x-[0.18] bg-brass transition-transform duration-700 ease-enter group-hover:scale-x-100 group-focus-visible:scale-x-100"
                />
              </a>
              <div className="mt-7">
                <OpenStatus />
              </div>
            </FadeUp>
          </div>

          <SceneSlot className="hidden h-[26rem] w-full lg:col-span-4 lg:block">
            {(frames) => (
              <Stage frames={frames} distance={5.5}>
                <BrassDrop spins={spins} />
              </Stage>
            )}
          </SceneSlot>
        </div>

        <dl className="mt-24 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          <ContactDetail index={0} num="01" label="Email" note="Photos of the problem are welcome. We reply the same working day.">
            <a href={`mailto:${COMPANY.email}`} className="font-display text-xl text-ink underline decoration-brass/40 underline-offset-[6px] hover:decoration-brass">
              {COMPANY.email}
            </a>
          </ContactDetail>

          <ContactDetail index={1} num="02" label="Hours">
            <ul className="grid gap-2 text-[0.92rem]">
              {COMPANY.hours.map((h) => (
                <li key={h.days} className="flex justify-between gap-6 border-b border-ink/10 pb-2">
                  <span className="text-slate">{h.days}</span>
                  <span className="font-mono text-[0.82rem]">{h.time}</span>
                </li>
              ))}
            </ul>
          </ContactDetail>

          <ContactDetail index={2} num="03" label="Where we work" note="Further out? Ask anyway; we often can.">
            <span className="font-display text-xl leading-snug first-letter:uppercase">{COMPANY.area}</span>
          </ContactDetail>

          <ContactDetail index={3} num="04" label="Credentials" note={`Licensed master plumbers since ${COMPANY.founded}.`}>
            <span className="font-mono text-[0.95rem]">{COMPANY.license}</span>
          </ContactDetail>
        </dl>
      </div>
    </section>
  )
}
