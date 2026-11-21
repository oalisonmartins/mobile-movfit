import type { IconName } from "@/components/common/Icon"

export type PlanFolderSize = "lg" | "sm"
export type PlanFolderArea = "workout" | "diet"

export type PlanFolderSheet =
  | { id: string; kind: "letter"; value: string }
  | { id: string; kind: "icon"; name: IconName }

export interface PlanFolderPalette {
  back: string
  sheet: string
  sheetText: string
  front: string
  frontLine: string
  meta: string
  accent: string
}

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
