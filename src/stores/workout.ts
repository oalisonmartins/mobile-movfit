import AsyncStorage from "@react-native-async-storage/async-storage"
import { useEffect, useState } from "react"
import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"
import type {
  RestTimer,
  WorkoutSession,
  WorkoutSessionExercise,
  WorkoutSessionSet,
} from "@/types/workout-session"
import { moveItem } from "@/utils/move-item"
import { createSessionSet } from "@/utils/workouts/sessions/create-session-set"
import { findNextPendingSet } from "@/utils/workouts/sessions/find-next-pending-set"
import { toCompletedSession } from "@/utils/workouts/sessions/to-completed-session"

const HISTORY_LIMIT = 200
const MILLISECONDS_IN_SECOND = 1000

interface HistoryState {
  sessions: WorkoutSession[]
  add: (session: WorkoutSession) => void
}

export const useWorkoutHistoryStore = create<HistoryState>()(
  persist(
    set => ({
      sessions: [],
      add: session =>
        set(state => ({
          sessions: [session, ...state.sessions].slice(0, HISTORY_LIMIT),
        })),
    }),
    {
      name: "movfit:workout-sessions",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
)

interface MoveInput {
  from: number
  to: number
}

interface SetTargetInput {
  exerciseIndex: number
  setId: string
}

interface UpdateSetInput extends SetTargetInput {
  patch: Partial<WorkoutSessionSet>
}

interface MoveSetInput extends MoveInput {
  exerciseIndex: number
}

interface SessionState {
  session: WorkoutSession | null
  currentExerciseIndex: number
  restTimer: RestTimer | null
  isRestPromptVisible: boolean
  start: (session: WorkoutSession) => void
  goToExercise: (exerciseIndex: number) => void
  moveExercise: (input: MoveInput) => void
  addSet: (exerciseIndex: number) => void
  updateSet: (input: UpdateSetInput) => void
  removeSet: (input: SetTargetInput) => void
  moveSet: (input: MoveSetInput) => void
  startRest: (durationInSeconds: number) => void
  extendRest: (seconds: number) => void
  finishRest: () => void
  completeRest: () => void
  dismissRestPrompt: () => void
  goToNextSet: () => void
  finish: () => WorkoutSession | null
  discard: () => void
}

interface UpdateExerciseInput {
  session: WorkoutSession
  exerciseIndex: number
  update: (exercise: WorkoutSessionExercise) => WorkoutSessionExercise
}

const updateExercise = ({
  session,
  exerciseIndex,
  update,
}: UpdateExerciseInput): WorkoutSession => ({
  ...session,
  exercises: session.exercises.map((exercise, index) =>
    index === exerciseIndex ? update(exercise) : exercise,
  ),
})

const getRestedSeconds = (restTimer: RestTimer, now: number) => {
  const restedUntil = Math.min(now, restTimer.endsAt)

  return Math.max(
    0,
    Math.round((restedUntil - restTimer.startedAt) / MILLISECONDS_IN_SECOND),
  )
}

const getMovedIndex = (currentIndex: number, { from, to }: MoveInput) => {
  if (currentIndex === from) return to
  if (from < currentIndex && currentIndex <= to) return currentIndex - 1
  if (to <= currentIndex && currentIndex < from) return currentIndex + 1
  return currentIndex
}

const EMPTY_SESSION_STATE = {
  session: null,
  currentExerciseIndex: 0,
  restTimer: null,
  isRestPromptVisible: false,
}

export const useWorkoutSessionStore = create<SessionState>()(
  persist(
    (set, get) => ({
      ...EMPTY_SESSION_STATE,
      start: session => set({ ...EMPTY_SESSION_STATE, session }),
      goToExercise: exerciseIndex =>
        set({ currentExerciseIndex: exerciseIndex }),
      moveExercise: move =>
        set(state => {
          if (!state.session) return state

          return {
            session: {
              ...state.session,
              exercises: moveItem({ items: state.session.exercises, ...move }),
            },
            currentExerciseIndex: getMovedIndex(
              state.currentExerciseIndex,
              move,
            ),
          }
        }),
      addSet: exerciseIndex =>
        set(state => {
          if (!state.session) return state

          return {
            session: updateExercise({
              session: state.session,
              exerciseIndex,
              update: exercise => ({
                ...exercise,
                sets: [
                  ...exercise.sets,
                  createSessionSet({ typeId: exercise.sets.at(-1)?.typeId }),
                ],
              }),
            }),
          }
        }),
      updateSet: ({ exerciseIndex, setId, patch }) =>
        set(state => {
          if (!state.session) return state

          return {
            session: updateExercise({
              session: state.session,
              exerciseIndex,
              update: exercise => ({
                ...exercise,
                sets: exercise.sets.map(workoutSet =>
                  workoutSet.id === setId
                    ? { ...workoutSet, ...patch }
                    : workoutSet,
                ),
              }),
            }),
          }
        }),
      removeSet: ({ exerciseIndex, setId }) =>
        set(state => {
          if (!state.session) return state

          return {
            session: updateExercise({
              session: state.session,
              exerciseIndex,
              update: exercise => ({
                ...exercise,
                sets: exercise.sets.filter(
                  workoutSet => workoutSet.id !== setId,
                ),
              }),
            }),
          }
        }),
      moveSet: ({ exerciseIndex, from, to }) =>
        set(state => {
          if (!state.session) return state

          return {
            session: updateExercise({
              session: state.session,
              exerciseIndex,
              update: exercise => ({
                ...exercise,
                sets: moveItem({ items: exercise.sets, from, to }),
              }),
            }),
          }
        }),
      startRest: durationInSeconds => {
        get().finishRest()

        const now = Date.now()

        set({
          isRestPromptVisible: false,
          restTimer: {
            startedAt: now,
            endsAt: now + durationInSeconds * MILLISECONDS_IN_SECOND,
            durationInSeconds,
          },
        })
      },
      extendRest: seconds =>
        set(state => {
          if (!state.restTimer) return state

          return {
            restTimer: {
              ...state.restTimer,
              endsAt: state.restTimer.endsAt + seconds * MILLISECONDS_IN_SECOND,
              durationInSeconds: state.restTimer.durationInSeconds + seconds,
            },
          }
        }),
      finishRest: () =>
        set(state => {
          if (!state.restTimer || !state.session) return { restTimer: null }

          return {
            restTimer: null,
            session: {
              ...state.session,
              totalRestedTimeInSeconds:
                state.session.totalRestedTimeInSeconds +
                getRestedSeconds(state.restTimer, Date.now()),
            },
          }
        }),
      completeRest: () => {
        if (!get().restTimer) return

        get().finishRest()
        set({ isRestPromptVisible: true })
      },
      dismissRestPrompt: () => set({ isRestPromptVisible: false }),
      goToNextSet: () =>
        set(state => {
          if (!state.session) return { isRestPromptVisible: false }

          const nextPendingSet = findNextPendingSet(
            state.session,
            state.currentExerciseIndex,
          )

          return {
            isRestPromptVisible: false,
            currentExerciseIndex:
              nextPendingSet?.exerciseIndex ?? state.currentExerciseIndex,
          }
        }),
      finish: () => {
        get().finishRest()

        const { session } = get()

        if (!session) return null

        const completedSession = toCompletedSession(session)

        useWorkoutHistoryStore.getState().add(completedSession)
        set(EMPTY_SESSION_STATE)

        return completedSession
      },
      discard: () => set(EMPTY_SESSION_STATE),
    }),
    {
      name: "movfit:workout-session",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
)

export const useSessionHydrated = () => {
  const [isHydrated, setIsHydrated] = useState(
    useWorkoutSessionStore.persist.hasHydrated(),
  )

  useEffect(
    () =>
      useWorkoutSessionStore.persist.onFinishHydration(() =>
        setIsHydrated(true),
      ),
    [],
  )

  return isHydrated
}

export const ensureSessionHydrated = async () => {
  if (useWorkoutSessionStore.persist.hasHydrated()) return

  await useWorkoutSessionStore.persist.rehydrate()
}
