import type { DayDraft, ExerciseDraft } from "@/types/workout-draft"
import { parseInteger } from "@/utils/numbers/parse-integer"
import { countWorkingSets } from "./count-working-sets"

const MIN_PLAN_NAME_LENGTH = 3
const MIN_EXERCISE_NAME_LENGTH = 2

const getExerciseError = (exercise: ExerciseDraft) => {
  if (
    exercise.name.trim().length < MIN_EXERCISE_NAME_LENGTH ||
    countWorkingSets(exercise.setTypeIds) < 1
  ) {
    return "inclua ao menos 1 série válida"
  }

  if (parseInteger(exercise.minReps) > parseInteger(exercise.maxReps)) {
    return "o mínimo de repetições passa do máximo"
  }

  return undefined
}

interface ValidateWorkoutPlanDraftParams {
  name: string
  days: DayDraft[]
  maxDays: number
  maxMinutes: number
}

export const validateWorkoutPlanDraft = ({
  name,
  days,
  maxDays,
  maxMinutes,
}: ValidateWorkoutPlanDraftParams) => {
  const errors: Record<string, string> = {}
  const trainingDays = days.filter(day => !day.isRest)

  if (name.trim().length < MIN_PLAN_NAME_LENGTH)
    errors.name = "Dê um nome ao plano"
  if (!trainingDays.length) errors.days = "Marque ao menos um dia de treino"
  if (trainingDays.length > maxDays) {
    errors.days = `Sua preferência permite até ${maxDays} dias de treino por semana (${trainingDays.length} marcados)`
  }

  days.forEach((day, dayIndex) => {
    if (day.isRest) return

    const minutes = parseInteger(day.minutes)

    if (!day.name.trim()) errors[`${dayIndex}.name`] = "Dê um nome ao treino"
    if (minutes <= 0) errors[`${dayIndex}.minutes`] = "Informe a duração"
    else if (maxMinutes && minutes > maxMinutes)
      errors[`${dayIndex}.minutes`] = `Máximo de ${maxMinutes} min por sessão`
    if (!day.exercises.length) {
      errors[`${dayIndex}.exercises`] =
        "Adicione ao menos um exercício ou marque como descanso"
    }

    day.exercises.forEach((exercise, exerciseIndex) => {
      const exerciseError = getExerciseError(exercise)

      if (exerciseError) {
        errors[`${dayIndex}.exercises`] =
          `${exercise.name || `Exercício ${exerciseIndex + 1}`}: ${exerciseError}`
        errors[`${dayIndex}.${exercise.key}`] =
          `${exerciseError.charAt(0).toUpperCase()}${exerciseError.slice(1)}`
      }
    })
  })

  return errors
}
