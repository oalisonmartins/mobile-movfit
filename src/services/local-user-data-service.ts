import AsyncStorage from "@react-native-async-storage/async-storage"
import { authTokensKeys } from "@/constants/auth/tokens-keys"
import { queryClient } from "@/lib/query/client"
import { useClimateLocationStore } from "@/stores/climate-location"
import { useCustomMealTypes } from "@/stores/custom-meal-types"
import { useFirstDayChecklistStore } from "@/stores/first-day-checklist"
import { useMealEntryOrderStore } from "@/stores/meal-entry-order"
import { useNotificationsStore } from "@/stores/notifications"
import { useRecentFoodsStore } from "@/stores/recent-foods"
import { useSession } from "@/stores/session"
import { useStepSyncStore } from "@/stores/step-sync"
import { useWeightReminder } from "@/stores/weight-reminder"
import { useWorkoutSessionStore } from "@/stores/workout"
import { useWorkoutHistoryStore } from "@/stores/workout-history"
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
    useSession.getState().clearSession()
    queryClient.clear()

    resetStore(useClimateLocationStore)
    resetStore(useCustomMealTypes)
    resetStore(useFirstDayChecklistStore)
    resetStore(useMealEntryOrderStore)
    resetStore(useNotificationsStore)
    resetStore(useRecentFoodsStore)
    resetStore(useStepSyncStore)
    resetStore(useWeightReminder)
    resetStore(useWorkoutSessionStore)
    resetStore(useWorkoutHistoryStore)

    await Promise.all([
      AsyncStorage.removeItem(authTokensKeys.accessToken),
      AsyncStorage.removeItem(authTokensKeys.refreshToken),
      weightReminderService.cancel(),
    ])
  },
}
