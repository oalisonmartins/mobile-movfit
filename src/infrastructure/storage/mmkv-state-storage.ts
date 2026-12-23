import type { MMKV } from "react-native-mmkv"
import type { StateStorage } from "zustand/middleware"
import {
  hasMigratedLegacyItem,
  migrateLegacyItem,
} from "./legacy-async-storage-migration"
import { deviceStorage, userStorage } from "./mmkv-instances"

interface ReadLegacyFirstInput {
  storage: MMKV
  name: string
  setItem: (name: string, value: string) => void
}

async function readLegacyFirst({
  storage,
  name,
  setItem,
}: ReadLegacyFirstInput): Promise<string | null> {
  const legacyValue = await migrateLegacyItem({ name, target: { setItem } })

  return legacyValue ?? storage.getString(name) ?? null
}

function createMMKVStateStorage(storage: MMKV): StateStorage<void> {
  function setItem(name: string, value: string) {
    storage.set(name, value)
  }

  return {
    getItem: name => {
      if (hasMigratedLegacyItem(name)) {
        return storage.getString(name) ?? null
      }

      return readLegacyFirst({ storage, name, setItem })
    },
    setItem,
    removeItem: name => {
      storage.remove(name)
    },
  }
}

export const deviceStateStorage: StateStorage<void> =
  createMMKVStateStorage(deviceStorage)

export const userStateStorage: StateStorage<void> =
  createMMKVStateStorage(userStorage)
