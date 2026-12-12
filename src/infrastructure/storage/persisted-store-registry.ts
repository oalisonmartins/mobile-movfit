export interface PersistedStoreEntry {
  name: string
  isUserData: boolean
  hasHydrated: () => boolean
  rehydrate: () => Promise<void>
  reset: () => void
}

const entries = new Map<string, PersistedStoreEntry>()

const hydrateEntry = async (entry: PersistedStoreEntry) => {
  if (!entry.hasHydrated()) {
    await entry.rehydrate()
  }
}

const listUserDataEntries = () =>
  [...entries.values()].filter(entry => entry.isUserData)

export const persistedStoreRegistry = {
  register: (entry: PersistedStoreEntry): void => {
    entries.set(entry.name, entry)
  },
  hydrateAll: async (): Promise<void> => {
    await Promise.all([...entries.values()].map(hydrateEntry))
  },
  resetUserData: async (): Promise<void> => {
    await Promise.all(
      listUserDataEntries().map(async entry => {
        await hydrateEntry(entry)
        entry.reset()
      }),
    )
  },
  listUserDataNames: (): string[] =>
    listUserDataEntries().map(entry => entry.name),
}
