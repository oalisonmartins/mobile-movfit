import {
  create,
  type Mutate,
  type StateCreator,
  type StoreApi,
  type UseBoundStore,
} from "zustand"
import {
  createJSONStorage,
  type PersistOptions,
  persist,
  type StateStorage,
} from "zustand/middleware"
import {
  deviceStateStorage,
  userStateStorage,
} from "@/infrastructure/storage/mmkv-state-storage"
import { secureStateStorage } from "@/infrastructure/storage/secure-state-storage"
import { persistedStoreRegistry } from "./persisted-store-registry"

export type PersistedStore<State, PersistedState> = UseBoundStore<
  Mutate<StoreApi<State>, [["zustand/persist", PersistedState]]>
>

export interface PersistedStoreOptions<State, PersistedState>
  extends Omit<PersistOptions<State, PersistedState>, "name" | "storage"> {
  name: string
  isUserData: boolean
  isSecure?: boolean
}

interface SelectStateStorageInput {
  isUserData: boolean
  isSecure: boolean
}

function selectStateStorage({
  isUserData,
  isSecure,
}: SelectStateStorageInput): StateStorage<void | Promise<void>> {
  if (isSecure) {
    return secureStateStorage
  }

  return isUserData ? userStateStorage : deviceStateStorage
}

export function createPersistedStore<State>() {
  return <PersistedState>(
    initializer: StateCreator<State, [["zustand/persist", unknown]], []>,
    {
      isUserData,
      isSecure = false,
      ...options
    }: PersistedStoreOptions<State, PersistedState>,
  ): PersistedStore<State, PersistedState> => {
    const stateStorage = selectStateStorage({ isUserData, isSecure })
    const store = create<State>()(
      persist(initializer, {
        ...options,
        storage: createJSONStorage<PersistedState>(() => {
          return stateStorage
        }),
      }),
    )

    persistedStoreRegistry.register({
      name: options.name,
      isUserData,
      hasHydrated: store.persist.hasHydrated,
      rehydrate: async () => {
        await store.persist.rehydrate()
      },
      reset: () => {
        return store.setState(store.getInitialState(), true)
      },
    })

    return store
  }
}
