import { createContext } from "react"
import type { ButtonSize, ButtonVariant } from "./types"

type ButtonContextData = {
  variant: ButtonVariant
  size: ButtonSize
  isBlocked: boolean
  isLoading: boolean
  contentColor: string
}

export const ButtonContext = createContext<ButtonContextData | null>(null)
