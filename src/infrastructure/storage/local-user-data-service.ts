import { authTokensKeys } from "@/constants/auth/tokens-keys"
import { queryClient } from "@/infrastructure/lib/query/client"
import {
  clearPersistedQueryCache,
  QUERY_CACHE_STORAGE_KEY,
} from "@/infrastructure/lib/query/persist"
import { reminderService } from "@/infrastructure/notifications/reminder-service"
import { weightReminderService } from "@/infrastructure/notifications/weight-reminder-service"
import { useSession } from "@/presentation/stores/session"
import { removeLegacyItems } from "./legacy-async-storage-migration"
import { userStorage } from "./mmkv-instances"
import { persistedStoreRegistry } from "./persisted-store-registry"

const clearUserData = async () => {
  useSession.getState().actions.clearSession()
  queryClient.clear()

  await persistedStoreRegistry.resetUserData()
  clearPersistedQueryCache()
  userStorage.clearAll()

  await Promise.all([
    removeLegacyItems([
      authTokensKeys.accessToken,
      authTokensKeys.refreshToken,
      QUERY_CACHE_STORAGE_KEY,
      ...persistedStoreRegistry.listUserDataNames(),
    ]),
    weightReminderService.cancel(),
    reminderService.cancelAll(),
  ])
}

let isClearing = false
let pendingClear: Promise<void> | null = null

const runClear = async () => {
  try {
    await clearUserData()
  } finally {
    isClearing = false
    pendingClear = null
  }
}

const clearAfterSessionEnd = async () => {
  try {
    await localUserDataService.clear()
  } catch {
    return
  }
}

export const localUserDataService = {
  clear: (): Promise<void> => {
    if (pendingClear) {
      return pendingClear
    }

    isClearing = true
    pendingClear = runClear()

    return pendingClear
  },
  waitForClear: async (): Promise<void> => {
    if (!pendingClear) {
      return
    }

    try {
      await pendingClear
    } catch {
      return
    }
  },
  clearOnSessionEnd: (): (() => void) =>
    useSession.subscribe(({ state }, previous) => {
      if (!isClearing && previous.state.tokens && !state.tokens) {
        void clearAfterSessionEnd()
      }
    }),
}
