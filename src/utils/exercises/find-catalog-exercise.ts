import { exercisesMock } from "@/infrastructure/http/api/mocks/exercises"
import { normalizeText } from "../normalize-text"

export const findCatalogExercise = (name: string) => {
  const normalizedName = normalizeText(name.trim())

  return exercisesMock.find(
    exercise => normalizeText(exercise.name) === normalizedName,
  )
}
