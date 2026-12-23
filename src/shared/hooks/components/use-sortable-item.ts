import { useContext } from "react"
import { SortableItemContext } from "@/shared/components/sortable-list/context"

export function useSortableItem() {
  const context = useContext(SortableItemContext)

  if (!context) {
    throw new Error("useSortableItem must be used within SortableList.Item")
  }

  return context
}
