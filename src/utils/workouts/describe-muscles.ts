import { MUSCLE_LABELS } from "@/constants/labels"
import type { EmphasizedMuscle } from "@/enums/workout"
import { joinWithAnd } from "../join-with-and"

export const describeMuscles = (muscles: EmphasizedMuscle[]) => {
  return joinWithAnd(muscles.map(muscle => MUSCLE_LABELS[muscle].toLowerCase()))
}
