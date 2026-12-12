import { EmphasizedMuscle } from "@/domain/enums/workout"
import { RadarAxisExercise } from "@/domain/types/workout-volume"

export type RadarExerciseInput = RadarAxisExercise & {
  muscle: EmphasizedMuscle | null
}
