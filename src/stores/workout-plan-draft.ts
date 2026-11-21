import { create } from "zustand"
import type { WeekDay, WorkoutPlanMode } from "@/enums/workout"
import type { DayDraft, ExerciseDraft } from "@/types/workout-draft"
import { moveItem } from "@/utils/move-item"

interface StartDraftInput {
  planId: string | null
  name: string
  mode: WorkoutPlanMode
  days: DayDraft[]
  isSuggested: boolean
}

interface UpdateExerciseInput {
  weekDay: WeekDay
  exerciseKey: string
  patch: Partial<ExerciseDraft>
}

interface MoveExerciseInput {
  weekDay: WeekDay
  from: number
  to: number
}

interface WorkoutPlanDraftState {
  planId: string | null
  name: string
  mode: WorkoutPlanMode
  days: DayDraft[]
  isSuggested: boolean
  isStarted: boolean
  initialSnapshot: string
  start: (input: StartDraftInput) => void
  setName: (name: string) => void
  setMode: (mode: WorkoutPlanMode) => void
  updateDay: (weekDay: WeekDay, patch: Partial<DayDraft>) => void
  addExercises: (weekDay: WeekDay, exercises: ExerciseDraft[]) => void
  updateExercise: (input: UpdateExerciseInput) => void
  removeExercise: (weekDay: WeekDay, exerciseKey: string) => void
  moveExercise: (input: MoveExerciseInput) => void
  reset: () => void
}

type DraftData = Pick<
  WorkoutPlanDraftState,
  | "planId"
  | "name"
  | "mode"
  | "days"
  | "isSuggested"
  | "isStarted"
  | "initialSnapshot"
>

const INITIAL_STATE: DraftData = {
  planId: null,
  name: "",
  mode: "BASIC",
  days: [],
  isSuggested: false,
  isStarted: false,
  initialSnapshot: "",
}

export const toDraftSnapshot = ({
  name,
  mode,
  days,
}: Pick<WorkoutPlanDraftState, "name" | "mode" | "days">) =>
  JSON.stringify({ name, mode, days })

export const useWorkoutPlanDraftStore = create<WorkoutPlanDraftState>()(set => {
  const mapDay = (weekDay: WeekDay, update: (day: DayDraft) => DayDraft) =>
    set(state => ({
      days: state.days.map(day =>
        day.weekDay === weekDay ? update(day) : day,
      ),
    }))

  return {
    ...INITIAL_STATE,
    start: ({ planId, name, mode, days, isSuggested }) =>
      set({
        planId,
        name,
        mode,
        days,
        isSuggested,
        isStarted: true,
        initialSnapshot: toDraftSnapshot({ name, mode, days }),
      }),
    setName: name => set({ name }),
    setMode: mode => set({ mode }),
    updateDay: (weekDay, patch) =>
      mapDay(weekDay, day => ({ ...day, ...patch })),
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
    reset: () => set(INITIAL_STATE),
  }
})
