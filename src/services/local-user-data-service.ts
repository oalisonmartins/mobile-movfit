import AsyncStorage from "@react-native-async-storage/async-storage"
import { authTokensKeys } from "@/constants/auth/tokens-keys"
import { queryClient } from "@/lib/query/client"
import { useClimateLocation } from "@/stores/climate-location"
import { useCustomMealType } from "@/stores/custom-meal-type"
import { useFirstDayChecklist } from "@/stores/first-day-checklist"
import { useMealEntryOrder } from "@/stores/meal-entry-order"
import { useNotifications } from "@/stores/notifications"
import { useRecentFoods } from "@/stores/recent-foods"
import { useSession } from "@/stores/session"
import { useStepSync } from "@/stores/step-sync"
import { useWeightReminder } from "@/stores/weight-reminder"
import { useWorkoutHistory } from "@/stores/workout-history"
import { useWorkoutSession } from "@/stores/workout-session"
import { reminderService } from "./reminder-service"
import { weightReminderService } from "./weight-reminder-service"

interface ResettableStore<State> {
  getInitialState: () => State
  setState: (state: State, replace: true) => void
}

const resetStore = <State>(store: ResettableStore<State>) => {
  store.setState(store.getInitialState(), true)
}

export const localUserDataService = {
  clear: async () => {
    useSession.getState().actions.clearSession()
    queryClient.clear()

    resetStore(useClimateLocation)
    resetStore(useCustomMealType)
    resetStore(useFirstDayChecklist)
    resetStore(useMealEntryOrder)
    resetStore(useNotifications)
    resetStore(useRecentFoods)
    resetStore(useStepSync)
    resetStore(useWeightReminder)
    resetStore(useWorkoutSession)
    resetStore(useWorkoutHistory)

    await Promise.all([
      AsyncStorage.removeItem(authTokensKeys.accessToken),
      AsyncStorage.removeItem(authTokensKeys.refreshToken),
      weightReminderService.cancel(),
      reminderService.cancelAll(),
    ])
  },
}
