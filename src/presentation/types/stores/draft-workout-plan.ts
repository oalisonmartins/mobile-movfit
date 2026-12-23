import { WorkoutPlanMode } from "@/application/adapters/workout"
import { DayDraft, ExerciseDraft } from "@/shared/contracts/workout"
import { WeekDay } from "@/shared/enums/week-day"

type StartDraftInput = {
  planId: string | null
  name: string
  mode: WorkoutPlanMode
  days: DayDraft[]
}

type UpdateExerciseInput = {
  weekDay: WeekDay
  exerciseKey: string
  patch: Partial<ExerciseDraft>
}

type MoveExerciseInput = {
  weekDay: WeekDay
  from: number
  to: number
}

type DraftWorkoutPlanStoreState = {
  planId: string | null
  name: string
  mode: WorkoutPlanMode
  days: DayDraft[]
  isStarted: boolean
  initialSnapshot: string
}

type DraftWorkoutPlanStoreActions = {
  startDraftWorkoutPlan: (input: StartDraftInput) => void
  setName: (name: string) => void
  setMode: (mode: WorkoutPlanMode) => void
  updateWorkoutDay: (weekDay: WeekDay, patch: Partial<DayDraft>) => void
  addExercises: (weekDay: WeekDay, exercises: ExerciseDraft[]) => void
  updateExercise: (input: UpdateExerciseInput) => void
  removeExercise: (weekDay: WeekDay, exerciseKey: string) => void
  moveExercise: (input: MoveExerciseInput) => void
  resetDraftWorkoutPlan: () => void
}

export interface DraftWorkoutPlanStore {
  state: DraftWorkoutPlanStoreState
  actions: DraftWorkoutPlanStoreActions
}

export type DraftWorkoutPlan = DraftWorkoutPlanStoreState
