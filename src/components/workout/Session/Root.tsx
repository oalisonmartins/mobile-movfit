import { type ReactNode, useState } from "react"
import { StyleSheet, View } from "react-native"
import { useTheme } from "@/contexts/theme"
import { useSetTypeOptions } from "@/hooks/use-set-type-options"
import { useWorkoutHistory } from "@/hooks/use-workout-history"
import { useWorkoutSessionStore } from "@/stores/workout"
import type { WorkoutSession } from "@/types/workout-session"
import { findNextPendingSet } from "@/utils/workouts/sessions/find-next-pending-set"
import { findPreviousExercise } from "@/utils/workouts/sessions/find-previous-exercise"
import { type SetEditor, WorkoutSessionContext } from "./context"

interface RootProps {
  session: WorkoutSession
  children: ReactNode
}

export const Root = ({ session, children }: RootProps) => {
  const { colors } = useTheme()
  const currentExerciseIndex = useWorkoutSessionStore(state => state.currentExerciseIndex)
  const sessions = useWorkoutHistory()
  const setTypeOptions = useSetTypeOptions()
  const [setEditor, setSetEditor] = useState<SetEditor | null>(null)
  const [isGuideOpen, setIsGuideOpen] = useState(false)
  const [isExerciseListOpen, setIsExerciseListOpen] = useState(false)

  const exerciseIndex = Math.min(currentExerciseIndex, session.exercises.length - 1)
  const exercise = session.exercises[exerciseIndex]
  const previousExercise = findPreviousExercise({ sessions, exercise })
  const nextPendingSet = findNextPendingSet(session, exerciseIndex)

  return (
    <WorkoutSessionContext.Provider
      value={{
        session,
        exercise,
        exerciseIndex,
        previousExercise,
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
      <View style={[styles.container, { backgroundColor: colors.surface.background }]}>{children}</View>
    </WorkoutSessionContext.Provider>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
})
