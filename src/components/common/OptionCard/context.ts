import { createContext, useContext } from "react"

export type OptionCardLayout = "tile" | "compact" | "row"

interface OptionCardContextValue {
  isSelected: boolean
  layout: OptionCardLayout
}

export const OptionCardContext = createContext<OptionCardContextValue | null>(
  null,
)

export const useOptionCard = () => {
  const context = useContext(OptionCardContext)

  if (!context) {
    throw new Error("OptionCard parts must be rendered inside OptionCard.Root")
  }

  return context
}
