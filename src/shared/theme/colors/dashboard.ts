import { withAlpha } from "@/shared/helpers/colors/with-alpha"
import type { Palette } from "@/shared/theme/palette"

export function today(palette: Palette) {
  return {
    bellDot: palette.danger,
    bellDotRing: palette.background,
    goalTrack: palette.track,
    agendaDivider: palette.track,
    doneBackground: palette.successStrong,
    doneIcon: "#ffffff",
  }
}

export function hydration(palette: Palette) {
  return {
    ring: palette.info,
    quickButton: {
      background: palette.infoSoft,
      border: `${palette.info}40`,
      text: palette.infoInk,
    },
    bottle: {
      background: palette.card,
      border: palette.track,
      cap: palette.track,
      fill: palette.info,
      goalLine: withAlpha(palette.ink, 0.35),
    },
    quickAmount: {
      background: palette.infoSoft,
      text: palette.infoInk,
      otherBorder: palette.line2,
      otherText: palette.ink,
    },
    status: {
      pending: palette.infoInk,
      done: palette.successInk,
    },
    timeline: {
      background: palette.card,
      divider: palette.track,
      icon: palette.muted2,
    },
  }
}

export function area(palette: Palette) {
  return {
    today: {
      accent: palette.ink,
      soft: palette.track,
      ink: palette.ink,
      glow: {
        color: palette.ink,
        opacity: 0.08,
        centerX: "20%",
        height: 260,
      },
    },
    diet: {
      accent: palette.success,
      soft: palette.successSoft,
      ink: palette.successInk,
      glow: {
        color: palette.success,
        opacity: 0.16,
        centerX: "15%",
        height: 300,
      },
    },
    hydration: {
      accent: palette.info,
      soft: palette.infoSoft,
      ink: palette.infoInk,
      glow: {
        color: palette.info,
        opacity: 0.16,
        centerX: "50%",
        height: 320,
      },
    },
    workout: {
      accent: palette.brandText,
      soft: palette.brandSoft,
      ink: palette.brandText,
      glow: {
        color: palette.brand,
        opacity: 0.22,
        centerX: "15%",
        height: 300,
      },
    },
    progress: {
      accent: palette.pink,
      soft: palette.pinkSoft,
      ink: palette.pinkInk,
      glow: {
        color: palette.pink,
        opacity: 0.15,
        centerX: "15%",
        height: 300,
      },
    },
    profile: {
      accent: palette.ink2,
      soft: palette.track,
      ink: palette.ink,
      glow: {
        color: palette.ink,
        opacity: 0.08,
        centerX: "20%",
        height: 260,
      },
    },
  }
}
