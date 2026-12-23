import { EmphasizedMuscle } from "@/shared/enums/workout"
import { RadarAxisExercise } from "@/shared/types/workout-volume"

export type RadarExerciseInput = RadarAxisExercise & {
  muscle: EmphasizedMuscle | null
}
