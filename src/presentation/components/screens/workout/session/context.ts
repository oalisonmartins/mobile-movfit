import { createContext } from "react"
import type { ExercisePerformance } from "@/application/adapters/workout"
import type {
  ExerciseProgression,
  SetTypeOption,
  WorkoutSession,
  WorkoutSessionExercise,
} from "@/shared/contracts/workout"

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
  recentPerformances: ExercisePerformance[]
  progression: ExerciseProgression | undefined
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

export const WorkoutSessionContext =
  createContext<WorkoutSessionContextValue | null>(null)
