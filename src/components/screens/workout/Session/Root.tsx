import { type ReactNode, useState } from "react"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import {
  PROGRESSION_HISTORY_LIMIT,
  RECENT_PERFORMANCES_LIMIT,
} from "@/constants/progression"
import { useExerciseProgression } from "@/hooks/queries/workout/use-exercise-progression"
import { useSetTypeOptions } from "@/hooks/use-set-type-options"
import { useWorkoutHistory } from "@/hooks/use-workout-history"
import { useWorkoutSession } from "@/stores/workout-session"
import type { WorkoutSession } from "@/types/workout-session"
import { findExerciseHistory } from "@/utils/workouts/sessions/find-exercise-history"
import { findNextPendingSet } from "@/utils/workouts/sessions/find-next-pending-set"
import { findRecentExercisePerformances } from "@/utils/workouts/sessions/find-recent-exercise-performances"
import { type SetEditor, WorkoutSessionContext } from "./context"

type Props = {
  session: WorkoutSession
  children: ReactNode
}

export const Root = ({ session, children }: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const currentExerciseIndex = useWorkoutSession(
    ({ state }) => state.currentExerciseIndex,
  )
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
    .filter(option => option.category === "working")
    .map(option => option.id)
  const progression = useExerciseProgression({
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
        openSetEditor: editor => setSetEditor(editor),
        closeSetEditor: () => setSetEditor(null),
        isGuideOpen,
        openGuide: () => setIsGuideOpen(true),
        closeGuide: () => setIsGuideOpen(false),
        isExerciseListOpen,
        openExerciseList: () => setIsExerciseListOpen(true),
        closeExerciseList: () => setIsExerciseListOpen(false),
      }}
    >
      <View
        style={[
          styles.container,
          { backgroundColor: colors.surface.background },
        ]}
      >
        {children}
      </View>
    </WorkoutSessionContext.Provider>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
})
