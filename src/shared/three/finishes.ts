/** Physical material settings for each brand finish (see the style guide's Finishes sheet). */
export const METALS = {
  brass: { color: '#c9a35e', metalness: 1, roughness: 0.28 },
  nickel: { color: '#d8d6cf', metalness: 1, roughness: 0.2 },
  chrome: { color: '#f3f5f6', metalness: 1, roughness: 0.06 },
  black: { color: '#2a2d2f', metalness: 0.6, roughness: 0.48 },
  copper: { color: '#c47c52', metalness: 1, roughness: 0.3 },
  bronze: { color: '#6f5039', metalness: 0.9, roughness: 0.4 },
} as const

export type Metal = keyof typeof METALS
