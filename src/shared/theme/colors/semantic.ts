import type { Palette } from "@/shared/theme/palette"

type Tone = { dot: string; ink: string; soft: string }

export function tones(p: Palette) {
  return {
    brand: { dot: p.brand, ink: p.brandInk, soft: p.brandSoft },
    neutral: { dot: p.muted2, ink: p.ink2, soft: p.track },
    success: { dot: p.success, ink: p.successInk, soft: p.successSoft },
    warning: { dot: p.warning, ink: p.warningInk, soft: p.warningSoft },
    info: { dot: p.info, ink: p.infoInk, soft: p.infoSoft },
    pink: { dot: p.pink, ink: p.pinkInk, soft: p.pinkSoft },
    danger: { dot: p.danger, ink: p.dangerInk, soft: p.dangerSoft },
  } satisfies Record<string, Tone>
}

export type ToneName = keyof ReturnType<typeof tones>

export function text(p: Palette) {
  return {
    primary: p.ink,
    secondary: p.ink2,
    muted: p.muted2,
    placeholder: p.placeholder,
    brand: p.brandText,
    onBrand: p.onBrand,
    link: p.brandText,
    linkPressed: p.brandHover,
    danger: p.danger,
  }
}

export function surface(p: Palette) {
  return {
    background: p.background,
    card: p.card,
    subtle: p.background,
    glass: p.glass,
    scrim: p.scrim,
    border: p.line,
    borderStrong: p.line2,
    divider: p.line,
  }
}

export function status(p: Palette) {
  return {
    error: { iconBackground: p.dangerSoft, icon: p.danger },
    notFound: { brand: p.line2, halo: p.card, icon: p.muted2 },
    activityIndicator: p.brandBar,
  }
}
