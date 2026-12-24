/** Links in the site header. `hash` targets a section on the home page. */
export const HEADER_LINKS = [
  { label: 'Services', hash: 'services' },
  { label: 'Finishes', hash: 'fixtures' },
  { label: 'How we work', hash: 'process' },
  { label: 'Pricing', hash: 'pricing' },
  { label: 'Questions', hash: 'faq' },
]

export type FooterLink = { label: string; to?: string; hash?: string; search?: string }

const askAbout = (service: string): FooterLink => ({ label: service, hash: 'book', search: `?service=${encodeURIComponent(service)}` })

/**
 * Footer link columns. A `to` is a route; a `hash` is a section on the home page.
 * Services open the contact section with that service named.
 */
export const FOOTER_COLUMNS: { title: string; links: FooterLink[] }[] = [
  {
    title: 'Services',
    links: [askAbout('Leaks & repairs'), askAbout('Re-piping'), askAbout('Water heaters'), askAbout('Fixtures'), askAbout('Drains')],
  },
  {
    title: 'Explore',
    links: [
      { label: 'How we work', hash: 'process' },
      { label: 'Finishes', hash: 'fixtures' },
      { label: 'Pricing', hash: 'pricing' },
      { label: 'Questions', hash: 'faq' },
      { label: 'Brand standards', to: '/style-guide' },
    ],
  },
]
