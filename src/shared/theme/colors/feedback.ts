import { withAlpha } from "@/shared/helpers/colors/with-alpha"
import { darkPalette, type Palette } from "@/shared/theme/palette"
import { tones } from "./semantic"

export function progress(p: Palette) {
  return {
    track: p.track,
    fill: p.brandBar,
    macros: {
      calories: p.brandBar,
      protein: p.success,
      carbs: p.info,
      fat: p.warning,
    },
    ring: {
      track: p.track,
      hydration: p.info,
      default: p.brandBar,
      text: p.ink,
      sub: p.muted2,
    },
  }
}

export function emptyState(p: Palette) {
  return {
    background: p.card,
    border: p.line,
    title: p.ink,
    description: p.muted2,
    iconBox: tones(p),
    inline: { border: p.line2, text: p.muted2, icon: p.muted2 },
  }
}

export function offline(p: Palette) {
  return {
    background: p.track,
    icon: p.ink2,
    text: p.ink,
  }
}

export function skeleton(p: Palette) {
  return {
    base: withAlpha(p.track, 0.45),
    highlight: p.track,
  }
}

export function sheet(p: Palette) {
  return {
    background: p.card,
    handle: p.line2,
    scrim: p.scrim,
    title: p.ink,
    description: p.ink2,
    closeButton: { background: p.track, icon: p.ink2 },
  }
}

export function toast(p: Palette) {
  return {
    background: p === darkPalette ? p.track : p.card,
    border: p.line,
    text: p.ink,
    success: { iconBackground: p.brandSoft, icon: p.brandText },
    error: { iconBackground: p.dangerSoft, icon: p.danger },
    info: { iconBackground: p.infoSoft, icon: p.infoInk },
    warning: { iconBackground: p.warningSoft, icon: p.warning },
    removed: { iconBackground: p.line, icon: p.ink2 },
    action: { background: p.brandSoft, text: p.brandText },
  }
}

export function notification(p: Palette) {
  return {
    itemBackground: p.background,
    itemBorder: p.line,
    title: p.ink,
    text: p.muted2,
    time: p.muted2,
    unreadDot: p.brandBar,
    cardBackground: p.card,
    unreadCardBackground: withAlpha(p.brandSoft, 0.45),
    types: {
      weight: { background: p.pinkSoft, icon: p.pink },
      hydration: { background: p.infoSoft, icon: p.info },
      workout: { background: p.brandSoft, icon: p.brandText },
      target: { background: p.successSoft, icon: p.success },
      meal: { background: p.warningSoft, icon: p.warning },
      summary: { background: p.brandTint, icon: p.brandInk },
    },
  }
}
