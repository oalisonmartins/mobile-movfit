import {
  defaultShouldDehydrateQuery,
  dehydrate,
  hydrate,
  type Query,
} from "@tanstack/react-query"
import { userStateStorage } from "@/infrastructure/storage/mmkv-state-storage"
import { queryClient } from "./client"
import { keys } from "./keys"

export const QUERY_CACHE_STORAGE_KEY = "query-cache"
const MAX_AGE_IN_MS = 1000 * 60 * 60 * 24
const SAVE_DELAY_IN_MS = 1000

// JSON turns Date into a string, so Dates are tagged on save and rebuilt on restore.
const DATE_TAG = "__date"

function replaceDate(
  this: Record<string, unknown>,
  key: string,
  value: unknown,
) {
  const original = this[key]

  return original instanceof Date
    ? { [DATE_TAG]: original.toISOString() }
    : value
}

const reviveDate = (_key: string, value: unknown) =>
  value !== null && typeof value === "object" && DATE_TAG in value
    ? new Date(String(value[DATE_TAG]))
    : value

// Search results and previews are one-off lookups: saving them only grows the stored cache.
const isOneOffLookup = ({ queryKey }: Query) => {
  const [root, scope] = queryKey

  return (
    root === keys.foods.search("")[0] ||
    (root === keys.exercises.all()[0] && scope === "search") ||
    (root === keys.diets.all()[0] && scope === "portions")
  )
}

const shouldPersistQuery = (query: Query) =>
  defaultShouldDehydrateQuery(query) && !isOneOffLookup(query)

let saveTimeout: ReturnType<typeof setTimeout> | undefined
let unsubscribe: (() => void) | undefined

const saveQueryCache = () => {
  clearTimeout(saveTimeout)
  saveTimeout = setTimeout(() => {
    const state = dehydrate(queryClient, {
      shouldDehydrateQuery: shouldPersistQuery,
      shouldDehydrateMutation: () => false,
    })

    try {
      userStateStorage.setItem(
        QUERY_CACHE_STORAGE_KEY,
        JSON.stringify({ savedAt: Date.now(), state }, replaceDate),
      )
    } catch {
      clearPersistedQueryCache()
    }
  }, SAVE_DELAY_IN_MS)
}

export const clearPersistedQueryCache = (): void => {
  clearTimeout(saveTimeout)
  userStateStorage.removeItem(QUERY_CACHE_STORAGE_KEY)
}

// Shows the last known data instantly on startup, and keeps the cache on disk as it changes.
export const restorePersistedQueryCache = async () => {
  try {
    const stored = await userStateStorage.getItem(QUERY_CACHE_STORAGE_KEY)
    const { savedAt, state } = stored ? JSON.parse(stored, reviveDate) : {}

    if (state && Date.now() - savedAt < MAX_AGE_IN_MS) {
      hydrate(queryClient, state)
    }
  } catch {
    clearPersistedQueryCache()
  }

  unsubscribe?.()
  unsubscribe = queryClient.getQueryCache().subscribe(saveQueryCache)
}
