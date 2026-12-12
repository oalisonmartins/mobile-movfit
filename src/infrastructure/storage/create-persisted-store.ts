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
import { deviceStateStorage, userStateStorage } from "./mmkv-state-storage"
import { persistedStoreRegistry } from "./persisted-store-registry"
import { secureStateStorage } from "./secure-state-storage"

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

const selectStateStorage = ({
  isUserData,
  isSecure,
}: SelectStateStorageInput): StateStorage<void | Promise<void>> => {
  if (isSecure) {
    return secureStateStorage
  }

  return isUserData ? userStateStorage : deviceStateStorage
}

export const createPersistedStore =
  <State>() =>
  <PersistedState>(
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
        storage: createJSONStorage<PersistedState>(() => stateStorage),
      }),
    )

    persistedStoreRegistry.register({
      name: options.name,
      isUserData,
      hasHydrated: store.persist.hasHydrated,
      rehydrate: async () => {
        await store.persist.rehydrate()
      },
      reset: () => store.setState(store.getInitialState(), true),
    })

    return store
  }
