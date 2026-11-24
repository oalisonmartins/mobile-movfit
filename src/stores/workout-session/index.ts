import AsyncStorage from "@react-native-async-storage/async-storage"
import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"
import { EMPTY_WORKOUT_SESSION_STATE } from "@/constants/workout/session/store"
import { workoutSessionService } from "@/services/workout-session-service"
import { moveItem } from "@/utils/move-item"
import { createSessionSet } from "@/utils/workouts/sessions/create-session-set"
import { findNextPendingSet } from "@/utils/workouts/sessions/find-next-pending-set"
import { getMovedIndex } from "@/utils/workouts/sessions/get-moved-index"
import { getRestedSeconds } from "@/utils/workouts/sessions/get-rested-seconds"
import { toCompletedSession } from "@/utils/workouts/sessions/to-completed-session"
import { updateExercise } from "@/utils/workouts/sessions/update-exercise"
import { WorkoutSessionStore } from "./types"

export const WORKOUT_SESSION_STORE_KEY = "@movfit:workout-session" as const

export const useWorkoutSession = create<WorkoutSessionStore>()(
  persist(
    (set, get) => ({
      state: EMPTY_WORKOUT_SESSION_STATE,
      actions: {
        startSession: session =>
          set({
            state: {
              ...EMPTY_WORKOUT_SESSION_STATE,
              session,
            },
          }),
        finishSession: () => {
          get().actions.finishRest()

          const { session } = get().state

          if (!session) {
            return null
          }

          const completedSession = toCompletedSession(session)
          void workoutSessionService.saveCompletedSession(completedSession)

          set({
            state: EMPTY_WORKOUT_SESSION_STATE,
          })

          return completedSession
        },
        discardSession: () =>
          set({
            state: EMPTY_WORKOUT_SESSION_STATE,
          }),
        goToExercise: exerciseIndex =>
          set(({ state }) => ({
            state: {
              ...state,
              currentExerciseIndex: exerciseIndex,
            },
          })),
        moveExercise: move =>
          set(({ state }) => {
            if (!state.session) {
              return {
                state,
              }
            }

            return {
              state: {
                ...state,
                session: {
                  ...state.session,
                  exercises: moveItem({
                    items: state.session.exercises,
                    ...move,
                  }),
                },
                currentExerciseIndex: getMovedIndex(
                  state.currentExerciseIndex,
                  move,
                ),
              },
            }
          }),
        addSet: exerciseIndex =>
          set(({ state }) => {
            if (!state.session) {
              return {
                state,
              }
            }

            return {
              state: {
                ...state,
                session: updateExercise({
                  session: state.session,
                  exerciseIndex,
                  update: exercise => ({
                    ...exercise,
                    sets: [
                      ...exercise.sets,
                      createSessionSet({
                        typeId: exercise.sets.at(-1)?.typeId,
                      }),
                    ],
                  }),
                }),
              },
            }
          }),
        updateSet: ({ exerciseIndex, setId, patch }) =>
          set(({ state }) => {
            if (!state.session) {
              return {
                state,
              }
            }

            return {
              state: {
                ...state,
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
              },
            }
          }),
        removeSet: ({ exerciseIndex, setId }) =>
          set(({ state }) => {
            if (!state.session) {
              return {
                state,
              }
            }

            return {
              state: {
                ...state,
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
              },
            }
          }),
        moveSet: ({ exerciseIndex, from, to }) =>
          set(({ state }) => {
            if (!state.session) {
              return {
                state,
              }
            }

            return {
              state: {
                ...state,
                session: updateExercise({
                  session: state.session,
                  exerciseIndex,
                  update: exercise => ({
                    ...exercise,
                    sets: moveItem({ items: exercise.sets, from, to }),
                  }),
                }),
              },
            }
          }),
        startRest: durationInSeconds => {
          get().actions.finishRest()

          const now = Date.now()

          set(({ state }) => ({
            state: {
              ...state,
              isRestPromptVisible: false,
              restTimer: {
                startedAt: now,
                endsAt: now + durationInSeconds * 1000,
                durationInSeconds,
              },
            },
          }))
        },
        extendRest: seconds =>
          set(({ state }) => {
            if (!state.restTimer) {
              return {
                state,
              }
            }

            return {
              state: {
                ...state,
                restTimer: {
                  ...state.restTimer,
                  endsAt: state.restTimer.endsAt + seconds * 1000,
                  durationInSeconds:
                    state.restTimer.durationInSeconds + seconds,
                },
              },
            }
          }),
        finishRest: () =>
          set(({ state }) => {
            if (!state.restTimer || !state.session) {
              return {
                state: {
                  ...state,
                  restTimer: null,
                },
              }
            }

            return {
              state: {
                ...state,
                restTimer: null,
                session: {
                  ...state.session,
                  totalRestedTimeInSeconds:
                    state.session.totalRestedTimeInSeconds +
                    getRestedSeconds(state.restTimer, Date.now()),
                },
              },
            }
          }),
        completeRest: () => {
          if (!get().state.restTimer) {
            return
          }

          get().actions.finishRest()

          set(({ state }) => ({
            state: {
              ...state,
              isRestPromptVisible: true,
            },
          }))
        },
        dismissRestPrompt: () =>
          set(({ state }) => ({
            state: {
              ...state,
              isRestPromptVisible: false,
            },
          })),
        goToNextSet: () =>
          set(({ state }) => {
            if (!state.session) {
              return {
                state: {
                  ...state,
                  isRestPromptVisible: false,
                },
              }
            }

            const nextPendingSet = findNextPendingSet(
              state.session,
              state.currentExerciseIndex,
            )

            return {
              state: {
                ...state,
                isRestPromptVisible: false,
                currentExerciseIndex:
                  nextPendingSet?.exerciseIndex ?? state.currentExerciseIndex,
              },
            }
          }),
      },
    }),
    {
      name: WORKOUT_SESSION_STORE_KEY,
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ state }) => ({ state }),
    },
  ),
)
