import { MUSCLE_LABELS } from "@/constants/labels"
import type { EmphasizedMuscle } from "@/enums/workout"
import { joinWithAnd } from "../join-with-and"

export const describeMuscles = (muscles: EmphasizedMuscle[]) =>
  joinWithAnd(muscles.map(muscle => MUSCLE_LABELS[muscle].toLowerCase()))
