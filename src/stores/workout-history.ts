import AsyncStorage from "@react-native-async-storage/async-storage"
import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"
import type { WorkoutSession } from "@/types/workout-session"

const HISTORY_LIMIT = 200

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
