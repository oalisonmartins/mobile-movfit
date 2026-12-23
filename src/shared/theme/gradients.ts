import { darkPalette, lightPalette, type Palette } from "./palette"

const brandAngle = {
  start: { x: 0, y: 0 },
  end: { x: 1, y: 1 },
} as const

export function brandGradient(p: Palette) {
  return {
    brand: [p.brandGlow, p.brandGlowEnd] as [string, string],
    brandAngle,
    wordmark: (p === darkPalette
      ? [p.brandInk, p.brandGlow]
      : [p.brandGlow, p.brandDeep]) as [string, string],
  }
}

export const gradients = brandGradient(lightPalette)
