import { EmphasizedMuscle } from "@/enums/workout"

export type SearchExercisesMockInput = {
  term: string
  muscle?: EmphasizedMuscle
  limit: number
}
