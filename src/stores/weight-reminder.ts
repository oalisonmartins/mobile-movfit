import AsyncStorage from "@react-native-async-storage/async-storage"
import { useEffect, useState } from "react"
import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"
import { WeekDay } from "@/enums/workout"

export interface WeightReminder {
  enabled: boolean
  days: number[]
  time: string
}

export type ReminderConfig = {
  isAllowed: boolean
  allowedWeekDays: WeekDay[]
  allowedTimeInSeconds: number
}

interface WeightReminderState {
  config: ReminderConfig
  setConfig: (config: ReminderConfig) => void
}

export const useWeightReminder = create<WeightReminderState>()(
  persist(
    set => ({
      config: {
        isAllowed: false,
        allowedWeekDays: ["MONDAY"],
        allowedTimeInSeconds: 7 * 3600 + 0 * 60,
      },
      setConfig: config => set({ config }),
    }),
    {
      name: "movfit:weight-reminder",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
)

export const useWeightReminderHydrated = () => {
  const [isHydrated, setIsHydrated] = useState(
    useWeightReminder.persist.hasHydrated(),
  )

  useEffect(
    () =>
      useWeightReminder.persist.onFinishHydration(() => setIsHydrated(true)),
    [],
  )

  return isHydrated
}
