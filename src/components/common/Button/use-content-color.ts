import { useUnistyles } from "react-native-unistyles"
import type { ButtonVariant } from "./types"

type Params = {
  variant: ButtonVariant
  isBlocked: boolean
}

export const useContentColor = ({ variant, isBlocked }: Params) => {
  const {
    theme: { colors },
  } = useUnistyles()

  return isBlocked ? colors.disabled.text : colors.button[variant].text
}
