import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import { useReveal } from '@/shared/lib/useReveal'
import { useTitle } from '@/shared/lib/useTitle'
import { Lockup } from '@/shared/ui/Lockup'
import { SECTIONS } from '../data/sections'
import { useActiveSection } from '../lib/useActiveSection'
import { Toast } from './Toast'
import { Applications } from './sections/Applications'
import { Components } from './sections/Components'
import { Color } from './sections/Color'
import { Cover } from './sections/Cover'
import { Essence } from './sections/Essence'
import { Finishes } from './sections/Finishes'
import { Logo } from './sections/Logo'
import { Typography } from './sections/Typography'
import { Drawing } from './sections/Drawing'
import { Layout } from './sections/Layout'
import { Voice } from './sections/Voice'

export default function StyleGuidePage() {
  useTitle('Brand Standards · Tidewell')
  useReveal()
  const active = useActiveSection()

  return (
    <div className="grid min-[1100px]:grid-cols-[15.5rem_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-screen flex-col gap-14 border-r border-stone px-6 py-8 min-[1100px]:flex">
        <a href="#cover" aria-label="Back to top" className="text-deep-tide">
          <Lockup scale={0.62} descriptor={false} />
        </a>
        <nav aria-label="Sections" className="grid gap-0.5">
          {SECTIONS.map((item) => {
            const on = active === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={on ? 'true' : undefined}
                className={`flex items-baseline gap-3 rounded-sm px-3 py-1.5 text-[0.9rem] no-underline transition duration-200 ease-standard ${
                  on ? 'bg-linen text-ink' : 'text-slate hover:text-ink'
                }`}
              >
                <span className={`font-mono text-[0.7rem] ${on ? 'text-brass' : 'text-fog'}`}>{item.num}</span>
                {item.label}
              </a>
            )
          })}
        </nav>
        <div className="mt-auto grid gap-5">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[0.85rem] font-medium text-deep-tide no-underline transition duration-200 ease-standard hover:text-brass"
          >
            <ArrowLeft size={15} strokeWidth={1.5} /> Back to site
          </Link>
          <div className="grid gap-0.5 text-[0.8rem] text-slate">
            <span>Brand Standards</span>
            <span className="font-mono text-[0.7rem] text-fog">Rev 1.0 · Dec 2026</span>
          </div>
        </div>
      </aside>

      <main className="min-w-0">
        <Cover />
        <Essence />
        <Logo />
        <Color />
        <Finishes />
        <Typography />
        <Drawing />
        <Layout />
        <Components />
        <Voice />
        <Applications />

        <footer className="mx-auto mt-32 max-w-6xl px-6 pb-24 sm:px-10 lg:px-20">
          <div className="grid justify-items-start gap-5 border-t border-stone pt-16 text-deep-tide">
            <Lockup scale={0.8} />
            <p className="mt-2 font-display text-2xl font-light text-brass italic">Water, well kept.</p>
            <p className="text-slate">
              Questions about the brand? Write to{' '}
              <a href="mailto:brand@tidewell.example" className="text-ink underline decoration-brass underline-offset-4">
                brand@tidewell.example
              </a>
              .
            </p>
            <span className="font-mono text-xs text-fog">Tidewell Brand Standards · Rev 1.0 · © 2026</span>
          </div>
        </footer>
      </main>

      <Toast />
    </div>
  )
}
