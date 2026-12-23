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

function toSecureStoreKey(name: string) {
  return name.replace(INVALID_KEY_CHARACTERS, "_")
}

async function setSecureItem(name: string, value: string) {
  await SecureStore.setItemAsync(toSecureStoreKey(name), value)
}

async function removeSecureItem(name: string) {
  await SecureStore.deleteItemAsync(toSecureStoreKey(name))
}

const INSTALL_MARKER_PREFIX = "@movfit:secure-installed:"

function toInstallMarkerKey(name: string) {
  return `${INSTALL_MARKER_PREFIX}${name}`
}

const pendingInstallResets = new Map<string, Promise<void>>()

async function runInstallReset(name: string) {
  try {
    await removeSecureItem(name)
    deviceStorage.set(toInstallMarkerKey(name), true)
  } catch {
    return
  }
}

function removeItemFromPreviousInstall(name: string): Promise<void> {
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
