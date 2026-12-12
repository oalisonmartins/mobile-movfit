import type { IconName } from "@/presentation/components/shared/icon"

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
