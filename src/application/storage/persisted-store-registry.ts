export interface PersistedStoreEntry {
  name: string
  isUserData: boolean
  hasHydrated: () => boolean
  rehydrate: () => Promise<void>
  reset: () => void
}

const entries = new Map<string, PersistedStoreEntry>()

async function hydrateEntry(entry: PersistedStoreEntry) {
  if (!entry.hasHydrated()) {
    await entry.rehydrate()
  }
}

function listUserDataEntries() {
  return [...entries.values()].filter(entry => {
    return entry.isUserData
  })
}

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
  listUserDataNames: (): string[] => {
    return listUserDataEntries().map(entry => {
      return entry.name
    })
  },
}
