import AsyncStorage from "@react-native-async-storage/async-storage"
import { deviceStorage } from "./mmkv-instances"

const MIGRATION_MARKER_PREFIX = "@movfit:legacy-migrated:"

interface LegacyMigrationTarget {
  setItem: (name: string, value: string) => void | Promise<void>
}

interface MigrateLegacyItemInput {
  name: string
  target: LegacyMigrationTarget
}

const pendingMigrations = new Map<string, Promise<string | null>>()

const toMarkerKey = (name: string) => `${MIGRATION_MARKER_PREFIX}${name}`

export const hasMigratedLegacyItem = (name: string): boolean =>
  deviceStorage.getBoolean(toMarkerKey(name)) === true

const removeCopiedLegacyItem = async (name: string) => {
  try {
    await AsyncStorage.removeItem(name)
  } catch {
    return
  }
}

const runMigration = async ({
  name,
  target,
}: MigrateLegacyItemInput): Promise<string | null> => {
  let legacyValue: string | null = null

  try {
    legacyValue = await AsyncStorage.getItem(name)

    if (legacyValue !== null) {
      await target.setItem(name, legacyValue)
    }

    deviceStorage.set(toMarkerKey(name), true)
  } catch {
    return legacyValue
  } finally {
    pendingMigrations.delete(name)
  }

  if (legacyValue !== null) {
    await removeCopiedLegacyItem(name)
  }

  return legacyValue
}

export const migrateLegacyItem = (
  input: MigrateLegacyItemInput,
): Promise<string | null> => {
  const pendingMigration = pendingMigrations.get(input.name)

  if (pendingMigration) {
    return pendingMigration
  }

  const migration = runMigration(input)
  pendingMigrations.set(input.name, migration)

  return migration
}

export const removeLegacyItems = async (names: string[]): Promise<void> => {
  await AsyncStorage.multiRemove(names)
}
