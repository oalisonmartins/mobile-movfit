import { withAlpha } from "@/shared/helpers/colors/with-alpha"
import { darkPalette, type Palette } from "@/shared/theme/palette"

export function dock(p: Palette) {
  return {
    background: p.dockSurface,
    border: p.track,
    shadow: p.shadow,
    blurTint: p === darkPalette ? "dark" : "light",
    item: {
      icon: p.muted2,
      background: "transparent",
    },
    itemActive: {
      icon: p.brandText,
      background: p.brandTint,
    },
  }
}

export function topbar(p: Palette) {
  return {
    avatarBackground: p.brandSoft,
    avatarText: p.brandText,
    avatarRing: p.background,
    glow: withAlpha(p.headerGlow, p.headerGlowOpacity),
    glowEnd: withAlpha(p.headerGlow, 0),
    fade: { start: p.headerFadeStart, middle: p.headerFadeMiddle },
    summary: p.brandText,
    date: p.muted2,
    greeting: p.ink,
    actions: { background: p.card, border: p.line },
    iconButton: { background: p.card, border: p.line, icon: p.ink2 },
    badge: { background: p.dangerStrong, text: "#ffffff", border: p.card },
  }
}

export function header(p: Palette) {
  return {
    eyebrow: p.brandText,
    title: p.ink,
    subtitle: p.muted2,
    backButton: { background: p.card, border: p.line, icon: p.ink },
  }
}
