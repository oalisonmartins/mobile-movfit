import type { EmphasizedMuscle } from "@/shared/enums/workout"

export const MUSCLE_RADAR_GROUP_IDS = [
  "CHEST",
  "SHOULDERS",
  "ARMS",
  "LEGS",
  "CORE",
  "BACK",
] as const

export type MuscleRadarGroupId = (typeof MUSCLE_RADAR_GROUP_IDS)[number]

export const MUSCLE_RADAR_GROUPS: Record<
  MuscleRadarGroupId,
  { label: string; muscles: readonly EmphasizedMuscle[] }
> = {
  CHEST: { label: "Peito", muscles: ["CHEST"] },
  SHOULDERS: { label: "Ombros", muscles: ["SHOULDERS"] },
  ARMS: { label: "Braços", muscles: ["BICEPS", "TRICEPS", "FOREARMS"] },
  LEGS: {
    label: "Pernas",
    muscles: ["QUADRICEPS", "HAMSTRINGS", "GLUTES", "CALVES"],
  },
  CORE: { label: "Core", muscles: ["CORE"] },
  BACK: { label: "Costas", muscles: ["BACK", "LOWER_BACK"] },
}
