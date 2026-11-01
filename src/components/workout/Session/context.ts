import { createContext, useContext } from "react"
import type { SetTypeOption } from "@/types/set-type"
import type { WorkoutSession, WorkoutSessionExercise } from "@/types/workout-session"

export type SetEditorMode = "type" | "details"

export interface SetEditor {
  setId: string
  mode: SetEditorMode
}

interface WorkoutSessionContextValue {
  session: WorkoutSession
  exercise: WorkoutSessionExercise
  exerciseIndex: number
  previousExercise: WorkoutSessionExercise | undefined
  setTypeOptions: SetTypeOption[]
  nextPendingSetId: string | null
  setEditor: SetEditor | null
  openSetEditor: (editor: SetEditor) => void
  closeSetEditor: () => void
  isGuideOpen: boolean
  openGuide: () => void
  closeGuide: () => void
  isExerciseListOpen: boolean
  openExerciseList: () => void
  closeExerciseList: () => void
}

export const WorkoutSessionContext = createContext<WorkoutSessionContextValue | null>(null)

export const useWorkoutSession = () => {
  const context = useContext(WorkoutSessionContext)

  if (!context) {
    throw new Error("useWorkoutSession must be used within WorkoutSession.Root")
  }

  return context
}
