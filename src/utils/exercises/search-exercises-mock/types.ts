import { EmphasizedMuscle } from "@/domain/enums/workout"

export type SearchExercisesMockInput = {
  term: string
  muscle?: EmphasizedMuscle
  limit: number
}
