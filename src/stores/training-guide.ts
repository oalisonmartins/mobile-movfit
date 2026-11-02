import AsyncStorage from "@react-native-async-storage/async-storage"
import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"

interface TrainingGuideState {
  hasSeenGuide: boolean
  hasHydrated: boolean
  markGuideAsSeen: () => void
  setHasHydrated: (hasHydrated: boolean) => void
}

export const useTrainingGuideStore = create<TrainingGuideState>()(
  persist(
    set => ({
      hasSeenGuide: false,
      hasHydrated: false,
      markGuideAsSeen: () => set({ hasSeenGuide: true }),
      setHasHydrated: hasHydrated => set({ hasHydrated }),
    }),
    {
      name: "movfit:training-guide",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: state => ({ hasSeenGuide: state.hasSeenGuide }),
      onRehydrateStorage: () => state => state?.setHasHydrated(true),
    },
  ),
)
