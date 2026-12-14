import { router } from "expo-router"
import { useEffect, useState } from "react"
import {
  GENERATION_STEP_DURATION_IN_MS,
  MIN_GENERATION_DURATION_IN_MS,
} from "@/constants/workout-generator"
import { exercisesMock } from "@/infrastructure/http/api/mocks/exercises"
import { refetchEnabledQueries } from "@/infrastructure/lib/query/refetch-enabled-queries"
import { WORKOUT_GENERATION_COPY } from "@/presentation/copies/screens/workout-generation"
import { WORKOUT_PLAN_EDITOR_COPY } from "@/presentation/copies/screens/workout-plan-editor"
import { useProfile } from "@/presentation/hooks/data/profile/use-profile"
import { useMe } from "@/presentation/hooks/data/user/use-me"
import { useRejectedExercises } from "@/presentation/hooks/data/workout/use-rejected-exercises"
import { useWorkoutPreference } from "@/presentation/hooks/data/workout/use-workout-preference"
import { useUnitSystem } from "@/presentation/hooks/use-unit-system"
import { useDraftWorkoutPlan } from "@/presentation/stores/draft-workout-plan"
import { wait } from "@/utils/wait"
import { generateWorkoutPlan } from "@/utils/workouts/generate-workout-plan"

const LAST_STEP_INDEX = WORKOUT_GENERATION_COPY.steps.length - 1

const useWorkoutGeneration = () => {
  const { data: me } = useMe()
  const profile = useProfile(me.id)
  const preference = useWorkoutPreference()
  const rejectedExercises = useRejectedExercises()
  const { unitSystem } = useUnitSystem()
  const startDraft = useDraftWorkoutPlan(
    ({ actions }) => actions.startDraftWorkoutPlan,
  )
  const [stepIndex, setStepIndex] = useState(0)
  const goal = profile.data?.goal
  const preferenceData = preference.data
  const rejectedExercisesData = rejectedExercises.data

  useEffect(() => {
    const interval = setInterval(
      () => setStepIndex(current => Math.min(current + 1, LAST_STEP_INDEX)),
      GENERATION_STEP_DURATION_IN_MS,
    )

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (!goal || !preferenceData || !rejectedExercisesData) return

    let isCancelled = false

    const generate = async () => {
      await wait(MIN_GENERATION_DURATION_IN_MS)

      if (isCancelled) return

      startDraft({
        planId: null,
        name: WORKOUT_PLAN_EDITOR_COPY.defaultName,
        mode:
          preferenceData.experienceLevel === "BEGINNER" ? "BASIC" : "ADVANCED",
        days: generateWorkoutPlan({
          seed: `${me.id}:${new Date().toISOString()}`,
          goal,
          preference: preferenceData,
          rejectedExerciseIds: rejectedExercisesData.map(
            rejectedExercise => rejectedExercise.exerciseId,
          ),
          catalog: exercisesMock,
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
    refresh: () =>
      refetchEnabledQueries([profile, preference, rejectedExercises]),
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

export type WorkoutGenerationState = ReturnType<typeof useWorkoutGeneration>

export default useWorkoutGeneration
