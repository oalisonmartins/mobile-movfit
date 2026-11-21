import type { NutritionEntry } from "@/types/nutrition-entry"

export const sortEntriesByOrder = (
  entries: NutritionEntry[],
  entryIds: string[] | undefined,
) => {
  if (!entryIds?.length) return entries

  const positionById = new Map(
    entryIds.map((entryId, position) => [entryId, position]),
  )
  const ordered = entries
    .filter(entry => positionById.has(entry.id))
    .sort(
      (first, second) =>
        (positionById.get(first.id) ?? 0) - (positionById.get(second.id) ?? 0),
    )
  const unordered = entries.filter(entry => !positionById.has(entry.id))

  return [...ordered, ...unordered]
}
