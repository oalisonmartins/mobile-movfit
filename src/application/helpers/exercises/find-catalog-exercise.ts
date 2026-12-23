import { exerciseCatalog } from "@/application/constants/exercise-catalog"
import { normalizeText } from "@/shared/helpers/normalize-text"

export function findCatalogExercise(name: string) {
  const normalizedName = normalizeText(name.trim())

  return exerciseCatalog.find(exercise => {
    return normalizeText(exercise.name) === normalizedName
  })
}
