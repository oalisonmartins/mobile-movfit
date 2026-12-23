import { withAlpha } from "@/shared/helpers/colors/with-alpha"
import { darkPalette, type Palette } from "@/shared/theme/palette"

export function meal(p: Palette) {
  return {
    iconBackground: p.brandSoft,
    icon: p.brandText,
    kcalText: p.brandText,
    item: p.ink,
    itemMeta: p.muted2,
    divider: p.line,
    emptyBorder: p.line2,
    addText: p.brandText,
  }
}

export function diet(p: Palette) {
  return {
    day: {
      text: p.ink2,
      selectedBackground: p.successSoft,
      selectedText: p.successInk,
      selectedBorder: p.success,
      loggedDot: p.success,
    },
    tabs: {
      background: p.card,
      selectedBackground: p.successSoft,
      selectedText: p.successInk,
      text: p.muted2,
    },
    remainingBar: { fill: p.success, over: p.warning, track: p.track },
    macroTrack: p.track,
    scanBorder: p.line2,
    scanIcon: p.ink,
    timeline: {
      line: p.track,
      nodeRing: p.background,
      card: p.card,
      logged: {
        background: p.successStrong,
        icon: "#ffffff",
        kcal: p.successInk,
      },
      next: {
        background: p.successSoft,
        border: p.success,
        icon: p.success,
        status: p.successInk,
      },
      missed: {
        background: p.warningSoft,
        icon: p.warning,
        status: p.warningInk,
      },
      upcoming: { background: p.track, icon: p.muted2, status: p.muted2 },
      kcal: p.muted2,
    },
    placeholder: { border: p.track, text: p.line2 },
    mealChip: { background: p.card, border: p.line2, text: p.ink2 },
    mealChipActive: {
      background: p.brandTint,
      border: p.brand,
      text: p.brandText,
    },
  }
}

export function addFood(p: Palette) {
  return {
    mealSelector: {
      background: p.card,
      selectedBackground: p.track,
      selectedText: p.ink,
      text: p.muted2,
    },
    scan: { background: p.successSoft, icon: p.success },
    card: p.card,
    divider: p.track,
    sectionAction: p.brandText,
    outlineAction: { border: p.line2, icon: p.ink },
    brandAction: { background: p.brand, icon: "#ffffff" },
  }
}

export function scanner() {
  return {
    background: darkPalette.background,
    overlay: darkPalette.scrim,
    frame: darkPalette.success,
    text: "#ffffff",
    mutedText: "rgba(255,255,255,0.75)",
    button: darkPalette.scrim,
    buttonBorder: "rgba(255,255,255,0.4)",
  }
}

export function dietDetail(p: Palette) {
  return {
    card: p.card,
    divider: p.track,
    macroLabel: p.ink2,
    macroValue: p.ink,
    mealIcon: { background: p.track, icon: p.ink2 },
    chevron: p.line2,
    gap: {
      warning: { text: p.warningInk, icon: p.warning },
      within: { text: p.successInk, icon: p.success },
    },
    confirmTile: { background: p.warningSoft, icon: p.warning },
    statBackground: p.background,
  }
}

export function dietEditor(p: Palette) {
  return {
    card: p.card,
    divider: p.track,
    progressTrack: p.track,
    progressFill: p.success,
    progressOver: p.warning,
    onTarget: p.successInk,
    over: p.warningInk,
    mealIcon: p.ink2,
    chevron: p.line2,
    removeIcon: p.muted2,
    dashedBorder: p.line,
    dashedText: p.successInk,
    dashedIcon: p.success,
    addMeal: p.brandText,
  }
}

export function recipes(p: Palette) {
  return {
    card: p.card,
    divider: p.track,
    badgeBackground: withAlpha(p.background, 0.82),
    badgeIcon: p.success,
    badgeText: p.successInk,
    coverButton: withAlpha(p.background, 0.7),
    coverButtonIcon: p.ink,
    portionSelectedBackground: p.successSoft,
    portionSelectedBorder: p.success,
    portionSelectedText: p.successInk,
    portionBorder: p.line,
    portionText: p.ink2,
    coverPickerBorder: p.line2,
    coverPickerBackground: p.card,
    coverPickerText: p.ink2,
    amountBackground: p.background,
    amountBorder: p.line,
    removeIcon: p.muted2,
    summaryBorder: p.track,
  }
}

export function productSheet(p: Palette) {
  return {
    tile: { background: p.successSoft, icon: p.success },
    portionBackground: p.background,
    stepperBorder: p.line2,
    stepperIcon: p.ink,
  }
}

export function searchResult(p: Palette) {
  return {
    background: p.card,
    border: p.line,
    pressed: p.track,
    value: p.ink,
    unit: p.muted2,
    addBackground: p.brand,
    addIcon: "#ffffff",
  }
}
