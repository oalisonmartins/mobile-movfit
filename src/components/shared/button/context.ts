import { createContext, use } from "react"
import type { ButtonSize, ButtonVariant } from "./types"

type ButtonContextData = {
  variant: ButtonVariant
  size: ButtonSize
  isBlocked: boolean
  isLoading: boolean
  contentColor: string
}

export const ButtonContext = createContext<ButtonContextData | null>(null)

export const useButton = () => {
  const context = use(ButtonContext)

  if (!context) {
    throw new Error(
      "Os componentes do Button devem ser usados dentro de <Button.Root>.",
    )
  }

  return context
}
