import { uuid } from "expo"
import {
  EMPTY_WORKOUT_SESSION_STATE,
  WORKOUT_SESSION_STORE_KEY,
} from "@/application/constants/stores/workout-session"
import { createSessionSet } from "@/application/helpers/workouts/sessions/create-session-set"
import { getMovedIndex } from "@/application/helpers/workouts/sessions/get-moved-index"
import { createPersistedStore } from "@/application/storage/create-persisted-store"
import { WorkoutSessionStore } from "@/application/types/stores/workout-session"
import { findNextPendingSet } from "@/domain/helpers/workouts/sessions/find-next-pending-set"
import { getRestedSeconds } from "@/domain/helpers/workouts/sessions/get-rested-seconds"
import { toCompletedSession } from "@/domain/helpers/workouts/sessions/to-completed-session"
import { updateExercise } from "@/domain/helpers/workouts/sessions/update-exercise"
import { moveItem } from "@/shared/helpers/move-item"

export const useWorkoutSession = createPersistedStore<WorkoutSessionStore>()(
  (set, get) => {
    return {
      state: EMPTY_WORKOUT_SESSION_STATE,
      actions: {
        startSession: session => {
          return set({
            state: {
              ...EMPTY_WORKOUT_SESSION_STATE,
              session,
            },
          })
        },
        finishSession: () => {
          get().actions.finishRest()

          const { session } = get().state

          if (!session) {
            return null
          }

          const completedSession = toCompletedSession(session)

          set({ state: EMPTY_WORKOUT_SESSION_STATE })

          return completedSession
        },
        discardSession: () => {
          return set({ state: EMPTY_WORKOUT_SESSION_STATE })
        },
        goToExercise: exerciseIndex => {
          return set(({ state }) => {
            return {
              state: { ...state, currentExerciseIndex: exerciseIndex },
            }
          })
        },
        moveExercise: move => {
          return set(({ state }) => {
            if (!state.session) {
              return { state }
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
          })
        },
        addSet: exerciseIndex => {
          return set(({ state }) => {
            if (!state.session) {
              return { state }
            }

            return {
              state: {
                ...state,
                session: updateExercise({
                  session: state.session,
                  exerciseIndex,
                  update: exercise => {
                    return {
                      ...exercise,
                      sets: [
                        ...exercise.sets,
                        createSessionSet({ typeId: uuid.v4() }),
                      ],
                    }
                  },
                }),
              },
            }
          })
        },
        updateSet: ({ exerciseIndex, setId, patch }) => {
          return set(({ state }) => {
            if (!state.session) {
              return { state }
            }

            return {
              state: {
                ...state,
                session: updateExercise({
                  session: state.session,
                  exerciseIndex,
                  update: exercise => {
                    return {
                      ...exercise,
                      sets: exercise.sets.map(workoutSet => {
                        return workoutSet.id === setId
                          ? { ...workoutSet, ...patch }
                          : workoutSet
                      }),
                    }
                  },
                }),
              },
            }
          })
        },
        removeSet: ({ exerciseIndex, setId }) => {
          return set(({ state }) => {
            if (!state.session) {
              return { state }
            }

            return {
              state: {
                ...state,
                session: updateExercise({
                  session: state.session,
                  exerciseIndex,
                  update: exercise => {
                    return {
                      ...exercise,
                      sets: exercise.sets.filter(workoutSet => {
                        return workoutSet.id !== setId
                      }),
                    }
                  },
                }),
              },
            }
          })
        },
        moveSet: ({ exerciseIndex, from, to }) => {
          return set(({ state }) => {
            if (!state.session) {
              return { state }
            }

            return {
              state: {
                ...state,
                session: updateExercise({
                  session: state.session,
                  exerciseIndex,
                  update: exercise => {
                    return {
                      ...exercise,
                      sets: moveItem({ items: exercise.sets, from, to }),
                    }
                  },
                }),
              },
            }
          })
        },
        startRest: durationInSeconds => {
          get().actions.finishRest()

          const now = Date.now()

          set(({ state }) => {
            return {
              state: {
                ...state,
                isRestPromptVisible: false,
                restTimer: {
                  startedAt: now,
                  endsAt: now + durationInSeconds * 1000,
                  durationInSeconds,
                },
              },
            }
          })
        },
        extendRest: seconds => {
          return set(({ state }) => {
            if (!state.restTimer) {
              return { state }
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
          })
        },
        finishRest: () => {
          return set(({ state }) => {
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
          })
        },
        completeRest: () => {
          const restTimer = get().state.restTimer

          if (!restTimer) {
            return
          }

          get().actions.finishRest()

          set(({ state }) => {
            return {
              state: {
                ...state,
                isRestPromptVisible: true,
              },
            }
          })
        },
        dismissRestPrompt: () => {
          return set(({ state }) => {
            return {
              state: {
                ...state,
                isRestPromptVisible: false,
              },
            }
          })
        },
        goToNextSet: () => {
          return set(({ state }) => {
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
          })
        },
      },
    }
  },
  {
    name: WORKOUT_SESSION_STORE_KEY,
    isUserData: true,
    partialize: ({ state }) => {
      return { state }
    },
  },
)
