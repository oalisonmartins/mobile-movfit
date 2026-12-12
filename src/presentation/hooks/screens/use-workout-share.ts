import { router, useLocalSearchParams } from "expo-router"
import { type ComponentRef, useRef, useState } from "react"
import type { LayoutChangeEvent, View } from "react-native"
import type { ShareCardVariant } from "@/domain/types/workout-share"
import { useWorkoutPlanDays } from "@/presentation/hooks/data/workout/use-workout-plan-days"
import { useSetTypeOptions } from "@/presentation/hooks/use-set-type-options"
import { useShareImageActions } from "@/presentation/hooks/use-share-image-actions"
import { useUnitSystem } from "@/presentation/hooks/use-unit-system"
import { useWorkoutHistory } from "@/presentation/hooks/use-workout-history"
import { useWorkoutSessionDetail } from "@/presentation/hooks/use-workout-session-detail"
import { formatNumber } from "@/utils/numbers/format-number"
import { fromKilograms } from "@/utils/units/from-kilograms"
import { buildWeekSplit } from "@/utils/workouts/build-week-split"
import { findWeekSplitDay } from "@/utils/workouts/find-week-split-day"
import { groupSetsByRadar } from "@/utils/workouts/group-sets-by-radar"
import { countValidSetsByMuscle } from "@/utils/workouts/sessions/count-valid-sets-by-muscle"
import { detectSessionRecords } from "@/utils/workouts/sessions/detect-session-records"
import { isValidSet } from "@/utils/workouts/sessions/is-valid-set"
import { summarizeSession } from "@/utils/workouts/sessions/summarize-session"

const SECONDS_IN_MINUTE = 60

const useWorkoutShare = () => {
  const { id: sessionId } = useLocalSearchParams<{ id: string }>()
  const session = useWorkoutSessionDetail(sessionId)
  const history = useWorkoutHistory()
  const planDays = useWorkoutPlanDays(session?.workoutPlanId ?? "")
  const setTypeOptions = useSetTypeOptions()
  const { unitSystem, units } = useUnitSystem()
  const cardRef = useRef<ComponentRef<typeof View>>(null)
  const actions = useShareImageActions(cardRef)
  const [variant, setVariant] = useState<ShareCardVariant>("dark")
  const [showExercises, setShowExercises] = useState(true)
  const [showStats, setShowStats] = useState(true)
  const [stageWidth, setStageWidth] = useState(0)
  const [cardHeight, setCardHeight] = useState(0)

  const workoutDays = planDays.data ?? []
  const summary = session ? summarizeSession(session, setTypeOptions) : null

  return {
    onBack: router.back,
    session,
    cardRef,
    actions,
    variant,
    setVariant,
    showExercises,
    setShowExercises,
    showStats,
    setShowStats,
    stageWidth,
    cardHeight,
    onStageLayout: (event: LayoutChangeEvent) =>
      setStageWidth(event.nativeEvent.layout.width),
    onCardLayout: (event: LayoutChangeEvent) =>
      setCardHeight(event.nativeEvent.layout.height),
    letter:
      findWeekSplitDay(buildWeekSplit(workoutDays), session?.workoutDayId)
        ?.letter ?? null,
    axes: session
      ? groupSetsByRadar(
          countValidSetsByMuscle({ session, workoutDays, setTypeOptions }),
        )
      : [],
    exercises: (session?.exercises ?? [])
      .map(exercise => ({
        name: exercise.name,
        sets: exercise.sets.filter(
          workoutSet =>
            workoutSet.completedAt !== null &&
            isValidSet(workoutSet, setTypeOptions),
        ).length,
      }))
      .filter(exercise => exercise.sets > 0),
    stats: summary
      ? {
          minutes: String(
            Math.max(
              1,
              Math.round(summary.durationInSeconds / SECONDS_IN_MINUTE),
            ),
          ),
          sets: String(summary.workingSetsCount),
          volume: `${formatNumber(fromKilograms(summary.volumeInKg, unitSystem))} ${units.weight}`,
          records: session
            ? detectSessionRecords({
                session,
                sessions: history,
                setTypeOptions,
                unitSystem,
              }).length
            : 0,
        }
      : null,
  }
}

export type WorkoutShareState = ReturnType<typeof useWorkoutShare>

export default useWorkoutShare
