import { type ReactNode, useState } from "react"
import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import {
  findExerciseHistory,
  findNextPendingSet,
  findRecentExercisePerformances,
  PROGRESSION_HISTORY_LIMIT,
  RECENT_PERFORMANCES_LIMIT,
} from "@/application/adapters/workout"
import { useGetExerciseProgression } from "@/application/hooks/data/workout/use-get-exercise-progression"
import { useWorkoutSession } from "@/application/stores/workout-session"
import { useSetTypeOptions } from "@/presentation/hooks/use-set-type-options"
import { useWorkoutHistory } from "@/presentation/hooks/use-workout-history"
import type { WorkoutSession } from "@/shared/contracts/workout"
import { type SetEditor, WorkoutSessionContext } from "./context"

interface RootProps {
  children: ReactNode
  session: WorkoutSession
}

export function Root({ children, session }: RootProps) {
  const currentExerciseIndex = useWorkoutSession(({ state }) => {
    return state.currentExerciseIndex
  })
  const sessions = useWorkoutHistory()
  const setTypeOptions = useSetTypeOptions()
  const [setEditor, setSetEditor] = useState<SetEditor | null>(null)
  const [isGuideOpen, setIsGuideOpen] = useState(false)
  const [isExerciseListOpen, setIsExerciseListOpen] = useState(false)

  const exerciseIndex = Math.min(
    currentExerciseIndex,
    session.exercises.length - 1,
  )
  const exercise = session.exercises[exerciseIndex]
  const history = findExerciseHistory({
    sessions,
    exercise,
    limit: PROGRESSION_HISTORY_LIMIT,
  })
  const workingTypeIds = setTypeOptions
    .filter(option => {
      return option.category === "working"
    })
    .map(option => {
      return option.id
    })
  const progression = useGetExerciseProgression({
    exercise,
    history,
    workingTypeIds,
  })
  const nextPendingSet = findNextPendingSet(session, exerciseIndex)

  return (
    <WorkoutSessionContext.Provider
      value={{
        session,
        exercise,
        exerciseIndex,
        previousExercise: history.at(0),
        recentPerformances: findRecentExercisePerformances({
          sessions,
          exercise,
          limit: RECENT_PERFORMANCES_LIMIT,
        }),
        progression: progression.data,
        setTypeOptions,
        nextPendingSetId: nextPendingSet?.workoutSet.id ?? null,
        setEditor,
        openSetEditor: editor => {
          setSetEditor(editor)
        },
        closeSetEditor: () => {
          setSetEditor(null)
        },
        isGuideOpen,
        openGuide: () => {
          setIsGuideOpen(true)
        },
        closeGuide: () => {
          setIsGuideOpen(false)
        },
        isExerciseListOpen,
        openExerciseList: () => {
          setIsExerciseListOpen(true)
        },
        closeExerciseList: () => {
          setIsExerciseListOpen(false)
        },
      }}
    >
      <View style={styles.container}>{children}</View>
    </WorkoutSessionContext.Provider>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    container: {
      flex: 1,
      backgroundColor: theme.colors.surface.background,
    },
  }
})
