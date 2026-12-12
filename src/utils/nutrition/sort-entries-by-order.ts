import type { NutritionEntry } from "@/domain/types/nutrition-entry"

export const sortEntriesByOrder = (
  entries: NutritionEntry[],
  entryIds: string[] | undefined,
) => {
  if (!entryIds?.length) {
    return entries
  }

  const positionById = new Map(
    entryIds.map((entryId, position) => [entryId, position]),
  )

  const orderedEntries = entries
    .filter(entry => positionById.has(entry.id))
    .sort(
      (a, b) => (positionById.get(a.id) ?? 0) - (positionById.get(b.id) ?? 0),
    )
  const unorderedEntries = entries.filter(entry => !positionById.has(entry.id))

  return [...orderedEntries, ...unorderedEntries]
}
