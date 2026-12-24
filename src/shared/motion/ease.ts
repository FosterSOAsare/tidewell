/** The brand's motion curves (see --ease-enter / --ease-standard in the theme). */
export const EASE_ENTER = [0.05, 0.7, 0.1, 1] as const
export const EASE_STANDARD = [0.2, 0, 0, 1] as const

/** Shared in-view trigger: once, when a little of the element is on screen. */
export const VIEWPORT = { once: true, margin: '0px 0px -12% 0px' } as const
