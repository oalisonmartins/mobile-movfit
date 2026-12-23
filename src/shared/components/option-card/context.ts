import { createContext } from "react"

export type OptionCardLayout = "tile" | "compact" | "row"

interface OptionCardContextValue {
  isSelected: boolean
  layout: OptionCardLayout
}

export const OptionCardContext = createContext<OptionCardContextValue | null>(
  null,
)
