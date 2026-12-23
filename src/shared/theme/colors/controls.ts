import type { Palette } from "@/shared/theme/palette"
import { tones } from "./semantic"

export function button(p: Palette) {
  return {
    primary: {
      background: p.brand,
      backgroundPressed: p.brandHover,
      text: "#ffffff",
      border: "transparent",
    },
    outline: {
      background: p.card,
      backgroundPressed: p.track,
      text: p.ink,
      border: p.line2,
    },
    ghost: {
      background: "transparent",
      backgroundPressed: p.brandTint,
      text: p.brandText,
      border: "transparent",
    },
    destructive: {
      background: p.dangerStrong,
      backgroundPressed: p.dangerHover,
      text: "#ffffff",
      border: "transparent",
    },
    quiet: {
      background: "transparent",
      backgroundPressed: p.track,
      text: p.ink,
      border: "transparent",
    },
    destructiveQuiet: {
      background: "transparent",
      backgroundPressed: p.dangerSoft,
      text: p.danger,
      border: "transparent",
    },
    featured: {
      background: p.featuredGhost,
      backgroundPressed: p.featuredTrack,
      text: p.featuredTitle,
      border: "transparent",
    },
  }
}

export function input(p: Palette) {
  return {
    background: p.card,
    backgroundSubtle: p.background,
    border: p.line2,
    borderFocus: p.brand,
    borderError: p.danger,
    text: p.ink,
    label: p.ink2,
    placeholder: p.placeholder,
    icon: p.muted2,
    unit: p.muted2,
    hint: p.muted2,
    error: p.dangerInk,
    errorIcon: p.danger,
    selection: p.brand,
  }
}

export function segmented(p: Palette) {
  return {
    background: p.track,
    item: p.muted2,
    activeBackground: p.card,
    activeText: p.ink,
    activeShadow: p.shadow,
  }
}

export function chip(p: Palette) {
  return {
    ...tones(p),
    outline: { background: "transparent", border: p.line2, text: p.ink2 },
    toggle: {
      background: p.card,
      border: p.line2,
      text: p.ink,
      icon: p.ink,
      selectedBackground: p.brandTint,
      selectedBorder: p.brand,
      selectedText: p.brandText,
    },
    choice: {
      border: p.line2,
      text: p.ink2,
      selectedBackground: p.brandTint,
      selectedBorder: p.brand,
      selectedText: p.ink,
      selectedIcon: p.brandText,
      disabledBorder: p.track,
      disabledText: p.line2,
    },
  }
}

export function choice(p: Palette) {
  return {
    background: p.card,
    border: p.line2,
    label: p.ink,
    description: p.muted2,
    selectedBackground: p.brandTint,
    selectedBorder: p.brand,
    selectedLabel: p.brandText,
    radioDot: p.brand,
    checkBackground: p.brand,
    checkIcon: "#ffffff",
    pill: {
      background: p.card,
      text: p.ink2,
      selectedBackground: p.brand,
      selectedText: "#ffffff",
    },
  }
}

export function disabled(p: Palette) {
  return {
    background: p.track,
    text: p.muted2,
    border: p.line,
    icon: p.muted2,
  }
}

export function switchColors(p: Palette) {
  return {
    trackOff: p.line2,
    trackOn: p.brand,
    thumb: "#ffffff",
  }
}
