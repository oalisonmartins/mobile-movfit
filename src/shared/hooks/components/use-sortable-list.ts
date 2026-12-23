import { useContext } from "react"
import { SortableListContext } from "@/shared/components/sortable-list/context"

export function useSortableList() {
  const context = useContext(SortableListContext)

  if (!context) {
    throw new Error("useSortableList must be used within SortableList.Root")
  }

  return context
}
