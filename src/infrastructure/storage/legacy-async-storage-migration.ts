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

function toMarkerKey(name: string) {
  return `${MIGRATION_MARKER_PREFIX}${name}`
}

export function hasMigratedLegacyItem(name: string): boolean {
  return deviceStorage.getBoolean(toMarkerKey(name)) === true
}

async function removeCopiedLegacyItem(name: string) {
  try {
    await AsyncStorage.removeItem(name)
  } catch {
    return
  }
}

async function runMigration({
  name,
  target,
}: MigrateLegacyItemInput): Promise<string | null> {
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

export function migrateLegacyItem(
  input: MigrateLegacyItemInput,
): Promise<string | null> {
  const pendingMigration = pendingMigrations.get(input.name)

  if (pendingMigration) {
    return pendingMigration
  }

  const migration = runMigration(input)
  pendingMigrations.set(input.name, migration)

  return migration
}

export async function removeLegacyItems(names: string[]): Promise<void> {
  await AsyncStorage.multiRemove(names)
}
