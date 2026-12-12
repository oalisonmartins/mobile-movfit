import * as SecureStore from "expo-secure-store"
import { Platform } from "react-native"
import type { StateStorage } from "zustand/middleware"
import {
  hasMigratedLegacyItem,
  migrateLegacyItem,
} from "./legacy-async-storage-migration"
import { deviceStorage } from "./mmkv-instances"
import { userStateStorage } from "./mmkv-state-storage"

const INVALID_KEY_CHARACTERS = /[^\w.-]/g

const toSecureStoreKey = (name: string) =>
  name.replace(INVALID_KEY_CHARACTERS, "_")

const setSecureItem = async (name: string, value: string) => {
  await SecureStore.setItemAsync(toSecureStoreKey(name), value)
}

const removeSecureItem = async (name: string) => {
  await SecureStore.deleteItemAsync(toSecureStoreKey(name))
}

const INSTALL_MARKER_PREFIX = "@movfit:secure-installed:"

const toInstallMarkerKey = (name: string) => `${INSTALL_MARKER_PREFIX}${name}`

const pendingInstallResets = new Map<string, Promise<void>>()

const runInstallReset = async (name: string) => {
  try {
    await removeSecureItem(name)
    deviceStorage.set(toInstallMarkerKey(name), true)
  } catch {
    return
  }
}

const removeItemFromPreviousInstall = (name: string): Promise<void> => {
  if (deviceStorage.getBoolean(toInstallMarkerKey(name)) === true) {
    return Promise.resolve()
  }

  const pendingReset = pendingInstallResets.get(name) ?? runInstallReset(name)
  pendingInstallResets.set(name, pendingReset)

  return pendingReset
}

const nativeSecureStateStorage: StateStorage<Promise<void>> = {
  getItem: async name => {
    await removeItemFromPreviousInstall(name)

    const value = await SecureStore.getItemAsync(toSecureStoreKey(name))

    if (value !== null || hasMigratedLegacyItem(name)) {
      return value
    }

    return migrateLegacyItem({ name, target: { setItem: setSecureItem } })
  },
  setItem: async (name, value) => {
    try {
      await setSecureItem(name, value)
    } catch (error) {
      await removeSecureItem(name)
      throw error
    }
  },
  removeItem: removeSecureItem,
}

export const secureStateStorage: StateStorage<void | Promise<void>> =
  Platform.OS === "web" ? userStateStorage : nativeSecureStateStorage
