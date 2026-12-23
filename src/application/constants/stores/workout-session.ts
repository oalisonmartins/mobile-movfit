export const WORKOUT_SESSION_STORE_KEY = "@movfit:workout-session" as const
export const EMPTY_WORKOUT_SESSION_STATE = {
  session: null,
  currentExerciseIndex: 0,
  restTimer: null,
  isRestPromptVisible: false,
} as const
