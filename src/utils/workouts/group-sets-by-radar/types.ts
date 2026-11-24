import { EmphasizedMuscle } from "@/enums/workout"
import { RadarAxisExercise } from "@/types/workout-volume"

export type RadarExerciseInput = RadarAxisExercise & {
  muscle: EmphasizedMuscle | null
}
