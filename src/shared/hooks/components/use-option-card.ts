import { useContext } from "react"
import { OptionCardContext } from "@/shared/components/option-card/context"

export function useOptionCard() {
  const context = useContext(OptionCardContext)

  if (!context) {
    throw new Error("OptionCard parts must be rendered inside OptionCard.Root")
  }

  return context
}
