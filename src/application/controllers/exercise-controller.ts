import {
  type GetExerciseProgressionInput,
  GetExerciseProgressionUseCase,
} from "@/application/usecases/exercise/get-exercise-progression-use-case"
import {
  type SearchExercisesInput,
  SearchExercisesUseCase,
} from "@/application/usecases/exercise/search-exercises-use-case"

export class ExerciseController {
  constructor(
    private readonly search: Pick<SearchExercisesUseCase, "execute">,
    private readonly progression: Pick<
      GetExerciseProgressionUseCase,
      "execute"
    >,
  ) {}
  searchExercises(input: SearchExercisesInput) {
    return this.search.execute(input)
  }
  getProgression(input: GetExerciseProgressionInput) {
    return this.progression.execute(input)
  }
}

export const exerciseController = new ExerciseController(
  new SearchExercisesUseCase(),
  new GetExerciseProgressionUseCase(),
)
