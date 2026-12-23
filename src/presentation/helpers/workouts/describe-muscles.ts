import type { EmphasizedMuscle } from "@/application/adapters/workout"
import { MUSCLE_LABELS } from "@/presentation/constants/labels"
import { joinWithAnd } from "@/shared/helpers/join-with-and"

export function describeMuscles(muscles: EmphasizedMuscle[]) {
  return joinWithAnd(
    muscles.map(muscle => {
      return MUSCLE_LABELS[muscle].toLowerCase()
    }),
  )
}
