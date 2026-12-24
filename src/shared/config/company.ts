/*
 * Company details used across the site.
 * PLACEHOLDERS: replace the phone, email, license and service area before launch.
 */
export const COMPANY = {
  name: 'Tidewell',
  descriptor: 'Master Plumbers',
  tagline: 'Water, well kept.',
  founded: 2009,
  phone: '055 052 9015',
  phoneHref: 'tel:+233550529015',
  email: 'hello@tidewell.example',
  license: 'Lic. 0000',
  area: 'the city and the towns within 30 miles',
  hours: [
    { days: 'Monday – Friday', time: '7:00 – 19:00' },
    { days: 'Saturday', time: '8:00 – 16:00' },
    { days: 'Emergencies', time: 'Any hour' },
  ],
} as const
