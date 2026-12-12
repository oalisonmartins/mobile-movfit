import {
  RestTimer,
  WorkoutSession,
  WorkoutSessionSet,
} from "@/domain/types/workout-session"

export type MoveExerciseInput = {
  from: number
  to: number
}

type RemoveSetInput = {
  exerciseIndex: number
  setId: string
}

type UpdateSetInput = {
  exerciseIndex: number
  setId: string
  patch: Partial<WorkoutSessionSet>
}

type MoveSetInput = {
  from: number
  to: number
  exerciseIndex: number
}

type WorkoutSessionStoreState = {
  session: WorkoutSession | null
  currentExerciseIndex: number
  restTimer: RestTimer | null
  isRestPromptVisible: boolean
}

type WorkoutSessionStoreActions = {
  startSession: (session: WorkoutSession) => void
  finishSession: () => WorkoutSession | null
  discardSession: () => void
  goToExercise: (exerciseIndex: number) => void
  moveExercise: (input: MoveExerciseInput) => void
  addSet: (exerciseIndex: number) => void
  updateSet: (input: UpdateSetInput) => void
  removeSet: (input: RemoveSetInput) => void
  moveSet: (input: MoveSetInput) => void
  startRest: (durationInSeconds: number) => void
  extendRest: (seconds: number) => void
  finishRest: () => void
  completeRest: () => void
  dismissRestPrompt: () => void
  goToNextSet: () => void
}

export interface WorkoutSessionStore {
  state: WorkoutSessionStoreState
  actions: WorkoutSessionStoreActions
}
