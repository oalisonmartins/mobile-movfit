import { useContext } from "react"
import { EmptyStateContext } from "@/shared/components/empty-state/context"

export function useEmptyStateAlignment() {
  const alignment = useContext(EmptyStateContext)

  if (!alignment) {
    throw new Error("EmptyState parts must be rendered inside EmptyState.Root")
  }

  return alignment
}
