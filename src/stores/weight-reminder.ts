import AsyncStorage from "@react-native-async-storage/async-storage"
import { useEffect, useState } from "react"
import { z } from "zod"
import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"
import { WEIGHT_REMINDER_TIME_IN_SECONDS } from "@/constants/notifications"
import { WEEK_DAYS, type WeekDay } from "@/enums/workout"
import { getNextWeekDayOccurrence } from "@/utils/dates/get-next-week-day-occurrence"
import { toApiDate } from "@/utils/dates/to-api-date"

export interface WeightReminderSettings {
  isEnabled: boolean
  weekDay: WeekDay
  startsOn: string | null
}

interface WeightReminderState {
  settings: WeightReminderSettings
  setSettings: (settings: WeightReminderSettings) => void
}

const DEFAULT_SETTINGS: WeightReminderSettings = {
  isEnabled: false,
  weekDay: "MONDAY",
  startsOn: null,
}

const legacyStateSchema = z.object({
  config: z.object({
    isAllowed: z.boolean(),
    allowedWeekDays: z.array(z.enum(WEEK_DAYS)),
  }),
})

export const getWeightReminderStart = (weekDay: WeekDay) =>
  toApiDate(
    getNextWeekDayOccurrence({
      weekDay,
      timeInSeconds: WEIGHT_REMINDER_TIME_IN_SECONDS,
    }),
  )

const migrateLegacyState = (persistedState: unknown) => {
  const legacy = legacyStateSchema.safeParse(persistedState)

  if (!legacy.success) return { settings: DEFAULT_SETTINGS }

  const { isAllowed, allowedWeekDays } = legacy.data.config
  const weekDay = allowedWeekDays[0] ?? DEFAULT_SETTINGS.weekDay

  return {
    settings: {
      isEnabled: isAllowed && allowedWeekDays.length > 0,
      weekDay,
      startsOn: getWeightReminderStart(weekDay),
    },
  }
}

export const useWeightReminder = create<WeightReminderState>()(
  persist(
    set => ({
      settings: DEFAULT_SETTINGS,
      setSettings: settings => set({ settings }),
    }),
    {
      name: "movfit:weight-reminder",
      version: 1,
      storage: createJSONStorage(() => AsyncStorage),
      partialize: state => ({ settings: state.settings }),
      migrate: migrateLegacyState,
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
