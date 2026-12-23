import { darkPalette, type Palette } from "@/shared/theme/palette"

export function auth(p: Palette) {
  return {
    panel: { background: p.card, border: p.line },
    social: {
      apple: {
        background: p === darkPalette ? "#ffffff" : "#000000",
        text: p === darkPalette ? "#000000" : "#ffffff",
      },
      google: { background: p.card, border: p.line2, text: p.ink },
    },
    passwordRule: {
      ok: p.successInk,
      okIcon: p.success,
      pending: p.muted2,
      pendingIcon: p.placeholder,
    },
    headerIcon: { background: p.brandSoft, icon: p.brandText },
    result: {
      brand: { background: p.brandSoft, icon: p.brandInk },
      warning: { background: p.warningSoft, icon: p.warning },
    },
    sentEmail: { background: p.card, icon: p.muted2 },
    divider: { line: p.track, text: p.muted2 },
  }
}

export function onboarding(p: Palette) {
  return {
    stepDone: p.brand,
    stepPending: p.track,
    activityMeter: {
      filled: p.ink2,
      selectedFilled: p.brandText,
      empty: p.line,
    },
    region: { background: p.card, icon: p.muted2 },
    creating: {
      ringTrack: p.track,
      ringArc: p.brandBar,
      halo: p.brandGlow,
      doneBackground: p.brand,
      doneIcon: "#ffffff",
      spinnerTrack: p.brandSoft,
      spinnerArc: p.brandText,
    },
    summary: { halo: p.brandGlow, divider: p.track },
  }
}
