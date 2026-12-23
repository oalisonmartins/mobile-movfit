import type { NutritionEntry } from "@/shared/types/nutrition-entry"

export function sortEntriesByOrder(
  entries: NutritionEntry[],
  entryIds: string[] | undefined,
) {
  if (!entryIds?.length) {
    return entries
  }

  const positionById = new Map(
    entryIds.map((entryId, position) => {
      return [entryId, position]
    }),
  )

  const orderedEntries = entries
    .filter(entry => {
      return positionById.has(entry.id)
    })
    .sort((a, b) => {
      return (positionById.get(a.id) ?? 0) - (positionById.get(b.id) ?? 0)
    })
  const unorderedEntries = entries.filter(entry => {
    return !positionById.has(entry.id)
  })

  return [...orderedEntries, ...unorderedEntries]
}
