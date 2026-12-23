import { create } from "zustand"
import { DRAFT_WORKOUT_PLAN_EMPTY_STATE } from "@/presentation/constants/stores/draft-workout-plan"
import { toDraftWorkoutPlanSnapshot } from "@/presentation/helpers/to-draft-workout-plan-snapshot"
import { DraftWorkoutPlanStore } from "@/presentation/types/stores/draft-workout-plan"
import { DayDraft } from "@/shared/contracts/workout"
import { WeekDay } from "@/shared/enums/week-day"
import { moveItem } from "@/shared/helpers/move-item"

export const useDraftWorkoutPlan = create<DraftWorkoutPlanStore>()(set => {
  function mapDay(weekDay: WeekDay, update: (day: DayDraft) => DayDraft) {
    set(({ state }) => {
      return {
        state: {
          ...state,
          days: state.days.map(day => {
            return day.weekDay === weekDay ? update(day) : day
          }),
        },
      }
    })
  }

  return {
    state: DRAFT_WORKOUT_PLAN_EMPTY_STATE,
    actions: {
      startDraftWorkoutPlan: ({ planId, name, mode, days }) => {
        set({
          state: {
            planId,
            name,
            mode,
            days,
            isStarted: true,
            initialSnapshot: toDraftWorkoutPlanSnapshot({ name, mode, days }),
          },
        })
      },
      setName: name => {
        set(({ state }) => {
          return {
            state: { ...state, name },
          }
        })
      },
      setMode: mode => {
        set(({ state }) => {
          return {
            state: { ...state, mode },
          }
        })
      },
      updateWorkoutDay: (weekDay, patch) => {
        mapDay(weekDay, day => {
          return {
            ...day,
            ...patch,
          }
        })
      },
      addExercises: (weekDay, exercises) => {
        mapDay(weekDay, day => {
          return {
            ...day,
            exercises: [...day.exercises, ...exercises],
          }
        })
      },
      updateExercise: ({ weekDay, exerciseKey, patch }) => {
        mapDay(weekDay, day => {
          return {
            ...day,
            exercises: day.exercises.map(exercise => {
              return exercise.key === exerciseKey
                ? { ...exercise, ...patch }
                : exercise
            }),
          }
        })
      },
      removeExercise: (weekDay, exerciseKey) => {
        mapDay(weekDay, day => {
          return {
            ...day,
            exercises: day.exercises.filter(exercise => {
              return exercise.key !== exerciseKey
            }),
          }
        })
      },
      moveExercise: ({ weekDay, from, to }) => {
        mapDay(weekDay, day => {
          return {
            ...day,
            exercises: moveItem({ items: day.exercises, from, to }),
          }
        })
      },
      resetDraftWorkoutPlan: () => {
        set({
          state: DRAFT_WORKOUT_PLAN_EMPTY_STATE,
        })
      },
    },
  }
})
