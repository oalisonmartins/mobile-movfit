import AsyncStorage from "@react-native-async-storage/async-storage"
import { useEffect, useState } from "react"
import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"

import type { WorkoutHistoryItem } from "@/types/workout"

interface HistoryState {
  history: WorkoutHistoryItem[]
  add: (item: WorkoutHistoryItem) => void
}

export const useWorkoutHistoryStore = create<HistoryState>()(
  persist(
    set => ({
      history: [],
      add: item => set(s => ({ history: [item, ...s.history].slice(0, 100) })),
    }),
    { name: "movfit:workout-history", storage: createJSONStorage(() => AsyncStorage) },
  ),
)

export interface WorkoutRun {
  workoutDayId: string
  exerciseIndex: number
  doneSets: Record<string, boolean[]>
  startedAt: number
  restEndsAt: number | null
}

interface RunState {
  run: WorkoutRun | null
  start: (workoutDayId: string) => void
  update: (patch: Partial<WorkoutRun>) => void
  clear: () => void
}

export const useWorkoutRunStore = create<RunState>()(
  persist(
    set => ({
      run: null,
      start: workoutDayId =>
        set({ run: { workoutDayId, exerciseIndex: 0, doneSets: {}, startedAt: Date.now(), restEndsAt: null } }),
      update: patch => set(s => (s.run ? { run: { ...s.run, ...patch } } : s)),
      clear: () => set({ run: null }),
    }),
    { name: "movfit:workout-run", storage: createJSONStorage(() => AsyncStorage) },
  ),
)

export const useRunHydrated = () => {
  const [hydrated, setHydrated] = useState(useWorkoutRunStore.persist.hasHydrated())
  useEffect(() => useWorkoutRunStore.persist.onFinishHydration(() => setHydrated(true)), [])
  return hydrated
}
