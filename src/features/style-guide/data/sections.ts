/** Sections of the guide, in order. Drives the sidebar, cover index and sheet numbers. */
export const SECTIONS = [
  { id: 'essence', label: 'Brand essence' },
  { id: 'logo', label: 'Logo' },
  { id: 'color', label: 'Color' },
  { id: 'finishes', label: 'Finishes' },
  { id: 'type', label: 'Typography' },
  { id: 'drawing', label: 'Drawing & icons' },
  { id: 'layout', label: 'Layout & motion' },
  { id: 'components', label: 'Components' },
  { id: 'voice', label: 'Voice & tone' },
  { id: 'applications', label: 'Applications' },
].map((item, i) => ({ ...item, num: String(i + 1).padStart(2, '0') }))

export const sheetOf = (id: string) => SECTIONS.find((n) => n.id === id)!
