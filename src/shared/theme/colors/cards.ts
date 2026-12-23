import { mixColors } from "@/shared/helpers/colors/mix-colors"
import { withAlpha } from "@/shared/helpers/colors/with-alpha"
import type { Palette } from "@/shared/theme/palette"

export function panel(p: Palette) {
  return {
    background: p.card,
    border: p.line,
    title: p.ink,
    description: p.muted2,
    shadow: p.shadow,
    link: { icon: p.muted2, pressed: p.track },
    featured: {
      background: p.featured,
      title: p.featuredTitle,
      text: p.featuredText,
      accent: p.featuredAccent,
      border: p.featuredLine,
    },
  }
}

export function shareCard(p: Palette) {
  return {
    background: p.background,
    surface: p.card,
    border: p.line,
    title: p.ink,
    text: p.ink,
    muted: p.muted2,
    accent: p.brandText,
    divider: p.track,
    stage: {
      solid: p.card,
      border: p.line,
      tinted: p.track,
      stripeA: p.track,
      stripeB: p.card,
      hint: withAlpha(p.onBrand, 0.7),
    },
    dots: { active: p.brandBar, inactive: p.line },
    destination: { background: p.card, border: p.line, icon: p.ink },
    sticker: {
      title: p.onBrand,
      text: p.onBrand,
      muted: withAlpha(p.onBrand, 0.75),
      accent: p.brandText,
      divider: withAlpha(p.onBrand, 0.3),
      textShadow: withAlpha(p.shadow, 0.45),
    },
  }
}

export function folder(p: Palette) {
  const idle = {
    back: mixColors(p.background, p.track, 0.5),
    sheet: p.track,
    sheetText: p.ink2,
    front: p.card,
    frontLine: p.line,
    meta: p.muted2,
  }

  return {
    newCell: {
      border: p.line,
      workout: { iconBackground: p.brandTint, accent: p.brandText },
      diet: { iconBackground: p.successSoft, accent: p.success },
    },
    workout: {
      idle: { ...idle, accent: p.brandText },
      active: {
        back: p.brandTint,
        sheet: p.brandSoft,
        sheetText: p.brandText,
        front: p.featured,
        frontLine: p.featuredLine,
        meta: p.ink2,
        accent: p.brandInk,
      },
    },
    diet: {
      idle: { ...idle, accent: p.successInk },
      active: {
        back: p.successSoft,
        sheet: mixColors(p.successSoft, p.success, 0.18),
        sheetText: p.successInk,
        front: mixColors(p.successSoft, p.success, 0.08),
        frontLine: p.success,
        meta: p.ink2,
        accent: p.successInk,
      },
    },
  }
}

export function plan(p: Palette) {
  return {
    default: {
      background: p.card,
      title: p.ink,
      text: p.muted2,
      eyebrow: p.brandText,
      check: p.success,
    },
    recommended: {
      background: p.featured,
      title: p.featuredTitle,
      text: p.featuredText,
      eyebrow: p.featuredAccent,
    },
  }
}
