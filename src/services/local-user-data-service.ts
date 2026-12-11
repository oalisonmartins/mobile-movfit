import AsyncStorage from "@react-native-async-storage/async-storage"
import { authTokensKeys } from "@/constants/auth/tokens-keys"
import { queryClient } from "@/lib/query/client"
import { clearPersistedQueryCache } from "@/lib/query/persist"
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
  persist: {
    hasHydrated: () => boolean
    rehydrate: () => Promise<void> | void
  }
}

// Resetting before the store finishes loading from disk would let the old data load back over it.
// rehydrate settles even when loading fails (onFinishHydration would never fire) and supersedes the load in flight.
const resetStore = async <State>(store: ResettableStore<State>) => {
  if (!store.persist.hasHydrated()) await store.persist.rehydrate()
  store.setState(store.getInitialState(), true)
}

const clearUserData = async () => {
  useSession.getState().actions.clearSession()
  queryClient.clear()

  await Promise.all([
    resetStore(useClimateLocation),
    resetStore(useCustomMealType),
    resetStore(useFirstDayChecklist),
    resetStore(useMealEntryOrder),
    resetStore(useNotifications),
    resetStore(useRecentFoods),
    resetStore(useStepSync),
    resetStore(useWeightReminder),
    resetStore(useWorkoutSession),
    resetStore(useWorkoutHistory),
  ])

  await Promise.all([
    AsyncStorage.removeItem(authTokensKeys.accessToken),
    AsyncStorage.removeItem(authTokensKeys.refreshToken),
    weightReminderService.cancel(),
    reminderService.cancelAll(),
    clearPersistedQueryCache(),
  ])
}

// isClearing is set before clearSession runs synchronously, so the session subscription skips the drop clear itself causes.
let isClearing = false
let pendingClear: Promise<void> | null = null

export const localUserDataService = {
  clear: () => {
    if (pendingClear) return pendingClear

    isClearing = true
    pendingClear = clearUserData().finally(() => {
      isClearing = false
      pendingClear = null
    })

    return pendingClear
  },
  // A sign-in during a logout cleanup would have its new tokens and reminders wiped by the rest of it.
  waitForClear: () => pendingClear?.catch(() => undefined),
  // A rejected refresh only clears the tokens; everything tied to that user must go too.
  clearOnSessionEnd: () =>
    useSession.subscribe(({ state }, previous) => {
      if (!isClearing && previous.state.tokens && !state.tokens) {
        localUserDataService.clear().catch(() => undefined)
      }
    }),
}
