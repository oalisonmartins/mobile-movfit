export const ACTIVE_CHECK_STROKE_WIDTH = 2.6 as const

export const COMPACT_VALUE_LINE_HEIGHT = 20 as const

export const SHEET_STAGGER = 4 as const

export const TAB_HEIGHT = 24 as const

export const BACK_OFFSET = 14 as const

export const FOLDER_DIMENSIONS = {
  lg: {
    height: 216,
    tabWidth: 128,
    radius: 22,
    sheetWidth: 52,
    sheetHeight: 74,
    sheetStep: 40,
    sheetLeft: 18,
    sheetTop: 24,
    sheetRadius: 12,
    sheetTilt: 2.5,
    sheetFontSize: 20,
    frontHeight: 126,
    maxSheets: 7,
    hasSheetShadow: true,
    frontShadow: "cardHover",
  },
  sm: {
    height: 164,
    tabWidth: 64,
    radius: 18,
    sheetWidth: 34,
    sheetHeight: 52,
    sheetStep: 24,
    sheetLeft: 12,
    sheetTop: 22,
    sheetRadius: 9,
    sheetTilt: 3,
    sheetFontSize: 15,
    frontHeight: 96,
    maxSheets: 5,
    hasSheetShadow: false,
    frontShadow: "card",
  },
} as const
