import { ContactSection } from '@/features/contact/ui/ContactSection'
import { useReveal } from '@/shared/lib/useReveal'
import { useTitle } from '@/shared/lib/useTitle'
import { Anatomy } from './sections/anatomy/Anatomy'
import { BehindTheWall } from './sections/behind/BehindTheWall'
import { Emergency } from './sections/Emergency'
import { Faq } from './sections/faq/Faq'
import { Fixtures } from './sections/fixtures/Fixtures'
import { Hero } from './sections/hero/Hero'
import { Pricing } from './sections/pricing/Pricing'
import { Process } from './sections/process/Process'
import { Reviews } from './sections/Reviews'
import { HeaterSizer } from './sections/sizer/HeaterSizer'
import { Services } from './sections/services/Services'
import { Statement } from './sections/statement/Statement'

export default function HomePage() {
  useTitle('Tidewell · Master Plumbers')
  useReveal()

  return (
    <>
      <Hero />
      <Statement />
      <Services />
      <Fixtures />
      <BehindTheWall />
      <Process />
      <Anatomy />
      <Pricing />
      <HeaterSizer />
      <Reviews />
      <Emergency />
      <Faq />
      <ContactSection />
    </>
  )
}
