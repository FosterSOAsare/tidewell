/*
 * Component recipes: the exact Tailwind classes for Tidewell components.
 * Shared by the website and the style guide, so the guide always shows what ships.
 * They use semantic colors (bg-surface, text-fg, border-line, bg-primary…) and
 * work unchanged inside [data-theme='dark'].
 */

export const BUTTON = {
  base: 'inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-[0.925rem] font-medium whitespace-nowrap no-underline transition duration-200 ease-standard active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:cursor-not-allowed disabled:opacity-40',
  primary: 'bg-primary text-on-primary hover:bg-primary-hover',
  accent: 'bg-accent text-ink hover:brightness-110',
  secondary: 'text-fg shadow-[inset_0_0_0_1px_var(--color-fg)] hover:bg-raised',
  ghost: 'text-fg hover:bg-raised',
  signal: 'bg-signal text-bone hover:brightness-95',
  sm: 'h-9 px-4 text-[0.85rem]',
  lg: 'h-14 px-7 text-base',
}

export type ButtonVariant = 'primary' | 'accent' | 'secondary' | 'ghost' | 'signal'

/** Full class string for a button: `btn('primary', BUTTON.lg)`. */
export const btn = (variant: ButtonVariant, extra = '') => `${BUTTON.base} ${BUTTON[variant]} ${extra}`

export const FIELD =
  'h-11.5 w-full rounded-sm border border-line bg-surface px-3.5 text-fg placeholder:text-fog transition duration-200 ease-standard hover:border-fg-muted focus:border-primary focus:ring-3 focus:ring-ring focus:outline-none'

export const CARD = 'flex flex-col rounded-md border border-line bg-surface p-7 transition duration-500 ease-enter'
