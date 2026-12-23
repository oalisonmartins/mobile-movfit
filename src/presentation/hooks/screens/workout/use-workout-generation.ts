import { router } from "expo-router"
import { useEffect, useState } from "react"
import { generateWorkoutPlan } from "@/application/adapters/workouts/generate-workout-plan"
import { exerciseCatalog } from "@/application/constants/exercise-catalog"
import { useGetProfile } from "@/application/hooks/data/profile/use-get-profile"
import { useGetMe } from "@/application/hooks/data/user/use-get-me"
import { useGetRejectedExercises } from "@/application/hooks/data/workout/use-get-rejected-exercises"
import { useGetWorkoutPreference } from "@/application/hooks/data/workout/use-get-workout-preference"
import { useUnitSystem } from "@/application/hooks/use-unit-system"
import { refetchEnabledQueries } from "@/application/lib/query/refetch-enabled-queries"
import {
  GENERATION_STEP_DURATION_IN_MS,
  MIN_GENERATION_DURATION_IN_MS,
} from "@/presentation/constants/workout-generator"
import { WORKOUT_GENERATION_COPY } from "@/presentation/copies/screens/workout-generation"
import { WORKOUT_PLAN_EDITOR_COPY } from "@/presentation/copies/screens/workout-plan-editor"
import { useDraftWorkoutPlan } from "@/presentation/stores/draft-workout-plan"
import { wait } from "@/shared/helpers/wait"

const LAST_STEP_INDEX = WORKOUT_GENERATION_COPY.steps.length - 1

export function useWorkoutGeneration() {
  const { data: me } = useGetMe()
  const profile = useGetProfile(me.id)
  const preference = useGetWorkoutPreference()
  const rejectedExercises = useGetRejectedExercises()
  const { unitSystem } = useUnitSystem()
  const startDraft = useDraftWorkoutPlan(({ actions }) => {
    return actions.startDraftWorkoutPlan
  })
  const [stepIndex, setStepIndex] = useState(0)
  const goal = profile.data?.goal
  const preferenceData = preference.data
  const rejectedExercisesData = rejectedExercises.data

  useEffect(() => {
    const interval = setInterval(() => {
      setStepIndex(current => {
        return Math.min(current + 1, LAST_STEP_INDEX)
      })
    }, GENERATION_STEP_DURATION_IN_MS)

    return () => {
      clearInterval(interval)
    }
  }, [])

  useEffect(() => {
    let isCancelled = false

    async function generate() {
      if (!goal || !preferenceData || !rejectedExercisesData) {
        return
      }

      await wait(MIN_GENERATION_DURATION_IN_MS)

      if (isCancelled) {
        return
      }

      startDraft({
        planId: null,
        name: WORKOUT_PLAN_EDITOR_COPY.defaultName,
        mode:
          preferenceData.experienceLevel === "BEGINNER" ? "BASIC" : "ADVANCED",
        days: generateWorkoutPlan({
          seed: `${me.id}:${new Date().toISOString()}`,
          goal,
          preference: preferenceData,
          rejectedExerciseIds: rejectedExercisesData.map(rejectedExercise => {
            return rejectedExercise.exerciseId
          }),
          catalog: exerciseCatalog,
          unitSystem,
          dayLabels: WORKOUT_GENERATION_COPY.splitDays,
        }),
      })
      router.replace("/workout/editor")
    }

    void generate()

    return () => {
      isCancelled = true
    }
  }, [
    goal,
    preferenceData,
    rejectedExercisesData,
    me.id,
    unitSystem,
    startDraft,
  ])

  return {
    errorMessage:
      (profile.error ?? preference.error ?? rejectedExercises.error)?.message ??
      null,
    refresh: () => {
      return refetchEnabledQueries([profile, preference, rejectedExercises])
    },
    title: WORKOUT_GENERATION_COPY.title,
    description: WORKOUT_GENERATION_COPY.description,
    step: {
      key: stepIndex,
      label: WORKOUT_GENERATION_COPY.steps[stepIndex] ?? "",
      progress: WORKOUT_GENERATION_COPY.describeStep(
        stepIndex + 1,
        WORKOUT_GENERATION_COPY.steps.length,
      ),
    },
  }
}

export type UseWorkoutGenerationReturn = ReturnType<typeof useWorkoutGeneration>
