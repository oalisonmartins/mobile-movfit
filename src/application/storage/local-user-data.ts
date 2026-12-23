import { queryClient } from "@/application/lib/query/client"
import {
  clearPersistedQueryCache,
  QUERY_CACHE_STORAGE_KEY,
} from "@/application/lib/query/persist"
import { reminderScheduler } from "@/application/notifications/reminder"
import { weightReminderScheduler } from "@/application/notifications/weight-reminder"
import { persistedStoreRegistry } from "@/application/storage/persisted-store-registry"
import { useSession } from "@/application/stores/session"
import { authTokensKeys } from "@/infrastructure/constants/auth/tokens-keys"
import { removeLegacyItems } from "@/infrastructure/storage/legacy-async-storage-migration"
import { userStorage } from "@/infrastructure/storage/mmkv-instances"

async function clearUserData() {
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
    weightReminderScheduler.cancel(),
    reminderScheduler.cancelAll(),
  ])
}

let isClearing = false
let pendingClear: Promise<void> | null = null

async function runClear() {
  try {
    await clearUserData()
  } finally {
    isClearing = false
    pendingClear = null
  }
}

async function clearAfterSessionEnd() {
  try {
    await localUserData.clear()
  } catch {
    return
  }
}

export const localUserData = {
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
  clearOnSessionEnd: (): (() => void) => {
    return useSession.subscribe(({ state }, previous) => {
      if (!isClearing && previous.state.tokens && !state.tokens) {
        void clearAfterSessionEnd()
      }
    })
  },
}
