import { createContext, useContext } from "react"

export type EmptyStateAlignment = "start" | "center"

export const EmptyStateContext = createContext<EmptyStateAlignment | null>(null)

export const useEmptyStateAlignment = () => {
  const alignment = useContext(EmptyStateContext)

  if (!alignment) {
    throw new Error("EmptyState parts must be rendered inside EmptyState.Root")
  }

  return alignment
}
