import { MAX_SUGGESTED_EXERCISES } from "@/domain/constants/workout-generator"
import { countWorkingSets } from "@/domain/helpers/workouts/count-working-sets"
import { getWeeklySetsTarget } from "@/domain/helpers/workouts/generate-workout-plan/get-weekly-sets-target"
import {
  EMPHASIZED_MUSCLES,
  type EmphasizedMuscle,
} from "@/shared/enums/workout"
import type { PlanExerciseSuggestion, SuggestPlanExercisesInput } from "./types"

export function suggestPlanExercises({
  days,
  weekDay,
  preference,
  rejectedExerciseIds,
  catalog,
}: SuggestPlanExercisesInput): PlanExerciseSuggestion[] {
  const day = days.find(current => {
    return current.weekDay === weekDay
  })

  if (!day || day.isRest) {
    return []
  }

  const weeklySets = new Map<EmphasizedMuscle, number>()

  for (const exercise of days.flatMap(current => {
    return current.isRest ? [] : current.exercises
  })) {
    if (!exercise.primaryMuscle) {
      continue
    }

    weeklySets.set(
      exercise.primaryMuscle,
      (weeklySets.get(exercise.primaryMuscle) ?? 0) +
        countWorkingSets(exercise.setTypeIds),
    )
  }

  const dayMuscles = day.exercises.flatMap(exercise => {
    return exercise.primaryMuscle ? [exercise.primaryMuscle] : []
  })
  const candidateMuscles =
    dayMuscles.length > 0 ? [...new Set(dayMuscles)] : [...EMPHASIZED_MUSCLES]
  const dayExerciseIds = new Set(
    day.exercises.map(exercise => {
      return exercise.exerciseId
    }),
  )
  const dayExerciseNames = new Set(
    day.exercises.map(exercise => {
      return exercise.name.trim().toLowerCase()
    }),
  )

  return candidateMuscles
    .map(muscle => {
      return {
        muscle,
        weeklySets: weeklySets.get(muscle) ?? 0,
        targetSets: getWeeklySetsTarget(muscle, preference),
      }
    })
    .filter(({ weeklySets: sets, targetSets }) => {
      return sets < targetSets
    })
    .sort((first, second) => {
      return (
        first.weeklySets / first.targetSets -
        second.weeklySets / second.targetSets
      )
    })
    .flatMap(deficit => {
      const exercise = catalog.find(candidate => {
        return (
          candidate.primaryMuscle === deficit.muscle &&
          !rejectedExerciseIds.includes(candidate.id) &&
          !dayExerciseIds.has(candidate.id) &&
          !dayExerciseNames.has(candidate.name.trim().toLowerCase())
        )
      })

      return exercise ? [{ ...deficit, exercise }] : []
    })
    .slice(0, MAX_SUGGESTED_EXERCISES)
}
