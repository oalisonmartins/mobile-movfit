import { create } from "zustand"
import { DRAFT_WORKOUT_PLAN_EMPTY_STATE } from "@/constants/workout/plan/draft"
import { WeekDay } from "@/domain/enums/workout"
import { DayDraft } from "@/domain/types/workout-draft"
import { moveItem } from "@/utils/move-item"
import { toDraftWorkoutPlanSnapshot } from "@/utils/workouts/to-draft-workout-plan-snapshot"
import { DraftWorkoutPlanStore } from "./types"

export const useDraftWorkoutPlan = create<DraftWorkoutPlanStore>()(set => {
  const mapDay = (weekDay: WeekDay, update: (day: DayDraft) => DayDraft) =>
    set(({ state }) => ({
      state: {
        ...state,
        days: state.days.map(day =>
          day.weekDay === weekDay ? update(day) : day,
        ),
      },
    }))

  return {
    state: DRAFT_WORKOUT_PLAN_EMPTY_STATE,
    actions: {
      startDraftWorkoutPlan: ({ planId, name, mode, days }) =>
        set({
          state: {
            planId,
            name,
            mode,
            days,
            isStarted: true,
            initialSnapshot: toDraftWorkoutPlanSnapshot({ name, mode, days }),
          },
        }),
      setName: name =>
        set(({ state }) => ({
          state: { ...state, name },
        })),
      setMode: mode =>
        set(({ state }) => ({
          state: { ...state, mode },
        })),
      updateWorkoutDay: (weekDay, patch) =>
        mapDay(weekDay, day => ({
          ...day,
          ...patch,
        })),
      addExercises: (weekDay, exercises) =>
        mapDay(weekDay, day => ({
          ...day,
          exercises: [...day.exercises, ...exercises],
        })),
      updateExercise: ({ weekDay, exerciseKey, patch }) =>
        mapDay(weekDay, day => ({
          ...day,
          exercises: day.exercises.map(exercise =>
            exercise.key === exerciseKey ? { ...exercise, ...patch } : exercise,
          ),
        })),
      removeExercise: (weekDay, exerciseKey) =>
        mapDay(weekDay, day => ({
          ...day,
          exercises: day.exercises.filter(
            exercise => exercise.key !== exerciseKey,
          ),
        })),
      moveExercise: ({ weekDay, from, to }) =>
        mapDay(weekDay, day => ({
          ...day,
          exercises: moveItem({ items: day.exercises, from, to }),
        })),
      resetDraftWorkoutPlan: () =>
        set({
          state: DRAFT_WORKOUT_PLAN_EMPTY_STATE,
        }),
    },
  }
})
