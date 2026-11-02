import type { ToneName } from "@/constants/theme"
import type { EmphasizedMuscle } from "@/enums/workout"

export const MUSCLE_TONES: Record<EmphasizedMuscle, ToneName> = {
  CHEST: "brand",
  SHOULDERS: "brand",
  TRICEPS: "brand",
  BACK: "info",
  BICEPS: "info",
  FOREARMS: "info",
  QUADRICEPS: "success",
  HAMSTRINGS: "success",
  GLUTES: "success",
  CALVES: "success",
  CORE: "warning",
  LOWER_BACK: "warning",
}
