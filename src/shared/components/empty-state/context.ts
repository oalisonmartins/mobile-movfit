import { createContext } from "react"

export type EmptyStateAlignment = "start" | "center"

export const EmptyStateContext = createContext<EmptyStateAlignment | null>(null)
