/**
 * Opening hours as numbers, for the live "open now" line. Keep in step with COMPANY.hours.
 * Index is the day of the week (0 = Sunday); hours are 24-hour clock; null means closed.
 * PLACEHOLDER: checked against the visitor's own clock, so set the real hours (and time zone) before launch.
 */
export const SCHEDULE: ({ opens: number; closes: number } | null)[] = [
  null,
  { opens: 7, closes: 19 },
  { opens: 7, closes: 19 },
  { opens: 7, closes: 19 },
  { opens: 7, closes: 19 },
  { opens: 7, closes: 19 },
  { opens: 8, closes: 16 },
]
