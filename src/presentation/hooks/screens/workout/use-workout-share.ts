import { router, useLocalSearchParams } from "expo-router"
import { type ComponentRef, useRef, useState } from "react"
import type { LayoutChangeEvent, View } from "react-native"
import { fromKilograms } from "@/application/adapters/units"
import {
  buildWeekSplit,
  countValidSetsByMuscle,
  findWeekSplitDay,
  groupSetsByRadar,
  isValidSet,
} from "@/application/adapters/workout"
import { formatNumber } from "@/application/helpers/numbers/format-number"
import { detectSessionRecords } from "@/application/helpers/workouts/sessions/detect-session-records"
import { summarizeSession } from "@/application/helpers/workouts/sessions/summarize-session"
import { useGetWorkoutPlanDays } from "@/application/hooks/data/workout/use-get-workout-plan-days"
import { useUnitSystem } from "@/application/hooks/use-unit-system"
import { useSetTypeOptions } from "@/presentation/hooks/use-set-type-options"
import { useShareImageActions } from "@/presentation/hooks/use-share-image-actions"
import { useWorkoutHistory } from "@/presentation/hooks/use-workout-history"
import { useWorkoutSessionDetail } from "@/presentation/hooks/use-workout-session-detail"
import type { ShareCardVariant } from "@/presentation/types/workout-share"

const SECONDS_IN_MINUTE = 60

export function useWorkoutShare() {
  const { id: sessionId } = useLocalSearchParams<{ id: string }>()
  const session = useWorkoutSessionDetail(sessionId)
  const history = useWorkoutHistory()
  const planDays = useGetWorkoutPlanDays(session?.workoutPlanId ?? "")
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
    onStageLayout: (event: LayoutChangeEvent) => {
      setStageWidth(event.nativeEvent.layout.width)
    },
    onCardLayout: (event: LayoutChangeEvent) => {
      setCardHeight(event.nativeEvent.layout.height)
    },
    letter:
      findWeekSplitDay(buildWeekSplit(workoutDays), session?.workoutDayId)
        ?.letter ?? null,
    axes: session
      ? groupSetsByRadar(
          countValidSetsByMuscle({ session, workoutDays, setTypeOptions }),
        )
      : [],
    exercises: (session?.exercises ?? [])
      .map(exercise => {
        return {
          name: exercise.name,
          sets: exercise.sets.filter(workoutSet => {
            return (
              workoutSet.completedAt !== null &&
              isValidSet(workoutSet, setTypeOptions)
            )
          }).length,
        }
      })
      .filter(exercise => {
        return exercise.sets > 0
      }),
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

export type UseWorkoutShareReturn = ReturnType<typeof useWorkoutShare>
