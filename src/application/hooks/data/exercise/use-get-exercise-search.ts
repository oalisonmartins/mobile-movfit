import { useQuery } from "@tanstack/react-query"
import { minutesToMilliseconds } from "date-fns"
import type { EmphasizedMuscle } from "@/application/adapters/workout"
import { exerciseController } from "@/application/controllers/exercise-controller"
import { keys } from "@/application/lib/query/keys"

interface ExerciseSearchInput {
  term: string
  muscle?: EmphasizedMuscle
}

export function useGetExerciseSearch({ term, muscle }: ExerciseSearchInput) {
  return useQuery({
    queryKey: keys.exercises.search(term, muscle),
    queryFn: () => {
      return exerciseController.searchExercises({ term, muscle })
    },
    placeholderData: previous => {
      return previous
    },
    staleTime: minutesToMilliseconds(5),
  })
}
