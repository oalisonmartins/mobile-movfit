import { darkPalette, lightPalette, type Palette } from "./palette"

function buildShadows(p: Palette, dark: boolean) {
  return {
    none: {},
    card: {
      shadowColor: p.shadow,
      shadowOffset: { width: 0, height: 8 },
      shadowRadius: 16,
      shadowOpacity: dark ? 0.35 : 0.08,
      elevation: 2,
    },
    cardHover: {
      shadowColor: p.shadow,
      shadowOffset: { width: 0, height: 14 },
      shadowRadius: 24,
      shadowOpacity: dark ? 0.55 : 0.16,
      elevation: 8,
    },
    cta: {
      shadowColor: p.brand,
      shadowOffset: { width: 0, height: 8 },
      shadowRadius: 10,
      shadowOpacity: dark ? 0.35 : 0.25,
      elevation: 6,
    },
    glow: {
      shadowColor: p.brandGlow,
      shadowOffset: { width: 0, height: 10 },
      shadowRadius: 15,
      shadowOpacity: dark ? 0.6 : 0.45,
      elevation: 10,
    },
  }
}

export const shadows = {
  light: buildShadows(lightPalette, false),
  dark: buildShadows(darkPalette, true),
}
